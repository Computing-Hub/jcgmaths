/* Visual for 29.4 Two transformations, one equivalent. */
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
  // squared grid for visuals: returns { svg, X, Y }
  function gridV(x0, x1, y0, y1, u, axes, label, maxRem) {
    var pad = 14, W = (x1 - x0) * u + 2 * pad, H = (y1 - y0) * u + 2 * pad, svg = canvas(W, H, label, maxRem || 24), i;
    function X(x) { return pad + (x - x0) * u; } function Y(y) { return pad + (y1 - y) * u; }
    for (i = x0; i <= x1; i++) add(svg, 'path', { d: 'M' + X(i) + ' ' + Y(y0) + 'V' + Y(y1), style: 'stroke:#ddd7c6;stroke-width:1;fill:none' });
    for (i = y0; i <= y1; i++) add(svg, 'path', { d: 'M' + X(x0) + ' ' + Y(i) + 'H' + X(x1), style: 'stroke:#ddd7c6;stroke-width:1;fill:none' });
    if (axes) { add(svg, 'path', { d: 'M' + X(x0) + ' ' + Y(0) + 'H' + X(x1) + 'M' + X(0) + ' ' + Y(y0) + 'V' + Y(y1), style: 'stroke:#1d2733;stroke-width:1.7;fill:none' }); for (i = x0; i <= x1; i += 2) if (i) add(svg, 'text', { x: X(i), y: Y(0) + 11, style: 'font:8.5px ui-monospace,monospace;fill:#55606d;text-anchor:middle' }, m(i)); for (i = y0; i <= y1; i += 2) if (i) add(svg, 'text', { x: X(0) - 4, y: Y(i) + 3, style: 'font:8.5px ui-monospace,monospace;fill:#55606d;text-anchor:end' }, m(i)); }
    return { svg: svg, X: X, Y: Y, P: function (p) { return [X(p[0]), Y(p[1])]; } };
  }
  function arrow(svg, a, c, col, lab) { var L = Math.sqrt(Math.pow(c[0] - a[0], 2) + Math.pow(c[1] - a[1], 2)); if (L < 1) return; var ux = (c[0] - a[0]) / L, uy = (c[1] - a[1]) / L; col = col || TEALD; add(svg, 'path', { d: 'M' + a[0] + ' ' + a[1] + 'L' + (c[0] - ux * 7) + ' ' + (c[1] - uy * 7), style: 'stroke:' + col + ';stroke-width:2.8;fill:none;stroke-linecap:round' }); add(svg, 'path', { d: 'M' + c[0] + ' ' + c[1] + 'L' + (c[0] - ux * 12 - uy * 5.5) + ' ' + (c[1] - uy * 12 + ux * 5.5) + 'L' + (c[0] - ux * 12 + uy * 5.5) + ' ' + (c[1] - uy * 12 - ux * 5.5) + 'Z', style: 'fill:' + col }); if (lab) add(svg, 'text', { x: (a[0] + c[0]) / 2 - uy * 13, y: (a[1] + c[1]) / 2 + ux * 13 + 4, style: 'font:700 14px Georgia,serif;fill:' + col + ';text-anchor:middle' }, lab); }
  function colv(a, c) { return '<span style="display:inline-flex;align-items:center;vertical-align:middle;margin:0 .1em"><span style="font-size:2em;font-weight:200;line-height:1;transform:scaleX(.7)">(</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.1"><span>' + (typeof a === 'number' ? m(a) : a) + '</span><span>' + (typeof c === 'number' ? m(c) : c) + '</span></span><span style="font-size:2em;font-weight:200;line-height:1;transform:scaleX(.7)">)</span></span>'; }
  function dirW(a, c) { var p = []; if (a) p.push(Math.abs(a) + (a > 0 ? ' right' : ' left')); if (c) p.push(Math.abs(c) + (c > 0 ? ' up' : ' down')); return p.length ? p.join(' and ') : 'nowhere'; }
  ready('combine', function (root) {
    var CASES = [['Two mirrors at right angles', function (p) { return [p[0], -p[1]]; }, function (p) { return [-p[0], p[1]]; }, 'reflection in the x-axis', 'reflection in the y-axis', 'a rotation of 180° about the origin, the point where the mirrors cross', [[[-9, 0], [9, 0]], [[0, -9], [0, 9]]]], ['Two parallel mirrors', function (p) { return [-2 - p[0], p[1]]; }, function (p) { return [4 - p[0], p[1]]; }, 'reflection in x = −1', 'reflection in x = 2', 'a translation of 6 to the right: twice the distance between the mirrors', [[[-1, -9], [-1, 9]], [[2, -9], [2, 9]]]], ['Reflect, then rotate', function (p) { return [p[1], p[0]]; }, function (p) { return [p[1], -p[0]]; }, 'reflection in y = x', 'rotation of 90° clockwise about the origin', 'a reflection in the x-axis', [[[-9, -9], [9, 9]]]], ['Two half-turns', function (p) { return [-p[0], -p[1]]; }, function (p) { return [6 - p[0], -p[1]]; }, 'rotation of 180° about (0, 0)', 'rotation of 180° about (3, 0)', 'a translation of 6 to the right']], mode = 0, stage = 2, row = chips(CASES.map(function (c) { return c[0]; }), function (i) { mode = i; draw(); }), U = base(root, { row: row }), T = [[-7, 1], [-4, 1], [-7, 3]];
    U.controls.appendChild(E.slider('Show step', 0, 2, stage, function (v) { stage = v; draw(); }));
    function draw() {
      var Cs = CASES[mode], Gd = gridV(-9, 9, -9, 9, 17, true, 'A shape after two transformations', 23), S0 = mode === 1 ? [[-5, 1], [-3, 1], [-5, 3]] : mode === 2 ? [[1, 3], [1, 6], [3, 3]] : mode === 3 ? [[-5, 1], [-2, 1], [-5, 3]] : T, S1 = S0.map(Cs[1]), S2 = S1.map(Cs[2]);
      (Cs[6] || []).forEach(function (L) { ln(Gd.svg, Gd.P(L[0]), Gd.P(L[1]), 'stroke:' + CORAL + ';stroke-width:2.2;stroke-dasharray:7 5;fill:none'); });
      if (stage >= 2) pg(Gd.svg, S2.map(Gd.P), 'fill:' + GOLD + ';fill-opacity:.9;' + SH); if (stage >= 1) pg(Gd.svg, S1.map(Gd.P), 'fill:' + LILAC + ';fill-opacity:.9;' + SH); pg(Gd.svg, S0.map(Gd.P), 'fill:' + TEAL + ';fill-opacity:.9;' + SH);
      [[S0, 'A', 0], [S1, 'B', 1], [S2, 'C', 2]].forEach(function (t) { if (stage >= t[2]) { var g = ctr(t[0].map(Gd.P)); add(Gd.svg, 'text', { x: g[0], y: g[1] + 4, style: 'font:700 12px Georgia,serif;fill:#1d2733;text-anchor:middle' }, t[1]); } });
      row.mark(mode); show(U.holder, Gd.svg);
      U.label.innerHTML = stage === 0 ? 'Start: shape A' : stage === 1 ? 'A → B' : 'A → B → C';
      U.say.textContent = 'Shape A (green) has a ' + Cs[3] + ' to give B (purple), and then B has a ' + Cs[4] + ' to give C (yellow). Use the slider to see one step at a time. ' + (stage === 2 ? 'Going straight from A to C, the single transformation with the same effect is ' + Cs[5] + '.' : 'Move the slider to step 2, then decide which single transformation would take A straight to C.') + ' Two transformations can often be replaced by one, and it is not always the type you would expect.';
    }
    draw();
  });
})();
