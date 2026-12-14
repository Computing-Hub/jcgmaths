/* Visuals for 10.2 Operations with fractions:
   1. adding two fractions by re-cutting both bars into the same size pieces
   2. multiplying two fractions as an overlapping area */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  // cells: array of class names (or '') for each of the d parts; k draws dotted subdivisions
  function bar(cells, k, W) {
    var H = 40, d = cells.length, w = (W - 4) / d, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', role: 'img' });
    cells.forEach(function (c, i) { svg.appendChild(E.svg('rect', { x: 2 + i * w, y: 2, width: w, height: H - 4, class: 'bar-part' + (c ? ' ' + c : '') })); });
    if (k > 1) for (var j = 1; j < d * k; j++) if (j % k !== 0) svg.appendChild(E.svg('line', { x1: 2 + j * w / k, y1: 2, x2: 2 + j * w / k, y2: H - 2, class: 'bar-sub' }));
    return svg;
  }
  function cells(d, n, cls) { var out = []; for (var i = 0; i < d; i++) out.push(i < n ? cls : ''); return out; }
  function simplest(n, d) { var h = Q.gcd(n, d); return n % d === 0 ? String(n / d) : n > d ? Q.mixed(n / h, d / h) : Q.frac(n / h, d / h); }

  function adder(root) {
    var a = 1, bb = 2, c = 1, d = 3, W = width(root);
    var sA = E.slider('First numerator', 1, 8, a, function (v) { a = Math.min(v, bb); sA.set(a); draw(); });
    var sB = E.slider('First denominator', 2, 8, bb, function (v) { bb = v; if (a > bb) { a = bb; sA.set(a); } draw(); });
    var sC = E.slider('Second numerator', 1, 8, c, function (v) { c = Math.min(v, d); sC.set(c); draw(); });
    var sD = E.slider('Second denominator', 2, 8, d, function (v) { d = v; if (c > d) { c = d; sC.set(c); } draw(); });
    var controls = el('div', 'controls'); [sA, sB, sC, sD].forEach(function (s) { controls.appendChild(s); });
    var holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var L = Q.lcm(bb, d), x = a * (L / bb), y = c * (L / d), sum = x + y;
      holder.innerHTML = '';
      holder.appendChild(el('p', 'bar-caption', 'The two fractions, cut into pieces of the same size'));
      holder.appendChild(bar(cells(bb, a, 'fill-a'), L / bb, W)); holder.appendChild(bar(cells(d, c, 'fill-b'), L / d, W));
      holder.appendChild(el('p', 'bar-caption', 'Put together'));
      var all = []; for (var i = 0; i < Math.max(L, Math.ceil(sum / L) * L); i++) all.push(i < x ? 'fill-a' : i < sum ? 'fill-b' : '');
      for (var s = 0; s < all.length; s += L) holder.appendChild(bar(all.slice(s, s + L), 1, W));
      label.innerHTML = Q.frac(a, bb) + ' + ' + Q.frac(c, d) + ' = ' + Q.frac(x, L) + ' + ' + Q.frac(y, L) + ' = <strong>' + Q.frac(sum, L) + '</strong>' + (simplest(sum, L) !== Q.frac(sum, L) ? ' = <strong>' + simplest(sum, L) + '</strong>' : '');
      say.textContent = bb === d ? 'The pieces are already the same size, so just add the numerators.' : 'Halves, thirds and so on are different sizes, so they cannot be counted together. Cutting both bars into ' + L + ' equal pieces makes them countable: ' + x + ' + ' + y + ' = ' + sum + ' pieces.' + (sum > L ? ' That is more than one whole bar.' : '');
    }
    draw();
  }

  function area(root) {
    var a = 2, bb = 3, c = 3, d = 4;
    var sA = E.slider('First numerator', 1, 8, a, function (v) { a = Math.min(v, bb); sA.set(a); draw(); });
    var sB = E.slider('First denominator', 2, 8, bb, function (v) { bb = v; if (a > bb) { a = bb; sA.set(a); } draw(); });
    var sC = E.slider('Second numerator', 1, 8, c, function (v) { c = Math.min(v, d); sC.set(c); draw(); });
    var sD = E.slider('Second denominator', 2, 8, d, function (v) { d = v; if (c > d) { c = d; sC.set(c); } draw(); });
    var controls = el('div', 'controls'); [sA, sB, sC, sD].forEach(function (s) { controls.appendChild(s); });
    var holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var S = 240, svg = E.svg('svg', { viewBox: '0 0 ' + (S + 4) + ' ' + (S + 4), class: 'bar-svg', style: 'max-width:16rem;margin:.6rem auto', role: 'img', 'aria-label': 'Area model' });
      var w = S / bb, h = S / d;
      for (var row = 0; row < d; row++) for (var col = 0; col < bb; col++) {
        var inA = col < a, inC = row < c;
        svg.appendChild(E.svg('rect', { x: 2 + col * w, y: 2 + row * h, width: w, height: h, class: 'bar-part' + (inA && inC ? ' fill-both' : inA ? ' fill-a' : inC ? ' fill-b' : '') }));
      }
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = Q.frac(a, bb) + ' × ' + Q.frac(c, d) + ' = ' + Q.frac(a + ' × ' + c, bb + ' × ' + d) + ' = <strong>' + Q.frac(a * c, bb * d) + '</strong>' + (Q.gcd(a * c, bb * d) > 1 ? ' = <strong>' + simplest(a * c, bb * d) + '</strong>' : '');
      say.textContent = 'The square is cut into ' + bb + ' columns and ' + d + ' rows: ' + bb * d + ' cells. ' + a + (a === 1 ? ' column is' : ' columns are') + ' green and ' + c + (c === 1 ? ' row is' : ' rows are') + ' yellow. They overlap in ' + a * c + ' purple cell' + (a * c === 1 ? '' : 's') + ', so the product is ' + a * c + ' out of ' + bb * d + '.';
    }
    draw();
  }
  document.addEventListener('DOMContentLoaded', function () {
    var x = document.getElementById('adder'); if (x) adder(x);
    var y = document.getElementById('area'); if (y) area(y);
  });
})();
