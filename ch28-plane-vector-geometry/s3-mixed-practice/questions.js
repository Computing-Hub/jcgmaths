/* Question generators for 28.3 Mixed practice. */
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
  function vec(r, m) { return [r.nz(-m, m), r.nz(-m, m)]; }
  /* ---------- fluency ---------- */
  function shapeMove(tier, r) {
    var a = r.nz(-5, 5), c = r.nz(-4, 4), T = [[0, 0], [2, 0], [0, 1]], ox = a > 0 ? r.int(-6, 4 - a) : r.int(-6 - a, 4), oy = c > 0 ? r.int(-5, 4 - c) : r.int(-5 - c, 4), P = T.map(function (p) { return [p[0] + ox, p[1] + oy]; }), Q2 = P.map(function (p) { return [p[0] + a, p[1] + c]; });
    return mcq(r, 'Shape A is translated to shape B. What is the vector of the translation?' + grid({ x: [-7, 7], y: [-6, 6], u: 18 }, [{ poly: P, label: 'A' }, { poly: Q2, fill: '#f6cf6b', label: 'B' }]), cv(a, c), vopts([a, c], [[-a, -c], [c, a], [a, -c], [-a, c], [a + 2, c]]),
      ['Pick one corner of A and find the matching corner of B.', 'It has moved ' + dirWords(a, c) + '.', b(cv(a, c))], 'Follow one corner from A to B. Do not count from the nearest edges of the shapes.');
  }
  function resultant(tier, r) {
    var a = vec(r, 6), c = vec(r, 6), e = vec(r, 4), top = r.bool(), i = top ? 0 : 1, v = a[i] + c[i] + e[i];
    return { text: 'A robot makes three moves: ' + cv(a[0], a[1]) + ', then ' + cv(c[0], c[1]) + ', then ' + cv(e[0], e[1]) + '.<br>One single vector would do the same job. What is its ' + b(top ? 'top' : 'bottom') + ' number?', kind: 'number', answer: v,
      steps: ['Add the ' + (top ? 'top' : 'bottom') + ' numbers of the three moves.', K(f(a[i]) + ' + ' + Q.p(c[i]) + ' + ' + Q.p(e[i])), b(f(v))], hint: function () { return 'Add the three ' + (top ? 'top' : 'bottom') + ' numbers, taking care with negatives.'; } };
  }
  /* ---------- reasoning ---------- */
  function backToStart(tier, r) {
    var a = vec(r, 6), c = vec(r, 6), s = [a[0] + c[0], a[1] + c[1]]; if (!s[0] && !s[1]) return backToStart(tier, r);
    return mcq(r, 'A boat moves by ' + cv(a[0], a[1]) + ' and then by ' + cv(c[0], c[1]) + '. Which vector takes it straight back to where it started?', cv(-s[0], -s[1]), vopts([-s[0], -s[1]], [s, [a[0] - c[0], a[1] - c[1]], [-s[1], -s[0]], [-s[0], s[1]], [s[0], -s[1]]]),
      ['Altogether the boat has moved ' + cv(s[0], s[1]) + '.', 'To undo that, reverse it: change the sign of both numbers.', b(cv(-s[0], -s[1]))], 'Find the total movement, then reverse it.');
  }
  function halfWay(tier, r) {
    var a = 2 * r.nz(-4, 4), c = 2 * r.nz(-4, 4);
    return mcq(r, arr('AB') + ' = ' + cv(a, c) + ' and ' + I('M') + ' is the midpoint of ' + I('AB') + '. Write down the vector ' + arr('AM') + '.', cv(a / 2, c / 2), vopts([a / 2, c / 2], [[2 * a, 2 * c], [-a / 2, -c / 2], [a, c / 2], [a / 2, c], [a - 2, c - 2]]),
      [I('M') + ' is halfway along, so ' + arr('AM') + ' is half of ' + arr('AB') + ' in the same direction.', 'Halve both numbers.', b(cv(a / 2, c / 2))], 'Half the journey means half of each number.');
  }
  /* ---------- problem solving ---------- */
  function fourthVertex(tier, r) {
    var A = [r.int(-4, 1), r.int(-4, 1)], u1 = [r.int(2, 5), r.int(0, 2)], u2 = [r.int(0, 2), r.int(2, 4)], B = [A[0] + u1[0], A[1] + u1[1]], D = [A[0] + u2[0], A[1] + u2[1]], Cc = [B[0] + u2[0], B[1] + u2[1]];
    return mcq(r, I('ABCD') + ' is a parallelogram. ' + I('A') + ' is ' + pt(A[0], A[1]) + ', ' + I('B') + ' is ' + pt(B[0], B[1]) + ' and ' + I('C') + ' is ' + pt(Cc[0], Cc[1]) + '. What are the coordinates of ' + I('D') + '?', pt(D[0], D[1]), popts(D, [[Cc[0] + u1[0], Cc[1] + u1[1]], [B[0] - u2[0], B[1] - u2[1]], [D[1], D[0]], [D[0] + 1, D[1]], [A[0] - u1[0], A[1] - u1[1]]]),
      ['Opposite sides of a parallelogram are equal and parallel, so the journey from ' + I('A') + ' to ' + I('D') + ' is the same vector as from ' + I('B') + ' to ' + I('C') + '.', arr('BC') + ' = ' + cv(u2[0], u2[1]) + '. Add it to ' + I('A') + ': ' + K('(' + f(A[0]) + ' + ' + u2[0] + ', ' + f(A[1]) + ' + ' + u2[1] + ')'), b(pt(D[0], D[1]))], 'Find the vector from B to C. The same vector goes from A to D.');
  }
  function whichParallel(tier, r) {
    var a = r.nz(-3, 3), c = r.nz(-3, 3), k = r.pick([2, 3, -2]); if (Math.abs(a) === Math.abs(c)) c += c > 0 ? 1 : -1;
    function pairT(p, q) { return cv(p[0], p[1]) + ' and ' + cv(q[0], q[1]); }
    return mcq(r, 'In which pair are the two vectors parallel?', pairT([a, c], [k * a, k * c]), [pairT([a, c], [c, a]), pairT([a, c], [a + 2, c + 2]), pairT([a, c], [k * a, -k * c])],
      ['Parallel vectors are multiples of one another.', K(f(a) + ' × ' + Q.p(k) + ' = ' + f(k * a)) + ' and ' + K(f(c) + ' × ' + Q.p(k) + ' = ' + f(k * c)) + ': both numbers are multiplied by ' + f(k) + '.', b(pairT([a, c], [k * a, k * c]))], 'Divide the matching numbers. Do you get the same answer for top and bottom?');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Moves on a grid', gens: [shapeMove, resultant] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Reversing and halving', gens: [backToStart, halfWay] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Parallelograms and parallel vectors', gens: [fourthVertex, whichParallel] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
