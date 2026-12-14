/* Visual for 3.5 Using algebra to solve problems: a rectangle whose perimeter expression is built side by side. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('rectangle', function (root) {
    var a = 3, w = 4, x = 5, W = width(root);
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('Extra length added to <i>x</i>', 1, 8, a, function (v) { a = v; draw(); }));
    controls.appendChild(E.slider('Width', 1, 8, w, function (v) { w = v; draw(); }));
    controls.appendChild(E.slider('Value of <i>x</i>', 1, 12, x, function (v) { x = v; draw(); }));
    var holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = Math.min(22, (W - 80) / 20), rw = (x + a) * u, rh = Math.max(24, w * u), H = rh + 60;
      var svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', role: 'img', 'aria-label': 'Rectangle' });
      function text(x0, y0, s) { var t = E.svg('text', { x: x0, y: y0, class: 'bar-text' }); t.textContent = s; svg.appendChild(t); }
      svg.appendChild(E.svg('rect', { x: 40, y: 28, width: x * u, height: rh, class: 'bar-part fill-a' }));
      svg.appendChild(E.svg('rect', { x: 40 + x * u, y: 28, width: a * u, height: rh, class: 'bar-part fill-b' }));
      text(40 + rw / 2, 14, 'x + ' + a); text(40 + rw / 2, 28 + rh + 16, 'x + ' + a); text(20, 28 + rh / 2, String(w)); text(40 + rw + 18, 28 + rh / 2, String(w));
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = 'Perimeter = 2(<i>x</i> + ' + a + ') + 2 × ' + w + ' = <strong>2<i>x</i> + ' + (2 * a + 2 * w) + '</strong>';
      say.textContent = 'One expression covers every rectangle of this type. When x = ' + x + ' the perimeter is 2 × ' + x + ' + ' + (2 * a + 2 * w) + ' = ' + (2 * x + 2 * a + 2 * w) + '. Change x and the same expression still works.';
    }
    draw();
  });
})();
