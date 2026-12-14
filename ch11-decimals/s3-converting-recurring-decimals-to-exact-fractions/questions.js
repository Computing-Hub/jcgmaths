/* Question generators for 11.3 Converting recurring decimals to exact fractions (Higher). */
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
  // decimals are held as whole numbers of thousandths (or smaller) to avoid floating-point slips
  function d(n, places) { var s = (n / Math.pow(10, places)).toFixed(places); return s.indexOf('.') === -1 ? s : s.replace(/0+$/, '').replace(/\.$/, ''); }
  function num(n, places) { return Number((n / Math.pow(10, places)).toFixed(places)); }
  function dot(s) { return s.split('').map(function (c) { return c + '̇'; }).join(''); }
  function rec1(a) { return '0.' + dot(String(a)); }                                   // 0.(a)
  function rec2(a, c) { return '0.' + dot(String(a)) + dot(String(c)); }               // 0.(ac)
  function recMixed(a, c) { return '0.' + a + dot(String(c)); }                        // 0.a(c)
  function simp(n, den) { var g2 = Q.gcd(n, den); return { n: n / g2, d: den / g2 }; }
  function F(o) { return fr(o.n, o.d); }
  /* ---------- fluency ---------- */
  function oneDigit(tier, r) {
    var a = r.int(1, 8), ans = simp(a, 9);
    return { text: 'Write the recurring decimal ' + rec1(a) + ' (which is 0.' + a + a + a + '…) as a fraction in its simplest form.', kind: 'fraction', answer: ans,
      steps: ['Let ' + it('x') + ' = 0.' + a + a + a + '… One digit repeats, so multiply by 10: ' + K('10' + it('x') + ' = ' + a + '.' + a + a + a + '…'), 'Subtract: ' + K('10' + it('x') + ' − ' + it('x') + ' = ' + a) + ', so ' + K('9' + it('x') + ' = ' + a), it('x') + ' = ' + fr(a, 9) + (ans.d !== 9 ? ' = ' + b(F(ans)) : '') + (ans.d === 9 ? ', so the answer is ' + b(F(ans)) : '')], hint: function () { return 'Call the decimal x, multiply by 10 and subtract x.'; } };
  }
  function twoDigit(tier, r) {
    var a, c; do { a = r.int(0, 9); c = r.int(0, 9); } while (a === c); var n = a * 10 + c, ans = simp(n, 99), s = '' + a + c;
    return { text: 'Write the recurring decimal ' + rec2(a, c) + ' (which is 0.' + s + s + s + '…) as a fraction in its simplest form.', kind: 'fraction', answer: ans,
      steps: ['Let ' + it('x') + ' = 0.' + s + s + '… Two digits repeat, so multiply by 100: ' + K('100' + it('x') + ' = ' + n + '.' + s + s + '…'), 'Subtract: ' + K('99' + it('x') + ' = ' + n), it('x') + ' = ' + fr(n, 99) + (ans.d !== 99 ? ' = ' + b(F(ans)) : ', so the answer is ' + b(F(ans)))], hint: function () { return 'Two digits repeat, so multiply by 100 before subtracting.'; } };
  }
  function mixed(tier, r) {
    var a, c; do { a = r.int(0, 9); c = r.int(1, 9); } while (a === c); var n = a * 10 + c - a, ans = simp(n, 90);
    return { text: 'Write the recurring decimal ' + recMixed(a, c) + ' (which is 0.' + a + c + c + c + '…) as a fraction in its simplest form.', kind: 'fraction', answer: ans,
      steps: ['Let ' + it('x') + ' = 0.' + a + c + c + c + '… Multiply by 10 and by 100 so that the same digits follow the point in both: ' + K('10' + it('x') + ' = ' + a + '.' + c + c + c + '…') + ' and ' + K('100' + it('x') + ' = ' + a + c + '.' + c + c + c + '…'), 'Subtract: ' + K('100' + it('x') + ' − 10' + it('x') + ' = ' + (a * 10 + c) + ' − ' + a) + ', so ' + K('90' + it('x') + ' = ' + n), it('x') + ' = ' + fr(n, 90) + (ans.d !== 90 ? ' = ' + b(F(ans)) : ', so the answer is ' + b(F(ans)))], hint: function () { return 'Only one digit repeats, but it starts in the second decimal place. Use 100x − 10x.'; } };
  }
  /* ---------- reasoning ---------- */
  function multiplier(tier, r) {
    var k = r.int(1, 3), digits = r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, k).join(''), right = Math.pow(10, k);
    return mcq(r, 'To convert 0.' + dot(digits) + ' (which is 0.' + digits + digits + digits + '…) to a fraction, ' + it('x') + ' is multiplied by a power of 10 and then ' + it('x') + ' is subtracted.<br>Which power of 10 should be used?', '§' + right, [10, 100, 1000, 10000].filter(function (v) { return v !== right; }).slice(0, 3).map(function (v) { return '§' + v; }),
      [k + ' digit' + (k > 1 ? 's repeat' : ' repeats') + '.', 'Multiplying by ' + right + ' moves the digits exactly one full repeat to the left, so the decimal parts still match and cancel when ' + it('x') + ' is subtracted.', 'Use ' + b(right) + ', giving ' + K((right - 1) + it('x') + ' = ' + digits) + '.'], 'Count how many digits are in the repeating block.');
  }
  function ninths(tier, r) {
    var a = r.int(1, 7), c = r.int(1, 8 - a); var ans = simp(a + c, 9);
    return { text: 'Work out ' + rec1(a) + ' + ' + rec1(c) + '. Give your answer as a fraction in its simplest form.', kind: 'fraction', answer: ans,
      steps: [rec1(a) + ' = ' + fr(a, 9) + ' and ' + rec1(c) + ' = ' + fr(c, 9) + '.', fr(a, 9) + ' + ' + fr(c, 9) + ' = ' + fr(a + c, 9), ans.d === 9 ? 'The answer is ' + b(F(ans)) + '.' : 'Simplify: ' + b(ans.d === 1 ? String(ans.n) : F(ans))], hint: function () { return 'Convert each recurring decimal to ninths first.'; } };
  }
  function nines(tier, r) {
    return mcq(r, 'Let ' + it('x') + ' = 0.' + dot('9') + ' (0.999…). Then ' + K('10' + it('x') + ' = 9.999…') + ', and subtracting gives ' + K('9' + it('x') + ' = 9') + '.<br>What does this show?', '§0.999… is exactly equal to 1', ['§0.999… is slightly less than 1', '§0.999… is equal to 0.9', '§The method does not work for 9s'],
      [K('9' + it('x') + ' = 9') + ' means ' + it('x') + ' = 1.', 'There is no gap between 0.999… and 1: any gap would have to be smaller than every positive number.', b('0.999… is exactly equal to 1') + '. They are two ways of writing the same number.'], 'Solve 9x = 9.');
  }
  /* ---------- problem solving ---------- */
  function withWhole(tier, r) {
    var w = r.int(1, 5), a = r.int(1, 8), ans = simp(w * 9 + a, 9);
    return { text: 'Write ' + w + '.' + dot(String(a)) + ' (which is ' + w + '.' + a + a + a + '…) as an improper fraction in its simplest form.', kind: 'fraction', improper: true, answer: ans,
      steps: ['Let ' + it('x') + ' = ' + w + '.' + a + a + a + '… Then ' + K('10' + it('x') + ' = ' + w + a + '.' + a + a + a + '…'), 'Subtract: ' + K('9' + it('x') + ' = ' + (w * 10 + a) + ' − ' + w + ' = ' + (w * 9 + a)), it('x') + ' = ' + fr(w * 9 + a, 9) + (ans.d !== 9 ? ' = ' + b(F(ans)) : ', so the answer is ' + b(F(ans)))], hint: function () { return 'The method is the same: 10x − x. Take care with the subtraction.'; } };
  }
  function product(tier, r) {
    var a = r.pick([3, 6]), k = r.pick([3, 6, 9, 12, 15]), val = simp(a * k, 9);
    return { text: 'Work out ' + rec1(a) + ' × ' + k + '. Give an exact answer.', kind: 'number', answer: val.n / val.d,
      steps: ['A rounded decimal such as 0.' + a + a + (a === 6 ? 7 : a) + ' would not give an exact answer. Convert to a fraction first: ' + rec1(a) + ' = ' + fr(a, 9) + ' = ' + F(simp(a, 9)), F(simp(a, 9)) + ' × ' + k + ' = ' + fr(simp(a, 9).n * k, simp(a, 9).d), b(val.n / val.d)], hint: function () { return 'Write the recurring decimal as a fraction, then multiply.'; } };
  }
  function difference(tier, r) {
    var a = r.int(2, 8), c = r.int(1, a - 1), n = (a * 10 + c) - (c * 10 + a), ans = simp(n, 99);
    return { text: 'Work out ' + rec2(a, c) + ' − ' + rec2(c, a) + '. Give your answer as a fraction in its simplest form.', kind: 'fraction', answer: ans,
      steps: [rec2(a, c) + ' = ' + fr(a * 10 + c, 99) + ' and ' + rec2(c, a) + ' = ' + fr(c * 10 + a, 99) + '.', fr(a * 10 + c, 99) + ' − ' + fr(c * 10 + a, 99) + ' = ' + fr(n, 99), 'Simplify (both are multiples of 9): ' + b(F(ans))], hint: function () { return 'Convert each decimal to a fraction with denominator 99.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Recurring decimal to fraction', gens: [oneDigit, twoDigit, mixed] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Why the method works', gens: [multiplier, ninths, nines] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Exact answers', gens: [withWhole, product, difference] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
