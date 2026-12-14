/* Visual for 8.2 Quadratic equations: the curve crosses the x-axis at the solutions. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  ready('roots', function (root) {
    var p = -1, q = 3, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('First solution', -5, 5, p, function (v) { p = v; draw(); }, m));
    controls.appendChild(E.slider('Second solution', -5, 5, q, function (v) { q = v; draw(); }, m));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function br(r) { return r === 0 ? '<i>x</i>' : '(<i>x</i> ' + (r > 0 ? '− ' : '+ ') + Math.abs(r) + ')'; }
    function draw() {
      var g = E.plot({ xmin: -6, xmax: 6, ymin: -12, ymax: 16, ystep: 4, label: 'Graph of the quadratic' });
      g.curve(function (x) { return (x - p) * (x - q); }).point(p, 0).point(q, 0);
      holder.innerHTML = ''; holder.appendChild(g.svg);
      label.innerHTML = '<i>y</i> = ' + Q.expr([[1, 'x²'], [-(p + q), 'x'], [p * q, '']]) + '<br>= <strong>' + (p === q ? br(p) + '²' : br(p) + br(q)) + '</strong>';
      say.textContent = p === q ? 'Both brackets are the same, so the curve only touches the axis, at x = ' + m(p) + '. This equation has one (repeated) solution.' : 'The curve crosses the x-axis where y = 0: at x = ' + m(Math.min(p, q)) + ' and x = ' + m(Math.max(p, q)) + '. Each solution makes one of the brackets zero, which is why it has the opposite sign to the number in its bracket.';
    }
    draw();
  });
})();
