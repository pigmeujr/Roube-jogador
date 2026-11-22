/* =========================================================================
   COPAS SUL-AMERICANAS (modo individual) + CONTINUIDADE ENTRE TEMPORADAS
   -------------------------------------------------------------------------
   Ao fim do Brasileirão o jogo continua na temporada seguinte com o mesmo
   elenco (e os roubos que aconteceram). Quem terminou do 1º ao 6º joga a
   Libertadores; do 7º ao 12º, a Sul-Americana. Cada copa tem 16 times:
   6 brasileiros + 10 sul-americanos, 4 grupos de 4 (ida e volta), depois
   quartas, semifinal e final em jogo único (final em campo neutro).
   Empate no mata-mata vai para os pênaltis. Vencer no tempo normal dá
   direito a roubo, perder no tempo normal deixa o rival roubar — igual ao
   Brasileirão. As datas da copa são intercaladas com as rodadas da liga.
   ========================================================================= */
const CUP_INFO = {
  LIB: { name: 'Libertadores', full: 'Copa Libertadores', icon: '🏆', cls: 'lib', foreign: ['RIV', 'BOC', 'RAC', 'EST', 'VEL', 'PEN', 'NAC', 'OLI', 'ANA', 'LDU'] },
  SULA: { name: 'Sul-Americana', full: 'Copa Sul-Americana', icon: '🌎', cls: 'sula', foreign: ['IND', 'TAL', 'CCP', 'LIB', 'COL', 'UCH', 'JUN', 'IDV', 'UNI', 'BOL'] },
};
const COUNTRY = { ARG: ['Argentina', '🇦🇷'], URU: ['Uruguai', '🇺🇾'], PAR: ['Paraguai', '🇵🇾'], CHI: ['Chile', '🇨🇱'], COL: ['Colômbia', '🇨🇴'], EQU: ['Equador', '🇪🇨'], PER: ['Peru', '🇵🇪'], BOL: ['Bolívia', '🇧🇴'] };
const CUP_MDS = 9; // 6 rodadas de grupos + quartas + semi + final
FOREIGN_LIST.forEach(c => { CLUB_STYLES[c.id] = c.style || 'posse'; });

function countryName(k) { const c = COUNTRY[k]; return c ? `${c[1]} ${c[0]}` : (k || ''); }
function cupBadge(comp) { const i = CUP_INFO[comp]; return `<span class="cup-badge ${i.cls}">${i.icon} ${i.name}</span>`; }
function cupStageName(md) { return md < 6 ? `Fase de grupos · ${md + 1}ª rodada` : ['Quartas de final', 'Semifinal', 'Final'][md - 6]; }
function cupShortLabel(m) { return (m.comp === 'LIB' ? 'LIB' : 'SUL') + (m.cupMd < 6 ? ' G' + (m.cupMd + 1) : ' ' + ['QF', 'SF', 'F'][m.cupMd - 6]); }
/* datas da copa: espalhadas pela temporada (antes da rodada indicada do Brasileirão) */
function cupDays(R) { return [...Array(CUP_MDS).keys()].map(k => Math.max(1, Math.round((k + 1) * R / (CUP_MDS + 1)))); }
const isBrazilian = id => id === 'ME' || !CLUBS[id].foreign;
function clubStrength(id) { return id === 'ME' ? myProfile().ovr : bestLineup(availableOf(id), 0).profile.ovr; }

