/* Visual for 11.1 Decimals and fractions: a fraction shaded on a hundred square. */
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
  ready('hundred', function (root) {
    var DENS = [2, 4, 5, 10, 20, 25, 50, 100], di = 1, num = 3, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls'), row = el('div', 'chip-row'), chips = [];
    row.appendChild(el('span', null, 'Denominator '));
    DENS.forEach(function (dn, i) { var c = el('button', 'chip', String(dn)); c.type = 'button'; c.addEventListener('click', function () { di = i; if (num > dn) num = dn; sN.querySelector('input').max = dn; sN.set(num); draw(); }); chips.push(c); row.appendChild(c); });
    var sN = E.slider('Numerator', 0, DENS[di], num, function (v) { num = v; draw(); });
    controls.appendChild(sN); root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      chips.forEach(function (c, i) { c.setAttribute('aria-pressed', i === di ? 'true' : 'false'); });
      var den = DENS[di], k = 100 / den, shaded = num * k, u = 22, svg = E.svg('svg', { viewBox: '0 0 ' + (10 * u + 4) + ' ' + (10 * u + 4), class: 'bar-svg', style: 'max-width:16rem;margin:.6rem auto', role: 'img', 'aria-label': 'A hundred square with ' + shaded + ' squares shaded' });
      for (var i = 0; i < 100; i++) add(svg, 'rect', { x: 2 + Math.floor(i / 10) * u, y: 2 + (i % 10) * u, width: u, height: u, style: 'stroke:#1d2733;stroke-width:.8;fill:' + (i < shaded ? (Math.floor(i / k) % 2 ? '#8fcfc5' : TEAL) : '#fff') });
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = Q.frac(num, den) + ' = ' + Q.frac(shaded, 100) + ' = <strong>' + (shaded / 100) + '</strong>';
      say.textContent = 'The square is cut into 100 small squares, so each one is a hundredth, 0.01. One ' + (den === 2 ? 'half' : den === 4 ? 'quarter' : den + 'th') + ' of the square is ' + k + ' small square' + (k === 1 ? '' : 's') + '. ' + num + ' of those ' + (num === 1 ? 'is ' : 'are ') + shaded + ' hundredths, which is written ' + (shaded / 100) + '.';
    }
    draw();
  });
})();
