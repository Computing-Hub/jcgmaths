/* Visuals for 5.1 Types of shapes: a regular polygon with any number of sides, and the parts of a circle. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  var NAMES = { 3: 'equilateral triangle', 4: 'square', 5: 'regular pentagon', 6: 'regular hexagon', 7: 'regular heptagon', 8: 'regular octagon', 9: 'regular nonagon', 10: 'regular decagon', 11: 'regular 11-sided polygon', 12: 'regular dodecagon' };
  ready('polygon', function (root) {
    var n = 5, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    root.appendChild(E.slider('Number of sides', 3, 12, n, function (v) { n = v; draw(); }));
    root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var svg = E.svg('svg', { viewBox: '0 0 220 220', class: 'bar-svg geo-svg', role: 'img', 'aria-label': NAMES[n] }), pts = [];
      for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; pts.push((110 + 95 * Math.cos(a)).toFixed(1) + ',' + (110 + 95 * Math.sin(a)).toFixed(1)); }
      svg.appendChild(E.svg('polygon', { points: pts.join(' '), class: 'geo-shape' }));
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = '<strong>' + NAMES[n] + '</strong>';
      say.textContent = 'A regular polygon has all sides equal and all angles equal. This one has ' + n + ' sides, ' + n + ' vertices and ' + n + ' equal angles of ' + Math.round((n - 2) * 180 / n * 10) / 10 + '°. As the number of sides grows, it looks more and more like a circle.';
    }
    draw();
  });
  ready('circle', function (root) {
    var part = 'radius', PARTS = { radius: 'A radius goes from the centre to the edge. Every radius of a circle has the same length.', diameter: 'A diameter goes from edge to edge through the centre. It is twice the radius.', chord: 'A chord joins two points on the edge. A diameter is the longest possible chord.', tangent: 'A tangent is a straight line that touches the circle at exactly one point. It meets the radius there at 90°.', arc: 'An arc is part of the circumference.', sector: 'A sector is the region between two radii and an arc, like a slice of pizza.', segment: 'A segment is the region between a chord and an arc.', circumference: 'The circumference is the distance all the way round the circle.' };
    var bar = el('div', 'chip-row'), holder = el('div'), say = el('p', 'nl-say');
    Object.keys(PARTS).forEach(function (k) { var btn = el('button', 'chip', k.charAt(0).toUpperCase() + k.slice(1)); btn.type = 'button'; btn.setAttribute('data-p', k); btn.addEventListener('click', function () { part = k; draw(); }); bar.appendChild(btn); });
    root.appendChild(bar); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var svg = E.svg('svg', { viewBox: '0 0 240 220', class: 'bar-svg geo-svg', role: 'img', 'aria-label': 'Circle showing the ' + part }), cx = 120, cy = 112, R = 85;
      function P(deg, rr) { var a = deg * Math.PI / 180; return [cx + (rr || R) * Math.cos(a), cy - (rr || R) * Math.sin(a)]; }
      function line(p, q, cls) { svg.appendChild(E.svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], class: cls || 'geo-hi' })); }
      function arcPath(a1, a2) { var p = P(a1), q = P(a2); return 'M' + p[0] + ' ' + p[1] + ' A' + R + ' ' + R + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ' 0 ' + q[0] + ' ' + q[1]; }
      svg.appendChild(E.svg('circle', { cx: cx, cy: cy, r: R, class: part === 'circumference' ? 'geo-hi-stroke' : 'geo-outline' }));
      if (part === 'sector') { var p = P(20), q = P(100); svg.appendChild(E.svg('path', { d: 'M' + cx + ' ' + cy + ' L' + p[0] + ' ' + p[1] + ' A' + R + ' ' + R + ' 0 0 0 ' + q[0] + ' ' + q[1] + ' Z', class: 'geo-fill' })); }
      if (part === 'segment') { svg.appendChild(E.svg('path', { d: arcPath(30, 150) + ' Z', class: 'geo-fill' })); }
      if (part === 'radius') line([cx, cy], P(35));
      if (part === 'diameter') line(P(200), P(20));
      if (part === 'chord') line(P(150), P(30));
      if (part === 'arc') svg.appendChild(E.svg('path', { d: arcPath(20, 110), class: 'geo-hi-stroke' }));
      if (part === 'tangent') { var t = P(60), dx = Math.sin(60 * Math.PI / 180) * 80, dy = Math.cos(60 * Math.PI / 180) * 80; line([t[0] - dx, t[1] - dy], [t[0] + dx, t[1] + dy]); line([cx, cy], t, 'geo-dash'); }
      svg.appendChild(E.svg('circle', { cx: cx, cy: cy, r: 3.5, class: 'geo-dot' }));
      holder.innerHTML = ''; holder.appendChild(svg);
      Array.prototype.forEach.call(bar.children, function (btn) { btn.setAttribute('aria-pressed', btn.getAttribute('data-p') === part ? 'true' : 'false'); });
      say.textContent = PARTS[part];
    }
    draw();
  });
})();
