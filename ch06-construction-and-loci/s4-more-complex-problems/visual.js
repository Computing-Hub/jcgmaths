/* Visual for 6.4 More complex problems: a region that satisfies two conditions at once. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('combine', function (root) {
    var rad = 7, side = 'B', bar = el('div', 'chip-row'), holder = el('div'), say = el('p', 'nl-say');
    [['A', 'Nearer to A than B'], ['B', 'Nearer to B than A']].forEach(function (k) { var btn = el('button', 'chip', k[1]); btn.type = 'button'; btn.setAttribute('data-k', k[0]); btn.addEventListener('click', function () { side = k[0]; draw(); }); bar.appendChild(btn); });
    root.appendChild(bar); root.appendChild(E.slider('Within this distance of A', 2, 12, rad, function (v) { rad = v; draw(); }, function (v) { return v + ' km'; }));
    root.appendChild(holder); root.appendChild(say);
    function draw() {
      var u = 11, ax = 105, bx = 215, y = 115, mid = 160, rr = rad * u;
      var svg = E.svg('svg', { viewBox: '0 0 320 230', class: 'bar-svg', role: 'img', 'aria-label': 'Region within ' + rad + ' km of A and nearer to ' + side });
      var defs = E.svg('defs'), clip = E.svg('clipPath', { id: 'clipA' }); clip.appendChild(E.svg('circle', { cx: ax, cy: y, r: rr })); defs.appendChild(clip); svg.appendChild(defs);
      svg.appendChild(E.svg('rect', { x: side === 'A' ? 0 : mid, y: 0, width: side === 'A' ? mid : 320 - mid, height: 230, class: 'geo-fill', 'clip-path': 'url(#clipA)' }));
      svg.appendChild(E.svg('circle', { cx: ax, cy: y, r: rr, class: 'geo-locus' }));
      svg.appendChild(E.svg('line', { x1: mid, y1: 5, x2: mid, y2: 225, class: 'geo-locus-line' }));
      [[ax, 'A'], [bx, 'B']].forEach(function (p) { svg.appendChild(E.svg('circle', { cx: p[0], cy: y, r: 4, class: 'geo-dot' })); var t = E.svg('text', { x: p[0], y: y + 18, class: 'bar-text' }); t.textContent = p[1]; svg.appendChild(t); });
      holder.innerHTML = ''; holder.appendChild(svg);
      Array.prototype.forEach.call(bar.children, function (btn) { btn.setAttribute('aria-pressed', btn.getAttribute('data-k') === side ? 'true' : 'false'); });
      var empty = side === 'B' && rad <= 5;
      say.textContent = 'A and B are 10 km apart. The circle holds the points within ' + rad + ' km of A. The vertical line is the perpendicular bisector of AB. ' + (empty ? 'No point is within ' + rad + ' km of A and also nearer to B: the circle does not reach past the bisector.' : 'The yellow region satisfies both conditions at once.');
    }
    draw();
  });
})();
