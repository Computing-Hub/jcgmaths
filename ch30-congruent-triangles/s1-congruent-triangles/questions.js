/* Question generators for 30.1 Congruent triangles. */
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
  var T0 = [[24, 104], [150, 104], [104, 26]], COND = { SSS: 'three pairs of equal sides', SAS: 'two pairs of equal sides and the angle between them', ASA: 'two pairs of equal angles and a pair of corresponding sides', RHS: 'a right angle, the hypotenuse and one other side' };
  function pair(o1, o2, P) { P = P || T0; return fig(350, 128, tri(P, o1) + tri(shift(mirror(P, 174), 176), o2)); }
  /* ---------- fluency ---------- */
  function condition(tier, r) {
    var c = r.pick(['SSS', 'SAS', 'ASA', 'RHS']), a = r.int(5, 9), b2 = a + r.int(1, 4), c2 = b2 + r.int(1, 3), an = r.int(35, 70), an2 = r.int(40, 75), u = ' cm', o, P = T0;
    if (c === 'SSS') o = { sides: [c2 + u, a + u, b2 + u] };
    else if (c === 'SAS') o = { sides: [c2 + u, null, b2 + u], angles: [an + '°'] };
    else if (c === 'ASA') o = { sides: [c2 + u], angles: [an + '°', an2 + '°'] };
    else { P = [[30, 104], [140, 104], [30, 26]]; o = { sides: [a + u, c2 + u, null], right: 0 }; }
    return mcq(r, 'These two triangles are congruent. Which condition proves it from the information shown?' + pair(o, o, P), '§' + c, ['SSS', 'SAS', 'ASA', 'RHS'].filter(function (x) { return x !== c; }).map(function (x) { return '§' + x; }),
      ['Look at what is marked as equal in both triangles: ' + COND[c] + '.', (c === 'SAS' ? 'The angle is between the two sides, so it is SAS.' : c === 'ASA' ? 'The side joins the two angles in each triangle.' : c === 'RHS' ? 'R is the right angle, H the hypotenuse and S one other side.' : 'No angles are needed.'), b(c)], 'S stands for a side, A for an angle, R for a right angle and H for the hypotenuse.');
  }
  function matchSide(tier, r) {
    var s = r.shuffle([r.int(4, 6), r.int(7, 9), r.int(10, 13)]), k = r.int(0, 2), names = [['AB', 'PQ'], ['BC', 'QR'], ['AC', 'PR']];
    return { text: 'Triangle ' + I('ABC') + ' is congruent to triangle ' + I('PQR') + ', with ' + I('A') + ' matching ' + I('P') + ', ' + I('B') + ' matching ' + I('Q') + ' and ' + I('C') + ' matching ' + I('R') + '.<br>' + I('AB') + ' = ' + s[0] + ' cm, ' + I('BC') + ' = ' + s[1] + ' cm and ' + I('AC') + ' = ' + s[2] + ' cm.<br>What is the length of ' + I(names[k][1]) + ', in cm?', kind: 'number', answer: s[k], unit: 'cm',
      steps: ['Congruent triangles are identical, so matching sides are equal.', I(names[k][1]) + ' joins the points that match ' + I(names[k][0].charAt(0)) + ' and ' + I(names[k][0].charAt(1)) + ', so it matches ' + I(names[k][0]) + '.', I(names[k][1]) + ' = ' + b(s[k]) + ' cm'], hint: function () { return 'Which side of ABC joins the matching letters?'; } };
  }
  /* ---------- reasoning ---------- */
  function enough(tier, r) {
    var a = r.int(40, 60), c = r.int(61, 75), s = r.int(5, 9), t2 = s + r.int(2, 5);
    var cases = [['Two triangles both have angles of ' + a + '°, ' + c + '° and ' + (180 - a - c) + '°.', '§No: they are the same shape but could be different sizes', ['§Yes, by SSS', '§Yes, by ASA', '§Yes, by SAS'], 'Equal angles fix the shape but not the size. One could be an enlargement of the other.'],
      ['Two triangles both have sides of ' + s + ' cm, ' + t2 + ' cm and ' + (t2 + 2) + ' cm.', '§Yes, by SSS', ['§Yes, by SAS', '§No: the angles might be different', '§No: one could be bigger'], 'Three side lengths fix a triangle completely. The angles cannot be different.'],
      ['Two triangles both have sides of ' + s + ' cm and ' + t2 + ' cm, with an angle of ' + a + '° between those two sides.', '§Yes, by SAS', ['§Yes, by SSS', '§Yes, by ASA', '§No: the third side might be different'], 'Two sides and the angle between them fix the triangle. The third side can only be one length.'],
      ['Two triangles both have sides of ' + s + ' cm and ' + t2 + ' cm, and an angle of ' + a + '° that is not between those two sides.', '§Not necessarily: the angle is not between the two sides', ['§Yes, by SAS', '§Yes, by SSS', '§Yes, by ASA'], 'SAS needs the angle to be between the two sides. With the angle elsewhere, two different triangles can sometimes be drawn.'],
      ['Two triangles both have angles of ' + a + '° and ' + c + '°, and the side joining those two angles is ' + s + ' cm in each.', '§Yes, by ASA', ['§Yes, by SAS', '§Yes, by SSS', '§No: they could be different sizes'], 'Two angles and the side between them fix the triangle.']];
    var t = r.pick(cases);
    return mcq(r, t[0] + '<br>Must the two triangles be congruent?', t[1], t[2], ['Decide whether the information fixes one triangle only.', t[3], b(t[1].slice(1))], 'Could two different triangles be drawn from this information?');
  }
  function missingAngle(tier, r) {
    var a = r.int(35, 75), c = r.int(30, 70), v = 180 - a - c;
    return { text: 'Triangle ' + I('ABC') + ' is congruent to triangle ' + I('PQR') + ', with the letters matching in order.<br>Angle ' + I('A') + ' = ' + a + '° and angle ' + I('B') + ' = ' + c + '°. Work out angle ' + I('R') + '.', kind: 'number', answer: v, unit: '°',
      steps: [I('R') + ' matches ' + I('C') + ', so the two angles are equal.', 'Angles in a triangle add to 180°: ' + K('180 − ' + a + ' − ' + c + ' = ' + v), 'Angle ' + I('R') + ' = ' + b(v) + '°'], hint: function (given) { return given === a || given === c ? 'R is the third letter, so it matches C.' : 'Find angle C first.'; } };
  }
  /* ---------- problem solving ---------- */
  function whichCongruent(tier, r) {
    var a = r.int(5, 8), c = a + r.int(2, 5), an = r.pick([40, 50, 60, 70, 80]);
    return mcq(r, 'Triangle X has sides of ' + a + ' cm and ' + c + ' cm, with an angle of ' + an + '° between them.<br>Which of these triangles must be congruent to X?', '§Sides of ' + c + ' cm and ' + a + ' cm, with ' + an + '° between them', ['§Sides of ' + 2 * a + ' cm and ' + 2 * c + ' cm, with ' + an + '° between them', '§Sides of ' + a + ' cm and ' + c + ' cm, with ' + (an + 10) + '° between them', '§Sides of ' + a + ' cm and ' + c + ' cm, with ' + an + '° opposite the ' + a + ' cm side'],
      ['Use SAS: the same two sides with the same angle between them.', 'The order the sides are listed in does not matter. Doubling the sides changes the size. Changing the angle or moving it changes the shape.', b('Sides of ' + c + ' cm and ' + a + ' cm, with ' + an + '° between them')], 'Look for the same two sides and the same included angle.');
  }
  function perimeterCongruent(tier, r) {
    var x = r.int(4, 9), y = r.int(5, 12), z = r.int(6, 13); if (z >= x + y) z = x + y - 1;
    return { text: 'Triangle ' + I('ABC') + ' is congruent to triangle ' + I('PQR') + ', with the letters matching in order.<br>' + I('AB') + ' = ' + x + ' cm, ' + I('BC') + ' = ' + y + ' cm and ' + I('PR') + ' = ' + z + ' cm.<br>Work out the perimeter of triangle ' + I('PQR') + ', in cm.', kind: 'number', answer: x + y + z, unit: 'cm',
      steps: [I('PQ') + ' matches ' + I('AB') + ', so ' + I('PQ') + ' = ' + x + ' cm. ' + I('QR') + ' matches ' + I('BC') + ', so ' + I('QR') + ' = ' + y + ' cm.', I('PR') + ' = ' + z + ' cm is already given.', K(x + ' + ' + y + ' + ' + z) + ' = ' + b(x + y + z) + ' cm'], hint: function () { return 'Find the three sides of PQR. Two of them come from ABC.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Conditions and matching sides', gens: [condition, matchSide] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Is the information enough?', gens: [enough, missingAngle] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Using congruence', gens: [whichCongruent, perimeterCongruent] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
