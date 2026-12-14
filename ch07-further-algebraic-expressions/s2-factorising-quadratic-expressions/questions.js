/* Question generators for 7.2 Factorising quadratic expressions. */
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
  function pq(tier, r) { var p, q; do { p = r.nz(tier === 'H' ? -9 : -6, 9); q = r.nz(tier === 'H' ? -9 : -6, 9); } while (p + q === 0); return [p, q]; }
  function facSteps(p, q) {
    var s = p + q, c = p * q;
    return ['Look for two numbers that multiply to make ' + f(c) + ' and add to make ' + f(s) + '.', (c > 0 ? 'The product is positive, so the two numbers have the same sign' + (s < 0 ? ', and they add to a negative, so both are negative.' : '.') : 'The product is negative, so one number is positive and one is negative.') + ' The pair is ' + f(p) + ' and ' + f(q) + ': ' + C(sg(p) + ' × ' + sg(q) + ' = ' + f(c)) + ' and ' + C(sg(p) + ' + ' + sg(q) + ' = ' + f(s)), 'Answer: ' + b(C(pair(p, q))) + '. Check by expanding.'];
  }
  /* ---------- fluency ---------- */
  function factorise(tier, r) {
    var t = pq(tier, r), p = t[0], q = t[1];
    return mcq(r, 'Factorise ' + Q.calc(quad(1, p + q, p * q)), pair(p, q), [pair(-p, -q), pair(p, -q), pair(-p, q), pair(p + 1, q - 1), pair(p - 1, q + 1)].filter(function (w) { return w !== pair(p, q); }), facSteps(p, q), 'The two numbers must multiply to the constant and add to the coefficient of x.');
  }
  function boxNumber(tier, r) {
    var p = r.int(1, 9), q = r.int(1, 9);
    return { text: Q.calc(quad(1, p + q, p * q) + ' = ' + it(f1(p)) + it('(x + ')) + ' ' + Q.box + ' ' + Q.calc(')') + '<br>What number goes in the box?', kind: 'number', answer: q,
      steps: ['The two numbers in the brackets multiply to make ' + p * q + ' and add to make ' + (p + q) + '.', 'One of them is ' + p + ': ' + C(p * q + ' ÷ ' + p + ' = ' + q), 'The number in the box is ' + b(q) + '. Check: ' + C(p + ' + ' + q + ' = ' + (p + q))], hint: function (given) { return given === p + q ? 'That is the sum of the two numbers. One of them is ' + p + '.' : given === p * q ? 'That is the product of the two numbers. One of them is ' + p + '.' : null; } };
  }
  function dots(tier, r) {
    var k = r.int(2, tier === 'H' ? 15 : 10);
    return mcq(r, 'Factorise ' + Q.calc(quad(1, 0, -k * k)), pair(k, -k), [f1(-k) + '²', f1(k) + '²', 'x(x − ' + k * k + ')', pair(-k * k, 1)],
      ['There is no ' + it('x') + ' term, and both ' + C('x²') + ' and ' + k * k + ' are square numbers with a minus between them. This is the difference of two squares.', C('x² − ' + k * k + ' = x² − ' + k + '²'), 'Answer: ' + b(C(pair(k, -k))) + '. Check: the ' + it('x') + ' terms ' + C('+' + k + 'x') + ' and ' + C('−' + k + 'x') + ' cancel.'], 'Two squares with a minus sign between them factorise as (x + k)(x − k).');
  }
  function harder(tier, r) {
    if (tier !== 'H') return factorise(tier, r);
    var a = r.pick([2, 3, 5]), p, q; do { p = r.nz(-7, 7); q = r.nz(-7, 7); } while (p === q || Q.gcd(a, Math.abs(p)) !== 1 || a * q + p === 0 || a * q + p === a * p + q);
    return mcq(r, 'Factorise ' + Q.calc(quad(a, a * q + p, p * q)), f2(a, p) + f1(q), [f2(a, q) + f1(p), f2(a, -p) + f1(-q), f2(a, p) + f1(-q), f2(a, -p) + f1(q)],
      ['The brackets must start ' + C('(' + a + 'x …)(x …)') + ' to give ' + C(a + 'x²') + '. The two numbers multiply to make ' + f(p * q) + '.', 'Try the factor pairs of ' + f(p * q) + ' in both positions and check the ' + it('x') + ' term each time. With ' + f(p) + ' and ' + f(q) + ': ' + C(a + 'x × ' + sg(q) + ' = ' + f(a * q) + 'x') + ' and ' + C(sg(p) + ' × x = ' + f(p) + 'x') + ', total ' + C(f(a * q + p) + 'x') + '.', 'Answer: ' + b(C(f2(a, p) + f1(q)))], 'Expand each option and compare the x term.');
  }
  /* ---------- reasoning ---------- */
  function sumProduct(tier, r) {
    var t = pq(tier, r), p = t[0], q = t[1];
    return { text: 'Two numbers multiply to make ' + b(f(p * q)) + ' and add to make ' + b(f(p + q)) + '.<br>What is the larger of the two numbers?', kind: 'number', answer: Math.max(p, q),
      steps: ['List the factor pairs of ' + f(p * q) + ' and find the pair with the right sum.', C(sg(p) + ' × ' + sg(q) + ' = ' + f(p * q)) + ' and ' + C(sg(p) + ' + ' + sg(q) + ' = ' + f(p + q)), 'The numbers are ' + f(Math.min(p, q)) + ' and ' + f(Math.max(p, q)) + '. The larger is ' + b(f(Math.max(p, q))) + '.'], hint: function (given) { return given === Math.min(p, q) ? 'That is the smaller of the two.' : given === -Math.max(p, q) ? 'Check the signs: the product is ' + f(p * q) + ' and the sum is ' + f(p + q) + '.' : null; } };
  }
  function hasFactor(tier, r) {
    var k = r.int(1, 6), m = r.nz(-6, 6), wrongs = [], tries = 0;
    while (wrongs.length < 3 && tries++ < 200) { var u = r.nz(-7, 7), v = r.nz(-7, 7); if (u !== k && v !== k && u + v !== 0 && wrongs.indexOf(quad(1, u + v, u * v)) === -1 && u + v !== k + m) wrongs.push(quad(1, u + v, u * v)); }
    if (k + m === 0) m += 1;
    return mcq(r, 'Which expression has ' + C(f1(k)) + ' as a factor?', quad(1, k + m, k * m), wrongs,
      ['If ' + C(f1(k)) + ' is a factor, the expression factorises with ' + k + ' as one of the two numbers.', Q.calc(quad(1, k + m, k * m)) + ' needs two numbers that multiply to ' + f(k * m) + ' and add to ' + f(k + m) + ': they are ' + k + ' and ' + f(m) + '.', 'So ' + b(Q.calc(quad(1, k + m, k * m))) + ' = ' + C(pair(k, m)) + '. The other expressions factorise without ' + C(f1(k)) + '.'], 'Factorise each expression and look for the bracket.');
  }
  function cannot(tier, r) {
    var prime = r.pick([[5, 3], [4, 1], [7, 5], [3, 1], [6, 4], [5, 2], [8, 5], [7, 4]]), wrongs = [], tries = 0;
    while (wrongs.length < 3 && tries++ < 100) { var u = r.int(1, 6), v = r.int(1, 6), w = quad(1, u + v, u * v); if (wrongs.indexOf(w) === -1) wrongs.push(w); }
    return mcq(r, 'Which of these ' + b('cannot') + ' be factorised using whole numbers?', quad(1, prime[0], prime[1]), wrongs,
      ['For each one, look for two whole numbers that multiply to the constant and add to the coefficient of ' + it('x') + '.', 'For ' + Q.calc(quad(1, prime[0], prime[1])) + ' the factor pairs of ' + prime[1] + ' are ' + Q.factors(prime[1]).filter(function (d) { return d * d <= prime[1]; }).map(function (d) { return d + ' and ' + prime[1] / d + ' (sum ' + (d + prime[1] / d) + ')'; }).join(', ') + '. None has a sum of ' + prime[0] + '.', b(Q.calc(quad(1, prime[0], prime[1]))) + ' cannot be factorised with whole numbers. The others can.'], 'Try the factor pairs of each constant term.');
  }
  /* ---------- problem solving ---------- */
  function otherSide(tier, r) {
    var p = r.int(1, 9), q = r.int(1, 9);
    return mcq(r, 'A rectangle has an area of ' + Q.calc(quad(1, p + q, p * q)) + ' cm². One side is ' + C(f1(p)) + ' cm.<br>Which expression gives the other side?', it(f1(q)), [it(f1(-q)), it(f1(p * q)), it(f1(p + q)), it('(x + ' + (q + 1) + ')')].filter(function (w) { return w !== it(f1(q)); }),
      ['Area = side × side, so the area must factorise with ' + C(f1(p)) + ' as one bracket.', 'The two numbers multiply to make ' + p * q + ', and one is ' + p + ': ' + C(p * q + ' ÷ ' + p + ' = ' + q), 'The other side is ' + b(C(f1(q))) + ' cm.'], 'Factorise the area.');
  }
  function perimeter(tier, r) {
    var p = r.int(1, 8), q = r.int(1, 8);
    return mcq(r, 'A rectangle has an area of ' + Q.calc(quad(1, p + q, p * q)) + ' cm². Its sides are whole-number expressions of the form ' + C('(x + a)') + '.<br>Which expression gives its perimeter?', E([[4, 'x'], [2 * (p + q), '']]), [E([[2, 'x'], [p + q, '']]), E([[4, 'x'], [p + q, '']]), E([[2, 'x'], [2 * (p + q), '']]), E([[4, 'x'], [2 * p * q, '']])],
      ['Factorise the area to find the sides: ' + C(pair(p, q)), 'Perimeter = 2 × (sum of the two sides): ' + C('2(x + ' + p + ' + x + ' + q + ') = 2(2x + ' + (p + q) + ')'), 'Perimeter: ' + b(Q.calc(E([[4, 'x'], [2 * (p + q), '']])))], 'Find the two sides first by factorising.');
  }
  function mental(tier, r) {
    var total = r.pick([20, 30, 40, 50, 100]), p = r.int(1, 7), n = total - p;
    return { text: 'Without a calculator, work out ' + C(n + '² + ' + 2 * p + ' × ' + n + ' + ' + p * p) + '.', kind: 'number', answer: total * total,
      steps: ['This has the form ' + C('x² + ' + 2 * p + 'x + ' + p * p) + ' with ' + it('x') + ' = ' + n + '.', 'That expression factorises as a perfect square: ' + C(f1(p) + '²'), C('(' + n + ' + ' + p + ')² = ' + total + '² = ' + b(f(total * total)))], hint: function () { return 'Think of ' + n + ' as x. Can the expression be factorised?'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Factorise into two brackets', gens: [factorise, boxNumber, dots, harder] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Products and sums', gens: [sumProduct, hasFactor, cannot] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Use factorising', gens: [otherSide, perimeter, mental] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
