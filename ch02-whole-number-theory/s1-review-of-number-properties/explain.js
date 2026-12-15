/* Visuals for the six 'in more detail' pages of 2.1 (multiples, factors, primes, squares, cubes, triangular numbers). */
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
  var TEAL = '#bfe3dd', GOLD = '#f6cf6b', PLUM = '#cdb7e6', CORAL = '#f4b9a7', INK = '#1d2733', MONO = 'ui-monospace,monospace';
  // a numbered grid 1..n with cols columns; fill(k) returns a colour or null, strike(k) true to cross out
  function numGrid(n, cols, fill, label, strike) {
    var c = 34, W = cols * c + 4, H = Math.ceil(n / cols) * c + 4, svg = canvas(W, H, label, 30), k;
    for (k = 1; k <= n; k++) { var x = 2 + ((k - 1) % cols) * c, y = 2 + Math.floor((k - 1) / cols) * c, col = fill(k);
      add(svg, 'rect', { x: x + 1.5, y: y + 1.5, width: c - 3, height: c - 3, rx: 5, style: 'fill:' + (col || '#fffdf8') + ';stroke:' + (col ? INK : '#d9d2c0') + ';stroke-width:' + (col ? 1.6 : 1) });
      add(svg, 'text', { x: x + c / 2, y: y + c / 2 + 4.5, style: 'font:' + (col ? 700 : 500) + ' 12.5px ' + MONO + ';text-anchor:middle;fill:' + (strike && strike(k) ? '#a9a393' : INK) }, k);
      if (strike && strike(k)) add(svg, 'path', { d: 'M' + (x + 7) + ' ' + (y + c - 7) + 'L' + (x + c - 7) + ' ' + (y + 7), style: 'stroke:#d2472a;stroke-width:1.6;opacity:.7' }); }
    return svg;
  }
  function factorsOf(n) { var out = [], k; for (k = 1; k <= n; k++) if (n % k === 0) out.push(k); return out; }
  function isPrime(n) { if (n < 2) return false; for (var k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; }
  function nav(U, labelBack, labelNext, onBack, onNext) { var row = el('div', 'chip-row'), back = el('button', 'chip', labelBack), next = el('button', 'chip', labelNext); back.type = next.type = 'button'; row.appendChild(back); row.appendChild(next); U.controls.appendChild(row); back.addEventListener('click', onBack); next.addEventListener('click', onNext); return { back: back, next: next }; }

  /* ---------- multiples ---------- */
  ready('x-multiples', function (root) {
    var a = 4, c = 6, U = base(root);
    U.controls.appendChild(E.slider('First number', 2, 12, a, function (v) { a = v; draw(); }));
    U.controls.appendChild(E.slider('Second number', 2, 12, c, function (v) { c = v; draw(); }));
    function draw() {
      show(U.holder, numGrid(60, 10, function (k) { return k % a === 0 && k % c === 0 ? PLUM : k % a === 0 ? TEAL : k % c === 0 ? GOLD : null; }, 'Numbers 1 to 60 with multiples coloured'));
      var both = [], k, l = a; while (l % c !== 0) l += a; for (k = 1; k <= 4; k++) both.push(l * k);
      U.label.innerHTML = '<span style="background:' + TEAL + ';padding:0 .4em;border-radius:4px">multiples of ' + a + '</span> ' + (a === c ? '' : '<span style="background:' + GOLD + ';padding:0 .4em;border-radius:4px">multiples of ' + c + '</span> <span style="background:' + PLUM + ';padding:0 .4em;border-radius:4px">both</span>');
      U.lines.innerHTML = calcLines(['Multiples of ' + a + ': ' + [1, 2, 3, 4, 5].map(function (i) { return a * i; }).join(', ') + ' ...'].concat(a === c ? [] : ['Multiples of ' + c + ': ' + [1, 2, 3, 4, 5].map(function (i) { return c * i; }).join(', ') + ' ...', 'In both lists: <strong>' + both.slice(0, 3).join(', ') + '</strong> ...']));
      U.say.textContent = 'The multiples of ' + a + ' are what you land on when you count in ' + a + 's. On the grid they make a regular pattern, because each one is ' + a + ' more than the last. ' + (a === c ? 'Choose a different second number to compare two times tables.' : 'The purple squares are in both times tables: they are common multiples of ' + a + ' and ' + c + '. The first one, ' + both[0] + ', is the lowest common multiple' + (both[0] > 60 ? ' (it is off the end of this grid)' : '') + (both[0] === a * c ? ', and here it is simply ' + a + ' × ' + c + '.' : ', and notice it is smaller than ' + a + ' × ' + c + ' = ' + a * c + '.'));
    }
    draw();
  });

  /* ---------- factors ---------- */
  ready('x-factors', function (root) {
    var n = 24, step = 0, U = base(root), S, B;
    U.controls.appendChild(E.slider('Number', 2, 60, n, function (v) { n = v; step = 0; S.set(0); draw(); }));
    S = E.slider('Try dividing by', 0, 8, 0, function (v) { step = v; draw(); }); U.controls.appendChild(S);
    B = nav(U, '← Back', 'Try the next number →', function () { if (step > 0) { step--; S.set(step); draw(); } }, function () { step = step < last() ? step + 1 : 0; S.set(step); draw(); });
    function last() { return Math.floor(Math.sqrt(n)); }
    function draw() {
      if (step > last()) step = last();
      var rows = [], pairs = [], k, L = last();
      for (k = 1; k <= step; k++) { if (n % k === 0) { pairs.push([k, n / k]); rows.push('<span style="color:#0f766e;font-weight:700">✓</span> ' + n + ' ÷ ' + k + ' = ' + n / k + ' &nbsp; pair: <strong>' + k + ' and ' + n / k + '</strong>'); } else rows.push('<span style="color:#d2472a;font-weight:700">✗</span> ' + n + ' ÷ ' + k + ' = ' + Math.floor(n / k) + ' remainder ' + n % k); }
      var W = 360, H = 92, svg = canvas(W, H, 'Factor pairs joined by arcs', 30), found = [], i;
      pairs.forEach(function (p) { found.push(p[0]); if (p[1] !== p[0]) found.push(p[1]); }); found.sort(function (x, y) { return x - y; });
      var gap = found.length > 1 ? Math.min(46, (W - 40) / (found.length - 1)) : 0, x0 = (W - gap * (found.length - 1)) / 2;
      function X(v) { return x0 + found.indexOf(v) * gap; }
      pairs.forEach(function (p, j) { if (p[0] !== p[1]) { var x1 = X(p[0]), x2 = X(p[1]), r = (x2 - x1) / 2; add(svg, 'path', { d: 'M' + x1 + ' 58A' + r + ' ' + Math.min(r, 44) + ' 0 0 1 ' + x2 + ' 58', style: 'fill:none;stroke:' + ['#0f766e', '#d2472a', '#6d3fa0', '#b7791f', '#2563eb', '#0f766e', '#d2472a'][j % 7] + ';stroke-width:2' }); } });
      found.forEach(function (v) { add(svg, 'circle', { cx: X(v), cy: 70, r: 13, style: 'fill:' + (v * v === n ? GOLD : TEAL) + ';stroke:' + INK + ';stroke-width:1.5' }); add(svg, 'text', { x: X(v), y: 74.5, style: 'font:700 12px ' + MONO + ';text-anchor:middle;fill:' + INK }, v); });
      if (!found.length) add(svg, 'text', { x: W / 2, y: 60, style: 'font:500 12px ' + MONO + ';text-anchor:middle;fill:#5b6672' }, 'Press “Try the next number” to start');
      show(U.holder, svg);
      var done = step >= L, all = factorsOf(n);
      U.label.innerHTML = done ? n + ' has <strong>' + all.length + ' factors</strong>: ' + all.join(', ') : 'Factors of ' + n + ' found so far: ' + (found.length ? found.join(', ') : 'none yet');
      U.lines.innerHTML = rows.length ? calcLines(rows.slice(-4)) : '';
      U.say.textContent = step === 0 ? 'To find every factor of ' + n + ', try dividing by 1, 2, 3, ... in order. Each time the division is exact you get two factors at once: the number you divided by, and the answer.' : done ? 'You can stop at ' + L + ', because ' + (L + 1) + ' × ' + (L + 1) + ' = ' + (L + 1) * (L + 1) + ' is more than ' + n + ': any bigger factor has already appeared as the partner of a smaller one. ' + (L * L === n ? n + ' is a square number, so ' + L + ' pairs with itself (yellow) and the number of factors is odd.' : all.length === 2 ? n + ' has only two factors, 1 and itself, so it is a prime number.' : 'The arcs show the pairs: each pair multiplies to make ' + n + '.') : (n % step === 0 ? step + ' divides exactly, so ' + step + ' and ' + n / step + ' are both factors. They are a factor pair.' : step + ' does not divide exactly, so it is not a factor.') + ' Keep going until the number you try, multiplied by itself, would be more than ' + n + '.';
      B.back.disabled = step === 0; B.next.textContent = done ? 'Start again' : 'Try the next number →';
    }
    draw();
  });

  /* ---------- primes: the sieve ---------- */
  ready('x-sieve', function (root) {
    var step = 0, PR = [2, 3, 5, 7], U = base(root), B = nav(U, '← Back', 'Cross out multiples of 2 →', function () { if (step > 0) { step--; draw(); } }, function () { step = step < 4 ? step + 1 : 0; draw(); });
    function draw() {
      var used = PR.slice(0, step);
      function gone(k) { if (k === 1) return true; for (var i = 0; i < used.length; i++) if (k % used[i] === 0 && k !== used[i]) return true; return false; }
      show(U.holder, numGrid(100, 10, function (k) { return gone(k) ? null : (step === 4 || used.indexOf(k) >= 0 ? GOLD : (k === PR[step] ? TEAL : '#fffdf8')); }, 'The sieve of Eratosthenes on a hundred square', gone));
      var left = 0, k; for (k = 1; k <= 100; k++) if (!gone(k)) left++;
      U.label.innerHTML = step === 4 ? '<strong>25 primes</strong> below 100' : left + ' numbers still standing';
      U.say.textContent = step === 0 ? '1 is crossed out straight away: it has only one factor, so it is not prime. The first number left is 2. It is prime, so keep it and cross out every other multiple of 2.' : step < 4 ? 'Every multiple of ' + used[step - 1] + ' (except ' + used[step - 1] + ' itself) is crossed out, because ' + used[step - 1] + ' is a factor of it. The next number still standing is ' + PR[step] + ', so it must be prime: nothing smaller divides into it. Now cross out its multiples.' : 'Everything left (yellow) is prime. You can stop after 7 because the next prime is 11, and 11 × 11 = 121 is more than 100: any number under 100 that is not prime must have a factor of 2, 3, 5 or 7. This method is called the sieve of Eratosthenes.';
      B.back.disabled = step === 0; B.next.textContent = step === 4 ? 'Start again' : 'Cross out multiples of ' + PR[step] + ' →';
    }
    draw();
  });
  /* ---------- primes: testing one number ---------- */
  ready('x-primetest', function (root) {
    var n = 91, U = base(root);
    U.controls.appendChild(E.slider('Number to test', 2, 200, n, function (v) { n = v; draw(); }));
    function draw() {
      var rows = [], k, hit = 0;
      for (k = 2; k * k <= n && !hit; k++) { if (!isPrime(k)) continue; if (n % k === 0) { hit = k; rows.push('<span style="color:#0f766e;font-weight:700">✓</span> ' + n + ' ÷ ' + k + ' = ' + n / k + ' exactly'); } else rows.push('<span style="color:#d2472a;font-weight:700">✗</span> ' + n + ' ÷ ' + k + ' = ' + Math.floor(n / k) + ' remainder ' + n % k); }
      var lim = Math.floor(Math.sqrt(n));
      U.label.innerHTML = n + ' is <strong>' + (hit ? 'not prime' : 'prime') + '</strong>' + (hit ? ': ' + n + ' = ' + hit + ' × ' + n / hit : '');
      U.holder.innerHTML = ''; U.lines.innerHTML = rows.length ? calcLines(rows) : calcLines(['No primes to try: ' + n + ' is less than 4']);
      U.say.textContent = hit ? 'As soon as one division is exact you can stop: ' + n + ' has a factor other than 1 and itself, so it is not prime.' : 'Only prime divisors need trying, and only up to ' + lim + ', because ' + (lim + 1) + ' × ' + (lim + 1) + ' = ' + (lim + 1) * (lim + 1) + ' is more than ' + n + '. None of them divides exactly, so ' + n + ' is prime.';
    }
    draw();
  });

  /* ---------- squares ---------- */
  ready('x-squares', function (root) {
    var n = 4, U = base(root);
    U.controls.appendChild(E.slider('Side length', 1, 12, n, function (v) { n = v; draw(); }));
    function draw() {
      var W = 300, c = Math.min(30, 264 / n), o = (W - n * c) / 2, svg = canvas(W, n * c + 36, 'A square made of ' + n * n + ' tiles', 24), i, j;
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) add(svg, 'rect', { x: o + j * c + 1, y: 8 + i * c + 1, width: c - 2, height: c - 2, rx: 3, style: 'fill:' + (i === n - 1 || j === n - 1 ? GOLD : TEAL) + ';stroke:' + INK + ';stroke-width:1.2' });
      add(svg, 'text', { x: W / 2, y: n * c + 28, style: 'font:700 13px ' + MONO + ';text-anchor:middle;fill:' + INK }, n + ' tiles along each side');
      show(U.holder, svg);
      U.label.innerHTML = n + '² = ' + n + ' × ' + n + ' = <strong>' + n * n + '</strong>';
      U.lines.innerHTML = calcLines(['√' + n * n + ' = ' + n + ' &nbsp; (the side of a square of area ' + n * n + ')'].concat(n > 1 ? [(n - 1) * (n - 1) + ' + ' + (2 * n - 1) + ' = ' + n * n + ' &nbsp; (the yellow tiles are the ' + (2 * n - 1) + ' added)'] : []));
      U.say.textContent = 'A square number is the number of tiles in a square. ' + n + ' rows of ' + n + ' makes ' + n * n + ', written ' + n + '². Going backwards, the square root of ' + n * n + ' is ' + n + ': the side length of the square. ' + (n > 1 ? 'The yellow L-shape shows what was added to the previous square: always the next odd number. That is why the square numbers go up by 3, 5, 7, 9, ...' : 'Move the slider to grow the square.');
    }
    draw();
  });

  /* ---------- cubes ---------- */
  ready('x-cubes', function (root) {
    var n = 3, U = base(root);
    U.controls.appendChild(E.slider('Side length', 1, 6, n, function (v) { n = v; draw(); }));
    function draw() {
      var c = Math.min(22, 120 / n), dx = c * 0.55, dy = c * 0.38, W = 320, H = n * c + n * dy + 30, svg = canvas(W, H, 'A cube built from ' + n * n * n + ' small cubes', 26), ox = (W - (n * c + n * dx)) / 2, oy = n * dy + 10, i, j;
      // front face
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) add(svg, 'rect', { x: ox + j * c, y: oy + i * c, width: c, height: c, style: 'fill:' + TEAL + ';stroke:' + INK + ';stroke-width:1.2' });
      // top face
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var x = ox + j * c + (i + 1) * dx, y = oy - (i + 1) * dy; add(svg, 'path', { d: 'M' + x + ' ' + y + 'h' + c + 'l' + (-dx) + ' ' + dy + 'h' + (-c) + 'z', style: 'fill:' + GOLD + ';stroke:' + INK + ';stroke-width:1.2' }); }
      // right face
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var x2 = ox + n * c + j * dx, y2 = oy + i * c - j * dy; add(svg, 'path', { d: 'M' + x2 + ' ' + y2 + 'l' + dx + ' ' + (-dy) + 'v' + c + 'l' + (-dx) + ' ' + dy + 'z', style: 'fill:' + PLUM + ';stroke:' + INK + ';stroke-width:1.2' }); }
      show(U.holder, svg);
      U.label.innerHTML = n + '³ = ' + n + ' × ' + n + ' × ' + n + ' = <strong>' + n * n * n + '</strong>';
      U.lines.innerHTML = calcLines(['One layer: ' + n + ' × ' + n + ' = ' + n * n, n + ' layers: ' + n * n + ' × ' + n + ' = <strong>' + n * n * n + '</strong>', '∛' + n * n * n + ' = ' + n]);
      U.say.textContent = 'A cube number is the number of small cubes in a big cube. The front layer is a square of ' + n + ' × ' + n + ' = ' + n * n + ' cubes, and there are ' + n + ' layers going back, so the total is ' + n * n + ' × ' + n + ' = ' + n * n * n + '. That is ' + n + ' multiplied by itself three times, written ' + n + '³. The cube root of ' + n * n * n + ' is ' + n + ', the side length. Cube numbers grow very quickly: compare 2³ = 8 with 6³ = 216.';
    }
    draw();
  });

  /* ---------- triangular ---------- */
  ready('x-triangular', function (root) {
    var n = 5, mode = 0, row = chips(['Staircase', 'Two staircases make a rectangle'], function (i) { mode = i; draw(); }), U = base(root, { row: row });
    U.controls.appendChild(E.slider('Number of rows', 1, 12, n, function (v) { n = v; draw(); }));
    function draw() {
      var cols = mode ? n + 1 : n, c = Math.min(26, 300 / (n + 1)), W = 340, o = (W - cols * c) / 2, svg = canvas(W, n * c + 16, 'Dots arranged as a triangular number', 28), i, j;
      for (i = 0; i < n; i++) { for (j = 0; j <= i; j++) add(svg, 'circle', { cx: o + j * c + c / 2, cy: 8 + i * c + c / 2, r: c * 0.38, style: 'fill:' + TEAL + ';stroke:' + INK + ';stroke-width:1.3' }); if (mode) for (j = i + 1; j <= n; j++) add(svg, 'circle', { cx: o + j * c + c / 2, cy: 8 + i * c + c / 2, r: c * 0.38, style: 'fill:' + GOLD + ';stroke:' + INK + ';stroke-width:1.3' }); }
      row.mark(mode); show(U.holder, svg);
      var t = n * (n + 1) / 2, list = []; for (i = 1; i <= n; i++) list.push(i);
      U.label.innerHTML = 'Triangular number ' + n + ' is <strong>' + t + '</strong>';
      U.lines.innerHTML = calcLines(mode ? ['Rectangle: ' + n + ' × ' + (n + 1) + ' = ' + n * (n + 1), 'Half of it: ' + n * (n + 1) + ' ÷ 2 = <strong>' + t + '</strong>'] : [(n <= 8 ? list.join(' + ') : '1 + 2 + 3 + ... + ' + n) + ' = <strong>' + t + '</strong>']);
      U.say.textContent = mode ? 'Turn a second, identical staircase (yellow) upside down and it fits against the first to make a rectangle ' + n + ' rows by ' + (n + 1) + ' columns. The rectangle has ' + n * (n + 1) + ' dots, and the triangular number is half of that. This gives a quick rule: multiply the number of rows by one more than itself, then halve.' : 'A triangular number is the number of dots in a staircase: 1 in the first row, 2 in the second, 3 in the third, and so on. To get the next one, add a new row that is one longer. So the triangular numbers go up by 2, then 3, then 4, ... : 1, 3, 6, 10, 15, 21. Switch to the second view to see a shortcut.';
    }
    draw();
  });
})();
