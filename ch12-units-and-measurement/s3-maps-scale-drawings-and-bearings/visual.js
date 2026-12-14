/* Visual for 12.3 Bearings: measured clockwise from north, written with three figures. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 1000) / 1000).replace('-', '−'); }
  var RAD = Math.PI / 180, LINE = 'stroke:#1d2733;stroke-width:2.5;stroke-linecap:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', CORAL = '#f3b8a8', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  ready('bearing', function (root) {
    var a = 60, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    function three(n) { return (n < 10 ? '00' : n < 100 ? '0' : '') + n + '°'; }
    controls.appendChild(E.slider('Bearing of B from A', 0, 71, a / 5, function (x) { a = x * 5; draw(); }, function (x) { return three(x * 5); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var W = 320, H = 300, ax = 160, ay = 150, L = 95, bx = ax + L * Math.sin(a * RAD), by = ay - L * Math.cos(a * RAD), back = (a + 180) % 360;
      var svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:21rem;margin:.6rem auto', role: 'img', 'aria-label': 'A bearing diagram' });
      function arc(cx, cy, ang, rad, colour) { if (ang <= 0) return; var ex = cx + rad * Math.sin(ang * RAD), ey = cy - rad * Math.cos(ang * RAD); add(svg, 'path', { d: 'M' + cx + ' ' + cy + 'L' + cx + ' ' + (cy - rad) + 'A' + rad + ' ' + rad + ' 0 ' + (ang > 180 ? 1 : 0) + ' 1 ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + 'Z', style: 'fill:' + colour + ';stroke:#1d2733;stroke-width:1' }); }
      arc(ax, ay, a, 30, TEAL); arc(bx, by, back, 22, GOLD);
      add(svg, 'line', { x1: ax, y1: ay, x2: ax, y2: ay - 60, style: LINE }); add(svg, 'line', { x1: bx, y1: by, x2: bx, y2: by - 50, style: LINE });
      add(svg, 'text', { x: ax, y: ay - 66, style: TXT }, 'N'); add(svg, 'text', { x: bx, y: by - 56, style: TXT }, 'N');
      add(svg, 'line', { x1: ax, y1: ay, x2: bx, y2: by, style: 'stroke:#d2472a;stroke-width:3;stroke-linecap:round' });
      add(svg, 'circle', { cx: ax, cy: ay, r: 5, class: 'plot-point' }); add(svg, 'circle', { cx: bx, cy: by, r: 5, class: 'plot-point' });
      add(svg, 'text', { x: ax - 14, y: ay + 18, style: TXT }, 'A'); var mid = (back + 360) / 2; add(svg, 'text', { x: bx + 36 * Math.sin(mid * RAD), y: by - 36 * Math.cos(mid * RAD) + 4, style: TXT }, 'B');
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = 'B from A: <strong>' + three(a) + '</strong><br>A from B: <strong>' + three(back) + '</strong>';
      say.textContent = 'Stand at A facing north and turn clockwise until you face B: that turn (green) is the bearing of B from A. For the return journey, stand at B, face north and turn clockwise to face A (yellow). The two north lines are parallel, so the two bearings always differ by 180°.';
    }
    draw();
  });
})();
