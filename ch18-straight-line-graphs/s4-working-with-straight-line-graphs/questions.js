/* Question generators for 18.4 Working with straight-line graphs. */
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
  /* ---------- fluency ---------- */
  function equationTwoPoints(tier, r) {
    var m = r.nz(-3, 3), c = r.int(-5, 5), x1 = r.int(-3, 1), x2 = x1 + r.int(1, 3);
    var opts = ['§' + lineEq(m, c), '§' + lineEq(-m, c), '§' + lineEq(m, -c + (c === 0 ? 2 : 0)), '§' + lineEq(m + 1, c)];
    return mcq(r, 'What is the equation of the line through (' + f(x1) + ', ' + f(m * x1 + c) + ') and (' + f(x2) + ', ' + f(m * x2 + c) + ')?', opts[0], opts.slice(1),
      ['Gradient: ' + K('(' + sg(m * x2 + c) + ' − ' + sg(m * x1 + c) + ') ÷ (' + sg(x2) + ' − ' + sg(x1) + ') = ' + f(m * (x2 - x1)) + ' ÷ ' + (x2 - x1) + ' = ' + f(m)), 'Substitute one point into ' + K(I('y') + ' = ' + E([[m, 'x']]) + ' + ' + I('c')) + ': ' + K(f(m * x1 + c) + ' = ' + f(m * x1) + ' + ' + I('c')) + ', so ' + I('c') + ' = ' + f(c) + '.', b(lineEq(m, c))], 'Find the gradient from the two points, then use one point to find c.');
  }
  function midpoint(tier, r) {
    var x1 = r.int(-6, 4), y1 = r.int(-6, 4), x2 = x1 + 2 * r.int(1, 4), y2 = y1 + 2 * r.nz(-3, 4), wantX = r.bool();
    return { text: 'A is the point (' + f(x1) + ', ' + f(y1) + ') and B is the point (' + f(x2) + ', ' + f(y2) + ').<br>What is the ' + b(I(wantX ? 'x' : 'y') + '-coordinate') + ' of the midpoint of AB?', kind: 'number', answer: wantX ? (x1 + x2) / 2 : (y1 + y2) / 2,
      steps: ['The midpoint is halfway between the points: take the mean of the ' + I('x') + '-coordinates and the mean of the ' + I('y') + '-coordinates.', wantX ? K('(' + sg(x1) + ' + ' + sg(x2) + ') ÷ 2 = ' + f(x1 + x2) + ' ÷ 2') : K('(' + sg(y1) + ' + ' + sg(y2) + ') ÷ 2 = ' + f(y1 + y2) + ' ÷ 2'), b(f(wantX ? (x1 + x2) / 2 : (y1 + y2) / 2)) + '. The midpoint is (' + f((x1 + x2) / 2) + ', ' + f((y1 + y2) / 2) + ').'], hint: function (given) { return given === (wantX ? (x2 - x1) / 2 : (y2 - y1) / 2) ? 'Add the coordinates and halve. Do not subtract.' : null; } };
  }
  function xIntercept(tier, r) {
    var m = r.nz(-4, 4), xi = r.nz(-5, 5), c = -m * xi;
    return { text: 'Where does the line ' + K(lineEq(m, c)) + ' cross the ' + I('x') + '-axis?<br>Give the ' + I('x') + '-coordinate.', kind: 'number', answer: xi,
      steps: ['On the ' + I('x') + '-axis, ' + I('y') + ' = 0: ' + K('0 = ' + E([[m, 'x'], [c, '']])), K(E([[m, 'x']]) + ' = ' + f(-c)), I('x') + ' = ' + b(f(xi))], hint: function (given) { return given === c ? 'That is the y-intercept. Set y equal to 0 and solve.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function intersection(tier, r) {
    var m1 = r.nz(-3, 3), m2; do { m2 = r.nz(-3, 3); } while (m2 === m1); var x = r.int(-3, 4), y = r.int(-4, 5), c1 = y - m1 * x, c2 = y - m2 * x, wantX = r.bool();
    return { text: 'The lines ' + K(lineEq(m1, c1)) + ' and ' + K(lineEq(m2, c2)) + ' cross at one point.<br>What is the ' + b(I(wantX ? 'x' : 'y') + '-coordinate') + ' of that point?', kind: 'number', answer: wantX ? x : y,
      steps: ['At the crossing point both lines have the same ' + I('y') + ': ' + K(E([[m1, 'x'], [c1, '']]) + ' = ' + E([[m2, 'x'], [c2, '']])), 'Collect terms: ' + K(E([[m1 - m2, 'x']]) + ' = ' + f(c2 - c1)) + ', so ' + I('x') + ' = ' + f(x) + '.', 'Substitute into the first line: ' + I('y') + ' = ' + f(y) + '. The ' + I(wantX ? 'x' : 'y') + '-coordinate is ' + b(f(wantX ? x : y)) + '.'], hint: function (given) { return given === (wantX ? y : x) && x !== y ? 'That is the other coordinate.' : null; } };
  }
  function readGradientContext(tier, r) {
    var speed = r.int(2, 9) * 10, t = r.int(2, 5);
    return { text: 'A distance-time graph for a car is a straight line through (0, 0) and (' + t + ', ' + speed * t + '), with time in hours along the bottom and distance in kilometres up the side.<br>What is the speed of the car, in km/h?', kind: 'number', unit: 'km/h', answer: speed,
      steps: ['On a distance-time graph, the gradient is the speed.', 'Gradient = change in distance ÷ change in time = ' + K(speed * t + ' ÷ ' + t), b(speed) + ' km/h'], hint: function () { return 'Speed is the gradient: distance divided by time.'; } };
  }
  function collinear(tier, r) {
    var m = r.nz(-3, 3), c = r.int(-4, 4), xs = [r.int(-4, -1), r.int(0, 2), r.int(3, 6)], on = r.bool(), y3 = m * xs[2] + c + (on ? 0 : r.pick([-2, -1, 1, 2]));
    return mcq(r, 'Do the points (' + f(xs[0]) + ', ' + f(m * xs[0] + c) + '), (' + f(xs[1]) + ', ' + f(m * xs[1] + c) + ') and (' + f(xs[2]) + ', ' + f(y3) + ') lie on one straight line?', on ? '§Yes, the gradient is the same between each pair' : '§No, the gradients between the pairs are different', [on ? '§No, the gradients between the pairs are different' : '§Yes, the gradient is the same between each pair', '§It is impossible to tell without plotting them'],
      ['Gradient between the first two points: ' + K(f(m * (xs[1] - xs[0])) + ' ÷ ' + (xs[1] - xs[0]) + ' = ' + f(m)), 'Gradient between the last two points: ' + K(f(y3 - (m * xs[1] + c)) + ' ÷ ' + (xs[2] - xs[1])) + (on ? ' = ' + f(m) : ', which is not ' + f(m)) + '.', on ? b('Yes') + ', the three points are in a straight line.' : b('No') + ', the line would have to bend at the middle point.'], 'Compare the gradient from the first point to the second with the gradient from the second to the third.');
  }
  /* ---------- problem solving ---------- */
  function length(tier, r) {
    var t = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [12, 5, 13]]), x1 = r.int(-5, 0), y1 = r.int(-5, 0), sx = r.pick([1, 1, -1]) , x2 = x1 + t[0], y2 = y1 + t[1];
    if (tier !== 'H') { var horiz = r.bool(), len = r.int(3, 9);
      return { text: 'P is the point (' + f(x1) + ', ' + f(y1) + ') and Q is the point (' + f(horiz ? x1 + len : x1) + ', ' + f(horiz ? y1 : y1 + len) + ').<br>How long is the line segment PQ?', kind: 'number', unit: 'units', answer: len,
        steps: ['The two points have the same ' + I(horiz ? 'y' : 'x') + '-coordinate, so PQ is ' + (horiz ? 'horizontal' : 'vertical') + '.', 'Its length is the difference between the ' + I(horiz ? 'x' : 'y') + '-coordinates: ' + K(sg(horiz ? x1 + len : y1 + len) + ' − ' + sg(horiz ? x1 : y1)), b(len) + ' units'], hint: function () { return 'Which coordinate changes? Subtract to find how far.'; } }; }
    return { text: 'A is the point (' + f(x1) + ', ' + f(y1) + ') and B is the point (' + f(x2) + ', ' + f(y2) + ').<br>What is the length of AB?', kind: 'number', unit: 'units', answer: t[2],
      steps: ['Draw a right-angled triangle with AB as the hypotenuse. Across: ' + K(sg(x2) + ' − ' + sg(x1) + ' = ' + t[0]) + '. Up: ' + K(sg(y2) + ' − ' + sg(y1) + ' = ' + t[1]) + '.', 'Pythagoras: ' + K('AB² = ' + t[0] + '² + ' + t[1] + '² = ' + (t[0] * t[0] + t[1] * t[1])).replace(/<i>([AB])<\/i>/g, '$1'), 'AB = √' + t[2] * t[2] + ' = ' + b(t[2]) + ' units'], hint: function (given) { return given === t[0] + t[1] ? 'Use Pythagoras: square the two distances, add, then take the square root.' : null; } };
  }
  function costLines(tier, r) {
    var f1 = r.int(3, 9) * 5, r1 = r.int(2, 5), r2 = r1 + r.int(1, 4), n = r.int(2, 9), f2 = f1 - (r2 - r1) * n;
    if (f2 < 0) return costLines(tier, r);
    return { text: 'Two taxi firms’ fares are shown by the lines ' + K(I('C') + ' = ' + r1 + I('m') + ' + ' + f1) + ' and ' + K(I('C') + ' = ' + r2 + I('m') + (f2 ? ' + ' + f2 : '')) + ', where ' + I('m') + ' is the number of miles.<br>At how many miles do the two lines cross?', kind: 'number', unit: 'miles', answer: n,
      steps: ['The lines cross where the fares are equal: ' + K(r1 + I('m') + ' + ' + f1 + ' = ' + r2 + I('m') + (f2 ? ' + ' + f2 : '')), K((f1 - f2) + ' = ' + (r2 - r1) + I('m')), I('m') + ' = ' + b(n) + ' miles, where both fares are £' + (r1 * n + f1) + '.'], hint: function () { return 'Set the two expressions equal and solve.'; } };
  }
  function triangleArea(tier, r) {
    var a = r.int(2, 6), k = r.int(1, 4), c = 2 * k, xi = c;      // line y = −(c/xi)... use y = −x·(c/a) with intercepts (a,0) and (0,c)
    var m = [-c, a], g2 = Q.gcd(c, a);
    return { text: 'A straight line crosses the ' + I('x') + '-axis at (' + a + ', 0) and the ' + I('y') + '-axis at (0, ' + c + ').' + grid([{ m: -c / a, c: c }, { pt: [a, 0] }, { pt: [0, c] }], Math.max(a, c) > 5 ? Math.max(a, c) : 5) + 'What is the area of the triangle formed by the line and the two axes?', kind: 'number', unit: 'square units', answer: a * c / 2,
      steps: ['The triangle has a right angle at the origin. Its base along the ' + I('x') + '-axis is ' + a + ' and its height along the ' + I('y') + '-axis is ' + c + '.', K(Q.frac(1, 2) + ' × ' + a + ' × ' + c), b(a * c / 2) + ' square units'], hint: function (given) { return given === a * c ? 'It is a triangle, so halve the base × height.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Equations, midpoints, intercepts', gens: [equationTwoPoints, midpoint, xIntercept] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Crossing points and gradients', gens: [intersection, readGradientContext, collinear] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Lengths, costs and areas', gens: [length, costLines, triangleArea] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
