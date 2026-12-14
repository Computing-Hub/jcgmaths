/* Visual for 6.1 Geometrical instruments: a protractor with both scales over an adjustable angle. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('protractor', function (root) {
    var ang = 50, fromLeft = false, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    var bar = el('div', 'chip-row');
    [[false, 'Angle opens from the right'], [true, 'Angle opens from the left']].forEach(function (o) { var btn = el('button', 'chip', o[1]); btn.type = 'button'; btn.addEventListener('click', function () { fromLeft = o[0]; draw(); }); btn.setAttribute('data-l', o[0]); bar.appendChild(btn); });
    root.appendChild(bar); root.appendChild(E.slider('Size of the angle', 5, 175, ang, function (v) { ang = v; draw(); }, function (v) { return v + '°'; }));
    root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var cx = 170, cy = 175, R = 150, svg = E.svg('svg', { viewBox: '0 0 340 200', class: 'bar-svg', role: 'img', 'aria-label': 'Protractor measuring ' + ang + ' degrees' });
      function P(deg, rr) { var a = deg * Math.PI / 180; return [cx + rr * Math.cos(a), cy - rr * Math.sin(a)]; }
      svg.appendChild(E.svg('path', { d: 'M' + (cx - R) + ' ' + cy + ' A' + R + ' ' + R + ' 0 0 1 ' + (cx + R) + ' ' + cy + ' Z', class: 'pro-body' }));
      for (var d = 0; d <= 180; d += 5) { var p = P(d, R), q = P(d, R - (d % 10 === 0 ? 12 : 6)); svg.appendChild(E.svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], class: 'pro-tick' })); }
      for (d = 0; d <= 180; d += 30) {
        var lift = d === 0 || d === 180 ? -7 : 4, o = P(d, R - 24), i = P(d, R - 46), t1 = E.svg('text', { x: o[0], y: o[1] + lift, class: 'pro-outer' }), t2 = E.svg('text', { x: i[0], y: i[1] + lift, class: 'pro-inner' });
        t1.textContent = 180 - d; t2.textContent = d; svg.appendChild(t1); svg.appendChild(t2);
      }
      var arm = fromLeft ? 180 - ang : ang, base = fromLeft ? 180 : 0, e = P(arm, R + 14), bpt = P(base, R + 14);
      svg.appendChild(E.svg('line', { x1: cx, y1: cy, x2: bpt[0], y2: bpt[1], class: 'geo-hi' })); svg.appendChild(E.svg('line', { x1: cx, y1: cy, x2: e[0], y2: e[1], class: 'geo-hi' }));
      svg.appendChild(E.svg('circle', { cx: cx, cy: cy, r: 4, class: 'geo-dot' }));
      holder.innerHTML = ''; holder.appendChild(svg);
      Array.prototype.forEach.call(bar.children, function (btn) { btn.setAttribute('aria-pressed', String(btn.getAttribute('data-l') === String(fromLeft))); });
      label.innerHTML = 'The angle is <strong>' + ang + '°</strong>';
      say.textContent = 'One arm lies along the zero line on the ' + (fromLeft ? 'left' : 'right') + ', so use the scale that starts at 0 there: the ' + (fromLeft ? 'outer (grey)' : 'inner (green)') + ' scale reads ' + ang + '. The other scale reads ' + (180 - ang) + ', which would be wrong: this angle is clearly ' + (ang < 90 ? 'acute' : ang === 90 ? 'a right angle' : 'obtuse') + '.';
    }
    draw();
  });
})();
