/* Question generators for 32.6 Pythagoras in three dimensions. */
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
  var QUADS = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15], [2, 5, 14, 15], [8, 9, 12, 17], [1, 12, 12, 17]];
  /* ---------- fluency ---------- */
  function cuboidDiagonal(tier, r) {
    var t = r.pick(QUADS), s = r.shuffle(t.slice(0, 3)), S = t[3] * t[3];
    return { text: 'A cuboid measures ' + s[0] + ' cm by ' + s[1] + ' cm by ' + s[2] + ' cm. Work out the length of the diagonal that runs through the cuboid from one corner to the opposite corner, in cm.' + cub(s[0] + CM, s[1] + CM, s[2] + CM, true), kind: 'number', answer: t[3], unit: 'cm',
      steps: ['In three dimensions, square all three lengths and add: ' + K(sq(s[0]) + ' + ' + sq(s[1]) + ' + ' + sq(s[2]) + ' = ' + S), K('√' + S), b(t[3]) + ' cm'], hint: function () { return 'd² = length² + width² + height².'; } };
  }
  function cuboidDecimal(tier, r) {
    var a, c, e, v; do { a = r.int(2, 9); c = r.int(2, 9); e = r.int(2, 9); v = Math.sqrt(a * a + c * c + e * e); } while (v % 1 === 0 || near(v, 1));
    var q = num1(v, 'cm', [K(sq(a) + ' + ' + sq(c) + ' + ' + sq(e) + ' = ' + (a * a + c * c + e * e)), K('√' + (a * a + c * c + e * e) + ' = ' + v.toFixed(3) + '…'), b(one(v)) + ' cm (1 d.p.)'], 'Square all three lengths, add them, then take the square root.');
    q.text = 'A box measures ' + a + ' cm by ' + c + ' cm by ' + e + ' cm. Work out the length of its longest diagonal, in cm to 1 decimal place.'; return q;
  }
  /* ---------- reasoning ---------- */
  function baseDiagonal(tier, r) {
    var t = trip(r, 26), h = r.int(2, 12);
    return { text: 'A cuboid has a base ' + t[0] + ' cm by ' + t[1] + ' cm and a height of ' + h + ' cm.<br>Work out the length of the diagonal of the base, in cm.', kind: 'number', answer: t[2], unit: 'cm',
      steps: ['The base is a flat rectangle, so only its two sides are needed. The height is not used.', K('√(' + sq(t[0]) + ' + ' + sq(t[1]) + ') = √' + t[2] * t[2]), b(t[2]) + ' cm'], hint: function () { return 'Look down on the base. It is a rectangle.'; } };
  }
  function fitRod(tier, r) {
    var t = r.pick(QUADS.filter(function (x) { return x[3] >= 7; })), s = r.shuffle(t.slice(0, 3)), yes = r.bool(), L = yes ? t[3] - r.pick([0.5, 1]) : t[3] + r.pick([0.5, 1]);
    var opts = ['§Yes: the longest diagonal is ' + t[3] + ' cm', '§No: the longest diagonal is only ' + t[3] + ' cm', '§No: it is longer than every edge of the box', '§Yes: any rod fits if it is placed diagonally'], k = yes ? 0 : 1;
    return mcq(r, 'A box measures ' + s[0] + ' cm by ' + s[1] + ' cm by ' + s[2] + ' cm inside. Will a straight rod ' + L + ' cm long fit inside it?', opts[k], opts.filter(function (o, i) { return i !== k; }),
      ['The longest straight line inside the box is the diagonal from corner to opposite corner.', K('√(' + sq(s[0]) + ' + ' + sq(s[1]) + ' + ' + sq(s[2]) + ') = √' + t[3] * t[3] + ' = ' + t[3]) + ' cm', (yes ? L + ' cm is shorter than this. ' : L + ' cm is longer than this. ') + b(opts[k].slice(1))], 'Find the longest diagonal of the box.');
  }
  /* ---------- problem solving ---------- */
  function coneHeight(tier, r) {
    var t = trip(r, 29);
    return { text: 'A cone has a base radius of ' + t[0] + ' cm and a slant height of ' + t[2] + ' cm. Work out its vertical height, in cm.', kind: 'number', answer: t[1], unit: 'cm',
      steps: ['The radius, the vertical height and the slant height make a right-angled triangle inside the cone. The slant height is the hypotenuse.', K('√(' + sq(t[2]) + ' − ' + sq(t[0]) + ') = √' + t[1] * t[1]), b(t[1]) + ' cm'], hint: function () { return 'Sketch the cone cut in half. The slant height is the longest side of the triangle.'; } };
  }
  function cubeDiagonal(tier, r) {
    var s = r.int(2, 9);
    return mcq(r, 'A cube has edges of ' + s + ' cm. What is the exact length of the diagonal through the cube from one corner to the opposite corner, in cm?', s + '√3', [s + '√2', String(3 * s), s * s + '√3', s + '√6'],
      [K(sq(s) + ' + ' + sq(s) + ' + ' + sq(s) + ' = 3 × ' + s * s + ' = ' + 3 * s * s), K('√' + 3 * s * s + ' = √' + s * s + ' × √3'), b(K(s + '√3')) + ' cm. (' + K(s + '√2') + ' is the diagonal of one face.)'], 'Add the squares of all three edges.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Diagonals of cuboids', gens: [cuboidDiagonal, cuboidDecimal] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Which lengths are needed?', gens: [baseDiagonal, fitRod] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Cones and cubes', gens: [coneHeight, cubeDiagonal] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
