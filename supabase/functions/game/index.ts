// =========================================================================
// Edge Function "game" — lógica central do MODO ONLINE.
// O navegador só envia intenções ({ action, ...}); aqui validamos as regras,
// simulamos as partidas (uma única vez, no servidor) e gravamos no banco.
// Todos os jogadores leem o mesmo resultado via Realtime.
// =========================================================================
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';
import { PLAYERS, CLUBS, FORMATIONS, STYLES, MENTALITIES, teamProfile, simulateMatch, resimulateFrom, shootout, effOvr, gamePrice, BENCH_MAX, DRAFT_BENCH, draftSeq, draftOpenSlots, draftSlotFor } from '../_shared/core.js';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-region',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const CLUB_CAP = Infinity; // sem limite de jogadores do mesmo clube
const HOME_BOOST = 1;
// Transmissão ao vivo: o jogo passa em 240 ms por minuto, igual para todos.
// O relógio é o do servidor: os aparelhos acertam a diferença pela hora que vem em cada resposta.
const LIVE_MS_PER_MIN = 240; // ~23 s por jogo: dá tempo de trocar a tática
const LIVE_LEAD_MS = 2000; // tempo para os aparelhos receberem a partida antes do apito inicial
const LIVE_MAX_CHANGES = 3; // trocas de tática por jogador em cada partida
const liveEnd = (r: any) => r.liveStart + (90 + (r.added || 3)) * (r.msPerMin || LIVE_MS_PER_MIN);
// mata-mata empatado: depois do apito, 20 s para os dois escolherem os cobradores; depois a disputa é sorteada
const PEN_PICK_MS = 20000;
const goesToPens = (m: any) => m.stage === 'ko' && m.home_goals === m.away_goals;
const settleAt = (m: any) => liveEnd(m.result) + (goesToPens(m) ? PEN_PICK_MS : 0);
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// sala parada fecha sozinha (mesmos prazos da migration close_idle_rooms e do site)
const IDLE_LOBBY_MS = 30 * 60000;
const IDLE_GAME_MS = 3 * 24 * 3600000;
const isIdle = (room: any) => ['lobby', 'draft', 'lineups', 'result'].includes(room.status)
  && Date.now() - new Date(room.updated_at).getTime() >= (room.status === 'lobby' ? IDLE_LOBBY_MS : IDLE_GAME_MS);

class GameError extends Error {}
const fail = (msg: string): never => { throw new GameError(msg); };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

const URL_ = Deno.env.get('SUPABASE_URL')!;
const admin = createClient(URL_, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    const body = await req.json();
    // o aviso de saída (sendBeacon, ao fechar a página) não manda cabeçalho: o token vem no corpo
    const token = (req.headers.get('Authorization') || '').replace('Bearer ', '') || String(body.token || '');
    const { data: auth, error: authErr } = await admin.auth.getUser(token);
    if (authErr || !auth?.user) return json({ error: 'Sessão inválida. Entre novamente.' }, 401);
    const uid = auth.user.id;
    const fn = ACTIONS[body.action as string];
    if (!fn) return json({ error: 'Ação desconhecida.' }, 400);
    const result: any = await fn(uid, body);
    const out = result && typeof result === 'object' && !Array.isArray(result) ? result : { ok: true };
    return json({ ...out, now: Date.now() }); // hora do servidor: os aparelhos acertam o relógio do jogo ao vivo
  } catch (e) {
    if (e instanceof GameError) return json({ error: e.message }, 400);
    console.error(e);
    return json({ error: 'Erro no servidor. Tente de novo.' }, 500);
  }
});

