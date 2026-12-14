/* Visual for 26.2 Real quantities in standard form, and how many times bigger one is than another. */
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
  function us(e) { return '10' + String(e).split('').map(function (ch) { return ch === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(+ch); }).join(''); }
  ready('scale', function (root) {
    var ITEMS = [['width of a human hair', 8, -5, 'm'], ['thickness of a sheet of paper', 1, -4, 'm'], ['length of an ant', 5, -3, 'm'], ['height of a person', 1.7, 0, 'm'], ['height of Mount Everest', 8.8, 3, 'm'], ['length of Great Britain', 9.7, 5, 'm'], ['diameter of the Earth', 1.3, 7, 'm'], ['distance to the Moon', 3.8, 8, 'm'], ['distance to the Sun', 1.5, 11, 'm']], i = 3, j = 7, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Smaller thing', 0, 8, i, function (v) { i = v; draw(); }, function (v) { return ITEMS[v][0]; })); controls.appendChild(E.slider('Bigger thing', 0, 8, j, function (v) { j = v; draw(); }, function (v) { return ITEMS[v][0]; }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var lo = Math.min(i, j), hi = Math.max(i, j), A = ITEMS[lo], B2 = ITEMS[hi], svg = canvas(340, 96, 'A scale of powers of ten'), x0 = 16, x1 = 324;
      function X(e) { return x0 + (x1 - x0) * (e + 6) / 18; }
      add(svg, 'line', { x1: x0, y1: 50, x2: x1, y2: 50, style: LINE });
      for (var e = -6; e <= 12; e += 3) { add(svg, 'line', { x1: X(e), y1: 44, x2: X(e), y2: 56, style: LINE }); var t = add(svg, 'text', { x: X(e), y: 74, style: TXT }, '10'); var ts = E.svg('tspan', { dy: -5, 'font-size': 9 }); ts.textContent = m(e); t.appendChild(ts); }
      [A, B2].forEach(function (it2, k) { var xx = X(it2[2] + Math.log(it2[1]) / Math.LN10); add(svg, 'path', { d: 'M' + xx + ' 44L' + (xx - 6) + ' 30H' + (xx + 6) + 'Z', style: 'fill:' + (k ? '#d2472a' : '#0f766e') + ';stroke:#1d2733' }); });
      holder.innerHTML = ''; holder.appendChild(svg);
      var ratio = B2[1] / A[1] * Math.pow(10, B2[2] - A[2]), re = Math.floor(Math.log(ratio) / Math.LN10 + 1e-9), ra = ratio / Math.pow(10, re);
      label.innerHTML = A[0] + ': ' + A[1] + ' × ' + sup(10, A[2]) + ' m<br>' + B2[0] + ': ' + B2[1] + ' × ' + sup(10, B2[2]) + ' m';
      say.textContent = lo === hi ? 'Choose two different things to compare.' : 'To find how many times bigger, divide: (' + B2[1] + ' × ' + us(B2[2]) + ') ÷ (' + A[1] + ' × ' + us(A[2]) + '). On a calculator, use the ×10ˣ key for each number. The front numbers give ' + B2[1] + ' ÷ ' + A[1] + ' ≈ ' + m(B2[1] / A[1]) + ' and the powers give ' + us(B2[2] - A[2]) + ' (subtract the indices), so the answer is about ' + m(Math.round(ra * 10) / 10) + ' × ' + us(re) + '. The scale above is marked in powers of 10: each step to the right is 1000 times bigger.';
    }
    draw();
  });
})();
