/* Visual for 2.2 Prime numbers and prime factors: a factor tree the student
   builds by choosing how to split each number that is not prime. */
(function () {
  'use strict';
  var Q = window.QHelp;
  var NUMBERS = [24, 36, 48, 60, 72, 84, 90, 96, 100, 120, 126, 144, 180, 210, 225, 360];
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function splits(v) { var out = []; for (var a = 2; a * a <= v; a++) if (v % a === 0) out.push([a, v / a]); return out; }

  function tree(root) {
    var top, open = null;
    var controls = el('div', 'controls');
    var wrap = el('label', 'ctl'), sel = document.createElement('select');
    wrap.appendChild(el('span', 'ctl-cap', 'Number to split'));
    NUMBERS.forEach(function (n) { var o = el('option', null, String(n)); o.value = n; sel.appendChild(o); });
    sel.value = 60; wrap.appendChild(sel);
    var reset = el('button', 'btn btn-quiet', 'Start again'); reset.type = 'button';
    controls.appendChild(wrap); controls.appendChild(reset);
    var stage = el('div', 'tree-stage'), chooser = el('div', 'chip-row tree-chooser'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(stage); root.appendChild(chooser); root.appendChild(say);

    function start() { top = { v: Number(sel.value), kids: null }; open = null; draw(); }
    function leaves(node, out) { if (node.kids) node.kids.forEach(function (k) { leaves(k, out); }); else out.push(node.v); return out; }
    function render(node) {
      var box = el('div', 'tnode'), prime = Q.isPrime(node.v), label;
      if (node.kids || prime) label = el('span', 'tval' + (prime ? ' tprime' : ''), String(node.v));
      else {
        label = el('button', 'tval tsplit' + (open === node ? ' topen' : ''), String(node.v)); label.type = 'button';
        label.setAttribute('aria-label', 'Split ' + node.v);
        label.addEventListener('click', function () { open = open === node ? null : node; draw(); });
      }
      box.appendChild(label);
      if (node.kids) { var kids = el('div', 'tkids'); node.kids.forEach(function (k) { kids.appendChild(render(k)); }); box.appendChild(kids); }
      return box;
    }
    function draw() {
      stage.innerHTML = ''; stage.appendChild(render(top));
      chooser.innerHTML = '';
      if (open) {
        chooser.appendChild(el('span', 'chooser-label', 'Split ' + open.v + ' as'));
        splits(open.v).forEach(function (p) {
          var btn = el('button', 'chip', p[0] + ' × ' + p[1]); btn.type = 'button';
          btn.addEventListener('click', function () { open.kids = [{ v: p[0], kids: null }, { v: p[1], kids: null }]; open = null; draw(); });
          chooser.appendChild(btn);
        });
      }
      var ls = leaves(top, []), done = ls.every(Q.isPrime);
      if (done) {
        ls.sort(function (a, b) { return a - b; });
        say.innerHTML = 'Every branch ends in a prime. <strong>' + top.v + ' = ' + ls.join(' × ') + ' = ' + Q.indexForm(ls) + '</strong>. Press “Start again” and split it a different way: the primes at the ends are always the same.';
      } else if (open) say.textContent = 'Choose a pair of factors that multiply to make ' + open.v + '.';
      else say.textContent = 'Tap a boxed number to split it into two factors. Circled numbers are prime and cannot be split.';
    }
    sel.addEventListener('change', start); reset.addEventListener('click', start);
    start();
  }
  document.addEventListener('DOMContentLoaded', function () { var t = document.getElementById('tree'); if (t) tree(t); });
})();
