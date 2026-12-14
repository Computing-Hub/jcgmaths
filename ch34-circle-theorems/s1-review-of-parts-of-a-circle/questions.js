/* Question generators for 34.1 Review of parts of a circle. */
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
  var PARTS = {
    radius: [function () { return ln(O, cp(30), HOT) + dotO(); }, 'a straight line from the centre to the circumference'],
    diameter: [function () { return ln(cp(200), cp(20), HOT) + dotO(-2, -8); }, 'a straight line across the circle through the centre'],
    chord: [function () { return ln(cp(165), cp(45), HOT) + dotO(); }, 'a straight line joining two points on the circumference, not through the centre'],
    tangent: [function () { var T = cp(60), u = unit(Math.sin(60 * DEG), Math.cos(60 * DEG), 62); return ln([T[0] - u[0], T[1] - u[1]], [T[0] + u[0], T[1] + u[1]], HOT) + dotO(); }, 'a straight line that touches the circle at exactly one point'],
    arc: [function () { return path(arc(150, 40), HOT) + dotO(); }, 'part of the circumference'],
    sector: [function () { return path('M' + xy(O) + 'L' + xy(cp(105)) + arc(105, 25).replace(/^M[^A]+/, '') + 'Z', 'fill:#f6cf6b;stroke:#d2472a;stroke-width:2.5;stroke-linejoin:round') + dotO(-10, 12); }, 'the region between two radii and an arc, like a slice of pizza'],
    segment: [function () { return path(arc(150, 30) + 'Z', 'fill:#f6cf6b;stroke:#d2472a;stroke-width:2.5;stroke-linejoin:round') + dotO(); }, 'the region between a chord and an arc']
  }, NAMES7 = Object.keys(PARTS);
  /* ---------- fluency ---------- */
  function partName(tier, r) {
    var p = r.pick(NAMES7);
    return mcq(r, 'What is the name of the part of the circle shown in red?' + cfig(PARTS[p][0]()), '§' + p.replace(/^./, function (m) { return m.toUpperCase(); }), r.shuffle(NAMES7.filter(function (x) { return x !== p; })).map(function (x) { return '§' + x.replace(/^./, function (m) { return m.toUpperCase(); }); }),
      ['The red part is ' + PARTS[p][1] + '.', 'That is a ' + b(p) + '.'], 'Is it a line or a region? Does it pass through the centre?');
  }
  function radiusDiameter(tier, r) {
    var toD = r.bool(), rad = r.int(2, 25) + (r.bool() ? 0.5 : 0);
    return { text: toD ? 'A circle has a radius of ' + rad + ' cm. What is its diameter, in cm?' : 'A circle has a diameter of ' + 2 * rad + ' cm. What is its radius, in cm?', kind: 'number', answer: toD ? 2 * rad : rad, unit: 'cm',
      steps: ['The diameter is twice the radius.', toD ? K(rad + ' × 2') + ' = ' + b(2 * rad) + ' cm' : K(2 * rad + ' ÷ 2') + ' = ' + b(rad) + ' cm'], hint: function () { return 'A diameter is two radii end to end.'; } };
  }
  /* ---------- reasoning ---------- */
  function isoRadii(tier, r) {
    var a = 2 * r.int(20, 70), v = (180 - a) / 2, A = cp(270 - a / 2), B = cp(270 + a / 2);
    return { text: I('O') + ' is the centre of the circle. Work out the size of angle ' + I('x') + '.' + cfig(poly([O, A, B]) + dotO(0, -8) + nm(A, 'A') + nm(B, 'B') + ang(O, A, B, a + '°', 20) + ang(A, O, B, XI, 26)), kind: 'number', answer: v, unit: '°',
      steps: [I('OA') + ' and ' + I('OB') + ' are both radii, so triangle ' + I('OAB') + ' is isosceles.', 'The two base angles are equal: ' + K('(180 − ' + a + ') ÷ 2'), I('x') + ' = ' + b(v) + '°'], hint: function () { return 'Two of the sides are radii. What kind of triangle is it?'; } };
  }
  function tangentRadius(tier, r) {
    var a = r.int(25, 55), T = cp(270), P = [CX + CR * Math.tan(a * DEG), CY + CR];
    return { text: 'The line through ' + I('T') + ' and ' + I('P') + ' is a tangent to the circle, and ' + I('O') + ' is the centre. Work out the size of angle ' + I('x') + '.' + cfig(ln([14, CY + CR], [P[0] + 16, CY + CR]) + ln(O, T) + ln(O, P) + dotO(-9, -4) + nm(T, 'T', O, 13) + nm(P, 'P', [P[0], P[1] - 10], 13) + ang(O, T, P, a + '°', 24) + ang(P, O, T, XI, 30), Math.max(200, P[0] + 30), 200), kind: 'number', answer: 90 - a, unit: '°',
      steps: ['A tangent meets a radius at 90°, so angle ' + I('OTP') + ' = 90°.', 'Angles in triangle ' + I('OTP') + ': ' + K('180 − 90 − ' + a), I('x') + ' = ' + b(90 - a) + '°'], hint: function () { return 'What angle does a tangent make with the radius at the point where it touches?'; } };
  }
  /* ---------- problem solving ---------- */
  function chordDistance(tier, r) {
    var t = r.pick(TRIPLES.filter(function (x) { return x[2] <= 29; })), sw = r.bool(), dd = sw ? t[1] : t[0], half = sw ? t[0] : t[1], findChord = r.bool();
    return { text: 'A circle has radius ' + t[2] + ' cm. A chord is ' + (findChord ? dd + ' cm from the centre, measured at right angles to the chord.<br>How long is the chord, in cm?' : 2 * half + ' cm long.<br>How far is the chord from the centre of the circle, in cm?'), kind: 'number', answer: findChord ? 2 * half : dd, unit: 'cm',
      steps: ['The perpendicular from the centre to a chord cuts the chord in half. With a radius drawn to the end of the chord, this makes a right-angled triangle whose hypotenuse is the radius, ' + t[2] + ' cm.', findChord ? 'Half the chord: ' + K('√(' + t[2] + '² − ' + dd + '²) = ' + half) + ' cm' : 'Half the chord is ' + half + ' cm. Distance: ' + K('√(' + t[2] + '² − ' + half + '²) = ' + dd) + ' cm', findChord ? 'Whole chord: ' + K('2 × ' + half) + ' = ' + b(2 * half) + ' cm' : 'The distance is ' + b(dd) + ' cm.'], hint: function (given) { return findChord && given === half ? 'That is half the chord. Double it.' : 'Draw the radius to one end of the chord to make a right-angled triangle.'; } };
  }
  function definition(tier, r) {
    var p = r.pick(NAMES7);
    return mcq(r, 'Which word describes ' + PARTS[p][1] + '?', '§' + p.replace(/^./, function (m) { return m.toUpperCase(); }), r.shuffle(NAMES7.filter(function (x) { return x !== p; })).map(function (x) { return '§' + x.replace(/^./, function (m) { return m.toUpperCase(); }); }),
      ['Lines: radius, diameter, chord, tangent. Curves: arc. Regions: sector, segment.', b(p.replace(/^./, function (m) { return m.toUpperCase(); })) + ': ' + PARTS[p][1] + '.'], 'Is it a line, a curve or a region?');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Name the parts', gens: [partName, radiusDiameter] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Radii and tangents', gens: [isoRadii, tangentRadius] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Chords', gens: [chordDistance, definition] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
