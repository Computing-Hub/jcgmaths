/* Visual for 27.2 Simplifying a surd by cutting up a square. */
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
  function sup(b2, e) { return b2 + '<sup>' + String(e).replace('-', '−') + '</sup>'; }
  function group(s) { var p = String(s).split('.'); return p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (p[1] ? '.' + p[1] : ''); }
  var TEALD = '#0f766e', CORAL = '#d2472a';
  function numline(lo, hi) {
    var W = 340, pad = 22, u = (W - 2 * pad) / (hi - lo), y = 34, svg = canvas(W, 66, 'A number line', 30), i;
    function X(v) { return pad + (v - lo) * u; }
    add(svg, 'path', { d: 'M6 ' + y + 'H' + (W - 6), style: 'stroke:#1d2733;stroke-width:1.6;fill:none' });
    for (i = lo; i <= hi; i++) { add(svg, 'path', { d: 'M' + X(i) + ' ' + (y - 5) + 'V' + (y + 5), style: 'stroke:#1d2733;stroke-width:1.2;fill:none' }); if (hi - lo <= 16 || i % 2 === 0) add(svg, 'text', { x: X(i), y: y + 22, style: 'font:10px ui-monospace,monospace;fill:#55606d;text-anchor:middle' }, m(i)); }
    return { svg: svg, X: X, y: y, W: W, lo: lo, hi: hi };
  }
  function clampX(L, v) { return Math.max(10, Math.min(L.W - 10, L.X(v))); }
  function ray(L, v, d) { var end = d > 0 ? L.W - 12 : 12; add(L.svg, 'path', { d: 'M' + clampX(L, v) + ' ' + L.y + 'H' + end, style: 'stroke:' + TEALD + ';stroke-width:4;fill:none' }); add(L.svg, 'path', { d: 'M' + (end + d * 8) + ' ' + L.y + 'l' + (-d * 11) + ' -7v14z', style: 'fill:' + TEALD }); }
  function segm(L, a, b2) { add(L.svg, 'path', { d: 'M' + L.X(a) + ' ' + L.y + 'H' + L.X(b2), style: 'stroke:' + TEALD + ';stroke-width:4;fill:none' }); }
  function ring(L, v, closed) { if (v >= L.lo - 0.4 && v <= L.hi + 0.4) add(L.svg, 'circle', { cx: L.X(v), cy: L.y, r: 6, style: 'fill:' + (closed ? TEALD : '#fff') + ';stroke:' + TEALD + ';stroke-width:2.4' }); }
  var SYMS = ['&lt;', '≤', '&gt;', '≥'], SWORD = ['less than', 'less than or equal to', 'greater than', 'greater than or equal to'];
  function test(k, a, c) { return k === 0 ? a < c : k === 1 ? a <= c : k === 2 ? a > c : a >= c; }
  function sqf(n) { var i; for (i = Math.floor(Math.sqrt(n)); i > 1; i--) if (n % (i * i) === 0) return [i, n / (i * i)]; return [1, n]; }
  ready('simplify', function (root) {
    var n = 72, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Number under the root', 2, 120, n, function (v) { n = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var t = sqf(n), a = t[0], c = t[1], svg = canvas(240, 232, 'A square of area ' + n + ' cut into ' + a * a + ' equal squares', 17), S = 180, x0 = 44, y0 = 30, u = S / a, i;
      add(svg, 'rect', { x: x0, y: y0, width: S, height: S, style: 'fill:' + TEAL + ';stroke:#1d2733;stroke-width:2' });
      if (a > 1) { add(svg, 'rect', { x: x0, y: y0 + S - u, width: u, height: u, style: 'fill:' + GOLD + ';stroke:none' }); for (i = 1; i < a; i++) add(svg, 'path', { d: 'M' + (x0 + i * u) + ' ' + y0 + 'V' + (y0 + S) + 'M' + x0 + ' ' + (y0 + i * u) + 'H' + (x0 + S), style: 'stroke:#1d2733;stroke-width:1;fill:none' }); add(svg, 'rect', { x: x0, y: y0, width: S, height: S, style: 'fill:none;stroke:#1d2733;stroke-width:2' }); }
      add(svg, 'text', { x: x0 + S / 2, y: y0 - 10, style: TXT }, 'side √' + n + '   (area ' + n + ')');
      if (a > 1) { add(svg, 'text', { x: x0 + u / 2, y: y0 + S + 16, style: TXT }, c === 1 ? '1' : '√' + c); if (u >= 26) add(svg, 'text', { x: x0 + u / 2, y: y0 + S - u / 2 + 4, style: TXT }, String(c)); }
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = a === 1 ? '√' + n + ' cannot be simplified' : c === 1 ? '√' + n + ' = <strong>' + a + '</strong>' : '√' + n + ' = √(' + a * a + ' × ' + c + ') = <strong>' + a + '√' + c + '</strong>';
      say.textContent = a === 1 ? n + ' has no square factor bigger than 1, so √' + n + ' is already in its simplest form.' : c === 1 ? n + ' is a square number, so the root is the whole number ' + a + '. The square of area ' + n + ' is ' + a + ' unit squares along each side.' : 'The largest square number that divides into ' + n + ' is ' + a * a + ', and ' + n + ' = ' + a * a + ' × ' + c + '. So the big square can be cut into ' + a * a + ' small squares, each of area ' + c + ' (one is shown in yellow). Each small square has side √' + c + ', and ' + a + ' of them fit along the big side. That is why √' + n + ' = ' + a + '√' + c + '.';
    }
    draw();
  });
})();
