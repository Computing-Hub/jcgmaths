/* Question generators for 29.3 Rotations. */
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
  var ROT = { cw: ['90° clockwise', function (p) { return [p[1], -p[0]]; }], acw: ['90° anticlockwise', function (p) { return [-p[1], p[0]]; }], half: ['180°', function (p) { return [-p[0], -p[1]]; }] }, KEYS = ['cw', 'acw', 'half'];
  function about(k, p, c) { var q = ROT[k][1]([p[0] - c[0], p[1] - c[1]]); return [q[0] + c[0], q[1] + c[1]]; }
  /* ---------- fluency ---------- */
  function rotateOrigin(tier, r) {
    var k = r.pick(KEYS), p = [r.nz(-6, 6), r.nz(-6, 6)]; if (Math.abs(p[0]) === Math.abs(p[1])) p[0] = p[0] > 0 ? p[0] + 1 : p[0] - 1;
    var q = ROT[k][1](p);
    return mcq(r, 'The point ' + pt(p[0], p[1]) + ' is rotated ' + ROT[k][0] + ' about the origin. What are the coordinates of its image?', pt(q[0], q[1]), popts(q, KEYS.filter(function (x) { return x !== k; }).map(function (x) { return ROT[x][1](p); }).concat([[p[1], p[0]], [-p[0], p[1]], [p[0], -p[1]]])),
      [k === 'half' ? 'A half-turn about the origin sends every point to the opposite side: both coordinates change sign.' : 'For a quarter-turn about the origin, the two coordinates swap places and one of them changes sign.', k === 'half' ? K(pt(p[0], p[1]) + ' → ' + pt(q[0], q[1])) : 'Sketch it to see which: the point moves from one quadrant to the next one ' + (k === 'cw' ? 'clockwise' : 'anticlockwise') + ', so it becomes ' + pt(q[0], q[1]) + '.', b(pt(q[0], q[1]))], 'Sketch the point and turn the page, or use tracing paper.');
  }
  function describeRotation(tier, r) {
    var k = r.pick(KEYS), T = [[1, 1], [4, 1], [1, 3]].map(function (p) { return [p[0] + r.int(0, 0), p[1]]; }), sh = r.int(0, 1), img; T = T.map(function (p) { return [p[0] + sh, p[1] + sh]; }); img = T.map(ROT[k][1]);
    return mcq(r, 'Shape A is rotated about the origin onto shape B. Describe the rotation.' + grid({ x: [-6, 6], y: [-6, 6], u: 19, axes: true, lab: 2 }, [{ poly: T, label: 'A' }, { poly: img, fill: '#f6cf6b', label: 'B' }]), '§' + ROT[k][0] + ' about (0, 0)', KEYS.filter(function (x) { return x !== k; }).map(function (x) { return '§' + ROT[x][0] + ' about (0, 0)'; }).concat(['§A reflection in the ' + I('y') + '-axis']),
      ['Shape A is in the top-right quadrant. Shape B is in the ' + (k === 'cw' ? 'bottom-right' : k === 'acw' ? 'top-left' : 'bottom-left') + ' quadrant.', k === 'half' ? 'It has turned through two quadrants: a half-turn. For 180° the direction does not matter.' : 'It has turned through one quadrant, going ' + (k === 'cw' ? 'clockwise.' : 'anticlockwise.'), b(ROT[k][0] + ' about (0, 0)')], 'Which quadrant has the shape moved to? Which way round did it go?');
  }
  /* ---------- reasoning ---------- */
  function rotateCentre(tier, r) {
    var k = r.pick(tier === 'H' ? KEYS : ['half', 'half', 'cw']), c = [r.int(-2, 3), r.int(-2, 3)], dx = r.nz(-4, 4), dy = r.nz(-4, 4); if (Math.abs(dx) === Math.abs(dy)) dy = dy > 0 ? dy + 1 : dy - 1;
    var p = [c[0] + dx, c[1] + dy], q = about(k, p, c);
    return mcq(r, 'The point ' + pt(p[0], p[1]) + ' is rotated ' + ROT[k][0] + ' about the point ' + pt(c[0], c[1]) + '. What are the coordinates of its image?', pt(q[0], q[1]), popts(q, [ROT[k][1](p), about(k === 'cw' ? 'acw' : 'cw', p, c), about(k === 'half' ? 'cw' : 'half', p, c), [-q[0], -q[1]], [2 * c[0] - p[0], p[1]]]),
      ['From the centre to the point is ' + dirWords(dx, dy) + '.', 'After the rotation, that journey becomes ' + dirWords(q[0] - c[0], q[1] - c[1]) + '.', 'Measure it from the centre ' + pt(c[0], c[1]) + ': ' + b(pt(q[0], q[1]))], 'Work out the journey from the centre to the point, rotate that, then measure from the centre again.');
  }
  function equivalent(tier, r) {
    var t = r.pick([['270° clockwise', '90° anticlockwise'], ['270° anticlockwise', '90° clockwise'], ['180° clockwise', '180° anticlockwise'], ['360° clockwise', 'No change at all'], ['450° clockwise', '90° clockwise'], ['90° clockwise, done three times', '90° anticlockwise']]), all = ['90° clockwise', '90° anticlockwise', '180° anticlockwise', 'No change at all', '180° clockwise'];
    return mcq(r, 'Which of these has the same effect as a rotation of ' + t[0] + ' about the same centre?', '§' + t[1], all.filter(function (x) { return x !== t[1] && !(t[1].indexOf('180°') === 0 && x.indexOf('180°') === 0) && x !== t[0]; }).map(function (x) { return '§' + x; }),
      ['A full turn is 360°, which brings everything back to the start.', t[0].indexOf('three') > -1 ? 'Three quarter-turns clockwise is 270° clockwise, which leaves 90° to complete the circle the other way.' : t[0].indexOf('450') === 0 ? '450° is one full turn (360°) plus 90°.' : t[0].indexOf('360') === 0 ? 'A rotation of 360° is exactly one full turn.' : t[0].indexOf('180') === 0 ? 'A half-turn ends in the same place whichever way it goes.' : 'Going 270° one way is the same as going 360° − 270° = 90° the other way.', b(t[1])], 'How does it compare with a full turn of 360°?');
  }
  /* ---------- problem solving ---------- */
  function findCentre(tier, r) {
    var c = [r.int(-3, 3), r.int(-3, 3)], dx = r.nz(-4, 4), dy = r.nz(-4, 4), p = [c[0] + dx, c[1] + dy], q = [c[0] - dx, c[1] - dy];
    return mcq(r, 'A rotation of 180° moves the point ' + pt(p[0], p[1]) + ' to ' + pt(q[0], q[1]) + '. What is the centre of the rotation?', pt(c[0], c[1]), popts(c, [[0, 0], [p[0] + q[0], p[1] + q[1]], [dx, dy], [c[1], c[0]], [c[0] + 1, c[1]]]),
      ['In a half-turn, a point and its image are on opposite sides of the centre and the same distance from it.', 'So the centre is the midpoint: ' + K('(' + fr(f(p[0]) + ' + ' + Q.p(q[0]), 2) + ', ' + fr(f(p[1]) + ' + ' + Q.p(q[1]), 2) + ')'), b(pt(c[0], c[1]))], 'The centre is halfway between the point and its image.');
  }
  function fixedPoint(tier, r) {
    var c = [r.nz(-5, 5), r.nz(-5, 5)], k = r.pick(KEYS);
    return mcq(r, 'A shape is rotated ' + ROT[k][0] + ' about the point ' + pt(c[0], c[1]) + '. Which point does not move?', pt(c[0], c[1]), popts(c, [[0, 0], [-c[0], -c[1]], [c[1], c[0]], [c[0], -c[1]]]),
      ['Every point turns around the centre of rotation, like a wheel around its axle.', 'The centre itself is the only point that stays still.', b(pt(c[0], c[1]))], 'Think of a wheel. Which part of it does not travel anywhere?');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Rotate about the origin', gens: [rotateOrigin, describeRotation] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Other centres and equivalent turns', gens: [rotateCentre, equivalent] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Find the centre', gens: [findCentre, fixedPoint] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
