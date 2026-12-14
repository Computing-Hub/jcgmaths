/* Visual for 6.2 Bisectors and perpendiculars: three compass constructions, revealed one step at a time. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('construct', function (root) {
    var kind = 'perp', step = 0, bar = el('div', 'chip-row'), holder = el('div'), say = el('p', 'nl-say');
    [['perp', 'Perpendicular bisector'], ['angle', 'Angle bisector'], ['point', 'Perpendicular from a point']].forEach(function (k) { var btn = el('button', 'chip', k[1]); btn.type = 'button'; btn.setAttribute('data-k', k[0]); btn.addEventListener('click', function () { kind = k[0]; step = 0; slider.set(0); draw(); }); bar.appendChild(btn); });
    var slider = E.slider('Step', 0, 3, 0, function (v) { step = v; draw(); });
    root.appendChild(bar); root.appendChild(slider); root.appendChild(holder); root.appendChild(say);
    var TEXT = {
      perp: ['Start with the line AB.', 'Open the compasses to more than half of AB. Draw an arc centred on A, above and below the line.', 'Keep the compasses the same. Draw an arc centred on B. The arcs cross in two places.', 'Join the two crossing points. This line cuts AB in half at 90°, and every point on it is the same distance from A and B.'],
      angle: ['Start with the angle at V.', 'Draw an arc centred on V that cuts both arms, at P and Q.', 'Keep the compasses the same. Draw arcs centred on P and on Q so that they cross at X.', 'Join V to X. This line cuts the angle exactly in half, and every point on it is the same distance from both arms.'],
      point: ['Start with a line and a point P that is not on it.', 'Draw an arc centred on P that cuts the line in two places, A and B.', 'Draw arcs of equal radius centred on A and on B so that they cross at X, on the other side of the line.', 'Join P to X. This line meets the original line at 90°. It is the shortest route from P to the line.']
    };
    function draw() {
      var svg = E.svg('svg', { viewBox: '0 0 320 240', class: 'bar-svg', role: 'img', 'aria-label': 'Construction, step ' + step });
      function line(x1, y1, x2, y2, cls) { svg.appendChild(E.svg('line', { x1: x1, y1: y1, x2: x2, y2: y2, class: cls || 'geo-edge' })); }
      function arc(cx, cy, r) { svg.appendChild(E.svg('circle', { cx: cx, cy: cy, r: r, class: 'geo-arc' })); }
      function dot(x0, y0, name, dx, dy) { svg.appendChild(E.svg('circle', { cx: x0, cy: y0, r: 4, class: 'geo-dot' })); if (name) { var t = E.svg('text', { x: x0 + (dx || 0), y: y0 + (dy || 18), class: 'bar-text' }); t.textContent = name; svg.appendChild(t); } }
      if (kind === 'perp') {
        line(80, 120, 240, 120); dot(80, 120, 'A', -10); dot(240, 120, 'B', 10);
        if (step >= 1) arc(80, 120, 110); if (step >= 2) arc(240, 120, 110);
        var h = Math.sqrt(110 * 110 - 80 * 80);
        if (step >= 2) { dot(160, 120 - h); dot(160, 120 + h); }
        if (step >= 3) { line(160, 120 - h - 20, 160, 120 + h + 20, 'geo-hi'); svg.appendChild(E.svg('path', { d: 'M160 108 L172 108 L172 120', class: 'geo-right' })); }
      } else if (kind === 'angle') {
        var V = [50, 200], a = 50 * Math.PI / 180, Pp = [140, 200], Qq = [50 + 90 * Math.cos(a), 200 - 90 * Math.sin(a)];
        line(V[0], V[1], 290, 200); line(V[0], V[1], 50 + 250 * Math.cos(a), 200 - 250 * Math.sin(a)); dot(V[0], V[1], 'V', -10);
        if (step >= 1) { arc(V[0], V[1], 90); dot(Pp[0], Pp[1], 'P'); dot(Qq[0], Qq[1], 'Q', -12, -8); }
        var c = 90 * Math.cos(a / 2), t = c + Math.sqrt(c * c - 8100 + 4900), X = [50 + t * Math.cos(a / 2), 200 - t * Math.sin(a / 2)];
        if (step >= 2) { arc(Pp[0], Pp[1], 70); arc(Qq[0], Qq[1], 70); dot(X[0], X[1], 'X', 12, 4); }
        if (step >= 3) line(V[0], V[1], 50 + 250 * Math.cos(a / 2), 200 - 250 * Math.sin(a / 2), 'geo-hi');
      } else {
        line(20, 160, 300, 160); dot(160, 50, 'P', 12, 4);
        var w = Math.sqrt(130 * 130 - 110 * 110), k = Math.sqrt(100 * 100 - w * w);
        if (step >= 1) { arc(160, 50, 130); dot(160 - w, 160, 'A'); dot(160 + w, 160, 'B'); }
        if (step >= 2) { arc(160 - w, 160, 100); arc(160 + w, 160, 100); dot(160, 160 + k, 'X', 12, 4); }
        if (step >= 3) { line(160, 50, 160, 160 + k, 'geo-hi'); svg.appendChild(E.svg('path', { d: 'M160 148 L172 148 L172 160', class: 'geo-right' })); }
      }
      holder.innerHTML = ''; holder.appendChild(svg);
      Array.prototype.forEach.call(bar.children, function (btn) { btn.setAttribute('aria-pressed', btn.getAttribute('data-k') === kind ? 'true' : 'false'); });
      say.textContent = TEXT[kind][step];
    }
    draw();
  });
})();
