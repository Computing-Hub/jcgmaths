/* Visual for 7.1 Multiplying two binomials: the area of a rectangle (x + p) by (x + q) in four parts. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('grid', function (root) {
    var p = 3, q = 2, x = 5, W = Math.min(width(root), 420);
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('First number', 1, 9, p, function (v) { p = v; draw(); }));
    controls.appendChild(E.slider('Second number', 1, 9, q, function (v) { q = v; draw(); }));
    controls.appendChild(E.slider('Try a length for <i>x</i>', 2, 10, x, function (v) { x = v; draw(); }));
    var holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = (W - 50) / 19, xw = x * u, pw = p * u, qh = q * u, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + (xw + qh + 40), class: 'bar-svg', role: 'img', 'aria-label': 'Area model' });
      function rect(x0, y0, w, h, cls, t) { svg.appendChild(E.svg('rect', { x: x0, y: y0, width: w, height: h, class: 'bar-part ' + cls })); if (w > 18 && h > 14) { var n = E.svg('text', { x: x0 + w / 2, y: y0 + h / 2, class: 'bar-text' + (cls === 'fill-a' || cls === 'fill-both' ? ' on-fill' : '') }); n.textContent = t; svg.appendChild(n); } }
      function lab(x0, y0, t) { var n = E.svg('text', { x: x0, y: y0, class: 'bar-text' }); n.textContent = t; svg.appendChild(n); }
      rect(36, 26, xw, xw, 'fill-a', 'x²'); rect(36 + xw, 26, pw, xw, 'fill-b', p + 'x'); rect(36, 26 + xw, xw, qh, 'fill-b', q + 'x'); rect(36 + xw, 26 + xw, pw, qh, 'fill-both', String(p * q));
      lab(36 + xw / 2, 13, 'x'); lab(36 + xw + pw / 2, 13, String(p)); lab(18, 26 + xw / 2, 'x'); lab(18, 26 + xw + qh / 2, String(q));
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = '(<i>x</i> + ' + p + ')(<i>x</i> + ' + q + ') = <strong>' + Q.expr([[1, 'x²'], [p + q, 'x'], [p * q, '']]) + '</strong>';
      say.textContent = 'Four regions: x², ' + p + 'x, ' + q + 'x and ' + p * q + '. The two yellow strips combine to make ' + (p + q) + 'x. With x = ' + x + ': ' + (x + p) + ' × ' + (x + q) + ' = ' + (x + p) * (x + q) + ', and ' + x * x + ' + ' + (p + q) * x + ' + ' + p * q + ' = ' + (x + p) * (x + q) + '.';
    }
    draw();
  });
})();
