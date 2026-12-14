/* Visual for 40.6 A region on a graph. */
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
  ready('region', function (root) {
    var mm = 1, c = 1, op = 0, px = 2, py = 0, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls'), R = 6, u = 22, pad = 16, S = 2 * R * u + 2 * pad;
    var row = chips(SYMS, function (i) { op = i; draw(); });
    controls.appendChild(E.slider('Gradient', -3, 3, mm, function (v) { mm = v; draw(); }, m)); controls.appendChild(E.slider('Intercept', -5, 5, c, function (v) { c = v; draw(); }, m));
    controls.appendChild(E.slider('Test point ' + I('x'), -5, 5, px, function (v) { px = v; draw(); }, m)); controls.appendChild(E.slider('Test point ' + I('y'), -5, 5, py, function (v) { py = v; draw(); }, m));
    root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function X(x) { return pad + (x + R) * u; } function Y(y) { return pad + (R - y) * u; }
    function clip(poly, h) { var out = [], i, A, B, da, db, t; for (i = 0; i < poly.length; i++) { A = poly[i]; B = poly[(i + 1) % poly.length]; da = h[0] * A[0] + h[1] * A[1] - h[2]; db = h[0] * B[0] + h[1] * B[1] - h[2]; if (da <= 0) out.push(A); if ((da < 0 && db > 0) || (da > 0 && db < 0)) { t = da / (da - db); out.push([A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]); } } return out; }
    function rhs() { var mx = mm === 0 ? '' : (mm === 1 ? '' : mm === -1 ? '−' : m(mm)) + I('x'); return mx ? mx + (c > 0 ? ' + ' + c : c < 0 ? ' − ' + (-c) : '') : m(c); }
    function draw() {
      var svg = canvas(S, S, 'A coordinate grid with a shaded region', 22), i, above = op > 1, st = op % 2 === 0, sq = [[-R, -R], [R, -R], [R, R], [-R, R]], h = above ? [mm, -1, -c] : [-mm, 1, c], poly = clip(sq, h), ends = [], Lv = mm * px + c, inR = test(op, py, Lv), x1, x2;
      row.mark(op);
      for (i = -R; i <= R; i++) add(svg, 'path', { d: 'M' + X(i) + ' ' + Y(-R) + 'V' + Y(R) + 'M' + X(-R) + ' ' + Y(i) + 'H' + X(R), style: 'stroke:#e3ddcd;stroke-width:1;fill:none' });
      if (poly.length > 2) add(svg, 'path', { d: 'M' + poly.map(function (pt) { return X(pt[0]) + ' ' + Y(pt[1]); }).join('L') + 'Z', style: 'fill:' + TEALD + ';fill-opacity:.22;stroke:none' });
      add(svg, 'path', { d: 'M' + X(-R) + ' ' + Y(0) + 'H' + X(R) + 'M' + X(0) + ' ' + Y(-R) + 'V' + Y(R), style: 'stroke:#1d2733;stroke-width:1.8;fill:none' });
      for (i = -R; i <= R; i += 2) if (i) { add(svg, 'text', { x: X(i), y: Y(0) + 12, style: 'font:9px ui-monospace,monospace;fill:#55606d;text-anchor:middle' }, m(i)); add(svg, 'text', { x: X(0) - 4, y: Y(i) + 3, style: 'font:9px ui-monospace,monospace;fill:#55606d;text-anchor:end' }, m(i)); }
      x1 = -R; x2 = R; if (mm !== 0) { var xa = (-R - c) / mm, xb = (R - c) / mm; x1 = Math.max(x1, Math.min(xa, xb)); x2 = Math.min(x2, Math.max(xa, xb)); }
      if (x2 > x1 && (mm !== 0 || Math.abs(c) <= R)) add(svg, 'path', { d: 'M' + X(x1) + ' ' + Y(mm * x1 + c) + 'L' + X(x2) + ' ' + Y(mm * x2 + c), style: 'stroke:' + TEALD + ';stroke-width:2.8;fill:none;stroke-linecap:round' + (st ? ';stroke-dasharray:7 6' : '') });
      add(svg, 'circle', { cx: X(px), cy: Y(py), r: 6, style: 'fill:' + (inR ? GOLD : '#fff') + ';stroke:' + (inR ? '#1d2733' : CORAL) + ';stroke-width:2.5' });
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = I('y') + ' ' + SYMS[op] + ' <strong>' + rhs() + '</strong>';
      say.textContent = 'The boundary line is ' + (st ? 'dashed, because the inequality is strict and points on the line do not count.' : 'solid, because “or equal to” means points on the line count.') + ' The shading is ' + (above ? 'above' : 'below') + ' the line, where y is ' + (above ? 'greater' : 'less') + '. Test the point (' + m(px) + ', ' + m(py) + '): at x = ' + m(px) + ' the line has y = ' + m(Lv) + '. Is ' + m(py) + ' ' + ['<', '≤', '>', '≥'][op] + ' ' + m(Lv) + '? ' + (inR ? 'Yes, so the point is in the region (yellow).' : 'No, so the point is not in the region (red outline).') + ' Testing one point like this is a quick way to check which side to shade.';
    }
    draw();
  });
})();
