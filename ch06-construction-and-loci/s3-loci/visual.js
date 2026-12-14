/* Visual for 6.3 Loci: the four standard loci. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('locus', function (root) {
    var kind = 'point', d = 5, bar = el('div', 'chip-row'), holder = el('div'), say = el('p', 'nl-say');
    [['point', 'From a point'], ['segment', 'From a line segment'], ['two', 'From two points'], ['lines', 'From two lines']].forEach(function (k) { var btn = el('button', 'chip', k[1]); btn.type = 'button'; btn.setAttribute('data-k', k[0]); btn.addEventListener('click', function () { kind = k[0]; draw(); }); bar.appendChild(btn); });
    var slider = E.slider('Distance', 1, 8, d, function (v) { d = v; draw(); }, function (v) { return v + ' cm'; });
    root.appendChild(bar); root.appendChild(slider); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var svg = E.svg('svg', { viewBox: '0 0 320 230', class: 'bar-svg', role: 'img', 'aria-label': 'Locus diagram' }), u = 11, rr = d * u;
      function line(x1, y1, x2, y2, cls) { svg.appendChild(E.svg('line', { x1: x1, y1: y1, x2: x2, y2: y2, class: cls || 'geo-edge' })); }
      function dot(x0, y0, name) { svg.appendChild(E.svg('circle', { cx: x0, cy: y0, r: 4, class: 'geo-dot' })); var t = E.svg('text', { x: x0, y: y0 + 18, class: 'bar-text' }); t.textContent = name; svg.appendChild(t); }
      slider.hidden = kind === 'two' || kind === 'lines';
      if (kind === 'point') { svg.appendChild(E.svg('circle', { cx: 160, cy: 112, r: rr, class: 'geo-locus' })); line(160, 112, 160 + rr, 112, 'geo-dash'); dot(160, 112, 'P'); }
      else if (kind === 'segment') { svg.appendChild(E.svg('rect', { x: 100 - rr, y: 115 - rr, width: 120 + 2 * rr, height: 2 * rr, rx: rr, class: 'geo-locus' })); line(100, 115, 220, 115); dot(100, 115, 'A'); dot(220, 115, 'B'); }
      else if (kind === 'two') { line(160, 15, 160, 215, 'geo-locus-line'); line(90, 115, 230, 115, 'geo-dash'); line(90, 115, 160, 50, 'geo-dash'); line(230, 115, 160, 50, 'geo-dash'); dot(90, 115, 'A'); dot(230, 115, 'B'); svg.appendChild(E.svg('circle', { cx: 160, cy: 50, r: 4, class: 'geo-dot-hi' })); }
      else { line(30, 200, 290, 30); line(30, 60, 290, 190); var c = [160, 115], a1 = Math.atan2(-170, 260), a2 = Math.atan2(130, 260), m1 = (a1 + a2) / 2, m2 = m1 + Math.PI / 2; [m1, m2].forEach(function (m) { line(c[0] - 150 * Math.cos(m), c[1] - 150 * Math.sin(m), c[0] + 150 * Math.cos(m), c[1] + 150 * Math.sin(m), 'geo-locus-line'); }); }
      holder.innerHTML = ''; holder.appendChild(svg);
      Array.prototype.forEach.call(bar.children, function (btn) { btn.setAttribute('aria-pressed', btn.getAttribute('data-k') === kind ? 'true' : 'false'); });
      say.textContent = { point: 'All the points exactly ' + d + ' cm from P make a circle of radius ' + d + ' cm. Points inside the circle are nearer than ' + d + ' cm; points outside are further.', segment: 'All the points exactly ' + d + ' cm from the segment AB make two parallel lines joined by a semicircle at each end, like a running track.', two: 'All the points the same distance from A as from B make the perpendicular bisector of AB. The red point is equally far from both.', lines: 'All the points the same distance from two crossing lines make the bisectors of the angles between them.' }[kind];
    }
    draw();
  });
})();
