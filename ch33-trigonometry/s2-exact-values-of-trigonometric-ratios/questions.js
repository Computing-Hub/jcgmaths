/* Question generators for 33.2 Exact values of trigonometric ratios. */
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
  var HALF = fr(1, 2), R22 = fr('√2', 2), R32 = fr('√3', 2), R33 = fr('√3', 3);
  var EX = { sin: { 0: '0', 30: HALF, 45: R22, 60: R32, 90: '1' }, cos: { 0: '1', 30: R32, 45: R22, 60: HALF, 90: '0' }, tan: { 0: '0', 30: R33, 45: '1', 60: '√3' } }, ALLV = ['0', HALF, R22, R32, '1', '√3', R33];
  /* ---------- fluency ---------- */
  function exactLookup(tier, r) {
    var fn = r.pick(['sin', 'cos', 'tan']), an = r.pick(fn === 'tan' ? [0, 30, 45, 60] : [0, 30, 45, 60, 90]), right = EX[fn][an];
    return mcq(r, 'What is the exact value of ' + K(fn + ' ' + an + '°') + '?', K(right), r.shuffle(ALLV.filter(function (v) { return v !== right; })).map(function (v) { return K(v); }),
      [an === 45 ? 'Use the right-angled isosceles triangle with sides 1, 1 and √2.' : an === 30 || an === 60 ? 'Use half of an equilateral triangle of side 2: its sides are 1, √3 and 2, with the 30° angle opposite the 1.' : 'Think of a triangle squashed flat: one side shrinks to 0 and the other matches the hypotenuse.', K(fn + ' ' + an + '°') + ' = ' + b(K(right))], 'Sketch the special triangle for ' + an + '°.');
  }
  function exactTimes(tier, r) {
    var t = r.pick([['sin', 30, 0.5], ['cos', 60, 0.5], ['tan', 45, 1], ['sin', 90, 1], ['cos', 0, 1], ['sin', 0, 0], ['cos', 90, 0]]), k = 2 * r.int(2, 12);
    return { text: 'Without a calculator, work out ' + K(k + ' × ' + t[0] + ' ' + t[1] + '°') + '.', kind: 'number', answer: k * t[2],
      steps: [K(t[0] + ' ' + t[1] + '° = ' + (t[2] === 0.5 ? HALF : t[2])), K(k + ' × ' + (t[2] === 0.5 ? HALF : t[2])) + ' = ' + b(k * t[2])], hint: function () { return 'Recall the exact value of ' + t[0] + ' ' + t[1] + '° first.'; } };
  }
  /* ---------- reasoning ---------- */
  function whichAngle(tier, r) {
    var t = r.pick([['sin', HALF, 30], ['cos', HALF, 60], ['tan', '1', 45], ['sin', R32, 60], ['cos', R32, 30], ['tan', '√3', 60], ['sin', R22, 45], ['cos', R22, 45], ['sin', '1', 90], ['cos', '0', 90], ['tan', R33, 30], ['cos', '1', 0]]);
    return { text: I('θ') + ' is between 0° and 90° inclusive, and ' + K(t[0] + ' θ = ' + t[1]) + '.<br>What is the size of ' + I('θ') + ', in degrees?', kind: 'number', answer: t[2], unit: '°',
      steps: ['Recall the exact values of ' + t[0] + ' for 0°, 30°, 45°, 60° and 90°.', K(t[0] + ' ' + t[2] + '° = ' + t[1]), I('θ') + ' = ' + b(t[2]) + '°'], hint: function () { return 'Which special angle gives this value?'; } };
  }
  function equalPair(tier, r) {
    var an = r.pick([30, 60, 20, 70, 10, 80, 40, 50, 25, 65]), sinFirst = r.bool(), a = sinFirst ? 'sin' : 'cos', o = sinFirst ? 'cos' : 'sin';
    return mcq(r, 'Which of these is equal to ' + K(a + ' ' + an + '°') + '?', '§' + o + ' ' + (90 - an) + '°', [o + ' ' + an + '°', a + ' ' + (90 - an) + '°', 'tan ' + an + '°'].map(function (x) { return '§' + x; }),
      ['In a right-angled triangle the two acute angles add to 90°. The side opposite one of them is adjacent to the other.', 'So the sine of an angle equals the cosine of 90° minus that angle.', b(K(o + ' ' + (90 - an) + '°'))], 'The opposite side for one acute angle is the adjacent side for the other.');
  }
  /* ---------- problem solving ---------- */
  function exactSide(tier, r) {
    var H = 2 * r.int(2, 12), th = r.pick([30, 60]), at = r.int(1, 2), lab = { opp: null, adj: null, hyp: H + CM, ang: th + '°' }; lab[th === 30 ? 'opp' : 'adj'] = XL;
    return { text: 'Without a calculator, work out the length ' + I('x') + ', in cm.' + trig(th, at, r.bool(), lab), kind: 'number', answer: H / 2, unit: 'cm',
      steps: [I('x') + ' is the ' + (th === 30 ? 'opposite' : 'adjacent') + ' and ' + H + ' cm is the hypotenuse, so use ' + (th === 30 ? 'sin' : 'cos') + '.', K(I('x') + ' = ' + H + ' × ' + (th === 30 ? 'sin 30°' : 'cos 60°') + ' = ' + H + ' × ' + HALF), I('x') + ' = ' + b(H / 2) + ' cm'], hint: function () { return (th === 30 ? 'sin 30°' : 'cos 60°') + ' has a simple exact value.'; } };
  }
  function exactSurdSide(tier, r) {
    var k = r.int(2, 9), kind = r.int(0, 2), th = [60, 45, 30][kind], right = [k + '√3', k + '√2', k + '√3'][kind], lab = [{ opp: XL, adj: null, hyp: 2 * k + CM, ang: '60°' }, { opp: k + CM, adj: null, hyp: XL, ang: '45°' }, { opp: null, adj: XL, hyp: 2 * k + CM, ang: '30°' }][kind];
    return mcq(r, 'Without a calculator, find the exact length ' + I('x') + ', in cm.' + trig(th, r.int(1, 2), r.bool(), lab), right, [k + (kind === 1 ? '√3' : '√2'), String(k), String(2 * k), 2 * k + '√3', fr(k, 2)].map(function (x) { return /</.test(x) ? K(x) : x; }),
      [kind === 0 ? I('x') + ' is opposite 60°: ' + K(I('x') + ' = ' + 2 * k + ' × sin 60° = ' + 2 * k + ' × ' + R32) : kind === 1 ? k + ' cm is opposite 45°: ' + K('sin 45° = ' + fr(k, I('x'))) + ', so ' + K(I('x') + ' = ' + k + ' ÷ ' + R22 + ' = ' + fr(2 * k, '√2')) : I('x') + ' is adjacent to 30°: ' + K(I('x') + ' = ' + 2 * k + ' × cos 30° = ' + 2 * k + ' × ' + R32), kind === 1 ? 'Rationalise: ' + K(fr(2 * k, '√2') + ' = ' + fr(2 * k + '√2', 2)) : 'Halve the ' + 2 * k + '.', b(K(right)) + ' cm'], 'Use an exact value from the special triangles.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Recall exact values', gens: [exactLookup, exactTimes] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Working backwards', gens: [whichAngle, equalPair] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Exact lengths', gens: [exactSide, exactSurdSide] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
