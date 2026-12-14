/* Visual for 25.2 The laws of indices seen as rows of factors. */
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
  ready('laws', function (root) {
    var a = 3, c = 2, mode = 0, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    var row = chips(['Multiply', 'Divide', 'Power of a power'], function (i) { mode = i; draw(); });
    controls.appendChild(E.slider('First index', 1, 6, a, function (v) { a = v; draw(); })); controls.appendChild(E.slider('Second index', 1, 5, c, function (v) { c = v; draw(); }));
    root.appendChild(row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function tiles(n, colour, struck) { var s = ''; for (var i = 0; i < n; i++) s += '<span style="display:inline-block;min-width:1.5rem;padding:.15rem .3rem;margin:.1rem;border:1.5px solid #1d2733;border-radius:.35rem;background:' + colour + ';font:700 .95rem ui-monospace,monospace;text-align:center;' + (struck && i < struck ? 'text-decoration:line-through;opacity:.45' : '') + '">2</span>'; return s; }
    function draw() {
      row.mark(mode);
      var res = mode === 0 ? a + c : mode === 1 ? a - c : a * c, html;
      if (mode === 0) html = '<div style="text-align:center;margin:.5rem 0">' + tiles(a, TEAL) + ' <b>×</b> ' + tiles(c, GOLD) + '</div>';
      else if (mode === 1) html = '<div style="text-align:center;margin:.5rem 0"><div>' + tiles(a, TEAL, Math.min(a, c)) + '</div><div style="border-top:2.5px solid #1d2733;width:70%;margin:.25rem auto"></div><div>' + tiles(c, GOLD, Math.min(a, c)) + '</div></div>';
      else { html = '<div style="text-align:center;margin:.5rem 0">'; for (var i = 0; i < c; i++) html += '<span style="display:inline-block;border:1.5px dashed #6b4a8a;border-radius:.5rem;padding:.1rem;margin:.15rem">' + tiles(a, i % 2 ? GOLD : TEAL) + '</span>'; html += '</div>'; }
      holder.innerHTML = html;
      label.innerHTML = (mode === 0 ? sup(2, a) + ' × ' + sup(2, c) : mode === 1 ? sup(2, a) + ' ÷ ' + sup(2, c) : '(' + sup(2, a) + ')<sup>' + c + '</sup>') + ' = <strong>' + sup(2, res) + '</strong> = ' + (res >= 0 ? group(Math.pow(2, res)) : Q.frac(1, Math.pow(2, -res)));
      say.textContent = mode === 0 ? 'Multiplying puts the two rows of 2s end to end: ' + a + ' twos and then ' + c + ' more make ' + (a + c) + ' twos. So the indices are added: ' + a + ' + ' + c + ' = ' + res + '.' : mode === 1 ? 'Dividing cancels a 2 on the bottom with a 2 on the top, ' + Math.min(a, c) + ' time' + (Math.min(a, c) === 1 ? '' : 's') + '. ' + (res > 0 ? res + ' two' + (res === 1 ? ' is' : 's are') + ' left on top' : res === 0 ? 'Everything cancels, leaving 1, which is 2 to the power 0' : (-res) + ' two' + (res === -1 ? ' is' : 's are') + ' left on the bottom, giving a fraction and a negative index') + '. So the indices are subtracted: ' + a + ' − ' + c + ' = ' + m(res) + '.' : 'There are ' + c + ' groups, each holding ' + a + ' twos: ' + c + ' × ' + a + ' = ' + res + ' twos altogether. So for a power of a power, the indices are multiplied.';
    }
    draw();
  });
})();
