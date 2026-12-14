/* Visual for 18.1 Plotting graphs: a table of values becomes a row of points, and the points make a line. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 1000) / 1000).replace('-', '−'); }
  function I(s) { return '<i>' + s + '</i>'; }
  function eq(mm, c) { return I('y') + ' = ' + (mm === 0 ? '' : (mm === 1 ? '' : mm === -1 ? '−' : m(mm)) + I('x')) + (c === 0 ? (mm === 0 ? '0' : '') : (mm === 0 ? m(c) : (c < 0 ? ' − ' : ' + ') + m(Math.abs(c)))); }
  function sq(o) { return E.plot({ xmin: -6, xmax: 6, ymin: -6, ymax: 6, width: 300, height: 300, label: o }); }
  function chips(names, onPick) { var row = el('div', 'chip-row'), list = []; names.forEach(function (nm, i) { var c = el('button', 'chip', nm); c.type = 'button'; c.addEventListener('click', function () { onPick(i); }); list.push(c); row.appendChild(c); }); row.mark = function (k) { list.forEach(function (c, i) { c.setAttribute('aria-pressed', i === k ? 'true' : 'false'); }); }; return row; }
  ready('table', function (root) {
    var mm = 2, c = -1, holder = el('div'), tbl = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Multiply ' + I('x') + ' by', -3, 3, mm, function (v) { mm = v; draw(); }, m));
    controls.appendChild(E.slider('Then add', -4, 4, c, function (v) { c = v; draw(); }, m));
    root.appendChild(controls); root.appendChild(label); root.appendChild(tbl); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var xs = [-2, -1, 0, 1, 2], g = sq('The plotted points and the line through them');
      g.curve(function (x) { return mm * x + c; });
      xs.forEach(function (x) { if (Math.abs(mm * x + c) <= 6) g.point(x, mm * x + c); });
      holder.innerHTML = ''; holder.appendChild(g.svg);
      tbl.innerHTML = '<table class="vtable" style="margin:.4rem auto;border-collapse:collapse;font:600 .95rem ui-monospace,monospace"><tr><th style="padding:.25rem .6rem;border:1.5px solid #1d2733"><i>x</i></th>' + xs.map(function (x) { return '<td style="padding:.25rem .6rem;border:1.5px solid #1d2733;text-align:center">' + m(x) + '</td>'; }).join('') + '</tr><tr><th style="padding:.25rem .6rem;border:1.5px solid #1d2733"><i>y</i></th>' + xs.map(function (x) { return '<td style="padding:.25rem .6rem;border:1.5px solid #1d2733;text-align:center;background:#e6f4f1">' + m(mm * x + c) + '</td>'; }).join('') + '</tr></table>';
      label.innerHTML = eq(mm, c);
      say.textContent = 'Each column of the table is one point: the top number is how far across, the bottom number is how far up. For example x = 2 gives y = ' + m(mm) + ' × 2 ' + (c < 0 ? '− ' + m(-c) : '+ ' + m(c)) + ' = ' + m(2 * mm + c) + ', the point (2, ' + m(2 * mm + c) + '). ' + (mm === 0 ? 'With nothing multiplying x, y is always ' + m(c) + ', so the line is horizontal.' : 'The points lie in a straight line, and the line continues through every other point that fits the rule.');
    }
    draw();
  });
})();
