/* Visual for 18.3 Parallel lines share a gradient; perpendicular gradients multiply to −1. */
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
  ready('pair', function (root) {
    var M = [[1, 1], [2, 1], [3, 1], [1, 2], [1, 3], [-1, 1], [-2, 1], [-1, 2], [2, 3], [-3, 2]], mi = 1, c = 3, mode = 0, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    var row = chips(['Parallel', 'Perpendicular'], function (i) { mode = i; draw(); });
    function fs(n, dd) { return dd === 1 ? m(n) : (n < 0 ? '−' : '') + Math.abs(n) + '/' + dd; }
    function fh(n, dd) { return dd === 1 ? m(n) : (n < 0 ? '−' : '') + Q.frac(Math.abs(n), dd); }
    controls.appendChild(E.slider('Gradient of the green line', 0, M.length - 1, mi, function (v) { mi = v; draw(); }, function (v) { return fs(M[v][0], M[v][1]); }));
    controls.appendChild(E.slider('Shift the red line', -4, 4, c, function (v) { c = v; draw(); }, m));
    root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      row.mark(mode);
      var n = M[mi][0], dd = M[mi][1], g1 = n / dd, pn = n < 0 ? dd : -dd, pd = Math.abs(n), g2 = mode === 0 ? g1 : pn / pd, g = sq('Two lines');
      g.curve(function (x) { return g1 * x; }).curve(function (x) { return g2 * x + c; }, 'second');
      holder.innerHTML = ''; holder.appendChild(g.svg);
      label.innerHTML = 'Green: gradient <strong>' + fh(n, dd) + '</strong><br>Red: gradient <strong>' + (mode === 0 ? fh(n, dd) : fh(pn, pd)) + '</strong>';
      say.textContent = mode === 0 ? 'Both lines have gradient ' + fs(n, dd) + ', so they climb at exactly the same rate and never meet. Shifting the red line changes only its y-intercept (' + m(c) + '), not its direction.' + (c === 0 ? ' With the same intercept as well, the two lines are the same line.' : '') : 'The red line is at right angles to the green one. Its gradient is ' + fs(pn, pd) + ': the green gradient turned upside down with its sign changed. Multiply the two gradients: ' + fs(n, dd) + ' × ' + fs(pn, pd) + ' = −1. That is true for every pair of perpendicular lines (apart from horizontal and vertical ones).';
    }
    draw();
  });
})();
