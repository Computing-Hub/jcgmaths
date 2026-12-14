/* Visuals for 2.1 Review of number properties:
   1. a 1-100 grid that highlights multiples, factors, primes, squares, cubes or triangular numbers
   2. every rectangle that can be made from n tiles (its factor pairs) */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function isSquare(n) { var r = Math.round(Math.sqrt(n)); return r * r === n; }
  function isCube(n) { var r = Math.round(Math.cbrt(n)); return r * r * r === n; }
  function isTri(n) { var k = Math.round((Math.sqrt(8 * n + 1) - 1) / 2); return k * (k + 1) / 2 === n; }

  function grid(root) {
    var mode = 'multiples', m = 6, fOf = 36;
    var MODES = [['multiples', 'Multiples'], ['factors', 'Factors'], ['primes', 'Primes'], ['squares', 'Squares'], ['cubes', 'Cubes'], ['triangular', 'Triangular']];
    var bar = el('div', 'chip-row'); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Highlight');
    MODES.forEach(function (md) {
      var btn = el('button', 'chip', md[1]); btn.type = 'button'; btn.setAttribute('data-mode', md[0]);
      btn.addEventListener('click', function () { mode = md[0]; draw(); }); bar.appendChild(btn);
    });
    var sMult = E.slider('Multiples of', 2, 12, m, function (v) { m = v; draw(); });
    var sFact = E.slider('Factors of', 2, 100, fOf, function (v) { fOf = v; draw(); });
    var cells = el('div', 'grid100'), say = el('p', 'nl-say');
    for (var i = 1; i <= 100; i++) cells.appendChild(el('span', 'g-cell', String(i)));
    root.appendChild(bar); root.appendChild(sMult); root.appendChild(sFact); root.appendChild(cells); root.appendChild(say);
    function draw() {
      var test = { multiples: function (n) { return n % m === 0; }, factors: function (n) { return fOf % n === 0; }, primes: Q.isPrime, squares: isSquare, cubes: isCube, triangular: isTri }[mode];
      var hits = [];
      Array.prototype.forEach.call(cells.children, function (c, i) { var on = test(i + 1); c.className = 'g-cell' + (on ? ' on' : ''); if (on) hits.push(i + 1); });
      Array.prototype.forEach.call(bar.children, function (btn) { btn.setAttribute('aria-pressed', btn.getAttribute('data-mode') === mode ? 'true' : 'false'); });
      sMult.hidden = mode !== 'multiples'; sFact.hidden = mode !== 'factors';
      say.textContent = {
        multiples: 'The multiples of ' + m + ' are the ' + m + ' times table. They go on for ever: ' + hits.slice(0, 5).join(', ') + ' ...',
        factors: fOf + ' has ' + hits.length + ' factors: ' + hits.join(', ') + '. Factors come in pairs that multiply to make ' + fOf + '.',
        primes: 'There are 25 prime numbers below 100. Each has exactly two factors. Notice that 1 is not prime, and 2 is the only even prime.',
        squares: 'Square numbers: 1 × 1, 2 × 2, 3 × 3 ... The gaps between them grow by 2 each time: 3, 5, 7, 9 ...',
        cubes: 'Cube numbers: 1 × 1 × 1, 2 × 2 × 2, 3 × 3 × 3, 4 × 4 × 4. Only four of them are below 100.',
        triangular: 'Triangular numbers: 1, 1 + 2, 1 + 2 + 3 ... Each one adds the next counting number.'
      }[mode];
    }
    draw();
  }

  function rectangles(root) {
    var n = 12;
    var stage = el('div', 'rects'), say = el('p', 'nl-say');
    root.appendChild(E.slider('Number of tiles', 1, 36, n, function (v) { n = v; draw(); }));
    root.appendChild(stage); root.appendChild(say);
    function draw() {
      stage.innerHTML = '';
      var pairs = []; for (var a = 1; a * a <= n; a++) if (n % a === 0) pairs.push([a, n / a]);
      pairs.forEach(function (p) {
        var card = el('div', 'rect-card'), S = p[1] > 24 ? 7 : 9, w = p[1] * S, h = p[0] * S;
        var svg = E.svg('svg', { viewBox: '0 0 ' + (w + 2) + ' ' + (h + 2), width: Math.min(w + 2, 330), role: 'img', 'aria-label': p[0] + ' by ' + p[1] + ' rectangle' });
        for (var r = 0; r < p[0]; r++) for (var c = 0; c < p[1]; c++) svg.appendChild(E.svg('rect', { x: 1 + c * S, y: 1 + r * S, width: S - 1, height: S - 1, rx: 1.5, class: p[0] === p[1] ? 'tile tile-sq' : 'tile' }));
        card.appendChild(svg); card.appendChild(el('p', 'rect-label', p[0] + ' × ' + p[1]));
        stage.appendChild(card);
      });
      var fs = Q.factors(n), text = n + ' has ' + fs.length + (fs.length === 1 ? ' factor: ' : ' factors: ') + fs.join(', ') + '. ';
      if (n === 1) text += 'With only one factor, 1 is not a prime number.';
      else if (pairs.length === 1) text += 'Only one rectangle is possible, so ' + n + ' is prime.';
      else if (Math.sqrt(n) % 1 === 0) text += 'One rectangle is a square, so ' + n + ' is a square number and has an odd number of factors.';
      else text += 'Each rectangle gives a pair of factors.';
      say.textContent = text;
    }
    draw();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var a = document.getElementById('grid'); if (a) grid(a);
    var c = document.getElementById('rectangles'); if (c) rectangles(c);
  });
})();
