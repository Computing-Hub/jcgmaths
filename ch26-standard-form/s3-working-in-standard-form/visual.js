/* Visual for 26.3 Multiplying in standard form, and adjusting when the front number reaches 10. */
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
  ready('sfcalc', function (root) {
    var a = 4, e1 = 3, c = 6, e2 = 5, holder = el('div'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('First front number', 1, 9, a, function (v) { a = v; draw(); })); controls.appendChild(E.slider('First power', -4, 6, e1, function (v) { e1 = v; draw(); }, m));
    controls.appendChild(E.slider('Second front number', 1, 9, c, function (v) { c = v; draw(); })); controls.appendChild(E.slider('Second power', -4, 6, e2, function (v) { e2 = v; draw(); }, m));
    root.appendChild(controls); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var p = a * c, e = e1 + e2, adj = p >= 10, lines = ['(' + a + ' × ' + sup(10, e1) + ') × (' + c + ' × ' + sup(10, e2) + ')', '= (' + a + ' × ' + c + ') × (' + sup(10, e1) + ' × ' + sup(10, e2) + ')', '= ' + p + ' × ' + sup(10, e)];
      if (adj) { lines.push('= ' + p / 10 + ' × 10 × ' + sup(10, e)); lines.push('= <strong>' + p / 10 + ' × ' + sup(10, e + 1) + '</strong>'); } else lines[2] = '= <strong>' + p + ' × ' + sup(10, e) + '</strong>';
      holder.innerHTML = lines.map(function (l) { return '<p class="calcline" style="display:block;text-align:center;margin:.3rem auto;max-width:19rem">' + l + '</p>'; }).join('');
      say.textContent = 'Multiplication can be done in any order, so group the front numbers together and the powers of 10 together. The front numbers multiply: ' + a + ' × ' + c + ' = ' + p + '. The powers of 10 have their indices added: ' + m(e1) + ' + ' + m(e2) + ' = ' + m(e) + '. ' + (adj ? p + ' is not between 1 and 10, so the answer is not yet in standard form. Write ' + p + ' as ' + p / 10 + ' × 10, which raises the power by 1.' : p + ' is between 1 and 10, so the answer is already in standard form.');
    }
    draw();
  });
})();
