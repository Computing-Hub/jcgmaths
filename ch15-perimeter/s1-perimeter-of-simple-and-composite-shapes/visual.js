/* Visual for 15.1 Perimeter: cutting a corner out of a rectangle does not change the distance round. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  var LINE = 'stroke:#1d2733;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  function I(s) { return '<i>' + s + '</i>'; }
  ready('lshape', function (root) {
    var W0 = 12, H0 = 8, cw = 4, ch = 3, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Width of the cut', 0, 10, cw, function (v) { cw = v; draw(); }));
    controls.appendChild(E.slider('Height of the cut', 0, 6, ch, function (v) { ch = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = 22, x0 = 34, y0 = 24, W = 340, H = 230, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:26rem;margin:.6rem auto', role: 'img', 'aria-label': 'An L-shape made by cutting a corner from a rectangle' });
      var cut = cw > 0 && ch > 0, xr = x0 + W0 * u, yb = y0 + H0 * u, xc = xr - cw * u, yc = y0 + ch * u;
      add(svg, 'rect', { x: x0, y: y0, width: W0 * u, height: H0 * u, style: 'fill:none;stroke:#6b4a8a;stroke-width:1.5;stroke-dasharray:5 4' });
      add(svg, 'path', { d: cut ? 'M' + x0 + ' ' + y0 + 'H' + xc + 'V' + yc + 'H' + xr + 'V' + yb + 'H' + x0 + 'Z' : 'M' + x0 + ' ' + y0 + 'H' + xr + 'V' + yb + 'H' + x0 + 'Z', style: 'fill:' + TEAL + ';' + LINE });
      add(svg, 'text', { x: x0 + W0 * u / 2, y: yb + 16, style: TXT }, String(W0)); add(svg, 'text', { x: x0 - 12, y: y0 + H0 * u / 2 + 4, style: TXT }, String(H0));
      if (cut) { add(svg, 'text', { x: (x0 + xc) / 2, y: y0 - 7, style: TXT }, String(W0 - cw)); add(svg, 'text', { x: xc - 10, y: (y0 + yc) / 2 + 4, style: TXT }, String(ch)); add(svg, 'text', { x: (xc + xr) / 2, y: yc - 6, style: TXT }, String(cw)); add(svg, 'text', { x: xr + 12, y: (yc + yb) / 2 + 4, style: TXT }, String(H0 - ch)); }
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = cut ? (W0 - cw) + ' + ' + ch + ' + ' + cw + ' + ' + (H0 - ch) + ' + ' + W0 + ' + ' + H0 + ' = <strong>' + 2 * (W0 + H0) + '</strong>' : '2 × (' + W0 + ' + ' + H0 + ') = <strong>' + 2 * (W0 + H0) + '</strong>';
      say.textContent = cut ? 'The two horizontal pieces at the top (' + (W0 - cw) + ' and ' + cw + ') still add up to ' + W0 + ', and the two vertical pieces on the right (' + ch + ' and ' + (H0 - ch) + ') still add up to ' + H0 + '. So the perimeter stays at ' + 2 * (W0 + H0) + ', however big the cut. The area gets smaller, but the perimeter does not.' : 'With no cut, the shape is the full ' + W0 + ' by ' + H0 + ' rectangle with perimeter ' + 2 * (W0 + H0) + '. Now cut a corner out.';
    }
    draw();
  });
})();
