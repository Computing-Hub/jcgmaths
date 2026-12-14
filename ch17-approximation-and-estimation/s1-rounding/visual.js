/* Visual for 17.1 Rounding: which marked value is the number nearer to? */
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
  ready('roundline', function (root) {
    var N = 3472, k = 1, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    var UNITS = [10, 100, 1000], row = chips(['Nearest 10', 'Nearest 100', 'Nearest 1000'], function (i) { k = i; draw(); });
    controls.appendChild(E.slider('Number', 1000, 9999, N, function (v) { N = v; draw(); }));
    root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      row.mark(k);
      var unit = UNITS[k], lo = Math.floor(N / unit) * unit, hi = lo + unit, mid = lo + unit / 2, ans = N >= mid ? hi : lo, svg = canvas(340, 120, 'A number line from ' + lo + ' to ' + hi), x0 = 30, x1 = 310;
      function X(v) { return x0 + (x1 - x0) * (v - lo) / unit; }
      add(svg, 'rect', { x: X(ans === lo ? lo : mid), y: 50, width: (x1 - x0) / 2, height: 20, style: 'fill:' + TEAL });
      add(svg, 'line', { x1: x0, y1: 60, x2: x1, y2: 60, style: LINE });
      for (var i = 0; i <= 10; i++) add(svg, 'line', { x1: X(lo + unit * i / 10), y1: i % 5 ? 54 : 46, x2: X(lo + unit * i / 10), y2: i % 5 ? 66 : 74, style: 'stroke:#1d2733;stroke-width:' + (i % 5 ? 1.5 : 2.5) });
      add(svg, 'text', { x: X(lo), y: 92, style: TXT }, String(lo)); add(svg, 'text', { x: X(hi), y: 92, style: TXT }, String(hi)); add(svg, 'text', { x: X(mid), y: 92, style: TXT }, String(mid));
      add(svg, 'path', { d: 'M' + X(N) + ' 44L' + (X(N) - 7) + ' 30H' + (X(N) + 7) + 'Z', style: 'fill:#d2472a;stroke:#1d2733;stroke-width:1.5' }); add(svg, 'text', { x: Math.max(24, Math.min(316, X(N))), y: 22, style: TXT }, String(N));
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = N + ' to the nearest ' + unit + ' is <strong>' + ans + '</strong>';
      var digit = Math.floor(N / (unit / 10)) % 10;
      say.textContent = N + ' lies between ' + lo + ' and ' + hi + '. The halfway point is ' + mid + '. ' + (N === mid ? 'It is exactly halfway, and by convention halves round up.' : N > mid ? 'It is past halfway, so it is nearer to ' + hi + '.' : 'It is before halfway, so it is nearer to ' + lo + '.') + ' The quick test is the deciding digit, the one after the place you are rounding to: here it is ' + digit + ', which is ' + (digit >= 5 ? '5 or more, so round up.' : 'less than 5, so round down.');
    }
    draw();
  });
})();
