/* Visual for 5.4 Quadrilaterals: each special quadrilateral with its properties. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  var Q4 = {
    'Square': [[[-70, -70], [70, -70], [70, 70], [-70, 70]], ['4 equal sides', '4 right angles', '2 pairs of parallel sides', 'Diagonals equal, cross at 90° and bisect each other', '4 lines of symmetry, rotational symmetry of order 4']],
    'Rectangle': [[[-100, -55], [100, -55], [100, 55], [-100, 55]], ['Opposite sides equal', '4 right angles', '2 pairs of parallel sides', 'Diagonals equal and bisect each other', '2 lines of symmetry, rotational symmetry of order 2']],
    'Rhombus': [[[0, -60], [100, 0], [0, 60], [-100, 0]], ['4 equal sides', 'Opposite angles equal', '2 pairs of parallel sides', 'Diagonals cross at 90° and bisect each other', '2 lines of symmetry, rotational symmetry of order 2']],
    'Parallelogram': [[[-70, -50], [105, -50], [70, 50], [-105, 50]], ['Opposite sides equal', 'Opposite angles equal; neighbouring angles add to 180°', '2 pairs of parallel sides', 'Diagonals bisect each other', 'No lines of symmetry, rotational symmetry of order 2']],
    'Trapezium': [[[-50, -50], [45, -50], [100, 50], [-100, 50]], ['Exactly 1 pair of parallel sides', 'Angles between the parallel sides, on the same side, add to 180°', 'An isosceles trapezium has 1 line of symmetry']],
    'Kite': [[[0, -75], [60, -20], [0, 85], [-60, -20]], ['2 pairs of equal sides next to each other', '1 pair of equal angles', 'No parallel sides', 'Diagonals cross at 90°', '1 line of symmetry']]
  };
  ready('quad', function (root) {
    var name = 'Parallelogram', diag = true, bar = el('div', 'chip-row'), holder = el('div'), list = el('ul', 'prop-list');
    Object.keys(Q4).forEach(function (k) { var btn = el('button', 'chip', k); btn.type = 'button'; btn.setAttribute('data-n', k); btn.addEventListener('click', function () { name = k; draw(); }); bar.appendChild(btn); });
    var toggle = el('button', 'btn btn-quiet', 'Hide diagonals'); toggle.type = 'button'; toggle.addEventListener('click', function () { diag = !diag; toggle.textContent = diag ? 'Hide diagonals' : 'Show diagonals'; draw(); });
    root.appendChild(bar); root.appendChild(toggle); root.appendChild(holder); root.appendChild(list);
    function draw() {
      var s = Q4[name], P = s[0].map(function (p) { return [130 + p[0], 105 + p[1]]; });
      var svg = E.svg('svg', { viewBox: '0 0 260 210', class: 'bar-svg geo-svg', role: 'img', 'aria-label': name });
      svg.appendChild(E.svg('polygon', { points: P.map(function (p) { return p.join(','); }).join(' '), class: 'geo-shape' }));
      if (diag) { svg.appendChild(E.svg('line', { x1: P[0][0], y1: P[0][1], x2: P[2][0], y2: P[2][1], class: 'geo-dash' })); svg.appendChild(E.svg('line', { x1: P[1][0], y1: P[1][1], x2: P[3][0], y2: P[3][1], class: 'geo-dash' })); }
      holder.innerHTML = ''; holder.appendChild(svg);
      list.innerHTML = ''; s[1].forEach(function (t) { list.appendChild(el('li', null, t)); });
      Array.prototype.forEach.call(bar.children, function (btn) { btn.setAttribute('aria-pressed', btn.getAttribute('data-n') === name ? 'true' : 'false'); });
    }
    draw();
  });
})();
