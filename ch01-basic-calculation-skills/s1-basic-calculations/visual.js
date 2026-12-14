/* Visuals for 1.1 Basic calculations:
   1. a number line that shows adding and subtracting positive and negative numbers
   2. a pattern strip that shows why negative x negative is positive */
(function () {
  'use strict';
  var M = '−';
  var NS = 'http://www.w3.org/2000/svg';
  function f(n) { return (n < 0 ? M : '') + Math.abs(n); }
  function p(n) { return n < 0 ? '(' + f(n) + ')' : f(n); }
  function svg(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  /* ---------- number line ---------- */
  function numberLine(root) {
    var a = 3, bVal = -5, op = '-';
    // Size the drawing to the space available so labels stay readable on a phone.
    var W = Math.max(320, Math.min(760, root.clientWidth || 760));
    var H = 190, L = 22, R = W - 22, Y = 130, MIN = -20, MAX = 20;
    function x(v) { return L + (v - MIN) / (MAX - MIN) * (R - L); }

    var s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', class: 'nl-svg' });
    var title = svg('title'); s.appendChild(title);
    var defs = svg('defs');
    ['right', 'left'].forEach(function (id) {
      var m = svg('marker', { id: 'head-' + id, viewBox: '0 0 10 10', refX: '8', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse' });
      m.appendChild(svg('path', { d: 'M0 0 L10 5 L0 10 z', class: 'nl-head-' + id }));
      defs.appendChild(m);
    });
    s.appendChild(defs);
    s.appendChild(svg('line', { x1: L - 10, y1: Y, x2: R + 10, y2: Y, class: 'nl-axis' }));
    for (var v = MIN; v <= MAX; v++) {
      var big = v % 5 === 0;
      s.appendChild(svg('line', { x1: x(v), y1: Y - (big ? 9 : 5), x2: x(v), y2: Y + (big ? 9 : 5), class: 'nl-tick' + (v === 0 ? ' nl-zero' : '') }));
      if (big) {
        var t = svg('text', { x: x(v), y: Y + 30, class: 'nl-label' + (v === 0 ? ' nl-zero' : '') });
        t.textContent = f(v); s.appendChild(t);
      }
    }
    var arc = svg('path', { class: 'nl-arc', fill: 'none' });
    var startDot = svg('circle', { r: 7, cy: Y, class: 'nl-start' });
    var endDot = svg('circle', { r: 8, cy: Y, class: 'nl-end' });
    var startLbl = svg('text', { y: Y - 16, class: 'nl-tag' });
    var endLbl = svg('text', { y: Y - 16, class: 'nl-tag nl-tag-end' });
    var moveLbl = svg('text', { class: 'nl-move' });
    [arc, startDot, endDot, startLbl, endLbl, moveLbl].forEach(function (n) { s.appendChild(n); });

    var eq = document.createElement('p'); eq.className = 'nl-eq'; eq.setAttribute('aria-live', 'polite');
    var say = document.createElement('p'); say.className = 'nl-say';

    function control(label, get, set) {
      var wrap = document.createElement('label'); wrap.className = 'ctl';
      var cap = document.createElement('span'); cap.className = 'ctl-cap';
      var range = document.createElement('input');
      range.type = 'range'; range.min = -10; range.max = 10; range.step = 1; range.value = get();
      function paint() { cap.innerHTML = label + ' <strong>' + f(get()) + '</strong>'; }
      range.addEventListener('input', function () { set(Number(range.value)); paint(); draw(); });
      paint(); wrap.appendChild(cap); wrap.appendChild(range);
      return wrap;
    }
    var ops = document.createElement('div'); ops.className = 'ctl ops'; ops.setAttribute('role', 'group'); ops.setAttribute('aria-label', 'Operation');
    [['+', 'Add'], ['-', 'Subtract']].forEach(function (o) {
      var btn = document.createElement('button');
      btn.type = 'button'; btn.textContent = o[1]; btn.setAttribute('data-op', o[0]);
      btn.addEventListener('click', function () { op = o[0]; draw(); });
      ops.appendChild(btn);
    });

    function draw() {
      var move = op === '+' ? bVal : -bVal;
      var end = a + move;
      var dir = move > 0 ? 'right' : 'left';
      var x1 = x(a), x2 = x(end), lift = Math.min(90, 26 + Math.abs(x2 - x1) * 0.22);
      startDot.setAttribute('cx', x1); endDot.setAttribute('cx', x2);
      startLbl.setAttribute('x', x1); startLbl.textContent = 'start';
      endLbl.setAttribute('x', x2); endLbl.textContent = move === 0 ? '' : f(end);
      startLbl.setAttribute('y', Y + 52); endLbl.setAttribute('y', Y + 52);
      if (move === 0) {
        arc.setAttribute('d', ''); moveLbl.textContent = '';
      } else {
        arc.setAttribute('d', 'M' + x1 + ' ' + (Y - 10) + ' Q' + (x1 + x2) / 2 + ' ' + (Y - 10 - lift * 2) + ' ' + x2 + ' ' + (Y - 12));
        arc.setAttribute('class', 'nl-arc nl-' + dir);
        arc.setAttribute('marker-end', 'url(#head-' + dir + ')');
        moveLbl.setAttribute('x', (x1 + x2) / 2); moveLbl.setAttribute('y', Y - 20 - lift);
        moveLbl.setAttribute('class', 'nl-move nl-move-' + dir);
        moveLbl.textContent = Math.abs(move) + (dir === 'right' ? ' right →' : ' ← left');
      }
      var sign = op === '+' ? '+' : M;
      eq.innerHTML = f(a) + ' ' + sign + ' ' + p(bVal) + ' = <strong>' + f(end) + '</strong>';
      title.textContent = 'Number line showing ' + f(a) + ' ' + sign + ' ' + p(bVal) + ' = ' + f(end);
      var text;
      if (bVal === 0) text = 'Adding or subtracting zero leaves you where you started.';
      else if (op === '+' && bVal > 0) text = 'Adding a positive number: move ' + bVal + ' to the right.';
      else if (op === '+') text = 'Adding a negative number: move ' + (-bVal) + ' to the left. It is the same as ' + f(a) + ' ' + M + ' ' + (-bVal) + '.';
      else if (bVal > 0) text = 'Subtracting a positive number: move ' + bVal + ' to the left.';
      else text = 'Subtracting a negative number flips the direction: move ' + (-bVal) + ' to the right. It is the same as ' + f(a) + ' + ' + (-bVal) + '.';
      say.textContent = text;
      Array.prototype.forEach.call(ops.children, function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-op') === op ? 'true' : 'false');
      });
    }

    var controls = document.createElement('div'); controls.className = 'controls';
    controls.appendChild(control('Start at', function () { return a; }, function (v) { a = v; }));
    controls.appendChild(ops);
    controls.appendChild(control('Second number', function () { return bVal; }, function (v) { bVal = v; }));
    root.appendChild(controls); root.appendChild(eq); root.appendChild(s); root.appendChild(say);
    draw();
  }

  // Rebuild the number line if the page width changes (for example, a phone is rotated).
  function mountNumberLine(root) {
    var last = root.clientWidth;
    numberLine(root);
    window.addEventListener('resize', function () {
      if (Math.abs(root.clientWidth - last) < 40) return;
      last = root.clientWidth; root.innerHTML = ''; numberLine(root);
    });
  }

  /* ---------- multiplication pattern ---------- */
  function pattern(root) {
    var m = 4;
    var wrap = document.createElement('label'); wrap.className = 'ctl';
    var cap = document.createElement('span'); cap.className = 'ctl-cap';
    var range = document.createElement('input');
    range.type = 'range'; range.min = -6; range.max = 6; range.step = 1; range.value = m;
    var strip = document.createElement('div'); strip.className = 'pattern'; strip.setAttribute('aria-live', 'polite');
    var say = document.createElement('p'); say.className = 'nl-say';
    function draw() {
      cap.innerHTML = 'Multiply by <strong>' + f(m) + '</strong>';
      strip.innerHTML = '';
      for (var k = 3; k >= -3; k--) {
        var val = m * k;
        var cell = document.createElement('div');
        cell.className = 'pcell ' + (val > 0 ? 'pos' : val < 0 ? 'neg' : 'zero');
        cell.innerHTML = '<span class="pexp">' + p(m) + ' × ' + p(k) + '</span><span class="pval">' + f(val) + '</span>';
        strip.appendChild(cell);
        if (k > -3) {
          var step = document.createElement('div'); step.className = 'pstep';
          step.textContent = m === 0 ? '' : (m > 0 ? M + m : '+' + (-m));
          strip.appendChild(step);
        }
      }
      if (m > 0) say.textContent = 'Each answer is ' + m + ' less than the one before. Carry the pattern on past zero and positive × negative has to be negative.';
      else if (m < 0) say.textContent = 'Each answer is ' + (-m) + ' more than the one before. Carry the pattern on past zero and negative × negative has to be positive.';
      else say.textContent = 'Anything multiplied by zero is zero.';
    }
    range.addEventListener('input', function () { m = Number(range.value); draw(); });
    wrap.appendChild(cap); wrap.appendChild(range);
    root.appendChild(wrap); root.appendChild(strip); root.appendChild(say);
    draw();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var nl = document.getElementById('numberline'); if (nl) mountNumberLine(nl);
    var pt = document.getElementById('pattern'); if (pt) pattern(pt);
  });
})();
