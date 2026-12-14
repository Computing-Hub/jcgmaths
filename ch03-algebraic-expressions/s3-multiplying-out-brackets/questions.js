/* Question generators for 3.3 Multiplying out brackets. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  function br(a, p, q, v) { return (a === 1 ? '' : a === -1 ? '−' : f(a)) + '(' + E([[p, v || 'x'], [q, '']]) .replace(/<\/?i>/g, '') + ')'; }
  /* ---------- fluency ---------- */
  function expand(tier, r) {
    var H = tier === 'H', a = H && r.bool() ? -r.int(2, 7) : r.int(2, 9), p = r.int(1, H ? 5 : 3), q = r.nz(H ? -9 : -6, 9);
    var right = E([[a * p, 'x'], [a * q, '']]);
    return mcq(r, 'Expand ' + C(br(a, p, q)), right, [E([[a * p, 'x'], [q, '']]), E([[a + p, 'x'], [a + q, '']]), E([[a * p, 'x'], [-a * q, '']]), E([[a * p * q, 'x']])],
      ['Multiply every term inside the bracket by ' + f(a) + '.', C(f(a) + ' × ' + (p === 1 ? '' : p) + 'x = ' + (a * p === 1 ? '' : f(a * p)) + 'x') + ' and ' + C(f(a) + ' × ' + (q < 0 ? '(' + f(q) + ')' : q) + ' = ' + f(a * q)), 'Answer: ' + b(Q.calc(right))], 'The number outside multiplies both terms inside, and signs matter.');
  }
  function boxNumber(tier, r) {
    var a = r.int(2, 9), q = r.int(2, 9), p = r.int(1, tier === 'H' ? 5 : 2);
    return { text: C(br(a, p, q) + ' = ' + a * p + 'x + ') + ' ' + Q.box + '<br>What number goes in the box?', kind: 'number', answer: a * q,
      steps: ['The ' + a + ' outside multiplies both terms in the bracket.', 'The box comes from ' + C(a + ' × ' + q), C(a + ' × ' + q + ' = ' + b(a * q))], hint: function (given) { return given === q ? 'The ' + q + ' must be multiplied by ' + a + ' as well.' : given === a + q ? 'Multiply, do not add.' : null; } };
  }
  function expandSimplify(tier, r) {
    var H = tier === 'H', a = r.int(2, 6), q = r.int(1, 7), c = H ? r.nz(-5, 5) : r.int(2, 5), d = r.nz(H ? -6 : 1, 6), X = a + c, K = a * q + c * d;
    if (X === 0) { c += 1; X = a + c; K = a * q + c * d; }
    var right = E([[X, 'x'], [K, '']]);
    return mcq(r, 'Expand and simplify ' + C(br(a, 1, q) + (c < 0 ? ' − ' : ' + ') + br(Math.abs(c), 1, d)), right, [E([[X, 'x'], [q + d, '']]), E([[X, 'x'], [a * q + Math.abs(c) * d, '']]), E([[a * c, 'x'], [K, '']]), E([[X, 'x'], [a * q - c * d, '']]), E([[a - c, 'x'], [K, '']]), E([[X, 'x'], [K + a, '']])],
      ['Expand each bracket. First: ' + Q.calc(E([[a, 'x'], [a * q, '']])) + '. Second (multiplying by ' + f(c) + '): ' + Q.calc(E([[c, 'x'], [c * d, '']])), 'Collect ' + it('x') + ' terms: ' + Q.calc(E([[a, 'x'], [c, 'x']]) + ' = ' + E([[X, 'x']])) + '. Collect numbers: ' + Q.calc(E([[a * q, ''], [c * d, '']]) + ' = ' + f(K)), 'Answer: ' + b(Q.calc(right))], c < 0 ? 'The minus sign belongs to the second multiplier, so it changes the sign of both terms in that bracket.' : 'Expand both brackets fully before collecting like terms.');
  }
  function xOutside(tier, r) {
    if (tier !== 'H') return expand(tier, r);
    var a = r.int(2, 5), q = r.nz(-8, 8), right = E([[a, 'x²'], [a * q, 'x']]);
    return mcq(r, 'Expand ' + C((a === 1 ? '' : a) + 'x(x ' + (q < 0 ? '− ' : '+ ') + Math.abs(q) + ')'), right, [E([[a, 'x²'], [q, 'x']]), E([[a, 'x²'], [a * q, '']]), E([[2 * a, 'x'], [a * q, 'x']]), E([[a + a * q, 'x²']])],
      [C((a === 1 ? '' : a) + 'x × x = ' + (a === 1 ? '' : a) + 'x²'), C((a === 1 ? '' : a) + 'x × ' + (q < 0 ? '(' + f(q) + ')' : q) + ' = ' + E([[a * q, 'x']]).replace(/<\/?i>/g, '')) , 'Answer: ' + b(Q.calc(E([[a, 'x²'], [a * q, 'x']])))], 'x × x is x².');
  }

  /* ---------- reasoning ---------- */
  function mistake(tier, r) {
    var a = r.int(2, 8), q = r.int(2, 9), name = r.pick(Q.NAMES), right = E([[a, 'x'], [a * q, '']]);
    return mcq(r, name + ' expands ' + C(br(a, 1, q)) + ' and writes ' + C(a + 'x + ' + q) + '.<br>What is the correct expansion?', right, [E([[a, 'x'], [q, '']]), E([[a, 'x'], [a + q, '']]), E([[a * q, 'x']]), E([[a + 1, 'x'], [q, '']])],
      [name + ' multiplied the ' + it('x') + ' by ' + a + ' but forgot to multiply the ' + q + '.', 'Both terms are multiplied: ' + C(a + ' × x = ' + a + 'x') + ' and ' + C(a + ' × ' + q + ' = ' + a * q), 'Correct expansion: ' + b(Q.calc(right))], 'Picture a rectangle ' + a + ' high and (x + ' + q + ') wide. Its area has two parts.');
  }
  function equivalent(tier, r) {
    var a = r.int(2, 6), p = r.int(2, 5), q = r.int(2, 7), target = E([[a * p, 'x'], [a * q, '']]);
    return mcq(r, 'Which of these is equal to ' + Q.calc(target) + '?', br(a, p, q), [br(a, p, a * q), br(a * p, 1, a * q), br(a, a * p, q), br(p, a, q)],
      ['Expand each option and compare with ' + Q.calc(target) + '.', C(br(a, p, q)) + ' gives ' + C(a + ' × ' + p + 'x = ' + a * p + 'x') + ' and ' + C(a + ' × ' + q + ' = ' + a * q) + '.', 'The answer is ' + b(C(br(a, p, q))) + '.'], 'Expand each bracket and see which one matches.');
  }
  function findA(tier, r) {
    var a = r.int(2, 9), q = r.int(2, 9);
    return { text: C(a + '(x + a) = ' + a + 'x + ' + a * q).replace('(<i>x</i> + <i>a</i>)', '(<i>x</i> + <i>k</i>)') + '<br>Find the value of ' + it('k') + '.', kind: 'number', answer: q,
      steps: ['Expanding the left side gives ' + C(a + 'x + ' + a + 'k') + '.', 'Compare with the right side: ' + C(a + 'k = ' + a * q), 'Divide by ' + a + ': ' + it('k') + ' = ' + b(q)], hint: function (given) { return given === a * q ? 'That is ' + a + ' × k. Divide by ' + a + ' to find k.' : given === a * q - a ? 'The bracket is multiplied by ' + a + ', not added.' : null; } };
  }

  /* ---------- problem solving ---------- */
  function area(tier, r) {
    var h = r.int(2, 9), q = r.int(1, 9), p = tier === 'H' ? r.int(2, 4) : 1, right = E([[h * p, 'x'], [h * q, '']]);
    return mcq(r, 'A rectangle is ' + h + ' cm high and ' + C(E([[p, 'x'], [q, '']]).replace(/<\/?i>/g, '')) + ' cm wide.<br>Which expression gives its area in cm²?', right, [E([[h * p, 'x'], [q, '']]), E([[2 * p, 'x'], [2 * h + 2 * q, '']]), E([[p, 'x'], [h + q, '']]), E([[h * p * q, 'x']])],
      ['Area of a rectangle is height × width: ' + C(br(h, p, q)), 'Expand: ' + C(h + ' × ' + (p === 1 ? '' : p) + 'x = ' + h * p + 'x') + ' and ' + C(h + ' × ' + q + ' = ' + h * q), 'Area: ' + b(Q.calc(right)) + ' cm²'], 'Area = height × width. The whole width goes in a bracket.');
  }
  function tickets(tier, r) {
    var n = r.int(2, 6), fee = r.int(2, 5), m = r.int(2, 5), right = E([[n + m, 'p'], [n * fee, '']]);
    return mcq(r, 'An adult ticket costs ' + C('(p + ' + fee + ')') + ' pounds and a child ticket costs ' + it('p') + ' pounds.<br>Which expression gives the cost of ' + n + ' adult tickets and ' + m + ' child tickets?', right, [E([[n + m, 'p'], [fee, '']]), E([[n * m, 'p'], [n * fee, '']]), E([[n + m, 'p'], [(n + m) * fee, '']]), E([[n, 'p'], [n * fee + m, '']])],
      ['Adults: ' + C(br(n, 1, fee, 'p')) + ' = ' + Q.calc(E([[n, 'p'], [n * fee, '']])) + '. Children: ' + C(m + 'p') + '.', 'Add and collect the ' + it('p') + ' terms: ' + n + ' + ' + m + ' = ' + (n + m), 'Total: ' + b(Q.calc(right))], 'Expand the bracket for the adult tickets first.');
  }
  function evaluate(tier, r) {
    var a = r.int(2, 5), q = r.int(1, 6), c = r.int(2, 4), d = r.int(1, 5), x = r.int(2, tier === 'H' ? 12 : 6), ans = a * (x + q) + c * (x + d);
    return { text: 'Expand and simplify ' + C(br(a, 1, q) + ' + ' + br(c, 1, d)) + ', then find its value when ' + C('x = ' + x) + '.', kind: 'number', answer: ans,
      steps: ['Expand: ' + Q.calc(E([[a, 'x'], [a * q, ''], [c, 'x'], [c * d, '']])), 'Simplify: ' + Q.calc(E([[a + c, 'x'], [a * q + c * d, '']])), 'Substitute ' + it('x') + ' = ' + x + ': ' + C((a + c) + ' × ' + x + ' + ' + (a * q + c * d) + ' = ' + b(ans))],
      hint: function () { return 'Check by substituting x = ' + x + ' into the original brackets: you should get the same value.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Expand brackets', gens: [expand, boxNumber, expandSimplify, xOutside] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Check and compare expansions', gens: [mistake, equivalent, findA] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Brackets in context', gens: [area, tickets, evaluate] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
