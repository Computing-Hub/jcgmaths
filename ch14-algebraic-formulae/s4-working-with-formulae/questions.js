/* Question generators for 14.4 Working with formulae. */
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
  function trapezium(tier, r) {
    var a = r.int(3, 12), c = a + r.int(1, 8), h = r.int(2, 10); if ((a + c) * h % 2) h += 1;
    return { text: 'The area of a trapezium is ' + K(I('A') + ' = ' + fr(1, 2) + '(' + I('a') + ' + ' + I('b') + ')' + I('h')) + '.<br>Find the area when ' + I('a') + ' = ' + a + ', ' + I('b') + ' = ' + c + ' and ' + I('h') + ' = ' + h + '.', kind: 'number', answer: (a + c) * h / 2,
      steps: ['Bracket first: ' + K(a + ' + ' + c + ' = ' + (a + c)), 'Multiply by the height: ' + K((a + c) + ' × ' + h + ' = ' + (a + c) * h), 'Halve: ' + b((a + c) * h / 2)], hint: function () { return 'Add the parallel sides, multiply by the height, then halve.'; } };
  }
  function speedTime(tier, r) {
    var s = r.int(3, 12) * 10, t = r.int(2, 6), which = r.int(0, 2), dist = s * t;
    var q = ['A car travels for ' + t + ' hours at ' + s + ' km/h. How far does it go, in km?', 'A car travels ' + dist + ' km in ' + t + ' hours. What is its average speed, in km/h?', 'A car travels ' + dist + ' km at ' + s + ' km/h. How many hours does it take?'];
    var ans = [dist, s, t][which], forms = [K(I('d') + ' = ' + I('s') + I('t')), K(I('s') + ' = ' + fr(I('d'), I('t'))), K(I('t') + ' = ' + fr(I('d'), I('s')))], calc = [K(s + ' × ' + t), K(dist + ' ÷ ' + t), K(dist + ' ÷ ' + s)];
    return { text: 'Distance, speed and time are connected by ' + K(I('d') + ' = ' + I('s') + I('t')) + '.<br>' + q[which], kind: 'number', answer: ans,
      steps: ['The form of the formula needed here is ' + forms[which] + '.', calc[which], b(ans)], hint: function () { return 'Decide which quantity is wanted and rearrange d = st to make it the subject.'; } };
  }
  function vsq(tier, r) {
    if (tier !== 'H') { var m = r.int(2, 9), c = r.int(1, 9), x = r.int(1, 9);
      return { text: 'A straight line has equation ' + K(I('y') + ' = ' + m + I('x') + ' + ' + c) + '.<br>Find ' + I('y') + ' when ' + I('x') + ' = ' + x + '.', kind: 'number', answer: m * x + c, steps: ['Substitute: ' + K(I('y') + ' = ' + m + ' × ' + x + ' + ' + c), K(m * x + ' + ' + c), I('y') + ' = ' + b(m * x + c)], hint: function () { return 'Multiply first, then add.'; } }; }
    var t = r.pick([[0, 2, 9, 6], [3, 2, 4, 5], [5, 3, 4, 7], [6, 4, 8, 10], [1, 4, 6, 7], [2, 6, 5, 8], [4, 2, 5, 6], [8, 3, 6, 10], [0, 8, 4, 8], [7, 4, 9, 11]]);   // u, a, s, v with v² = u² + 2as
    return { text: 'Use ' + K(I('v') + '² = ' + I('u') + '² + 2' + I('a') + I('s')) + ' to find the positive value of ' + I('v') + ' when ' + I('u') + ' = ' + t[0] + ', ' + I('a') + ' = ' + t[1] + ' and ' + I('s') + ' = ' + t[2] + '.', kind: 'number', answer: t[3],
      steps: ['Substitute: ' + K(I('v') + '² = ' + t[0] + '² + 2 × ' + t[1] + ' × ' + t[2]), K(I('v') + '² = ' + t[0] * t[0] + ' + ' + 2 * t[1] * t[2] + ' = ' + t[3] * t[3]), 'Take the square root: ' + I('v') + ' = ' + b(t[3])], hint: function (given) { return given === t[3] * t[3] ? 'That is v². Take the square root.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function effect(tier, r) {
    var t = r.pick([[K(I('A') + ' = ' + I('l') + I('w')), I('l') + ' is doubled and ' + I('w') + ' stays the same', 'It doubles', ['It is multiplied by 4', 'It stays the same', 'It is halved'], 'The area is ' + I('l') + ' × ' + I('w') + '. Doubling one of the numbers being multiplied doubles the answer.'],
      [K(I('A') + ' = ' + I('l') + I('w')), 'both ' + I('l') + ' and ' + I('w') + ' are doubled', 'It is multiplied by 4', ['It doubles', 'It is multiplied by 8', 'It stays the same'], 'Each doubling multiplies the area by 2, and 2 × 2 = 4.'],
      [K(I('A') + ' = ' + I('s') + '²'), I('s') + ' is multiplied by 3', 'It is multiplied by 9', ['It is multiplied by 3', 'It is multiplied by 6', 'It is multiplied by 27'], 'The new area is (3' + I('s') + ')² = 9' + I('s') + '².'],
      [K(I('s') + ' = ' + fr(I('d'), I('t'))), I('t') + ' is doubled and ' + I('d') + ' stays the same', 'It is halved', ['It doubles', 'It stays the same', 'It is multiplied by 4'], 'Dividing by a number twice as big gives an answer half as big.'],
      [K(I('C') + ' = π' + I('d')), I('d') + ' is multiplied by 5', 'It is multiplied by 5', ['It is multiplied by 25', 'It is multiplied by 10', 'It increases by 5'], 'π' + ' × 5' + I('d') + ' = 5 × π' + I('d') + '.']]);
    return mcq(r, 'In the formula ' + t[0] + ', ' + t[1] + '.<br>What happens to the value of the subject?', '§' + t[2], t[3].map(function (x) { return '§' + x; }),
      ['Try it with simple numbers, or look at how the letter appears in the formula.', t[4], b(t[2]) + '.'], 'Choose easy numbers, work out the formula before and after the change, and compare.');
  }
  function unitsCheck(tier, r) {
    var t = r.pick([['a length in cm is multiplied by another length in cm', 'cm²', ['cm', 'cm³', '2 cm']], ['three lengths in metres are multiplied together', 'm³', ['m', 'm²', '3 m']], ['two lengths in metres are added together', 'm', ['m²', '2 m²', 'm³']], ['an area in cm² is divided by a length in cm', 'cm', ['cm²', 'cm³', 'no units']]]);
    return mcq(r, 'In a formula, ' + t[0] + '.<br>What are the units of the result?', '§' + t[1], t[2].map(function (x) { return '§' + x; }),
      ['Units follow the same rules as letters in algebra.', /added/.test(t[0]) ? 'Adding lengths gives a length. The units do not change.' : /divided/.test(t[0]) ? 'cm² ÷ cm = cm, in the same way that ' + A('x² ÷ x = x') + '.' : 'Multiplying lengths multiplies the units, in the same way that ' + A('x × x = x²') + '.', b(t[1])], 'Treat the unit like a letter in algebra.');
  }
  function sameAnswer(tier, r) {
    var l = r.int(3, 12), w = r.int(2, 9);
    return mcq(r, 'The perimeter of a rectangle can be written ' + A('P = 2l + 2w') + ' or ' + A('P = 2(l + w)') + '.<br>For ' + I('l') + ' = ' + l + ' and ' + I('w') + ' = ' + w + ', what do the two formulae give?', '§Both give ' + (2 * l + 2 * w), ['§' + (2 * l + 2 * w) + ' and ' + (2 * l + w), '§' + (2 * l + w) + ' and ' + (2 * l + 2 * w), '§Both give ' + (l + w)],
      [A('2l + 2w') + ': ' + K('2 × ' + l + ' + 2 × ' + w + ' = ' + (2 * l + 2 * w)), A('2(l + w)') + ': ' + K('2 × ' + (l + w) + ' = ' + (2 * l + 2 * w)), b('Both give ' + (2 * l + 2 * w)) + '. Expanding the bracket shows the two formulae are identical.'], 'Work out each one. In the second, do the bracket first.');
  }
  /* ---------- problem solving ---------- */
  function trapHeight(tier, r) {
    var a = r.int(3, 10), c = a + r.int(2, 8), h = r.int(2, 9), area = (a + c) * h / 2;
    if (area % 1 !== 0) return trapHeight(tier, r);
    return { text: 'A trapezium has parallel sides of ' + a + ' cm and ' + c + ' cm and an area of ' + area + ' cm². Its area formula is ' + K(I('A') + ' = ' + fr(1, 2) + '(' + I('a') + ' + ' + I('b') + ')' + I('h')) + '.<br>Find its height.', kind: 'number', unit: 'cm', answer: h,
      steps: ['Substitute what is known: ' + K(area + ' = ' + fr(1, 2) + ' × ' + (a + c) + ' × ' + I('h')), 'Double both sides: ' + K(2 * area + ' = ' + (a + c) + I('h')), I('h') + ' = ' + K(2 * area + ' ÷ ' + (a + c) + ' = ' + b(h)) + ' cm'], hint: function () { return 'Substitute the numbers, then solve the equation for h.'; } };
  }
  function phone(tier, r) {
    var fixed = r.int(2, 6) * 5, per = r.pick([5, 8, 10, 12, 15]), mins = r.int(2, 30) * 10, cost = fixed * 100 + per * mins;
    return { text: 'A phone bill in pounds is ' + K(I('B') + ' = ' + fixed + ' + ' + d(per, 2) + I('m')) + ', where ' + I('m') + ' is the number of minutes of calls.<br>A bill is £' + (cost / 100).toFixed(2) + '. How many minutes of calls were made?', kind: 'number', unit: 'minutes', answer: mins,
      steps: [K(fixed + ' + ' + d(per, 2) + I('m') + ' = ' + (cost / 100).toFixed(2)), 'Subtract ' + fixed + ': ' + K(d(per, 2) + I('m') + ' = ' + (per * mins / 100).toFixed(2)), 'Divide by ' + d(per, 2) + ': ' + I('m') + ' = ' + b(mins)], hint: function () { return 'Subtract the fixed charge, then divide by the cost per minute.'; } };
  }
  function compareDeals(tier, r) {
    var f1 = r.int(4, 10) * 5, r1 = r.int(2, 5), r2 = r1 + r.int(2, 5), n = r.int(3, 12), f2 = f1 - (r2 - r1) * n;
    if (f2 < 0) return compareDeals(tier, r);
    return { text: 'Two companies hire out a carpet cleaner for ' + I('d') + ' days.<br>Company A: ' + K(I('C') + ' = ' + f1 + ' + ' + r1 + I('d')) + '<br>Company B: ' + K(I('C') + ' = ' + (f2 ? f2 + ' + ' : '') + r2 + I('d')) + '<br>For how many days do they charge the same?', kind: 'number', unit: 'days', answer: n,
      steps: ['Set the two formulae equal: ' + K(f1 + ' + ' + r1 + I('d') + ' = ' + (f2 ? f2 + ' + ' : '') + r2 + I('d')), 'Collect terms: ' + K((f1 - f2) + ' = ' + (r2 - r1) + I('d')), I('d') + ' = ' + b(n) + ' days. Both charge £' + (f1 + r1 * n) + '.'], hint: function () { return 'The costs are the same when the two expressions are equal.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Use standard formulae', gens: [trapezium, speedTime, vsq] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'How formulae behave', gens: [effect, unitsCheck, sameAnswer] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Formulae in real problems', gens: [trapHeight, phone, compareDeals] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
