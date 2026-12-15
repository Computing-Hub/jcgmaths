/* Question generators for 29.2 Translations. */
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
  function translatePoint(tier, r) {
    var p = [r.int(-6, 6), r.int(-6, 6)], a = r.nz(-7, 7), c = r.nz(-7, 7), q = [p[0] + a, p[1] + c];
    return mcq(r, 'The point ' + pt(p[0], p[1]) + ' is translated by the vector ' + cv(a, c) + '. What are the coordinates of its image?', pt(q[0], q[1]), popts(q, [[p[0] - a, p[1] - c], [p[0] + c, p[1] + a], [p[0] + a, p[1] - c], [p[0] - a, p[1] + c]]),
      ['Add the top number to the ' + I('x') + '-coordinate: ' + K(f(p[0]) + ' + ' + Q.p(a) + ' = ' + f(q[0])), 'Add the bottom number to the ' + I('y') + '-coordinate: ' + K(f(p[1]) + ' + ' + Q.p(c) + ' = ' + f(q[1])), b(pt(q[0], q[1]))], 'Top number moves it across, bottom number moves it up or down.');
  }
  function describeTranslation(tier, r) {
    var a = r.nz(-6, 6), c = r.nz(-5, 5), ox = a > 0 ? r.int(-6, 3 - a) : r.int(-6 - a, 3), oy = c > 0 ? r.int(-5, 3 - c) : r.int(-5 - c, 3), P = [[0, 0], [3, 0], [3, 1], [1, 2]].map(function (p) { return [p[0] + ox, p[1] + oy]; }), Q2 = P.map(function (p) { return [p[0] + a, p[1] + c]; });
    return mcq(r, 'Describe the translation that takes shape A to shape B.' + grid({ x: [-7, 7], y: [-6, 6], u: 18, axes: true, lab: 2 }, [{ poly: P, label: 'A' }, { poly: Q2, fill: '#f6cf6b', label: 'B' }]), cv(a, c), vopts([a, c], [[-a, -c], [c, a], [a, -c], [-a, c], [a - 3, c]]),
      ['Follow one corner from A to its matching corner on B.', 'It moves ' + dirWords(a, c) + '.', b(cv(a, c))], 'Count how far one corner moves across, then up or down.');
  }
  /* ---------- reasoning ---------- */
  function reverse(tier, r) {
    var a = r.nz(-8, 8), c = r.nz(-8, 8);
    return mcq(r, 'A shape is translated by ' + cv(a, c) + '. Which translation would move it back to where it started?', cv(-a, -c), vopts([-a, -c], [[a, c], [c, a], [-a, c], [a, -c], [-c, -a]]),
      ['To undo a movement, go the same distance in the opposite direction.', 'Change the sign of both numbers.', b(cv(-a, -c))], 'Opposite direction means opposite signs.');
  }
  function findVector(tier, r) {
    var p = [r.int(-6, 6), r.int(-6, 6)], a = r.nz(-7, 7), c = r.nz(-7, 7), q = [p[0] + a, p[1] + c];
    return mcq(r, 'A translation moves the point ' + pt(p[0], p[1]) + ' to ' + pt(q[0], q[1]) + '. What is the vector of the translation?', cv(a, c), vopts([a, c], [[-a, -c], [p[0] + q[0], p[1] + q[1]], [c, a], [q[0], q[1]], [a, -c]]),
      ['Subtract the starting coordinates from the finishing coordinates.', K(f(q[0]) + ' − ' + Q.p(p[0]) + ' = ' + f(a)) + ' and ' + K(f(q[1]) + ' − ' + Q.p(p[1]) + ' = ' + f(c)), b(cv(a, c))], 'Image minus original.');
  }
  /* ---------- problem solving ---------- */
  function twoTranslations(tier, r) {
    var a = [r.nz(-6, 6), r.nz(-6, 6)], c = [r.nz(-6, 6), r.nz(-6, 6)], s = [a[0] + c[0], a[1] + c[1]];
    return mcq(r, 'A shape is translated by ' + cv(a[0], a[1]) + ' and then by ' + cv(c[0], c[1]) + '. Which single translation has the same effect?', cv(s[0], s[1]), vopts(s, [[a[0] - c[0], a[1] - c[1]], [a[0] * c[0], a[1] * c[1]], [s[1], s[0]], [-s[0], -s[1]], [s[0], a[1] - c[1]]]),
      ['One translation followed by another is the same as adding the two vectors.', K(f(a[0]) + ' + ' + Q.p(c[0]) + ' = ' + f(s[0])) + ' and ' + K(f(a[1]) + ' + ' + Q.p(c[1]) + ' = ' + f(s[1])), b(cv(s[0], s[1]))], 'Add the top numbers, and add the bottom numbers.');
  }
  function originalPoint(tier, r) {
    var p = [r.int(-6, 6), r.int(-6, 6)], a = r.nz(-7, 7), c = r.nz(-7, 7), q = [p[0] + a, p[1] + c];
    return mcq(r, 'After a translation by ' + cv(a, c) + ', a point is at ' + pt(q[0], q[1]) + '. Where was the point before the translation?', pt(p[0], p[1]), popts(p, [[q[0] + a, q[1] + c], [q[0] - c, q[1] - a], [q[0] - a, q[1] + c], [a, c], [q[0] + a, q[1] - c]]),
      ['Work backwards: subtract the vector from the image.', K(f(q[0]) + ' − ' + Q.p(a) + ' = ' + f(p[0])) + ' and ' + K(f(q[1]) + ' − ' + Q.p(c) + ' = ' + f(p[1])), b(pt(p[0], p[1]))], 'Undo the translation by subtracting.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Translate and describe', gens: [translatePoint, describeTranslation] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Reverse and find the vector', gens: [reverse, findVector] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Combining and working backwards', gens: [twoTranslations, originalPoint] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
