/* =========================================================================
   MOTOR DO JOGO — dados, formações, força dos times e simulação
   ========================================================================= */

const BENCH_MAX = 5; // máximo de reservas por elenco (11 titulares + 5 reservas), vale no individual e no online
const DRAFT_BENCH = 3; // reservas escolhidas no draft online (3 rodadas extras, qualquer posição)
const POS_LIST = ['GOL', 'LD', 'ZAG', 'LE', 'VOL', 'MEI', 'PD', 'ATA', 'PE'];
const POS_NAME = { GOL: 'Goleiro', LD: 'Lateral-direito', LE: 'Lateral-esquerdo', ZAG: 'Zagueiro', VOL: 'Volante', MEI: 'Meia', PD: 'Ponta-direita', PE: 'Ponta-esquerda', ATA: 'Centroavante' };

const CLUBS = {};
const PLAYERS = {};
const CLUB_LIST = [];

function slug(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const FOREIGN_LIST = []; // clubes sul-americanos: só jogam as copas (não entram no draft nem no online)

(function buildDatabase() {
  const foreign = [...(typeof SULA_DATA !== 'undefined' ? SULA_DATA : []), ...(typeof MUNDIAL_DATA !== 'undefined' ? MUNDIAL_DATA : [])];
  if (typeof PLAYER_PHOTOS !== 'undefined') {
    if (typeof SULA_PHOTOS !== 'undefined') Object.assign(PLAYER_PHOTOS, SULA_PHOTOS);
    if (typeof MUNDIAL_PHOTOS !== 'undefined') Object.assign(PLAYER_PHOTOS, MUNDIAL_PHOTOS);
  }
  for (const c of [...CLUBS_DATA, ...foreign]) {
    const isForeign = foreign.includes(c);
    const club = { id: c.id, name: c.name, c1: c.c1, c2: c.c2, crest: c.crest || '', players: [] };
    if (isForeign) Object.assign(club, { foreign: true, country: c.country, style: c.style });
    for (const line of c.elenco.split('\n')) {
      const t = line.trim();
      if (!t || t.startsWith('#')) continue;
      const [name, pos, ovr, mv] = t.split(';').map(s => s.trim());
      if (!POS_NAME[pos]) { console.warn('Posição inválida:', c.id, t); continue; }
      let id = c.id + ':' + slug(name);
      while (PLAYERS[id]) id += '_';
      const o = Math.max(1, Math.min(100, +ovr || 50));
      const photo = (typeof PLAYER_PHOTOS !== 'undefined' && PLAYER_PHOTOS[id]) || '';
      // mv = valor de mercado real (Transfermarkt, só informativo)
      // value = preço no jogo: depende SOMENTE do overall (maior overall = sempre mais caro)
      const realMv = +mv > 0 ? +mv : 0;
      // nacionalidade (Transfermarkt). Sem o dado: brasileiro se joga no Brasileirão; em clube estrangeiro fica
      // sem nacionalidade (não dá química de nação), para não virar "espanhol" só por jogar na Espanha
      const nat = (typeof PLAYER_NATIONS !== 'undefined' && PLAYER_NATIONS[id]) || (c.country ? null : 'BRA');
      PLAYERS[id] = { id, name, shirt: (SHIRT_NAMES && SHIRT_NAMES[name]) || name, pos, ovr: o, club: c.id, photo, value: gamePrice(o), mv: realMv, nat };
      if (isForeign) PLAYERS[id].foreign = true;
      club.players.push(id);
    }
    CLUBS[c.id] = club;
    (isForeign ? FOREIGN_LIST : CLUB_LIST).push(club);
  }
})();

/* ---------- Formações (x/y em % do campo, ataque para cima) ---------- */
const F = (role, label, x, y) => ({ role, label, x, y });
const GK = F('GOL', 'GOL', 50, 90);
const BACK4 = [F('LE', 'LE', 13, 70), F('ZAG', 'ZAG', 37, 76), F('ZAG', 'ZAG', 63, 76), F('LD', 'LD', 87, 70)];
const BACK3 = [F('ZAG', 'ZAG', 24, 75), F('ZAG', 'ZAG', 50, 78), F('ZAG', 'ZAG', 76, 75)];

const FORMATIONS = {
  '4-3-3': [GK, ...BACK4, F('VOL', 'VOL', 50, 57), F('MEI', 'MEI', 27, 44), F('MEI', 'MEI', 73, 44), F('PE', 'PE', 16, 22), F('ATA', 'CA', 50, 14), F('PD', 'PD', 84, 22)],
  '4-4-2': [GK, ...BACK4, F('MEI', 'ME', 12, 42), F('VOL', 'VOL', 37, 53), F('VOL', 'VOL', 63, 53), F('MEI', 'MD', 88, 42), F('ATA', 'ATA', 36, 17), F('ATA', 'ATA', 64, 17)],
  '4-2-3-1': [GK, ...BACK4, F('VOL', 'VOL', 36, 57), F('VOL', 'VOL', 64, 57), F('PE', 'PE', 15, 35), F('MEI', 'MEI', 50, 38), F('PD', 'PD', 85, 35), F('ATA', 'CA', 50, 14)],
  '4-1-2-1-2': [GK, ...BACK4, F('VOL', 'VOL', 50, 59), F('MEI', 'MEI', 26, 46), F('MEI', 'MEI', 74, 46), F('MEI', 'MEI', 50, 33), F('ATA', 'ATA', 35, 15), F('ATA', 'ATA', 65, 15)],
  '3-5-2': [GK, ...BACK3, F('LE', 'ALE', 10, 48), F('VOL', 'VOL', 36, 57), F('VOL', 'VOL', 64, 57), F('LD', 'ALD', 90, 48), F('MEI', 'MEI', 50, 37), F('ATA', 'ATA', 35, 16), F('ATA', 'ATA', 65, 16)],
  '3-4-3': [GK, ...BACK3, F('LE', 'ALE', 11, 50), F('VOL', 'VOL', 36, 54), F('VOL', 'VOL', 64, 54), F('LD', 'ALD', 89, 50), F('PE', 'PE', 16, 22), F('ATA', 'CA', 50, 14), F('PD', 'PD', 84, 22)],
  '5-3-2': [GK, F('LE', 'ALE', 9, 62), F('ZAG', 'ZAG', 29, 76), F('ZAG', 'ZAG', 50, 79), F('ZAG', 'ZAG', 71, 76), F('LD', 'ALD', 91, 62), F('VOL', 'VOL', 50, 56), F('MEI', 'MEI', 27, 43), F('MEI', 'MEI', 73, 43), F('ATA', 'ATA', 35, 16), F('ATA', 'ATA', 65, 16)],
};
/* Ordem das posições no draft online por turnos, para qualquer formação:
   goleiro, zagueiros, laterais, volantes, meias, pontas e atacantes (11 rodadas). */
const DRAFT_ROLE_ORDER = ["GOL", "ZAG", "LD", "LE", "VOL", "MEI", "PD", "PE", "ATA"];
/* Draft online livre: nas rodadas de titulares cada um escolhe, na sua vez, qualquer vaga que ainda
   falta na própria formação. takenSlots = vagas (0 a 10) já preenchidas. */
function draftOpenSlots(formation, takenSlots) {
  const f = FORMATIONS[formation] || FORMATIONS['4-3-3'];
  return f.map((s, i) => i).filter(i => !takenSlots.includes(i));
}
/* vaga onde entra um jogador da posição "pos" (a primeira vaga aberta dessa função) ou undefined */
function draftSlotFor(formation, takenSlots, pos) {
  const f = FORMATIONS[formation] || FORMATIONS['4-3-3'];
  return draftOpenSlots(formation, takenSlots).find(i => f[i].role === pos);
}
function draftSeq(formation) {
  const f = FORMATIONS[formation] || FORMATIONS["4-3-3"];
  return f.map((s, i) => i).sort((a, b) => DRAFT_ROLE_ORDER.indexOf(f[a].role) - DRAFT_ROLE_ORDER.indexOf(f[b].role) || a - b);
}

/* ---------- Adaptação de posição ----------
   Base por grupo (lateral, ponta...) e um ajuste de lado: lateral do lado trocado
   rende um pouco menos; ponta invertido (destro na esquerda) quase não perde. */
const POS_GROUP = { GOL: 'GOL', LD: 'LAT', LE: 'LAT', ZAG: 'ZAG', VOL: 'VOL', MEI: 'MEI', PD: 'PON', PE: 'PON', ATA: 'ATA' };
const POS_SIDE = { LD: 'D', PD: 'D', LE: 'E', PE: 'E' };
/* Quanto da qualidade do jogador "vai junto" para a outra posição (0 a 1).
   Fora de posição o overall vira: 50 + (overall − 50) × aproveitamento.
   Assim, posições parecidas (meia na ponta, volante na zaga) perdem pouco e
   posições sem relação perdem muito — e o craque NÃO leva o talento dele junto:
   um atacante 88 na zaga rende ~63, quase o mesmo que um atacante 75 (~59).
   Goleiro na linha (ou jogador de linha no gol) continua inviável. */
const POS_BASE = 50;
const GROUP_TRANSFER = {
  LAT: { LAT: 1, ZAG: .82, VOL: .75, MEI: .65, PON: .78, ATA: .45 },
  ZAG: { LAT: .75, ZAG: 1, VOL: .8, MEI: .5, PON: .35, ATA: .4 },
  VOL: { LAT: .72, ZAG: .8, VOL: 1, MEI: .86, PON: .55, ATA: .5 },
  MEI: { LAT: .55, ZAG: .4, VOL: .8, MEI: 1, PON: .88, ATA: .8 },
  PON: { LAT: .68, ZAG: .3, VOL: .5, MEI: .85, PON: 1, ATA: .85 },
  ATA: { LAT: .4, ZAG: .35, VOL: .45, MEI: .75, PON: .85, ATA: 1 },
};
function posTransfer(pos, role) {
  const g = POS_GROUP[pos], r = POS_GROUP[role];
  if (g === 'GOL' || r === 'GOL') return g === r ? 1 : 0;
  let k = GROUP_TRANSFER[g][r];
  const a = POS_SIDE[pos], b = POS_SIDE[role];
  if (a && b && a !== b) k *= g === 'PON' && r === 'PON' ? 0.95 : 0.9; // lado trocado
  return k;
}
function effOvr(p, role) {
  if (!role || p.pos === role) return p.ovr;
  const k = posTransfer(p.pos, role);
  if (k === 0) return Math.round(p.ovr * 0.35);
  if (p.ovr <= POS_BASE) return p.ovr;
  return Math.round(POS_BASE + (p.ovr - POS_BASE) * k);
}

/* Preço no draft em € milhões INTEIROS: cresce com o overall (nunca diminui quando o overall
   sobe). Mínimo de €1 mi. Dobra a cada 6 pontos de overall: craque é caro, mas dá para comprar.
   Ex.: 60 → €2 mi · 70 → €5 mi · 75 → €10 mi · 80 → €17 mi · 85 → €30 mi · 90 → €54 mi
   Com €135 mi dá um time inteiro de ~77, ou um craque e o resto mais barato. */
function gamePrice(ovr) {
  return Math.max(1, Math.round(17 * Math.pow(2, (ovr - 80) / 6)));
}
/* Estimativa de valor de mercado pelo overall (usada só quando faltar o dado do Transfermarkt) */
function marketValue(ovr, pos) {
  const POS_VALUE = { GOL: .8, LD: .95, LE: .95, ZAG: .95, VOL: 1, MEI: 1.08, PD: 1.1, PE: 1.1, ATA: 1.12 };
  const v = 2 * Math.pow(2, (ovr - 72) / 3.6) * POS_VALUE[pos];
  return Math.max(0.1, Math.round(v * 10) / 10);
}
function playerCost(p) { return p.value; }

/* Contribuição de cada função para ataque/meio/defesa/goleiro */
const ROLE_W = {
  GOL: { gk: 1 },
  LD: { def: .8, att: .25, mid: .2 },
  LE: { def: .8, att: .25, mid: .2 },
  ZAG: { def: 1 },
  VOL: { mid: 1, def: .5 },
  MEI: { mid: 1, att: .6 },
  PD: { att: .9, mid: .35 },
  PE: { att: .9, mid: .35 },
  ATA: { att: 1, mid: .15 },
};

/* ---------- Química (mesma lógica do Ultimate Team) ----------
   Cada titular tem de 0 a 3 pontos de química; o time vai de 0 a 33.
   Só ganha química (e só conta para os outros) quem joga na posição dele: fora de posição = 0.
   Os pontos vêm de quantos titulares em posição dividem com ele:
     clube:        2 → +1 · 5 → +2 · 7 → +3
     liga:         3 → +1 · 5 → +2 · 8 → +3
     nacionalidade 2 → +1 · 5 → +2 · 8 → +3
   A soma é limitada a 3. Como o modo individual é todo do Brasileirão, a liga brasileira não dá pontos
   (senão todo mundo teria 3 só por jogar na posição); as ligas estrangeiras do online dão. */
const CHEM_CLUB = [2, 5, 7], CHEM_LEAGUE = [3, 5, 8], CHEM_NATION = [2, 5, 8];
const CHEM_BONUS = 2 / 3; // cada ponto de química soma isto ao overall do jogador (3 pontos = +2)
function chemSteps(n, steps) { return n >= steps[2] ? 3 : n >= steps[1] ? 2 : n >= steps[0] ? 1 : 0; }
function playerLeague(p) { return CLUBS[p.club] && CLUBS[p.club].country || 'BRA'; }
function chemistry(ids, formation) {
  const f = FORMATIONS[formation];
  const on = ids.map((id, i) => { const p = PLAYERS[id]; return p && f[i] && p.pos === f[i].role ? p : null; });
  const cnt = { c: {}, l: {}, n: {} };
  for (const p of on) if (p) {
    cnt.c[p.club] = (cnt.c[p.club] || 0) + 1;
    const lg = playerLeague(p); cnt.l[lg] = (cnt.l[lg] || 0) + 1;
    if (p.nat) cnt.n[p.nat] = (cnt.n[p.nat] || 0) + 1;
  }
  const by = on.map(p => {
    if (!p) return 0;
    const lg = playerLeague(p);
    return Math.min(3, chemSteps(cnt.c[p.club], CHEM_CLUB) + (lg === 'BRA' ? 0 : chemSteps(cnt.l[lg], CHEM_LEAGUE)) + (p.nat ? chemSteps(cnt.n[p.nat], CHEM_NATION) : 0));
  });
  return { by, total: by.reduce((a, b) => a + b, 0) };
}

/* Força de um time: média de overall efetivo, com o bônus da química de cada jogador */
function teamProfile(ids, formation, boost = 0) {
  const f = FORMATIONS[formation];
  const acc = { att: [0, 0], mid: [0, 0], def: [0, 0], gk: [0, 0] };
  const ch = chemistry(ids, formation);
  let sum = 0, bsum = 0;
  ids.forEach((id, i) => {
    const p = PLAYERS[id]; if (!p) return;
    const role = f[i].role;
    const b = ch.by[i] * CHEM_BONUS;
    const e = effOvr(p, role) + b;
    sum += e - b; bsum += b;
    for (const k in ROLE_W[role]) { acc[k][0] += e * ROLE_W[role][k]; acc[k][1] += ROLE_W[role][k]; }
  });
  const chem = Math.round(ch.total / 33 * 100);
  const g = k => (acc[k][1] ? acc[k][0] / acc[k][1] : 35) + boost;
  return { base: sum / 11, ovr: (sum + bsum) / 11 + boost, att: g('att'), mid: g('mid'), def: g('def'), gk: g('gk'), chem, chemPts: ch.total, chemBy: ch.by };
}

/* Distribui jogadores nas vagas: primeiro posições exatas, depois a melhor adaptação */
function assignLineup(pool, formation) {
  const f = FORMATIONS[formation];
  const res = new Array(f.length).fill(null);
  const used = new Set();
  const sorted = [...pool].filter(id => PLAYERS[id]).sort((a, b) => PLAYERS[b].ovr - PLAYERS[a].ovr);
  f.forEach((s, i) => {
    const id = sorted.find(id => !used.has(id) && PLAYERS[id].pos === s.role);
    if (id) { res[i] = id; used.add(id); }
  });
  f.forEach((s, i) => {
    if (res[i]) return;
    let best = null, be = -1;
    for (const id of sorted) {
      if (used.has(id)) continue;
      const e = effOvr(PLAYERS[id], s.role);
      if (e > be) { be = e; best = id; }
    }
    if (best) { res[i] = best; used.add(best); }
  });
  return res;
}

/* Melhor escalação possível de um elenco (usado pela IA) */
/* Melhor formação para um grupo de jogadores. O resultado só depende de quem está no grupo
   e do bônus, então fica guardado (cache) e é devolvido como cópia: as telas e as rodadas da IA
   chamam isto muitas vezes com os mesmos elencos. */
const BEST_CACHE = new Map();
function bestLineup(pool, boost = 0) {
  const key = boost + '|' + pool.join(','); // mesma ordem = mesmo resultado (desempates idênticos aos de antes)
  let best = BEST_CACHE.get(key);
  if (!best) {
    for (const fm of Object.keys(FORMATIONS)) {
      const lineup = assignLineup(pool, fm);
      const prof = teamProfile(lineup, fm, boost);
      if (!best || prof.ovr > best.profile.ovr) best = { formation: fm, lineup, profile: prof };
    }
    if (BEST_CACHE.size > 3000) BEST_CACHE.clear();
    BEST_CACHE.set(key, best);
  }
  return { formation: best.formation, lineup: [...best.lineup], profile: { ...best.profile } };
}

/* ---------- Aleatoriedade ---------- */
function rint(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function gauss() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function poisson(l) { const L = Math.exp(-l); let k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }
function weightedPick(items, wfn) {
  const ws = items.map(wfn); const tot = ws.reduce((a, b) => a + b, 0);
  if (tot <= 0) return items[Math.floor(Math.random() * items.length)];
  let r = Math.random() * tot;
  for (let i = 0; i < items.length; i++) { r -= ws[i]; if (r <= 0) return items[i]; }
  return items[items.length - 1];
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* =========================================================================
   TÁTICA
   Estilos em ciclo (cada um vence um, perde para um e empata com dois):
   Pressão alta > Posse de bola > Jogo direto > Contra-ataque > Pressão alta
   ========================================================================= */
const STYLES = {
  posse: { name: 'Posse de bola', icon: '🎯', sector: 'mid', poss: 9, desc: 'Troca passes, controla o ritmo e cansa o rival. Precisa de um meio-campo forte.' },
  pressao: { name: 'Pressão alta', icon: '🔥', sector: 'press', poss: 3, desc: 'Marca no campo de ataque e rouba a bola na saída. Exige meio e ataque intensos.' },
  contra: { name: 'Contra-ataque', icon: '⚡', sector: 'counter', poss: -9, desc: 'Defende em bloco e acelera nas costas do rival. Precisa de defesa sólida e ataque rápido.' },
  direto: { name: 'Jogo direto', icon: '🚀', sector: 'att', poss: -4, desc: 'Bolas longas e cruzamentos para os atacantes. Depende de um ataque forte.' },
};
const STYLE_BEATS = { pressao: 'posse', posse: 'direto', direto: 'contra', contra: 'pressao' };
const STYLE_WHY = {
  pressao: 'a pressão alta sufocou a saída de bola de quem gosta de trocar passes',
  posse: 'a posse de bola deixou o jogo direto do rival sem a bola',
  direto: 'as bolas longas e cruzamentos furaram o bloco baixo do contra-ataque',
  contra: 'o contra-ataque achou espaço nas costas da linha alta da pressão',
};
const MENTALITIES = {
  defensiva: { name: 'Defensiva', icon: '🛡️', own: 0.82, opp: 0.78, desc: 'Menos gols contra e menos chances criadas. Boa para segurar times mais fortes.' },
  equilibrada: { name: 'Equilibrada', icon: '⚖️', own: 1, opp: 1, desc: 'Sem riscos extras.' },
  ofensiva: { name: 'Ofensiva', icon: '⚔️', own: 1.18, opp: 1.14, desc: 'Mais chances para os dois lados. Boa contra times mais fracos.' },
};
function styleEdge(a, b) { return STYLE_BEATS[a] === b ? 1 : STYLE_BEATS[b] === a ? -1 : 0; }
/* Quanto o elenco combina com o estilo: compara o setor exigido com a média do time */
function styleFit(style, prof) {
  const s = { mid: prof.mid, att: prof.att, press: (prof.mid + prof.att) / 2, counter: (prof.att + prof.def) / 2 }[STYLES[style].sector];
  const base = (prof.att + prof.mid + prof.def) / 3;
  return clamp((s - base) / 2.5, -1, 1); // -1 (não combina) a +1 (combina muito)
}
/* Multiplicadores de gols esperados para A e B a partir das táticas */
function tacticMods(tA, tB, pa, pb) {
  if (!tA || !tB) return { a: 1, b: 1, edge: 0, fitA: 0, fitB: 0, poss: 0 };
  const edge = styleEdge(tA.style, tB.style);
  const fitA = styleFit(tA.style, pa), fitB = styleFit(tB.style, pb);
  const mA = MENTALITIES[tA.mentality], mB = MENTALITIES[tB.mentality];
  let a = mA.own * mB.opp, b = mB.own * mA.opp;
  a *= 1 + 0.16 * edge + 0.05 * fitA; b *= 1 - 0.14 * edge + 0.05 * fitB;
  return { a, b, edge, fitA, fitB, poss: (STYLES[tA.style].poss - STYLES[tB.style].poss) / 2 };
}
/* Tática da IA: estilo habitual do clube (com chance de surpreender) e mentalidade pela força relativa */
function aiTactic(baseStyle, ovrDiff, home, surprise = 0.3) {
  let style = baseStyle || 'posse';
  if (Math.random() < surprise) { const others = Object.keys(STYLES).filter(s => s !== style); style = others[Math.floor(Math.random() * others.length)]; }
  const d = ovrDiff + (home ? 1.5 : -1.5);
  const mentality = d > 3 ? 'ofensiva' : d < -3 ? 'defensiva' : 'equilibrada';
  return { style, mentality };
}

/* Gols esperados de P contra Q */
function expectedGoals(p, q, fp = 1, fq = 1) {
  const x = (p.att * fp - q.def * fq) * 0.052 + (p.mid * fp - q.mid * fq) * 0.024 - (q.gk * fq - 74) * 0.012;
  return clamp(1.3 * Math.exp(x), 0.12, 5);
}

function poissonPmf(l, k) { let r = Math.exp(-l); for (let i = 1; i <= k; i++) r *= l / i; return r; }
function winProbs(pa, pb, tA, tB) {
  const tm = tacticMods(tA, tB, pa, pb);
  const xa = expectedGoals(pa, pb) * tm.a, xb = expectedGoals(pb, pa) * tm.b;
  let w = 0, d = 0, l = 0;
  for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) {
    const pr = poissonPmf(xa, i) * poissonPmf(xb, j);
    if (i > j) w += pr; else if (i === j) d += pr; else l += pr;
  }
  const t = w + d + l;
  return { w: w / t, d: d / t, l: l / t, xa, xb };
}

/* chance de vermelho direto por time e por jogo (fora os segundos amarelos) */
const RED_CHANCE = 0.085;
const SCORE_W = { ATA: 5, PD: 3.6, PE: 3.6, MEI: 2.6, VOL: 1, LD: .7, LE: .7, ZAG: .6, GOL: 0 };
const ASSIST_W = { MEI: 4, PD: 3.2, PE: 3.2, ATA: 2.2, LD: 2, LE: 2, VOL: 1.5, ZAG: .5, GOL: .05 };
const FOUL_W = { ZAG: 3, VOL: 3.5, LD: 2.5, LE: 2.5, MEI: 1.5, PD: 1.2, PE: 1.2, ATA: 1.2, GOL: .3 };

/* Simulação completa de uma partida.
   side: {lineup, formation, boost}. Retorna placar, eventos e estatísticas.
   opt.from / opt.added: simula só o trecho depois do minuto "from" (usado na troca de tática durante o jogo). */
function simulateMatch(A, B, opt = {}) {
  const from = opt.from || 0;
  const pa = teamProfile(A.lineup, A.formation, A.boost || 0);
  const pb = teamProfile(B.lineup, B.formation, B.boost || 0);
  const fa = 1 + gauss() * 0.025, fb = 1 + gauss() * 0.025; // fase do dia (imprevisibilidade)
  const tm = tacticMods(A.tactic, B.tactic, pa, pb);
  const added = opt.added != null ? opt.added : rint(2, 6);
  const end = 90 + added, frac = from ? Math.max(0, end - from) / end : 1; // parte do jogo que falta
  const xa = clamp(expectedGoals(pa, pb, fa, fb) * tm.a, 0.1, 5.5) * frac, xb = clamp(expectedGoals(pb, pa, fb, fa) * tm.b, 0.1, 5.5) * frac;
  let ga = poisson(xa), gb = poisson(xb);
  const events = [];

  const roster = side => side.lineup.map((id, i) => ({ id, role: FORMATIONS[side.formation][i].role })).filter(x => PLAYERS[x.id]);
  const ra = roster(A), rb = roster(B);
  const randMin = from ? () => rint(Math.min(from + 1, end), end) : () => Math.random() < 0.5 ? rint(1, 45) : rint(46, 90 + added);

  function goals(side, r, n) {
    for (let k = 0; k < n; k++) {
      const sc = weightedPick(r, x => SCORE_W[x.role] * Math.pow(effOvr(PLAYERS[x.id], x.role) / 70, 3));
      let as = null;
      if (Math.random() < 0.72) {
        const others = r.filter(x => x.id !== sc.id);
        as = weightedPick(others, x => ASSIST_W[x.role] * effOvr(PLAYERS[x.id], x.role) / 70).id;
      }
      events.push({ min: randMin(), type: 'goal', side, player: sc.id, assist: as });
    }
  }
  goals('A', ra, ga); goals('B', rb, gb);

  // cartões: amarelos, vermelho direto e segundo amarelo (vira expulsão)
  const yA = poisson(1.8 * frac), yB = poisson(1.9 * frac);
  const cardsFor = (side, r, n) => {
    for (let k = 0; k < n; k++) events.push({ min: randMin(), type: 'yellow', side, player: weightedPick(r, x => FOUL_W[x.role]).id });
  };
  cardsFor('A', ra, yA); cardsFor('B', rb, yB);
  const redMin = () => from ? rint(Math.min(from + 1, end), end) : rint(20, 88);
  for (const [side, r, p] of [['A', ra, RED_CHANCE], ['B', rb, RED_CHANCE * 1.1]]) {
    if (Math.random() < p * frac) events.push({ min: redMin(), type: 'red', side, player: weightedPick(r, x => FOUL_W[x.role] * (x.role === 'GOL' ? .3 : 1)).id });
  }
  // dois amarelos no mesmo jogador = expulso no minuto do segundo
  const ys = {};
  for (const e of events.filter(e => e.type === 'yellow').sort((x, y) => x.min - y.min)) {
    const k = e.side + e.player; ys[k] = (ys[k] || 0) + 1;
    if (ys[k] !== 2) continue;
    // o juiz nem sempre dá o segundo amarelo: muitas vezes o jogador "segura" e o cartão vai para outro
    if (Math.random() < 0.35 && !events.some(x => x.type === 'red' && x.player === e.player)) events.push({ min: e.min, type: 'red', side: e.side, player: e.player, second: true });
    else { const r = e.side === 'A' ? ra : rb; e.player = weightedPick(r.filter(x => x.id !== e.player), x => FOUL_W[x.role]).id; }
  }
  // um expulso por time conta (o primeiro); depois dele o time joga com um a menos
  const firstRed = {};
  for (const e of events.filter(e => e.type === 'red').sort((x, y) => x.min - y.min)) if (!firstRed[e.side]) firstRed[e.side] = e;
  for (let i = events.length - 1; i >= 0; i--) { const e = events[i]; if (e.type === 'red' && firstRed[e.side] !== e) events.splice(i, 1); }
  // cartão de quem já foi expulso some; e o expulso não faz mais nada no jogo
  for (let i = events.length - 1; i >= 0; i--) { const e = events[i], r = firstRed[e.side]; if (r && e.type === 'yellow' && e.player === r.player && e.min > r.min) events.splice(i, 1); }
  for (const side of ['A', 'B']) {
    const r = firstRed[side]; if (!r) continue;
    const mine = side === 'A' ? ra : rb, opp = side === 'A' ? rb : ra, xOpp = side === 'A' ? xb : xa;
    const left = Math.max(0, end - r.min) / Math.max(1, end - from);
    // com um a menos: parte dos gols depois da expulsão não sai...
    for (let i = events.length - 1; i >= 0; i--) { const e = events[i]; if (e.type === 'goal' && e.side === side && e.min > r.min && Math.random() < 0.3) events.splice(i, 1); }
    // ...e o rival cria mais
    const extra = poisson(xOpp * left * 0.4);
    for (let k = 0; k < extra; k++) {
      const sc = weightedPick(opp, x => SCORE_W[x.role] * Math.pow(effOvr(PLAYERS[x.id], x.role) / 70, 3));
      const others = opp.filter(x => x.id !== sc.id);
      events.push({ min: rint(Math.min(r.min + 1, end), end), type: 'goal', side: side === 'A' ? 'B' : 'A', player: sc.id, assist: Math.random() < 0.72 ? weightedPick(others, x => ASSIST_W[x.role]).id : null });
    }
    // o expulso não marca nem dá passe depois de sair
    for (const e of events) if (e.side === side && e.min > r.min) {
      if (e.player === r.player && (e.type === 'goal' || e.type === 'chance')) e.player = weightedPick(mine.filter(x => x.id !== r.player), x => SCORE_W[x.role] + .2).id;
      if (e.assist === r.player) e.assist = null;
    }
  }
  ga = events.filter(e => e.type === 'goal' && e.side === 'A').length; gb = events.filter(e => e.type === 'goal' && e.side === 'B').length;
  const rA = events.filter(e => e.type === 'red' && e.side === 'A').length, rB = events.filter(e => e.type === 'red' && e.side === 'B').length;
  const yAc = events.filter(e => e.type === 'yellow' && e.side === 'A').length, yBc = events.filter(e => e.type === 'yellow' && e.side === 'B').length;

  const shotsA = Math.max(ga + (from ? 0 : 1), Math.round(xa * 5.5 + (3 + Math.random() * 4) * frac));
  const shotsB = Math.max(gb + (from ? 0 : 1), Math.round(xb * 5.5 + (3 + Math.random() * 4) * frac));
  const onA = Math.min(shotsA, ga + Math.round((shotsA - ga) * (0.25 + Math.random() * 0.2)));
  const onB = Math.min(shotsB, gb + Math.round((shotsB - gb) * (0.25 + Math.random() * 0.2)));

  function chances(side, r, oppR, n) {
    for (let k = 0; k < n; k++) {
      const pl = weightedPick(r, x => SCORE_W[x.role] + 0.2);
      const gkOpp = oppR.find(x => x.role === 'GOL');
      const kind = weightedPick(['save', 'post', 'wide'], k2 => ({ save: 3, post: 1, wide: 2 })[k2]);
      events.push({ min: randMin(), type: 'chance', kind, side, player: pl.id, keeper: gkOpp ? gkOpp.id : null });
    }
  }
  chances('A', ra, rb, Math.round(Math.min(4, Math.max(0, shotsA - ga - rint(2, 5))) * (from ? Math.min(1, frac * 1.6) : 1)));
  chances('B', rb, ra, Math.round(Math.min(4, Math.max(0, shotsB - gb - rint(2, 5))) * (from ? Math.min(1, frac * 1.6) : 1)));

  // chances criadas depois da expulsão não podem ser do expulso
  for (const side of ['A', 'B']) {
    const r = firstRed[side]; if (!r) continue;
    const mine = side === 'A' ? ra : rb;
    for (const e of events) if (e.side === side && e.min > r.min && e.player === r.player && e.type !== 'red') e.player = weightedPick(mine.filter(x => x.id !== r.player), x => SCORE_W[x.role] + .2).id;
  }
  // narração tática: como os estilos se encaixaram
  if (A.tactic && B.tactic && from) {
    // depois de uma troca: um comentário se o novo encaixe deu vantagem a alguém
    const winner = tm.edge === 1 ? 'A' : tm.edge === -1 ? 'B' : null;
    if (winner && end - from > 6) events.push({ min: rint(from + 3, Math.min(end, from + 15)), type: 'tactic', side: winner, style: (winner === 'A' ? A.tactic : B.tactic).style, good: true, late: true });
  } else if (A.tactic && B.tactic) {
    const winner = tm.edge === 1 ? 'A' : tm.edge === -1 ? 'B' : null;
    if (winner) {
      const t = winner === 'A' ? A.tactic : B.tactic;
      events.push({ min: rint(14, 28), type: 'tactic', side: winner, style: t.style, good: true });
      events.push({ min: rint(55, 70), type: 'tactic', side: winner, style: t.style, good: true, late: true });
    } else {
      events.push({ min: rint(15, 30), type: 'tactic', side: 'N', styleA: A.tactic.style, styleB: B.tactic.style });
    }
  }
  events.sort((a, b) => a.min - b.min);

  const possA = Math.round(clamp(50 + (pa.mid - pb.mid) * 1.4 + tm.poss + gauss() * 3, 25, 75));
  const passA = Math.round(clamp(78 + (pa.mid - 70) * 0.4 + Math.random() * 5, 65, 93));
  const passB = Math.round(clamp(78 + (pb.mid - 70) * 0.4 + Math.random() * 5, 65, 93));
  const stats = {
    poss: [possA, 100 - possA],
    shots: [shotsA, shotsB],
    onTarget: [onA, onB],
    corners: [Math.round(shotsA * 0.35 + Math.random() * 3), Math.round(shotsB * 0.35 + Math.random() * 3)],
    fouls: [rint(8, 17) + (A.tactic && A.tactic.style === 'pressao' ? 4 : 0), rint(8, 17) + (B.tactic && B.tactic.style === 'pressao' ? 4 : 0)],
    yellows: [yAc, yBc],
    reds: [rA, rB],
    passAcc: [passA, passB],
    xg: [+xa.toFixed(2), +xb.toFixed(2)],
  };
  return { ga, gb, added, events, stats, profA: pa, profB: pb, tactic: { edge: tm.edge, fitA: tm.fitA, fitB: tm.fitB } };
}

/* Troca de tática durante o jogo: mantém tudo o que aconteceu até o minuto "min" e simula o resto
   com as táticas novas. prev: { events, stats, added }. side: 'A' ou 'B' (quem trocou, para a narração).
   Devolve o jogo completo (eventos, placar e estatísticas juntando as duas partes). */
function resimulateFrom(prev, A, B, min, side, newTactic) {
  const end = 90 + prev.added;
  min = clamp(Math.round(min), 0, end);
  const rest = simulateMatch(A, B, { from: min, added: prev.added });
  const keep = prev.events.filter(e => e.min <= min);
  const change = { min, type: 'tacswap', side, style: newTactic.style, mentality: newTactic.mentality };
  const events = [...keep, change, ...rest.events];
  const goals = s => events.filter(e => e.type === 'goal' && e.side === s).length;
  const w = min / end, st = prev.stats, ns = rest.stats;
  const mixSum = k => [0, 1].map(i => Math.round(st[k][i] * w + ns[k][i]));
  const mixAvg = k => [0, 1].map(i => Math.round(st[k][i] * w + ns[k][i] * (1 - w)));
  const possA = Math.round(st.poss[0] * w + ns.poss[0] * (1 - w));
  const stats = {
    poss: [possA, 100 - possA], shots: mixSum('shots'), onTarget: mixSum('onTarget'), corners: mixSum('corners'), fouls: mixSum('fouls'),
    yellows: [0, 1].map(i => events.filter(e => e.type === 'yellow' && e.side === 'AB'[i]).length),
    reds: [0, 1].map(i => events.filter(e => e.type === 'red' && e.side === 'AB'[i]).length),
    passAcc: mixAvg('passAcc'), xg: [0, 1].map(i => +(st.xg[i] * w + ns.xg[i]).toFixed(2)),
  };
  stats.shots = stats.shots.map((v, i) => Math.max(v, goals('AB'[i])));
  stats.onTarget = stats.onTarget.map((v, i) => Math.min(stats.shots[i], Math.max(v, goals('AB'[i]))));
  return { ga: goals('A'), gb: goals('B'), added: prev.added, events, stats, tactic: rest.tactic };
}

/* =========================================================================
   PÊNALTIS — disputa cobrança a cobrança
   Cada cobrador converte conforme a "qualidade de batida" (overall + bônus da posição)
   contra o goleiro adversário. 5 cobranças alternadas (para antes se já estiver decidido)
   e, empatado, alternadas até alguém errar. Depois dos 5 escolhidos, batem os demais titulares.
   ========================================================================= */
const PEN_POS = { ATA: 5, PD: 4, PE: 4, MEI: 4, VOL: 1, LD: 0, LE: 0, ZAG: -2, GOL: -10 };
function penSkill(p) { return p.ovr + (PEN_POS[p.pos] || 0); }
function penChance(takerId, keeperId) {
  const t = PLAYERS[takerId], k = PLAYERS[keeperId];
  return clamp(0.75 + (penSkill(t) - (k ? k.ovr : 60)) / 120, 0.5, 0.93);
}
function autoTakers(lineup) { return lineup.filter(id => PLAYERS[id]).sort((a, b) => penSkill(PLAYERS[b]) - penSkill(PLAYERS[a])).slice(0, 5); }
function keeperOf(lineup, formation) { const i = FORMATIONS[formation].findIndex(s => s.role === 'GOL'); return lineup[i]; }
function takerOrder(lineup, takers) {
  const valid = lineup.filter(id => PLAYERS[id]);
  const chosen = (takers || []).filter((id, i, a) => valid.includes(id) && a.indexOf(id) === i).slice(0, 5);
  // depois dos escolhidos (ou no lugar dos que faltarem), os melhores batedores que sobraram
  return [...chosen, ...valid.filter(id => !chosen.includes(id)).sort((x, y) => penSkill(PLAYERS[y]) - penSkill(PLAYERS[x]))];
}
/* A, B: { lineup, formation, takers }. Devolve { kicks: [{ side, taker, keeper, scored, kind }], a, b, winner: 'A' | 'B' } */
function shootout(A, B) {
  const oA = takerOrder(A.lineup, A.takers), oB = takerOrder(B.lineup, B.takers);
  const kA = keeperOf(B.lineup, B.formation), kB = keeperOf(A.lineup, A.formation); // quem defende o chute de A é o goleiro de B
  const kicks = []; let a = 0, b = 0;
  const kick = (side, n) => {
    const order = side === 'A' ? oA : oB, taker = order[n % order.length], keeper = side === 'A' ? kA : kB;
    const scored = Math.random() < penChance(taker, keeper);
    const kind = scored ? 'gol' : weightedPick(['defesa', 'fora', 'trave'], k => ({ defesa: 6, fora: 2.5, trave: 1.5 })[k]);
    kicks.push({ side, taker, keeper, scored, kind });
    if (scored) { if (side === 'A') a++; else b++; }
  };
  for (let n = 0; n < 5; n++) {
    kick('A', n); if (a > b + (5 - n) || b > a + (5 - n - 1)) break;
    kick('B', n); if (a > b + (5 - n - 1) || b > a + (5 - n - 1)) break;
  }
  for (let n = 5; a === b && n < 60; n++) { kick('A', n); kick('B', n); }
  return { kicks, a, b, winner: a > b ? 'A' : 'B' };
}
