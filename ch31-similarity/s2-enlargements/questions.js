/* Question generators for 31.2 Enlargements. */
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
  function pt(x, y) { return '(' + f(x) + ', ' + f(y) + ')'; }
  function sfT(k) { return k === 0.5 ? fr(1, 2) : k === 1 / 3 ? fr(1, 3) : f(k); }
  /* ---------- fluency ---------- */
  function enlargeLength(tier, r) {
    var k = r.pick([2, 3, 4, 5, 0.5, 1 / 3, 1.5]), L = k === 0.5 || k === 1.5 ? 2 * r.int(2, 9) : k === 1 / 3 ? 3 * r.int(2, 8) : r.int(3, 12), v = Math.round(L * k);
    return { text: 'A shape is enlarged with scale factor ' + sfT(k) + '. One side of the shape is ' + L + ' cm long.<br>How long is the matching side of the image, in cm?', kind: 'number', answer: v, unit: 'cm',
      steps: ['Every length is multiplied by the scale factor.', K(L + ' × ' + sfT(k)) + ' = ' + b(v) + ' cm' + (k < 1 ? '. A scale factor between 0 and 1 makes the shape smaller.' : '')], hint: function () { return 'Multiply the length by the scale factor.'; } };
  }
  function findSF(tier, r) {
    var k = r.pick([2, 3, 4, 5, 1.5, 2.5, 0.5]), a = k % 1 ? 2 * r.int(2, 8) : r.int(2, 9);
    return { text: 'A side of a shape is ' + a + ' cm long. After an enlargement, the matching side is ' + a * k + ' cm long.<br>What is the scale factor? Give a decimal if it is not a whole number.', kind: 'number', answer: k,
      steps: ['Scale factor = image length ÷ original length.', K(a * k + ' ÷ ' + a), b(k)], hint: function (given) { return k === 0.5 && given === 2 ? 'The image is smaller, so the scale factor is less than 1.' : 'Divide the new length by the old length.'; } };
  }
  /* ---------- reasoning ---------- */
  function imagePoint(tier, r) {
    var H = tier === 'H', k = r.pick(H ? [2, 3, -1, -2] : [2, 3]), cx = H && r.bool() ? r.int(1, 3) : 0, cy = cx ? r.int(1, 3) : 0, x = cx + r.nz(-3, 3), y = cy + r.nz(-3, 3), ix = cx + k * (x - cx), iy = cy + k * (y - cy);
    return mcq(r, 'The point ' + pt(x, y) + ' is enlarged with scale factor ' + f(k) + ', centre ' + pt(cx, cy) + '.<br>What are the coordinates of its image?', pt(ix, iy), [pt(x + k, y + k), pt(k * x, k * y), pt(ix, y), pt(x, iy), pt(-ix, -iy), pt(ix + 1, iy - 1)].filter(function (p) { return p !== pt(ix, iy); }),
      ['From the centre to the point is ' + f(x - cx) + ' across and ' + f(y - cy) + ' up.', 'Multiply both by ' + f(k) + ': ' + f(k * (x - cx)) + ' across and ' + f(k * (y - cy)) + ' up' + (k < 0 ? '. The negative scale factor puts the image on the opposite side of the centre.' : '.'), 'Measure that from the centre ' + pt(cx, cy) + ': ' + b(pt(ix, iy))], 'Count from the centre to the point, then multiply those distances.');
  }
  function effect(tier, r) {
    var H = tier === 'H', t = r.pick((H ? [[-1, 'The same size, on the opposite side of the centre, upside down'], [-2, 'Larger, on the opposite side of the centre, upside down']] : []).concat([[3, 'Larger, and further from the centre'], [0.5, 'Smaller, and closer to the centre'], [1, 'Exactly the same size, in the same place'], [1 / 3, 'Smaller, and closer to the centre'], [2, 'Larger, and further from the centre']]));
    var all = ['Larger, and further from the centre', 'Smaller, and closer to the centre', 'Exactly the same size, in the same place', 'The same size, on the opposite side of the centre, upside down', 'Larger, on the opposite side of the centre, upside down'];
    return mcq(r, 'A shape is enlarged with scale factor ' + sfT(t[0]) + ' from a centre outside the shape. How does the image compare with the original?', '§' + t[1], r.shuffle(all.filter(function (x) { return x !== t[1]; })).map(function (x) { return '§' + x; }),
      ['Every distance from the centre is multiplied by ' + sfT(t[0]) + '.', t[0] > 1 ? 'A scale factor greater than 1 makes lengths and distances from the centre bigger.' : t[0] === 1 ? 'Multiplying by 1 changes nothing.' : t[0] > 0 ? 'A scale factor between 0 and 1 makes lengths and distances from the centre smaller. It is still called an enlargement.' : 'A negative scale factor sends each point through the centre to the other side, which turns the shape upside down.', b(t[1])], 'What does multiplying a distance by ' + (t[0] === 0.5 ? 'a half' : t[0] === 1 / 3 ? 'a third' : f(t[0])) + ' do to it?');
  }
  /* ---------- problem solving ---------- */
  function perimeterScale(tier, r) {
    var k = r.pick([2, 3, 4, 0.5, 1.5]), P = k % 1 ? 2 * r.int(5, 20) : r.int(10, 40);
    return { text: 'A shape has a perimeter of ' + P + ' cm. It is enlarged with scale factor ' + sfT(k) + '.<br>What is the perimeter of the image, in cm?', kind: 'number', answer: P * k, unit: 'cm',
      steps: ['Every side is multiplied by ' + sfT(k) + ', so the perimeter is too.', K(P + ' × ' + sfT(k)) + ' = ' + b(P * k) + ' cm'], hint: function () { return 'The perimeter is a length, so it scales like any other length.'; } };
  }
  function backwards(tier, r) {
    var k = r.pick([2, 3, 4, 5, 0.5]), o = r.int(3, 12), img = k === 0.5 ? o : o * k, v = k === 0.5 ? 2 * o : o;
    return { text: 'After an enlargement with scale factor ' + sfT(k) + ', a side of the image is ' + img + ' cm long.<br>How long was that side on the original shape, in cm?', kind: 'number', answer: v, unit: 'cm',
      steps: ['original × scale factor = image, so original = image ÷ scale factor.', K(img + ' ÷ ' + sfT(k)), b(v) + ' cm'], hint: function (given) { return Math.abs(given - img * k) < 1e-9 ? 'You have enlarged the image again. Work backwards by dividing.' : 'Undo the multiplication.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Lengths and scale factors', gens: [enlargeLength, findSF] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Centres and effects', gens: [imagePoint, effect] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Perimeters and working backwards', gens: [perimeterScale, backwards] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
