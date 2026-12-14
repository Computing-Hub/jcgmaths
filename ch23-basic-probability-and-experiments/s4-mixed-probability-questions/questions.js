/* Question generators for 23.4 Mixed probability questions. */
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
  function two(r) { return [[r.int(4, 18), r.int(4, 18)], [r.int(4, 18), r.int(4, 18)]]; }
  function twoTbl(n) { return tbl([['', 'Walk', 'Bus', 'Total'], ['Year 10', n[0][0], n[0][1], n[0][0] + n[0][1]], ['Year 11', n[1][0], n[1][1], n[1][0] + n[1][1]], ['Total', n[0][0] + n[1][0], n[0][1] + n[1][1], n[0][0] + n[0][1] + n[1][0] + n[1][1]]], true); }
  /* ---------- fluency ---------- */
  function twoWay(tier, r) {
    var n = two(r), T = n[0][0] + n[0][1] + n[1][0] + n[1][1], k = r.int(0, 3), what = ['is in Year 10 and walks', 'takes the bus', 'is in Year 11', 'is in Year 11 and takes the bus'][k], v = [n[0][0], n[0][1] + n[1][1], n[1][0] + n[1][1], n[1][1]][k];
    return frq('The table shows how some students travel to school.' + twoTbl(n) + 'A student is chosen at random. What is the probability that the student ' + what + '?', v, T, ['There are ' + T + ' students altogether.', 'The number who fit the description is ' + v + '.'], 'Find the right cell or total, and divide by the grand total.');
  }
  function countOutcomes(tier, r) {
    var t = r.pick([['a coin is thrown and an ordinary dice is rolled', 2, 6], ['two ordinary dice are rolled', 6, 6], ['two coins are thrown', 2, 2], ['a spinner with 3 equal sections and a spinner with 4 equal sections are spun', 3, 4], ['a coin is thrown and a spinner with 5 equal sections is spun', 2, 5], ['a dice is rolled and a spinner with 4 equal sections is spun', 6, 4]]);
    return { text: 'How many different outcomes are possible when ' + t[0] + '?', kind: 'number', answer: t[1] * t[2],
      steps: ['The first has ' + t[1] + ' possible results, and each can be paired with any of the ' + t[2] + ' results of the second.', K(t[1] + ' × ' + t[2]), b(t[1] * t[2])], hint: function (given) { return given === t[1] + t[2] ? 'Each result of the first can go with every result of the second. Multiply.' : 'Imagine listing them in a table.'; } };
  }
  /* ---------- reasoning ---------- */
  function spinnerTotal(tier, r) {
    var a = r.int(3, 4), c = r.int(3, 4), s = r.int(3, a + c - 1), n = 0, i, j, list = []; for (i = 1; i <= a; i++) for (j = 1; j <= c; j++) if (i + j === s) { n++; list.push(i + ' + ' + j); }
    return frq('One fair spinner is numbered 1 to ' + a + ' and another is numbered 1 to ' + c + '. Both are spun and the scores are added.<br>What is the probability that the total is ' + s + '?', n, a * c, ['There are ' + K(a + ' × ' + c + ' = ' + a * c) + ' equally likely outcomes.', 'The ways to make ' + s + ' are: ' + list.join(', ') + '. That is ' + n + '.'], 'List the pairs that add up to ' + s + '.');
  }
  function eitherOr(tier, r) {
    var p = r.int(1, 8) * 5, q2 = r.int(1, 8) * 5; if (p + q2 >= 95) q2 = 10;
    var t = r.pick([['A spinner lands on red with probability P and on blue with probability Q.', 'it lands on red or blue'], ['A sweet picked from a bag is mint with probability P and toffee with probability Q.', 'it is mint or toffee'], ['A train is early with probability P and exactly on time with probability Q.', 'it is early or on time']]);
    return { text: t[0].replace('P', p / 100).replace('Q', q2 / 100) + '<br>What is the probability that ' + t[1] + '? Give a decimal.', kind: 'number', decimal: true, answer: (p + q2) / 100,
      steps: ['The two outcomes cannot both happen at once, so their probabilities are added.', K(p / 100 + ' + ' + q2 / 100), b((p + q2) / 100)], hint: function () { return 'It cannot be both at once, so add the probabilities.'; } };
  }
  /* ---------- problem solving ---------- */
  function ratioBag(tier, r) {
    var a = r.int(1, 7), c = r.int(1, 7); if (a === c) c = a + 1;
    return frq('A bag contains only red and blue counters, in the ratio ' + a + ' : ' + c + ' (red to blue). A counter is taken at random.<br>What is the probability that it is red?', a, a + c, ['The ratio has ' + K(a + ' + ' + c + ' = ' + (a + c)) + ' parts altogether, and ' + a + ' of them ' + (a === 1 ? 'is' : 'are') + ' red.', 'So ' + fr(a, a + c) + ' of the counters are red, however many counters there are.'], 'How many parts are there in the ratio altogether?');
  }
  function fundraiser(tier, r) {
    var n = r.pick([4, 5, 8, 10]), plays = n * r.pick([10, 20, 25, 50]), cost = r.pick([1, 2]), prize = r.int(2, cost * n - 1), wins = plays / n, profit = plays * cost - wins * prize;
    return { text: 'At a school fair, a game costs £' + cost + ' to play. The probability of winning is ' + fr(1, n) + ', and each winner gets a £' + prize + ' prize. ' + plays + ' people play.<br>How much profit, in pounds, would you expect the game to make?', kind: 'number', answer: profit, prefix: '£',
      steps: ['Money taken: ' + K(plays + ' × £' + cost + ' = £' + plays * cost), 'Expected winners: ' + K(fr(1, n) + ' × ' + plays + ' = ' + wins) + ', so prizes cost ' + K(wins + ' × £' + prize + ' = £' + wins * prize), K('£' + plays * cost + ' − £' + wins * prize) + ' = ' + b('£' + profit)], hint: function (given) { return given === plays * cost ? 'That is the money taken. The prizes have to be paid for.' : 'Find the expected number of winners first.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Tables and outcomes', gens: [twoWay, countOutcomes] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Totals and either-or', gens: [spinnerTotal, eitherOr] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Ratios and fairs', gens: [ratioBag, fundraiser] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
