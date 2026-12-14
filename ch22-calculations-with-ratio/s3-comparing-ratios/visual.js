/* Visual for 22.3 Comparing two mixes by writing each ratio in the form 1 : n. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  var LINE = 'stroke:#1d2733;stroke-width:2;stroke-linecap:round;stroke-linejoin:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', LILAC = '#e3d9f0', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  function I(s) { return '<i>' + s + '</i>'; }
  function canvas(W, H, label, max) { return E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:' + (max || 26) + 'rem;margin:.6rem auto', role: 'img', 'aria-label': label }); }
  function chips(names, onPick) { var row = el('div', 'chip-row'), list = []; names.forEach(function (nm, i) { var c = el('button', 'chip', nm); c.type = 'button'; c.addEventListener('click', function () { onPick(i); }); list.push(c); row.appendChild(c); }); row.mark = function (k) { list.forEach(function (c, i) { c.setAttribute('aria-pressed', i === k ? 'true' : 'false'); }); }; return row; }
  function simp(n, dd) { var g = Q.gcd(n, dd) || 1; return [n / g, dd / g]; }
  function frh(n, dd) { var s = simp(n, dd); return s[1] === 1 ? String(s[0]) : Q.frac(s[0], s[1]); }
  function frt(n, dd) { var s = simp(n, dd); return s[1] === 1 ? String(s[0]) : s[0] + '/' + s[1]; }
  ready('mix', function (root) {
    var a1 = 1, w1 = 4, a2 = 2, w2 = 5, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('A: squash', 1, 5, a1, function (v) { a1 = v; draw(); })); controls.appendChild(E.slider('A: water', 1, 9, w1, function (v) { w1 = v; draw(); }));
    controls.appendChild(E.slider('B: squash', 1, 5, a2, function (v) { a2 = v; draw(); })); controls.appendChild(E.slider('B: water', 1, 9, w2, function (v) { w2 = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var W = 340, x0 = 34, bw = W - 48, svg = canvas(W, 110, 'Two drinks shown as bars');
      [[a1, w1, 'A', 16], [a2, w2, 'B', 62]].forEach(function (d) { var sq = bw * d[0] / (d[0] + d[1]); add(svg, 'rect', { x: x0, y: d[3], width: sq, height: 30, style: 'fill:#f08a3c;stroke:#1d2733;stroke-width:1.8' }); add(svg, 'rect', { x: x0 + sq, y: d[3], width: bw - sq, height: 30, style: 'fill:#cfe6f5;stroke:#1d2733;stroke-width:1.8' }); add(svg, 'text', { x: 18, y: d[3] + 20, style: TXT }, d[2]); add(svg, 'text', { x: x0 + bw / 2, y: d[3] + 20, style: TXT }, d[0] + ' : ' + d[1] + '  =  1 : ' + m(d[1] / d[0])); });
      holder.innerHTML = ''; holder.appendChild(svg);
      var s1 = a1 / (a1 + w1), s2 = a2 / (a2 + w2), same = a1 * w2 === a2 * w1;
      label.innerHTML = 'A is 1 : ' + m(w1 / a1) + ' &nbsp; B is 1 : ' + m(w2 / a2) + '<br><strong>' + (same ? 'Equally strong' : (s1 > s2 ? 'A' : 'B') + ' is stronger') + '</strong>';
      say.textContent = 'Orange shows squash and pale blue shows water. The two ratios are hard to compare as they stand, so divide each by its first number to get 1 part squash. Drink A has ' + m(w1 / a1) + ' parts water for each part squash; drink B has ' + m(w2 / a2) + '. ' + (same ? 'They are the same, so the ratios are equivalent.' : 'Less water per part of squash means a stronger drink, so ' + (s1 > s2 ? 'A' : 'B') + ' is stronger.') + ' The same method finds the best buy: compare the price for one unit.';
    }
    draw();
  });
})();
