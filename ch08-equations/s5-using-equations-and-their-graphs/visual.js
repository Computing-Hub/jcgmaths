/* Visual for 8.5 Using equations and their graphs: two cost lines and where they cross. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  ready('costs', function (root) {
    var fee = 20, ra = 3, rb = 5, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('A: joining fee (£)', 0, 8, fee / 5, function (v) { fee = v * 5; draw(); }, function (v) { return v * 5; }));
    controls.appendChild(E.slider('A: cost per visit (£)', 1, 6, ra, function (v) { ra = v; draw(); }));
    controls.appendChild(E.slider('B: cost per visit (£)', 1, 8, rb, function (v) { rb = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var g = E.plot({ xmin: 0, xmax: 20, ymin: 0, ymax: 100, xstep: 2, ystep: 10, xlabel: 2, ylabel: 2, label: 'Cost against number of visits for two gyms' });
      g.curve(function (v) { return fee + ra * v; }).curve(function (v) { return rb * v; }, 'second');
      var v = rb > ra ? fee / (rb - ra) : null;
      if (v !== null && v <= 20 && rb * v <= 100) g.line(v, 0, v, rb * v).point(v, rb * v);
      holder.innerHTML = ''; holder.appendChild(g.svg);
      label.innerHTML = 'A (green): <i>C</i> = ' + (fee ? fee + ' + ' : '') + ra + '<i>v</i><br>B (red): <i>C</i> = ' + rb + '<i>v</i>';
      say.textContent = v === null ? (fee === 0 && ra === rb ? 'The two gyms charge exactly the same, so the lines lie on top of each other.' : 'Gym B is never dearer per visit and has no fee, so the lines do not cross after the start: B is always the cheaper choice.') : fee === 0 ? 'With no joining fee both lines start at zero, and A is cheaper for every visit.' : 'The lines cross at ' + m(v) + ' visits, where both gyms cost £' + m(rb * v) + '. That comes from solving ' + fee + ' + ' + ra + 'v = ' + rb + 'v. For fewer visits B is cheaper; for more visits A is cheaper.';
    }
    draw();
  });
})();
