/* Visual for 17.3 Limits of accuracy: every value that rounds to the measurement. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 1000) / 1000).replace('-', '−'); }
  var LINE = 'stroke:#1d2733;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', LILAC = '#e3d9f0', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733', DASH = 'fill:none;stroke:#6b4a8a;stroke-width:1.8;stroke-dasharray:5 4';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  function I(s) { return '<i>' + s + '</i>'; }
  function canvas(W, H, label, max) { return E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:' + (max || 26) + 'rem;margin:.6rem auto', role: 'img', 'aria-label': label }); }
  function chips(names, onPick) { var row = el('div', 'chip-row'), list = []; names.forEach(function (nm, i) { var c = el('button', 'chip', nm); c.type = 'button'; c.addEventListener('click', function () { onPick(i); }); list.push(c); row.appendChild(c); }); row.mark = function (k) { list.forEach(function (c, i) { c.setAttribute('aria-pressed', i === k ? 'true' : 'false'); }); }; return row; }
  ready('bounds', function (root) {
    var v = 14, k = 0, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    var STEP = [1, 10, 0.1], NAMES = ['the nearest whole number', 'the nearest 10', '1 decimal place'], row = chips(['Nearest 1', 'Nearest 10', '1 decimal place'], function (i) { k = i; draw(); });
    controls.appendChild(E.slider('Measurement', 5, 25, v, function (x) { v = x; draw(); }, function (x) { return m(x * STEP[k]) + ' cm'; }));
    root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      row.mark(k); controls.querySelector('strong').textContent = m(v * STEP[k]) + ' cm';
      var step = STEP[k], val = v * step, lo = val - step / 2, hi = val + step / 2, svg = canvas(340, 110, 'A number line showing the error interval'), x0 = 30, x1 = 310;
      function X(t) { return x0 + (x1 - x0) * (t - (val - step)) / (2 * step); }
      add(svg, 'line', { x1: x0, y1: 56, x2: x1, y2: 56, style: LINE });
      add(svg, 'line', { x1: X(lo), y1: 56, x2: X(hi), y2: 56, style: 'stroke:#0f766e;stroke-width:9;stroke-linecap:butt' });
      [val - step, val, val + step].forEach(function (t) { add(svg, 'line', { x1: X(t), y1: 44, x2: X(t), y2: 68, style: 'stroke:#1d2733;stroke-width:2.5' }); add(svg, 'text', { x: X(t), y: 88, style: TXT }, m(t)); });
      add(svg, 'circle', { cx: X(lo), cy: 56, r: 7, style: 'fill:#0f766e;stroke:#1d2733;stroke-width:2' }); add(svg, 'circle', { cx: X(hi), cy: 56, r: 7, style: 'fill:#fff;stroke:#1d2733;stroke-width:2' });
      add(svg, 'text', { x: X(lo), y: 34, style: TXT }, m(lo)); add(svg, 'text', { x: X(hi), y: 34, style: TXT }, m(hi));
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = '<strong>' + m(lo) + ' ≤ ' + I('x') + ' &lt; ' + m(hi) + '</strong>';
      say.textContent = 'A length recorded as ' + m(val) + ' cm, correct to ' + NAMES[k] + ', could really be anything on the thick green line. Half a rounding unit is ' + m(step / 2) + ', so the lower bound is ' + m(val) + ' − ' + m(step / 2) + ' = ' + m(lo) + ' and the upper bound is ' + m(val) + ' + ' + m(step / 2) + ' = ' + m(hi) + '. The filled dot shows that ' + m(lo) + ' is included (it rounds up to ' + m(val) + '). The open dot shows that ' + m(hi) + ' is not (it would round up to ' + m(val + step) + ').';
    }
    draw();
  });
})();
