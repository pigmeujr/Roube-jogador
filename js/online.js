/* =========================================================================
   MODO ONLINE — salas privadas com amigos (Supabase: Auth anônima, Postgres,
   Realtime e a Edge Function "game", que valida as regras e simula as partidas).
   O navegador nunca grava resultados: só envia ações e mostra o que o servidor gravou.
   ========================================================================= */

const ON = {
  client: null, user: null, nickname: '', ready: false, error: '',
  roomId: null, room: null, players: [], squads: {}, matches: [], transfers: [], myTactic: null,
  channel: null, online: {}, edit: null, seen: new Set(), anim: null, ranking: null, myRooms: null,
  stealPos: 'ALL', refreshT: null, busy: false,
};
const ON_ROOM_KEY = 'roc_online_room';

function onConfigured() { const c = window.ONLINE_CONFIG || {}; return !!(c.url && c.anonKey && window.supabase); }

/* ---------- conexão e autenticação ---------- */
async function onInit() {
  if (ON.ready || !onConfigured()) return;
  try {
    // ?perfil=2 na URL usa um login separado (para testar dois jogadores no mesmo computador)
    const perfil = new URLSearchParams(location.search).get('perfil');
    const auth = { persistSession: true, autoRefreshToken: true };
    if (perfil && /^[a-z0-9]{1,12}$/i.test(perfil)) auth.storageKey = 'roc-online-perfil-' + perfil;
    ON.client = window.supabase.createClient(ONLINE_CONFIG.url, ONLINE_CONFIG.anonKey, { auth });
    let { data: { session } } = await ON.client.auth.getSession();
    if (!session) {
      const { data, error } = await ON.client.auth.signInAnonymously();
      if (error) throw error;
      session = data.session;
    }
    ON.user = session.user;
    ON.token = session.access_token;
    ON.client.auth.onAuthStateChange((_e, s) => { if (s) ON.token = s.access_token; });
    // fechou a página no meio do jogo: avisa o servidor para o bot assumir logo
    window.addEventListener('pagehide', onLeaving);
    document.addEventListener('visibilitychange', onLeaving);
    const { data: prof } = await ON.client.from('profiles').select('nickname').eq('id', ON.user.id).maybeSingle();
    ON.nickname = prof ? prof.nickname : '';
    ON.ready = true; ON.error = '';
    // reconexão: ao voltar a ficar online ou visível, recarrega a sala
    window.addEventListener('online', () => onRefresh(true));
    // ao voltar para a aba, renova o login antes de recarregar (no celular o token pode ter expirado em segundo plano)
    document.addEventListener('visibilitychange', async () => { if (document.hidden) return; try { const { data } = await ON.client.auth.getSession(); if (!data.session || data.session.expires_at * 1000 < Date.now() + 60000) await ON.client.auth.refreshSession(); } catch (_) { } onRefresh(true); onPing(); });
  } catch (e) {
    console.error(e);
    ON.error = /anonymous/i.test(e.message || '') ? 'O login anônimo está desativado no Supabase (Authentication → Sign In / Providers → "Allow anonymous sign-ins").' : 'Não foi possível conectar ao servidor online. Verifique a internet e tente de novo.';
  }
}

/* Chama a função do servidor */
async function onCall(action, payload = {}) {
  const t0 = Date.now();
  const { data, error } = await ON.client.functions.invoke('game', { body: { action, ...payload }, headers: { 'x-region': (window.ONLINE_CONFIG && ONLINE_CONFIG.functionRegion) || 'us-east-2' } });
  if (error) {
    let msg = 'Falha de comunicação com o servidor.';
    try { const j = await error.context.json(); if (j && j.error) msg = j.error; } catch (_) { }
    throw new Error(msg);
  }
  if (data && data.error) throw new Error(data.error);
  // diferença entre o relógio do aparelho e o do servidor (o jogo ao vivo anda pelo relógio do servidor)
  if (data && data.now) { const rtt = Date.now() - t0; if (ON.clockRtt == null || rtt <= ON.clockRtt * 1.5 + 50) { ON.clockOff = data.now - (t0 + rtt / 2); ON.clockRtt = Math.min(rtt, ON.clockRtt == null ? rtt : ON.clockRtt); } }
  return data;
}
async function onAct(action, payload, okMsg) {
  if (ON.busy) return null;
  ON.busy = true; document.body.classList.add('on-busy');
  try { const r = await onCall(action, payload); if (okMsg) toast(okMsg); return r || {}; }
  catch (e) { toast(e.message); return null; }
  finally { ON.busy = false; document.body.classList.remove('on-busy'); }
}

/* ---------- sala: carregar e sincronizar (Realtime) ---------- */
const ON_MATCH_COLS = 'id, room_id, edition, round, home, away, home_goals, away_goals, winner, steal_status, stage, label, group_key, created_at';
async function onLoadRoom(roomId) {
  const c = ON.client;
  // várias recargas podem rodar juntas (eventos do Realtime); uma resposta atrasada não pode
  // sobrescrever dados mais novos (isso apagava a partida recém-simulada e pulava a animação)
  const seq = ON.loadSeq = (ON.loadSeq || 0) + 1;
  // partidas: só as colunas leves (sem os lances) e só da edição atual em diante; os lances (result, ~3 KB
  // cada) vêm depois e ficam guardados: só baixa de novo partida nova, ao vivo ou que mudou de situação
  const knownEd = ON.room && ON.room.id === roomId ? (ON.room.edition || 1) : 1;
  const [room, players, squads, matches, transfers, tactic, picks] = await Promise.all([
    c.from('rooms').select('*').eq('id', roomId).maybeSingle(),
    c.from('room_players').select('*').eq('room_id', roomId).order('seat'),
    c.from('squads').select('*').eq('room_id', roomId),
    c.from('matches').select(ON_MATCH_COLS).eq('room_id', roomId).gte('edition', knownEd).order('created_at'),
    c.from('transfers').select('*').eq('room_id', roomId).order('created_at'),
    c.from('tactics').select('tactic, takers').eq('room_id', roomId).eq('user_id', ON.user.id).maybeSingle(),
    c.from('draft_picks').select('*').eq('room_id', roomId).order('pick_no'),
  ]);
  // falha de rede ou login expirado (comum ao voltar de outro app no celular): não é sala encerrada
  const err = [room, players, squads, matches, transfers, tactic, picks].find(r => r.error);
  if (err) { ON.lastErr = err.error; return null; }
  if (!room.data) return false;
  if (seq < (ON.appliedSeq || 0) || ON.roomId !== roomId) return true; // resposta velha: ignora
  // lances das partidas: usa os guardados e baixa só o que falta
  const cache = ON.resCache = ON.resCache && ON.resCache.room === roomId ? ON.resCache : { room: roomId, by: {} };
  const ed0 = room.data.edition || 1;
  const need = (matches.data || []).filter(m => (m.edition || 1) === ed0 && (!cache.by[m.id] || cache.by[m.id].st !== m.steal_status || m.steal_status === 'live' || cache.by[m.id].g !== m.home_goals + ':' + m.away_goals)).map(m => m.id);
  if (need.length) {
    const r = await c.from('matches').select('id, result').in('id', need);
    if (r.error) { ON.lastErr = r.error; return null; }
    const st = Object.fromEntries((matches.data || []).map(m => [m.id, m]));
    for (const x of r.data || []) { const m = st[x.id]; cache.by[x.id] = { result: x.result, st: m.steal_status, g: m.home_goals + ':' + m.away_goals }; }
    if (seq < (ON.appliedSeq || 0) || ON.roomId !== roomId) return true;
  }
  (matches.data || []).forEach(m => { const x = cache.by[m.id]; m.result = x ? x.result : { events: [], stats: {}, added: 3 }; });
  ON.appliedSeq = seq;
  ON.room = room.data; ON.players = players.data || []; ON.picks = picks.data || [];
  ON.squads = Object.fromEntries((squads.data || []).map(s => [s.user_id, s]));
  const prevIds = new Set(ON.matches.map(m => m.id));
  const ed = room.data.edition || 1, ofEd = x => (x.edition || 1) === ed;
  ON.matches = (matches.data || []).filter(ofEd); ON.transfers = (transfers.data || []).filter(ofEd);
  ON.myTactic = tactic.data ? tactic.data.tactic : (ON.myTactic || { style: 'posse', mentality: 'equilibrada' });
  ON.myTakers = tactic.data && Array.isArray(tactic.data.takers) ? tactic.data.takers : (ON.myTakers || []);
  // partida nova chegou: mostra a simulação ao vivo (igual para os dois, vem do servidor)
  // (minha partida da rodada atual que eu ainda não vi; sem depender do relógio do aparelho)
  const fresh = ON.matches.filter(m => !prevIds.has(m.id) && !ON.seen.has(m.id));
  ON.matches.forEach(m => ON.seen.add(m.id));
  // jogo ao vivo agora (também ao reabrir o site no meio dele): entra na transmissão no minuto em que ela está
  ON.animDone = ON.animDone || new Set();
  const liveNow = ON.matches.filter(m => onMatchLive(m) && onServerNow() < onSettleAt(m) && !ON.animDone.has(m.id));
  const myFresh = liveNow.find(onIsPlayer) || (ON.loaded === roomId && fresh.find(m => onIsPlayer(m) && m.round >= ON.room.round - 1)); // empate sem roubo já avança a rodada
  if (myFresh && ON.anim === null) ON.anim = { id: myFresh.id };
  // quem ficou de fora (folga, eliminado, outro grupo) assiste ao vivo os jogos da rodada, sem spoiler
  const amMember = ON.players.some(p => p.user_id === ON.user.id);
  const specFresh = !myFresh && amMember && (liveNow.length ? liveNow : ON.loaded === roomId ? fresh.filter(m => !onIsPlayer(m) && m.round >= ON.room.round - 1) : []);
  if (specFresh && specFresh.length && ON.anim === null) ON.anim = { spec: true, ids: specFresh.map(m => m.id) };
  // cópia editável da minha escalação (se não houver mudanças locais pendentes)
  const mine = ON.squads[ON.user.id];
  if (mine && (!ON.edit || !ON.edit.dirty || ON.edit.room !== roomId)) ON.edit = { room: roomId, formation: mine.formation, lineup: [...mine.lineup], bench: [...mine.bench], tactic: { ...ON.myTactic }, sel: null, dirty: false };
  return true;
}
function onIsPlayer(m) { return m.home === ON.user.id || m.away === ON.user.id; }

async function onOpenRoom(roomId) {
  onStartTicker();
  ON.roomId = roomId; ON.matches = []; ON.seen = new Set(); ON.edit = null; ON.anim = null; ON.loaded = null;
  try { localStorage.setItem(ON_ROOM_KEY, roomId); } catch (_) { }
  let ok = await onLoadRoom(roomId);
  if (ok === null) { try { await ON.client.auth.refreshSession(); } catch (_) { } ok = await onLoadRoom(roomId); }
  ON.matches.forEach(m => ON.seen.add(m.id));
  ON.loaded = roomId; // a partir daqui, partidas novas da minha rodada passam ao vivo
  if (ok === null) { toast('Sem conexão com o servidor. Tente de novo.'); ON.roomId = null; go('online'); return; }
  if (!ok) { toast('Sala não encontrada.'); onForgetRoom(); go('online'); return; }
  onSubscribe(roomId);
  onStartPing();
  go('oroom');
}
function onForgetRoom() {
  clearInterval(ON.pingT); ON.pingT = null;
  if (ON.channel) { ON.client.removeChannel(ON.channel); ON.channel = null; }
  ON.roomId = null; ON.room = null; ON.online = {};
  try { localStorage.removeItem(ON_ROOM_KEY); } catch (_) { }
}
function onSubscribe(roomId) {
  if (ON.channel) ON.client.removeChannel(ON.channel);
  const ch = ON.client.channel('room:' + roomId, { config: { presence: { key: ON.user.id } } });
  const changed = () => onRefresh();
  ['room_players', 'squads', 'matches', 'transfers', 'draft_picks'].forEach(t => ch.on('postgres_changes', { event: '*', schema: 'public', table: t, filter: `room_id=eq.${roomId}` }, changed));
  ch.on('postgres_changes', { event: '*', schema: 'public', table: 'rooms', filter: `id=eq.${roomId}` }, changed);
  ch.on('presence', { event: 'sync' }, () => { ON.online = ch.presenceState(); if (UI.screen === 'oroom') onRenderKeepScroll(); });
  ch.on('presence', { event: 'leave' }, () => { clearTimeout(ON.leaveT); clearTimeout(ON.leaveT2); ON.leaveT = setTimeout(onPing, 11500); ON.leaveT2 = setTimeout(onPing, 16500); });
  ch.subscribe(async (status) => {
    if (status === 'SUBSCRIBED') { await ch.track({ nickname: ON.nickname, at: Date.now() }); onRefresh(true); }
    if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') setTimeout(() => { if (ON.roomId === roomId) onSubscribe(roomId); }, 2500); // reconecta
  });
  ON.channel = ch;
}
/* Sinal de presença: a cada 15 s avisa o servidor que estou na sala.
   Quem some por mais de 1 minuto passa a ser controlado por um bot (draft, escalação e roubo). */
function onPing() {
  const room = ON.room;
  if (!ON.roomId || !room || ['finished', 'closed'].includes(room.status)) return;
  onCall('ping', { room_id: ON.roomId }).catch(() => { });
}
function onLeaving(ev) {
  const soft = ev && ev.type === 'visibilitychange';
  if (soft && !document.hidden) return;
  // aba em segundo plano que continua viva (computador) confirma logo que está aqui; celular congelado não consegue
  if (soft) { clearTimeout(ON.hideT1); clearTimeout(ON.hideT2); ON.hideT1 = setTimeout(onPing, 5000); ON.hideT2 = setTimeout(onPing, 10000); }
  const room = ON.room;
  if (!ON.roomId || !room || !ON.token || !['draft', 'lineups', 'result'].includes(room.status)) return;
  const url = ONLINE_CONFIG.url + '/functions/v1/game';
  const body = JSON.stringify({ action: 'leaving', room_id: ON.roomId, token: ON.token, soft });
  try { if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: 'text/plain' }))) return; } catch (_) { }
  try { fetch(url, { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }); } catch (_) { }
}
function onStartPing() { clearInterval(ON.pingT); onPing(); ON.pingT = setInterval(onPing, 15000); }
function onRefresh(now) {
  if (!ON.roomId || !ON.client) return;
  clearTimeout(ON.refreshT); clearTimeout(ON.retryT);
  ON.refreshT = setTimeout(async () => {
    const roomId = ON.roomId;
    let ok = await onLoadRoom(roomId);
    // sala sumiu ou deu erro: renova o login e confere de novo antes de tirar o jogador da sala
    for (let i = 0; ok !== true && i < 3 && ON.roomId === roomId; i++) {
      try { await ON.client.auth.refreshSession(); } catch (_) { }
      await new Promise(r => setTimeout(r, 1500 * (i + 1)));
      if (ON.roomId !== roomId) return;
      ok = await onLoadRoom(roomId);
    }
    if (ON.roomId !== roomId) return;
    if (ok === null) { ON.retryT = setTimeout(() => onRefresh(true), 5000); return; } // sem conexão: continua na sala e tenta de novo
    if (ok === true && ON.room && ON.room.status === 'closed') ok = false; // encerrada pelo anfitrião ou por ficar parada
    if (!ok) { toast('A sala foi encerrada.'); onForgetRoom(); if (UI.screen === 'oroom') go('online'); return; }
    if (UI.screen === 'oroom') onRenderKeepScroll();
  }, now ? 0 : 150);
}
function onRenderKeepScroll() {
  if (UI.timer && ON.anim) return;
  const y = window.scrollY, pl = document.querySelector('.pool-list'), py = pl ? pl.scrollTop : 0;
  render(); window.scrollTo(0, y);
  const pl2 = py && document.querySelector('.pool-list'); if (pl2) pl2.scrollTop = py;
}

/* ---------- helpers ---------- */
const onMe = () => ON.players.find(p => p.user_id === ON.user.id);
const onOpp = () => { const g = onMyGame && ON.room && onMyGame(); const id = g ? (g.h === ON.user.id ? g.a : g.h) : (() => { const m = [...ON.matches].reverse().find(onIsPlayer); return m ? (m.home === ON.user.id ? m.away : m.home) : null; })(); return ON.players.find(p => id ? p.user_id === id : p.user_id !== ON.user.id); };
const onIsOnline = uid => !!ON.online[uid];
// fora da sala durante o jogo: o bot do servidor joga por ele depois de 1 minuto
const onBotNote = p => (ON.room && ['draft', 'lineups', 'result'].includes(ON.room.status) && p.user_id !== ON.user.id ? 'Offline · 🤖 o bot joga por ele' : 'Offline');
const onClub = p => (p && p.club_id && CLUBS[p.club_id]) || null;
function onCrest(p, size) {
  const c = onClub(p);
  if (c) return crest(c, size);
  return crestSVG({ id: 'ME', name: p ? p.nickname : '?', c1: '#009c3b', c2: '#ffdf00', short: (p ? p.nickname : '?').slice(0, 2).toUpperCase() }, size);
}
const onName = uid => { const p = ON.players.find(x => x.user_id === uid); return p ? p.nickname : '?'; };
function onSquadOvr(s) { return s && s.lineup && s.lineup.length === 11 ? teamProfile(s.lineup, s.formation).ovr : 0; }
function onRecordFor(uid) { return ON.players.find(p => p.user_id === uid) || { wins: 0, draws: 0, losses: 0 }; }
// convite sempre pelo endereço público (links de prévia da Vercel pedem login)
const PUBLIC_URL = 'https://roube-jogador.vercel.app/';
const onClubF = () => ON.draftClub && ON.draftClub !== 'ALL';
function onShare() {
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:';
  return `${local ? location.origin + location.pathname : PUBLIC_URL}?sala=${ON.room.code}`;
}

