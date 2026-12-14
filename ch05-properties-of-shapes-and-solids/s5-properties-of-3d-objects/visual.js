/* Visual for 5.5 Properties of 3D objects: a prism or pyramid on any base, drawn as a rotating wireframe with its counts. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  var BASE = { 3: 'triangular', 4: 'square', 5: 'pentagonal', 6: 'hexagonal', 7: 'heptagonal', 8: 'octagonal' };
  ready('solid', function (root) {
    var n = 4, kind = 'prism', spin = 20;
    var bar = el('div', 'chip-row');
    [['prism', 'Prism'], ['pyramid', 'Pyramid']].forEach(function (k) { var btn = el('button', 'chip', k[1]); btn.type = 'button'; btn.setAttribute('data-k', k[0]); btn.addEventListener('click', function () { kind = k[0]; draw(); }); bar.appendChild(btn); });
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('Sides on the base', 3, 8, n, function (v) { n = v; draw(); }));
    controls.appendChild(E.slider('Turn the solid', 0, 72, 4, function (v) { spin = v * 5; draw(); }, function (v) { return v * 5 + '°'; }));
    var holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    root.appendChild(bar); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var pts = [], edges = [], i, R = 70, Hh = 60;
      for (i = 0; i < n; i++) { var a = spin * Math.PI / 180 + i * 2 * Math.PI / n; pts.push([R * Math.cos(a), Hh, R * Math.sin(a)]); }
      if (kind === 'prism') { for (i = 0; i < n; i++) pts.push([pts[i][0], -Hh, pts[i][2]]); for (i = 0; i < n; i++) { edges.push([i, (i + 1) % n], [n + i, n + (i + 1) % n], [i, n + i]); } }
      else { pts.push([0, -Hh - 15, 0]); for (i = 0; i < n; i++) { edges.push([i, (i + 1) % n], [i, n]); } }
      // simple oblique projection: depth (z) lifts points slightly up the page
      function proj(p) { return [130 + p[0], 115 + p[1] - p[2] * 0.38]; }
      var svg = E.svg('svg', { viewBox: '0 0 260 230', class: 'bar-svg geo-svg', role: 'img', 'aria-label': BASE[n] + ' ' + kind });
      edges.forEach(function (e) { var p = proj(pts[e[0]]), q = proj(pts[e[1]]), back = pts[e[0]][2] + pts[e[1]][2] > 30; svg.appendChild(E.svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], class: back ? 'geo-edge geo-edge-back' : 'geo-edge' })); });
      pts.forEach(function (p) { var q = proj(p); svg.appendChild(E.svg('circle', { cx: q[0], cy: q[1], r: 4, class: 'geo-dot-hi' })); });
      holder.innerHTML = ''; holder.appendChild(svg);
      var Fc = kind === 'prism' ? n + 2 : n + 1, Ec = kind === 'prism' ? 3 * n : 2 * n, Vc = kind === 'prism' ? 2 * n : n + 1;
      label.innerHTML = (n === 4 && kind === 'prism' ? 'cuboid' : n === 3 && kind === 'pyramid' ? 'tetrahedron' : BASE[n] + (kind === 'pyramid' ? '-based pyramid' : ' prism')) + ': <strong>' + Fc + '</strong> faces, <strong>' + Ec + '</strong> edges, <strong>' + Vc + '</strong> vertices';
      Array.prototype.forEach.call(bar.children, function (btn) { btn.setAttribute('aria-pressed', btn.getAttribute('data-k') === kind ? 'true' : 'false'); });
      say.textContent = (kind === 'prism' ? 'A prism has two matching ends joined by ' + n + ' rectangles. ' : 'A pyramid has one base and ' + n + ' triangles meeting at the apex. ') + 'Euler’s formula always holds: faces + vertices − edges = ' + Fc + ' + ' + Vc + ' − ' + Ec + ' = 2.';
    }
    draw();
  });
})();
