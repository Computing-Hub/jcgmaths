/* Visual for 25.1 Index notation: a power as repeated multiplication, growing step by step. */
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
  function sup(b2, e) { return b2 + '<sup>' + String(e).replace('-', '−') + '</sup>'; }
  function group(s) { var p = String(s).split('.'); return p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (p[1] ? '.' + p[1] : ''); }
  ready('powers', function (root) {
    var base = 2, e = 5, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Base', 2, 10, base, function (v) { base = v; draw(); })); controls.appendChild(E.slider('Index', -3, 8, e, function (v) { e = v; draw(); }, m));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var lo = -3, hi = Math.max(4, e), cells = '', i;
      for (i = hi; i >= lo; i--) { var on = i === e, v = i >= 0 ? group(Math.pow(base, i)) : '1/' + group(Math.pow(base, -i)); cells += '<tr style="' + (on ? 'background:#f6cf6b;font-weight:700' : '') + '"><td style="border:1.5px solid #1d2733;padding:.2rem .7rem;text-align:center">' + sup(base, i) + '</td><td style="border:1.5px solid #1d2733;padding:.2rem .7rem;text-align:right">' + v + '</td></tr>'; }
      holder.innerHTML = '<table style="border-collapse:collapse;margin:.5rem auto;font:500 .95rem ui-monospace,monospace">' + cells + '</table>';
      var val = e >= 0 ? group(Math.pow(base, e)) : Q.frac(1, group(Math.pow(base, -e)));
      label.innerHTML = sup(base, e) + ' = ' + (e > 1 ? Array(e + 1).join(base + ' × ').slice(0, -3) + ' = ' : '') + '<strong>' + val + '</strong>';
      say.textContent = (e > 1 ? 'The index ' + e + ' says how many ' + base + 's are multiplied together. ' : e === 1 ? 'An index of 1 means a single ' + base + '. ' : e === 0 ? 'An index of 0 always gives 1. ' : 'A negative index gives a fraction: 1 over ' + base + ' to the power ' + (-e) + '. It is not a negative number. ') + 'Read the table from the bottom up: each step up multiplies by ' + base + '. Read it downwards: each step divides by ' + base + '. Carrying on dividing past ' + base + ' gives 1 for index 0, then 1/' + base + ' for index −1, and so on. That is why zero and negative indices mean what they do.';
    }
    draw();
  });
})();
