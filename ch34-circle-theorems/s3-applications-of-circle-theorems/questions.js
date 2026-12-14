/* Question generators for 34.3 Applications of circle theorems. */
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
  var CX = 100, CY = 100, CR = 68, O = [CX, CY], HOT = 'stroke:#d2472a;stroke-width:4;fill:none;stroke-linecap:round', LN = 'stroke:#1d2733;stroke-width:1.8;fill:none;stroke-linecap:round;stroke-linejoin:round';
  var XI = '<tspan style="font-style:italic">x</tspan>';
  function cp(deg, R) { R = R === undefined ? CR : R; return [CX + R * Math.cos(deg * DEG), CY - R * Math.sin(deg * DEG)]; }
  function xy(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
  function ln(A, B, style) { return path('M' + xy(A) + 'L' + xy(B), style || LN); }
  function poly(pts, style) { return path('M' + pts.map(xy).join('L') + 'Z', style || LN); }
  function nm(Pt, s, from, k) { var u = unit(Pt[0] - (from || O)[0], Pt[1] - (from || O)[1], k || 12); return '<text x="' + (Pt[0] + u[0]).toFixed(1) + '" y="' + (Pt[1] + u[1] + 4).toFixed(1) + '" style="font:italic 700 12px Georgia,serif;fill:#1d2733;text-anchor:middle">' + s + '</text>'; }
  function dotO(dx, dy) { return '<circle cx="' + CX + '" cy="' + CY + '" r="2.6" style="fill:#1d2733"/><text x="' + (CX + (dx === undefined ? -9 : dx)) + '" y="' + (CY + (dy === undefined ? -6 : dy)) + '" style="font:italic 700 12px Georgia,serif;fill:#1d2733;text-anchor:middle">O</text>'; }
  function ang(V, P1, P2, text, dist) { var u1 = unit(P1[0] - V[0], P1[1] - V[1], 1), u2 = unit(P2[0] - V[0], P2[1] - V[1], 1), u = unit(u1[0] + u2[0], u1[1] + u2[1], dist || 24); return '<text x="' + (V[0] + u[0]).toFixed(1) + '" y="' + (V[1] + u[1] + 4).toFixed(1) + '" style="font:600 11px ui-monospace,monospace;fill:#0f766e;text-anchor:middle">' + text + '</text>'; }
  function rmark(V, P1, P2) { var u1 = unit(P1[0] - V[0], P1[1] - V[1], 8), u2 = unit(P2[0] - V[0], P2[1] - V[1], 8); return path('M' + (V[0] + u1[0]).toFixed(1) + ' ' + (V[1] + u1[1]).toFixed(1) + 'l' + u2[0].toFixed(1) + ' ' + u2[1].toFixed(1) + 'l' + (-u1[0]).toFixed(1) + ' ' + (-u1[1]).toFixed(1), 'fill:none;stroke:#1d2733;stroke-width:1.3'); }
  function arc(a1, a2) { var A = cp(a1), B = cp(a2), big = ((a1 - a2) % 360 + 360) % 360 > 180 ? 1 : 0; return 'M' + xy(A) + 'A' + CR + ' ' + CR + ' 0 ' + big + ' 1 ' + xy(B); }      // clockwise on screen from a1 to a2
  function cfig(body, w, h) { return fig(w || 200, h || 200, '<circle cx="' + CX + '" cy="' + CY + '" r="' + CR + '" style="fill:#e6f4f1;stroke:#1d2733;stroke-width:2"/>' + body); }
  /* ---------- fluency ---------- */
  function tangentsEqual(tier, r) {
    var a = 2 * r.int(25, 40), t = (180 - a) / 2, A = cp(t), B = cp(-t), P = [CX + CR / Math.cos(t * DEG), CY], askCentre = r.bool(), v = askCentre ? 180 - a : (180 - a) / 2;
    return { text: I('PA') + ' and ' + I('PB') + ' are tangents to the circle, and ' + I('O') + ' is the centre. Work out the size of angle ' + I('x') + '.' + cfig(ln(P, A) + ln(P, B) + ln(O, A) + ln(O, B) + (askCentre ? '' : ln(A, B)) + dotO(-11, 4) + nm(A, 'A') + nm(B, 'B') + nm(P, 'P', O, 12) + ang(P, A, B, a + '°', 34) + (askCentre ? ang(O, A, B, XI, 16) : ang(A, P, B, XI, 24)), P[0] + 28, 200), kind: 'number', answer: v, unit: '°',
      steps: askCentre ? ['Each tangent meets its radius at 90°, so angles ' + I('OAP') + ' and ' + I('OBP') + ' are both 90°.', 'Angles in quadrilateral ' + I('OAPB') + ' add to 360°: ' + K('360 − 90 − 90 − ' + a), I('x') + ' = ' + b(v) + '°'] : ['Tangents from the same point are equal in length, so ' + I('PA') + ' = ' + I('PB') + ' and triangle ' + I('PAB') + ' is isosceles.', K('(180 − ' + a + ') ÷ 2'), I('x') + ' = ' + b(v) + '°'], hint: function () { return askCentre ? 'What angle does each tangent make with its radius?' : 'What do you know about the lengths of two tangents from the same point?'; } };
  }
  function tangentLength(tier, r) {
    var t = r.pick(TRIPLES.filter(function (x) { return x[2] <= 41; })), sw = r.bool(), rad = sw ? t[1] : t[0], PT = sw ? t[0] : t[1];
    return { text: 'A tangent from a point ' + I('P') + ' touches a circle at ' + I('T') + '. The circle has centre ' + I('O') + ' and radius ' + rad + ' cm, and ' + I('OP') + ' = ' + t[2] + ' cm.<br>Work out the length of the tangent ' + I('PT') + ', in cm.', kind: 'number', answer: PT, unit: 'cm',
      steps: ['The tangent meets the radius ' + I('OT') + ' at 90°, so triangle ' + I('OTP') + ' is right-angled with hypotenuse ' + I('OP') + '.', K('√(' + t[2] + '² − ' + rad + '²) = √' + PT * PT), I('PT') + ' = ' + b(PT) + ' cm'], hint: function () { return 'Angle OTP is 90°. Use Pythagoras’ theorem.'; } };
  }
  /* ---------- reasoning ---------- */
  function centreIso(tier, r) {
    var a = r.int(28, 68), A = cp(270 - a), B = cp(270 + a), Cc = cp(90 + r.int(-20, 20));
    return { text: I('O') + ' is the centre of the circle. Work out the size of angle ' + I('x') + '.' + cfig(ln(Cc, A) + ln(Cc, B) + poly([O, A, B]) + dotO(-11, -2) + nm(A, 'A') + nm(B, 'B') + nm(Cc, 'C') + ang(Cc, A, B, a + '°', 26) + ang(A, O, B, XI, 30)), kind: 'number', answer: 90 - a, unit: '°',
      steps: ['The angle at the centre is twice the angle at the circumference: angle ' + I('AOB') + ' = ' + K('2 × ' + a + ' = ' + 2 * a) + '°', I('OA') + ' = ' + I('OB') + ' (radii), so triangle ' + I('OAB') + ' is isosceles: ' + K('(180 − ' + 2 * a + ') ÷ 2'), I('x') + ' = ' + b(90 - a) + '°'], hint: function () { return 'Find angle AOB first, then use the isosceles triangle OAB.'; } };
  }
  function cyclicExterior(tier, r) {
    var a = r.int(60, 120);
    return { text: I('ABCD') + ' is a cyclic quadrilateral. The side ' + I('DC') + ' is extended beyond ' + I('C') + ' to a point ' + I('E') + '. Angle ' + I('BAD') + ' = ' + a + '°.<br>Work out angle ' + I('BCE') + '.', kind: 'number', answer: a, unit: '°',
      steps: ['Opposite angles of a cyclic quadrilateral add to 180°: angle ' + I('BCD') + ' = ' + K('180 − ' + a + ' = ' + (180 - a)) + '°', 'Angles on the straight line ' + I('DCE') + ': ' + K('180 − ' + (180 - a)), 'Angle ' + I('BCE') + ' = ' + b(a) + '°. The exterior angle of a cyclic quadrilateral equals the opposite interior angle.'], hint: function (given) { return given === 180 - a ? 'That is angle BCD, inside the quadrilateral. BCE is next to it on the straight line.' : 'Find angle BCD first.'; } };
  }
  /* ---------- problem solving ---------- */
  function semicircleIso(tier, r) {
    var a = r.int(22, 62), A = cp(180), B = cp(0), Cc = cp(2 * a);
    return { text: I('AB') + ' is a diameter and ' + I('O') + ' is the centre of the circle. Work out the size of angle ' + I('x') + '.' + cfig(poly([A, B, Cc]) + ln(O, Cc) + dotO(0, 14) + nm(A, 'A') + nm(B, 'B') + nm(Cc, 'C') + ang(A, B, Cc, a + '°', 30) + ang(Cc, O, B, XI, 26)), kind: 'number', answer: 90 - a, unit: '°',
      steps: [I('OA') + ' = ' + I('OC') + ' (radii), so triangle ' + I('OAC') + ' is isosceles and angle ' + I('OCA') + ' = ' + a + '°.', 'The angle in a semicircle is 90°, so angle ' + I('ACB') + ' = 90°.', I('x') + ' = ' + K('90 − ' + a) + ' = ' + b(90 - a) + '°'], hint: function () { return 'Use two facts: OA = OC, and the angle in a semicircle.'; } };
  }
  function altSegTriangle(tier, r) {
    var a = r.int(35, 65), b2 = r.int(40, 75), v = 180 - a - b2, A = cp(270), B = cp(270 + 2 * a), Cc = cp(150), E = [CX + 84, CY + CR];
    return { text: 'The horizontal line is a tangent to the circle at ' + I('A') + '. Work out the size of angle ' + I('x') + '.' + cfig(ln([CX - 84, CY + CR], E) + poly([A, B, Cc]) + nm(A, 'A', O, 13) + nm(B, 'B') + nm(Cc, 'C') + ang(A, E, B, a + '°', 30) + ang(B, A, Cc, b2 + '°', 26) + ang(A, B, Cc, XI, 30)), kind: 'number', answer: v, unit: '°',
      steps: ['Alternate segment theorem: angle ' + I('ACB') + ' equals the angle between the tangent and the chord ' + I('AB') + ', which is ' + a + '°.', 'Angles in triangle ' + I('ABC') + ': ' + K('180 − ' + a + ' − ' + b2), I('x') + ' = ' + b(v) + '°'], hint: function () { return 'Find angle ACB first, using the tangent.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Tangents from a point', gens: [tangentsEqual, tangentLength] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Two facts together', gens: [centreIso, cyclicExterior] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Chains of reasoning', gens: [semicircleIso, altSegTriangle] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