function createCup(comp, brIds) {
  const teams = [...brIds, ...CUP_INFO[comp].foreign];
  const str = {}; teams.forEach(id => { str[id] = clubStrength(id); });
  const sorted = [...teams].sort((a, b) => str[b] - str[a]);
  // sorteio por potes (cabeças de chave = mais fortes), no máximo 2 brasileiros por grupo
  let groups = null;
  for (let t = 0; t < 300; t++) {
    const pots = [0, 1, 2, 3].map(p => sorted.slice(p * 4, p * 4 + 4).sort(() => Math.random() - 0.5));
    groups = [0, 1, 2, 3].map(g => pots.map(p => p[g]));
    if (groups.every(g => g.filter(isBrazilian).length <= 2)) break;
  }
  const fixtures = [[], [], [], [], [], []];
  groups.forEach(g => buildFixtures(g, true).forEach((r, i) => fixtures[i].push(...r)));
  const table = {}; teams.forEach(id => { table[id] = { j: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: [] }; });
  return { comp, season: curSeason(), teams, groups, fixtures, days: cupDays(totalRounds()), md: 0, table, results: [], champion: null };
}
function groupRank(g) {
  const t = S.cup.table;
  return [...g].sort((a, b) => t[b].pts - t[a].pts || t[b].w - t[a].w || (t[b].gf - t[b].ga) - (t[a].gf - t[a].ga) || t[b].gf - t[a].gf || teamName(a).localeCompare(teamName(b)));
}
function cupDue() { return !!(S && S.cup && !S.cup.champion && S.cup.md < CUP_MDS && S.round >= S.cup.days[S.cup.md]); }
function myCupGame() {
  const g = (S.cup.fixtures[S.cup.md] || []).find(x => x[0] === 'ME' || x[1] === 'ME');
  return g ? { home: g[0] === 'ME', opp: g[0] === 'ME' ? g[1] : g[0] } : null;
}
/* Próximo jogo do usuário: a data da copa vem antes da rodada do Brasileirão */
function nextFixture() {
  if (cupDue()) {
    const g = myCupGame();
    return g ? { ...g, comp: S.cup.comp, label: cupStageName(S.cup.md), ko: S.cup.md >= 6, neutral: S.cup.md === 8 } : null;
  }
  return myGame();
}
function homeBoosts(g) { return g.neutral ? [0, 0] : g.home ? [HOME_BOOST, 0] : [0, HOME_BOOST]; }
function penaltyShootout(ovrA, ovrB) {
  const pa = 0.75 + (ovrA - ovrB) * 0.004, pb = 0.75 + (ovrB - ovrA) * 0.004;
  let a = 0, b = 0;
  for (let i = 0; i < 5; i++) { if (Math.random() < pa) a++; if (Math.random() < pb) b++; }
  while (a === b) { a += Math.random() < pa ? 1 : 0; b += Math.random() < pb ? 1 : 0; }
  return [a, b];
}
const koWinner = ([h, a, hg, ag, , pens]) => hg > ag || (hg === ag && pens && pens[0] > pens[1]) ? h : a;
function myCupOut() {
  const cup = S && S.cup; if (!cup) return false;
  if (cup.champion) return cup.champion !== 'ME';
  if (cup.md >= 6) return !(cup.fixtures[cup.md] || []).some(g => g.includes('ME'));
  return false;
}
/* Jogos da copa entre os outros clubes */
function simCupGames(md) {
  const cup = S.cup, out = [];
  for (const [h, a] of cup.fixtures[md]) {
    if (h === 'ME' || a === 'ME') continue;
    const th = opponentTeam(h), ta = opponentTeam(a);
    const d = th.profile.ovr - ta.profile.ovr;
    const sim = simulateMatch({ lineup: th.lineup, formation: th.formation, boost: aiBoost() + (md === 8 ? 0 : HOME_BOOST), tactic: aiTactic(CLUB_STYLES[h], d, true) },
      { lineup: ta.lineup, formation: ta.formation, boost: aiBoost(), tactic: aiTactic(CLUB_STYLES[a], -d, false) });
    let pens = null;
    if (md < 6) applyResult(h, a, sim.ga, sim.gb, cup.table);
    else if (sim.ga === sim.gb) pens = penaltyShootout(th.profile.ovr, ta.profile.ovr);
    addLeagueStats(sim.events, h, a, 'cupStats');
    const steal = sim.ga > sim.gb ? aiSteal(h, a, S.round) : sim.gb > sim.ga ? aiSteal(a, h, S.round) : null;
    out.push([h, a, sim.ga, sim.gb, steal, pens]);
  }
  return out;
}
/* Avança a copa: monta o chaveamento do mata-mata conforme as fases terminam */
function cupAdvance() {
  const cup = S.cup;
  cup.md++;
  if (cup.md === 6) {
    const r = cup.groups.map(groupRank); // A1×B2, B1×A2, C1×D2, D1×C2 (1º colocado manda o jogo)
    cup.fixtures[6] = [[r[0][0], r[1][1]], [r[1][0], r[0][1]], [r[2][0], r[3][1]], [r[3][0], r[2][1]]];
  } else if (cup.md === 7 || cup.md === 8) {
    const w = cup.results[cup.md - 1].map(koWinner);
    cup.fixtures[cup.md] = cup.md === 7 ? [[w[0], w[2]], [w[1], w[3]]] : [[w[0], w[1]]];
  } else if (cup.md === CUP_MDS) {
    cup.champion = koWinner(cup.results[8][0]);
  }
  // eliminado: a copa segue sem você até o fim (sem precisar clicar em cada data)
  while (!cup.champion && cup.md < CUP_MDS && myCupOut()) { cup.results[cup.md] = simCupGames(cup.md); cupAdvance(); }
}
function cupStatusText() {
  const cup = S.cup; if (!cup) return '';
  const info = CUP_INFO[cup.comp];
  if (cup.champion === 'ME') return `🏆 Campeão da ${info.full}!`;
  if (cup.champion) {
    const f = cup.results[8] && cup.results[8][0];
    if (f && f.includes('ME')) return `🥈 Vice-campeão da ${info.name} (campeão: ${teamName(cup.champion)})`;
  }
  const elim = myElimination();
  if (elim) return `Eliminado ${elim}${cup.champion ? ` · campeão: ${teamName(cup.champion)}` : ''}`;
  if (cup.md < 6) { const g = cup.groups.find(x => x.includes('ME')); return `Grupo ${'ABCD'[cup.groups.indexOf(g)]} · ${groupRank(g).indexOf('ME') + 1}º lugar`; }
  return `Na ${cupStageName(cup.md).toLowerCase()}`;
}
function myElimination() {
  const cup = S.cup;
  if (cup.md >= 6 && !(cup.fixtures[6] || []).some(g => g.includes('ME'))) return 'na fase de grupos';
  for (const md of [6, 7, 8]) {
    const r = (cup.results[md] || []).find(g => g.includes('ME'));
    if (r && koWinner(r) !== 'ME') return md === 8 ? 'na final' : md === 7 ? 'na semifinal' : 'nas quartas de final';
  }
  return '';
}

