/* Visual for 40.4 A budget as an inequality. */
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
  ready('budget', function (root) {
    var p = 7, fee = 3, M = 40, n = 4, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Ticket price (£)', 2, 12, p, function (v) { p = v; draw(); })); controls.appendChild(E.slider('Booking fee (£)', 0, 10, fee, function (v) { fee = v; draw(); }));
    controls.appendChild(E.slider('Money available (£)', 10, 60, M, function (v) { M = v; draw(); })); controls.appendChild(E.slider('Number of tickets', 0, 12, n, function (v) { n = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var cost = p * n + fee, ok = cost <= M, W = 340, s = 300 / Math.max(M, cost, 20), svg = canvas(W, 112, 'Bars comparing the cost with the money available', 30), x0 = 20, i, best = Math.floor((M - fee) / p);
      add(svg, 'text', { x: x0, y: 14, style: TXT.replace('middle', 'start') }, 'Money available: £' + M);
      add(svg, 'rect', { x: x0, y: 20, width: M * s, height: 22, style: 'fill:' + GOLD + ';stroke:#1d2733;stroke-width:1.5' });
      add(svg, 'text', { x: x0, y: 62, style: TXT.replace('middle', 'start') }, 'Cost: £' + cost);
      if (fee) add(svg, 'rect', { x: x0, y: 68, width: fee * s, height: 22, style: 'fill:' + LILAC + ';stroke:#1d2733;stroke-width:1.5' });
      for (i = 0; i < n; i++) add(svg, 'rect', { x: x0 + (fee + i * p) * s, y: 68, width: p * s, height: 22, style: 'fill:' + (ok ? TEAL : '#f3b8a8') + ';stroke:#1d2733;stroke-width:1.5' });
      add(svg, 'path', { d: 'M' + (x0 + M * s) + ' 16V98', style: 'stroke:#1d2733;stroke-width:1.6;stroke-dasharray:5 4;fill:none' });
      if (fee) add(svg, 'text', { x: x0 + fee * s / 2, y: 106, style: TXT.replace('12px', '10px') }, 'fee');
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = p + ' × ' + n + (fee ? ' + ' + fee : '') + ' = <strong>' + cost + '</strong> ' + (ok ? '≤ ' + M + ' ✓' : '&gt; ' + M + ' ✗');
      say.textContent = 'For n tickets the cost is ' + p + 'n' + (fee ? ' + ' + fee : '') + ', and it must be at most ' + M + '. That is the inequality ' + p + 'n' + (fee ? ' + ' + fee : '') + ' ≤ ' + M + '. ' + (best < 0 ? 'Here the booking fee alone is more than the money available, so no tickets can be bought.' : 'Solving it gives n ≤ ' + ((M - fee) % p === 0 ? (M - fee) / p : (Math.floor((M - fee) / p * 100) / 100) + '…') + '. A number of tickets must be whole, so the most that can be bought is ' + best + '.') + ' With ' + n + ' ticket' + (n === 1 ? '' : 's') + ' the cost bar ' + (ok ? 'stays inside the dashed line, so it is affordable.' : 'goes past the dashed line, so it is too much.');
    }
    draw();
  });
})();
