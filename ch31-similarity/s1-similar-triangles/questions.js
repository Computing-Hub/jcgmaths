/* Question generators for 31.1 Similar triangles. */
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
  var SH = [[[24, 100], [104, 100], [70, 44]], [4, 5, 6]], BASES = [[4, 5, 6], [3, 5, 7], [6, 7, 8], [4, 6, 8], [5, 6, 8], [6, 8, 10]];
  function simPair(o1, o2) { var P = [[16, 118], [86, 118], [58, 70]], Q2 = scale(shift(P, 110, 0), 1.75, 126, 118); return fig(350, 132, tri(P, o1) + tri(Q2, o2)); }
  /* ---------- fluency ---------- */
  function scaleFactor(tier, r) {
    var s = r.pick(BASES), k = r.pick(tier === 'H' ? [2, 3, 1.5, 2.5, 4] : [2, 3, 4, 1.5]), i = r.int(0, 2); if (k % 1 && s[i] % 2) i = s[0] % 2 ? (s[1] % 2 ? 2 : 1) : 0;
    var lab1 = [null, null, null], lab2 = [null, null, null]; lab1[i] = s[i] + ' cm'; lab2[i] = s[i] * k + ' cm';
    return { text: 'These two triangles are similar. What is the scale factor from the smaller triangle to the larger one?' + simPair({ sides: lab1 }, { sides: lab2 }), kind: 'number', answer: k,
      steps: ['Divide a side of the larger triangle by the matching side of the smaller one.', K(s[i] * k + ' ÷ ' + s[i]), b(k)], hint: function (given) { return given === s[i] * k - s[i] ? 'A scale factor multiplies. Divide, do not subtract.' : 'Large side ÷ small side.'; } };
  }
  function missingSide(tier, r) {
    var s = r.pick(BASES), k = r.pick(tier === 'H' ? [2, 3, 1.5, 2.5] : [2, 3, 4]), idx = r.shuffle([0, 1, 2]), i = idx[0], j = idx[1];
    if (k % 1 && (s[i] % 2 || s[j] % 2)) k = 2;
    var lab1 = [null, null, null], lab2 = [null, null, null]; lab1[i] = s[i] + ' cm'; lab2[i] = s[i] * k + ' cm'; lab1[j] = s[j] + ' cm'; lab2[j] = '<tspan style="font-style:italic">x</tspan>';
    return { text: 'These two triangles are similar. Work out the length ' + I('x') + ', in cm.' + simPair({ sides: lab1 }, { sides: lab2 }), kind: 'number', answer: s[j] * k, unit: 'cm',
      steps: ['Scale factor: ' + K(s[i] * k + ' ÷ ' + s[i] + ' = ' + k), 'Multiply the matching side by the scale factor: ' + K(s[j] + ' × ' + k), I('x') + ' = ' + b(s[j] * k) + ' cm'], hint: function (given) { return given === s[j] + s[i] * k - s[i] ? 'Similar shapes are multiplied by a scale factor. Nothing is added.' : 'Find the scale factor from the pair of sides you know.'; } };
  }
  /* ---------- reasoning ---------- */
  function areSimilar(tier, r) {
    var a = r.int(35, 70), c = r.int(30, 65), third = 180 - a - c, yes = r.bool(), other = yes ? third : third + r.pick([-10, -5, 5, 10]);
    if (other === c || other === a || other <= 0) return areSimilar(tier, r);
    var opts = ['§Yes: both triangles have angles of ' + a + '°, ' + c + '° and ' + third + '°', '§No: their angles are not the same', '§Yes: one equal angle is enough', '§It is impossible to tell without the side lengths'], k = yes ? 0 : 1;
    return mcq(r, 'Triangle P has angles of ' + a + '° and ' + c + '°. Triangle Q has angles of ' + a + '° and ' + other + '°.<br>Are the two triangles similar?', opts[k], opts.filter(function (o, i) { return i !== k; }),
      ['Find the third angle of each. P: ' + K('180 − ' + a + ' − ' + c + ' = ' + third) + '°. Q: ' + K('180 − ' + a + ' − ' + other + ' = ' + (180 - a - other)) + '°.', yes ? 'Both triangles have the same three angles, so they are the same shape.' : 'P has angles ' + a + '°, ' + c + '°, ' + third + '° but Q has ' + a + '°, ' + other + '°, ' + (180 - a - other) + '°.', b(opts[k].slice(1))], 'Work out the third angle in each triangle.');
  }
  function ratioCheck(tier, r) {
    var s = r.pick([[3, 4, 5], [4, 5, 6], [2, 3, 4], [5, 6, 8], [4, 6, 7]]), yes = r.bool(), k = r.int(2, 4), dd = r.int(2, 4), t = yes ? s.map(function (v) { return v * k; }) : s.map(function (v) { return v + dd; });
    var opts = ['§Yes: every side has been multiplied by ' + k, '§No: the ratios of matching sides are not all equal', '§Yes: every side has had ' + dd + ' added', '§No: similar triangles must be the same size'], ans = yes ? 0 : 1;
    return mcq(r, 'One triangle has sides of ' + s.join(' cm, ') + ' cm. Another has sides of ' + t.join(' cm, ') + ' cm.<br>Are the triangles similar?', opts[ans], opts.filter(function (o, i) { return i !== ans; }),
      ['Divide each side of the second triangle by the matching side of the first: ' + t.map(function (v, i) { return K(v + ' ÷ ' + s[i] + ' = ' + dp(v / s[i], 2)); }).join(', ') + '.', yes ? 'The three ratios are equal, so the triangles are similar.' : 'The ratios are different. Adding the same amount to each side changes the shape.', b(opts[ans].slice(1))], 'Compare the three ratios of matching sides.');
  }
  /* ---------- problem solving ---------- */
  function shadow(tier, r) {
    var h = r.pick([1.5, 1.6, 1.8, 2]), s = r.pick([2, 3, 4]), k = r.pick([3, 4, 5, 6, 8]), name = r.pick(Q.NAMES), v = dp(h * k, 1);
    return { text: name + ' is ' + h + ' m tall and her shadow is ' + s + ' m long. At the same time a tree has a shadow ' + s * k + ' m long.<br>How tall is the tree, in metres?', kind: 'number', answer: v, unit: 'm',
      steps: ['The sun’s rays make similar triangles, so the heights and the shadows are in the same ratio.', 'Scale factor from the shadows: ' + K(s * k + ' ÷ ' + s + ' = ' + k), K(h + ' × ' + k) + ' = ' + b(v) + ' m'], hint: function () { return 'How many times longer is the tree’s shadow?'; } };
  }
  function nested(tier, r) {
    var k = r.pick([2, 3, 1.5, 2.5]), p = k % 1 ? r.pick([2, 4, 6]) : r.int(2, 6), q = dp(p * (k - 1), 1), rr = k % 1 ? r.pick([4, 6, 8]) : r.int(3, 9), v = rr * k, t = 1 / k;
    var A = [110, 16], Bp = [26, 132], Cp = [194, 132], Dp = [A[0] + (Bp[0] - A[0]) * t, A[1] + (Bp[1] - A[1]) * t], Ep = [A[0] + (Cp[0] - A[0]) * t, A[1] + (Cp[1] - A[1]) * t];
    var pic = fig(220, 156, tri([Bp, Cp, A], { names: ['B', 'C', 'A'], sides: ['<tspan style="font-style:italic">x</tspan>'] }) + path('M' + Dp[0].toFixed(1) + ' ' + Dp[1].toFixed(1) + 'L' + Ep[0].toFixed(1) + ' ' + Ep[1].toFixed(1), 'stroke:#0f766e;stroke-width:2;fill:none') + tx(110, (Dp[1] - 5).toFixed(1), rr + ' cm') + tx(((A[0] + Dp[0]) / 2 - 24).toFixed(1), ((A[1] + Dp[1]) / 2 + 6).toFixed(1), p + ' cm') + tx(((Bp[0] + Dp[0]) / 2 - 24).toFixed(1), ((Bp[1] + Dp[1]) / 2 + 6).toFixed(1), q + ' cm') + '<text x="' + (Dp[0] - 9).toFixed(1) + '" y="' + (Dp[1] + 3).toFixed(1) + '" style="font:italic 700 12px Georgia,serif;text-anchor:middle">D</text><text x="' + (Ep[0] + 9).toFixed(1) + '" y="' + (Ep[1] + 3).toFixed(1) + '" style="font:italic 700 12px Georgia,serif;text-anchor:middle">E</text>');
    return { text: I('DE') + ' is parallel to ' + I('BC') + '. ' + I('AD') + ' = ' + p + ' cm, ' + I('DB') + ' = ' + q + ' cm and ' + I('DE') + ' = ' + rr + ' cm.' + pic + 'Work out the length of ' + I('BC') + ', in cm.', kind: 'number', answer: v, unit: 'cm',
      steps: ['Triangles ' + I('ADE') + ' and ' + I('ABC') + ' are similar, because the parallel lines give equal angles.', I('AB') + ' = ' + K(p + ' + ' + q + ' = ' + dp(p + q, 1)) + ' cm, so the scale factor is ' + K(dp(p + q, 1) + ' ÷ ' + p + ' = ' + k), I('BC') + ' = ' + K(rr + ' × ' + k) + ' = ' + b(v) + ' cm'], hint: function (given) { return Math.abs(given - rr * q / p) < 1e-9 ? 'Compare AD with the whole of AB, not with DB.' : 'The big triangle has side AB = AD + DB.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Scale factors and missing sides', gens: [scaleFactor, missingSide] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Similar or not?', gens: [areSimilar, ratioCheck] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Shadows and parallel lines', gens: [shadow, nested] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
