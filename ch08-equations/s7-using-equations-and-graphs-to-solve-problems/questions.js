/* Question generators for 8.7 Using equations and graphs to solve problems (Higher). */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  function quad(a, bb, c) { return E([[a, 'x²'], [bb, 'x'], [c, '']]); }
  function f1(p) { return '(x ' + (p < 0 ? '− ' : '+ ') + Math.abs(p) + ')'; }
  function f2(a, p) { return '(' + (a === 1 ? '' : a) + 'x ' + (p < 0 ? '− ' : '+ ') + Math.abs(p) + ')'; }
  function pair(p, q) { return p <= q ? f1(p) + f1(q) : f1(q) + f1(p); }      // (x + p)(x + q) in a fixed order
  function sg(n) { return n < 0 ? '(' + f(n) + ')' : String(n); }
  function pm(n) { return (n < 0 ? ' − ' : ' + ') + Math.abs(n); }
  /* ---------- fluency ---------- */
  function rectangle(tier, r) {
    var x = r.int(4, 25), p = r.int(2, 12), A = x * (x + p);
    return { text: 'A rectangular garden is ' + it('x') + ' m wide and ' + C('x + ' + p) + ' m long. Its area is ' + A + ' m².<br>How wide is the garden?', kind: 'number', unit: 'm', answer: x,
      steps: [C('x(x + ' + p + ') = ' + A) + ', so ' + Q.calc(quad(1, p, -A) + ' = 0'), 'Factorise: ' + C(pair(x + p, -x) + ' = 0') + ', so ' + it('x') + ' = ' + f(-x - p) + ' or ' + it('x') + ' = ' + x + '.', 'A width must be positive, so the garden is ' + b(x) + ' m wide.'], hint: function () { return 'Form a quadratic equation and factorise it.'; } };
  }
  function lands(tier, r) {
    var u = r.int(2, 9) * 5;
    return { text: 'A ball is thrown upwards. Its height in metres after ' + it('t') + ' seconds is ' + C(u + 't − 5t²') + '.<br>After how many seconds does the ball land?', kind: 'number', unit: 's', answer: u / 5,
      steps: ['The ball is on the ground when the height is 0: ' + C(u + 't − 5t² = 0'), 'Factorise: ' + C('5t(' + u / 5 + ' − t) = 0') + ', so ' + it('t') + ' = 0 or ' + it('t') + ' = ' + u / 5 + '.', it('t') + ' = 0 is the moment it is thrown. It lands after ' + b(u / 5) + ' seconds.'], hint: function (given) { return given === 0 ? 't = 0 is when the ball is thrown. Find the other solution.' : null; } };
  }
  function lineCurve(tier, r) {
    var k = r.int(2, 7), c = k * k - k;
    return { text: 'The line ' + C('y = x + ' + c) + ' crosses the curve ' + C('y = x²') + ' at two points.<br>What is the ' + it('x') + '-coordinate of the crossing point on the right?', kind: 'number', answer: k,
      steps: ['At the crossing points the ' + it('y') + ' values are equal: ' + C('x² = x + ' + c) + ', so ' + C('x² − x − ' + c + ' = 0'), 'Factorise: ' + C(pair(-k, k - 1) + ' = 0') + ', giving ' + it('x') + ' = ' + k + ' or ' + it('x') + ' = ' + f(1 - k) + '.', 'The point on the right has ' + it('x') + ' = ' + b(k) + '. (Its ' + it('y') + '-coordinate is ' + k * k + '.)'], hint: function (given) { return given === 1 - k ? 'That is the crossing point on the left.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function reject(tier, r) {
    var x = r.int(3, 9), p = r.int(1, 6);
    return mcq(r, 'A problem about the width, ' + it('x') + ' cm, of a rectangle leads to the equation ' + C(pair(x + p, -x) + ' = 0') + '.<br>What is the width?', '§' + x + ' cm, because a length cannot be negative', ['§' + (x + p) + ' cm, because the bigger number is the width', '§−' + (x + p) + ' cm, because it is the first solution', '§Either ' + x + ' cm or −' + (x + p) + ' cm'],
      ['The equation has two solutions: ' + it('x') + ' = −' + (x + p) + ' and ' + it('x') + ' = ' + x + '.', 'Both solve the equation, but the answer must also make sense in the situation. A width is a length, so it must be positive.', 'The width is ' + b(x + ' cm') + '.'], 'Solve the equation, then check each solution against the context.');
  }
  function meetings(tier, r) {
    var h = r.nz(-4, 4), mode = r.int(0, 2), d = [r.pick([1, 4, 9]), 0, -r.int(1, 6)][mode], ans = [2, 1, 0][mode];
    var line = E([[2 * h, 'x'], [d - h * h, '']]);
    return { text: 'How many times does the line ' + Q.calc(it('y') + ' = ' + line) + ' meet the curve ' + C('y = x²') + '?', kind: 'number', answer: ans,
      steps: ['Set the ' + it('y') + ' values equal and rearrange to zero: ' + Q.calc(quad(1, -2 * h, h * h - d) + ' = 0'), 'Complete the square: ' + C(f1(-h) + '² = ' + f(d)), (mode === 0 ? 'A positive number has two square roots, so there are two crossing points.' : mode === 1 ? 'Only zero squared gives zero, so there is exactly one point: the line is a tangent to the curve.' : 'A square cannot be negative, so the line misses the curve.') + ' The line meets the curve ' + b(ans) + ' time' + (ans === 1 ? '' : 's') + '.'], hint: function () { return 'Set x² equal to the line and look at the quadratic you get.'; } };
  }
  /* ---------- problem solving ---------- */
  function triangle(tier, r) {
    var t = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25]]), x = t[0], d = t[1] - t[0], h = t[2];
    return { text: 'A right-angled triangle has shorter sides of ' + it('x') + ' cm and ' + C('x + ' + d) + ' cm. Its hypotenuse is ' + h + ' cm.<br>Find the value of ' + it('x') + '.', kind: 'number', answer: x,
      steps: ['Pythagoras: ' + C('x² + (x + ' + d + ')² = ' + h + '²'), 'Expand and simplify: ' + C('2x² + ' + 2 * d + 'x + ' + d * d + ' = ' + h * h) + ', so ' + C('x² + ' + d + 'x − ' + (h * h - d * d) / 2 + ' = 0'), 'Factorise: ' + C(pair(x + d, -x) + ' = 0') + '. The positive solution is ' + it('x') + ' = ' + b(x) + '. The sides are ' + t.join(', ') + '.'], hint: function () { return 'Use Pythagoras’ theorem to form a quadratic in x.'; } };
  }
  function maxHeight(tier, r) {
    var u = r.int(1, 6) * 10;
    return { text: 'A firework’s height in metres after ' + it('t') + ' seconds is ' + C(u + 't − 5t²') + '.<br>What is the greatest height it reaches?', kind: 'number', unit: 'm', answer: u * u / 20,
      steps: ['The height is 0 at ' + it('t') + ' = 0 and at ' + it('t') + ' = ' + u / 5 + ' (from ' + C('5t(' + u / 5 + ' − t) = 0') + ').', 'The curve is symmetrical, so the highest point is halfway between: ' + it('t') + ' = ' + u / 10 + '.', 'Substitute: ' + C(u + ' × ' + u / 10 + ' − 5 × ' + u / 10 + '² = ' + u * u / 10 + ' − ' + u * u / 20 + ' = ' + b(u * u / 20)) + ' m'], hint: function (given) { return given === u / 10 ? 'That is the time at which it is highest. Substitute it to find the height.' : null; } };
  }
  function ages(tier, r) {
    var x = r.int(4, 12), d = r.int(2, 6), N = x * (x + d);
    return { text: 'Two sisters’ ages differ by ' + d + ' years. The product of their ages is ' + N + '.<br>How old is the younger sister?', kind: 'number', answer: x,
      steps: ['Younger: ' + it('x') + '. Older: ' + C('x + ' + d) + '. ' + C('x(x + ' + d + ') = ' + N), Q.calc(quad(1, d, -N) + ' = 0') + ' factorises as ' + C(pair(x + d, -x) + ' = 0'), 'An age is positive, so the younger sister is ' + b(x) + ' (and the older is ' + (x + d) + ').'], hint: function (given) { return given === x + d ? 'That is the older sister.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Quadratics from situations', gens: [rectangle, lands, lineCurve] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Which solutions make sense?', gens: [reject, meetings] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Model and solve', gens: [triangle, maxHeight, ages] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