function playCupMatch() {
  const cup = S.cup, md = cup.md, g = nextFixture();
  if (!g) { // sem jogo seu nesta data
    cup.results[md] = simCupGames(md); cupAdvance(); save(); render();
    toast(`${CUP_INFO[cup.comp].name}: ${cupStageName(md)} simulada.`); return;
  }
  const id = g.opp, opp = opponentTeam(id);
  const [mb, ob] = homeBoosts(g);
  const myT = { ...myTactic() }, oppT = oppTacticFor(`c${cup.season}-${md}`, id, g.home);
  const sim = simulateMatch({ lineup: S.lineup, formation: S.formation, boost: mb, tactic: myT }, { lineup: opp.lineup, formation: opp.formation, boost: aiBoost() + ob, tactic: oppT });
  const m = {
    comp: cup.comp, cupMd: md, stage: cupStageName(md), neutral: !!g.neutral,
    round: S.round, club: id, home: g.home, gf: sim.ga, ga: sim.gb, added: sim.added, events: sim.events, stats: sim.stats,
    myTactic: myT, oppTactic: oppT, tactic: sim.tactic,
    myOvr: +teamProfile(S.lineup, S.formation).ovr.toFixed(1), oppOvr: +opp.profile.ovr.toFixed(1),
    formation: S.formation, lineup: [...S.lineup], oppFormation: opp.formation, oppLineup: opp.lineup, stolen: null, lostPlayer: null, compPlayer: null,
  };
  if (g.ko && m.gf === m.ga) m.pens = penaltyShootout(myProfile().ovr, opp.profile.ovr);
  S.results.push(m);
  const h = g.home ? 'ME' : id, a = g.home ? id : 'ME', hg = g.home ? m.gf : m.ga, ag = g.home ? m.ga : m.gf;
  if (md < 6) applyResult(h, a, hg, ag, cup.table);
  addLeagueStats(sim.events, 'ME', id, 'cupStats');
  const mine = [h, a, hg, ag, null, m.pens ? (g.home ? m.pens : [m.pens[1], m.pens[0]]) : null];
  const others = simCupGames(md);
  cup.results[md] = cup.fixtures[md].map(([x, y]) => (x === 'ME' || y === 'ME') ? mine : others.find(o => o[0] === x && o[1] === y));
  if (m.gf > m.ga) S.pendingSteal = { club: id, idx: S.results.length - 1 };
  else if (m.gf < m.ga) { const st = rivalSteals(id, S.round); if (st && st.skipped) m.rivalSkipped = true; else if (st) { m.lostPlayer = st.id; m.compPlayer = st.comp; } }
  cupAdvance();
  m.cupNote = cupNoteAfter(md);
  save();
  go('match', { matchIdx: S.results.length - 1 });
}
function cupNoteAfter(md) {
  const cup = S.cup, info = CUP_INFO[cup.comp];
  if (cup.champion === 'ME') return `<b>CAMPEÃO DA ${info.full.toUpperCase()}!</b> 🏆`;
  if (md < 5) { const g = cup.groups.find(x => x.includes('ME')); return `Grupo ${'ABCD'[cup.groups.indexOf(g)]}: você está em <b>${groupRank(g).indexOf('ME') + 1}º lugar</b>.`; }
  const elim = myElimination();
  if (elim) return `Fim da linha: eliminado ${elim}.${cup.champion ? ` Campeão: ${esc(teamName(cup.champion))}.` : ''}`;
  return `Classificado! Próxima fase: <b>${cupStageName(cup.md)}</b>.`;
}

