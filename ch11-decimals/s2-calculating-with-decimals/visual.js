/* Visual for 11.2 Calculating with decimals: tenths times tenths makes hundredths. */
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
  ready('area', function (root) {
    var a = 3, c = 7, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Width', 1, 10, a, function (v) { a = v; draw(); }, function (v) { return v / 10; }));
    controls.appendChild(E.slider('Height', 1, 10, c, function (v) { c = v; draw(); }, function (v) { return v / 10; }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = 22, svg = E.svg('svg', { viewBox: '0 0 ' + (10 * u + 4) + ' ' + (10 * u + 4), class: 'bar-svg', style: 'max-width:16rem;margin:.6rem auto', role: 'img', 'aria-label': 'A unit square with a shaded rectangle' });
      for (var i = 0; i < 10; i++) for (var j = 0; j < 10; j++) add(svg, 'rect', { x: 2 + i * u, y: 2 + (9 - j) * u, width: u, height: u, style: 'stroke:#1d2733;stroke-width:.8;fill:' + (i < a && j < c ? GOLD : i < a || j < c ? '#eef6f4' : '#fff') });
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = a / 10 + ' × ' + c / 10 + ' = <strong>' + (a * c / 100) + '</strong>';
      say.textContent = 'The big square is 1 by 1, so each small square is one hundredth of it. The shaded rectangle is ' + a + ' tenths wide and ' + c + ' tenths high: ' + a + ' × ' + c + ' = ' + a * c + ' small squares, which is ' + a * c + ' hundredths, ' + (a * c / 100) + '. Tenths × tenths gives hundredths: one decimal place plus one decimal place makes two.' + (a < 10 && c < 10 ? ' Notice the answer is smaller than both numbers.' : '');
    }
    draw();
  });
})();
