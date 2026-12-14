/* Visual for 14.3 Changing the subject: run the function machine backwards. */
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
  ready('reverse', function (root) {
    var a = 3, c = 5, x = 4, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Multiply by', 2, 9, a, function (v) { a = v; draw(); }));
    controls.appendChild(E.slider('Then add', 1, 12, c, function (v) { c = v; draw(); }));
    controls.appendChild(E.slider('Input ' + I('x'), 0, 10, x, function (v) { x = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var y = a * x + c, W = 340, H = 150, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:26rem;margin:.6rem auto', role: 'img', 'aria-label': 'A function machine run forwards and backwards' });
      function row(yy, items, colour, rev) {
        var xs = [28, 122, 218, 312];
        items.forEach(function (it2, i) { if (i % 2 === 0 || true) { var box = i === 1 || i === 2; if (box) add(svg, 'rect', { x: xs[i] - 34, y: yy - 16, width: 68, height: 32, rx: 8, style: 'fill:' + colour + ';stroke:#1d2733;stroke-width:2' }); add(svg, 'text', { x: xs[i], y: yy + 4, style: TXT }, it2); } });
        [[56, 86], [158, 182], [254, 284]].forEach(function (p) { add(svg, 'path', { d: rev ? 'M' + p[1] + ' ' + yy + 'H' + p[0] + 'M' + (p[0] + 6) + ' ' + (yy - 5) + 'L' + p[0] + ' ' + yy + 'L' + (p[0] + 6) + ' ' + (yy + 5) : 'M' + p[0] + ' ' + yy + 'H' + p[1] + 'M' + (p[1] - 6) + ' ' + (yy - 5) + 'L' + p[1] + ' ' + yy + 'L' + (p[1] - 6) + ' ' + (yy + 5), style: 'fill:none;' + LINE }); });
      }
      add(svg, 'text', { x: 170, y: 16, style: TXT }, 'forwards: x to y'); row(44, ['x = ' + x, '× ' + a, '+ ' + c, 'y = ' + y], TEAL, false);
      add(svg, 'text', { x: 170, y: 92, style: TXT }, 'backwards: y to x'); row(120, ['x = ' + x, '÷ ' + a, '− ' + c, 'y = ' + y], GOLD, true);
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = I('y') + ' = ' + a + I('x') + ' + ' + c + ' &nbsp; ⇔ &nbsp; <strong>' + I('x') + ' = ' + Q.frac(I('y') + ' − ' + c, a) + '</strong>';
      say.textContent = 'Forwards, x is multiplied by ' + a + ' and then ' + c + ' is added: ' + x + ' → ' + a * x + ' → ' + y + '. To get back from y to x, undo the steps in reverse order: subtract ' + c + ' first, then divide by ' + a + ': ' + y + ' → ' + (y - c) + ' → ' + x + '. Written as a formula, that backwards journey is x = (y − ' + c + ') ÷ ' + a + '.';
    }
    draw();
  });
})();
