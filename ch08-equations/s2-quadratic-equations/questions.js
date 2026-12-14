/* Question generators for 8.2 Quadratic equations. */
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
  function roots(tier, r) { var u, v; do { u = r.nz(tier === 'H' ? -9 : -7, 9); v = r.nz(tier === 'H' ? -9 : -7, 9); } while (u === v || u + v === 0); return [Math.min(u, v), Math.max(u, v)]; }
  // roots u and v  ->  (x − u)(x − v) = x² − (u + v)x + uv
  function solveSteps(u, v) {
    return ['Factorise: two numbers that multiply to ' + f(u * v) + ' and add to ' + f(-u - v) + ' are ' + f(-u) + ' and ' + f(-v) + '. ' + C(pair(-u, -v) + ' = 0'), 'If two brackets multiply to give zero, one of them must be zero: ' + C('x' + pm(-u) + ' = 0') + ' or ' + C('x' + pm(-v) + ' = 0'), it('x') + ' = ' + f(u) + ' or ' + it('x') + ' = ' + f(v) + '.'];
  }
  /* ---------- fluency ---------- */
  function factored(tier, r) {
    var t = roots(tier, r), big = r.bool();
    return { text: 'Solve ' + C(pair(-t[0], -t[1]) + ' = 0') + '<br>Give the ' + b(big ? 'larger' : 'smaller') + ' solution.', kind: 'number', answer: big ? t[1] : t[0],
      steps: ['A product is zero only when one of its factors is zero.', C('x' + pm(-t[0]) + ' = 0') + ' gives ' + it('x') + ' = ' + f(t[0]) + '. ' + C('x' + pm(-t[1]) + ' = 0') + ' gives ' + it('x') + ' = ' + f(t[1]) + '.', 'The ' + (big ? 'larger' : 'smaller') + ' solution is ' + b(f(big ? t[1] : t[0])) + '.'], hint: function (given) { return given === -t[0] || given === -t[1] ? 'Each solution has the opposite sign to the number in its bracket: the bracket must equal zero.' : given === (big ? t[0] : t[1]) ? 'That is the other solution.' : null; } };
  }
  function solve(tier, r) {
    var t = roots(tier, r), big = r.bool();
    return { text: 'Solve ' + Q.calc(quad(1, -t[0] - t[1], t[0] * t[1]) + ' = 0') + '<br>Give the ' + b(big ? 'larger' : 'smaller') + ' solution.', kind: 'number', answer: big ? t[1] : t[0],
      steps: solveSteps(t[0], t[1]).concat(['The ' + (big ? 'larger' : 'smaller') + ' solution is ' + b(f(big ? t[1] : t[0])) + '.']), hint: function (given) { return given === -t[0] || given === -t[1] ? 'Those are the numbers in the brackets. The solutions have the opposite signs.' : given === (big ? t[0] : t[1]) ? 'That is the other solution.' : null; } };
  }
  function noConstant(tier, r) {
    var k = r.nz(-9, 9);
    return { text: 'Solve ' + Q.calc(quad(1, -k, 0) + ' = 0') + '<br>One solution is ' + it('x') + ' = 0. What is the other?', kind: 'number', answer: k,
      steps: ['There is no constant term, so take out ' + it('x') + ' as a common factor: ' + C('x(x' + pm(-k) + ') = 0'), 'Either ' + it('x') + ' = 0 or ' + C('x' + pm(-k) + ' = 0') + '.', 'The other solution is ' + it('x') + ' = ' + b(f(k)) + '.'], hint: function (given) { return given === -k ? 'Solve x ' + (k > 0 ? '− ' : '+ ') + Math.abs(k) + ' = 0.' : null; } };
  }
  function harder(tier, r) {
    if (tier !== 'H') return solve(tier, r);
    var m = r.pick([1, 3, 5, -1, -3]), w = r.nz(-6, 6);      // (2x − m)(x − w) = 0
    return { text: 'Solve ' + Q.calc(quad(2, -2 * w - m, m * w) + ' = 0') + '<br>One solution is a fraction. Give the ' + b('whole-number') + ' solution.', kind: 'number', answer: w,
      steps: ['Factorise. The brackets start ' + C('(2x …)(x …)') + ' and the numbers multiply to ' + f(m * w) + ': ' + C(f2(2, -m) + f1(-w) + ' = 0'), C('2x' + pm(-m) + ' = 0') + ' gives ' + it('x') + ' = ' + fr(f(m), 2) + '. ' + C('x' + pm(-w) + ' = 0') + ' gives ' + it('x') + ' = ' + f(w) + '.', 'The whole-number solution is ' + b(f(w)) + '.'], hint: function () { return 'Factorise into (2x …)(x …) and set each bracket equal to zero.'; } };
  }
  /* ---------- reasoning ---------- */
  function lostRoot(tier, r) {
    var k = r.int(2, 9), name = r.pick(Q.NAMES);
    return { text: name + ' solves ' + C('x² = ' + k + 'x') + ' by dividing both sides by ' + it('x') + ' and gets ' + C('x = ' + k) + '.<br>The equation has a second solution that ' + name + ' has lost. What is it?', kind: 'number', answer: 0,
      steps: ['Rearrange instead of dividing: ' + C('x² − ' + k + 'x = 0'), 'Factorise: ' + C('x(x − ' + k + ') = 0') + ', so ' + it('x') + ' = 0 or ' + it('x') + ' = ' + k + '.', 'The lost solution is ' + it('x') + ' = ' + b(0) + '. Dividing by ' + it('x') + ' is not allowed when ' + it('x') + ' could be zero.'], hint: function () { return 'Try x = 0 in the original equation.'; } };
  }
  function howMany(tier, r) {
    var h = r.nz(-6, 6), mode = r.int(0, 2), k = mode === 0 ? r.pick([1, 4, 9, 16, 25]) : mode === 1 ? 0 : -r.int(1, 9), ans = [2, 1, 0][mode];
    return { text: 'How many solutions does the equation ' + C(f1(-h) + '² = ' + f(k)) + ' have?', kind: 'number', answer: ans,
      steps: ['A squared quantity is never negative.', mode === 0 ? 'The right side is positive, so the bracket can be +' + Math.sqrt(k) + ' or −' + Math.sqrt(k) + ': ' + it('x') + ' = ' + f(h + Math.sqrt(k)) + ' or ' + it('x') + ' = ' + f(h - Math.sqrt(k)) + '.' : mode === 1 ? 'The only number whose square is 0 is 0 itself, so the bracket must be 0: ' + it('x') + ' = ' + f(h) + '.' : 'The right side is negative, and no real number has a negative square.', 'The equation has ' + b(ans) + ' solution' + (ans === 1 ? '' : 's') + '.'], hint: function () { return 'Think about whether a square can equal ' + f(k) + ', and in how many ways.'; } };
  }
  function sumOfRoots(tier, r) {
    var t = roots(tier, r);
    return { text: 'The equation ' + Q.calc(quad(1, -t[0] - t[1], t[0] * t[1]) + ' = 0') + ' has two solutions.<br>What is the sum of the two solutions?', kind: 'number', answer: t[0] + t[1], steps: solveSteps(t[0], t[1]).concat([C(sg(t[0]) + ' + ' + sg(t[1]) + ' = ' + b(f(t[0] + t[1]))) + '. Notice it is the coefficient of ' + it('x') + ' with its sign changed.']), hint: function (given) { return given === -(t[0] + t[1]) ? 'Check the signs of the solutions: they are opposite to the numbers in the brackets.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function rectangle(tier, r) {
    var x = r.int(3, tier === 'H' ? 20 : 9), p = r.int(1, 9), A = x * (x + p);
    return { text: 'A rectangle is ' + it('x') + ' cm wide and ' + C('x + ' + p) + ' cm long. Its area is ' + A + ' cm².<br>Find the value of ' + it('x') + '.', kind: 'number', answer: x,
      steps: ['Area = width × length: ' + C('x(x + ' + p + ') = ' + A) + ', so ' + Q.calc(quad(1, p, -A) + ' = 0'), 'Factorise: ' + C(pair(x + p, -x) + ' = 0') + ', giving ' + it('x') + ' = ' + f(-x - p) + ' or ' + it('x') + ' = ' + x + '.', 'A width cannot be negative, so ' + it('x') + ' = ' + b(x) + '.'], hint: function (given) { return given === -(x + p) ? 'That value solves the equation but cannot be a length.' : null; } };
  }
  function consecutive(tier, r) {
    var n = r.int(3, tier === 'H' ? 25 : 11), N = n * (n + 1);
    return { text: 'The product of two consecutive positive whole numbers is ' + N + '.<br>What is the smaller number?', kind: 'number', answer: n,
      steps: ['Call the numbers ' + C('n') + ' and ' + C('n + 1') + ': ' + C('n(n + 1) = ' + N) + ', so ' + C('n² + n − ' + N + ' = 0'), 'Factorise: ' + C('(n + ' + (n + 1) + ')(n − ' + n + ') = 0') + ', giving ' + it('n') + ' = ' + f(-n - 1) + ' or ' + it('n') + ' = ' + n + '.', 'The numbers are positive, so the smaller number is ' + b(n) + ' (and the other is ' + (n + 1) + ').'], hint: function () { return 'Two consecutive numbers are n and n + 1.'; } };
  }
  function numberAndSquare(tier, r) {
    var n = r.int(3, tier === 'H' ? 20 : 9), N = n * n + n;
    return { text: 'A positive number added to its square makes ' + N + '.<br>What is the number?', kind: 'number', answer: n,
      steps: [C('x² + x = ' + N) + ', so ' + C('x² + x − ' + N + ' = 0'), 'Factorise: ' + C('(x + ' + (n + 1) + ')(x − ' + n + ') = 0') + ', so ' + it('x') + ' = ' + f(-n - 1) + ' or ' + it('x') + ' = ' + n + '.', 'The number is positive: ' + b(n) + '. Check: ' + C(n * n + ' + ' + n + ' = ' + N)], hint: function () { return 'Write the equation with zero on one side before factorising.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Solve by factorising', gens: [factored, solve, noConstant, harder] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'How many solutions, and why', gens: [lostRoot, howMany, sumOfRoots] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Quadratics in context', gens: [rectangle, consecutive, numberAndSquare] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
