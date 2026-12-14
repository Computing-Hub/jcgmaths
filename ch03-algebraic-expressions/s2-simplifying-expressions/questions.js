/* Question generators for 3.2 Simplifying expressions. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }

  function nz(r, lo, hi) { return r.nz(lo, hi); }
  /* ---------- fluency ---------- */
  function collect(tier, r) {
    var H = tier === 'H', a = r.int(2, 9), c = nz(r, H ? -8 : -3, 8), bb = r.int(1, 9), d = nz(r, H ? -9 : -4, 9);
    if (a + c === 0) c++; if (bb + d === 0) d++;
    var q = E([[a, 'x'], [bb, ''], [c, 'x'], [d, '']]), right = E([[a + c, 'x'], [bb + d, '']]);
    return mcq(r, 'Simplify ' + Q.calc(q), right, [E([[a + c + bb + d, 'x']]), E([[a + c, 'x²'], [bb + d, '']]), E([[a - c, 'x'], [bb + d, '']]), E([[a + c, 'x'], [bb - d, '']])].map(function (x) { return x; }),
      ['Collect the like terms. The ' + it('x') + ' terms: ' + Q.calc(E([[a, 'x'], [c, 'x']]) + ' = ' + E([[a + c, 'x']])), 'The number terms: ' + Q.calc(E([[bb, ''], [d, '']]) + ' = ' + f(bb + d)), it('x') + ' terms and number terms are unlike, so they stay separate: ' + b(Q.calc(right))], 'Each term keeps the sign in front of it. Collect x terms together and numbers together.');
  }
  function twoLetters(tier, r) {
    var H = tier === 'H', a = r.int(2, 9), c = nz(r, H ? -8 : -3, 7), bb = r.int(2, 9), d = nz(r, H ? -9 : -4, 7);
    if (a + c === 0) c++; if (bb + d === 0) d++;
    var q = E([[a, 'a'], [bb, 'b'], [c, 'a'], [d, 'b']]), A = a + c, B = bb + d;
    if (r.bool()) return { text: 'When ' + Q.calc(q) + ' is simplified, the answer is ' + Q.calc(Q.box + it('a') + (B < 0 ? ' − ' : ' + ') + (Math.abs(B) === 1 ? '' : Math.abs(B)) + it('b')) + '<br>What number goes in the box?', kind: 'number', answer: A,
      steps: ['The box is the number of ' + it('a') + 's, so collect the ' + it('a') + ' terms: ' + Q.calc(E([[a, 'a'], [c, 'a']])), Q.calc(a + (c < 0 ? ' − ' : ' + ') + Math.abs(c) + ' = ' + A) + ', so the ' + it('a') + ' term is ' + Q.calc(E([[A, 'a']])) + '.', 'The number in the box is ' + b(f(A)) + '.'], hint: function (given) { return given === a - c && c < 0 ? 'The sign in front of a term belongs to it. ' + f(c) + 'a is being added, which lowers the total.' : null; } };
    var right = E([[A, 'a'], [B, 'b']]);
    return mcq(r, 'Simplify ' + Q.calc(q), right, [E([[A + B, 'ab']]), E([[A, 'a²'], [B, 'b²']]), E([[a - c, 'a'], [bb - d, 'b']]), E([[A + B, 'a']])],
      ['Collect the ' + it('a') + ' terms: ' + Q.calc(E([[a, 'a'], [c, 'a']]) + ' = ' + E([[A, 'a']])), 'Collect the ' + it('b') + ' terms: ' + Q.calc(E([[bb, 'b'], [d, 'b']]) + ' = ' + E([[B, 'b']])), it('a') + ' and ' + it('b') + ' are different letters, so the terms cannot be combined: ' + b(Q.calc(right))], 'Terms can only be added if they have exactly the same letters.');
  }
  function multiplyTerms(tier, r) {
    var H = tier === 'H', a = r.int(2, 6), c = r.int(2, 7), type = r.pick(H ? ['ab', 'aa', 'pow', 'div'] : ['ab', 'aa', 'num']);
    if (type === 'ab') return mcq(r, 'Simplify ' + C(a + 'a × ' + c + 'b'), a * c + 'ab', [(a + c) + 'ab', a * c + 'a + b', String(a) + c + 'ab', a * c + 'a²b²'], ['Multiply the numbers: ' + C(a + ' × ' + c + ' = ' + a * c), 'Multiply the letters: ' + C('a × b = ab'), 'Put them together, number first: ' + b(C(a * c + 'ab'))], 'Multiply numbers with numbers and letters with letters.');
    if (type === 'aa') return mcq(r, 'Simplify ' + C(a + 'x × ' + c + 'x'), a * c + 'x²', [a * c + 'x', (a + c) + 'x²', (a + c) + 'x', a * c + '2x'], ['Multiply the numbers: ' + C(a + ' × ' + c + ' = ' + a * c), 'Multiply the letters: ' + C('x × x = x²'), 'Together: ' + b(C(a * c + 'x²'))], 'x × x is x², not 2x.');
    if (type === 'num') return mcq(r, 'Simplify ' + C(a + ' × ' + c + 'y'), a * c + 'y', [(a + c) + 'y', a * c + 'y²', a + 'y + ' + c, String(a) + c + 'y'], [C(c + 'y') + ' means ' + c + ' × ' + it('y') + ', so this is ' + C(a + ' × ' + c + ' × y'), 'Multiply the numbers: ' + C(a + ' × ' + c + ' = ' + a * c), 'Answer: ' + b(C(a * c + 'y'))], 'Multiply the numbers; the letter stays.');
    var m = r.int(2, 4), n = r.int(2, 3), SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
    if (type === 'pow') return mcq(r, 'Simplify ' + C('x' + SUP[m] + ' × x' + SUP[n]), 'x' + SUP[m + n], ['x' + SUP[m * n], '2x' + SUP[m + n], 'x' + SUP[m + n + 1], 'x' + SUP[Math.abs(m - n) || 1]], [C('x' + SUP[m]) + ' is ' + m + ' lots of ' + it('x') + ' multiplied together and ' + C('x' + SUP[n]) + ' is ' + n + ' lots.', 'Altogether there are ' + m + ' + ' + n + ' = ' + (m + n) + ' lots of ' + it('x') + ' multiplied together.', 'When multiplying powers of the same letter, add the indices: ' + b(C('x' + SUP[m + n]))], 'Write out the multiplications and count the x’s.');
    var big = m + n + 1;
    return mcq(r, 'Simplify ' + C(a * c + 'x' + SUP[big] + ' ÷ ' + a + 'x' + SUP[n]), c + 'x' + SUP[big - n], [c + 'x' + SUP[Math.min(9, big + n)], (a * c - a) + 'x' + SUP[big - n], c + 'x' + SUP[n], a * c * a + 'x' + SUP[big - n]], ['Divide the numbers: ' + C(a * c + ' ÷ ' + a + ' = ' + c), 'When dividing powers of the same letter, subtract the indices: ' + C(big + ' − ' + n + ' = ' + (big - n)), 'Answer: ' + b(C(c + 'x' + SUP[big - n]))], 'Divide the numbers and subtract the indices.');
  }

  /* ---------- reasoning ---------- */
  function unlike(tier, r) {
    var a = r.int(2, 6), c = r.int(2, 9), name = r.pick(Q.NAMES);
    return mcq(r, name + ' says ' + C(a + 'x + ' + c) + ' simplifies to ' + C((a + c) + 'x') + '.<br>Which statement is correct?',
      '§' + name + ' is wrong: ' + it(a + 'x') + ' and ' + c + ' are unlike terms, so it cannot be simplified',
      ['§' + name + ' is right: ' + a + ' + ' + c + ' = ' + (a + c), '§' + name + ' is wrong: the answer is ' + it(a * c + 'x'), '§' + name + ' is wrong: the answer is ' + it((a + c) + 'x²')],
      ['Test with a number. If ' + it('x') + ' = 2, then ' + C(a + 'x + ' + c) + ' = ' + (2 * a + c) + ' but ' + C((a + c) + 'x') + ' = ' + 2 * (a + c) + '. They are different.', 'Only like terms can be collected. ' + C(a + 'x') + ' is a number of ' + it('x') + 's and ' + c + ' is just a number.', b(C(a + 'x + ' + c)) + ' is already as simple as it can be.'], 'Try a value for x in both expressions.');
  }
  function notEqual(tier, r) {
    var k = r.int(4, 9), a = r.int(1, k - 1);
    return mcq(r, 'Three of these are equal to ' + C(k + 'x') + '. Which one is ' + b('not') + '?', 'x + ' + k, [a + 'x + ' + (k - a) + 'x', (k + 2) + 'x − 2x', k + ' × x'],
      [C(a + 'x + ' + (k - a) + 'x') + ' collects to ' + C(k + 'x') + '. ' + C((k + 2) + 'x − 2x') + ' collects to ' + C(k + 'x') + '. ' + C(k + ' × x') + ' is what ' + C(k + 'x') + ' means.', C('x + ' + k) + ' is ' + it('x') + ' with ' + k + ' added, not ' + k + ' lots of ' + it('x') + '.', 'The odd one out is ' + b(C('x + ' + k)) + '.'], 'Simplify each option, or test them all with x = 2.');
  }
  function squares(tier, r) {
    if (tier === 'H') {
      var a = r.int(1, 4), bb = r.int(2, 7), c = r.int(1, 4), d = r.nz(-6, 3); if (bb + d === 0) d--;
      var right = E([[a + c, 'x²'], [bb + d, 'x']]);
      return mcq(r, 'Simplify ' + Q.calc(E([[a, 'x²'], [bb, 'x'], [c, 'x²'], [d, 'x']])), right, [E([[a + c + bb + d, 'x³']]), E([[a + c + bb + d, 'x²']]), E([[a + c, 'x⁴'], [bb + d, 'x²']]), E([[a + c, 'x²'], [bb - d, 'x']])],
        [C('x²') + ' terms and ' + C('x') + ' terms are unlike: a square is not the same as a length. Collect each kind separately.', C('x²') + ' terms: ' + Q.calc(E([[a, 'x²'], [c, 'x²']]) + ' = ' + E([[a + c, 'x²']])) + '. ' + C('x') + ' terms: ' + Q.calc(E([[bb, 'x'], [d, 'x']]) + ' = ' + E([[bb + d, 'x']])), 'Answer: ' + b(Q.calc(right))], 'x² and x are different kinds of term.');
    }
    var s1 = r.int(2, 6), s2 = r.int(2, 6), n1 = r.int(1, 6);
    var right2 = E([[2 * s1 + s2, 'x'], [n1, '']]);
    return mcq(r, 'A triangle has sides of length ' + C(s1 + 'x') + ', ' + C(s1 + 'x') + ' and ' + C(s2 + 'x + ' + n1) + '.<br>Which expression gives its perimeter?', right2, [E([[2 * s1 + s2 + n1, 'x']]), E([[s1 + s2, 'x'], [n1, '']]), E([[s1 * s1 * s2, 'x³'], [n1, '']]), E([[2 * s1 + s2, 'x²'], [n1, '']])],
      ['The perimeter is the three sides added: ' + C(s1 + 'x + ' + s1 + 'x + ' + s2 + 'x + ' + n1), 'Collect the ' + it('x') + ' terms: ' + s1 + ' + ' + s1 + ' + ' + s2 + ' = ' + (2 * s1 + s2), 'Perimeter: ' + b(Q.calc(right2))], 'Add all three sides, then collect like terms.');
  }

  /* ---------- problem solving ---------- */
  function perimeter(tier, r) {
    var a = r.int(2, 5), bb = r.int(1, 6), c = r.int(1, 4), d = r.int(1, 5), right = E([[2 * a + 2 * c, 'x'], [2 * bb + 2 * d, '']]);
    return mcq(r, 'A rectangle is ' + C(a + 'x + ' + bb) + ' long and ' + C(c + 'x + ' + d) + ' wide.<br>Which expression gives its perimeter?', right, [E([[a + c, 'x'], [bb + d, '']]), E([[2 * a + 2 * c + 2 * bb + 2 * d, 'x']]), E([[a * c, 'x²'], [bb * d, '']]), E([[2 * a + c, 'x'], [2 * bb + d, '']])],
      ['A rectangle has two lengths and two widths: ' + C(a + 'x + ' + bb + ' + ' + a + 'x + ' + bb + ' + ' + c + 'x + ' + d + ' + ' + c + 'x + ' + d), 'Collect ' + it('x') + ' terms: ' + [a, a, c, c].join(' + ') + ' = ' + (2 * a + 2 * c) + '. Collect numbers: ' + [bb, bb, d, d].join(' + ') + ' = ' + (2 * bb + 2 * d) + '.', 'Perimeter: ' + b(Q.calc(right))], 'There are four sides. Add them all.');
  }
  function shop(tier, r) {
    var a = r.int(2, 5), c = r.int(2, 5), bb = r.int(2, 4), d = r.int(1, 4), right = E([[a + c, 'c'], [bb + d, 't']]);
    return mcq(r, 'A cake costs ' + it('c') + ' pence and a tea costs ' + it('t') + ' pence. One table orders ' + a + ' cakes and ' + bb + ' teas. Another orders ' + c + ' cakes and ' + d + ' tea' + (d > 1 ? 's' : '') + '.<br>Which expression gives the total cost in pence?', right, [E([[a + c + bb + d, 'ct']]), E([[a * c, 'c'], [bb * d, 't']]), E([[a + bb, 'c'], [c + d, 't']]), E([[a + c, 'c²'], [bb + d, 't²']])],
      ['First table: ' + Q.calc(E([[a, 'c'], [bb, 't']])) + '. Second table: ' + Q.calc(E([[c, 'c'], [d, 't']])) + '.', 'Add and collect like terms: cakes ' + a + ' + ' + c + ' = ' + (a + c) + ', teas ' + bb + ' + ' + d + ' = ' + (bb + d) + '.', 'Total: ' + b(Q.calc(right))], 'Count cakes with cakes and teas with teas.');
  }
  function value(tier, r) {
    var a = r.int(2, 6), c = r.int(2, 6), d = r.int(1, 9), x = r.int(2, tier === 'H' ? 12 : 6), ans = (a + c) * x + d;
    return { text: 'A triangle has sides ' + C(a + 'x') + ', ' + C(c + 'x') + ' and ' + d + ' (all in cm).<br>Work out its perimeter when ' + C('x = ' + x) + '.', kind: 'number', unit: 'cm', answer: ans,
      steps: ['Add the sides and simplify first: ' + Q.calc(E([[a, 'x'], [c, 'x'], [d, '']]) + ' = ' + E([[a + c, 'x'], [d, '']])), 'Substitute ' + it('x') + ' = ' + x + ': ' + C((a + c) + ' × ' + x + ' + ' + d), C((a + c) * x + ' + ' + d + ' = ' + ans) + ', so the perimeter is ' + b(ans) + ' cm.'],
      hint: function (given) { return given === (a + c + d) * x ? 'The ' + d + ' is not multiplied by x. Only the x terms are.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Collect and multiply terms', gens: [collect, twoLetters, multiplyTerms] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Like or unlike?', gens: [unlike, notEqual, squares] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Build an expression, then simplify', gens: [perimeter, shop, value] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
