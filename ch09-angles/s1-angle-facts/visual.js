/* Visual for 9.1 Angle facts: two crossing lines and the four angles they make. */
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
  ready('cross', function (root) {
    var a = 50, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Angle', 15, 165, a, function (v) { a = v; draw(); }, function (v) { return v + '°'; }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var W = 320, H = 220, cx = 160, cy = 110, L = 135, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:22rem;margin:.6rem auto', role: 'img', 'aria-label': 'Two straight lines crossing' });
      sector(svg, cx, cy, 0, a, 30, TEAL, a + '°'); sector(svg, cx, cy, 180, 180 + a, 30, TEAL, a + '°'); sector(svg, cx, cy, a, 180, 22, GOLD, (180 - a) + '°'); sector(svg, cx, cy, 180 + a, 360, 22, GOLD, (180 - a) + '°');
      add(svg, 'line', { x1: cx - L, y1: cy, x2: cx + L, y2: cy, style: LINE });
      var dx = Math.min(L, 95 / Math.max(0.05, Math.sin(a * RAD))) * Math.cos(a * RAD), dy = Math.min(L, 95 / Math.max(0.05, Math.sin(a * RAD))) * Math.sin(a * RAD);
      add(svg, 'line', { x1: cx - dx, y1: cy + dy, x2: cx + dx, y2: cy - dy, style: LINE });
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = a + '° + ' + (180 - a) + '° = <strong>180°</strong><br>' + a + '° + ' + (180 - a) + '° + ' + a + '° + ' + (180 - a) + '° = <strong>360°</strong>';
      say.textContent = 'Angles facing each other across the crossing are vertically opposite and equal: the two green angles are both ' + a + '° and the two yellow angles are both ' + (180 - a) + '°. A green and a yellow angle sit together on a straight line, so they add up to 180°. All four go once round the point: 360°.';
    }
    draw();
  });
})();
