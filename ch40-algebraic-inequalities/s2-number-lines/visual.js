/* Visual for 40.2 Drawing inequalities on a number line. */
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
  ready('line', function (root) {
    var type = 2, a = -2, c = 3, incA = true, incB = false, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    var row = chips(['Greater than', 'Less than', 'Between'], function (i) { type = i; draw(); });
    var sa = E.slider('Left value', -7, 6, a, function (v) { a = v; if (c <= a) { c = a + 1; sb.set(c); } draw(); }, m), sb = E.slider('Right value', -6, 7, c, function (v) { c = v; if (c <= a) { a = c - 1; sa.set(a); } draw(); }, m);
    var ta = el('button', 'chip', 'Include the left value'), tb = el('button', 'chip', 'Include the right value'), row2 = el('div', 'chip-row');
    ta.type = tb.type = 'button'; ta.addEventListener('click', function () { incA = !incA; draw(); }); tb.addEventListener('click', function () { incB = !incB; draw(); }); row2.appendChild(ta); row2.appendChild(tb);
    controls.appendChild(sa); controls.appendChild(sb);
    root.appendChild(row); root.appendChild(controls); root.appendChild(row2); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var L = numline(-8, 8), X = I('x'), txt;
      row.mark(type); ta.setAttribute('aria-pressed', incA ? 'true' : 'false'); tb.setAttribute('aria-pressed', incB ? 'true' : 'false');
      sa.style.display = ta.style.display = type === 1 ? 'none' : ''; sb.style.display = tb.style.display = type === 0 ? 'none' : '';
      if (type === 0) { ray(L, a, 1); ring(L, a, incA); txt = X + ' ' + (incA ? '≥' : '&gt;') + ' <strong>' + m(a) + '</strong>'; }
      else if (type === 1) { ray(L, c, -1); ring(L, c, incB); txt = X + ' ' + (incB ? '≤' : '&lt;') + ' <strong>' + m(c) + '</strong>'; }
      else { segm(L, a, c); ring(L, a, incA); ring(L, c, incB); txt = '<strong>' + m(a) + '</strong> ' + (incA ? '≤' : '&lt;') + ' ' + X + ' ' + (incB ? '≤' : '&lt;') + ' <strong>' + m(c) + '</strong>'; }
      holder.innerHTML = ''; holder.appendChild(L.svg); label.innerHTML = txt;
      function circ(v, inc) { return 'The circle at ' + m(v) + ' is ' + (inc ? 'filled in, because ' + m(v) + ' is included' : 'open, because ' + m(v) + ' is not included') + '. '; }
      say.textContent = type === 0 ? circ(a, incA) + 'The arrow points right and carries on for ever, because every number greater than ' + m(a) + ' fits.' : type === 1 ? circ(c, incB) + 'The arrow points left and carries on for ever, because every number less than ' + m(c) + ' fits.' : circ(a, incA) + circ(c, incB) + 'The line joins the two circles because x is trapped between ' + m(a) + ' and ' + m(c) + '. Read the inequality from the middle outwards: x is ' + (incA ? 'at least ' : 'greater than ') + m(a) + ' and ' + (incB ? 'at most ' : 'less than ') + m(c) + '.';
    }
    draw();
  });
})();
