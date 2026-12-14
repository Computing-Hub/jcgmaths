/* Visual for 24.1 The sample space for two dice. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  var LINE = 'stroke:#1d2733;stroke-width:2;stroke-linecap:round;stroke-linejoin:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', LILAC = '#e3d9f0', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  function I(s) { return '<i>' + s + '</i>'; }
  function canvas(W, H, label, max) { return E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:' + (max || 26) + 'rem;margin:.6rem auto', role: 'img', 'aria-label': label }); }
  function chips(names, onPick) { var row = el('div', 'chip-row'), list = []; names.forEach(function (nm, i) { var c = el('button', 'chip', nm); c.type = 'button'; c.addEventListener('click', function () { onPick(i); }); list.push(c); row.appendChild(c); }); row.mark = function (k) { list.forEach(function (c, i) { c.setAttribute('aria-pressed', i === k ? 'true' : 'false'); }); }; return row; }
  function simp(n, dd) { var g = Q.gcd(n, dd) || 1; return [n / g, dd / g]; }
  function frh(n, dd) { var s = simp(n, dd); return s[1] === 1 ? String(s[0]) : Q.frac(s[0], s[1]); }
  function frt(n, dd) { var s = simp(n, dd); return s[1] === 1 ? String(s[0]) : s[0] + '/' + s[1]; }
  ready('grid', function (root) {
    var EVENTS = [['Total is 7', function (a, c) { return a + c === 7; }], ['A double', function (a, c) { return a === c; }], ['Total more than 9', function (a, c) { return a + c > 9; }], ['Product is odd', function (a, c) { return a * c % 2 === 1; }], ['At least one 6', function (a, c) { return a === 6 || c === 6; }]], k = 0, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    var row = chips(EVENTS.map(function (e) { return e[0]; }), function (i) { k = i; draw(); });
    root.appendChild(row); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      row.mark(k);
      var u = 38, x0 = 44, y0 = 30, svg = canvas(x0 + 6 * u + 8, y0 + 6 * u + 8, 'A 6 by 6 grid of outcomes', 18), n = 0, prod = k === 3;
      for (var a = 1; a <= 6; a++) { add(svg, 'text', { x: x0 + (a - 0.5) * u, y: 20, style: TXT }, String(a)); add(svg, 'text', { x: 26, y: y0 + (a - 0.5) * u + 4, style: TXT }, String(a));
        for (var c = 1; c <= 6; c++) { var hit = EVENTS[k][1](c, a); if (hit) n++; add(svg, 'rect', { x: x0 + (c - 1) * u, y: y0 + (a - 1) * u, width: u, height: u, style: 'fill:' + (hit ? GOLD : '#fff') + ';stroke:#1d2733;stroke-width:1.2' }); add(svg, 'text', { x: x0 + (c - 0.5) * u, y: y0 + (a - 0.5) * u + 4, style: 'font:' + (hit ? 700 : 500) + ' 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733' }, String(prod ? a * c : a + c)); } }
      add(svg, 'text', { x: 10, y: y0 + 3 * u, style: TXT + ';font-size:10px', transform: 'rotate(-90 10 ' + (y0 + 3 * u) + ')' }, 'second dice');
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = EVENTS[k][0] + ': ' + n + ' of 36 outcomes<br>probability ' + Q.frac(n, 36) + (simp(n, 36)[1] !== 36 ? ' = <strong>' + frh(n, 36) + '</strong>' : '');
      say.textContent = 'The first dice is along the top and the second down the side, so the grid has 6 × 6 = 36 cells: every possible outcome appears exactly once, and all are equally likely. Each cell shows the ' + (prod ? 'product' : 'total') + ' of the two scores. The yellow cells are the outcomes where “' + EVENTS[k][0].toLowerCase() + '” happens. Counting them gives the probability: ' + n + ' out of 36.';
    }
    draw();
  });
})();
