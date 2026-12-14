/* Question generators for 18.2 Using the features of straight-line graphs. */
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
  function fromEquation(tier, r) {
    var m = r.nz(-6, 6), c = r.int(-9, 9), wantM = r.bool();
    return { text: 'A line has equation ' + K(lineEq(m, c)) + '.<br>What is its ' + b(wantM ? 'gradient' : I('y') + '-intercept') + '?', kind: 'number', answer: wantM ? m : c,
      steps: ['Compare with ' + K(I('y') + ' = ' + I('m') + I('x') + ' + ' + I('c')) + ', where ' + I('m') + ' is the gradient and ' + I('c') + ' is the ' + I('y') + '-intercept.', 'Here ' + I('m') + ' = ' + f(m) + ' and ' + I('c') + ' = ' + f(c) + '.', 'The ' + (wantM ? 'gradient' : I('y') + '-intercept') + ' is ' + b(f(wantM ? m : c)) + '.'], hint: function (given) { return given === (wantM ? c : m) && m !== c ? 'That is the ' + (wantM ? 'y-intercept' : 'gradient') + '. The gradient is the number multiplying x.' : null; } };
  }
  function twoPoints(tier, r) {
    var m = r.nz(-4, 4), x1 = r.int(-4, 3), dx = r.int(1, 4), y1 = r.int(-5, 5), x2 = x1 + dx, y2 = y1 + m * dx;
    return { text: 'A line passes through (' + f(x1) + ', ' + f(y1) + ') and (' + f(x2) + ', ' + f(y2) + ').<br>What is its gradient?', kind: 'number', answer: m,
      steps: ['Gradient = change in ' + I('y') + ' ÷ change in ' + I('x') + '.', 'Change in ' + I('y') + ': ' + K(sg(y2) + ' − ' + sg(y1) + ' = ' + f(y2 - y1)) + '. Change in ' + I('x') + ': ' + K(sg(x2) + ' − ' + sg(x1) + ' = ' + f(dx)) + '.', K(f(y2 - y1) + ' ÷ ' + dx + ' = ' + b(f(m)))], hint: function (given) { return given === -m ? 'Subtract the coordinates in the same order top and bottom.' : Math.abs(given - dx / (y2 - y1)) < 1e-9 ? 'It is the change in y divided by the change in x, not the other way round.' : null; } };
  }
  function fromGraph(tier, r) {
    var m = r.pick([1, 2, 3, -1, -2, -3]), c = r.int(-2, 2);
    return { text: 'What is the gradient of this line?' + grid([{ m: m, c: c }]), kind: 'number', answer: m,
      steps: ['Choose two points on the line where it crosses grid corners, for example (0, ' + f(c) + ') and (1, ' + f(m + c) + ').', 'Going 1 to the right, the line goes ' + (m > 0 ? 'up ' : 'down ') + Math.abs(m) + '.', 'Gradient = ' + b(f(m)) + (m < 0 ? '. It is negative because the line slopes downwards from left to right.' : '.')], hint: function (given) { return given === -m ? 'Does the line go up or down as you move to the right?' : null; } };
  }
  function rearranged(tier, r) {
    if (tier !== 'H') return fromEquation(tier, r);
    var a = r.int(2, 5), m = r.nz(-4, 4), c = r.int(-6, 6), kind = r.int(0, 1), wantM = r.bool();
    var shown = kind === 0 ? K(a + I('y') + ' = ' + E([[a * m, 'x'], [a * c, '']])) : K(E([[-m, 'x'], [1, 'y']]) + ' = ' + f(c));
    return { text: 'A line has equation ' + shown + '.<br>What is its ' + b(wantM ? 'gradient' : I('y') + '-intercept') + '?', kind: 'number', answer: wantM ? m : c,
      steps: ['Rearrange into the form ' + K(I('y') + ' = ' + I('m') + I('x') + ' + ' + I('c')) + ' first.', kind === 0 ? 'Divide every term by ' + a + ': ' + K(lineEq(m, c)) : (m > 0 ? 'Add ' + K(E([[m, 'x']])) + ' to' : 'Subtract ' + K(E([[-m, 'x']])) + ' from') + ' both sides: ' + K(lineEq(m, c)), 'The ' + (wantM ? 'gradient' : I('y') + '-intercept') + ' is ' + b(f(wantM ? m : c)) + '.'], hint: function () { return 'The gradient and intercept can only be read off when the equation starts “y =”.'; } };
  }
  /* ---------- reasoning ---------- */
  function equationOfGraph(tier, r) {
    var m = r.pick([1, 2, -1, -2, 3]), c = r.nz(-3, 3);
    var opts = [lineEq(m, c), lineEq(c, m), lineEq(-m, c), lineEq(m, -c)].map(function (e) { return '§' + e; });
    if (opts.filter(function (o, i) { return opts.indexOf(o) === i; }).length < 4) return equationOfGraph(tier, r);
    return mcq(r, 'What is the equation of this line?' + grid([{ m: m, c: c }]), opts[0], opts.slice(1),
      ['The line crosses the ' + I('y') + '-axis at ' + f(c) + ', so ' + I('c') + ' = ' + f(c) + '.', 'For every 1 across it goes ' + (m > 0 ? 'up ' : 'down ') + Math.abs(m) + ', so the gradient is ' + f(m) + '.', b(lineEq(m, c))], 'Find the y-intercept and the gradient, then put them into y = mx + c.');
  }
  function steepest(tier, r) {
    var ms = r.shuffle([-5, -3, -2, 1, 2, 4, 6]).slice(0, 4), big = ms.reduce(function (a, v) { return Math.abs(v) > Math.abs(a) ? v : a; }, 0);
    if (ms.filter(function (v) { return Math.abs(v) === Math.abs(big); }).length > 1) return steepest(tier, r);
    var cs = ms.map(function () { return r.int(-6, 6); }), labels = ms.map(function (m, i) { return '§' + lineEq(m, cs[i]); });
    return mcq(r, 'Which of these lines is the steepest?', labels[ms.indexOf(big)], labels.filter(function (l, i) { return i !== ms.indexOf(big); }),
      ['Steepness is measured by the size of the gradient, the number multiplying ' + I('x') + '.', 'The gradients are ' + ms.map(f).join(', ') + '. Ignore the signs: a gradient of −5 is steeper than a gradient of 4, it just slopes the other way.', 'The steepest is ' + b(lineEq(big, cs[ms.indexOf(big)])) + '.'], 'Compare the sizes of the gradients, ignoring whether they are positive or negative.');
  }
  function direction(tier, r) {
    var m = r.nz(-5, 5), c = r.int(-5, 5);
    return mcq(r, 'Which description fits the line ' + K(lineEq(m, c)) + '?', '§Slopes ' + (m > 0 ? 'upwards' : 'downwards') + ' from left to right, crossing the ' + I('y') + '-axis at ' + f(c), ['§Slopes ' + (m > 0 ? 'downwards' : 'upwards') + ' from left to right, crossing the ' + I('y') + '-axis at ' + f(c), '§Slopes ' + (m > 0 ? 'upwards' : 'downwards') + ' from left to right, crossing the ' + I('y') + '-axis at ' + f(m), '§Is horizontal, crossing the ' + I('y') + '-axis at ' + f(c)].filter(function (x, i, a) { return a.indexOf(x) === i; }),
      ['The gradient is ' + f(m) + ', which is ' + (m > 0 ? 'positive, so the line goes up' : 'negative, so the line goes down') + ' as ' + I('x') + ' increases.', 'The ' + I('y') + '-intercept is ' + f(c) + '.', b('Slopes ' + (m > 0 ? 'upwards' : 'downwards') + ', crossing the ' + I('y') + '-axis at ' + f(c)) + '.'], 'The sign of the gradient gives the direction; the constant gives the y-intercept.');
  }
  /* ---------- problem solving ---------- */
  function findC(tier, r) {
    var m = r.nz(-4, 4), x = r.nz(-4, 5), c = r.int(-8, 8), y = m * x + c;
    return { text: 'A line has gradient ' + f(m) + ' and passes through the point (' + f(x) + ', ' + f(y) + '). Its equation is ' + K(I('y') + ' = ' + E([[m, 'x']]) + ' + ' + I('c')) + '.<br>Find the value of ' + I('c') + '.', kind: 'number', answer: c,
      steps: ['Substitute the point into the equation: ' + K(f(y) + ' = ' + sg(m) + ' × ' + sg(x) + ' + ' + I('c')), K(f(y) + ' = ' + f(m * x) + ' + ' + I('c')), I('c') + ' = ' + K(f(y) + ' − ' + sg(m * x) + ' = ' + b(f(c))) + ', so the line is ' + K(lineEq(m, c)) + '.'], hint: function () { return 'Put the coordinates of the point in for x and y, then solve for c.'; } };
  }
  function context(tier, r) {
    var fixed = r.int(2, 9) * 5, rate = r.int(2, 9), what = r.bool();
    return mcq(r, 'The cost £' + I('C') + ' of hiring a boat for ' + I('h') + ' hours is shown by the straight-line graph ' + K(I('C') + ' = ' + rate + I('h') + ' + ' + fixed) + '.<br>What does the ' + b(what ? 'gradient' : I('C') + '-intercept') + ' of the graph represent?', what ? '§The cost per hour, £' + rate : '§The fixed charge, £' + fixed, [what ? '§The fixed charge, £' + rate : '§The cost per hour, £' + fixed, '§The total cost', '§The number of hours'],
      ['The gradient, ' + rate + ', is how much the cost rises for each extra hour.', 'The intercept, ' + fixed + ', is the cost when ' + I('h') + ' = 0: what is paid before any time is used.', what ? b('The cost per hour, £' + rate) : b('The fixed charge, £' + fixed)], 'The gradient is a rate of change. The intercept is the starting value.');
  }
  function fractionalGradient(tier, r) {
    if (tier !== 'H') { var m = r.int(1, 4), x1 = r.int(0, 3), y1 = r.int(0, 4), dx = r.int(1, 3);
      return { text: 'A line passes through (' + x1 + ', ' + y1 + ') and (' + (x1 + dx) + ', ' + (y1 + m * dx) + ').<br>What is the ' + I('y') + '-intercept of the line?', kind: 'number', answer: y1 - m * x1,
        steps: ['Gradient: ' + K((y1 + m * dx) + ' − ' + y1 + ' = ' + m * dx) + ' up for ' + dx + ' across, so ' + K(m * dx + ' ÷ ' + dx + ' = ' + m) + '.', 'Use ' + K(I('y') + ' = ' + m + I('x') + ' + ' + I('c')) + ' with the point (' + x1 + ', ' + y1 + '): ' + K(y1 + ' = ' + m * x1 + ' + ' + I('c')), I('c') + ' = ' + b(f(y1 - m * x1))], hint: function () { return 'Find the gradient first, then substitute one of the points to find c.'; } }; }
    var num, den; do { num = r.nz(-5, 5); den = r.int(2, 5); } while (Q.gcd(Math.abs(num), den) !== 1); var xa = r.int(-4, 2), ya = r.int(-4, 4), k = r.int(1, 2);
    return { text: 'A line passes through (' + f(xa) + ', ' + f(ya) + ') and (' + f(xa + den * k) + ', ' + f(ya + num * k) + ').<br>What is its gradient? Give your answer as a fraction in its simplest form.', kind: 'fraction', answer: { n: num, d: den },
      steps: ['Change in ' + I('y') + ': ' + K(sg(ya + num * k) + ' − ' + sg(ya) + ' = ' + f(num * k)) + '. Change in ' + I('x') + ': ' + K(sg(xa + den * k) + ' − ' + sg(xa) + ' = ' + den * k) + '.', 'Gradient = ' + (num < 0 ? '−' : '') + fr(Math.abs(num * k), den * k) + (k > 1 ? ', which simplifies.' : '.'), b((num < 0 ? '−' : '') + fr(Math.abs(num), den))], hint: function () { return 'Divide the change in y by the change in x, and simplify the fraction.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Gradient and intercept', gens: [fromEquation, twoPoints, fromGraph, rearranged] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Match equations and graphs', gens: [equationOfGraph, steepest, direction] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Find the equation', gens: [findC, context, fractionalGradient] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