// ---------------- helpers de banco ----------------
async function q<T>(p: PromiseLike<{ data: T; error: unknown }>): Promise<T> {
  const { data, error } = await p;
  if (error) { console.error(error); fail('Erro ao acessar o banco de dados.'); }
  return data;
}
async function getRoom(roomId: string) {
  const room = await q(admin.from('rooms').select('*').eq('id', roomId).maybeSingle());
  if (!room) fail('Sala não encontrada.');
  return room as any;
}
async function getPlayers(roomId: string) {
  return (await q(admin.from('room_players').select('*').eq('room_id', roomId).order('seat'))) as any[];
}
async function requireMember(roomId: string, uid: string) {
  const [room, players] = await Promise.all([getRoom(roomId), getPlayers(roomId)]);
  const me = players.find((p) => p.user_id === uid);
  if (!me) fail('Você não está nesta sala.');
  return { room, players, me };
}
async function touchRoom(roomId: string, patch: Record<string, unknown> = {}) {
  await q(admin.from('rooms').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', roomId));
}
// fecha a sala parada; se alguém mexeu nela nesse meio tempo (updated_at mudou), não fecha
async function closeIfIdle(room: any): Promise<boolean> {
  if (!isIdle(room)) return false;
  const done = await q(admin.from('rooms').update({ status: 'closed', updated_at: new Date().toISOString() })
    .eq('id', room.id).eq('updated_at', room.updated_at).select('id')) as any[];
  return !!(done && done.length);
}
async function nickOf(uid: string) {
  const p = await q(admin.from('profiles').select('nickname').eq('id', uid).maybeSingle()) as any;
  if (!p) fail('Crie seu apelido antes de jogar.');
  return p.nickname as string;
}
const active = (players: any[]) => players.filter((p) => !p.left_room);

// ---------------- configurações do campeonato ----------------
function roomSettings(b: any, inRoom = 1) {
  // 800 = modo Super times: dinheiro de sobra para todo mundo montar time de craques; quem decide é a tática
  const budget = [800, 170, 135, 115].includes(+b.budget) ? +b.budget : 135;
  const pick_seconds = [30, 60, 90].includes(+b.pick_seconds) ? +b.pick_seconds : 60;
  const format = ['league', 'knockout', 'groups'].includes(b.format) ? b.format : 'league';
  const legs = +b.legs === 2 ? 2 : 1;
  const max_players = Math.max(format === 'groups' ? 4 : 2, inRoom, Math.min(8, Math.round(+b.max_players || 2)));
  if (max_players > 8) fail('Máximo de 8 participantes.');
  return { budget, pick_seconds, format, legs, max_players };
}

// ---------------- validações de elenco ----------------
function validFormation(f: string) { if (!FORMATIONS[f]) fail('Formação inválida.'); }
function validTactic(t: any) {
  if (!t || !STYLES[t.style] || !MENTALITIES[t.mentality]) fail('Tática inválida.');
  return { style: t.style, mentality: t.mentality };
}
function validIds(ids: unknown, n?: number) {
  if (!Array.isArray(ids)) fail('Lista de jogadores inválida.');
  const arr = ids as string[];
  if (arr.some((id) => typeof id !== 'string' || !PLAYERS[id])) fail('Jogador inexistente.');
  if (new Set(arr).size !== arr.length) fail('Jogador repetido.');
  if (n !== undefined && arr.length !== n) fail(`A escalação precisa ter ${n} jogadores.`);
  return arr;
}

// ---------------- ações ----------------
const ACTIONS: Record<string, (uid: string, b: any) => Promise<unknown>> = {

  async profile(uid, b) {
    const nickname = String(b.nickname || '').trim().slice(0, 20);
    if (nickname.length < 2) fail('O apelido precisa ter pelo menos 2 letras.');
    await q(admin.from('profiles').upsert({ id: uid, nickname }));
    // atualiza o apelido nas salas em que a pessoa está
    await q(admin.from('room_players').update({ nickname }).eq('user_id', uid));
    return { nickname };
  },

  async create_room(uid, b) {
    const nickname = await nickOf(uid);
    const { budget, pick_seconds, format, legs, max_players } = roomSettings(b);
    let code = '';
    for (let i = 0; i < 10; i++) {
      code = Array.from({ length: 6 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
      const exists = await q(admin.from('rooms').select('id').eq('code', code).maybeSingle());
      if (!exists) break;
    }
    const room = await q(admin.from('rooms').insert({ code, host: uid, budget, max_players, pick_seconds, format, legs }).select().single()) as any;
    await q(admin.from('room_players').insert({ room_id: room.id, user_id: uid, nickname, seat: 0 }));
    return { room_id: room.id, code };
  },

  async join_room(uid, b) {
    const nickname = await nickOf(uid);
    const code = String(b.code || '').trim().toUpperCase();
    const room = await q(admin.from('rooms').select('*').eq('code', code).maybeSingle()) as any;
    if (!room || room.status === 'closed') fail('Sala não encontrada. Confira o código.');
    if (isIdle(room)) { await closeIfIdle(room); fail('Essa sala fechou por ficar parada. Peça um código novo.'); }
    const players = await getPlayers(room.id);
    const me = players.find((p) => p.user_id === uid);
    if (me) { // reconexão: volta para a sala
      if (me.left_room) await q(admin.from('room_players').update({ left_room: false }).eq('room_id', room.id).eq('user_id', uid));
      await touchRoom(room.id);
      return { room_id: room.id, code, rejoined: true };
    }
    if (room.status !== 'lobby') fail('Esta partida já começou.');
    if (players.length >= room.max_players) fail('A sala está cheia.');
    const seat = Math.max(-1, ...players.map((p) => p.seat)) + 1;
    await q(admin.from('room_players').insert({ room_id: room.id, user_id: uid, nickname, seat }));
    await touchRoom(room.id);
    return { room_id: room.id, code };
  },

  async set_ready(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    if (room.status !== 'lobby') fail('A partida já começou.');
    await q(admin.from('room_players').update({ ready: !!b.ready }).eq('room_id', room.id).eq('user_id', uid));
    await touchRoom(room.id);
  },

  async start(uid, b) {
    const { room, players } = await requireMember(b.room_id, uid);
    if (room.host !== uid) fail('Só o anfitrião pode iniciar.');
    if (room.status !== 'lobby') fail('A partida já começou.');
    const act = active(players);
    if (act.length < 2) fail('Espere um amigo entrar na sala.');
    if (room.format === 'groups' && act.length < 4) fail('Grupos + mata-mata precisa de pelo menos 4 participantes.');
    if (act.some((p) => !p.ready && p.user_id !== room.host)) fail('Todos precisam marcar "Pronto".');
    // quem não escolheu escudo recebe um livre, sem repetir
    const used = new Set(act.map((p) => p.club_id).filter(Boolean));
    for (const p of act) if (!p.club_id) {
      const free = Object.keys(CLUBS).filter((c) => !used.has(c));
      const c = free[Math.floor(Math.random() * free.length)];
      used.add(c);
      await q(admin.from('room_players').update({ club_id: c }).eq('room_id', room.id).eq('user_id', p.user_id));
    }
    // sorteio da ordem do draft
    const order = act.map((p) => p.user_id).sort(() => Math.random() - 0.5);
    await q(admin.from('draft_picks').delete().eq('room_id', room.id));
    await touchRoom(room.id, { status: 'draft', draft_order: order, draft_pick: 0, pick_deadline: new Date(Date.now() + (room.pick_seconds || 60) * 1000).toISOString() });
    return { order };
  },

  // Anfitrião muda as configurações do campeonato na sala de espera
  async update_settings(uid, b) {
    const { room, players } = await requireMember(b.room_id, uid);
    if (room.host !== uid) fail('Só o anfitrião pode mudar as configurações.');
    if (room.status !== 'lobby') fail('As configurações só mudam antes de começar.');
    const cfg = roomSettings(b, active(players).length);
    // mudou a regra: todo mundo confirma o "Pronto" de novo
    await q(admin.from('room_players').update({ ready: false }).eq('room_id', room.id));
    await touchRoom(room.id, cfg);
    return cfg;
  },

  // Fim da competição: o anfitrião recomeça na mesma sala (mesmos participantes, novas configurações)
  async restart_room(uid, b) {
    const { room, players } = await requireMember(b.room_id, uid);
    if (room.host !== uid) fail('Só o anfitrião pode reiniciar a sala.');
    if (room.status !== 'finished') fail('A sala só pode ser reiniciada depois do fim da competição.');
    // quem saiu da sala não entra no próximo campeonato
    const stay = players.filter((p) => !p.left_room || p.user_id === uid);
    const cfg = roomSettings(b, stay.length);
    // trava: só uma reinicialização vale
    const { data: locked } = await admin.from('rooms').update({ status: 'lobby', updated_at: new Date().toISOString() })
      .eq('id', room.id).eq('status', 'finished').select('id');
    if (!locked || !locked.length) fail('A sala já foi reiniciada.');
    for (const p of players) if (!stay.includes(p)) await q(admin.from('room_players').delete().eq('room_id', room.id).eq('user_id', p.user_id));
    await Promise.all([
      q(admin.from('squads').delete().eq('room_id', room.id)),
      q(admin.from('tactics').delete().eq('room_id', room.id)),
      q(admin.from('draft_picks').delete().eq('room_id', room.id)),
    ]);
    await q(admin.from('room_players').update({ ready: false, squad_confirmed: false, lineup_ready: false, left_room: false, wins: 0, draws: 0, losses: 0, goals_for: 0, goals_against: 0 }).eq('room_id', room.id));
    // partidas e roubos antigos ficam guardados (ranking), numa edição anterior
    await touchRoom(room.id, { ...cfg, status: 'lobby', round: 0, draft_pick: 0, draft_order: [], pick_deadline: null, schedule: {}, champion: null, current_match: null, draft_done: false, edition: (room.edition || 1) + 1 });
    return { ok: true, edition: (room.edition || 1) + 1 };
  },

  // Escudo escolhido no lobby (não pode repetir entre participantes)
  async set_club(uid, b) {
    const { room, players } = await requireMember(b.room_id, uid);
    if (room.status !== 'lobby') fail('O escudo é escolhido antes de iniciar.');
    const club = String(b.club_id || '');
    if (!CLUBS[club]) fail('Clube inválido.');
    if (players.some((p) => p.user_id !== uid && p.club_id === club)) fail(`O ${CLUBS[club].name} já foi escolhido por outro participante.`);
    await q(admin.from('room_players').update({ club_id: club }).eq('room_id', room.id).eq('user_id', uid));
    await touchRoom(room.id);
  },

  // Formação escolhida no lobby: define as posições de cada um no draft por turnos
  async set_formation(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    if (room.status !== 'lobby') fail('A formação é escolhida antes de iniciar o draft.');
    const f = String(b.formation || '');
    if (!FORMATIONS[f]) fail('Formação inválida.');
    await q(admin.from('room_players').update({ formation: f }).eq('room_id', room.id).eq('user_id', uid));
    await touchRoom(room.id);
  },

  async leave_room(uid, b) {
    const { room, players } = await requireMember(b.room_id, uid);
    if (room.status === 'lobby') {
      await q(admin.from('room_players').delete().eq('room_id', room.id).eq('user_id', uid));
      const rest = players.filter((p) => p.user_id !== uid);
      if (!rest.length) await touchRoom(room.id, { status: 'closed' });
      else if (room.host === uid) await touchRoom(room.id, { host: rest[0].user_id });
      else await touchRoom(room.id);
    } else {
      // durante o jogo: fica marcado como fora; pode voltar com o mesmo código (reconexão)
      await q(admin.from('room_players').update({ left_room: true, lineup_ready: false }).eq('room_id', room.id).eq('user_id', uid));
      if (active(players).filter((p) => p.user_id !== uid).length === 0) await touchRoom(room.id, { status: 'closed' });
      else await touchRoom(room.id);
    }
  },

  // O contador zerou na tela de alguém: o servidor confere o prazo antes de fechar
  async close_idle(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    return { ok: true, closed: room.status === 'closed' || await closeIfIdle(room) };
  },

  // "Manter aberta": recomeça o contador da sala de espera
  async keep_open(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    if (room.status !== 'lobby') fail('A sala não está mais na espera.');
    await touchRoom(room.id);
  },

  async close_room(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    if (room.host !== uid) fail('Só o anfitrião pode encerrar a sala.');
    await touchRoom(room.id, { status: 'closed' });
  },

  // Draft por turnos: na sua vez, escolhe um jogador para qualquer vaga que ainda falta (ou um reserva)
  async draft_pick(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    const ctx = await draftContext(room);
    if (ctx.turn.uid !== uid) fail('Não é a sua vez.');
    const why = pickProblem(room, ctx, String(b.player_id || ''));
    if (why) fail(why);
    const r = await savePick(room, ctx, String(b.player_id), false);
    // a próxima vez é de quem fechou a página: o bot escolhe na hora
    try { await botTick(room.id, uid); } catch (e) { console.error(e); }
    return r;
  },

  // Tempo esgotado: qualquer participante pode pedir; o servidor confere o prazo e escolhe pelo jogador da vez
  async draft_timeout(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    const ctx = await draftContext(room);
    if (b.expected_pick !== undefined && +b.expected_pick !== ctx.k) return { skipped: true }; // já avançou
    if (!room.pick_deadline || Date.now() < new Date(room.pick_deadline).getTime() - 1000) fail('Ainda há tempo para esta escolha.');
    const roles = ctx.turn.openRoles;
    const cands = Object.values(PLAYERS).filter((p: any) => (!roles || roles.includes(p.pos)) && !ctx.taken.has(p.id)).sort((a: any, b: any) => b.ovr - a.ovr) as any[];
    // tempo esgotado: sorteia um jogador de uma das vagas abertas que caiba no orçamento; se nenhum couber, o mais barato
    const shuffled = [...cands].sort(() => Math.random() - 0.5);
    const choice = shuffled.find((p) => !pickProblem(room, ctx, p.id)) || cands[cands.length - 1];
    if (!choice) fail('Nenhum jogador disponível para esta posição.');
    return await savePick(room, ctx, choice.id, true);
  },
};

// ---------------- regras do draft (escolha manual e automática) ----------------
async function draftContext(room: any) {
  if (room.status !== 'draft') fail('O draft não está aberto.');
  const order: string[] = room.draft_order || [];
  const n = order.length, k = room.draft_pick, total = n * DRAFT_ROUNDS;
  if (!n || k >= total) fail('O draft já terminou.');
  const [picks, rp] = await Promise.all([
    q(admin.from('draft_picks').select('*').eq('room_id', room.id)),
    q(admin.from('room_players').select('user_id, formation').eq('room_id', room.id)),
  ]) as any[];
  const forms: Record<string, string> = Object.fromEntries(rp.map((p: any) => [p.user_id, FORMATIONS[p.formation] ? p.formation : DRAFT_FORMATION]));
  const turn: any = draftTurn(order, k, forms);
  // vagas de titular que o jogador da vez ainda não preencheu (ele escolhe qual)
  turn.mySlots = picks.filter((x: any) => x.user_id === turn.uid && x.slot < 11).map((x: any) => x.slot);
  if (!turn.bench) {
    turn.open = draftOpenSlots(turn.form, turn.mySlots);
    turn.openRoles = turn.open.map((i: number) => FORMATIONS[turn.form][i].role);
  }
  return { order, n, k, total, turn, picks, forms, taken: new Set(picks.map((x: any) => x.player_id)) };
}
function pickProblem(room: any, ctx: any, pid: string): string | null {
  const p = PLAYERS[pid];
  if (!p) return 'Jogador inexistente.';
  const slot = pickSlot(ctx, pid);
  if (slot === undefined) return `As vagas de ${p.pos} da sua formação já estão preenchidas.`;
  if (ctx.taken.has(pid)) return `${p.name} já foi escolhido.`;
  const mine = ctx.picks.filter((x: any) => x.user_id === ctx.turn.uid);
  if (mine.filter((x: any) => PLAYERS[x.player_id].club === p.club).length >= CLUB_CAP) return `Máximo de ${CLUB_CAP} jogadores do mesmo clube.`;
  // orçamento: precisa sobrar o mínimo para completar as posições que faltam
  const spent = mine.reduce((s: number, x: any) => s + gamePrice(PLAYERS[x.player_id].ovr), 0);
  const remainingRoles = ctx.turn.bench ? [] : ctx.turn.open.filter((i: number) => i !== slot).map((i: number) => FORMATIONS[ctx.turn.form][i].role);
  const benchLeft = DRAFT_BENCH - Math.max(0, ctx.turn.round + 1 - 11); // reservas que ainda faltam escolher
  for (let j = 0; j < benchLeft; j++) remainingRoles.push('ANY');
  const reserve = minCost(remainingRoles, new Set([...ctx.taken, pid]));
  if (spent + gamePrice(p.ovr) + reserve > room.budget) return `Sem orçamento: com ${p.name} (€${gamePrice(p.ovr)} mi) não sobraria o mínimo para completar o time.`;
  return null;
}
/* vaga onde o jogador entra: reserva na vaga da rodada; titular na primeira vaga aberta da posição dele */
function pickSlot(ctx: any, pid: string): number | undefined {
  const p = PLAYERS[pid]; if (!p) return undefined;
  return ctx.turn.bench ? ctx.turn.slot : draftSlotFor(ctx.turn.form, ctx.turn.mySlots, p.pos);
}
async function savePick(room: any, ctx: any, pid: string, auto: boolean) {
  const { k, total, turn, order, picks } = ctx;
  const slot = pickSlot(ctx, pid);
  if (slot === undefined) fail('Essa posição já está completa no seu time.');
  // a chave única (sala, nº da escolha) impede duas escolhas na mesma vez
  const { error } = await admin.from('draft_picks').insert({ room_id: room.id, pick_no: k, user_id: turn.uid, slot, player_id: pid, auto });
  if (error) fail('Essa escolha acabou de ser feita. Atualize a tela.');
  const next = k + 1;
  if (next < total) {
    await touchRoom(room.id, { draft_pick: next, pick_deadline: new Date(Date.now() + room.pick_seconds * 1000).toISOString() });
    return { pick: k, player_id: pid, auto };
  }
  {
    const uid = turn.uid;
    // fim do draft: monta os elencos
    const all = [...picks, { user_id: uid, slot, player_id: pid }];
    for (const u of order) {
      const lineup = Array(11).fill('');
      const bench: string[] = [];
      all.filter((x) => x.user_id === u).sort((a: any, b: any) => a.slot - b.slot).forEach((x) => { if (x.slot < 11) lineup[x.slot] = x.player_id; else bench.push(x.player_id); });
      const fu = ctx.forms[u] || DRAFT_FORMATION;
      await q(admin.from('squads').upsert({ room_id: room.id, user_id: u, formation: fu, lineup, bench, start_ovr: +teamProfile(lineup, fu, 0).ovr.toFixed(1), updated_at: new Date().toISOString() }));
      await q(admin.from('tactics').upsert({ room_id: room.id, user_id: u, tactic: { style: 'posse', mentality: 'equilibrada' } }));
      await q(admin.from('room_players').update({ squad_confirmed: true }).eq('room_id', room.id).eq('user_id', u));
    }
    // monta o calendário do formato escolhido (pontos corridos, mata-mata ou grupos)
    const schedule = buildSchedule(room.format || 'league', room.legs || 1, order);
    await touchRoom(room.id, { draft_pick: next, pick_deadline: null, status: 'lineups', draft_done: true, round: 1, schedule });
    return { pick: k, done: true, player_id: pid, auto };
  }
}

// demais ações (escalação, partida, roubo)
Object.assign(ACTIONS, {

  // Reorganiza titulares/reservas, formação e tática (mesmos jogadores do elenco)
  async set_lineup(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    if (!['lineups', 'result'].includes(room.status)) fail('Não é possível mexer no elenco agora.');
    const sq = await q(admin.from('squads').select('*').eq('room_id', room.id).eq('user_id', uid).single()) as any;
    validFormation(b.formation);
    const lineup = validIds(b.lineup, 11);
    const bench = validIds(b.bench || []);
    const owned = new Set([...sq.lineup, ...sq.bench]);
    const sent = [...lineup, ...bench];
    if (sent.length !== owned.size || sent.some((id) => !owned.has(id))) fail('O elenco mudou. Atualize a página.');
    const tactic = validTactic(b.tactic);
    await q(admin.from('squads').update({ formation: b.formation, lineup, bench, updated_at: new Date().toISOString() }).eq('room_id', room.id).eq('user_id', uid));
    await q(admin.from('tactics').upsert({ room_id: room.id, user_id: uid, tactic }));
  },

  // Confirma a escalação da rodada; quando todos confirmam, o servidor simula
  async ready_match(uid, b) {
    if (b.formation) await ACTIONS.set_lineup(uid, b);
    const { room, players } = await requireMember(b.room_id, uid);
    if (room.status !== 'lineups') fail('A rodada não está aberta.');
    // só quem tem jogo nesta rodada confirma (folga ou eliminado não joga)
    const playing = new Set(roundGames(room).flatMap((g: any) => [g.h, g.a]));
    if (!playing.has(uid)) fail('Você não joga nesta rodada.');
    await q(admin.from('room_players').update({ lineup_ready: true }).eq('room_id', room.id).eq('user_id', uid));
    const r = await tryPlayRound(room, players.map((p) => (p.user_id === uid ? { ...p, lineup_ready: true } : p)));
    if (r) return r;
    await touchRoom(room.id);
    // adversário ausente: o bot confirma por ele na hora
    try { if (await botTick(room.id, uid)) return { played: true }; } catch (e) { console.error(e); }
    return { waiting: true };
  },

  // Fechou a página: marca como ausente quase na hora (10 s de folga para quem só recarregou)
  async leaving(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    await q(admin.from('room_presence').upsert({ room_id: room.id, user_id: uid, last_seen: new Date(Date.now() - BOT_AFTER_MS + (b.soft ? HIDE_GRACE_MS : LEAVE_GRACE_MS)).toISOString(), closed: true }));
    return { ok: true };
  },

  // Sinal de presença (a cada 15 s). Também dá a vez ao bot de quem saiu da sala.
  async ping(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    await q(admin.from('room_presence').upsert({ room_id: room.id, user_id: uid, last_seen: new Date().toISOString(), closed: false }));
    if (!['draft', 'lineups', 'result'].includes(room.status)) return { ok: true };
    try { if (room.status === 'result') await settleLive(room.id); } catch (e) { console.error(e); }
    try { return { ok: true, bot: await botTick(room.id, uid) }; } catch (e) { console.error(e); return { ok: true }; }
  },

  // Cobradores de pênalti (até 5, na ordem): valem até a disputa ser sorteada; ficam guardados para as próximas
  async set_takers(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    const m = await q(admin.from('matches').select('*').eq('id', b.match_id).eq('room_id', room.id).maybeSingle()) as any;
    if (!m) fail('Partida não encontrada.');
    if (m.home !== uid && m.away !== uid) fail('Você não está nesta partida.');
    if (m.steal_status !== 'live' || !goesToPens(m)) fail('Esta partida não está nos pênaltis.');
    if (Date.now() > settleAt(m)) fail('A disputa já começou.');
    const lineup: string[] = (m.home === uid ? m.result.home : m.result.away).lineup;
    const takers = (Array.isArray(b.takers) ? b.takers : []).map(String).filter((id: string, i: number, a: string[]) => lineup.includes(id) && a.indexOf(id) === i).slice(0, 5);
    if (!takers.length) fail('Escolha pelo menos um cobrador.');
    await q(admin.from('tactics').update({ takers }).eq('room_id', room.id).eq('user_id', uid));
    return { ok: true, takers };
  },

  // Fim da transmissão no aparelho: grava o resultado (vitórias, gols, roubo) se o jogo já acabou
  async settle(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    const done = room.status === 'result' ? await settleLive(room.id) : 0;
    return { ok: true, settled: done };
  },

  // Troca de tática durante o jogo: vale a partir de 2 minutos depois do minuto atual do servidor
  // (o que os dois já viram não muda); o resto da partida é simulado de novo com a tática nova.
  async live_tactic(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    const t = b.tactic || {};
    if (!STYLES[t.style] || !MENTALITIES[t.mentality]) fail('Tática inválida.');
    const m = await q(admin.from('matches').select('*').eq('id', b.match_id).eq('room_id', room.id).maybeSingle()) as any;
    if (!m) fail('Partida não encontrada.');
    if (m.home !== uid && m.away !== uid) fail('Você não está nesta partida.');
    const r = m.result;
    if (m.steal_status !== 'live' || !r.liveStart) fail('A partida já terminou.');
    const side = m.home === uid ? 'A' : 'B';
    const mine = (r.changes || []).filter((c: any) => c.side === side).length;
    if (mine >= LIVE_MAX_CHANGES) fail(`Você já trocou a tática ${LIVE_MAX_CHANGES} vezes neste jogo.`);
    const end = 90 + (r.added || 3);
    const now = Math.max(0, Math.floor((Date.now() - r.liveStart) / (r.msPerMin || LIVE_MS_PER_MIN)));
    const from = now + 2;
    if (from >= end - 1) fail('O jogo já está acabando: não dá mais para trocar a tática.');
    const A = { lineup: r.home.lineup, formation: r.home.formation, boost: HOME_BOOST, tactic: { ...r.home.tactic } };
    const B = { lineup: r.away.lineup, formation: r.away.formation, boost: 0, tactic: { ...r.away.tactic } };
    (side === 'A' ? A : B).tactic = { style: t.style, mentality: t.mentality };
    const sim = resimulateFrom({ events: r.events, stats: r.stats, added: r.added }, A, B, from, side, t);
    const winner = sim.ga > sim.gb ? m.home : sim.gb > sim.ga ? m.away : null;
    const result = {
      ...r, events: sim.events, stats: sim.stats, tacticEdge: sim.tactic, penalties: null,
      home: { ...r.home, tactic: A.tactic }, away: { ...r.away, tactic: B.tactic },
      changes: [...(r.changes || []), { side, min: from, style: t.style, mentality: t.mentality }],
    };
    const { data: upd } = await admin.from('matches').update({ home_goals: sim.ga, away_goals: sim.gb, winner, result })
      .eq('id', m.id).eq('steal_status', 'live').select('id');
    if (!upd || !upd.length) fail('A partida já terminou.');
    await q(admin.from('tactics').upsert({ room_id: room.id, user_id: uid, tactic: { style: t.style, mentality: t.mentality } }));
    return { ok: true, from };
  },

  // Cancela a confirmação da escalação (só enquanto a rodada ainda não foi simulada)
  async unready_match(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    if (room.status !== 'lineups') fail('A partida já foi simulada.');
    await q(admin.from('room_players').update({ lineup_ready: false }).eq('room_id', room.id).eq('user_id', uid));
    await touchRoom(room.id);
    return { ok: true };
  },

  // O vencedor escolhe qualquer jogador do elenco do adversário
  async steal(uid, b) {
    const { room } = await requireMember(b.room_id, uid);
    const match = await q(admin.from('matches').select('*').eq('id', b.match_id).eq('room_id', room.id).maybeSingle()) as any;
    if (!match) fail('Partida não encontrada.');
    if (match.winner !== uid) fail('Só o vencedor pode roubar.');
    if (match.steal_status !== 'pending') fail('O roubo desta partida já foi feito.');
    const loser = match.home === uid ? match.away : match.home;
    const pid = String(b.player_id || '');
    const [ws, ls] = await Promise.all([
      q(admin.from('squads').select('*').eq('room_id', room.id).eq('user_id', uid).single()),
      q(admin.from('squads').select('*').eq('room_id', room.id).eq('user_id', loser).single()),
    ]) as any[];
    const loserOwned = [...ls.lineup, ...ls.bench];
    if (!loserOwned.includes(pid)) fail('Esse jogador não está no elenco do adversário.');
    // elenco cheio (11 + BENCH_MAX reservas): o vencedor escolhe quem sai; ele vai para o perdedor
    let rel: string | null = b.release_id ? String(b.release_id) : null;
    if (ws.bench.length >= BENCH_MAX) {
      if (!rel || ![...ws.lineup, ...ws.bench].includes(rel)) fail(`Seu elenco está cheio (${BENCH_MAX} reservas): escolha quem sai para abrir vaga.`);
    } else rel = null;
    // marca o roubo como feito primeiro (só uma escolha vale)
    const { data: claimed } = await admin.from('matches').update({ steal_status: 'done' }).eq('id', match.id).eq('steal_status', 'pending').select('id');
    if (!claimed || !claimed.length) fail('O roubo desta partida já foi feito.');
    const res = await moveStolen(room, uid, loser, pid, rel, ws, ls, match.id);
    await nextRoundIfDone(room);
    return res;
  },

  // Roubo do lanterna (fim do 1º turno, pontos corridos e grupos): escolhe qualquer time e qualquer jogador dele
  async bottom_steal(uid, b) {
    const { room, players } = await requireMember(b.room_id, uid);
    const ls0 = room.schedule && room.schedule.lastSteal;
    if (room.status !== 'result' || !ls0 || !(ls0.pending || []).includes(uid)) fail('Você não tem roubo de lanterna para fazer agora.');
    const from = String(b.from_user || '');
    if (from === uid || !players.some((p) => p.user_id === from)) fail('Escolha o time de outro participante.');
    const pid = String(b.player_id || '');
    const [ws, ls] = await Promise.all([
      q(admin.from('squads').select('*').eq('room_id', room.id).eq('user_id', uid).single()),
      q(admin.from('squads').select('*').eq('room_id', room.id).eq('user_id', from).single()),
    ]) as any[];
    if (![...ls.lineup, ...ls.bench].includes(pid)) fail('Esse jogador não está nesse elenco.');
    let rel: string | null = b.release_id ? String(b.release_id) : null;
    if (ws.bench.length >= BENCH_MAX) {
      if (!rel || ![...ws.lineup, ...ws.bench].includes(rel)) fail(`Seu elenco está cheio (${BENCH_MAX} reservas): escolha quem sai para abrir vaga.`);
    } else rel = null;
    // tira o lanterna da lista antes de mexer nos elencos (só um roubo vale)
    const fresh = await getRoom(room.id);
    const sched = fresh.schedule, L = sched.lastSteal;
    if (!L || !(L.pending || []).includes(uid)) fail('Seu roubo de lanterna já foi feito.');
    L.pending = L.pending.filter((x: string) => x !== uid);
    (L.done_by = L.done_by || []).push({ uid, from, player_id: pid });
    const { data: ok } = await admin.from('rooms').update({ schedule: sched, updated_at: new Date().toISOString() }).eq('id', room.id).eq('updated_at', fresh.updated_at).select('id');
    if (!ok || !ok.length) fail('A sala acabou de mudar. Tente de novo.');
    const res = await moveStolen(room, uid, from, pid, rel, ws, ls, null);
    await nextRoundIfDone(room);
    return res;
  },
});

/* Move o jogador roubado: sai do elenco de "loser" (titular é substituído pelo melhor reserva; sem reservas,
   chega um da base) e vai para o banco de "uid" (ou no lugar de quem ele liberou). */
async function moveStolen(room: any, uid: string, loser: string, pid: string, rel: string | null, ws: any, ls: any, matchId: string | null) {
  {

    // tira do perdedor: se era titular, entra o melhor reserva; sem reservas, chega um reforço da base
    let lLineup = [...ls.lineup], lBench = ls.bench.filter((x: string) => x !== pid);
    if (rel) lBench.push(rel);
    const slot = lLineup.indexOf(pid);
    let youth: string | null = null;
    if (slot >= 0) {
      const role = FORMATIONS[ls.formation][slot].role;
      if (lBench.length) {
        const sub = [...lBench].sort((x, y) => effOvr(PLAYERS[y], role) - effOvr(PLAYERS[x], role))[0];
        lBench = lBench.filter((x: string) => x !== sub); lLineup[slot] = sub;
      } else {
        const allSquads = await q(admin.from('squads').select('lineup, bench').eq('room_id', room.id)) as any[];
        const taken = new Set(allSquads.flatMap((s) => [...s.lineup, ...s.bench]));
        const cands = Object.values(PLAYERS).filter((p: any) => !taken.has(p.id) && p.pos === PLAYERS[pid].pos).sort((x: any, y: any) => x.ovr - y.ovr);
        youth = (cands[Math.floor(cands.length * 0.15)] as any)?.id || null; // um reserva modesto da posição
        lLineup[slot] = youth;
      }
    }
    await q(admin.from('squads').update({ lineup: lLineup, bench: lBench, updated_at: new Date().toISOString() }).eq('room_id', room.id).eq('user_id', loser));
    let wLineup = [...ws.lineup], wBench = [...ws.bench];
    if (rel && wLineup.includes(rel)) wLineup[wLineup.indexOf(rel)] = pid; // o roubado entra no lugar do titular que saiu
    else { wBench = wBench.filter((x: string) => x !== rel); wBench.push(pid); }
    await q(admin.from('squads').update({ lineup: wLineup, bench: wBench, updated_at: new Date().toISOString() }).eq('room_id', room.id).eq('user_id', uid));
    await q(admin.from('transfers').insert({ room_id: room.id, match_id: matchId, player_id: pid, from_user: loser, to_user: uid, edition: room.edition || 1 }));
    return { player_id: pid, youth, released: rel };
  }
}

// ---------------- rodada: simula quando todos que jogam confirmaram ----------------
async function tryPlayRound(room: any, players: any[]) {
  const playing = new Set(roundGames(room).flatMap((g: any) => [g.h, g.a]));
  const act = players.filter((p) => playing.has(p.user_id));
  if (!act.length || !act.every((p) => p.lineup_ready)) return null;
  // trava a rodada antes de simular (evita simulação dupla se dois confirmarem juntos)
  const { data: locked } = await admin.from('rooms').update({ status: 'result', updated_at: new Date().toISOString() })
    .eq('id', room.id).eq('status', 'lineups').eq('round', room.round).select('id');
  if (!locked || !locked.length) return null;
  return await playRound(room, act);
}

// ---------------- bot de quem saiu da sala ----------------
// Quem fechou o navegador ou saiu do jogo (sem sinal de presença há 1 min, ou marcado como fora)
// é controlado pelo servidor: escolhe no draft o melhor que cabe no orçamento, confirma a
// escalação que já estava salva e, se vencer, rouba o melhor jogador do adversário.
const BOT_AFTER_MS = 60000;
const LEAVE_GRACE_MS = 10000; // quem fechou a página vira bot 10 s depois (se não for só um recarregar)
// página saiu da tela (no celular, fechar a aba passa por aqui e o aviso de fechar nem sempre chega):
// se ela não voltar nem mandar sinal em 15 s, o bot assume. Aba aberta em segundo plano continua mandando sinal.
const HIDE_GRACE_MS = 15000;
async function botTick(roomId: string, caller: string) {
  let acted = 0;
  for (let guard = 0; guard < 60; guard++) {
    const [room, players, pres] = await Promise.all([
      getRoom(roomId), getPlayers(roomId),
      q(admin.from('room_presence').select('user_id, last_seen, closed').eq('room_id', roomId)) as Promise<any[]>,
    ]);
    const seen: Record<string, number> = Object.fromEntries(pres.map((x: any) => [x.user_id, new Date(x.last_seen).getTime()]));
    const now = Date.now();
    // sem registro de presença (navegador com versão antiga) não conta como ausente
    const closed: Record<string, boolean> = Object.fromEntries(pres.map((x: any) => [x.user_id, !!x.closed]));
    const away = (u: string) => { const p = players.find((x) => x.user_id === u); return !!p && u !== caller && (p.left_room || (seen[u] !== undefined && now - seen[u] > BOT_AFTER_MS)); };
    // no draft, só quem fechou a página ou saiu da sala: quem está parado leva a penalidade do tempo esgotado
    const gone = (u: string) => { const p = players.find((x) => x.user_id === u); return !!p && u !== caller && (p.left_room || (closed[u] && now - seen[u] > BOT_AFTER_MS)); };
    if (room.status === 'draft') {
      const ctx = await draftContext(room);
      if (!gone(ctx.turn.uid)) break;
      const choice = botDraftChoice(room, ctx);
      if (!choice) break;
      await savePick(room, ctx, choice, true);
    } else if (room.status === 'lineups') {
      const playing = new Set(roundGames(room).flatMap((g: any) => [g.h, g.a]));
      const bots = players.filter((p) => playing.has(p.user_id) && !p.lineup_ready && away(p.user_id)).map((p) => p.user_id);
      if (!bots.length) break;
      await q(admin.from('room_players').update({ lineup_ready: true }).eq('room_id', roomId).in('user_id', bots));
      acted++;
      const r = await tryPlayRound(room, players.map((p) => (bots.includes(p.user_id) ? { ...p, lineup_ready: true } : p)));
      if (!r) { await touchRoom(roomId); break; }
      continue;
    } else if (room.status === 'result') {
      const pend = await q(admin.from('matches').select('*').eq('room_id', roomId).eq('edition', room.edition || 1).eq('round', room.round).eq('steal_status', 'pending')) as any[];
      const L = room.schedule && room.schedule.lastSteal;
      const botLast = L && (L.pending || []).find((u: string) => away(u));
      if (botLast) {
        // bot do lanterna: pega o melhor jogador entre todos os outros elencos
        const all = await q(admin.from('squads').select('*').eq('room_id', roomId)) as any[];
        const mine = all.find((s) => s.user_id === botLast);
        let pick: any = null;
        for (const s of all) if (s.user_id !== botLast) for (const id of [...s.lineup, ...s.bench]) if (PLAYERS[id] && (!pick || PLAYERS[id].ovr > PLAYERS[pick.id].ovr)) pick = { id, from: s.user_id };
        if (!pick || !mine) break;
        const release = mine.bench.length >= BENCH_MAX ? [...mine.bench].sort((a: string, b: string) => PLAYERS[a].ovr - PLAYERS[b].ovr)[0] : undefined;
        await ACTIONS.bottom_steal(botLast, { room_id: roomId, from_user: pick.from, player_id: pick.id, release_id: release });
        acted++; continue;
      }
      const m = pend.find((x) => x.winner && away(x.winner));
      if (!m) break;
      const loser = m.home === m.winner ? m.away : m.home;
      const [ws, ls] = await Promise.all([
        q(admin.from('squads').select('*').eq('room_id', roomId).eq('user_id', m.winner).single()),
        q(admin.from('squads').select('*').eq('room_id', roomId).eq('user_id', loser).single()),
      ]) as any[];
      const best = [...ls.lineup, ...ls.bench].filter((id: string) => PLAYERS[id]).sort((a: string, b: string) => PLAYERS[b].ovr - PLAYERS[a].ovr)[0];
      if (!best) break;
      // elenco cheio: libera o reserva mais fraco
      const release = ws.bench.length >= BENCH_MAX ? [...ws.bench].sort((a: string, b: string) => PLAYERS[a].ovr - PLAYERS[b].ovr)[0] : undefined;
      await ACTIONS.steal(m.winner, { room_id: roomId, match_id: m.id, player_id: best, release_id: release });
    } else break;
    acted++;
  }
  return acted;
}

// Escolha do bot no draft, como uma pessoa: divide o dinheiro pelo que falta escolher (reserva vale
// metade de um titular), mira num preço perto dessa fatia com um pouco de sorte e sorteia entre os
// jogadores mais próximos desse preço que caibam no orçamento. Não pega sempre o mais caro.
function botDraftChoice(room: any, ctx: any): string | null {
  const roles = ctx.turn.openRoles, uid = ctx.turn.uid;
  const mine = ctx.picks.filter((x: any) => x.user_id === uid);
  const spent = mine.reduce((s: number, x: any) => s + gamePrice(PLAYERS[x.player_id].ovr), 0);
  const startersLeft = Math.max(0, ctx.turn.seq.length - ctx.turn.round - 1), benchLeft = DRAFT_BENCH - Math.max(0, ctx.turn.round + 1 - ctx.turn.seq.length);
  const w = ctx.turn.bench ? 0.5 : 1, weights = w + startersLeft + 0.5 * Math.max(0, benchLeft);
  const target = (room.budget - spent) * (w / weights) * (0.75 + Math.random() * 0.6);
  const cands = (Object.values(PLAYERS) as any[]).filter((p) => (!roles || roles.includes(p.pos)) && !ctx.taken.has(p.id))
    .map((p) => ({ p, d: Math.abs(gamePrice(p.ovr) - target) + Math.random() * 1.5 }))
    .sort((a, b) => a.d - b.d || b.p.ovr - a.p.ovr);
  const ok: any[] = [];
  for (const c of cands) { if (!pickProblem(room, ctx, c.p.id)) ok.push(c.p); if (ok.length >= 6) break; }
  if (!ok.length) { const cheap = cands.map((c) => c.p).sort((a, b) => gamePrice(a.ovr) - gamePrice(b.ovr))[0]; return cheap ? cheap.id : null; }
  // os mais próximos do preço-alvo têm mais chance
  const wts = ok.map((_, i) => 1 / (i + 1)); let r = Math.random() * wts.reduce((a, b) => a + b, 0);
  for (let i = 0; i < ok.length; i++) { r -= wts[i]; if (r <= 0) return ok[i].id; }
  return ok[0].id;
}

// ---------------- draft por turnos ----------------
// Formação base do draft e ordem das posições: goleiros primeiro, depois defesa, meio e ataque.
// (índices das vagas do 4-3-3: 0 GOL, 1 LE, 2 ZAG, 3 ZAG, 4 LD, 5 VOL, 6 MEI, 7 MEI, 8 PE, 9 CA, 10 PD)
// Cada participante usa a formação escolhida no lobby; a rodada r do draft é a r-ésima posição
// da formação dele (draftSeq: goleiro, zagueiros, laterais, volantes, meias, pontas, atacantes).
const DRAFT_FORMATION = '4-3-3';
const DRAFT_SEQ = draftSeq(DRAFT_FORMATION); // 11 rodadas de titulares em qualquer formação
const DRAFT_ROUNDS = DRAFT_SEQ.length + DRAFT_BENCH; // + 3 rodadas de reserva (qualquer posição, vagas 11, 12, 13)
// Escolha k: rodada = posição atual; a ordem gira a cada rodada (o último passa a ser o primeiro)
function draftTurn(order: string[], k: number, forms: Record<string, string> = {}) {
  const n = order.length, round = Math.floor(k / n), i = k % n;
  const uid = order[((i - round) % n + n) % n];
  const form = forms[uid] || DRAFT_FORMATION, seq = draftSeq(form);
  if (round >= seq.length) return { uid, round, slot: round, form, seq, bench: true }; // reserva: qualquer posição (vagas 11, 12, 13)
  return { uid, round, slot: null as number | null, form, seq, bench: false }; // titular: o jogador escolhe a vaga
}
function minCost(roles: string[], taken: Set<string>) {
  let total = 0;
  const used = new Set(taken);
  for (const role of roles) {
    const cheapest = Object.values(PLAYERS).filter((p: any) => (role === 'ANY' || p.pos === role) && !used.has(p.id)).sort((a: any, b: any) => a.ovr - b.ovr)[0] as any;
    if (cheapest) { used.add(cheapest.id); total += gamePrice(cheapest.ovr); }
  }
  return total;
}

// =========================================================================
// COMPETIÇÃO: pontos corridos, mata-mata e grupos + mata-mata
// O calendário fica em rooms.schedule = { rounds: [{ stage, label, games: [{h, a, g?}] }], groups?, champion? }.
// Rodadas de mata-mata são criadas conforme as fases terminam.
// =========================================================================
const shuffle = <T>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

function roundRobin(ids: string[], legs: number): [string, string][][] {
  const list = [...ids]; if (list.length % 2) list.push('BYE');
  const n = list.length; let arr = [...list];
  const rounds: [string, string][][] = [];
  for (let r = 0; r < n - 1; r++) {
    const g: [string, string][] = [];
    for (let i = 0; i < n / 2; i++) { const a = arr[i], b = arr[n - 1 - i]; if (a !== 'BYE' && b !== 'BYE') g.push(r % 2 ? [a, b] : [b, a]); }
    rounds.push(g);
    arr = [arr[0], arr[n - 1], ...arr.slice(1, n - 1)];
  }
  if (legs === 2) rounds.push(...rounds.map((g) => g.map(([h, a]) => [a, h] as [string, string])));
  return rounds;
}
function koLabel(teams: number) { return teams <= 2 ? 'Final' : teams <= 4 ? 'Semifinal' : teams <= 8 ? 'Quartas de final' : 'Oitavas de final'; }
// 1ª fase do mata-mata: chave em potência de 2; quem sobra passa direto (folga)
function firstKoRound(ids: string[]) {
  let P = 1; while (P < ids.length) P *= 2;
  const slots: (string | null)[] = [...ids, ...Array(P - ids.length).fill(null)];
  const games = [];
  for (let i = 0; i < P / 2; i++) games.push({ h: slots[i], a: slots[P - 1 - i] });
  return { stage: 'ko', label: koLabel(P), games };
}
/* rodada que fecha o 1º turno (ida e volta: metade; turno único: metade arredondada para cima).
   Só vale se ainda houver jogos depois dela. */
function midOf(R: number, legs: number) { const m = legs === 2 ? R / 2 : Math.ceil(R / 2); return m >= 1 && m < R ? m : null; }
function buildSchedule(format: string, legs: number, ids: string[]) {
  const order = shuffle(ids);
  if (format === 'knockout') return { rounds: [firstKoRound(order)] };
  if (format === 'groups') {
    // 4–5 participantes: grupo único (final entre os 2 primeiros); 6–8: dois grupos (semifinais cruzadas)
    const keys = order.length <= 5 ? ['A'] : ['A', 'B'];
    const groups: Record<string, string[]> = {};
    order.forEach((u, i) => { const k = keys[i % keys.length]; (groups[k] ||= []).push(u); });
    const per = keys.map((k) => roundRobin(groups[k], legs));
    const R = Math.max(...per.map((p) => p.length));
    const rounds = [];
    for (let r = 0; r < R; r++) {
      const games: any[] = [];
      keys.forEach((k, gi) => (per[gi][r] || []).forEach(([h, a]) => games.push({ h, a, g: k })));
      rounds.push({ stage: 'groups', label: `Fase de grupos · Rodada ${r + 1}`, games });
    }
    return { rounds, groups, midRound: midOf(R, legs) };
  }
  const rr = roundRobin(order, legs);
  return { rounds: rr.map((g, i) => ({ stage: 'league', label: `Rodada ${i + 1}`, games: g.map(([h, a]) => ({ h, a })) })), midRound: midOf(rr.length, legs) };
}
// classificação: pontos, saldo, gols pró
function table(matches: any[], ids: string[]) {
  const t: Record<string, any> = Object.fromEntries(ids.map((u) => [u, { u, pts: 0, sg: 0, gf: 0 }]));
  for (const m of matches) {
    for (const [u, gf, ga] of [[m.home, m.home_goals, m.away_goals], [m.away, m.away_goals, m.home_goals]] as [string, number, number][]) {
      if (!t[u]) continue;
      t[u].gf += gf; t[u].sg += gf - ga; t[u].pts += gf > ga ? 3 : gf === ga ? 1 : 0;
    }
  }
  return Object.values(t).sort((a: any, b: any) => b.pts - a.pts || b.sg - a.sg || b.gf - a.gf).map((x: any) => x.u);
}
function roundGames(room: any) {
  const r = room.schedule && room.schedule.rounds && room.schedule.rounds[room.round - 1];
  return r ? r.games.filter((g: any) => g.h && g.a) : [];
}
// pênaltis (mata-mata empatado): 5 cobranças e alternadas; ataque x goleiro influencia a conversão
function penalties(H: any, A: any) {
  const conv = (att: number, gk: number) => Math.max(0.55, Math.min(0.92, 0.76 + (att - gk) / 200));
  const pa = teamProfile(H.lineup, H.formation, 0), pb = teamProfile(A.lineup, A.formation, 0);
  const ca = conv(pa.att, pb.gk), cb = conv(pb.att, pa.gk);
  let h = 0, a = 0;
  for (let i = 0; i < 5; i++) { if (Math.random() < ca) h++; if (Math.random() < cb) a++; }
  while (h === a) { const x = Math.random() < ca, y = Math.random() < cb; if (x) h++; if (y) a++; }
  return { h, a };
}

async function playRound(room: any, players: any[]) {
  const [squads, tacts] = await Promise.all([
    q(admin.from('squads').select('*').eq('room_id', room.id)),
    q(admin.from('tactics').select('*').eq('room_id', room.id)),
  ]) as any[][];
  const sq: Record<string, any> = Object.fromEntries(squads.map((s) => [s.user_id, { ...s, tactic: (tacts.find((t) => t.user_id === s.user_id) || {}).tactic || { style: 'posse', mentality: 'equilibrada' } }]));
  const rnd = room.schedule.rounds[room.round - 1];
  const liveStart = Date.now() + LIVE_LEAD_MS;
  // simula todos os jogos e grava de uma vez: quem está de fora recebe a rodada inteira para assistir ao vivo
  const rows: any[] = [], tallies: [string, number, number][] = [];
  // suspensos (vermelho no jogo anterior) saem; entra o melhor reserva da posição. Depois do jogo, cumpriram.
  const served: string[] = [];
  for (const u of Object.keys(sq)) {
    const s = sq[u], su: string[] = s.suspended || [];
    if (!su.length || !roundGames(room).some((g: any) => g.h === u || g.a === u)) continue;
    const f = FORMATIONS[s.formation], lineup = [...s.lineup], bench = s.bench.filter((id: string) => !su.includes(id)), subs: any[] = [];
    lineup.forEach((id: string, i: number) => {
      if (!su.includes(id) || !bench.length) return;
      const best = [...bench].sort((a, b) => effOvr(PLAYERS[b], f[i].role) - effOvr(PLAYERS[a], f[i].role))[0];
      bench.splice(bench.indexOf(best), 1); lineup[i] = best; subs.push({ out: id, in: best });
    });
    sq[u] = { ...s, lineup, suspSubs: subs }; served.push(u);
  }
  for (const g of roundGames(room)) {
    const home = g.h, away = g.a, H = sq[home], A = sq[away];
    const sim = simulateMatch(
      { lineup: H.lineup, formation: H.formation, boost: HOME_BOOST, tactic: H.tactic },
      { lineup: A.lineup, formation: A.formation, boost: 0, tactic: A.tactic },
    );
    const winner = sim.ga > sim.gb ? home : sim.gb > sim.ga ? away : null;
    const result: any = {
      events: sim.events, stats: sim.stats, added: sim.added, tacticEdge: sim.tactic, liveStart, msPerMin: LIVE_MS_PER_MIN, changes: [],
      home: { formation: H.formation, lineup: H.lineup, tactic: H.tactic, ovr: +sim.profA.ovr.toFixed(1), suspSubs: H.suspSubs || [] },
      away: { formation: A.formation, lineup: A.lineup, tactic: A.tactic, ovr: +sim.profB.ovr.toFixed(1), suspSubs: A.suspSubs || [] },
    };
    rows.push({
      room_id: room.id, edition: room.edition || 1, round: room.round, home, away, home_goals: sim.ga, away_goals: sim.gb, winner, result,
      steal_status: 'live', stage: rnd.stage, label: rnd.label, group_key: g.g || null,
    });
    tallies.push([home, sim.ga, sim.gb], [away, sim.gb, sim.ga]);
  }
  // fica "ao vivo": dá para trocar a tática; vitórias, gols e roubo só entram no fim (settleLive)
  const created = rows.length ? await q(admin.from('matches').insert(rows).select()) as any[] : [];
  if (served.length) await q(admin.from('squads').update({ suspended: [] }).eq('room_id', room.id).in('user_id', served));
  const uids = tallies.map((t) => t[0]);
  if (uids.length) await q(admin.from('room_players').update({ lineup_ready: false }).eq('room_id', room.id).in('user_id', uids));
  await touchRoom(room.id, { current_match: created[0]?.id || null });
  return { matches: created.map((m) => m.id) };
}

/* Jogos ao vivo que já acabaram: grava vitórias/gols, libera o roubo e segue a rodada. Devolve quantos encerrou. */
async function settleLive(roomId: string) {
  const room = await getRoom(roomId);
  const live = await q(admin.from('matches').select('*').eq('room_id', roomId).eq('edition', room.edition || 1).eq('steal_status', 'live')) as any[];
  let n = 0;
  for (const m of live) {
    if (Date.now() < settleAt(m) + 500) continue;
    const result = { ...m.result, final: true };
    if (goesToPens(m)) {
      const tk = await q(admin.from('tactics').select('user_id, takers').eq('room_id', roomId).in('user_id', [m.home, m.away])) as any[];
      const takersOf = (u: string) => (tk.find((x) => x.user_id === u) || {}).takers || null;
      const sh = shootout({ lineup: m.result.home.lineup, formation: m.result.home.formation, takers: takersOf(m.home) },
        { lineup: m.result.away.lineup, formation: m.result.away.formation, takers: takersOf(m.away) });
      result.shootout = sh; // side A = mandante
      result.penalties = { home: sh.a, away: sh.b, winner: sh.winner === 'A' ? m.home : m.away };
    }
    const { data: claimed } = await admin.from('matches').update({ steal_status: m.winner ? 'pending' : 'none', result })
      .eq('id', m.id).eq('steal_status', 'live').select('id');
    if (!claimed || !claimed.length) continue; // outro aparelho já encerrou
    n++;
    for (const [side, u] of [['A', m.home], ['B', m.away]] as [string, string][]) {
      const reds = (m.result.events || []).filter((e: any) => e.type === 'red' && e.side === side).map((e: any) => e.player);
      if (!reds.length) continue;
      const s = await q(admin.from('squads').select('suspended').eq('room_id', roomId).eq('user_id', u).maybeSingle()) as any;
      await q(admin.from('squads').update({ suspended: [...new Set([...((s && s.suspended) || []), ...reds])] }).eq('room_id', roomId).eq('user_id', u));
    }
    const players = await getPlayers(roomId);
    for (const [u, gf, ga] of [[m.home, m.home_goals, m.away_goals], [m.away, m.away_goals, m.home_goals]] as [string, number, number][]) {
      const p = players.find((x) => x.user_id === u); if (!p) continue;
      await q(admin.from('room_players').update({
        wins: p.wins + (gf > ga ? 1 : 0), draws: p.draws + (gf === ga ? 1 : 0), losses: p.losses + (gf < ga ? 1 : 0),
        goals_for: p.goals_for + gf, goals_against: p.goals_against + ga,
      }).eq('room_id', roomId).eq('user_id', u));
    }
  }
  if (n) await nextRoundIfDone(room);
  return n;
}

// Rodada terminada (sem roubos pendentes): avança no calendário, gera a próxima fase ou encerra
async function nextRoundIfDone(roomIn: any) {
  const room = await getRoom(roomIn.id);
  if (room.status !== 'result') return;
  const pending = await q(admin.from('matches').select('id').eq('room_id', room.id).eq('edition', room.edition || 1).eq('round', room.round).in('steal_status', ['pending', 'live'])) as any[];
  if (pending.length) return;
  const sched = room.schedule; const R = sched.rounds.length;
  // fim do 1º turno (pontos corridos / grupos): o lanterna (de cada grupo) rouba um jogador de qualquer time
  if (sched.midRound && room.round === sched.midRound && !(sched.lastSteal && sched.lastSteal.done)) {
    if (!sched.lastSteal) {
      const ms = await q(admin.from('matches').select('home, away, home_goals, away_goals, stage, group_key').eq('room_id', room.id).eq('edition', room.edition || 1)) as any[];
      const pl = await getPlayers(room.id);
      const losers = sched.groups
        ? Object.keys(sched.groups).map((k) => table(ms.filter((m) => m.stage === 'groups' && m.group_key === k), sched.groups[k]).slice(-1)[0])
        : [table(ms.filter((m) => m.stage === 'league'), pl.map((p) => p.user_id)).slice(-1)[0]];
      sched.lastSteal = { round: room.round, pending: losers.filter(Boolean), done: false, done_by: [] };
      await admin.from('rooms').update({ schedule: sched, updated_at: new Date().toISOString() }).eq('id', room.id).eq('round', room.round).eq('status', 'result');
      return;
    }
    if ((sched.lastSteal.pending || []).length) return;
    sched.lastSteal.done = true;
  }
  const goRound = async (n: number) => {
    await admin.from('rooms').update({ status: 'lineups', round: n, schedule: sched, updated_at: new Date().toISOString() })
      .eq('id', room.id).eq('round', room.round).eq('status', 'result');
  };
  if (room.round < R) return await goRound(room.round + 1);
  const matches = await q(admin.from('matches').select('*').eq('room_id', room.id).eq('edition', room.edition || 1)) as any[];
  const last = sched.rounds[R - 1];
  const finish = async (champ: string) => {
    sched.champion = champ;
    await admin.from('rooms').update({ status: 'finished', champion: champ, schedule: sched, updated_at: new Date().toISOString() })
      .eq('id', room.id).eq('round', room.round).eq('status', 'result');
  };
  const players = await getPlayers(room.id);
  if (last.stage === 'league') return await finish(table(matches.filter((m) => m.stage === 'league'), players.map((p) => p.user_id))[0]);
  if (last.stage === 'groups') {
    const keys = Object.keys(sched.groups);
    const ranks = keys.map((k) => table(matches.filter((m) => m.stage === 'groups' && m.group_key === k), sched.groups[k]));
    const games = keys.length === 1 ? [{ h: ranks[0][0], a: ranks[0][1] }] : [{ h: ranks[0][0], a: ranks[1][1] }, { h: ranks[1][0], a: ranks[0][1] }];
    sched.rounds.push({ stage: 'ko', label: koLabel(games.length * 2), games });
    return await goRound(R + 1);
  }
  // mata-mata: quem venceu (ou passou nos pênaltis / de folga) segue
  const ms = matches.filter((m) => m.round === room.round);
  const winners = last.games.map((g: any) => {
    if (!g.a) return g.h; if (!g.h) return g.a;
    const m = ms.find((x) => x.home === g.h && x.away === g.a);
    return m.winner || (m.result.penalties && m.result.penalties.winner);
  });
  if (winners.length === 1) return await finish(winners[0]);
  const games = [];
  for (let i = 0; i < winners.length; i += 2) games.push({ h: winners[i], a: winners[i + 1] });
  sched.rounds.push({ stage: 'ko', label: koLabel(winners.length), games });
  return await goRound(R + 1);
}
