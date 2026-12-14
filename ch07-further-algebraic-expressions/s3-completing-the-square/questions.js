/* Question generators for 7.3 Completing the square (Higher). */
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
  function done(h, q) { return f1(h) + '²' + (q === 0 ? '' : pm(q)); }      // (x + h)² + q
  function pick(r) { var h = r.nz(-7, 7), c = r.int(-12, 30); return { h: h, b: 2 * h, c: c, q: c - h * h }; }
  function steps(s) {
    return ['Halve the coefficient of ' + it('x') + ': ' + C(f(s.b) + ' ÷ 2 = ' + f(s.h)) + '. This goes inside the bracket: ' + C(f1(s.h) + '²'),
      'Expanding ' + C(f1(s.h) + '²') + ' gives ' + Q.calc(quad(1, s.b, s.h * s.h)) + ', which has ' + s.h * s.h + ' too many compared with ' + C('x²' + pm(s.b) + 'x') + '. Subtract it: ' + C('x²' + pm(s.b) + 'x = ' + f1(s.h) + '² − ' + s.h * s.h),
      'Now include the ' + f(s.c) + ': ' + C('−' + s.h * s.h + pm(s.c) + ' = ' + f(s.q)) + '. So ' + Q.calc(quad(1, s.b, s.c)) + ' = ' + b(C(done(s.h, s.q)))];
  }
  /* ---------- fluency ---------- */
  function complete(tier, r) {
    var s = pick(r);
    return mcq(r, 'Write ' + Q.calc(quad(1, s.b, s.c)) + ' in the form ' + C('(x + p)² + q') + '.', done(s.h, s.q), [done(s.b, s.c - s.b * s.b), done(s.h, s.c), done(s.h, s.c + s.h * s.h), done(-s.h, s.q), done(s.h, -s.q)].filter(function (w) { return w !== done(s.h, s.q); }), steps(s), 'Halve the x coefficient for the bracket, then subtract its square.');
  }
  function findQ(tier, r) {
    var s = pick(r);
    return { text: Q.calc(quad(1, s.b, s.c)) + ' = ' + C(f1(s.h) + '² + q') + '<br>Find the value of ' + it('q') + '.', kind: 'number', answer: s.q, steps: steps(s).slice(1).concat([it('q') + ' = ' + b(f(s.q))]), hint: function (given) { return given === s.c ? 'The bracket squared brings an extra ' + s.h * s.h + ' with it, which must be subtracted.' : given === s.c + s.h * s.h ? 'Subtract ' + s.h * s.h + ', do not add it.' : null; } };
  }
  function findP(tier, r) {
    var s = pick(r);
    return { text: Q.calc(quad(1, s.b, s.c)) + ' = ' + C('(x + p)²' + pm(s.q)) + '<br>Find the value of ' + it('p') + '.', kind: 'number', answer: s.h,
      steps: ['Expanding ' + C('(x + p)²') + ' gives ' + C('x² + 2px + p²') + ', so the ' + it('x') + ' coefficient is 2' + it('p') + '.', 'Compare with ' + f(s.b) + ': ' + C('2p = ' + f(s.b)), it('p') + ' = ' + b(f(s.h)) + ', half the coefficient of ' + it('x') + '.'], hint: function (given) { return given === s.b ? 'p is half the coefficient of x.' : given === -s.h ? 'Keep the sign of the x coefficient.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function minimum(tier, r) {
    var s = pick(r);
    return { text: 'By completing the square, find the smallest possible value of ' + Q.calc(quad(1, s.b, s.c)) + '.', kind: 'number', answer: s.q,
      steps: steps(s).slice(0, 2).concat(['So the expression is ' + C(done(s.h, s.q)) + '. A square is never negative, so ' + C(f1(s.h) + '²') + ' is at least 0.', 'The smallest value is ' + b(f(s.q)) + ', when ' + C(f1(s.h) + '² = 0') + ', which is at ' + it('x') + ' = ' + f(-s.h) + '.']), hint: function (given) { return given === s.c ? 'That is the value when x = 0, but the expression can go lower.' : null; } };
  }
  function turning(tier, r) {
    var s = pick(r), P = function (a, c) { return '(' + f(a) + ', ' + f(c) + ')'; };
    return mcq(r, 'The curve ' + Q.calc(it('y') + ' = ' + it(done(s.h, s.q))) + ' has a turning point.<br>What are its coordinates?', '§' + P(-s.h, s.q), ['§' + P(s.h, s.q), '§' + P(-s.h, -s.q), '§' + P(s.h, -s.q), '§' + P(s.q, -s.h)].filter(function (w) { return w !== '§' + P(-s.h, s.q); }),
      ['The squared bracket is smallest (zero) when ' + C('x' + pm(s.h) + ' = 0') + ', which is ' + it('x') + ' = ' + f(-s.h) + '.', 'At that point ' + it('y') + ' = ' + C('0' + pm(s.q) + ' = ' + f(s.q)), 'The turning point is ' + b(P(-s.h, s.q)) + '. Note the sign change on the ' + it('x') + '-coordinate.'], 'What value of x makes the bracket zero?');
  }
  function xAtMin(tier, r) {
    var s = pick(r);
    return { text: 'For what value of ' + it('x') + ' is ' + Q.calc(quad(1, s.b, s.c)) + ' as small as possible?', kind: 'number', answer: -s.h,
      steps: ['Complete the square: ' + Q.calc(quad(1, s.b, s.c)) + ' = ' + C(done(s.h, s.q)), 'The expression is smallest when the squared bracket is zero: ' + C('x' + pm(s.h) + ' = 0'), it('x') + ' = ' + b(f(-s.h))], hint: function (given) { return given === s.h ? 'The bracket is zero when x has the opposite sign.' : given === s.q ? 'That is the smallest value of the expression. The question asks for the x that gives it.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function solve(tier, r) {
    var h = r.nz(-6, 6), k = r.int(1, 7), c = h * h - k * k, big = -h + k;
    return { text: 'Solve ' + Q.calc(quad(1, 2 * h, c) + ' = 0') + ' by completing the square.<br>Give the ' + b('larger') + ' solution.', kind: 'number', answer: big,
      steps: ['Complete the square: ' + Q.calc(quad(1, 2 * h, c)) + ' = ' + C(done(h, -k * k)), 'So ' + C(f1(h) + '² = ' + k * k) + '. Take the square root of both sides, remembering both signs: ' + C('x' + pm(h) + ' = ±' + k), 'Solutions: ' + C('x = ' + f(-h) + ' + ' + k + ' = ' + f(-h + k)) + ' or ' + C('x = ' + f(-h) + ' − ' + k + ' = ' + f(-h - k)) + '. The larger is ' + b(f(big)) + '.'], hint: function (given) { return given === -h - k ? 'That is the smaller solution.' : null; } };
  }
  function context(tier, r) {
    var h = r.int(2, 8), q = r.int(3, 25), c = h * h + q;
    return { text: 'The cost, in pounds, of making ' + it('x') + ' hundred items is ' + Q.calc(quad(1, -2 * h, c)) + '.<br>What is the lowest possible cost?', kind: 'number', prefix: '£', answer: q,
      steps: ['Complete the square: halve −' + 2 * h + ' to get −' + h + ', and ' + C('(x − ' + h + ')² = x² − ' + 2 * h + 'x + ' + h * h), 'So the cost is ' + C('(x − ' + h + ')² + ' + c + ' − ' + h * h + ' = (x − ' + h + ')² + ' + q), 'The squared bracket is at least 0, so the lowest cost is ' + b('£' + q) + ', when ' + it('x') + ' = ' + h + '.'], hint: function (given) { return given === c ? 'That is the cost when x = 0.' : given === h ? 'That is the value of x. The question asks for the cost.' : null; } };
  }
  function sumPQ(tier, r) {
    var s = pick(r);
    return { text: Q.calc(quad(1, s.b, s.c)) + ' ≡ ' + C('(x + p)² + q') + '<br>Find the value of ' + C('p + q') + '.', kind: 'number', answer: s.h + s.q, steps: steps(s).concat([it('p') + ' = ' + f(s.h) + ' and ' + it('q') + ' = ' + f(s.q) + ', so ' + C('p + q = ' + b(f(s.h + s.q)))]), hint: function () { return 'Complete the square first, then read off p and q.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Complete the square', gens: [complete, findQ, findP] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What the completed form tells you', gens: [minimum, turning, xAtMin] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Solve and find least values', gens: [solve, context, sumPQ] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
