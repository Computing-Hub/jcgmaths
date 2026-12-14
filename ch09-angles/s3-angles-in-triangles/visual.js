/* Visual for 9.3 Angles in triangles: change two angles and the third follows. */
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
  ready('tri', function (root) {
    var A = 60, B = 50, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    var sB = E.slider('Angle at B', 20, 120, B, function (v) { B = v; fix(); draw(); }, function (v) { return v + '°'; });
    controls.appendChild(E.slider('Angle at A', 20, 120, A, function (v) { A = v; fix(); draw(); }, function (v) { return v + '°'; })); controls.appendChild(sB);
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function fix() { if (A + B > 160) { B = 160 - A; sB.set(B); } }
    function draw() {
      var Cc = 180 - A - B, W = 330, H = 220, ax = 40, ay = 180, bx = 230, by = 180, base = bx - ax;
      var lenAC = base * Math.sin(B * RAD) / Math.sin(Cc * RAD), cx = ax + lenAC * Math.cos(A * RAD), cy = ay - lenAC * Math.sin(A * RAD), k = 1;
      if (ay - cy > 150) { k = 150 / (ay - cy); }            // shrink tall triangles to fit
      bx = ax + base * k; cx = ax + (cx - ax) * k; cy = ay - (ay - cy) * k;
      var svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:22rem;margin:.6rem auto', role: 'img', 'aria-label': 'A triangle with its three angles' });
      sector(svg, ax, ay, 0, A, 24, TEAL, A + '°'); sector(svg, bx, by, 180 - B, 180, 24, GOLD, B + '°'); sector(svg, cx, cy, 180 + A, 360 - B, 20, CORAL, ''); sector(svg, bx, by, 0, 180 - B, 16, '#e3d9f0', '');
      add(svg, 'path', { d: 'M' + ax + ' ' + ay + 'L' + bx + ' ' + by + 'L' + cx.toFixed(1) + ' ' + cy.toFixed(1) + 'Z', style: 'fill:none;' + LINE });
      add(svg, 'line', { x1: bx, y1: by, x2: Math.min(W - 8, bx + 70), y2: by, style: 'stroke:#6b4a8a;stroke-width:2;stroke-dasharray:6 5' });
      add(svg, 'text', { x: cx, y: cy - 8, style: 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733' }, 'C ' + Cc + '°');
      add(svg, 'text', { x: ax - 12, y: ay + 16, class: 'bar-text' }, 'A'); add(svg, 'text', { x: bx, y: by + 16, class: 'bar-text' }, 'B');
      add(svg, 'text', { x: Math.min(W - 30, bx + 42), y: by - 22, style: 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#6b4a8a' }, (A + Cc) + '°');
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = A + '° + ' + B + '° + <strong>' + Cc + '°</strong> = 180°';
      say.textContent = 'Whatever the shape, the three angles add up to 180°, so the angle at C must be 180 − ' + A + ' − ' + B + ' = ' + Cc + '°. The dashed line extends the base past B. The exterior angle there is 180 − ' + B + ' = ' + (180 - B) + '°, which equals the two opposite interior angles added together: ' + A + ' + ' + Cc + '.' + (A === B || A === Cc || B === Cc ? ' Two angles are equal, so this triangle is isosceles' + (A === 60 && B === 60 ? ' (in fact equilateral).' : '.') : '');
    }
    draw();
  });
})();
