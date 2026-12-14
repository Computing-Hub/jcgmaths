/* Visual for 40.5 Quadratic inequalities from the curve. */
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
  ready('quad', function (root) {
    var p = -2, q = 3, op = 0, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    var row = chips(['&lt; 0', '≤ 0', '&gt; 0', '≥ 0'], function (i) { op = i; draw(); });
    controls.appendChild(E.slider('First crossing', -5, 5, p, function (v) { p = v; draw(); }, m)); controls.appendChild(E.slider('Second crossing', -5, 5, q, function (v) { q = v; draw(); }, m));
    root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function fac(v) { return v === 0 ? I('x') : '(' + I('x') + (v > 0 ? ' − ' + v : ' + ' + (-v)) + ')'; }
    function draw() {
      var lo = Math.min(p, q), hi = Math.max(p, q), inside = op < 2, st = op % 2 === 0, P = E.plot({ xmin: -7, xmax: 7, ymin: -10, ymax: 14, width: 320, height: 280, ystep: 2, ylabel: 2, label: 'The curve y = (x − ' + lo + ')(x − ' + hi + ')' }), X = I('x'), sol, lt = st ? '&lt;' : '≤', gt = st ? '&gt;' : '≥';
      row.mark(op);
      P.curve(function (x) { return (x - lo) * (x - hi); });
      if (inside) { if (hi > lo) P.line(lo, 0, hi, 0, 'plot-curve second'); } else { P.line(-7, 0, lo, 0, 'plot-curve second'); P.line(hi, 0, 7, 0, 'plot-curve second'); }
      [lo, hi].forEach(function (v) { P.svg.appendChild(E.svg('circle', { cx: P.sx(v), cy: P.sy(0), r: 5.5, style: 'fill:' + (st ? '#fff' : CORAL) + ';stroke:' + CORAL + ';stroke-width:2.5' })); });
      holder.innerHTML = ''; holder.appendChild(P.svg);
      if (lo === hi) sol = op === 0 ? 'no solutions' : op === 1 ? X + ' = ' + m(lo) + ' only' : op === 2 ? 'every value except ' + X + ' = ' + m(lo) : 'every value of ' + X;
      else sol = inside ? m(lo) + ' ' + lt + ' ' + X + ' ' + lt + ' ' + m(hi) : X + ' ' + lt + ' ' + m(lo) + ' or ' + X + ' ' + gt + ' ' + m(hi);
      label.innerHTML = (lo === hi ? fac(lo) + '<sup>2</sup>' : fac(lo) + fac(hi)) + ' ' + ['&lt;', '≤', '&gt;', '≥'][op] + ' 0<br><strong>' + sol + '</strong>';
      say.textContent = lo === hi ? 'Both brackets are the same, so the curve only touches the axis at ' + m(lo) + ' and is never below it. A square is never negative.' : 'The curve crosses the x-axis at ' + m(lo) + ' and ' + m(hi) + ', the values that make a bracket zero. These are the critical values. The expression is ' + (inside ? 'negative where the curve is below the axis, which is between them' : 'positive where the curve is above the axis, which is outside them') + '. The red part of the axis shows the solution. The circles are ' + (st ? 'open because the inequality is strict: at the critical values the expression is exactly 0, which does not count.' : 'filled in because “or equal to” lets the critical values count.') + (inside ? '' : ' The solution is in two separate parts, so it is written with “or”.');
    }
    draw();
  });
})();
