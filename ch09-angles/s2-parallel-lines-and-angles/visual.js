/* Visual for 9.2 Parallel lines: alternate, corresponding and co-interior angles. */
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
  ready('parallel', function (root) {
    var a = 60, mode = 0, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls'), row = el('div', 'chip-row'), chips = [];
    var NAMES = ['Alternate', 'Corresponding', 'Co-interior'];
    NAMES.forEach(function (nm, i) { var c = el('button', 'chip', nm); c.type = 'button'; c.addEventListener('click', function () { mode = i; draw(); }); chips.push(c); row.appendChild(c); });
    controls.appendChild(E.slider('Angle of the crossing line', 30, 150, a, function (v) { a = v; draw(); }, function (v) { return v + '°'; }));
    root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      chips.forEach(function (c, i) { c.setAttribute('aria-pressed', i === mode ? 'true' : 'false'); });
      var W = 320, H = 230, y1 = 70, y2 = 160, cxm = 160, t = 1 / Math.tan(a * RAD), x1 = cxm + 45 * t, x2 = cxm - 45 * t;   // crossing points on top and bottom lines
      var svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:22rem;margin:.6rem auto', role: 'img', 'aria-label': 'A line crossing two parallel lines' });
      // angle a is measured at each crossing between the line going right (east) and the crossing line going up
      if (mode === 0) { sector(svg, x1, y1, 180, 180 + a, 26, TEAL, a + '°'); sector(svg, x2, y2, 0, a, 26, TEAL, a + '°'); }
      if (mode === 1) { sector(svg, x1, y1, 0, a, 26, TEAL, a + '°'); sector(svg, x2, y2, 0, a, 26, TEAL, a + '°'); }
      if (mode === 2) { sector(svg, x1, y1, 180 + a, 360, 26, GOLD, (180 - a) + '°'); sector(svg, x2, y2, 0, a, 26, TEAL, a + '°'); }
      add(svg, 'line', { x1: 15, y1: y1, x2: W - 15, y2: y1, style: LINE }); add(svg, 'line', { x1: 15, y1: y2, x2: W - 15, y2: y2, style: LINE });
      [y1, y2].forEach(function (y) { add(svg, 'path', { d: 'M' + (W - 52) + ' ' + (y - 6) + 'L' + (W - 42) + ' ' + y + 'L' + (W - 52) + ' ' + (y + 6), style: 'fill:none;' + LINE }); });
      add(svg, 'line', { x1: cxm + 100 * t, y1: 15, x2: cxm - 100 * t, y2: 215, style: LINE });
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = mode === 2 ? a + '° + ' + (180 - a) + '° = <strong>180°</strong>' : a + '° = <strong>' + a + '°</strong>';
      say.textContent = ['Alternate angles are between the parallel lines, on opposite sides of the crossing line. They sit in the corners of a Z shape and are equal.', 'Corresponding angles are in the same position at each crossing. They sit under the arms of an F shape and are equal.', 'Co-interior angles are between the parallel lines, on the same side of the crossing line. They sit inside a C shape and add up to 180°.'][mode] + ' The arrows mark the lines as parallel.';
    }
    draw();
  });
})();
