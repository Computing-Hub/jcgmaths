/* Visual for 12.1 Standard units: one measurement on two scales. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 1000) / 1000).replace('-', '−'); }
  var RAD = Math.PI / 180, LINE = 'stroke:#1d2733;stroke-width:2.5;stroke-linecap:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', CORAL = '#f3b8a8', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  ready('units', function (root) {
    var PAIRS = [['cm', 'mm', 10], ['m', 'cm', 100], ['km', 'm', 1000], ['kg', 'g', 1000], ['litres', 'ml', 1000]], pi = 1, v = 23, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls'), row = el('div', 'chip-row'), chips = [];
    PAIRS.forEach(function (p, i) { var c = el('button', 'chip', p[0] + ' ↔ ' + p[1]); c.type = 'button'; c.addEventListener('click', function () { pi = i; draw(); }); chips.push(c); row.appendChild(c); });
    controls.appendChild(E.slider('Measurement', 0, 50, v, function (x) { v = x; draw(); }, function (x) { return x / 10 + ' ' + PAIRS[pi][0]; }));
    root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      chips.forEach(function (c, i) { c.setAttribute('aria-pressed', i === pi ? 'true' : 'false'); });
      controls.querySelector('strong').textContent = v / 10 + ' ' + PAIRS[pi][0];
      var p = PAIRS[pi], W = 340, H = 130, x0 = 24, x1 = 316, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:26rem;margin:.6rem auto', role: 'img', 'aria-label': 'Two scales showing the same measurement' });
      function X(t) { return x0 + (x1 - x0) * t / 5; }
      add(svg, 'rect', { x: x0, y: 52, width: X(v / 10) - x0, height: 26, style: 'fill:' + TEAL }); add(svg, 'line', { x1: x0, y1: 52, x2: x1, y2: 52, style: LINE }); add(svg, 'line', { x1: x0, y1: 78, x2: x1, y2: 78, style: LINE });
      for (var i = 0; i <= 5; i++) { add(svg, 'line', { x1: X(i), y1: 44, x2: X(i), y2: 52, style: LINE }); add(svg, 'line', { x1: X(i), y1: 78, x2: X(i), y2: 86, style: LINE }); add(svg, 'text', { x: X(i), y: 36, style: TXT }, String(i)); add(svg, 'text', { x: X(i), y: 102, style: TXT }, String(i * p[2])); }
      add(svg, 'text', { x: W / 2, y: 16, style: TXT }, p[0]); add(svg, 'text', { x: W / 2, y: 122, style: TXT }, p[1]);
      add(svg, 'line', { x1: X(v / 10), y1: 40, x2: X(v / 10), y2: 90, style: 'stroke:#d2472a;stroke-width:3' });
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = v / 10 + ' ' + p[0] + ' × ' + p[2] + ' = <strong>' + m(v * p[2] / 10) + ' ' + p[1] + '</strong>';
      say.textContent = 'The same amount is measured on both scales. 1 ' + (p[0] === 'litres' ? 'litre' : p[0]) + ' is ' + p[2] + ' ' + p[1] + ', so going from ' + p[0] + ' to the smaller unit multiplies the number by ' + p[2] + ', and going back divides by ' + p[2] + '. Smaller unit, bigger number.';
    }
    draw();
  });
})();
