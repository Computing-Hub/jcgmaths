/* Visuals for 10.1 Equivalent fractions:
   1. a fraction bar whose parts can be split further to show equivalent fractions
   2. two bars compared side by side */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  // A bar split into d equal parts with the first n filled; each part can be subdivided into k pieces.
  function bar(n, d, k, cls, W) {
    var H = 46, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', role: 'img', 'aria-label': n + ' out of ' + d + ' parts shaded' });
    var w = (W - 4) / d;
    for (var i = 0; i < d; i++) svg.appendChild(E.svg('rect', { x: 2 + i * w, y: 2, width: w, height: H - 4, class: 'bar-part' + (i < n ? ' ' + cls : '') }));
    if (k > 1) for (var j = 1; j < d * k; j++) if (j % k !== 0) svg.appendChild(E.svg('line', { x1: 2 + j * w / k, y1: 2, x2: 2 + j * w / k, y2: H - 2, class: 'bar-sub' }));
    return svg;
  }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }

  function equivalent(root) {
    var n = 2, d = 3, k = 2, W = width(root);
    var sN = E.slider('Numerator', 1, 12, n, function (v) { n = Math.min(v, d); sN.set(n); draw(); });
    var sD = E.slider('Denominator', 2, 12, d, function (v) { d = v; if (n > d) { n = d; sN.set(n); } draw(); });
    var sK = E.slider('Split each part into', 1, 5, k, function (v) { k = v; draw(); });
    var controls = el('div', 'controls'); controls.appendChild(sN); controls.appendChild(sD); controls.appendChild(sK);
    var holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      holder.innerHTML = ''; holder.appendChild(bar(n, d, k, 'fill-a', W));
      label.innerHTML = Q.frac(n, d) + (k > 1 ? ' = ' + Q.frac(n + ' × ' + k, d + ' × ' + k) + ' = <strong>' + Q.frac(n * k, d * k) + '</strong>' : '');
      var h = Q.gcd(n, d);
      say.textContent = k > 1 ? 'Every part is cut into ' + k + ', so there are ' + k + ' times as many parts and ' + k + ' times as many shaded. The shaded amount has not changed.'
        : h > 1 ? 'Top and bottom both divide by ' + h + ', so this fraction simplifies to ' + n / h + '/' + d / h + '.' : 'Move the third slider to cut each part into smaller equal pieces.';
    }
    draw();
  }

  function compare(root) {
    var a = 3, bb = 4, c = 5, d = 8, W = width(root);
    var sA = E.slider('First numerator', 1, 12, a, function (v) { a = Math.min(v, bb); sA.set(a); draw(); });
    var sB = E.slider('First denominator', 2, 12, bb, function (v) { bb = v; if (a > bb) { a = bb; sA.set(a); } draw(); });
    var sC = E.slider('Second numerator', 1, 12, c, function (v) { c = Math.min(v, d); sC.set(c); draw(); });
    var sD = E.slider('Second denominator', 2, 12, d, function (v) { d = v; if (c > d) { c = d; sC.set(c); } draw(); });
    var controls = el('div', 'controls'); [sA, sB, sC, sD].forEach(function (s) { controls.appendChild(s); });
    var holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var L = Q.lcm(bb, d), x = a * (L / bb), y = c * (L / d);
      holder.innerHTML = ''; holder.appendChild(bar(a, bb, L / bb, 'fill-a', W)); holder.appendChild(bar(c, d, L / d, 'fill-b', W));
      label.innerHTML = Q.frac(a, bb) + ' <strong>' + (x > y ? '&gt;' : x < y ? '&lt;' : '=') + '</strong> ' + Q.frac(c, d);
      say.textContent = 'With both bars cut into ' + L + ' equal pieces (the dotted lines), the fractions are ' + x + '/' + L + ' and ' + y + '/' + L + '. ' + (x === y ? 'They are equivalent.' : 'Now the numerators can be compared directly.');
    }
    draw();
  }
  document.addEventListener('DOMContentLoaded', function () {
    var e1 = document.getElementById('equivalent'); if (e1) equivalent(e1);
    var e2 = document.getElementById('compare'); if (e2) compare(e2);
  });
})();
