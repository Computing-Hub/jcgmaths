/* Question generators for 24.2 Theoretical probability of combined events. */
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
  function P(n, dd) { var g2 = Q.gcd(n, dd) || 1; return { n: n / g2, d: dd / g2 }; }
  function F(o) { return o.d === 1 ? String(o.n) : fr(o.n, o.d); }
  // Venn diagram with two sets: counts for A only, both, B only and neither
  function venn(la, lb, a, both, bb, neither) {
    var tx = function (x, y, s, w) { return '<text x="' + x + '" y="' + y + '" style="font:' + (w || 600) + ' 13px ui-monospace,monospace;fill:#1d2733;text-anchor:middle">' + s + '</text>'; };
    return '<svg viewBox="0 0 260 150" style="display:block;max-width:17rem;margin:.5rem auto" role="img" aria-label="A Venn diagram"><rect x="6" y="6" width="248" height="138" rx="6" style="fill:#fff;stroke:#1d2733;stroke-width:2"/><circle cx="103" cy="80" r="52" style="fill:#bfe3dd;fill-opacity:.7;stroke:#1d2733;stroke-width:2"/><circle cx="157" cy="80" r="52" style="fill:#f6cf6b;fill-opacity:.55;stroke:#1d2733;stroke-width:2"/>' + tx(70, 26, la, 700) + tx(190, 26, lb, 700) + tx(80, 85, a) + tx(130, 85, both) + tx(180, 85, bb) + tx(232, 134, neither) + '</svg>';
  }
  // two-way table: row labels, column labels, 2x2 counts
  function table(rows, cols, n) {
    var td = 'style="border:1.5px solid #1d2733;padding:.25rem .55rem;text-align:center"', th = 'style="border:1.5px solid #1d2733;padding:.25rem .55rem;background:#e6f4f1"';
    return '<table style="border-collapse:collapse;margin:.5rem auto;font-size:.95rem"><tr><th ' + th + '></th><th ' + th + '>' + cols[0] + '</th><th ' + th + '>' + cols[1] + '</th><th ' + th + '>Total</th></tr>' + [0, 1].map(function (i) { return '<tr><th ' + th + '>' + rows[i] + '</th><td ' + td + '>' + n[i][0] + '</td><td ' + td + '>' + n[i][1] + '</td><td ' + td + '>' + (n[i][0] + n[i][1]) + '</td></tr>'; }).join('') + '<tr><th ' + th + '>Total</th><td ' + td + '>' + (n[0][0] + n[1][0]) + '</td><td ' + td + '>' + (n[0][1] + n[1][1]) + '</td><td ' + td + '>' + (n[0][0] + n[0][1] + n[1][0] + n[1][1]) + '</td></tr></table>';
  }
  var NOTE = ' Give your answer as a fraction.';
  /* ---------- fluency ---------- */
  function diceTotal(tier, r) {
    var s = r.int(2, 12), n = s <= 7 ? s - 1 : 13 - s, ans = P(n, 36);
    return { text: 'Two fair six-sided dice are rolled and the scores are added.<br>What is the probability that the total is ' + s + '?' + NOTE, kind: 'fraction', simplest: false, answer: ans,
      steps: ['There are ' + K('6 × 6 = 36') + ' equally likely outcomes.', n + ' of them give a total of ' + s + (n <= 6 ? ': ' + Array.from({ length: 6 }, function (_, i) { return i + 1; }).filter(function (i) { return s - i >= 1 && s - i <= 6; }).map(function (i) { return '(' + i + ', ' + (s - i) + ')'; }).join(', ') : '') + '.', 'Probability = ' + fr(n, 36) + (ans.d !== 36 ? ' = ' + b(F(ans)) : ', so the answer is ' + b(F(ans)))], hint: function () { return 'Count the outcomes that give that total and put the count over 36.'; } };
  }
  function andRule(tier, r) {
    var t = r.pick([['a coin lands heads', 1, 2, 'a dice shows a 6', 1, 6], ['a coin lands tails', 1, 2, 'a dice shows an even number', 1, 2], ['a dice shows a 1', 1, 6, 'a second dice shows a 1', 1, 6], ['a spinner with 4 equal sections lands on red', 1, 4, 'a coin lands heads', 1, 2], ['a dice shows a number greater than 4', 1, 3, 'a coin lands heads', 1, 2], ['a spinner with 5 equal sections lands on blue', 1, 5, 'a dice shows an odd number', 1, 2]]), ans = P(t[1] * t[4], t[2] * t[5]);
    return { text: 'What is the probability that ' + t[0] + ' ' + b('and') + ' ' + t[3] + '?' + NOTE, kind: 'fraction', simplest: false, answer: ans,
      steps: ['The two events are independent: the result of one does not affect the other.', 'For independent events, multiply the probabilities: ' + fr(t[1], t[2]) + ' × ' + fr(t[4], t[5]), b(F(ans))], hint: function (given) { return 'For “and” with independent events, multiply the two probabilities.'; } };
  }
  function withReplacement(tier, r) {
    var red = r.int(2, 6), blue = r.int(2, 6), tot = red + blue, kind = r.int(0, 2), n = [red * red, blue * blue, 2 * red * blue][kind], ans = P(n, tot * tot), what = ['both counters are red', 'both counters are blue', 'the counters are different colours'][kind];
    return { text: 'A bag contains ' + red + ' red and ' + blue + ' blue counters. A counter is taken at random, its colour noted, and it is put back. Then a second counter is taken.<br>What is the probability that ' + what + '?' + NOTE, kind: 'fraction', simplest: false, answer: ans,
      steps: ['The counter is replaced, so the probabilities are the same both times: P(red) = ' + fr(red, tot) + ', P(blue) = ' + fr(blue, tot) + '.', kind === 0 ? 'Red and red: ' + fr(red, tot) + ' × ' + fr(red, tot) + ' = ' + fr(n, tot * tot) : kind === 1 ? 'Blue and blue: ' + fr(blue, tot) + ' × ' + fr(blue, tot) + ' = ' + fr(n, tot * tot) : 'Red then blue: ' + fr(red * blue, tot * tot) + '. Blue then red: ' + fr(red * blue, tot * tot) + '. Add the two routes: ' + fr(n, tot * tot), b(F(ans))], hint: function () { return kind === 2 ? 'There are two ways: red then blue, or blue then red. Find both and add.' : 'Multiply along the branches of the tree diagram.'; } };
  }
  /* ---------- reasoning ---------- */
  function atLeastOne(tier, r) {
    var t = r.pick([['a fair coin is flipped twice', 'at least one head', 1, 2], ['a fair coin is flipped three times', 'at least one head', 1, 2, 3], ['a fair dice is rolled twice', 'at least one six', 5, 6], ['a spinner with 4 equal sections, one of them red, is spun twice', 'red at least once', 3, 4]]), k = t[4] || 2, none = P(Math.pow(t[2], k), Math.pow(t[3], k)), ans = P(none.d - none.n, none.d);
    return { text: 'In an experiment, ' + t[0] + '.<br>What is the probability of getting ' + t[1] + '?' + NOTE, kind: 'fraction', simplest: false, answer: ans,
      steps: ['“At least one” is the opposite of “none”. It is quicker to find the probability of none and subtract from 1.', 'P(none) = ' + Array(k + 1).join(fr(t[2], t[3]) + ' × ').slice(0, -3) + ' = ' + F(none), 'P(at least one) = 1 − ' + F(none) + ' = ' + b(F(ans))], hint: function () { return 'Work out the probability that it never happens, then subtract from 1.'; } };
  }
  function addOrMultiply(tier, r) {
    var t = r.pick([['A dice is rolled once. The probability of a 2 is ' + fr(1, 6) + ' and the probability of a 5 is ' + fr(1, 6) + '. What is the probability of a 2 or a 5?', 'Add: ' + fr(1, 6) + ' + ' + fr(1, 6) + ' = ' + fr(1, 3), 'Multiply: ' + fr(1, 6) + ' × ' + fr(1, 6) + ' = ' + fr(1, 36), 'The two results cannot both happen on one roll (they are mutually exclusive), and the question says “or”, so the probabilities are added.'],
      ['A dice is rolled twice. What is the probability of a 2 on the first roll and a 5 on the second?', 'Multiply: ' + fr(1, 6) + ' × ' + fr(1, 6) + ' = ' + fr(1, 36), 'Add: ' + fr(1, 6) + ' + ' + fr(1, 6) + ' = ' + fr(1, 3), 'Two separate events must both happen (“and”), and they are independent, so the probabilities are multiplied.'],
      ['A coin is flipped and a dice is rolled. What is the probability of a head and an even number?', 'Multiply: ' + fr(1, 2) + ' × ' + fr(1, 2) + ' = ' + fr(1, 4), 'Add: ' + fr(1, 2) + ' + ' + fr(1, 2) + ' = 1', 'Both must happen, and they are independent, so multiply. Adding would give 1, which would mean it is certain.']]);
    return mcq(r, t[0], '§' + t[1], ['§' + t[2], '§It cannot be worked out'],
      ['Decide whether the question is about one event OR another on a single trial, or one event AND another on separate trials.', t[3], b(t[1])], '“Or” for outcomes that cannot happen together: add. “And” for independent events: multiply.');
  }
  function independent(tier, r) {
    var t = r.pick([['flipping a coin and then rolling a dice', true], ['rolling a dice twice', true], ['taking a sweet from a bag, eating it, and then taking another', false], ['taking a card from a pack, keeping it, and then taking another', false], ['spinning a spinner twice', true], ['taking a counter from a bag, putting it back, and then taking another', true]]);
    return mcq(r, 'Are the two events in this experiment independent: ' + t[0] + '?', t[1] ? '§Yes, the first result does not change the probabilities for the second' : '§No, the first result changes the probabilities for the second', [t[1] ? '§No, the first result changes the probabilities for the second' : '§Yes, the first result does not change the probabilities for the second', '§It depends on the results'],
      ['Events are independent when the outcome of the first has no effect on the probabilities of the second.', t[1] ? 'Nothing is removed or changed between the two trials.' : 'After the first item is taken and not replaced, there are fewer items left, so the probabilities change.', t[1] ? b('Yes') + ', the events are independent.' : b('No') + ', the events are dependent.'], 'Does anything change between the first trial and the second?');
  }
  /* ---------- problem solving ---------- */
  function noReplacement(tier, r) {
    var red = r.int(2, 6), blue = r.int(2, 6), tot = red + blue;
    if (tier !== 'H') { var pw = r.pick([[1, 2], [1, 3], [2, 5], [1, 4], [3, 5]]), q2 = r.pick([[1, 2], [2, 3], [1, 5], [3, 4]]), ans0 = P(pw[0] * q2[0], pw[1] * q2[1]);
      return { text: 'The probability that a bus is late is ' + fr(pw[0], pw[1]) + '. The probability that it is raining is ' + fr(q2[0], q2[1]) + '. The two events are independent.<br>What is the probability that the bus is late and it is raining?' + NOTE, kind: 'fraction', simplest: false, answer: ans0,
        steps: ['The events are independent, so multiply: ' + fr(pw[0], pw[1]) + ' × ' + fr(q2[0], q2[1]), 'Multiply the tops and multiply the bottoms: ' + fr(pw[0] * q2[0], pw[1] * q2[1]), b(F(ans0))], hint: function () { return 'Multiply the two probabilities.'; } }; }
    var kind = r.int(0, 1), n = kind === 0 ? red * (red - 1) : 2 * red * blue, ans = P(n, tot * (tot - 1));
    return { text: 'A bag contains ' + red + ' red and ' + blue + ' blue counters. Two counters are taken at random, one after the other, ' + b('without replacement') + '.<br>What is the probability that ' + (kind === 0 ? 'both are red' : 'they are different colours') + '?' + NOTE, kind: 'fraction', simplest: false, answer: ans,
      steps: ['After the first counter is taken there are only ' + (tot - 1) + ' left, so the second probability changes.', kind === 0 ? 'Red then red: ' + fr(red, tot) + ' × ' + fr(red - 1, tot - 1) + ' = ' + fr(n, tot * (tot - 1)) : 'Red then blue: ' + fr(red, tot) + ' × ' + fr(blue, tot - 1) + '. Blue then red: ' + fr(blue, tot) + ' × ' + fr(red, tot - 1) + '. Total: ' + fr(n, tot * (tot - 1)), b(F(ans))], hint: function (given) { var w = P(kind === 0 ? red * red : 2 * red * blue, tot * tot); return given && Math.abs(given - w.n / w.d) < 1e-9 ? 'The first counter is not put back, so the second fraction has ' + (tot - 1) + ' on the bottom.' : 'The second fraction is out of ' + (tot - 1) + ', not ' + tot + '.'; } };
  }
  function expected(tier, r) {
    var n = r.pick([72, 108, 144, 180, 360]), s = r.pick([7, 6, 8, 5, 9, 2, 12]), ways = s <= 7 ? s - 1 : 13 - s;
    return { text: 'Two fair dice are rolled and the scores are added. This is done ' + n + ' times.<br>How many times would you expect to get a total of ' + s + '?', kind: 'number', answer: n * ways / 36,
      steps: ['P(total of ' + s + ') = ' + fr(ways, 36) + ' (' + ways + ' of the 36 outcomes).', 'Expected number = probability × number of trials: ' + K(fr(ways, 36) + ' × ' + n), b(n * ways / 36) + ' times'], hint: function () { return 'Find the probability of that total, then multiply by ' + n + '.'; } };
  }
  function game(tier, r) {
    var sides = r.pick([4, 5, 6, 8]), win = r.int(1, 2), ans = P(win * win, sides * sides);
    return { text: 'To win a game you must spin a winning colour twice in a row. The spinner has ' + sides + ' equal sections and ' + win + ' of them ' + (win === 1 ? 'is a' : 'are') + ' winning colour' + (win === 1 ? '' : 's') + '.<br>What is the probability of winning?' + NOTE, kind: 'fraction', simplest: false, answer: ans,
      steps: ['P(winning colour on one spin) = ' + fr(win, sides), 'The spins are independent: ' + fr(win, sides) + ' × ' + fr(win, sides) + ' = ' + fr(win * win, sides * sides), b(F(ans))], hint: function () { return 'Multiply the probability for one spin by itself.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Sample spaces and the “and” rule', gens: [diceTotal, andRule, withReplacement] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Add or multiply? Independent or not?', gens: [atLeastOne, addOrMultiply, independent] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Bags, games and expectations', gens: [noReplacement, expected, game] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
