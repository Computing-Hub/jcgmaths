/* Visual for 4.2 Finding the nth term: a sequence compared with the times table it is built on. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('nth', function (root) {
    var a = 3, c = 2, stage = el('div', 'mult-rows'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('Goes up by', 1, 9, a, function (v) { a = v; draw(); }));
    controls.appendChild(E.slider('Shift', -9, 9, c, function (v) { c = v; draw(); }, function (v) { return (v < 0 ? '−' : '+') + Math.abs(v); }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(stage); root.appendChild(say);
    function row(head, fn, cls) { var r = el('div', 'mult-row'); r.appendChild(el('span', 'mult-head', head)); for (var n = 1; n <= 7; n++) r.appendChild(el('span', 'mult-chip' + (cls || ''), String(fn(n)).replace('-', '−'))); return r; }
    function draw() {
      stage.innerHTML = '';
      stage.appendChild(row('<i>n</i>', function (n) { return n; }));
      stage.appendChild(row(a + '<i>n</i>', function (n) { return a * n; }));
      stage.appendChild(row('seq', function (n) { return a * n + c; }, ' hit'));
      label.innerHTML = '<i>n</i>th term = <strong>' + Q.expr([[a, 'n'], [c, '']]) + '</strong>';
      say.textContent = 'The sequence goes up by ' + a + ' each time, just like the ' + a + ' times table. ' + (c === 0 ? 'It is exactly the ' + a + ' times table.' : 'Every term is ' + Math.abs(c) + (c > 0 ? ' more' : ' less') + ' than the matching multiple of ' + a + ', so the rule is ' + a + 'n ' + (c > 0 ? '+ ' : '− ') + Math.abs(c) + '.');
    }
    draw();
  });
})();
