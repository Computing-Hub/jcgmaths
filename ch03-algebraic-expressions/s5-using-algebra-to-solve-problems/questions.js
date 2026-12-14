/* Question generators for 3.5 Using algebra to solve problems. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  /* ---------- fluency ---------- */
  function perimeterExpr(tier, r) {
    var a = r.int(1, 4), bb = r.int(1, 6), w = r.int(2, 9), right = E([[2 * a, 'x'], [2 * bb + 2 * w, '']]);
    return mcq(r, 'A rectangle has length ' + Q.calc(E([[a, 'x'], [bb, '']])) + ' cm and width ' + w + ' cm.<br>Which expression gives its perimeter?', right, [E([[a, 'x'], [bb + w, '']]), E([[2 * a, 'x'], [bb + w, '']]), E([[a * w, 'x'], [bb * w, '']]), E([[2 * a, 'x'], [2 * bb + w, '']])],
      ['Perimeter = 2 × length + 2 × width: ' + C('2(' + E([[a, 'x'], [bb, '']]).replace(/<\/?i>/g, '') + ') + 2 × ' + w), 'Expand: ' + Q.calc(E([[2 * a, 'x'], [2 * bb, ''], [2 * w, '']])), 'Simplify: ' + b(Q.calc(right))], 'There are two lengths and two widths.');
  }
  function consecutive(tier, r) {
    var k = r.pick([3, 4, 5]), sum = k * (k - 1) / 2, list = [], i; for (i = 0; i < k; i++) list.push(i === 0 ? 'n' : 'n + ' + i);
    return mcq(r, it('n') + ' is a whole number. Which expression is the sum of ' + k + ' consecutive whole numbers starting with ' + it('n') + '?', k + 'n + ' + sum, [k + 'n', k + 'n + ' + k, 'n + ' + sum, k + 'n + ' + (sum + k)],
      ['Consecutive numbers go up by 1 each time: ' + list.map(C).join(', ') + '.', 'Add them. There are ' + k + ' lots of ' + it('n') + ', and the numbers add to ' + sum + '.', 'Sum: ' + b(C(k + 'n + ' + sum))], 'Write out each of the numbers in terms of n first.');
  }
  function substituteContext(tier, r) {
    var a = r.int(2, 5), c = r.int(3, 9), x = r.int(3, tier === 'H' ? 15 : 8), ans = 2 * (a * x + c) + 2 * x;
    return { text: 'A rectangle has length ' + C(a + 'x + ' + c) + ' cm and width ' + it('x') + ' cm.<br>Work out its perimeter when ' + C('x = ' + x) + '.', kind: 'number', unit: 'cm', answer: ans,
      steps: ['Length: ' + C(a + ' × ' + x + ' + ' + c + ' = ' + (a * x + c)) + ' cm. Width: ' + x + ' cm.', 'Perimeter = 2 × length + 2 × width: ' + C('2 × ' + (a * x + c) + ' + 2 × ' + x), C(2 * (a * x + c) + ' + ' + 2 * x + ' = ' + b(ans)) + ' cm'], hint: function (given) { return given === a * x + c + x ? 'That is one length plus one width. A rectangle has two of each.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function parity(tier, r) {
    var want = r.bool() ? 'even' : 'odd', k = r.int(1, 4) * 2;
    var even = ['2n', '2n + ' + k, '4n'], odd = ['2n + 1', '2n − 1', '2n + ' + (k + 1)], neither = ['n + ' + k, 'n + 1', '3n', 'n²'];
    var right = r.pick(want === 'even' ? even : odd), wrongs = r.shuffle(neither).slice(0, 2).concat([r.pick(want === 'even' ? odd : even)]);
    return mcq(r, it('n') + ' is a whole number. Which expression is ' + b('always ' + want) + '?', right, wrongs,
      [C('2n') + ' is always even, because it is 2 multiplied by a whole number. Adding an even number keeps it even; adding an odd number makes it odd.', 'Expressions like ' + C('n + 1') + ', ' + C('3n') + ' or ' + C('n²') + ' are sometimes odd and sometimes even, depending on ' + it('n') + '. Try ' + it('n') + ' = 1 and ' + it('n') + ' = 2.', b(C(right)) + ' is always ' + want + '.'], 'Test each expression with n = 1 and n = 2. “Always” means it must work for both.');
  }
  function multipleOf(tier, r) {
    var k = r.pick([3, 5]), sum = k * (k - 1) / 2;
    return mcq(r, 'The sum of ' + k + ' consecutive whole numbers is ' + C(k + 'n + ' + sum) + '.<br>Which statement does this prove?', '§The sum is always a multiple of ' + k + ', because it equals ' + k + '(' + it('n') + ' + ' + sum / k + ')',
      ['§The sum is always even', '§The sum is always odd', '§The sum is always a multiple of ' + sum + ', because ' + sum + ' is added'],
      ['Factorise the expression: ' + C(k + 'n + ' + sum + ' = ' + k + '(n + ' + sum / k + ')'), C('n + ' + sum / k) + ' is a whole number, so the sum is ' + k + ' × a whole number.', 'That makes it ' + b('always a multiple of ' + k) + '. (It is ' + k + ' times the middle number.)'], 'Try factorising the expression.');
  }
  function trick(tier, r) {
    var a = r.pick([2, 4]), c = a * r.int(2, 6), name = r.pick(Q.NAMES);
    return { text: name + ' says: “Think of a number. Multiply it by ' + a + '. Add ' + c + '. Divide by ' + a + '. Subtract the number you first thought of.”<br>The answer is always the same. What is it?', kind: 'number', answer: c / a,
      steps: ['Call the starting number ' + it('n') + ' and follow the steps with algebra. Multiply by ' + a + ': ' + C(a + 'n') + '. Add ' + c + ': ' + C(a + 'n + ' + c) + '.', 'Divide by ' + a + ' (every term): ' + C('n + ' + c / a) + '.', 'Subtract ' + it('n') + ': ' + C('n + ' + c / a + ' − n = ' + c / a) + '. The ' + it('n') + ' has gone, so the answer is always ' + b(c / a) + ' whatever number was chosen.'],
      hint: function () { return 'Try it with two different starting numbers, then use n to see why.'; } };
  }
  /* ---------- problem solving ---------- */
  function plans(tier, r) {
    var f1 = r.int(8, 15), r1 = r.int(2, 4), r2 = r1 + r.int(2, 4), m = r.int(3, tier === 'H' ? 20 : 9), c1 = f1 + r1 * m, c2 = r2 * m;
    if (c1 === c2) { m++; c1 = f1 + r1 * m; c2 = r2 * m; }
    return { text: 'Gym A costs ' + C(f1 + ' + ' + r1 + 'v') + ' pounds for ' + it('v') + ' visits. Gym B costs ' + C(r2 + 'v') + ' pounds.<br>Hana makes ' + m + ' visits. How much does she save by choosing the cheaper gym?', kind: 'number', prefix: '£', answer: Math.abs(c1 - c2),
      steps: ['Gym A: ' + C(f1 + ' + ' + r1 + ' × ' + m + ' = ' + c1), 'Gym B: ' + C(r2 + ' × ' + m + ' = ' + c2), 'Gym ' + (c1 < c2 ? 'A' : 'B') + ' is cheaper. Saving: ' + C(Math.max(c1, c2) + ' − ' + Math.min(c1, c2) + ' = ' + b(Math.abs(c1 - c2)))], hint: function (given) { return given === Math.min(c1, c2) ? 'That is the cheaper cost. The question asks for the saving.' : null; } };
  }
  function fence(tier, r) {
    var a = r.int(2, 4), bb = r.int(1, 5), right = E([[2 * a + 2, 'x'], [2 * bb, '']]);
    return mcq(r, 'A rectangular garden is ' + it('x') + ' metres wide. Its length is ' + bb + ' metres more than ' + a + ' times its width.<br>Which expression gives the length of fence needed to go all the way round?', right, [E([[a + 1, 'x'], [bb, '']]), E([[2 * a, 'x'], [2 * bb, '']]), E([[a, 'x²'], [bb, 'x']]), E([[2 * a + 2, 'x'], [bb, '']])],
      ['Width: ' + C('x') + '. Length: ' + C(a + 'x + ' + bb) + '.', 'The fence is the perimeter: ' + C('2(' + a + 'x + ' + bb + ') + 2x'), 'Expand and simplify: ' + Q.calc(E([[2 * a, 'x'], [2 * bb, ''], [2, 'x']])) + ' = ' + b(Q.calc(right))], 'Write an expression for the length first, then add up all four sides.');
  }
  function ticketsTotal(tier, r) {
    var a = r.int(2, 4), c = r.int(2, 5), d = r.int(2, 6), p = r.int(4, 12), ans = a * (p + d) + c * p;
    return { text: 'A child ticket costs £' + it('p') + '. An adult ticket costs £' + d + ' more. A group buys ' + a + ' adult and ' + c + ' child tickets.<br>The total is ' + Q.calc(E([[a + c, 'p'], [a * d, '']])) + ' pounds. What is the total when a child ticket costs £' + p + '?', kind: 'number', prefix: '£', answer: ans,
      steps: ['Substitute ' + it('p') + ' = ' + p + ' into ' + Q.calc(E([[a + c, 'p'], [a * d, '']])) + ': ' + C((a + c) + ' × ' + p + ' + ' + a * d), C((a + c) * p + ' + ' + a * d + ' = ' + ans), 'The total is ' + b('£' + ans) + '. Check: ' + a + ' adults at £' + (p + d) + ' and ' + c + ' children at £' + p + '.'], hint: function () { return 'Replace p with ' + p + ' and multiply before adding.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Form and use expressions', gens: [perimeterExpr, consecutive, substituteContext] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Show that something is always true', gens: [parity, multipleOf, trick] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Model a situation with algebra', gens: [plans, fence, ticketsTotal] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
