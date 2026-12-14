/* Question generators for 22.1 Introducing ratios. */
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
  function money(p) { return '£' + (p % 100 === 0 ? p / 100 : (p / 100).toFixed(2)); }
  function coprime(r, lo, hi) { var a, c; do { a = r.int(lo, hi); c = r.int(lo, hi); } while (Q.gcd(a, c) !== 1 || a === c); return [a, c]; }
  /* ---------- fluency ---------- */
  function simplify(tier, r) {
    var p = coprime(r, 1, tier === 'H' ? 12 : 7), k = r.int(2, tier === 'H' ? 12 : 6), a = p[0] * k, c = p[1] * k;
    return mcq(r, 'Write the ratio ' + K(a + ' : ' + c) + ' in its simplest form.', '§' + p[0] + ' : ' + p[1], ['§' + p[1] + ' : ' + p[0], '§' + (p[0] + 1) + ' : ' + p[1], '§' + a / (k > 2 && a % 2 === 0 && c % 2 === 0 ? 2 : 1) * (k > 2 && a % 2 === 0 && c % 2 === 0 ? 1 : 2) + ' : ' + c / (k > 2 && a % 2 === 0 && c % 2 === 0 ? 2 : 1) * (k > 2 && a % 2 === 0 && c % 2 === 0 ? 1 : 2)],
      ['Divide both numbers by their highest common factor.', 'The highest common factor of ' + a + ' and ' + c + ' is ' + k + ': ' + K(a + ' ÷ ' + k + ' = ' + p[0]) + ' and ' + K(c + ' ÷ ' + k + ' = ' + p[1]) + '.', b(p[0] + ' : ' + p[1]) + '. The order of the numbers must stay the same.'], 'Find the largest number that divides into both.');
  }
  function missing(tier, r) {
    var p = coprime(r, 1, 9), k = r.int(2, 9), first = r.bool();
    return { text: 'These two ratios are equivalent: ' + K(p[0] + ' : ' + p[1] + ' = ' + (first ? '? : ' + p[1] * k : p[0] * k + ' : ?')) + '<br>What is the missing number?', kind: 'number', answer: first ? p[0] * k : p[1] * k,
      steps: ['Find the multiplier from the pair of numbers you know: ' + K((first ? p[1] : p[0]) + ' × ' + k + ' = ' + (first ? p[1] : p[0]) * k), 'Multiply the other number by the same amount: ' + K((first ? p[0] : p[1]) + ' × ' + k), b(first ? p[0] * k : p[1] * k)], hint: function () { return 'Both parts of a ratio are multiplied by the same number.'; } };
  }
  function fromContext(tier, r) {
    var p = coprime(r, 1, 6), k = r.int(2, 8), t = r.pick([['boys', 'girls', 'a class'], ['red beads', 'blue beads', 'a bag'], ['cats', 'dogs', 'a rescue centre'], ['cars', 'vans', 'a car park']]);
    return mcq(r, 'In ' + t[2] + ' there are ' + p[0] * k + ' ' + t[0] + ' and ' + p[1] * k + ' ' + t[1] + '.<br>What is the ratio of ' + t[0] + ' to ' + t[1] + ', in its simplest form?', '§' + p[0] + ' : ' + p[1], ['§' + p[1] + ' : ' + p[0], '§' + p[0] + ' : ' + (p[0] + p[1]), '§' + p[0] * k + ' : ' + (p[0] + p[1]) * k],
      ['Write the numbers in the order asked for: ' + t[0] + ' first. ' + K(p[0] * k + ' : ' + p[1] * k), 'Divide both by ' + k + '.', b(p[0] + ' : ' + p[1])], 'Keep the order the question gives, then simplify.');
  }
  function units(tier, r) {
    var t = r.pick([[['cm', 'm', 100]], [['g', 'kg', 1000]], [['minutes', 'hours', 60]], [['p', '£', 100]], [['mm', 'cm', 10]]])[0], p = coprime(r, 1, 6);
    var small = p[0] * t[2] / (t[2] === 60 ? 4 : t[2] === 1000 ? 4 : t[2] === 10 ? 2 : 4), big = p[1];
    // small amount in the small unit, big amount in the big unit
    var bigInSmall = big * t[2], g2 = Q.gcd(small, bigInSmall);
    if (small % 1) return units(tier, r);
    return mcq(r, 'Write the ratio ' + (t[1] === '£' ? small + 'p : £' + big : small + ' ' + t[0] + ' : ' + big + ' ' + t[1]) + ' in its simplest form.', '§' + small / g2 + ' : ' + bigInSmall / g2, ['§' + small / Q.gcd(small, big) + ' : ' + big / Q.gcd(small, big), '§' + bigInSmall / g2 + ' : ' + small / g2, '§' + small / g2 + ' : ' + (bigInSmall / g2 + 1)].filter(function (x, i, arr) { return arr.indexOf(x) === i && x !== '§' + small / g2 + ' : ' + bigInSmall / g2; }),
      ['Both quantities must be in the same unit before simplifying. ' + (t[1] === '£' ? '£' + big : big + ' ' + t[1]) + ' = ' + bigInSmall + (t[1] === '£' ? 'p' : ' ' + t[0]) + '.', 'The ratio is ' + K(small + ' : ' + bigInSmall) + '. Divide both by ' + g2 + '.', b(small / g2 + ' : ' + bigInSmall / g2) + '. A ratio in its simplest form has no units.'], 'Change both amounts to the same unit first.');
  }
  /* ---------- reasoning ---------- */
  function fraction(tier, r) {
    var p = coprime(r, 1, 7), first = r.bool(), t = r.pick([['red', 'blue', 'counters'], ['boys', 'girls', 'pupils'], ['sand', 'cement', 'the mixture']]);
    var n = first ? p[0] : p[1], dd = p[0] + p[1], g2 = Q.gcd(n, dd);
    return { text: 'The ratio of ' + t[0] + ' to ' + t[1] + ' is ' + K(p[0] + ' : ' + p[1]) + '.<br>What fraction of ' + (t[2] === 'the mixture' ? 'the mixture is ' : 'the ' + t[2] + ' are ') + b(first ? t[0] : t[1]) + '?', kind: 'fraction', answer: { n: n / g2, d: dd / g2 },
      steps: ['Add the parts of the ratio to find the total number of parts: ' + K(p[0] + ' + ' + p[1] + ' = ' + dd), (first ? t[0].charAt(0).toUpperCase() + t[0].slice(1) : t[1].charAt(0).toUpperCase() + t[1].slice(1)) + ' ' + (t[2] === 'the mixture' ? 'is ' : 'are ') + n + ' of the ' + dd + ' parts.', b(fr(n / g2, dd / g2))], hint: function (given) { return 'The denominator is the total number of parts, ' + dd + ', not the other number in the ratio.'; } };
  }
  function ratioFromFraction(tier, r) {
    var dd = r.int(3, 9), n = r.int(1, dd - 1); if (Q.gcd(n, dd) !== 1) return ratioFromFraction(tier, r);
    return mcq(r, fr(n, dd) + ' of the sweets in a jar are mints. The rest are toffees.<br>What is the ratio of mints to toffees?', '§' + n + ' : ' + (dd - n), ['§' + n + ' : ' + dd, '§' + (dd - n) + ' : ' + n, '§' + dd + ' : ' + n],
      ['Think of the jar as ' + dd + ' equal parts. ' + n + ' of them are mints.', 'The rest, ' + K(dd + ' − ' + n + ' = ' + (dd - n)) + ' parts, are toffees.', 'Mints to toffees: ' + b(n + ' : ' + (dd - n))], 'How many parts are not mints?');
  }
  function orderMatters(tier, r) {
    var p = coprime(r, 2, 7), name = r.pick(Q.NAMES);
    return mcq(r, 'A drink is made from squash and water in the ratio ' + K(p[0] + ' : ' + p[1]) + '. ' + name + ' mixes ' + p[1] + ' cups of squash with ' + p[0] + ' cups of water.<br>Has ' + name + ' made the drink correctly?', '§No, the amounts are the wrong way round', ['§Yes, the numbers are the same', '§Yes, the order in a ratio does not matter', '§No, she needs ' + (p[0] + p[1]) + ' cups of each'],
      ['The order of a ratio matches the order of the words: squash : water = ' + p[0] + ' : ' + p[1] + '.', 'So ' + p[0] + ' cups of squash need ' + p[1] + ' cups of water.', b('No, the amounts are the wrong way round') + '. ' + name + '’s drink is ' + (p[1] > p[0] ? 'too strong' : 'too weak') + '.'], 'Match each number to its word, in order.');
  }
  /* ---------- problem solving ---------- */
  function scaleUp(tier, r) {
    var p = coprime(r, 1, 6), k = r.int(3, 12), t = r.pick([['flour', 'butter', 'g', 25], ['blue paint', 'yellow paint', 'litres', 1], ['sand', 'cement', 'kg', 5]]);
    return { text: 'A recipe mixes ' + t[0] + ' and ' + t[1] + ' in the ratio ' + K(p[0] + ' : ' + p[1]) + '.<br>How much ' + t[1] + ' is needed with ' + p[0] * k * t[3] + ' ' + t[2] + ' of ' + t[0] + '?', kind: 'number', unit: t[2], answer: p[1] * k * t[3],
      steps: [p[0] + ' parts are ' + p[0] * k * t[3] + ' ' + t[2] + ', so one part is ' + K(p[0] * k * t[3] + ' ÷ ' + p[0] + ' = ' + k * t[3]) + ' ' + t[2] + '.', 'The ' + t[1] + ' is ' + p[1] + ' part' + (p[1] > 1 ? 's' : '') + ': ' + K(p[1] + ' × ' + k * t[3]), b(p[1] * k * t[3]) + ' ' + t[2]], hint: function () { return 'Find the size of one part first.'; } };
  }
  function threePart(tier, r) {
    var a = r.int(1, 4), c = r.int(1, 5), e = r.int(1, 5), k = r.int(2, 9);
    if (Q.gcd(Q.gcd(a, c), e) !== 1 || (a === c && c === e)) return threePart(tier, r);
    return { text: 'Concrete is made from cement, sand and gravel in the ratio ' + K(a + ' : ' + c + ' : ' + e) + '.<br>A builder uses ' + c * k + ' kg of sand. How much gravel does he need?', kind: 'number', unit: 'kg', answer: e * k,
      steps: ['Sand is ' + c + ' part' + (c > 1 ? 's' : '') + ', which is ' + c * k + ' kg, so one part is ' + K(c * k + ' ÷ ' + c + ' = ' + k) + ' kg.', 'Gravel is ' + e + ' part' + (e > 1 ? 's' : '') + ': ' + K(e + ' × ' + k), b(e * k) + ' kg'], hint: function () { return 'Use the sand to find the size of one part.'; } };
  }
  function changeRatio(tier, r) {
    var p = coprime(r, 1, 5), k = r.int(3, 9), extra = r.int(1, 4) * p[0] * 1, a = p[0] * k, c = p[1] * k, a2 = a + extra, g2 = Q.gcd(a2, c);
    return mcq(r, 'A bag contains red and green counters in the ratio ' + K(p[0] + ' : ' + p[1]) + '. There are ' + c + ' green counters. ' + extra + ' more red counters are added.<br>What is the new ratio of red to green, in its simplest form?', '§' + a2 / g2 + ' : ' + c / g2, ['§' + (p[0] + extra) + ' : ' + p[1], '§' + c / g2 + ' : ' + a2 / g2, '§' + p[0] + ' : ' + p[1]].filter(function (x, i, arr) { return arr.indexOf(x) === i && x !== '§' + a2 / g2 + ' : ' + c / g2; }),
      [p[1] + ' part' + (p[1] > 1 ? 's are ' : ' is ') + c + ' counters, so one part is ' + k + ' and there are ' + K(p[0] + ' × ' + k + ' = ' + a) + ' red counters.', 'After adding ' + extra + ': ' + K(a + ' + ' + extra + ' = ' + a2) + ' red, ' + c + ' green.', K(a2 + ' : ' + c) + ' simplifies to ' + b(a2 / g2 + ' : ' + c / g2)], 'Find the actual numbers of counters first. You cannot add to a ratio directly.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Write and simplify ratios', gens: [simplify, missing, fromContext, units] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Ratios and fractions', gens: [fraction, ratioFromFraction, orderMatters] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Use ratios in context', gens: [scaleUp, threePart, changeRatio] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
