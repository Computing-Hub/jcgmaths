/* Visual for 24.2 A tree diagram for taking two counters from a bag. */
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
  ready('tree', function (root) {
    var red = 3, blue = 2, mode = 0, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    var row = chips(['Put the first one back', 'Do not put it back'], function (i) { mode = i; draw(); });
    controls.appendChild(E.slider('Red counters', 1, 6, red, function (v) { red = v; draw(); })); controls.appendChild(E.slider('Blue counters', 1, 6, blue, function (v) { blue = v; draw(); }));
    root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      row.mark(mode);
      var T = red + blue, T2 = mode ? T - 1 : T, svg = canvas(340, 230, 'A tree diagram'), sx = 16, mx = 130, ex = 244, ys = [62, 172], ends = [28, 96, 138, 206];
      function branch(x1, y1, x2, y2, txt, up) { add(svg, 'line', { x1: x1, y1: y1, x2: x2, y2: y2, style: LINE }); add(svg, 'text', { x: (x1 + x2) / 2 - 4, y: (y1 + y2) / 2 + (up ? -7 : 16), style: TXT }, txt); }
      function dot(x, y, colour, t) { add(svg, 'circle', { cx: x, cy: y, r: 9, style: 'fill:' + colour + ';stroke:#1d2733;stroke-width:1.5' }); }
      var RC = '#d2472a', BC = '#3b82c4';
      branch(sx, 117, mx - 12, ys[0], red + '/' + T, true); branch(sx, 117, mx - 12, ys[1], blue + '/' + T, false); dot(mx, ys[0], RC); dot(mx, ys[1], BC);
      var r2 = mode ? [red - 1, blue, red, blue - 1] : [red, blue, red, blue], prods = [red * r2[0], red * r2[1], blue * r2[2], blue * r2[3]], names = ['RR', 'RB', 'BR', 'BB'];
      for (var i = 0; i < 4; i++) { branch(mx + 12, ys[i < 2 ? 0 : 1], ex - 12, ends[i], r2[i] + '/' + T2, i % 2 === 0); dot(ex, ends[i], i % 2 === 0 ? RC : BC); add(svg, 'text', { x: 298, y: ends[i] + 4, style: TXT }, names[i] + ' ' + frt(prods[i], T * T2)); }
      holder.innerHTML = ''; holder.appendChild(svg);
      var same = prods[0] + prods[3], diff = prods[1] + prods[2];
      label.innerHTML = 'P(same colour) = <strong>' + frh(same, T * T2) + '</strong> &nbsp; P(different) = <strong>' + frh(diff, T * T2) + '</strong>';
      say.textContent = 'Multiply along the branches to get the probability of each route, and add the routes that give the result you want. ' + (mode ? 'Because the first counter is not put back, only ' + T2 + ' counters remain for the second pick, and the numbers on the second set of branches depend on which colour went first. The events are not independent.' : 'Because the first counter is put back, the bag is the same for the second pick: the second set of branches repeats the first, and the events are independent.') + ' The four route probabilities always add up to 1.';
    }
    draw();
  });
})();
