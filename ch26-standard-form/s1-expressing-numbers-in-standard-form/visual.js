/* Visual for 26.1 Standard form: the power of 10 moves the digits. */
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
  function ordinary(a10, e) { var digits = String(a10), shift = e - 1, s; if (shift >= 0) s = digits + Array(shift + 1).join('0'); else { var pad = Array(Math.max(0, -shift - digits.length + 1) + 1).join('0') + digits; s = pad.slice(0, pad.length + shift) + '.' + pad.slice(pad.length + shift); s = s.replace(/0+$/, '').replace(/\.$/, ''); } return s; }
  ready('shift', function (root) {
    var a = 37, e = 4, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Number in front', 10, 99, a, function (v) { a = v; draw(); }, function (v) { return v / 10; })); controls.appendChild(E.slider('Power of 10', -6, 9, e, function (v) { e = v; draw(); }, m));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var ord = ordinary(a, e), cols = '', heads = '', i, names = { 9: 'billions', 6: 'millions', 3: 'thousands', 0: 'ones', '-3': 'thousandths', '-6': 'millionths' };
      // place-value columns from 10^9 down to 10^-7
      var d1 = Math.floor(a / 10), d2 = a % 10;
      for (i = 9; i >= -7; i--) { var digit = i === e ? d1 : i === e - 1 ? (d2 || (i >= 0 ? 0 : '')) : (i < e - 1 && i >= 0) || (i > e && i <= 0) ? 0 : ''; var on = i === e || (i === e - 1 && d2); cols += '<td style="border:1px solid #9aa3ad;width:1.15rem;height:1.7rem;text-align:center;font:700 .9rem ui-monospace,monospace;background:' + (on ? '#f6cf6b' : '#fff') + ';' + (i === 0 ? 'border-right:3px solid #d2472a' : '') + '">' + digit + '</td>'; heads += '<td style="font:500 .5rem ui-monospace,monospace;text-align:center;color:#55606d;' + (i === 0 ? 'border-right:3px solid transparent' : '') + '">' + (i % 3 === 0 ? '10<sup>' + m(i) + '</sup>' : '') + '</td>'; }
      holder.innerHTML = '<div style="overflow-x:auto"><table style="border-collapse:collapse;margin:.5rem auto"><tr>' + heads + '</tr><tr>' + cols + '</tr></table></div>';
      label.innerHTML = a / 10 + ' × ' + sup(10, e) + ' = <strong>' + group(ord) + '</strong>';
      say.textContent = 'The red line is the decimal point. The yellow digits are the number in front, ' + a / 10 + '. The power of 10 says which column the first digit sits in: with 10 to the power ' + m(e) + ' it is in the ' + (e === 0 ? 'ones' : e > 0 ? '1' + Array(e + 1).join('0') + 's' : (e === -1 ? 'tenths' : e === -2 ? 'hundredths' : e === -3 ? 'thousandths' : '10 to the ' + m(e))) + ' column. ' + (e > 0 ? 'A positive power makes a large number; zeros fill the empty columns up to the decimal point.' : e < 0 ? 'A negative power makes a number smaller than 1; zeros fill the columns between the decimal point and the first digit.' : 'A power of 0 leaves the number as it is.') + ' Standard form is useful because the size of the number can be read straight from the power.';
    }
    draw();
  });
})();
