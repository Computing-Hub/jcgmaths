/* Visual for 8.3 Simultaneous equations: two lines and the one point on both. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  ready('lines', function (root) {
    var s = 6, d = 2, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('<i>x</i> + <i>y</i> =', 0, 10, s, function (v) { s = v; draw(); }, m));
    controls.appendChild(E.slider('<i>x</i> − <i>y</i> =', -6, 6, d, function (v) { d = v; draw(); }, m));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var x = (s + d) / 2, y = (s - d) / 2, g = E.plot({ xmin: -2, xmax: 10, ymin: -4, ymax: 10, label: 'Two straight lines' });
      g.curve(function (t) { return s - t; }).curve(function (t) { return t - d; }, 'second').point(x, y);
      holder.innerHTML = ''; holder.appendChild(g.svg);
      label.innerHTML = '<i>x</i> + <i>y</i> = ' + m(s) + ' and <i>x</i> − <i>y</i> = ' + m(d) + '<br><strong><i>x</i> = ' + m(x) + ', <i>y</i> = ' + m(y) + '</strong>';
      say.textContent = 'Every point on the green line fits the first equation, and every point on the red line fits the second. Only the crossing point, (' + m(x) + ', ' + m(y) + '), fits both. Adding the equations gives 2x = ' + m(s + d) + ', which is the same x.';
    }
    draw();
  });
})();
