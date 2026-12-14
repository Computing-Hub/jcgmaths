/* Visual for 21.2 Cone, sphere and cylinder with the same radius and height: volumes in the ratio 1 : 2 : 3. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  var LINE = 'stroke:#1d2733;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', LILAC = '#e3d9f0', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733', DASH = 'fill:none;stroke:#1d2733;stroke-width:1.4;stroke-dasharray:5 4';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  function I(s) { return '<i>' + s + '</i>'; }
  function canvas(W, H, label, max) { return E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:' + (max || 24) + 'rem;margin:.6rem auto', role: 'img', 'aria-label': label }); }
  function chips(names, onPick) { var row = el('div', 'chip-row'), list = []; names.forEach(function (nm, i) { var c = el('button', 'chip', nm); c.type = 'button'; c.addEventListener('click', function () { onPick(i); }); list.push(c); row.appendChild(c); }); row.mark = function (k) { list.forEach(function (c, i) { c.setAttribute('aria-pressed', i === k ? 'true' : 'false'); }); }; return row; }

  ready('thirds', function (root) {
    var rad = 3, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Radius', 1, 6, rad, function (v) { rad = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var svg = canvas(340, 210, 'A cone, a sphere and a cylinder of the same width and height'), R = 38, y0 = 30, y1 = y0 + 2 * R, xs = [62, 170, 278];
      // cone
      add(svg, 'path', { d: 'M' + (xs[0] - R) + ' ' + y1 + 'L' + xs[0] + ' ' + y0 + 'L' + (xs[0] + R) + ' ' + y1 + 'A' + R + ' 9 0 0 1 ' + (xs[0] - R) + ' ' + y1 + 'Z', style: 'fill:' + GOLD + ';' + LINE });
      // sphere
      add(svg, 'circle', { cx: xs[1], cy: y0 + R, r: R, style: 'fill:' + TEAL + ';' + LINE }); add(svg, 'ellipse', { cx: xs[1], cy: y0 + R, rx: R, ry: 9, style: DASH });
      // cylinder
      add(svg, 'path', { d: 'M' + (xs[2] - R) + ' ' + y0 + 'V' + y1 + 'A' + R + ' 9 0 0 0 ' + (xs[2] + R) + ' ' + y1 + 'V' + y0, style: 'fill:' + LILAC + ';' + LINE }); add(svg, 'ellipse', { cx: xs[2], cy: y0, rx: R, ry: 9, style: 'fill:' + LILAC + ';' + LINE });
      var k = [2 * rad * rad * rad / 3, 4 * rad * rad * rad / 3, 2 * rad * rad * rad], names = ['cone', 'sphere', 'cylinder'], cols = [GOLD, TEAL, LILAC];
      for (var i = 0; i < 3; i++) { add(svg, 'text', { x: xs[i], y: 128, style: TXT }, names[i]); add(svg, 'rect', { x: xs[i] - 30, y: 196 - (i + 1) * 16, width: 60, height: (i + 1) * 16, style: 'fill:' + cols[i] + ';stroke:#1d2733;stroke-width:1.5' }); add(svg, 'text', { x: xs[i], y: 190, style: TXT }, m(k[i]) + 'π'); }
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = 'radius ' + rad + ', height ' + 2 * rad + '<br>cone <strong>' + (k[0] * Math.PI).toFixed(1) + '</strong> &nbsp; sphere <strong>' + (k[1] * Math.PI).toFixed(1) + '</strong> &nbsp; cylinder <strong>' + (k[2] * Math.PI).toFixed(1) + '</strong>';
      say.textContent = 'All three solids have radius ' + rad + ' and are ' + 2 * rad + ' tall, so the cone and the sphere fit exactly inside the cylinder. Cylinder: π × ' + rad + '² × ' + 2 * rad + ' = ' + m(k[2]) + 'π. Cone: one third of that, ' + m(k[0]) + 'π. Sphere: (4/3) × π × ' + rad + '³ = ' + m(k[1]) + 'π, which is two thirds of the cylinder. The volumes are always in the ratio 1 : 2 : 3, whatever the radius.';
    }
    draw();
  });
})();
