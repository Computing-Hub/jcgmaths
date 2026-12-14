/* Visual for 8.6 Iteration: each answer is fed back in, stepping towards the solution. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  ready('cobweb', function (root) {
    var x1 = 1, n = 3, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    function gfn(x) { return Math.sqrt(2 * x + 8); }
    controls.appendChild(E.slider('Starting value, <i>x</i>₁', 0, 9, x1, function (v) { x1 = v; draw(); }));
    controls.appendChild(E.slider('Number of steps', 1, 6, n, function (v) { n = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var g = E.plot({ xmin: 0, xmax: 10, ymin: 0, ymax: 10, label: 'The iteration shown as steps between two graphs' });
      g.curve(function (x) { return x; }, 'second').curve(gfn);
      var x = x1, vals = [x1], i;
      for (i = 0; i < n; i++) { var y = gfn(x); g.line(x, i === 0 ? 0 : x, x, y).line(x, y, y, y); x = y; vals.push(x); }
      g.point(x, x);
      holder.innerHTML = ''; holder.appendChild(g.svg);
      label.innerHTML = vals.map(function (v, j) { return '<span style="white-space:nowrap"><i>x</i><sub>' + (j + 1) + '</sub> = ' + (j === 0 ? v : v.toFixed(4)) + '</span>'; }).join(' &nbsp; ');
      say.textContent = 'The rule is: next x = √(2 × x + 8). Go up to the green curve to work out the next value, then across to the red line y = x to feed it back in. The steps close in on x = 4, where the two graphs cross. That is the solution of x = √(2x + 8), which is the same as x² − 2x − 8 = 0.';
    }
    draw();
  });
})();
