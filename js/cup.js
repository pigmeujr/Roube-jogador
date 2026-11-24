/* =========================================================================
   COPAS (modo individual) + CONTINUIDADE ENTRE TEMPORADAS
   -------------------------------------------------------------------------
   • Copa do Brasil (toda temporada): os 20 clubes da Série A. Primeira fase
     em jogo único entre os 8 piores (tabela anterior), depois oitavas,
     quartas, semifinal e final em ida e volta (empate no agregado = pênaltis).
   • Libertadores e Sul-Americana: 16 times, 4 grupos de 4 (ida e volta),
     quartas, semi e final em jogo único (final em campo neutro).
   • Mundial de Clubes: o campeão da Libertadores joga o Derby das Américas
     (contra o campeão da CONCACAF), a Copa Challenger (Ásia/África) e a final
     contra o campeão europeu, tudo em campo neutro.
   • Vagas para a temporada seguinte (como no Brasil):
       Libertadores = G-6 do Brasileirão + campeão da Copa do Brasil +
       campeão da Libertadores + campeão da Sul-Americana. Cada título abre
       uma vaga: se o campeão já estava no G-6, a vaga desce para o 7º, 8º…
       Sul-Americana = os 6 seguintes da tabela que não foram à Libertadores.
   • Vencer no tempo normal dá roubo; perder deixa o rival roubar. Pênaltis
     não dão roubo. As datas das copas são intercaladas com o Brasileirão.
   ========================================================================= */
const CUP_INFO = {
  MUN: { name: 'Mundial', full: 'Mundial de Clubes', icon: '🌍', cls: 'mun' },
  LIB: { name: 'Libertadores', full: 'Copa Libertadores', icon: '🏆', cls: 'lib' },
  SULA: { name: 'Sul-Americana', full: 'Copa Sul-Americana', icon: '🌎', cls: 'sula' },
  CDB: { name: 'Copa do Brasil', full: 'Copa do Brasil', icon: '🏅', cls: 'cdb' },
};
const CUP_ORDER = ['MUN', 'LIB', 'SULA', 'CDB']; // prioridade quando duas copas caem na mesma data
const LIB_TIER = ['RIV', 'BOC', 'RAC', 'EST', 'VEL', 'PEN', 'NAC', 'OLI', 'ANA', 'LDU'];
const SULA_TIER = ['IND', 'TAL', 'CCP', 'LIB', 'COL', 'UCH', 'JUN', 'IDV', 'UNI', 'BOL'];
const MUN_CONCACAF = 'CRZ', MUN_CHALLENGERS = ['HIL', 'AHL'], MUN_EUROPE = ['RMA', 'PSG', 'BAY', 'MCI', 'LIV', 'BAR', 'CHE'];
const COUNTRY = { ARG: ['Argentina', '🇦🇷'], URU: ['Uruguai', '🇺🇾'], PAR: ['Paraguai', '🇵🇾'], CHI: ['Chile', '🇨🇱'], COL: ['Colômbia', '🇨🇴'], EQU: ['Equador', '🇪🇨'], PER: ['Peru', '🇵🇪'], BOL: ['Bolívia', '🇧🇴'],
  MEX: ['México', '🇲🇽'], SAU: ['Arábia Saudita', '🇸🇦'], EGY: ['Egito', '🇪🇬'], ESP: ['Espanha', '🇪🇸'], FRA: ['França', '🇫🇷'], ALE: ['Alemanha', '🇩🇪'], ING: ['Inglaterra', '🏴'] };
const G = n => ({ k: 'group', n: `Fase de grupos · ${n}ª rodada` });
const PLANS = {
  conti: [G(1), G(2), G(3), G(4), G(5), G(6), { k: 'ko', n: 'Quartas de final' }, { k: 'ko', n: 'Semifinal' }, { k: 'ko', n: 'Final', neutral: true }],
  CDB: [{ k: 'ko', n: 'Primeira fase' }, { k: 'leg1', n: 'Oitavas · ida' }, { k: 'leg2', n: 'Oitavas · volta' }, { k: 'leg1', n: 'Quartas · ida' }, { k: 'leg2', n: 'Quartas · volta' },
    { k: 'leg1', n: 'Semifinal · ida' }, { k: 'leg2', n: 'Semifinal · volta' }, { k: 'leg1', n: 'Final · ida' }, { k: 'leg2', n: 'Final · volta' }],
  MUN: [{ k: 'ko', n: 'Derby das Américas', neutral: true }, { k: 'ko', n: 'Copa Challenger', neutral: true }, { k: 'ko', n: 'Final do Mundial', neutral: true }],
};
FOREIGN_LIST.forEach(c => { CLUB_STYLES[c.id] = c.style || 'posse'; });

/* jogos salvos da versão anterior (uma copa só em S.cup) */
if (S && S.cup && !S.cups) { S.cups = [S.cup]; delete S.cup; }

