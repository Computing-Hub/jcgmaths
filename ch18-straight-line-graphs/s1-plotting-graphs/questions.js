/* Question generators for 18.1 Plotting graphs. */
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
  function sg(n) { return n < 0 ? '(' + f(n) + ')' : String(n); }
  // the equation y = mx + c written neatly; m and c are whole numbers unless given as [numerator, denominator]
  function lineEq(m, c) {
    var mx = Array.isArray(m) ? (m[0] < 0 ? '−' : '') + fr(Math.abs(m[0]), m[1]) + I('x') : m === 0 ? '' : (m === 1 ? '' : m === -1 ? '−' : f(m)) + I('x');
    var cc = c === 0 ? '' : mx ? (c < 0 ? ' − ' : ' + ') + Math.abs(c) : f(c);
    return I('y') + ' = ' + (mx + cc || '0');
  }
  // a small coordinate grid from −R to R for question text. items: {m, c} line, {vx} vertical line, {pt: [x, y], label}, {seg: [x1, y1, x2, y2]}
  function grid(items, R) {
    R = R || 5; var u = 15, pad = 16, S = 2 * R * u + 2 * pad, o = '', i;
    function X(x) { return pad + (x + R) * u; } function Y(y) { return pad + (R - y) * u; }
    for (i = -R; i <= R; i++) o += '<path d="M' + X(i) + ' ' + Y(-R) + 'V' + Y(R) + 'M' + X(-R) + ' ' + Y(i) + 'H' + X(R) + '" style="stroke:#d9d4c4;stroke-width:1;fill:none"/>';
    o += '<path d="M' + X(-R) + ' ' + Y(0) + 'H' + X(R) + 'M' + X(0) + ' ' + Y(-R) + 'V' + Y(R) + '" style="stroke:#1d2733;stroke-width:1.8;fill:none"/>';
    for (i = -R; i <= R; i++) if (i !== 0 && (i % 2 === 0 || R <= 5)) o += '<text x="' + X(i) + '" y="' + (Y(0) + 11) + '" style="font:9px ui-monospace,monospace;fill:#55606d;text-anchor:middle">' + f(i) + '</text><text x="' + (X(0) - 4) + '" y="' + (Y(i) + 3) + '" style="font:9px ui-monospace,monospace;fill:#55606d;text-anchor:end">' + f(i) + '</text>';
    o += '<text x="' + (X(R) + 9) + '" y="' + (Y(0) + 4) + '" style="font:italic 11px Georgia,serif;fill:#1d2733;text-anchor:middle">x</text><text x="' + X(0) + '" y="' + (Y(R) - 5) + '" style="font:italic 11px Georgia,serif;fill:#1d2733;text-anchor:middle">y</text>';
    var cols = ['#0f766e', '#d2472a', '#6b4a8a'], n = 0;
    items.forEach(function (it2) {
      if (it2.vx !== undefined) { o += '<path d="M' + X(it2.vx) + ' ' + Y(-R) + 'V' + Y(R) + '" style="stroke:' + cols[n++ % 3] + ';stroke-width:2.5;fill:none"/>'; return; }
      if (it2.m !== undefined) {
        var x1 = -R, x2 = R;
        if (it2.m !== 0) { var xa = (-R - it2.c) / it2.m, xb = (R - it2.c) / it2.m; x1 = Math.max(x1, Math.min(xa, xb)); x2 = Math.min(x2, Math.max(xa, xb)); }
        o += '<path d="M' + X(x1).toFixed(1) + ' ' + Y(it2.m * x1 + it2.c).toFixed(1) + 'L' + X(x2).toFixed(1) + ' ' + Y(it2.m * x2 + it2.c).toFixed(1) + '" style="stroke:' + cols[n++ % 3] + ';stroke-width:2.5;fill:none;stroke-linecap:round"/>'; return;
      }
      if (it2.seg) { o += '<path d="M' + X(it2.seg[0]) + ' ' + Y(it2.seg[1]) + 'L' + X(it2.seg[2]) + ' ' + Y(it2.seg[3]) + '" style="stroke:#0f766e;stroke-width:2.5;fill:none;stroke-linecap:round"/>'; return; }
      if (it2.pt) { o += '<circle cx="' + X(it2.pt[0]) + '" cy="' + Y(it2.pt[1]) + '" r="4" style="fill:#f6a623;stroke:#1d2733;stroke-width:1.5"/>' + (it2.label ? '<text x="' + (X(it2.pt[0]) + 8) + '" y="' + (Y(it2.pt[1]) - 6) + '" style="font:700 11px ui-monospace,monospace;fill:#1d2733">' + it2.label + '</text>' : ''); }
    });
    return '<svg viewBox="0 0 ' + S + ' ' + S + '" style="display:block;max-width:' + Math.round(S / 15) + 'rem;margin:.5rem auto" role="img" aria-label="A coordinate grid">' + o + '</svg>';
  }
  function mc0(tier, r) { var m = tier === 'H' ? r.nz(-4, 4) : r.int(1, 4), c = r.int(-4, 4); return [m, c]; }
  /* ---------- fluency ---------- */
  function tableValue(tier, r) {
    var t = mc0(tier, r), m = t[0], c = t[1], x = r.int(-3, 4);
    return { text: 'A table of values is being completed for ' + K(lineEq(m, c)) + '.<br>What is the value of ' + I('y') + ' when ' + I('x') + ' = ' + f(x) + '?', kind: 'number', answer: m * x + c,
      steps: ['Substitute ' + I('x') + ' = ' + f(x) + ': ' + K(I('y') + ' = ' + sg(m) + ' × ' + sg(x) + (c < 0 ? ' − ' : ' + ') + Math.abs(c)), K(sg(m) + ' × ' + sg(x) + ' = ' + f(m * x)), I('y') + ' = ' + b(f(m * x + c)) + ', so the point (' + f(x) + ', ' + f(m * x + c) + ') is on the line.'], hint: function () { return 'Multiply first, then ' + (c < 0 ? 'subtract' : 'add') + '. Take care with negative numbers.'; } };
  }
  function readGraph(tier, r) {
    var m = r.pick([1, 2, -1, -2]), c = r.int(-2, 2), xs = [-2, -1, 0, 1, 2].filter(function (x) { return Math.abs(m * x + c) <= 5; }), x = r.pick(xs), wantY = r.bool();
    return { text: 'The graph shows a straight line.' + grid([{ m: m, c: c }]) + (wantY ? 'What is the value of ' + I('y') + ' when ' + I('x') + ' = ' + f(x) + '?' : 'What is the value of ' + I('x') + ' when ' + I('y') + ' = ' + f(m * x + c) + '?'), kind: 'number', answer: wantY ? m * x + c : x,
      steps: wantY ? ['Find ' + f(x) + ' on the ' + I('x') + '-axis and go straight up or down to the line.', 'Then read across to the ' + I('y') + '-axis.', I('y') + ' = ' + b(f(m * x + c))] : ['Find ' + f(m * x + c) + ' on the ' + I('y') + '-axis and go straight across to the line.', 'Then read up or down to the ' + I('x') + '-axis.', I('x') + ' = ' + b(f(x))], hint: function (given) { return given === (wantY ? x : m * x + c) && x !== m * x + c ? 'Check which axis you are reading from and which you are reading to.' : null; } };
  }
  function special(tier, r) {
    var k = r.nz(-4, 4), vert = r.bool(), right = vert ? I('x') + ' = ' + f(k) : I('y') + ' = ' + f(k);
    return mcq(r, 'What is the equation of this line?' + grid([vert ? { vx: k } : { m: 0, c: k }]), '§' + right, ['§' + (vert ? I('y') + ' = ' + f(k) : I('x') + ' = ' + f(k)), '§' + I('y') + ' = ' + I('x') + (k < 0 ? ' − ' : ' + ') + Math.abs(k), '§' + I('y') + ' = ' + f(k) + I('x')],
      ['Pick some points on the line and look at their coordinates, for example (' + (vert ? f(k) + ', 0), (' + f(k) + ', 2), (' + f(k) + ', −3' : '0, ' + f(k) + '), (2, ' + f(k) + '), (−3, ' + f(k)) + ').', 'Every point has ' + (vert ? I('x') : I('y')) + ' equal to ' + f(k) + '. The other coordinate can be anything.', 'The line is ' + b(right) + '. ' + (vert ? 'Lines of the form ' + I('x') + ' = a number are vertical.' : 'Lines of the form ' + I('y') + ' = a number are horizontal.')], 'What do all the points on the line have in common?');
  }
  /* ---------- reasoning ---------- */
  function onLine(tier, r) {
    var t = mc0(tier, r), m = t[0], c = t[1], x = r.int(-3, 5), on = r.bool(), y = on ? m * x + c : m * x + c + r.pick([-2, -1, 1, 2]);
    return mcq(r, 'Does the point (' + f(x) + ', ' + f(y) + ') lie on the line ' + K(lineEq(m, c)) + '?', on ? '§Yes' : '§No, when ' + I('x') + ' = ' + f(x) + ' the line has ' + I('y') + ' = ' + f(m * x + c), on ? ['§No, when ' + I('x') + ' = ' + f(x) + ' the line has ' + I('y') + ' = ' + f(m * x + c + 1), '§No, when ' + I('x') + ' = ' + f(x) + ' the line has ' + I('y') + ' = ' + f(m * x - c + (c === 0 ? 2 : 0))] : ['§Yes', '§It is impossible to tell without drawing the graph'],
      ['Substitute the ' + I('x') + '-coordinate into the equation: ' + K(sg(m) + ' × ' + sg(x) + (c < 0 ? ' − ' : ' + ') + Math.abs(c) + ' = ' + f(m * x + c)), 'The line passes through (' + f(x) + ', ' + f(m * x + c) + ').', on ? b('Yes') + ', the point is on the line.' : b('No') + ', the point has ' + I('y') + ' = ' + f(y) + ', so it is ' + (y > m * x + c ? 'above' : 'below') + ' the line.'], 'Put the x-coordinate into the equation and see whether you get the y-coordinate.');
  }
  function whichPoint(tier, r) {
    var t = mc0(tier, r), m = t[0], c = t[1], x = r.int(-2, 4), pts = [[x, m * x + c], [x + 1, m * x + c], [m * x + c, x], [x, m * x - c + (c === 0 ? 1 : 0)]];
    var labels = pts.map(function (p) { return '§(' + f(p[0]) + ', ' + f(p[1]) + ')'; });
    if (labels.filter(function (l, i) { return labels.indexOf(l) === i; }).length < 4 || pts.slice(1).some(function (p) { return m * p[0] + c === p[1]; })) return whichPoint(tier, r);
    return mcq(r, 'Which of these points lies on the line ' + K(lineEq(m, c)) + '?', labels[0], labels.slice(1),
      ['Test each point: substitute its ' + I('x') + '-coordinate and compare with its ' + I('y') + '-coordinate.', 'For ' + I('x') + ' = ' + f(x) + ': ' + K(sg(m) + ' × ' + sg(x) + (c < 0 ? ' − ' : ' + ') + Math.abs(c) + ' = ' + f(m * x + c)), b('(' + f(x) + ', ' + f(m * x + c) + ')') + ' is on the line.'], 'A point is on the line if its coordinates fit the equation.');
  }
  function howManyPoints(tier, r) {
    return mcq(r, 'What is the smallest number of points needed to draw a straight-line graph, and why is it sensible to plot one more?', '§Two points fix the line; a third is a check', ['§One point fixes the line; a second is a check', '§Three points fix the line; a fourth is a check', '§Ten points are always needed'],
      ['Exactly one straight line passes through any two points.', 'If a third plotted point is not in line with the other two, one of the values has been worked out wrongly.', b('Two points fix the line; a third is a check') + '.'], 'How many straight lines can you draw through two given points?');
  }
  /* ---------- problem solving ---------- */
  function yIntercept(tier, r) {
    var t = mc0(tier, r), m = t[0], c = t[1] || 3, wantX = tier === 'H' && r.bool(), xi = r.nz(-4, 4);
    if (wantX) { c = -m * xi; return { text: 'Where does the line ' + K(lineEq(m, c)) + ' cross the ' + I('x') + '-axis?<br>Give the ' + I('x') + '-coordinate.', kind: 'number', answer: xi,
      steps: ['On the ' + I('x') + '-axis, ' + I('y') + ' = 0. Solve ' + K('0 = ' + lineEq(m, c).replace(I('y') + ' = ', '')), K(E([[m, 'x']]) + ' = ' + f(-c)), I('x') + ' = ' + b(f(xi)) + ', so the line crosses at (' + f(xi) + ', 0).'], hint: function (given) { return given === c ? 'That is where it crosses the y-axis. On the x-axis, y is 0.' : null; } }; }
    return { text: 'Where does the line ' + K(lineEq(m, c)) + ' cross the ' + I('y') + '-axis?<br>Give the ' + I('y') + '-coordinate.', kind: 'number', answer: c,
      steps: ['On the ' + I('y') + '-axis, ' + I('x') + ' = 0.', 'Substitute: ' + K(sg(m) + ' × 0' + (c < 0 ? ' − ' : ' + ') + Math.abs(c) + ' = ' + f(c)), 'The line crosses at (0, ' + f(c) + '): ' + I('y') + ' = ' + b(f(c))], hint: function () { return 'Every point on the y-axis has x = 0.'; } };
  }
  function missingCoordinate(tier, r) {
    var t = mc0(tier, r), m = t[0], c = t[1], x = r.int(-3, 5), wantX = r.bool();
    return wantX ? { text: 'The point (' + I('k') + ', ' + f(m * x + c) + ') lies on the line ' + K(lineEq(m, c)) + '.<br>Find the value of ' + I('k') + '.', kind: 'number', answer: x,
        steps: ['Substitute ' + I('y') + ' = ' + f(m * x + c) + ' and ' + I('x') + ' = ' + I('k') + ': ' + K(f(m * x + c) + ' = ' + E([[m, 'k'], [c, '']])), K(E([[m, 'k']]) + ' = ' + f(m * x)), I('k') + ' = ' + b(f(x))], hint: function () { return 'The first coordinate is x. Put the y-value into the equation and solve.'; } }
      : { text: 'The point (' + f(x) + ', ' + I('k') + ') lies on the line ' + K(lineEq(m, c)) + '.<br>Find the value of ' + I('k') + '.', kind: 'number', answer: m * x + c,
        steps: ['The second coordinate is the ' + I('y') + ' value when ' + I('x') + ' = ' + f(x) + '.', K(sg(m) + ' × ' + sg(x) + (c < 0 ? ' − ' : ' + ') + Math.abs(c)), I('k') + ' = ' + b(f(m * x + c))], hint: function () { return 'Substitute x = ' + f(x) + ' into the equation.'; } };
  }
  function crossing(tier, r) {
    var k = r.int(-3, 4), t = mc0(tier, r), m = t[0], c = t[1];
    return { text: 'The line ' + K(lineEq(m, c)) + ' crosses the vertical line ' + K(I('x') + ' = ' + f(k)) + '.<br>What is the ' + I('y') + '-coordinate of the crossing point?', kind: 'number', answer: m * k + c,
      steps: ['Every point on ' + K(I('x') + ' = ' + f(k)) + ' has ' + I('x') + '-coordinate ' + f(k) + '.', 'Substitute into the other line: ' + K(sg(m) + ' × ' + sg(k) + (c < 0 ? ' − ' : ' + ') + Math.abs(c)), I('y') + ' = ' + b(f(m * k + c)) + ', so they cross at (' + f(k) + ', ' + f(m * k + c) + ').'], hint: function () { return 'At the crossing point x = ' + f(k) + '.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Tables of values and reading graphs', gens: [tableValue, readGraph, special] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Is the point on the line?', gens: [onLine, whichPoint, howManyPoints] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Crossing points and unknown coordinates', gens: [yIntercept, missingCoordinate, crossing] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
