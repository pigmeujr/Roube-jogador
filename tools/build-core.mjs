// Gera supabase/functions/_shared/core.js a partir de js/data.js + js/engine.js,
// para que o servidor use exatamente os mesmos jogadores e a mesma simulação do jogo.
// Uso: node tools/build-core.mjs   (rode de novo sempre que mudar data.js ou engine.js)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = readFileSync(join(root, 'js', 'data.js'), 'utf8');
// clubes da Libertadores/Sul-Americana e do Mundial também entram no draft online
const sula = readFileSync(join(root, 'js', 'data-sula.js'), 'utf8');
const mundial = readFileSync(join(root, 'js', 'data-mundial.js'), 'utf8');
const nations = readFileSync(join(root, 'js', 'nations.js'), 'utf8');
const engine = readFileSync(join(root, 'js', 'engine.js'), 'utf8');
const out = `// ARQUIVO GERADO por tools/build-core.mjs — não edite à mão.
${data}
${sula}
${mundial}
${nations}
${engine}
export { SEASON, CLUBS, CLUB_LIST, PLAYERS, POS_LIST, POS_NAME, FORMATIONS, STYLES, MENTALITIES,
  teamProfile, assignLineup, bestLineup, simulateMatch, resimulateFrom, shootout, autoTakers, effOvr, gamePrice, BENCH_MAX, DRAFT_BENCH, draftSeq, draftOpenSlots, draftSlotFor };
`;
const target = join(root, 'supabase', 'functions', '_shared', 'core.js');
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, out, 'utf8');
console.log('core.js gerado:', target, Math.round(out.length / 1024) + ' KB');
