/* Visual for 21.3 A pyramid fills one third of the cuboid around it. */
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

  ready('pyr', function (root) {
    var s = 6, h = 6, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Side of the square base', 2, 9, s, function (v) { s = v; draw(); })); controls.appendChild(E.slider('Height', 2, 9, h, function (v) { h = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = 13, svg = canvas(320, 220, 'A pyramid inside a cuboid with the same base and height', 20), x0 = 60, yb = 200, dx = s * u * 0.5, dy = s * u * 0.3, W = s * u, H = h * u;
      var A = [x0, yb], B = [x0 + W, yb], Cc = [x0 + W + dx, yb - dy], D = [x0 + dx, yb - dy], top = function (p) { return [p[0], p[1] - H]; }, apex = [x0 + (W + dx) / 2, yb - dy / 2 - H];
      function ln(p, q, st) { add(svg, 'line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], style: st }); }
      [[A, D], [D, Cc], [D, top(D)]].forEach(function (e) { ln(e[0], e[1], DASH); });
      add(svg, 'path', { d: 'M' + A.join(' ') + 'L' + B.join(' ') + 'L' + apex.join(' ') + 'Z', style: 'fill:' + TEAL + ';fill-opacity:.8;' + LINE }); add(svg, 'path', { d: 'M' + B.join(' ') + 'L' + Cc.join(' ') + 'L' + apex.join(' ') + 'Z', style: 'fill:#8fcfc5;fill-opacity:.8;' + LINE });
      [[A, B], [B, Cc], [A, top(A)], [B, top(B)], [Cc, top(Cc)], [top(A), top(B)], [top(B), top(Cc)], [top(Cc), top(D)], [top(D), top(A)]].forEach(function (e) { ln(e[0], e[1], 'stroke:#6b4a8a;stroke-width:1.6'); });
      add(svg, 'text', { x: x0 + W / 2, y: yb + 15, style: TXT }, String(s)); add(svg, 'text', { x: x0 - 12, y: yb - H / 2, style: TXT }, String(h));
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = 'Cuboid: ' + s + ' × ' + s + ' × ' + h + ' = ' + s * s * h + '<br>Pyramid: ' + Q.frac(1, 3) + ' × ' + s * s + ' × ' + h + ' = <strong>' + m(s * s * h / 3) + '</strong>';
      say.textContent = 'The pyramid has the same square base and the same height as the purple cuboid drawn around it, but it narrows to a point, so it takes up much less space: exactly one third. (When the height is half the side of the base, six such pyramids fit together, points to the centre, to make a cube. That is one way to see where the third comes from.) Volume = ⅓ × base area × height = ⅓ × ' + s * s + ' × ' + h + ' = ' + m(s * s * h / 3) + '.';
    }
    draw();
  });
})();
