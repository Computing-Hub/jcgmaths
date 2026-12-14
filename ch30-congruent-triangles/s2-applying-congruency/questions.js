/* Question generators for 30.2 Applying congruency. */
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
  /* ---------- fluency ---------- */
  function whichFacts(tier, r) {
    var t = r.pick([['Parallelogram ' + I('ABCD') + ' is cut along the diagonal ' + I('AC') + '.', [I('AB') + ' = ' + I('CD') + ' (opposite sides)', I('BC') + ' = ' + I('DA') + ' (opposite sides)', I('AC') + ' is in both triangles'], 'SSS', 'ABC', 'CDA'],
      ['In isosceles triangle ' + I('ABC') + ', ' + I('M') + ' is the midpoint of the base ' + I('BC') + '.', [I('AB') + ' = ' + I('AC') + ' (isosceles)', I('BM') + ' = ' + I('CM') + ' (midpoint)', I('AM') + ' is in both triangles'], 'SSS', 'ABM', 'ACM'],
      ['In isosceles triangle ' + I('ABC') + ', ' + I('AM') + ' meets the base ' + I('BC') + ' at right angles.', ['Angle ' + I('AMB') + ' = angle ' + I('AMC') + ' = 90°', I('AB') + ' = ' + I('AC') + ', and each is a hypotenuse', I('AM') + ' is in both triangles'], 'RHS', 'ABM', 'ACM'],
      ['In isosceles triangle ' + I('ABC') + ', ' + I('AM') + ' cuts the angle at ' + I('A') + ' in half.', [I('AB') + ' = ' + I('AC') + ' (isosceles)', 'Angle ' + I('BAM') + ' = angle ' + I('CAM') + ', and it lies between the sides listed', I('AM') + ' is in both triangles'], 'SAS', 'ABM', 'ACM'],
      ['Lines ' + I('AB') + ' and ' + I('CD') + ' are parallel and equal. ' + I('AD') + ' and ' + I('BC') + ' cross at ' + I('X') + '.', ['Angle ' + I('XAB') + ' = angle ' + I('XDC') + ' (alternate angles)', 'Angle ' + I('XBA') + ' = angle ' + I('XCD') + ' (alternate angles)', I('AB') + ' = ' + I('DC') + ', the side joining those angles'], 'ASA', 'ABX', 'DCX']]);
    return mcq(r, t[0] + '<br>These three facts are known about triangles ' + I(t[3]) + ' and ' + I(t[4]) + ':<br>• ' + t[1].join('<br>• ') + '<br>Which condition for congruence do they give?', '§' + t[2], ['SSS', 'SAS', 'ASA', 'RHS'].filter(function (x) { return x !== t[2]; }).map(function (x) { return '§' + x; }),
      ['Count what the facts are about: sides (S), angles (A), a right angle (R) or a hypotenuse (H).', 'Here they give ' + COND[t[2]] + '.', b(t[2])], 'Label each fact S, A, R or H.');
  }
  function consequence(tier, r) {
    var side = r.bool(), bm = r.int(3, 9), an = r.int(40, 75);
    return { text: 'In isosceles triangle ' + I('ABC') + ', ' + I('AB') + ' = ' + I('AC') + ' and ' + I('M') + ' is on ' + I('BC') + '. Triangles ' + I('ABM') + ' and ' + I('ACM') + ' are congruent.<br>' + (side ? I('BM') + ' = ' + bm + ' cm. Work out the length of ' + I('BC') + ', in cm.' : 'Angle ' + I('ABM') + ' = ' + an + '°. Work out angle ' + I('BAC') + '.'), kind: 'number', answer: side ? 2 * bm : 180 - 2 * an, unit: side ? 'cm' : '°',
      steps: side ? ['The triangles are congruent, so ' + I('CM') + ' = ' + I('BM') + ' = ' + bm + ' cm.', I('BC') + ' = ' + I('BM') + ' + ' + I('CM') + ' = ' + K(bm + ' + ' + bm), b(2 * bm) + ' cm'] : ['The triangles are congruent, so angle ' + I('ACM') + ' = angle ' + I('ABM') + ' = ' + an + '°.', 'Angles in triangle ' + I('ABC') + ' add to 180°: ' + K('180 − ' + an + ' − ' + an), b(180 - 2 * an) + '°'], hint: function () { return 'Matching parts of congruent triangles are equal.'; } };
  }
  /* ---------- reasoning ---------- */
  function thirdFact(tier, r) {
    var t = r.pick([['SAS', I('AB') + ' = ' + I('PQ') + ' and angle ' + I('B') + ' = angle ' + I('Q'), I('BC') + ' = ' + I('QR'), [I('AC') + ' = ' + I('PR'), 'Angle ' + I('A') + ' = angle ' + I('P'), 'Angle ' + I('C') + ' = angle ' + I('R')], 'The angle must be between the two sides. Angle ' + I('B') + ' is between ' + I('AB') + ' and ' + I('BC') + '.'],
      ['ASA', 'Angle ' + I('A') + ' = angle ' + I('P') + ' and ' + I('AB') + ' = ' + I('PQ'), 'Angle ' + I('B') + ' = angle ' + I('Q'), [I('BC') + ' = ' + I('QR'), I('AC') + ' = ' + I('PR'), 'The perimeters are equal'], I('AB') + ' joins ' + I('A') + ' and ' + I('B') + ', so the second angle must be at ' + I('B') + '.'],
      ['RHS', 'Angle ' + I('B') + ' = angle ' + I('Q') + ' = 90° and ' + I('AC') + ' = ' + I('PR'), I('AB') + ' = ' + I('PQ'), ['Angle ' + I('A') + ' = angle ' + I('P'), 'Angle ' + I('C') + ' = angle ' + I('R'), I('AC') + ' = ' + I('QR')], I('AC') + ' and ' + I('PR') + ' are the hypotenuses, so one more pair of matching sides is needed.'],
      ['SSS', I('AB') + ' = ' + I('PQ') + ' and ' + I('BC') + ' = ' + I('QR'), I('AC') + ' = ' + I('PR'), ['Angle ' + I('A') + ' = angle ' + I('P'), 'Angle ' + I('B') + ' = angle ' + I('Q'), 'Angle ' + I('C') + ' = angle ' + I('R')], 'SSS uses no angles, so the third pair of sides is needed.']]);
    return mcq(r, 'In triangles ' + I('ABC') + ' and ' + I('PQR') + ', ' + t[1] + '.<br>Which extra fact would prove the triangles congruent by ' + t[0] + '?', '§' + t[2], t[3].map(function (x) { return '§' + x; }),
      [t[0] + ' needs ' + COND[t[0]] + '.', t[4], b(t[2])], 'What does each letter of ' + t[0] + ' stand for?');
  }
  function isoscelesAngles(tier, r) {
    var a = 2 * r.int(10, 60), v = (180 - a) / 2;
    return { text: 'Triangle ' + I('ABC') + ' is isosceles with ' + I('AB') + ' = ' + I('AC') + '. Angle ' + I('BAC') + ' = ' + a + '°.<br>The line from ' + I('A') + ' to the midpoint of ' + I('BC') + ' splits it into two congruent triangles. Work out angle ' + I('ABC') + '.', kind: 'number', answer: v, unit: '°',
      steps: ['The two halves are congruent, so angle ' + I('ABC') + ' = angle ' + I('ACB') + '.', 'The two equal angles share what is left: ' + K('(180 − ' + a + ') ÷ 2'), b(v) + '°'], hint: function (given) { return given === 180 - a ? 'That is the two base angles together. Halve it.' : 'The base angles are equal.'; } };
  }
  /* ---------- problem solving ---------- */
  function parallelogramAngle(tier, r) {
    var p = r.int(25, 55), q = r.int(25, 55), v = 180 - p - q;
    return { text: I('ABCD') + ' is a parallelogram. The diagonal ' + I('AC') + ' splits it into congruent triangles ' + I('ABC') + ' and ' + I('CDA') + '.<br>Angle ' + I('BAC') + ' = ' + p + '° and angle ' + I('BCA') + ' = ' + q + '°. Work out angle ' + I('ADC') + '.', kind: 'number', answer: v, unit: '°',
      steps: ['In triangle ' + I('ABC') + ': angle ' + I('ABC') + ' = ' + K('180 − ' + p + ' − ' + q + ' = ' + v) + '°', 'In the congruent triangle ' + I('CDA') + ', ' + I('D') + ' matches ' + I('B') + '.', 'Angle ' + I('ADC') + ' = ' + b(v) + '°'], hint: function () { return 'Find angle ABC first. Which angle of triangle CDA matches it?'; } };
  }
  function kite(tier, r) {
    var t = r.int(95, 125), u = r.int(50, 100), v = 360 - 2 * t - u; if (v < 20) return kite(tier, r);
    return { text: I('ABCD') + ' is a kite with ' + I('AB') + ' = ' + I('AD') + ' and ' + I('CB') + ' = ' + I('CD') + '. The diagonal ' + I('AC') + ' splits it into two congruent triangles.<br>Angle ' + I('ABC') + ' = ' + t + '° and angle ' + I('BAD') + ' = ' + u + '°. Work out angle ' + I('BCD') + '.', kind: 'number', answer: v, unit: '°',
      steps: ['Triangles ' + I('ABC') + ' and ' + I('ADC') + ' are congruent, so angle ' + I('ADC') + ' = angle ' + I('ABC') + ' = ' + t + '°.', 'Angles in a quadrilateral add to 360°: ' + K('360 − ' + t + ' − ' + t + ' − ' + u), b(v) + '°'], hint: function () { return 'Angle ADC equals angle ABC. Then use the angle sum of a quadrilateral.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Name the condition', gens: [whichFacts, consequence] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Complete the argument', gens: [thirdFact, isoscelesAngles] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Angles in shapes', gens: [parallelogramAngle, kite] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
