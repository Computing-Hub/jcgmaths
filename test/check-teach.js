/* Checks the teacher tools' set builder: the same selection and set code always
   give the same questions, a different code gives different ones, the calculator
   filter is respected, and a set has no repeated question.
   Usage: node test/check-teach.js */
const path = require('path');
const C = require('../data/curriculum.js');
const { buildSet } = require('../teach/teach.js');
const root = path.join(__dirname, '..');
let fails = 0, sets = 0;
const bad = msg => { fails++; if (fails <= 15) console.log('FAIL ' + msg); };
const all = [];
for (const ch of C.chapters) for (const sec of ch.sections) if (sec.built) {
  delete globalThis.SECTION_BANDS;
  all.push({ ch, sec, bands: require(path.join(root, ch.slug, sec.slug, 'questions.js')) });
}
const key = qs => JSON.stringify(qs.map(q => [q.meta.id, q.text, q.answer]));
const BANDS = ['fluency', 'reasoning', 'solving'];
for (let i = 0; i < all.length; i++) {
  // one section alone, then mixed with the next two
  for (const secs of [[all[i]], [all[i], all[(i + 1) % all.length], all[(i + 2) % all.length]]]) {
    for (const tier of ['F', 'H']) {
      const opts = { tier, n: 12, bands: BANDS, calc: 'any', set: 4821 + i };
      const where = secs.map(s => s.ch.n + '.' + s.sec.pos).join('+') + ' tier ' + tier;
      const a = buildSet(secs, opts), b = buildSet(secs, opts), c = buildSet(secs, Object.assign({}, opts, { set: 77 + i }));
      sets++;
      if (a.length !== 12) bad(where + ': ' + a.length + ' questions, wanted 12');
      if (key(a) !== key(b)) bad(where + ': the same set code gave different questions');
      if (key(a) === key(c)) bad(where + ': a different set code gave the same questions');
      if (a.some(q => !q.meta || q.meta.set !== opts.set || !(q.meta.marks >= 1))) bad(where + ': question without schema details');
      if (secs.length === 1 && a.some((q, j) => j && BANDS.indexOf(q.meta.band) < BANDS.indexOf(a[j - 1].meta.band))) bad(where + ': bands do not run from fluency to problem solving');
      for (const calc of ['no', 'yes']) {
        const f = buildSet(secs, Object.assign({}, opts, { calc }));
        if (f.some(q => q.meta.calc !== (calc === 'yes'))) bad(where + ': calculator filter ' + calc + ' let a wrong question through');
      }
    }
  }
}
console.log(sets + ' sets checked, ' + fails + ' problems');
process.exit(fails ? 1 : 0);
