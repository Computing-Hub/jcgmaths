/* Visual for 22.2 Sharing in a ratio: a bar cut into equal parts. */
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
  ready('share', function (root) {
    var a = 2, c = 3, per = 12, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('First share (parts)', 1, 6, a, function (v) { a = v; draw(); })); controls.appendChild(E.slider('Second share (parts)', 1, 6, c, function (v) { c = v; draw(); })); controls.appendChild(E.slider('Value of one part (£)', 1, 20, per, function (v) { per = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var n = a + c, W = 340, x0 = 14, w = (W - 28) / n, svg = canvas(W, 100, 'A bar divided into ' + n + ' equal parts');
      for (var i = 0; i < n; i++) { add(svg, 'rect', { x: x0 + i * w, y: 30, width: w, height: 36, style: 'fill:' + (i < a ? TEAL : GOLD) + ';stroke:#1d2733;stroke-width:1.8' }); add(svg, 'text', { x: x0 + (i + 0.5) * w, y: 53, style: TXT }, '£' + per); }
      add(svg, 'text', { x: x0 + a * w / 2, y: 20, style: TXT }, '£' + a * per); add(svg, 'text', { x: x0 + a * w + c * w / 2, y: 20, style: TXT }, '£' + c * per);
      add(svg, 'text', { x: W / 2, y: 88, style: TXT }, 'total £' + n * per);
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = '£' + n * per + ' in the ratio ' + a + ' : ' + c + '<br><strong>£' + a * per + '</strong> and <strong>£' + c * per + '</strong>';
      say.textContent = 'Sharing in the ratio ' + a + ' : ' + c + ' means cutting the total into ' + a + ' + ' + c + ' = ' + n + ' equal parts. One part is £' + n * per + ' ÷ ' + n + ' = £' + per + '. The first share is ' + a + ' part' + (a === 1 ? '' : 's') + ', £' + a * per + ', and the second is ' + c + ' part' + (c === 1 ? '' : 's') + ', £' + c * per + '. The two shares add back to the total, which is a useful check.';
    }
    draw();
  });
})();
