/* Visual for 18.2 Gradient and intercept: what m and c do to the line y = mx + c. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 1000) / 1000).replace('-', '−'); }
  function I(s) { return '<i>' + s + '</i>'; }
  function eq(mm, c) { return I('y') + ' = ' + (mm === 0 ? '' : (mm === 1 ? '' : mm === -1 ? '−' : m(mm)) + I('x')) + (c === 0 ? (mm === 0 ? '0' : '') : (mm === 0 ? m(c) : (c < 0 ? ' − ' : ' + ') + m(Math.abs(c)))); }
  function sq(o) { return E.plot({ xmin: -6, xmax: 6, ymin: -6, ymax: 6, width: 300, height: 300, label: o }); }
  function chips(names, onPick) { var row = el('div', 'chip-row'), list = []; names.forEach(function (nm, i) { var c = el('button', 'chip', nm); c.type = 'button'; c.addEventListener('click', function () { onPick(i); }); list.push(c); row.appendChild(c); }); row.mark = function (k) { list.forEach(function (c, i) { c.setAttribute('aria-pressed', i === k ? 'true' : 'false'); }); }; return row; }
  ready('gradient', function (root) {
    var mm = 2, c = 1, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Gradient ' + I('m'), -8, 8, mm * 2, function (v) { mm = v / 2; draw(); }, function (v) { return m(v / 2); }));
    controls.appendChild(E.slider(I('y') + '-intercept ' + I('c'), -4, 4, c, function (v) { c = v; draw(); }, m));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var g = sq('The line y = mx + c with a gradient triangle');
      g.curve(function (x) { return mm * x + c; });
      if (Math.abs(mm + c) <= 6) { g.line(0, c, 1, c, 'plot-dash').line(1, c, 1, mm + c, 'plot-dash').point(1, mm + c); }
      g.point(0, c);
      holder.innerHTML = ''; holder.appendChild(g.svg);
      label.innerHTML = eq(mm, c);
      say.textContent = 'The line crosses the y-axis at ' + m(c) + ': that is c, the y-intercept. From there, the dashed triangle goes 1 to the right and ' + (mm === 0 ? 'neither up nor down, so the gradient is 0 and the line is horizontal.' : (mm > 0 ? 'up ' : 'down ') + m(Math.abs(mm)) + ', so the gradient m is ' + m(mm) + '.') + (mm < 0 ? ' A negative gradient means the line slopes downwards from left to right.' : '') + ' Changing c slides the whole line up or down without changing its steepness.';
    }
    draw();
  });
})();
