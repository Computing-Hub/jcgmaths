/* Question generators for 29.4 Combined transformations. */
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
  function pt(x, y) { return '(' + f(x) + ', ' + f(y) + ')'; }
  // a column vector as inline HTML
  function cv(a, c) { return '<span class="colvec" style="display:inline-flex;align-items:center;vertical-align:middle;margin:0 .12em"><span style="font-size:2.1em;font-weight:200;line-height:1;transform:scaleX(.7)">(</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.15;font-family:ui-monospace,monospace;font-weight:600"><span>' + (typeof a === 'number' ? f(a) : a) + '</span><span>' + (typeof c === 'number' ? f(c) : c) + '</span></span><span style="font-size:2.1em;font-weight:200;line-height:1;transform:scaleX(.7)">)</span></span>'; }
  function Vb(s) { return '<b style="font-family:Georgia,serif">' + s + '</b>'; }
  function arr(s) { return '<span style="text-decoration:overline;font-style:italic;font-family:Georgia,serif">' + s + '</span>'; }       // the vector from one point to another
  function dirWords(a, c) { var p = []; if (a) p.push(Math.abs(a) + (a > 0 ? ' right' : ' left')); if (c) p.push(Math.abs(c) + (c > 0 ? ' up' : ' down')); return p.length ? p.join(' and ') : 'no movement'; }
  // a squared grid for question text. o = { x: [min, max], y: [min, max], u, axes }; items: { arrow: [x1, y1, x2, y2], label, col }, { poly: [[x, y], ...], fill, label }, { line: [x1, y1, x2, y2] }, { pt: [x, y], label }
  function grid(o, items) {
    var u = o.u || 22, pad = 14, W = (o.x[1] - o.x[0]) * u + 2 * pad, H = (o.y[1] - o.y[0]) * u + 2 * pad, s = '', i, COLS = { teal: '#0f766e', coral: '#d2472a', purple: '#6b4a8a', ink: '#1d2733' };
    function X(x) { return +(pad + (x - o.x[0]) * u).toFixed(1); } function Y(y) { return +(pad + (o.y[1] - y) * u).toFixed(1); }
    for (i = o.x[0]; i <= o.x[1]; i++) s += '<path d="M' + X(i) + ' ' + Y(o.y[0]) + 'V' + Y(o.y[1]) + '" style="stroke:#ddd7c6;stroke-width:1;fill:none"/>';
    for (i = o.y[0]; i <= o.y[1]; i++) s += '<path d="M' + X(o.x[0]) + ' ' + Y(i) + 'H' + X(o.x[1]) + '" style="stroke:#ddd7c6;stroke-width:1;fill:none"/>';
    if (o.axes) { s += '<path d="M' + X(o.x[0]) + ' ' + Y(0) + 'H' + X(o.x[1]) + 'M' + X(0) + ' ' + Y(o.y[0]) + 'V' + Y(o.y[1]) + '" style="stroke:#1d2733;stroke-width:1.7;fill:none"/>'; for (i = o.x[0]; i <= o.x[1]; i++) if (i && i % (o.lab || 1) === 0) s += '<text x="' + X(i) + '" y="' + (Y(0) + 11) + '" style="font:8.5px ui-monospace,monospace;fill:#55606d;text-anchor:middle">' + f(i) + '</text>'; for (i = o.y[0]; i <= o.y[1]; i++) if (i && i % (o.lab || 1) === 0) s += '<text x="' + (X(0) - 4) + '" y="' + (Y(i) + 3) + '" style="font:8.5px ui-monospace,monospace;fill:#55606d;text-anchor:end">' + f(i) + '</text>'; s += '<text x="' + (X(o.x[1]) + 8) + '" y="' + (Y(0) + 4) + '" style="font:italic 11px Georgia,serif;fill:#1d2733;text-anchor:middle">x</text><text x="' + X(0) + '" y="' + (Y(o.y[1]) - 4) + '" style="font:italic 11px Georgia,serif;fill:#1d2733;text-anchor:middle">y</text>'; }
    items.forEach(function (t) {
      var c = COLS[t.col || 'teal'];
      if (t.poly) { s += '<path d="M' + t.poly.map(function (p) { return X(p[0]) + ' ' + Y(p[1]); }).join('L') + 'Z" style="fill:' + (t.fill || '#bfe3dd') + ';fill-opacity:.85;stroke:#1d2733;stroke-width:1.8;stroke-linejoin:round"/>'; if (t.label) { var cx = 0, cy = 0; t.poly.forEach(function (p) { cx += p[0]; cy += p[1]; }); s += '<text x="' + X(cx / t.poly.length) + '" y="' + (Y(cy / t.poly.length) + 4) + '" style="font:700 12px Georgia,serif;fill:#1d2733;text-anchor:middle">' + t.label + '</text>'; } }
      if (t.line) s += '<path d="M' + X(t.line[0]) + ' ' + Y(t.line[1]) + 'L' + X(t.line[2]) + ' ' + Y(t.line[3]) + '" style="stroke:' + COLS.coral + ';stroke-width:2.2;stroke-dasharray:6 4;fill:none"/>';
      if (t.arrow) { var x1 = X(t.arrow[0]), y1 = Y(t.arrow[1]), x2 = X(t.arrow[2]), y2 = Y(t.arrow[3]), L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L; s += '<path d="M' + x1 + ' ' + y1 + 'L' + (x2 - ux * 7).toFixed(1) + ' ' + (y2 - uy * 7).toFixed(1) + '" style="stroke:' + c + ';stroke-width:2.6;fill:none;stroke-linecap:round"/><path d="M' + x2 + ' ' + y2 + 'L' + (x2 - ux * 11 - uy * 5).toFixed(1) + ' ' + (y2 - uy * 11 + ux * 5).toFixed(1) + 'L' + (x2 - ux * 11 + uy * 5).toFixed(1) + ' ' + (y2 - uy * 11 - ux * 5).toFixed(1) + 'Z" style="fill:' + c + '"/>'; if (t.label) s += '<text x="' + ((x1 + x2) / 2 - uy * 12).toFixed(1) + '" y="' + ((y1 + y2) / 2 + ux * 12 + 4).toFixed(1) + '" style="font:700 13px Georgia,serif;fill:' + c + ';text-anchor:middle">' + t.label + '</text>'; }
      if (t.pt) s += '<circle cx="' + X(t.pt[0]) + '" cy="' + Y(t.pt[1]) + '" r="3.6" style="fill:#f6a623;stroke:#1d2733;stroke-width:1.4"/>' + (t.label ? '<text x="' + (X(t.pt[0]) + 8) + '" y="' + (Y(t.pt[1]) - 6) + '" style="font:italic 700 12px Georgia,serif;fill:#1d2733">' + t.label + '</text>' : '');
    });
    return '<svg viewBox="0 0 ' + (W + (o.axes ? 8 : 0)) + ' ' + H + '" style="display:block;width:100%;max-width:' + Math.round(W / 14) + 'rem;margin:.5rem auto" role="img" aria-label="A squared grid">' + s + '</svg>';
  }
  function vopts(right, wrongs) { var seen = {}, out = []; wrongs.forEach(function (w) { var k = w[0] + ',' + w[1]; if (k !== right[0] + ',' + right[1] && !seen[k]) { seen[k] = 1; out.push(cv(w[0], w[1])); } }); return out; }
  function popts(right, wrongs) { var seen = {}, out = []; wrongs.forEach(function (w) { var k = w[0] + ',' + w[1]; if (k !== right[0] + ',' + right[1] && !seen[k]) { seen[k] = 1; out.push(pt(w[0], w[1])); } }); return out; }
  var T = { rx: ['reflected in the ' + I('x') + '-axis', function (p) { return [p[0], -p[1]]; }], ry: ['reflected in the ' + I('y') + '-axis', function (p) { return [-p[0], p[1]]; }], rd: ['reflected in the line ' + K(I('y') + ' = ' + I('x')), function (p) { return [p[1], p[0]]; }], cw: ['rotated 90° clockwise about the origin', function (p) { return [p[1], -p[0]]; }], acw: ['rotated 90° anticlockwise about the origin', function (p) { return [-p[1], p[0]]; }], half: ['rotated 180° about the origin', function (p) { return [-p[0], -p[1]]; }] }, TK = Object.keys(T);
  var SINGLE = { rx: 'A reflection in the ' + I('x') + '-axis', ry: 'A reflection in the ' + I('y') + '-axis', rd: 'A reflection in the line ' + I('y') + ' = ' + I('x'), cw: 'A rotation of 90° clockwise about the origin', acw: 'A rotation of 90° anticlockwise about the origin', half: 'A rotation of 180° about the origin', id: 'No change: the shape is back where it started', rn: 'A reflection in the line ' + I('y') + ' = −' + I('x') };
  function compose(k1, k2) { var a = T[k2][1](T[k1][1]([2, 1])), key = a[0] + ',' + a[1]; return { '2,1': 'id', '2,-1': 'rx', '-2,1': 'ry', '1,2': 'rd', '1,-2': 'cw', '-1,2': 'acw', '-2,-1': 'half', '-1,-2': 'rn' }[key]; }
  /* ---------- fluency ---------- */
  function applyTwo(tier, r) {
    var k1 = r.pick(TK), k2 = r.pick(TK.filter(function (x) { return x !== k1; })), p = [r.nz(-6, 6), r.nz(-6, 6)]; if (Math.abs(p[0]) === Math.abs(p[1])) p[0] += p[0] > 0 ? 1 : -1;
    var m1 = T[k1][1](p), q = T[k2][1](m1);
    return mcq(r, 'The point ' + pt(p[0], p[1]) + ' is ' + T[k1][0] + ' and then ' + T[k2][0] + '. Where does it finish?', pt(q[0], q[1]), popts(q, [m1, T[k1][1](T[k2][1](p)), T[k2][1](p), [-q[0], -q[1]], [q[1], q[0]], [q[0], -q[1]]]),
      ['First transformation: ' + pt(p[0], p[1]) + ' → ' + pt(m1[0], m1[1]) + '.', 'Second transformation, applied to the new point: ' + pt(m1[0], m1[1]) + ' → ' + pt(q[0], q[1]) + '.', b(pt(q[0], q[1]))], 'Do one at a time. Use the result of the first as the starting point for the second.');
  }
  function translateThenReflect(tier, r) {
    var p = [r.int(-5, 5), r.int(-5, 5)], a = r.nz(-5, 5), c = r.nz(-5, 5), k = r.pick(['rx', 'ry']), first = r.bool(), m1 = first ? [p[0] + a, p[1] + c] : T[k][1](p), q = first ? T[k][1](m1) : [m1[0] + a, m1[1] + c], other = first ? (function () { var z = T[k][1](p); return [z[0] + a, z[1] + c]; })() : T[k][1]([p[0] + a, p[1] + c]);
    return mcq(r, 'The point ' + pt(p[0], p[1]) + ' is ' + (first ? 'translated by ' + cv(a, c) + ' and then ' + T[k][0] : T[k][0] + ' and then translated by ' + cv(a, c)) + '. Where does it finish?', pt(q[0], q[1]), popts(q, [other, m1, [-q[0], -q[1]], [q[0] + 1, q[1] - 1], [q[1], q[0]]]),
      ['First: ' + pt(p[0], p[1]) + ' → ' + pt(m1[0], m1[1]) + '.', 'Then: ' + pt(m1[0], m1[1]) + ' → ' + pt(q[0], q[1]) + '.', b(pt(q[0], q[1])) + (other[0] !== q[0] || other[1] !== q[1] ? '. Doing them in the other order would give ' + pt(other[0], other[1]) + ', so the order matters.' : '')], 'Keep to the order given in the question.');
  }
  /* ---------- reasoning ---------- */
  function singleEquivalent(tier, r) {
    var k1 = r.pick(TK), k2 = r.pick(TK), res = compose(k1, k2), all = Object.keys(SINGLE);
    return mcq(r, 'A shape is ' + T[k1][0] + ' and then ' + T[k2][0] + '. Which single transformation has the same effect?', '§' + SINGLE[res], r.shuffle(all.filter(function (x) { return x !== res; })).map(function (x) { return '§' + SINGLE[x]; }),
      ['Follow a test point through both steps, for example (2, 1): ' + pt(2, 1) + ' → ' + pt(T[k1][1]([2, 1])[0], T[k1][1]([2, 1])[1]) + ' → ' + pt(T[k2][1](T[k1][1]([2, 1]))[0], T[k2][1](T[k1][1]([2, 1]))[1]) + '.', 'Find the single transformation that sends (2, 1) straight there.', b(SINGLE[res])], 'Track one point, such as (2, 1), through both transformations.');
  }
  function parallelMirrors(tier, r) {
    var vert = r.bool(), a = r.int(-3, 2), c = a + r.int(1, 4), sw = r.bool(), m1 = sw ? c : a, m2 = sw ? a : c, shift = 2 * (m2 - m1), right = vert ? [shift, 0] : [0, shift];
    return mcq(r, 'A shape is reflected in the line ' + K(I(vert ? 'x' : 'y') + ' = ' + f(m1)) + ' and then in the line ' + K(I(vert ? 'x' : 'y') + ' = ' + f(m2)) + '. Which single translation has the same effect?', cv(right[0], right[1]), vopts(right, [vert ? [-shift, 0] : [0, -shift], vert ? [shift / 2, 0] : [0, shift / 2], vert ? [0, shift] : [shift, 0], vert ? [m1 + m2, 0] : [0, m1 + m2], vert ? [-shift / 2, 0] : [0, -shift / 2]]),
      ['Two reflections in parallel mirror lines give a translation at right angles to the lines.', 'The mirrors are ' + Math.abs(m2 - m1) + ' apart, and the shape moves twice that distance, from the first mirror towards the second: ' + K('2 × ' + Q.p(m2 - m1) + ' = ' + f(shift)), b(cv(right[0], right[1]))], 'Test a point such as (0, 0). Where does it end up?');
  }
  /* ---------- problem solving ---------- */
  function inverse(tier, r) {
    var t = r.pick([['a rotation of 90° clockwise about the origin', 'A rotation of 90° anticlockwise about the origin', ['A rotation of 90° clockwise about the origin', 'A rotation of 180° about the origin', 'A reflection in the ' + I('x') + '-axis'], 'Turn back through the same angle in the opposite direction.'], ['a reflection in the ' + I('y') + '-axis', 'A reflection in the ' + I('y') + '-axis', ['A reflection in the ' + I('x') + '-axis', 'A rotation of 180° about the origin', 'A rotation of 90° clockwise about the origin'], 'Reflecting again in the same mirror line sends every point back.'], ['a rotation of 180° about the origin', 'A rotation of 180° about the origin', ['A rotation of 90° clockwise about the origin', 'A reflection in the ' + I('x') + '-axis', 'A reflection in the line ' + I('y') + ' = ' + I('x')], 'Two half-turns make a full turn, which brings everything back.'], ['a translation by ' + cv(3, -2), 'A translation by ' + cv(-3, 2), ['A translation by ' + cv(3, -2), 'A translation by ' + cv(-2, 3), 'A translation by ' + cv(2, -3)], 'Move the same distance in the opposite direction.'], ['a reflection in the line ' + I('y') + ' = ' + I('x'), 'A reflection in the line ' + I('y') + ' = ' + I('x'), ['A reflection in the line ' + I('y') + ' = −' + I('x'), 'A rotation of 90° clockwise about the origin', 'A rotation of 180° about the origin'], 'Reflecting again in the same mirror line sends every point back.']]);
    return mcq(r, 'A shape has had ' + t[0] + ' applied to it. Which transformation returns it to its original position?', '§' + t[1], t[2].map(function (x) { return '§' + x; }), [t[3], b(t[1])], 'What would undo it?');
  }
  function rotateTwice(tier, r) {
    var a1 = r.pick([90, 180, 270]), a2 = r.pick([90, 180, 270]), d1 = r.bool(), d2 = r.bool(), net = (((d1 ? a1 : -a1) + (d2 ? a2 : -a2)) % 360 + 360) % 360, names = { 0: 'No change: the shape is back where it started', 90: 'A rotation of 90° clockwise', 180: 'A rotation of 180°', 270: 'A rotation of 90° anticlockwise' };
    return mcq(r, 'A shape is rotated ' + a1 + '° ' + (d1 ? 'clockwise' : 'anticlockwise') + ' about the origin, and then ' + a2 + '° ' + (d2 ? 'clockwise' : 'anticlockwise') + ' about the origin. Which single transformation has the same effect?', '§' + names[net], [0, 90, 180, 270].filter(function (x) { return x !== net; }).map(function (x) { return '§' + names[x]; }),
      ['Both rotations have the same centre, so the angles can be combined. Count clockwise as positive: ' + K((d1 ? '' : '−') + a1 + (d2 ? ' + ' : ' − ') + a2 + ' = ' + f((d1 ? a1 : -a1) + (d2 ? a2 : -a2))) + '°.', 'Adding or subtracting 360° makes no difference, so this is the same as ' + net + '° clockwise.', b(names[net])], 'Add the angles, treating clockwise and anticlockwise as opposite signs.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'One after another', gens: [applyTwo, translateThenReflect] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'A single equivalent', gens: [singleEquivalent, parallelMirrors] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Undoing and combining turns', gens: [inverse, rotateTwice] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
