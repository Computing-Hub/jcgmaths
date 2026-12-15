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

/* ---- Grid method and bus stop visuals (added later, self-contained) ---- */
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
  var TEALD = '#0f766e', CORAL = '#d2472a';
  function numline(lo, hi) {
    var W = 340, pad = 22, u = (W - 2 * pad) / (hi - lo), y = 34, svg = canvas(W, 66, 'A number line', 30), i;
    function X(v) { return pad + (v - lo) * u; }
    add(svg, 'path', { d: 'M6 ' + y + 'H' + (W - 6), style: 'stroke:#1d2733;stroke-width:1.6;fill:none' });
    for (i = lo; i <= hi; i++) { add(svg, 'path', { d: 'M' + X(i) + ' ' + (y - 5) + 'V' + (y + 5), style: 'stroke:#1d2733;stroke-width:1.2;fill:none' }); if (hi - lo <= 16 || i % 2 === 0) add(svg, 'text', { x: X(i), y: y + 22, style: 'font:10px ui-monospace,monospace;fill:#55606d;text-anchor:middle' }, m(i)); }
    return { svg: svg, X: X, y: y, W: W, lo: lo, hi: hi };
  }
  function clampX(L, v) { return Math.max(10, Math.min(L.W - 10, L.X(v))); }
  function ray(L, v, d) { var end = d > 0 ? L.W - 12 : 12; add(L.svg, 'path', { d: 'M' + clampX(L, v) + ' ' + L.y + 'H' + end, style: 'stroke:' + TEALD + ';stroke-width:4;fill:none' }); add(L.svg, 'path', { d: 'M' + (end + d * 8) + ' ' + L.y + 'l' + (-d * 11) + ' -7v14z', style: 'fill:' + TEALD }); }
  function segm(L, a, b2) { add(L.svg, 'path', { d: 'M' + L.X(a) + ' ' + L.y + 'H' + L.X(b2), style: 'stroke:' + TEALD + ';stroke-width:4;fill:none' }); }
  function ring(L, v, closed) { if (v >= L.lo - 0.4 && v <= L.hi + 0.4) add(L.svg, 'circle', { cx: L.X(v), cy: L.y, r: 6, style: 'fill:' + (closed ? TEALD : '#fff') + ';stroke:' + TEALD + ';stroke-width:2.4' }); }
  var SYMS = ['&lt;', '≤', '&gt;', '≥'], SWORD = ['less than', 'less than or equal to', 'greater than', 'greater than or equal to'];
  function test(k, a, c) { return k === 0 ? a < c : k === 1 ? a <= c : k === 2 ? a > c : a >= c; }
  var INK = '#1d2733', SH = 'stroke:#1d2733;stroke-width:2;stroke-linejoin:round;stroke-linecap:round', D2R = Math.PI / 180;
  function pg(svg, pts, style) { return add(svg, 'path', { d: 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z', style: style || 'fill:' + TEAL + ';' + SH }); }
  function ln(svg, a, c, style) { return add(svg, 'path', { d: 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + c[0].toFixed(1) + ' ' + c[1].toFixed(1), style: style || 'fill:none;' + SH }); }
  function tt(svg, x, y, s, extra) { return add(svg, 'text', { x: x, y: y, style: TXT + (extra || '') }, s); }
  function r1(v) { return Math.round(v * 10) / 10; } function r2(v) { return Math.round(v * 100) / 100; }
  function ctr(pts) { return [(pts[0][0] + pts[1][0] + pts[2][0]) / 3, (pts[0][1] + pts[1][1] + pts[2][1]) / 3]; }
  function sideLab(svg, a, c, G, s, extra) { var mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2, nx = c[1] - a[1], ny = a[0] - c[0], L = Math.sqrt(nx * nx + ny * ny) || 1; nx /= L; ny /= L; if (nx * (mx - G[0]) + ny * (my - G[1]) < 0) { nx = -nx; ny = -ny; } var k = 11 + 3.9 * String(s).length * Math.abs(nx); return tt(svg, mx + nx * k, my + ny * k + 4, s, extra); }
  function angAt(V, a, c) { var u = [a[0] - V[0], a[1] - V[1]], w = [c[0] - V[0], c[1] - V[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.sqrt((u[0] * u[0] + u[1] * u[1]) * (w[0] * w[0] + w[1] * w[1]))) / D2R; }
  function angLab(svg, V, a, c, s, dist) { var la = Math.sqrt(Math.pow(a[0] - V[0], 2) + Math.pow(a[1] - V[1], 2)), lc = Math.sqrt(Math.pow(c[0] - V[0], 2) + Math.pow(c[1] - V[1], 2)), bx = (a[0] - V[0]) / la + (c[0] - V[0]) / lc, by = (a[1] - V[1]) / la + (c[1] - V[1]) / lc, L = Math.sqrt(bx * bx + by * by) || 1; return tt(svg, V[0] + bx / L * (dist || 24), V[1] + by / L * (dist || 24) + 4, s, ';fill:#0f766e;font-size:11px'); }
  function rightMark(svg, V, a, c) { var la = Math.sqrt(Math.pow(a[0] - V[0], 2) + Math.pow(a[1] - V[1], 2)), lc = Math.sqrt(Math.pow(c[0] - V[0], 2) + Math.pow(c[1] - V[1], 2)), u = [(a[0] - V[0]) / la * 9, (a[1] - V[1]) / la * 9], w = [(c[0] - V[0]) / lc * 9, (c[1] - V[1]) / lc * 9]; return add(svg, 'path', { d: 'M' + (V[0] + u[0]) + ' ' + (V[1] + u[1]) + 'l' + w[0] + ' ' + w[1] + 'l' + (-u[0]) + ' ' + (-u[1]), style: 'fill:none;stroke:#1d2733;stroke-width:1.4' }); }
  function show(holder, svg) { holder.innerHTML = ''; holder.appendChild(svg); }
  function calcLines(arr) { return arr.map(function (l) { return '<p class="calcline" style="display:block;text-align:center;margin:.3rem auto;max-width:19rem;padding:.25rem .3rem">' + l + '</p>'; }).join(''); }
  function base(root, o) { var holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls'), lines = el('div'); if (o && o.row) root.appendChild(o.row); root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(lines); root.appendChild(say); return { holder: holder, label: label, say: say, controls: controls, lines: lines }; }
  /* ---------- multiplying: the grid (area) method ---------- */
  ready('gridmethod', function (root) {
    var a = 34, c = 23, U = base(root);
    U.controls.appendChild(E.slider('First number', 11, 99, a, function (v) { a = v; draw(); }));
    U.controls.appendChild(E.slider('Second number', 11, 99, c, function (v) { c = v; draw(); }));
    function draw() {
      var at = Math.floor(a / 10) * 10, au = a % 10, ct = Math.floor(c / 10) * 10, cu = c % 10, W = 360, H = 250, L = 48, T = 34, svg = canvas(W, H, 'A rectangle split into four parts to multiply two numbers', 30);
      var pw = W - L - 14, ph = H - T - 14, wT = au ? pw * Math.max(0.55, Math.min(0.8, at / a)) : pw, hT = cu ? ph * Math.max(0.55, Math.min(0.8, ct / c)) : ph;
      var cols = [[L, wT, ct]].concat(cu ? [[L + wT, pw - wT, cu]] : []), rows = [[T, hT, at]].concat(au ? [[T + hT, ph - hT, au]] : []), parts = [], FILL = ['#bfe3dd', '#f6cf6b', '#e3d9f0', '#f4b9a7'], k = 0;
      rows.forEach(function (r) { cols.forEach(function (q) { add(svg, 'rect', { x: q[0], y: r[0], width: q[1], height: r[1], style: 'fill:' + FILL[k++] + ';stroke:#1d2733;stroke-width:2' }); add(svg, 'text', { x: q[0] + q[1] / 2, y: r[0] + r[1] / 2 - 3, style: 'font:500 11px ui-monospace,monospace;text-anchor:middle;fill:#1d2733' }, r[2] + ' × ' + q[2]); add(svg, 'text', { x: q[0] + q[1] / 2, y: r[0] + r[1] / 2 + 14, style: 'font:700 15px ui-monospace,monospace;text-anchor:middle;fill:#1d2733' }, r[2] * q[2]); parts.push(r[2] * q[2]); }); });
      cols.forEach(function (q) { add(svg, 'text', { x: q[0] + q[1] / 2, y: T - 10, style: 'font:700 14px ui-monospace,monospace;text-anchor:middle;fill:#0f766e' }, q[2]); });
      rows.forEach(function (r) { add(svg, 'text', { x: L - 10, y: r[0] + r[1] / 2 + 5, style: 'font:700 14px ui-monospace,monospace;text-anchor:end;fill:#0f766e' }, r[2]); });
      show(U.holder, svg);
      U.label.innerHTML = a + ' × ' + c + ' = <strong>' + a * c + '</strong>';
      U.lines.innerHTML = calcLines([(parts.length > 1 ? parts.join(' + ') + ' = ' : '') + '<strong>' + a * c + '</strong>', 'Estimate: ' + Math.round(a / 10) * 10 + ' × ' + Math.round(c / 10) * 10 + ' = ' + Math.round(a / 10) * 10 * Math.round(c / 10) * 10]);
      U.say.textContent = 'Multiplying is finding the area of a rectangle ' + a + ' long and ' + c + ' wide. Split each number into tens and ones (' + a + ' = ' + at + (au ? ' + ' + au : '') + ' and ' + c + ' = ' + ct + (cu ? ' + ' + cu : '') + '), and the rectangle splits into ' + (parts.length === 4 ? 'four smaller ones' : parts.length === 2 ? 'two smaller ones' : 'just one') + '. Each small area is an easy multiplication. Add them and you have the whole area. Every part of one number must be multiplied by every part of the other: leaving out a box is the most common mistake. The estimate tells you roughly what size the answer should be.';
    }
    draw();
  });

  /* ---------- dividing: the bus stop, one step at a time ---------- */
  ready('busstop', function (root) {
    var n = 952, d = 7, step = 0, U = base(root), stepper;
    U.controls.appendChild(E.slider('Number to divide', 100, 999, n, function (v) { n = v; draw(); }));
    U.controls.appendChild(E.slider('Divide by', 2, 12, d, function (v) { d = v; draw(); }));
    stepper = E.slider('Step', 0, 4, step, function (v) { step = v; draw(); });
    U.controls.appendChild(stepper);
    var nav = el('div', 'chip-row'), back = el('button', 'chip', '← Back'), next = el('button', 'chip', 'Next step →'); back.type = next.type = 'button'; nav.appendChild(back); nav.appendChild(next); U.controls.appendChild(nav);
    back.addEventListener('click', function () { if (step > 0) { step--; stepper.set(step); draw(); } });
    next.addEventListener('click', function () { step = step < 4 ? step + 1 : 0; stepper.set(step); draw(); });
    var PLACE = ['hundreds', 'tens', 'ones'];
    function draw() {
      var digits = String(n).split('').map(Number), q = [], carry = [], cur = [], rem = 0, i;
      for (i = 0; i < 3; i++) { cur[i] = rem * 10 + digits[i]; q[i] = Math.floor(cur[i] / d); rem = cur[i] - q[i] * d; carry[i] = rem; }
      var done = Math.min(step, 3), html = '<table class="division" style="margin:.7rem auto;font-size:1.5rem" role="img" aria-label="Bus stop layout"><tr><td></td>';
      for (i = 0; i < 3; i++) html += '<td class="ans">' + (i < done ? q[i] : '') + '</td>';
      html += '<td></td></tr><tr><td class="dvsr">' + d + '</td>';
      for (i = 0; i < 3; i++) html += '<td class="top' + (i === 0 ? ' bar' : '') + '"' + (step >= 1 && step <= 3 && i === step - 1 ? ' style="background:#fbe7a6"' : '') + '>' + (i > 0 && i <= done && carry[i - 1] ? '<sup>' + carry[i - 1] + '</sup>' : '') + digits[i] + '</td>';
      html += '<td class="ans" style="width:auto;white-space:nowrap;padding-left:.5em">' + (step === 4 && rem ? 'r ' + rem : '') + '</td></tr></table>';
      U.holder.innerHTML = html;
      var quo = Math.floor(n / d), say, line = '';
      if (step === 0) { say = 'Dividing ' + n + ' by ' + d + ' asks: how many ' + d + 's are there in ' + n + '? Write ' + n + ' under the bus stop with ' + d + ' outside. You will share out the hundreds first, then the tens, then the ones, so work from left to right. Press “Next step”.'; }
      else if (step <= 3) { i = step - 1;
        line = 'How many ' + d + 's in ' + cur[i] + '? &nbsp; <strong>' + q[i] + '</strong>' + (q[i] ? ' &nbsp; (' + d + ' × ' + q[i] + ' = ' + d * q[i] + ')' : '') + (carry[i] ? ' &nbsp; left over: ' + carry[i] : '');
        say = (i > 0 && carry[i - 1] ? 'The ' + carry[i - 1] + ' carried from the ' + PLACE[i - 1] + ' is worth ' + carry[i - 1] * 10 + ' ' + PLACE[i] + '. With the ' + digits[i] + ' already there, that makes ' + cur[i] + ' ' + PLACE[i] + '. ' : 'Look at the ' + PLACE[i] + ' digit, ' + digits[i] + '. ') + (q[i] === 0 ? d + ' is bigger than ' + cur[i] + ', so it goes 0 times. Write 0 on top' : d + ' goes into ' + cur[i] + ' ' + (q[i] === 1 ? 'once' : q[i] + ' times') + ', because ' + d + ' × ' + q[i] + ' = ' + d * q[i] + '. Write ' + q[i] + ' on top') + (carry[i] ? (i < 2 ? ', and carry the ' + carry[i] + ' left over in front of the next digit.' : '. There is ' + carry[i] + ' left over and no more digits, so that is the remainder.') : ', with nothing left over.'); }
      else { line = n + ' ÷ ' + d + ' = <strong>' + quo + (rem ? ' remainder ' + rem : '') + '</strong>'; say = 'Read the answer from the top' + (q[0] === 0 ? ', ignoring the 0 at the front' : '') + ': ' + quo + (rem ? ', with ' + rem + ' left over' : '') + '. Check by multiplying back: ' + d + ' × ' + quo + ' = ' + d * quo + (rem ? ', and ' + d * quo + ' + ' + rem + ' = ' + n : '') + '. Change the numbers and step through again: the routine is always the same. Divide, write the answer on top, carry what is left over.'; }
      U.label.innerHTML = step === 4 ? 'Answer' : step === 0 ? 'Set it out' : 'Step ' + step + ' of 3: the ' + PLACE[step - 1];
      U.lines.innerHTML = line ? calcLines([line]) : '';
      U.say.textContent = say;
      back.disabled = step === 0; next.textContent = step === 4 ? 'Start again' : 'Next step →';
    }
    draw();
  });
})();
