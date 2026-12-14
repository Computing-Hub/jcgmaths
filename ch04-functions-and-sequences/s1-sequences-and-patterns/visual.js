/* Visual for 4.1 Sequences and patterns: a row of matchstick squares that grows by three sticks each time. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('pattern', function (root) {
    var n = 3, W = width(root), holder = el('div'), chips = el('div', 'mult-row'), say = el('p', 'nl-say');
    root.appendChild(E.slider('Pattern number', 1, 8, n, function (v) { n = v; draw(); }));
    root.appendChild(holder); root.appendChild(chips); root.appendChild(say);
    function draw() {
      var S = Math.min(56, (W - 20) / 8), svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + (S + 20), class: 'bar-svg', role: 'img', 'aria-label': n + ' squares made from ' + (3 * n + 1) + ' matchsticks' });
      function stick(x1, y1, x2, y2, fresh) { svg.appendChild(E.svg('line', { x1: x1, y1: y1, x2: x2, y2: y2, class: 'stick' + (fresh ? ' stick-new' : '') })); }
      stick(10, 10, 10, 10 + S, false);
      for (var i = 0; i < n; i++) { var x = 10 + i * S, fresh = i === n - 1 && n > 1; stick(x, 10, x + S, 10, fresh); stick(x, 10 + S, x + S, 10 + S, fresh); stick(x + S, 10, x + S, 10 + S, fresh); }
      holder.innerHTML = ''; holder.appendChild(svg);
      chips.innerHTML = '';
      for (var k = 1; k <= 8; k++) chips.appendChild(el('span', 'mult-chip' + (k === n ? ' hit' : ''), String(3 * k + 1)));
      say.textContent = 'Pattern ' + n + ' uses ' + (3 * n + 1) + ' matchsticks. ' + (n > 1 ? 'The red sticks are the 3 added to make it from pattern ' + (n - 1) + '. ' : '') + 'The term-to-term rule is “add 3”: 4, 7, 10, 13, ...';
    }
    draw();
  });
})();
