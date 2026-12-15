/* Runs every question generator over many seeds for both tiers and checks that
   each question fits the schema (engine/schema.js), the answer is valid, the
   walkthrough ends on that answer, the same seed always gives the same question,
   and it notes generators that keep producing the same few questions.
   Usage: node test/check-questions.js                  every built section
          node test/check-questions.js path/to/questions.js [more.js ...]
   Add --report to list the generators with the least variety and the
   multiple-choice generators that have no hint for a wrong option. */
const path = require('path');
const makeRnd = require('../engine/rnd.js');
const QSchema = require('../engine/schema.js');
const C = require('../data/curriculum.js');
const root = path.join(__dirname, '..');
const SEEDS = 2000, MIN_DISTINCT = 6;
const M = '−';
const fmt = n => (n < 0 ? M : '') + Math.abs(n).toLocaleString('en-GB');
const strip = s => s.replace(/<[^>]+>/g, '');
const args = process.argv.slice(2), report = args.includes('--report');
let targets = args.filter(a => a !== '--report').map(f => ({ file: path.resolve(f) }));
if (!targets.length) {
  for (const ch of C.chapters) for (const sec of ch.sections) if (sec.built) targets.push({ file: path.join(root, ch.slug, sec.slug, 'questions.js'), ch, sec });
}
// find the chapter and section for a file given on the command line
for (const t of targets) if (!t.ch) {
  const parts = path.relative(root, t.file).split(path.sep);
  t.ch = C.chapters.find(c => c.slug === parts[0]) || { n: 0, title: '', strand: '' };
  t.sec = (t.ch.sections || []).find(s => s.slug === parts[1]) || { pos: 0, title: '', grade: null };
}
const snapshot = q => JSON.stringify([q.text, q.kind, q.answer, q.steps, q.choices, q.unit, q.prefix, q.calc, q.tol]);
let fails = 0, total = 0, gens = 0;
const thin = [], unhinted = [];
function fail(where, problem) { fails++; if (fails <= 20) console.log(`FAIL ${where}: ${problem}`); }

for (const t of targets) {
  delete globalThis.SECTION_BANDS;
  const bands = require(t.file), ref = t.ch.n + '.' + t.sec.pos;
  if (!Array.isArray(bands) || bands.length !== 3) { fail(ref, 'a section needs exactly three bands'); continue; }
  for (const band of bands) {
    if (!QSchema.TARIFF[band.id] || !/^AO[123]$/.test(band.ao) || !band.label || !band.gens.length) fail(ref + '/' + band.id, 'band needs id fluency, reasoning or solving, an AO, a label and generators');
    for (const gen of band.gens) {
      gens++;
      const name = QSchema.genName(band, gen);
      for (const tier of ['F', 'H']) {
        const where0 = `${ref}/${band.id}/${name} tier ${tier}`, texts = new Set();
        let choiceQs = 0, choiceNoHint = 0;
        for (let seed = 1; seed <= SEEDS; seed++) {
          total++;
          const where = `${where0} seed ${seed}`;
          let q, problem = null;
          try { q = gen(tier, makeRnd(seed)); } catch (e) { problem = 'threw ' + e.message; }
          if (q) {
            problem = QSchema.validate(q);
            const last = problem ? '' : strip(q.steps[q.steps.length - 1]);
            if (problem) { /* shape is wrong */ }
            else if (/NaN|undefined|Infinity/.test(strip(q.text) + q.steps.map(strip).join(' '))) problem = 'bad value in text';
            else if (/<<i>|<i>i<\/i>>/.test([q.text].concat(q.steps, q.choices || []).join(' '))) problem = 'broken markup';
            else if (q.kind === 'number') {
              if (!Number.isFinite(q.answer)) problem = 'answer not finite';
              else if (!last.includes(fmt(q.answer)) && !last.includes(String(Math.abs(q.answer)))) problem = 'last step lacks answer ' + q.answer + ': ' + last;
              else if (q.hint && typeof q.hint(q.answer + 1) === 'undefined') problem = 'hint returned undefined';
            } else if (q.kind === 'fraction') {
              const g = (a, b) => b ? g(b, a % b) : Math.abs(a);
              if (!Number.isInteger(q.answer.n) || !Number.isInteger(q.answer.d) || q.answer.d <= 0) problem = 'bad fraction answer';
              else if (g(q.answer.n, q.answer.d) !== 1) problem = 'fraction answer not in simplest form ' + q.answer.n + '/' + q.answer.d;
              else if (!last.includes(String(Math.abs(q.answer.n)))) problem = 'last step lacks answer';
            } else if (q.kind === 'choice') {
              const plain = q.choices.map(c => c.replace(/<\/?(i|b|strong|em)>/g, '').replace(/\s+/g, ' ').trim());
              if (!(q.answer >= 0 && q.answer < q.choices.length)) problem = 'answer index out of range';
              else if (new Set(q.choices).size !== q.choices.length) problem = 'duplicate choices';
              else if (new Set(plain).size !== plain.length && plain.every(p => p)) problem = 'two choices read the same: ' + plain.join(' | ');
              else if (q.choices.length < 3) problem = 'fewer than 3 choices';
              else {
                choiceQs++;
                const wrong = q.choices.map((c, i) => i).filter(i => i !== q.answer);
                if (!q.hint || !wrong.some(i => q.hint(i))) choiceNoHint++;
              }
            }
            if (!problem) {
              // the schema must be able to describe the question and show its answer
              const d = QSchema.describe(q, { ch: t.ch, sec: t.sec, band, gen, tier, seed });
              const shown = QSchema.answerHtml(q);
              if (!d.meta.id || !(d.meta.marks >= 1)) problem = 'schema could not describe the question';
              else if (!shown || /NaN|undefined|e[+-]\d/.test(strip(String(shown)))) problem = 'answer does not display cleanly: ' + shown;
              else if (seed <= 40 && snapshot(gen(tier, makeRnd(seed))) !== snapshot(q)) problem = 'same seed gave a different question (is something random outside the seed?)';
              texts.add(q.text + '|' + (q.choices ? q.choices.slice().sort().join('|') + '|' + q.choices[q.answer] : ''));
            }
          }
          if (problem) fail(where, problem);
        }
        // Low variety is reported, not failed: some reasoning questions are deliberately fixed.
        if (texts.size && texts.size < MIN_DISTINCT) thin.push([texts.size, where0]);
        if (choiceQs && choiceNoHint === choiceQs) unhinted.push(where0);
      }
    }
  }
}
if (report) {
  thin.sort((a, b) => a[0] - b[0]);
  console.log(`\nFewer than ${MIN_DISTINCT} different questions in ${SEEDS} seeds:`);
  thin.forEach(x => console.log(`  ${String(x[0]).padStart(3)}  ${x[1]}`));
  console.log(`\nMultiple choice with no targeted hint for any wrong option: ${unhinted.length}`);
  unhinted.slice(0, 60).forEach(x => console.log('  ' + x));
}
if (thin.length && !report) console.log(`Note: ${new Set(thin.map(x => x[1].replace(/ tier .$/, ''))).size} generators give fewer than ${MIN_DISTINCT} different questions. Run with --report to list them.`);
console.log(`${targets.length} sections, ${gens} generators, ${total} questions checked, ${fails} failed`);
process.exit(fails ? 1 : 0);
