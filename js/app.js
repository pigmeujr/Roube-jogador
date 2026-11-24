/* =========================================================================
   INTERFACE E FLUXO DO JOGO
   ========================================================================= */

const SAVE_KEY = 'roc_save_v2', SET_KEY = 'roc_settings_v1', BEST_KEY = 'roc_best_v2';
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } },
};

const DIFF = {
  facil: { label: 'Fácil', budget: 170, boost: -3.5, desc: 'Orçamento maior e adversários mais fracos.' },
  normal: { label: 'Normal', budget: 135, boost: -2.3, desc: 'A experiência equilibrada: brigar pelo G-6 e sonhar com o título.' },
  dificil: { label: 'Difícil', budget: 115, boost: -0.8, desc: 'Menos dinheiro e rivais na força máxima. A tática certa faz toda a diferença.' },
};
/* Valores inteiros aparecem sem casas decimais (preços do jogo); o valor do Transfermarkt pode ter decimais */
const fmtNum = v => Number.isInteger(Math.round(v * 10) / 10) ? String(Math.round(v)) : (Math.round(v * 10) / 10).toFixed(1).replace('.', ',');
const fmtMoney = v => v < 1 ? '€ ' + Math.round(v * 1000) + ' mil' : '€ ' + fmtNum(v) + ' mi';
const fmtShort = v => v < 1 ? '€' + Math.round(v * 1000) + 'K' : '€' + fmtNum(v) + 'M';
const SPEED = { rapida: { label: 'Rápida', ms: 40 }, normal: { label: 'Normal', ms: 85 }, lenta: { label: 'Lenta', ms: 150 } };
const CLUB_CAP = Infinity; // sem limite de jogadores do mesmo clube (dá para montar o time todo do Vasco)
const FORMATS = {
  double: { label: 'Turno e returno', desc: 'Como o Brasileirão real: 20 times, 38 rodadas, cada rival duas vezes.' },
  single: { label: 'Turno único', desc: 'Campanha mais curta: 20 times, 19 rodadas, cada rival uma vez.' },
};
const HOME_BOOST = 1; // vantagem de jogar em casa

let settings = Object.assign({ difficulty: 'normal', speed: 'normal', teamName: 'Seleção do Craque', format: 'double' }, store.get(SET_KEY, {}));
let S = store.get(SAVE_KEY, null);
if (S && !(S.lineup || []).concat(S.bench || []).every(id => PLAYERS[id])) S = null; // elencos foram alterados
let draft = null;
const UI = { screen: 'menu', sel: null, stealPos: 'ALL', matchIdx: 0, timer: null };
let post = null;

const $app = document.getElementById('app');
const $modal = document.getElementById('modal-root');

function save() { if (S) store.set(SAVE_KEY, S); }
function curSeason() { return (S && S.season) || +SEASON; } // temporada atual (o jogo continua de um ano para o outro)
function saveSettings() { store.set(SET_KEY, settings); }
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------------- Helpers de dados ---------------- */
function owned() { return S ? [...S.lineup, ...S.bench] : []; }
function ownedSet() { return new Set(owned()); }
/* Clube atual de um jogador: os rivais também roubam jogadores de você durante a temporada */
function currentClub(id) { return (S && S.moved && S.moved[id]) || PLAYERS[id].club; }
function availableOf(clubId) {
  const o = ownedSet();
  const base = CLUBS[clubId].players.filter(id => !o.has(id) && currentClub(id) === clubId);
  const extra = S && S.moved ? Object.keys(S.moved).filter(id => S.moved[id] === clubId && !o.has(id) && PLAYERS[id] && PLAYERS[id].club !== clubId) : [];
  return base.concat(extra);
}
function aiBoost() { return DIFF[(S && S.difficulty) || settings.difficulty].boost; }
function myProfile() { return teamProfile(S.lineup, S.formation, 0); }
/* Suspensões: S.susp[time] = jogadores expulsos no último jogo do time (ficam fora do próximo).
   'ME' é o seu time. Cumpre ao jogar a partida seguinte (em qualquer competição). */
function suspOf(team) { return (S && S.susp && S.susp[team]) || []; }
function opponentTeam(clubId) { const su = suspOf(clubId); return bestLineup(su.length ? availableOf(clubId).filter(id => !su.includes(id)) : availableOf(clubId), aiBoost()); }
/* Sua escalação para o jogo: suspenso sai e entra o melhor reserva da posição (não suspenso) */
function myMatchLineup() {
  const su = suspOf('ME'), f = FORMATIONS[S.formation], lineup = [...S.lineup], subs = [];
  const bench = S.bench.filter(id => id && !su.includes(id));
  lineup.forEach((id, i) => {
    if (!id || !su.includes(id) || !bench.length) return;
    const best = [...bench].sort((a, b) => effOvr(PLAYERS[b], f[i].role) - effOvr(PLAYERS[a], f[i].role))[0];
    bench.splice(bench.indexOf(best), 1); lineup[i] = best; subs.push({ out: id, in: best });
  });
  return { lineup, subs };
}
/* Estilo de jogo habitual de cada clube (o "scout" mostra isso antes do jogo) */
const CLUB_STYLES = {
  FLA: 'posse', PAL: 'pressao', BOT: 'pressao', FLU: 'posse', SAO: 'contra', COR: 'contra', CAM: 'direto',
  CRU: 'posse', INT: 'contra', GRE: 'direto', BAH: 'posse', VAS: 'direto', SAN: 'posse', RBB: 'pressao',
  MIR: 'contra', VIT: 'direto', CAP: 'pressao', CHA: 'contra', CFC: 'direto', REM: 'contra',
};
function myTactic() { if (!S.tactic) S.tactic = { style: 'posse', mentality: 'equilibrada' }; return S.tactic; }
/* Tática do rival no seu jogo da rodada: sorteada uma vez e guardada (recarregar não muda) */
function oppTacticFor(round, clubId, home) {
  S.oppTactics = S.oppTactics || {};
  if (!S.oppTactics[round]) {
    const diff = opponentTeam(clubId).profile.ovr - myProfile().ovr;
    S.oppTactics[round] = aiTactic(CLUB_STYLES[clubId], diff, !home);
    save();
  }
  return S.oppTactics[round];
}
function tacticChip(t) { return `<span class="tchip">${STYLES[t.style].icon} ${STYLES[t.style].name} · ${MENTALITIES[t.mentality].icon} ${MENTALITIES[t.mentality].name}</span>`; }
function teamName(id) { return id === 'ME' ? S.teamName : CLUBS[id].name; }
function teamCrestObj(id) { return id === 'ME' ? myClub() : CLUBS[id]; }
/* Clube que você comanda: um dos 20 do Brasileirão (você usa o nome, escudo e cores dele;
   o elenco é o que você montar). Jogos salvos antigos, sem clube, usam o time genérico. */
function rivalClubs() { const cid = myClubId(); return CLUB_LIST.filter(c => c.id !== cid); }
function myClubId() { return draft && (!draft.online || UI.screen === 'draft') ? draft.clubId : S ? S.clubId : null; }
function myClub() {
  const cid = myClubId();
  if (cid && CLUBS[cid]) { const c = CLUBS[cid]; return { id: c.id, name: c.name, c1: c.c1, c2: c.c2, crest: c.crest, short: c.id }; }
  const name = (draft ? draft.teamName : S ? S.teamName : settings.teamName) || 'Meu Time';
  const short = name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z ]/g, '').split(' ').filter(w => w.length > 2 || w === w.toUpperCase()).map(w => w[0]).join('').slice(0, 3).toUpperCase() || 'EU';
  return { id: 'ME', name, c1: '#009c3b', c2: '#ffdf00', short };
}
function clubShort(c) { return c.short || c.id; }
function record() {
  const r = { j: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 };
  for (const m of (S ? S.results : [])) {
    if (m.comp) continue; // jogos de copa não contam na campanha do Brasileirão
    r.j++; r.gf += m.gf; r.ga += m.ga;
    if (m.gf > m.ga) { r.w++; r.pts += 3; } else if (m.gf === m.ga) { r.d++; r.pts += 1; } else r.l++;
  }
  return r;
}
function shortName(n) { return SHIRT_NAMES[n] || n; }
/* Foto real do atleta (com avatar ilustrado como reserva caso a imagem não carregue) */
/* Listas longas (draft): mesmo conteúdo e ordem, mas as linhas entram aos poucos,
   conforme a rolagem chega perto do fim. ctx igual ao da última vez = mantém quantas já estavam abertas. */
const LAZY = {};
function lazyRowsHTML(key, items, rowFn, ctx = '', first = 60) {
  const prev = LAZY[key];
  const shown = Math.min(items.length, prev && prev.ctx === ctx ? Math.max(first, prev.shown) : first);
  LAZY[key] = { items, rowFn, ctx, shown };
  if (!lazyRowsHTML.t) lazyRowsHTML.t = setTimeout(() => { lazyRowsHTML.t = 0; lazyObserve(); });
  return items.slice(0, shown).map(rowFn).join('') + (shown < items.length ? `<div class="lazy-more" data-lazy="${key}"></div>` : '');
}
// carrega mais linhas quando o fim da lista (dentro da caixa com rolagem dela) chega a ~600px de aparecer
function lazyMore(el) {
  const L = LAZY[el.dataset.lazy];
  if (!L) { el.remove(); return; }
  const next = Math.min(L.items.length, L.shown + 150);
  el.insertAdjacentHTML('beforebegin', L.items.slice(L.shown, next).map(L.rowFn).join(''));
  L.shown = next;
  if (next >= L.items.length) el.remove();
}
function lazyObserve() {
  document.querySelectorAll('.lazy-more').forEach(el => {
    for (let i = 0; i < 20 && el.isConnected; i++) {
      const r = el.getBoundingClientRect(), box = el.parentElement.getBoundingClientRect();
      if (r.top > Math.min(box.bottom, window.innerHeight) + 600) break;
      lazyMore(el);
    }
  });
}
let lazyRaf = 0;
document.addEventListener('scroll', () => { if (!lazyRaf && document.querySelector('.lazy-more')) lazyRaf = setTimeout(() => { lazyRaf = 0; lazyObserve(); }, 60); }, { capture: true, passive: true });
window.addEventListener('resize', () => lazyObserve(), { passive: true });

