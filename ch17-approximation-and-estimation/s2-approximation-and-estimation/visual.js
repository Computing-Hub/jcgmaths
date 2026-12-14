/* Visual for 17.2 Estimation: the rounded calculation next to the exact one. */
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
  ready('estimate', function (root) {
    var a = 38, c = 62, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('First number', 11, 99, a, function (v) { a = v; draw(); }, function (v) { return v / 10; }));
    controls.appendChild(E.slider('Second number', 11, 99, c, function (v) { c = v; draw(); }, function (v) { return v / 10; }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var ra = Math.round(a / 10), rc = Math.round(c / 10), u = 19, x0 = 30, yb = 210, svg = canvas(340, 230, 'Two rectangles: the exact product and the estimate', 22);
      for (var i = 0; i <= 10; i++) { add(svg, 'line', { x1: x0 + i * u, y1: yb, x2: x0 + i * u, y2: yb - 10 * u, style: 'stroke:#d9d4c4;stroke-width:1' }); add(svg, 'line', { x1: x0, y1: yb - i * u, x2: x0 + 10 * u, y2: yb - i * u, style: 'stroke:#d9d4c4;stroke-width:1' }); }
      add(svg, 'rect', { x: x0, y: yb - c / 10 * u, width: a / 10 * u, height: c / 10 * u, style: 'fill:' + TEAL + ';fill-opacity:.85;' + LINE });
      add(svg, 'rect', { x: x0, y: yb - rc * u, width: ra * u, height: rc * u, style: DASH + ';stroke-width:2.5' });
      add(svg, 'text', { x: x0 + 10 * u + 50, y: 60, style: TXT }, 'exact'); add(svg, 'text', { x: x0 + 10 * u + 50, y: 76, style: TXT }, a / 10 + ' × ' + c / 10);
      add(svg, 'text', { x: x0 + 10 * u + 50, y: 120, style: TXT + ';fill:#6b4a8a' }, 'estimate'); add(svg, 'text', { x: x0 + 10 * u + 50, y: 136, style: TXT + ';fill:#6b4a8a' }, ra + ' × ' + rc);
      holder.innerHTML = ''; holder.appendChild(svg);
      var exact = a * c / 100, est = ra * rc;
      label.innerHTML = a / 10 + ' × ' + c / 10 + ' ≈ ' + ra + ' × ' + rc + ' = <strong>' + est + '</strong> &nbsp; (exact: ' + m(exact) + ')';
      var upA = ra * 10 > a, upC = rc * 10 > c;
      say.textContent = 'The green rectangle is the exact calculation and the dashed one is the estimate, with each number rounded to 1 significant figure. ' + (upA && upC ? 'Both numbers were rounded up, so the estimate is too big.' : !upA && !upC ? 'Both numbers were rounded down (or not changed), so the estimate is ' + (est === exact ? 'exact.' : 'too small.') : 'One number went up and the other down, so the errors partly cancel and it is hard to say in advance which is bigger.') + ' The estimate is ' + m(Math.abs(est - exact)) + ' away from the exact answer, which is close enough to check that a calculated answer is the right size.';
    }
    draw();
  });
})();
