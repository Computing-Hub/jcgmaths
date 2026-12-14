/* Visual for 7.5 Apply your skills: the difference of two squares as a rearranged area. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('dots', function (root) {
    var a = 8, c = 3, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    var sA = E.slider('Side of the large square', 3, 10, a, function (v) { a = v; if (c >= a) { c = a - 1; sC.set(c); } draw(); });
    var sC = E.slider('Side of the square removed', 1, 9, c, function (v) { c = Math.min(v, a - 1); sC.set(c); draw(); });
    var controls = el('div', 'controls'); controls.appendChild(sA); controls.appendChild(sC);
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = 13, svg = E.svg('svg', { viewBox: '0 0 330 ' + (10 * u + 30), class: 'bar-svg', role: 'img', 'aria-label': 'Difference of two squares' });
      function rect(x0, y0, w, h, cls) { svg.appendChild(E.svg('rect', { x: x0, y: y0, width: w, height: h, class: cls })); }
      // left: big square with a corner removed, shown as two pieces
      rect(10, 10, a * u, (a - c) * u, 'bar-part fill-a'); rect(10, 10 + (a - c) * u, (a - c) * u, c * u, 'bar-part fill-b'); rect(10 + (a - c) * u, 10 + (a - c) * u, c * u, c * u, 'corner-missing');
      // right: the same two pieces as one rectangle (a + c) by (a − c)
      var x0 = 330 - 10 - (a + c) * u * 0.9, s = 0.9 * u;
      rect(x0, 10, a * s, (a - c) * s, 'bar-part fill-a'); rect(x0 + a * s, 10, c * s, (a - c) * s, 'bar-part fill-b');
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = a + '² − ' + c + '² = (' + a + ' + ' + c + ')(' + a + ' − ' + c + ') = ' + (a + c) + ' × ' + (a - c) + ' = <strong>' + (a * a - c * c) + '</strong>';
      say.textContent = 'On the left, a ' + c + ' by ' + c + ' square is cut from the corner of an ' + a + ' by ' + a + ' square. Turn the yellow piece and put it on the end of the green piece: together they make a rectangle ' + (a + c) + ' long and ' + (a - c) + ' wide. So a² − b² = (a + b)(a − b).';
    }
    draw();
  });
})();
