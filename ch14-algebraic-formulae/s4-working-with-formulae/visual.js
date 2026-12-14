/* Visual for 14.4 Working with formulae: the area of a trapezium. */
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
  ready('trap', function (root) {
    var a = 4, bb = 8, h = 5, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Top side ' + I('a'), 1, 12, a, function (v) { a = v; draw(); }));
    controls.appendChild(E.slider('Bottom side ' + I('b'), 1, 12, bb, function (v) { bb = v; draw(); }));
    controls.appendChild(E.slider('Height ' + I('h'), 1, 8, h, function (v) { h = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = 12, W = 340, H = 150, x0 = 20, y1 = 130, y0 = y1 - h * u, off = 2 * u, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:26rem;margin:.6rem auto', role: 'img', 'aria-label': 'A trapezium and its rotated copy making a parallelogram' });
      // original: bottom b from x0, top a offset by `off`; copy: rotated half-turn, placed to the right so the pair forms a parallelogram of base a + b
      add(svg, 'path', { d: 'M' + x0 + ' ' + y1 + 'L' + (x0 + bb * u) + ' ' + y1 + 'L' + (x0 + off + a * u) + ' ' + y0 + 'L' + (x0 + off) + ' ' + y0 + 'Z', style: 'fill:' + TEAL + ';' + LINE });
      add(svg, 'path', { d: 'M' + (x0 + bb * u) + ' ' + y1 + 'L' + (x0 + bb * u + a * u) + ' ' + y1 + 'L' + (x0 + off + a * u + bb * u) + ' ' + y0 + 'L' + (x0 + off + a * u) + ' ' + y0 + 'Z', style: 'fill:#fff;stroke:#1d2733;stroke-width:2;stroke-dasharray:6 5;stroke-linejoin:round' });
      add(svg, 'text', { x: x0 + off + a * u / 2, y: y0 - 6, style: TXT }, 'a = ' + a); add(svg, 'text', { x: x0 + bb * u / 2, y: y1 + 15, style: TXT }, 'b = ' + bb); add(svg, 'text', { x: x0 + bb * u + a * u / 2, y: y1 + 15, style: TXT }, 'a');
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = I('A') + ' = ' + Q.frac(1, 2) + '(' + a + ' + ' + bb + ') × ' + h + ' = <strong>' + m((a + bb) * h / 2) + '</strong>';
      say.textContent = 'A second copy of the trapezium (dashed), turned upside down, fits against the first to make a parallelogram. Its base is a + b = ' + (a + bb) + ' and its height is ' + h + ', so its area is ' + (a + bb) + ' × ' + h + ' = ' + (a + bb) * h + '. The trapezium is half of that: ' + m((a + bb) * h / 2) + '. That is where the formula ½(a + b)h comes from.';
    }
    draw();
  });
})();