/* =========================================================================
   TELA: MODO ONLINE (entrada, criar/entrar, ranking)
   ========================================================================= */
SCREENS.online = () => {
  if (!onConfigured()) return onSetupHTML();
  if (!ON.ready) {
    post = async () => { await onInit(); if (UI.screen === 'online') render(); if (ON.ready) onLoadHome(); };
    return `<div class="page-head"><button class="btn ghost sm" data-act="nav" data-to="menu">← Menu</button><div><h2>Modo Online</h2><p class="muted">${ON.error ? esc(ON.error) : 'Conectando ao servidor…'}</p></div></div>
      ${ON.error ? '<button class="btn primary" data-act="on-retry">Tentar de novo</button>' : '<div class="on-spinner"></div>'}`;
  }
  if (!ON.nickname) return `<div class="page-head"><button class="btn ghost sm" data-act="nav" data-to="menu">← Menu</button><div><h2>Modo Online</h2><p class="muted">Escolha como seus amigos vão te ver.</p></div></div>
    <section class="panel on-card"><h3 class="panel-title">Seu apelido</h3>
      <div class="on-row"><input id="on-nick" maxlength="20" placeholder="Ex.: Yan" aria-label="Apelido"><button class="btn primary" data-act="on-nick">Salvar</button></div></section>`;
  if (!ON.ranking) post = onLoadHome;
  const r = ON.ranking || [];
  const rooms = ON.myRooms || [];
  return `<div class="page-head"><button class="btn ghost sm" data-act="nav" data-to="menu">← Menu</button>
      <div><h2>🌐 Modo Online</h2><p class="muted">Jogando como <b>${esc(ON.nickname)}</b> · <a href="#" data-act="on-rename">trocar apelido</a></p></div></div>
    <div class="on-grid">
      <section class="panel on-card">
        <h3 class="panel-title">Criar sala</h3>
        <p class="muted small">Você vira o anfitrião e recebe um código para mandar aos amigos.</p>
        <div class="set-group"><label>Formato da competição</label>
          <div class="fmt-grid">${Object.entries(FORMAT_INFO).map(([k, f]) => `<button class="style-btn ${onNewFormat() === k ? 'on' : ''}" data-act="on-format" data-v="${k}"><span class="sb-top"><span class="sb-ic">${f.icon}</span><b>${f.name}</b></span><small>${f.desc}</small></button>`).join('')}</div></div>
        <div class="set-group"><label>Número de participantes</label>
          <div class="seg">${[2, 3, 4, 6, 8].map(n => `<button class="${onNewPlayers() === n ? 'on' : ''}" ${onNewFormat() === 'groups' && n < 4 ? 'disabled' : ''} data-act="on-players" data-v="${n}">${n}</button>`).join('')}</div>
          ${onNewFormat() === 'groups' ? `<p class="hint">${onNewPlayers() <= 5 ? 'Grupo único; os 2 primeiros fazem a final.' : 'Dois grupos; os 2 primeiros de cada vão às semifinais.'}</p>` : ''}</div>
        ${onNewFormat() !== 'knockout' ? `<div class="set-group"><label>${onNewFormat() === 'groups' ? 'Jogos na fase de grupos' : 'Turnos'}</label>
          <div class="seg">${[[1, 'Turno único'], [2, 'Ida e volta']].map(([v, l]) => `<button class="${(ON.newLegs || 1) === v ? 'on' : ''}" data-act="on-legs" data-v="${v}">${l}</button>`).join('')}</div></div>` : ''}
        <div class="set-group"><label>Orçamento de cada participante</label>
          <div class="seg">${ON_BUDGETS.map(([b, l]) => `<button class="${(ON.newBudget || 135) === b ? 'on' : ''} ${b === 800 ? 'super' : ''}" data-act="on-budget" data-v="${b}">${l} · €${b} mi</button>`).join('')}</div>${(ON.newBudget || 135) === 800 ? ON_SUPER_HINT : ''}</div>
        <div class="set-group"><label>Tempo para cada escolha no draft</label>
          <div class="seg">${[30, 60, 90].map(s => `<button class="${(ON.newSecs || 60) === s ? 'on' : ''}" data-act="on-pick-secs" data-v="${s}">${s} s</button>`).join('')}</div></div>
        <button class="btn primary big block" data-act="on-create">Criar sala</button>
      </section>
      <section class="panel on-card">
        <h3 class="panel-title">Entrar numa sala</h3>
        <p class="muted small">Digite o código de 6 letras que o anfitrião te mandou.</p>
        <div class="on-row"><input id="on-code" maxlength="6" placeholder="EX: K7P2QX" value="${esc(ON.pendingCode || '')}" style="text-transform:uppercase;letter-spacing:3px;font-weight:800" aria-label="Código da sala"><button class="btn primary" data-act="on-join">Entrar</button></div>
      </section>
    </div>
    ${rooms.length ? `<section class="panel"><h3 class="panel-title">Suas salas</h3><div class="sched">${rooms.map(x => `<button class="ml-row" data-act="on-open" data-id="${x.id}"><span class="sr-n">${esc(x.code)}</span><span class="sr-name"><b>${x.vs.length ? 'vs ' + esc(x.vs.join(', ')) : 'Aguardando amigo'}</b><small>${onStatusLabel(x.status)} · Rodada ${x.round || '-'}${onCloseAt(x) ? ' · ⏳ fecha em ' + onCloseSpan(x) : ''}</small></span><span class="res-badge next">ABRIR</span></button>`).join('')}</div></section>` : ''}
    <section class="panel"><h3 class="panel-title">🏅 Ranking de amigos</h3>
      ${r.length ? `<div class="table-wrap"><table class="league"><thead><tr><th>#</th><th class="tl">Jogador</th><th>P</th><th>J</th><th>V</th><th>E</th><th>D</th><th>SG</th><th>🦹</th></tr></thead><tbody>
        ${r.map((x, i) => `<tr class="${x.user_id === ON.user.id ? 'me' : ''}"><td><span class="pos">${i + 1}</span></td><td class="tl"><b>${esc(x.nickname)}</b></td><td><b>${x.points}</b></td><td>${x.played}</td><td>${x.wins}</td><td>${x.draws}</td><td>${x.losses}</td><td>${x.goals_for - x.goals_against}</td><td>${x.stolen}</td></tr>`).join('')}
      </tbody></table></div><p class="hint">Considera todas as partidas online de você e de quem já jogou com você. 🦹 = jogadores roubados.</p>` : '<p class="empty">Jogue partidas online para aparecer no ranking.</p>'}
    </section>`;
};
function onNewFormat() { return ON.newFormat || 'league'; }
function onNewPlayers() { return ON.newPlayers || 2; }
/* Sala parada fecha sozinha (mesmos prazos do servidor): 30 min na espera, 3 dias com o jogo em andamento.
   Qualquer mudança na sala recomeça a contagem. */
const ON_IDLE_LOBBY_MS = 30 * 60000, ON_IDLE_GAME_MS = 3 * 24 * 3600000;
function onCloseAt(room) { return ['lobby', 'draft', 'lineups', 'result'].includes(room.status) ? new Date(room.updated_at).getTime() + (room.status === 'lobby' ? ON_IDLE_LOBBY_MS : ON_IDLE_GAME_MS) : 0; }
function onLeftText(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600);
  if (h >= 24) return Math.floor(h / 24) + ' d ' + (h % 24) + ' h';
  if (h) return h + ' h ' + Math.floor(s % 3600 / 60) + ' min';
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
function onCloseSpan(room) { const at = onCloseAt(room); return at ? `<b class="close-left" data-close-at="${at}">${onLeftText(at - onServerNow())}</b>` : ''; }
function onIdleTick() {
  const now = onServerNow();
  document.querySelectorAll('[data-close-at]').forEach(el => {
    const left = +el.dataset.closeAt - now, t = onLeftText(left);
    if (el.textContent !== t) el.textContent = t;
    el.classList.toggle('warn', left <= 5 * 60000);
  });
  // zerou: pede para fechar (o servidor confere o prazo; se falhar, tenta de novo em 5 s)
  const room = ON.room, at = room && ON.roomId === room.id ? onCloseAt(room) : 0;
  if (!at || now < at || now < (ON.idleAskAt || 0)) return;
  ON.idleAskAt = now + 5000;
  onCall('close_idle', { room_id: room.id }).then(() => onRefresh(true)).catch(() => { });
}
function onStatusLabel(s) { return { lobby: 'Na sala de espera', draft: 'Montando elencos', lineups: 'Escalações', result: 'Pós-jogo', finished: 'Competição encerrada', closed: 'Encerrada' }[s] || s; }
async function onLoadHome() {
  if (!ON.ready || !ON.nickname) return;
  onStartTicker();
  const [rk, mine] = await Promise.all([
    ON.client.rpc('friends_ranking'),
    ON.client.from('room_players').select('room_id, rooms(id, code, status, round, updated_at)').eq('user_id', ON.user.id),
  ]);
  ON.ranking = rk.data || [];
  const rooms = (mine.data || []).map(x => x.rooms).filter(r => r && r.status !== 'closed' && !(onCloseAt(r) && onCloseAt(r) <= onServerNow())).sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  const ids = rooms.map(r => r.id);
  let opps = [];
  if (ids.length) { const { data } = await ON.client.from('room_players').select('room_id, nickname, user_id').in('room_id', ids); opps = data || []; }
  ON.myRooms = rooms.map(r => ({ ...r, vs: opps.filter(o => o.room_id === r.id && o.user_id !== ON.user.id).map(o => o.nickname) }));
  if (UI.screen === 'online') render();
}
function onSetupHTML() {
  return `<div class="page-head"><button class="btn ghost sm" data-act="nav" data-to="menu">← Menu</button><div><h2>Modo Online</h2><p class="muted">O servidor online ainda não foi configurado.</p></div></div>
    <section class="panel"><p>Preencha <code>js/online-config.js</code> com a URL e a anon key do seu projeto Supabase e publique o banco e a função (veja o README).</p></section>`;
}

/* =========================================================================
   TELA: SALA (lobby → draft → escalações/partida → roubo)
   ========================================================================= */
SCREENS.oroom = () => {
  const room = ON.room;
  if (!room) { setTimeout(() => go('online')); return ''; }
  if (ON.anim && ON.anim.spec) { post = onPlaySpec; return onSpecHTML(); }
  if (ON.anim) { post = onPlayAnim; return onAnimHTML(); }
  const me = onMe();
  const head = `<div class="page-head on-head">
    <button class="btn ghost sm" data-act="on-back">← Salas</button>
    <div><h2>Sala <span class="room-code" data-act="on-copy" title="Copiar código">${esc(room.code)} 📋</span></h2>
      <p class="muted">${onStatusLabel(room.status)}${room.round ? ' · Rodada ' + room.round : ''} · Orçamento €${room.budget} mi</p></div>
    <div class="on-head-btns">${room.host === ON.user.id && room.status !== 'lobby' ? '<button class="btn ghost sm" data-act="on-close">Encerrar sala</button>' : ''}<button class="btn ghost sm" data-act="on-leave">Sair</button></div>
  </div>`;
  const leftWarn = ON.players.filter(p => p.left_room && p.user_id !== ON.user.id).map(p => `<div class="panel on-warn">⚠️ ${esc(p.nickname)} saiu da sala. A partida fica pausada até ele voltar usando o código <b>${esc(room.code)}</b>.</div>`).join('');
  let body = '';
  if (room.status === 'lobby') body = onLobbyHTML();
  else if (room.status === 'draft') body = onTurnDraftHTML();
  else body = onMatchdayHTML();
  return head + leftWarn + body;
};

function onPlayersList() {
  return `<div class="on-players">${ON.players.map(p => `<div class="on-player ${p.left_room ? 'left' : ''}">
    <span class="dot ${onIsOnline(p.user_id) ? 'on' : ''}" title="${onIsOnline(p.user_id) ? 'Online' : 'Offline'}"></span>
    ${onCrest(p, 30)}<span class="on-pn"><b>${esc(p.nickname)}</b>${!onIsOnline(p.user_id) && ON.room.status !== 'lobby' && ON.room.status !== 'finished' ? '<small title="Fora da sala: o bot joga por ele">🤖 bot</small>' : ''}${p.user_id === ON.room.host ? '<span class="host">👑 Anfitrião</span>' : ''}${p.user_id === ON.user.id ? '<small>você</small>' : ''}<small class="pf">${onFormOf(p.user_id)}</small></span>
    ${ON.room.status === 'lobby' ? (p.user_id === ON.room.host ? '<span class="res-badge next">HOST</span>' : `<span class="res-badge ${p.ready ? 'w' : 'up'}">${p.ready ? 'PRONTO' : 'AGUARDANDO'}</span>`) : ''}
  </div>`).join('')}
  ${Array.from({ length: Math.max(0, ON.room.max_players - ON.players.length) }, () => '<div class="on-player empty"><span class="dot"></span><span class="muted">Vaga livre — mande o código para um amigo</span></div>').join('')}</div>`;
}
function onLobbyHTML() {
  const room = ON.room, me = onMe(), isHost = room.host === ON.user.id;
  const others = ON.players.filter(p => p.user_id !== room.host && !p.left_room);
  const canStart = isHost && others.length >= 1 && others.every(p => p.ready);
  return `<div class="on-grid">
    <section class="panel on-card"><h3 class="panel-title">Convide seu amigo</h3>
      <div class="invite"><div class="invite-code">${esc(room.code)}</div>
        <div class="btn-row"><button class="btn primary" data-act="on-copy">📋 Copiar código</button><button class="btn ghost" data-act="on-copy-link">🔗 Copiar link</button></div>
        <p class="muted small">Seu amigo abre o jogo, entra em <b>Modo Online → Entrar numa sala</b> e digita o código (ou abre o link).</p></div>
      <div class="idle-close"><span>⏳ A sala fecha sozinha em ${onCloseSpan(room)}<small class="muted">Se alguém entrar ou mudar algo, o tempo recomeça.</small></span><button class="btn ghost sm" data-act="on-keep-open">Manter aberta</button></div>
      ${isHost ? '<button class="btn ghost sm cfg-btn" data-act="on-cfg-open" data-mode="lobby">⚙️ Configurações do campeonato</button>' : ''}
      <div class="fmt-sum">${(FORMAT_INFO[room.format] || FORMAT_INFO.league).icon} <b>${(FORMAT_INFO[room.format] || FORMAT_INFO.league).name}</b>${room.format !== 'knockout' && room.legs === 2 ? ' · ida e volta' : ''} · até ${room.max_players} participantes · ${room.budget === 800 ? "🌟 Super times (€800 mi)" : "€" + room.budget + " mi"} · ${room.pick_seconds} s por escolha<br><small class="muted">${(FORMAT_INFO[room.format] || FORMAT_INFO.league).desc}${room.format === 'groups' ? ' (mínimo de 4 participantes)' : ''}</small></div></section>
    <section class="panel on-card"><h3 class="panel-title">Jogadores na sala <span class="count">${ON.players.length}/${room.max_players}</span></h3>
      ${onPlayersList()}
      <h4 class="pd-h">Seu escudo ${me && me.club_id ? '· ' + esc(CLUBS[me.club_id].name) : '(se não escolher, sorteamos um)'}</h4>
      ${onClubGroups().map(([g, list]) => `<div class="crest-group"><small class="muted">${esc(g)}</small><div class="crest-pick">${[...list].sort((x, y) => x.name.localeCompare(y.name)).map(c => { const owner = ON.players.find(p => p.club_id === c.id); const mine = owner && owner.user_id === ON.user.id; return `<button class="cp ${mine ? 'on' : ''}" ${owner && !mine ? 'disabled' : ''} data-act="on-club" data-v="${c.id}" title="${esc(c.name)}${owner && !mine ? ' — escolhido por ' + esc(owner.nickname) : ''}">${crest(c, 28)}</button>`; }).join('')}</div></div>`).join('')}
      <h4 class="pd-h">Sua formação · ${onFormOf(ON.user.id)}</h4>
      <div class="seg form-pick">${Object.keys(FORMATIONS).map(f => `<button class="${onFormOf(ON.user.id) === f ? 'on' : ''}" data-act="on-formation" data-v="${f}">${f}</button>`).join('')}</div>
      <div class="form-preview">${fieldHTML(Array(11).fill(null), onFormOf(ON.user.id), { small: true })}</div>
      <p class="hint">No draft, na sua vez você escolhe qualquer posição que ainda falta na sua formação (11 titulares) e, nas 3 últimas rodadas, os reservas. Cada participante escolhe a sua formação.</p>
      <div class="btn-row">${isHost ? `<button class="btn primary big block" data-act="on-start" ${canStart ? '' : 'disabled'}>${canStart ? '⚽ Iniciar partida' : others.length ? 'Aguardando todos ficarem prontos' : 'Aguardando um amigo entrar'}</button>`
      : `<button class="btn ${me && me.ready ? 'ghost' : 'primary'} big block" data-act="on-ready" data-v="${me && me.ready ? '0' : '1'}">${me && me.ready ? 'Cancelar pronto' : '✅ Estou pronto'}</button><p class="hint">O anfitrião inicia quando todos estiverem prontos.</p>`}</div>
    </section></div>`;
}
/* Verbas da sala. 🌟 Super times: dinheiro de sobra (o melhor time possível custa uns €550 mi),
   então todo mundo monta time de craques e quem decide é a tática. */
