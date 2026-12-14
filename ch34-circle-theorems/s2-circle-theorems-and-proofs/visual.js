/* Visual for 34.2 Circle theorems with a movable point. */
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
  ready('theorem', function (root) {
    var NAMES = ['Angle at the centre', 'Semicircle', 'Same segment', 'Cyclic quadrilateral', 'Alternate segment'], mode = 0, an = 80, row = chips(NAMES, function (i) { mode = i; draw(); }), U = base(root, { row: row }), cx = 170, cy = 122, R = 96;
    U.controls.appendChild(E.slider('Move point ' + I('C'), 20, 160, an, function (v) { an = v; draw(); }));
    function pt(d) { return [cx + R * Math.cos(d * D2R), cy - R * Math.sin(d * D2R)]; }
    function nm(svg, p, s) { var L = Math.sqrt(Math.pow(p[0] - cx, 2) + Math.pow(p[1] - cy, 2)) || 1; add(svg, 'text', { x: p[0] + (p[0] - cx) / L * 12, y: p[1] + (p[1] - cy) / L * 12 + 4, style: 'font:italic 700 13px Georgia,serif;fill:#1d2733;text-anchor:middle' }, s); }
    function draw() {
      var svg = canvas(340, 250, 'A circle theorem shown with a movable point', 28), O = [cx, cy], A, B, Cp = pt(an), Dp, txt, a1, a2;
      add(svg, 'circle', { cx: cx, cy: cy, r: R, style: 'fill:#e6f4f1;stroke:#1d2733;stroke-width:2' });
      if (mode === 0) { A = pt(215); B = pt(325); ln(svg, Cp, A); ln(svg, Cp, B); ln(svg, O, A, 'stroke:' + CORAL + ';stroke-width:2.5;fill:none'); ln(svg, O, B, 'stroke:' + CORAL + ';stroke-width:2.5;fill:none'); a1 = angAt(Cp, A, B); a2 = angAt(O, A, B); angLab(svg, Cp, A, B, Math.round(a1) + '°', 30); angLab(svg, O, A, B, Math.round(a2) + '°', 20); nm(svg, A, 'A'); nm(svg, B, 'B'); nm(svg, Cp, 'C'); txt = 'The angle at the centre (' + Math.round(a2) + '°) is always twice the angle at the circumference (' + Math.round(a1) + '°), as long as both stand on the same arc AB. Moving C round the circle does not change either angle.'; }
      if (mode === 1) { A = pt(180); B = pt(0); pg(svg, [A, B, Cp], 'fill:' + GOLD + ';fill-opacity:.6;' + SH); rightMark(svg, Cp, A, B); a1 = angAt(A, B, Cp); angLab(svg, A, B, Cp, Math.round(a1) + '°', 34); angLab(svg, B, A, Cp, 90 - Math.round(a1) + '°', 34); nm(svg, A, 'A'); nm(svg, B, 'B'); nm(svg, Cp, 'C'); txt = 'AB is a diameter. Wherever C is on the circle, the angle ACB is exactly 90°. This is the angle at the centre theorem with a straight angle of 180° at the centre: half of 180° is 90°. The other two angles of the triangle always add up to 90°.'; }
      if (mode === 2) { A = pt(215); B = pt(325); Dp = pt(an > 90 ? an - 55 : an + 55); ln(svg, Cp, A); ln(svg, Cp, B); ln(svg, Dp, A, 'stroke:#6b4a8a;stroke-width:2;fill:none'); ln(svg, Dp, B, 'stroke:#6b4a8a;stroke-width:2;fill:none'); a1 = angAt(Cp, A, B); angLab(svg, Cp, A, B, Math.round(a1) + '°', 30); angLab(svg, Dp, A, B, Math.round(angAt(Dp, A, B)) + '°', 30); nm(svg, A, 'A'); nm(svg, B, 'B'); nm(svg, Cp, 'C'); nm(svg, Dp, 'D'); txt = 'The angles at C and D both stand on the chord AB and are on the same side of it, so they are equal (' + Math.round(a1) + '° each). Each one is half the angle at the centre, which is why they must match.'; }
      if (mode === 3) { A = pt(200); B = pt(290); Dp = pt(an > 100 ? an - 75 : an + 75); var Qd = an > 100 ? [A, B, Dp, Cp] : [A, B, Cp, Dp].sort(function (p, q) { return Math.atan2(cy - p[1], p[0] - cx) - Math.atan2(cy - q[1], q[0] - cx); }); Qd = [A, B, Cp, Dp].sort(function (p, q) { return Math.atan2(cy - p[1], p[0] - cx) - Math.atan2(cy - q[1], q[0] - cx); }); pg(svg, Qd, 'fill:' + GOLD + ';fill-opacity:.6;' + SH); var angs = Qd.map(function (p, i) { return Math.round(angAt(p, Qd[(i + 3) % 4], Qd[(i + 1) % 4])); }); angs[3] = 360 - angs[0] - angs[1] - angs[2]; Qd.forEach(function (p, i) { angLab(svg, p, Qd[(i + 3) % 4], Qd[(i + 1) % 4], angs[i] + '°', 26); }); txt = 'All four corners are on the circle, so this is a cyclic quadrilateral. Opposite angles always add up to 180°: ' + angs[0] + '° + ' + angs[2] + '° = ' + (angs[0] + angs[2]) + '° and ' + angs[1] + '° + ' + angs[3] + '° = ' + (angs[1] + angs[3]) + '°.'; }
      if (mode === 4) { A = pt(270); B = pt(350); var E2 = [cx + 130, cy + R]; ln(svg, [cx - 130, cy + R], E2, 'stroke:' + CORAL + ';stroke-width:2.5;fill:none'); pg(svg, [A, B, Cp], 'fill:' + GOLD + ';fill-opacity:.6;' + SH); a1 = angAt(A, E2, B); angLab(svg, A, E2, B, Math.round(a1) + '°', 36); angLab(svg, Cp, A, B, Math.round(angAt(Cp, A, B)) + '°', 30); nm(svg, A, 'A'); nm(svg, B, 'B'); nm(svg, Cp, 'C'); txt = 'The red line is a tangent at A. The angle between the tangent and the chord AB (' + Math.round(a1) + '°) equals the angle that AB makes at C, in the “alternate” segment on the other side of the chord. Moving C does not change it.'; }
      add(svg, 'circle', { cx: cx, cy: cy, r: 2.8, style: 'fill:#1d2733' });
      row.mark(mode); show(U.holder, svg); U.label.innerHTML = '<strong>' + NAMES[mode] + '</strong>'; U.say.textContent = txt;
    }
    draw();
  });
})();