function planOf(c) { return c.comp === 'CDB' ? PLANS.CDB : c.comp === 'MUN' ? PLANS.MUN : PLANS.conti; }
function countryName(k) { const c = COUNTRY[k]; return c ? `${c[1]} ${c[0]}` : (k || ''); }
function cupBadge(comp) { const i = CUP_INFO[comp]; return `<span class="cup-badge ${i.cls}">${i.icon} ${i.name}</span>`; }
function stageName(c, md) { return (planOf(c)[md] || {}).n || ''; }
function cupShortLabel(m) {
  const ab = { LIB: 'LIB', SULA: 'SUL', CDB: 'CDB', MUN: 'MUN' }[m.comp] || 'COPA';
  return ab + ' ' + (m.short || (m.cupMd + 1));
}
const isBrazilian = id => id === 'ME' || !CLUBS[id].foreign;
function clubStrength(id) { return id === 'ME' ? myProfile().ovr : bestLineup(availableOf(id), 0).profile.ovr; }
function spreadDays(R, n, offset) { return [...Array(n).keys()].map(k => Math.min(R - 1, Math.max(1, Math.round((k + offset) * R / (n + 1))))); }
const newRow = () => ({ j: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: [] });
const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/* ---------- Criação das copas ---------- */
function createConti(comp, brIds, foreignIds) {
  const teams = [...brIds, ...foreignIds];
  const str = {}; teams.forEach(id => { str[id] = clubStrength(id); });
  const sorted = [...teams].sort((a, b) => str[b] - str[a]);
  let groups = null; // sorteio por potes, no máximo 2 brasileiros por grupo
  for (let t = 0; t < 400; t++) {
    const pots = [0, 1, 2, 3].map(p => shuffle(sorted.slice(p * 4, p * 4 + 4)));
    groups = [0, 1, 2, 3].map(g => pots.map(p => p[g]));
    if (groups.every(g => g.filter(isBrazilian).length <= 2)) break;
  }
  const fixtures = [[], [], [], [], [], []];
  groups.forEach(g => buildFixtures(g, true).forEach((r, i) => fixtures[i].push(...r)));
  const table = {}; teams.forEach(id => { table[id] = newRow(); });
  return { comp, season: curSeason(), teams, groups, fixtures, days: spreadDays(totalRounds(), 9, 1), md: 0, table, results: [], champion: null };
}
/* order: os 20 clubes do melhor para o pior (tabela anterior ou força do elenco) */
function createCdb(order) {
  const all = order || ['ME', ...rivalClubs().map(c => c.id)].sort((a, b) => clubStrength(b) - clubStrength(a));
  const low = all.slice(12);
  return { comp: 'CDB', season: curSeason(), teams: [...all], seeded: all.slice(0, 12), fixtures: [[[low[0], low[7]], [low[1], low[6]], [low[2], low[5]], [low[3], low[4]]]],
    days: spreadDays(totalRounds(), 9, 0.5), md: 0, results: [], champion: null };
}
function createMundial(libChampion) {
  const R = totalRounds();
  const chall = MUN_CHALLENGERS[Math.floor(Math.random() * MUN_CHALLENGERS.length)];
  const euro = MUN_EUROPE[Math.floor(Math.random() * MUN_EUROPE.length)];
  const days = [3, 2, 1].map(k => Math.min(R - 1, Math.max(S.round, R - k)));
  return { comp: 'MUN', season: curSeason(), teams: [libChampion, MUN_CONCACAF, chall, euro], chall, euro, fixtures: [[[libChampion, MUN_CONCACAF]]], days, md: 0, results: [], champion: null };
}

