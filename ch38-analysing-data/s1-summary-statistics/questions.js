/* Question generators for 38.1 Summary statistics. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }

  var K = Q.calc;
  function I(s) { return '<i>' + s + '</i>'; }
  function pt(x, y) { return '(' + f(x) + ', ' + f(y) + ')'; }
  function sg(n) { return n < 0 ? '(' + f(n) + ')' : String(n); }
  var X2 = I('x') + '<sup>2</sup>', X3 = I('x') + '<sup>3</sup>', Yq = I('y') + ' = ';
  function lin(m, c) { var mx = m === 0 ? '' : (m === 1 ? '' : m === -1 ? '−' : f(m)) + I('x'); return mx ? mx + (c > 0 ? ' + ' + c : c < 0 ? ' − ' + (-c) : '') : f(c); }
  function quadT(B, Cc, lead) { var s = (lead === -1 ? '−' : lead && lead !== 1 ? lead : '') + X2; if (B) s += (B < 0 ? ' − ' : ' + ') + (Math.abs(B) === 1 ? '' : Math.abs(B)) + I('x'); if (Cc) s += (Cc < 0 ? ' − ' : ' + ') + Math.abs(Cc); return s; }
  function fac(p) { return p === 0 ? I('x') : '(' + I('x') + (p > 0 ? ' − ' + p : ' + ' + (-p)) + ')'; }
  // a small graph for question text. o = { x: [min, max], y: [min, max], xl, yl (label every n), w, h }; items: { fn }, { pt: [x, y], label }, { circle: r }
  function gph(o, items) {
    var W = o.w || 236, H = o.h || 210, pad = 15, xs = (W - 2 * pad) / (o.x[1] - o.x[0]), ys = (H - 2 * pad) / (o.y[1] - o.y[0]), s = '', i, xl = o.xl || 1, yl = o.yl || 1, cols = ['#0f766e', '#d2472a', '#6b4a8a'], n = 0;
    function X(x) { return +(pad + (x - o.x[0]) * xs).toFixed(1); } function Y(y) { return +(pad + (o.y[1] - y) * ys).toFixed(1); }
    for (i = Math.ceil(o.x[0]); i <= o.x[1]; i++) if (i % (o.xg || 1) === 0) s += '<path d="M' + X(i) + ' ' + Y(o.y[0]) + 'V' + Y(o.y[1]) + '" style="stroke:#e0dbcc;stroke-width:1;fill:none"/>';
    for (i = Math.ceil(o.y[0]); i <= o.y[1]; i++) if (i % (o.yg || 1) === 0) s += '<path d="M' + X(o.x[0]) + ' ' + Y(i) + 'H' + X(o.x[1]) + '" style="stroke:#e0dbcc;stroke-width:1;fill:none"/>';
    s += '<path d="M' + X(o.x[0]) + ' ' + Y(0) + 'H' + X(o.x[1]) + 'M' + X(0) + ' ' + Y(o.y[0]) + 'V' + Y(o.y[1]) + '" style="stroke:#1d2733;stroke-width:1.7;fill:none"/>';
    for (i = Math.ceil(o.x[0]); i <= o.x[1]; i++) if (i !== 0 && i % xl === 0) s += '<text x="' + X(i) + '" y="' + (Y(0) + 11) + '" style="font:9px ui-monospace,monospace;fill:#55606d;text-anchor:middle">' + f(i) + '</text>';
    for (i = Math.ceil(o.y[0]); i <= o.y[1]; i++) if (i !== 0 && i % yl === 0) s += '<text x="' + (X(0) - 4) + '" y="' + (Y(i) + 3) + '" style="font:9px ui-monospace,monospace;fill:#55606d;text-anchor:end">' + f(i) + '</text>';
    s += '<text x="' + (X(o.x[1]) + 8) + '" y="' + (Y(0) + 4) + '" style="font:italic 11px Georgia,serif;fill:#1d2733;text-anchor:middle">x</text><text x="' + X(0) + '" y="' + (Y(o.y[1]) - 4) + '" style="font:italic 11px Georgia,serif;fill:#1d2733;text-anchor:middle">y</text>';
    items.forEach(function (it2) {
      if (it2.fn) { var dstr = '', pen = false, k, N = 480, prev = null; for (k = 0; k <= N; k++) { var x = o.x[0] + (o.x[1] - o.x[0]) * k / N, y = it2.fn(x); if (!isFinite(y) || y > o.y[1] + 1e-9 || y < o.y[0] - 1e-9 || (prev !== null && Math.abs(y - prev) > (o.y[1] - o.y[0]) / 2)) { pen = false; prev = null; continue; } dstr += (pen ? 'L' : 'M') + X(x) + ' ' + Y(y); pen = true; prev = y; } s += '<path d="' + dstr + '" style="stroke:' + cols[n++ % 3] + ';stroke-width:2.5;fill:none;stroke-linecap:round;stroke-linejoin:round"/>'; }
      if (it2.circle) s += '<circle cx="' + X(0) + '" cy="' + Y(0) + '" r="' + (it2.circle * xs).toFixed(1) + '" style="stroke:#0f766e;stroke-width:2.5;fill:none"/>';
      if (it2.pt) s += '<circle cx="' + X(it2.pt[0]) + '" cy="' + Y(it2.pt[1]) + '" r="4" style="fill:#f6a623;stroke:#1d2733;stroke-width:1.5"/>' + (it2.label ? '<text x="' + (X(it2.pt[0]) + 8) + '" y="' + (Y(it2.pt[1]) - 6) + '" style="font:700 11px ui-monospace,monospace;fill:#1d2733">' + it2.label + '</text>' : '');
    });
    return '<svg viewBox="0 0 ' + (W + 10) + ' ' + H + '" style="display:block;width:100%;max-width:' + Math.round(W / 14) + 'rem;margin:.5rem auto" role="img" aria-label="A graph">' + s + '</svg>';
  }
  function tbl(rows) { var c = 'style="border:1.5px solid #1d2733;padding:.2rem .55rem;text-align:center"'; return '<table style="border-collapse:collapse;margin:.5rem auto;font:500 .95rem ui-monospace,monospace">' + rows.map(function (r2) { return '<tr>' + r2.map(function (v, i) { return '<t' + (i ? 'd' : 'h') + ' ' + c + '>' + v + '</t' + (i ? 'd' : 'h') + '>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
  function eqOpt(s) { return K(Yq + s); }
  var SF = 'font:9px ui-monospace,monospace;fill:#55606d', ST = 'font:500 10px ui-monospace,monospace;fill:#1d2733;text-anchor:middle', FILLS = ['#bfe3dd', '#f6cf6b', '#e3d9f0', '#f4b9a7', '#c9d8f0', '#d9e8b4'];
  function tb(rows, head) { var c = 'style="border:1.5px solid #1d2733;padding:.2rem .5rem;text-align:center"'; return '<table style="border-collapse:collapse;margin:.5rem auto;font-size:.92rem">' + rows.map(function (r2, j) { return '<tr>' + r2.map(function (v, i) { var h = i === 0 || (head && j === 0); return '<t' + (h ? 'h' : 'd') + ' ' + c + '>' + v + '</t' + (h ? 'h' : 'd') + '>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
  function wrapSvg(W, H, s, label, max) { return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="display:block;width:100%;max-width:' + (max || 20) + 'rem;margin:.5rem auto" role="img" aria-label="' + label + '">' + s + '</svg>'; }
  // frame with a numeric y-axis. o = { y: [min, max], ys: grid step, yl: label step, yt: y title, xt: x title, w, h, zig: true for a broken axis }
  function frame(o) {
    var W = o.w || 280, H = o.h || 210, L = 40, R = 10, T = 12, B = 36, s = '', v, ph = H - T - B;
    function Y(val) { return +(T + ph * (o.y[1] - val) / (o.y[1] - o.y[0])).toFixed(1); }
    for (v = o.y[0]; v <= o.y[1] + 1e-9; v += o.ys) { s += '<path d="M' + L + ' ' + Y(v) + 'H' + (W - R) + '" style="stroke:#e0dbcc;stroke-width:1;fill:none"/>'; if (Math.round((v - o.y[0]) / o.ys) % Math.round((o.yl || o.ys) / o.ys) === 0) s += '<text x="' + (L - 4) + '" y="' + (Y(v) + 3) + '" style="' + SF + ';text-anchor:end">' + f(Math.round(v * 100) / 100) + '</text>'; }
    if (o.yt) s += '<text transform="translate(9 ' + (T + ph / 2) + ') rotate(-90)" style="' + ST + '">' + o.yt + '</text>';
    if (o.xt) s += '<text x="' + (L + (W - L - R) / 2) + '" y="' + (H - 4) + '" style="' + ST + '">' + o.xt + '</text>';
    return { W: W, H: H, L: L, R: R, T: T, B: B, Y: Y, s: s, pw: W - L - R, axes: function () { return '<path d="M' + L + ' ' + T + 'V' + (H - B) + 'H' + (W - R) + '" style="stroke:#1d2733;stroke-width:1.7;fill:none"/>' + (o.zig ? '<path d="M' + (L - 4) + ' ' + (H - B - 4) + 'l8 -3l-8 -3l8 -3" style="stroke:#1d2733;stroke-width:1.3;fill:none"/>' : ''); } };
  }
  function bar(cats, vals, o) {
    var fr2 = frame(o), gw = fr2.pw / cats.length, s = fr2.s;
    cats.forEach(function (c, i) { var x = fr2.L + i * gw + gw * 0.2, y = fr2.Y(vals[i]); s += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + (gw * 0.6).toFixed(1) + '" height="' + (fr2.H - fr2.B - y).toFixed(1) + '" style="fill:' + FILLS[0] + ';stroke:#1d2733;stroke-width:1.5"/><text x="' + (fr2.L + i * gw + gw / 2).toFixed(1) + '" y="' + (fr2.H - fr2.B + 12) + '" style="' + ST + '">' + c + '</text>'; });
    return wrapSvg(fr2.W, fr2.H, s + fr2.axes(), 'A bar chart');
  }
  function lineg(cats, vals, o) {
    var fr2 = frame(o), gw = fr2.pw / cats.length, s = fr2.s, d = '', dots = '';
    cats.forEach(function (c, i) { var x = (fr2.L + i * gw + gw / 2).toFixed(1), y = fr2.Y(vals[i]); s += '<path d="M' + x + ' ' + fr2.T + 'V' + (fr2.H - fr2.B) + '" style="stroke:#e0dbcc;stroke-width:1;fill:none"/><text x="' + x + '" y="' + (fr2.H - fr2.B + 12) + '" style="' + ST + '">' + c + '</text>'; d += (i ? 'L' : 'M') + x + ' ' + y; dots += '<circle cx="' + x + '" cy="' + y + '" r="3.2" style="fill:#f6a623;stroke:#1d2733;stroke-width:1.3"/>'; });
    return wrapSvg(fr2.W, fr2.H, s + '<path d="' + d + '" style="stroke:#0f766e;stroke-width:2.2;fill:none;stroke-linejoin:round"/>' + dots + fr2.axes(), 'A line graph');
  }
  // numeric plot. o adds x: [min, max], xs: grid step, xl: label step. items: { poly: [[x, y]], dots: true }, { curve: [[x, y]] }, { pts: [[x, y]] }, { rects: [[x0, x1, h]] }, { seg: [[x, y], [x, y]] }, { lab: [x, y, 'A'] }
  function nplot(o, items) {
    var fr2 = frame(o), s = fr2.s, v;
    function X(val) { return +(fr2.L + fr2.pw * (val - o.x[0]) / (o.x[1] - o.x[0])).toFixed(1); }
    var Y = fr2.Y;
    for (v = o.x[0]; v <= o.x[1] + 1e-9; v += o.xs) { s += '<path d="M' + X(v) + ' ' + fr2.T + 'V' + (fr2.H - fr2.B) + '" style="stroke:#e0dbcc;stroke-width:1;fill:none"/>'; if (Math.round((v - o.x[0]) / o.xs) % Math.round((o.xl || o.xs) / o.xs) === 0) s += '<text x="' + X(v) + '" y="' + (fr2.H - fr2.B + 12) + '" style="' + SF + ';text-anchor:middle">' + f(Math.round(v * 100) / 100) + '</text>'; }
    items.forEach(function (t) {
      if (t.rects) t.rects.forEach(function (q) { s += '<rect x="' + X(q[0]) + '" y="' + Y(q[2]) + '" width="' + (X(q[1]) - X(q[0])).toFixed(1) + '" height="' + (Y(o.y[0]) - Y(q[2])).toFixed(1) + '" style="fill:' + FILLS[0] + ';stroke:#1d2733;stroke-width:1.5"/>'; });
      if (t.poly) { s += '<path d="' + t.poly.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1]); }).join('') + '" style="stroke:' + (t.col || '#0f766e') + ';stroke-width:2.3;fill:none;stroke-linejoin:round;stroke-linecap:round"/>'; if (t.dots) t.poly.forEach(function (p) { s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="3" style="fill:#f6a623;stroke:#1d2733;stroke-width:1.3"/>'; }); }
      if (t.seg) s += '<path d="M' + X(t.seg[0][0]) + ' ' + Y(t.seg[0][1]) + 'L' + X(t.seg[1][0]) + ' ' + Y(t.seg[1][1]) + '" style="stroke:#d2472a;stroke-width:2;fill:none"/>';
      if (t.pts) t.pts.forEach(function (p) { s += '<path d="M' + (X(p[0]) - 3.5) + ' ' + (Y(p[1]) - 3.5) + 'l7 7m0 -7l-7 7" style="stroke:#1d2733;stroke-width:1.8;fill:none"/>'; });
      if (t.lab) s += '<circle cx="' + X(t.lab[0]) + '" cy="' + Y(t.lab[1]) + '" r="4" style="fill:#f6a623;stroke:#1d2733;stroke-width:1.5"/><text x="' + (X(t.lab[0]) + 7) + '" y="' + (Y(t.lab[1]) - 6) + '" style="font:700 11px ui-monospace,monospace;fill:#1d2733">' + t.lab[2] + '</text>';
    });
    return wrapSvg(fr2.W, fr2.H, s + fr2.axes(), o.label || 'A graph');
  }
  function pie(secs) {   // secs: [[label, angle]]
    var R = 78, cx = 100, cy = 92, a = -90, s = '';
    secs.forEach(function (q, i) { var a1 = a + q[1], r1 = a * Math.PI / 180, r2 = a1 * Math.PI / 180, mid = (r1 + r2) / 2; s += '<path d="M' + cx + ' ' + cy + 'L' + (cx + R * Math.cos(r1)).toFixed(1) + ' ' + (cy + R * Math.sin(r1)).toFixed(1) + 'A' + R + ' ' + R + ' 0 ' + (q[1] > 180 ? 1 : 0) + ' 1 ' + (cx + R * Math.cos(r2)).toFixed(1) + ' ' + (cy + R * Math.sin(r2)).toFixed(1) + 'Z" style="fill:' + FILLS[i % 6] + ';stroke:#1d2733;stroke-width:1.5;stroke-linejoin:round"/>'; s += '<text x="' + (cx + R * 0.6 * Math.cos(mid)).toFixed(1) + '" y="' + (cy + R * 0.6 * Math.sin(mid) - 1).toFixed(1) + '" style="' + ST + ';font-weight:700">' + q[0] + '</text><text x="' + (cx + R * 0.6 * Math.cos(mid)).toFixed(1) + '" y="' + (cy + R * 0.6 * Math.sin(mid) + 10).toFixed(1) + '" style="' + ST + '">' + q[1] + '°</text>'; a = a1; });
    return wrapSvg(200, 184, s, 'A pie chart', 13);
  }
  function tbv(rows) { var n = rows[0].length, out = [], i; for (i = 0; i < n; i++) out.push(rows.map(function (r2) { return r2[i]; })); var c = 'style="border:1.5px solid #1d2733;padding:.15rem .7rem;text-align:center;white-space:nowrap"'; return '<table style="border-collapse:collapse;margin:.5rem auto;font-size:.92rem">' + out.map(function (r2, j) { return '<tr>' + r2.map(function (v) { return '<t' + (j ? 'd' : 'h') + ' ' + c + '>' + v + '</t' + (j ? 'd' : 'h') + '>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
  function sum(a) { return a.reduce(function (p, c) { return p + c; }, 0); }
  function words(a) { return a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  function srt(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  /* ---------- fluency ---------- */
  function meanList(tier, r) {
    var n = r.pick([4, 5, 6, 8]), m = r.int(5, 20), a, i, s; do { a = []; s = 0; for (i = 0; i < n - 1; i++) { a.push(m + r.int(-4, 6)); s += a[i]; } a.push(n * m - s); } while (a[n - 1] < 1 || a[n - 1] > m + 9);
    a = r.shuffle(a);
    return { text: 'Work out the mean of these numbers.<br>' + K(a.join(', ')), kind: 'number', answer: m,
      steps: ['Add them: ' + K(a.join(' + ') + ' = ' + n * m), 'Divide by how many there are: ' + K(n * m + ' ÷ ' + n), b(m)], hint: function () { return 'Add all the values, then divide by the number of values.'; } };
  }
  function medianModeRange(tier, r) {
    var which = r.pick(['median', 'mode', 'range']), n = which === 'median' ? r.pick([5, 6, 7, 8]) : r.pick([6, 7]), a, i, s, ans, steps;
    do { a = []; for (i = 0; i < n; i++) a.push(r.int(1, 15)); s = srt(a); var cnt = {}, best = 0, modes = []; s.forEach(function (x) { cnt[x] = (cnt[x] || 0) + 1; best = Math.max(best, cnt[x]); }); Object.keys(cnt).forEach(function (x) { if (cnt[x] === best) modes.push(+x); }); } while (which === 'mode' && (modes.length !== 1 || best < 2));
    if (which === 'median') { ans = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; steps = ['Put them in order: ' + K(s.join(', ')), n % 2 ? 'The middle value is the ' + ((n + 1) / 2) + 'th.' : 'There are two middle values, ' + s[n / 2 - 1] + ' and ' + s[n / 2] + '. The median is halfway between them.', b(ans)]; }
    else if (which === 'mode') { ans = modes[0]; steps = ['The mode is the value that appears most often.', ans + ' appears ' + best + ' times.', b(ans)]; }
    else { ans = s[n - 1] - s[0]; steps = ['Range = largest − smallest.', K(s[n - 1] + ' − ' + s[0]), b(ans)]; }
    return { text: 'Find the ' + b(which) + ' of these numbers.<br>' + K(a.join(', ')), kind: 'number', answer: ans, steps: steps, hint: function () { return which === 'median' ? 'Put the numbers in order first.' : which === 'mode' ? 'Which value appears most often?' : 'Subtract the smallest from the largest.'; } };
  }
  /* ---------- reasoning ---------- */
  function meanTable(tier, r) {
    var vals = [0, 1, 2, 3, 4], fs, tot, n; do { fs = vals.map(function () { return r.int(1, 8); }); n = sum(fs); tot = sum(fs.map(function (x, i) { return x * vals[i]; })); } while ((tot * 10) % n !== 0);
    var what = r.pick(['goals scored in a match', 'pets owned', 'siblings', 'books read in a month']);
    return { text: 'The table shows the number of ' + what + '.' + tb([['Number'].concat(vals), ['Frequency'].concat(fs)]) + 'Work out the mean.', kind: 'number', answer: tot / n, calc: true, dbg: fs,
      steps: ['Multiply each number by its frequency and add: ' + K(vals.map(function (v, i) { return v + ' × ' + fs[i]; }).join(' + ') + ' = ' + tot), 'Total frequency: ' + K(fs.join(' + ') + ' = ' + n), K(tot + ' ÷ ' + n) + ' = ' + b(tot / n)], hint: function (given) { return Math.abs(given - tot / 5) < 1e-9 || Math.abs(given - n / 5) < 1e-9 ? 'Divide by the total frequency, not by the number of rows.' : 'Find the total of all the values (number × frequency), then divide by the total frequency.'; } };
  }
  function whichAverage(tier, r) {
    var t = r.pick([['The wages in a small company are £21 000, £22 000, £23 000, £24 000 and £150 000.', '§The median', 'One very large value (an outlier) drags the mean up, so the mean would not be typical. The median is not affected.'], ['A shoe shop wants to know which size to stock most of.', '§The mode', 'The shop needs the most common size, which is the mode.'], ['A survey records people’s favourite colour.', '§The mode', 'The data is in words, so it cannot be added or put in order. Only the mode can be found.'], ['House prices in a street are £210 000, £215 000, £220 000, £225 000 and £900 000.', '§The median', 'One very large value (an outlier) drags the mean up. The median is not affected.'], ['Five test scores are 61, 63, 64, 66 and 66, and every score should count.', '§The mean', 'There are no extreme values, and the mean is the only average that uses every value.']]);
    return mcq(r, t[0] + '<br>Which average is the most suitable?', t[1], ['§The mean', '§The median', '§The mode', '§The range'].filter(function (x) { return x !== t[1]; }), [t[2], b(t[1].slice(1))], 'Are there any extreme values? Is the data numbers or words?');
  }
  /* ---------- problem solving ---------- */
  function missingValue(tier, r) {
    var n = r.pick([4, 5, 6]), m = r.int(6, 15), a, i, s, x; do { a = []; s = 0; for (i = 0; i < n - 1; i++) { a.push(m + r.int(-4, 4)); s += a[i]; } x = n * m - s; } while (x < 1 || x > m + 8);
    return { text: 'The mean of ' + n + ' numbers is ' + m + '. ' + (n - 1) + ' of the numbers are ' + words(a.map(String)) + '. What is the other number?', kind: 'number', answer: x,
      steps: ['The total of all ' + n + ' numbers is ' + K(n + ' × ' + m + ' = ' + n * m), 'The known numbers add to ' + s + '.', K(n * m + ' − ' + s) + ' = ' + b(x)], hint: function () { return 'Mean × number of values gives the total.'; } };
  }
  function groupedOrCombined(tier, r) {
    if (tier === 'H') {
      var w = 10, fs, n, tot, mids = [5, 15, 25, 35]; do { fs = mids.map(function () { return r.int(2, 9); }); n = sum(fs); tot = sum(fs.map(function (x, i) { return x * mids[i]; })); } while ((tot * 10) % n !== 0);
      return { text: 'The table shows the times, ' + I('t') + ' minutes, some students took to travel to school.' + tbv([['Time'].concat(mids.map(function (m) { return (m - 5) + ' < ' + I('t') + ' ≤ ' + (m + 5); })), ['Frequency'].concat(fs)]) + 'Work out an estimate of the mean time, in minutes.', kind: 'number', answer: tot / n, calc: true, dbg: fs,
        steps: ['Use the midpoint of each class: ' + mids.join(', ') + '.', K(mids.map(function (m, i) { return m + ' × ' + fs[i]; }).join(' + ') + ' = ' + tot), K(tot + ' ÷ ' + n) + ' = ' + b(tot / n) + ' minutes. It is an estimate because the exact times are not known.'], hint: function () { return 'Use the midpoint of each class as the value.'; } };
    }
    var k, m1, m2, x; do { k = r.pick([4, 5, 9]); m1 = r.int(8, 20); m2 = m1 + r.pick([-2, -1, 1, 2, 3]); x = (k + 1) * m2 - k * m1; } while (x < 1);
    return { text: 'The mean of ' + k + ' numbers is ' + m1 + '. One more number is added, and the mean of all ' + (k + 1) + ' numbers is ' + m2 + '. What number was added?', kind: 'number', answer: x,
      steps: ['Total of the first ' + k + ': ' + K(k + ' × ' + m1 + ' = ' + k * m1), 'Total of all ' + (k + 1) + ': ' + K((k + 1) + ' × ' + m2 + ' = ' + (k + 1) * m2), K((k + 1) * m2 + ' − ' + k * m1) + ' = ' + b(x)], hint: function () { return 'Find the total before and the total after.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Mean, median, mode and range', gens: [meanList, medianModeRange] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Tables and choosing an average', gens: [meanTable, whichAverage] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Working backwards from the mean', gens: [missingValue, groupedOrCombined] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
