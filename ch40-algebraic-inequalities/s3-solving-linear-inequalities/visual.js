/* Visual for 40.3 Solving a linear inequality and checking it. */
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
  ready('solve', function (root) {
    var AS = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5], ai = 6, bq = 3, c = 11, op = 0, lines = el('div'), holder = el('div'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    var row = chips(SYMS, function (i) { op = i; draw(); });
    controls.appendChild(E.slider('Number of ' + I('x') + 's', 0, 9, ai, function (v) { ai = v; draw(); }, function (v) { return m(AS[v]); })); controls.appendChild(E.slider('Number added', -9, 9, bq, function (v) { bq = v; draw(); }, m)); controls.appendChild(E.slider('Right-hand side', -10, 20, c, function (v) { c = v; draw(); }, m));
    root.appendChild(row); root.appendChild(controls); root.appendChild(lines); root.appendChild(holder); root.appendChild(say);
    function ax(a) { return (a === 1 ? '' : a === -1 ? '−' : m(a)) + I('x'); }
    function draw() {
      var a = AS[ai], num = c - bq, v = num / a, op2 = a < 0 ? [2, 3, 0, 1][op] : op, s = Q.gcd(Math.abs(num), Math.abs(a)) || 1, vn = Math.abs(num) / s, vd = Math.abs(a) / s, vs = (v < 0 ? '−' : '') + (vd === 1 ? vn : Q.frac(vn, vd)), L = numline(-10, 10), i, out = [];
      row.mark(op);
      out.push(ax(a) + (bq > 0 ? ' + ' + bq : bq < 0 ? ' − ' + (-bq) : '') + ' ' + SYMS[op] + ' ' + m(c));
      if (bq) out.push(ax(a) + ' ' + SYMS[op] + ' ' + m(num));
      if (a !== 1) out.push(I('x') + ' ' + SYMS[op2] + ' ' + vs);
      out[out.length - 1] = '<strong>' + out[out.length - 1] + '</strong>';
      lines.innerHTML = out.map(function (l) { return '<p class="calcline" style="display:block;text-align:center;margin:.3rem auto;max-width:17rem;padding:.25rem .3rem">' + l + '</p>'; }).join('');
      for (i = -10; i <= 10; i++) { var ok = test(op, a * i + bq, c); add(L.svg, 'circle', { cx: L.X(i), cy: L.y, r: ok ? 5.5 : 2.5, style: ok ? 'fill:' + TEALD + ';stroke:#1d2733;stroke-width:1.2' : 'fill:#fff;stroke:#8a93a0;stroke-width:1.2' }); }
      if (v > -10.4 && v < 10.4) add(L.svg, 'path', { d: 'M' + L.X(v) + ' ' + (L.y - 16) + 'V' + (L.y + 8), style: 'stroke:' + CORAL + ';stroke-width:2.5;fill:none' });
      holder.innerHTML = ''; holder.appendChild(L.svg);
      say.textContent = (bq ? (bq > 0 ? 'Subtract ' + bq + ' from' : 'Add ' + (-bq) + ' to') + ' both sides. ' : '') + (a === 1 ? '' : a > 0 ? 'Divide both sides by ' + a + '. The symbol stays the same. ' : 'Divide both sides by ' + m(a) + '. Dividing by a negative number reverses the symbol. ') + 'The large dots are the integers that make the original inequality true, found by testing each one. They all lie on the correct side of the red marker at ' + (vd === 1 ? m(v) : m(Math.round(v * 100) / 100)) + ', so the solution matches.' + (a < 0 ? ' Try it: without reversing the symbol, the dots would be on the wrong side.' : '');
    }
    draw();
  });
})();