/* ---------- Resultados e chaveamento ---------- */
function groupRank(c, g) {
  const t = c.table;
  return [...g].sort((a, b) => t[b].pts - t[a].pts || t[b].w - t[a].w || (t[b].gf - t[b].ga) - (t[a].gf - t[a].ga) || t[b].gf - t[a].gf || teamName(a).localeCompare(teamName(b)));
}
const koWinner = ([h, a, hg, ag, , pens]) => hg > ag || (hg === ag && pens && pens[0] > pens[1]) ? h : a;
/* r1 = ida [h, a, hg, ag]; r2 = volta [a, h, ...]. Agregado; empate = pênaltis da volta */
function legTotals(r1, r2) { return { [r1[0]]: r1[2] + (r2 ? r2[3] : 0), [r1[1]]: r1[3] + (r2 ? r2[2] : 0) }; }
function legWinner(r1, r2) {
  const t = legTotals(r1, r2), h = r1[0], a = r1[1];
  if (t[h] !== t[a]) return t[h] > t[a] ? h : a;
  return r2[5] && r2[5][0] > r2[5][1] ? r2[0] : r2[1];
}
function stageWinners(c, md) {
  const kind = planOf(c)[md].k;
  return kind === 'leg2' ? c.results[md].map((r2, i) => legWinner(c.results[md - 1][i], r2)) : c.results[md].map(koWinner);
}
const isDecider = (c, md) => ['ko', 'leg2'].includes(planOf(c)[md].k);
const pairUp = w => w.reduce((acc, id, i) => (i % 2 ? acc[acc.length - 1].push(id) : acc.push([id]), acc), []);
function cupAdvance(c) {
  const plan = planOf(c);
  c.md++;
  if (c.md >= plan.length) {
    c.champion = stageWinners(c, plan.length - 1)[0];
    if (c.comp === 'LIB' && !S.cups.some(x => x.comp === 'MUN' && x.season === c.season)) S.cups.push(createMundial(c.champion));
    return;
  }
  const kind = plan[c.md].k;
  if (kind === 'group') return; // rodadas de grupo já foram sorteadas na criação
  if (kind === 'leg2') { c.fixtures[c.md] = c.fixtures[c.md - 1].map(([h, a]) => [a, h]); return; }
  if (c.comp === 'MUN') { c.fixtures[c.md] = [[stageWinners(c, c.md - 1)[0], c.md === 1 ? c.chall : c.euro]]; return; }
  if (c.comp === 'CDB' && c.md === 1) { c.fixtures[1] = pairUp(shuffle([...c.seeded, ...stageWinners(c, 0)])); return; }
  if (c.md === 6 && c.groups) { // continentais: A1×B2, B1×A2, C1×D2, D1×C2 (mando do 1º colocado)
    const r = c.groups.map(g => groupRank(c, g));
    c.fixtures[6] = [[r[0][0], r[1][1]], [r[1][0], r[0][1]], [r[2][0], r[3][1]], [r[3][0], r[2][1]]]; return;
  }
  const w = stageWinners(c, c.md - 1);
  c.fixtures[c.md] = c.groups && c.md === 7 ? [[w[0], w[2]], [w[1], w[3]]] : pairUp(w);
}
function penaltyShootout(ovrA, ovrB) {
  const pa = 0.75 + (ovrA - ovrB) * 0.004, pb = 0.75 + (ovrB - ovrA) * 0.004;
  let a = 0, b = 0;
  for (let i = 0; i < 5; i++) { if (Math.random() < pa) a++; if (Math.random() < pb) b++; }
  while (a === b) { a += Math.random() < pa ? 1 : 0; b += Math.random() < pb ? 1 : 0; }
  return [a, b];
}
/* O jogo ao vivo do jogador vai para os pênaltis? (mesma regra do fim do jogo) */
function liveNeedsPens() {
  const L = S.live; if (!L || L.kind !== 'cup') return false;
  const c = dueCup(); if (!c) return false;
  const m = S.results[L.idx], g = nextFixture();
  const hg = g.home ? m.gf : m.ga, ag = g.home ? m.ga : m.gf;
  return needsPens(c, c.md, g.idx, hg, ag);
}
/* Precisa de pênaltis? (jogo único empatado, ou volta com agregado empatado) */
function needsPens(c, md, i, hg, ag) {
  const kind = planOf(c)[md].k;
  if (kind === 'ko') return hg === ag;
  if (kind === 'leg2') { const r1 = c.results[md - 1][i]; return r1[3] + hg === r1[2] + ag; }
  return false;
}
function homeBoostFor(c, md) { return planOf(c)[md].neutral ? 0 : HOME_BOOST; }
function simCupGames(c, md) {
  const out = [];
  c.fixtures[md].forEach(([h, a], i) => {
    if (h === 'ME' || a === 'ME') return;
    const th = opponentTeam(h), ta = opponentTeam(a);
    const d = th.profile.ovr - ta.profile.ovr;
    const sim = simulateMatch({ lineup: th.lineup, formation: th.formation, boost: aiBoost() + homeBoostFor(c, md), tactic: aiTactic(CLUB_STYLES[h], d, true) },
      { lineup: ta.lineup, formation: ta.formation, boost: aiBoost(), tactic: aiTactic(CLUB_STYLES[a], -d, false) });
    const pens = needsPens(c, md, i, sim.ga, sim.gb) ? penaltyShootout(th.profile.ovr, ta.profile.ovr) : null;
    if (c.table) applyResult(h, a, sim.ga, sim.gb, c.table);
    addLeagueStats(sim.events, h, a, 'cupStats_' + c.comp);
    const steal = sim.ga > sim.gb ? aiSteal(h, a, S.round) : sim.gb > sim.ga ? aiSteal(a, h, S.round) : null;
    out[i] = [h, a, sim.ga, sim.gb, steal, pens];
  });
  return out;
}

/* ---------- Calendário ---------- */
const cupList = () => (S && S.cups ? [...S.cups].sort((a, b) => CUP_ORDER.indexOf(a.comp) - CUP_ORDER.indexOf(b.comp)) : []);
const compDue = c => !c.champion && c.md < planOf(c).length && S.round >= c.days[c.md];
function myGameIn(c) {
  const g = (c.fixtures[c.md] || []).find(x => x[0] === 'ME' || x[1] === 'ME');
  return g ? { home: g[0] === 'ME', opp: g[0] === 'ME' ? g[1] : g[0], idx: c.fixtures[c.md].indexOf(g) } : null;
}
/* Datas das copas em que você não joga (eliminado / copa sem você) são simuladas sozinhas */
function autoSimCups() {
  if (!S || !S.cups) return;
  let moved = true;
  while (moved) {
    moved = false;
    for (const c of cupList()) {
      while (compDue(c) && !myGameIn(c)) { c.results[c.md] = simCupGames(c, c.md); cupAdvance(c); moved = true; }
    }
  }
}
function dueCup() { autoSimCups(); return cupList().find(compDue) || null; }
function cupDue() { return !!(S && S.cups && dueCup()); }
function nextFixture() {
  const c = S.cups ? dueCup() : null;
  if (c) {
    const g = myGameIn(c), st = planOf(c)[c.md];
    const first = st.k === 'leg2' ? c.results[c.md - 1][g.idx] : null;
    return { ...g, comp: c.comp, cup: c, label: st.n, ko: isDecider(c, c.md), neutral: !!st.neutral, firstLeg: first };
  }
  return myGame();
}
function homeBoosts(g) { return g.neutral ? [0, 0] : g.home ? [HOME_BOOST, 0] : [0, HOME_BOOST]; }
function firstLegText(g) {
  if (!g.firstLeg) return '';
  const t = legTotals(g.firstLeg); // placar da ida do ponto de vista de cada time
  return `Ida: ${teamName('ME')} ${t.ME} × ${t[g.opp]} ${teamName(g.opp)}`;
}

