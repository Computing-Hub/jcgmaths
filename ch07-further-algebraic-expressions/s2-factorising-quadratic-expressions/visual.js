/* Visual for 7.2 Factorising quadratics: every factor pair of the constant, with its sum. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('pairs', function (root) {
    var bq = 7, c = 12, list = el('div', 'pair-list'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    function m(n) { return String(n).replace('-', '−'); }
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('Coefficient of <i>x</i>', -12, 12, bq, function (v) { bq = v; draw(); }, m));
    controls.appendChild(E.slider('Constant term', -36, 36, c, function (v) { c = v; draw(); }, m));
    root.appendChild(controls); root.appendChild(label); root.appendChild(list); root.appendChild(say);
    function br(p) { return '(<i>x</i> ' + (p < 0 ? '− ' : '+ ') + Math.abs(p) + ')'; }
    function draw() {
      label.innerHTML = Q.expr([[1, 'x²'], [bq, 'x'], [c, '']]);
      list.innerHTML = '';
      if (c === 0) { say.textContent = 'With no constant term, take out x as a common factor: x(x ' + (bq < 0 ? '− ' : '+ ') + Math.abs(bq) + ').'; return; }
      var hit = null;
      for (var p = 1; p * p <= Math.abs(c); p++) if (c % p === 0) [[p, c / p], [-p, -c / p]].forEach(function (pr) {
        var ok = pr[0] + pr[1] === bq, row = el('div', 'pair-row' + (ok ? ' hit' : ''), m(pr[0]) + ' × ' + m(pr[1]) + ' = ' + m(c) + ' &nbsp; sum <strong>' + m(pr[0] + pr[1]) + '</strong>');
        if (ok) hit = pr; list.appendChild(row);
      });
      if (hit) { label.innerHTML += ' = <strong>' + br(hit[0]) + br(hit[1]) + '</strong>'; say.textContent = 'The pair ' + m(hit[0]) + ' and ' + m(hit[1]) + ' multiplies to ' + m(c) + ' and adds to ' + m(bq) + ', so those are the numbers in the brackets.'; }
      else say.textContent = 'No pair of whole numbers multiplies to ' + m(c) + ' and adds to ' + m(bq) + ', so this expression does not factorise with whole numbers.';
    }
    draw();
  });
})();
