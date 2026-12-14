/* Visual for 14.1 Writing formulae: a fixed charge plus a charge for each one. */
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
  ready('builder', function (root) {
    var fixed = 20, rate = 5, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Fixed charge (£)', 0, 10, fixed / 5, function (v) { fixed = v * 5; draw(); }, function (v) { return v * 5; }));
    controls.appendChild(E.slider('Charge per hour (£)', 1, 12, rate, function (v) { rate = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var g = E.plot({ xmin: 0, xmax: 8, ymin: 0, ymax: 150, ystep: 10, ylabel: 5, label: 'Cost against hours' });
      g.curve(function (h) { return fixed + rate * h; });
      for (var h = 0; h <= 8; h += 2) g.point(h, fixed + rate * h);
      holder.innerHTML = ''; holder.appendChild(g.svg);
      label.innerHTML = I('C') + ' = ' + (fixed ? fixed + ' + ' : '') + rate + I('h');
      say.textContent = 'Hours are along the bottom and the cost in pounds is up the side. ' + (fixed ? 'The fixed charge, £' + fixed + ', is paid even for 0 hours, so the line starts at ' + fixed + '. ' : 'With no fixed charge the line starts at zero. ') + 'Each hour adds £' + rate + ', so after h hours that part is ' + rate + ' × h. For example 4 hours cost ' + (fixed ? fixed + ' + ' : '') + rate + ' × 4 = £' + (fixed + rate * 4) + '.';
    }
    draw();
  });
})();
