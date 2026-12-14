/* Question generators for 27.1 Approximate and exact values. */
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
  function isSurd(tier, r) {
    var n = r.pick([2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 15, 20]), sq = r.shuffle([4, 9, 16, 25, 36, 49, 64, 81, 100]).slice(0, 3);
    return mcq(r, 'Which of these is a surd?', '√' + n, sq.map(function (s) { return '√' + s; }),
      ['A surd is a root that does not work out to a whole number or a fraction.', sq.map(function (s) { return K('√' + s + ' = ' + Math.sqrt(s)); }).join(', ') + ', so these are not surds.', n + ' is not a square number, so ' + b(K('√' + n)) + ' is a surd.'], 'Which number under the root is not a square number?');
  }
  function squareSurd(tier, r) {
    var n = r.pick([2, 3, 5, 6, 7, 10, 11, 13, 15, 17]), form = r.bool();
    return { text: 'Work out ' + K(form ? '√' + n + ' × √' + n : '(√' + n + ')<sup>2</sup>') + '.', kind: 'number', answer: n,
      steps: [K('√' + n) + ' is the number that gives ' + n + ' when it is multiplied by itself.', 'So ' + K('√' + n + ' × √' + n) + ' = ' + b(n)], hint: function (given) { return given === n * n ? 'Squaring undoes the square root. It does not square ' + n + ' again.' : 'What does a square root mean?'; } };
  }
  function exactCircle(tier, r) {
    var rad = r.int(2, 9), area = r.bool(), right = (area ? rad * rad : 2 * rad) + 'π', v = area ? Math.PI * rad * rad : 2 * Math.PI * rad;
    return mcq(r, 'A circle has radius ' + rad + ' cm. What is the <strong>exact</strong> ' + (area ? 'area, in cm²' : 'circumference, in cm') + '?', right, [(area ? 2 * rad : rad * rad) + 'π', v.toFixed(1), v.toFixed(2), rad + 'π'],
      [(area ? 'Area = π' + I('r') + '² = π × ' + rad + '²' : 'Circumference = 2π' + I('r') + ' = 2 × π × ' + rad), 'Leave π as a symbol. Any decimal, however many places it has, has been rounded and is not exact.', b(K(right)) + (area ? ' cm²' : ' cm')], 'Exact means π stays in the answer.');
  }
  /* ---------- reasoning ---------- */
  function exactValue(tier, r) {
    var t = r.pick([['one third', fr(1, 3), ['0.3', '0.33', '0.333'], 0], ['two thirds', fr(2, 3), ['0.6', '0.67', '0.667'], 0], ['the square root of 2', '√2', ['1.4', '1.41', '1.414'], 1], ['the square root of 3', '√3', ['1.7', '1.73', '1.732'], 1], ['one seventh', fr(1, 7), ['0.14', '0.143', '0.1429'], 0], ['the square root of 5', '√5', ['2.2', '2.24', '2.236'], 1], ['one ninth', fr(1, 9), ['0.1', '0.11', '0.111'], 0]]);
    return mcq(r, 'Which of these is the exact value of ' + t[0] + '?', K(t[1]), t[2].map(function (x) { return K(x); }),
      ['Each decimal has been rounded, so it is close but not exact.', 'Only the ' + (t[3] ? 'surd' : 'fraction') + ' is exact: ' + b(K(t[1]))], 'A decimal that stops has usually been rounded.');
  }
  function tooBig(tier, r) {
    var t = r.pick([['π', '3.14', 0, '3.14159…'], ['π', '3.142', 1, '3.14159…'], ['√2', '1.41', 0, '1.41421…'], ['√2', '1.5', 1, '1.41421…'], ['√3', '1.73', 0, '1.73205…'], ['√5', '2.24', 1, '2.23606…'], [fr(1, 3), '0.33', 0, '0.33333…'], [fr(2, 3), '0.67', 1, '0.66666…'], ['√10', '3.2', 1, '3.16227…'], ['√7', '2.6', 0, '2.64575…']]);
    var name = r.pick(Q.NAMES), k = r.int(2, 9), ans = t[2] ? 'Slightly too big' : 'Slightly too small';
    return mcq(r, name + ' uses ' + t[1] + ' instead of ' + K(t[0]) + ' to work out ' + K(k + ' × ' + t[0]) + '.<br>How does her answer compare with the exact value?', '§' + ans, [t[2] ? '§Slightly too small' : '§Slightly too big', '§Exactly right', '§It could be either'],
      [K(t[0] + ' = ' + t[3]), t[1] + ' is ' + (t[2] ? 'more' : 'less') + ' than this, so multiplying it by ' + k + ' gives an answer that is ' + (t[2] ? 'too big' : 'too small') + '.', b(ans)], 'Is ' + t[1] + ' more or less than the true value?');
  }
  function sideOfSquare(tier, r) {
    var n = r.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 21, 22]), v = Math.sqrt(n);
    return mcq(r, 'A square has an area of ' + n + ' cm². What is the exact length of one side, in cm?', K('√' + n), [K(v.toFixed(1)), K(v.toFixed(2)), K(fr(n, 4)), K(fr(n, 2))],
      ['The side of a square is the square root of its area.', n + ' is not a square number, so the root does not work out exactly. Leave it as a surd.', b(K('√' + n)) + ' cm'], 'Which operation undoes squaring?');
  }
  /* ---------- problem solving ---------- */
  function hypExact(tier, r) {
    var a = r.int(1, 6), c = r.int(a + 1, 8), s = a * a + c * c; if (simp(s)[0] > 1) return hypExact(tier, r);
    return mcq(r, 'A right-angled triangle has shorter sides of ' + a + ' cm and ' + c + ' cm.<br>What is the exact length of the longest side, in cm?', '√' + s, [Math.sqrt(s).toFixed(2), '√' + (a + c), String(a + c), String(s)],
      ['Pythagoras’ theorem: the square of the longest side is ' + K(a + '² + ' + c + '² = ' + a * a + ' + ' + c * c + ' = ' + s) + '.', 'The longest side is the square root of ' + s + '. ' + s + ' is not a square number, so leave the answer as a surd.', b(K('√' + s)) + ' cm'], 'Square the two shorter sides and add them first.');
  }
  function perimeterSquare(tier, r) {
    var n = r.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17]);
    return mcq(r, 'A square has an area of ' + n + ' cm². What is its exact perimeter, in cm?', '4√' + n, ['√' + 4 * n, (4 * Math.sqrt(n)).toFixed(1), String(4 * n), n + '√4'],
      ['Each side is ' + K('√' + n) + ' cm, because the side is the square root of the area.', 'There are four equal sides: ' + K('4 × √' + n), b(K('4√' + n)) + ' cm'], 'Find one side first, then multiply by 4.');
  }
  function radiusFromPi(tier, r) {
    var n = r.int(2, 12), area = r.bool();
    return { text: area ? 'The exact area of a circle is ' + K(n * n + 'π') + ' cm². Work out its radius, in cm.' : 'The exact circumference of a circle is ' + K(2 * n + 'π') + ' cm. Work out its radius, in cm.', kind: 'number', answer: n, unit: 'cm',
      steps: area ? ['Area = π' + I('r') + '², so ' + K('π' + I('r') + '² = ' + n * n + 'π'), 'Divide both sides by π: ' + K(I('r') + '² = ' + n * n), I('r') + ' = ' + K('√' + n * n) + ' = ' + b(n) + ' cm'] : ['Circumference = 2π' + I('r') + ', so ' + K('2π' + I('r') + ' = ' + 2 * n + 'π'), 'Divide both sides by 2π.', I('r') + ' = ' + b(n) + ' cm'],
      hint: function (given) { return area && given === n * n ? 'That is r². Take the square root.' : !area && given === 2 * n ? 'That is the diameter. Halve it.' : 'Write the formula, then divide both sides by π.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Surds and exact answers', gens: [isSurd, squareSurd, exactCircle] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Exact or approximate?', gens: [exactValue, tooBig, sideOfSquare] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Exact lengths', gens: [hypExact, perimeterSquare, radiusFromPi] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
