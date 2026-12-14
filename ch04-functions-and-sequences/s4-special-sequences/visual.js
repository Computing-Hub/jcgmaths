/* Visual for 4.4 Special sequences: square and triangular numbers as dots, and other sequences as lists. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('special', function (root) {
    var type = 'square', n = 4;
    var bar = el('div', 'chip-row'); bar.setAttribute('role', 'group');
    [['square', 'Square'], ['triangular', 'Triangular'], ['cube', 'Cube'], ['fibonacci', 'Fibonacci'], ['geometric', 'Geometric']].forEach(function (t) {
      var btn = el('button', 'chip', t[1]); btn.type = 'button'; btn.setAttribute('data-t', t[0]); btn.addEventListener('click', function () { type = t[0]; draw(); }); bar.appendChild(btn);
    });
    var holder = el('div'), chips = el('div', 'mult-row'), say = el('p', 'nl-say');
    root.appendChild(bar); root.appendChild(E.slider('Term number', 1, 8, n, function (v) { n = v; draw(); })); root.appendChild(holder); root.appendChild(chips); root.appendChild(say);
    function terms() {
      var out = [], i;
      for (i = 1; i <= 8; i++) out.push(type === 'square' ? i * i : type === 'triangular' ? i * (i + 1) / 2 : type === 'cube' ? i * i * i : type === 'geometric' ? Math.pow(2, i - 1) * 3 : 0);
      if (type === 'fibonacci') { out = [1, 1]; while (out.length < 8) out.push(out[out.length - 1] + out[out.length - 2]); }
      return out;
    }
    function draw() {
      var list = terms(), S = 20;
      Array.prototype.forEach.call(bar.children, function (btn) { btn.setAttribute('aria-pressed', btn.getAttribute('data-t') === type ? 'true' : 'false'); });
      holder.innerHTML = '';
      if (type === 'square' || type === 'triangular') {
        var svg = E.svg('svg', { viewBox: '0 0 ' + (8 * S + 4) + ' ' + (8 * S + 4), class: 'bar-svg', style: 'max-width:11rem;margin:.6rem auto', role: 'img', 'aria-label': list[n - 1] + ' dots' });
        for (var row = 0; row < n; row++) for (var col = 0; col < (type === 'square' ? n : row + 1); col++) svg.appendChild(E.svg('circle', { cx: 2 + col * S + S / 2, cy: 2 + row * S + S / 2, r: 7, class: row === n - 1 || (type === 'square' && col === n - 1) ? 'dot-a' : 'dot-b' }));
        holder.appendChild(svg);
      }
      chips.innerHTML = '';
      list.forEach(function (v, i) { chips.appendChild(el('span', 'mult-chip' + (i === n - 1 ? ' hit' : ''), String(v))); });
      var v = list[n - 1];
      say.textContent = {
        square: 'Term ' + n + ' is ' + n + ' × ' + n + ' = ' + v + '. The yellow dots are the ones added to the square before: an odd number each time (1, 3, 5, 7 ...).',
        triangular: 'Term ' + n + ' is 1 + 2 + ... + ' + n + ' = ' + v + '. Each new row (yellow) has one more dot than the last.',
        cube: 'Term ' + n + ' is ' + n + ' × ' + n + ' × ' + n + ' = ' + v + '. Cube numbers grow very quickly.',
        fibonacci: n > 2 ? 'Term ' + n + ' is the sum of the two terms before it: ' + list[n - 3] + ' + ' + list[n - 2] + ' = ' + v + '.' : 'The Fibonacci sequence starts 1, 1. Every later term is the sum of the two before it.',
        geometric: 'Each term is double the one before: the common ratio is 2. Term ' + n + ' is ' + v + '.'
      }[type];
    }
    draw();
  });
})();
