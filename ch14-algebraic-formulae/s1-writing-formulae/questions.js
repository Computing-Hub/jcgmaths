/* Question generators for 14.1 Writing formulae. */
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
  function d(n, places) { var s = (n / Math.pow(10, places)).toFixed(places); return s.indexOf('.') === -1 ? s : s.replace(/0+$/, '').replace(/\.$/, ''); }
  function A(s) { return K(it(s)); }                 // algebra with italic letters
  function I(s) { return '<i>' + s + '</i>'; }       // one italic letter (capital or lower case)
  function F2(top, bottom) { return K(fr(top, bottom)); }
  /* ---------- fluency ---------- */
  function costFormula(tier, r) {
    var fixed = r.int(2, 12) * 5, rate = r.int(2, 9) * (tier === 'H' ? 5 : 1), t = r.pick([['A plumber charges a £' + fixed + ' call-out fee plus £' + rate + ' per hour.', 'h', 'hours'], ['A taxi charges £' + fixed + ' plus £' + rate + ' per mile.', 'm', 'miles'], ['Hiring a hall costs £' + fixed + ' plus £' + rate + ' per guest.', 'g', 'guests']]);
    var v = t[1];
    return mcq(r, t[0] + '<br>Which formula gives the total cost, £' + I('C') + ', for ' + I(v) + ' ' + t[2] + '?', '§' + I('C') + ' = ' + fixed + ' + ' + rate + I(v), ['§' + I('C') + ' = ' + (fixed + rate) + I(v), '§' + I('C') + ' = ' + fixed + I(v) + ' + ' + rate, '§' + I('C') + ' = ' + fixed + ' × ' + rate + ' + ' + I(v)],
      ['The fixed charge, ' + fixed + ', is paid once.', 'The other charge is paid for each of the ' + I(v) + ' ' + t[2] + ': ' + rate + ' × ' + I(v) + ' = ' + rate + I(v) + '.', 'Total: ' + b(I('C') + ' = ' + fixed + ' + ' + rate + I(v))], 'Which amount is paid once, and which is multiplied by the number of ' + t[2] + '?');
  }
  function wordsToAlgebra(tier, r) {
    var n = r.int(2, 9), k = r.int(2, 9), t = r.pick([
      [k + ' more than ' + I('n'), I('n') + ' + ' + k, [k + I('n'), I('n') + ' − ' + k, k + ' − ' + I('n')]],
      [k + ' less than ' + I('n'), I('n') + ' − ' + k, [k + ' − ' + I('n'), I('n') + ' + ' + k, k + I('n')]],
      [I('n') + ' multiplied by ' + k + ', then ' + n + ' added', k + I('n') + ' + ' + n, [k + '(' + I('n') + ' + ' + n + ')', n + I('n') + ' + ' + k, I('n') + ' + ' + (k + n)]],
      [n + ' added to ' + I('n') + ', then the result multiplied by ' + k, k + '(' + I('n') + ' + ' + n + ')', [k + I('n') + ' + ' + n, n + '(' + I('n') + ' + ' + k + ')', I('n') + ' + ' + k * n]],
      [I('n') + ' divided by ' + k + ', then ' + n + ' subtracted', fr(I('n'), k) + ' − ' + n, [fr(I('n') + ' − ' + n, k), fr(k, I('n')) + ' − ' + n, n + ' − ' + fr(I('n'), k)]],
      ['the square of ' + I('n') + ', multiplied by ' + k, k + I('n') + '²', ['(' + k + I('n') + ')²', 2 * k + I('n'), k + '² ' + I('n')]]]);
    return mcq(r, 'Which expression means “' + t[0] + '”?', '§' + K(t[1]), t[2].map(function (x) { return '§' + K(x); }),
      ['Follow the words in order, and use brackets when a whole result is multiplied or divided.', 'Build it up one operation at a time.', b(K(t[1]))], 'Do the operations in the order the words give them.');
  }
  function perimeterFormula(tier, r) {
    var sides = r.pick([3, 5, 6, 8]), name = { 3: 'an equilateral triangle', 5: 'a regular pentagon', 6: 'a regular hexagon', 8: 'a regular octagon' }[sides];
    return mcq(r, 'Each side of ' + name + ' is ' + I('s') + ' cm long.<br>Which formula gives its perimeter, ' + I('P') + ' cm?', '§' + I('P') + ' = ' + sides + I('s'), ['§' + I('P') + ' = ' + I('s') + ' + ' + sides, '§' + I('P') + ' = ' + I('s') + '<sup>' + sides + '</sup>', '§' + I('P') + ' = ' + fr(I('s'), sides)],
      ['The perimeter is the total distance around the shape.', 'There are ' + sides + ' equal sides, each ' + I('s') + ': ' + Array(sides + 1).join(I('s') + ' + ').slice(0, -3) + '.', b(I('P') + ' = ' + sides + I('s'))], 'Add up all the sides.');
  }
  /* ---------- reasoning ---------- */
  function classify(tier, r) {
    var t = r.pick([['3' + I('x') + ' + 5', 'Expression', 'It has no equals sign.'], [I('A') + ' = ' + I('l') + I('w'), 'Formula', 'It is a rule connecting two or more quantities.'], ['3' + I('x') + ' + 5 = 17', 'Equation', 'It is true only for a particular value of ' + I('x') + ' (here ' + I('x') + ' = 4).'], ['2(' + I('x') + ' + 3) = 2' + I('x') + ' + 6', 'Identity', 'It is true for every value of ' + I('x') + '.'], [I('v') + ' = ' + I('u') + ' + ' + I('a') + I('t'), 'Formula', 'It is a rule connecting several quantities.'], ['5' + I('y') + ' − 2 = 13', 'Equation', 'It is true only for ' + I('y') + ' = 3.'], [I('x') + '² − 4' + I('x'), 'Expression', 'It has no equals sign.']].slice(0, tier === 'H' ? 7 : 7));
    return mcq(r, 'What is ' + K(t[0]) + ' an example of?', '§' + t[1], ['Expression', 'Formula', 'Equation', 'Identity'].filter(function (x) { return x !== t[1]; }).map(function (x) { return '§' + x; }),
      ['An expression has no equals sign. An equation is true for particular values. A formula is a rule linking quantities. An identity is true for all values.', t[2], 'It is ' + (/^[EI]/.test(t[1]) ? 'an ' : 'a ') + b(t[1].toLowerCase()) + '.'], 'Does it have an equals sign? If so, is it true always, sometimes, or is it a rule linking quantities?');
  }
  function useFormula(tier, r) {
    var fixed = r.int(2, 9) * 5, rate = r.int(2, 9), n = r.int(3, 12);
    return { text: 'The cost, £' + I('C') + ', of hiring a bike for ' + I('d') + ' days is given by ' + K(I('C') + ' = ' + fixed + ' + ' + rate + I('d')) + '.<br>How much does it cost to hire a bike for ' + n + ' days?', kind: 'number', prefix: '£', answer: fixed + rate * n,
      steps: ['Replace ' + I('d') + ' with ' + n + ': ' + K(I('C') + ' = ' + fixed + ' + ' + rate + ' × ' + n), 'Multiply first: ' + K(fixed + ' + ' + rate * n), b(fixed + rate * n) + ' pounds'], hint: function (given) { return given === (fixed + rate) * n ? 'Multiply before adding: only the ' + rate + ' is multiplied by ' + n + '.' : null; } };
  }
  function meaning(tier, r) {
    var fixed = r.int(2, 9) * 10, rate = r.int(11, 19), what = r.bool();
    return mcq(r, 'An electrician uses the formula ' + K(I('C') + ' = ' + fixed + ' + ' + rate + I('h')) + ' to work out the cost in pounds of a job lasting ' + I('h') + ' hours.<br>What does the ' + (what ? fixed : rate) + ' represent?', what ? '§A fixed charge of £' + fixed : '§The charge per hour, £' + rate, [what ? '§The charge per hour, £' + fixed : '§A fixed charge of £' + rate, '§The number of hours worked', '§The total cost of the job'],
      ['The ' + rate + ' is multiplied by ' + I('h') + ', so it is charged for every hour.', 'The ' + fixed + ' is added once, whatever the number of hours.', what ? b('A fixed charge of £' + fixed) : b('The charge per hour, £' + rate)], 'Is this number multiplied by the hours, or added once?');
  }
  /* ---------- problem solving ---------- */
  function writeAndUse(tier, r) {
    var fixed = r.int(2, 8) * 5, rate = r.int(3, 9) * 5, total = fixed + rate * r.int(2, 9), n = (total - fixed) / rate;
    return { text: 'A decorator charges £' + fixed + ' for materials plus £' + rate + ' per hour. A job costs £' + total + ' in total.<br>How many hours did the job take?', kind: 'number', unit: 'hours', answer: n,
      steps: ['Write the formula: ' + K(I('C') + ' = ' + fixed + ' + ' + rate + I('h')), 'Put in the total: ' + K(fixed + ' + ' + rate + I('h') + ' = ' + total) + ', so ' + K(rate + I('h') + ' = ' + (total - fixed)), I('h') + ' = ' + b(n) + ' hours'], hint: function () { return 'Take off the fixed charge first, then divide by the hourly rate.'; } };
  }
  function tiles(tier, r) {
    var k = r.int(2, 5), c = r.int(1, 6), n = r.int(6, tier === 'H' ? 40 : 15);
    return { text: 'A pattern is made from tiles. Pattern number ' + I('n') + ' uses ' + I('T') + ' tiles, where ' + K(I('T') + ' = ' + k + I('n') + ' + ' + c) + '.<br>Which pattern number uses exactly ' + (k * n + c) + ' tiles?', kind: 'number', answer: n,
      steps: [K(k + I('n') + ' + ' + c + ' = ' + (k * n + c)), 'Subtract ' + c + ': ' + K(k + I('n') + ' = ' + k * n), I('n') + ' = ' + b(n)], hint: function () { return 'Set the formula equal to ' + (k * n + c) + ' and solve.'; } };
  }
  function twoParts(tier, r) {
    var a = r.int(2, 6), c = r.int(2, 6), x = r.int(2, 9), y = r.int(2, 9), item = r.pick([['adult', 'child', 'tickets'], ['large', 'small', 'boxes'], ['coffee', 'tea', 'drinks']]);
    if (a === c) c += 1;
    return { text: 'The total cost in pounds of ' + I('x') + ' ' + item[0] + ' and ' + I('y') + ' ' + item[1] + ' ' + item[2] + ' is ' + K(I('T') + ' = ' + a + I('x') + ' + ' + c + I('y')) + '.<br>Work out the total cost of ' + x + ' ' + item[0] + ' and ' + y + ' ' + item[1] + ' ' + item[2] + '.', kind: 'number', prefix: '£', answer: a * x + c * y,
      steps: ['Substitute ' + I('x') + ' = ' + x + ' and ' + I('y') + ' = ' + y + ': ' + K(a + ' × ' + x + ' + ' + c + ' × ' + y), K(a * x + ' + ' + c * y), b(a * x + c * y) + ' pounds'], hint: function (given) { return given === a * y + c * x ? 'Check which letter goes with which price.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Turn words into formulae', gens: [costFormula, wordsToAlgebra, perimeterFormula] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What each part means', gens: [classify, useFormula, meaning] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Write a formula and use it', gens: [writeAndUse, tiles, twoParts] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
