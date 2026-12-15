/* Question generators for 38.3 Scatter diagrams. */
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
  function cloud(r, kind) {   // kind: 1 positive, -1 negative, 0 none
    var pts = [], i, x, y, r0 = r.int(0, 3);
    for (i = 0; i < 12; i++) { x = r.int(1, 9); y = kind === 0 ? r.int(1, 9) : (kind === 1 ? x : 10 - x) + r.int(-1, 1); y = Math.max(1, Math.min(9, y)); pts.push([x, y]); }
    if (kind === 0) pts = [[1, 2], [1, 8], [2, 5], [3, 1], [3, 9], [4, 6], [5, 3], [6, 8], [7, 1], [7, 5], [8, 9], [9, 2], [9, 6], [5, 7]].map(function (p) { var q2 = r0 % 2 ? [10 - p[0], p[1]] : p; return r0 > 1 ? [q2[1], q2[0]] : q2; });
    return pts;
  }
  var SO = { x: [0, 10], xs: 1, xl: 2, y: [0, 10], ys: 1, yl: 2, w: 230, h: 220, label: 'A scatter diagram' };
  /* ---------- fluency ---------- */
  function correlationType(tier, r) {
    var kind = r.pick([1, -1, 0]), names = { '1': '§Positive correlation', '-1': '§Negative correlation', '0': '§No correlation' }, q = mcq(r, 'What type of correlation does this scatter diagram show?' + nplot(SO, [{ pts: cloud(r, kind) }]), names[kind], [1, -1, 0].filter(function (x) { return x !== kind; }).map(function (x) { return names[x]; }),
      [kind === 1 ? 'The points go up from left to right: as one quantity increases, so does the other.' : kind === -1 ? 'The points go down from left to right: as one quantity increases, the other decreases.' : 'The points are scattered with no clear direction.', b(names[kind].slice(1))], 'Do the points go uphill, downhill or neither?');
    q.dbg = kind; return q;
  }
  function readPoint(tier, r) {
    var x = r.int(1, 9), y = r.int(1, 9), others = cloud(r, 1).filter(function (p) { return Math.abs(p[0] - x) + Math.abs(p[1] - y) > 2; }), ax = r.bool();
    return { text: 'Each cross shows one student’s hours of revision (across) and test score out of 10 (up). What is the ' + (ax ? 'number of hours of revision' : 'test score') + ' for student A?' + nplot({ x: [0, 10], xs: 1, xl: 2, y: [0, 10], ys: 1, yl: 2, w: 230, h: 220, xt: 'Hours of revision', yt: 'Test score' }, [{ pts: others }, { lab: [x, y, 'A'] }]), kind: 'number', answer: ax ? x : y, dbg: [x, y, ax],
      steps: [ax ? 'Go straight down from A to the horizontal axis.' : 'Go straight across from A to the vertical axis.', b(ax ? x : y)], hint: function () { return 'Check which axis shows what the question asks for.'; } };
  }
  /* ---------- reasoning ---------- */
  function context(tier, r) {
    var t = r.pick([['the outside temperature and the number of ice creams sold', 1], ['the age of a car and its value', -1], ['a person’s height and their house number', 0], ['hours of revision and test score', 1], ['the outside temperature and the amount spent on heating', -1], ['shoe size and maths test score for adults', 0], ['the number of pages in a book and its mass', 1], ['the speed of a journey and the time it takes', -1]]), names = { '1': '§Positive correlation', '-1': '§Negative correlation', '0': '§No correlation' };
    return mcq(r, 'What type of correlation would you expect between ' + t[0] + '?', names[t[1]], [1, -1, 0].filter(function (x) { return x !== t[1]; }).map(function (x) { return names[x]; }),
      [t[1] === 1 ? 'As one goes up, the other tends to go up too.' : t[1] === -1 ? 'As one goes up, the other tends to go down.' : 'There is no reason for one to affect the other.', b(names[t[1]].slice(1))], 'When the first quantity increases, what happens to the second?');
  }
  function bestFit(tier, r) {
    var up = r.bool(), m = up ? 0.5 : -0.5, c = up ? r.int(1, 4) : r.int(6, 9), x = r.pick([2, 4, 6, 8]), pts = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (v) { return [v, Math.max(0.3, Math.min(9.7, m * v + c + r.pick([-0.8, -0.5, 0.5, 0.8])))]; });
    return { text: 'A line of best fit has been drawn on this scatter diagram. Use it to estimate the value on the vertical axis when the value on the horizontal axis is ' + x + '.' + nplot(SO, [{ pts: pts }, { seg: [[0, c], [10, m * 10 + c]] }]), kind: 'number', answer: m * x + c, dbg: [m, c, x],
      steps: ['Go up from ' + x + ' to the line of best fit, not to a cross.', 'Then go across to the vertical axis.', b(m * x + c)], hint: function () { return 'Use the line, not the individual crosses.'; } };
  }
  /* ---------- problem solving ---------- */
  function outlier(tier, r) {
    var c = r.int(1, 3), xs = r.shuffle([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 4), good = xs.slice(0, 3).map(function (x) { return [x, x + c]; }), bx = xs[3], bad = [bx, bx >= 5 ? 1 : 11], pts = [1, 2, 3, 4, 5, 6, 7].map(function (x) { return [x, x + c]; }).filter(function (p) { return xs.indexOf(p[0]) < 0; });
    var q = mcq(r, 'One of these points does not fit the pattern of the rest. Which point is the outlier?' + nplot({ x: [0, 12], xs: 1, xl: 2, y: [0, 12], ys: 1, yl: 2, w: 230, h: 220, label: 'A scatter diagram' }, [{ pts: pts.concat(good).concat([bad]) }]), K(pt(bad[0], bad[1])), good.map(function (p) { return K(pt(p[0], p[1])); }),
      ['Most of the points lie close to a straight line going up.', 'The point ' + pt(bad[0], bad[1]) + ' is far away from that line.', b(pt(bad[0], bad[1]))], 'Which point is a long way from the general pattern?');
    q.dbg = { c: c, bad: bad }; return q;
  }
  function causation(tier, r) {
    var t = r.pick([['A scatter diagram shows a positive correlation between ice cream sales and the number of sunburn cases. Does this prove that eating ice cream causes sunburn?', '§No. Both are probably caused by something else, such as hot sunny weather', ['§Yes. A positive correlation always proves that one thing causes the other', '§Yes, because the points lie close to a line', '§No, because the correlation is positive and not negative']],
      ['A line of best fit is based on data for children aged 5 to 15. It is used to predict the height of a 40-year-old. Is this prediction reliable?', '§No. 40 is far outside the range of the data, so the pattern may not continue', ['§Yes. A line of best fit can be extended as far as you like', '§Yes, as long as the line is drawn with a ruler', '§No, because lines of best fit can never be used to predict']],
      ['A line of best fit is based on revision times from 1 to 10 hours. It is used to estimate the score for 6 hours of revision. Is this estimate reasonable?', '§Yes. 6 hours is inside the range of the data', ['§No. A line of best fit can never be used to estimate', '§No, because nobody in the data revised for exactly 6 hours', '§Yes. A line of best fit works for any number of hours at all']],
      ['A town finds a positive correlation between the number of fire engines sent to a fire and the amount of damage. Does this show that fire engines cause damage?', '§No. Bigger fires cause both more damage and more fire engines to be sent', ['§Yes. A positive correlation always proves that one thing causes the other', '§Yes, because more fire engines means more water', '§No, because the correlation should be negative']]]);
    return mcq(r, t[0], t[1], t[2], ['Correlation shows that two things are linked, not that one causes the other.', 'Estimates are only reliable inside the range of the data (interpolation). Going beyond it (extrapolation) is risky.', b(t[1].slice(1))], 'Think about whether something else could explain the link, and whether the value is inside the range of the data.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Reading scatter diagrams', gens: [correlationType, readPoint] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Correlation and lines of best fit', gens: [context, bestFit] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Outliers and causes', gens: [outlier, causation] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