/* ---------- Seu jogo de copa ---------- */
function playCupMatch() {
  const c = dueCup(); if (!c) return;
  const md = c.md, g = nextFixture(), st = planOf(c)[md];
  const id = g.opp, opp = opponentTeam(id);
  const [mb, ob] = homeBoosts(g);
  const myT = { ...myTactic() }, oppT = oppTacticFor(`${c.comp}${c.season}-${md}`, id, g.home);
  const ml = myMatchLineup();
  const sideA = { lineup: ml.lineup, formation: S.formation, boost: mb, tactic: myT };
  const sideB = { lineup: opp.lineup, formation: opp.formation, boost: aiBoost() + ob, tactic: oppT };
  const sim = simulateMatch(sideA, sideB);
  const m = {
    comp: c.comp, cupSeason: c.season, cupMd: md, stage: st.n, short: st.k === 'group' ? 'G' + (md + 1) : ({ 'Primeira fase': '1ªF', Oitavas: 'OIT', Quartas: 'QF', 'Quartas de final': 'QF', Semifinal: 'SF', Final: 'F', 'Derby das Américas': 'DER', 'Copa Challenger': 'CHA', 'Final do Mundial': 'F' }[st.n.split(' · ')[0]] || '') + (st.k === 'leg1' ? '-i' : st.k === 'leg2' ? '-v' : ''),
    neutral: !!st.neutral, round: S.round, club: id, home: g.home, gf: sim.ga, ga: sim.gb, added: sim.added, events: sim.events, stats: sim.stats,
    myTactic: myT, oppTactic: oppT, tactic: sim.tactic,
    myOvr: +teamProfile(S.lineup, S.formation).ovr.toFixed(1), oppOvr: +opp.profile.ovr.toFixed(1),
    formation: S.formation, lineup: [...ml.lineup], suspSubs: ml.subs, oppFormation: opp.formation, oppLineup: opp.lineup, stolen: null, lostPlayer: null, compPlayer: null,
  };
  S.results.push(m);
  // jogo ao vivo: dá para trocar a tática; o resultado só entra na copa no fim (ver finishCupLive)
  S.live = { kind: 'cup', idx: S.results.length - 1, A: sideA, B: sideB };
  save();
  go('match', { matchIdx: S.results.length - 1 });
}
function finishCupLive(L) {
  const c = dueCup(); if (!c) return;
  const m = S.results[L.idx], md = c.md, g = nextFixture(), id = m.club, opp = opponentTeam(id);
  const h = g.home ? 'ME' : id, a = g.home ? id : 'ME', hg = g.home ? m.gf : m.ga, ag = g.home ? m.ga : m.gf;
  let pens = null;
  if (needsPens(c, md, g.idx, hg, ag)) {
    // disputa vista na tela de pênaltis (com os cobradores escolhidos); se pulou tudo, é decidida agora com os automáticos
    if (!m.shootout) m.shootout = shootout({ lineup: m.lineup, formation: m.formation, takers: S.penTakers }, { lineup: m.oppLineup, formation: m.oppFormation });
    m.pens = [m.shootout.a, m.shootout.b]; pens = g.home ? m.pens : [m.pens[1], m.pens[0]];
  }
  if (g.firstLeg) { const t = legTotals(g.firstLeg); m.agg = [t.ME + m.gf, t[id] + m.ga]; }
  if (c.table) applyResult(h, a, hg, ag, c.table);
  addLeagueStats(m.events, 'ME', id, 'cupStats_' + c.comp);
  const mine = [h, a, hg, ag, null, pens];
  const others = simCupGames(c, md);
  c.results[md] = c.fixtures[md].map((f, i) => i === g.idx ? mine : others[i]);
  if (m.gf > m.ga) S.pendingSteal = { club: id, idx: L.idx };
  else if (m.gf < m.ga) { const r = rivalSteals(id, S.round); if (r && r.skipped) m.rivalSkipped = true; else if (r) { m.lostPlayer = r.id; m.compPlayer = r.comp; } }
  cupAdvance(c);
  m.cupNote = cupNoteAfter(c, md);
}
function myElimination(c) {
  const plan = planOf(c);
  if (c.groups && c.md >= 6 && !(c.fixtures[6] || []).some(g => g.includes('ME'))) return 'na fase de grupos';
  for (let md = 0; md < plan.length; md++) {
    if (!isDecider(c, md) || !c.results[md]) continue;
    const i = (c.fixtures[md] || []).findIndex(g => g.includes('ME'));
    if (i < 0) continue;
    const w = plan[md].k === 'leg2' ? legWinner(c.results[md - 1][i], c.results[md][i]) : koWinner(c.results[md][i]);
    if (w !== 'ME') return { 'Primeira fase': 'na primeira fase', 'Quartas de final': 'nas quartas de final', Semifinal: 'na semifinal', Final: 'na final', 'Derby das Américas': 'no Derby das Américas', 'Copa Challenger': 'na Copa Challenger', 'Final do Mundial': 'na final' }[plan[md].n.split(' · ')[0]]
      || ('nas ' + plan[md].n.split(' · ')[0].toLowerCase());
  }
  return '';
}
/* Vice-campeão: quem perdeu a última fase */
function cupRunnerUp(c) {
  if (!c.champion) return null;
  const f = (c.fixtures[planOf(c).length - 1] || [])[0];
  return f ? (f[0] === c.champion ? f[1] : f[0]) : null;
}
function cupNoteAfter(c, md) {
  const info = CUP_INFO[c.comp], st = planOf(c)[md];
  if (c.champion === 'ME') return `<b>CAMPEÃO DA ${info.full.toUpperCase()}!</b> 🏆`;
  if (st.k === 'group' && md < 5) { const g = c.groups.find(x => x.includes('ME')); return `Grupo ${'ABCD'[c.groups.indexOf(g)]}: você está em <b>${groupRank(c, g).indexOf('ME') + 1}º lugar</b>.`; }
  if (st.k === 'leg1') return 'Jogo de ida encerrado. A decisão fica para a volta.';
  const elim = myElimination(c);
  if (elim) return `Fim da linha: eliminado ${elim}.${c.champion ? ` Campeão: ${esc(teamName(c.champion))}.` : ''}`;
  return `Classificado! Próxima fase: <b>${stageName(c, c.md).split(' · ')[0]}</b>.`;
}
function cupStatusText(c) {
  const info = CUP_INFO[c.comp];
  const inIt = c.teams.includes('ME');
  if (c.champion === 'ME') return `🏆 Campeão da ${info.full}!`;
  const champLine = () => `Campeão: ${teamName(c.champion)} · vice: ${teamName(cupRunnerUp(c))}`;
  if (!inIt) return c.champion ? champLine() : `Em andamento · ${stageName(c, c.md)}`;
  if (c.champion && cupRunnerUp(c) === 'ME') return `🥈 Vice-campeão da ${info.full} (campeão: ${teamName(c.champion)})`;
  const elim = myElimination(c);
  if (elim) return `Eliminado ${elim}${c.champion ? ` · ${champLine()}` : ''}`;
  if (c.champion) return champLine();
  if (c.groups && c.md < 6) { const g = c.groups.find(x => x.includes('ME')); return `Grupo ${'ABCD'[c.groups.indexOf(g)]} · ${groupRank(c, g).indexOf('ME') + 1}º lugar`; }
  return `Vivo na disputa · ${stageName(c, c.md).split(' · ')[0]}`;
}

