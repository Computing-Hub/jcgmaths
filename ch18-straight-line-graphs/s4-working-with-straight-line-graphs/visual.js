/* Visual for 18.4 Two points fix a line: its gradient, equation, midpoint and length. */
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
  ready('twopoints', function (root) {
    var x1 = -3, y1 = -2, x2 = 3, y2 = 4, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('A: ' + I('x'), -5, 5, x1, function (v) { x1 = v; draw(); }, m)); controls.appendChild(E.slider('A: ' + I('y'), -5, 5, y1, function (v) { y1 = v; draw(); }, m));
    controls.appendChild(E.slider('B: ' + I('x'), -5, 5, x2, function (v) { x2 = v; draw(); }, m)); controls.appendChild(E.slider('B: ' + I('y'), -5, 5, y2, function (v) { y2 = v; draw(); }, m));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var g = sq('The line through two points'), dx = x2 - x1, dy = y2 - y1;
      if (dx !== 0) { var mm = dy / dx, c = y1 - mm * x1; g.curve(function (x) { return mm * x + c; }); g.line(x1, y1, x2, y1, 'plot-dash').line(x2, y1, x2, y2, 'plot-dash'); }
      else if (dy !== 0) g.line(x1, -6, x1, 6);
      g.point(x1, y1).point(x2, y2).point((x1 + x2) / 2, (y1 + y2) / 2);
      g.label(x1 + 0.35, y1 + 0.45, 'A').label(x2 + 0.35, y2 + 0.45, 'B');
      holder.innerHTML = ''; holder.appendChild(g.svg);
      var len = Math.sqrt(dx * dx + dy * dy);
      if (dx === 0 && dy === 0) { label.innerHTML = 'A and B are the same point'; say.textContent = 'Move one of the points. Two different points are needed to fix a line.'; return; }
      label.innerHTML = dx === 0 ? I('x') + ' = ' + m(x1) : 'gradient = ' + Q.frac(m(dy), m(dx)) + ' = <strong>' + m(dy / dx) + '</strong><br>' + eq(dy / dx, Math.round((y1 - dy / dx * x1) * 1000) / 1000);
      say.textContent = (dx === 0 ? 'The points are one above the other, so the line is vertical. Its gradient is not defined and its equation is x = ' + m(x1) + '. ' : 'From A to B the line goes ' + m(Math.abs(dx)) + ' ' + (dx > 0 ? 'right' : 'left') + ' and ' + m(Math.abs(dy)) + ' ' + (dy >= 0 ? 'up' : 'down') + ' (the dashed triangle), so the gradient is ' + m(dy) + ' ÷ ' + m(dx) + ' = ' + m(dy / dx) + '. ') + 'The midpoint is the mean of the coordinates: (' + m((x1 + x2) / 2) + ', ' + m((y1 + y2) / 2) + '). The length of AB comes from Pythagoras on the same triangle: √(' + m(dx * dx) + ' + ' + m(dy * dy) + ') = ' + m(len) + '.';
    }
    draw();
  });
})();
