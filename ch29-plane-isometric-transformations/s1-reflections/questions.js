/* Question generators for 29.1 Reflections. */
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
  var MIR = { x: ['the ' + I('x') + '-axis', function (p) { return [p[0], -p[1]]; }], y: ['the ' + I('y') + '-axis', function (p) { return [-p[0], p[1]]; }], d: ['the line ' + K(I('y') + ' = ' + I('x')), function (p) { return [p[1], p[0]]; }], n: ['the line ' + K(I('y') + ' = −' + I('x')), function (p) { return [-p[1], -p[0]]; }] };
  function tri3(r, lo, hi) { var x = r.int(lo, hi - 2), y = r.int(lo, hi - 2); return [[x, y], [x + 2, y], [x, y + 1]]; }
  /* ---------- fluency ---------- */
  function reflectAxis(tier, r) {
    var k = r.pick(['x', 'y']), p = [r.nz(-6, 6), r.nz(-6, 6)], q = MIR[k][1](p);
    return mcq(r, 'The point ' + pt(p[0], p[1]) + ' is reflected in ' + MIR[k][0] + '. What are the coordinates of its image?', pt(q[0], q[1]), popts(q, [MIR[k === 'x' ? 'y' : 'x'][1](p), [-p[0], -p[1]], [p[1], p[0]], [q[1], q[0]]]),
      [k === 'x' ? 'The ' + I('x') + '-axis is horizontal, so the point moves straight up or down. Its ' + I('x') + '-coordinate stays the same.' : 'The ' + I('y') + '-axis is vertical, so the point moves straight across. Its ' + I('y') + '-coordinate stays the same.', 'It ends up the same distance on the other side, so the ' + (k === 'x' ? I('y') : I('x')) + '-coordinate changes sign.', b(pt(q[0], q[1]))], 'Which coordinate stays the same?');
  }
  function reflectLine(tier, r) {
    var vert = r.bool(), k = r.int(-3, 4), p = [r.int(-5, 6), r.int(-5, 6)]; if ((vert ? p[0] : p[1]) === k) p[vert ? 0 : 1] += 2;
    var q = vert ? [2 * k - p[0], p[1]] : [p[0], 2 * k - p[1]], dd = Math.abs((vert ? p[0] : p[1]) - k);
    return mcq(r, 'The point ' + pt(p[0], p[1]) + ' is reflected in the line ' + K(I(vert ? 'x' : 'y') + ' = ' + f(k)) + '. What are the coordinates of its image?', pt(q[0], q[1]), popts(q, [vert ? [p[0], 2 * k - p[1]] : [2 * k - p[0], p[1]], vert ? [-p[0], p[1]] : [p[0], -p[1]], vert ? [k, p[1]] : [p[0], k], vert ? [p[0] - k, p[1]] : [p[0], p[1] - k], [q[1], q[0]]]),
      ['The line ' + K(I(vert ? 'x' : 'y') + ' = ' + f(k)) + ' is ' + (vert ? 'vertical' : 'horizontal') + '. The point is ' + dd + ' unit' + (dd > 1 ? 's' : '') + ' away from it.', 'The image is ' + dd + ' unit' + (dd > 1 ? 's' : '') + ' on the other side. The ' + I(vert ? 'y' : 'x') + '-coordinate does not change.', b(pt(q[0], q[1]))], 'How far is the point from the mirror line?');
  }
  /* ---------- reasoning ---------- */
  function reflectDiag(tier, r) {
    var k = r.pick(tier === 'H' ? ['d', 'n'] : ['d']), p = [r.nz(-6, 6), r.nz(-6, 6)]; if (Math.abs(p[0]) === Math.abs(p[1])) p[1] = p[1] > 0 ? p[1] - 1 || 2 : p[1] + 1 || -2;
    var q = MIR[k][1](p);
    return mcq(r, 'The point ' + pt(p[0], p[1]) + ' is reflected in ' + MIR[k][0] + '. What are the coordinates of its image?', pt(q[0], q[1]), popts(q, [MIR[k === 'd' ? 'n' : 'd'][1](p), [-p[0], p[1]], [p[0], -p[1]], [-p[0], -p[1]]]),
      [k === 'd' ? 'Reflecting in ' + K(I('y') + ' = ' + I('x')) + ' swaps the two coordinates.' : 'Reflecting in ' + K(I('y') + ' = −' + I('x')) + ' swaps the two coordinates and changes both signs.', b(pt(q[0], q[1]))], 'Sketch the diagonal line and the point.');
  }
  function describeReflection(tier, r) {
    var vert = r.bool(), k = r.int(-1, 1), T = [[1, 1], [3, 1], [1, 2]].map(function (p) { return vert ? [p[0] + k + r.int(0, 0), p[1] + 1] : [p[0] - 2, p[1] + k]; }), sh = r.int(0, 2); T = T.map(function (p) { return vert ? [p[0] + sh, p[1] - 2 + sh] : [p[0] + sh, p[1] + sh]; });
    var img = T.map(function (p) { return vert ? [2 * k - p[0], p[1]] : [p[0], 2 * k - p[1]]; });
    function L(v, c) { return K(I(v) + ' = ' + f(c)); }
    return mcq(r, 'Shape A is reflected onto shape B. What is the equation of the mirror line?' + grid({ x: [-7, 7], y: [-6, 6], u: 18, axes: true, lab: 2 }, [{ poly: T, label: 'A' }, { poly: img, fill: '#f6cf6b', label: 'B' }]), L(vert ? 'x' : 'y', k), [L(vert ? 'y' : 'x', k), L(vert ? 'x' : 'y', k + 1), L(vert ? 'x' : 'y', k === 0 ? -1 : -k), L(vert ? 'x' : 'y', k - 1)],
      ['The mirror line is halfway between each point and its image.', 'The shapes are ' + (vert ? 'side by side' : 'one above the other') + ', so the line is ' + (vert ? 'vertical: ' + I('x') + ' = a number.' : 'horizontal: ' + I('y') + ' = a number.'), 'Halfway between matching corners is ' + b(L(vert ? 'x' : 'y', k))], 'Find the point halfway between a corner and its image.');
  }
  /* ---------- problem solving ---------- */
  function imageDistance(tier, r) {
    var vert = r.bool(), k = r.int(-3, 3), dd = r.int(1, 6), side = r.pick([-1, 1]), other = r.int(-5, 5), p = vert ? [k + side * dd, other] : [other, k + side * dd];
    return { text: 'The point ' + pt(p[0], p[1]) + ' is reflected in the line ' + K(I(vert ? 'x' : 'y') + ' = ' + f(k)) + '. How far apart are the point and its image?', kind: 'number', answer: 2 * dd,
      steps: ['The point is ' + dd + ' unit' + (dd > 1 ? 's' : '') + ' from the mirror line.', 'The image is the same distance on the other side, so the gap is doubled: ' + K('2 × ' + dd), b(2 * dd)], hint: function (given) { return given === dd ? 'That is the distance to the mirror line. The image is the same distance beyond it.' : 'How far is the point from the line?'; } };
  }
  function invariant(tier, r) {
    var vert = r.bool(), k = r.nz(-4, 4), o = r.shuffle([-5, -3, -2, 1, 2, 4, 6]).filter(function (v) { return v !== k; });
    var right = vert ? [k, o[0]] : [o[0], k];
    return mcq(r, 'A shape is reflected in the line ' + K(I(vert ? 'x' : 'y') + ' = ' + f(k)) + '. Which of these points would stay exactly where it is?', pt(right[0], right[1]), popts(right, [vert ? [o[1], k] : [k, o[1]], [o[2], o[3]], [-right[0], -right[1]], [0, 0]]),
      ['Only points on the mirror line do not move.', 'Points on ' + K(I(vert ? 'x' : 'y') + ' = ' + f(k)) + ' have ' + I(vert ? 'x' : 'y') + '-coordinate ' + f(k) + '.', b(pt(right[0], right[1]))], 'Which point is on the mirror line?');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Reflect a point', gens: [reflectAxis, reflectLine] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Diagonal mirrors and describing', gens: [reflectDiag, describeReflection] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Distances and fixed points', gens: [imageDistance, invariant] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
