/* Visual for 8.1 Linear equations: a balance that stays level when the same thing is done to both sides. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  ready('balance', function (root) {
    var a = 2, bb = 3, x = 4, stage = 0, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), row = el('div', 'chip-row');
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('Bags of <i>x</i>', 1, 3, a, function (v) { a = v; stage = 0; draw(); }));
    controls.appendChild(E.slider('Extra weights on the left', 1, 6, bb, function (v) { bb = v; stage = 0; draw(); }));
    controls.appendChild(E.slider('Hidden value of <i>x</i>', 1, 6, x, function (v) { x = v; stage = 0; draw(); }, function () { return '?'; }));
    var next = el('button', 'btn btn-quiet', ''), reset = el('button', 'btn btn-quiet', 'Start again'); next.type = reset.type = 'button';
    next.addEventListener('click', function () { if (stage < 2) stage++; draw(); }); reset.addEventListener('click', function () { stage = 0; draw(); });
    row.appendChild(next); row.appendChild(reset);
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(row); root.appendChild(say);
    function draw() {
      var bags = stage === 2 ? 1 : a, lw = stage === 0 ? bb : 0, rw = stage === 0 ? a * x + bb : stage === 1 ? a * x : x;
      var W = 340, H = 190, svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:24rem;margin:.6rem auto', role: 'img', 'aria-label': 'A balance showing the equation' });
      function add(tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
      add('line', { x1: 40, y1: 150, x2: 300, y2: 150, style: 'stroke:#1d2733;stroke-width:3;stroke-linecap:round' }); add('line', { x1: 170, y1: 150, x2: 170, y2: 178, style: 'stroke:#1d2733;stroke-width:3;stroke-linecap:round' }); add('line', { x1: 140, y1: 180, x2: 200, y2: 180, style: 'stroke:#1d2733;stroke-width:3;stroke-linecap:round' });
      add('line', { x1: 20, y1: 142, x2: 150, y2: 142, style: 'stroke:#1d2733;stroke-width:3;stroke-linecap:round' }); add('line', { x1: 190, y1: 142, x2: 320, y2: 142, style: 'stroke:#1d2733;stroke-width:3;stroke-linecap:round' });
      var i, px = 26;
      for (i = 0; i < bags; i++) { add('rect', { x: px, y: 108, width: 30, height: 32, rx: 6, class: 'bar-part fill-a' }); add('text', { x: px + 15, y: 124, class: 'bar-text on-fill' }, 'x'); px += 34; }
      for (i = 0; i < lw; i++) add('circle', { cx: px + 7 + (i % 3) * 15, cy: 133 - Math.floor(i / 3) * 15, r: 6.5, class: 'plot-point' });
      for (i = 0; i < rw; i++) add('circle', { cx: 199 + (i % 8) * 15, cy: 133 - Math.floor(i / 8) * 15, r: 6.5, class: 'plot-point' });
      holder.innerHTML = ''; holder.appendChild(svg);
      var left = (bags === 1 ? '' : bags) + '<i>x</i>' + (lw ? ' + ' + lw : '');
      label.innerHTML = left + ' = <strong>' + rw + '</strong>';
      next.textContent = stage === 0 ? 'Take ' + bb + ' from both sides' : stage === 1 ? (a === 1 ? 'Read the answer' : 'Divide both sides by ' + a) : 'Solved'; next.disabled = stage === 2;
      say.textContent = stage === 0 ? 'Each bag holds the same unknown number of weights, x. The scales balance, so ' + (a === 1 ? '' : a) + 'x + ' + bb + ' = ' + rw + '. To keep them level, whatever is done to one side must be done to the other.' : stage === 1 ? bb + ' weights have been taken from each side and the scales still balance: ' + (a === 1 ? '' : a) + 'x = ' + rw + '.' : 'Each side has been shared into ' + a + ' equal part' + (a === 1 ? '' : 's') + ', keeping one. One bag balances ' + x + ' weights, so x = ' + x + '.';
    }
    draw();
  });
})();
