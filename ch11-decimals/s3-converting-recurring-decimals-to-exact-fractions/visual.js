/* Visual for 11.3 Recurring decimals: multiply, subtract, and the repeating part disappears. */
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
  ready('recur', function (root) {
    var k = 1, v = 4, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls'), row = el('div', 'chip-row'), chips = [];
    ['One digit repeats', 'Two digits repeat'].forEach(function (nm, i) { var c = el('button', 'chip', nm); c.type = 'button'; c.addEventListener('click', function () { k = i + 1; v = k === 1 ? Math.min(v, 8) : v; sV.querySelector('input').max = k === 1 ? 8 : 98; sV.set(v); draw(); }); chips.push(c); row.appendChild(c); });
    var sV = E.slider('Repeating digits', 1, 8, v, function (x) { v = x; draw(); }, function (x) { return k === 2 && x < 10 ? '0' + x : x; });
    controls.appendChild(sV); root.appendChild(row); root.appendChild(controls); root.appendChild(holder); root.appendChild(label); root.appendChild(say);
    function draw() {
      chips.forEach(function (c, i) { c.setAttribute('aria-pressed', i === k - 1 ? 'true' : 'false'); });
      var blk = k === 2 && v < 10 ? '0' + v : String(v), tail = blk + blk + blk + (k === 1 ? blk + blk : '') + '…', p = Math.pow(10, k), g = Q.gcd(v, p - 1);
      holder.innerHTML = '<p class="calcline" style="display:block;text-align:right;max-width:15rem;margin:.2rem auto">' + p + '<i>x</i> = ' + v + '.' + tail + '</p><p class="calcline" style="display:block;text-align:right;max-width:15rem;margin:.2rem auto"><i>x</i> = 0.' + tail + '</p><p class="calcline" style="display:block;text-align:right;max-width:15rem;margin:.2rem auto;border-top:2px solid #1d2733;padding-top:.2rem">' + (p - 1) + '<i>x</i> = ' + v + '</p>';
      label.innerHTML = '<i>x</i> = ' + Q.frac(v, p - 1) + (g > 1 ? ' = <strong>' + ((p - 1) / g === 1 ? v / g : Q.frac(v / g, (p - 1) / g)) + '</strong>' : '');
      say.textContent = 'Multiplying by ' + p + ' shifts the digits ' + k + ' place' + (k === 1 ? '' : 's') + ' to the left, exactly one full repeat. The digits after the decimal point are then identical in both lines, so they cancel when the lines are subtracted, leaving ' + (p - 1) + 'x = ' + v + '.';
    }
    draw();
  });
})();
