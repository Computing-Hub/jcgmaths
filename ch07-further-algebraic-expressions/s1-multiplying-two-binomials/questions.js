/* Question generators for 7.1 Multiplying two binomials. */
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
  function pq(tier, r) { var p = r.int(1, 9), q = tier === 'H' ? r.nz(-9, 9) : r.nz(-5, 9); if (tier === 'H' && r.bool()) p = -p; return [p, q]; }
  function fourSteps(p, q) {
    return ['Multiply each term in the first bracket by each term in the second. There are four products: ' + C('x × x = x²') + ', ' + C('x × ' + sg(q) + ' = ' + E([[q, 'x']]).replace(/<\/?i>/g, '')) + ', ' + C(sg(p) + ' × x = ' + E([[p, 'x']]).replace(/<\/?i>/g, '')) + ', ' + C(sg(p) + ' × ' + sg(q) + ' = ' + f(p * q)),
      'Write them out: ' + Q.calc(E([[1, 'x²'], [q, 'x'], [p, 'x'], [p * q, '']])), 'Collect the two ' + it('x') + ' terms' + (p + q === 0 ? ', which cancel out' : '') + ': ' + b(Q.calc(quad(1, p + q, p * q)))];
  }
  /* ---------- fluency ---------- */
  function expand(tier, r) {
    var t = pq(tier, r), p = t[0], q = t[1];
    return mcq(r, 'Expand and simplify ' + C(f1(p) + f1(q)), quad(1, p + q, p * q), [quad(1, 0, p * q), quad(1, p + q, p + q), quad(1, p * q, p + q), quad(1, p + q, -p * q), quad(1, p - q, p * q), quad(2, p + q, p * q)], fourSteps(p, q), 'There are four multiplications to do, not two. A grid helps.');
  }
  function boxNumber(tier, r) {
    var p = r.int(1, 9), q = r.int(1, 9);
    return { text: C(f1(p) + f1(q) + ' = x² + ') + ' ' + Q.box + C('x + ' + p * q) + '<br>What number goes in the box?', kind: 'number', answer: p + q,
      steps: ['The ' + it('x') + ' terms come from ' + C('x × ' + q) + ' and ' + C(p + ' × x') + '.', 'Together: ' + C(q + 'x + ' + p + 'x = ' + (p + q) + 'x'), 'The number in the box is ' + b(p + q) + '.'], hint: function (given) { return given === p * q ? 'The constant is ' + p + ' × ' + q + '. The number of x’s comes from adding.' : null; } };
  }
  function square(tier, r) {
    var p = tier === 'H' ? r.nz(-9, 9) : r.int(1, 9);
    return mcq(r, 'Expand and simplify ' + C(f1(p) + '²'), quad(1, 2 * p, p * p), [quad(1, 0, p * p), quad(1, p, p * p), quad(1, 2 * p, 2 * p), quad(1, 2 * p, -p * p), quad(1, p * p, 2 * p)],
      [C(f1(p) + '²') + ' means ' + C(f1(p) + f1(p)) + '. Write it as two brackets.'].concat(fourSteps(p, p)), 'Squaring a bracket means multiplying it by itself. Write out both brackets.');
  }
  function harder(tier, r) {
    if (tier !== 'H') return expand(tier, r);
    var a = r.int(2, 4), c = r.pick([1, 1, 2, 3]), p = r.nz(-6, 6), q = r.nz(-6, 6);
    return mcq(r, 'Expand and simplify ' + C(f2(a, p) + f2(c, q)), quad(a * c, a * q + c * p, p * q), [quad(a * c, 0, p * q), quad(a * c, p + q, p * q), quad(a + c, a * q + c * p, p * q), quad(a * c, a * q + c * p, p + q), quad(a * c, a * p + c * q, p * q), quad(a * c, a * q - c * p, p * q)],
      ['Four products: ' + C(a + 'x × ' + (c === 1 ? '' : c) + 'x = ' + a * c + 'x²') + ', ' + C(a + 'x × ' + sg(q) + ' = ' + f(a * q) + 'x') + ', ' + C(sg(p) + ' × ' + (c === 1 ? '' : c) + 'x = ' + f(c * p) + 'x') + ', ' + C(sg(p) + ' × ' + sg(q) + ' = ' + f(p * q)), 'Collect the ' + it('x') + ' terms: ' + C(f(a * q) + 'x' + pm(c * p) + 'x = ' + f(a * q + c * p) + 'x'), 'Answer: ' + b(Q.calc(quad(a * c, a * q + c * p, p * q)))], 'Multiply the coefficients as well as the letters.');
  }
  /* ---------- reasoning ---------- */
  function dots(tier, r) {
    var p = r.int(2, 12);
    return mcq(r, 'Expand and simplify ' + C(f1(p) + f1(-p)), quad(1, 0, -p * p), [quad(1, 0, p * p), quad(1, -2 * p, -p * p), quad(1, 2 * p, -p * p), quad(1, -2 * p, p * p)],
      ['Four products: ' + C('x²') + ', ' + C('−' + p + 'x') + ', ' + C('+' + p + 'x') + ' and ' + C('−' + p * p) + '.', 'The two ' + it('x') + ' terms cancel: ' + C('−' + p + 'x + ' + p + 'x = 0'), 'Answer: ' + b(Q.calc(quad(1, 0, -p * p))) + '. This is called the difference of two squares.'], 'Work out the two x terms carefully. What do they add up to?');
  }
  function findA(tier, r) {
    var a = r.int(1, 9), q = r.int(1, 9);
    return { text: C('(x + k)' + f1(q) + ' = ') + Q.calc(quad(1, a + q, a * q)) + '<br>Find the value of ' + it('k') + '.', kind: 'number', answer: a,
      steps: ['The constant term comes from multiplying the two numbers: ' + C('k × ' + q + ' = ' + a * q), 'So ' + C('k = ' + a * q + ' ÷ ' + q + ' = ' + a), 'Check with the ' + it('x') + ' term: ' + C(a + ' + ' + q + ' = ' + (a + q)) + '. So ' + it('k') + ' = ' + b(a) + '.'], hint: function (given) { return given === a + q ? 'That is the coefficient of x. k and ' + q + ' add to make it.' : null; } };
  }
  function gap(tier, r) {
    var p = r.int(2, 6), k = r.int(1, tier === 'H' ? 9 : 5);
    return { text: 'A student says ' + C(f1(p) + '²') + ' is the same as ' + C('x² + ' + p * p) + '.<br>When ' + C('x = ' + k) + ', how much bigger is ' + C(f1(p) + '²') + ' than ' + C('x² + ' + p * p) + '?', kind: 'number', answer: 2 * p * k,
      steps: [C(f1(p) + '²') + ' with ' + it('x') + ' = ' + k + ': ' + C('(' + k + ' + ' + p + ')² = ' + (k + p) + '² = ' + (k + p) * (k + p)), C('x² + ' + p * p) + ' with ' + it('x') + ' = ' + k + ': ' + C(k * k + ' + ' + p * p + ' = ' + (k * k + p * p)), 'Difference: ' + C((k + p) * (k + p) + ' − ' + (k * k + p * p) + ' = ' + b(2 * p * k)) + '. That is the missing middle term, ' + C(2 * p + 'x') + '.'], hint: function () { return 'Substitute into each expression separately.'; } };
  }
  /* ---------- problem solving ---------- */
  function areaRect(tier, r) {
    var p = r.int(1, 9), q = r.int(1, 9);
    return mcq(r, 'A rectangle is ' + C(f1(p)) + ' cm long and ' + C(f1(q)) + ' cm wide.<br>Which expression gives its area in cm²?', quad(1, p + q, p * q), [quad(1, 0, p * q), E([[2, 'x'], [p + q, '']]), E([[4, 'x'], [2 * p + 2 * q, '']]), quad(1, p * q, p + q)], ['Area = length × width: ' + C(f1(p) + f1(q))].concat(fourSteps(p, q)), 'Area is length times width. Expand the two brackets.');
  }
  function areaValue(tier, r) {
    var p = r.int(1, 6), q = r.int(1, 6), x = r.int(2, tier === 'H' ? 20 : 9), ans = (x + p) * (x + q);
    return { text: 'The area of a rectangle is ' + Q.calc(quad(1, p + q, p * q)) + ' cm².<br>Work out the area when ' + C('x = ' + x) + '.', kind: 'number', unit: 'cm²', answer: ans,
      steps: ['Substitute ' + it('x') + ' = ' + x + ': ' + C(x + '² + ' + (p + q) + ' × ' + x + ' + ' + p * q), C(x * x + ' + ' + (p + q) * x + ' + ' + p * q + ' = ' + ans), 'The area is ' + b(ans) + ' cm². Check: the sides are ' + (x + p) + ' and ' + (x + q) + ', and ' + (x + p) + ' × ' + (x + q) + ' = ' + ans + '.'], hint: function () { return 'Square first, then multiply, then add.'; } };
  }
  function border(tier, r) {
    var p = r.int(1, 6), q = r.int(1, 6);
    return mcq(r, 'A square lawn has sides of ' + it('x') + ' metres. It is extended to a rectangle ' + C(f1(p)) + ' m by ' + C(f1(q)) + ' m.<br>Which expression gives the extra area added?', E([[p + q, 'x'], [p * q, '']]), [quad(1, p + q, p * q), E([[p * q, '']]), E([[p + q, 'x']]), quad(2, p + q, p * q)],
      ['New area: ' + C(f1(p) + f1(q)) + ' = ' + Q.calc(quad(1, p + q, p * q)), 'Original area: ' + C('x²'), 'Subtract: ' + Q.calc(quad(1, p + q, p * q) + ' − ' + it('x²') + ' = ' + b(E([[p + q, 'x'], [p * q, '']])))], 'Find the new area, then take away the area of the original square.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Expand two brackets', gens: [expand, boxNumber, square, harder] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Patterns in expansions', gens: [dots, findA, gap] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Areas with brackets', gens: [areaRect, areaValue, border] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
