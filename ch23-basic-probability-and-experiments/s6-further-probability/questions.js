/* Question generators for 23.6 Further probability. */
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
  function independentAnd(tier, r) {
    var p = r.int(1, 9), q2 = r.int(1, 9), t = r.pick([['It rains on Monday with probability P and, independently, on Tuesday with probability Q.', 'it rains on both days'], ['A machine has two independent parts. The first fails with probability P and the second with probability Q.', 'both parts fail'], ['Two archers shoot independently. The first hits the target with probability P and the second with probability Q.', 'both hit the target']]);
    return { text: t[0].replace('P', p / 10).replace('Q', q2 / 10) + '<br>What is the probability that ' + t[1] + '? Give a decimal.', kind: 'number', decimal: true, answer: p * q2 / 100,
      steps: ['The events are independent, so multiply the probabilities for “and”.', K(p / 10 + ' × ' + q2 / 10), b(p * q2 / 100)], hint: function (given) { return Math.abs(given - (p + q2) / 10) < 1e-9 ? '“And” for independent events means multiply, not add.' : 'For independent events, P(A and B) = P(A) × P(B).'; } };
  }
  function atLeastOne(tier, r) {
    var p = r.int(1, 9), q2 = r.int(1, 9), none = (10 - p) * (10 - q2);
    return { text: 'Two seeds are planted. The first grows with probability ' + p / 10 + ' and the second, independently, with probability ' + q2 / 10 + '.<br>What is the probability that at least one of them grows? Give a decimal.', kind: 'number', decimal: true, answer: (100 - none) / 100,
      steps: ['“At least one” is everything except “neither”.', 'P(neither grows) = ' + K(d2(1 - p / 10) + ' × ' + d2(1 - q2 / 10) + ' = ' + none / 100), K('1 − ' + none / 100) + ' = ' + b((100 - none) / 100)], hint: function () { return 'Work out the probability that neither grows, then subtract from 1.'; } };
  }
  /* ---------- reasoning ---------- */
  function withoutReplacement(tier, r) {
    var red = r.int(2, 6), blue = r.int(2, 6), T = red + blue, both = r.bool(), n = both ? red * (red - 1) : red * blue, dd = T * (T - 1);
    return frq('A bag contains ' + red + ' red and ' + blue + ' blue counters. Two counters are taken at random, one after the other, without replacement.<br>What is the probability that ' + (both ? 'both are red' : 'the first is red and the second is blue') + '?', n, dd, ['First counter red: ' + fr(red, T) + '. Now ' + (T - 1) + ' counters are left, of which ' + (both ? (red - 1) + ' are red' : blue + ' are blue') + '.', 'Second counter ' + (both ? 'red' : 'blue') + ': ' + fr(both ? red - 1 : blue, T - 1) + '. Multiply: ' + K(fr(red, T) + ' × ' + fr(both ? red - 1 : blue, T - 1))], 'The first counter is not put back, so the second fraction has a different denominator.');
  }
  function sameColour(tier, r) {
    var red = r.int(1, 5), blue = r.int(1, 5), T = red + blue, n = red * red + blue * blue;
    return frq('A bag contains ' + red + ' red and ' + blue + ' blue counters. A counter is taken at random and put back. Then a second counter is taken.<br>What is the probability that the two counters are the same colour?', n, T * T, ['Both red: ' + K(fr(red, T) + ' × ' + fr(red, T) + ' = ' + fr(red * red, T * T)) + '. Both blue: ' + K(fr(blue, T) + ' × ' + fr(blue, T) + ' = ' + fr(blue * blue, T * T)) + '.', 'These cannot both happen, so add: ' + K(fr(red * red, T * T) + ' + ' + fr(blue * blue, T * T))], 'Same colour means red and red, or blue and blue.');
  }
  /* ---------- problem solving ---------- */
  function differentWithout(tier, r) {
    var red = r.int(2, 6), blue = r.int(2, 6), T = red + blue, n = 2 * red * blue, dd = T * (T - 1);
    return frq('A bag contains ' + red + ' red and ' + blue + ' blue counters. Two counters are taken at random without replacement.<br>What is the probability that they are different colours?', n, dd, ['Red then blue: ' + K(fr(red, T) + ' × ' + fr(blue, T - 1) + ' = ' + fr(red * blue, dd)) + '. Blue then red: ' + K(fr(blue, T) + ' × ' + fr(red, T - 1) + ' = ' + fr(red * blue, dd)) + '.', 'Either order counts, so add the two: ' + K(fr(red * blue, dd) + ' + ' + fr(red * blue, dd))], 'There are two orders: red then blue, and blue then red.');
  }
  function threeTimes(tier, r) {
    var t = r.pick([[1, 2, 'A fair coin is thrown three times', 'it lands on heads all three times', 3], [1, 6, 'A fair dice is rolled twice', 'it shows a six both times', 2], [1, 3, 'A fair spinner with three equal sections, one of them red, is spun three times', 'it lands on red every time', 3], [5, 6, 'A fair dice is rolled twice', 'it does not show a six either time', 2], [1, 4, 'A fair spinner with four equal sections, one of them blue, is spun twice', 'it lands on blue both times', 2], [3, 4, 'A fair spinner with four equal sections, one of them blue, is spun three times', 'it never lands on blue', 3]]), k = t[4], n = Math.pow(t[0], k), dd = Math.pow(t[1], k);
    return frq(t[2] + '. What is the probability that ' + t[3] + '?', n, dd, ['Each go is independent, with probability ' + fr(t[0], t[1]) + ' each time.', 'Multiply for each go: ' + K(Array(k).fill(fr(t[0], t[1])).join(' × '))], 'Multiply the probability by itself once for each go.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Independent events', gens: [independentAnd, atLeastOne] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'With and without replacement', gens: [withoutReplacement, sameColour] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'More than one route', gens: [differentWithout, threeTimes] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
