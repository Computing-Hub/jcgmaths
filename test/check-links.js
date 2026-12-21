/* Checks that every section marked as built in data/curriculum.js has its
   files on disk under the exact folder names the site links to, and that
   chapters with built sections have a chapter page. Also checks the scripts each
   section page loads. Usage: node test/check-links.js */
const fs = require('fs'), path = require('path');
const C = require('../data/curriculum.js');
const root = path.join(__dirname, '..');
const HELPERS = C.helpers;
let fails = 0, built = 0;
// Every section page must load the shared engine files, and any extra helper its
// questions need must be listed in data/curriculum.js so the teacher tools and Ready? check load it too.
function checkScripts(ch, s) {
  const file = path.join(root, ch.slug, s.slug, 'index.html');
  if (!fs.existsSync(file)) return;
  const srcs = [...fs.readFileSync(file, 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  ['data/curriculum.js', 'engine/rnd.js', 'engine/schema.js', 'engine/engine.js'].forEach(f => {
    if (!srcs.includes('../../' + f)) { fails++; console.log('NO SCRIPT ' + f + ' in ' + ch.slug + '/' + s.slug); }
  });
  const order = ['engine/rnd.js', 'engine/schema.js', 'engine/engine.js'].map(f => srcs.indexOf('../../' + f));
  if (order.every(i => i >= 0) && !(order[0] < order[1] && order[1] < order[2])) { fails++; console.log('SCRIPT ORDER in ' + ch.slug + '/' + s.slug); }
  const extra = srcs.filter(x => !x.includes('/') && x !== 'questions.js' && x !== 'visual.js');
  const listed = HELPERS[ch.n + '.' + s.pos] || [];
  extra.forEach(x => { if (!listed.includes(x)) { fails++; console.log('HELPER ' + x + ' of ' + ch.n + '.' + s.pos + ' is not listed in data/curriculum.js (helpers)'); } });
  listed.forEach(x => need(ch.slug + '/' + s.slug + '/' + x));
}
const need = p => { if (!fs.existsSync(path.join(root, p))) { fails++; console.log('MISSING ' + p); } };
for (const ch of C.chapters) {
  const done = ch.sections.filter(s => s.built);
  if (done.length) need(ch.slug + '/index.html');
  for (const s of done) {
    built++;
    ['index.html', 'questions.js', 'visual.js'].forEach(f => need(ch.slug + '/' + s.slug + '/' + f));
    checkScripts(ch, s);
  }
}
// folders on disk that the curriculum does not know about are probably misnamed
for (const d of fs.readdirSync(root)) {
  if (/^ch\d\d-/.test(d) && !C.chapters.some(c => c.slug === d)) { fails++; console.log('UNKNOWN FOLDER ' + d); }
}
// Corbettmaths links: every key is a built section, every link is a topic page on corbettmaths.com, never a PDF
const CORBETT = require('../data/corbett.js');
let extLinks = 0;
for (const ref of Object.keys(CORBETT)) {
  const [n, pos] = ref.split('.').map(Number), ch = C.chapters.find(c => c.n === n), sec = ch && ch.sections[pos - 1];
  if (!sec || !sec.built) { fails++; console.log('CORBETT key ' + ref + ' is not a built section'); }
  for (const l of CORBETT[ref]) {
    extLinks++;
    if (!Array.isArray(l) || !l[0] || !/^https:\/\/corbettmaths\.com\/[^\s]*\/$/.test(l[1])) { fails++; console.log('CORBETT bad link in ' + ref + ': ' + JSON.stringify(l)); }
  }
}

// Links between sections (data/prereqs.js): every key and link is a real section, no section lists itself,
// no loops, and in each tier a section that lists prerequisites has at least one the student can see.
const P = require('../data/prereqs.js');
const refs = {};
C.chapters.forEach(c => c.sections.forEach(s => { refs[c.n + '.' + s.pos] = { c, s }; }));
const visible = (x, t) => (x.s.tier === 'B' || x.s.tier === t) && (t === 'H' || x.c.f !== null);
let preLinks = 0;
for (const ref of Object.keys(refs)) if (!(ref in P.builds)) { fails++; console.log('PREREQS has no entry for ' + ref); }
for (const [ref, list] of Object.entries(P.builds)) {
  if (!refs[ref]) { fails++; console.log('PREREQS key ' + ref + ' is not a section'); continue; }
  for (const x of list) {
    preLinks++;
    if (!refs[x]) { fails++; console.log('PREREQS ' + ref + ' lists unknown section ' + x); }
    if (x === ref) { fails++; console.log('PREREQS ' + ref + ' lists itself'); }
  }
  for (const t of ['F', 'H']) {
    if (list.length && visible(refs[ref], t) && !list.some(x => refs[x] && visible(refs[x], t))) { fails++; console.log('PREREQS ' + ref + ' has no prerequisite visible in tier ' + t); }
  }
}
(function loops() {
  const state = {};
  const visit = (r, path) => {
    if (state[r] === 2) return;
    if (state[r] === 1) { fails++; console.log('PREREQS loop: ' + path.concat(r).join(' > ')); return; }
    state[r] = 1; (P.builds[r] || []).forEach(x => visit(x, path.concat(r))); state[r] = 2;
  };
  Object.keys(P.builds).forEach(r => visit(r, []));
})();
console.log(built + ' built sections checked, ' + extLinks + ' Corbettmaths links, ' + preLinks + ' section links, ' + fails + ' problems');
process.exit(fails ? 1 : 0);
