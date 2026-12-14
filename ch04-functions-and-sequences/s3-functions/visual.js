/* Visual for 4.3 Functions: a two-step machine with a table of inputs and outputs. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('machine', function (root) {
    var a = 2, c = 3, x = 4, stage = el('div', 'machines'), table = el('div', 'mult-rows'), say = el('p', 'nl-say');
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('Input', 0, 10, x, function (v) { x = v; draw(); }));
    controls.appendChild(E.slider('Multiply by', 1, 6, a, function (v) { a = v; draw(); }));
    controls.appendChild(E.slider('Then add', -6, 9, c, function (v) { c = v; draw(); }, function (v) { return String(v).replace('-', '−'); }));
    root.appendChild(controls); root.appendChild(stage); root.appendChild(table); root.appendChild(say);
    function m(s) { return String(s).replace('-', '−'); }
    function draw() {
      var r = el('div', 'mrow');
      [['mval in', x], ['marrow', '→'], ['mbox', '× ' + a], ['marrow', '→'], ['mval', a * x], ['marrow', '→'], ['mbox', (c < 0 ? '− ' : '+ ') + Math.abs(c)], ['marrow', '→'], ['mval', m(a * x + c)]].forEach(function (p) { r.appendChild(el('span', p[0], String(p[1]))); });
      stage.innerHTML = ''; stage.appendChild(r);
      table.innerHTML = '';
      var r1 = el('div', 'mult-row'), r2 = el('div', 'mult-row'); r1.appendChild(el('span', 'mult-head', 'in')); r2.appendChild(el('span', 'mult-head', 'out'));
      for (var i = 0; i <= 6; i++) { r1.appendChild(el('span', 'mult-chip' + (i === x ? ' hit' : ''), String(i))); r2.appendChild(el('span', 'mult-chip' + (i === x ? ' hit' : ''), m(a * i + c))); }
      table.appendChild(r1); table.appendChild(r2);
      say.innerHTML = 'Every input has exactly one output. As a rule: <strong><i>y</i> = ' + Q.expr([[a, 'x'], [c, '']]) + '</strong>. Each time the input goes up by 1, the output goes up by ' + a + '.';
    }
    draw();
  });
})();