const ON_BUDGETS = [[800, '🌟 Super'], [170, 'Fácil'], [135, 'Normal'], [115, 'Difícil']];
const ON_SUPER_HINT = '<p class="hint super-hint">🌟 <b>Super times:</b> €800 mi para cada um. Dá para pegar só craque; o draft vira disputa pelos melhores e a partida é decidida na tática (estilo, mentalidade, trocas durante o jogo e pênaltis).</p>';
/* ---------- draft por turnos (mesma regra do servidor) ---------- */
const DRAFT_FORMATION = '4-3-3';
const DRAFT_SEQ = draftSeq(DRAFT_FORMATION); // 11 rodadas de titulares (vale para qualquer formação)
const DRAFT_ROUNDS = DRAFT_SEQ.length + DRAFT_BENCH; // + 3 rodadas de reserva, qualquer posição (vagas 11, 12, 13)
// no online entram todos os jogadores: Brasileirão, Libertadores, Sul-Americana e Mundial
const CHEAPEST_ANY = Object.values(PLAYERS).sort((a, b) => a.value - b.value || b.ovr - a.ovr);
const ON_CHEAPEST = Object.fromEntries(POS_LIST.map(r => [r, CHEAPEST_ANY.filter(p => p.pos === r)]));
// filtro de times do draft, agrupado por competição
const onClubGroups = () => { const ids = d => new Set(d.map(c => c.id)); const sula = ids(typeof SULA_DATA !== 'undefined' ? SULA_DATA : []), mun = ids(typeof MUNDIAL_DATA !== 'undefined' ? MUNDIAL_DATA : []); const all = Object.values(CLUBS); return [['Brasileirão', CLUB_LIST], ['Libertadores / Sul-Americana', all.filter(c => sula.has(c.id))], ['Mundial', all.filter(c => mun.has(c.id))]]; };
/* formação que cada participante escolheu no lobby */
function onFormOf(uid) { const p = ON.players.find(x => x.user_id === uid); return p && FORMATIONS[p.formation] ? p.formation : DRAFT_FORMATION; }
function onDraftTurn(k) {
  const order = ON.room.draft_order || [], n = order.length;
  const round = Math.floor(k / n), i = k % n;
  const uid = order[((i - round) % n + n) % n], form = onFormOf(uid), seq = draftSeq(form);
  if (round >= seq.length) return { uid, round, slot: round, form, seq, bench: true }; // reserva
  return { uid, round, slot: null, form, seq, bench: false }; // titular: escolhe qualquer vaga que falta
}
/* vagas de titular já preenchidas por um participante */
function onSlotsOf(uid) { return ON.picks.filter(p => p.user_id === uid && p.slot < 11).map(p => p.slot); }
/* tira uma ocorrência de cada função de uma lista de funções */
function onWithout(roles, role) { const i = roles.indexOf(role); return i < 0 ? roles : [...roles.slice(0, i), ...roles.slice(i + 1)]; }
function onRoundOrder(round) { const o = ON.room.draft_order || [], n = o.length; return o.map((_, i) => o[((i - round) % n + n) % n]); }
function onPicksOf(uid) { const lineup = Array(11).fill(null); ON.picks.filter(p => p.user_id === uid && p.slot < 11).forEach(p => { lineup[p.slot] = p.player_id; }); return lineup; }
function onBenchPicksOf(uid) { return ON.picks.filter(p => p.user_id === uid && p.slot >= 11).sort((a, b) => a.slot - b.slot).map(p => p.player_id); }
function onDraftMinCost(roles, taken, pickedOut = null) {
  const used = new Set(taken); let total = 0;
  for (const r of roles) { const p = (r === 'ANY' ? CHEAPEST_ANY : ON_CHEAPEST[r]).find(x => !used.has(x.id)); if (p) { used.add(p.id); total += p.value; if (pickedOut) pickedOut.add(p.id); } }
  return total;
}
function onTurnDraftHTML() {
  const room = ON.room, order = room.draft_order || [], n = order.length;
  const total = n * DRAFT_ROUNDS, k = room.draft_pick;
  if (!n || k >= total) return '<section class="panel"><p class="empty">Finalizando o draft…</p></section>';
  const turn = onDraftTurn(k), myTurn = turn.uid === ON.user.id;
  const taken = new Set(ON.picks.map(p => p.player_id));
  const myLineup = onPicksOf(ON.user.id);
  const myBench = onBenchPicksOf(ON.user.id);
  const mine = [...myLineup.filter(Boolean), ...myBench];
  const spent = mine.reduce((s, id) => s + PLAYERS[id].value, 0);
  const myNextRound = onMyNextRound(k);
  const myForm = onFormOf(ON.user.id), mySeq = draftSeq(myForm), myF = FORMATIONS[myForm];
  const mySlots = onSlotsOf(ON.user.id), myOpen = draftOpenSlots(myForm, mySlots), myOpenRoles = myOpen.map(i => myF[i].role);
  const benchDone = myBench.length, starterPhase = myOpen.length > 0; // titulares primeiro; depois os reservas
  // o que falta comprar depois de pegar alguém desta função (titular) ou depois de um reserva
  const rolesAfter = role => starterPhase ? [...onWithout(myOpenRoles, role), ...Array(DRAFT_BENCH - benchDone).fill('ANY')] : Array(Math.max(0, DRAFT_BENCH - benchDone - 1)).fill('ANY');
  const BASE = {};
  const reserveAfter = id => { const key = starterPhase ? PLAYERS[id].pos : 'RES'; let b = BASE[key]; if (!b) { const used = new Set(); b = BASE[key] = { used, cost: onDraftMinCost(rolesAfter(key), [...taken], used) }; } return b.used.has(id) ? onDraftMinCost(rolesAfter(key), [...taken, id]) : b.cost; };
  // teto da próxima escolha: o máximo que dá para gastar num jogador e ainda completar titulares e reservas
  const ceilRoles = myNextRound < 0 && !myTurn ? [] : starterPhase ? [...new Set(myOpenRoles)] : ['RES'];
  const ceilBy = Object.fromEntries(ceilRoles.map(r => [r, room.budget - spent - onDraftMinCost(rolesAfter(r), [...taken])]));
  const ceil = ceilRoles.length ? Math.max(...Object.values(ceilBy)) : null;
  const ceilRole = !ceilRoles.length ? '' : starterPhase ? 'num titular' : 'num reserva';
  const q = slug(ON.draftQ || '');
  // só aparece quem cabe no saldo (deixando o mínimo para completar titulares e reservas)
  const afford = p => myTurn ? spent + p.value + reserveAfter(p.id) <= room.budget : (ceil == null || p.value <= (ceilBy[p.pos] ?? ceil));
  // na sua vez (titular) só as posições que ainda faltam; esperando, dá para olhar todas
  const pickRoles = myTurn && !turn.bench ? myOpenRoles : null;
  const posSel = ON.draftPos && ON.draftPos !== 'ALL' && (!pickRoles || pickRoles.includes(ON.draftPos)) ? ON.draftPos : 'ALL';
  const avail = Object.values(PLAYERS).filter(p => (onClubF() ? (!pickRoles || pickRoles.includes(p.pos)) : posSel !== 'ALL' ? p.pos === posSel : (!pickRoles || pickRoles.includes(p.pos))) && (!onClubF() || p.club === ON.draftClub) && priceOk(p, ON.draftPrice) && !taken.has(p.id) && (!q || slug(p.name).includes(q) || slug(CLUBS[p.club].name).includes(q)) && afford(p)).sort((a, b) => b.ovr - a.ovr);
  const why = p => {
    if (!myTurn) return 'Aguarde sua vez';
    if (pickRoles && !pickRoles.includes(p.pos)) return 'Vaga de ' + p.pos + ' já preenchida';
    if (mine.filter(id => PLAYERS[id].club === p.club).length >= CLUB_CAP) return `Máx. ${CLUB_CAP} do clube`;
    if (spent + p.value + reserveAfter(p.id) > room.budget) return 'Não sobra p/ completar';
    return '';
  };
  const roleCount = r => myOpenRoles.filter(x => x === r).length;
  const last = ON.picks[ON.picks.length - 1];
  return `<section class="panel draft-turn ${myTurn ? 'my-turn' : ''}">
      <div class="dt-head">
        <div><div class="kicker">Escolha ${k + 1} de ${total} · ${turn.round < DRAFT_SEQ.length ? `titular ${turn.round + 1} de ${DRAFT_SEQ.length}` : `reserva ${turn.round - DRAFT_SEQ.length + 1} de ${DRAFT_BENCH}`}</div>
          <div class="dt-timer" id="dt-timer" title="Tempo para esta escolha">⏱️ --</div>
          <h2>${myTurn ? (!turn.bench ? '🟢 Sua vez! Escolha qualquer posição que falta no seu time' : '🟢 Sua vez! Escolha um reserva (qualquer posição)') : '⏳ Vez de ' + esc(onName(turn.uid))}</h2>
          <p class="muted">${myTurn ? (!turn.bench ? `Faltam: ${[...new Set(myOpenRoles)].map(r => r + (roleCount(r) > 1 ? ' ×' + roleCount(r) : '')).join(' · ')}.` : '') : `Você escolhe ${myNextRound === turn.round ? 'logo depois nesta rodada' : 'na próxima rodada'}.`}${last ? ` Última escolha: <b>${esc(onName(last.user_id))}</b> pegou <b>${esc(PLAYERS[last.player_id].name)}</b> (${PLAYERS[last.player_id].ovr})${last.auto ? ' <span class="auto-tag">automática · tempo esgotado</span>' : ''}.` : ''}</p></div>
        <div class="dt-order"><small>Ordem nesta rodada</small>${onRoundOrder(turn.round).map(u => { const done = ON.picks.some(p => p.user_id === u && Math.floor(p.pick_no / n) === turn.round); const fu = onFormOf(u); return `<span class="dt-chip ${u === turn.uid ? 'now' : ''} ${done ? 'done' : ''}" title="${fu}">${onCrest(ON.players.find(p => p.user_id === u), 18)} ${esc(onName(u))} <small>${turn.round < 11 ? 'TIT' : 'RES'}</small>${done ? ' ✓' : ''}</span>`; }).join('<i>›</i>')}</div>
      </div>
      <div class="dt-seq"><small class="muted">Sua formação ${myForm}:</small> ${[...mySeq.map(s => ({ l: myF[s].role, done: mySlots.includes(s) })), ...Array(DRAFT_BENCH).fill(0).map((_, i) => ({ l: 'RES', done: i < benchDone, res: true }))].map(x => `<span class="${x.done ? 'done' : myTurn && (x.res ? !starterPhase : true) ? 'now' : ''} ${x.res ? 'res' : ''}">${x.l}</span>`).join('')}</div>
    </section>
    <div class="draft-grid">
      <section class="panel">
        <h3 class="panel-title">${onCrest(onMe(), 26)} Seu time · ${myForm} <span class="count">${mine.length}/${11 + DRAFT_BENCH}</span></h3>
        <div class="finance"><div class="fin-grid">
          <div><small>Orçamento</small><b>${fmtMoney(room.budget)}</b></div>
          <div><small>Gasto</small><b class="spent">${fmtMoney(spent)}</b></div>
          <div><small>Saldo</small><b class="bal">${fmtMoney(room.budget - spent)}</b></div></div>${ceil != null ? `<div class="fin-ceil ${ceil < 0 ? 'warn' : ''}">💡 ${myTurn ? 'Nesta escolha' : 'Na sua próxima escolha'} você pode gastar até <b>${fmtMoney(Math.max(0, ceil))}</b> ${ceilRole} e ainda completar os titulares e os ${DRAFT_BENCH} reservas.</div>` : ''}</div>
        ${fieldHTML(myLineup, myForm)}
        <h4 class="pd-h">Reservas do draft (${myBench.length}/${DRAFT_BENCH})</h4>${myBench.length ? `<div class="bench">${myBench.map(id => card(PLAYERS[id], { cls: 'sm' })).join('')}</div>` : '<p class="empty">As 3 últimas rodadas são de reservas, de qualquer posição.</p>'}
      </section>
      <section class="panel pool">
        <div class="pool-head"><div class="pool-title">${pickRoles ? 'Posições que faltam no seu time' : 'Jogadores disponíveis'} <span class="muted">(${avail.length})</span>${myTurn ? '' : ' <small class="muted">· dá uma olhada enquanto espera a sua vez</small>'}</div><div class="chips"><button class="chip ${posSel === 'ALL' ? 'on' : ''}" data-act="on-draft-pos" data-v="ALL">${pickRoles ? 'Todas que faltam' : 'Todas'}</button>${(pickRoles ? POS_LIST.filter(p => pickRoles.includes(p)) : POS_LIST).map(p => `<button class="chip ${posSel === p ? 'on' : ''}" data-act="on-draft-pos" data-v="${p}">${p}${pickRoles && roleCount(p) > 1 ? ' ×' + roleCount(p) : ''}</button>`).join('')}</div>
          <div class="filters"><input type="search" placeholder="Buscar jogador ou clube..." value="${esc(ON.draftQ || '')}" data-input="on-draft-q" aria-label="Buscar">${clubDropdownHTML(ON.draftClub || 'ALL', 'on-draft-club', onClubGroups())}${priceSelectHTML(ON.draftPrice, 'on-draft-price')}</div></div>
        <div class="pool-list">${lazyRowsHTML('on-draft', avail, p => { const w = why(p); return `<button class="prow ${w ? 'dis' : ''}" data-act="${w ? '' : 'on-pick'}" data-id="${p.id}" title="${esc(w)}">
          <span class="prow-ovr ${tier(p.ovr)}">${p.ovr}</span><span class="prow-av">${photo(p)}</span>
          <span class="prow-name"><b>${esc(p.shirt)}</b><small>${crest(CLUBS[p.club], 13)} ${esc(CLUBS[p.club].name)}</small></span>
          <span class="pos-badge pos-${p.pos}">${p.pos}</span>
          <span class="prow-cost">${fmtMoney(p.value)}${w && myTurn ? `<small>${w}</small>` : ''}</span></button>`; }, [k, ON.draftPos, ON.draftClub, ON.draftQ, ON.draftPrice].join('|')) || '<p class="empty">Nenhum jogador que caiba no seu saldo.</p>'}</div>
      </section>
    </div>
    <div class="on-grid">${order.filter(u => u !== ON.user.id).map(u => { const l = onPicksOf(u), lb = onBenchPicksOf(u); const sp = [...l.filter(Boolean), ...lb].reduce((s, id) => s + PLAYERS[id].value, 0);
      return `<section class="panel"><h3 class="panel-title">${onCrest(ON.players.find(p => p.user_id === u), 26)} ${esc(onName(u))} <span class="count">${onFormOf(u)} · ${l.filter(Boolean).length + lb.length}/${11 + DRAFT_BENCH} · ${fmtMoney(sp)}</span></h3>${fieldHTML(l, onFormOf(u), { small: true })}${lb.length ? `<p class="muted small">Reservas: ${lb.map(id => esc(PLAYERS[id].shirt) + ' (' + PLAYERS[id].ovr + ')').join(', ')}</p>` : ''}</section>`; }).join('')}</div>`;
}
function onMyNextRound(k) {
  const order = ON.room.draft_order || [], n = order.length, total = n * DRAFT_ROUNDS;
  for (let j = k; j < total; j++) if (onDraftTurn(j).uid === ON.user.id) return onDraftTurn(j).round;
  return -1;
}
function onDraftWaitHTML(me) {
  const confirmed = me && me.squad_confirmed;
  return `<div class="on-grid">
    <section class="panel on-card"><h3 class="panel-title">Monte seu elenco</h3>
      ${confirmed ? `<p>✅ Seu elenco foi enviado. ${onCrest(me, 22)} <b>${esc(onClub(me) ? onClub(me).name : '')}</b></p><p class="muted">Ele fica secreto até todos confirmarem.</p>`
      : `<p class="muted">Escolha um escudo e 11 jogadores reais com orçamento de <b>€${ON.room.budget} mi</b>. Ninguém vê suas escolhas até todos confirmarem.</p>
         <button class="btn primary big block" data-act="on-draft">Montar meu elenco →</button>`}
    </section>
    <section class="panel on-card"><h3 class="panel-title">Status do draft</h3>
      <div class="on-players">${ON.players.map(p => `<div class="on-player"><span class="dot ${onIsOnline(p.user_id) ? 'on' : ''}"></span>${p.squad_confirmed ? onCrest(p, 26) : '<span class="q-crest">?</span>'}<span class="on-pn"><b>${esc(p.nickname)}</b></span><span class="res-badge ${p.squad_confirmed ? 'w' : 'up'}">${p.squad_confirmed ? 'CONFIRMADO' : 'MONTANDO…'}</span></div>`).join('')}</div>
    </section></div>`;
}

