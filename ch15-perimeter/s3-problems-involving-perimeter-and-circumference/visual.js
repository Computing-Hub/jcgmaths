/* Visual for 15.3 A running track: two straights and two semicircles. */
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
  ready('track', function (root) {
    var L = 80, dm = 60, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Length of each straight (m)', 2, 12, L / 10, function (v) { L = v * 10; draw(); }, function (v) { return v * 10; }));
    controls.appendChild(E.slider('Diameter of the ends (m)', 2, 8, dm / 10, function (v) { dm = v * 10; draw(); }, function (v) { return v * 10; }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = 1.5, W = 340, H = 170, R = dm * u / 2, x0 = (W - L * u) / 2, y0 = (H - dm * u) / 2, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:26rem;margin:.6rem auto', role: 'img', 'aria-label': 'A running track' });
      add(svg, 'path', { d: 'M' + x0 + ' ' + y0 + 'H' + (x0 + L * u) + 'A' + R + ' ' + R + ' 0 0 1 ' + (x0 + L * u) + ' ' + (y0 + dm * u) + 'H' + x0 + 'A' + R + ' ' + R + ' 0 0 1 ' + x0 + ' ' + y0 + 'Z', style: 'fill:' + TEAL + ';stroke:#d2472a;stroke-width:3' });
      add(svg, 'line', { x1: x0, y1: y0, x2: x0, y2: y0 + dm * u, style: 'stroke:#1d2733;stroke-width:1.5;stroke-dasharray:5 4' }); add(svg, 'line', { x1: x0 + L * u, y1: y0, x2: x0 + L * u, y2: y0 + dm * u, style: 'stroke:#1d2733;stroke-width:1.5;stroke-dasharray:5 4' });
      add(svg, 'text', { x: W / 2, y: y0 - 7, style: TXT }, L + ' m'); add(svg, 'text', { x: x0 + 22, y: H / 2 + 4, style: TXT }, dm + ' m');
      holder.innerHTML = ''; holder.appendChild(svg);
      var lap = 2 * L + Math.PI * dm;
      label.innerHTML = '2 × ' + L + ' + π × ' + dm + ' = <strong>' + lap.toFixed(1) + ' m</strong>';
      say.textContent = 'One lap follows the red line. The two straights are ' + L + ' m each: ' + 2 * L + ' m. The two curved ends are semicircles, and two semicircles make one whole circle of diameter ' + dm + ' m, with circumference π × ' + dm + ' = ' + (Math.PI * dm).toFixed(1) + ' m. The dashed lines are inside the shape, so they are not part of the perimeter.';
    }
    draw();
  });
})();
