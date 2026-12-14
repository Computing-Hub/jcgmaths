/* Question generators for 23.7 Working with probability. */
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
  function P(n, dd) { var g2 = Q.gcd(Math.abs(n), dd) || 1; return { n: n / g2, d: dd / g2 }; }
  function F(o) { return o.d === 1 ? String(o.n) : fr(o.n, o.d); }
  function d2(v) { return Math.round(v * 100) / 100; } function d3(v) { return Math.round(v * 1000) / 1000; }
  var NOTE = '<br>Give your answer as a fraction.';
  function frq(text, n, dd, steps, hint) { var a = P(n, dd); return { text: text + NOTE, kind: 'fraction', simplest: false, answer: a, steps: steps.concat([b(fr(n, dd)) + (a.d !== dd ? ' = ' + b(F(a)) : '')]), hint: function () { return hint; } }; }
  function tbl(rows, head) { var c = 'style="border:1.5px solid #1d2733;padding:.2rem .55rem;text-align:center"'; return '<table style="border-collapse:collapse;margin:.5rem auto;font-size:.95rem">' + rows.map(function (r2, j) { return '<tr>' + r2.map(function (v, i) { var h = i === 0 || (head && j === 0); return '<t' + (h ? 'h' : 'd') + ' ' + c + '>' + v + '</t' + (h ? 'h' : 'd') + '>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
  var COL = ['red', 'blue', 'green', 'yellow'];
  /* ---------- fluency ---------- */
  function algebraBag(tier, r) {
    var t = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 5], [4, 5]]), k = r.int(2, 5), red = t[0] * k, other = (t[1] - t[0]) * k;
    return { text: 'A bag contains ' + I('x') + ' red counters and ' + other + ' blue counters. The probability of picking a red counter is ' + fr(t[0], t[1]) + '.<br>Find the value of ' + I('x') + '.', kind: 'number', answer: red,
      steps: ['The probability of red is ' + K(fr(I('x'), I('x') + ' + ' + other) + ' = ' + fr(t[0], t[1])), 'Cross-multiply: ' + K(t[1] + I('x') + ' = ' + t[0] + '(' + I('x') + ' + ' + other + ')') + ', so ' + K((t[1] - t[0]) + I('x') + ' = ' + t[0] * other), I('x') + ' = ' + b(red)], hint: function () { return 'Write the probability of red in terms of x, then solve the equation.'; } };
  }
  function expectedProfit(tier, r) {
    var n = r.pick([4, 5, 8, 10, 20]), cost = r.pick([1, 2, 5]), prize = r.int(cost + 1, cost * n + 6), plays = n * r.pick([10, 25, 50]), profit = plays * cost - plays / n * prize;
    return { text: 'A game costs £' + cost + ' to play. A player wins £' + prize + ' with probability ' + fr(1, n) + ' and otherwise wins nothing. The game is played ' + plays + ' times.<br>What profit, in pounds, should the organiser expect? Use a negative number for a loss.', kind: 'number', answer: profit,
      steps: ['Income: ' + K(plays + ' × ' + cost + ' = ' + plays * cost), 'Expected wins: ' + K(plays + ' ÷ ' + n + ' = ' + plays / n) + ', paying out ' + K(plays / n + ' × ' + prize + ' = ' + plays / n * prize), K(plays * cost + ' − ' + plays / n * prize) + ' = ' + b(f(profit)) + (profit < 0 ? '. The organiser expects to lose money.' : '')], hint: function () { return 'Expected profit = money taken − expected prize money.'; } };
  }
  /* ---------- reasoning ---------- */
  function conditionalTable(tier, r) {
    var n = [[r.int(3, 15), r.int(3, 15)], [r.int(3, 15), r.int(3, 15)]], k = r.int(0, 3), q = [['plays a sport, given that the student is in Year 10', n[0][0], n[0][0] + n[0][1], 'Only the Year 10 row matters'], ['is in Year 11, given that the student plays a sport', n[1][0], n[0][0] + n[1][0], 'Only the “Sport” column matters'], ['does not play a sport, given that the student is in Year 11', n[1][1], n[1][0] + n[1][1], 'Only the Year 11 row matters'], ['is in Year 10, given that the student does not play a sport', n[0][1], n[0][1] + n[1][1], 'Only the “No sport” column matters']][k];
    return frq('The table shows whether some students play a sport.' + tbl([['', 'Sport', 'No sport'], ['Year 10', n[0][0], n[0][1]], ['Year 11', n[1][0], n[1][1]]], true) + 'A student is chosen at random. What is the probability that the student ' + q[0] + '?', q[1], q[2], ['“Given that” narrows the group being chosen from. ' + q[3] + ': ' + q[2] + ' students.', 'Of those, ' + q[1] + ' fit the description.'], 'Which group is the student known to be in? Use only that group as the total.');
  }
  function exactlyOne(tier, r) {
    var p = r.int(1, 9), q2 = r.int(1, 9), v = p * (10 - q2) + (10 - p) * q2;
    return { text: 'Two independent events have probabilities ' + p / 10 + ' and ' + q2 / 10 + '.<br>What is the probability that exactly one of them happens? Give a decimal.', kind: 'number', decimal: true, answer: v / 100,
      steps: ['First happens and second does not: ' + K(p / 10 + ' × ' + d2(1 - q2 / 10) + ' = ' + p * (10 - q2) / 100), 'First does not and second does: ' + K(d2(1 - p / 10) + ' × ' + q2 / 10 + ' = ' + (10 - p) * q2 / 100), 'Add the two routes: ' + b(v / 100)], hint: function () { return 'There are two ways for exactly one to happen. Find each and add.'; } };
  }
  /* ---------- problem solving ---------- */
  function threeCoins(tier, r) {
    var t = r.pick([['exactly 2 heads', 3], ['exactly 1 head', 3], ['at least 2 heads', 4], ['at least 1 head', 7], ['no heads', 1], ['the same result on all three coins', 2], ['more tails than heads', 4]]);
    return frq('Three fair coins are thrown. What is the probability of getting ' + t[0] + '?', t[1], 8, ['There are ' + K('2 × 2 × 2 = 8') + ' equally likely outcomes: HHH, HHT, HTH, THH, HTT, THT, TTH, TTT.', t[1] + ' of them fit the description.'], 'List all eight outcomes.');
  }
  function capture(tier, r) {
    var M = r.pick([20, 30, 40, 50, 60]), m = r.int(2, 8), k = r.pick([4, 5, 6, 8, 10]), nn = m * k, pop = M * k;
    return { text: 'A scientist catches ' + M + ' fish from a lake, marks them and puts them back. Later she catches ' + nn + ' fish and finds that ' + m + ' of them are marked.<br>Estimate the number of fish in the lake.', kind: 'number', answer: pop,
      steps: ['In the second catch, ' + fr(m, nn) + ' of the fish are marked. Assume the same fraction of the whole lake is marked.', K(fr(M, I('N')) + ' = ' + fr(m, nn)) + ', so ' + K(I('N') + ' = ' + M + ' × ' + nn + ' ÷ ' + m), b(f(pop))], hint: function () { return 'The fraction marked in the sample should match the fraction marked in the lake.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Equations and expected values', gens: [algebraBag, expectedProfit] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Given that, and exactly one', gens: [conditionalTable, exactlyOne] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Listing and estimating', gens: [threeCoins, capture] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
