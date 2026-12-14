/* Visual for 16.2 Area of circles: a little more than three squares on the radius. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 1000) / 1000).replace('-', '−'); }
  var LINE = 'stroke:#1d2733;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', LILAC = '#e3d9f0', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733', DASH = 'fill:none;stroke:#6b4a8a;stroke-width:1.8;stroke-dasharray:5 4';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  function I(s) { return '<i>' + s + '</i>'; }
  function canvas(W, H, label, max) { return E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:' + (max || 26) + 'rem;margin:.6rem auto', role: 'img', 'aria-label': label }); }
  function chips(names, onPick) { var row = el('div', 'chip-row'), list = []; names.forEach(function (nm, i) { var c = el('button', 'chip', nm); c.type = 'button'; c.addEventListener('click', function () { onPick(i); }); list.push(c); row.appendChild(c); }); row.mark = function (k) { list.forEach(function (c, i) { c.setAttribute('aria-pressed', i === k ? 'true' : 'false'); }); }; return row; }
  ready('circlearea', function (root) {
    var rad = 5, ang = 360, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Radius', 1, 10, rad, function (v) { rad = v; draw(); }));
    controls.appendChild(E.slider('Sector angle', 1, 12, 12, function (v) { ang = v * 30; draw(); }, function (v) { return v * 30 + '°'; }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var R = 80, cx = 120, cy = 100, svg = canvas(340, 200, 'A circle inside four squares, each with side equal to the radius');
      [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (p, i) { add(svg, 'rect', { x: cx - R + p[0] * R, y: cy - R + p[1] * R, width: R, height: R, style: 'fill:' + (i === 3 ? '#fff' : LILAC) + ';stroke:#1d2733;stroke-width:1.5' }); });
      if (ang >= 360) add(svg, 'circle', { cx: cx, cy: cy, r: R, style: 'fill:' + TEAL + ';fill-opacity:.85;stroke:#1d2733;stroke-width:2.5' });
      else { add(svg, 'circle', { cx: cx, cy: cy, r: R, style: 'fill:none;stroke:#1d2733;stroke-width:1.5;stroke-dasharray:5 4' }); var a = ang * Math.PI / 180; add(svg, 'path', { d: 'M' + cx + ' ' + cy + 'L' + (cx + R) + ' ' + cy + 'A' + R + ' ' + R + ' 0 ' + (ang > 180 ? 1 : 0) + ' 0 ' + (cx + R * Math.cos(a)).toFixed(1) + ' ' + (cy - R * Math.sin(a)).toFixed(1) + 'Z', style: 'fill:' + TEAL + ';fill-opacity:.85;' + LINE }); }
      add(svg, 'line', { x1: cx, y1: cy, x2: cx + R, y2: cy, style: 'stroke:#d2472a;stroke-width:3' }); add(svg, 'text', { x: cx + R / 2, y: cy + 15, style: TXT }, 'r = ' + rad);
      add(svg, 'text', { x: 270, y: 60, style: TXT }, 'one square'); add(svg, 'text', { x: 270, y: 76, style: TXT }, 'r² = ' + rad * rad);
      add(svg, 'text', { x: 270, y: 112, style: TXT }, 'circle'); add(svg, 'text', { x: 270, y: 128, style: TXT }, 'π × ' + rad * rad);
      holder.innerHTML = ''; holder.appendChild(svg);
      var A = Math.PI * rad * rad;
      label.innerHTML = ang >= 360 ? I('A') + ' = π × ' + rad + '² = <strong>' + A.toFixed(1) + '</strong>' : I('A') + ' = ' + Q.frac(ang, 360) + ' × π × ' + rad + '² = <strong>' + (A * ang / 360).toFixed(1) + '</strong>';
      say.textContent = 'Each small square has sides equal to the radius, so its area is r² = ' + rad * rad + '. Four of them (' + 4 * rad * rad + ') are too much: the corners stick out. The circle covers a little more than three of them: π × r² = ' + A.toFixed(1) + '.' + (ang < 360 ? ' The sector is ' + ang + '/360 of the circle, so its area is that fraction of ' + A.toFixed(1) + ': ' + (A * ang / 360).toFixed(1) + '.' : ' Reduce the angle to see a sector.');
    }
    draw();
  });
})();
