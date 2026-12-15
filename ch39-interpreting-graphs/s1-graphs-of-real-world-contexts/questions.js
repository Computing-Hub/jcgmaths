/* Question generators for 39.1 Graphs of real-world contexts. */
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
  function journey(r) {
    var t1, d1, st, t3, T, ok; do { t1 = r.pick([1, 1.5, 2]); d1 = r.pick([20, 30, 40, 50, 60]); st = r.pick([0.5, 1]); t3 = r.pick([1, 1.5, 2]); T = t1 + st + t3; ok = (d1 / t1) % 5 === 0 && (d1 / t3) % 5 === 0 && t1 !== t3; } while (!ok);
    var pts = [[0, 0], [t1, d1], [t1 + st, d1], [T, 0]];
    return { t1: t1, d1: d1, st: st, t3: t3, T: T, pts: pts, svg: nplot({ x: [0, 5], xs: 0.5, xl: 1, y: [0, 60], ys: 5, yl: 10, xt: 'Time (hours)', yt: 'Distance from home (km)', label: 'A distance-time graph' }, [{ poly: pts, dots: true }]) };
  }
  var WHO = ['Maya', 'Aisha', 'Lena', 'Zara', 'Ruth'];
  /* ---------- fluency ---------- */
  function readDistance(tier, r) {
    var J = journey(r), who = r.pick(WHO), cands = [[J.t1, J.d1], [J.t1 + J.st, J.d1]], t;
    for (t = 0.5; t < J.T; t += 0.5) { var d = t <= J.t1 ? J.d1 * t / J.t1 : t <= J.t1 + J.st ? J.d1 : J.d1 * (J.T - t) / J.t3; if (Math.abs(d / 5 - Math.round(d / 5)) < 1e-9) cands.push([t, Math.round(d)]); }
    var c = r.pick(cands);
    return { text: 'The graph shows ' + who + '’s cycle ride. How far from home is she after ' + f(c[0]) + ' hour' + (c[0] === 1 ? '' : 's') + ', in km?' + J.svg, kind: 'number', answer: c[1], unit: 'km', dbg: J.pts,
      steps: ['Go up from ' + f(c[0]) + ' on the time axis to the graph, then across to the distance axis.', b(c[1] + ' km')], hint: function () { return 'Each small square across is half an hour, and each one up is 5 km.'; } };
  }
  function stopLength(tier, r) {
    var J = journey(r), who = r.pick(WHO);
    return { text: 'The graph shows ' + who + '’s cycle ride. For how many minutes did she stop?' + J.svg, kind: 'number', answer: J.st * 60, unit: 'minutes', dbg: J.pts,
      steps: ['A horizontal section means the distance is not changing, so she has stopped.', 'It lasts from ' + f(J.t1) + ' hours to ' + f(J.t1 + J.st) + ' hours, which is ' + f(J.st) + ' hour' + (J.st === 1 ? '' : 's') + '.', b(J.st * 60 + ' minutes')], hint: function (given) { return given === J.st ? 'That is in hours. The question asks for minutes.' : 'Look for the flat part of the graph.'; } };
  }
  /* ---------- reasoning ---------- */
  function sectionSpeed(tier, r) {
    var J = journey(r), who = r.pick(WHO), back = r.bool(), t = back ? J.t3 : J.t1;
    return { text: 'The graph shows ' + who + '’s cycle ride. What was her speed on the ' + (back ? 'way back home' : 'way out (before she stopped)') + ', in km/h?' + J.svg, kind: 'number', answer: J.d1 / t, unit: 'km/h', dbg: J.pts,
      steps: ['Speed = distance ÷ time. On a distance–time graph this is the gradient.', 'She travelled ' + J.d1 + ' km in ' + f(t) + ' hour' + (t === 1 ? '' : 's') + '.', K(J.d1 + ' ÷ ' + f(t)) + ' = ' + b(J.d1 / t + ' km/h')], hint: function () { return 'Find the distance covered and the time taken for that section only.'; } };
  }
  function conversion(tier, r) {
    var t = r.pick([['miles', 'kilometres', 1.6, 80, 20], ['pounds', 'euros', 1.2, 60, 10], ['centimetres', 'inches', 0.4, 20, 5], ['kilograms', 'pounds (lb)', 2.2, 120, 20]]), x = r.pick([25, 50]), rev = r.bool(), y = Math.round(t[2] * x);
    return { text: 'Use the conversion graph to change ' + (rev ? y + ' ' + t[1] : x + ' ' + t[0]) + ' into ' + (rev ? t[0] : t[1]) + '.' + nplot({ x: [0, 50], xs: 5, xl: 10, y: [0, t[3]], ys: t[4] / 4, yl: t[4], xt: t[0].charAt(0).toUpperCase() + t[0].slice(1), yt: t[1].charAt(0).toUpperCase() + t[1].slice(1), label: 'A conversion graph' }, [{ poly: [[0, 0], [50, t[2] * 50]] }]), kind: 'number', answer: rev ? x : y, dbg: { rate: t[2], x: x, rev: rev },
      steps: rev ? ['Find ' + y + ' on the vertical axis, go across to the line, then down.', b(x + ' ' + t[0])] : ['Find ' + x + ' on the horizontal axis, go up to the line, then across.', b(y + ' ' + t[1])], hint: function () { return 'Start on the axis for the unit you are given.'; } };
  }
  /* ---------- problem solving ---------- */
  function averageSpeed(tier, r) {
    var J, who = r.pick(WHO); do { J = journey(r); } while ((2 * J.d1 / J.T) % 1 !== 0);
    return { text: 'The graph shows ' + who + '’s cycle ride. Work out her average speed for the whole journey, including the stop, in km/h.' + J.svg, kind: 'number', answer: 2 * J.d1 / J.T, unit: 'km/h', dbg: J.pts,
      steps: ['Average speed = total distance ÷ total time.', 'Total distance: ' + K(J.d1 + ' + ' + J.d1 + ' = ' + 2 * J.d1) + ' km (there and back). Total time: ' + f(J.T) + ' hours.', K(2 * J.d1 + ' ÷ ' + f(J.T)) + ' = ' + b(2 * J.d1 / J.T + ' km/h')], hint: function (given) { return Math.abs(given - J.d1 / J.T) < 1e-9 ? 'She cycled there and back, so the total distance is ' + 2 * J.d1 + ' km.' : 'Use the total distance and the total time, including the stop.'; } };
  }
  function container(tier, r) {
    var opts = ['§A straight line: the depth rises at a steady rate', '§A curve that starts steep and gets less steep: the depth rises quickly, then more slowly', '§A curve that starts shallow and gets steeper: the depth rises slowly, then more quickly', '§A horizontal line: the depth does not change'];
    var t = r.pick([['a cylinder with straight vertical sides', 0, 'The container is the same width all the way up, so the depth rises steadily.'], ['a cone standing on its point, narrow at the bottom and wide at the top', 1, 'The narrow bottom fills quickly. As the container gets wider, the same amount of water raises the depth less.'], ['a flask that is wide at the bottom and narrow at the top', 2, 'The wide bottom fills slowly. As the container gets narrower, the depth rises faster.'], ['a rectangular fish tank', 0, 'The tank is the same width all the way up, so the depth rises steadily.'], ['a bowl shaped like the bottom half of a sphere, narrow at the base and wide at the rim', 1, 'The narrow base fills quickly. As the bowl gets wider, the depth rises more slowly.']]);
    return mcq(r, 'Water is poured at a steady rate into ' + t[0] + '. Which describes the graph of depth against time?', opts[t[1]], opts.filter(function (x, i) { return i !== t[1]; }), [t[2], b(opts[t[1]].slice(1))], 'Where the container is narrow, the depth rises quickly. Where it is wide, it rises slowly.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Reading a distance–time graph', gens: [readDistance, stopLength] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Speeds and conversions', gens: [sectionSpeed, conversion] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Average speed and shapes of graphs', gens: [averageSpeed, container] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
