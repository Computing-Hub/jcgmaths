/* Visual for 36.3 Proportional to the square, square root and other expressions. */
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
  var INK = '#1d2733', SH = 'stroke:#1d2733;stroke-width:2;stroke-linejoin:round;stroke-linecap:round', D2R = Math.PI / 180;
  function pg(svg, pts, style) { return add(svg, 'path', { d: 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z', style: style || 'fill:' + TEAL + ';' + SH }); }
  function ln(svg, a, c, style) { return add(svg, 'path', { d: 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + c[0].toFixed(1) + ' ' + c[1].toFixed(1), style: style || 'fill:none;' + SH }); }
  function tt(svg, x, y, s, extra) { return add(svg, 'text', { x: x, y: y, style: TXT + (extra || '') }, s); }
  function r1(v) { return Math.round(v * 10) / 10; } function r2(v) { return Math.round(v * 100) / 100; }
  function ctr(pts) { return [(pts[0][0] + pts[1][0] + pts[2][0]) / 3, (pts[0][1] + pts[1][1] + pts[2][1]) / 3]; }
  function sideLab(svg, a, c, G, s, extra) { var mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2, nx = c[1] - a[1], ny = a[0] - c[0], L = Math.sqrt(nx * nx + ny * ny) || 1; nx /= L; ny /= L; if (nx * (mx - G[0]) + ny * (my - G[1]) < 0) { nx = -nx; ny = -ny; } var k = 11 + 3.9 * String(s).length * Math.abs(nx); return tt(svg, mx + nx * k, my + ny * k + 4, s, extra); }
  function angAt(V, a, c) { var u = [a[0] - V[0], a[1] - V[1]], w = [c[0] - V[0], c[1] - V[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.sqrt((u[0] * u[0] + u[1] * u[1]) * (w[0] * w[0] + w[1] * w[1]))) / D2R; }
  function angLab(svg, V, a, c, s, dist) { var la = Math.sqrt(Math.pow(a[0] - V[0], 2) + Math.pow(a[1] - V[1], 2)), lc = Math.sqrt(Math.pow(c[0] - V[0], 2) + Math.pow(c[1] - V[1], 2)), bx = (a[0] - V[0]) / la + (c[0] - V[0]) / lc, by = (a[1] - V[1]) / la + (c[1] - V[1]) / lc, L = Math.sqrt(bx * bx + by * by) || 1; return tt(svg, V[0] + bx / L * (dist || 24), V[1] + by / L * (dist || 24) + 4, s, ';fill:#0f766e;font-size:11px'); }
  function rightMark(svg, V, a, c) { var la = Math.sqrt(Math.pow(a[0] - V[0], 2) + Math.pow(a[1] - V[1], 2)), lc = Math.sqrt(Math.pow(c[0] - V[0], 2) + Math.pow(c[1] - V[1], 2)), u = [(a[0] - V[0]) / la * 9, (a[1] - V[1]) / la * 9], w = [(c[0] - V[0]) / lc * 9, (c[1] - V[1]) / lc * 9]; return add(svg, 'path', { d: 'M' + (V[0] + u[0]) + ' ' + (V[1] + u[1]) + 'l' + w[0] + ' ' + w[1] + 'l' + (-u[0]) + ' ' + (-u[1]), style: 'fill:none;stroke:#1d2733;stroke-width:1.4' }); }
  function show(holder, svg) { holder.innerHTML = ''; holder.appendChild(svg); }
  function calcLines(arr) { return arr.map(function (l) { return '<p class="calcline" style="display:block;text-align:center;margin:.3rem auto;max-width:19rem;padding:.25rem .3rem">' + l + '</p>'; }).join(''); }
  function base(root, o) { var holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls'), lines = el('div'); if (o && o.row) root.appendChild(o.row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(lines); root.appendChild(say); return { holder: holder, label: label, say: say, controls: controls, lines: lines }; }
  function gbp(v) { return '£' + group(v.toFixed(2).replace(/\.00$/, '')).replace(/ /g, ','); }
  function nice(v) { var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), c = [1, 1.2, 1.6, 2, 2.4, 3.2, 4, 4.8, 6, 8, 10], i; for (i = 0; i < c.length; i++) if (c[i] * p >= v * 0.9999) return Math.round(c[i] * p); return 10 * p; }
  function gr(v) { return group(String(v)).replace(/ /g, ','); }
  function bars(vals, o) {   // vals: [{label, a, b}] ; draws paired bars
    var W = 360, H = 230, L = 46, Bm = 34, top = 16, max = nice(o.max), n = vals.length, gw = (W - L - 10) / n, svg = canvas(W, H, o.label, 30), i, t;
    for (t = 0; t <= 4; t++) { var yv = max * t / 4, y = H - Bm - (H - Bm - top) * t / 4; add(svg, 'path', { d: 'M' + L + ' ' + y + 'H' + (W - 6), style: 'stroke:#e9e3d5;stroke-width:1' }); add(svg, 'text', { x: L - 5, y: y + 4, style: 'font:500 10px ui-monospace,monospace;text-anchor:end;fill:#5b6672' }, gr(Math.round(yv))); }
    vals.forEach(function (v, k) {
      var x = L + k * gw, bw = o.two ? Math.min(16, gw * 0.38) : Math.min(26, gw * 0.6), hA = (H - Bm - top) * v.a / max, hB = o.two ? (H - Bm - top) * v.b / max : 0, x0 = x + (gw - (o.two ? 2 * bw + 2 : bw)) / 2;
      add(svg, 'rect', { x: x0, y: H - Bm - hA, width: bw, height: Math.max(hA, 0.5), style: 'fill:' + (o.two ? LILAC : (v.hot ? GOLD : TEAL)) + ';stroke:#1d2733;stroke-width:1.5' });
      if (o.two) add(svg, 'rect', { x: x0 + bw + 2, y: H - Bm - hB, width: bw, height: Math.max(hB, 0.5), style: 'fill:' + TEAL + ';stroke:#1d2733;stroke-width:1.5' });
      add(svg, 'text', { x: x + gw / 2, y: H - Bm + 14, style: 'font:500 10px ui-monospace,monospace;text-anchor:middle;fill:#1d2733' }, v.label);
    });
    add(svg, 'text', { x: L + (W - L) / 2, y: H - 4, style: 'font:500 10px ui-monospace,monospace;text-anchor:middle;fill:#5b6672' }, o.xl || 'Years');
    if (o.line != null) { var ly = H - Bm - (H - Bm - top) * o.line / max; add(svg, 'path', { d: 'M' + L + ' ' + ly + 'H' + (W - 6), style: 'stroke:' + CORAL + ';stroke-width:1.8;stroke-dasharray:5 4' }); }
    return svg;
  }
  function key(items) { return '<span style="font-size:.85rem">' + items.map(function (it) { return '<span style="display:inline-block;width:.8rem;height:.8rem;background:' + it[0] + ';border:1.5px solid #1d2733;vertical-align:middle;margin:0 .3rem 0 .7rem"></span>' + it[1]; }).join('') + '</span>'; }
  ready('powers', function (root) {
    var mode = 0, x0 = 2, NAMES = ['y = x', 'y = x²', 'y = x³', 'y = √x', 'y = 1/x²'], FN = [function (x) { return x; }, function (x) { return x * x; }, function (x) { return x * x * x; }, function (x) { return Math.sqrt(x); }, function (x) { return x > 0.05 ? 1 / (x * x) : NaN; }], MAXY = [8, 40, 80, 4, 4];
    var row = chips(NAMES, function (i) { mode = i; draw(); }), U = base(root, { row: row });
    U.controls.appendChild(E.slider('x', 2, 8, x0 * 2, function (v) { x0 = v / 2; draw(); }, function (v) { return m(v / 2); }));
    function draw() {
      var Y = MAXY[mode], fn = FN[mode], P = E.plot({ xmin: 0, xmax: 8, ymin: 0, ymax: Y, width: 320, height: 280, ystep: Y / 8, ylabel: 2, xlabel: 2, label: 'Graph of ' + NAMES[mode] }), a = fn(x0), c = fn(2 * x0), fac = c / a;
      P.curve(function (x) { var y = fn(x); return y <= Y ? y : NaN; });
      [[x0, a], [2 * x0, c]].forEach(function (p) { if (p[1] <= Y) { P.line(p[0], 0, p[0], p[1], 'plot-dash'); P.line(0, p[1], p[0], p[1], 'plot-dash'); P.point(p[0], p[1]); } });
      row.mark(mode); show(U.holder, P.svg);
      var how = ['× 2', '× 2² = × 4', '× 2³ = × 8', '× √2 ≈ × 1.41', '÷ 2² = ÷ 4'][mode];
      U.label.innerHTML = 'Doubling ' + I('x') + ': ' + I('y') + ' is <strong>' + how + '</strong>';
      U.lines.innerHTML = calcLines([I('x') + ' = ' + m(x0) + ' gives ' + I('y') + ' = ' + m(a), I('x') + ' = ' + m(2 * x0) + ' gives ' + I('y') + ' = ' + m(c)]);
      U.say.textContent = ['Plain direct proportion: a straight line through the origin. Doubling x doubles y.', 'Proportional to the square: the curve gets steeper and steeper. Doubling x multiplies y by 4, because the 2 is squared too.', 'Proportional to the cube: steeper still. Doubling x multiplies y by 8.', 'Proportional to the square root: the curve flattens out. To double y you would have to make x four times as big.', 'Inversely proportional to the square: y falls very quickly as x grows. Doubling x divides y by 4. This is how the brightness of a light fades with distance.'][mode] + ' Here y changes from ' + m(a) + ' to ' + m(c) + ', a factor of ' + m(fac) + '.';
    }
    draw();
  });
})();
