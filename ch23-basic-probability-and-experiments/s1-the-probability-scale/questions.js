/* Question generators for 23.1 The probability scale. */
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
  var WORDS = ['Impossible', 'Unlikely', 'Even chance', 'Likely', 'Certain'];
  function scale(k, n) { var W = 300, x0 = 20, o = '<path d="M' + x0 + ' 30H' + (W - 20) + '" style="stroke:#1d2733;stroke-width:2;fill:none"/>', i; for (i = 0; i <= n; i++) o += '<path d="M' + (x0 + i * 260 / n) + ' ' + (i % (n / 2) === 0 ? 20 : 24) + 'V' + (i % (n / 2) === 0 ? 40 : 36) + '" style="stroke:#1d2733;stroke-width:1.5"/>'; o += '<text x="' + x0 + '" y="54" style="font:600 11px ui-monospace,monospace;text-anchor:middle;fill:#1d2733">0</text><text x="' + (W - 20) + '" y="54" style="font:600 11px ui-monospace,monospace;text-anchor:middle;fill:#1d2733">1</text>'; var x = x0 + k * 260 / n; o += '<path d="M' + x + ' 26l-7 -14h14z" style="fill:#d2472a;stroke:#1d2733;stroke-width:1.2"/>'; return '<svg viewBox="0 0 ' + W + ' 60" style="display:block;width:100%;max-width:20rem;margin:.5rem auto" role="img" aria-label="A probability scale from 0 to 1 with an arrow">' + o + '</svg>'; }
  /* ---------- fluency ---------- */
  function wordScale(tier, r) {
    var t = r.pick([['The sun will rise tomorrow', 4], ['A fair coin lands on heads', 2], ['You roll a 7 on an ordinary six-sided dice', 0], ['You roll a number less than 6 on an ordinary dice', 3], ['You roll a 6 on an ordinary dice', 1], ['A baby is born on a weekday rather than at the weekend', 3], ['A counter picked from a bag of only red counters is red', 4], ['A counter picked from a bag of only red counters is blue', 0], ['A card picked from a normal pack is an ace', 1], ['An ordinary dice shows an odd number', 2]]);
    return mcq(r, t[0] + '. Which word best describes the chance of this happening?', '§' + WORDS[t[1]], r.shuffle(WORDS.filter(function (w, i) { return i !== t[1]; })).map(function (w) { return '§' + w; }),
      [['It can never happen, so its probability is 0.', 'It can happen, but less than half the time.', 'It happens exactly half the time: probability ' + fr(1, 2) + '.', 'It happens more than half the time, but not always.', 'It is sure to happen, so its probability is 1.'][t[1]], b(WORDS[t[1]])], 'Would it happen less than half the time, half the time, or more?');
  }
  function readScale(tier, r) {
    var n = r.pick([4, 10, 8]), k = r.int(1, n - 1);
    return frq('The arrow shows the probability of an event on a scale from 0 to 1, split into ' + n + ' equal parts. What probability does it show?' + scale(k, n), k, n, ['The scale is divided into ' + n + ' equal parts, so each part is ' + fr(1, n) + '.', 'The arrow is ' + k + ' part' + (k > 1 ? 's' : '') + ' along.'], 'Count how many parts the scale is divided into.');
  }
  /* ---------- reasoning ---------- */
  function validProb(tier, r) {
    var good = r.shuffle(['0.3', fr(2, 5), '75%', '0', '1', fr(7, 8), '0.05', '50%']).slice(0, 3), badv = r.pick([['1.2', 'it is greater than 1'], ['−0.4', 'it is negative'], [fr(5, 4), 'it is greater than 1'], ['120%', 'it is more than 100%'], [fr(9, 7), 'it is greater than 1'], ['−' + fr(1, 2), 'it is negative']]);
    return mcq(r, 'Which of these cannot be a probability?', K(badv[0]), good.map(function (x) { return K(x); }),
      ['Every probability is between 0 (impossible) and 1 (certain), including 0 and 1 themselves.', K(badv[0]) + ' is not possible, because ' + badv[1] + '.', b(K(badv[0]))], 'A probability can never be less than 0 or more than 1.');
  }
  function mostLikely(tier, r) {
    var vals = r.shuffle([[0.2, fr(1, 5)], [0.25, '25%'], [0.3, '0.3'], [0.35, '35%'], [0.4, fr(2, 5)], [0.5, fr(1, 2)], [0.6, '60%'], [0.7, '0.7'], [0.75, fr(3, 4)], [0.8, '80%'], [0.1, fr(1, 10)], [0.45, '0.45']]).slice(0, 4), most = r.bool(), s = vals.slice().sort(function (x, y) { return x[0] - y[0]; }), right = most ? s[3] : s[0];
    return mcq(r, 'Four events have these probabilities. Which event is ' + b(most ? 'most' : 'least') + ' likely?', K(right[1]), vals.filter(function (v) { return v !== right; }).map(function (v) { return K(v[1]); }),
      ['Write them all as decimals to compare: ' + vals.map(function (v) { return K(v[1] + ' = ' + v[0]); }).join(', ') + '.', 'The ' + (most ? 'largest' : 'smallest') + ' is ' + right[0] + '.', b(K(right[1]))], 'Change them all into the same form.');
  }
  /* ---------- problem solving ---------- */
  function notHappen(tier, r) {
    var p = r.int(1, 19) * 5, thing = r.pick(['it rains tomorrow', 'a bus is late', 'a team wins its match', 'a seed grows', 'a light is green']), pc = r.bool();
    return { text: 'The probability that ' + thing + ' is ' + (pc ? p + '%' : p / 100) + '.<br>What is the probability that this does not happen? Give your answer as a ' + (pc ? 'percentage (number only).' : 'decimal.'), kind: 'number', answer: pc ? 100 - p : d2(1 - p / 100), decimal: !pc,
      steps: ['Something either happens or it does not, so the two probabilities add up to ' + (pc ? '100%.' : '1.'), K((pc ? '100 − ' + p : '1 − ' + p / 100)), b(pc ? (100 - p) + '%' : d2(1 - p / 100))], hint: function () { return 'The two probabilities must add up to ' + (pc ? '100%' : '1') + '.'; } };
  }
  function toPercent(tier, r) {
    var t = r.pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [3, 20], [7, 20], [1, 25], [9, 25]]);
    return { text: 'The probability of winning a game is ' + fr(t[0], t[1]) + '. Write this probability as a percentage (number only).', kind: 'number', answer: t[0] * 100 / t[1],
      steps: ['Per cent means out of 100. Change the fraction so that it is out of 100, or multiply by 100.', K(fr(t[0], t[1]) + ' × 100 = ' + t[0] * 100 / t[1]), b(t[0] * 100 / t[1] + '%')], hint: function () { return 'Multiply the fraction by 100.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Words and the scale', gens: [wordScale, readScale] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Compare probabilities', gens: [validProb, mostLikely] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Not happening', gens: [notHappen, toPercent] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
