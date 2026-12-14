/* Question generators for 18.3 Parallel and perpendicular lines. */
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
  function sfr(n, dd) { var g2 = Q.gcd(Math.abs(n), dd); n /= g2; dd /= g2; return dd === 1 ? f(n) : (n < 0 ? '−' : '') + fr(Math.abs(n), dd); }
  /* ---------- fluency ---------- */
  function parallelGradient(tier, r) {
    var m = r.nz(-6, 6), c = r.int(-9, 9);
    return { text: 'A line is parallel to ' + K(lineEq(m, c)) + '.<br>What is its gradient?', kind: 'number', answer: m,
      steps: ['Parallel lines have the same steepness, so they have the same gradient.', 'The gradient of ' + K(lineEq(m, c)) + ' is ' + f(m) + '.', 'The parallel line also has gradient ' + b(f(m)) + '.'], hint: function (given) { return given === c ? 'That is the y-intercept. The gradient is the number multiplying x.' : null; } };
  }
  function whichParallel(tier, r) {
    var m = r.nz(-5, 5), c = r.int(-6, 6), c2; do { c2 = r.int(-8, 8); } while (c2 === c);
    var opts = ['§' + lineEq(m, c2), '§' + lineEq(-m, c), '§' + lineEq(c === 0 ? m + 1 : c, m), '§' + lineEq(m + (m === -1 ? 2 : 1), c)];
    if (opts.filter(function (o, i) { return opts.indexOf(o) === i; }).length < 4 || c === m) return whichParallel(tier, r);
    return mcq(r, 'Which of these lines is parallel to ' + K(lineEq(m, c)) + '?', opts[0], opts.slice(1),
      ['Parallel lines have equal gradients.', K(lineEq(m, c)) + ' has gradient ' + f(m) + '. Look for another line with ' + f(m) + ' multiplying ' + I('x') + '.', b(lineEq(m, c2)) + '. A line with the same ' + I('y') + '-intercept is not parallel: it crosses at that point.'], 'Compare the numbers multiplying x.');
  }
  function parallelThrough(tier, r) {
    var m = r.nz(-4, 4), c = r.int(-6, 6), x = r.nz(-4, 4), c2; do { c2 = r.int(-8, 8); } while (c2 === c); var y = m * x + c2;
    return { text: 'A line is parallel to ' + K(lineEq(m, c)) + ' and passes through (' + f(x) + ', ' + f(y) + '). Its equation is ' + K(I('y') + ' = ' + E([[m, 'x']]) + ' + ' + I('c')) + '.<br>Find the value of ' + I('c') + '.', kind: 'number', answer: c2,
      steps: ['Parallel means the same gradient, ' + f(m) + ', which is already in the equation.', 'Substitute the point: ' + K(f(y) + ' = ' + sg(m) + ' × ' + sg(x) + ' + ' + I('c')) + ', so ' + K(f(y) + ' = ' + f(m * x) + ' + ' + I('c')), I('c') + ' = ' + b(f(c2)) + '. The line is ' + K(lineEq(m, c2)) + '.'], hint: function (given) { return given === c ? 'A parallel line has the same gradient but a different intercept. Use the point to find it.' : null; } };
  }
  function perpGradient(tier, r) {
    if (tier !== 'H') return whichParallel(tier, r);
    var n, dd; do { n = r.nz(-5, 5); dd = r.int(1, 4); } while (Q.gcd(Math.abs(n), dd) !== 1 || (Math.abs(n) === 1 && dd === 1));
    var pn = -dd * (n < 0 ? -1 : 1), pd = Math.abs(n);       // perpendicular gradient −dd/n
    return { text: 'A line has gradient ' + sfr(n, dd) + '.<br>What is the gradient of a line perpendicular to it? Give your answer as a whole number or a fraction in its simplest form.', kind: 'fraction', answer: { n: pn, d: pd },
      steps: ['Perpendicular gradients multiply to −1. To find one from the other, turn it upside down and change the sign (the negative reciprocal).', 'Upside down: ' + sfr(dd * (n < 0 ? -1 : 1), Math.abs(n)) + '. Change the sign.', b(sfr(pn, pd)) + '. Check: ' + sfr(n, dd) + ' × ' + sfr(pn, pd) + ' = −1.'], hint: function (given) { return 'Flip the fraction and change its sign.'; } };
  }
  /* ---------- reasoning ---------- */
  function sameOrCross(tier, r) {
    var m = r.nz(-4, 4), c = r.int(-5, 5), par = r.bool(), m2 = par ? m : m + r.pick([-1, 1, 2]), c2 = c + r.pick([-3, 2, 4]);
    if (m2 === 0) m2 = m + 3;
    return mcq(r, 'Two lines have equations ' + K(lineEq(m, c)) + ' and ' + K(lineEq(m2, c2)) + '.<br>Which statement is true?', par ? '§They are parallel and never meet' : '§They cross at exactly one point', [par ? '§They cross at exactly one point' : '§They are parallel and never meet', '§They are the same line', '§They cross at two points'],
      ['Compare the gradients: ' + f(m) + ' and ' + f(m2) + '.', par ? 'The gradients are equal and the intercepts are different, so the lines run side by side.' : 'The gradients are different, so the lines are not parallel. Two straight lines that are not parallel meet exactly once.', par ? b('They are parallel and never meet') + '.' : b('They cross at exactly one point') + '.'], 'Equal gradients mean parallel lines.');
  }
  function perpCheck(tier, r) {
    if (tier !== 'H') { var k = r.nz(-4, 4), j = r.nz(-4, 4);
      return mcq(r, 'What is true about the lines ' + K(I('x') + ' = ' + f(k)) + ' and ' + K(I('y') + ' = ' + f(j)) + '?', '§They are perpendicular and cross at (' + f(k) + ', ' + f(j) + ')', ['§They are parallel', '§They are perpendicular and cross at (' + f(j) + ', ' + f(k) + ')', '§They are the same line'].filter(function (x) { return k !== j || x.indexOf('cross at') < 0; }),
        [K(I('x') + ' = ' + f(k)) + ' is a vertical line. ' + K(I('y') + ' = ' + f(j)) + ' is a horizontal line.', 'A vertical line and a horizontal line meet at right angles.', 'They cross where ' + I('x') + ' = ' + f(k) + ' and ' + I('y') + ' = ' + f(j) + ': ' + b('(' + f(k) + ', ' + f(j) + ')')], 'One line is vertical and the other horizontal.'); }
    var pairs = [[2, [-1, 2]], [3, [-1, 3]], [-2, [1, 2]], [4, [-1, 4]], [-3, [1, 3]]], p = r.pick(pairs), perp = r.bool(), m2 = perp ? p[1] : [-p[1][0], p[1][1]], c = r.int(-4, 4), c2 = r.int(-4, 4);
    return mcq(r, 'Are the lines ' + K(lineEq(p[0], c)) + ' and ' + K(lineEq(m2, c2)) + ' perpendicular?', perp ? '§Yes, because the gradients multiply to −1' : '§No, because the gradients multiply to 1, not −1', [perp ? '§No, because the gradients multiply to 1, not −1' : '§Yes, because the gradients multiply to −1', '§Yes, because one gradient is a fraction', '§No, because the intercepts are different'],
      ['The gradients are ' + f(p[0]) + ' and ' + sfr(m2[0], m2[1]) + '.', 'Multiply them: ' + f(p[0]) + ' × ' + sfr(m2[0], m2[1]) + ' = ' + (perp ? '−1' : '1') + '.', perp ? b('Yes') + ', the product is −1, so the lines are perpendicular.' : b('No') + ', the product must be −1. These lines slope the same way, so they cannot be at right angles.'], 'Multiply the two gradients.');
  }
  function fromPicture(tier, r) {
    var m = r.pick([1, 2, -1, -2]), c = r.pick([-2, -1, 0, 1]), c2 = c + r.pick([2, 3]);
    return { text: 'The two lines on this grid are parallel. The green line is ' + K(lineEq(m, c)) + '.' + grid([{ m: m, c: c }, { m: m, c: c2 }]) + 'The red line is ' + K(I('y') + ' = ' + E([[m, 'x']]) + ' + ' + I('c')) + '. What is the value of ' + I('c') + '?', kind: 'number', answer: c2,
      steps: ['Parallel lines share a gradient, ' + f(m) + ', so only the ' + I('y') + '-intercept differs.', 'Read where the red line crosses the ' + I('y') + '-axis: at ' + f(c2) + '.', I('c') + ' = ' + b(f(c2)) + ', so the red line is ' + K(lineEq(m, c2)) + '.'], hint: function (given) { return given === c ? 'That is the intercept of the green line.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function perpThrough(tier, r) {
    if (tier !== 'H') { var m = r.nz(-3, 3), x = r.int(1, 4), y = r.int(-4, 4), c2 = y - m * x, x2 = r.int(-3, 5);
      return { text: 'A line is parallel to ' + K(lineEq(m, r.int(1, 6))) + ' and passes through (' + x + ', ' + f(y) + ').<br>What is the ' + I('y') + '-coordinate of the point on this line where ' + I('x') + ' = ' + f(x2) + '?', kind: 'number', answer: m * x2 + c2,
        steps: ['The parallel line has gradient ' + f(m) + ': ' + K(I('y') + ' = ' + E([[m, 'x']]) + ' + ' + I('c')) + '. Substitute (' + x + ', ' + f(y) + '): ' + K(f(y) + ' = ' + f(m * x) + ' + ' + I('c')) + ', so ' + I('c') + ' = ' + f(c2) + '.', 'The line is ' + K(lineEq(m, c2)) + '. Substitute ' + I('x') + ' = ' + f(x2) + ': ' + K(sg(m) + ' × ' + sg(x2) + (c2 < 0 ? ' − ' : ' + ') + Math.abs(c2)), I('y') + ' = ' + b(f(m * x2 + c2))], hint: function () { return 'Find the equation of the parallel line first, then substitute.'; } }; }
    var m1 = r.pick([2, 3, -2, -3, 4]), xk = r.int(1, 3) * Math.abs(m1) * r.pick([-1, 1]), yy = r.int(-4, 4), pm = [m1 < 0 ? 1 : -1, Math.abs(m1)], c3 = yy - pm[0] * xk / pm[1];
    return { text: 'A line is perpendicular to ' + K(lineEq(m1, r.int(-5, 5))) + ' and passes through (' + f(xk) + ', ' + f(yy) + ').<br>What is its ' + I('y') + '-intercept?', kind: 'number', answer: c3,
      steps: ['The perpendicular gradient is the negative reciprocal of ' + f(m1) + ': ' + sfr(pm[0], pm[1]) + '.', 'Substitute the point into ' + K(I('y') + ' = ') + sfr(pm[0], pm[1]) + K(I('x') + ' + ' + I('c')) + ': ' + K(f(yy) + ' = ' + f(pm[0] * xk / pm[1]) + ' + ' + I('c')), I('c') + ' = ' + b(f(c3))], hint: function () { return 'Find the perpendicular gradient, then use the point to find c.'; } };
  }
  function rectangleSides(tier, r) {
    var m = r.pick([2, 3, -2, 4, -3]);
    return tier === 'H' ? mcq(r, 'One side of a rectangle lies on the line ' + K(lineEq(m, r.int(-4, 4))) + '.<br>What are the gradients of the other three sides?', '§' + f(m) + ', ' + sfr(m < 0 ? 1 : -1, Math.abs(m)) + ' and ' + sfr(m < 0 ? 1 : -1, Math.abs(m)), ['§' + f(m) + ', ' + f(m) + ' and ' + f(m), '§' + f(m) + ', ' + f(-m) + ' and ' + f(-m), '§' + f(-m) + ', ' + sfr(m < 0 ? -1 : 1, Math.abs(m)) + ' and ' + sfr(m < 0 ? -1 : 1, Math.abs(m))],
        ['Opposite sides of a rectangle are parallel, so one other side also has gradient ' + f(m) + '.', 'The other two sides are perpendicular to these: gradient ' + sfr(m < 0 ? 1 : -1, Math.abs(m)) + ' (the negative reciprocal).', b(f(m) + ', ' + sfr(m < 0 ? 1 : -1, Math.abs(m)) + ' and ' + sfr(m < 0 ? 1 : -1, Math.abs(m)))], 'A rectangle has two pairs of parallel sides, and the pairs are at right angles to each other.')
      : mcq(r, 'One pair of opposite sides of a parallelogram lie on lines with gradient ' + f(m) + '. One of them is ' + K(lineEq(m, 1)) + '.<br>Which could be the equation of the opposite side?', '§' + lineEq(m, 5), ['§' + lineEq(-m, 5), '§' + lineEq(5, m), '§' + lineEq(m + 1, 1)],
        ['Opposite sides of a parallelogram are parallel.', 'So the opposite side has the same gradient, ' + f(m) + ', and a different intercept.', b(lineEq(m, 5))], 'Opposite sides of a parallelogram are parallel.');
  }
  function distanceApart(tier, r) {
    var m = r.nz(-3, 3), c1 = r.int(-6, 2), gap = r.int(2, 7), x = r.int(-3, 3);
    return { text: 'The lines ' + K(lineEq(m, c1)) + ' and ' + K(lineEq(m, c1 + gap)) + ' are parallel.<br>At ' + I('x') + ' = ' + f(x) + ', how far apart are the two lines, measured vertically?', kind: 'number', answer: gap,
      steps: ['At ' + I('x') + ' = ' + f(x) + ' the first line has ' + I('y') + ' = ' + f(m * x + c1) + ' and the second has ' + I('y') + ' = ' + f(m * x + c1 + gap) + '.', K(sg(m * x + c1 + gap) + ' − ' + sg(m * x + c1) + ' = ' + gap), 'They are ' + b(gap) + ' apart. Parallel lines keep the same vertical gap everywhere: it is the difference between the intercepts.'], hint: function () { return 'Work out y on each line at that x-value and subtract.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Gradients of parallel and perpendicular lines', gens: [parallelGradient, whichParallel, parallelThrough, perpGradient] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Parallel, perpendicular or neither?', gens: [sameOrCross, perpCheck, fromPicture] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Equations of related lines', gens: [perpThrough, rectangleSides, distanceApart] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
