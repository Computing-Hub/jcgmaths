/* Question generators for 3.4 Factorising expressions. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  function br(a, p, q, v) { return (a === 1 ? '' : f(a)) + '(' + E([[p, v || 'x'], [q, '']]).replace(/<\/?i>/g, '') + ')'; }
  // an expression hx·p + h·q whose highest common factor is exactly h and has smaller common factors too when possible
  function make(tier, r) {
    var h, p, q;
    do { h = r.pick(tier === 'H' ? [4, 6, 8, 9, 10, 12, 15] : [2, 3, 4, 5, 6, 8, 10]); p = r.int(1, 5); q = r.nz(tier === 'H' ? -9 : 1, 9); } while (Q.gcd(p, Math.abs(q)) !== 1);
    return { h: h, p: p, q: q, text: E([[h * p, 'x'], [h * q, '']]) };
  }
  /* ---------- fluency ---------- */
  function factorise(tier, r) {
    var m = make(tier, r), small = Q.factors(m.h).filter(function (x) { return x > 1 && x < m.h; })[0];
    var wrongs = [br(m.h, m.p, m.h * m.q), br(m.h * m.p, 1, m.q), br(m.h, m.h * m.p, m.q)];
    if (small) wrongs.unshift(br(small, m.p * m.h / small, m.q * m.h / small));
    return mcq(r, 'Factorise fully ' + Q.calc(m.text), br(m.h, m.p, m.q), wrongs,
      ['Find the highest common factor of ' + m.h * m.p + ' and ' + Math.abs(m.h * m.q) + '. It is ' + m.h + '.', 'Write ' + m.h + ' outside a bracket and divide each term by it: ' + C(m.h * m.p + 'x ÷ ' + m.h + ' = ' + (m.p === 1 ? '' : m.p) + 'x') + ' and ' + C(f(m.h * m.q) + ' ÷ ' + m.h + ' = ' + f(m.q)), 'Answer: ' + b(C(br(m.h, m.p, m.q))) + '. Check by expanding.'], '“Fully” means the number outside must be the highest common factor, and expanding your answer must give the original expression.');
  }
  function boxNumber(tier, r) {
    var m = make('F', r);
    return { text: Q.calc(m.text + ' = ' + m.h + '(' + (m.p === 1 ? '' : m.p) + it('x') + ' + ') + ' ' + Q.box + ' ' + Q.calc(')') + '<br>What number goes in the box?', kind: 'number', answer: m.q,
      steps: [m.h + ' has been taken outside the bracket, so each term has been divided by ' + m.h + '.', C(m.h * m.q + ' ÷ ' + m.h + ' = ' + m.q), 'The number in the box is ' + b(m.q) + '. Check: ' + C(m.h + ' × ' + m.q + ' = ' + m.h * m.q)], hint: function (given) { return given === m.h * m.q ? 'The ' + m.h * m.q + ' must be divided by ' + m.h + '.' : null; } };
  }
  function letterFactor(tier, r) {
    if (tier !== 'H') return factorise(tier, r);
    var a = r.int(2, 5), c = r.int(2, 4), k = r.int(1, 5), q = r.nz(-7, 7); while (Q.gcd(k, Math.abs(q)) !== 1) k++;
    var expr = E([[a * k, 'x²'], [a * q, 'x']]), right = a + 'x(' + E([[k, 'x'], [q, '']]).replace(/<\/?i>/g, '') + ')';
    return mcq(r, 'Factorise fully ' + Q.calc(expr), right, [a + '(' + E([[k, 'x²'], [q, 'x']]).replace(/<\/?i>/g, '') + ')', 'x(' + E([[a * k, 'x'], [a * q, '']]).replace(/<\/?i>/g, '') + ')', a + 'x(' + E([[k, 'x'], [a * q, '']]).replace(/<\/?i>/g, '') + ')', a + 'x²(' + E([[k, ''], [q, 'x']]).replace(/<\/?i>/g, '') + ')'],
      ['Both terms share the number factor ' + a + ' and the letter factor ' + it('x') + ', so the highest common factor is ' + C(a + 'x') + '.', 'Divide each term by ' + C(a + 'x') + ': ' + C(a * k + 'x² ÷ ' + a + 'x = ' + (k === 1 ? '' : k) + 'x') + ' and ' + C(f(a * q) + 'x ÷ ' + a + 'x = ' + f(q)), 'Answer: ' + b(C(right))], 'Look for a common factor in the numbers and in the letters.');
  }
  /* ---------- reasoning ---------- */
  function fully(tier, r) {
    var m, small; do { m = make(tier, r); small = Q.factors(m.h).filter(function (x) { return x > 1 && x < m.h; }); } while (!small.length);
    var s = r.pick(small), name = r.pick(Q.NAMES);
    return { text: name + ' factorises ' + Q.calc(m.text) + ' as ' + C(br(s, m.p * m.h / s, m.q * m.h / s)) + '.<br>This is not fully factorised. What number should be outside the bracket?', kind: 'number', answer: m.h,
      steps: ['Look inside ' + name + '’s bracket: ' + m.p * m.h / s + ' and ' + Math.abs(m.q * m.h / s) + ' still share the factor ' + m.h / s + '.', 'Take that out as well: ' + C(s + ' × ' + m.h / s + ' = ' + m.h), 'Fully factorised: ' + C(br(m.h, m.p, m.q)) + '. The number outside is ' + b(m.h) + ', the highest common factor of ' + m.h * m.p + ' and ' + Math.abs(m.h * m.q) + '.'],
      hint: function (given) { return given === m.h / s ? 'That is the factor still left inside. Multiply it by the ' + s + ' already outside.' : null; } };
  }
  function whichFull(tier, r) {
    var m, small; do { m = make(tier, r); small = Q.factors(m.h).filter(function (x) { return x > 1 && x < m.h; }); } while (small.length < 1 || m.q < 0);
    var wrongs = small.map(function (s) { return br(s, m.p * m.h / s, m.q * m.h / s); }).concat([br(m.h, m.p, m.h * m.q), br(m.h * m.p, 1, m.q)]);
    return mcq(r, 'Which is the ' + b('fully') + ' factorised form of ' + Q.calc(m.text) + '?', br(m.h, m.p, m.q), wrongs,
      ['A fully factorised expression has the highest common factor outside, so the terms left inside share no factor.', 'The highest common factor of ' + m.h * m.p + ' and ' + m.h * m.q + ' is ' + m.h + '.', 'Answer: ' + b(C(br(m.h, m.p, m.q))) + '. Inside, ' + m.p + ' and ' + m.q + ' share no factor except 1.'], 'Some options expand correctly but still have a common factor inside the bracket.');
  }
  function check(tier, r) {
    var m = make(tier, r), opts = [[br(m.h, m.p, m.q), true], [br(m.h, m.p, m.q + 1), false], [br(m.h, m.p + 1, m.q), false], [br(m.h + 1, m.p, m.q), false]];
    return mcq(r, 'Expand each option. Which one is equal to ' + Q.calc(m.text) + '?', opts[0][0], opts.slice(1).map(function (o) { return o[0]; }),
      ['Factorising is the reverse of expanding, so any answer can be checked by multiplying out.', C(br(m.h, m.p, m.q)) + ' expands to ' + C(m.h + ' × ' + (m.p === 1 ? '' : m.p) + 'x') + ' and ' + C(m.h + ' × ' + f(m.q)) + ', which is ' + Q.calc(m.text) + '.', 'The answer is ' + b(C(br(m.h, m.p, m.q))) + '.'], 'Multiply out each bracket.');
  }
  /* ---------- problem solving ---------- */
  function side(tier, r) {
    var m = make('F', r), right = E([[m.p, 'x'], [m.q, '']]);
    return mcq(r, 'A rectangle has an area of ' + Q.calc(m.text) + ' cm². One side is ' + m.h + ' cm.<br>Which expression gives the length of the other side?', right, [E([[m.h * m.p, 'x'], [m.q, '']]), E([[m.p, 'x'], [m.h * m.q, '']]), E([[m.h * m.p - m.h, 'x'], [m.h * m.q, '']]), E([[m.p + m.q, 'x']])],
      ['Area = side × side, so the area must factorise as ' + m.h + ' × (other side).', 'Factorise: ' + Q.calc(m.text) + ' = ' + C(br(m.h, m.p, m.q)), 'The other side is ' + b(Q.calc(right)) + ' cm.'], 'Take ' + m.h + ' out as a common factor.');
  }
  function square(tier, r) {
    var p = r.int(1, 5), q = r.int(1, 9); while (Q.gcd(p, q) !== 1) q++;
    var right = E([[p, 'x'], [q, '']]);
    return mcq(r, 'The perimeter of a square is ' + Q.calc(E([[4 * p, 'x'], [4 * q, '']])) + ' cm.<br>Which expression gives the length of one side?', right, [E([[4 * p, 'x'], [q, '']]), E([[p, 'x'], [4 * q, '']]), E([[16 * p, 'x'], [16 * q, '']]), E([[4 * p - 4, 'x'], [4 * q - 4, '']])],
      ['A square has four equal sides, so perimeter = 4 × side.', 'Factorise: ' + Q.calc(E([[4 * p, 'x'], [4 * q, '']])) + ' = ' + C(br(4, p, q)), 'One side is ' + b(Q.calc(right)) + ' cm.'], 'Divide every term by 4.');
  }
  function mental(tier, r) {
    var k = r.pick([7, 13, 17, 23, 37]), a = r.int(20, 70), c = 100 - a;
    return { text: 'Use factorising to work out ' + C(k + ' × ' + a + ' + ' + k + ' × ' + c) + ' without a calculator.', kind: 'number', answer: k * 100,
      steps: ['Both parts share the factor ' + k + ', so take it outside a bracket: ' + C(k + '(' + a + ' + ' + c + ')'), 'The bracket is easy: ' + C(a + ' + ' + c + ' = 100'), C(k + ' × 100 = ' + b(f(k * 100)))], hint: function () { return 'Both multiplications use ' + k + '. What do ' + a + ' and ' + c + ' add up to?'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Take out common factors', gens: [factorise, boxNumber, letterFactor] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Is it fully factorised?', gens: [fully, whichFull, check] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Use factorising', gens: [side, square, mental] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
