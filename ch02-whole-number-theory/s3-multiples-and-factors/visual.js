/* Visuals for 2.3 Multiples and factors:
   1. a Venn diagram of prime factors showing where the HCF and LCM come from
   2. two rows of multiples that meet at the LCM */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function prod(list) { return list.reduce(function (a, x) { return a * x; }, 1); }

  function venn(root) {
    var a = 24, c = 36;
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('First number', 4, 90, a, function (v) { a = v; draw(); }));
    controls.appendChild(E.slider('Second number', 4, 90, c, function (v) { c = v; draw(); }));
    var holder = el('div'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(holder); root.appendChild(say);
    function column(svg, list, x, cls) {
      var per = 2, rows = Math.ceil(list.length / per) || 1;
      list.forEach(function (p, i) {
        var row = Math.floor(i / per), inRow = Math.min(per, list.length - row * per), col = i % per;
        var t = E.svg('text', { x: x + (col - (inRow - 1) / 2) * 30, y: 112 + (row - (rows - 1) / 2) * 30, class: 'venn-num ' + cls });
        t.textContent = p; svg.appendChild(t);
      });
    }
    function draw() {
      var pa = Q.primeFactors(a), pb = Q.primeFactors(c), shared = [], left = [], right = pb.slice();
      pa.forEach(function (p) { var i = right.indexOf(p); if (i !== -1) { shared.push(p); right.splice(i, 1); } else left.push(p); });
      holder.innerHTML = '';
      var svg = E.svg('svg', { viewBox: '0 0 360 215', class: 'venn-svg', role: 'img', 'aria-label': 'Venn diagram of the prime factors of ' + a + ' and ' + c });
      svg.appendChild(E.svg('circle', { cx: 130, cy: 110, r: 95, class: 'venn-a' }));
      svg.appendChild(E.svg('circle', { cx: 230, cy: 110, r: 95, class: 'venn-b' }));
      var la = E.svg('text', { x: 62, y: 20, class: 'venn-title' }); la.textContent = a; svg.appendChild(la);
      var lb = E.svg('text', { x: 298, y: 20, class: 'venn-title' }); lb.textContent = c; svg.appendChild(lb);
      column(svg, left, 78, 'venn-left'); column(svg, shared, 180, 'venn-mid'); column(svg, right, 282, 'venn-right');
      holder.appendChild(svg);
      var h = prod(shared), l = prod(left) * h * prod(right);
      say.innerHTML = a + ' = ' + Q.indexForm(pa) + ' and ' + c + ' = ' + Q.indexForm(pb) + '.<br><strong>HCF = ' + (shared.length ? shared.join(' × ') + ' = ' : '') + h + '</strong> (the overlap' + (shared.length ? '' : ' is empty, so the only common factor is 1') + ').<br><strong>LCM = ' + left.concat(shared, right).join(' × ') + ' = ' + l + '</strong> (everything in the diagram).';
    }
    draw();
  }

  function meet(root) {
    var a = 6, c = 8;
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('First number', 2, 12, a, function (v) { a = v; draw(); }));
    controls.appendChild(E.slider('Second number', 2, 12, c, function (v) { c = v; draw(); }));
    var stage = el('div', 'mult-rows'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(stage); root.appendChild(say);
    function row(n, l) {
      var r = el('div', 'mult-row'); r.appendChild(el('span', 'mult-head', '× ' + n));
      for (var x = n; x <= l; x += n) r.appendChild(el('span', 'mult-chip' + (x === l ? ' hit' : ''), String(x)));
      return r;
    }
    function draw() {
      var l = Q.lcm(a, c);
      stage.innerHTML = ''; stage.appendChild(row(a, l)); stage.appendChild(row(c, l));
      say.textContent = a === c ? 'The numbers are the same, so the LCM is ' + a + '.' : 'The lists first meet at ' + l + ', so the LCM of ' + a + ' and ' + c + ' is ' + l + '.' + (l === a * c ? ' Here that equals ' + a + ' × ' + c + ', because the two numbers share no factors except 1.' : ' That is smaller than ' + a + ' × ' + c + ' = ' + a * c + ', because the numbers share the factor ' + Q.gcd(a, c) + '.');
    }
    draw();
  }
  document.addEventListener('DOMContentLoaded', function () {
    var v = document.getElementById('venn'); if (v) venn(v);
    var m = document.getElementById('meet'); if (m) meet(m);
  });
})();
