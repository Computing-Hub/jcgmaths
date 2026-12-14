/* Visual for 7.4 Algebraic fractions: test a correct and an incorrect simplification with numbers. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('cancel', function (root) {
    var x = 4, table = el('div', 'check-table'), say = el('p', 'nl-say');
    root.appendChild(E.slider('Value of <i>x</i>', 1, 12, x, function (v) { x = v; draw(); }));
    root.appendChild(table); root.appendChild(say);
    function fmt(v) { return String(Math.round(v * 100) / 100); }
    function row(title, a, av, bb, bv) {
      var same = Math.abs(av - bv) < 1e-9, r = el('div', 'check-row ' + (same ? 'same' : 'diff'));
      r.appendChild(el('p', 'bar-caption', title));
      r.appendChild(el('p', 'check-line', a + ' = <strong>' + fmt(av) + '</strong>'));
      r.appendChild(el('p', 'check-line', bb + ' = <strong>' + fmt(bv) + '</strong>'));
      r.appendChild(el('p', 'check-verdict', same ? 'Equal' : 'Not equal'));
      return r;
    }
    function draw() {
      table.innerHTML = '';
      table.appendChild(row('Factorise, then cancel a whole bracket', Q.frac(Q.it('x² + 5x + 6'), Q.it('x + 2')), (x * x + 5 * x + 6) / (x + 2), Q.it('x + 3'), x + 3));
      table.appendChild(row('“Cancelling” the x on its own', Q.frac(Q.it('x + 6'), Q.it('x + 2')), (x + 6) / (x + 2), '3', 3));
      table.appendChild(row('“Cancelling” a number from one term', Q.frac(Q.it('x + 6'), '6'), (x + 6) / 6, Q.it('x + 1'), x + 1));
      say.textContent = 'A correct simplification gives equal values for every value of x. The first row always matches because (x + 2) is a factor of the whole numerator. The other two only cross out part of the top or bottom, so the values disagree' + (x === 4 ? ' (except by coincidence at particular values).' : '.');
    }
    draw();
  });
})();