/* ---------- Telas ---------- */
function cupNextCard(me) {
  const g = nextFixture(); if (!g || !g.comp) return '';
  const c = CLUBS[g.opp], info = CUP_INFO[g.comp], opp = opponentTeam(g.opp), scout = scoutTactic(g.opp, g.home);
  const [mb, ob] = homeBoosts(g);
  const pr = winProbs({ ...me, ...bump(me, mb) }, { ...opp.profile, ...bump(opp.profile, ob) }, myTactic(), scout);
  return `<div class="panel next-card hero cup-next ${info.cls}">
    <div class="hero-vs">${crest(g.home ? myClub() : c, 72)}<b>×</b>${crest(g.home ? c : myClub(), 72)}</div>
    <div class="next-info"><div class="kicker">${info.icon} ${info.full} ${g.cup.season} · ${g.label}</div>
      <h3>${esc(teamName(g.home ? 'ME' : g.opp))} <span class="muted">×</span> ${esc(teamName(g.home ? g.opp : 'ME'))}</h3>
      <div class="hero-meta">
        <span class="tchip">${g.neutral ? '🏟️ Campo neutro' : g.home ? '🏟️ Em casa' : '✈️ Fora de casa'}</span>
        ${c.foreign ? `<span class="tchip">${countryName(c.country)}</span>` : ''}
        <span class="tchip">OVR ${Math.round(me.ovr)} × ${Math.round(opp.profile.ovr)}</span>
        <span class="tchip">Vitória ${Math.round(pr.w * 100)}%</span>
        ${g.firstLeg ? `<span class="tchip">${esc(firstLegText(g))}</span>` : g.ko ? '<span class="tchip">Mata-mata · pênaltis se empatar</span>' : ''}
      </div></div>
    <button class="btn primary big" data-act="nav" data-to="prematch">Pré-jogo →</button>
  </div>`;
}
function cupMiniPanel() {
  const list = cupList().filter(c => c.teams.includes('ME') || c.comp === 'MUN');
  if (!list.length) return '';
  return list.map(c => {
    const info = CUP_INFO[c.comp];
    const next = !c.champion && c.md < planOf(c).length && c.teams.includes('ME') && !myElimination(c) ? `Próxima data: ${stageName(c, c.md)} (antes da rodada ${c.days[c.md] + 1})` : '';
    return `<button class="panel cup-mini ${info.cls}" data-act="cup-tab" data-v="${c.comp}"><span class="cup-ic">${info.icon}</span><span><b>${info.full} ${c.season}</b><small>${esc(cupStatusText(c))}</small>${next ? `<small class="muted">${next}</small>` : ''}</span><span class="cm-go">Ver →</span></button>`;
  }).join('');
}
function teamLine(id, goals, pen, cls, extra = '') {
  return `<div class="kg-t ${cls} ${id === 'ME' ? 'me' : ''}" data-act="club-view" data-id="${id}" title="${esc(teamName(id))}">${crest(teamCrestObj(id), 18)}<span>${esc(teamName(id))}</span><b>${goals}${pen != null ? ` <small>(${pen})</small>` : ''}${extra}</b></div>`;
}
/* Um confronto do mata-mata: jogo único ou ida e volta (mostra o agregado) */
function tieHTML(c, md, i) {
  const kind = planOf(c)[md].k, f = c.fixtures[md][i];
  if (kind === 'leg1') {
    const r1 = (c.results[md] || [])[i], r2 = (c.results[md + 1] || [])[i];
    const t = r1 ? legTotals(r1, r2) : null;
    const w = r1 && r2 ? legWinner(r1, r2) : null;
    const legs = id => r1 ? ` <small class="legs">${r1[0] === id ? r1[2] : r1[3]}${r2 ? '+' + (r2[0] === id ? r2[2] : r2[3]) : ''}</small>` : '';
    const pen = id => r2 && r2[5] ? (r2[0] === id ? r2[5][0] : r2[5][1]) : null;
    return `<div class="ko-game">${[f[0], f[1]].map(id => teamLine(id, t ? t[id] : '', pen(id), w ? (w === id ? 'win' : 'lose') : '', legs(id))).join('')}</div>`;
  }
  const r = (c.results[md] || [])[i], w = r ? koWinner(r) : null;
  return `<div class="ko-game">${teamLine(f[0], r ? r[2] : '', r && r[5] ? r[5][0] : null, w ? (w === f[0] ? 'win' : 'lose') : '')}${teamLine(f[1], r ? r[3] : '', r && r[5] ? r[5][1] : null, w ? (w === f[1] ? 'win' : 'lose') : '')}</div>`;
}
function bracketHTML(c) {
  const plan = planOf(c), cols = [];
  plan.forEach((st, md) => {
    if (st.k === 'group' || st.k === 'leg2') return;
    const n = { Primeira: 4, Oitavas: 8, Quartas: 4, Semifinal: 2 }[st.n.split(' ')[0]] || 1;
    const games = c.fixtures[md] ? c.fixtures[md].map((f, i) => tieHTML(c, md, i)) : [...Array(n)].map(() => '<div class="ko-game"><div class="kg-t bye"><span>a definir</span></div><div class="kg-t bye"><span>a definir</span></div></div>');
    cols.push(`<div class="br-col"><div class="br-h">${st.n.split(' · ')[0]}${st.k === 'leg1' ? ' <small>ida e volta</small>' : ''}</div>${games.join('')}</div>`);
  });
  if (c.champion) cols.push(`<div class="br-col"><div class="br-h">Campeão</div><div class="ko-game champ">${crest(teamCrestObj(c.champion), 40)}<b>${esc(teamName(c.champion))}</b></div><div class="br-h">Vice</div><div class="ko-game vice">${crest(teamCrestObj(cupRunnerUp(c)), 30)}<b>${esc(teamName(cupRunnerUp(c)))}</b></div></div>`);
  return `<div class="bracket">${cols.join('')}</div>`;
}
function groupsHTML(c) {
  return `<div class="cup-groups">${c.groups.map((g, gi) => `<section class="panel cup-group"><h3 class="panel-title">Grupo ${'ABCD'[gi]}</h3>
    <table class="league compact"><thead><tr><th>#</th><th class="tl">Clube</th><th>P</th><th>J</th><th>V</th><th>E</th><th>D</th><th>SG</th></tr></thead><tbody>
    ${groupRank(c, g).map((id, i) => { const r = c.table[id]; return `<tr class="${id === 'ME' ? 'me' : ''} ${i < 2 ? 'z-sula' : ''} clickable-row" data-act="club-view" data-id="${id}"><td><span class="pos">${i + 1}</span></td>
      <td class="tl"><span class="tclub">${crest(teamCrestObj(id), 18)}<b>${esc(teamName(id))}</b>${id !== 'ME' && CLUBS[id].foreign ? `<small class="flag">${(COUNTRY[CLUBS[id].country] || [])[1] || ''}</small>` : ''}</span></td>
      <td><b>${r.pts}</b></td><td>${r.j}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf - r.ga > 0 ? '+' : ''}${r.gf - r.ga}</td></tr>`; }).join('')}
    </tbody></table></section>`).join('')}</div>`;
}
const CUP_DESC = {
  LIB: '16 clubes · grupos com ida e volta, mata-mata em jogo único, final em campo neutro',
  SULA: '16 clubes · grupos com ida e volta, mata-mata em jogo único, final em campo neutro',
  CDB: '20 clubes da Série A · primeira fase em jogo único, depois ida e volta até a final · o campeão vai para a Libertadores',
  MUN: 'Campeão da Libertadores × campeão da CONCACAF (Derby das Américas), depois Copa Challenger e final contra o campeão europeu',
};
SCREENS.cup = () => {
  const list = cupList();
  if (!list.length) { setTimeout(() => go('hub')); return ''; }
  autoSimCups();
  const c = list.find(x => x.comp === UI.cupTab) || list.find(x => x.teams.includes('ME') && !x.champion) || list[0];
  UI.cupTab = c.comp;
  const info = CUP_INFO[c.comp];
  const lastMd = c.results.length - 1, last = lastMd >= 0 ? c.results[lastMd] : null;
  return `<div class="page-head"><div><h2>${info.icon} ${info.full} ${c.season}</h2><p class="muted">${esc(cupStatusText(c))} · ${CUP_DESC[c.comp]}</p></div></div>
  <div class="chips cup-tabs">${list.map(x => `<button class="chip ${x === c ? 'on' : ''}" data-act="cup-tab" data-v="${x.comp}">${CUP_INFO[x.comp].icon} ${CUP_INFO[x.comp].name}</button>`).join('')}</div>
  ${(() => { const g = nextFixture(); return g && g.comp === c.comp ? cupNextCard(myProfile()) : ''; })()}
  ${c.groups ? groupsHTML(c) : ''}
  <section class="panel"><h3 class="panel-title">${c.groups ? 'Mata-mata' : 'Chaveamento'}</h3>${bracketHTML(c)}
    ${c.groups ? '<p class="hint">Os 2 primeiros de cada grupo avançam. Quartas: 1º de um grupo × 2º do outro, com mando do 1º colocado.</p>' : c.comp === 'CDB' ? '<p class="hint">Ida e volta: soma dos placares (os números pequenos são ida + volta). Empate no agregado vai para os pênaltis.</p>' : ''}</section>
  <div class="hub-grid">
    ${last ? `<section class="panel"><h3 class="panel-title">Últimos resultados · ${stageName(c, lastMd)}</h3><div class="round-res">${last.map(([h, a, hg, ag, , p]) => `<div class="rr ${h === 'ME' || a === 'ME' ? 'me' : ''}"><span class="rr-t">${esc(teamName(h))}</span>${crest(teamCrestObj(h), 16)}<b>${hg} × ${ag}${p ? ` <small>(${p[0]}×${p[1]} pên.)</small>` : ''}</b>${crest(teamCrestObj(a), 16)}<span class="rr-t r">${esc(teamName(a))}</span></div>`).join('')}</div></section>` : ''}
    ${leadersTable('g', `Artilharia · ${info.name}`, '⚽', 10, 'cupStats_' + c.comp)}
  </div>`;
};

