/* Visual for 8.7 Using equations and graphs to solve problems: the flight of a ball, h = ut − 5t². */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  ready('flight', function (root) {
    var u = 30, k = 25, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Launch speed, <i>u</i> (m/s)', 2, 8, u / 5, function (v) { u = v * 5; draw(); }, function (v) { return v * 5; }));
    controls.appendChild(E.slider('Height to check (m)', 0, 16, k / 5, function (v) { k = v * 5; draw(); }, function (v) { return v * 5; }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var g = E.plot({ xmin: 0, xmax: 8, ymin: 0, ymax: 90, ystep: 10, ylabel: 2, label: 'Height of the ball against time' });
      g.curve(function (t) { return u * t - 5 * t * t; }).curve(function () { return k; }, 'second');
      var disc = u * u - 20 * k, top = u * u / 20, t1, t2;
      if (disc >= 0) { t1 = (u - Math.sqrt(disc)) / 10; t2 = (u + Math.sqrt(disc)) / 10; g.point(t1, k); if (disc > 0) g.point(t2, k); }
      holder.innerHTML = ''; holder.appendChild(g.svg);
      label.innerHTML = '<i>h</i> = ' + u + '<i>t</i> − 5<i>t</i>²<br>lands at <strong><i>t</i> = ' + m(u / 5) + '</strong>, greatest height <strong>' + m(top) + ' m</strong>';
      say.textContent = disc < 0 ? 'The ball never reaches ' + k + ' m: the line is above the top of the curve, so ' + u + 't − 5t² = ' + k + ' has no solutions.' : disc === 0 ? 'The ball just reaches ' + k + ' m, once, at the top of its flight (t = ' + m(t1) + ' s).' : k === 0 ? 'Height 0 gives two solutions: t = 0 (the launch) and t = ' + m(t2) + ' (the landing). Only the context tells you which one answers the question.' : 'The ball is at ' + k + ' m twice: on the way up at t ' + (Number.isInteger(t1) ? '= ' : '≈ ') + m(t1) + ' s and on the way down at t ' + (Number.isInteger(t2) ? '= ' : '≈ ') + m(t2) + ' s. Both solutions of ' + u + 't − 5t² = ' + k + ' make sense here.';
    }
    draw();
  });
})();
