/* Visual for 7.3 Completing the square: x² and two strips rearranged into a square with a corner missing. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('square', function (root) {
    var h = 3, c = 2, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    function m(n) { return String(n).replace('-', '−'); }
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('Coefficient of <i>x</i>', 1, 6, h, function (v) { h = v; draw(); }, function (v) { return 2 * v; }));
    controls.appendChild(E.slider('Constant term', -10, 30, c, function (v) { c = v; draw(); }, m));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = 16, xs = 7 * u, hs = h * u, S = xs + hs, svg = E.svg('svg', { viewBox: '0 0 ' + (S + 50) + ' ' + (S + 40), class: 'bar-svg', style: 'max-width:19rem;margin:.6rem auto', role: 'img', 'aria-label': 'Completing the square' });
      function rect(x0, y0, w, hh, cls, t) { svg.appendChild(E.svg('rect', { x: x0, y: y0, width: w, height: hh, class: cls })); var n = E.svg('text', { x: x0 + w / 2, y: y0 + hh / 2, class: 'bar-text' + (cls.indexOf('fill-a') !== -1 ? ' on-fill' : '') }); n.textContent = t; svg.appendChild(n); }
      function lab(x0, y0, t) { var n = E.svg('text', { x: x0, y: y0, class: 'bar-text' }); n.textContent = t; svg.appendChild(n); }
      rect(36, 26, xs, xs, 'bar-part fill-a', 'x²'); rect(36 + xs, 26, hs, xs, 'bar-part fill-b', h + 'x'); rect(36, 26 + xs, xs, hs, 'bar-part fill-b', h + 'x'); rect(36 + xs, 26 + xs, hs, hs, 'corner-missing', String(h * h));
      lab(36 + xs / 2, 13, 'x'); lab(36 + xs + hs / 2, 13, String(h)); lab(18, 26 + xs / 2, 'x'); lab(18, 26 + xs + hs / 2, String(h));
      holder.innerHTML = ''; holder.appendChild(svg);
      var q = c - h * h;
      label.innerHTML = Q.expr([[1, 'x²'], [2 * h, 'x'], [c, '']]) + ' = <strong>(<i>x</i> + ' + h + ')² ' + (q < 0 ? '− ' : '+ ') + Math.abs(q) + '</strong>';
      say.textContent = 'x² and the ' + 2 * h + 'x (split into two strips of ' + h + 'x) almost make a square of side x + ' + h + '. The dashed corner, ' + h * h + ', is missing, so x² + ' + 2 * h + 'x = (x + ' + h + ')² − ' + h * h + '. Then the constant ' + m(c) + ' is added: −' + h * h + ' ' + (c < 0 ? '− ' : '+ ') + Math.abs(c) + ' = ' + m(q) + '.';
    }
    draw();
  });
})();
