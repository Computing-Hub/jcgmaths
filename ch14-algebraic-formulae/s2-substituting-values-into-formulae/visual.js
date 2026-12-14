/* Visual for 14.2 Substituting: replace each letter with its number, then follow the order of operations. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  var LINE = 'stroke:#1d2733;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  function I(s) { return '<i>' + s + '</i>'; }
  ready('subst', function (root) {
    var u = 5, a = 3, t = 4, holder = el('div'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider(I('u'), 0, 20, u, function (v) { u = v; draw(); }));
    controls.appendChild(E.slider(I('a'), -5, 9, a, function (v) { a = v; draw(); }, m));
    controls.appendChild(E.slider(I('t'), 0, 10, t, function (v) { t = v; draw(); }));
    root.appendChild(controls); root.appendChild(holder); root.appendChild(say);
    function sg(n) { return n < 0 ? '(' + m(n) + ')' : String(n); }
    function draw() {
      var lines = [I('v') + ' = ' + I('u') + ' + ' + I('a') + I('t'), I('v') + ' = ' + u + ' + ' + sg(a) + ' × ' + t, I('v') + ' = ' + u + ' + ' + sg(a * t), I('v') + ' = <strong>' + m(u + a * t) + '</strong>'];
      holder.innerHTML = lines.map(function (l) { return '<p class="calcline" style="display:block;text-align:center;margin:.3rem auto;max-width:16rem">' + l + '</p>'; }).join('');
      say.textContent = 'Each letter is swapped for its number. “at” means a × t, so the multiplication sign has to be written in. Multiplication is done before addition: ' + sg(a) + ' × ' + t + ' = ' + m(a * t) + ' first, then ' + u + ' + ' + sg(a * t) + ' = ' + m(u + a * t) + '.' + (a < 0 ? ' A negative value goes in a bracket so its sign is not lost.' : '');
    }
    draw();
  });
})();
