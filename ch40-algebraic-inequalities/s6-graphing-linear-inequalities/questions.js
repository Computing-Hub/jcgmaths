/* Question generators for 40.6 Graphing linear inequalities. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }

  var K = Q.calc;
  function I(s) { return '<i>' + s + '</i>'; }
  var SYM = { lt: '&lt;', le: '≤', gt: '&gt;', ge: '≥' }, FLIP = { lt: 'gt', le: 'ge', gt: 'lt', ge: 'le' }, TOG = { lt: 'le', le: 'lt', gt: 'ge', ge: 'gt' }, OPS = ['lt', 'le', 'gt', 'ge'];
  function holds(op, a, c) { return op === 'lt' ? a < c : op === 'le' ? a <= c : op === 'gt' ? a > c : a >= c; }
  function iq(left, op, right) { return left + ' ' + SYM[op] + ' ' + right; }       // plain text; letters are italicised later
  function others(op) { return OPS.filter(function (o) { return o !== op; }); }
  function range(a, c) { var out = [], i; for (i = a; i <= c; i++) out.push(i); return out; }
  function lst(arr) { return arr.map(function (v) { return f(v); }).join(', '); }
  // a number line for question text. s = { a, closed, dir } for a ray, or { a, closed, b, bclosed } for a segment
  function nl(lo, hi, s) {
    var W = 320, pad = 24, u = (W - 2 * pad) / (hi - lo), y = 24, o = '', i, col = '#0f766e';
    function X(v) { return +(pad + (v - lo) * u).toFixed(1); }
    o += '<path d="M6 ' + y + 'H' + (W - 6) + '" style="stroke:#1d2733;stroke-width:1.6;fill:none"/>';
    for (i = lo; i <= hi; i++) o += '<path d="M' + X(i) + ' ' + (y - 5) + 'V' + (y + 5) + '" style="stroke:#1d2733;stroke-width:1.2;fill:none"/><text x="' + X(i) + '" y="' + (y + 20) + '" style="font:10px ui-monospace,monospace;fill:#55606d;text-anchor:middle">' + f(i) + '</text>';
    if (s.b === undefined) { var end = s.dir > 0 ? W - 12 : 12; o += '<path d="M' + X(s.a) + ' ' + y + 'H' + end + '" style="stroke:' + col + ';stroke-width:4;fill:none"/><path d="M' + (end + s.dir * 8) + ' ' + y + 'l' + (-s.dir * 11) + ' -7v14z" style="fill:' + col + '"/>'; }
    else { o += '<path d="M' + X(s.a) + ' ' + y + 'H' + X(s.b) + '" style="stroke:' + col + ';stroke-width:4;fill:none"/><circle cx="' + X(s.b) + '" cy="' + y + '" r="5.5" style="fill:' + (s.bclosed ? col : '#fff') + ';stroke:' + col + ';stroke-width:2.4"/>'; }
    o += '<circle cx="' + X(s.a) + '" cy="' + y + '" r="5.5" style="fill:' + (s.closed ? col : '#fff') + ';stroke:' + col + ';stroke-width:2.4"/>';
    return '<svg viewBox="0 0 ' + W + ' 50" style="display:block;width:100%;max-width:21rem;margin:.5rem auto" role="img" aria-label="A number line">' + o + '</svg>';
  }
  function rhs(m, c) { var mx = m === 0 ? '' : (m === 1 ? '' : m === -1 ? '−' : f(m)) + 'x'; return mx ? mx + (c > 0 ? ' + ' + c : c < 0 ? ' − ' + (-c) : '') : f(c); }
  function yq(op, m, c) { return 'y ' + SYM[op] + ' ' + rhs(m, c); }
  function strict(op) { return op === 'lt' || op === 'gt'; }
  function above(op) { return op === 'gt' || op === 'ge'; }
  function pt(x, y) { return '(' + f(x) + ', ' + f(y) + ')'; }
  // half-planes are { a, b, c, strict } meaning ax + by ≤ c
  function hy(op, m, c) { return above(op) ? { a: m, b: -1, c: -c, strict: strict(op) } : { a: -m, b: 1, c: c, strict: strict(op) }; }
  function hx(op, k) { return above(op) ? { a: -1, b: 0, c: -k, strict: strict(op) } : { a: 1, b: 0, c: k, strict: strict(op) }; }
  function hyy(op, k) { return above(op) ? { a: 0, b: -1, c: -k, strict: strict(op) } : { a: 0, b: 1, c: k, strict: strict(op) }; }
  function clip(poly, h) {
    var out = [], i, P, Qp, dp, dq, t;
    for (i = 0; i < poly.length; i++) { P = poly[i]; Qp = poly[(i + 1) % poly.length]; dp = h.a * P[0] + h.b * P[1] - h.c; dq = h.a * Qp[0] + h.b * Qp[1] - h.c;
      if (dp <= 0) out.push(P); if ((dp < 0 && dq > 0) || (dp > 0 && dq < 0)) { t = dp / (dp - dq); out.push([P[0] + t * (Qp[0] - P[0]), P[1] + t * (Qp[1] - P[1])]); } }
    return out;
  }
  // a coordinate grid from lo to hi with the region that satisfies every half-plane shaded; strict boundaries are dashed
  function region(hs, lo, hi, dots) {
    var u = hi - lo > 10 ? 15 : hi - lo > 7 ? 19 : 24, pad = 16, S = (hi - lo) * u + 2 * pad, o = '', i, poly = [[lo, lo], [hi, lo], [hi, hi], [lo, hi]];
    function X(x) { return +(pad + (x - lo) * u).toFixed(1); } function Y(y) { return +(pad + (hi - y) * u).toFixed(1); }
    hs.forEach(function (h) { poly = clip(poly, h); });
    for (i = lo; i <= hi; i++) o += '<path d="M' + X(i) + ' ' + Y(lo) + 'V' + Y(hi) + 'M' + X(lo) + ' ' + Y(i) + 'H' + X(hi) + '" style="stroke:#d9d4c4;stroke-width:1;fill:none"/>';
    if (poly.length > 2) o += '<path d="M' + poly.map(function (p) { return X(p[0]) + ' ' + Y(p[1]); }).join('L') + 'Z" style="fill:#0f766e;fill-opacity:.25;stroke:none"/>';
    o += '<path d="M' + X(lo) + ' ' + Y(0) + 'H' + X(hi) + 'M' + X(0) + ' ' + Y(lo) + 'V' + Y(hi) + '" style="stroke:#1d2733;stroke-width:1.8;fill:none"/>';
    for (i = lo; i <= hi; i++) if (i !== 0) o += '<text x="' + X(i) + '" y="' + (Y(0) + 11) + '" style="font:9px ui-monospace,monospace;fill:#55606d;text-anchor:middle">' + f(i) + '</text><text x="' + (X(0) - 4) + '" y="' + (Y(i) + 3) + '" style="font:9px ui-monospace,monospace;fill:#55606d;text-anchor:end">' + f(i) + '</text>';
    o += '<text x="' + (X(hi) + 9) + '" y="' + (Y(0) + 4) + '" style="font:italic 11px Georgia,serif;fill:#1d2733;text-anchor:middle">x</text><text x="' + X(0) + '" y="' + (Y(hi) - 5) + '" style="font:italic 11px Georgia,serif;fill:#1d2733;text-anchor:middle">y</text>';
    hs.forEach(function (h) {
      var seg = clip(clip([[lo, lo], [hi, lo], [hi, hi], [lo, hi]], { a: h.a, b: h.b, c: h.c }), { a: -h.a, b: -h.b, c: -h.c }), far = [null, null, -1];
      seg.forEach(function (p) { seg.forEach(function (q) { var d2 = (p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]); if (d2 > far[2]) far = [p, q, d2]; }); });
      if (far[2] > 0) o += '<path d="M' + X(far[0][0]) + ' ' + Y(far[0][1]) + 'L' + X(far[1][0]) + ' ' + Y(far[1][1]) + '" style="stroke:#0f766e;stroke-width:2.5;fill:none;stroke-linecap:round' + (h.strict ? ';stroke-dasharray:6 5' : '') + '"/>';
    });
    (dots || []).forEach(function (d) { o += '<circle cx="' + X(d[0]) + '" cy="' + Y(d[1]) + '" r="3" style="fill:#1d2733"/>'; });
    return '<svg viewBox="0 0 ' + S + ' ' + S + '" style="display:block;width:100%;max-width:' + Math.round(S / 14) + 'rem;margin:.5rem auto" role="img" aria-label="A coordinate grid with a shaded region">' + o + '</svg>';
  }
  function styleDesc(op) { return (strict(op) ? 'A dashed line' : 'A solid line') + ', shading ' + (above(op) ? 'above' : 'below') + ' it'; }
  /* ---------- fluency ---------- */
  function lineStyle(tier, r) {
    var op = r.pick(OPS), m = r.nz(-3, 3), c = r.int(-4, 4);
    return mcq(r, 'The region ' + C(yq(op, m, c)) + ' is shown on a graph. How is the line ' + C('y = ' + rhs(m, c)) + ' drawn, and which side is shaded?', '§' + styleDesc(op), others(op).map(function (o) { return '§' + styleDesc(o); }),
      [strict(op) ? 'The inequality is strict, so points on the line are not included: the line is dashed.' : 'The inequality includes “or equal to”, so points on the line are included: the line is solid.', I('y') + ' is ' + (above(op) ? 'greater' : 'less') + ' than the value on the line, so the region is ' + (above(op) ? 'above' : 'below') + ' it.', b(styleDesc(op))], 'Strict inequalities have dashed lines.');
  }
  function readHV(tier, r) {
    var v = r.pick(['x', 'y']), k = r.nz(-3, 3), op = r.pick(OPS), o2 = v === 'x' ? 'y' : 'x';
    return mcq(r, 'Which inequality describes the shaded region?' + region([v === 'x' ? hx(op, k) : hyy(op, k)], -5, 5), iq(v, op, f(k)), [iq(v, TOG[op], f(k)), iq(v, FLIP[op], f(k)), iq(o2, op, f(k))],
      ['The boundary is the ' + (v === 'x' ? 'vertical line ' + I('x') : 'horizontal line ' + I('y')) + ' = ' + f(k) + '. It is ' + (strict(op) ? 'dashed, so the line is not included.' : 'solid, so the line is included.'), 'The shading is ' + (v === 'x' ? (above(op) ? 'to the right' : 'to the left') : (above(op) ? 'above' : 'below')) + ', where ' + I(v) + ' is ' + (above(op) ? 'greater' : 'less') + ' than ' + f(k) + '.', b(C(iq(v, op, f(k))))], 'Vertical lines are x = a number. Horizontal lines are y = a number.');
  }
  function pointTest(tier, r) {
    var m = r.nz(-2, 3), c = r.nz(-3, 3), px = r.int(-3, 3), L = m * px + c, py = L + r.int(-2, 2), op = r.pick(OPS), yes = holds(op, py, L), L2 = m * px - c;
    function O(y, v) { return '§' + (y ? 'Yes' : 'No') + ': when ' + I('x') + ' = ' + f(px) + ', ' + C(rhs(m, c)) + ' = ' + f(v); }
    return mcq(r, 'Is the point ' + pt(px, py) + ' in the region ' + C(yq(op, m, c)) + '?', O(yes, L), [O(!yes, L), O(yes, L2), O(!yes, L2)],
      ['Substitute ' + I('x') + ' = ' + f(px) + ' into the right-hand side: ' + K(Q.p(m) + ' × ' + Q.p(px) + (c > 0 ? ' + ' + c : ' − ' + (-c)) + ' = ' + f(L)), 'The point has ' + I('y') + ' = ' + f(py) + '. Is ' + K(f(py) + ' ' + SYM[op] + ' ' + f(L)) + ' true? ' + (yes ? 'Yes.' : 'No.'), b(yes ? 'Yes' : 'No') + ': the point is ' + (yes ? '' : 'not ') + 'in the region.'], 'Substitute the x-coordinate, then compare with the y-coordinate.');
  }
  /* ---------- reasoning ---------- */
  function readSloped(tier, r) {
    var m = r.pick([-2, -1, 1, 2]), c = r.int(-2, 2), op = r.pick(OPS);
    return mcq(r, 'The boundary line is ' + C('y = ' + rhs(m, c)) + '. Which inequality describes the shaded region?' + region([hy(op, m, c)], -5, 5), yq(op, m, c), others(op).map(function (o) { return yq(o, m, c); }),
      ['The line is ' + (strict(op) ? 'dashed, so it is not included: the symbol is strict.' : 'solid, so it is included: the symbol has “or equal to”.'), 'The shading is ' + (above(op) ? 'above' : 'below') + ' the line, where ' + I('y') + ' is ' + (above(op) ? 'greater' : 'less') + '.', b(C(yq(op, m, c)))], 'Dashed or solid? Above or below?');
  }
  function whichPoint(tier, r) {
    var m = r.nz(-2, 2), c = r.int(-3, 3), op = r.pick(OPS), xs = r.shuffle([-3, -2, -1, 0, 1, 2, 3]).slice(0, 4), s = above(op) ? 1 : -1;
    var right = [xs[0], m * xs[0] + c + s * r.int(1, 2)], wrongs = [[xs[1], m * xs[1] + c - s * r.int(1, 3)], [xs[2], m * xs[2] + c - s * (strict(op) ? 0 : 1)], [xs[3], m * xs[3] + c - s * r.int(2, 4)]];
    return mcq(r, 'Which of these points is in the region ' + C(yq(op, m, c)) + '?', pt(right[0], right[1]), wrongs.map(function (w) { return pt(w[0], w[1]); }),
      ['For each point, work out ' + C(rhs(m, c)) + ' at its ' + I('x') + '-coordinate and compare with its ' + I('y') + '-coordinate.', 'At ' + I('x') + ' = ' + f(right[0]) + ' the line has ' + I('y') + ' = ' + f(m * right[0] + c) + ', and ' + K(f(right[1]) + ' ' + SYM[op] + ' ' + f(m * right[0] + c)) + ' is true.', b(pt(right[0], right[1])) + (strict(op) ? '. (The point ' + pt(wrongs[1][0], wrongs[1][1]) + ' is on the line itself, which is not included.)' : '')], 'Test each point in the inequality.');
  }
  function boundaryQ(tier, r) {
    var m = r.nz(-2, 3), c = r.int(-3, 3), px = r.int(-3, 3), op = r.pick(OPS), opts = ['§Yes: points on the line are included', '§No: points on the line are not included', '§Yes: it is ' + (above(op) ? 'above' : 'below') + ' the line', '§No: it is ' + (above(op) ? 'below' : 'above') + ' the line'], k = strict(op) ? 1 : 0;
    return mcq(r, 'The point ' + pt(px, m * px + c) + ' lies on the line ' + C('y = ' + rhs(m, c)) + '.<br>Is it in the region ' + C(yq(op, m, c)) + '?', opts[k], opts.filter(function (o, i) { return i !== k; }),
      ['The point is exactly on the boundary line, not above or below it.', strict(op) ? 'The inequality is strict, so the boundary is not part of the region. That is why it is drawn dashed.' : 'The inequality includes “or equal to”, so the boundary is part of the region. That is why it is drawn solid.', b(opts[k].slice(1))], 'Is the symbol strict, or does it include “or equal to”?');
  }
  /* ---------- problem solving ---------- */
  function latticeCount(tier, r) {
    var st = r.bool(), k = st ? r.int(4, 7) : r.int(2, 5), n = st ? (k - 1) * (k - 2) / 2 : (k + 1) * (k + 2) / 2, rows = [], x;
    for (x = st ? 1 : 0; x <= (st ? k - 2 : k); x++) rows.push((st ? k - 1 - x : k - x + 1));
    var s1 = st ? '&gt;' : '≥', s2 = st ? '&lt;' : '≤';
    return { text: 'The region satisfies ' + K(I('x') + ' ' + s1 + ' 0') + ', ' + K(I('y') + ' ' + s1 + ' 0') + ' and ' + K(I('x') + ' + ' + I('y') + ' ' + s2 + ' ' + k) + '.' + region([{ a: -1, b: 0, c: 0, strict: st }, { a: 0, b: -1, c: 0, strict: st }, { a: 1, b: 1, c: k, strict: st }], -1, k + 1) + 'How many points with whole-number coordinates are in the region?', kind: 'number', answer: n,
      steps: [st ? 'The lines are dashed, so points on them do not count. ' + I('x') + ' and ' + I('y') + ' must be at least 1, and they must add to at most ' + (k - 1) + '.' : 'The lines are solid, so points on them count. ' + I('x') + ' and ' + I('y') + ' can be 0, and they must add to at most ' + k + '.', 'Count column by column, starting at ' + I('x') + ' = ' + (st ? 1 : 0) + ': ' + K(rows.join(' + ') + ' = ' + n), b(n) + ' points'], hint: function () { return st ? 'Points on a dashed line are not in the region.' : 'Points on a solid line are in the region, including (0, 0).'; } };
  }
  function allThree(tier, r) {
    var a = r.int(0, 2), bq = r.int(0, 2), k = a + bq + r.int(4, 6), right = [a + 1, bq + 1], w = [[a, bq + 1], [a + 1, bq - 1], [a + 2, k - a - 2]];
    return mcq(r, 'Which point satisfies all three inequalities ' + K(I('x') + ' &gt; ' + a) + ', ' + K(I('y') + ' ≥ ' + bq) + ' and ' + K(I('x') + ' + ' + I('y') + ' &lt; ' + k) + '?', pt(right[0], right[1]), w.map(function (p) { return pt(p[0], p[1]); }),
      [pt(w[0][0], w[0][1]) + ' fails ' + K(I('x') + ' &gt; ' + a) + '. ' + pt(w[1][0], w[1][1]) + ' fails ' + K(I('y') + ' ≥ ' + bq) + '. ' + pt(w[2][0], w[2][1]) + ' fails ' + K(I('x') + ' + ' + I('y') + ' &lt; ' + k) + ', because its coordinates add to exactly ' + k + '.', pt(right[0], right[1]) + ': ' + K(right[0] + ' &gt; ' + a) + ', ' + K(right[1] + ' ≥ ' + bq) + ' and ' + K(right[0] + ' + ' + right[1] + ' = ' + (right[0] + right[1]) + ' &lt; ' + k) + '.', b(pt(right[0], right[1]))], 'A point must pass every one of the three tests.');
  }
  function maxValue(tier, r) {
    var k = r.int(3, 6), p = r.int(1, 4), q = r.int(1, 4); if (p === q) q = p === 4 ? 1 : p + 1;
    var v = Math.max(p, q) * k;
    return { text: 'The region satisfies ' + K(I('x') + ' ≥ 0') + ', ' + K(I('y') + ' ≥ 0') + ' and ' + K(I('x') + ' + ' + I('y') + ' ≤ ' + k) + '.' + region([{ a: -1, b: 0, c: 0 }, { a: 0, b: -1, c: 0 }, { a: 1, b: 1, c: k }], -1, k + 1) + 'What is the greatest value of ' + K(E([[p, 'x'], [q, 'y']])) + ' for a point in the region?', kind: 'number', answer: v,
      steps: ['The greatest value is found at a corner of the region. The corners are (0, 0), (' + k + ', 0) and (0, ' + k + ').', 'At (' + k + ', 0) the value is ' + p * k + '. At (0, ' + k + ') it is ' + q * k + '. At (0, 0) it is 0.', 'The greatest value is ' + b(v) + '.'], hint: function () { return 'Try the corners of the shaded triangle.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Lines, shading and test points', gens: [lineStyle, readHV, pointTest] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Read a region', gens: [readSloped, whichPoint, boundaryQ] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Several inequalities at once', gens: [latticeCount, allThree, maxValue] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
