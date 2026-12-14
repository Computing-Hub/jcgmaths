/* Question generators for 7.5 Apply your skills (expanding and factorising in problems). */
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
  /* ---------- fluency ---------- */
  function expand(tier, r) {
    var p = r.nz(tier === 'H' ? -9 : -4, 9), q = r.int(1, 9);
    return mcq(r, 'Expand and simplify ' + C(f1(p) + f1(q)), quad(1, p + q, p * q), [quad(1, 0, p * q), quad(1, p * q, p + q), quad(1, p + q, p + q), quad(1, p + q, -p * q), quad(1, p - q, p * q)], ['Four products: ' + C('x²') + ', ' + C(q + 'x') + ', ' + C(f(p) + 'x') + ' and ' + C(f(p * q)) + '.', 'Collect the ' + it('x') + ' terms: ' + C(q + 'x' + pm(p) + 'x = ' + f(p + q) + 'x'), 'Answer: ' + b(Q.calc(quad(1, p + q, p * q)))], 'Use a grid: four products.');
  }
  function factorise(tier, r) {
    var p = r.nz(tier === 'H' ? -9 : -4, 9), q = r.int(1, 9); if (p + q === 0) q++;
    return mcq(r, 'Factorise ' + Q.calc(quad(1, p + q, p * q)), pair(p, q), [pair(-p, -q), pair(p, -q), pair(-p, q), pair(p + 1, q - 1), pair(p - 1, q + 1)].filter(function (w) { return w !== pair(p, q); }), ['Find two numbers that multiply to ' + f(p * q) + ' and add to ' + f(p + q) + '.', 'They are ' + f(p) + ' and ' + f(q) + '.', 'Answer: ' + b(C(pair(p, q)))], 'Multiply to the constant, add to the x coefficient.');
  }
  function dotsNumber(tier, r) {
    var mid = r.pick(tier === 'H' ? [50, 100, 200, 500] : [10, 20, 50, 100]), d = r.int(1, 3), a = mid + d, c = mid - d;
    return { text: 'Use the difference of two squares to work out ' + C(a + '² − ' + c + '²') + ' without a calculator.', kind: 'number', answer: a * a - c * c,
      steps: ['A difference of two squares factorises: ' + C('a² − b² = (a + b)(a − b)'), C('(' + a + ' + ' + c + ')(' + a + ' − ' + c + ') = ' + (a + c) + ' × ' + (a - c)), C((a + c) + ' × ' + (a - c) + ' = ' + b(f(a * a - c * c)))], hint: function () { return 'Add the two numbers, subtract the two numbers, then multiply the results.'; } };
  }
  /* ---------- reasoning ---------- */
  function consecutiveSquares(tier, r) {
    var k = r.int(1, 3);
    return mcq(r, it('n') + ' is a whole number. Simplify ' + C('(n + ' + k + ')² − n²') + '.', 2 * k + 'n + ' + k * k, [String(k * k), 2 * k + 'n', 'n + ' + k * k, '2n² + ' + 2 * k + 'n + ' + k * k],
      ['Expand the bracket: ' + C('(n + ' + k + ')² = n² + ' + 2 * k + 'n + ' + k * k), 'Subtract ' + C('n²') + ': the ' + C('n²') + ' terms cancel.', 'Answer: ' + b(C(2 * k + 'n + ' + k * k)) + (k === 1 ? '. Since 2n is even, this is always odd: the difference between consecutive square numbers is always an odd number.' : '.')], 'Expand the squared bracket first.');
  }
  function oddSquare(tier, r) {
    return mcq(r, 'An odd number can be written as ' + C('2n + 1') + '. Which expression is the square of an odd number?', '4n² + 4n + 1', ['4n² + 1', '2n² + 1', '4n² + 2n + 1', '2n² + 2n + 1'],
      [C('(2n + 1)² = (2n + 1)(2n + 1)'), 'Four products: ' + C('4n²') + ', ' + C('2n') + ', ' + C('2n') + ' and 1.', b(C('4n² + 4n + 1')) + '. This equals ' + C('4(n² + n) + 1') + ', one more than a multiple of 4, so the square of an odd number is always odd.'], 'Write the square as two brackets and expand.');
  }
  function identity(tier, r) {
    var a = r.int(1, 9);
    return { text: C('(x + ' + a + ')² − (x − ' + a + ')² = kx') + '<br>Find the value of ' + it('k') + '.', kind: 'number', answer: 4 * a,
      steps: [C('(x + ' + a + ')² = x² + ' + 2 * a + 'x + ' + a * a), C('(x − ' + a + ')² = x² − ' + 2 * a + 'x + ' + a * a), 'Subtract: the ' + C('x²') + ' terms and the ' + a * a + 's cancel, leaving ' + C(2 * a + 'x − (−' + 2 * a + 'x) = ' + 4 * a + 'x') + '. So ' + it('k') + ' = ' + b(4 * a) + '.'], hint: function (given) { return given === 0 ? 'Subtracting −' + 2 * a + 'x is the same as adding ' + 2 * a + 'x.' : given === 2 * a ? 'Both brackets contribute an x term.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function path(tier, r) {
    var w = r.int(1, 4);
    return mcq(r, 'A square lawn has sides of ' + it('x') + ' metres. A path ' + w + ' m wide runs all the way round it.<br>Which expression gives the area of the path?', E([[4 * w, 'x'], [4 * w * w, '']]), [E([[2 * w, 'x'], [w * w, '']]), E([[4 * w, 'x']]), quad(1, 4 * w, 4 * w * w), E([[4 * w, 'x'], [w * w, '']])],
      ['The path adds ' + w + ' m on each side, so the outer square has sides ' + C('x + ' + 2 * w) + '.', 'Outer area: ' + C('(x + ' + 2 * w + ')² = x² + ' + 4 * w + 'x + ' + 4 * w * w) + '. Lawn area: ' + C('x²') + '.', 'Path area: ' + b(Q.calc(E([[4 * w, 'x'], [4 * w * w, '']])))], 'Find the area of the large square and subtract the lawn.');
  }
  function frame(tier, r) {
    var w = r.int(1, 3), x = r.int(5, tier === 'H' ? 30 : 12);
    return { text: 'A square picture has sides of ' + x + ' cm. It has a frame ' + w + ' cm wide all the way round.<br>What is the area of the frame?', kind: 'number', unit: 'cm²', answer: 4 * w * x + 4 * w * w,
      steps: ['Outer square: side ' + C(x + ' + 2 × ' + w + ' = ' + (x + 2 * w)) + ', area ' + C((x + 2 * w) + '² = ' + (x + 2 * w) * (x + 2 * w)), 'Picture: area ' + C(x + '² = ' + x * x), 'Frame: ' + C((x + 2 * w) * (x + 2 * w) + ' − ' + x * x + ' = ' + b(4 * w * x + 4 * w * w)) + ' cm². (This is a difference of two squares: ' + (2 * x + 2 * w) + ' × ' + 2 * w + '.)'], hint: function (given) { return given === (x + w) * (x + w) - x * x ? 'The frame is on both sides, so the outer square is ' + 2 * w + ' cm wider, not ' + w + '.' : null; } };
  }
  function rectSides(tier, r) {
    var p = r.int(1, 6), q = r.int(p + 1, 9), x = r.int(3, 12);
    return { text: 'A rectangle has an area of ' + Q.calc(quad(1, p + q, p * q)) + ' cm² and sides of the form ' + C('(x + a)') + '.<br>When ' + C('x = ' + x) + ', how long is its longer side?', kind: 'number', unit: 'cm', answer: x + q,
      steps: ['Factorise the area: ' + C(pair(p, q)), 'The sides are ' + C(f1(p)) + ' and ' + C(f1(q)) + '. The longer one is ' + C(f1(q)) + '.', C(x + ' + ' + q + ' = ' + b(x + q)) + ' cm'], hint: function (given) { return given === x + p ? 'That is the shorter side.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Expand and factorise', gens: [expand, factorise, dotsNumber] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Algebra that proves', gens: [consecutiveSquares, oddSquare, identity] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Areas and borders', gens: [path, frame, rectSides] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
