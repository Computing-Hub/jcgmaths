/* Runs every question generator over many seeds for both tiers and checks that
   the answer is valid and the walkthrough ends on that answer.
   Usage: node test/check-questions.js path/to/questions.js [more.js ...] */
const path = require('path');
const makeRnd = require('../engine/rnd.js');
const M = '−';
const fmt = n => (n < 0 ? M : '') + Math.abs(n).toLocaleString('en-GB');
const strip = s => s.replace(/<[^>]+>/g, '');
let files = process.argv.slice(2), fails = 0, total = 0;
for (const file of files) {
  delete globalThis.SECTION_BANDS;
  const bands = require(path.resolve(file));
  for (const band of bands) for (const gen of band.gens) for (const tier of ['F', 'H']) {
    for (let seed = 1; seed <= 2000; seed++) {
      total++;
      let q, problem = null;
      try { q = gen(tier, makeRnd(seed)); } catch (e) { problem = 'threw ' + e.message; }
      if (q) {
        const last = strip(q.steps[q.steps.length - 1]);
        if (!q.text || !q.steps || q.steps.length < 2) problem = 'missing text or steps';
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
          if (!(q.answer >= 0 && q.answer < q.choices.length)) problem = 'answer index out of range';
          else if (new Set(q.choices).size !== q.choices.length) problem = 'duplicate choices';
          else if (q.choices.length < 3) problem = 'fewer than 3 choices';
        } else problem = 'unknown kind';
      }
      if (problem) { fails++; if (fails <= 15) console.log(`FAIL ${band.id}/${gen.name} tier ${tier} seed ${seed}: ${problem}`); }
    }
  }
}
console.log(`${total} questions checked, ${fails} failed`);
process.exit(fails ? 1 : 0);
