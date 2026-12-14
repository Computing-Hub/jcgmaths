/* Question generators for 23.2 Calculating probability. */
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
  function bagText(c) { var parts = c.map(function (n, i) { return n + ' ' + COL[i]; }); return 'A bag contains ' + Q.list(parts) + ' counters. One counter is taken at random.'; }
  function bag(r, k) { var c = [], i; for (i = 0; i < k; i++) c.push(r.int(1, 8)); return c; }
  var EV = [['an even number', [2, 4, 6]], ['an odd number', [1, 3, 5]], ['a prime number', [2, 3, 5]], ['a number greater than 4', [5, 6]], ['a multiple of 3', [3, 6]], ['a number less than 3', [1, 2]], ['a square number', [1, 4]], ['a factor of 6', [1, 2, 3, 6]], ['a number greater than 1', [2, 3, 4, 5, 6]]];
  /* ---------- fluency ---------- */
  function bagProb(tier, r) {
    var c = bag(r, r.int(2, 4)), i = r.int(0, c.length - 1), T = c.reduce(function (x, y) { return x + y; }, 0);
    return frq(bagText(c) + '<br>What is the probability that it is ' + COL[i] + '?', c[i], T, ['There are ' + K(c.join(' + ') + ' = ' + T) + ' counters altogether, and ' + c[i] + ' of them ' + (c[i] === 1 ? 'is ' : 'are ') + COL[i] + '.', 'Probability = number of ' + COL[i] + ' counters ÷ total number of counters.'], 'How many counters are there in total?');
  }
  function dice(tier, r) {
    var e = r.pick(EV);
    return frq('A fair six-sided dice is rolled. What is the probability of getting ' + e[0] + '?', e[1].length, 6, ['The outcomes that count are ' + e[1].join(', ') + ': that is ' + e[1].length + ' of the 6 equally likely outcomes.'], 'List the numbers on the dice that fit.');
  }
  /* ---------- reasoning ---------- */
  function notColour(tier, r) {
    var c = bag(r, 3), i = r.int(0, 2), T = c[0] + c[1] + c[2];
    return frq(bagText(c) + '<br>What is the probability that it is ' + b('not') + ' ' + COL[i] + '?', T - c[i], T, ['There are ' + T + ' counters and ' + c[i] + ' ' + (c[i] === 1 ? 'is ' : 'are ') + COL[i] + ', so ' + K(T + ' − ' + c[i] + ' = ' + (T - c[i])) + ' are not ' + COL[i] + '.', 'Or use ' + K('1 − ' + fr(c[i], T)) + '.'], 'How many counters are a different colour?');
  }
  function letter(tier, r) {
    var w = r.pick(['MATHEMATICS', 'PROBABILITY', 'STATISTICS', 'PARALLEL', 'ISOSCELES', 'ALGEBRA', 'BANANA', 'MISSISSIPPI']), letters = w.split('').filter(function (ch, i, a) { return a.indexOf(ch) === i; }), ch = r.pick(letters), n = w.split(ch).length - 1;
    return frq('The letters of the word ' + w + ' are written on separate cards and one card is picked at random. What is the probability that it shows the letter ' + ch + '?', n, w.length, [w + ' has ' + w.length + ' letters, so there are ' + w.length + ' cards.', 'The letter ' + ch + ' appears ' + n + ' time' + (n > 1 ? 's' : '') + '.'], 'Count the letters, including repeats.');
  }
  /* ---------- problem solving ---------- */
  function missingCount(tier, r) {
    var t = r.pick([[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 3], [2, 3], [3, 8], [5, 8], [1, 6], [3, 10], [7, 10]]), k = r.int(2, 6), T = t[1] * k;
    return { text: 'A bag contains ' + T + ' counters. The probability of picking a red counter is ' + fr(t[0], t[1]) + '.<br>How many red counters are in the bag?', kind: 'number', answer: t[0] * k,
      steps: ['The number of red counters is ' + fr(t[0], t[1]) + ' of the total.', K(fr(t[0], t[1]) + ' × ' + T + ' = ' + T + ' ÷ ' + t[1] + ' × ' + t[0]), b(t[0] * k)], hint: function (given) { return given === t[0] ? 'That would be right for a bag of ' + t[1] + ' counters. This bag has ' + T + '.' : 'Find the fraction of the total.'; } };
  }
  function missingProb(tier, r) {
    var p, tries = 0; do { p = [r.int(1, 8) * 5, r.int(1, 8) * 5, r.int(1, 6) * 5]; tries++; } while (p[0] + p[1] + p[2] >= 95);
    var last = 100 - p[0] - p[1] - p[2], hide = r.int(0, 3), all = p.concat([last]);
    return { text: 'A spinner can land on four colours. The table shows three of the probabilities.' + tbl([['Colour'].concat(COL), ['Probability'].concat(all.map(function (v, i) { return i === hide ? '?' : v / 100; }))], true) + 'What is the missing probability? Give a decimal.', kind: 'number', decimal: true, answer: all[hide] / 100,
      steps: ['The spinner must land on one of the four colours, so the probabilities add up to 1.', 'Add the three that are known: ' + K(all.filter(function (v, i) { return i !== hide; }).map(function (v) { return v / 100; }).join(' + ') + ' = ' + d2((100 - all[hide]) / 100)), K('1 − ' + d2((100 - all[hide]) / 100)) + ' = ' + b(all[hide] / 100)], hint: function () { return 'All the probabilities add up to 1.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Counters and dice', gens: [bagProb, dice] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Not, and repeated letters', gens: [notColour, letter] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Working backwards', gens: [missingCount, missingProb] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
