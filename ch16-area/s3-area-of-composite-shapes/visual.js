/* Visual for 16.3 Composite shapes: split into parts, or subtract what is missing. */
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
  ready('split', function (root) {
    var W0 = 12, H0 = 8, cw = 5, ch = 3, mode = 0, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    var row = chips(['Split into two', 'Subtract the corner'], function (i) { mode = i; draw(); });
    controls.appendChild(E.slider('Width of the missing corner', 1, 10, cw, function (v) { cw = v; draw(); }));
    controls.appendChild(E.slider('Height of the missing corner', 1, 6, ch, function (v) { ch = v; draw(); }));
    root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      row.mark(mode);
      var u = 22, x0 = 34, y0 = 24, svg = canvas(340, 230, 'An L-shape whose area is found in two ways'), xr = x0 + W0 * u, yb = y0 + H0 * u, xc = xr - cw * u, yc = y0 + ch * u;
      if (mode === 0) { add(svg, 'rect', { x: x0, y: y0, width: (W0 - cw) * u, height: H0 * u, style: 'fill:' + TEAL + ';' + LINE }); add(svg, 'rect', { x: xc, y: yc, width: cw * u, height: (H0 - ch) * u, style: 'fill:' + GOLD + ';' + LINE });
        add(svg, 'text', { x: (x0 + xc) / 2, y: (y0 + yb) / 2 + 4, style: TXT }, (W0 - cw) + ' × ' + H0); add(svg, 'text', { x: (xc + xr) / 2, y: (yc + yb) / 2 + 4, style: TXT }, cw + ' × ' + (H0 - ch)); }
      else { add(svg, 'path', { d: 'M' + x0 + ' ' + y0 + 'H' + xc + 'V' + yc + 'H' + xr + 'V' + yb + 'H' + x0 + 'Z', style: 'fill:' + TEAL + ';' + LINE }); add(svg, 'rect', { x: xc, y: y0, width: cw * u, height: ch * u, style: 'fill:#fff;' + DASH.replace('fill:none;', '') });
        add(svg, 'text', { x: (xc + xr) / 2, y: (y0 + yc) / 2 + 4, style: TXT }, cw + ' × ' + ch); }
      add(svg, 'text', { x: x0 + W0 * u / 2, y: yb + 16, style: TXT }, String(W0)); add(svg, 'text', { x: x0 - 12, y: y0 + H0 * u / 2 + 4, style: TXT }, String(H0));
      holder.innerHTML = ''; holder.appendChild(svg);
      var A = W0 * H0 - cw * ch;
      label.innerHTML = mode === 0 ? (W0 - cw) + ' × ' + H0 + ' + ' + cw + ' × ' + (H0 - ch) + ' = ' + (W0 - cw) * H0 + ' + ' + cw * (H0 - ch) + ' = <strong>' + A + '</strong>' : W0 + ' × ' + H0 + ' − ' + cw + ' × ' + ch + ' = ' + W0 * H0 + ' − ' + cw * ch + ' = <strong>' + A + '</strong>';
      say.textContent = mode === 0 ? 'A vertical cut splits the L-shape into two rectangles. Find each area and add them. The right-hand rectangle’s height is not labelled on the original shape: it is ' + H0 + ' − ' + ch + ' = ' + (H0 - ch) + '.' : 'Start with the whole ' + W0 + ' by ' + H0 + ' rectangle and take away the corner that is missing. Both methods give ' + A + ', so use whichever needs fewer missing lengths.';
    }
    draw();
  });
})();
