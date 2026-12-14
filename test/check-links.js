/* Checks that every section marked as built in data/curriculum.js has its
   files on disk under the exact folder names the site links to, and that
   chapters with built sections have a chapter page. Usage: node test/check-links.js */
const fs = require('fs'), path = require('path');
const C = require('../data/curriculum.js');
const root = path.join(__dirname, '..');
let fails = 0, built = 0;
const need = p => { if (!fs.existsSync(path.join(root, p))) { fails++; console.log('MISSING ' + p); } };
for (const ch of C.chapters) {
  const done = ch.sections.filter(s => s.built);
  if (done.length) need(ch.slug + '/index.html');
  for (const s of done) {
    built++;
    ['index.html', 'questions.js', 'visual.js'].forEach(f => need(ch.slug + '/' + s.slug + '/' + f));
  }
}
// folders on disk that the curriculum does not know about are probably misnamed
for (const d of fs.readdirSync(root)) {
  if (/^ch\d\d-/.test(d) && !C.chapters.some(c => c.slug === d)) { fails++; console.log('UNKNOWN FOLDER ' + d); }
}
console.log(built + ' built sections checked, ' + fails + ' problems');
process.exit(fails ? 1 : 0);
