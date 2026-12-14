/* Visual for 13.2 Percentage calculations: a percentage of an amount on a bar. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 1000) / 1000).replace('-', '−'); }
  var RAD = Math.PI / 180, LINE = 'stroke:#1d2733;stroke-width:2.5;stroke-linecap:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', CORAL = '#f3b8a8', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  ready('bar', function (root) {
    var amt = 240, p = 35, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Amount', 1, 20, amt / 20, function (x) { amt = x * 20; draw(); }, function (x) { return x * 20; }));
    controls.appendChild(E.slider('Percentage', 0, 20, p / 5, function (x) { p = x * 5; draw(); }, function (x) { return x * 5 + '%'; }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var W = 340, H = 110, x0 = 20, x1 = 320, part = amt * p / 100, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:26rem;margin:.6rem auto', role: 'img', 'aria-label': 'A percentage bar' });
      add(svg, 'rect', { x: x0, y: 36, width: x1 - x0, height: 34, style: 'fill:#fff;stroke:#1d2733;stroke-width:2' }); add(svg, 'rect', { x: x0, y: 36, width: (x1 - x0) * p / 100, height: 34, style: 'fill:' + TEAL + ';stroke:#1d2733;stroke-width:2' });
      for (var i = 0; i <= 10; i++) { var x = x0 + (x1 - x0) * i / 10; add(svg, 'line', { x1: x, y1: 30, x2: x, y2: 36, style: 'stroke:#1d2733;stroke-width:1.5' }); add(svg, 'line', { x1: x, y1: 70, x2: x, y2: 76, style: 'stroke:#1d2733;stroke-width:1.5' }); if (i % 2 === 0) { add(svg, 'text', { x: x, y: 22, style: TXT }, i * 10 + '%'); add(svg, 'text', { x: x, y: 92, style: TXT }, m(amt * i / 10)); } }
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = p + '% of ' + amt + ' = ' + p / 100 + ' × ' + amt + ' = <strong>' + m(part) + '</strong>';
      say.textContent = 'The whole bar is ' + amt + ', which is 100%. Each of the ten sections is 10%, worth ' + m(amt / 10) + '. The shaded part is ' + p + '%, worth ' + m(part) + '. Increasing ' + amt + ' by ' + p + '% gives ' + m(amt + part) + ' (multiplier ' + m(1 + p / 100) + '); decreasing by ' + p + '% gives ' + m(amt - part) + ' (multiplier ' + m(1 - p / 100) + ').';
    }
    draw();
  });
})();