/* ---------- dia de jogo: times lado a lado, escalação, resultado, roubo ---------- */
function onMatchdayHTML() {
  const room = ON.room, me = onMe();
  const mySq = ON.squads[ON.user.id];
  const myGame = onMyGame();
  const opp = myGame ? onOpp() : null, oppSq = opp && ON.squads[opp.user_id];
  const last = [...ON.matches].reverse().find(m => onIsPlayer(m));
  const pendingSteal = last && last.steal_status === 'pending' ? last : null;
  const rnd = onCurRound();
  let top = '';
  if (room.status === 'finished') top = onChampionHTML() + onRestartHTML() + onLeadersHTML();
  if (pendingSteal) {
    const loserId = pendingSteal.home === pendingSteal.winner ? pendingSteal.away : pendingSteal.home;
    top += pendingSteal.winner === ON.user.id ? onStealHTML(pendingSteal, ON.squads[loserId], loserId)
      : `<section class="panel on-wait steal-banner">${onCrest(ON.players.find(p => p.user_id === pendingSteal.winner), 46)}<div><div class="kicker">Roubo em andamento</div><h3>${esc(onName(pendingSteal.winner))} venceu e está escolhendo um jogador do seu elenco…</h3><p class="muted">Você não pode impedir a transferência. A escolha aparece aqui na hora.</p></div></section>`;
  }
  const LS = room.status === 'result' && room.schedule && room.schedule.lastSteal;
  if (LS && (LS.pending || []).length) top += LS.pending.includes(ON.user.id) ? onBottomStealHTML()
    : `<section class="panel on-wait steal-banner"><div class="cq-ic">🔦</div><div><div class="kicker">Fim do 1º turno · roubo do lanterna</div><h3>${LS.pending.map(u => esc(onName(u))).join(' e ')} ${LS.pending.length > 1 ? 'ficaram' : 'ficou'} em último e ${LS.pending.length > 1 ? 'estão' : 'está'} escolhendo um jogador de qualquer time…</h3><p class="muted">Pode ser do seu elenco. A próxima rodada começa depois do roubo.</p></div></section>`;
  const others = ON.matches.filter(m => m.round === room.round && !onIsPlayer(m) && m.steal_status === 'pending').length;
  const idle = room.status === 'lineups' && !myGame ? `<section class="panel on-wait">${onCrest(me, 46)}<div><div class="kicker">${esc(rnd ? rnd.label : '')}</div><h3>${onEliminated() ? '❌ Você foi eliminado' : '😴 Você folga nesta rodada'}</h3><p class="muted">${onEliminated() ? 'Acompanhe o restante da competição por aqui.' : 'Os outros jogos da rodada acontecem normalmente. Você volta na próxima.'}</p></div></section>` : '';
  return `${top}${last ? onResultHTML(last) : ''}
    ${room.status === 'result' && !pendingSteal && others ? `<section class="panel on-wait"><div><h3>⏳ Aguardando os outros roubos da rodada…</h3></div></section>` : ''}
    ${idle}
    ${myGame && room.status !== 'finished' ? `<div class="on-vs">
      ${onTeamPanel(me, mySq, true)}
      <div class="on-vs-mid"><div class="kicker">${esc(rnd ? rnd.label : 'Rodada ' + room.round)}</div><b>VS</b>${mySq && oppSq ? onProbHTML(mySq, oppSq) : ''}</div>
      ${onTeamPanel(opp, oppSq, false)}
    </div>` : ''}
    ${room.status === 'lineups' && mySq && myGame ? onLineupEditorHTML(me) : ''}
    ${onCompetitionHTML()}
    ${onHistoryHTML()}`;
}

