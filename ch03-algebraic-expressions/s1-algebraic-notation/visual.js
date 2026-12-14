/* Visual for 3.1 Algebraic notation: one value of n, several expressions, shown as bars. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('notation', function (root) {
    var n = 4, rows = el('div', 'expr-rows'), say = el('p', 'nl-say');
    root.appendChild(E.slider('Value of <i>n</i>', 0, 10, n, function (v) { n = v; draw(); }));
    root.appendChild(rows); root.appendChild(say);
    function draw() {
      var list = [['<i>n</i>', n, n + ''], ['3<i>n</i>', 3 * n, '3 × ' + n], ['<i>n</i> + 3', n + 3, n + ' + 3'], ['<i>n</i>²', n * n, n + ' × ' + n], [Q.frac('<i>n</i>', 2), n / 2, n + ' ÷ 2'], ['2<i>n</i>²', 2 * n * n, '2 × ' + n + ' × ' + n]];
      rows.innerHTML = '';
      var top = Math.max.apply(null, list.map(function (r) { return r[1]; })) || 1;
      list.forEach(function (r) {
        var row = el('div', 'expr-row');
        row.appendChild(el('span', 'expr-name', r[0])); row.appendChild(el('span', 'expr-means', r[2]));
        var track = el('span', 'expr-track'), bar = el('span', 'expr-bar'); bar.style.width = (r[1] / top * 100) + '%'; track.appendChild(bar);
        row.appendChild(track); row.appendChild(el('span', 'expr-val', String(r[1])));
        rows.appendChild(row);
      });
      say.textContent = n === 2 ? 'When n = 2, n² and 2n happen to be equal. Move the slider: for other values they are different, so they are not the same expression.' : '3n means 3 × n, and n² means n × n. Compare 3n with n + 3, and n² with 2n, as n changes.';
    }
    draw();
  });
})();
