/* Visual for 12.2 Compound units: speed as the steepness of a distance-time graph. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 1000) / 1000).replace('-', '−'); }
  var RAD = Math.PI / 180, LINE = 'stroke:#1d2733;stroke-width:2.5;stroke-linecap:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', CORAL = '#f3b8a8', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  ready('travel', function (root) {
    var s = 60, t = 4, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Speed (km/h)', 1, 10, s / 10, function (x) { s = x * 10; draw(); }, function (x) { return x * 10; }));
    controls.appendChild(E.slider('Time (hours)', 1, 10, t, function (x) { t = x; draw(); }, function (x) { return x / 2; }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var hrs = t / 2, dist = s * hrs, g = E.plot({ xmin: 0, xmax: 5, ymin: 0, ymax: 500, ystep: 50, ylabel: 2, label: 'Distance against time' });
      g.curve(function (x) { return x <= hrs ? s * x : NaN; }).line(hrs, 0, hrs, dist).line(0, dist, hrs, dist).point(hrs, dist);
      holder.innerHTML = ''; holder.appendChild(g.svg);
      label.innerHTML = s + ' km/h × ' + hrs + ' h = <strong>' + dist + ' km</strong>';
      say.textContent = 'Time is along the bottom (hours) and distance up the side (km). At ' + s + ' km/h the line climbs ' + s + ' km for every hour, so after ' + hrs + ' hour' + (hrs === 1 ? '' : 's') + ' the distance is ' + dist + ' km. A faster speed gives a steeper line. Reading it backwards: ' + dist + ' ÷ ' + hrs + ' = ' + s + ' km/h, and ' + dist + ' ÷ ' + s + ' = ' + hrs + ' h.';
    }
    draw();
  });
})();
