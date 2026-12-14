/* Question generators for 33.5 Graphs of trigonometric functions. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }

  var K = Q.calc, PI = Math.PI;
  function d(n, places) { var s = (n / Math.pow(10, places)).toFixed(places); return s.indexOf('.') === -1 ? s : s.replace(/0+$/, '').replace(/\.$/, ''); }
  function num(n, places) { return Number((n / Math.pow(10, places)).toFixed(places)); }
  function I(s) { return '<i>' + s + '</i>'; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function tol(v) { return 0.06 + Math.abs(v) * 0.0012; }      // accepts answers worked with π, 3.142 or 3.14
  function sep(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  // small inline diagrams for question text
  var ST = 'fill:#e6f4f1;stroke:#1d2733;stroke-width:2;stroke-linejoin:round', DASH = 'stroke:#1d2733;stroke-width:1.5;stroke-dasharray:4 3;fill:none', TX = 'font:600 12px ui-monospace,monospace;fill:#1d2733;text-anchor:middle';
  function fig(w, h, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="display:block;max-width:' + Math.round(w / 16) + 'rem;margin:.5rem auto" role="img" aria-label="Diagram, not drawn to scale">' + body + '</svg>'; }
  function tx(x, y, s) { return '<text x="' + x + '" y="' + y + '" style="' + TX + '">' + s + '</text>'; }
  function path(dd, style) { return '<path d="' + dd + '" style="' + (style || ST) + '"/>'; }
  function rect(wl, hl) { return fig(220, 120, '<rect x="30" y="16" width="160" height="76" style="' + ST + '"/>' + tx(110, 108, wl) + tx(206, 58, hl)); }
  function lshape(lab) { return fig(250, 170, path('M40 20H130V80H210V140H40Z') + tx(85, 14, lab.top) + tx(152, 54, lab.stepV) + tx(170, 74, lab.stepH) + tx(230, 114, lab.right) + tx(125, 158, lab.bottom) + tx(18, 84, lab.left)); }
  function triangle(bl, hl) { return fig(220, 130, path('M30 100H190L80 20Z') + path('M80 20V100', DASH) + path('M80 92H88V100', DASH) + tx(110, 116, bl) + tx(104, 66, hl)); }
  function parallelogram(bl, hl, sl) { return fig(240, 130, path('M30 100H170L210 24H70Z') + path('M70 24V100', DASH) + path('M70 92H78V100', DASH) + tx(100, 116, bl) + tx(94, 66, hl) + (sl ? tx(214, 70, sl) : '')); }
  function trapezium(al, bl, hl) { return fig(230, 130, path('M30 100H200L160 24H70Z') + path('M70 24V100', DASH) + path('M70 92H78V100', DASH) + tx(115, 17, al) + tx(115, 116, bl) + tx(94, 66, hl)); }
  // triangle drawing for question text. P = three [x, y] points; o.sides = labels for sides 0-1, 1-2, 2-0; o.angles and o.names = labels at each vertex; o.right = index of a right-angle vertex
  function unit(dx, dy, k) { var L = Math.sqrt(dx * dx + dy * dy) || 1; return [dx / L * k, dy / L * k]; }
  function tri(P, o) {
    o = o || {}; var G = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], out = path('M' + P.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z', o.style), i;
    for (i = 0; i < 3; i++) {
      var A = P[i], B = P[(i + 1) % 3], Cc = P[(i + 2) % 3], mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], off;
      if (o.sides && o.sides[i]) { var nrm = unit(B[1] - A[1], A[0] - B[0], 1); if (nrm[0] * (mid[0] - G[0]) + nrm[1] * (mid[1] - G[1]) < 0) nrm = [-nrm[0], -nrm[1]]; off = unit(nrm[0], nrm[1], 11 + 3.9 * String(o.sides[i]).replace(/<[^>]+>/g, '').length * Math.abs(nrm[0])); out += tx((mid[0] + off[0]).toFixed(1), (mid[1] + off[1] + 4).toFixed(1), o.sides[i]); }
      if (o.angles && o.angles[i]) { var e1 = unit(B[0] - A[0], B[1] - A[1], 1), e2 = unit(Cc[0] - A[0], Cc[1] - A[1], 1), half = Math.acos(Math.max(-1, Math.min(1, e1[0] * e2[0] + e1[1] * e2[1]))) / 2; off = unit(e1[0] + e2[0], e1[1] + e2[1], Math.max(20, Math.min(54, (5 + 3.2 * String(o.angles[i]).length) / Math.sin(half)))); out += '<text x="' + (A[0] + off[0]).toFixed(1) + '" y="' + (A[1] + off[1] + 4).toFixed(1) + '" style="font:600 11px ui-monospace,monospace;fill:#0f766e;text-anchor:middle">' + o.angles[i] + '</text>'; out += '<path d="M' + (A[0] + e1[0] * 13).toFixed(1) + ' ' + (A[1] + e1[1] * 13).toFixed(1) + 'A13 13 0 0 ' + (e1[0] * e2[1] - e1[1] * e2[0] > 0 ? 1 : 0) + ' ' + (A[0] + e2[0] * 13).toFixed(1) + ' ' + (A[1] + e2[1] * 13).toFixed(1) + '" style="fill:none;stroke:#0f766e;stroke-width:1.6"/>'; }
      if (o.names && o.names[i]) { off = unit(A[0] - G[0], A[1] - G[1], 11); out += '<text x="' + (A[0] + off[0]).toFixed(1) + '" y="' + (A[1] + off[1] + 4).toFixed(1) + '" style="font:italic 700 12px Georgia,serif;fill:#1d2733;text-anchor:middle">' + o.names[i] + '</text>'; }
      if (o.right === i) { var u1 = unit(B[0] - A[0], B[1] - A[1], 9), u2 = unit(Cc[0] - A[0], Cc[1] - A[1], 9); out += path('M' + (A[0] + u1[0]).toFixed(1) + ' ' + (A[1] + u1[1]).toFixed(1) + 'l' + u2[0].toFixed(1) + ' ' + u2[1].toFixed(1) + 'l' + (-u1[0]).toFixed(1) + ' ' + (-u1[1]).toFixed(1), 'fill:none;stroke:#1d2733;stroke-width:1.4'); }
    }
    return out;
  }
  // a right-angled triangle with legs drawn roughly in proportion. Points are [right-angle corner, other end of base, top]; flip puts the right angle on the right
  function rtP(a, c, flip, x0, y0, size) {
    size = size || 120; var k = size / Math.max(a, c), w = Math.max(58, a * k), h = Math.max(58, c * k); x0 = x0 || 52; y0 = y0 || 22;
    return flip ? [[x0 + w, y0 + h], [x0, y0 + h], [x0 + w, y0]] : [[x0, y0 + h], [x0 + w, y0 + h], [x0, y0]];
  }
  function rfig(a, c, flip, o) { var P = rtP(a, c, flip), w = Math.abs(P[1][0] - P[0][0]), h = P[0][1] - P[2][1]; o.right = 0; return fig(w + 108, h + 52, tri(P, o)); }
  function mirror(P, W) { return P.map(function (p) { return [W - p[0], p[1]]; }); }
  function shift(P, dx, dy) { return P.map(function (p) { return [p[0] + dx, p[1] + (dy || 0)]; }); }
  function scale(P, k, ox, oy) { return P.map(function (p) { return [ox + (p[0] - ox) * k, oy + (p[1] - oy) * k]; }); }
  function rot(P, deg, cx, cy) { var t = deg * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); return P.map(function (p) { return [cx + (p[0] - cx) * c - (p[1] - cy) * s, cy + (p[0] - cx) * s + (p[1] - cy) * c]; }); }
  function dp(v, n) { var p = Math.pow(10, n === undefined ? 1 : n); return Math.round(v * p) / p; }
  function near(v, n) { var p = Math.pow(10, n === undefined ? 1 : n), t = Math.abs(v * p) % 1; return Math.abs(t - 0.5) < 0.03; }      // too close to a rounding boundary
  var DEG = Math.PI / 180, TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [10, 24, 26], [20, 21, 29], [15, 20, 25], [9, 40, 41], [12, 35, 37]];
  var XL = '<tspan style="font-style:italic">x</tspan>', TH = 'θ', CM = ' cm';
  function one(v) { return dp(v, 1); }
  function sind(x) { return Math.sin(x * DEG); } function cosd(x) { return Math.cos(x * DEG); } function tand(x) { return Math.tan(x * DEG); }
  function num1(v, unit, steps, hint) { return { kind: 'number', answer: one(v), unit: unit, calc: true, tol: 0.051, steps: steps, hint: function () { return hint; } }; }
  // right-angled triangle with the marked angle th at the end of the base (at = 1) or at the top (at = 2); labels = { opp, adj, hyp, ang }
  function trig(th, at, flip, L) {
    var a = at === 1 ? 1 : tand(Math.min(70, Math.max(20, th))), c = at === 1 ? tand(Math.min(70, Math.max(20, th))) : 1, sides = at === 1 ? [L.adj, L.hyp, L.opp] : [L.opp, L.hyp, L.adj], angles = [null, null, null]; angles[at] = L.ang;
    return rfig(a, c, flip, { sides: sides, angles: angles, far: true });
  }
  // a general triangle from two sides and the angle between them: vertices [C, B, A] with a = CB, b = CA
  function sasP(a, b2, Cdeg) {
    var P = [[0, 0], [a, 0], [b2 * cosd(Cdeg), -b2 * sind(Cdeg)]], xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; }), w = Math.max.apply(null, xs) - Math.min.apply(null, xs), h = Math.max.apply(null, ys) - Math.min.apply(null, ys), k = Math.min(190 / w, 105 / h);
    return P.map(function (p) { return [40 + (p[0] - Math.min.apply(null, xs)) * k, 26 + (p[1] - Math.min.apply(null, ys)) * k]; });
  }
  function gfig(P, o) { var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; }); return fig(Math.max.apply(null, xs) + 44, Math.max.apply(null, ys) + 28, tri(P, o)); }
  function curve(fn) {
    var W = 300, H = 150, x0 = 28, y0 = 75, sx = (W - 40) / 360, sy = 48, o = '', x, dstr = '', pen = false;
    o += '<path d="M' + x0 + ' ' + y0 + 'H' + (W - 6) + 'M' + x0 + ' 10V' + (H - 10) + '" style="stroke:#1d2733;stroke-width:1.5;fill:none"/>';
    [90, 180, 270, 360].forEach(function (v) { o += '<path d="M' + (x0 + v * sx) + ' ' + (y0 - 4) + 'v8" style="stroke:#1d2733;stroke-width:1.2"/><text x="' + (x0 + v * sx) + '" y="' + (y0 + 18) + '" style="font:10px ui-monospace,monospace;fill:#55606d;text-anchor:middle">' + v + '°</text>'; });
    [[1, '1'], [-1, '−1']].forEach(function (v) { o += '<path d="M' + (x0 - 4) + ' ' + (y0 - v[0] * sy) + 'h8" style="stroke:#1d2733;stroke-width:1.2"/><text x="' + (x0 - 7) + '" y="' + (y0 - v[0] * sy + 4) + '" style="font:10px ui-monospace,monospace;fill:#55606d;text-anchor:end">' + v[1] + '</text>'; });
    for (x = 0; x <= 360; x += 3) { var y = fn(x); if (Math.abs(y) > 1.35) { pen = false; continue; } dstr += (pen ? 'L' : 'M') + (x0 + x * sx).toFixed(1) + ' ' + (y0 - y * sy).toFixed(1); pen = true; }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="display:block;width:100%;max-width:20rem;margin:.5rem auto" role="img" aria-label="A graph for angles from 0 to 360 degrees">' + o + '<path d="' + dstr + '" style="stroke:#0f766e;stroke-width:2.6;fill:none;stroke-linecap:round;stroke-linejoin:round"/></svg>';
  }
  var FN = { sin: sind, cos: cosd, tan: tand };
  /* ---------- fluency ---------- */
  function keyValue(tier, r) {
    var fn = r.pick(['sin', 'cos']), an = r.pick([0, 90, 180, 270, 360]), v = Math.round(FN[fn](an));
    return { text: 'Use the graph of ' + K(I('y') + ' = ' + fn + ' ' + I('x')) + ' to write down the value of ' + K(fn + ' ' + an + '°') + '.' + curve(FN[fn]), kind: 'number', answer: v,
      steps: ['Find ' + an + '° on the horizontal axis and read the height of the curve.', K(fn + ' ' + an + '°') + ' = ' + b(f(v))], hint: function () { return 'Read the height of the curve at ' + an + '°.'; } };
  }
  function period(tier, r) {
    var t = r.pick([['After how many degrees does the graph of ' + K(I('y') + ' = sin ' + I('x')) + ' start to repeat?', 360, 'The sine wave completes one full cycle every 360°.'], ['After how many degrees does the graph of ' + K(I('y') + ' = cos ' + I('x')) + ' start to repeat?', 360, 'The cosine wave completes one full cycle every 360°.'], ['After how many degrees does the graph of ' + K(I('y') + ' = tan ' + I('x')) + ' start to repeat?', 180, 'The tangent graph repeats every 180°, twice as often as sine and cosine.'], ['What is the greatest value that ' + K('sin ' + I('x')) + ' can take?', 1, 'The sine curve goes no higher than 1, which it reaches at 90°.'], ['What is the least value that ' + K('cos ' + I('x')) + ' can take?', -1, 'The cosine curve goes no lower than −1, which it reaches at 180°.'], ['For which angle between 0° and 360° is ' + K('sin ' + I('x')) + ' at its greatest? Give the angle in degrees.', 90, 'The sine curve peaks at 90°.'], ['For which angle between 0° and 360° is ' + K('cos ' + I('x')) + ' at its least? Give the angle in degrees.', 180, 'The cosine curve is lowest at 180°.']]);
    return { text: t[0], kind: 'number', answer: t[1], steps: [t[2], 'The answer is ' + b(f(t[1])) + '.'], hint: function () { return 'Picture or sketch the graph.'; } };
  }
  /* ---------- reasoning ---------- */
  function partner(tier, r) {
    var fn = r.pick(['sin', 'cos', 'tan']), th = r.int(10, 80), v = fn === 'sin' ? 180 - th : fn === 'cos' ? 360 - th : th + 180;
    return { text: 'One angle between 0° and 360° has the same ' + (fn === 'sin' ? 'sine' : fn === 'cos' ? 'cosine' : 'tangent') + ' as ' + th + '°: ' + K(fn + ' ' + I('x') + ' = ' + fn + ' ' + th + '°') + ', with ' + I('x') + ' ≠ ' + th + '°.<br>Find ' + I('x') + ', in degrees.', kind: 'number', answer: v, unit: '°',
      steps: [fn === 'sin' ? 'The sine curve is symmetrical about 90°, so the partner angle is 180° − ' + th + '°.' : fn === 'cos' ? 'The cosine curve is symmetrical about 180°, so the partner angle is 360° − ' + th + '°.' : 'The tangent graph repeats every 180°, so the partner angle is ' + th + '° + 180°.', I('x') + ' = ' + b(v) + '°'], hint: function () { return fn === 'sin' ? 'Use the symmetry of the sine curve between 0° and 180°.' : fn === 'cos' ? 'Use the symmetry of the cosine curve about 180°.' : 'How often does the tangent graph repeat?'; } };
  }
  function sign(tier, r) {
    var fn = r.pick(['sin', 'cos', 'tan']), an; do { an = r.int(10, 350); } while (an % 90 < 8 || an % 90 > 82);
    var v = FN[fn](an), quad = Math.floor(an / 90), pos = v > 0, why = { sin: 'The sine curve is above the axis from 0° to 180° and below it from 180° to 360°.', cos: 'The cosine curve is above the axis from 0° to 90° and from 270° to 360°, and below it in between.', tan: 'The tangent graph is above the axis from 0° to 90° and from 180° to 270°, and below it otherwise.' };
    return mcq(r, 'Is ' + K(fn + ' ' + an + '°') + ' positive or negative?', pos ? '§Positive' : '§Negative', [pos ? '§Negative' : '§Positive', '§Zero', '§It has no value'],
      [why[fn], an + '° lies between ' + quad * 90 + '° and ' + (quad + 1) * 90 + '°, where the curve is ' + (pos ? 'above' : 'below') + ' the axis.', b(pos ? 'Positive' : 'Negative')], 'Where is ' + an + '° on the graph? Is the curve above or below the axis there?');
  }
  /* ---------- problem solving ---------- */
  function countSolutions(tier, r) {
    var t = r.pick([['sin', '1', 1, 'only at 90°'], ['sin', '0.5', 2, 'at 30° and 150°'], ['sin', '0', 3, 'at 0°, 180° and 360°'], ['sin', '2', 0, 'nowhere, because the curve never goes above 1'], ['cos', '1', 2, 'at 0° and 360°'], ['cos', '−1', 1, 'only at 180°'], ['cos', '0', 2, 'at 90° and 270°'], ['cos', '0.5', 2, 'at 60° and 300°'], ['sin', '−0.5', 2, 'at 210° and 330°'], ['cos', '−1.5', 0, 'nowhere, because the curve never goes below −1'], ['sin', '−1', 1, 'only at 270°']]);
    return { text: 'How many solutions does ' + K(t[0] + ' ' + I('x') + ' = ' + t[1]) + ' have for ' + K('0° ≤ ' + I('x') + ' ≤ 360°') + '?' + curve(FN[t[0]]), kind: 'number', answer: t[2],
      steps: ['Imagine a horizontal line at height ' + t[1] + ' and count where it meets the curve.', 'It meets the curve ' + t[3] + '.', 'Number of solutions: ' + b(t[2])], hint: function () { return 'Draw a horizontal line across the graph at that height.'; } };
  }
  function whichGraph(tier, r) {
    var k = r.int(0, 3), fns = [sind, cosd, tand, function (x) { return -sind(x); }], names = ['sin ', 'cos ', 'tan ', '−sin '].map(function (n) { return '§' + I('y') + ' = ' + n + I('x'); }), why = ['It starts at 0, rises to 1 at 90° and repeats every 360°.', 'It starts at 1, falls to −1 at 180° and repeats every 360°.', 'It has breaks at 90° and 270°, where it shoots off, and repeats every 180°.', 'It starts at 0 but goes down first, reaching −1 at 90°: the sine curve turned upside down.'];
    return mcq(r, 'Which equation matches this graph?' + curve(fns[k]), names[k], names.filter(function (n, i) { return i !== k; }),
      ['Look at where the curve starts and what happens at 90°.', why[k], b(names[k].slice(1))], 'What is the value at 0°? Which way does the curve go first?');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Read the graphs', gens: [keyValue, period] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Symmetry and sign', gens: [partner, sign] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Solutions and shapes', gens: [countSolutions, whichGraph] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