/* ---------- Vagas e próxima temporada ---------- */
function computeQualification() {
  const st = standings().map(r => r.id);
  const champ = k => { const c = (S.cups || []).find(x => x.comp === k && x.season === curSeason()); return c ? c.champion : null; };
  const libC = champ('LIB'), sulaC = champ('SULA'), cdbC = champ('CDB');
  const lib = [], why = {};
  const add = (id, reason) => { if (!lib.includes(id)) { lib.push(id); why[id] = reason; } };
  const titles = [];
  if (libC && isBrazilian(libC)) titles.push([libC, 'campeão da Libertadores']);
  if (sulaC && isBrazilian(sulaC)) titles.push([sulaC, 'campeão da Sul-Americana']);
  if (cdbC) titles.push([cdbC, 'campeão da Copa do Brasil']);
  titles.forEach(([id, r]) => add(id, r));
  const slots = 6 + lib.length; // cada título abre uma vaga a mais na tabela
  for (let i = 0; i < st.length && lib.length < slots; i++) add(st[i], `${i + 1}º no Brasileirão`);
  const sula = [];
  for (let i = 0; i < st.length && sula.length < 6; i++) if (!lib.includes(st[i])) { sula.push(st[i]); why[st[i]] = `${i + 1}º no Brasileirão`; }
  const foreignChamps = [libC, sulaC].filter(id => id && !isBrazilian(id));
  return { lib, sula, why, foreignChamps, libC, sulaC, cdbC, order: st };
}
function nextSeasonPanel() {
  const q = computeQualification(), n = curSeason() + 1;
  const list = ids => ids.map(id => `<span class="q-team ${id === 'ME' ? 'me' : ''}">${crest(teamCrestObj(id), 16)} ${esc(teamName(id))} <small>${esc(q.why[id])}</small></span>`).join('');
  const meIn = q.lib.includes('ME') ? 'LIB' : q.sula.includes('ME') ? 'SULA' : null;
  const pos = q.order.indexOf('ME') + 1;
  return `<section class="panel next-season"><h3 class="panel-title">▶ Vagas para ${n}</h3>
    ${cupList().filter(c => c.season === curSeason() && (c.teams.includes('ME') || c.comp === 'MUN')).map(c => `<p>${cupBadge(c.comp)} ${esc(cupStatusText(c))}</p>`).join('')}
    <p>${meIn ? `<b>Você vai jogar a ${CUP_INFO[meIn].full} ${n}!</b>` : pos > 16 ? `Seu time ficou na zona de rebaixamento. Como o jogo não tem Série B, ele ganha uma nova chance na Série A em ${n}, mas sem copa continental.` : `Desta vez você ficou fora das copas continentais. Em ${n} você joga o Brasileirão e a Copa do Brasil.`}</p>
    <h4 class="pd-h">🏆 Libertadores ${n} (${q.lib.length} brasileiros)</h4><div class="q-list">${list(q.lib)}</div>
    <h4 class="pd-h">🌎 Sul-Americana ${n}</h4><div class="q-list">${list(q.sula)}</div>
    ${q.lib.length > 6 ? `<p class="hint">Como ${q.lib.length - 6} título${q.lib.length - 6 > 1 ? 's' : ''} abri${q.lib.length - 6 > 1 ? 'ram' : 'u'} vaga, a Libertadores foi até o ${q.order.indexOf(q.lib.filter(id => q.why[id].includes('Brasileirão')).slice(-1)[0]) + 1}º colocado.</p>` : ''}
    <p class="hint">O seu elenco continua o mesmo (inclusive os roubados), e os outros clubes seguem com os elencos de agora. A Copa do Brasil é disputada todo ano.</p></section>`;
}
/* Campeões e vices da temporada (Brasileirão e todas as copas) */
function seasonHonors() {
  const st = standings();
  const list = [{ comp: 'BR', icon: '⚽', name: 'Brasileirão', champ: st[0].id, vice: st[1].id }];
  cupList().filter(c => c.season === curSeason() && c.champion).forEach(c => list.push({ comp: c.comp, icon: CUP_INFO[c.comp].icon, name: CUP_INFO[c.comp].name, champ: c.champion, vice: cupRunnerUp(c) }));
  return list;
}
function honorsPanel() {
  const h = seasonHonors();
  const side = (id, lbl, cls) => `<div class="hn-team ${cls} ${id === 'ME' ? 'me' : ''}">${crest(teamCrestObj(id), 28)}<span><small>${lbl}</small><b>${esc(teamName(id))}</b></span></div>`;
  return `<section class="panel"><h3 class="panel-title">🏆 Campeões e vices de ${curSeason()}</h3><div class="honors">${h.map(x => `<div class="hn-row"><div class="hn-comp">${x.icon} ${x.name}</div>${side(x.champ, 'Campeão', 'champ')}${x.vice ? side(x.vice, 'Vice', 'vice') : ''}</div>`).join('')}</div></section>`;
}
function pastSeasonsPanel() {
  const past = S.past || [];
  if (!past.length) return '';
  return `<section class="panel"><h3 class="panel-title">📚 Suas temporadas</h3>${(() => { const t = trophyCount(); const items = [['BR', '🇧🇷 Brasileirão'], ['CDB', '🏅 Copa do Brasil'], ['LIB', '🏆 Libertadores'], ['SULA', '🌎 Sul-Americana'], ['MUN', '🌍 Mundial']].filter(([k]) => t[k]); return items.length ? `<p class="trophies">Títulos: ${items.map(([k, l]) => `<b>${t[k]}× ${l}</b>`).join(' · ')}</p>` : ''; })()}<div class="past-list">${past.map(p => `<div class="past-row">
    <b>${p.season}</b><span>Brasileirão: ${p.pos}º · ${p.pts} pts · ${p.w}V ${p.d}E ${p.l}D</span>${(p.cups || (p.cup ? [p.cup] : [])).map(x => `<span>${cupBadge(x.comp)} ${esc(x.text)}</span>`).join('')}${p.honors ? `<span class="past-hon">${p.honors.map(x => `${x.icon} ${esc(x.name)}: <b>${esc(x.champ)}</b>${x.vice ? ` <small>(vice ${esc(x.vice)})</small>` : ''}`).join(' · ')}</span>` : ''}</div>`).join('')}</div></section>`;
}
function trophyCount() {
  const t = {}; (S.past || []).forEach(p => { if (p.pos === 1) t.BR = (t.BR || 0) + 1; (p.cups || []).forEach(x => { if (x.champion) t[x.comp] = (t[x.comp] || 0) + 1; }); });
  return t;
}
function startNextSeason() {
  autoSimCups();
  const q = computeQualification(), r = record(), pos = q.order.indexOf('ME') + 1;
  const mine = cupList().filter(c => c.season === curSeason() && (c.teams.includes('ME') || c.comp === 'MUN'));
  (S.past = S.past || []).push({ season: curSeason(), pos, pts: r.pts, w: r.w, d: r.d, l: r.l, cups: mine.map(c => ({ comp: c.comp, text: cupStatusText(c), champion: c.champion === 'ME' })),
    honors: seasonHonors().map(x => ({ comp: x.comp, icon: x.icon, name: x.name, champ: teamName(x.champ), vice: x.vice ? teamName(x.vice) : '' })) });
  S.season = curSeason() + 1;
  const teams = Object.keys(S.table);
  S.fixtures = buildFixtures(teams, S.format === 'double');
  S.table = {}; teams.forEach(id => { S.table[id] = newRow(); });
  Object.assign(S, { round: 0, results: [], roundResults: [], leagueStats: {}, acquired: [], lost: [], aiTransfers: [], oppTactics: {}, pendingSteal: null, phase: 'tournament' });
  Object.keys(S).filter(k => k.startsWith('cupStats')).forEach(k => delete S[k]);
  S.initial = [...S.lineup];
  S.startOvr = +myProfile().ovr.toFixed(1);
  // estrangeiros: campeões continentais estrangeiros vão à Libertadores; o resto completa por nível
  const libForeignN = 16 - Math.min(q.lib.length, 9);
  const libForeign = [...new Set([...q.foreignChamps, ...LIB_TIER, ...SULA_TIER])].slice(0, libForeignN);
  const rest = [...LIB_TIER, ...SULA_TIER].filter(id => !libForeign.includes(id));
  const sulaForeign = rest.sort((a, b) => clubStrength(b) - clubStrength(a)).slice(0, 10);
  S.cups = [createCdb(q.order)];
  S.cups.push(createConti('LIB', q.lib.slice(0, 9), libForeign));
  S.cups.push(createConti('SULA', q.sula, sulaForeign));
  save();
}

Object.assign(ACTIONS, {
  'cup-tab': d => { UI.cupTab = d.v; if (UI.screen === 'cup') { const y = window.scrollY; render(); window.scrollTo(0, y); } else go('cup'); },
  'next-season-ask': () => {
    const q = computeQualification(), n = curSeason() + 1;
    const meIn = q.lib.includes('ME') ? 'LIB' : q.sula.includes('ME') ? 'SULA' : null;
    confirmModal(`Começar a temporada ${n}?`, `Seu elenco continua o mesmo e a tabela zera. Você vai disputar o Brasileirão, a Copa do Brasil${meIn ? ` e a <b>${CUP_INFO[meIn].full}</b>` : ''}. O resumo desta temporada fica guardado.`, 'next-season-go', `▶ Temporada ${n}`);
  },
  'next-season-go': () => {
    closeModal(); startNextSeason(); go('hub');
    const mine = S.cups.filter(c => c.teams.includes('ME') && c.comp !== 'CDB');
    toast(`Temporada ${S.season}: Brasileirão + Copa do Brasil${mine.length ? ' + ' + CUP_INFO[mine[0].comp].full : ''}!`);
  },
});
