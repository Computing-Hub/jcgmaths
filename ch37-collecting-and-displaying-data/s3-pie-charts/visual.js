/* Visual for 37.3 Pie charts. */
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
  var F6 = ['#bfe3dd', '#f6cf6b', '#e3d9f0', '#f4b9a7'], SM = 'font:500 10px ui-monospace,monospace;fill:#5b6672', MID = ';text-anchor:middle';
  function sum(a) { return a.reduce(function (p, c) { return p + c; }, 0); }
  // simple chart frame: returns { svg, X(frac 0..1), Y(v) }
  function chart(o) {
    var W = 360, H = o.h || 230, L = 40, R = 12, T = 14, B = 34, svg = canvas(W, H, o.label, 30), v;
    function Y(val) { return T + (H - T - B) * (o.y1 - val) / (o.y1 - o.y0); }
    for (v = o.y0; v <= o.y1 + 1e-9; v += o.ys) { add(svg, 'path', { d: 'M' + L + ' ' + Y(v) + 'H' + (W - R), style: 'stroke:#e9e3d5;stroke-width:1' }); if (Math.round((v - o.y0) / o.ys) % (o.every || 1) === 0) add(svg, 'text', { x: L - 5, y: Y(v) + 3.5, style: SM + ';text-anchor:end' }, String(Math.round(v * 10) / 10)); }
    add(svg, 'path', { d: 'M' + L + ' ' + T + 'V' + (H - B) + 'H' + (W - R), style: 'stroke:#1d2733;stroke-width:1.8;fill:none' });
    if (o.xt) add(svg, 'text', { x: L + (W - L - R) / 2, y: H - 4, style: SM + MID }, o.xt);
    return { svg: svg, Y: Y, L: L, W: W, H: H, B: B, T: T, pw: W - L - R, X: function (fr2) { return L + (W - L - R) * fr2; } };
  }
  ready('pie', function (root) {
    var names = ['Walk', 'Bus', 'Car', 'Bike'], f0 = [9, 12, 6, 3], U = base(root);
    names.forEach(function (nm, i) { U.controls.appendChild(E.slider(nm, 1, 20, f0[i], function (v) { f0[i] = v; draw(); })); });
    function draw() {
      var N = sum(f0), svg = canvas(360, 220, 'A pie chart of the data', 30), a = -Math.PI / 2, R = 92, cx = 180, cy = 110;
      f0.forEach(function (fq, i) { var ang = fq / N * 2 * Math.PI, a1 = a + ang, mid = a + ang / 2; add(svg, 'path', { d: 'M' + cx + ' ' + cy + 'L' + (cx + R * Math.cos(a)).toFixed(1) + ' ' + (cy + R * Math.sin(a)).toFixed(1) + 'A' + R + ' ' + R + ' 0 ' + (ang > Math.PI ? 1 : 0) + ' 1 ' + (cx + R * Math.cos(a1)).toFixed(1) + ' ' + (cy + R * Math.sin(a1)).toFixed(1) + 'Z', style: 'fill:' + F6[i] + ';stroke:#1d2733;stroke-width:1.8;stroke-linejoin:round' }); var cm = Math.cos(mid); add(svg, 'text', { x: cx + (R + 8) * cm, y: cy + (R + 12) * Math.sin(mid) + 4, style: TXT + ';text-anchor:' + (cm > 0.3 ? 'start' : cm < -0.3 ? 'end' : 'middle') }, names[i] + ' ' + m(Math.round(fq / N * 3600) / 10) + '°'); a = a1; });
      show(U.holder, svg);
      U.label.innerHTML = 'Total ' + N + ' &nbsp; so each student gets 360 ÷ ' + N + ' = <strong>' + m(360 / N) + '°</strong>';
      U.lines.innerHTML = calcLines(names.map(function (nm, i) { return nm + ': ' + f0[i] + ' × ' + m(360 / N) + '° = ' + m(f0[i] / N * 360) + '°'; }));
      U.say.textContent = 'A pie chart shares 360° between all the data. Divide 360 by the total to find the angle for one student, then multiply by each frequency. The angles always add up to 360°. Notice that changing one frequency changes every angle, because the total changes. A pie chart shows proportions, not actual numbers.';
    }
    draw();
  });
})();
