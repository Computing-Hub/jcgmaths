/* Visual for 20.1 Solids: faces, edges and vertices of prisms and pyramids. */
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

  ready('solids', function (root) {
    var n = 5, mode = 0, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    var row = chips(['Prism', 'Pyramid'], function (i) { mode = i; draw(); });
    controls.appendChild(E.slider('Sides of the base', 3, 8, n, function (v) { n = v; draw(); }));
    root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      row.mark(mode);
      var svg = canvas(300, 220, 'A ' + (mode ? 'pyramid' : 'prism') + ' with a ' + n + '-sided base', 18), cx = 150, by = 168, ty = 62, rx = 86, ry = 26, base = [], top = [], i;
      for (i = 0; i < n; i++) { var a = (2 * Math.PI * i / n) + Math.PI / 2 + Math.PI / n + 0.2; base.push([cx + rx * Math.cos(a), by + ry * Math.sin(a)]); top.push([cx + rx * Math.cos(a), ty + ry * Math.sin(a)]); }
      function poly(pts, style) { add(svg, 'path', { d: 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z', style: style }); }
      poly(base, 'fill:' + TEAL + ';fill-opacity:.6;' + LINE);
      if (mode === 0) { poly(top, 'fill:' + TEAL + ';fill-opacity:.6;' + LINE); for (i = 0; i < n; i++) add(svg, 'line', { x1: base[i][0], y1: base[i][1], x2: top[i][0], y2: top[i][1], style: LINE }); top.forEach(function (p) { add(svg, 'circle', { cx: p[0], cy: p[1], r: 3.5, style: 'fill:#f6a623;stroke:#1d2733' }); }); }
      else { for (i = 0; i < n; i++) add(svg, 'line', { x1: base[i][0], y1: base[i][1], x2: cx, y2: 30, style: LINE }); add(svg, 'circle', { cx: cx, cy: 30, r: 3.5, style: 'fill:#f6a623;stroke:#1d2733' }); }
      base.forEach(function (p) { add(svg, 'circle', { cx: p[0], cy: p[1], r: 3.5, style: 'fill:#f6a623;stroke:#1d2733' }); });
      holder.innerHTML = ''; holder.appendChild(svg);
      var F = mode ? n + 1 : n + 2, Ed = mode ? 2 * n : 3 * n, V = mode ? n + 1 : 2 * n;
      label.innerHTML = 'Faces <strong>' + F + '</strong> &nbsp; Edges <strong>' + Ed + '</strong> &nbsp; Vertices <strong>' + V + '</strong><br>' + F + ' + ' + V + ' − ' + Ed + ' = 2';
      say.textContent = mode === 0 ? 'A prism has two identical ends with ' + n + ' sides, joined by ' + n + ' rectangles: ' + n + ' + 2 = ' + F + ' faces. Edges: ' + n + ' round each end and ' + n + ' joining them, ' + Ed + ' in all. Vertices: ' + n + ' at each end, ' + V + ' in all.' + (n === 4 ? ' With a square or rectangular base this prism is a cuboid.' : '') + ' Faces plus vertices is always 2 more than edges.' : 'A pyramid has one base with ' + n + ' sides and ' + n + ' triangles meeting at a point: ' + F + ' faces. Edges: ' + n + ' round the base and ' + n + ' sloping up, ' + Ed + ' in all. Vertices: ' + n + ' round the base plus the top, ' + V + ' in all. Faces plus vertices is always 2 more than edges.';
    }
    draw();
  });
})();
