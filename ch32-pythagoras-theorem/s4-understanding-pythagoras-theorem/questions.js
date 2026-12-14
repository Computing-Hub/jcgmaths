/* Question generators for 32.4 Understanding Pythagoras’ theorem. */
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
  var XL = '<tspan style="font-style:italic">x</tspan>', CM = ' cm';
  function sq(n) { return n + '²'; }
  function one(v) { return dp(v, 1); }
  function num1(v, unit, steps, hint) { return { kind: 'number', answer: one(v), unit: unit, calc: true, tol: 0.051, steps: steps, hint: function () { return hint; } }; }
  function trip(r, max) { var t = r.pick(TRIPLES.filter(function (x) { return x[2] <= (max || 41); })); return r.bool() ? [t[1], t[0], t[2]] : t; }
  function legs(r, lo, hi) { var a, c, h; do { a = r.int(lo, hi); c = r.int(lo, hi); h = Math.sqrt(a * a + c * c); } while (h % 1 === 0 || near(h, 1) || a === c); return [a, c, h]; }
  // an oblique sketch of a cuboid with its space diagonal
  function cub(l, w, h, diag) {
    var x = 30, y = 58, W = 130, H = 70, dx = 46, dy = -30, o = '';
    o += path('M' + x + ' ' + y + 'h' + W + 'v' + H + 'h' + (-W) + 'Z') + path('M' + x + ' ' + y + 'l' + dx + ' ' + dy + 'h' + W + 'l' + (-dx) + ' ' + (-dy) + 'M' + (x + W + dx) + ' ' + (y + dy) + 'v' + H + 'l' + (-dx) + ' ' + (-dy), 'fill:none;stroke:#1d2733;stroke-width:2;stroke-linejoin:round');
    o += path('M' + x + ' ' + (y + H) + 'l' + dx + ' ' + dy + 'h' + W + 'M' + (x + dx) + ' ' + (y + H + dy) + 'v' + (-H), DASH);
    if (diag) o += path('M' + x + ' ' + (y + H) + 'L' + (x + W + dx) + ' ' + (y + dy), 'stroke:#d2472a;stroke-width:2.2;fill:none');
    return fig(250, 160, o + tx(x + W / 2, y + H + 16, l) + tx(x + W + dx / 2 + 22, y + H + dy / 2 + 8, w) + tx(x + W + dx + 20, y + dy + H / 2 + 4, h));
  }
  function sd(a, n) { return n === 1 ? String(a) : (a === 1 ? '' : a) + '√' + n; }
  /* ---------- fluency ---------- */
  function exactHyp(tier, r) {
    var t = r.pick([[2, 4, 2, 5], [3, 6, 3, 5], [2, 2, 2, 2], [3, 3, 3, 2], [4, 4, 4, 2], [2, 6, 2, 10], [4, 8, 4, 5], [1, 3, 1, 10], [1, 2, 1, 5], [2, 3, 1, 13], [4, 6, 2, 13], [5, 5, 5, 2], [1, 7, 5, 2], [6, 6, 6, 2]]), a = t[0], c = t[1], S = a * a + c * c;
    return mcq(r, 'A right-angled triangle has shorter sides of ' + a + ' cm and ' + c + ' cm.<br>What is the exact length of the hypotenuse, in cm, in its simplest form?', sd(t[2], t[3]), [sd(t[2] + 1, t[3]), '√' + (a + c), String(a + c), sd(t[2], t[3] + 1), sd(2 * t[2], t[3])],
      [K(sq(a) + ' + ' + sq(c) + ' = ' + S) + ', so the hypotenuse is ' + K('√' + S) + '.', t[2] > 1 ? 'Simplify: ' + K('√' + S + ' = √' + t[2] * t[2] + ' × √' + t[3]) : S + ' has no square factor, so the surd is already as simple as possible.', b(K(sd(t[2], t[3])))], 'Find the hypotenuse squared, then simplify the surd.');
  }
  function anySide(tier, r) {
    var hypUnknown = r.bool(), a = r.int(20, 95) / 10, c, v; do { c = r.int(20, 120) / 10; v = hypUnknown ? Math.sqrt(a * a + c * c) : Math.sqrt(Math.abs(c * c - a * a)); } while ((!hypUnknown && c < a + 1) || near(v, 1) || c === a);
    var q = num1(v, 'cm', hypUnknown ? ['Hypotenuse: add the squares. ' + K(sq(a) + ' + ' + sq(c) + ' = ' + dp(a * a + c * c, 2)), K('√' + dp(a * a + c * c, 2) + ' = ' + v.toFixed(3) + '…'), b(one(v)) + ' cm (1 d.p.)'] : ['Shorter side: subtract the squares. ' + K(sq(c) + ' − ' + sq(a) + ' = ' + dp(c * c - a * a, 2)), K('√' + dp(c * c - a * a, 2) + ' = ' + v.toFixed(3) + '…'), b(one(v)) + ' cm (1 d.p.)'], hypUnknown ? 'Add the squares, then take the root.' : 'Subtract the squares, then take the root.');
    q.text = 'A right-angled triangle has ' + (hypUnknown ? 'shorter sides of ' + a + ' cm and ' + c + ' cm. Work out the hypotenuse.' : 'a hypotenuse of ' + c + ' cm and another side of ' + a + ' cm. Work out the third side.') + ' Give your answer in cm to 1 decimal place.'; return q;
  }
  /* ---------- reasoning ---------- */
  function classify(tier, r) {
    var t = trip(r, 29).slice(), kind = r.int(0, 2); t[2] += kind - 1; if (t[2] <= Math.max(t[0], t[1])) return classify(tier, r);
    var S = t[0] * t[0] + t[1] * t[1], T = t[2] * t[2], opts = ['§Acute-angled: ' + T + ' is less than ' + S, '§Right-angled: both are ' + S, '§Obtuse-angled: ' + T + ' is greater than ' + S, '§Acute-angled: ' + T + ' is greater than ' + S, '§Obtuse-angled: ' + T + ' is less than ' + S].filter(function (o, i) { return i !== 1 || kind === 1; });
    var right = kind === 0 ? opts[0] : kind === 1 ? opts[1] : opts.filter(function (o) { return /^§Obtuse.*greater/.test(o); })[0];
    return mcq(r, 'A triangle has sides of ' + t[0] + ' cm, ' + t[1] + ' cm and ' + t[2] + ' cm. Compare ' + K(sq(t[2])) + ' with ' + K(sq(t[0]) + ' + ' + sq(t[1])) + '.<br>What type of triangle is it?', right, opts.filter(function (o) { return o !== right; }).concat(kind === 1 ? [] : ['§Right-angled: the two are equal']),
      [K(sq(t[0]) + ' + ' + sq(t[1]) + ' = ' + S) + ' and ' + K(sq(t[2]) + ' = ' + T), kind === 1 ? 'They are equal, so the angle opposite the longest side is exactly 90°.' : kind === 0 ? 'The longest side is too short to make a right angle, so the largest angle is less than 90°.' : 'The longest side is too long for a right angle, so the largest angle is more than 90°.', b(right.slice(1))], 'If the longest side is longer than a right angle needs, the angle opposite it has opened wider.');
  }
  function squaresOnSides(tier, r) {
    var len = r.bool(), t = trip(r, 26), A = len ? t[2] * t[2] : r.int(60, 150), B = len ? t[0] * t[0] : r.int(10, 50);
    return { text: 'Squares are drawn on the sides of a right-angled triangle. The square on the hypotenuse has area ' + A + ' cm². The square on one of the other sides has area ' + B + ' cm².<br>' + (len ? 'Work out the length of the third side of the triangle, in cm.' : 'Work out the area of the third square, in cm².'), kind: 'number', answer: len ? t[1] : A - B, unit: len ? 'cm' : 'cm²',
      steps: ['The two smaller squares add up to the largest, so subtract to find the missing one.', K(A + ' − ' + B + ' = ' + (A - B)) + ' cm²'].concat(len ? ['The side is the square root of this area: ' + K('√' + (A - B)) + ' = ' + b(t[1]) + ' cm'] : ['The area is ' + b(A - B) + ' cm².']), hint: function (given) { return given === A + B ? 'The largest square is already given. Subtract.' : 'Largest square = sum of the other two.'; } };
  }
  /* ---------- problem solving ---------- */
  function proofArea(tier, r) {
    var a = r.int(2, 7), c = a + r.int(1, 5), big = (a + c) * (a + c), four = 2 * a * c;
    return { text: 'Four identical right-angled triangles, each with shorter sides of ' + a + ' cm and ' + c + ' cm, are placed in the corners of a square of side ' + (a + c) + ' cm. The space left in the middle is a tilted square whose side is the hypotenuse of each triangle.<br>Work out the area of the tilted square, in cm².', kind: 'number', answer: big - four, unit: 'cm²',
      steps: ['Large square: ' + K((a + c) + '² = ' + big) + ' cm². Four triangles: ' + K('4 × ' + fr(1, 2) + ' × ' + a + ' × ' + c + ' = ' + four) + ' cm².', K(big + ' − ' + four + ' = ' + (big - four)) + ' cm²', b(big - four) + ' cm². This equals ' + K(sq(a) + ' + ' + sq(c)) + ', which is exactly what Pythagoras’ theorem says the square on the hypotenuse should be.'], hint: function () { return 'Take the four triangles away from the large square.'; } };
  }
  function notTriple(tier, r) {
    var good = r.shuffle(TRIPLES.filter(function (x) { return x[2] <= 29; })).slice(0, 3), base = r.pick([[4, 6, 8], [6, 9, 12], [5, 10, 15], [8, 12, 16], [5, 11, 12], [7, 9, 12], [9, 13, 16]]);
    function S(t) { return '§' + t.join(', '); }
    return mcq(r, 'Three of these sets of numbers are Pythagorean triples. Which one is not?', S(base), good.map(S),
      ['A Pythagorean triple is three whole numbers that fit ' + K(I('a') + '² + ' + I('b') + '² = ' + I('c') + '²') + '.', K(sq(base[0]) + ' + ' + sq(base[1]) + ' = ' + (base[0] * base[0] + base[1] * base[1])) + ', but ' + K(sq(base[2]) + ' = ' + base[2] * base[2]) + '.', b(base.join(', ')) + ' is not a triple. The others all work.'], 'Test each set: do the two smaller squares add up to the largest?');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Exact and decimal lengths', gens: [exactHyp, anySide] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What the theorem tells you', gens: [classify, squaresOnSides] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Why it works', gens: [proofArea, notTriple] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
