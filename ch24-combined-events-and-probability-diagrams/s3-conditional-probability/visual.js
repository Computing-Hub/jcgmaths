/* Visual for 24.3 Conditional probability: the condition picks out one row or column of the table. */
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
  ready('given', function (root) {
    var n = [[12, 8], [6, 14]], k = 0, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    var CASES = [['P(pass)', null], ['P(pass | Group A)', 'r0'], ['P(pass | Group B)', 'r1'], ['P(Group A | pass)', 'c0']], row = chips(CASES.map(function (c) { return c[0]; }), function (i) { k = i; draw(); });
    [['A pass', 0, 0], ['A fail', 0, 1], ['B pass', 1, 0], ['B fail', 1, 1]].forEach(function (s) { controls.appendChild(E.slider(s[0], 1, 20, n[s[1]][s[2]], function (v) { n[s[1]][s[2]] = v; draw(); })); });
    root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      row.mark(k);
      var tot = n[0][0] + n[0][1] + n[1][0] + n[1][1], sel = CASES[k][1], on = function (i, j) { return sel === null || sel === 'r' + i || sel === 'c' + j; }, hit = function (i, j) { return on(i, j) && (k === 3 ? i === 0 && j === 0 : j === 0); };
      var td = function (v, i, j) { return '<td style="border:1.5px solid #1d2733;padding:.3rem .7rem;text-align:center;background:' + (i < 2 && j < 2 ? (hit(i, j) ? '#f6cf6b' : on(i, j) ? '#e6f4f1' : '#fff') : '#fff') + ';' + (i < 2 && j < 2 && !on(i, j) ? 'color:#9aa3ad' : '') + '">' + v + '</td>'; }, th = function (s) { return '<th style="border:1.5px solid #1d2733;padding:.3rem .7rem;background:#f3efe4">' + s + '</th>'; };
      holder.innerHTML = '<table style="border-collapse:collapse;margin:.5rem auto;font:600 1rem ui-monospace,monospace"><tr>' + th('') + th('Pass') + th('Fail') + th('Total') + '</tr><tr>' + th('Group A') + td(n[0][0], 0, 0) + td(n[0][1], 0, 1) + td(n[0][0] + n[0][1], 0, 2) + '</tr><tr>' + th('Group B') + td(n[1][0], 1, 0) + td(n[1][1], 1, 1) + td(n[1][0] + n[1][1], 1, 2) + '</tr><tr>' + th('Total') + td(n[0][0] + n[1][0], 2, 0) + td(n[0][1] + n[1][1], 2, 1) + td(tot, 2, 2) + '</tr></table>';
      var num = k === 0 ? n[0][0] + n[1][0] : k === 1 ? n[0][0] : k === 2 ? n[1][0] : n[0][0], den = k === 0 ? tot : k === 1 ? n[0][0] + n[0][1] : k === 2 ? n[1][0] + n[1][1] : n[0][0] + n[1][0];
      label.innerHTML = CASES[k][0] + ' = ' + Q.frac(num, den) + (simp(num, den)[1] !== den ? ' = <strong>' + frh(num, den) + '</strong>' : '');
      say.textContent = k === 0 ? 'With no condition, everyone counts: ' + num + ' passes out of all ' + tot + ' people.' : 'The bar “|” is read “given”. The condition tells you which people are being chosen from: ' + (k === 1 ? 'Group A only' : k === 2 ? 'Group B only' : 'only those who passed') + ' (the tinted cells), ' + den + ' people. The yellow cell shows how many of those fit: ' + num + '. The grey cells are ignored altogether. ' + (k === 3 ? 'Notice this is not the same as P(pass | Group A): swapping the condition changes the total you divide by.' : 'Compare with P(pass) for everyone: if the two differ, passing is not independent of the group.');
    }
    draw();
  });
})();
