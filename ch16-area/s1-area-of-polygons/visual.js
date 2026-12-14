/* Visual for 16.1 Area of polygons: a parallelogram is a rectangle with a triangle moved. */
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
  ready('shear', function (root) {
    var bb = 9, h = 5, off = 3, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Base', 4, 10, bb, function (v) { bb = v; draw(); }));
    controls.appendChild(E.slider('Perpendicular height', 2, 7, h, function (v) { h = v; draw(); }));
    controls.appendChild(E.slider('Lean', 0, 4, off, function (v) { off = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = 21, x0 = 22, y1 = 178, y0 = y1 - h * u, svg = canvas(340, 200, 'A parallelogram and the rectangle with the same base and height');
      add(svg, 'path', { d: 'M' + x0 + ' ' + y1 + 'H' + (x0 + bb * u) + 'L' + (x0 + (bb + off) * u) + ' ' + y0 + 'H' + (x0 + off * u) + 'Z', style: 'fill:' + TEAL + ';' + LINE });
      if (off > 0) {
        add(svg, 'path', { d: 'M' + x0 + ' ' + y1 + 'L' + (x0 + off * u) + ' ' + y0 + 'V' + y1 + 'Z', style: 'fill:' + GOLD + ';' + LINE });
        add(svg, 'path', { d: 'M' + (x0 + bb * u) + ' ' + y1 + 'L' + (x0 + (bb + off) * u) + ' ' + y0 + 'V' + y1 + 'Z', style: DASH });
      }
      add(svg, 'line', { x1: x0 + off * u, y1: y0, x2: x0 + off * u, y2: y1, style: 'stroke:#1d2733;stroke-width:1.5;stroke-dasharray:4 3' });
      add(svg, 'text', { x: x0 + bb * u / 2, y: y1 + 15, style: TXT }, 'base ' + bb); add(svg, 'text', { x: x0 + off * u + 30, y: (y0 + y1) / 2 + 4, style: TXT }, 'height ' + h);
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = 'Parallelogram: ' + bb + ' × ' + h + ' = <strong>' + bb * h + '</strong><br>Triangle with the same base and height: <strong>' + m(bb * h / 2) + '</strong>';
      say.textContent = off === 0 ? 'With no lean the parallelogram is a rectangle: base × height = ' + bb * h + '. Now add some lean.' : 'Slide the yellow triangle from the left end into the dashed space on the right, and the parallelogram becomes a rectangle ' + bb + ' wide and ' + h + ' high. Nothing was added or removed, so the area is base × perpendicular height = ' + bb * h + ', however far it leans. A diagonal cuts the parallelogram into two equal triangles, which is why a triangle is half of base × height.';
    }
    draw();
  });
})();