/* ---------- formato da competição ---------- */
const FORMAT_INFO = {
  league: { name: 'Pontos corridos', icon: '📊', desc: 'Todos contra todos. Quem fizer mais pontos é campeão.' },
  knockout: { name: 'Mata-mata', icon: '⚔️', desc: 'Chaveamento sorteado. Empate vai para os pênaltis; quem perde está fora.' },
  groups: { name: 'Grupos + mata-mata', icon: '🏆', desc: 'Grupos de todos contra todos; os 2 melhores de cada grupo vão ao mata-mata.' },
};
function onCurRound() { const s = ON.room && ON.room.schedule; return s && s.rounds ? s.rounds[ON.room.round - 1] : null; }
function onMyGame() { const r = onCurRound(); return r ? r.games.find(g => g.h && g.a && (g.h === ON.user.id || g.a === ON.user.id)) : null; }
function onEliminated() {
  const s = ON.room.schedule; if (!s || !s.rounds) return false;
  const r = onCurRound(); if (!r || r.stage !== 'ko') return false;
  return !r.games.some(g => g.h === ON.user.id || g.a === ON.user.id);
}
function onTableRows(matches, ids) {
  const t = Object.fromEntries(ids.map(u => [u, { u, j: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 }]));
  for (const m of matches) for (const [u, gf, ga] of [[m.home, m.home_goals, m.away_goals], [m.away, m.away_goals, m.home_goals]]) {
    const r = t[u]; if (!r) continue;
    r.j++; r.gf += gf; r.ga += ga; if (gf > ga) { r.w++; r.pts += 3; } else if (gf === ga) { r.d++; r.pts++; } else r.l++;
  }
  return Object.values(t).sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf);
}
function onTableHTML(rows, qualify) {
  return `<table class="league compact"><thead><tr><th>#</th><th class="tl">Jogador</th><th>P</th><th>J</th><th>V</th><th>E</th><th>D</th><th>SG</th></tr></thead><tbody>
    ${rows.map((r, i) => `<tr class="${r.u === ON.user.id ? 'me' : ''} ${qualify && i < qualify ? 'z-lib' : ''} clickable-row" data-act="on-view" data-id="${r.u}" title="Ver elenco"><td><span class="pos">${i + 1}</span></td><td class="tl"><span class="tclub">${onCrest(ON.players.find(p => p.user_id === r.u), 18)}<b>${esc(onName(r.u))}</b></span></td><td><b>${r.pts}</b></td><td>${r.j}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf - r.ga > 0 ? '+' : ''}${r.gf - r.ga}</td></tr>`).join('')}
  </tbody></table>`;
}
function onKoGameHTML(g, roundNo) {
  const m = ON.matches.find(x => x.round === roundNo && x.home === g.h && x.away === g.a);
  const pen = m && m.result.penalties;
  const win = m ? (m.winner || (pen && pen.winner)) : (!g.a ? g.h : null);
  const side = (u, goals, p) => u ? `<div data-act="on-view" data-id="${u}" title="Ver elenco" class="kg-t ${win === u ? 'win' : win ? 'lose' : ''} ${u === ON.user.id ? 'me' : ''}">${onCrest(ON.players.find(x => x.user_id === u), 18)}<span>${esc(onName(u))}</span><b>${m ? goals : ''}${p !== undefined && pen ? ` <small>(${p})</small>` : ''}</b></div>` : '<div class="kg-t bye"><span>— folga —</span></div>';
  return `<div class="ko-game">${side(g.h, m && m.home_goals, pen && pen.home)}${side(g.a, m && m.away_goals, pen && pen.away)}</div>`;
}
function onCompetitionHTML() {
  const room = ON.room, s = room.schedule || {};
  if (!s.rounds) return '';
  const fmt = FORMAT_INFO[room.format] || FORMAT_INFO.league;
  const ids = ON.players.map(p => p.user_id);
  let body = '';
  if (room.format === 'league') body = onTableHTML(onTableRows(ON.matches.filter(m => m.stage === 'league'), ids));
  if (room.format === 'groups') body = `<div class="on-grid">${Object.entries(s.groups || {}).map(([k, g]) => `<div><h4 class="pd-h">Grupo ${k}</h4>${onTableHTML(onTableRows(ON.matches.filter(m => m.stage === 'groups' && m.group_key === k), g), 2)}</div>`).join('')}</div>`;
  const ko = s.rounds.map((r, i) => ({ r, n: i + 1 })).filter(x => x.r.stage === 'ko');
  if (ko.length) body += `<h4 class="pd-h" style="margin-top:12px">Mata-mata</h4><div class="bracket">${ko.map(x => `<div class="br-col"><div class="br-h">${esc(x.r.label)}</div>${x.r.games.map(g => onKoGameHTML(g, x.n)).join('')}</div>`).join('')}</div>`;
  else if (room.format !== 'league') body += `<p class="hint">${room.format === 'groups' ? 'Os 2 primeiros de cada grupo avançam ao mata-mata.' : ''}</p>`;
  const next = s.rounds.slice(room.round - 1, room.round).flatMap(r => r.games.filter(g => g.h && g.a));
  return `<section class="panel"><h3 class="panel-title">${fmt.icon} ${fmt.name}${room.legs === 2 && room.format !== 'knockout' ? ' · ida e volta' : ''} <span class="count">${esc((onCurRound() || {}).label || '')}</span></h3>
    <h4 class="pd-h">Times (toque para ver o elenco)</h4>${onTeamsStrip()}
    ${body}
    ${room.status !== 'finished' && next.length ? `<h4 class="pd-h" style="margin-top:12px">Jogos da rodada</h4><div class="round-res">${next.map(g => `<div class="rr ${g.h === ON.user.id || g.a === ON.user.id ? 'me' : ''}"><span class="rr-t" data-act="on-view" data-id="${g.h}" style="cursor:pointer">${esc(onName(g.h))}</span>${onCrest(ON.players.find(p => p.user_id === g.h), 16)}<b>×</b>${onCrest(ON.players.find(p => p.user_id === g.a), 16)}<span class="rr-t r" data-act="on-view" data-id="${g.a}" style="cursor:pointer">${esc(onName(g.a))}</span></div>`).join('')}</div>` : ''}
  </section>`;
}
/* Elenco atual de qualquer participante (visível depois do draft) */
function onShowSquad(uid) {
  const p = ON.players.find(x => x.user_id === uid); if (!p) return;
  const sq = ON.squads[uid];
  if (!sq) { toast('O elenco fica visível depois que o draft termina.'); return; }
  const prof = teamProfile(sq.lineup, sq.formation);
  const won = ON.transfers.filter(t => t.to_user === uid), lost = ON.transfers.filter(t => t.from_user === uid);
  const mini = (x, note) => `<div class="sq-row"><span class="prow-ovr ${tier(PLAYERS[x].ovr)}">${PLAYERS[x].ovr}</span><span class="prow-av">${photo(PLAYERS[x])}</span><span class="prow-name"><b>${esc(PLAYERS[x].shirt)}</b><small>${note}</small></span><span class="pos-badge pos-${PLAYERS[x].pos}">${PLAYERS[x].pos}</span></div>`;
  modal(`<div class="club-view">
    <div class="cv-head">${onCrest(p, 56)}<div><h3>${esc(p.nickname)}${uid === ON.user.id ? ' <small class="muted">(você)</small>' : ''}</h3>
      <p class="muted">${onClub(p) ? esc(onClub(p).name) + ' · ' : ''}${p.wins}V ${p.draws}E ${p.losses}D · gols ${p.goals_for} × ${p.goals_against}${p.left_room ? ' · saiu da sala' : ''}</p></div>
      <div class="cv-ovr"><span class="ovr-big ${tier(prof.ovr)}">${Math.round(prof.ovr)}</span><small>${sq.start_ovr ? (prof.ovr >= sq.start_ovr ? '▲' : '▼') + ' ' + Math.abs(prof.ovr - sq.start_ovr).toFixed(1) + ' desde o draft' : ''}</small></div></div>
    <div class="cv-grid">
      <div><h4 class="pd-h">Time titular · ${sq.formation}</h4>${fieldHTML(sq.lineup, sq.formation, { small: true })}<p class="hint">A tática fica secreta até o jogo.</p></div>
      <div class="cv-side">
        <h4 class="pd-h">Reservas (${sq.bench.length}/${BENCH_MAX})</h4>
        <div class="sq-list">${sq.bench.map(x => mini(x, esc(POS_NAME[PLAYERS[x].pos]))).join('') || '<p class="empty">Sem reservas.</p>'}</div>
        ${won.length ? `<h4 class="pd-h">🦹 Roubou (${won.length})</h4><div class="sq-list">${won.map(t => mini(t.player_id, 'De ' + esc(onName(t.from_user)))).join('')}</div>` : ''}
        ${lost.length ? `<h4 class="pd-h">💔 Perdeu (${lost.length})</h4><div class="sq-list">${lost.map(t => mini(t.player_id, 'Para ' + esc(onName(t.to_user)))).join('')}</div>` : ''}
      </div>
    </div>
    <div class="modal-btns"><button class="btn primary" data-act="close">Fechar</button></div>
  </div>`, 'wide club-modal');
}
function onTeamsStrip() {
  if (!ON.room.draft_done) return '';
  return `<div class="team-strip">${ON.players.map(p => { const s = ON.squads[p.user_id]; return `<button class="club-chip" data-act="on-view" data-id="${p.user_id}">${onCrest(p, 24)}<span><b>${esc(p.nickname)}</b><small>OVR ${s ? Math.round(onSquadOvr(s)) : '–'}</small></span></button>`; }).join('')}</div>`;
}
/* Vice: 2º da tabela (pontos corridos) ou quem perdeu a final */
function onRunnerUp() {
  const room = ON.room, c = room.champion; if (!c) return null;
  if (room.format === 'league') { const rows = onTableRows(ON.matches.filter(m => m.stage === 'league'), ON.players.map(p => p.user_id)); return (rows.find(r => r.u !== c) || {}).u || null; }
  const ko = ((room.schedule || {}).rounds || []).filter(r => r.stage === 'ko');
  const g = ko.length ? ko[ko.length - 1].games.find(x => x.h && x.a) : null;
  return g ? (g.h === c ? g.a : g.h) : null;
}
/* Artilharia e assistências da competição (somando todas as partidas da sala) */
function onLeadersHTML() {
  const st = {};
  for (const m of ON.matches) for (const e of (m.result && m.result.events) || []) {
    if (e.type !== 'goal') continue;
    const team = e.side === 'A' ? m.home : m.away;
    const add = (id, k) => { if (!id || !PLAYERS[id]) return; const s = st[id] || (st[id] = { g: 0, a: 0, team }); s[k]++; s.team = team; };
    add(e.player, 'g'); add(e.assist, 'a');
  }
  const table = (key, title, icon) => {
    const other = key === 'g' ? 'a' : 'g';
    const list = Object.entries(st).filter(([, s]) => s[key] > 0).sort((x, y) => y[1][key] - x[1][key] || y[1][other] - x[1][other] || PLAYERS[y[0]].ovr - PLAYERS[x[0]].ovr).slice(0, 10);
    return `<section class="panel leaders"><h3 class="panel-title">${icon} ${title}</h3>${list.length ? `<table class="league compact lead-t"><thead><tr><th>#</th><th class="tl">Jogador</th><th class="tl hide-sm">Time</th><th>${key === 'g' ? 'Gols' : 'Assist.'}</th><th>${key === 'g' ? 'Assist.' : 'Gols'}</th></tr></thead><tbody>
      ${list.map(([id, s], i) => { const p = PLAYERS[id]; const pos = i === 0 || list[i - 1][1][key] !== s[key] ? i + 1 : ''; const owner = ON.players.find(x => x.user_id === s.team); return `<tr class="${s.team === ON.user.id ? 'me' : ''} ${i === 0 ? 'lead1' : ''}">
        <td><span class="pos">${pos}</span></td>
        <td class="tl"><span class="lead-p"><span class="lead-ph">${photo(p)}</span><span><b>${esc(p.shirt)}</b><small>${p.pos} · OVR ${p.ovr}</small></span></span></td>
        <td class="tl hide-sm"><span class="tclub">${onCrest(owner, 16)}<b>${esc(onName(s.team))}</b></span></td>
        <td><b class="lead-n">${s[key]}</b></td><td class="muted">${s[other]}</td></tr>`; }).join('')}</tbody></table>` : '<p class="empty">Nenhum gol na competição.</p>'}</section>`;
  };
  return `<div class="leaders-grid">${table('g', 'Artilharia da competição', '⚽')}${table('a', 'Líderes de assistência', '🎯')}</div>`;
}
function onRestartHTML() {
  const isHost = ON.room.host === ON.user.id;
  return `<section class="panel on-wait restart-panel"><div><div class="kicker">Mesma sala, novo campeonato</div>
    ${isHost ? `<h3>Quer jogar de novo com a mesma turma?</h3><p class="muted">Todo mundo continua na sala. Você pode mudar o formato, o orçamento e o resto antes de começar. As partidas desta edição continuam no ranking.</p>
      <button class="btn primary big" data-act="on-cfg-open" data-mode="restart">🔄 Jogar de novo nesta sala</button>`
    : `<h3>Aguardando ${esc(onName(ON.room.host))} reiniciar a sala</h3><p class="muted">Quando o anfitrião reiniciar, você volta automaticamente para a sala de espera do novo campeonato.</p>`}</div></section>`;
}
/* Configurações do campeonato (lobby e reinício): mesmas opções da criação da sala */
function onCfgModal() {
  const c = ON.cfg, inRoom = ON.players.filter(p => !p.left_room || p.user_id === ON.user.id).length;
  const restart = ON.cfgMode === 'restart';
  modal(`<h3>${restart ? '🔄 Novo campeonato nesta sala' : '⚙️ Configurações do campeonato'}</h3>
    <div class="set-group"><label>Formato da competição</label>
      <div class="fmt-grid">${Object.entries(FORMAT_INFO).map(([k, f]) => `<button class="style-btn ${c.format === k ? 'on' : ''}" data-act="on-cfg" data-k="format" data-v="${k}"><span class="sb-top"><span class="sb-ic">${f.icon}</span><b>${f.name}</b></span><small>${f.desc}</small></button>`).join('')}</div></div>
    <div class="set-group"><label>Número de participantes</label>
      <div class="seg">${[2, 3, 4, 6, 8].map(n => `<button class="${c.max_players === n ? 'on' : ''}" ${n < inRoom || (c.format === 'groups' && n < 4) ? 'disabled' : ''} data-act="on-cfg" data-k="max_players" data-v="${n}">${n}</button>`).join('')}</div>
      <p class="hint">${inRoom} na sala agora.${c.format === 'groups' ? ' Grupos + mata-mata precisa de pelo menos 4.' : ''}</p></div>
    ${c.format !== 'knockout' ? `<div class="set-group"><label>${c.format === 'groups' ? 'Jogos na fase de grupos' : 'Turnos'}</label>
      <div class="seg">${[[1, 'Turno único'], [2, 'Ida e volta']].map(([v, l]) => `<button class="${c.legs === v ? 'on' : ''}" data-act="on-cfg" data-k="legs" data-v="${v}">${l}</button>`).join('')}</div></div>` : ''}
    <div class="set-group"><label>Orçamento de cada participante</label>
      <div class="seg">${ON_BUDGETS.map(([b, l]) => `<button class="${c.budget === b ? 'on' : ''} ${b === 800 ? 'super' : ''}" data-act="on-cfg" data-k="budget" data-v="${b}">${l} · €${b} mi</button>`).join('')}</div>${c.budget === 800 ? ON_SUPER_HINT : ''}</div>
    <div class="set-group"><label>Tempo para cada escolha no draft</label>
      <div class="seg">${[30, 60, 90].map(s => `<button class="${c.pick_seconds === s ? 'on' : ''}" data-act="on-cfg" data-k="pick_seconds" data-v="${s}">${s} s</button>`).join('')}</div></div>
    ${restart ? '<p class="hint">Os elencos são zerados e todos voltam para a sala de espera para escolher escudo e formação. Quem saiu da sala fica de fora.</p>' : '<p class="hint">Ao salvar, todos precisam marcar "Pronto" de novo.</p>'}
    <div class="modal-btns"><button class="btn ghost" data-act="close">Cancelar</button><button class="btn primary" data-act="on-cfg-save">${restart ? 'Reiniciar sala' : 'Salvar'}</button></div>`);
}
function onChampionHTML() {
  const c = ON.room.champion; if (!c) return '';
  const p = ON.players.find(x => x.user_id === c);
  const v = onRunnerUp();
  return `<section class="panel final-hero"><div class="final-ic">🏆</div><div class="kicker">Fim da competição</div><h1>${esc(onName(c))} é campeão!</h1><p>${c === ON.user.id ? 'Parabéns! Seu elenco de craques roubados venceu todo mundo.' : `${esc(onName(c))} levou o título${p && onClub(p) ? ' com o ' + esc(onClub(p).name) : ''}.`}</p>${v ? `<p class="vice-line">🥈 Vice-campeão: <b>${esc(onName(v))}</b>${v === ON.user.id ? ' (você)' : ''}</p>` : ''}</section>`;
}
function onProbHTML(a, b) {
  const pr = winProbs(teamProfile(a.lineup, a.formation), teamProfile(b.lineup, b.formation));
  return `<div class="probs"><div style="flex:${pr.w}" class="pw">${Math.round(pr.w * 100)}%</div><div style="flex:${pr.d}" class="pd">${Math.round(pr.d * 100)}%</div><div style="flex:${pr.l}" class="pl">${Math.round(pr.l * 100)}%</div></div><p class="probs-note">Sem contar as táticas (secretas até o jogo)</p>`;
}
function onTeamPanel(p, sq, mine) {
  if (!p) return '<section class="panel on-team"><p class="empty">Aguardando adversário…</p></section>';
  const ovr = onSquadOvr(sq), rec = onRecordFor(p.user_id);
  const status = ON.room.status === 'lineups' ? `<span class="res-badge ${p.lineup_ready ? 'w' : 'up'}">${p.lineup_ready ? 'ESCALAÇÃO CONFIRMADA' : 'AJUSTANDO…'}</span>` : '';
  return `<section class="panel on-team">
    <div class="on-team-head">${onCrest(p, 48)}<div><h3>${esc(p.nickname)}${mine ? ' <small class="muted">(você)</small>' : ''}</h3>
      <p class="muted small">${onClub(p) ? esc(onClub(p).name) : ''} · ${rec.wins}V ${rec.draws}E ${rec.losses}D</p></div>
      <span class="ovr-big ${tier(ovr)}">${ovr ? Math.round(ovr) : '–'}</span></div>
    <div class="on-team-st"><span class="dot ${onIsOnline(p.user_id) ? 'on' : ''}"></span>${onIsOnline(p.user_id) ? 'Online' : onBotNote(p)} ${status}</div>
    ${sq ? (mine ? '' : fieldHTML(sq.lineup, sq.formation, { small: true })) + (mine ? '' : `<p class="muted small">${sq.formation} · ${sq.bench.length} reserva(s)</p>`) : '<p class="empty">Elenco secreto</p>'}
  </section>`;
}
function onLineupEditorHTML(me) {
  const e = ON.edit; if (!e) return '';
  const locked = me && me.lineup_ready;
  const prof = teamProfile(e.lineup, e.formation);
  const t = e.tactic;
  return `<section class="panel on-lineup">
    <div class="draft-toolbar"><h3 class="panel-title">Sua escalação ${locked ? '<span class="res-badge w">CONFIRMADA</span>' : ''}</h3>
      <div class="mini-stats"><span>OVR <b>${Math.round(prof.ovr)}</b></span><span title="Química do time (máx. 33)">QUÍM <b>${prof.chemPts}/33</b></span></div></div>
    <div class="team-grid">
      <div>
        ${locked ? '' : `<div class="draft-toolbar"><label class="sel-wrap">Formação <select data-change="ol-formation">${Object.keys(FORMATIONS).map(k => `<option ${k === e.formation ? 'selected' : ''}>${k}</option>`).join('')}</select></label><span class="hint">Toque em dois jogadores para trocá-los</span></div>`}
        ${fieldHTML(e.lineup, e.formation, { act: locked ? null : 'ol-slot', sel: e.sel && e.sel.t === 's' ? e.sel.i : null, susp: onMySusp() })}
        ${onSuspNoteHTML(e)}
        ${chemHintHTML(e.lineup, e.formation)}
      </div>
      <div class="side-col">
        <div><h4 class="pd-h">Reservas (${e.bench.length}/${BENCH_MAX})</h4>
          ${e.bench.length ? `<div class="bench">${e.bench.map((id, i) => `<button class="bench-item ${e.sel && e.sel.t === 'b' && e.sel.i === i ? 'sel' : ''}" data-act="${locked ? '' : 'ol-bench'}" data-i="${i}">${card(PLAYERS[id], { cls: 'sm' })}${ON.transfers.some(x => x.player_id === id && x.to_user === ON.user.id) ? '<span class="tag-stolen">ROUBADO</span>' : ''}</button>`).join('')}</div>` : '<p class="empty">Sem reservas. Vença para roubar jogadores!</p>'}</div>
        <div><h4 class="pd-h">Tática (secreta até o jogo)</h4>
          <div class="style-grid">${Object.entries(STYLES).map(([k, s]) => `<button class="style-btn ${t.style === k ? 'on' : ''}" data-act="${locked ? '' : 'ol-style'}" data-v="${k}"><span class="sb-top"><span class="sb-ic">${s.icon}</span><b>${s.name}</b></span><small>${s.desc}</small></button>`).join('')}</div>
          <div class="seg ment" style="margin-top:8px">${Object.entries(MENTALITIES).map(([k, m]) => `<button class="${t.mentality === k ? 'on' : ''}" data-act="${locked ? '' : 'ol-ment'}" data-v="${k}">${m.icon} ${m.name}</button>`).join('')}</div>
          <p class="hint">Ciclo: 🔥 Pressão › 🎯 Posse › 🚀 Direto › ⚡ Contra › 🔥 Pressão</p></div>
      </div>
    </div>
    <div class="btn-row center">${locked ? `<p class="muted">Aguardando ${esc(onOpp() ? onOpp().nickname : 'o adversário')} confirmar. A partida é simulada no servidor assim que os dois confirmarem.</p><button class="btn ghost" data-act="on-unready-match">↩️ Cancelar confirmação e mexer no time</button>`
      : `<button class="btn primary big" data-act="on-ready-match">✅ Confirmar escalação e jogar</button>`}</div>
  </section>`;
}
function onResultHTML(m) {
  const meHome = m.home === ON.user.id;
  const myG = meHome ? m.home_goals : m.away_goals, opG = meHome ? m.away_goals : m.home_goals;
  const r = m.result, myT = meHome ? r.home : r.away, opT = meHome ? r.away : r.home;
  const oppId = meHome ? m.away : m.home;
  const mySide = meHome ? 'A' : 'B';
  const goals = side => r.events.filter(e => e.type === 'goal' && e.side === side);
  const st = r.stats, idx = meHome ? [0, 1] : [1, 0];
  const rows = [['Posse', st.poss, '%'], ['Finalizações', st.shots], ['No alvo', st.onTarget], ['xG', st.xg], ['Escanteios', st.corners], ['Faltas', st.fouls], ['Amarelos', st.yellows]];
  const res = myG > opG ? 'is-win' : myG === opG ? 'is-draw' : 'is-loss';
  const tr = ON.transfers.find(t => t.match_id === m.id);
  const edge = r.tacticEdge ? (meHome ? r.tacticEdge.edge : -r.tacticEdge.edge) : 0;
  return `<section class="panel on-result ${res}">
    <div class="kicker">${esc(m.label || 'Rodada ' + m.round)} · resultado oficial (simulado no servidor)</div>
    <div class="scoreboard final">
      <div class="sb-team">${onCrest(onMe(), 52)}<span>${esc(onName(ON.user.id))}</span></div>
      <div class="sb-center"><div class="sb-score"><span>${myG}</span><i>:</i><span>${opG}</span></div><div class="sb-clock">${m.result.penalties ? `Pênaltis ${meHome ? m.result.penalties.home : m.result.penalties.away} × ${meHome ? m.result.penalties.away : m.result.penalties.home} · ${m.result.penalties.winner === ON.user.id ? 'CLASSIFICADO' : 'ELIMINADO'}` : myG > opG ? 'VITÓRIA' : myG === opG ? 'EMPATE' : 'DERROTA'} · ${meHome ? 'em casa' : 'fora'}</div></div>
      <div class="sb-team">${onCrest(ON.players.find(p => p.user_id === oppId), 52)}<span>${esc(onName(oppId))}</span></div>
      <div class="scorers"><ul>${goals(mySide).map(e => `<li>⚽ ${esc(PLAYERS[e.player].shirt)} ${fmtMin(e.min)}</li>`).join('')}</ul><ul class="r">${goals(mySide === 'A' ? 'B' : 'A').map(e => `<li>${esc(PLAYERS[e.player].shirt)} ${fmtMin(e.min)} ⚽</li>`).join('')}</ul></div>
    </div>
    <div class="tr-grid"><div><small>Sua tática</small>${tacticChip(myT.tactic)}</div><div class="tr-vs">vs</div><div><small>Tática de ${esc(onName(oppId))}</small>${tacticChip(opT.tactic)}</div>
      <span class="${edge > 0 ? 'up' : edge < 0 ? 'down' : 'muted'}">${edge > 0 ? '✅ Você acertou a tática' : edge < 0 ? '❌ O adversário acertou a tática' : '➖ Duelo tático neutro'}</span></div>
    <div class="stats">${rows.map(([l, v, u]) => { const a = v[idx[0]], b = v[idx[1]], t = (a + b) || 1; return `<div class="st-row"><b>${a}${u || ''}</b><div class="st-mid"><span>${l}</span><div class="st-bar"><i class="a" style="width:${a / t * 100}%"></i><i class="b" style="width:${b / t * 100}%"></i></div></div><b>${b}${u || ''}</b></div>`; }).join('')}</div>
    ${tr ? `<div class="on-transfer">🦹 <b>${esc(onName(tr.to_user))}</b> roubou <b>${esc(PLAYERS[tr.player_id].name)}</b> (${PLAYERS[tr.player_id].ovr} · ${PLAYERS[tr.player_id].pos}) de ${esc(onName(tr.from_user))}</div>`
      : m.winner ? '' : '<div class="on-transfer muted">🤝 Empate: ninguém rouba ninguém.</div>'}
    <div class="btn-row"><button class="btn ghost sm" data-act="on-replay" data-id="${m.id}">▶️ Ver a partida lance a lance</button></div>
  </section>`;
}
/* Seu time na hora de roubar: titulares no campo e reservas, para comparar */
function onMySquadPeek(sq) {
  const ovr = onSquadOvr(sq);
  return `<details class="my-peek" open><summary>👕 Seu time · ${sq.formation} · OVR ${ovr ? Math.round(ovr) : '–'} · ${sq.bench.length}/${BENCH_MAX} reservas</summary>
    <div class="my-peek-grid"><div>${fieldHTML(sq.lineup, sq.formation, { small: true })}</div>
      <div><h4 class="pd-h">Reservas</h4>${sq.bench.length ? `<div class="bench">${[...sq.bench].sort((a, b) => PLAYERS[b].ovr - PLAYERS[a].ovr).map(id => card(PLAYERS[id], { cls: 'sm' })).join('')}</div>` : '<p class="empty">Sem reservas.</p>'}</div></div></details>`;
}
/* Quanto o overall dos seus titulares sobe se o jogador entrar no melhor lugar */
function onBestGain(sq, id) {
  const base = teamProfile(sq.lineup, sq.formation).ovr;
  let best = 0;
  sq.lineup.forEach((_, i) => { const l = [...sq.lineup]; l[i] = id; const g = teamProfile(l, sq.formation).ovr - base; if (g > best) best = g; });
  return best;
}
/* Lanterna no fim do 1º turno: escolhe o time (qualquer participante) e depois o jogador */
function onBottomStealHTML() {
  const others = ON.players.filter(p => p.user_id !== ON.user.id && ON.squads[p.user_id]);
  if (!ON.bsFrom || !others.some(p => p.user_id === ON.bsFrom)) ON.bsFrom = (others[0] || {}).user_id;
  const sq = ON.squads[ON.bsFrom], mySq = ON.squads[ON.user.id];
  const all = sq ? [...sq.lineup, ...sq.bench].filter(Boolean).map(id => PLAYERS[id]).sort((a, b) => b.ovr - a.ovr) : [];
  const list = ON.stealPos === 'ALL' ? all : all.filter(p => p.pos === ON.stealPos);
  return `<section class="panel on-steal">
    <div class="steal-head"><div class="cq-ic">🔦</div><div><div class="kicker gold-t">Fim do 1º turno · roubo do lanterna</div><h2>Você ficou em último: roube um jogador de qualquer time</h2><p class="muted">Escolha o time e depois o jogador. Ninguém pode impedir.</p></div></div>
    <div class="chips center bs-teams">${others.map(p => `<button class="chip ${p.user_id === ON.bsFrom ? 'on' : ''}" data-act="on-bs-team" data-v="${p.user_id}">${onCrest(p, 18)} ${esc(p.nickname)}${sq && p.user_id === ON.bsFrom ? '' : ''} <small>${Math.round(onSquadOvr(ON.squads[p.user_id]))}</small></button>`).join('')}</div>
    ${mySq ? onMySquadPeek(mySq) : ''}
    <div class="chips center"><button class="chip ${ON.stealPos === 'ALL' ? 'on' : ''}" data-act="on-steal-pos" data-v="ALL">Todos</button>${POS_LIST.map(p => `<button class="chip ${ON.stealPos === p ? 'on' : ''}" data-act="on-steal-pos" data-v="${p}">${p}</button>`).join('')}</div>
    <div class="card-grid">${list.map(p => { const gain = mySq ? onBestGain(mySq, p.id) : 0; return `<button class="card-btn" data-act="on-bsteal" data-from="${ON.bsFrom}" data-id="${p.id}">${card(p, { cls: 'md', full: true })}<span class="gain-tag ${gain > 0.05 ? 'up' : ''}">${gain > 0.05 ? '+' + gain.toFixed(1) + ' no time' : 'sem ganho direto'}</span></button>`; }).join('') || '<p class="empty">Nenhum jogador nessa posição.</p>'}</div>
  </section>`;
}
/* cartão vermelho: suspenso no próximo jogo (o servidor troca pelo melhor reserva da posição) */
function onMySusp() { const s = ON.squads[ON.user.id]; return (s && s.suspended) || []; }
function onSuspNoteHTML(e) {
  const su = onMySusp().filter(id => PLAYERS[id] && e.lineup.includes(id)); if (!su.length) return '';
  const f = FORMATIONS[e.formation], bench = e.bench.filter(id => id && !onMySusp().includes(id)), txt = [];
  e.lineup.forEach((id, i) => { if (!su.includes(id)) return; const best = [...bench].sort((a, b) => effOvr(PLAYERS[b], f[i].role) - effOvr(PLAYERS[a], f[i].role))[0]; if (best) bench.splice(bench.indexOf(best), 1); txt.push(`<b>${esc(PLAYERS[id].shirt)}</b>${best ? ` (entra ${esc(PLAYERS[best].shirt)})` : ' (sem reserva: joga mesmo assim)'}`); });
  return `<p class="hint susp-note">🟥 Suspenso no próximo jogo: ${txt.join(', ')}. Se quiser outro substituto, troque na escalação.</p>`;
}
function onStealHTML(m, oppSq, loserId) {
  if (!oppSq) return '';
  const all = [...oppSq.lineup, ...oppSq.bench].filter(Boolean).map(id => PLAYERS[id]).sort((a, b) => b.ovr - a.ovr);
  const list = ON.stealPos === 'ALL' ? all : all.filter(p => p.pos === ON.stealPos);
  const opp = ON.players.find(p => p.user_id === loserId) || onOpp();
  const mySq = ON.squads[ON.user.id];
  return `<section class="panel on-steal">
    <div class="steal-head">${onCrest(opp, 52)}<div><div class="kicker gold-t">Você venceu! Direito de roubo</div><h2>Escolha um jogador de ${esc(opp.nickname)}</h2><p class="muted">Qualquer atleta do elenco dele. Ele não pode impedir: o jogador vai direto para o seu banco.${mySq && mySq.bench.length >= BENCH_MAX ? ` <b>Seu elenco está cheio (${BENCH_MAX} reservas):</b> ao roubar, você escolhe quem sai para ${esc(opp.nickname)}.` : ''}</p></div></div>
    ${mySq ? onMySquadPeek(mySq) : ''}
    <div class="chips center"><button class="chip ${ON.stealPos === 'ALL' ? 'on' : ''}" data-act="on-steal-pos" data-v="ALL">Todos</button>${POS_LIST.map(p => `<button class="chip ${ON.stealPos === p ? 'on' : ''}" data-act="on-steal-pos" data-v="${p}">${p}</button>`).join('')}</div>
    <div class="card-grid">${list.map(p => { const gain = mySq ? onBestGain(mySq, p.id) : 0; return `<button class="card-btn" data-act="on-steal" data-match="${m.id}" data-id="${p.id}">${card(p, { cls: 'md', full: true })}<span class="gain-tag ${gain > 0.05 ? 'up' : ''}" title="Quanto o overall do seu time sobe se ele entrar no melhor lugar">${gain > 0.05 ? '+' + gain.toFixed(1) + ' no seu time' : 'não melhora seus titulares'}</span></button>`; }).join('')}</div>
  </section>`;
}
function onHistoryHTML() {
  const mine = ON.matches.filter(onIsPlayer);
  const won = ON.transfers.filter(t => t.to_user === ON.user.id), lost = ON.transfers.filter(t => t.from_user === ON.user.id);
  const me = onMe(), opp = onOpp(), mySq = ON.squads[ON.user.id];
  return `<div class="hist-grid">
    <section class="panel"><h3 class="panel-title">📊 Campanha nesta sala</h3>
      <div class="sector-grid">${[['Jogos', mine.length], ['V', me ? me.wins : 0], ['E', me ? me.draws : 0], ['D', me ? me.losses : 0]].map(([l, v]) => `<div><small>${l}</small><b>${v}</b></div>`).join('')}</div>
      <p class="hint">Overall atual: <b>${mySq ? Math.round(onSquadOvr(mySq)) : '–'}</b>${mySq && mySq.start_ovr ? ` (início ${Math.round(mySq.start_ovr)})` : ''} · Gols ${me ? me.goals_for : 0} × ${me ? me.goals_against : 0}</p></section>
    <section class="panel"><h3 class="panel-title">🦹 Jogadores conquistados <span class="count">${won.length}</span></h3>
      ${won.length ? `<div class="acq-list">${won.map(t => `<div class="acq">${card(PLAYERS[t.player_id], { cls: 'mini' })}<div><b>${esc(PLAYERS[t.player_id].name)}</b><small>Roubado de ${esc(onName(t.from_user))}</small></div></div>`).join('')}</div>` : '<p class="empty">Nenhum ainda.</p>'}
      ${lost.length ? `<h4 class="pd-h" style="margin-top:12px">💔 Perdidos</h4><div class="acq-list">${lost.map(t => `<div class="acq lost">${card(PLAYERS[t.player_id], { cls: 'mini' })}<div><b>${esc(PLAYERS[t.player_id].name)}</b><small>Levado por ${esc(onName(t.to_user))}</small></div></div>`).join('')}</div>` : ''}</section>
    <section class="panel span2"><h3 class="panel-title">⚔️ Histórico de confrontos</h3>
      ${mine.length ? `<div class="match-list">${[...mine].reverse().map(m => { const h = m.home === ON.user.id; const a = h ? m.home_goals : m.away_goals, b = h ? m.away_goals : m.home_goals; const cls = a > b ? 'w' : a === b ? 'd' : 'l'; const tr = ON.transfers.find(t => t.match_id === m.id);
        return `<button class="ml-row" data-act="on-replay" data-id="${m.id}"><span class="sr-n">R${m.round}</span><span class="sr-name"><b>vs ${esc(onName(h ? m.away : m.home))}</b><small>${h ? 'Casa' : 'Fora'}${tr ? ` · 🦹 ${esc(onName(tr.to_user))} levou ${esc(PLAYERS[tr.player_id].shirt)}` : ''}</small></span><span class="sr-score">${a} - ${b}</span><span class="res-badge ${cls}">${cls === 'w' ? 'V' : cls === 'd' ? 'E' : 'D'}</span></button>`; }).join('')}</div>` : '<p class="empty">Nenhuma partida ainda.</p>'}
    </section></div>`;
}

