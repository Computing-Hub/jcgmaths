/* Visual for 27.3 Rationalising a denominator step by step. */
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
  ready('rationalise', function (root) {
    var NS = [2, 3, 5, 6, 7], mode = 0, k = 6, ni = 1, c = 2, holder = el('div'), say = el('p', 'nl-say'), controls = el('div', 'controls'), F = Q.frac;
    var row = chips(['One surd', 'A bracket'], function (i) { mode = i; draw(); });
    var sc = E.slider('Whole number in the bracket', 1, 6, c, function (v) { c = v; draw(); });
    controls.appendChild(E.slider('Top number', 1, 12, k, function (v) { k = v; draw(); })); controls.appendChild(E.slider('Surd', 0, 4, ni, function (v) { ni = v; draw(); }, function (v) { return '√' + NS[v]; })); controls.appendChild(sc);
    root.appendChild(row); root.appendChild(controls); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var n = NS[ni], s = '√' + n, lines, before, after, g;
      row.mark(mode); sc.style.display = mode ? '' : 'none';
      if (!mode) {
        g = Q.gcd(k, n); before = k / Math.sqrt(n);
        var top = (k / g === 1 ? '' : k / g) + s, fin = n / g === 1 ? top : F(top, n / g);
        lines = [F(k, s) + ' × ' + F(s, s), '= ' + F((k === 1 ? '' : k) + s, n)]; if (g > 1) lines.push('= ' + fin); lines[lines.length - 1] = '= <strong>' + lines[lines.length - 1].slice(2) + '</strong>';
        say.textContent = 'Multiplying the top and bottom by ' + s + ' is the same as multiplying by 1, so the value does not change. The bottom becomes ' + s + ' × ' + s + ' = ' + n + ', a whole number.' + (g > 1 ? ' Then ' + k + ' and ' + n + ' are both divided by ' + g + '.' : '') + ' Check with a calculator: both the first and the last form are ' + before.toFixed(4) + '.';
      } else {
        var d = c * c - n, conj = c + ' − ' + s, kk, dd, num; g = Q.gcd(k, Math.abs(d)); kk = k / g; dd = d / g; before = k / (c + Math.sqrt(n));
        num = dd < 0 ? s + ' − ' + c : conj; dd = Math.abs(dd);
        lines = [F(k, c + ' + ' + s) + ' × ' + F(conj, conj), '= ' + F((k === 1 ? '' : k) + '(' + conj + ')', c * c + ' − ' + n), '= ' + F((k === 1 ? '' : k) + '(' + conj + ')', m(d)), '= <strong>' + (dd === 1 ? (kk === 1 ? num : kk + '(' + num + ')') : F(kk === 1 ? num : kk + '(' + num + ')', dd)) + '</strong>'];
        say.textContent = 'Multiply the top and bottom by ' + conj + ': the same two terms with the opposite sign. On the bottom the surd terms cancel, leaving ' + c + '² − ' + n + ' = ' + m(d) + ', a whole number.' + (d < 0 ? ' The bottom is negative, so the signs on the top are swapped to tidy up.' : '') + ' Check with a calculator: both the first and the last form are ' + before.toFixed(4) + '.';
      }
      holder.innerHTML = lines.map(function (l) { return '<p class="calcline" style="display:block;text-align:center;margin:.35rem auto;max-width:19rem;padding:.35rem .3rem">' + l + '</p>'; }).join('');
    }
    draw();
  });
})();
