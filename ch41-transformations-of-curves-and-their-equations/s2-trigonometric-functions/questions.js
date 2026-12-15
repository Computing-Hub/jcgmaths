/* Question generators for 41.2 Trigonometric functions. */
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
  function sq(a, p) { return (a === 0 ? I('x') : '(' + I('x') + (a > 0 ? ' − ' + a : ' + ' + (-a)) + ')') + '<sup>' + (p || 2) + '</sup>'; }   // (x − a)²
  function pm(v) { return v > 0 ? ' + ' + v : v < 0 ? ' − ' + (-v) : ''; }
  function fx(inner, outer, neg) { return (neg ? '−' : '') + 'f(' + inner + ')' + (outer || ''); }
  function shiftWords(a, bq) { var w = []; if (a) w.push(Math.abs(a) + ' unit' + (Math.abs(a) === 1 ? '' : 's') + ' to the ' + (a > 0 ? 'right' : 'left')); if (bq) w.push(Math.abs(bq) + ' unit' + (Math.abs(bq) === 1 ? '' : 's') + ' ' + (bq > 0 ? 'up' : 'down')); return w.join(' and '); }
  function uniq(right, list) { var seen = {}; seen[right] = 1; return list.filter(function (x) { if (seen[x]) return false; seen[x] = 1; return true; }); }
  function nzr(r, lo, hi) { var v; do { v = r.int(lo, hi); } while (v === 0); return v; }
  var TR = { sin: function (x) { return Math.sin(x * Math.PI / 180); }, cos: function (x) { return Math.cos(x * Math.PI / 180); }, tan: function (x) { return Math.tan(x * Math.PI / 180); } };
  function tg(name) { return name + ' ' + I('x'); }
  function trigGraph(fn) { return gph({ x: [0, 360], y: [-2, 2], xg: 90, xl: 90, yl: 1, w: 250, h: 190 }, [{ fn: fn }]); }
  /* ---------- fluency ---------- */
  function trigValue(tier, r) {
    var name = r.pick(['sin', 'cos']), x = r.pick([0, 90, 180, 270, 360]), v = Math.round(TR[name](x));
    return { text: 'Use the graph of ' + K(Yq + tg(name)) + ' to write down the value of ' + K(name + ' ' + x + '°') + '.', kind: 'number', answer: v,
      steps: [name === 'sin' ? 'The sine curve starts at 0, rises to 1 at 90°, returns to 0 at 180°, falls to −1 at 270° and is back to 0 at 360°.' : 'The cosine curve starts at 1, falls to 0 at 90° and to −1 at 180°, returns to 0 at 270° and is back to 1 at 360°.', K(name + ' ' + x + '° = ' + f(v))], hint: function () { return 'Sketch the curve and mark its values at 0°, 90°, 180°, 270° and 360°.'; } };
  }
  function feature(tier, r) {
    var t = r.pick([['After how many degrees does the graph of ' + K(Yq + tg('sin')) + ' start to repeat?', 360, 'The sine curve completes one full wave every 360°.'], ['After how many degrees does the graph of ' + K(Yq + tg('cos')) + ' start to repeat?', 360, 'The cosine curve completes one full wave every 360°.'], ['After how many degrees does the graph of ' + K(Yq + tg('tan')) + ' start to repeat?', 180, 'The tangent curve repeats every 180°.'], ['What is the maximum value of ' + K(Yq + tg('sin')) + '?', 1, 'Sine and cosine always lie between −1 and 1.'], ['What is the minimum value of ' + K(Yq + tg('cos')) + '?', -1, 'Sine and cosine always lie between −1 and 1.'], ['At what value of ' + I('x') + ' between 0° and 180° does the graph of ' + K(Yq + tg('tan')) + ' have an asymptote?', 90, 'tan 90° has no value, so the curve shoots off towards infinity there.']]);
    return { text: t[0], kind: 'number', answer: t[1], steps: [t[2], b(f(t[1]) + (Math.abs(t[1]) > 1 ? '°' : ''))], hint: function () { return 'Sketch the graph from 0° to 360°.'; } };
  }
  /* ---------- reasoning ---------- */
  function otherSolution(tier, r) {
    var name = r.pick(['sin', 'cos', 'tan']), a = r.pick([10, 20, 25, 30, 35, 40, 50, 60, 70, 75, 80]), ans = name === 'sin' ? 180 - a : name === 'cos' ? 360 - a : 180 + a;
    return { text: 'One solution of ' + K(name + ' ' + I('x') + ' = ' + name + ' ' + a + '°') + ' is ' + K(I('x') + ' = ' + a + '°') + '. Find the other solution between 0° and 360°.', kind: 'number', answer: ans, unit: '°',
      steps: [name === 'sin' ? 'The sine curve is symmetrical about 90°, so the other solution is ' + K('180° − ' + a + '°') + '.' : name === 'cos' ? 'The cosine curve is symmetrical about 180°, so the other solution is ' + K('360° − ' + a + '°') + '.' : 'The tangent curve repeats every 180°, so the other solution is ' + K(a + '° + 180°') + '.', b(ans + '°')], hint: function () { return 'Sketch the graph and draw a horizontal line across it. Where else does the line cross the curve?'; } };
  }
  function shiftedRange(tier, r) {
    var name = r.pick(['sin', 'cos']), a = nzr(r, -4, 5), neg = r.bool(), mx = r.bool();
    return { text: 'What is the ' + (mx ? 'maximum' : 'minimum') + ' value of ' + K(Yq + (neg ? '−' : '') + tg(name) + pm(a)) + '?', kind: 'number', answer: (mx ? 1 : -1) + a,
      steps: [K((neg ? '−' : '') + tg(name)) + ' always lies between −1 and 1' + (neg ? ' (reflecting it in the ' + I('x') + '-axis does not change this).' : '.'), 'Adding ' + f(a) + ' moves the whole graph ' + (a > 0 ? 'up' : 'down') + ' by ' + Math.abs(a) + '.', K((mx ? '1' : '−1') + pm(a)) + ' = ' + b(f((mx ? 1 : -1) + a))], hint: function () { return 'Start from the largest and smallest values of ' + name + ' x.'; } };
  }
  /* ---------- problem solving ---------- */
  function whichGraph(tier, r) {
    var k = r.int(0, 3), names = [tg('sin'), tg('cos'), tg('tan'), '−' + tg('sin')], fns = [TR.sin, TR.cos, TR.tan, function (x) { return -TR.sin(x); }], q = mcq(r, 'Which equation matches this graph?' + trigGraph(fns[k]), eqOpt(names[k]), names.filter(function (x, i) { return i !== k; }).map(eqOpt),
      [['The curve starts at 0 and rises to 1 at 90°.', 'The curve starts at 1 and falls to −1 at 180°.', 'The curve has breaks (asymptotes) at 90° and 270° and repeats every 180°.', 'The curve starts at 0 and falls to −1 at 90°: it is the sine curve reflected in the ' + I('x') + '-axis.'][k], b(eqOpt(names[k]))], 'Look at where the curve starts, and what happens at 90°.');
    q.dbg = k; return q;
  }
  function maxLocation(tier, r) {
    var name = r.pick(['sin', 'cos']), a = r.pick([20, 30, 45, 60]), ans = name === 'sin' ? 90 + a : a;
    return { text: 'For values of ' + I('x') + ' from 0° to 360°, at what value of ' + I('x') + ' does ' + K(Yq + name + '(' + I('x') + ' − ' + a + '°)') + ' reach its maximum?', kind: 'number', answer: ans, unit: '°',
      steps: [K(Yq + tg(name)) + ' has its maximum at ' + K(I('x') + ' = ' + (name === 'sin' ? 90 : 0) + '°') + (name === 'cos' ? ' (and again at 360°).' : '.'), 'Replacing ' + I('x') + ' by ' + K(I('x') + ' − ' + a + '°') + ' translates the graph ' + a + '° to the right.', K((name === 'sin' ? 90 : 0) + '° + ' + a + '°') + ' = ' + b(ans + '°')], hint: function () { return 'Where is the maximum of the ordinary ' + name + ' curve? Which way does this graph move?'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Key values and features', gens: [trigValue, feature] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Symmetry and shifted curves', gens: [otherSolution, shiftedRange] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Recognising and moving trig graphs', gens: [whichGraph, maxLocation] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