/* ---------- Telas ---------- */
function cupNextCard(me) {
  const cup = S.cup, info = CUP_INFO[cup.comp], g = nextFixture();
  if (!g) return `<div class="panel next-card cup-next ${info.cls}"><div class="cup-ic">${info.icon}</div><div class="next-info"><div class="kicker">${info.full} · ${cupStageName(cup.md)}</div><h3>Seu time não joga nesta fase</h3><p class="muted">Os jogos da copa serão simulados.</p></div><button class="btn primary big" data-act="play">Simular →</button></div>`;
  const c = CLUBS[g.opp], opp = opponentTeam(g.opp), scout = scoutTactic(g.opp, g.home);
  const [mb, ob] = homeBoosts(g);
  const pr = winProbs({ ...me, ...bump(me, mb) }, { ...opp.profile, ...bump(opp.profile, ob) }, myTactic(), scout);
  return `<div class="panel next-card hero cup-next ${info.cls}">
    <div class="hero-vs">${crest(g.home ? myClub() : c, 72)}<b>×</b>${crest(g.home ? c : myClub(), 72)}</div>
    <div class="next-info"><div class="kicker">${info.icon} ${info.full} ${cup.season} · ${g.label}</div>
      <h3>${esc(teamName(g.home ? 'ME' : g.opp))} <span class="muted">×</span> ${esc(teamName(g.home ? g.opp : 'ME'))}</h3>
      <div class="hero-meta">
        <span class="tchip">${g.neutral ? '🏟️ Campo neutro' : g.home ? '🏟️ Em casa' : '✈️ Fora de casa'}</span>
        ${c.foreign ? `<span class="tchip">${countryName(c.country)}</span>` : ''}
        <span class="tchip">OVR ${Math.round(me.ovr)} × ${Math.round(opp.profile.ovr)}</span>
        <span class="tchip">Vitória ${Math.round(pr.w * 100)}%</span>
        ${g.ko ? '<span class="tchip">Mata-mata · pênaltis se empatar</span>' : ''}
      </div></div>
    <button class="btn primary big" data-act="nav" data-to="prematch">Pré-jogo →</button>
  </div>`;
}
function cupMiniPanel() {
  if (!S.cup) return '';
  const info = CUP_INFO[S.cup.comp];
  const next = !S.cup.champion && S.cup.md < CUP_MDS ? `Próxima data: ${cupStageName(S.cup.md)} (antes da rodada ${S.cup.days[S.cup.md] + 1})` : 'Copa encerrada';
  return `<button class="panel cup-mini ${info.cls}" data-act="nav" data-to="cup"><span class="cup-ic">${info.icon}</span><span><b>${info.full} ${S.cup.season}</b><small>${esc(cupStatusText())}</small><small class="muted">${next}</small></span><span class="cm-go">Ver →</span></button>`;
}
function cupKoGame(r, fx) {
  const [h, a] = r || fx;
  const w = r ? koWinner(r) : null;
  const side = (id, goals, pen) => `<div class="kg-t ${w === id ? 'win' : w ? 'lose' : ''} ${id === 'ME' ? 'me' : ''}" data-act="club-view" data-id="${id}">${crest(teamCrestObj(id), 18)}<span>${esc(teamName(id))}</span><b>${r ? goals : ''}${r && pen != null ? ` <small>(${pen})</small>` : ''}</b></div>`;
  return `<div class="ko-game">${side(h, r && r[2], r && r[5] ? r[5][0] : null)}${side(a, r && r[3], r && r[5] ? r[5][1] : null)}</div>`;
}
SCREENS.cup = () => {
  if (!S.cup) { setTimeout(() => go('hub')); return ''; }
  const cup = S.cup, info = CUP_INFO[cup.comp], t = cup.table;
  const groups = cup.groups.map((g, gi) => `<section class="panel cup-group"><h3 class="panel-title">Grupo ${'ABCD'[gi]}</h3>
    <table class="league compact"><thead><tr><th>#</th><th class="tl">Clube</th><th>P</th><th>J</th><th>V</th><th>E</th><th>D</th><th>SG</th></tr></thead><tbody>
    ${groupRank(g).map((id, i) => { const r = t[id]; return `<tr class="${id === 'ME' ? 'me' : ''} ${i < 2 ? 'z-sula' : ''} clickable-row" data-act="club-view" data-id="${id}"><td><span class="pos">${i + 1}</span></td>
      <td class="tl"><span class="tclub">${crest(teamCrestObj(id), 18)}<b>${esc(teamName(id))}</b>${id !== 'ME' && CLUBS[id].foreign ? `<small class="flag">${(COUNTRY[CLUBS[id].country] || [])[1] || ''}</small>` : ''}</span></td>
      <td><b>${r.pts}</b></td><td>${r.j}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf - r.ga > 0 ? '+' : ''}${r.gf - r.ga}</td></tr>`; }).join('')}
    </tbody></table></section>`).join('');
  const koCols = [6, 7, 8].map(md => {
    const fx = cup.fixtures[md], res = cup.results[md];
    const games = fx ? fx.map((f, i) => cupKoGame(res && res[i], f)) : [...Array(md === 6 ? 4 : md === 7 ? 2 : 1)].map(() => '<div class="ko-game"><div class="kg-t bye"><span>a definir</span></div><div class="kg-t bye"><span>a definir</span></div></div>');
    return `<div class="br-col"><div class="br-h">${cupStageName(md)}</div>${games.join('')}</div>`;
  }).join('') + (cup.champion ? `<div class="br-col"><div class="br-h">Campeão</div><div class="ko-game champ">${crest(teamCrestObj(cup.champion), 40)}<b>${esc(teamName(cup.champion))}</b></div></div>` : '');
  const lastMd = cup.results.length - 1;
  const last = lastMd >= 0 ? cup.results[lastMd] : null;
  return `<div class="page-head"><div><h2>${info.icon} ${info.full} ${cup.season}</h2><p class="muted">${esc(cupStatusText())} · 16 clubes · grupos com ida e volta, mata-mata em jogo único</p></div></div>
  ${cupDue() ? cupNextCard(myProfile()) : ''}
  <div class="cup-groups">${groups}</div>
  <section class="panel"><h3 class="panel-title">Mata-mata</h3><div class="bracket">${koCols}</div>
    <p class="hint">Os 2 primeiros de cada grupo avançam. Quartas: 1º de um grupo × 2º do outro, com mando do 1º colocado. Final em campo neutro.</p></section>
  <div class="hub-grid">
    ${last && lastMd < 6 ? `<section class="panel"><h3 class="panel-title">Resultados · ${cupStageName(lastMd)}</h3><div class="round-res">${last.map(([h, a, hg, ag]) => `<div class="rr ${h === 'ME' || a === 'ME' ? 'me' : ''}"><span class="rr-t">${esc(teamName(h))}</span>${crest(teamCrestObj(h), 16)}<b>${hg} × ${ag}</b>${crest(teamCrestObj(a), 16)}<span class="rr-t r">${esc(teamName(a))}</span></div>`).join('')}</div></section>` : ''}
    ${leadersTable('g', `Artilharia da ${info.name}`, '⚽', 10, 'cupStats')}
  </div>`;
};

