/* Question generators for 27.3 Working with surds. */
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
  function sd(a, n) { return n === 1 ? f(a) : (a === 1 ? '' : a === -1 ? '−' : f(a)) + '√' + n; }      // a√n
  function simp(n) { var i; for (i = Math.floor(Math.sqrt(n)); i > 1; i--) if (n % (i * i) === 0) return [i, n / (i * i)]; return [1, n]; }
  function isSq(n) { var s = Math.round(Math.sqrt(n)); return s * s === n; }
  var NS = [2, 3, 5, 6, 7, 10, 11, 13];
  /* ---------- fluency ---------- */
  function rationaliseSimple(tier, r) {
    var a = r.int(1, 12), n = r.pick([2, 3, 5, 6, 7]), g2 = Q.gcd(a, n), p = a / g2, q = n / g2, right = q === 1 ? sd(p, n) : fr(sd(p, n), q);
    return mcq(r, 'Rationalise the denominator of ' + K(fr(a, '√' + n)) + '. Give your answer in its simplest form.', K(right), [K(sd(a, n)), K(fr(sd(a, n), n * n)), K(q === 1 ? f(p) : fr(p, q))],
      ['Multiply the top and the bottom by ' + K('√' + n) + ': ' + K(fr(a + ' × √' + n, '√' + n + ' × √' + n) + ' = ' + fr(sd(a, n), n)), g2 > 1 ? 'Simplify: divide ' + a + ' and ' + n + ' by ' + g2 + '.' : 'The whole numbers ' + a + ' and ' + n + ' have no common factor, so this is fully simplified.', b(K(right))], 'Multiply the top and bottom by √' + n + '.');
  }
  function conjProduct(tier, r) {
    var a = r.int(2, 9), n = r.pick(NS), v = a * a - n;
    return { text: 'Expand and simplify ' + K('(' + a + ' + √' + n + ')(' + a + ' − √' + n + ')') + '.', kind: 'number', answer: v,
      steps: ['Multiply out the brackets: ' + K(a * a + ' − ' + sd(a, n) + ' + ' + sd(a, n) + ' − ' + n), 'The surd terms cancel, leaving ' + K(a * a + ' − ' + n) + '.', b(f(v))], hint: function (given) { return given === a * a + n ? 'The last term is negative: +√' + n + ' × −√' + n + ' = −' + n + '.' : 'Multiply all four pairs. The middle terms cancel.'; } };
  }
  function multiplyBy(tier, r) {
    var n = r.pick([2, 3, 5, 6, 7, 11]), a = r.int(2, 9); while (a === n || isSq(a * n)) a++;
    return mcq(r, 'To rationalise the denominator of ' + K(fr(a, '√' + n)) + ', what should the top and bottom be multiplied by?', '√' + n, [String(n), '√' + a, String(a)],
      ['The denominator needs to become a whole number.', K('√' + n + ' × √' + n + ' = ' + n) + ', so multiply top and bottom by ' + b(K('√' + n)) + '.'], 'What turns √' + n + ' into a whole number?');
  }
  /* ---------- reasoning ---------- */
  function expandDouble(tier, r) {
    var a = r.int(1, 6), c = r.int(1, 6), n = r.pick([2, 3, 5, 7]), right = (a * c + n) + ' + ' + sd(a + c, n);
    return mcq(r, 'Expand and simplify ' + K('(' + a + ' + √' + n + ')(' + c + ' + √' + n + ')') + '.', right, [a * c + ' + ' + sd(a + c, n), (a * c + n) + ' + ' + sd(a * c, n), (a * c + n * n) + ' + ' + sd(a + c, n), (a * c + n) + ' + ' + sd(a + c + 1, n)],
      ['Multiply all four pairs: ' + K(a * c + ' + ' + sd(a, n) + ' + ' + sd(c, n) + ' + ' + n), 'Collect the whole numbers, ' + K(a * c + ' + ' + n + ' = ' + (a * c + n)) + ', and the surds, ' + K(sd(a, n) + ' + ' + sd(c, n) + ' = ' + sd(a + c, n)) + '.', b(K(right))], '√' + n + ' × √' + n + ' = ' + n + ', a whole number.');
  }
  function squareBracket(tier, r) {
    var a = r.int(1, 7), n = r.pick([2, 3, 5, 7]), askP = r.bool(), v = askP ? a * a + n : 2 * a;
    return { text: K('(' + a + ' + √' + n + ')<sup>2</sup> = ' + I('p') + ' + ' + I('q') + '√' + n) + '<br>Find the value of ' + I(askP ? 'p' : 'q') + '.', kind: 'number', answer: v,
      steps: ['Write the square as two brackets: ' + K('(' + a + ' + √' + n + ')(' + a + ' + √' + n + ')'), 'Multiply out: ' + K(a * a + ' + ' + sd(a, n) + ' + ' + sd(a, n) + ' + ' + n + ' = ' + (a * a + n) + ' + ' + sd(2 * a, n)), I(askP ? 'p' : 'q') + ' = ' + b(v)], hint: function (given) { return askP && given === a * a ? 'Add the ' + n + ' from √' + n + ' × √' + n + '.' : !askP && given === a ? 'There are two middle terms.' : 'Squaring means multiplying the bracket by itself.'; } };
  }
  function conjChoice(tier, r) {
    var n = r.pick([2, 3, 5, 7]), a = r.int(2, 7), k = r.int(1, 9), plus = r.bool(), s = plus ? ' + ' : ' − ', o = plus ? ' − ' : ' + '; if (a === n) a++;
    return mcq(r, 'To rationalise the denominator of ' + K(fr(k, a + s + '√' + n)) + ', what should the top and bottom be multiplied by?', a + o + '√' + n, [a + s + '√' + n, '√' + n, a + o + n],
      ['Use the same two terms with the opposite sign between them.', K('(' + a + s + '√' + n + ')(' + a + o + '√' + n + ') = ' + a * a + ' − ' + n + ' = ' + f(a * a - n)) + ', a whole number, because the surd terms cancel.', b(K(a + o + '√' + n))], 'Change the sign in the middle.');
  }
  /* ---------- problem solving ---------- */
  function rationaliseConj(tier, r) {
    var t = r.pick([[2, 3, 1], [3, 7, 2], [3, 5, 4], [4, 14, 2], [2, 2, 2], [3, 2, 7], [4, 15, 1], [3, 6, 3], [5, 23, 2], [4, 13, 3], [4, 11, 5]]), a = t[0], n = t[1], d = t[2], m = r.int(1, 4), k = d * m, plus = r.bool(), s = plus ? ' + ' : ' − ', o = plus ? ' − ' : ' + ';
    var right = m * a + o + sd(m, n), conj = a + o + '√' + n;
    return mcq(r, 'Rationalise the denominator of ' + K(fr(k, a + s + '√' + n)) + '. Give your answer in its simplest form.', right, [m * a + s + sd(m, n), k * a + o + sd(k, n), k * a + s + sd(k, n), m * a + o + sd(m + 1, n), (m * a + 1) + o + sd(m, n)],
      ['Multiply the top and bottom by ' + K(conj) + ', which has the opposite sign in the middle.', 'Bottom: ' + K('(' + a + s + '√' + n + ')(' + conj + ') = ' + a * a + ' − ' + n + ' = ' + d), 'Top: ' + K(k + '(' + conj + ')') + (d > 1 ? '. Dividing by ' + d + ' leaves ' + K(m + '(' + conj + ')') + '.' : '.'), b(K(right))], 'Multiply the top and bottom by ' + a + (plus ? ' − ' : ' + ') + '√' + n + '.');
  }
  function hypSurd(tier, r) {
    var p = r.pick([[2, 7], [3, 6], [5, 11], [6, 10], [3, 13], [10, 15], [5, 20], [11, 14], [8, 17], [13, 23], [17, 19], [7, 18]]), s = p[0] + p[1], v = Math.sqrt(s);
    return { text: 'A right-angled triangle has shorter sides of ' + K('√' + p[0]) + ' cm and ' + K('√' + p[1]) + ' cm.<br>Work out the length of the longest side, in cm.', kind: 'number', answer: v, unit: 'cm',
      steps: ['Pythagoras’ theorem: square the shorter sides. ' + K('(√' + p[0] + ')² = ' + p[0]) + ' and ' + K('(√' + p[1] + ')² = ' + p[1]), 'Add: ' + K(p[0] + ' + ' + p[1] + ' = ' + s), K('√' + s) + ' = ' + b(v) + ' cm'], hint: function (given) { return given === s ? 'That is the square of the longest side. Take the square root.' : 'Squaring a square root gives the number under the root.'; } };
  }
  function overSelf(tier, r) {
    var n = r.pick([2, 3, 5, 6, 7, 10, 11]);
    return mcq(r, 'Simplify ' + K(fr(n, '√' + n)) + '.', K('√' + n), [K(String(n)), K('1'), K(fr(1, '√' + n))],
      ['Multiply the top and bottom by ' + K('√' + n) + ': ' + K(fr(n + '√' + n, n)), 'Cancel the ' + n + ' on the top and bottom.', b(K('√' + n))], 'Rationalise the denominator, then cancel.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Rationalise and expand', gens: [rationaliseSimple, conjProduct, multiplyBy] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Brackets with surds', gens: [expandDouble, squareBracket, conjChoice] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Harder denominators', gens: [rationaliseConj, hypSurd, overSelf] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
