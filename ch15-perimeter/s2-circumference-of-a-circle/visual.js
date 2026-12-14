/* Visual for 15.2 Circumference: a circle unrolled is a little more than three diameters long. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  var LINE = 'stroke:#1d2733;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  function I(s) { return '<i>' + s + '</i>'; }
  ready('unroll', function (root) {
    var dm = 6, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Diameter', 2, 10, dm, function (v) { dm = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = 9.5, W = 340, H = 190, R = dm * u / 2, cx = 20 + R, cy = 100 - R, y = 100, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:26rem;margin:.6rem auto', role: 'img', 'aria-label': 'A circle and its circumference laid out straight' });
      add(svg, 'circle', { cx: cx, cy: cy, r: R, style: 'fill:' + TEAL + ';stroke:#d2472a;stroke-width:3' }); add(svg, 'line', { x1: cx - R, y1: cy, x2: cx + R, y2: cy, style: 'stroke:#1d2733;stroke-width:2;stroke-dasharray:5 4' });
      add(svg, 'text', { x: cx, y: cy - 5, style: TXT }, 'd = ' + dm);
      var x0 = 20, yy = 140;
      add(svg, 'line', { x1: x0, y1: yy, x2: x0 + Math.PI * dm * u, y2: yy, style: 'stroke:#d2472a;stroke-width:4;stroke-linecap:round' });
      for (var i = 0; i < 3; i++) { add(svg, 'rect', { x: x0 + i * dm * u, y: yy + 10, width: dm * u, height: 14, style: 'fill:' + (i % 2 ? '#fff' : GOLD) + ';stroke:#1d2733;stroke-width:1.5' }); add(svg, 'text', { x: x0 + (i + 0.5) * dm * u, y: yy + 21, style: TXT }, 'd'); }
      add(svg, 'rect', { x: x0 + 3 * dm * u, y: yy + 10, width: (Math.PI - 3) * dm * u, height: 14, style: 'fill:#e3d9f0;stroke:#1d2733;stroke-width:1.5' });
      add(svg, 'text', { x: x0 + Math.PI * dm * u / 2, y: yy - 9, style: TXT }, 'circumference');
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = I('C') + ' = π × ' + dm + ' = <strong>' + (Math.PI * dm).toFixed(1) + '</strong> (to 1 d.p.)';
      say.textContent = 'The red edge of the circle is laid out as a straight red line. Underneath are three diameters, and a small extra piece (purple). Whatever the size of the circle, the circumference is always the same number of diameters: 3.14159…, called π. So C = π × d, and here that is π × ' + dm + ' = ' + (Math.PI * dm).toFixed(2) + '.';
    }
    draw();
  });
})();
