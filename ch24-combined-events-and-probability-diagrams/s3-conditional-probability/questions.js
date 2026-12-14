/* Question generators for 24.3 Conditional probability (Higher). */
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
  function fromTable(tier, r) {
    var n = [[r.int(4, 18), r.int(4, 18)], [r.int(4, 18), r.int(4, 18)]], rows = ['Year 10', 'Year 11'], cols = ['Walk', 'Bus'], byRow = r.bool(), i = r.int(0, 1), j = r.int(0, 1);
    var den = byRow ? n[i][0] + n[i][1] : n[0][j] + n[1][j], ans = P(n[i][j], den);
    return { text: 'The table shows how some students travel to school.' + table(rows, cols, n) + (byRow ? 'A ' + rows[i] + ' student is chosen at random. What is the probability that they travel by ' + (j ? 'bus' : 'walking') + '?' : 'A student who travels by ' + (j ? 'bus' : 'walking') + ' is chosen at random. What is the probability that they are in ' + rows[i] + '?') + NOTE, kind: 'fraction', simplest: false, answer: ans,
      steps: ['The condition narrows the group. Only ' + (byRow ? rows[i] + ' students' : 'students who ' + (j ? 'take the bus' : 'walk')) + ' are being chosen from: ' + den + ' students.', 'Of those, ' + n[i][j] + ' ' + (byRow ? (j ? 'take the bus' : 'walk') : 'are in ' + rows[i]) + '.', 'Probability = ' + fr(n[i][j], den) + (ans.d !== den ? ' = ' + b(F(ans)) : ', so the answer is ' + b(F(ans)))], hint: function () { return 'The denominator is the total for the given group only, not the grand total.'; } };
  }
  function fromVenn(tier, r) {
    var a = r.int(3, 12), both = r.int(2, 9), bb = r.int(3, 12), ne = r.int(1, 8), given = r.bool(), den = given ? a + both : bb + both, ans = P(both, den);
    return { text: 'The Venn diagram shows how many students in a class study art (A) and how many study music (M).' + venn('A', 'M', a, both, bb, ne) + 'A student who studies ' + (given ? 'art' : 'music') + ' is chosen at random. What is the probability that they also study ' + (given ? 'music' : 'art') + '?' + NOTE, kind: 'fraction', simplest: false, answer: ans,
      steps: ['Only students who study ' + (given ? 'art' : 'music') + ' can be chosen: ' + K((given ? a : bb) + ' + ' + both + ' = ' + den) + '.', 'Of those, ' + both + ' (the overlap) study both.', 'Probability = ' + fr(both, den) + (ans.d !== den ? ' = ' + b(F(ans)) : ', so the answer is ' + b(F(ans)))], hint: function (g2) { var tot = a + both + bb + ne; return g2 && Math.abs(g2 - both / tot) < 1e-9 ? 'The student is known to study ' + (given ? 'art' : 'music') + ', so divide by the number in that circle, not the whole class.' : 'The denominator is the number in the ' + (given ? 'A' : 'M') + ' circle.'; } };
  }
  function secondGivenFirst(tier, r) {
    var red = r.int(2, 7), blue = r.int(2, 7), tot = red + blue, firstRed = r.bool(), wantRed = r.bool(), n = wantRed ? (firstRed ? red - 1 : red) : (firstRed ? blue : blue - 1), ans = P(n, tot - 1);
    return { text: 'A bag contains ' + red + ' red and ' + blue + ' blue counters. A counter is taken at random and not replaced. It is ' + b(firstRed ? 'red' : 'blue') + '.<br>What is the probability that the next counter taken is ' + b(wantRed ? 'red' : 'blue') + '?' + NOTE, kind: 'fraction', simplest: false, answer: ans,
      steps: ['One ' + (firstRed ? 'red' : 'blue') + ' counter has gone, so ' + (tot - 1) + ' counters are left: ' + (firstRed ? red - 1 : red) + ' red and ' + (firstRed ? blue : blue - 1) + ' blue.', 'P(' + (wantRed ? 'red' : 'blue') + ' next) = ' + fr(n, tot - 1), b(F(ans))], hint: function () { return 'Work out what is left in the bag after the first counter is removed.'; } };
  }
  /* ---------- reasoning ---------- */
  function whichDenominator(tier, r) {
    var n = [[r.int(4, 15), r.int(4, 15)], [r.int(4, 15), r.int(4, 15)]], tot = n[0][0] + n[0][1] + n[1][0] + n[1][1];
    return mcq(r, 'The table shows the results of a driving test for two groups.' + table(['Group A', 'Group B'], ['Pass', 'Fail'], n) + 'Which calculation gives the probability that a person passed, given that they are in Group B?', '§' + n[1][0] + ' ÷ ' + (n[1][0] + n[1][1]), ['§' + n[1][0] + ' ÷ ' + tot, '§' + n[1][0] + ' ÷ ' + (n[0][0] + n[1][0]), '§' + (n[0][0] + n[1][0]) + ' ÷ ' + tot],
      ['“Given that they are in Group B” means only the Group B row is considered.', 'Group B has ' + K(n[1][0] + ' + ' + n[1][1] + ' = ' + (n[1][0] + n[1][1])) + ' people, of whom ' + n[1][0] + ' passed.', b(K(n[1][0] + ' ÷ ' + (n[1][0] + n[1][1])))], 'The words after “given that” tell you which total to divide by.');
  }
  function reverse(tier, r) {
    var a = r.int(3, 10), both = r.int(2, 8), bb = r.int(3, 10), ne = r.int(2, 8);
    if (a === bb) bb += 1;
    var pAB = P(both, bb + both), pBA = P(both, a + both);
    return mcq(r, 'The Venn diagram shows students who play hockey (H) and netball (N).' + venn('H', 'N', a, both, bb, ne) + 'Compare P(plays hockey, given plays netball) with P(plays netball, given plays hockey).', '§They are different: ' + F(pAB) + ' and ' + F(pBA), ['§They are both ' + F(pAB), '§They are both ' + F(P(both, a + both + bb + ne)), '§They add up to 1'],
      ['Given netball: divide the overlap by the netball total, ' + K(both + ' ÷ ' + (bb + both)) + ' = ' + F(pAB) + '.', 'Given hockey: divide the overlap by the hockey total, ' + K(both + ' ÷ ' + (a + both)) + ' = ' + F(pBA) + '.', b('They are different: ' + F(pAB) + ' and ' + F(pBA)) + '. Swapping the condition changes the denominator.'], 'Each probability is the overlap divided by a different total.');
  }
  function independentCheck(tier, r) {
    var ind = r.bool(), n = ind ? r.pick([[[6, 4], [9, 6]], [[8, 12], [4, 6]], [[10, 5], [6, 3]], [[3, 9], [5, 15]]]) : [[r.int(6, 12), r.int(3, 6)], [r.int(3, 6), r.int(7, 12)]];
    var tot = n[0][0] + n[0][1] + n[1][0] + n[1][1], pA = P(n[0][0] + n[1][0], tot), pAgB = P(n[0][0], n[0][0] + n[0][1]);
    return mcq(r, 'The table shows whether adults and children at a cinema bought popcorn.' + table(['Adult', 'Child'], ['Popcorn', 'No popcorn'], n) + 'Is buying popcorn independent of being an adult?', ind ? '§Yes: P(popcorn) and P(popcorn given adult) are equal' : '§No: P(popcorn) and P(popcorn given adult) are different', [ind ? '§No: P(popcorn) and P(popcorn given adult) are different' : '§Yes: P(popcorn) and P(popcorn given adult) are equal', '§It is impossible to tell from a table'],
      ['P(popcorn) = ' + fr(n[0][0] + n[1][0], tot) + ' = ' + F(pA) + '.', 'P(popcorn given adult) = ' + fr(n[0][0], n[0][0] + n[0][1]) + ' = ' + F(pAgB) + '.', ind ? b('Yes') + ': knowing the person is an adult does not change the probability, so the events are independent.' : b('No') + ': the probability changes when we know the person is an adult, so the events are not independent.'], 'Compare the overall probability of popcorn with the probability for adults only.');
  }
  /* ---------- problem solving ---------- */
  function bothFromBag(tier, r) {
    var red = r.int(3, 7), blue = r.int(2, 6), tot = red + blue, kind = r.int(0, 1), n = kind === 0 ? blue * (blue - 1) : tot * (tot - 1) - blue * (blue - 1), ans = P(n, tot * (tot - 1));
    return { text: 'A box contains ' + red + ' milk and ' + blue + ' dark chocolates. Two are taken at random and eaten.<br>What is the probability that ' + (kind === 0 ? 'both are dark' : 'at least one is milk') + '?' + NOTE, kind: 'fraction', simplest: false, answer: ans,
      steps: ['P(first is dark) = ' + fr(blue, tot) + '. Given that, P(second is dark) = ' + fr(blue - 1, tot - 1) + ', because one dark chocolate has gone.', 'P(both dark) = ' + fr(blue, tot) + ' × ' + fr(blue - 1, tot - 1) + ' = ' + fr(blue * (blue - 1), tot * (tot - 1)), kind === 0 ? b(F(ans)) : 'At least one milk is the opposite of both dark: 1 − ' + fr(blue * (blue - 1), tot * (tot - 1)) + ' = ' + b(F(ans))], hint: function () { return kind === 0 ? 'Multiply P(first dark) by P(second dark given the first was dark).' : 'Find P(both dark) and subtract from 1.'; } };
  }
  function test(tier, r) {
    var p1 = r.pick([[3, 5], [2, 3], [3, 4], [4, 5]]), p2 = r.pick([[1, 2], [2, 3], [3, 4]]), ans = P(p1[1] * p2[1] - (p1[1] - p1[0]) * (p2[1] - p2[0]), p1[1] * p2[1]);
    return { text: 'The probability that ' + r.pick(Q.NAMES) + ' passes a test at the first attempt is ' + fr(p1[0], p1[1]) + '. If she fails, the probability that she passes at the second attempt is ' + fr(p2[0], p2[1]) + '.<br>What is the probability that she passes within two attempts?' + NOTE, kind: 'fraction', simplest: false, answer: ans,
      steps: ['Pass first time: ' + fr(p1[0], p1[1]) + '.', 'Fail then pass: ' + fr(p1[1] - p1[0], p1[1]) + ' × ' + fr(p2[0], p2[1]) + ' = ' + fr((p1[1] - p1[0]) * p2[0], p1[1] * p2[1]), 'Add the two routes: ' + fr(p1[0] * p2[1], p1[1] * p2[1]) + ' + ' + fr((p1[1] - p1[0]) * p2[0], p1[1] * p2[1]) + ' = ' + b(F(ans))], hint: function () { return 'There are two ways to pass: first time, or fail and then pass. Find each and add.'; } };
  }
  function weather(tier, r) {
    var pr = r.pick([[1, 4], [1, 5], [2, 5], [3, 10]]), lr = r.pick([[1, 2], [3, 5], [2, 3]]), ld = r.pick([[1, 10], [1, 5], [1, 4]]), num = pr[0] * lr[0] * ld[1] + (pr[1] - pr[0]) * ld[0] * lr[1], den = pr[1] * lr[1] * ld[1], ans = P(num, den);
    return { text: 'The probability that it rains is ' + fr(pr[0], pr[1]) + '. If it rains, the probability that a train is late is ' + fr(lr[0], lr[1]) + '. If it does not rain, the probability that the train is late is ' + fr(ld[0], ld[1]) + '.<br>What is the probability that the train is late?' + NOTE, kind: 'fraction', simplest: false, answer: ans,
      steps: ['Rain and late: ' + fr(pr[0], pr[1]) + ' × ' + fr(lr[0], lr[1]) + ' = ' + fr(pr[0] * lr[0], pr[1] * lr[1]), 'No rain and late: ' + fr(pr[1] - pr[0], pr[1]) + ' × ' + fr(ld[0], ld[1]) + ' = ' + fr((pr[1] - pr[0]) * ld[0], pr[1] * ld[1]), 'Add the two routes: ' + fr(num, den) + (ans.d !== den ? ' = ' + b(F(ans)) : ', so the answer is ' + b(F(ans)))], hint: function () { return 'Use a tree diagram. The train can be late on the “rain” branch or the “no rain” branch.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Given that…', gens: [fromTable, fromVenn, secondGivenFirst] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Which total? Independent?', gens: [whichDenominator, reverse, independentCheck] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Tree diagrams with changing probabilities', gens: [bothFromBag, test, weather] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