/* ---------- animação da partida (mesmo resultado do servidor para todos) ---------- */
/* Relógio do jogo ao vivo: anda pela hora do servidor, então todos veem o mesmo minuto
   (e a troca de tática de um aparece igual para o outro). Replay de jogo antigo começa na hora. */
const ON_MS_PER_MIN = 150;
function onServerNow() { return Date.now() + (ON.clockOff || 0); }
function onMatchLive(m) { return !!(m && m.steal_status === 'live' && m.result && m.result.liveStart); }
function onLiveEnd(m) { return m.result.liveStart + (90 + (m.result.added || 3)) * (m.result.msPerMin || ON_MS_PER_MIN); }
const ON_PEN_PICK_MS = 20000; // mesmo tempo do servidor para escolher os cobradores
function onGoesToPens(m) { return m.stage === 'ko' && m.home_goals === m.away_goals; }
function onSettleAt(m) { return onLiveEnd(m) + (onGoesToPens(m) ? ON_PEN_PICK_MS : 0); }
function onRunClock(total, step) {
  clearTimer();
  let shown = 0;
  UI.timer = setInterval(() => {
    if (!ON.anim) { clearTimer(); return; }
    const target = Math.min(total, Math.floor((onServerNow() - ON.anim.t0) / (ON.anim.ms || ON_MS_PER_MIN)));
    while (shown < target && UI.timer) { shown++; ON.anim.min = shown; step(shown); }
  }, 40);
}
// eventos de uma partida até agora; se a partida mudou (troca de tática), recomeça do minuto atual
function onEventsUpTo(st, m, min) {
  const ev = m.result.events;
  if (st.ref !== ev) { st.ref = ev; st.ei = ev.filter(e => e.min < min).length; }
  const out = [];
  while (st.ei < ev.length && ev[st.ei].min <= min) out.push(ev[st.ei++]);
  return out;
}
const onScoreAt = (m, min) => [0, 1].map(i => m.result.events.filter(e => e.type === 'goal' && e.min <= min && e.side === 'AB'[i]).length);
function onScheduleSettle(ms) {
  const live = ms.filter(onMatchLive); if (!live.length) return;
  const wait = Math.max(0, Math.max(...live.map(onSettleAt)) + 800 - onServerNow());
  const roomId = ON.roomId;
  clearTimeout(ON.settleT);
  ON.settleT = setTimeout(() => { if (ON.roomId === roomId) onCall('settle', { room_id: roomId }).then(() => onRefresh(true)).catch(() => { }); }, wait);
}

function onAnimHTML() {
  const m = ON.matches.find(x => x.id === ON.anim.id); if (!m) { ON.anim = null; return ''; }
  const meHome = m.home === ON.user.id, oppId = meHome ? m.away : m.home;
  return `<div class="match">
    <div class="scoreboard panel">
      <div class="sb-team">${onCrest(onMe(), 64)}<span>${esc(onName(ON.user.id))}</span></div>
      <div class="sb-center"><div class="sb-score"><span id="sa">0</span><i>:</i><span id="sb">0</span></div><div class="sb-clock"><span class="live-dot"></span><span id="clock">0'</span></div></div>
      <div class="sb-team">${onCrest(ON.players.find(p => p.user_id === oppId), 64)}<span>${esc(onName(oppId))}</span></div>
      <div class="sb-progress"><i id="mbar"></i></div>
    </div>
    <div id="flash" class="goal-flash"></div>
    <div id="pens-area"></div>
    <div class="btn-row center">${onMatchLive(m) ? '<button class="btn primary" id="on-live-tac" data-act="on-lt-open">📋 Mudar tática</button>' : '<button class="btn ghost" data-act="on-skip">Pular o replay ⏭</button>'}</div>
    <div class="panel feed-panel"><ul id="feed" class="feed"></ul></div>
  </div>`;
}
function onEvText(e, m, mySide) {
  const p = PLAYERS[e.player], n = p ? esc(p.name) : '';
  const team = esc(onName(e.side === 'A' ? m.home : m.away));
  if (e.type === 'goal') return `<b>GOL! ${n}</b> <span class="muted">(${team})</span>${e.assist && PLAYERS[e.assist] ? `<small>Assistência de ${esc(PLAYERS[e.assist].name)}</small>` : ''}`;
  if (e.type === 'yellow') return `Cartão amarelo para ${n} <span class="muted">(${team})</span>`;
  if (e.type === 'red') return `<b>Expulso!</b> ${n} <span class="muted">(${team})</span>`;
  if (e.type === 'tactic') return e.side === 'N' ? 'Duelo tático equilibrado: ninguém leva vantagem no esquema.' : `<b>Leitura tática:</b> o ${STYLES[e.style].name} de ${team} está funcionando!`;
  if (e.type === 'tacswap') return `<b>Mudança tática!</b> ${team} passa a jogar no ${STYLES[e.style].icon} ${STYLES[e.style].name} · ${MENTALITIES[e.mentality].icon} ${MENTALITIES[e.mentality].name}`;
  if (e.type === 'chance') return { save: `Grande defesa após chute de ${n}!`, post: `NA TRAVE! ${n} quase marca.`, wide: `${n} finaliza para fora.` }[e.kind];
  return '';
}
function onPlayAnim() {
  const m0 = ON.matches.find(x => x.id === ON.anim.id); if (!m0) return;
  const total = 90 + (m0.result.added || 3), mySide = m0.home === ON.user.id ? 'A' : 'B';
  ON.anim.t0 = ON.anim.t0 || (onMatchLive(m0) ? m0.result.liveStart : onServerNow());
  ON.anim.ms = onMatchLive(m0) ? (m0.result.msPerMin || ON_MS_PER_MIN) : ON_MS_PER_MIN; // replay de jogo antigo passa mais rápido
  const st = {};
  const $ = id => document.getElementById(id);
  const add = (h, cls = '') => { const f = $('feed'); if (f) f.insertAdjacentHTML('afterbegin', `<li class="ev ${cls}">${h}</li>`); };
  add(`<span class="ev-min">0'</span><span class="ev-ic">📣</span><span>${onMatchLive(m0) ? 'Ao vivo' : 'Replay'} · Rodada ${m0.round}</span>`, 'info');
  onRunClock(total, min => {
    const m = ON.matches.find(x => x.id === ON.anim.id) || m0;
    if (!$('clock')) { clearTimer(); return; }
    $('clock').textContent = fmtMin(min); $('mbar').style.width = (min / total * 100) + '%';
    for (const e of onEventsUpTo(st, m, min)) {
      if (e.type === 'goal') {
        const mine = e.side === mySide;
        const fl = $('flash'); fl.className = 'goal-flash show ' + (mine ? 'mine' : 'theirs'); fl.innerHTML = `<span>GOOOL!</span><small>${esc(PLAYERS[e.player].name)}</small>`;
        setTimeout(() => { fl.className = 'goal-flash'; }, 1300);
      }
      add(`<span class="ev-min">${fmtMin(e.min)}</span><span class="ev-ic">${evIcon[e.type]}</span><span>${onEvText(e, m, mySide)}</span>`, e.type + ' side-' + (e.side === mySide ? 'A' : 'B'));
    }
    const sc = onScoreAt(m, min), a = mySide === 'A' ? sc[0] : sc[1], b = mySide === 'A' ? sc[1] : sc[0];
    if ($('sa').textContent !== String(a)) $('sa').textContent = a;
    if ($('sb').textContent !== String(b)) $('sb').textContent = b;
    if (min >= total - 3) { const tb = $('on-live-tac'); if (tb) tb.remove(); if (ON.liveT) { ON.liveT = null; closeModal(); } }
    if (min === 45) add(`<span class="ev-min">45'</span><span class="ev-ic">⏸️</span><span>Intervalo: ${a} × ${b}</span>`, 'info');
    if (min >= total) {
      clearTimer(); add(`<span class="ev-min">FIM</span><span class="ev-ic">🏁</span><span>Fim de jogo! ${a} × ${b}${onGoesToPens(m) ? ' · vai para os pênaltis!' : ''}</span>`, 'info'); onScheduleSettle([m]);
      if (onGoesToPens(m) && (onMatchLive(m) || m.result.shootout)) onPensPhase(m.id); else setTimeout(onEndAnim, 1300);
    }
  });
}
/* ---------- pênaltis no online: 20 s para escolher os cobradores, depois todos veem a disputa ---------- */
const ON_PEN_KIND = { gol: 'GOL!', defesa: 'DEFENDEU!', fora: 'PRA FORA!', trave: 'NA TRAVE!' };
function onPensPhase(matchId) {
  const m = ON.matches.find(x => x.id === matchId); if (!m || !ON.anim) return;
  const side = m.home === ON.user.id ? 'A' : m.away === ON.user.id ? 'B' : null;
  const lineup = side ? (side === 'A' ? m.result.home : m.result.away).lineup : [];
  const saved = (ON.myTakers || []).filter(id => lineup.includes(id)).slice(0, 5);
  ON.anim.pen = { id: matchId, side, takers: saved.length === 5 ? saved : autoTakers(lineup), sent: false, shown: -1, revealAt: 0, doneAt: 0 };
  const tb = document.getElementById('on-live-tac'); if (tb) tb.remove();
  document.querySelector('.feed-panel') && document.querySelector('.feed-panel').classList.add('dim');
  onPensDraw();
  clearTimer();
  UI.timer = setInterval(onPensTick, 250);
}
function onPensTick() {
  const P = ON.anim && ON.anim.pen; if (!P) { clearTimer(); return; }
  const m = ON.matches.find(x => x.id === P.id); if (!m) return;
  const sh = m.result.shootout, now = onServerNow();
  if (!sh) {
    const el = document.getElementById('pen-count'); if (el) el.textContent = Math.max(0, Math.ceil((onSettleAt(m) - now) / 1000)) + ' s';
    if (now > onSettleAt(m) + 6000 && !P.asked) { P.asked = true; onCall('settle', { room_id: ON.roomId }).then(() => onRefresh(true)).catch(() => { }); }
    return;
  }
  if (!P.revealAt) P.revealAt = Date.now();
  const n = Math.min(sh.kicks.length, Math.floor((Date.now() - P.revealAt) / 1500) + 1);
  if (n !== P.shown) { P.shown = n; onPensDraw(); }
  if (P.shown >= sh.kicks.length) { if (!P.doneAt) P.doneAt = Date.now(); else if (Date.now() - P.doneAt > 3500) onEndAnim(); }
}
function onPensDraw() {
  const P = ON.anim && ON.anim.pen, box = document.getElementById('pens-area'); if (!P || !box) return;
  const m = ON.matches.find(x => x.id === P.id); if (!m) return;
  const sh = m.result.shootout;
  const nameOf = s => esc(onName(s === 'A' ? m.home : m.away));
  if (!sh) {
    if (!P.side) { box.innerHTML = `<section class="panel pens-head"><h2>🎯 Pênaltis!</h2><p class="muted">Os técnicos estão escolhendo os cobradores… <b id="pen-count"></b></p></section>`; return; }
    const opp = P.side === 'A' ? m.result.away : m.result.home, mine = P.side === 'A' ? m.result.home : m.result.away;
    const keeper = keeperOf(opp.lineup, opp.formation);
    const list = mine.lineup.filter(id => PLAYERS[id]).sort((a, b) => penSkill(PLAYERS[b]) - penSkill(PLAYERS[a]));
    box.innerHTML = `<section class="panel pens-head"><h2>🎯 Pênaltis!</h2>
      <p class="muted">Escolha a ordem dos 5 cobradores em <b id="pen-count"></b>. Se não confirmar, valem os da sua última disputa (ou os melhores batedores). Goleiro deles: <b>${PLAYERS[keeper] ? esc(PLAYERS[keeper].name) + ' (' + PLAYERS[keeper].ovr + ')' : '—'}</b>.</p>
      <div class="pen-list">${list.map(id => { const p = PLAYERS[id], k = P.takers.indexOf(id), pct = Math.round(penChance(id, keeper) * 100);
        return `<button class="pen-row ${k >= 0 ? 'on' : ''}" data-act="on-pen-pick" data-id="${id}" ${P.sent ? 'disabled' : ''}><span class="pen-n">${k >= 0 ? k + 1 : ''}</span><span class="prow-av">${photo(p)}</span><span class="prow-name"><b>${esc(p.shirt)}</b><small>${p.pos} · OVR ${p.ovr}</small></span><span class="pen-pct ${pct >= 80 ? 'up' : pct < 70 ? 'down' : ''}">${pct}%<small>chance de gol</small></span></button>`; }).join('')}</div>
      <div class="btn-row center">${P.sent ? '<span class="res-badge w">✔ Cobradores confirmados</span>' : `<button class="btn ghost" data-act="on-pen-auto">Automático</button><button class="btn primary" data-act="on-pen-send" ${P.takers.length ? '' : 'disabled'}>Confirmar cobradores</button>`}</div></section>`;
    return;
  }
  const k = sh.kicks.slice(0, Math.max(0, P.shown)), last = k[k.length - 1];
  const sc = s => k.filter(x => x.side === s && x.scored).length;
  const dots = s => { const ks = k.filter(x => x.side === s); return Array.from({ length: Math.max(5, ks.length) }, (_, i) => `<i class="pd ${ks[i] ? (ks[i].scored ? 'ok' : 'x') : ''}"></i>`).join(''); };
  const done = P.shown >= sh.kicks.length, win = sh.winner === 'A' ? m.home : m.away;
  box.innerHTML = `<section class="scoreboard panel pens-sb">
      <div class="sb-team"><span>${nameOf('A')}</span><div class="pen-dots">${dots('A')}</div></div>
      <div class="sb-center"><div class="sb-score"><span>${sc('A')}</span><i>:</i><span>${sc('B')}</span></div><div class="sb-clock">${done ? (win === ON.user.id ? '🎉 VOCÊ AVANÇA!' : P.side ? '😢 ELIMINADO' : esc(onName(win)) + ' avança') : 'Pênaltis'}</div></div>
      <div class="sb-team"><span>${nameOf('B')}</span><div class="pen-dots">${dots('B')}</div></div></section>
    ${last ? `<div class="panel pen-kick ${last.scored ? 'ok' : 'x'}"><span class="pk-who">${esc(PLAYERS[last.taker].name)} <small>(${nameOf(last.side)})</small></span><b>${ON_PEN_KIND[last.kind]}</b>${last.kind === 'defesa' ? `<small>${esc(PLAYERS[last.keeper].name)} pegou!</small>` : ''}</div>` : '<div class="panel pen-kick"><span class="pk-who">Os jogadores se preparam…</span></div>'}`;
}
/* Troca de tática no online: o jogo NÃO pausa (o outro está assistindo junto) */
function onLiveTacticModal() {
  const m = ON.anim && ON.matches.find(x => x.id === ON.anim.id);
  if (!m || !onMatchLive(m)) return;
  const side = m.home === ON.user.id ? 'A' : 'B', r = m.result;
  const left = 3 - (r.changes || []).filter(c => c.side === side).length;
  ON.liveT = ON.liveT || { ...(side === 'A' ? r.home.tactic : r.away.tactic) };
  const t = ON.liveT;
  modal(`<div class="live-tac"><h3>📋 Mudar a tática</h3>
    <p class="muted">O jogo continua rolando (o rival está assistindo junto). A tática nova vale a partir de 2 minutos depois de confirmar. ${left > 0 ? `Trocas restantes neste jogo: <b>${left}</b>.` : '<b>Você já fez as 3 trocas deste jogo.</b>'}</p>
    <div class="tpick-group"><h4>Estilo de jogo</h4><div class="lt-styles">${Object.entries(STYLES).map(([k, x]) => `<button class="lt-btn ${t.style === k ? 'on' : ''}" data-act="on-lt-style" data-v="${k}">${x.icon} ${x.name}<small class="muted">${x.desc}</small></button>`).join('')}</div></div>
    <div class="tpick-group"><h4>Mentalidade</h4><div class="seg ment">${Object.entries(MENTALITIES).map(([k, x]) => `<button class="${t.mentality === k ? 'on' : ''}" data-act="on-lt-ment" data-v="${k}">${x.icon} ${x.name}</button>`).join('')}</div></div>
    <div class="modal-btns"><button class="btn ghost" data-act="on-lt-close">Voltar ao jogo</button>${left > 0 ? '<button class="btn primary" data-act="on-lt-apply">Confirmar troca</button>' : ''}</div></div>`, 'wide');
}