/* ---------- Fim de temporada → próxima ---------- */
function nextSeasonQualif() {
  const st = standings().map(r => r.id), pos = st.indexOf('ME') + 1;
  if (pos <= 6) return { comp: 'LIB', pos };
  if (pos <= 12) return { comp: 'SULA', pos };
  return { comp: null, pos };
}
function nextSeasonPanel() {
  const q = nextSeasonQualif(), n = curSeason() + 1;
  const cupLine = S.cup ? `<p>${cupBadge(S.cup.comp)} ${esc(cupStatusText())}</p>` : '';
  const qLine = q.comp ? `<p>Seu ${q.pos}º lugar garante vaga na <b>${CUP_INFO[q.comp].full} ${n}</b> ${CUP_INFO[q.comp].icon}, contra River, Boca, Peñarol e outros gigantes do continente (e mais 5 brasileiros).</p>`
    : q.pos > 16 ? `<p>Seu time terminou na zona de rebaixamento. Como o jogo não tem Série B, você ganha uma nova chance na Série A em ${n}, mas sem copa.</p>`
      : `<p>Fora das vagas das copas (1º–6º Libertadores, 7º–12º Sul-Americana). Em ${n} você joga só o Brasileirão.</p>`;
  return `<section class="panel next-season"><h3 class="panel-title">▶ Temporada ${n}</h3>${cupLine}${qLine}
    <p class="hint">O seu elenco continua o mesmo (inclusive os jogadores roubados), e os outros clubes seguem com os elencos de agora.</p></section>`;
}
function pastSeasonsPanel() {
  const past = S.past || [];
  if (!past.length) return '';
  return `<section class="panel"><h3 class="panel-title">📚 Suas temporadas</h3><div class="past-list">${past.map(p => `<div class="past-row">
    <b>${p.season}</b><span>Brasileirão: ${p.pos}º · ${p.pts} pts · ${p.w}V ${p.d}E ${p.l}D</span>${p.cup ? `<span>${cupBadge(p.cup.comp)} ${esc(p.cup.text)}</span>` : ''}</div>`).join('')}</div></section>`;
}
function startNextSeason() {
  const st = standings().map(r => r.id), r = record(), pos = st.indexOf('ME') + 1;
  (S.past = S.past || []).push({ season: curSeason(), pos, pts: r.pts, w: r.w, d: r.d, l: r.l, cup: S.cup ? { comp: S.cup.comp, text: cupStatusText(), champion: S.cup.champion === 'ME' } : null });
  S.season = curSeason() + 1;
  const teams = Object.keys(S.table);
  S.fixtures = buildFixtures(teams, S.format === 'double');
  S.table = {}; teams.forEach(id => { S.table[id] = { j: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: [] }; });
  Object.assign(S, { round: 0, results: [], roundResults: [], leagueStats: {}, cupStats: {}, acquired: [], lost: [], aiTransfers: [], oppTactics: {}, pendingSteal: null, phase: 'tournament' });
  S.lineup = S.lineup.map(x => x || null);
  S.initial = [...S.lineup];
  S.startOvr = +myProfile().ovr.toFixed(1);
  const lib = st.slice(0, 6), sula = st.slice(6, 12);
  S.cup = lib.includes('ME') ? createCup('LIB', lib) : sula.includes('ME') ? createCup('SULA', sula) : null;
  save();
}

Object.assign(ACTIONS, {
  'next-season-ask': () => {
    const q = nextSeasonQualif(), n = curSeason() + 1;
    confirmModal(`Começar a temporada ${n}?`, `Seu elenco continua o mesmo e a tabela zera.${q.comp ? ` Você vai disputar também a <b>${CUP_INFO[q.comp].full}</b>.` : ''} O resumo desta temporada fica guardado no histórico.`, 'next-season-go', `▶ Temporada ${n}`);
  },
  'next-season-go': () => {
    closeModal(); startNextSeason(); go('hub');
    toast(S.cup ? `Temporada ${S.season}: Brasileirão + ${CUP_INFO[S.cup.comp].full}!` : `Temporada ${S.season} começou!`);
  },
});
