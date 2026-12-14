/* Visual for 13.1 Percentages: out of a hundred. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 1000) / 1000).replace('-', '−'); }
  var RAD = Math.PI / 180, LINE = 'stroke:#1d2733;stroke-width:2.5;stroke-linecap:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', CORAL = '#f3b8a8', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  ready('pct', function (root) {
    var p = 35, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Percentage', 0, 100, p, function (x) { p = x; draw(); }, function (x) { return x + '%'; }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = 22, svg = E.svg('svg', { viewBox: '0 0 ' + (10 * u + 4) + ' ' + (10 * u + 4), class: 'bar-svg', style: 'max-width:16rem;margin:.6rem auto', role: 'img', 'aria-label': p + ' squares shaded out of 100' });
      for (var i = 0; i < 100; i++) add(svg, 'rect', { x: 2 + Math.floor(i / 10) * u, y: 2 + (i % 10) * u, width: u, height: u, style: 'stroke:#1d2733;stroke-width:.8;fill:' + (i < p ? TEAL : '#fff') });
      holder.innerHTML = ''; holder.appendChild(svg);
      var g = Q.gcd(p, 100) || 100;
      label.innerHTML = p + '% = ' + Q.frac(p, 100) + (g > 1 && p > 0 && p < 100 ? ' = ' + Q.frac(p / g, 100 / g) : '') + ' = <strong>' + p / 100 + '</strong>';
      say.textContent = 'Per cent means “out of 100”. ' + p + ' of the 100 squares are shaded, so the shaded part is ' + p + '% of the whole. As a fraction that is ' + p + ' hundredths' + (g > 1 && p > 0 && p < 100 ? ', which simplifies to ' + p / g + '/' + 100 / g : '') + ', and as a decimal it is ' + p / 100 + '.';
    }
    draw();
  });
})();
