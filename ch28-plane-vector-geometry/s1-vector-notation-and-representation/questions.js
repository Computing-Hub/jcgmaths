/* Question generators for 28.1 Vector notation and representation. */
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
  /* ---------- fluency ---------- */
  function readVector(tier, r) {
    var a = r.nz(-4, 4), c = r.nz(-3, 3), x1 = a > 0 ? r.int(-4, 4 - a) : r.int(-4 - a, 4), y1 = c > 0 ? r.int(-3, 3 - c) : r.int(-3 - c, 3);
    return mcq(r, 'Write the vector shown as a column vector.' + grid({ x: [-5, 5], y: [-4, 4] }, [{ arrow: [x1, y1, x1 + a, y1 + c] }]), cv(a, c), vopts([a, c], [[c, a], [-a, -c], [a, -c], [-a, c], [a + 1, c]]),
      ['Start at the tail of the arrow and count the squares to its tip: ' + dirWords(a, c) + '.', 'The top number is the movement across (right is positive). The bottom number is the movement up (down is negative).', b(cv(a, c))], 'Across first, then up or down. Check which end has the arrowhead.');
  }
  function meaning(tier, r) {
    var a = r.nz(-9, 9), c = r.nz(-9, 9);
    return mcq(r, 'What movement does the vector ' + cv(a, c) + ' describe?', '§' + dirWords(a, c), [[c, a], [-a, c], [a, -c], [-a, -c]].filter(function (w) { return !(w[0] === a && w[1] === c); }).map(function (w) { return '§' + dirWords(w[0], w[1]); }),
      ['The top number is horizontal: ' + (a > 0 ? 'positive means right.' : 'negative means left.'), 'The bottom number is vertical: ' + (c > 0 ? 'positive means up.' : 'negative means down.'), b(dirWords(a, c))], 'Top number: across. Bottom number: up or down.');
  }
  /* ---------- reasoning ---------- */
  function endPoint(tier, r) {
    var x = r.int(-5, 5), y = r.int(-5, 5), a = r.nz(-6, 6), c = r.nz(-6, 6);
    return mcq(r, 'A point starts at ' + pt(x, y) + ' and moves by the vector ' + cv(a, c) + '. Where does it finish?', pt(x + a, y + c), popts([x + a, y + c], [[x - a, y - c], [x + c, y + a], [x + a, y - c], [a, c], [x - a, y + c]]),
      ['Add the top number to the ' + I('x') + '-coordinate: ' + K(f(x) + ' + ' + Q.p(a) + ' = ' + f(x + a)), 'Add the bottom number to the ' + I('y') + '-coordinate: ' + K(f(y) + ' + ' + Q.p(c) + ' = ' + f(y + c)), b(pt(x + a, y + c))], 'Add the vector to the coordinates, top to x and bottom to y.');
  }
  function fromPoints(tier, r) {
    var x1 = r.int(-5, 5), y1 = r.int(-5, 5), a = r.nz(-6, 6), c = r.nz(-6, 6), x2 = x1 + a, y2 = y1 + c;
    return mcq(r, I('A') + ' is the point ' + pt(x1, y1) + ' and ' + I('B') + ' is the point ' + pt(x2, y2) + '. Write the vector ' + arr('AB') + ' as a column vector.', cv(a, c), vopts([a, c], [[-a, -c], [x1 + x2, y1 + y2], [c, a], [x2, y2], [a, -c]]),
      [arr('AB') + ' is the journey from ' + I('A') + ' to ' + I('B') + ': finish minus start.', K(f(x2) + ' − ' + Q.p(x1) + ' = ' + f(a)) + ' and ' + K(f(y2) + ' − ' + Q.p(y1) + ' = ' + f(c)), b(cv(a, c))], 'Subtract the coordinates of A from the coordinates of B.');
  }
  /* ---------- problem solving ---------- */
  function parallelTo(tier, r) {
    var a = r.nz(-3, 3), c = r.nz(-3, 3), k = r.pick([2, 3, -1, -2, 4]); if (Math.abs(a) === Math.abs(c)) c = c > 0 ? c + 1 : c - 1;
    return mcq(r, 'Which of these vectors is parallel to ' + cv(a, c) + '?', cv(k * a, k * c), vopts([k * a, k * c], [[k * a, c], [a + k, c + k], [c, a], [k * a, -k * c], [a, k * c]]),
      ['Parallel vectors are multiples of each other: both numbers are multiplied by the same amount.', K(f(a) + ' × ' + Q.p(k) + ' = ' + f(k * a)) + ' and ' + K(f(c) + ' × ' + Q.p(k) + ' = ' + f(k * c)) + (k < 0 ? '. A negative multiple points the opposite way but is still parallel.' : '.'), b(cv(k * a, k * c))], 'Look for a vector where both numbers have been multiplied by the same thing.');
  }
  function magnitude(tier, r) {
    var t = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [4, 3, 5], [12, 5, 13], [8, 6, 10], [9, 12, 15]]), a = t[0] * r.pick([-1, 1]), c = t[1] * r.pick([-1, 1]);
    return { text: 'Work out the length (magnitude) of the vector ' + cv(a, c) + '.', kind: 'number', answer: t[2],
      steps: ['The vector goes ' + dirWords(a, c) + ', which makes a right-angled triangle. Its length is the hypotenuse.', K('√(' + Q.p(a) + '² + ' + Q.p(c) + '²) = √(' + a * a + ' + ' + c * c + ') = √' + t[2] * t[2]), b(t[2])], hint: function (given) { return given === Math.abs(a) + Math.abs(c) ? 'That is the distance along the grid lines. The vector itself is the straight line.' : 'Use Pythagoras’ theorem.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Read and write column vectors', gens: [readVector, meaning] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Vectors between points', gens: [endPoint, fromPoints] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Parallel vectors and length', gens: [parallelTo, magnitude] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
