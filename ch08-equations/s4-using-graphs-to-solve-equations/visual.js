/* Visual for 8.4 Using graphs to solve equations: a curve cut by a horizontal line. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  ready('cut', function (root) {
    var k = 5, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Height of the line, <i>k</i>', -7, 12, k, function (v) { k = v; draw(); }, m));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var g = E.plot({ xmin: -5, xmax: 5, ymin: -8, ymax: 14, ystep: 2, ylabel: 2, label: 'The curve y = x² − 4 and a horizontal line' });
      g.curve(function (x) { return x * x - 4; }).curve(function () { return k; }, 'second');
      var r = k + 4 >= 0 ? Math.sqrt(k + 4) : null, n = r === null ? 0 : r === 0 ? 1 : 2;
      if (r !== null) { g.line(r, k, r, 0).point(r, k); if (r > 0) g.line(-r, k, -r, 0).point(-r, k); }
      holder.innerHTML = ''; holder.appendChild(g.svg);
      label.innerHTML = '<i>x</i>² − 4 = ' + m(k) + '<br><strong>' + (n === 0 ? 'no solutions' : n === 1 ? '<i>x</i> = 0' : '<i>x</i> ' + (Number.isInteger(r) ? '= ' : '≈ ') + m(Math.round(r * 10) / 10) + ' or <i>x</i> ' + (Number.isInteger(r) ? '= ' : '≈ ') + m(-Math.round(r * 10) / 10)) + '</strong>';
      say.textContent = n === 0 ? 'The line y = ' + m(k) + ' is below the lowest point of the curve, so they never meet and the equation has no solutions.' : n === 1 ? 'The line just touches the curve at its lowest point, so there is exactly one solution.' : 'The line y = ' + m(k) + ' cuts the curve twice. Read down from each crossing point to the x-axis to get the two solutions' + (Number.isInteger(r) ? '' : ' (rounded to 1 decimal place: a graph gives approximate answers)') + '.';
    }
    draw();
  });
})();
