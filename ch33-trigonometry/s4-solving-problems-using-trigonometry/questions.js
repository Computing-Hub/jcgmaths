/* Question generators for 33.4 Solving problems using trigonometry. */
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
  /* ---------- fluency ---------- */
  function elevationHeight(tier, r) {
    var dd, e, v; do { dd = r.int(10, 80); e = r.int(15, 65); v = dd * tand(e); } while (near(v, 1));
    var q = num1(v, 'm', ['The height is opposite the angle and the ground distance is adjacent, so use tan.', K('height = ' + dd + ' × tan ' + e + '° = ' + v.toFixed(3) + '…'), b(one(v)) + ' m (1 d.p.)'], 'Sketch a right-angled triangle. Which sides are involved?');
    q.text = 'From a point on level ground ' + dd + ' m from the base of a tree, the angle of elevation of the top of the tree is ' + e + '°.<br>How tall is the tree, in metres to 1 decimal place?'; return q;
  }
  function ladderAngle(tier, r) {
    var L, dd, v; do { L = r.int(4, 12); dd = r.int(1, L - 2); v = Math.acos(dd / L) / DEG; } while (near(v, 1) || v < 45);
    var q = num1(v, '°', ['The ladder is the hypotenuse and the distance along the ground is adjacent to the angle, so use cos.', K('cos ' + I('x') + ' = ' + fr(dd, L)) + ', so ' + K(I('x') + ' = cos⁻¹(' + dd + ' ÷ ' + L + ') = ' + v.toFixed(3) + '…'), b(one(v)) + '° (1 d.p.)'], 'Adjacent and hypotenuse are known.');
    q.text = 'A ladder ' + L + ' m long leans against a wall with its foot ' + dd + ' m from the wall.<br>What angle does the ladder make with the ground, in degrees to 1 decimal place?'; return q;
  }
  /* ---------- reasoning ---------- */
  function shipNorth(tier, r) {
    var dd, th, north = r.bool(), v; do { dd = r.int(8, 50); th = r.int(15, 75); v = north ? dd * cosd(th) : dd * sind(th); } while (near(v, 1));
    var q = num1(v, 'km', ['The bearing is measured from north, so the ' + th + '° angle is between the north line and the path. The path is the hypotenuse.', (north ? 'The distance north is adjacent to the angle: ' + K(dd + ' × cos ' + th + '°') : 'The distance east is opposite the angle: ' + K(dd + ' × sin ' + th + '°')) + ' ' + K('= ' + v.toFixed(3) + '…'), b(one(v)) + ' km (1 d.p.)'], 'Draw the north line at the start. The bearing is the angle between it and the path.');
    q.text = 'A ship sails ' + dd + ' km on a bearing of 0' + th + '°.<br>How far ' + (north ? 'north' : 'east') + ' of its starting point is it, in km to 1 decimal place?'; return q;
  }
  function depression(tier, r) {
    var h, a, v; do { h = r.int(20, 90); a = r.int(12, 60); v = h / tand(a); } while (near(v, 1));
    var q = num1(v, 'm', ['An angle of depression is measured down from the horizontal. It equals the angle of elevation from the boat, by alternate angles.', 'The cliff height is opposite that angle and the distance is adjacent: ' + K('tan ' + a + '° = ' + fr(h, I('d'))) + ', so ' + K(I('d') + ' = ' + h + ' ÷ tan ' + a + '° = ' + v.toFixed(3) + '…'), b(one(v)) + ' m (1 d.p.)'], 'The angle of depression is not inside the triangle, but an equal angle is.');
    q.text = 'From the top of a cliff ' + h + ' m high, the angle of depression of a boat at sea is ' + a + '°.<br>How far is the boat from the foot of the cliff, in metres to 1 decimal place?'; return q;
  }
  /* ---------- problem solving ---------- */
  function isoscelesBase(tier, r) {
    var s, be, v; do { s = r.int(5, 20); be = r.int(25, 75); v = 2 * s * cosd(be); } while (near(v, 1));
    var q = num1(v, 'cm', ['Draw the height from the top. It splits the isosceles triangle into two right-angled triangles, each with hypotenuse ' + s + ' cm.', 'Half the base is adjacent to the ' + be + '° angle: ' + K(s + ' × cos ' + be + '° = ' + (s * cosd(be)).toFixed(3) + '…'), 'Double it: ' + b(one(v)) + ' cm (1 d.p.)'], 'Split the triangle down the middle to make right-angled triangles.');
    q.text = 'An isosceles triangle has two equal sides of ' + s + ' cm, and each base angle is ' + be + '°.<br>Work out the length of the base, in cm to 1 decimal place.'; return q;
  }
  function roofPitch(tier, r) {
    var rise, w, v; do { rise = r.int(2, 6); w = 2 * r.int(3, 8); v = Math.atan(rise / (w / 2)) / DEG; } while (near(v, 1));
    var q = num1(v, '°', ['The ridge is above the middle of the house, so each sloping side covers a horizontal distance of ' + K(w + ' ÷ 2 = ' + w / 2) + ' m.', 'The rise is opposite the angle and ' + w / 2 + ' m is adjacent: ' + K(I('x') + ' = tan⁻¹(' + rise + ' ÷ ' + w / 2 + ') = ' + v.toFixed(3) + '…'), b(one(v)) + '° (1 d.p.)'], 'Use half the width of the house.');
    q.text = 'A house is ' + w + ' m wide. Its symmetrical roof rises ' + rise + ' m from the top of the walls to the ridge.<br>What angle does each side of the roof make with the horizontal, in degrees to 1 decimal place?'; return q;
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Heights and ladders', gens: [elevationHeight, ladderAngle] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Bearings and depression', gens: [shipNorth, depression] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Make your own triangle', gens: [isoscelesBase, roofPitch] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