/* ---------- quem está de fora assiste aos jogos da rodada ao vivo ---------- */
function onSpecMatches() { return (ON.anim.ids || []).map(id => ON.matches.find(x => x.id === id)).filter(Boolean); }
function onSpecHTML() {
  const ms = onSpecMatches(); if (!ms.length) { ON.anim = null; return ''; }
  const team = u => `<div class="sb-team">${onCrest(ON.players.find(p => p.user_id === u), 40)}<span>${esc(onName(u))}</span></div>`;
  return `<div class="match spec">
    <div class="panel spec-head"><div class="kicker">👀 Você está de fora nesta rodada · assistindo ao vivo</div>
      <h3>${esc(ms[0].label || 'Rodada ' + ms[0].round)}${ms.length > 1 ? ` · ${ms.length} jogos` : ''}</h3>
      <div class="sb-clock"><span class="live-dot"></span><span id="clock">0'</span></div><div class="sb-progress"><i id="mbar"></i></div></div>
    ${ms.map((m, i) => `<div class="scoreboard panel spec-sb">${team(m.home)}
      <div class="sb-center"><div class="sb-score"><span id="sa${i}">0</span><i>:</i><span id="sb${i}">0</span></div><small id="pen${i}" class="spec-pen"></small></div>
      ${team(m.away)}</div>`).join('')}
    <div id="flash" class="goal-flash"></div>
    <div class="panel feed-panel"><ul id="feed" class="feed"></ul></div>
  </div>`;
}
function onPlaySpec() {
  const ms0 = onSpecMatches(); if (!ms0.length) return;
  const total = Math.max(...ms0.map(m => 90 + (m.result.added || 3)));
  ON.anim.t0 = ON.anim.t0 || (ms0.some(onMatchLive) ? Math.min(...ms0.filter(onMatchLive).map(m => m.result.liveStart)) : onServerNow());
  ON.anim.ms = ms0.some(onMatchLive) ? (ms0.find(onMatchLive).result.msPerMin || ON_MS_PER_MIN) : ON_MS_PER_MIN;
  const sts = ms0.map(() => ({}));
  const $ = id => document.getElementById(id);
  const add = (h, cls = '') => { const f = $('feed'); if (f) f.insertAdjacentHTML('afterbegin', `<li class="ev ${cls}">${h}</li>`); };
  const vs = m => `${esc(onName(m.home))} × ${esc(onName(m.away))}`;
  add(`<span class="ev-min">0'</span><span class="ev-ic">📣</span><span>Bola rolando! ${esc(ms0[0].label || 'Rodada ' + ms0[0].round)}</span>`, 'info');
  onRunClock(total, min => {
    if (!$('clock')) { clearTimer(); return; }
    $('clock').textContent = fmtMin(min); $('mbar').style.width = (min / total * 100) + '%';
    const ms = ms0.map(m => ON.matches.find(x => x.id === m.id) || m);
    const scs = ms.map(m => onScoreAt(m, min));
    ms.forEach((m, i) => {
      const end = 90 + (m.result.added || 3);
      for (const e of onEventsUpTo(sts[i], m, min)) {
        if (e.type === 'chance' || e.type === 'tactic') continue; // vários jogos: só o que importa
        if (e.type === 'goal') {
          const el = $((e.side === 'A' ? 'sa' : 'sb') + i); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
          const fl = $('flash'); fl.className = 'goal-flash show mine'; fl.innerHTML = `<span>GOOOL!</span><small>${esc(PLAYERS[e.player].name)} · ${esc(onName(e.side === 'A' ? m.home : m.away))}</small>`;
          setTimeout(() => { fl.className = 'goal-flash'; }, 1300);
        }
        add(`<span class="ev-min">${fmtMin(e.min)}</span><span class="ev-ic">${evIcon[e.type]}</span><span>${onEvText(e, m, 'A')}${ms.length > 1 ? `<small>${vs(m)}</small>` : ''}</span>`, e.type + ' side-' + e.side);
      }
      $('sa' + i).textContent = scs[i][0]; $('sb' + i).textContent = scs[i][1];
      if (min === end) add(`<span class="ev-min">FIM</span><span class="ev-ic">🏁</span><span>${vs(m)}: ${scs[i][0]} × ${scs[i][1]}${onGoesToPens(m) ? ' · vai para os pênaltis!' : ''}</span>`, 'info');
    });
    if (min === 45) add(`<span class="ev-min">45'</span><span class="ev-ic">⏸️</span><span>Intervalo: ${ms.map((m, i) => `${vs(m)} ${scs[i][0]} × ${scs[i][1]}`).join(' · ')}</span>`, 'info');
    if (min >= total) {
      clearTimer(); onScheduleSettle(ms);
      const pen = ms.filter(onGoesToPens);
      if (!pen.length) { setTimeout(onEndAnim, 2500); return; }
      // pênaltis de quem está de fora: espera os cobradores e mostra a disputa cobrança a cobrança
      pen.forEach(m => { const i = ms.indexOf(m); $('pen' + i).textContent = 'pênaltis…'; });
      add(`<span class="ev-min">🎯</span><span class="ev-ic">⏳</span><span>Pênaltis! Os técnicos estão escolhendo os cobradores…</span>`, 'info');
      const shown = pen.map(() => 0); let revealAt = 0, doneAt = 0, asked = false;
      UI.timer = setInterval(() => {
        const cur = pen.map(m => ON.matches.find(x => x.id === m.id) || m);
        if (!cur.every(m => m.result.shootout)) {
          if (!asked && onServerNow() > Math.max(...cur.map(onSettleAt)) + 6000) { asked = true; onCall('settle', { room_id: ON.roomId }).then(() => onRefresh(true)).catch(() => { }); }
          return;
        }
        if (!revealAt) revealAt = Date.now();
        const n = Math.floor((Date.now() - revealAt) / 1500) + 1;
        let all = true;
        cur.forEach((m, j) => {
          const sh = m.result.shootout, i = ms.findIndex(x => x.id === m.id), upto = Math.min(sh.kicks.length, n);
          while (shown[j] < upto) {
            const k = sh.kicks[shown[j]++];
            add(`<span class="ev-min">P${shown[j]}</span><span class="ev-ic">${k.scored ? '⚽' : '❌'}</span><span>${esc(PLAYERS[k.taker].name)} <span class="muted">(${esc(onName(k.side === 'A' ? m.home : m.away))})</span> · ${ON_PEN_KIND[k.kind]}${cur.length > 1 ? `<small>${vs(m)}</small>` : ''}</span>`, k.scored ? 'goal' : 'chance');
            const ks = sh.kicks.slice(0, shown[j]);
            $('pen' + i).textContent = `pênaltis ${ks.filter(x => x.side === 'A' && x.scored).length} × ${ks.filter(x => x.side === 'B' && x.scored).length}`;
          }
          if (shown[j] < sh.kicks.length) all = false;
          else if (shown[j] === sh.kicks.length && !m._penDone) { m._penDone = true; add(`<span class="ev-min">🎯</span><span class="ev-ic">🏁</span><span>${vs(m)}: ${esc(onName(sh.winner === 'A' ? m.home : m.away))} avança nos pênaltis (${sh.a} × ${sh.b})</span>`, 'info'); }
        });
        if (all) { if (!doneAt) doneAt = Date.now(); else if (Date.now() - doneAt > 3500) onEndAnim(); }
      }, 250);
    }
  });
}
function onEndAnim() {
  clearTimer();
  if (ON.anim) onScheduleSettle(ON.anim.spec ? onSpecMatches() : [ON.matches.find(x => x.id === ON.anim.id)].filter(Boolean)); // pulou: o resultado é gravado quando o jogo acabar
  if (ON.anim) { ON.animDone = ON.animDone || new Set(); (ON.anim.ids || [ON.anim.id]).forEach(id => ON.animDone.add(id)); }
  ON.anim = null; ON.liveT = null;
  if (UI.screen === 'oroom') { render(); window.scrollTo(0, 0); }
}

/* =========================================================================
   DRAFT ONLINE (reaproveita a tela de montagem do modo individual)
   ========================================================================= */
function onStartDraft() {
  draft = { formation: '4-3-3', slots: Array(11).fill(null), sel: 0, pos: 'AUTO', club: 'ALL', q: '', sort: 'ovr', difficulty: 'normal', teamName: '', clubId: null, pickingClub: true, online: true, budget: ON.room.budget };
  go('draft');
}
async function onSubmitDraft() {
  const d = draft;
  if (d.slots.some(x => !x)) { toast('Escale os 11 jogadores.'); return; }
  const r = await onAct('submit_squad', { room_id: ON.roomId, club_id: d.clubId, formation: d.formation, lineup: d.slots, tactic: { style: 'posse', mentality: 'equilibrada' } }, 'Elenco enviado! Ele fica secreto até o adversário confirmar.');
  if (!r) return;
  draft = null;
  await onLoadRoom(ON.roomId);
  go('oroom');
}

/* =========================================================================
   MEU ELENCO (modo individual + elencos online)
   ========================================================================= */
SCREENS.myteams = () => {
  post = async () => { if (onConfigured() && !ON.ready) await onInit(); if (ON.ready && !ON.mySquads) { await onLoadMySquads(); if (UI.screen === 'myteams') render(); } };
  const ind = S ? `<section class="panel"><h3 class="panel-title">🏆 Modo Individual · ${esc(S.teamName)} <span class="count">OVR ${Math.round(myProfile().ovr)}</span></h3>
      ${fieldHTML(S.lineup, S.formation, { small: true })}
      <p class="hint">${S.formation} · ${S.bench.length} reserva(s) · ${S.acquired.length} roubado(s) · ${myPosition()}º no Brasileirão</p>
      <div class="btn-row"><button class="btn primary" data-act="nav" data-to="team">Gerenciar elenco</button><button class="btn ghost" data-act="continue">Continuar campeonato</button></div></section>`
    : `<section class="panel"><h3 class="panel-title">🏆 Modo Individual</h3><p class="empty">Nenhum campeonato em andamento.</p><div class="btn-row center"><button class="btn primary" data-act="new">Iniciar torneio</button></div></section>`;
  const online = (ON.mySquads || []).map(s => `<section class="panel"><h3 class="panel-title">🌐 Sala ${esc(s.code)} ${s.club ? crest(CLUBS[s.club], 18) : ''} <span class="count">OVR ${Math.round(onSquadOvr(s))}</span></h3>
      ${fieldHTML(s.lineup, s.formation, { small: true })}
      <p class="hint">${s.formation} · ${s.bench.length} reserva(s) · ${onStatusLabel(s.status)}</p>
      <div class="btn-row"><button class="btn primary" data-act="on-open" data-id="${s.room_id}">Abrir sala</button></div></section>`).join('');
  return `<div class="page-head"><button class="btn ghost sm" data-act="nav" data-to="menu">← Menu</button><div><h2>👕 Meu Elenco</h2><p class="muted">Seus times no modo individual e nas salas online.</p></div></div>
    <div class="hist-grid">${ind}${online || (onConfigured() ? `<section class="panel"><h3 class="panel-title">🌐 Modo Online</h3><p class="empty">${ON.ready ? 'Você ainda não tem elenco em nenhuma sala.' : 'Carregando…'}</p></section>` : '')}</div>`;
};
async function onLoadMySquads() {
  const { data } = await ON.client.from('squads').select('room_id, formation, lineup, bench, rooms(code, status)').eq('user_id', ON.user.id);
  const { data: rp } = await ON.client.from('room_players').select('room_id, club_id').eq('user_id', ON.user.id);
  ON.mySquads = (data || []).filter(s => s.rooms && s.rooms.status !== 'closed' && s.lineup.length === 11)
    .map(s => ({ ...s, code: s.rooms.code, status: s.rooms.status, club: ((rp || []).find(x => x.room_id === s.room_id) || {}).club_id }));
}

/* =========================================================================
   AÇÕES
   ========================================================================= */
