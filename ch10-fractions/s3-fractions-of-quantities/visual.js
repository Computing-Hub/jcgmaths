/* Visual for 10.3 Fractions of quantities: a bar model that shares an amount
   into equal parts and shades the fraction wanted. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function model(root) {
    var n = 3, d = 5, part = 12, W = Math.max(280, Math.min(640, root.clientWidth || 640));
    var sN = E.slider('Numerator', 1, 10, n, function (v) { n = Math.min(v, d); sN.set(n); draw(); });
    var sD = E.slider('Denominator', 2, 10, d, function (v) { d = v; if (n > d) { n = d; sN.set(n); } draw(); });
    var sP = E.slider('Total amount', 1, 15, part, function (v) { part = v; draw(); }, function (v) { return v * d; });
    var controls = el('div', 'controls'); [sN, sD, sP].forEach(function (s) { controls.appendChild(s); });
    var holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var total = part * d, H = 56, w = (W - 4) / d;
      sP.set(part);
      var svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + (H + 24), class: 'bar-svg', role: 'img', 'aria-label': 'Bar model of ' + n + ' ' + d + 'ths of ' + total });
      for (var i = 0; i < d; i++) {
        svg.appendChild(E.svg('rect', { x: 2 + i * w, y: 2, width: w, height: H - 4, class: 'bar-part' + (i < n ? ' fill-a' : '') }));
        var t = E.svg('text', { x: 2 + i * w + w / 2, y: H / 2, class: 'bar-text' + (i < n ? ' on-fill' : '') }); t.textContent = part; svg.appendChild(t);
      }
      var whole = E.svg('text', { x: W / 2, y: H + 14, class: 'bar-text' }); whole.textContent = 'whole bar = ' + total; svg.appendChild(whole);
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = Q.frac(n, d) + ' of ' + total + ' = ' + total + ' ÷ ' + d + ' × ' + n + ' = <strong>' + part * n + '</strong>';
      say.textContent = 'The whole amount, ' + total + ', is shared into ' + d + ' equal parts of ' + part + '. ' + n + (n === 1 ? ' part is' : ' parts are') + ' shaded: ' + n + ' × ' + part + ' = ' + part * n + '. The ' + (d - n) + ' unshaded part' + (d - n === 1 ? '' : 's') + ' make ' + part * (d - n) + '.';
    }
    draw();
  }
  document.addEventListener('DOMContentLoaded', function () { var m = document.getElementById('model'); if (m) model(m); });
})();
