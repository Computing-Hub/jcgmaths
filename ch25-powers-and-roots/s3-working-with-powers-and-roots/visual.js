/* Visual for 25.3 Estimating a square root from the square numbers either side. */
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
  ready('root', function (root) {
    var n = 40, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Number', 2, 150, n, function (v) { n = v; draw(); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var lo = Math.floor(Math.sqrt(n)), exact = lo * lo === n, hi = exact ? lo : lo + 1, r = Math.sqrt(n), svg = canvas(340, 150, 'A square of area ' + n + ' between two whole-number squares', 24), u = 9.2, x0 = 20, yb = 132;
      if (!exact) add(svg, 'rect', { x: x0, y: yb - hi * u, width: hi * u, height: hi * u, style: 'fill:' + LILAC + ';stroke:#1d2733;stroke-width:1.5;stroke-dasharray:5 4' });
      add(svg, 'rect', { x: x0, y: yb - r * u, width: r * u, height: r * u, style: 'fill:' + GOLD + ';stroke:#1d2733;stroke-width:2' });
      add(svg, 'rect', { x: x0, y: yb - lo * u, width: lo * u, height: lo * u, style: 'fill:' + TEAL + ';stroke:#1d2733;stroke-width:1.5' });
      var tx = 220;
      add(svg, 'text', { x: tx, y: 40, style: TXT }, lo + '² = ' + lo * lo + ' (green)'); add(svg, 'text', { x: tx, y: 66, style: TXT }, 'area ' + n + ' (yellow)'); if (!exact) add(svg, 'text', { x: tx, y: 92, style: TXT }, hi + '² = ' + hi * hi + ' (dashed)');
      holder.innerHTML = ''; holder.appendChild(svg);
      label.innerHTML = exact ? '√' + n + ' = <strong>' + lo + '</strong>' : lo + ' &lt; √' + n + ' &lt; ' + hi + ' &nbsp; (√' + n + ' ≈ <strong>' + r.toFixed(2) + '</strong>)';
      say.textContent = exact ? n + ' is a square number, so its square root is exactly ' + lo + '.' : 'The yellow square has area ' + n + ', so its side is √' + n + '. It is bigger than the ' + lo + ' by ' + lo + ' square (area ' + lo * lo + ') and smaller than the ' + hi + ' by ' + hi + ' square (area ' + hi * hi + '), so √' + n + ' is between ' + lo + ' and ' + hi + '. ' + n + ' is ' + (n - lo * lo < hi * hi - n ? 'nearer to ' + lo * lo + ', so the root is nearer to ' + lo : 'nearer to ' + hi * hi + ', so the root is nearer to ' + hi) + '. A calculator gives ' + r.toFixed(2) + '.';
    }
    draw();
  });
})();
