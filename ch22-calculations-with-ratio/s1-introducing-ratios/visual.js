/* Visual for 22.1 A ratio as two rows of counters: the same ratio written with bigger and smaller numbers. */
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
  ready('counters', function (root) {
    var a = 2, c = 3, k = 3, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Red in each group', 1, 5, a, function (v) { a = v; draw(); })); controls.appendChild(E.slider('Blue in each group', 1, 5, c, function (v) { c = v; draw(); })); controls.appendChild(E.slider('Number of groups', 1, 4, k, function (v) { k = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = 15, gw = Math.max(a, c) * u + 14, W = 340, svg = canvas(W, 96, 'Groups of red and blue counters'), x0 = (W - k * gw) / 2;
      for (var g = 0; g < k; g++) { add(svg, 'rect', { x: x0 + g * gw + 2, y: 14, width: gw - 4, height: 64, rx: 8, style: 'fill:#fff;stroke:#1d2733;stroke-width:1.2;stroke-dasharray:4 3' });
        for (var i = 0; i < a; i++) add(svg, 'circle', { cx: x0 + g * gw + 14 + i * u, cy: 32, r: 6, style: 'fill:#d2472a;stroke:#1d2733' });
        for (var j = 0; j < c; j++) add(svg, 'circle', { cx: x0 + g * gw + 14 + j * u, cy: 60, r: 6, style: 'fill:#3b82c4;stroke:#1d2733' }); }
      holder.innerHTML = ''; holder.appendChild(svg);
      var s = simp(a, c);
      label.innerHTML = 'red : blue = ' + a * k + ' : ' + c * k + (k > 1 || s[0] !== a ? ' = <strong>' + s[0] + ' : ' + s[1] + '</strong>' : '');
      say.textContent = 'There are ' + a * k + ' red and ' + c * k + ' blue counters, in ' + k + ' identical group' + (k === 1 ? '' : 's') + ' of ' + a + ' red and ' + c + ' blue. Dividing both numbers by ' + k * Q.gcd(a, c) + ' gives the simplest form, ' + s[0] + ' : ' + s[1] + '. As fractions of all the counters: red is ' + frt(a, a + c) + ' and blue is ' + frt(c, a + c) + '. The denominator is the total number of parts, ' + (s[0] + s[1]) + ', not the other number in the ratio.';
    }
    draw();
  });
})();
