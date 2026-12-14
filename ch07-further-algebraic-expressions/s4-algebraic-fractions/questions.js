/* Question generators for 7.4 Algebraic fractions (Higher). */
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
  function X(s) { return it(s); }
  function lin(a, c) { return E([[a, 'x'], [c, '']]); }
  /* ---------- fluency ---------- */
  function cancelNumber(tier, r) {
    var a = r.int(2, 6), k = r.int(1, 5), m = r.nz(-7, 7);
    return mcq(r, 'Simplify ' + fr(lin(a * k, a * m), a), lin(k, m), [lin(k, a * m), lin(a * k, m), lin(a * k - a, a * m - a), lin(k, -m)], ['Factorise the numerator: ' + Q.calc(lin(a * k, a * m)) + ' = ' + C(a + '(' + (k === 1 ? '' : k) + 'x' + pm(m) + ')'), 'Now the numerator and denominator share the factor ' + a + ', which cancels.', 'Answer: ' + b(Q.calc(lin(k, m)))], 'Every term on top must be divided by ' + a + '.');
  }
  function cancelBracket(tier, r) {
    var p = r.nz(-6, 6), q = r.nz(-6, 6); if (p === q) q = -q; if (p + q === 0) q = q + (q > 0 ? 1 : -1);
    return mcq(r, 'Simplify ' + fr(quad(1, p + q, p * q), X(f1(p).slice(1, -1))), lin(1, q), [lin(1, p), lin(1, p + q), lin(1, p * q), lin(1, -q)].filter(function (w) { return w !== lin(1, q); }),
      ['Factorise the numerator: ' + Q.calc(quad(1, p + q, p * q)) + ' = ' + C(pair(p, q)), 'The bracket ' + C(f1(p)) + ' is a factor of the top and is the whole of the bottom, so it cancels.', 'Answer: ' + b(Q.calc(lin(1, q)))], 'Factorise first. Only whole factors can be cancelled.');
  }
  function addSimple(tier, r) {
    var pr = r.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7]]), a = pr[0], c = pr[1];
    return mcq(r, 'Write ' + fr(X('x'), a) + ' + ' + fr(X('x'), c) + ' as a single fraction.', fr(X((a + c) + 'x'), a * c), [fr(X('2x'), a + c), fr(X('x'), a * c), fr(X('2x'), a * c), fr(X((a + c) + 'x'), a + c)],
      ['Use the common denominator ' + a * c + ': ' + fr(X('x'), a) + ' = ' + fr(X(c + 'x'), a * c) + ' and ' + fr(X('x'), c) + ' = ' + fr(X(a + 'x'), a * c), 'Add the numerators: ' + C(c + 'x + ' + a + 'x = ' + (a + c) + 'x'), 'Answer: ' + b(fr(X((a + c) + 'x'), a * c))], 'Treat it like adding ordinary fractions: find a common denominator.');
  }
  /* ---------- reasoning ---------- */
  function badCancel(tier, r) {
    var k = r.int(2, 9), name = r.pick(Q.NAMES);
    return mcq(r, name + ' simplifies ' + fr(X('x + ' + k), k) + ' by cancelling the ' + k + 's and writes ' + C('x + 1') + '.<br>Which statement is correct?', '§' + name + ' is wrong: ' + k + ' is not a factor of the whole numerator, so nothing cancels', ['§' + name + ' is right', '§' + name + ' is wrong: the answer is ' + X('x'), '§' + name + ' is wrong: the answer is ' + X('x + ' + k * k)],
      ['Test with a number. If ' + it('x') + ' = ' + k + ', the fraction is ' + C('(' + k + ' + ' + k + ') ÷ ' + k + ' = 2') + ', but ' + C('x + 1 = ' + (k + 1)) + '.', 'Cancelling means dividing the whole top and the whole bottom by a common factor. ' + k + ' divides the ' + k + ' on top but not the ' + it('x') + '.', 'The fraction could be split as ' + fr(X('x'), k) + ' + 1, but it does ' + b('not') + ' simplify to ' + C('x + 1') + '.'], 'Substitute a number for x and compare.');
  }
  function dotsFraction(tier, r) {
    var k = r.int(2, 9), plus = r.bool();
    return mcq(r, 'Simplify ' + fr(quad(1, 0, -k * k), X('x ' + (plus ? '+ ' : '− ') + k)), lin(1, plus ? -k : k), [lin(1, plus ? k : -k), lin(1, -k * k), X('x'), lin(1, plus ? -k * k + k : k * k - k)],
      ['The numerator is a difference of two squares: ' + Q.calc(quad(1, 0, -k * k)) + ' = ' + C(pair(k, -k)), 'The bracket ' + C(f1(plus ? k : -k)) + ' cancels with the denominator.', 'Answer: ' + b(Q.calc(lin(1, plus ? -k : k)))], 'Factorise the numerator as a difference of two squares.');
  }
  function evaluate(tier, r) {
    var p = r.int(1, 6), q = r.int(1, 9), x = r.int(11, 60);
    return { text: 'Work out the value of ' + fr(quad(1, p + q, p * q), X('x + ' + p)) + ' when ' + C('x = ' + x) + ', without a calculator.', kind: 'number', answer: x + q,
      steps: ['Simplify before substituting. Factorise the numerator: ' + C(pair(p, q)), 'Cancel ' + C(f1(p)) + ' to leave ' + C('x + ' + q), 'Now substitute: ' + C(x + ' + ' + q + ' = ' + b(x + q))], hint: function () { return 'Simplifying first avoids a hard division.'; } };
  }
  /* ---------- problem solving ---------- */
  function addBinomials(tier, r) {
    var pr = r.pick([[2, 3], [2, 4], [3, 4], [2, 5], [3, 6], [4, 6]]), m = pr[0], n = pr[1], L = Q.lcm(m, n), a = r.int(1, 7), c = r.int(1, 7), u = L / m, v = L / n;
    var top = lin(u + v, u * a + v * c);
    return mcq(r, 'Write ' + fr(X('x + ' + a), m) + ' + ' + fr(X('x + ' + c), n) + ' as a single fraction.', fr(top, L), [fr(lin(2, a + c), m + n), fr(lin(2, a + c), L), fr(lin(u + v, a + c), L), fr(lin(u + v, u * a + v * c), m + n)],
      ['The common denominator is ' + L + '. Multiply the first fraction top and bottom by ' + u + ' and the second by ' + v + '.', 'Numerators: ' + C(u + '(x + ' + a + ') + ' + v + '(x + ' + c + ') = ' + (u === 1 ? '' : u) + 'x + ' + u * a + ' + ' + (v === 1 ? '' : v) + 'x + ' + v * c), 'Collect: ' + b(fr(top, L))], 'The whole numerator is multiplied, so use brackets.');
  }
  function cancelTerms(tier, r) {
    var a = r.int(2, 6), k = r.int(2, 5);
    return mcq(r, 'Simplify ' + fr(X(a + 'x²'), X(a * k + 'x')), fr(X('x'), k), [fr(X('x²'), k), X(k + 'x'), fr(1, X(k + 'x')), fr(X('x'), a * k)],
      ['Cancel the numbers: ' + a + ' and ' + a * k + ' share the factor ' + a + ', leaving 1 and ' + k + '.', 'Cancel the letters: ' + C('x² ÷ x = x'), 'Answer: ' + b(fr(X('x'), k))], 'Cancel number factors and letter factors separately.');
  }
  function mean(tier, r) {
    var m = r.int(2, 9), a = r.int(1, 6), c = r.int(1, 6), d = 3 * m - a - c; while (d <= 0) { m++; d = 3 * m - a - c; }
    return mcq(r, 'Three lengths are ' + C('x + ' + a) + ', ' + C('x + ' + c) + ' and ' + C('x + ' + d) + '.<br>Which expression gives their mean, in its simplest form?', lin(1, m), [lin(3, 3 * m), lin(1, 3 * m), lin(3, m), lin(1, a + c + d)],
      ['Mean = total ÷ 3. Total: ' + Q.calc(lin(3, 3 * m)), 'As a fraction: ' + fr(lin(3, 3 * m), 3) + '. Factorise the top: ' + C('3(x + ' + m + ')'), 'Cancel the 3: ' + b(Q.calc(lin(1, m)))], 'Add the three expressions, then divide every term by 3.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Simplify and add', gens: [cancelNumber, cancelBracket, addSimple] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What can be cancelled?', gens: [badCancel, dotsFraction, evaluate] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Combine algebraic fractions', gens: [addBinomials, cancelTerms, mean] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
