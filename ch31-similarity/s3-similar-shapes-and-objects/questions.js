/* Question generators for 31.3 Similar shapes and objects. */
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
  /* ---------- fluency ---------- */
  function similarRect(tier, r) {
    var k = r.pick([2, 3, 1.5, 2.5]), a = k % 1 ? 2 * r.int(1, 4) : r.int(2, 6), c = a + (k % 1 ? 2 * r.int(1, 3) : r.int(1, 5));
    return { text: 'Two rectangles are similar. The smaller is ' + a + ' cm wide and ' + c + ' cm long. The larger is ' + a * k + ' cm wide.<br>How long is the larger rectangle, in cm?', kind: 'number', answer: c * k, unit: 'cm',
      steps: ['Scale factor from the widths: ' + K(a * k + ' ÷ ' + a + ' = ' + k), K(c + ' × ' + k) + ' = ' + b(c * k) + ' cm'], hint: function (given) { return given === c + a * k - a ? 'Multiply by the scale factor. Do not add the difference.' : 'Find the scale factor from the two widths.'; } };
  }
  function ratioOrModel(tier, r) {
    if (tier === 'H') { var k = r.int(2, 9), vol = r.bool();
      return { text: 'Two similar ' + (vol ? 'solids' : 'shapes') + ' have lengths in the ratio 1 : ' + k + '.<br>Their ' + (vol ? 'volumes' : 'areas') + ' are in the ratio 1 : ' + I('n') + '. Find ' + I('n') + '.', kind: 'number', answer: vol ? k * k * k : k * k,
        steps: [vol ? 'Volume has three dimensions, so the scale factor is used three times.' : 'Area has two dimensions, so the scale factor is used twice.', K(vol ? k + ' × ' + k + ' × ' + k : k + ' × ' + k), I('n') + ' = ' + b(vol ? k * k * k : k * k)], hint: function (given) { return given === k ? 'That is the ratio of the lengths.' : (vol ? 'Cube' : 'Square') + ' the length scale factor.'; } }; }
    var n = r.pick([10, 20, 25, 50, 100]), m = r.int(3, 12);
    return { text: 'A model is made to a scale of 1 : ' + n + '. A length on the model is ' + m + ' cm.<br>What is the real length, in cm?', kind: 'number', answer: m * n, unit: 'cm',
      steps: ['The model and the real object are similar, with scale factor ' + n + '.', K(m + ' × ' + n) + ' = ' + b(f(m * n)) + ' cm'], hint: function () { return 'Every real length is ' + n + ' times the model length.'; } };
  }
  /* ---------- reasoning ---------- */
  function areaEnlarged(tier, r) {
    var a = r.int(2, 5), c = r.int(3, 7), k = r.int(2, 4), v = k * k * a * c;
    return { text: 'A rectangle measures ' + a + ' cm by ' + c + ' cm. It is enlarged with scale factor ' + k + '.<br>Work out the area of the image, in cm².', kind: 'number', answer: v, unit: 'cm²',
      steps: ['The image measures ' + K(a + ' × ' + k + ' = ' + a * k) + ' cm by ' + K(c + ' × ' + k + ' = ' + c * k) + ' cm.', 'Area: ' + K(a * k + ' × ' + c * k) + ' = ' + b(v) + ' cm²', 'Notice that this is ' + k * k + ' times the original area of ' + a * c + ' cm². Areas are multiplied by the scale factor squared.'].slice(0, 2).concat([b(v) + ' cm². This is ' + k * k + ' times the original area of ' + a * c + ' cm²: areas are multiplied by the scale factor squared.']), hint: function (given) { return given === k * a * c ? 'Both the width and the length are multiplied by ' + k + ', so the area is multiplied by ' + k * k + '.' : 'Find the new width and length first.'; } };
  }
  function volumeEnlarged(tier, r) {
    var a = r.int(1, 3), c = r.int(2, 4), e = r.int(2, 5), k = r.int(2, 3), v = k * k * k * a * c * e;
    return { text: 'A cuboid measures ' + a + ' cm by ' + c + ' cm by ' + e + ' cm. It is enlarged with scale factor ' + k + '.<br>Work out the volume of the enlarged cuboid, in cm³.', kind: 'number', answer: v, unit: 'cm³',
      steps: ['The enlarged cuboid measures ' + a * k + ' cm by ' + c * k + ' cm by ' + e * k + ' cm.', 'Volume: ' + K(a * k + ' × ' + c * k + ' × ' + e * k), b(f(v)) + ' cm³. This is ' + k * k * k + ' times the original volume of ' + a * c * e + ' cm³: volumes are multiplied by the scale factor cubed.'], hint: function (given) { return given === k * a * c * e ? 'All three dimensions are multiplied by ' + k + ', so the volume is multiplied by ' + k * k * k + '.' : 'Find the three new dimensions first.'; } };
  }
  /* ---------- problem solving ---------- */
  function fromAreas(tier, r) {
    if (tier === 'H') { var k = r.int(2, 5), A = r.pick([3, 4, 5, 6, 8, 10]), L = r.int(2, 9);
      return { text: 'Two similar shapes have areas of ' + A + ' cm² and ' + A * k * k + ' cm². A side of the smaller shape is ' + L + ' cm long.<br>How long is the matching side of the larger shape, in cm?', kind: 'number', answer: L * k, unit: 'cm',
        steps: ['Area scale factor: ' + K(A * k * k + ' ÷ ' + A + ' = ' + k * k), 'Length scale factor is its square root: ' + K('√' + k * k + ' = ' + k), K(L + ' × ' + k) + ' = ' + b(L * k) + ' cm'], hint: function (given) { return given === L * k * k ? 'That uses the area scale factor. Lengths use its square root.' : 'Find the area scale factor, then take its square root.'; } }; }
    var a = r.int(2, 4), c = a + r.int(1, 3), k2 = r.int(2, 4), dd = r.int(1, 3);
    return mcq(r, 'Which of these rectangles is similar to a rectangle that measures ' + a + ' cm by ' + c + ' cm?', '§' + a * k2 + ' cm by ' + c * k2 + ' cm', ['§' + (a + dd) + ' cm by ' + (c + dd) + ' cm', '§' + a * k2 + ' cm by ' + c + ' cm', '§' + a * k2 + ' cm by ' + (c * k2 + 1) + ' cm'],
      ['In similar shapes both lengths are multiplied by the same scale factor.', K(a + ' × ' + k2 + ' = ' + a * k2) + ' and ' + K(c + ' × ' + k2 + ' = ' + c * k2) + ', so the scale factor is ' + k2 + ' for both sides.', b(a * k2 + ' cm by ' + c * k2 + ' cm')], 'Divide the matching sides. Is the answer the same both times?');
  }
  function fromVolumes(tier, r) {
    if (tier === 'H') { var k = r.int(2, 4), V = r.pick([2, 3, 5, 10]), S = r.pick([6, 10, 12, 20, 25]);
      return { text: 'Two similar solids have volumes of ' + V + ' cm³ and ' + V * k * k * k + ' cm³. The surface area of the smaller solid is ' + S + ' cm².<br>Work out the surface area of the larger solid, in cm².', kind: 'number', answer: S * k * k, unit: 'cm²',
        steps: ['Volume scale factor: ' + K(V * k * k * k + ' ÷ ' + V + ' = ' + k * k * k) + '. Length scale factor is its cube root: ' + K('∛' + k * k * k + ' = ' + k), 'Area scale factor: ' + K(k + '² = ' + k * k), K(S + ' × ' + k * k) + ' = ' + b(S * k * k) + ' cm²'], hint: function (given) { return given === S * k * k * k ? 'That uses the volume scale factor. Areas use the length scale factor squared.' : 'Go from volume to length (cube root), then to area (square).'; } }; }
    var k3 = r.int(2, 6), t = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10]]);
    return { text: 'A triangle has sides of ' + t.join(' cm, ') + ' cm. A similar triangle has a shortest side of ' + t[0] * k3 + ' cm.<br>Work out the perimeter of the similar triangle, in cm.', kind: 'number', answer: (t[0] + t[1] + t[2]) * k3, unit: 'cm',
      steps: ['Scale factor: ' + K(t[0] * k3 + ' ÷ ' + t[0] + ' = ' + k3), 'The original perimeter is ' + K(t.join(' + ') + ' = ' + (t[0] + t[1] + t[2])) + ' cm. Perimeter is a length, so multiply by ' + k3 + '.', b((t[0] + t[1] + t[2]) * k3) + ' cm'], hint: function () { return 'Find the scale factor, then scale every side.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Matching lengths', gens: [similarRect, ratioOrModel] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What happens to area and volume', gens: [areaEnlarged, volumeEnlarged] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Working between scale factors', gens: [fromAreas, fromVolumes] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
