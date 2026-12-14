/* Visual for 5.2 Symmetry: mirror lines of a shape, and a rotating copy to find the order of rotational symmetry. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function reg(n, R) { var out = []; for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; out.push([R * Math.cos(a), R * Math.sin(a)]); } return out; }
  // name -> [vertices, mirror-line angles in degrees (measured from the x axis), order of rotation]
  var SHAPES = {
    'Equilateral triangle': [reg(3, 80), [90, 30, 150], 3], 'Square': [reg(4, 85).map(function (p) { var c = Math.SQRT1_2; return [p[0] * c - p[1] * c, p[0] * c + p[1] * c]; }), [0, 45, 90, 135], 4],
    'Rectangle': [[[-90, -50], [90, -50], [90, 50], [-90, 50]], [0, 90], 2], 'Rhombus': [[[0, -55], [90, 0], [0, 55], [-90, 0]], [0, 90], 2],
    'Parallelogram': [[[-60, -45], [95, -45], [60, 45], [-95, 45]], [], 2], 'Kite': [[[0, -80], [55, -20], [0, 85], [-55, -20]], [90], 1],
    'Isosceles triangle': [[[0, -85], [55, 70], [-55, 70]], [90], 1], 'Regular pentagon': [reg(5, 85), [90, 18, 54, 126, 162], 5], 'Regular hexagon': [reg(6, 85), [0, 30, 60, 90, 120, 150], 6]
  };
  ready('symmetry', function (root) {
    var name = 'Square', turn = 0, bar = el('div', 'chip-row'), holder = el('div'), say = el('p', 'nl-say');
    Object.keys(SHAPES).forEach(function (k) { var btn = el('button', 'chip', k); btn.type = 'button'; btn.setAttribute('data-n', k); btn.addEventListener('click', function () { name = k; turn = 0; slider.set(0); draw(); }); bar.appendChild(btn); });
    var slider = E.slider('Turn the copy', 0, 72, 0, function (v) { turn = v * 5; draw(); }, function (v) { return v * 5 + '°'; });
    root.appendChild(bar); root.appendChild(slider); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var s = SHAPES[name], pts = s[0].map(function (p) { return (120 + p[0]) + ',' + (115 + p[1]); }).join(' ');
      var svg = E.svg('svg', { viewBox: '0 0 240 230', class: 'bar-svg geo-svg', role: 'img', 'aria-label': name });
      svg.appendChild(E.svg('polygon', { points: pts, class: 'geo-shape' }));
      s[1].forEach(function (deg) { var a = deg * Math.PI / 180; svg.appendChild(E.svg('line', { x1: 120 - 110 * Math.cos(a), y1: 115 + 110 * Math.sin(a), x2: 120 + 110 * Math.cos(a), y2: 115 - 110 * Math.sin(a), class: 'geo-dash' })); });
      svg.appendChild(E.svg('polygon', { points: pts, class: 'geo-ghost', transform: 'rotate(' + turn + ' 120 115)' }));
      var mark = s[0][0], a = turn * Math.PI / 180;
      svg.appendChild(E.svg('circle', { cx: 120 + mark[0] * Math.cos(a) - mark[1] * Math.sin(a), cy: 115 + mark[0] * Math.sin(a) + mark[1] * Math.cos(a), r: 5, class: 'geo-dot-hi' }));
      holder.innerHTML = ''; holder.appendChild(svg);
      Array.prototype.forEach.call(bar.children, function (btn) { btn.setAttribute('aria-pressed', btn.getAttribute('data-n') === name ? 'true' : 'false'); });
      var step = 360 / s[2], fits = turn % step === 0;
      say.textContent = name + ': ' + s[1].length + ' line' + (s[1].length === 1 ? '' : 's') + ' of symmetry (dashed) and rotational symmetry of order ' + s[2] + '. ' + (s[2] === 1 ? 'The red copy only fits again after a full 360° turn.' : 'The red copy fits exactly every ' + step + '°. ') + (fits ? (turn === 0 || turn === 360 ? '' : ' At ' + turn + '° it fits.') : ' At ' + turn + '° it does not fit.');
    }
    draw();
  });
})();
