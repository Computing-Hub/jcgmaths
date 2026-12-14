/* Visual for 3.3 Multiplying out brackets: the area of a rectangle a high and (x + b) wide. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  // A rectangle split into an x part and a number part. Returns an SVG.
  function areaModel(h, p, q, x, W) {
    var unit = Math.min(26, (W - 60) / (p * x + q)), H = Math.max(46, Math.min(150, h * unit)), w1 = p * x * unit, w2 = q * unit;
    var svg = E.svg("svg", { viewBox: "0 0 " + W + " " + (H + 46), class: "bar-svg", role: "img", "aria-label": "Area model" });
    function text(x0, y0, s, cls) { var t = E.svg("text", { x: x0, y: y0, class: "bar-text " + (cls || "") }); t.textContent = s; svg.appendChild(t); }
    svg.appendChild(E.svg("rect", { x: 40, y: 24, width: w1, height: H, class: "bar-part fill-a" }));
    svg.appendChild(E.svg("rect", { x: 40 + w1, y: 24, width: w2, height: H, class: "bar-part fill-b" }));
    text(40 + w1 / 2, 12, (p === 1 ? "" : p) + "x"); text(40 + w1 + w2 / 2, 12, String(q)); text(20, 24 + H / 2, String(h));
    text(40 + w1 / 2, 24 + H / 2, h * p + "x", "on-fill"); text(40 + w1 + w2 / 2, 24 + H / 2, String(h * q));
    return svg;
  }
  ready('area', function (root) {
    var h = 3, q = 4, x = 5, W = width(root);
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('Number outside the bracket', 1, 9, h, function (v) { h = v; draw(); }));
    controls.appendChild(E.slider('Number inside the bracket', 1, 9, q, function (v) { q = v; draw(); }));
    controls.appendChild(E.slider('Try a length for <i>x</i>', 1, 10, x, function (v) { x = v; draw(); }));
    var holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      holder.innerHTML = ''; holder.appendChild(areaModel(h, 1, q, x, W));
      label.innerHTML = h + '(<i>x</i> + ' + q + ') = <strong>' + h + '<i>x</i> + ' + h * q + '</strong>';
      say.textContent = 'The rectangle is ' + h + ' high and x + ' + q + ' wide. Its area is the green part (' + h + ' × x) plus the yellow part (' + h + ' × ' + q + '). With x = ' + x + ': ' + h + ' × ' + (x + q) + ' = ' + h * (x + q) + ', and ' + h * x + ' + ' + h * q + ' = ' + h * (x + q) + '. It works whatever x is.';
    }
    draw();
  });
})();