/* Foto: versão média (100×130, ~4 KB) nas listas e cartas pequenas; a grande (~17 KB) só nas cartas grandes */
function photo(p, big = false) {
  const src = big ? p.photo : p.photo.replace('/portrait/big/', '/portrait/medium/');
  return `<div class="ph">${avatar(p)}${p.photo ? `<img src="${esc(src)}" alt="${esc(p.shirt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="this.parentNode.classList.add('has-photo')" onerror="this.remove()">` : ''}</div>`;
}
function initials(n) { const p = n.split(' ').filter(w => w.length > 2); return ((p[0] || n)[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
function tier(o) { return o >= 75 ? 'gold' : o >= 65 ? 'silver' : 'bronze'; } // mesmas faixas do Ultimate Team
function isLight(hex) { const h = hex.replace('#', ''); const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16); return (r * 299 + g * 587 + b * 114) / 1000 > 150; }
function resultClass(m) { return m.gf > m.ga ? 'w' : m.gf === m.ga ? 'd' : 'l'; }
function resultLabel(m) { return m.gf > m.ga ? 'V' : m.gf === m.ga ? 'E' : 'D'; }

/* ---------------- Gráficos SVG ---------------- */
/* Filtro de times com escudos (lista própria: o <select> do navegador não mostra imagens).
   groups = [[título, [clubes]]]; act = ação chamada com data-v = id do clube ou 'ALL'. */
function clubDropdownHTML(sel, act, groups) {
  const cur = sel && sel !== 'ALL' ? CLUBS[sel] : null;
  const opt = c => `<button type="button" class="club-dd-opt ${sel === c.id ? 'on' : ''}" data-act="${act}" data-v="${c.id}" role="option">${crest(c, 18)}<span>${esc(c.name)}</span>${c.country ? `<small>${c.country}</small>` : ''}</button>`;
  return `<div class="club-dd"><button type="button" class="club-dd-btn" data-act="club-dd" aria-haspopup="listbox" aria-expanded="false" aria-label="Filtrar por clube">${cur ? crest(cur, 18) : '<span class="club-dd-all">🛡️</span>'}<span>${cur ? esc(cur.name) : 'Todos os clubes'}</span><i>▾</i></button>
    <div class="club-dd-menu" role="listbox"><button type="button" class="club-dd-opt ${cur ? '' : 'on'}" data-act="${act}" data-v="ALL" role="option"><span class="club-dd-all">🛡️</span><span>Todos os clubes</span></button>${groups.filter(g => g[1].length).map(([label, list]) => (groups.length > 1 ? `<div class="club-dd-grp">${label}</div>` : '') + list.map(opt).join('')).join('')}</div></div>`;
}
function clubDropdownClose(except) { document.querySelectorAll('.club-dd.open').forEach(d => { if (d !== except) { d.classList.remove('open'); d.querySelector('.club-dd-btn').setAttribute('aria-expanded', 'false'); } }); }
document.addEventListener('click', ev => { if (!ev.target.closest('.club-dd')) clubDropdownClose(); });
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') clubDropdownClose(); });

function crest(club, size = 40) {
  if (club.crest) {
    return `<span class="crest crest-img" style="width:${size}px;height:${Math.round(size * 1.16)}px" title="${esc(club.name)}"><img src="${esc(club.crest)}" alt="Escudo ${esc(club.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.outerHTML=window.crestSVG(CLUBS['${club.id}'],${size})"></span>`;
  }
  return crestSVG(club, size);
}
window.crestSVG = crestSVG;
function crestSVG(club, size = 40) {
  const c1 = club.c1, c2 = club.c2;
  const txt = isLight(c1) ? '#111' : '#fff';
  const stroke = club.id === 'ME' ? '#ffdf00' : 'rgba(255,255,255,.85)';
  const shield = 'M50 4 L94 16 V56 C94 84 73 103 50 112 C27 103 6 84 6 56 V16 Z';
  const t = clubShort(club);
  return `<svg class="crest" viewBox="0 0 100 116" width="${size}" height="${Math.round(size * 1.16)}" aria-label="Escudo ${esc(club.name)}" role="img">
    <path d="${shield}" fill="${c1}"/>
    <path d="M50 4 L94 16 V56 C94 84 73 103 50 112 Z" fill="${c2}" opacity=".92"/>
    <path d="M6 44 H94 V62 H6 Z" fill="${c1}" opacity=".95"/>
    <path d="${shield}" fill="none" stroke="${stroke}" stroke-width="5"/>
    ${club.id === 'ME' ? '<path transform="translate(15 2) scale(.7)" d="M50 18 l4 9 10 1 -7.5 6.5 2.3 9.8 -8.8 -5.2 -8.8 5.2 2.3 -9.8 -7.5 -6.5 10 -1z" fill="#ffdf00"/>' : ''}
    <text x="50" y="58.5" text-anchor="middle" dominant-baseline="middle" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="${t.length > 2 ? 24 : 28}" fill="${txt}" stroke="${isLight(c1) ? 'rgba(255,255,255,.6)' : 'rgba(0,0,0,.45)'}" stroke-width="2" paint-order="stroke">${esc(t)}</text>
  </svg>`;
}
function avatar(p) {
  const c = CLUBS[p.club];
  const ink = isLight(c.c1) ? '#111' : '#fff';
  return `<svg class="avatar" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="36" r="19" fill="rgba(255,255,255,.88)"/>
    <path d="M14 100 C14 70 30 60 50 60 C70 60 86 70 86 100 Z" fill="${c.c1}" stroke="${c.c2}" stroke-width="3"/>
    <path d="M42 60 L50 72 L58 60" fill="none" stroke="${c.c2}" stroke-width="3"/>
    <text x="50" y="90" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="17" fill="${ink}">${esc(initials(p.name))}</text>
  </svg>`;
}
function logo(size = 48) {
  return `<svg class="logo" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
    <defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00c853"/><stop offset="1" stop-color="#007a33"/></linearGradient></defs>
    <path d="M50 3 L92 50 L50 97 L8 50 Z" fill="url(#lg1)"/>
    <circle cx="50" cy="50" r="25" fill="#ffdf00"/>
    <circle cx="50" cy="50" r="17" fill="#002776"/>
    <path d="M38 50 h24 M50 38 v24" stroke="#fff" stroke-width="3" opacity=".5"/>
    <path d="M57 30 L44 52 h9 L45 70 L62 45 h-10 z" fill="#fff"/>
  </svg>`;
}

/* ---------------- Componentes ---------------- */
/* Filtro de preço do draft (preços do jogo em € mi inteiros) */
const PRICE_RANGES = [['ALL', 'Qualquer preço', 0, Infinity], ['2', 'Até € 2 mi', 0, 2], ['5', '€ 3 a 5 mi', 3, 5], ['10', '€ 6 a 10 mi', 6, 10], ['20', '€ 11 a 20 mi', 11, 20], ['40', '€ 21 a 40 mi', 21, 40], ['41', 'Acima de € 40 mi', 41, Infinity]];
function priceOk(p, key) { const r = PRICE_RANGES.find(x => x[0] === key); return !r || (p.value >= r[2] && p.value <= r[3]); }
function priceSelectHTML(sel, key) {
  return `<select data-change="${key}" aria-label="Filtrar por preço">${PRICE_RANGES.map(([v, l]) => `<option value="${v}" ${v === (sel || 'ALL') ? 'selected' : ''}>💰 ${l}</option>`).join('')}</select>`;
}
function natInfo(code) { return (typeof NATIONS !== 'undefined' && NATIONS[code]) || { n: code, f: '' }; }
function natFlag(p) { const n = natInfo(p.nat); return n.f ? `<span class="pc-flag" title="${esc(n.n)}">${n.f}</span>` : ''; }
/* Resumo da química: de onde vêm os pontos e quem está sem */
function chemHintHTML(ids, formation) {
  const f = FORMATIONS[formation], ch = chemistry(ids, formation);
  const on = ids.map((id, i) => { const p = PLAYERS[id]; return p && p.pos === f[i].role ? p : null; }).filter(Boolean);
  const group = (key, steps, name) => {
    const c = {}; on.forEach(p => { const k = key(p); if (k != null) c[k] = (c[k] || 0) + 1; });
    return Object.entries(c).filter(([, n]) => n >= steps[0]).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${name(k)} ×${n} <b>+${chemSteps(n, steps)}</b>`);
  };
  const parts = [
    ...group(p => p.club, CHEM_CLUB, k => esc(CLUBS[k].name)),
    ...group(p => p.nat, CHEM_NATION, k => { const n = natInfo(k); return (n.f ? `<span class="flag">${n.f}</span> ` : '') + esc(n.n); }),
    ...group(p => playerLeague(p) === 'BRA' ? null : playerLeague(p), CHEM_LEAGUE, k => 'Liga ' + esc(natInfo(k).n)),
  ];
  const outN = ids.filter((id, i) => PLAYERS[id] && PLAYERS[id].pos !== f[i].role).length;
  const zero = ch.by.filter((c, i) => ids[i] && c === 0).length;
  return `<p class="hint chem-hint">${parts.length ? 'Ligações: ' + parts.join(' · ') : 'Nenhuma ligação ainda: junte jogadores do mesmo clube ou país.'}${outN ? `<br>⚠️ ${outN} fora de posição (química 0).` : ''}${zero - outN > 0 ? `<br>${zero - outN} sem ligação nenhuma.` : ''}</p>`;
}
function suspNoteHTML() {
  const su = suspOf('ME').filter(id => PLAYERS[id] && S.lineup.includes(id)); if (!su.length) return '';
  const { subs } = myMatchLineup();
  return `<p class="hint susp-note">🟥 Suspenso no próximo jogo: ${su.map(id => { const x = subs.find(s => s.out === id); return `<b>${esc(PLAYERS[id].shirt)}</b>${x ? ` (entra ${esc(PLAYERS[x.in].shirt)})` : ' (sem reserva: joga mesmo assim)'}`; }).join(', ')}. Troque na escalação se quiser outro substituto.</p>`;
}
function card(p, o = {}) {
  const role = o.role;
  const e = role ? effOvr(p, role) : p.ovr;
  const out = role && role !== p.pos;
  return `<div class="pcard ${tier(p.ovr)} ${o.cls || ''}" ${o.attrs || ''}>
    ${/\bsusp\b/.test(o.cls || '') ? '<div class="pc-susp" title="Suspenso (cartão vermelho)">🟥</div>' : ''}<div class="pc-top"><div class="pc-ovr">${e}</div><div class="pc-pos ${out ? 'out' : ''}">${o.label || p.pos}</div></div>
    <div class="pc-crest">${crest(CLUBS[p.club], 18)}${natFlag(p)}</div>
    <div class="pc-img">${photo(p, /lg/.test(o.cls || ''))}</div>
    <div class="pc-name">${esc(p.shirt)}</div>
    ${o.chem != null ? `<div class="pc-chem c${o.chem}" title="Química ${o.chem}/3${out ? ' (fora de posição)' : ''}">${[0, 1, 2].map(k => `<i class="${k < o.chem ? 'on' : ''}"></i>`).join('')}</div>` : ''}
    <div class="pc-meta">${o.full ? `${POS_NAME[p.pos]} · ` : ''}${esc(CLUBS[p.club].name)}</div>
    <div class="pc-val" title="Preço no jogo${p.mv && p.mv !== p.value ? ' (valor Transfermarkt: ' + fmtMoney(p.mv) + ')' : ''}">${fmtShort(p.value)}</div>
    ${out ? `<div class="pc-warn" title="Fora de posição (${p.pos})">${p.pos}</div>` : ''}
  </div>`;
}
function fieldHTML(ids, formation, o = {}) {
  const f = FORMATIONS[formation];
  const ch = chemistry(ids, formation).by;
  return `<div class="field ${o.small ? 'small' : ''}">
    <div class="pitch"><i class="l-mid"></i><i class="l-circle"></i><i class="l-box t"></i><i class="l-box b"></i><i class="l-sbox t"></i><i class="l-sbox b"></i></div>
    ${f.map((s, i) => {
      const p = ids[i] && PLAYERS[ids[i]];
      const sel = o.sel === i;
      const act = o.act ? `data-act="${o.act}" data-i="${i}"` : '';
      return `<div class="slot ${sel ? 'sel' : ''} ${o.act ? 'clickable' : ''}" style="left:${s.x}%;top:${s.y}%" ${act}>
        ${p ? card(p, { role: s.role, label: s.label, cls: 'mini' + ((o.susp || []).includes(p.id) ? ' susp' : ''), chem: ch[i] }) : `<div class="slot-empty"><span>+</span><small>${s.label}</small></div>`}
      </div>`;
    }).join('')}
  </div>`;
}
function statBars(pa, pb, labels = ['Você', 'Rival']) {
  const rows = [['Overall', 'ovr'], ['Ataque', 'att'], ['Meio', 'mid'], ['Defesa', 'def'], ['Goleiro', 'gk'], ['Química', 'chemPts']];
  return `<div class="cmp">${rows.map(([lab, k]) => {
    const a = pa[k], b = pb[k];
    const lo = k === 'chemPts' ? 0 : 55, hi = k === 'chemPts' ? 33 : 95;
    const wa = clamp((a - lo) / (hi - lo), 0.03, 1) * 100, wb = clamp((b - lo) / (hi - lo), 0.03, 1) * 100;
    return `<div class="cmp-row"><b class="${a >= b ? 'up' : ''}">${Math.round(a)}</b>
      <div class="cmp-bar left"><i style="width:${wa}%"></i></div><span>${lab}</span>
      <div class="cmp-bar right"><i style="width:${wb}%"></i></div><b class="${b > a ? 'up' : ''}">${Math.round(b)}</b></div>`;
  }).join('')}</div>`;
}
function header() {
  if (!S) return '';
  const prof = myProfile();
  const nb = (to, label, icon) => `<button class="nav-btn ${UI.screen === to ? 'on' : ''}" data-act="nav" data-to="${to}">${icon}<span>${label}</span></button>`;
  return `<header class="topbar">
    <button class="brand" data-act="nav" data-to="menu" aria-label="Menu principal">${logo(30)}<span>Roube o <b>Craque</b></span></button>
    <nav>${nb('hub', 'Brasileirão', '🏆')}${(S.cups || []).length ? nb('cup', 'Copas', '🏅') : ''}${nb('team', 'Meu Time', '👕')}${nb('players', 'Jogadores', '📇')}${nb('history', 'Histórico', '📜')}</nav>
    <div class="top-status">
      ${S.fixtures ? `<span class="top-chip opt">Rodada <b>${Math.min(S.round + 1, totalRounds())}/${totalRounds()}</b></span><span class="top-chip"><b>${myPosition()}º</b> · ${record().pts} pts</span>` : ''}
      <div class="ovr-pill" title="Overall do seu time">${crest(myClub(), 22)}<b>${Math.round(prof.ovr)}</b></div>
    </div>
  </header>`;
}
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.className = 'show';
  clearTimeout(toast._t); toast._t = setTimeout(() => t.className = '', msg.length > 70 ? 4200 : 2600);
}
function modal(html, cls = '') {
  $modal.innerHTML = `<div class="modal-bg" data-act="modal-bg"><div class="modal ${cls}" role="dialog" aria-modal="true">${html}</div></div>`;
}
function closeModal() { $modal.innerHTML = ''; }
/* fechar a janela de tática pelo fundo ou Esc volta o jogo a rodar */
function closeModalOrResume() { closeModal(); if (UI.liveT) { UI.liveT = null; if (UI.screen === 'match' && !UI.timer) matchResume(); } }
function confirmModal(title, text, okAct, okLabel = 'Confirmar', extra = '') {
  modal(`<h3>${title}</h3><p>${text}</p><div class="modal-btns"><button class="btn ghost" data-act="close">Cancelar</button><button class="btn primary" data-act="${okAct}" ${extra}>${okLabel}</button></div>`);
}

/* ---------------- Navegação ---------------- */
function clearTimer() { if (UI.timer) { clearInterval(UI.timer); UI.timer = null; } }
function go(screen, params = {}) {
  clearTimer(); closeModal();
  if (screen !== 'match' && screen !== 'pens' && S && S.live) finalizeLive();
  UI.screen = screen; Object.assign(UI, params); UI.sel = null;
  render(); window.scrollTo(0, 0);
}
const SCREENS = {};
function render() {
  post = null;
  const body = SCREENS[UI.screen]();
  const anim = render.last !== UI.screen; render.last = UI.screen; // anima só quando troca de tela
  $app.innerHTML = (['menu', 'draft', 'match', 'online', 'oroom', 'myteams'].includes(UI.screen) ? '' : header()) + `<main class="screen screen-${UI.screen} ${anim ? 'anim' : ''}">${body}</main>`;
  if (post) post();
}

/* =========================================================================
   1. MENU PRINCIPAL
   ========================================================================= */
SCREENS.menu = () => {
  const best = store.get(BEST_KEY, null);
  const stars = Object.values(PLAYERS).filter(p => !p.foreign).sort((a, b) => b.ovr - a.ovr).slice(0, 3);
  return `<div class="menu">
    <div class="menu-deco">${stars.map((p, i) => card(p, { cls: 'deco d' + i })).join('')}</div>
    <div class="menu-inner">
      <div class="menu-logo">${logo(88)}</div>
      <div class="kicker">Brasileirão Série A · Temporada ${curSeason()}</div>
      <h1 class="menu-title">ROUBE O <span>CRAQUE</span></h1>
      <p class="menu-sub">Monte seu time com 11 atletas e dispute o Brasileirão em pontos corridos. Vença e roube o craque que quiser do rival. Perca e é ele quem rouba de você.</p>
      <div class="menu-btns">
        <div class="menu-label">🏆 Modo Individual</div>
        ${S ? `<button class="btn primary big" data-act="continue">Continuar jogo<small>${S.phase === 'done' ? `Temporada ${curSeason()} encerrada` : `${esc(S.teamName)} · ${curSeason()} · Rodada ${Math.min(S.round + 1, totalRounds())}/${totalRounds()} · ${myPosition()}º lugar`}</small></button>` : ''}
        <button class="btn ${S ? 'outline' : 'primary'} big" data-act="new">Iniciar torneio</button>
        <button class="btn gold big" data-act="nav" data-to="online">🌐 Modo Online<small>Jogue contra amigos pela internet</small></button>
        <div class="menu-row"><button class="btn ghost" data-act="nav" data-to="myteams">👕 Meu Elenco</button><button class="btn ghost" data-act="settings">⚙️ Configurações</button></div>
        <div class="menu-row"><button class="btn ghost" data-act="nav" data-to="players">📇 Jogadores</button><button class="btn ghost" data-act="howto">❓ Como jogar</button></div>
      </div>
      ${best ? `<div class="menu-best">🏅 Melhor campanha: <b>${best.pos ? best.pos + 'º lugar · ' : ''}${best.pts} pts</b> · ${best.w}V ${best.d}E ${best.l}D · ${esc(best.title)}</div>` : ''}
    </div>
  </div>`;
};

function showSettings() {
  modal(`<h3>Configurações</h3>
    <div class="set-group"><label>Dificuldade <small>(vale para novos torneios)</small></label>
      <div class="seg">${Object.entries(DIFF).map(([k, d]) => `<button class="${settings.difficulty === k ? 'on' : ''}" data-act="set-diff" data-v="${k}">${d.label}</button>`).join('')}</div>
      <p class="hint">${DIFF[settings.difficulty].desc} Orçamento: ${fmtMoney(DIFF[settings.difficulty].budget)}</p></div>
    <div class="set-group"><label>Velocidade das partidas</label>
      <div class="seg">${Object.entries(SPEED).map(([k, d]) => `<button class="${settings.speed === k ? 'on' : ''}" data-act="set-speed" data-v="${k}">${d.label}</button>`).join('')}</div></div>
    <div class="set-group"><label>Formato do Brasileirão <small>(vale para novos torneios)</small></label>
      <div class="seg">${Object.entries(FORMATS).map(([k, d]) => `<button class="${settings.format === k ? 'on' : ''}" data-act="set-format" data-v="${k}">${d.label}</button>`).join('')}</div>
      <p class="hint">${FORMATS[settings.format].desc}</p></div>
    <div class="set-group"><label>Progresso</label>
      <button class="btn danger" data-act="reset-ask" ${S ? '' : 'disabled'}>Apagar jogo salvo</button></div>
    <div class="modal-btns"><button class="btn primary" data-act="close">Fechar</button></div>`);
}
function showHowto() {
  modal(`<h3>Como jogar</h3>
    <ol class="howto">
      <li><b>Monte o elenco:</b> escolha 11 atletas reais da Série A dentro do orçamento.</li>
      <li><b>Escolha um clube:</b> você assume o nome e o escudo de um dos 20 clubes da Série A; o elenco original sai e quem joga é o time que você montar.</li>
      <li><b>Dispute o Brasileirão ${SEASON}:</b> pontos corridos com 20 times (você e os outros 19 clubes), com tabela de classificação, mando de campo e rodadas completas. Cada partida é simulada com base no overall, posições, setores e química.</li>
      <li><b>Venceu? Roube um craque!</b> Escolha qualquer jogador do elenco derrotado.</li>
      <li><b>Perdeu? O rival pode roubar de você!</b> Ele leva o seu jogador que mais fortalece o time dele e, em troca, manda o melhor reserva dele daquela posição. Se nenhum jogador seu melhorar o time dele, ele não leva ninguém. Empate: ninguém rouba ninguém.</li>
      <li><b>Os clubes também roubam entre si:</b> nos jogos entre eles, o vencedor pode levar um jogador do perdedor. Acompanhe no "Mercado da rodada".</li>
      <li><b>Acerte a tática:</b> escolha estilo e mentalidade. O olheiro mostra como o rival costuma jogar. 🔥 Pressão alta vence 🎯 Posse, que vence 🚀 Jogo direto, que vence ⚡ Contra-ataque, que vence 🔥 Pressão alta. Quem acerta cria mais chances e sofre menos.</li>
      <li><b>Objetivo:</b> terminar em 1º lugar. Os 4 últimos são rebaixados!</li>
      <li><b>Temporadas e copas:</b> ao fim do Brasileirão, continue na temporada seguinte com o mesmo elenco. Todo ano tem a 🏅 Copa do Brasil (mata-mata com ida e volta). Do 1º ao 6º lugar você vai à 🏆 Libertadores; os 6 seguintes, à 🌎 Sul-Americana. Os campeões da Copa do Brasil, da Libertadores e da Sul-Americana também ganham vaga na Libertadores, e se já estavam no G-6 a vaga desce para o próximo da tabela. Quem ganha a Libertadores joga o 🌍 Mundial de Clubes contra o campeão da CONCACAF, um campeão da Ásia/África e um gigante europeu. O roubo vale em todas as copas.</li>
      <li><b>Gerencie:</b> troque titulares e reservas, mude a formação e acompanhe a evolução do overall.</li>
      <li><b>Tática durante o jogo:</b> no meio da partida, toque em <b>📋 Mudar tática</b>. O que já aconteceu fica, e o resto do jogo é jogado com o estilo e a mentalidade novos. No modo individual o jogo pausa enquanto você escolhe; no online ele continua rolando (o rival assiste junto), a troca vale 2 minutos depois e cada um pode trocar até 3 vezes por jogo.</li>
      <li><b>Pênaltis:</b> mata-mata empatado vai para a disputa. Você escolhe a ordem dos 5 cobradores (a tela mostra a chance de gol de cada um contra o goleiro deles) e assiste cobrança por cobrança. No online são 20 segundos para escolher depois do apito; se não confirmar, valem os da sua última disputa.</li>
      <li><b>Cartão vermelho:</b> o expulso deixa o time com um a menos no resto do jogo (fica mais difícil marcar e mais fácil sofrer) e fica fora da próxima partida. Na escalação ele aparece com 🟥 e entra automaticamente o melhor reserva da posição (ou o que você escolher).</li>
      <li><b>Roubo do lanterna (online):</b> nos pontos corridos e na fase de grupos, quem estiver em último no fim do 1º turno escolhe um jogador de qualquer time para roubar.</li>
      <li><b>Química (igual ao Ultimate Team):</b> cada titular tem de 0 a 3 pontos, e o time vai até 33. Os pontos vêm de quantos titulares dividem com ele o clube (2 → +1, 5 → +2, 7 → +3), a nacionalidade (2 → +1, 5 → +2, 8 → +3) e, no online, uma liga estrangeira (3 → +1, 5 → +2, 8 → +3). Só ganha química, e só conta para os outros, quem joga na posição dele. Cada ponto soma +0,67 ao overall do jogador (3 pontos = +2). Fora de posição o jogador perde pouco em funções parecidas (meia na ponta, volante na zaga) e muito em funções sem relação — e o craque não leva o talento junto: um atacante excelente vira um zagueiro fraco.</li>
    </ol>
    <div class="modal-btns"><button class="btn primary" data-act="close">Bora!</button></div>`);
}

/* =========================================================================
   2. SELEÇÃO DE JOGADORES (DRAFT)
   ========================================================================= */
function startDraft() {
  draft = { formation: '4-3-3', slots: Array(11).fill(null), sel: 0, pos: 'AUTO', club: 'ALL', q: '', sort: 'ovr', price: 'ALL', difficulty: settings.difficulty, teamName: '', clubId: null, pickingClub: true };
  go('draft');
}
const EPS = 1e-6;
function draftBudget() { return draft.budget || DIFF[draft.difficulty].budget; }
function spentOf(slots) { return slots.reduce((s, id) => s + (id ? playerCost(PLAYERS[id]) : 0), 0); }
function draftUsed(exceptSlot = -1) { return draft.slots.reduce((s, id, i) => s + (id && i !== exceptSlot ? playerCost(PLAYERS[id]) : 0), 0); }
/* Jogadores de cada posição do mais barato ao mais caro */
const CHEAPEST = {};
POS_LIST.forEach(r => { CHEAPEST[r] = Object.values(PLAYERS).filter(p => p.pos === r && !p.foreign).sort((a, b) => a.value - b.value || b.ovr - a.ovr); });
/* Custo mínimo para completar as vagas vazias (com jogadores da posição correta,
   sem repetir atletas). skip = vaga ignorada no cálculo. */
function minCompletion(slots, formation, skip = -1, pickedOut = null) {
  const f = FORMATIONS[formation];
  const used = new Set(slots.filter(Boolean));
  const cc = {};
  slots.forEach(id => { if (id) { const c = PLAYERS[id].club; cc[c] = (cc[c] || 0) + 1; } });
  let total = 0;
  for (let i = 0; i < f.length; i++) {
    if (slots[i] || i === skip) continue;
    const p = CHEAPEST[f[i].role].find(p => !used.has(p.id) && (cc[p.club] || 0) < CLUB_CAP);
    if (!p) return Infinity;
    used.add(p.id); cc[p.club] = (cc[p.club] || 0) + 1; total += p.value;
    if (pickedOut) pickedOut.add(p.id);
  }
  return total;
}
/* Quanto se pode gastar na vaga i sem inviabilizar o restante do elenco */
function slotCeiling(i) {
  const others = [...draft.slots]; others[i] = null;
  return draftBudget() - spentOf(others) - minCompletion(others, draft.formation, i);
}
function draftFinance() {
  const budget = draftBudget(), spent = spentOf(draft.slots);
  const filled = draft.slots.filter(Boolean).length;
  const reserve = minCompletion(draft.slots, draft.formation);
  return { budget, spent, balance: budget - spent, filled, left: 11 - filled, reserve, free: budget - spent - reserve };
}
function draftClubCount(club, exceptSlot = -1) { return draft.slots.filter((id, i) => id && i !== exceptSlot && PLAYERS[id].club === club).length; }
function draftTargetSlot(p) {
  if (draft.sel != null) return draft.sel;
  const f = FORMATIONS[draft.formation];
  let i = draft.slots.findIndex((id, k) => !id && f[k].role === p.pos);
  if (i < 0) i = draft.slots.findIndex(id => !id);
  return i;
}
const MINC = { key: '', bySlot: {} };
function minCompletionWith(slot, pid) {
  const key = draft.formation + '|' + draft.slots.join(',');
  if (MINC.key !== key) { MINC.key = key; MINC.bySlot = {}; }
  let base = MINC.bySlot[slot];
  if (!base) {
    const used = new Set();
    const slots = [...draft.slots]; slots[slot] = null;
    base = MINC.bySlot[slot] = { total: minCompletion(slots, draft.formation, slot, used), used };
  }
  if (!base.used.has(pid) && isFinite(CLUB_CAP) === false) return base.total;
  const trial = [...draft.slots]; trial[slot] = pid;
  return minCompletion(trial, draft.formation);
}
function draftCanPick(p, slot) {
  if (draft.slots.includes(p.id)) return 'Já escalado';
  if (slot < 0) return 'Time completo';
  if (draftClubCount(p.club, slot) >= CLUB_CAP) return `Máx. ${CLUB_CAP} do clube`;
  const trial = [...draft.slots]; trial[slot] = p.id;
  const spent = spentOf(trial);
  if (spent > draftBudget() + EPS) return 'Sem orçamento';
  if (spent + minCompletionWith(slot, p.id) > draftBudget() + EPS) return 'Não sobra p/ completar';
  return null;
}
function nextEmpty(from) {
  for (let k = 1; k <= 11; k++) { const i = (from + k) % 11; if (!draft.slots[i]) return i; }
  return null;
}

function clubPickerHTML() {
  const d = draft;
  const list = CLUB_LIST.map(c => ({ c, ovr: bestLineup(c.players, 0).profile.base })).sort((a, b) => a.c.name.localeCompare(b.c.name));
  return `<div class="draft">
    <div class="page-head">
      <button class="btn ghost sm" data-act="${d.clubId ? 'draft-pick-cancel' : 'nav'}" data-to="${d.online ? 'oroom' : 'menu'}">← ${d.clubId ? 'Voltar' : 'Menu'}</button>
      <div><h2>Escolha o seu clube</h2><p class="muted">Você assume o nome e o escudo do clube e disputa o Brasileirão com 20 times. O elenco é você quem monta: o time original sai da disputa e os jogadores dele ficam disponíveis no mercado como qualquer outro.</p></div>
    </div>
    <div class="club-pick-grid">${list.map(({ c, ovr }) => `
      <button class="club-pick ${d.clubId === c.id ? 'on' : ''}" data-act="draft-set-club" data-v="${c.id}" style="--c1:${c.c1};--c2:${c.c2}">
        ${crest(c, 64)}<b>${esc(c.name)}</b><small>Elenco real: OVR ${Math.round(ovr)}</small>
      </button>`).join('')}
    </div>
  </div>`;
}
SCREENS.draft = () => {
  if (draft.pickingClub || !draft.clubId) return clubPickerHTML();
  const d = draft, f = FORMATIONS[d.formation];
  const filled = d.slots.filter(Boolean).length;
  const prof = teamProfile(d.slots, d.formation);
  post = renderPool;
  return `<div class="draft">
    <div class="page-head">
      <button class="btn ghost sm" data-act="nav" data-to="${d.online ? 'oroom' : 'menu'}">← ${d.online ? 'Sala' : 'Menu'}</button>
      <div><h2>Monte seu elenco inicial</h2><p class="muted">Toque em uma vaga do campo e escolha o atleta. ${DIFF[d.difficulty].label}. Pode escolher quantos quiser do mesmo clube.</p></div>
    </div>
    <div class="draft-grid">
      <section class="panel">
        <div class="team-name-row">${crest(myClub(), 38)}<div class="tn-info"><small>Seu clube</small><b>${esc(myClub().name)}</b></div><button class="btn ghost sm" data-act="draft-pick-club">Trocar clube</button></div>
        <div class="draft-toolbar">
          <label class="sel-wrap">Formação <select data-change="draft-formation">${Object.keys(FORMATIONS).map(k => `<option ${k === d.formation ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
          <div class="mini-stats"><span>OVR <b>${filled ? Math.round(filled === 11 ? prof.ovr : d.slots.reduce((s, id, i) => s + (id ? effOvr(PLAYERS[id], f[i].role) : 0), 0) / filled) : '–'}</b></span><span title="Química do time (máx. 33)">QUÍM <b>${filled ? prof.chemPts + '/33' : '–'}</b></span><span><b>${filled}</b>/11</span></div>
        </div>
        <div id="budget"></div>
        ${fieldHTML(d.slots, d.formation, { act: 'draft-slot', sel: d.sel })}
        <div class="btn-row">
          <button class="btn ghost sm" data-act="draft-random">🎲 Completar aleatório</button>
          <button class="btn ghost sm" data-act="draft-clear">Limpar</button>
          ${d.sel != null && d.slots[d.sel] ? `<button class="btn ghost sm" data-act="draft-remove">Remover da vaga</button>` : ''}
        </div>
        <button class="btn primary big block" data-act="draft-start" ${filled < 11 ? 'disabled' : ''}>${filled < 11 ? `Escale mais ${11 - filled} atleta${11 - filled > 1 ? 's' : ''}` : d.online ? 'Confirmar elenco (secreto) →' : 'Iniciar torneio →'}</button>
      </section>
      <section class="panel pool">
        <div class="pool-head">
          <div class="pool-title">${d.sel != null ? `Vaga: <b>${f[d.sel].label}</b> <span class="muted">(${POS_NAME[f[d.sel].role]})</span>` : 'Escolha uma vaga no campo'}</div>
          <div class="chips">
            <button class="chip ${d.pos === 'AUTO' ? 'on' : ''}" data-act="draft-pos" data-v="AUTO">Da vaga</button>
            <button class="chip ${d.pos === 'ALL' ? 'on' : ''}" data-act="draft-pos" data-v="ALL">Todos</button>
            ${POS_LIST.map(p => `<button class="chip ${d.pos === p ? 'on' : ''}" data-act="draft-pos" data-v="${p}">${p}</button>`).join('')}
          </div>
          <div class="filters">
            <input type="search" placeholder="Buscar jogador..." value="${esc(d.q)}" data-input="draft-q" aria-label="Buscar jogador">
            ${clubDropdownHTML(d.club, 'draft-club', [['Brasileirão', CLUB_LIST]])}
            ${priceSelectHTML(d.price, 'draft-price')}
            <select data-change="draft-sort" aria-label="Ordenar"><option value="ovr" ${d.sort === 'ovr' ? 'selected' : ''}>Maior overall</option><option value="cost" ${d.sort === 'cost' ? 'selected' : ''}>Menor custo</option><option value="name" ${d.sort === 'name' ? 'selected' : ''}>Nome</option></select>
          </div>
        </div>
        <div id="pool-list" class="pool-list"></div>
      </section>
    </div>
  </div>`;
};
function renderPool() {
  const d = draft; if (!d) return;
  const f = FORMATIONS[d.formation];
  const fin = draftFinance();
  const b = document.getElementById('budget');
  if (b) {
    const pct = v => Math.max(0, Math.min(100, v / fin.budget * 100));
    const ceil = d.sel != null ? slotCeiling(d.sel) : null;
    b.innerHTML = `<div class="finance">
      <div class="fin-grid">
        <div><small>Orçamento inicial</small><b>${fmtMoney(fin.budget)}</b></div>
        <div><small>Total gasto</small><b class="spent">${fmtMoney(fin.spent)}</b></div>
        <div><small>Saldo disponível</small><b class="bal">${fmtMoney(fin.balance)}</b></div>
        <div><small>Contratados</small><b>${fin.filled}<i>/11</i></b></div>
        <div><small>Vagas restantes</small><b>${fin.left}</b></div>
      </div>
      <div class="fin-bar" aria-hidden="true"><i class="s" style="width:${pct(fin.spent)}%"></i><i class="r" style="width:${pct(fin.reserve)}%"></i></div>
      <div class="fin-legend">
        <span><i class="s"></i>Gasto</span>
        <span><i class="r"></i>Reserva mínima p/ completar: <b>${fmtMoney(fin.reserve)}</b></span>
        <span><i class="f"></i>Livre: <b>${fmtMoney(Math.max(0, fin.free))}</b></span>
      </div>
      ${ceil != null && isFinite(ceil) ? `<div class="fin-ceil">💡 Você pode gastar até <b>${fmtMoney(ceil)}</b> na vaga <b>${f[d.sel].label}</b> e ainda completar os 11.</div>` : ''}
      ${fin.free < -EPS ? `<div class="fin-ceil warn">⚠️ Com esta formação o saldo não cobre as vagas restantes. Remova ou troque algum jogador.</div>` : ''}
    </div>`;
  }
  const posF = d.club !== 'ALL' ? null : d.pos === 'AUTO' ? (d.sel != null ? f[d.sel].role : null) : d.pos === 'ALL' ? null : d.pos;
  const q = slug(d.q || '');
  let list = Object.values(PLAYERS).filter(p => !p.foreign && (!posF || p.pos === posF) && (d.club === 'ALL' || p.club === d.club) && priceOk(p, d.price) && (!q || slug(p.name).includes(q) || slug(CLUBS[p.club].name).includes(q)));
  const sorters = { ovr: (a, b) => b.ovr - a.ovr, cost: (a, b) => playerCost(a) - playerCost(b) || b.ovr - a.ovr, name: (a, b) => a.name.localeCompare(b.name) };
  // só aparece quem cabe no saldo (e quem já está no elenco)
  list = list.filter(p => { if (d.slots.includes(p.id)) return true; const w = draftCanPick(p, draftTargetSlot(p)); return w !== 'Sem orçamento' && w !== 'Não sobra p/ completar'; });
  list.sort(sorters[d.sort]);
  const el = document.getElementById('pool-list');
  if (!el) return;
  if (!list.length) { el.innerHTML = '<p class="empty">Nenhum jogador que caiba no seu saldo.</p>'; return; }
  el.innerHTML = lazyRowsHTML('draft', list, p => {
    const slot = draftTargetSlot(p);
    const why = draftCanPick(p, slot);
    const inTeam = d.slots.includes(p.id);
    const role = slot >= 0 && slot != null ? f[slot].role : null;
    const out = role && role !== p.pos;
    return `<button class="prow ${why ? 'dis' : ''} ${inTeam ? 'picked' : ''}" data-act="draft-pick" data-id="${p.id}" ${why ? `title="${why}"` : ''}>
      <span class="prow-ovr ${tier(p.ovr)}">${p.ovr}</span>
      <span class="prow-av">${photo(p)}</span>
      <span class="prow-name"><b>${esc(p.shirt)}</b><small>${crest(CLUBS[p.club], 13)} ${esc(CLUBS[p.club].name)}${p.shirt !== p.name ? ` · ${esc(p.name)}` : ''}</small></span>
      <span class="pos-badge pos-${p.pos}">${p.pos}</span>
      <span class="prow-cost">${fmtMoney(p.value)}${inTeam ? '<small class="ok">✔ No elenco</small>' : why ? `<small>${why}</small>` : out ? `<small class="warn">→ ${effOvr(p, role)} na vaga</small>` : ''}</span>
    </button>`;
  }, [d.formation, d.sel, d.pos, d.club, d.q, d.sort, d.price].join('|'));
}
function draftRandom() {
  const d = draft;
  fillRandom(d);
  d.sel = nextEmpty(-1);
  render();
  if (d.slots.some(x => !x)) toast('Não foi possível completar com o saldo atual. Remova algum jogador caro.');
}
/* Preenche as vagas vazias com sorteio, sempre respeitando o teto de cada vaga
   (o que garante que sobra dinheiro para as vagas seguintes). */
function fillRandom(d) {
  const f = FORMATIONS[d.formation];
  const order = [...Array(11).keys()].filter(i => !d.slots[i]).sort(() => Math.random() - 0.5);
  for (const i of order) {
    const left = d.slots.filter(x => !x).length;
    const ceil = slotCeiling(i);
    const target = (draftBudget() - spentOf(d.slots)) / left;
    const cands = CHEAPEST[f[i].role].filter(p => !d.slots.includes(p.id) && draftClubCount(p.club) < CLUB_CAP && p.value <= ceil + EPS);
    if (!cands.length) continue;
    const near = cands.filter(p => p.value >= target * 0.6 && p.value <= target * 1.4);
    const pool = near.length ? near : cands;
    d.slots[i] = pool[Math.floor(Math.random() * pool.length)].id;
  }
}
function draftStart() {
  const d = draft;
  if (d.online) return onSubmitDraft();
  if (d.slots.some(x => !x)) { toast('Escale os 11 jogadores antes de começar.'); return; }
  if (spentOf(d.slots) > draftBudget() + EPS) { toast('O elenco ultrapassa o orçamento.'); return; }
  if (!d.clubId) { d.pickingClub = true; render(); return; }
  S = {
    v: 3, phase: 'tournament', difficulty: d.difficulty, format: settings.format, teamName: CLUBS[d.clubId].name, clubId: d.clubId,
    formation: d.formation, lineup: [...d.slots], bench: [], initial: [...d.slots],
    acquired: [], lost: [], moved: {}, results: [], round: 0, pendingSteal: null, startOvr: 0,
  };
  S.startOvr = +myProfile().ovr.toFixed(1);
  // 20 equipes: o seu time ocupa a vaga do clube escolhido (que sai da disputa)
  const teams = ['ME', ...rivalClubs().map(c => c.id)];
  S.fixtures = buildFixtures(teams, S.format === 'double');
  S.table = {}; teams.forEach(id => { S.table[id] = { j: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: [] }; });
  S.roundResults = [];
  S.season = +SEASON;
  S.cups = [createCdb(null)]; // Copa do Brasil desde a 1ª temporada
  draft = null;
  save();
  go('hub');
  toast('Elenco registrado! Que comece o Brasileirão.');
}

/* =========================================================================
   BRASILEIRÃO DE PONTOS CORRIDOS
   20 equipes: o seu time ocupa a vaga do clube escolhido. (Jogos salvos antigos
   podem ter 21 equipes; aí cada time folga uma rodada.) Tabela gerada pelo método do
   círculo: a cada rodada uma equipe folga. No turno e returno os mandos
   se invertem.
   ========================================================================= */
function buildFixtures(teams, double) {
  const list = [...teams].sort(() => Math.random() - 0.5);
  if (list.length % 2) list.push('BYE');
  const n = list.length, rounds = [];
  let arr = [...list];
  for (let r = 0; r < n - 1; r++) {
    const games = [];
    for (let i = 0; i < n / 2; i++) {
      const a = arr[i], b = arr[n - 1 - i];
      if (a === 'BYE' || b === 'BYE') continue;
      games.push((r + i) % 2 ? [a, b] : [b, a]);
    }
    rounds.push(games);
    arr = [arr[0], arr[n - 1], ...arr.slice(1, n - 1)];
  }
  if (double) rounds.push(...rounds.map(g => g.map(([h, a]) => [a, h])));
  return rounds;
}
function totalRounds() { return S.fixtures.length; }
function myGame(r = S.round) { const g = (S.fixtures[r] || []).find(x => x[0] === 'ME' || x[1] === 'ME'); return g ? { home: g[0] === 'ME', opp: g[0] === 'ME' ? g[1] : g[0] } : null; }
function myGamesTotal() { return S.fixtures.reduce((s, r) => s + (r.some(g => g.includes('ME')) ? 1 : 0), 0); }
function applyResult(home, away, hg, ag, table = S.table) {
  const H = table[home], A = table[away];
  H.j++; A.j++; H.gf += hg; H.ga += ag; A.gf += ag; A.ga += hg;
  if (hg > ag) { H.w++; H.pts += 3; A.l++; H.form.push('w'); A.form.push('l'); }
  else if (hg < ag) { A.w++; A.pts += 3; H.l++; H.form.push('l'); A.form.push('w'); }
  else { H.d++; A.d++; H.pts++; A.pts++; H.form.push('d'); A.form.push('d'); }
  H.form = H.form.slice(-5); A.form = A.form.slice(-5);
}
function standings() {
  return Object.keys(S.table).map(id => ({ id, ...S.table[id], sg: S.table[id].gf - S.table[id].ga }))
    .sort((a, b) => b.pts - a.pts || b.w - a.w || b.sg - a.sg || b.gf - a.gf || teamName(a.id).localeCompare(teamName(b.id)));
}
function myPosition() { return standings().findIndex(r => r.id === 'ME') + 1; }
function zoneOf(pos, n) {
  if (pos === 1) return { cls: 'z-champ', label: 'Campeão' };
  if (pos <= 4) return { cls: 'z-lib', label: 'Libertadores' };
  if (pos <= 6) return { cls: 'z-pre', label: 'Pré-Libertadores' };
  if (pos <= 12) return { cls: 'z-sula', label: 'Sul-Americana' };
  if (pos > n - 4) return { cls: 'z-reb', label: 'Rebaixamento' };
  return { cls: '', label: '' };
}
/* Simula os jogos da rodada entre clubes (o jogo do usuário é tratado à parte) */
function simulateOtherGames(r) {
  const out = [];
  for (const [h, a] of S.fixtures[r]) {
    if (h === 'ME' || a === 'ME') continue;
    const th = opponentTeam(h), ta = opponentTeam(a);
    const d = th.profile.ovr - ta.profile.ovr;
    const sim = simulateMatch({ lineup: th.lineup, formation: th.formation, boost: aiBoost() + HOME_BOOST, tactic: aiTactic(CLUB_STYLES[h], d, true) },
      { lineup: ta.lineup, formation: ta.formation, boost: aiBoost(), tactic: aiTactic(CLUB_STYLES[a], -d, false) });
    applyResult(h, a, sim.ga, sim.gb);
    addLeagueStats(sim.events, h, a);
    // quem vence também pode roubar um jogador do perdedor (se algum valer a pena)
    const steal = sim.ga > sim.gb ? aiSteal(h, a, r) : sim.gb > sim.ga ? aiSteal(a, h, r) : null;
    out.push([h, a, sim.ga, sim.gb, steal]);
  }
  return out;
}
/* Estatísticas do campeonato (todos os jogos): gols e assistências por jogador.
   "team" guarda por quem o jogador marcou por último (ele pode ter sido roubado no meio do ano). */
function addLeagueStats(events, teamA, teamB, key = 'leagueStats') {
  // suspensões: quem estava suspenso cumpriu neste jogo; quem foi expulso agora fica fora do próximo
  S.susp = S.susp || {};
  S.susp[teamA] = events.filter(e => e.type === 'red' && e.side === 'A').map(e => e.player);
  S.susp[teamB] = events.filter(e => e.type === 'red' && e.side === 'B').map(e => e.player);
  const box = S[key] = S[key] || {};
  for (const e of events) {
    if (e.type !== 'goal') continue;
    const team = e.side === 'A' ? teamA : teamB;
    const add = (id, k) => { if (!id || !PLAYERS[id]) return; const s = box[id] || (box[id] = { g: 0, a: 0, team }); s[k]++; s.team = team; };
    add(e.player, 'g'); add(e.assist, 'a');
  }
}
function leagueLeaders(key, n = 10, statsKey = 'leagueStats') {
  const st = S[statsKey] || {};
  return Object.entries(st).filter(([, s]) => s[key] > 0)
    .sort((x, y) => y[1][key] - x[1][key] || y[1][key === 'g' ? 'a' : 'g'] - x[1][key === 'g' ? 'a' : 'g'] || PLAYERS[y[0]].ovr - PLAYERS[x[0]].ovr)
    .slice(0, n).map(([id, s]) => ({ id, ...s }));
}
function leadersTable(key, title, icon, n = 10, statsKey = 'leagueStats') {
  const list = leagueLeaders(key, n, statsKey);
  const other = key === 'g' ? 'a' : 'g';
  return `<section class="panel leaders"><h3 class="panel-title">${icon} ${title}</h3>
    ${list.length ? `<table class="league compact lead-t"><thead><tr><th>#</th><th class="tl">Jogador</th><th class="tl hide-sm">Time</th><th>${key === 'g' ? 'Gols' : 'Assist.'}</th><th>${key === 'g' ? 'Assist.' : 'Gols'}</th></tr></thead><tbody>
      ${list.map((r, i) => { const p = PLAYERS[r.id]; const pos = i === 0 || list[i - 1][key] !== r[key] ? i + 1 : ''; return `<tr class="${r.team === 'ME' ? 'me' : ''} ${i === 0 ? 'lead1' : ''}">
        <td><span class="pos">${pos}</span></td>
        <td class="tl"><span class="lead-p"><span class="lead-ph">${photo(p)}</span><span><b>${esc(p.shirt)}</b><small>${p.pos} · OVR ${p.ovr}</small></span></span></td>
        <td class="tl hide-sm"><span class="tclub">${crest(teamCrestObj(r.team), 16)}<b>${esc(teamName(r.team))}</b></span></td>
        <td><b class="lead-n">${r[key]}</b></td><td class="muted">${r[other]}</td></tr>`; }).join('')}
    </tbody></table>` : '<p class="empty">Nenhum gol marcado ainda.</p>'}
  </section>`;
}
/* Destaques do fim do campeonato: artilheiro e rei das assistências */
function finalAwards() {
  const g = leagueLeaders('g', 1)[0], a = leagueLeaders('a', 1)[0];
  if (!g && !a) return '';
  const award = (r, label, icon, key, unit) => { if (!r) return ''; const p = PLAYERS[r.id]; return `<div class="award">
    <div class="award-card">${card(p, { cls: 'md', full: true })}</div>
    <div><div class="kicker gold-t">${icon} ${label}</div><h3>${esc(p.name)}</h3>
      <p class="muted">${crest(teamCrestObj(r.team), 18)} ${esc(teamName(r.team))}</p>
      <div class="award-n">${r[key]} <small>${unit}</small></div></div></div>`; };
  return `<section class="panel awards">${award(g, 'Artilheiro do Brasileirão', '👟', 'g', 'gols')}${award(a, 'Rei das assistências', '🎯', 'a', 'assistências')}</section>`;
}
/* Regras de roubo para os clubes da IA:
   - só rouba se o jogador melhorar o time de verdade (ganho mínimo no overall);
   - nunca deixa o perdedor com menos de MIN_SQUAD jogadores. */
const STEAL_MIN_GAIN = 0.12, MIN_SQUAD = 16;
function bestStealFor(winnerPool, candidates) {
  const base = bestLineup(winnerPool, 0).profile.ovr;
  let best = null;
  for (const id of candidates) {
    const gain = bestLineup([...winnerPool, id], 0).profile.ovr - base;
    if (!best || gain > best.gain + 1e-9 || (Math.abs(gain - best.gain) < 1e-9 && PLAYERS[id].ovr > PLAYERS[best.id].ovr)) best = { id, gain };
  }
  return best;
}
function aiSteal(winner, loser, round) {
  const pool = availableOf(loser);
  if (pool.length <= MIN_SQUAD) return null;
  const cands = [...pool].sort((x, y) => PLAYERS[y].ovr - PLAYERS[x].ovr).slice(0, 10);
  const best = bestStealFor(availableOf(winner), cands);
  if (!best || best.gain < STEAL_MIN_GAIN) return { skip: true, to: winner, from: loser };
  S.moved[best.id] = winner;
  const t = { round, id: best.id, to: winner, from: loser };
  (S.aiTransfers = S.aiTransfers || []).push(t);
  return t;
}
/* Rodada em que o seu time folga: só os clubes jogam */
function playBye() {
  if (S.pendingSteal || S.round >= totalRounds() || myGame()) return;
  const games = simulateOtherGames(S.round);
  S.roundResults[S.round] = games;
  S.round++;
  if (S.round >= totalRounds()) finishTournament();
  save(); render();
  toast(`Rodada ${S.round} simulada (seu time folgou).`);
}
/* Quando você perde, o rival leva o jogador que mais fortalece o time dele.
   Em troca, o rival cede o melhor reserva dele na mesma posição. */
function rivalSteals(clubId, round) {
  const best = bestStealFor(availableOf(clubId), owned().filter(Boolean));
  if (!best || best.gain < STEAL_MIN_GAIN) return { skipped: true }; // ninguém do seu elenco interessa: o rival pula o roubo
  const id = best.id;
  const slot = S.lineup.indexOf(id);
  S.bench = S.bench.filter(x => x !== id);
  if (slot >= 0) S.lineup[slot] = null; // sai do seu elenco antes de o rival escolher quem manda em troca
  S.moved[id] = clubId;
  S.acquired = S.acquired.filter(a => a.id !== id);
  // Troca forçada: o rival manda o melhor reserva dele da mesma posição do jogador levado
  const role = PLAYERS[id].pos;
  const theirs = bestLineup(availableOf(clubId), aiBoost()).lineup;
  const reserves = availableOf(clubId).filter(x => !theirs.includes(x) && x !== id);
  const cands = reserves.length ? reserves : availableOf(clubId).filter(x => x !== id);
  const comp = cands.sort((a, b) => (PLAYERS[b].pos === role) - (PLAYERS[a].pos === role) || PLAYERS[b].ovr - PLAYERS[a].ovr)[0] || null;
  if (comp) { S.moved[comp] = 'ME'; S.bench.push(comp); }
  if (slot >= 0) {
    const slotRole = FORMATIONS[S.formation][slot].role;
    const sub = [...S.bench].sort((a, b) => effOvr(PLAYERS[b], slotRole) - effOvr(PLAYERS[a], slotRole))[0];
    S.bench = S.bench.filter(x => x !== sub); S.lineup[slot] = sub;
  }
  S.lost.push({ id, club: clubId, round, comp });
  return { id, comp };
}

/* =========================================================================
   3. MEU TIME (gestão do elenco)
   ========================================================================= */
SCREENS.team = () => {
  const prof = myProfile();
  const sel = UI.sel;
  const f = FORMATIONS[S.formation];
  const bench = [...S.bench].sort((a, b) => PLAYERS[b].ovr - PLAYERS[a].ovr);
  const acquired = new Set(S.acquired.map(a => a.id));
  return `<div class="page-head"><div><h2>Meu Time</h2><p class="muted">Toque em um jogador e depois em outro (titular ou reserva) para trocá-los.</p></div></div>
  <div class="team-grid">
    <section class="panel">
      <div class="draft-toolbar">
        <label class="sel-wrap">Formação <select data-change="team-formation">${Object.keys(FORMATIONS).map(k => `<option ${k === S.formation ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
        <button class="btn ghost sm" data-act="team-auto">✨ Escalar melhores</button>
      </div>
      ${fieldHTML(S.lineup, S.formation, { act: 'team-slot', sel: sel && sel.t === 's' ? sel.i : null, susp: suspOf('ME') })}
      ${suspNoteHTML()}
      <div class="panel-sub"><h3 class="panel-title">Tática padrão</h3>${tacticPicker(prof, null)}<p class="hint">No pré-jogo o olheiro mostra o estilo do rival e qual tática vence a dele.</p></div>
    </section>
    <section class="side-col">
      <div class="panel">
        <h3 class="panel-title">Força da equipe</h3>
        <div class="big-ovr"><span class="${tier(prof.ovr)}">${Math.round(prof.ovr)}</span><small>OVR geral<br>${S.formation}</small></div>
        <div class="sector-grid">
          ${[['ATA', prof.att], ['MEI', prof.mid], ['DEF', prof.def], ['GOL', prof.gk]].map(([l, v]) => `<div><small>${l}</small><b>${Math.round(v)}</b></div>`).join('')}
        </div>
        <div class="chem"><span>Química</span><div class="budget-bar"><i style="width:${prof.chem}%"></i></div><b>${prof.chemPts}/33</b></div>
        ${chemHintHTML(S.lineup, S.formation)}
        <p class="hint">Evolução: início ${S.startOvr.toFixed(0)} → agora ${Math.round(prof.ovr)} (${prof.ovr - S.startOvr >= 0 ? '+' : ''}${(prof.ovr - S.startOvr).toFixed(1)})</p>
      </div>
      <div class="panel">
        <h3 class="panel-title">Reservas <span class="count">${bench.length}/${BENCH_MAX}</span></h3>
        ${bench.length ? `<div class="bench">${bench.map(id => {
          const p = PLAYERS[id]; const i = S.bench.indexOf(id);
          const on = sel && sel.t === 'b' && sel.i === i;
          return `<button class="bench-item ${on ? 'sel' : ''}" data-act="team-bench" data-i="${i}">${card(p, { cls: 'sm' })}${acquired.has(id) ? '<span class="tag-stolen">ROUBADO</span>' : ''}</button>`;
        }).join('')}</div>` : '<p class="empty">Sem reservas ainda. Vença partidas para roubar jogadores!</p>'}
      </div>
    </section>
  </div>`;
};
function teamSwap(a, b) {
  const get = x => x.t === 's' ? S.lineup[x.i] : S.bench[x.i];
  const set = (x, v) => { if (x.t === 's') S.lineup[x.i] = v; else S.bench[x.i] = v; };
  const va = get(a), vb = get(b);
  set(a, vb); set(b, va);
  save();
}

/* =========================================================================
   4. CENTRAL DO TORNEIO
   ========================================================================= */
/* Elenco ATUAL de um clube durante a temporada (muda com os roubos) */
function showClubSquad(id) {
  if (id === 'ME') { go('team'); return; }
  const c = CLUBS[id];
  const pool = availableOf(id);
  const t = bestLineup(pool, aiBoost());
  const reserves = pool.filter(x => !t.lineup.includes(x)).sort((a, b) => PLAYERS[b].ovr - PLAYERS[a].ovr);
  const row = S.table[id] || { pts: 0, j: 0, w: 0, d: 0, l: 0 };
  const pos = standings().findIndex(r => r.id === id) + 1;
  const original = bestLineup(c.players, aiBoost()).profile.ovr;
  // chegadas: jogadores de outros clubes que estão aqui agora; saídas: jogadores originais que foram embora
  const arrived = pool.filter(x => PLAYERS[x].club !== id);
  const left = c.players.filter(x => !pool.includes(x));
  const whereNow = x => owned().includes(x) ? `${esc(S.teamName)} (você)` : CLUBS[currentClub(x)] ? esc(CLUBS[currentClub(x)].name) : '?';
  const mini = (x, note) => `<div class="sq-row"><span class="prow-ovr ${tier(PLAYERS[x].ovr)}">${PLAYERS[x].ovr}</span><span class="prow-av">${photo(PLAYERS[x])}</span><span class="prow-name"><b>${esc(PLAYERS[x].shirt)}</b><small>${note}</small></span><span class="pos-badge pos-${PLAYERS[x].pos}">${PLAYERS[x].pos}</span></div>`;
  modal(`<div class="club-view">
    <div class="cv-head">${crest(c, 56)}<div><h3>${esc(c.name)}</h3>
      <p class="muted">${c.foreign ? `${countryName(c.country)} · disputa só as copas` : `${pos}º lugar · ${row.pts} pts · ${row.w}V ${row.d}E ${row.l}D`} · estilo ${STYLES[CLUB_STYLES[id]].icon} ${STYLES[CLUB_STYLES[id]].name}</p></div>
      <div class="cv-ovr"><span class="ovr-big ${tier(t.profile.ovr)}">${Math.round(t.profile.ovr)}</span><small>${t.profile.ovr >= original ? '▲' : '▼'} ${Math.abs(t.profile.ovr - original).toFixed(1)} desde o início</small></div></div>
    <div class="cv-grid">
      <div><h4 class="pd-h">Time titular · ${t.formation}</h4>${fieldHTML(t.lineup, t.formation, { small: true })}</div>
      <div class="cv-side">
        <h4 class="pd-h">Reservas (${reserves.length})</h4>
        <div class="sq-list">${reserves.map(x => mini(x, esc(PLAYERS[x].club === id ? POS_NAME[PLAYERS[x].pos] : 'Chegou do ' + CLUBS[PLAYERS[x].club].name))).join('') || '<p class="empty">Sem reservas.</p>'}</div>
        ${arrived.length ? `<h4 class="pd-h">🦹 Chegaram por roubo (${arrived.length})</h4><div class="sq-list">${arrived.map(x => mini(x, 'Veio do ' + esc(CLUBS[PLAYERS[x].club].name))).join('')}</div>` : ''}
        ${left.length ? `<h4 class="pd-h">💔 Perdeu na temporada (${left.length})</h4><div class="sq-list">${left.map(x => mini(x, 'Agora no ' + whereNow(x))).join('')}</div>` : ''}
      </div>
    </div>
    <div class="modal-btns"><button class="btn primary" data-act="close">Fechar</button></div>
  </div>`, 'wide club-modal');
}
function standingsTable(compact = false) {
  const st = standings();
  const n = st.length;
  return `<div class="table-wrap"><table class="league ${compact ? 'compact' : ''}">
    <thead><tr><th>#</th><th class="tl">Clube</th><th>P</th><th>J</th><th>V</th><th>E</th><th>D</th><th class="hide-sm">GP</th><th class="hide-sm">GC</th><th>SG</th><th class="hide-sm">Últimos</th></tr></thead>
    <tbody>${st.map((r, i) => {
      const z = zoneOf(i + 1, n);
      return `<tr class="${r.id === 'ME' ? 'me' : ''} ${z.cls} clickable-row" title="${z.label ? z.label + ' · ' : ''}Ver elenco" data-act="club-view" data-id="${r.id}">
        <td><span class="pos">${i + 1}</span></td>
        <td class="tl"><span class="tclub">${crest(teamCrestObj(r.id), 18)}<b>${esc(teamName(r.id))}</b></span></td>
        <td><b>${r.pts}</b></td><td>${r.j}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td>
        <td class="hide-sm">${r.gf}</td><td class="hide-sm">${r.ga}</td><td>${r.sg > 0 ? '+' : ''}${r.sg}</td>
        <td class="hide-sm"><span class="form">${r.form.map(f => `<i class="${f}"></i>`).join('')}</span></td>
      </tr>`;
    }).join('')}</tbody></table>
    <div class="zones"><span><i class="z-lib"></i>Libertadores (1º–4º)</span><span><i class="z-pre"></i>Pré-Libertadores (5º–6º)</span><span><i class="z-sula"></i>Sul-Americana (7º–12º)</span><span><i class="z-reb"></i>Rebaixamento (${n - 3}º–${n}º)</span></div>
    <p class="hint zones-note">Os campeões da Copa do Brasil, da Libertadores e da Sul-Americana também vão para a Libertadores. Se o campeão já estiver no G-6, a vaga extra passa para o próximo da tabela (7º, 8º…), e a Sul-Americana desce junto.</p>
  </div>`;
}
SCREENS.hub = () => {
  const r = record();
  const total = totalRounds();
  const done = S.round >= total;
  const me = myProfile();
  const pos = myPosition();
  let nextCard = '';
  if (S.pendingSteal) {
    const c = CLUBS[S.pendingSteal.club];
    nextCard = `<div class="panel next-card steal-banner">${crest(c, 54)}<div><div class="kicker">Roubo pendente</div><h3>Você venceu o ${esc(c.name)}!</h3><p class="muted">Escolha um jogador do elenco rival antes da próxima rodada.</p></div><button class="btn gold big" data-act="nav" data-to="steal">Roubar jogador →</button></div>`;
  } else if (cupDue()) {
    nextCard = cupNextCard(me);
  } else if (done) {
    nextCard = `<div class="panel next-card">${logo(54)}<div><div class="kicker">Fim do campeonato</div><h3>Brasileirão encerrado</h3><p class="muted">Você terminou em ${pos}º lugar. Veja o resumo final.</p></div><button class="btn primary big" data-act="nav" data-to="final">Ver resultado final →</button></div>`;
  } else {
    const g = myGame();
    if (!g) {
      nextCard = `<div class="panel next-card"><div class="vs">${crest(myClub(), 54)}<div class="vs-mid"><div class="kicker">Rodada ${S.round + 1} de ${total}</div><b>FOLGA</b></div></div>
        <div class="next-info"><h3>Seu time folga nesta rodada</h3><p class="muted">Com 21 equipes, cada time descansa uma vez por turno. Os outros clubes jogam normalmente.</p></div>
        <button class="btn primary big" data-act="bye">Simular rodada →</button></div>`;
    } else {
      const c = CLUBS[g.opp];
      const opp = opponentTeam(g.opp);
      const scout = scoutTactic(g.opp, g.home);
      const pr = winProbs({ ...me, ...bump(me, g.home ? HOME_BOOST : 0) }, { ...opp.profile, ...bump(opp.profile, g.home ? 0 : HOME_BOOST) }, myTactic(), scout);
      nextCard = `<div class="panel next-card hero">
        <div class="hero-vs">${crest(g.home ? myClub() : c, 72)}<b>×</b>${crest(g.home ? c : myClub(), 72)}</div>
        <div class="next-info"><div class="kicker">Próximo jogo · Rodada ${S.round + 1} de ${total}</div>
          <h3>${esc(teamName(g.home ? 'ME' : g.opp))} <span class="muted">×</span> ${esc(teamName(g.home ? g.opp : 'ME'))}</h3>
          <div class="hero-meta">
            <span class="tchip">${g.home ? '🏟️ Em casa' : '✈️ Fora de casa'}</span>
            <span class="tchip">OVR ${Math.round(me.ovr)} × ${Math.round(opp.profile.ovr)}</span>
            <span class="tchip">Vitória ${Math.round(pr.w * 100)}%</span>
            <span class="tchip">Rival: ${STYLES[scout.style].icon} ${STYLES[scout.style].name}</span>
            <span class="tchip">Você: ${STYLES[myTactic().style].icon} ${STYLES[myTactic().style].name}</span>
          </div></div>
        <button class="btn primary big" data-act="nav" data-to="prematch">Pré-jogo →</button>
      </div>`;
    }
  }
  const last = S.round > 0 ? (S.roundResults[S.round - 1] || []) : [];
  const lastMine = S.results.find(m => !m.comp && m.round === S.round - 1);
  const lastList = [...(lastMine ? [[lastMine.home ? 'ME' : lastMine.club, lastMine.home ? lastMine.club : 'ME', lastMine.home ? lastMine.gf : lastMine.ga, lastMine.home ? lastMine.ga : lastMine.gf]] : []), ...last];
  const myFix = [];
  S.fixtures.forEach((games, ri) => { const g = games.find(x => x.includes('ME')); if (g) myFix.push({ ri, home: g[0] === 'ME', opp: g[0] === 'ME' ? g[1] : g[0] }); });
  return `<div class="page-head"><div><h2>Brasileirão ${curSeason()}</h2><p class="muted">${esc(S.teamName)} · ${DIFF[S.difficulty].label} · ${FORMATS[S.format].label}</p></div></div>
  <div class="tiles">
    <div class="tile"><small>Rodada</small><b>${Math.min(S.round, total)}<i>/${total}</i></b></div>
    <div class="tile"><small>Posição</small><b>${pos}º</b></div>
    <div class="tile"><small>Pontos</small><b>${r.pts}</b></div>
    <div class="tile"><small>V · E · D</small><b>${r.w}<i>·</i>${r.d}<i>·</i>${r.l}</b></div>
    <div class="tile"><small>Roubados · Perdidos</small><b>${S.acquired.length}<i>·</i>${S.lost.length}</b></div>
  </div>
  ${nextCard}
  <div class="hub-grid">
    <section class="panel"><h3 class="panel-title">Classificação</h3>${standingsTable()}</section>
    <section class="side-col">
      ${cupMiniPanel()}
      ${lastList.length ? `<div class="panel"><h3 class="panel-title">Resultados da rodada ${S.round}</h3><div class="round-res">${lastList.map(([h, a, hg, ag]) => `<div class="rr ${h === 'ME' || a === 'ME' ? 'me' : ''}"><span class="rr-t">${esc(teamName(h))}</span>${crest(teamCrestObj(h), 16)}<b>${hg} × ${ag}</b>${crest(teamCrestObj(a), 16)}<span class="rr-t r">${esc(teamName(a))}</span></div>`).join('')}</div>
        ${roundMarketHTML(last, lastMine)}</div>` : ''}
      <div class="panel"><h3 class="panel-title">Seus jogos <span class="count">${S.results.filter(m => !m.comp).length}/${myGamesTotal()}</span></h3>
        <div class="sched">${myFix.map(f => {
          const c = CLUBS[f.opp]; const m = S.results.find(x => !x.comp && x.round === f.ri);
          const status = m ? resultClass(m) : f.ri === S.round ? 'next' : 'up';
          const stolen = m && m.stolen ? PLAYERS[m.stolen] : null;
          const lost = m && m.lostPlayer ? PLAYERS[m.lostPlayer] : null;
          return `<div class="sched-row ${status}">
            <span class="sr-n">R${f.ri + 1}</span>${crest(c, 24)}
            <span class="sr-name"><b>${esc(c.name)}</b><small>${f.home ? 'Casa' : 'Fora'}${stolen ? ` · 🦹 ${esc(stolen.shirt)}` : ''}${lost ? ` · 💔 ${esc(lost.shirt)}` : ''}</small></span>
            ${m ? `<span class="sr-score">${m.gf} - ${m.ga}</span><span class="res-badge ${status}">${resultLabel(m)}</span>` : f.ri === S.round ? '<span class="res-badge next">PRÓXIMO</span>' : '<span class="res-badge up">—</span>'}
          </div>`;
        }).join('')}</div></div>
    </section>
  </div>`;
};
/* "Mercado da rodada": quem roubou quem (seus jogos e os jogos entre clubes) */
function roundMarketHTML(games, mine) {
  const items = [];
  if (mine && mine.stolen) items.push({ to: 'ME', from: mine.club, id: mine.stolen });
  if (mine && mine.lostPlayer) items.push({ to: mine.club, from: 'ME', id: mine.lostPlayer });
  for (const g of games) if (g[4] && g[4].id) items.push(g[4]);
  const skips = games.filter(g => g[4] && g[4].skip).length + (mine && mine.rivalSkipped ? 1 : 0);
  if (!items.length && !skips) return '';
  return `<h4 class="market-h">🦹 Mercado da rodada</h4>
    <div class="market">${items.map(t => { const p = PLAYERS[t.id]; return `<div class="mk ${t.to === 'ME' || t.from === 'ME' ? 'me' : ''}">
      ${crest(teamCrestObj(t.to), 16)}<span><b>${esc(teamName(t.to))}</b> roubou <b>${esc(p.shirt)}</b> <small>(${p.ovr} · ${p.pos})</small> do ${esc(teamName(t.from))}</span></div>`; }).join('')}
    ${skips ? `<p class="hint">${skips} vencedor${skips > 1 ? 'es' : ''} preferi${skips > 1 ? 'ram' : 'u'} não roubar ninguém (nenhum jogador do rival melhoraria o time).</p>` : ''}</div>`;
}
function bump(p, b) { return { ovr: p.ovr + b, att: p.att + b, mid: p.mid + b, def: p.def + b, gk: p.gk + b }; }

/* =========================================================================
   5. PRÉ-JOGO
   ========================================================================= */
SCREENS.prematch = () => {
  if (S.pendingSteal) { setTimeout(() => go('steal')); return ''; }
  if (S.round >= totalRounds() && !cupDue()) { setTimeout(() => go('final')); return ''; }
  const g = nextFixture();
  if (!g) { setTimeout(() => go('hub')); return ''; }
  const id = g.opp, c = CLUBS[id];
  const me = myProfile(), opp = opponentTeam(id);
  const scout = scoutTactic(id, g.home);
  const pr = winProbs({ ...me, ...bump(me, homeBoosts(g)[0]) }, { ...opp.profile, ...bump(opp.profile, homeBoosts(g)[1]) }, myTactic(), scout);
  const top = [...opp.lineup].sort((a, b) => PLAYERS[b].ovr - PLAYERS[a].ovr).slice(0, 3);
  const threatBest = bestStealFor(availableOf(id), owned().filter(Boolean));
  const threat = threatBest && threatBest.gain >= STEAL_MIN_GAIN ? PLAYERS[threatBest.id] : null;
  return `<div class="prematch">
    <div class="pm-head panel">
      <div class="pm-team">${crest(myClub(), 72)}<h3>${esc(S.teamName)}</h3><span class="ovr-big ${tier(me.ovr)}">${Math.round(me.ovr)}</span><small>${S.formation} · ${g.neutral ? 'Campo neutro' : g.home ? 'Mandante' : 'Visitante'}</small></div>
      <div class="pm-mid"><div class="kicker">${g.comp ? cupBadge(g.comp) + ' ' + esc(g.label) : `Rodada ${S.round + 1}/${totalRounds()}`} · ${g.neutral ? '🏟️ Campo neutro' : g.home ? '🏟️ Em casa' : '✈️ Fora'}</div>${g.firstLeg ? `<div class="ko-note">${esc(firstLegText(g))} · empate no agregado vai para os pênaltis</div>` : g.ko ? '<div class="ko-note">Mata-mata: empate vai para os pênaltis</div>' : ''}<div class="pm-vs">VS</div>
        <div class="probs"><div style="flex:${pr.w}" class="pw">${Math.round(pr.w * 100)}%</div><div style="flex:${pr.d}" class="pd">${Math.round(pr.d * 100)}%</div><div style="flex:${pr.l}" class="pl">${Math.round(pr.l * 100)}%</div></div>
        <div class="probs-leg"><span>Vitória</span><span>Empate</span><span>Derrota</span></div>
        <p class="probs-note">Com a sua tática atual contra o estilo habitual do rival</p></div>
      <div class="pm-team">${crest(c, 72)}<h3>${esc(c.name)}</h3><span class="ovr-big ${tier(opp.profile.ovr)}">${Math.round(opp.profile.ovr)}</span><small>${opp.formation}</small></div>
    </div>
    ${suspNoteHTML()}
    <section class="panel tactic-panel">
      <div class="scout">
        <div class="scout-ic">🔎</div>
        <div><div class="kicker">Relatório do olheiro</div>
          <h3>${esc(c.name)} costuma jogar no ${STYLES[scout.style].icon} ${STYLES[scout.style].name}</h3>
          <p class="muted">Mentalidade esperada: ${MENTALITIES[scout.mentality].icon} ${MENTALITIES[scout.mentality].name}. Atenção: às vezes o técnico muda o plano (cerca de 1 jogo em cada 3).</p>
          <p class="hint">💡 Para vencer o ${STYLES[scout.style].name}, use <b>${STYLES[counterOf(scout.style)].icon} ${STYLES[counterOf(scout.style)].name}</b>.</p></div>
      </div>
      ${tacticPicker(me, scout)}
    </section>
    <div class="pm-grid">
      <section class="panel"><h3 class="panel-title">Comparativo</h3>${statBars(me, opp.profile, ['Você', c.name])}
        <h3 class="panel-title mt">Destaques do rival</h3><div class="stars-row">${top.map(id => card(PLAYERS[id], { cls: 'sm' })).join('')}</div>
        <p class="hint">✅ Vença para roubar qualquer jogador do ${esc(c.name)}.</p>
        ${threat ? `<p class="hint danger-t">⚠️ Se perder, o ${esc(c.name)} deve levar <b>${esc(threat.shirt)}</b> (${threat.ovr}), o jogador seu que mais fortalece o time deles.</p>`
          : `<p class="hint">😌 Mesmo se perder, o ${esc(c.name)} provavelmente não leva ninguém: nenhum jogador seu melhora o time deles.</p>`}</section>
      <section class="panel"><h3 class="panel-title">Escalação do ${esc(c.name)}</h3>${fieldHTML(opp.lineup, opp.formation, { small: true })}</section>
    </div>
    <div class="btn-row center">
      <button class="btn ghost big" data-act="nav" data-to="team">Ajustar meu time</button>
      <button class="btn primary big" data-act="play">⚽ Iniciar partida</button>
    </div>
  </div>`;
};

/* O que o olheiro informa: estilo habitual e mentalidade provável (sem a "surpresa") */
function scoutTactic(clubId, myHome) {
  const diff = opponentTeam(clubId).profile.ovr - myProfile().ovr;
  const d = diff + (!myHome ? 1.5 : -1.5);
  return { style: CLUB_STYLES[clubId] || 'posse', mentality: d > 3 ? 'ofensiva' : d < -3 ? 'defensiva' : 'equilibrada' };
}
function counterOf(style) { return Object.keys(STYLE_BEATS).find(s => STYLE_BEATS[s] === style); }
/* Seletor de tática (usado no pré-jogo e em Meu Time) */
function tacticPicker(prof, vs) {
  const t = myTactic();
  const fitLabel = f => f > 0.35 ? '<span class="fit good">Combina com seu elenco</span>' : f < -0.35 ? '<span class="fit bad">Seu elenco não combina</span>' : '<span class="fit">Encaixe razoável</span>';
  return `<div class="tpick">
    <div class="tpick-group"><h4>Estilo de jogo</h4><div class="style-grid">${Object.entries(STYLES).map(([k, s]) => {
      const e = vs ? styleEdge(k, vs.style) : 0;
      return `<button class="style-btn ${t.style === k ? 'on' : ''}" data-act="set-style" data-v="${k}">
        <span class="sb-top"><span class="sb-ic">${s.icon}</span><b>${s.name}</b>${vs ? `<span class="edge e${e}">${e > 0 ? '✅ Vence o rival' : e < 0 ? '❌ Perde p/ rival' : '➖ Neutro'}</span>` : ''}</span>
        <small>${s.desc}</small>${fitLabel(styleFit(k, prof))}
      </button>`;
    }).join('')}</div></div>
    <div class="tpick-group"><h4>Mentalidade</h4><div class="seg ment">${Object.entries(MENTALITIES).map(([k, m]) => `<button class="${t.mentality === k ? 'on' : ''}" data-act="set-ment" data-v="${k}">${m.icon} ${m.name}</button>`).join('')}</div>
      <p class="hint">${MENTALITIES[t.mentality].desc}</p>
      <p class="hint">Ciclo tático: 🔥 Pressão alta › 🎯 Posse › 🚀 Jogo direto › ⚡ Contra-ataque › 🔥 Pressão alta</p></div>
  </div>`;
}
function playMatch() {
  if (S.pendingSteal) return;
  if (cupDue()) return playCupMatch();
  if (S.round >= totalRounds()) return;
  const g = myGame(); if (!g) return;
  const id = g.opp;
  const opp = opponentTeam(id);
  const myT = { ...myTactic() }, oppT = oppTacticFor(S.round, id, g.home);
  const ml = myMatchLineup();
  const sideA = { lineup: ml.lineup, formation: S.formation, boost: g.home ? HOME_BOOST : 0, tactic: myT };
  const sideB = { lineup: opp.lineup, formation: opp.formation, boost: aiBoost() + (g.home ? 0 : HOME_BOOST), tactic: oppT };
  const sim = simulateMatch(sideA, sideB);
  const m = {
    round: S.round, club: id, home: g.home, gf: sim.ga, ga: sim.gb, added: sim.added, events: sim.events, stats: sim.stats,
    myTactic: myT, oppTactic: oppT, tactic: sim.tactic,
    myOvr: +teamProfile(S.lineup, S.formation).ovr.toFixed(1), oppOvr: +opp.profile.ovr.toFixed(1),
    formation: S.formation, lineup: [...ml.lineup], suspSubs: ml.subs, oppFormation: opp.formation, oppLineup: opp.lineup, stolen: null, lostPlayer: null, compPlayer: null,
  };
  S.results.push(m);
  // o jogo fica "ao vivo" até acabar: dá para trocar a tática no meio. Tabela, roubo e o resto da rodada
  // só entram no fim. Salvo antes da animação: recarregar a página encerra o jogo com o placar salvo (não sorteia de novo).
  S.live = { kind: 'league', idx: S.results.length - 1, A: sideA, B: sideB };
  save();
  go('match', { matchIdx: S.results.length - 1 });
}
function finishLeagueLive(L) {
  const m = S.results[L.idx], id = m.club, g = myGame();
  if (g.home) applyResult('ME', id, m.gf, m.ga); else applyResult(id, 'ME', m.ga, m.gf);
  addLeagueStats(m.events, 'ME', id);
  S.roundResults[S.round] = simulateOtherGames(S.round);
  if (m.gf > m.ga) S.pendingSteal = { club: id, idx: L.idx };
  else if (m.gf < m.ga) { const st = rivalSteals(id, S.round); if (st && st.skipped) m.rivalSkipped = true; else if (st) { m.lostPlayer = st.id; m.compPlayer = st.comp; } }
  S.round++;
  if (!S.pendingSteal && S.round >= totalRounds()) finishTournament();
}
/* Encerra o jogo ao vivo (fim da animação, pular, sair da tela ou recarregar a página) */
function finalizeLive() {
  if (!S || !S.live) return;
  const L = S.live; S.live = null;
  if (L.kind === 'cup') finishCupLive(L); else finishLeagueLive(L);
  save();
}
/* Troca de tática durante o jogo (modo individual): refaz o resto da partida a partir do minuto atual */
function liveChangeTactic(min, t) {
  const L = S.live; if (!L) return false;
  const m = S.results[L.idx];
  L.A.tactic = { ...t };
  const r = resimulateFrom(m, L.A, L.B, min, 'A', t);
  Object.assign(m, { gf: r.ga, ga: r.gb, events: r.events, stats: r.stats, tactic: r.tactic, myTactic: { ...t } });
  (m.tacticChanges = m.tacticChanges || []).push({ min, ...t });
  save();
  return true;
}

/* =========================================================================
   6. PARTIDA AO VIVO + RESULTADO
   ========================================================================= */
function evText(e, m) {
  const p = PLAYERS[e.player]; const n = p ? esc(p.name) : '';
  const team = e.side === 'A' ? esc(S.teamName) : esc(CLUBS[m.club].name);
  if (e.type === 'goal') return `<b>GOL! ${n}</b> <span class="muted">(${team})</span>${e.assist && PLAYERS[e.assist] ? `<small>Assistência de ${esc(PLAYERS[e.assist].name)}</small>` : ''}`;
  if (e.type === 'yellow') return `Cartão amarelo para ${n} <span class="muted">(${team})</span>`;
  if (e.type === 'red') return `<b>Expulso!</b> ${n} recebe o vermelho <span class="muted">(${team})</span>`;
  if (e.type === 'tactic') {
    if (e.side === 'N') return `Duelo tático equilibrado: ${STYLES[e.styleA].name} contra ${STYLES[e.styleB].name}. Ninguém leva vantagem no esquema.`;
    const who = e.side === 'A' ? esc(S.teamName) : esc(CLUBS[m.club].name);
    const other = e.side === 'A' ? esc(CLUBS[m.club].name) : esc(S.teamName);
    const lines = {
      pressao: [`A pressão alta do ${who} está sufocando a saída de bola do ${other}!`, `Mais uma bola roubada no campo de ataque pelo ${who}.`],
      posse: [`O ${who} troca passes e o ${other} não consegue ficar com a bola.`, `${other} corre atrás da bola: a posse do ${who} está cansando o rival.`],
      direto: [`As bolas longas do ${who} estão furando o bloco baixo do ${other}.`, `Mais um cruzamento perigoso do ${who} na área do ${other}.`],
      contra: [`O ${who} encontra espaço nas costas da defesa adiantada do ${other}!`, `Contra-ataque em velocidade do ${who}: a linha alta do ${other} está exposta.`],
    }[e.style];
    return `<b>Leitura tática:</b> ${lines[e.late ? 1 : 0]}`;
  }
  if (e.type === 'tacswap') return `<b>Mudança tática!</b> O ${team} passa a jogar no ${STYLES[e.style].icon} ${STYLES[e.style].name} · ${MENTALITIES[e.mentality].icon} ${MENTALITIES[e.mentality].name}`;
  if (e.type === 'chance') {
    const k = e.keeper && PLAYERS[e.keeper] ? esc(PLAYERS[e.keeper].name) : 'o goleiro';
    return { save: `Grande defesa de ${k} após chute de ${n}!`, post: `NA TRAVE! ${n} quase marca para o ${team}.`, wide: `${n} finaliza para fora. Perigo do ${team}!` }[e.kind];
  }
  return '';
}
const evIcon = { goal: '⚽', yellow: '🟨', red: '🟥', chance: '💨', tactic: '📋', tacswap: '🔄' };
function tacticReport(m) {
  if (!m.myTactic || !m.oppTactic) return '';
  const e = m.tactic ? m.tactic.edge : styleEdge(m.myTactic.style, m.oppTactic.style);
  const c = CLUBS[m.club];
  const surprise = m.oppTactic.style !== (CLUB_STYLES[m.club] || m.oppTactic.style);
  const fit = m.tactic ? m.tactic.fitA : 0;
  const verdict = e > 0 ? `<b class="up">Acertou a tática!</b> ${STYLE_WHY[m.myTactic.style].replace(/^./, s => s.toUpperCase())}.`
    : e < 0 ? `<b class="down">Errou a tática.</b> ${STYLE_WHY[m.oppTactic.style].replace(/^./, s => s.toUpperCase())}.`
      : '<b>Duelo tático neutro.</b> Nenhum dos estilos levou vantagem.';
  return `<section class="panel tactic-report">
    <h3 class="panel-title">📋 Análise tática</h3>
    <div class="tr-grid">
      <div><small>Sua tática</small>${tacticChip(m.myTactic)}</div>
      <div class="tr-vs">vs</div>
      <div><small>Tática do ${esc(c.name)}</small>${tacticChip(m.oppTactic)}</div>
    </div>
    <p>${verdict}${surprise ? ` <span class="muted">O ${esc(c.name)} surpreendeu e fugiu do estilo habitual (${STYLES[CLUB_STYLES[m.club]].name}).</span>` : ''}</p>
    <p class="hint">${fit > 0.35 ? '✅ O estilo escolhido combina com o seu elenco.' : fit < -0.35 ? '⚠️ O estilo escolhido não combina com as forças do seu elenco.' : 'O estilo teve encaixe razoável no seu elenco.'}</p>
  </section>`;
}
const fmtMin = m => m > 90 ? `90+${m - 90}'` : `${m}'`;

SCREENS.match = () => {
  const m = S.results[UI.matchIdx], c = CLUBS[m.club];
  const total = 90 + m.added;
  post = () => {
    UI.anim = { min: 0, a: 0, b: 0, ei: 0 };
    matchFeedAdd(`<span class="ev-min">0'</span><span class="ev-ic">📣</span><span>Bola rolando! ${esc(S.teamName)} × ${esc(c.name)}</span>`, 'info');
    matchResume();
  };
  return matchScreenHTML(m, c);
};
function matchFeedAdd(html, cls = '') { const f = document.getElementById('feed'); if (f) f.insertAdjacentHTML('afterbegin', `<li class="ev ${cls}">${html}</li>`); }
function matchResume() { clearTimer(); UI.timer = setInterval(matchStep, SPEED[settings.speed].ms); }
/* Um minuto do jogo ao vivo (modo individual). O estado fica em UI.anim para poder pausar e trocar a tática. */
function matchStep() {
  const m = S.results[UI.matchIdx], st = UI.anim, total = 90 + m.added;
  const $clock = document.getElementById('clock'); if (!$clock) { clearTimer(); return; }
  const $bar = document.getElementById('mbar'), $a = document.getElementById('sa'), $b = document.getElementById('sb'), $flash = document.getElementById('flash');
  const add = matchFeedAdd;
  let { min, a, b, ei } = st;
  {
    {
      min++;
      $clock.textContent = fmtMin(min);
      $bar.style.width = (min / total * 100) + '%';
      while (ei < m.events.length && m.events[ei].min <= min) {
        const e = m.events[ei++];
        if (e.type === 'goal') {
          if (e.side === 'A') a++; else b++;
          $a.textContent = a; $b.textContent = b;
          const el = e.side === 'A' ? $a : $b; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
          $flash.className = 'goal-flash show ' + (e.side === 'A' ? 'mine' : 'theirs');
          $flash.innerHTML = `<span>GOOOL!</span><small>${esc(PLAYERS[e.player].name)}</small>`;
          setTimeout(() => { $flash.className = 'goal-flash'; }, 1300);
        }
        add(`<span class="ev-min">${fmtMin(e.min)}</span><span class="ev-ic">${evIcon[e.type]}</span><span>${evText(e, m)}</span>`, e.type + ' side-' + e.side);
      }
      if (min === 45) add(`<span class="ev-min">45'</span><span class="ev-ic">⏸️</span><span>Fim do primeiro tempo: ${a} × ${b}</span>`, 'info');
      if (min === 90) add(`<span class="ev-min">90'</span><span class="ev-ic">⏱️</span><span>Acréscimo de ${m.added} minutos</span>`, 'info');
      if (min >= total) {
        clearTimer();
        const tb = document.getElementById('live-tac'); if (tb) tb.remove();
        add(`<span class="ev-min">FIM</span><span class="ev-ic">🏁</span><span>Apita o árbitro! ${a} × ${b}</span>`, 'info');
        setTimeout(() => { if (UI.screen === 'match') goAfterMatch(); }, 1400);
      }
    }
  }
  Object.assign(st, { min, a, b, ei });
}
/* Janela de troca de tática: o jogo pausa enquanto ela está aberta */
function liveTacticModal() {
  const m = S.results[UI.matchIdx]; if (!S.live || S.live.idx !== UI.matchIdx || !UI.anim || UI.anim.min >= 90 + m.added) return;
  clearTimer();
  UI.liveT = UI.liveT || { ...S.live.A.tactic };
  const t = UI.liveT, opp = S.live.B.tactic;
  modal(`<div class="live-tac"><h3>📋 Mudar a tática · ${fmtMin(UI.anim.min)}</h3>
    <p class="muted">O jogo está pausado. O que já aconteceu fica; o resto do jogo é jogado com a tática nova.${opp ? ` O rival está no ${STYLES[opp.style].icon} ${STYLES[opp.style].name}.` : ''}</p>
    <div class="tpick-group"><h4>Estilo de jogo</h4><div class="lt-styles">${Object.entries(STYLES).map(([k, s]) => { const e = opp ? styleEdge(k, opp.style) : 0; return `<button class="lt-btn ${t.style === k ? 'on' : ''}" data-act="lt-style" data-v="${k}">${s.icon} ${s.name}${opp ? `<small class="edge e${e}">${e > 0 ? '✅ vence o rival' : e < 0 ? '❌ perde p/ rival' : '➖ neutro'}</small>` : ''}</button>`; }).join('')}</div></div>
    <div class="tpick-group"><h4>Mentalidade</h4><div class="seg ment">${Object.entries(MENTALITIES).map(([k, x]) => `<button class="${t.mentality === k ? 'on' : ''}" data-act="lt-ment" data-v="${k}">${x.icon} ${x.name}</button>`).join('')}</div></div>
    <div class="modal-btns"><button class="btn ghost" data-act="lt-cancel">Voltar ao jogo</button><button class="btn primary" data-act="lt-apply">Confirmar troca</button></div></div>`, 'wide');
}
function matchScreenHTML(m, c) {
  const canTac = S.live && S.live.idx === UI.matchIdx;
  return `<div class="match">
    <div class="scoreboard panel">
      <div class="sb-team">${crest(myClub(), 64)}<span>${esc(S.teamName)}</span></div>
      <div class="sb-center"><div class="sb-score"><span id="sa">0</span><i>:</i><span id="sb">0</span></div><div class="sb-clock"><span class="live-dot"></span><span id="clock">0'</span></div></div>
      <div class="sb-team">${crest(c, 64)}<span>${esc(c.name)}</span></div>
      <div class="sb-progress"><i id="mbar"></i></div>
    </div>
    <div id="flash" class="goal-flash"></div>
    <div class="btn-row center skip-row">${canTac ? '<button class="btn primary" id="live-tac" data-act="lt-open">📋 Mudar tática</button>' : ''}<button class="btn ghost" data-act="skip">Pular para o resultado ⏭</button></div>
    <div class="panel feed-panel"><ul id="feed" class="feed"></ul></div>
  </div>`;
}

/* ---------- PÊNALTIS (copas): escolher os cobradores e ver a disputa ---------- */
/* depois do apito final: precisa de pênaltis? vai para a tela de cobradores; senão, resultado */
function goAfterMatch() {
  if (S && S.live && typeof liveNeedsPens === 'function' && liveNeedsPens()) {
    const m = S.results[S.live.idx];
    UI.pen = { takers: (S.penTakers || []).filter(id => m.lineup.includes(id)).slice(0, 5), sh: null, shown: 0 };
    if (UI.pen.takers.length < 5) UI.pen.takers = autoTakers(m.lineup);
    return go('pens');
  }
  go('result');
}
const PEN_KIND = { gol: 'GOL!', defesa: 'DEFENDEU!', fora: 'PRA FORA!', trave: 'NA TRAVE!' };
function penDotsHTML(kicks, side, shown) {
  const mine = kicks.slice(0, shown).filter(k => k.side === side);
  const n = Math.max(5, mine.length);
  return Array.from({ length: n }, (_, i) => `<i class="pd ${mine[i] ? (mine[i].scored ? 'ok' : 'x') : ''}"></i>`).join('');
}
SCREENS.pens = () => {
  const m = S.results[UI.matchIdx], c = CLUBS[m.club], P = UI.pen;
  if (!P || !S.live) { setTimeout(() => go('result')); return ''; }
  const keeper = PLAYERS[keeperOf(m.oppLineup, m.oppFormation)];
  if (!P.sh) {
    const list = m.lineup.filter(id => PLAYERS[id]).sort((a, b) => penSkill(PLAYERS[b]) - penSkill(PLAYERS[a]));
    return `<div class="pens-screen">
      <div class="panel pens-head"><div class="kicker">${m.gf} × ${m.ga} no tempo normal${m.agg ? '' : ''}</div><h2>🎯 Disputa de pênaltis!</h2>
        <p class="muted">Escolha a ordem dos 5 cobradores (toque para marcar 1º, 2º…). Se precisar de mais, batem os outros titulares, dos melhores para os piores. Goleiro deles: <b>${keeper ? esc(keeper.name) + ' (' + keeper.ovr + ')' : '—'}</b>.</p></div>
      <div class="panel"><div class="pen-list">${list.map(id => { const p = PLAYERS[id], k = P.takers.indexOf(id); const pct = Math.round(penChance(id, keeper && keeper.id) * 100);
        return `<button class="pen-row ${k >= 0 ? 'on' : ''}" data-act="pen-pick" data-id="${id}"><span class="pen-n">${k >= 0 ? k + 1 : ''}</span><span class="prow-av">${photo(p)}</span><span class="prow-name"><b>${esc(p.shirt)}</b><small>${p.pos} · OVR ${p.ovr}</small></span><span class="pen-pct ${pct >= 80 ? 'up' : pct < 70 ? 'down' : ''}">${pct}%<small>chance de gol</small></span></button>`; }).join('')}</div>
        <div class="btn-row center"><button class="btn ghost" data-act="pen-auto">Escolher automático</button><button class="btn primary big" data-act="pen-start" ${P.takers.length === 5 ? '' : 'disabled'}>${P.takers.length === 5 ? 'Começar a disputa ⚽' : `Escolha mais ${5 - P.takers.length}`}</button></div></div>
    </div>`;
  }
  const sh = P.sh, k = sh.kicks.slice(0, P.shown);
  const a = k.filter(x => x.side === 'A' && x.scored).length, b = k.filter(x => x.side === 'B' && x.scored).length, done = P.shown >= sh.kicks.length;
  const last = k[k.length - 1];
  return `<div class="pens-screen">
    <div class="scoreboard panel pens-sb">
      <div class="sb-team">${crest(myClub(), 56)}<span>${esc(S.teamName)}</span><div class="pen-dots">${penDotsHTML(sh.kicks, 'A', P.shown)}</div></div>
      <div class="sb-center"><div class="sb-score"><span>${a}</span><i>:</i><span>${b}</span></div><div class="sb-clock">${done ? (sh.winner === 'A' ? '🎉 VOCÊ AVANÇA!' : '😢 ELIMINADO') : 'Pênaltis'}</div></div>
      <div class="sb-team">${crest(c, 56)}<span>${esc(c.name)}</span><div class="pen-dots">${penDotsHTML(sh.kicks, 'B', P.shown)}</div></div>
    </div>
    ${last ? `<div class="panel pen-kick ${last.scored ? 'ok' : 'x'}" id="pen-kick"><span class="pk-who">${last.side === 'A' ? '⚽' : '🧤'} ${esc(PLAYERS[last.taker].name)} <small>(${esc(last.side === 'A' ? S.teamName : c.name)})</small></span><b>${PEN_KIND[last.kind]}</b>${!last.scored && last.kind === 'defesa' ? `<small>${esc(PLAYERS[last.keeper].name)} pegou!</small>` : ''}</div>` : '<div class="panel pen-kick"><span class="pk-who">Os jogadores se preparam…</span></div>'}
    <div class="panel"><ul class="feed compact">${k.map((x, i) => `<li class="ev ${x.scored ? 'goal' : 'chance'} side-${x.side}"><span class="ev-min">${i + 1}</span><span class="ev-ic">${x.scored ? '⚽' : '❌'}</span><span>${esc(PLAYERS[x.taker].name)} <span class="muted">(${esc(x.side === 'A' ? S.teamName : c.name)})</span> · ${PEN_KIND[x.kind]}</span></li>`).reverse().join('')}</ul></div>
    <div class="btn-row center">${done ? '<button class="btn primary big" data-act="pen-done">Ver resultado →</button>' : '<button class="btn ghost" data-act="pen-skip">Pular a disputa ⏭</button>'}</div>
  </div>`;
};
function startShootout() {
  const P = UI.pen, m = S.results[S.live.idx]; if (!P || P.takers.length < 5) return;
  S.penTakers = [...P.takers]; // lembra para a próxima disputa
  P.sh = shootout({ lineup: m.lineup, formation: m.formation, takers: P.takers }, { lineup: m.oppLineup, formation: m.oppFormation });
  m.shootout = P.sh; save(); // salvo antes de mostrar: recarregar não refaz a disputa
  P.shown = 0; render();
  clearTimer();
  UI.timer = setInterval(() => {
    if (UI.screen !== 'pens' || !UI.pen) { clearTimer(); return; }
    P.shown++; render();
    if (P.shown >= P.sh.kicks.length) clearTimer();
  }, 1500);
}
function shootoutReportHTML(m) {
  const c = CLUBS[m.club], sh = m.shootout;
  return `<section class="panel"><h3 class="panel-title">🎯 Pênaltis · ${sh.a} × ${sh.b}</h3><ul class="feed compact">${sh.kicks.map((x, i) => `<li class="ev ${x.scored ? 'goal' : 'chance'} side-${x.side}"><span class="ev-min">${i + 1}</span><span class="ev-ic">${x.scored ? '⚽' : '❌'}</span><span>${esc(PLAYERS[x.taker].name)} <span class="muted">(${esc(x.side === 'A' ? S.teamName : c.name)})</span> · ${PEN_KIND[x.kind]}</span></li>`).join('')}</ul></section>`;
}

SCREENS.result = () => {
  const m = S.results[UI.matchIdx], c = CLUBS[m.club];
  const goals = side => m.events.filter(e => e.type === 'goal' && e.side === side);
  const win = m.gf > m.ga, draw = m.gf === m.ga;
  const st = m.stats;
  const rows = [['Posse de bola', st.poss, '%'], ['Finalizações', st.shots], ['No alvo', st.onTarget], ['Gols esperados (xG)', st.xg], ['Escanteios', st.corners], ['Precisão de passe', st.passAcc, '%'], ['Faltas', st.fouls], ['Amarelos', st.yellows], ['Vermelhos', st.reds]];
  const canSteal = S.pendingSteal && S.pendingSteal.idx === UI.matchIdx;
  const isLast = UI.matchIdx === S.results.length - 1;
  return `<div class="result ${win ? 'is-win' : draw ? 'is-draw' : 'is-loss'}">
    <div class="res-banner">${win ? 'VITÓRIA!' : draw ? 'EMPATE' : 'DERROTA'}</div>
    <div class="scoreboard panel final">
      <div class="sb-team">${crest(myClub(), 64)}<span>${esc(S.teamName)}</span></div>
      <div class="sb-center"><div class="sb-score"><span>${m.gf}</span><i>:</i><span>${m.ga}</span></div><div class="sb-clock">${m.comp ? cupBadge(m.comp) + ' ' + esc(m.stage) : `Rodada ${m.round + 1}`} · ${m.neutral ? 'Campo neutro' : m.home ? 'Em casa' : 'Fora'} · Encerrado</div>${m.agg ? `<div class="pens">Agregado: <b>${m.agg[0]} × ${m.agg[1]}</b></div>` : ''}${m.pens ? `<div class="pens">Pênaltis: <b>${m.pens[0]} × ${m.pens[1]}</b> · ${m.pens[0] > m.pens[1] ? 'você avança!' : 'eliminado'}</div>` : ''}</div>
      <div class="sb-team">${crest(c, 64)}<span>${esc(c.name)}</span></div>
      <div class="scorers"><ul>${goals('A').map(e => `<li>⚽ ${esc(shortName(PLAYERS[e.player].name))} ${fmtMin(e.min)}</li>`).join('')}</ul><ul class="r">${goals('B').map(e => `<li>${esc(shortName(PLAYERS[e.player].name))} ${fmtMin(e.min)} ⚽</li>`).join('')}</ul></div>
    </div>
    <div class="consequence panel ${win ? 'win' : ''}">
      ${m.comp && m.cupNote ? `<div class="cup-note">${cupBadge(m.comp)} ${m.cupNote}</div>` : ''}
      ${win ? `<div class="cq-ic">🦹</div><div><h3>Direito de roubo conquistado!</h3><p>${m.comp ? 'Vitória na copa:' : 'Você ganhou 3 pontos e'} pode levar <b>qualquer jogador</b> do ${esc(c.name)} para o seu elenco.</p></div>`
      : draw ? `<div class="cq-ic">${m.pens ? '🎯' : '🤝'}</div><div><h3>${m.pens ? (m.pens[0] > m.pens[1] ? 'Classificado nos pênaltis!' : 'Eliminado nos pênaltis') : m.comp ? 'Empate' : '+1 ponto'}</h3><p>${m.pens ? 'Decisão por pênaltis não dá direito a roubo para nenhum dos lados.' : 'Empates não dão direito a roubar jogadores. Siga para o próximo desafio.'}</p></div>`
        : m.rivalSkipped ? `<div class="cq-ic">😮‍💨</div><div><h3>Sem pontos, mas ninguém foi roubado</h3><p>O ${esc(c.name)} venceu, olhou o seu elenco e decidiu não levar ninguém: nenhum jogador seu melhoraria o time deles.</p></div>`
        : m.lostPlayer ? `<div class="cq-ic">💔</div><div><h3>O ${esc(c.name)} roubou ${esc(PLAYERS[m.lostPlayer].shirt)}!</h3><p>Na derrota, o rival leva o jogador do seu elenco que mais fortalece o time dele.${m.compPlayer ? ` Em troca, o ${esc(c.name)} mandou o reserva <b>${esc(PLAYERS[m.compPlayer].shirt)}</b> (${PLAYERS[m.compPlayer].ovr}, ${PLAYERS[m.compPlayer].pos}).` : ''} Sua escalação foi ajustada automaticamente; confira em Meu Time.</p></div>
            <div class="lost-card">${card(PLAYERS[m.lostPlayer], { cls: 'sm' })}</div>`
          : `<div class="cq-ic">😤</div><div><h3>Sem pontos e sem roubo</h3><p>O ${esc(c.name)} levou a melhor. Ajuste o time e volte mais forte.</p></div>`}
    </div>
    ${isLast && !m.comp ? `<div class="panel round-pos">📊 ${myPosition()}º lugar na classificação · ${record().pts} pontos</div>` : ''}
    ${m.shootout ? shootoutReportHTML(m) : ''}
    ${tacticReport(m)}
    <div class="res-grid">
      <section class="panel"><h3 class="panel-title">Estatísticas</h3>
        <div class="stats">${rows.map(([l, v, u]) => {
          const t = (v[0] + v[1]) || 1;
          return `<div class="st-row"><b>${v[0]}${u || ''}</b><div class="st-mid"><span>${l}</span><div class="st-bar"><i class="a" style="width:${v[0] / t * 100}%"></i><i class="b" style="width:${v[1] / t * 100}%"></i></div></div><b>${v[1]}${u || ''}</b></div>`;
        }).join('')}</div></section>
      <section class="panel"><h3 class="panel-title">Lance a lance</h3>
        <ul class="feed compact">${m.events.filter(e => e.type !== 'chance').map(e => `<li class="ev ${e.type} side-${e.side}"><span class="ev-min">${fmtMin(e.min)}</span><span class="ev-ic">${evIcon[e.type]}</span><span>${evText(e, m)}</span></li>`).join('') || '<li class="ev info"><span>Partida sem gols nem cartões.</span></li>'}</ul></section>
    </div>
    <div class="btn-row center">
      ${canSteal ? `<button class="btn gold big pulse" data-act="nav" data-to="steal">🦹 Roubar um jogador do ${esc(c.name)}</button>`
      : isLast && S.phase === 'done' ? `<button class="btn primary big" data-act="nav" data-to="final">Ver resultado final →</button>`
        : `<button class="btn primary big" data-act="nav" data-to="hub">Continuar →</button>`}
    </div>
  </div>`;
};

/* =========================================================================
   7. ROUBO DE JOGADOR
   ========================================================================= */
SCREENS.steal = () => {
  if (!S.pendingSteal) { setTimeout(() => go('hub')); return ''; }
  const c = CLUBS[S.pendingSteal.club];
  let list = availableOf(c.id).map(id => PLAYERS[id]).sort((a, b) => b.ovr - a.ovr);
  if (UI.stealPos !== 'ALL') list = list.filter(p => p.pos === UI.stealPos);
  return `<div class="steal">
    <div class="steal-head panel">${crest(c, 64)}<div><div class="kicker gold-t">Mercado do vencedor</div><h2>Roube um craque do ${esc(c.name)}</h2><p class="muted">Escolha qualquer atleta. Sem restrição de posição ou overall — apenas um por vitória.${owned().filter(Boolean).length >= 11 + BENCH_MAX ? ` <b>Seu elenco está cheio (${BENCH_MAX} reservas):</b> ao roubar, você escolhe quem sai para o ${esc(c.name)}.` : ` Reservas: ${S.bench.length}/${BENCH_MAX}.`}</p></div></div>
    <div class="chips center">
      <button class="chip ${UI.stealPos === 'ALL' ? 'on' : ''}" data-act="steal-pos" data-v="ALL">Todos</button>
      ${POS_LIST.map(p => `<button class="chip ${UI.stealPos === p ? 'on' : ''}" data-act="steal-pos" data-v="${p}" title="${POS_NAME[p]}">${p}</button>`).join('')}
    </div>
    <div class="card-grid">${list.map((p, i) => `<button class="card-btn" style="animation-delay:${i * 35}ms" data-act="steal-pick" data-id="${p.id}">${card(p, { cls: 'md', full: true })}</button>`).join('') || '<p class="empty">Nenhum jogador nessa posição.</p>'}</div>
    <div class="btn-row center"><button class="btn ghost sm" data-act="steal-skip-ask">Abrir mão do roubo</button></div>
  </div>`;
};
function bestPlacements(id) {
  const cur = myProfile().ovr;
  return FORMATIONS[S.formation].map((s, i) => {
    const lineup = [...S.lineup]; lineup[i] = id;
    return { i, s, out: S.lineup[i], gain: teamProfile(lineup, S.formation).ovr - cur };
  }).sort((a, b) => b.gain - a.gain);
}
function stealPick(id) {
  const p = PLAYERS[id];
  const best = bestPlacements(id)[0];
  modal(`<div class="steal-confirm">${card(p, { cls: 'lg', full: true })}
    <div><h3>Roubar ${esc(p.name)}?</h3>
    <p class="muted">${POS_NAME[p.pos]} · Overall ${p.ovr} · ${esc(CLUBS[p.club].name)}</p>
    <p>${best.gain > 0.05 ? `Melhor encaixe: no lugar de <b>${esc(PLAYERS[best.out].name)}</b> (${best.s.label}), seu overall sobe <b class="up">+${best.gain.toFixed(1)}</b>.` : 'Ele não melhora seus titulares atuais, mas pode reforçar o banco.'}</p>
    <div class="modal-btns"><button class="btn ghost" data-act="close">Voltar</button><button class="btn gold" data-act="steal-confirm" data-id="${id}">🦹 Roubar!</button></div></div>
  </div>`, 'wide');
}
/* Elenco cheio (11 titulares + BENCH_MAX reservas): para roubar, alguém precisa sair.
   Usado no individual e no online. ids = elenco atual; titulares primeiro. */
function releasePickerHTML(p, lineup, bench, act, data, destName) {
  const row = (x, starter) => { const q = PLAYERS[x]; return `<button class="place rel" data-act="${act}" ${data} data-out="${x}"><span class="pos-badge pos-${q.pos}">${q.pos}</span><span><b>${esc(q.shirt)}</b> <small>OVR ${q.ovr} · ${starter ? 'titular' : 'reserva'}</small></span><span class="muted">sai →</span></button>`; };
  return `<div class="steal-confirm release">${card(p, { cls: 'lg', full: true })}<div>
    <h3>Elenco cheio!</h3>
    <p class="muted">O limite é de 11 titulares + ${BENCH_MAX} reservas. Para trazer <b>${esc(p.shirt)}</b>, escolha quem sai do seu elenco: ele vai para ${esc(destName)}.${''} Se sair um titular, ${esc(p.shirt)} entra no lugar dele.</p>
    <div class="place-list">${[...bench].sort((a, b) => PLAYERS[a].ovr - PLAYERS[b].ovr).map(x => row(x, false)).join('')}${lineup.filter(Boolean).map(x => row(x, true)).join('')}</div>
    <div class="modal-btns"><button class="btn ghost" data-act="close">Voltar</button></div></div></div>`;
}
function stealAsk(id) {
  if (!S.pendingSteal) return;
  if (owned().filter(Boolean).length >= 11 + BENCH_MAX) {
    modal(releasePickerHTML(PLAYERS[id], S.lineup, S.bench, 'steal-release', `data-id="${id}"`, 'o ' + teamName(S.pendingSteal.club)), 'wide');
    return;
  }
  stealConfirm(id);
}
function stealConfirm(id, out = null) {
  if (!S.pendingSteal) return;
  const p = PLAYERS[id];
  const { club, idx } = S.pendingSteal;
  let tookSlot = -1;
  if (out) { // quem sai vai para o clube de onde o craque foi roubado
    tookSlot = S.lineup.indexOf(out);
    S.bench = S.bench.filter(x => x !== out);
    S.moved[out] = club;
    S.acquired = S.acquired.filter(a => a.id !== out);
    (S.released = S.released || []).push({ id: out, club, round: S.results[idx].round, for: id });
    S.results[idx].released = out;
  }
  if (tookSlot >= 0) S.lineup[tookSlot] = id; else S.bench.push(id);
  S.moved[id] = 'ME';
  S.acquired.push({ id, club, round: S.results[idx].round, ovr: p.ovr });
  S.results[idx].stolen = id;
  S.pendingSteal = null;
  if (S.round >= totalRounds()) finishTournament();
  save();
  const opts = bestPlacements(id);
  modal(`<div class="reveal">
    <div class="reveal-rays"></div>
    <div class="kicker gold-t">Craque roubado!</div>
    <div class="reveal-card">${card(p, { cls: 'lg', full: true })}</div>
    <h3>${esc(p.name)} agora é do ${esc(S.teamName)}!</h3>
    ${out ? `<p class="muted">${esc(PLAYERS[out].shirt)} foi para o ${esc(teamName(club))}.${tookSlot >= 0 ? ` ${esc(p.shirt)} entrou no lugar dele no time titular.` : ''}</p>` : ''}
    ${tookSlot >= 0 ? '' : `<p class="muted">Escale-o agora no lugar de um titular ou deixe no banco.</p>`}
    <div class="place-list">${tookSlot >= 0 ? '' : opts.map(o => {
      const q = PLAYERS[o.out];
      return `<button class="place" data-act="steal-place" data-id="${id}" data-i="${o.i}"><span class="pos-badge pos-${o.s.role}">${o.s.label}</span><span>sai <b>${esc(q.name)}</b> <small>(${effOvr(q, o.s.role)} → ${effOvr(p, o.s.role)})</small></span><span class="${o.gain > 0.05 ? 'up' : o.gain < -0.05 ? 'down' : 'muted'}">${o.gain >= 0 ? '+' : ''}${o.gain.toFixed(1)}</span></button>`;
    }).join('')}</div>
    <div class="modal-btns"><button class="btn ${tookSlot >= 0 ? 'primary' : 'ghost'}" data-act="${tookSlot >= 0 ? 'steal-done' : 'steal-bench'}">${tookSlot >= 0 ? 'Bora!' : 'Deixar no banco'}</button></div>
  </div>`, 'wide reveal-modal');
}
function afterSteal() {
  closeModal();
  go(S.phase === 'done' ? 'final' : 'hub');
}

/* =========================================================================
   8. HISTÓRICO
   ========================================================================= */
function evolutionChart() {
  const pts = [{ l: 'Início', v: S.startOvr }, ...S.results.map(m => ({ l: m.comp ? cupShortLabel(m) : 'R' + (m.round + 1), v: m.myOvr }))];
  pts.push({ l: 'Atual', v: +myProfile().ovr.toFixed(1) });
  const W = 640, H = 200, P = 34;
  const vs = pts.map(p => p.v); const lo = Math.floor(Math.min(...vs) - 2), hi = Math.ceil(Math.max(...vs) + 2);
  const x = i => P + (pts.length === 1 ? 0 : i * (W - 2 * P) / (pts.length - 1));
  const y = v => H - P + 6 - (v - lo) / (hi - lo || 1) * (H - 2 * P);
  const line = pts.map((p, i) => `${x(i)},${y(p.v)}`).join(' ');
  const area = `${x(0)},${H - P + 6} ${line} ${x(pts.length - 1)},${H - P + 6}`;
  const grid = [lo, Math.round((lo + hi) / 2), hi].map(v => `<line x1="${P}" x2="${W - P}" y1="${y(v)}" y2="${y(v)}" class="g"/><text x="${P - 8}" y="${y(v) + 4}" text-anchor="end" class="t">${v}</text>`).join('');
  const step = Math.ceil(pts.length / 8);
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Evolução do overall">
    ${grid}<polygon points="${area}" class="area"/><polyline points="${line}" class="ln"/>
    ${pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.v)}" r="${i === pts.length - 1 ? 5 : 3.5}" class="dot ${i === pts.length - 1 ? 'last' : ''}"><title>${p.l}: ${p.v}</title></circle>${i % step === 0 || i === pts.length - 1 ? `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" class="t">${p.l}</text>` : ''}`).join('')}
  </svg>`;
}
/* =========================================================================
   BANCO DE JOGADORES (acessível sem começar um jogo)
   ========================================================================= */
/* Grupos da tela Jogadores: Brasileirão, Libertadores, Sul-Americana e Mundial (só estrangeiros nas copas) */
function dbClubGroups() {
  const withOvr = list => list.map(c => ({ c, ovr: bestLineup(c.players, 0).profile.base })).sort((a, b) => b.ovr - a.ovr);
  const pick = ids => ids.map(id => CLUBS[id]).filter(Boolean);
  return [
    { key: 'BR', icon: '⚽', label: 'Brasileirão Série A', clubs: withOvr(CLUB_LIST) },
    { key: 'LIB', icon: '🏆', label: 'Libertadores', note: 'estrangeiros', clubs: withOvr(pick(LIB_TIER)) },
    { key: 'SULA', icon: '🌎', label: 'Sul-Americana', note: 'estrangeiros', clubs: withOvr(pick(SULA_TIER)) },
    { key: 'MUN', icon: '🌍', label: 'Mundial de Clubes', note: 'México, Ásia, África e Europa', clubs: withOvr(pick([MUN_CONCACAF, ...MUN_CHALLENGERS, ...MUN_EUROPE])) },
  ];
}
function dbGroupIds(key) { const g = dbClubGroups().find(x => x.key === key); return new Set(g ? g.clubs.map(x => x.c.id) : []); }
const DB = { q: '', club: 'ALL', pos: 'ALL', sort: 'ovr', limit: 120 };
SCREENS.players = () => {
  post = renderDbList;
  return `<div class="page-head">
      ${S ? '' : '<button class="btn ghost sm" data-act="nav" data-to="menu">← Menu</button>'}
      <div><h2>Jogadores ${SEASON}</h2><p class="muted">${Object.keys(PLAYERS).length} atletas do Brasileirão, das copas sul-americanas e do Mundial, com overall, posição e valor de mercado. Toque num card para ver detalhes.</p></div>
    </div>
    <button class="club-chip all-chip ${DB.club === 'ALL' ? 'on' : ''}" data-act="db-club" data-v="ALL"><span class="cc-all">★</span><span><b>Todos os jogadores</b><small>${CLUB_LIST.length + FOREIGN_LIST.length} clubes</small></span></button>
    ${dbClubGroups().map(g => `<div class="club-group">
      <button class="cg-head ${DB.club === 'G:' + g.key ? 'on' : ''}" data-act="db-club" data-v="G:${g.key}" title="Ver todos os jogadores deste grupo">${g.icon} <b>${g.label}</b> <small>${g.clubs.length} clubes${g.note ? ' · ' + g.note : ''}</small></button>
      <div class="club-strip">${g.clubs.map(({ c, ovr }) => `<button class="club-chip ${c.foreign ? 'foreign' : ''} ${DB.club === c.id ? 'on' : ''}" data-act="db-club" data-v="${c.id}" title="${c.foreign ? esc(countryName(c.country)) + ' · ' : ''}Overall médio dos 11 titulares">${crest(c, 24)}<span><b>${esc(c.name)}</b><small>${c.foreign ? ((COUNTRY[c.country] || [])[1] || '') + ' ' : ''}OVR ${Math.round(ovr)}</small></span></button>`).join('')}</div>
    </div>`).join('')}
    <section class="panel db-panel">
      <div class="db-filters">
        <input type="search" placeholder="Buscar jogador ou clube..." value="${esc(DB.q)}" data-input="db-q" aria-label="Buscar jogador">
        <div class="chips">
          <button class="chip ${DB.pos === 'ALL' ? 'on' : ''}" data-act="db-pos" data-v="ALL">Todas</button>
          ${POS_LIST.map(p => `<button class="chip ${DB.pos === p ? 'on' : ''}" data-act="db-pos" data-v="${p}" title="${POS_NAME[p]}">${p}</button>`).join('')}
        </div>
        <select data-change="db-sort" aria-label="Ordenar"><option value="ovr" ${DB.sort === 'ovr' ? 'selected' : ''}>Maior overall</option><option value="value" ${DB.sort === 'value' ? 'selected' : ''}>Maior valor (Transfermarkt)</option><option value="cheap" ${DB.sort === 'cheap' ? 'selected' : ''}>Mais barato</option><option value="name" ${DB.sort === 'name' ? 'selected' : ''}>Nome (A–Z)</option></select>
      </div>
      <div id="db-count" class="muted small"></div>
      <div id="db-list" class="card-grid db-grid"></div>
      <div class="btn-row center" id="db-more"></div>
    </section>`;
};
function dbFiltered() {
  const q = slug(DB.q || '');
  const grp = DB.club.startsWith('G:') ? dbGroupIds(DB.club.slice(2)) : null;
  const list = Object.values(PLAYERS).filter(p => (DB.club === 'ALL' || (grp ? grp.has(p.club) : p.club === DB.club)) && (DB.pos === 'ALL' || p.pos === DB.pos) && (!q || slug(p.name).includes(q) || slug(p.shirt).includes(q) || slug(CLUBS[p.club].name).includes(q)));
  const sorters = { ovr: (a, b) => b.ovr - a.ovr || b.value - a.value, value: (a, b) => b.mv - a.mv || b.ovr - a.ovr, cheap: (a, b) => a.value - b.value || b.ovr - a.ovr, name: (a, b) => a.name.localeCompare(b.name) };
  return list.sort(sorters[DB.sort]);
}
function renderDbList() {
  const el = document.getElementById('db-list'); if (!el) return;
  const list = dbFiltered();
  document.getElementById('db-count').textContent = `${list.length} jogador${list.length === 1 ? '' : 'es'}`;
  el.innerHTML = list.slice(0, DB.limit).map(p => `<button class="card-btn" data-act="db-player" data-id="${p.id}">${card(p, { cls: 'md', full: true })}</button>`).join('') || '<p class="empty">Nenhum jogador encontrado.</p>';
  document.getElementById('db-more').innerHTML = list.length > DB.limit ? `<button class="btn ghost" data-act="db-more">Mostrar mais (${list.length - DB.limit} restantes)</button>` : '';
}
function showPlayer(id) {
  const p = PLAYERS[id], c = CLUBS[p.club];
  const rank = dbRank(p);
  const fits = POS_LIST.map(r => ({ r, v: effOvr(p, r) })).sort((a, b) => b.v - a.v);
  modal(`<div class="steal-confirm">${card(p, { cls: 'lg', full: true })}
    <div><h3>${esc(p.name)}</h3>
      <p class="muted">${crest(c, 18)} ${esc(c.name)} · ${POS_NAME[p.pos]}</p>
      <div class="pd-grid">
        <div><small>Overall</small><b>${p.ovr}</b></div>
        <div><small>Preço no jogo</small><b>${fmtMoney(p.value)}</b></div>
        <div><small>Valor (Transfermarkt)</small><b>${p.mv ? fmtMoney(p.mv) : '—'}</b></div>
        <div><small>Ranking geral</small><b>${rank.all}º</b></div>
        <div><small>Na posição</small><b>${rank.pos}º</b></div>
      </div>
      <h4 class="pd-h">Rendimento em cada posição</h4>
      <div class="fit-list">${fits.map(f => `<span class="fit-item ${f.r === p.pos ? 'main' : ''}"><span class="pos-badge pos-${f.r}">${f.r}</span><b>${f.v}</b></span>`).join('')}</div>
      <div class="modal-btns"><button class="btn primary" data-act="close">Fechar</button></div></div>
  </div>`, 'wide');
}
function dbRank(p) {
  const all = Object.values(PLAYERS);
  return { all: all.filter(x => x.ovr > p.ovr).length + 1, pos: all.filter(x => x.pos === p.pos && x.ovr > p.ovr).length + 1 };
}

SCREENS.history = () => {
  const r = record();
  const scorers = {};
  S.results.forEach(m => m.events.forEach(e => { if (e.type === 'goal' && e.side === 'A') scorers[e.player] = (scorers[e.player] || 0) + 1; }));
  const topS = Object.entries(scorers).sort((a, b) => b[1] - a[1]).slice(0, 5);
  return `<div class="page-head"><div><h2>Histórico</h2><p class="muted">${r.j} jogos · ${r.w} vitórias · ${r.d} empates · ${r.l} derrotas · ${r.pts} pontos</p></div></div>
  <div class="hist-grid">
    <section class="panel span2"><h3 class="panel-title">Evolução do overall</h3>${evolutionChart()}</section>
    <section class="panel"><h3 class="panel-title">Jogadores conquistados <span class="count">${S.acquired.length}</span></h3>
      ${S.acquired.length ? `<div class="acq-list">${S.acquired.map(a => { const p = PLAYERS[a.id]; return `<div class="acq">${card(p, { cls: 'mini' })}<div><b>${esc(p.name)}</b><small>Roubado do ${esc(CLUBS[a.club].name)} · Rodada ${a.round + 1}</small><small>${S.lineup.includes(a.id) ? '🟢 Titular' : '🪑 Reserva'}</small></div></div>`; }).join('')}</div>` : '<p class="empty">Nenhum jogador roubado ainda.</p>'}
    </section>
    <section class="panel"><h3 class="panel-title">Jogadores perdidos <span class="count">${S.lost.length}</span></h3>
      ${S.lost.length ? `<div class="acq-list">${S.lost.map(a => { const p = PLAYERS[a.id]; const cp = a.comp && PLAYERS[a.comp]; return `<div class="acq lost">${card(p, { cls: 'mini' })}<div><b>${esc(p.name)}</b><small>Levado pelo ${esc(CLUBS[a.club].name)} · Rodada ${a.round + 1}</small>${cp ? `<small>Em troca chegou ${esc(cp.name)} (${cp.ovr})</small>` : ''}</div></div>`; }).join('')}</div>` : '<p class="empty">Nenhum jogador perdido. Continue sem perder!</p>'}
    </section>
    <div class="span2 leaders-grid">${leadersTable('g', `Artilharia do Brasileirão${S.phase === 'done' ? '' : ' (parcial)'}`, '⚽', 10)}${leadersTable('a', `Líderes de assistência${S.phase === 'done' ? '' : ' (parcial)'}`, '🎯', 10)}</div>
    <section class="panel span2"><h3 class="panel-title">🦹 Roubos entre os clubes <span class="count">${(S.aiTransfers || []).length}</span></h3>
      ${(S.aiTransfers || []).length ? `<div class="market cols">${[...S.aiTransfers].reverse().slice(0, 40).map(t => { const p = PLAYERS[t.id]; return `<div class="mk"><span class="sr-n">R${t.round + 1}</span>${crest(CLUBS[t.to], 16)}<span><b>${esc(CLUBS[t.to].name)}</b> roubou <b>${esc(p.shirt)}</b> <small>(${p.ovr} · ${p.pos})</small> do ${esc(CLUBS[t.from].name)}</span></div>`; }).join('')}</div>${S.aiTransfers.length > 40 ? '<p class="hint">Mostrando os 40 mais recentes.</p>' : ''}` : '<p class="empty">Nenhum roubo entre clubes ainda.</p>'}
    </section>
    <section class="panel"><h3 class="panel-title">Artilharia do time</h3>
      ${topS.length ? `<ol class="top-scorers">${topS.map(([id, n]) => `<li>${crest(CLUBS[PLAYERS[id].club], 16)} <span>${esc(PLAYERS[id].name)}</span><b>${n}</b></li>`).join('')}</ol>` : '<p class="empty">Nenhum gol marcado ainda.</p>'}
    </section>
    <section class="panel span2"><h3 class="panel-title">Partidas</h3>
      ${S.results.length ? `<div class="match-list">${S.results.map((m, i) => {
        const c = CLUBS[m.club]; const st = m.stolen ? PLAYERS[m.stolen] : null;
        return `<button class="ml-row ${m.comp ? 'cup-row' : ''}" data-act="view-result" data-i="${i}"><span class="sr-n">${m.comp ? cupShortLabel(m) : 'R' + (m.round + 1)}</span>${crest(c, 24)}<span class="sr-name"><b>${esc(c.name)}</b><small>${m.home ? 'Casa' : 'Fora'} · ${st ? `🦹 Roubou ${esc(st.name)} (${st.ovr})` : m.lostPlayer ? `💔 Perdeu ${esc(PLAYERS[m.lostPlayer].name)}` : m.gf > m.ga ? 'Vitória (roubo pendente)' : 'Sem roubo'}</small></span><span class="sr-score">${m.gf} - ${m.ga}</span><span class="res-badge ${resultClass(m)}">${resultLabel(m)}</span></button>`;
      }).join('')}</div>` : '<p class="empty">Nenhuma partida disputada.</p>'}
    </section>
  </div>`;
};

/* =========================================================================
   FINAL DO TORNEIO
   ========================================================================= */
function campaignTitle(r) {
  const pos = myPosition(), n = Object.keys(S.table).length;
  if (pos === 1 && r.l === 0) return { t: 'Campeão invicto!', d: `Título do Brasileirão ${curSeason()} sem nenhuma derrota. Campanha lendária!`, ic: '👑' };
  if (pos === 1) return { t: `Campeão Brasileiro ${curSeason()}`, d: 'Seu time terminou em 1º lugar nos pontos corridos!', ic: '🏆' };
  if (pos <= 4) return { t: `${pos}º lugar · Libertadores`, d: 'Vaga direta na fase de grupos da Libertadores.', ic: '🌎' };
  if (pos <= 6) return { t: `${pos}º lugar · Pré-Libertadores`, d: 'Vaga na fase preliminar da Libertadores.', ic: '🌎' };
  if (pos <= 12) return { t: `${pos}º lugar · Sul-Americana`, d: 'Campanha que garante a Copa Sul-Americana.', ic: '🏅' };
  if (pos > n - 4) return { t: `${pos}º lugar · Rebaixado`, d: 'Ano difícil. Monte um novo elenco e tente de novo.', ic: '📉' };
  return { t: `${pos}º lugar · Meio de tabela`, d: 'Campanha regular. Dá para roubar mais craques!', ic: '📊' };
}
function finishTournament() {
  S.phase = 'done';
  const r = record(); const ct = campaignTitle(r); const pos = myPosition();
  const best = store.get(BEST_KEY, null);
  if (!best || pos < best.pos || (pos === best.pos && r.pts > best.pts)) store.set(BEST_KEY, { pos, pts: r.pts, w: r.w, d: r.d, l: r.l, title: ct.t });
}
SCREENS.final = () => {
  if (S.phase !== 'done') { setTimeout(() => go('hub')); return ''; }
  const r = record(); const ct = campaignTitle(r); const prof = myProfile();
  return `<div class="final-screen">
    <div class="final-hero panel"><div class="final-ic">${ct.ic}</div><div class="kicker">Fim do Brasileirão ${curSeason()}</div><h1>${ct.t}</h1><p>${ct.d}</p>
      <div class="tiles">
        <div class="tile"><small>Posição</small><b>${myPosition()}º</b></div>
        <div class="tile"><small>Pontos</small><b>${r.pts}</b></div>
        <div class="tile"><small>V · E · D</small><b>${r.w}<i>·</i>${r.d}<i>·</i>${r.l}</b></div>
        <div class="tile"><small>Gols</small><b>${r.gf}<i>:</i>${r.ga}</b></div>
        <div class="tile"><small>OVR</small><b>${Math.round(S.startOvr)}<i>→</i>${Math.round(prof.ovr)}</b></div>
        <div class="tile"><small>Roubados · Perdidos</small><b>${S.acquired.length}<i>·</i>${S.lost.length}</b></div>
      </div></div>
    <section class="panel"><h3 class="panel-title">Classificação final</h3>${standingsTable()}</section>
    ${finalAwards()}
    <div class="leaders-grid">${leadersTable('g', 'Artilharia do Brasileirão', '⚽', 15)}${leadersTable('a', 'Líderes de assistência', '🎯', 15)}</div>
    <section class="panel"><h3 class="panel-title">Seu elenco final · ${S.formation}</h3>${fieldHTML(S.lineup, S.formation)}</section>
    ${honorsPanel()}
    ${nextSeasonPanel()}
    ${pastSeasonsPanel()}
    <div class="btn-row center"><button class="btn ghost big" data-act="nav" data-to="history">Ver histórico</button><button class="btn ghost big" data-act="new">Novo torneio</button><button class="btn primary big" data-act="next-season-ask">▶ Próxima temporada (${curSeason() + 1})</button></div>
  </div>`;
};

/* =========================================================================
   EVENTOS
   ========================================================================= */
const ACTIONS = {
  'club-dd': (d, el) => {
    const dd = el.closest('.club-dd'), open = !dd.classList.contains('open');
    clubDropdownClose(dd); dd.classList.toggle('open', open); el.setAttribute('aria-expanded', String(open));
    const menu = dd.querySelector('.club-dd-menu'); menu.classList.remove('to-right');
    if (open) { if (menu.getBoundingClientRect().right > window.innerWidth - 8) menu.classList.add('to-right'); const on = menu.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' }); }
  },
  'draft-club': (d, el) => { draft.club = d.v; const dd = el.closest('.club-dd'); if (dd) dd.outerHTML = clubDropdownHTML(d.v, 'draft-club', [['Brasileirão', CLUB_LIST]]); renderPool(); },
  'modal-bg': (d, el, ev) => { if (ev.target === el) closeModalOrResume(); },
  close: () => closeModal(),
  nav: d => go(d.to),
  continue: () => { if (!S) return; go(S.pendingSteal ? 'steal' : S.phase === 'done' ? 'final' : 'hub'); },
  new: () => { if (S && S.phase !== 'done') confirmModal('Iniciar novo torneio?', 'O jogo salvo atual será substituído quando você confirmar o novo elenco.', 'new-go', 'Novo torneio'); else startDraft(); },
  'new-go': () => { closeModal(); startDraft(); },
  settings: () => showSettings(),
  howto: () => showHowto(),
  'set-diff': d => { settings.difficulty = d.v; saveSettings(); showSettings(); },
  'set-speed': d => { settings.speed = d.v; saveSettings(); showSettings(); },
  'reset-ask': () => confirmModal('Apagar jogo salvo?', 'Todo o progresso do torneio atual será perdido. Essa ação não pode ser desfeita.', 'reset-go', 'Apagar'),
  'reset-go': () => { store.del(SAVE_KEY); S = null; go('menu'); toast('Progresso apagado.'); },

  // draft
  'draft-slot': d => { const i = +d.i; draft.sel = draft.sel === i && !draft.slots[i] ? null : i; render(); },
  'draft-remove': () => { if (draft.sel != null) { draft.slots[draft.sel] = null; render(); } },
  'draft-pos': d => { draft.pos = d.v; renderPool(); document.querySelectorAll('[data-act="draft-pos"]').forEach(b => b.classList.toggle('on', b.dataset.v === d.v)); },
  'draft-pick': d => {
    const p = PLAYERS[d.id]; const slot = draftTargetSlot(p);
    const why = draftCanPick(p, slot);
    if (why) {
      const msg = {
        'Sem orçamento': `Saldo insuficiente para ${p.shirt} (${fmtMoney(p.value)}).`,
        'Não sobra p/ completar': `Contratar ${p.shirt} (${fmtMoney(p.value)}) deixaria você sem dinheiro para completar os 11. Teto desta vaga: ${fmtMoney(Math.max(0, slotCeiling(slot)))}.`,
      }[why] || why;
      toast(msg); return;
    }
    draft.slots[slot] = p.id;
    draft.sel = nextEmpty(slot);
    const y = window.scrollY; render(); window.scrollTo(0, y);
  },
  'draft-random': () => draftRandom(),
  'draft-set-club': d => { draft.clubId = d.v; draft.teamName = CLUBS[d.v].name; draft.pickingClub = false; render(); window.scrollTo(0, 0); toast(`Você agora comanda o ${CLUBS[d.v].name}. Monte o seu elenco!`); },
  'draft-pick-club': () => { draft.pickingClub = true; render(); window.scrollTo(0, 0); },
  'draft-pick-cancel': () => { draft.pickingClub = false; render(); },
  'draft-clear': () => { draft.slots = Array(11).fill(null); draft.sel = 0; render(); },
  'draft-start': () => draftStart(),

  // team
  'team-slot': d => {
    const cur = { t: 's', i: +d.i };
    if (!UI.sel) { UI.sel = cur; render(); return; }
    if (UI.sel.t === 's' && UI.sel.i === cur.i) { UI.sel = null; render(); return; }
    teamSwap(UI.sel, cur); UI.sel = null; render();
  },
  'team-bench': d => {
    const cur = { t: 'b', i: +d.i };
    if (!UI.sel || UI.sel.t === 'b') { UI.sel = (UI.sel && UI.sel.i === cur.i) ? null : cur; render(); return; }
    teamSwap(UI.sel, cur); UI.sel = null; render(); toast('Substituição feita!');
  },
  'team-auto': () => {
    const all = owned();
    const lineup = assignLineup(all, S.formation);
    S.lineup = lineup; S.bench = all.filter(id => !lineup.includes(id));
    save(); render(); toast('Melhores jogadores escalados.');
  },

  // match
  play: () => playMatch(),
  skip: () => goAfterMatch(),
  // pênaltis
  'pen-pick': d => { const P = UI.pen; const i = P.takers.indexOf(d.id); if (i >= 0) P.takers.splice(i, 1); else if (P.takers.length < 5) P.takers.push(d.id); render(); },
  'pen-auto': () => { UI.pen.takers = autoTakers(S.results[S.live.idx].lineup); render(); },
  'pen-start': () => startShootout(),
  'pen-skip': () => { const P = UI.pen; if (P && P.sh) { P.shown = P.sh.kicks.length; clearTimer(); render(); } },
  'pen-done': () => go('result'),
  'lt-open': () => { UI.liveT = null; liveTacticModal(); },
  'lt-style': d => { UI.liveT.style = d.v; liveTacticModal(); },
  'lt-ment': d => { UI.liveT.mentality = d.v; liveTacticModal(); },
  'lt-cancel': () => { closeModal(); UI.liveT = null; if (UI.screen === 'match') matchResume(); },
  'lt-apply': () => {
    const t = UI.liveT, cur = S.live && S.live.A.tactic; closeModal(); UI.liveT = null;
    if (t && cur && (t.style !== cur.style || t.mentality !== cur.mentality)) { liveChangeTactic(UI.anim.min, t); toast('Tática alterada! O resto do jogo segue com o novo esquema.'); }
    if (UI.screen === 'match') matchResume();
  },
  'view-result': d => go('result', { matchIdx: +d.i }),

  // steal
  'steal-pos': d => { UI.stealPos = d.v; render(); },
  'steal-pick': d => stealPick(d.id),
  'steal-confirm': d => stealAsk(d.id),
  'steal-release': d => { closeModal(); stealConfirm(d.id, d.out); },
  'steal-place': d => {
    const i = +d.i, id = d.id;
    const out = S.lineup[i];
    S.lineup[i] = id;
    S.bench = S.bench.filter(x => x !== id); S.bench.push(out);
    save(); toast(`${PLAYERS[id].name} entrou no lugar de ${PLAYERS[out].name}!`); afterSteal();
  },
  'steal-bench': () => { toast('Jogador enviado para o banco.'); afterSteal(); },
  'steal-done': () => afterSteal(),
  'steal-skip-ask': () => confirmModal('Abrir mão do roubo?', 'Você não poderá voltar a escolher um jogador deste adversário.', 'steal-skip'),
  'steal-skip': () => { S.pendingSteal = null; if (S.round >= totalRounds()) finishTournament(); save(); afterSteal(); },
  bye: () => playBye(),
  'club-view': d => showClubSquad(d.id),
  'db-club': d => { DB.club = d.v; DB.limit = 120; const y = window.scrollY; render(); window.scrollTo(0, y); },
  'db-pos': d => { DB.pos = d.v; DB.limit = 120; document.querySelectorAll('[data-act="db-pos"]').forEach(b => b.classList.toggle('on', b.dataset.v === d.v)); renderDbList(); },
  'db-more': () => { DB.limit += 120; renderDbList(); },
  'db-player': d => showPlayer(d.id),
  'set-style': d => { myTactic().style = d.v; save(); const y = window.scrollY; render(); window.scrollTo(0, y); },
  'set-ment': d => { myTactic().mentality = d.v; save(); const y = window.scrollY; render(); window.scrollTo(0, y); },
  'set-format': d => { settings.format = d.v; saveSettings(); showSettings(); },
};

document.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const fn = ACTIONS[el.dataset.act];
  if (fn) fn(el.dataset, el, ev);
});
document.addEventListener('input', ev => {
  const k = ev.target.dataset.input;
  if (k === 'draft-q') { draft.q = ev.target.value; renderPool(); }
  if (k === 'db-q') { DB.q = ev.target.value; DB.limit = 120; renderDbList(); }
});
document.addEventListener('change', ev => {
  const k = ev.target.dataset.change, v = ev.target.value;
  if (k === 'draft-formation') {
    const ids = draft.slots.filter(Boolean); draft.formation = v; draft.slots = assignLineup(ids, v); draft.sel = nextEmpty(-1); render();
    if (draftFinance().free < -EPS) toast('Atenção: com esta formação o saldo não cobre as vagas restantes.');
  }
  if (k === 'db-sort') { DB.sort = v; DB.limit = 120; renderDbList(); }
  if (k === 'draft-sort') { draft.sort = v; renderPool(); }
  if (k === 'draft-price') { draft.price = v; renderPool(); }
  if (k === 'team-formation') { S.formation = v; S.lineup = assignLineup(S.lineup, v); UI.sel = null; save(); render(); toast(`Formação alterada para ${v}.`); }
});
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && $modal.innerHTML) closeModalOrResume(); });

render();
// jogo que ficou ao vivo quando a página fechou: encerra com o placar salvo (depois de carregar as copas)
setTimeout(() => { if (S && S.live) { finalizeLive(); if (UI.screen !== 'match') render(); } });
