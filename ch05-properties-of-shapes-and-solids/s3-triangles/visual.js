/* Visual for 5.3 Triangles: set two angles and see the third, with the type of triangle. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('triangle', function (root) {
    var A = 60, B = 50, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    var sA = E.slider('Angle A', 10, 160, A, function (v) { A = v; if (A + B > 170) { B = 170 - A; sB.set(B); } draw(); }, function (v) { return v + '°'; });
    var sB = E.slider('Angle B', 10, 160, B, function (v) { B = v; if (A + B > 170) { A = 170 - B; sA.set(A); } draw(); }, function (v) { return v + '°'; });
    var controls = el('div', 'controls'); controls.appendChild(sA); controls.appendChild(sB);
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var Cc = 180 - A - B, ra = A * Math.PI / 180, rb = B * Math.PI / 180, rc = Cc * Math.PI / 180, side = Math.sin(rb) / Math.sin(rc);
      var pts = [[0, 0], [1, 0], [side * Math.cos(ra), -side * Math.sin(ra)]], xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
      var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs), minY = Math.min.apply(null, ys), sc = Math.min(260 / (maxX - minX), 150 / (0 - minY));
      var P = pts.map(function (p) { return [30 + (p[0] - minX) * sc, 175 + p[1] * sc]; });
      var svg = E.svg('svg', { viewBox: '0 0 320 200', class: 'bar-svg geo-svg', role: 'img', 'aria-label': 'Triangle with angles ' + A + ', ' + B + ' and ' + Cc + ' degrees' });
      svg.appendChild(E.svg('polygon', { points: P.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), class: 'geo-shape' }));
      [['A ' + A + '°', P[0], -4, 16], ['B ' + B + '°', P[1], 4, 16], ['C ' + Cc + '°', P[2], 0, -8]].forEach(function (t) { var x = E.svg('text', { x: Math.max(26, Math.min(294, t[1][0] + t[2])), y: t[1][1] + t[3], class: 'bar-text' }); x.textContent = t[0]; svg.appendChild(x); });
      holder.innerHTML = ''; holder.appendChild(svg);
      var type = A === 60 && B === 60 ? 'equilateral' : (A === B || A === Cc || B === Cc) ? 'isosceles' : 'scalene', right = A === 90 || B === 90 || Cc === 90;
      label.innerHTML = A + '° + ' + B + '° + <strong>' + Cc + '°</strong> = 180°';
      say.textContent = 'Whatever the first two angles are, the third is 180° minus their total. This triangle is ' + (right ? 'right-angled and ' : '') + type + (Cc > 90 || A > 90 || B > 90 ? ', with one obtuse angle' : '') + '.';
    }
    draw();
  });
})();
