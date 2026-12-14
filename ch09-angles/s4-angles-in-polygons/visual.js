/* Visual for 9.4 Angles in polygons: split into triangles from one corner. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  var RAD = Math.PI / 180;
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  // filled angle sector at (cx, cy) from direction a1 to a2 (degrees, anticlockwise from east), with a label
  function sector(svg, cx, cy, a1, a2, rad, colour, text) {
    var x1 = cx + rad * Math.cos(a1 * RAD), y1 = cy - rad * Math.sin(a1 * RAD), x2 = cx + rad * Math.cos(a2 * RAD), y2 = cy - rad * Math.sin(a2 * RAD), mid = (a1 + a2) / 2;
    add(svg, 'path', { d: 'M' + cx + ' ' + cy + 'L' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'A' + rad + ' ' + rad + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ' 0 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + 'Z', style: 'fill:' + colour + ';stroke:#1d2733;stroke-width:1' });
    if (text) add(svg, 'text', { x: cx + (rad + 15) * Math.cos(mid * RAD), y: cy - (rad + 15) * Math.sin(mid * RAD) + 4, style: 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733' }, text);
  }
  var LINE = 'stroke:#1d2733;stroke-width:2.5;stroke-linecap:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', CORAL = '#f3b8a8';
  ready('poly', function (root) {
    var n = 5, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Number of sides', 3, 12, n, function (v) { n = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var W = 300, H = 250, cx = 140, cy = 128, R = 100, pts = [], i, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:20rem;margin:.6rem auto', role: 'img', 'aria-label': 'A regular polygon split into triangles' });
      for (i = 0; i < n; i++) { var ang = (-90 + 180 / n + 360 * i / n) * RAD; pts.push([cx + R * Math.cos(ang), cy - R * Math.sin(ang)]); }
      // pts[0] and pts[n-1] sit on the bottom edge; exterior angle is shown at pts[n-1]... the bottom edge runs between pts[0] (left) and pts[n - 1]
      var P = pts[0], Qp = pts[n - 1], ext = 360 / n;
      var left = Qp, right = P;
      sector(svg, right[0], right[1], 0, ext, 26, GOLD, m(ext) + '°'); sector(svg, right[0], right[1], ext, 180, 18, TEAL, '');
      add(svg, 'path', { d: 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z', style: 'fill:rgba(191,227,221,.35);' + LINE + ';stroke-linejoin:round' });
      for (i = 2; i < n - 1; i++) add(svg, 'line', { x1: left[0], y1: left[1], x2: pts[i - 1][0], y2: pts[i - 1][1], style: 'stroke:#6b4a8a;stroke-width:1.8;stroke-dasharray:5 4' });
      add(svg, 'line', { x1: right[0], y1: right[1], x2: Math.min(W - 6, right[0] + 60), y2: right[1], style: 'stroke:#1d2733;stroke-width:2;stroke-dasharray:6 5' });
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = '(' + n + ' − 2) × 180° = <strong>' + (n - 2) * 180 + '°</strong><br>interior <strong>' + m(180 - ext) + '°</strong>, exterior <strong>' + m(ext) + '°</strong>';
      say.textContent = 'Dashed lines from one corner split the ' + n + '-sided polygon into ' + (n - 2) + ' triangle' + (n === 3 ? '' : 's') + ', so the interior angles add up to ' + (n - 2) + ' × 180 = ' + (n - 2) * 180 + '°. In a regular polygon every exterior angle (yellow) is 360 ÷ ' + n + ' = ' + m(ext) + '°, and each interior angle (green) is 180 − ' + m(ext) + ' = ' + m(180 - ext) + '°.';
    }
    draw();
  });
})();