Object.assign(ACTIONS, {
  'on-retry': async () => { ON.error = ''; render(); },
  'on-nick': async () => {
    const v = (document.getElementById('on-nick') || {}).value || '';
    const r = await onAct('profile', { nickname: v.trim() }); if (!r) return;
    ON.nickname = r.nickname; ON.ranking = null; render();
  },
  'on-rename': (d, el, ev) => { ev.preventDefault(); ON.nickname = ''; render(); },
  'on-budget': d => { ON.newBudget = +d.v; render(); },
  'on-pick-secs': d => { ON.newSecs = +d.v; render(); },
  'on-format': d => { ON.newFormat = d.v; if (d.v === 'groups' && onNewPlayers() < 4) ON.newPlayers = 4; render(); },
  'on-players': d => { ON.newPlayers = +d.v; render(); },
  'on-legs': d => { ON.newLegs = +d.v; render(); },
  'on-create': async () => { const r = await onAct('create_room', { budget: ON.newBudget || 135, pick_seconds: ON.newSecs || 60, format: onNewFormat(), max_players: onNewPlayers(), legs: ON.newLegs || 1 }, 'Sala criada! Mande o código para seu amigo.'); if (r) onOpenRoom(r.room_id); },
  'on-join': async () => {
    const code = ((document.getElementById('on-code') || {}).value || '').trim().toUpperCase();
    if (code.length !== 6) { toast('O código tem 6 caracteres.'); return; }
    const r = await onAct('join_room', { code }, 'Você entrou na sala!'); if (r) { ON.pendingCode = ''; onOpenRoom(r.room_id); }
  },
  'on-open': d => onOpenRoom(d.id),
  'on-back': () => { onForgetRoom(); ON.ranking = null; ON.myRooms = null; go('online'); },
  'on-copy': async () => { try { await navigator.clipboard.writeText(ON.room.code); toast('Código copiado: ' + ON.room.code); } catch (_) { toast('Código: ' + ON.room.code); } },
  'on-copy-link': async () => { try { await navigator.clipboard.writeText(onShare()); toast('Link copiado!'); } catch (_) { toast(onShare()); } },
  'on-ready': async d => { const me = onMe(); if (me) { me.ready = d.v === '1'; onRenderKeepScroll(); } const r = await onAct('set_ready', { room_id: ON.roomId, ready: d.v === '1' }); if (!r) onRefresh(true); },
  'on-start': async () => { await onAct('start', { room_id: ON.roomId }, 'Partida iniciada! Montem seus elencos.'); onRefresh(true); },
  'on-leave': () => confirmModal('Sair da sala?', ON.room && ON.room.status !== 'lobby' ? 'A partida fica pausada. Você pode voltar depois com o mesmo código.' : 'Você sai da sala de espera.', 'on-leave-go', 'Sair'),
  'on-leave-go': async () => { closeModal(); const r = await onAct('leave_room', { room_id: ON.roomId }); if (r) { onForgetRoom(); ON.ranking = null; ON.myRooms = null; go('online'); } },
  'on-cfg-open': d => {
    const r = ON.room, inRoom = ON.players.filter(p => !p.left_room || p.user_id === ON.user.id).length;
    ON.cfgMode = d.mode;
    ON.cfg = { format: r.format || 'league', max_players: Math.max(r.max_players, inRoom), legs: r.legs || 1, budget: r.budget, pick_seconds: r.pick_seconds || 60 };
    onCfgModal();
  },
  'on-cfg': d => {
    const c = ON.cfg; c[d.k] = d.k === 'format' ? d.v : +d.v;
    if (c.format === 'groups' && c.max_players < 4) c.max_players = 4;
    onCfgModal();
  },
  'on-cfg-save': async () => {
    const restart = ON.cfgMode === 'restart';
    const r = await onAct(restart ? 'restart_room' : 'update_settings', { room_id: ON.roomId, ...ON.cfg }, restart ? 'Sala reiniciada! Escolham escudo e formação.' : 'Configurações salvas.');
    if (!r) return;
    closeModal(); ON.anim = null; ON.seen = new Set(); onRefresh(true); window.scrollTo(0, 0);
  },
  'on-keep-open': async () => { const r = await onAct('keep_open', { room_id: ON.roomId }, 'Contador reiniciado.'); if (r) onRefresh(true); },
  'on-close': () => confirmModal('Encerrar a sala?', 'A sala fecha para todos. O histórico das partidas continua no ranking.', 'on-close-go', 'Encerrar'),
  'on-close-go': async () => { closeModal(); const r = await onAct('close_room', { room_id: ON.roomId }); if (r) { onForgetRoom(); go('online'); } },
  'on-draft': () => onStartDraft(),
  'on-formation': async d => { const me = onMe(); const prev = me && me.formation; if (me) { me.formation = d.v; onRenderKeepScroll(); } const r = await onAct('set_formation', { room_id: ON.roomId, formation: d.v }); if (!r && me) { me.formation = prev; onRefresh(true); } },
  'on-club': async d => { const me = onMe(); const prev = me && me.club_id; if (me) { me.club_id = d.v; onRenderKeepScroll(); } const r = await onAct('set_club', { room_id: ON.roomId, club_id: d.v }); if (!r && me) { me.club_id = prev; onRefresh(true); } },
  'on-draft-club': d => { ON.draftClub = d.v; onRenderKeepScroll(); },
  'on-draft-pos': d => { ON.draftPos = d.v; onRenderKeepScroll(); },
  'on-pick': async d => {
    if (ON.busy) return;
    const p = PLAYERS[d.id], k = ON.room.draft_pick, turn = onDraftTurn(k);
    const slot = turn.bench ? turn.slot : draftSlotFor(onFormOf(ON.user.id), onSlotsOf(ON.user.id), p.pos);
    if (slot === undefined) { toast('Essa posição já está completa no seu time.'); return; }
    // resposta imediata: a escolha aparece na hora; o servidor confirma em seguida
    ON.picks = [...ON.picks, { room_id: ON.roomId, pick_no: k, user_id: ON.user.id, slot, player_id: d.id, auto: false }];
    ON.room = { ...ON.room, draft_pick: k + 1 }; ON.draftQ = ''; onRenderKeepScroll();
    const r = await onAct('draft_pick', { room_id: ON.roomId, player_id: d.id }, `Você escolheu ${p.shirt}!`);
    if (!r) onRefresh(true); // recusado: volta ao estado do servidor
  },
  'ol-slot': d => onEditSwap({ t: 's', i: +d.i }),
  'ol-bench': d => onEditSwap({ t: 'b', i: +d.i }),
  'ol-style': d => { ON.edit.tactic.style = d.v; ON.edit.dirty = true; onRenderKeepScroll(); },
  'ol-ment': d => { ON.edit.tactic.mentality = d.v; ON.edit.dirty = true; onRenderKeepScroll(); },
  'on-unready-match': async () => {
    const me = onMe(); if (me) { me.lineup_ready = false; onRenderKeepScroll(); }
    const r = await onAct('unready_match', { room_id: ON.roomId });
    if (!r) { onRefresh(true); return; }
    toast('Confirmação cancelada. Pode mexer no time.');
  },
  'on-ready-match': async () => {
    const e = ON.edit;
    const me = onMe(); if (me) { me.lineup_ready = true; onRenderKeepScroll(); }
    const r = await onAct('ready_match', { room_id: ON.roomId, formation: e.formation, lineup: e.lineup, bench: e.bench, tactic: e.tactic });
    if (!r && me) { me.lineup_ready = false; onRefresh(true); }
    if (!r) return;
    e.dirty = false;
    toast(r.waiting ? 'Escalação confirmada! Aguardando o adversário.' : 'Partida simulada!');
    onRefresh(true);
  },
  'on-steal-pos': d => { ON.stealPos = d.v; onRenderKeepScroll(); },
  'on-steal': d => {
    const p = PLAYERS[d.id];
    const mt = ON.matches.find(x => x.id === d.match);
    const loserName = mt ? onName(mt.home === ON.user.id ? mt.away : mt.home) : 'o adversário';
    const mine = ON.squads[ON.user.id];
    if (mine && mine.bench.length >= BENCH_MAX) { modal(releasePickerHTML(p, mine.lineup, mine.bench, 'on-steal-go', `data-match="${d.match}" data-id="${d.id}"`, loserName), 'wide'); return; }
    modal(`<div class="steal-confirm">${card(p, { cls: 'lg', full: true })}<div><h3>Roubar ${esc(p.name)}?</h3><p class="muted">${POS_NAME[p.pos]} · Overall ${p.ovr}</p><p>Ele sai do elenco de ${esc(loserName)} e vai para o seu banco.</p>
      <div class="modal-btns"><button class="btn ghost" data-act="close">Voltar</button><button class="btn gold" data-act="on-steal-go" data-match="${d.match}" data-id="${d.id}">🦹 Roubar!</button></div></div></div>`, 'wide');
  },
  'on-bs-team': d => { ON.bsFrom = d.v; onRenderKeepScroll(); },
  'on-bsteal': d => {
    const p = PLAYERS[d.id], fromName = onName(d.from), mine = ON.squads[ON.user.id];
    if (mine && mine.bench.length >= BENCH_MAX) { modal(releasePickerHTML(p, mine.lineup, mine.bench, 'on-bsteal-go', `data-from="${d.from}" data-id="${d.id}"`, fromName), 'wide'); return; }
    modal(`<div class="steal-confirm">${card(p, { cls: 'lg', full: true })}<div><h3>Roubar ${esc(p.name)}?</h3><p class="muted">${POS_NAME[p.pos]} · Overall ${p.ovr}</p><p>Ele sai do elenco de ${esc(fromName)} e vai para o seu banco.</p>
      <div class="modal-btns"><button class="btn ghost" data-act="close">Voltar</button><button class="btn gold" data-act="on-bsteal-go" data-from="${d.from}" data-id="${d.id}">🔦 Roubar!</button></div></div></div>`, 'wide');
  },
  'on-bsteal-go': async d => {
    closeModal();
    const r = await onAct('bottom_steal', { room_id: ON.roomId, from_user: d.from, player_id: d.id, release_id: d.out || null });
    if (!r) return;
    const p = PLAYERS[d.id];
    modal(`<div class="reveal"><div class="reveal-rays"></div><div class="kicker gold-t">Roubo do lanterna!</div><div class="reveal-card">${card(p, { cls: 'lg', full: true })}</div><h3>${esc(p.name)} agora é seu!</h3><p class="muted">Veio do elenco de ${esc(onName(d.from))}. ${d.out ? esc(PLAYERS[d.out].shirt) + ' saiu do seu elenco. ' : ''}Ajuste a escalação antes da próxima rodada.</p><div class="modal-btns"><button class="btn primary" data-act="close">Bora!</button></div></div>`, 'wide reveal-modal');
    ON.edit = null; onRefresh(true);
  },
  'on-steal-go': async d => {
    closeModal();
    const r = await onAct('steal', { room_id: ON.roomId, match_id: d.match, player_id: d.id, release_id: d.out || null });
    if (!r) return;
    const p = PLAYERS[d.id];
    const wasStarter = d.out && ON.squads[ON.user.id] && ON.squads[ON.user.id].lineup.includes(d.out);
    modal(`<div class="reveal"><div class="reveal-rays"></div><div class="kicker gold-t">Craque roubado!</div><div class="reveal-card">${card(p, { cls: 'lg', full: true })}</div><h3>${esc(p.name)} agora é seu!</h3><p class="muted">${d.out ? `${esc(PLAYERS[d.out].shirt)} saiu do seu elenco. ` : ''}${wasStarter ? 'Ele entrou no lugar do titular que saiu.' : 'Ele está no seu banco.'} Ajuste a escalação antes da próxima rodada.</p><div class="modal-btns"><button class="btn primary" data-act="close">Bora!</button></div></div>`, 'wide reveal-modal');
    ON.edit = null; onRefresh(true);
  },
  'on-replay': d => { ON.anim = { id: d.id }; render(); window.scrollTo(0, 0); },
  'on-view': d => onShowSquad(d.id),
  'on-skip': () => onEndAnim(),
  'on-pen-pick': d => { const P = ON.anim && ON.anim.pen; if (!P || P.sent) return; const i = P.takers.indexOf(d.id); if (i >= 0) P.takers.splice(i, 1); else if (P.takers.length < 5) P.takers.push(d.id); onPensDraw(); },
  'on-pen-auto': () => { const P = ON.anim && ON.anim.pen; const m = P && ON.matches.find(x => x.id === P.id); if (!m || P.sent) return; P.takers = autoTakers((P.side === 'A' ? m.result.home : m.result.away).lineup); onPensDraw(); },
  'on-pen-send': async () => {
    const P = ON.anim && ON.anim.pen; if (!P || P.sent || !P.takers.length) return;
    const r = await onAct('set_takers', { room_id: ON.roomId, match_id: P.id, takers: P.takers });
    if (r) { P.sent = true; ON.myTakers = r.takers; toast('Cobradores confirmados!'); onPensDraw(); }
  },
  'on-lt-open': () => { ON.liveT = null; onLiveTacticModal(); },
  'on-lt-style': d => { ON.liveT.style = d.v; onLiveTacticModal(); },
  'on-lt-ment': d => { ON.liveT.mentality = d.v; onLiveTacticModal(); },
  'on-lt-close': () => { ON.liveT = null; closeModal(); },
  'on-lt-apply': async () => {
    const m = ON.anim && ON.matches.find(x => x.id === ON.anim.id), t = ON.liveT; if (!m || !t) return;
    ON.liveT = null; closeModal();
    const r = await onAct('live_tactic', { room_id: ON.roomId, match_id: m.id, tactic: t });
    if (r) { toast(`Tática nova em campo a partir dos ${r.from}'!`); ON.myTactic = { ...t }; onRefresh(true); }
  },
  'nav-online': () => go('online'),
});
function onEditSwap(cur) {
  const e = ON.edit; if (!e) return;
  if (!e.sel) { e.sel = cur; onRenderKeepScroll(); return; }
  if (e.sel.t === cur.t && e.sel.i === cur.i) { e.sel = null; onRenderKeepScroll(); return; }
  if (e.sel.t === 'b' && cur.t === 'b') { e.sel = cur; onRenderKeepScroll(); return; }
  const get = x => x.t === 's' ? e.lineup[x.i] : e.bench[x.i];
  const set = (x, v) => { if (x.t === 's') e.lineup[x.i] = v; else e.bench[x.i] = v; };
  const a = get(e.sel), b = get(cur); set(e.sel, b); set(cur, a);
  e.sel = null; e.dirty = true; onRenderKeepScroll();
}
document.addEventListener('input', ev => {
  if (ev.target.dataset.input === 'on-draft-q') {
    ON.draftQ = ev.target.value;
    const pos = ev.target.selectionStart; onRenderKeepScroll();
    const el = document.querySelector('[data-input="on-draft-q"]'); if (el) { el.focus(); el.setSelectionRange(pos, pos); }
  }
});
document.addEventListener('change', ev => {
  if (ev.target.dataset.change === 'on-draft-price') { ON.draftPrice = ev.target.value; onRenderKeepScroll(); }
  if (ev.target.dataset.change === 'ol-formation' && ON.edit) {
    ON.edit.formation = ev.target.value; ON.edit.lineup = assignLineup(ON.edit.lineup, ev.target.value); ON.edit.dirty = true; onRenderKeepScroll();
  }
});

/* Link de convite (?sala=CODIGO): abre direto o Modo Online com o código preenchido */
(function onBoot() {
  const code = new URLSearchParams(location.search).get('sala');
  if (code) { ON.pendingCode = code.toUpperCase().slice(0, 6); setTimeout(() => go('online')); return; }
  // estava numa partida e fechou o site: ao abrir de novo, volta direto para a sala
  let rid = null; try { rid = localStorage.getItem(ON_ROOM_KEY); } catch (_) { }
  if (!rid || !onConfigured()) return;
  setTimeout(async () => {
    await onInit();
    if (!ON.ready || !ON.nickname || ON.roomId || UI.screen !== 'menu') return;
    const { data, error } = await ON.client.from('rooms').select('status').eq('id', rid).maybeSingle();
    if (error) return;
    if (!data || data.status === 'closed') { try { localStorage.removeItem(ON_ROOM_KEY); } catch (_) { } return; }
    if (data.status === 'finished' || ON.roomId || UI.screen !== 'menu') return;
    toast('Voltando para a sua sala…');
    onOpenRoom(rid);
  });
})();

/* ---------- Cronômetro do draft: 60 s por escolha; ao zerar, o servidor escolhe automaticamente ---------- */
function onStartTicker() {
  if (ON.ticker) return;
  ON.ticker = setInterval(() => {
    onIdleTick();
    const room = ON.room;
    if (!room || room.status !== 'draft' || !room.pick_deadline) return;
    const left = Math.ceil((new Date(room.pick_deadline).getTime() - Date.now()) / 1000);
    const el = document.getElementById('dt-timer');
    if (el && UI.screen === 'oroom') {
      const s = Math.max(0, left);
      const myTurn = onDraftTurn(room.draft_pick).uid === ON.user.id;
      el.textContent = s > 0 ? `⏱️ 0:${String(s).padStart(2, '0')}` : '⏱️ Escolhendo automaticamente…';
      el.className = 'dt-timer' + (s <= 10 ? ' warn' : '') + (myTurn ? ' mine' : '');
    }
    // tempo esgotado: pede ao servidor a escolha automática (só uma vez por escolha)
    if (left <= 0 && ON.timeoutReq !== room.draft_pick) {
      ON.timeoutReq = room.draft_pick;
      onCall('draft_timeout', { room_id: ON.roomId, expected_pick: room.draft_pick })
        .then(r => { if (r && r.auto && r.player_id) toast(`⏱️ Tempo esgotado: ${onName(onDraftTurn(room.draft_pick).uid)} ficou com ${PLAYERS[r.player_id].shirt}.`); onRefresh(true); })
        .catch(() => { setTimeout(() => { if (ON.timeoutReq === room.draft_pick) ON.timeoutReq = null; }, 3000); });
    }
  }, 500);
}
