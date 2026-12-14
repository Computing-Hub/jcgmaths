/* Question generators for 13.1 Review of percentages. */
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
  function num(n, places) { return Number((n / Math.pow(10, places)).toFixed(places)); }
  function money(p) { return '£' + (p % 100 === 0 ? p / 100 : (p / 100).toFixed(2)); }
  /* ---------- fluency ---------- */
  function toDecimal(tier, r) {
    var p = tier === 'H' ? r.pick([r.int(1, 9), r.int(101, 250), r.int(1, 199) * 5 + r.pick([1, 2, 3, 4])]) : r.int(1, 99), tenths = tier === 'H' && r.bool(), pv = tenths ? p * 10 + 5 : p * 10;
    return { text: 'Write ' + d(pv, 1) + '% as a decimal.', kind: 'number', decimal: true, answer: num(pv, 3),
      steps: ['Per cent means “out of 100”, so divide by 100.', K(d(pv, 1) + ' ÷ 100 = ' + b(d(pv, 3)))], hint: function (given) { return Math.abs(given - pv / 100) < 1e-9 ? 'Divide by 100: the digits move two places to the right.' : null; } };
  }
  function toPercent(tier, r) {
    var den = r.pick(tier === 'H' ? [8, 20, 25, 40, 50, 16] : [2, 4, 5, 10, 20, 25, 50]), n; do { n = r.int(1, den - 1); } while (Q.gcd(n, den) !== 1);
    var pct = n * 10000 / den;      // hundredths of a per cent
    return { text: 'Write ' + fr(n, den) + ' as a percentage.', kind: 'number', unit: '%', answer: num(pct, 2),
      steps: 100 % den === 0 ? ['Make the denominator 100: multiply top and bottom by ' + 100 / den + '. ' + fr(n, den) + ' = ' + fr(n * 100 / den, 100), fr(n * 100 / den, 100) + ' = ' + b(d(pct, 2)) + '%'] : ['Change the fraction to a decimal by dividing: ' + K(n + ' ÷ ' + den + ' = ' + d(pct, 4)), 'Multiply by 100: ' + b(d(pct, 2)) + '%'], hint: function () { return 'Find an equivalent fraction out of 100, or divide and multiply by 100.'; } };
  }
  function toFraction(tier, r) {
    var p; do { p = r.int(1, 19) * 5 + (tier === 'H' ? r.pick([0, 1, 2, 3, 4]) : 0); } while (p >= 100); var g2 = Q.gcd(p, 100);
    return { text: 'Write ' + p + '% as a fraction in its simplest form.', kind: 'fraction', answer: { n: p / g2, d: 100 / g2 },
      steps: [p + '% means ' + fr(p, 100) + '.', g2 === 1 ? 'There is no common factor, so it is already in its simplest form.' : 'Divide top and bottom by ' + g2 + '.', b(fr(p / g2, 100 / g2))], hint: function () { return 'Write the percentage over 100, then simplify.'; } };
  }
  function ofAmount(tier, r) {
    var p = r.pick(tier === 'H' ? [5, 15, 35, 45, 65, 85, 2.5, 17.5, 12.5] : [10, 20, 25, 50, 75, 5, 30, 40]), amt = r.int(2, 40) * 20, ans = Math.round(p * amt * 10) / 1000;
    if (ans * 100 % 1 !== 0) return ofAmount(tier, r);
    var steps;
    if (p === 50) steps = ['50% is a half.', K(amt + ' ÷ 2 = ' + b(ans))];
    else if (p === 25) steps = ['25% is a quarter.', K(amt + ' ÷ 4 = ' + b(ans))];
    else if (p === 75) steps = ['25% is a quarter: ' + K(amt + ' ÷ 4 = ' + amt / 4), '75% is three quarters: ' + K('3 × ' + amt / 4 + ' = ' + b(ans))];
    else if (p % 10 === 0) steps = ['10% is ' + K(amt + ' ÷ 10 = ' + amt / 10) + '.', p === 10 ? 'So 10% of ' + amt + ' is ' + b(ans) + '.' : p + '% is ' + p / 10 + ' lots of 10%: ' + K(p / 10 + ' × ' + amt / 10 + ' = ' + b(ans))];
    else if (p === 12.5) steps = ['12.5% is half of 25%, which is one eighth.', K(amt + ' ÷ 8 = ' + b(ans))];
    else { var parts = [], run = [], rem = p; if (rem >= 10) { var tens = Math.floor(rem / 10); parts.push((tens * 10) + '% = ' + tens * amt / 10); run.push(tens * amt / 10); rem -= tens * 10; } if (rem >= 5) { parts.push('5% = ' + amt / 20); run.push(amt / 20); rem -= 5; } if (rem >= 2.5) { parts.push('2.5% = ' + amt / 40); run.push(amt / 40); rem -= 2.5; }
      steps = ['Build it from 10%: 10% of ' + amt + ' is ' + amt / 10 + ', 5% is half of that' + (p % 5 ? ', and 2.5% is half again.' : '.'), parts.join(', ') + '.', run.length > 1 ? K(run.join(' + ') + ' = ' + b(ans)) : 'So ' + p + '% of ' + amt + ' is ' + b(ans) + '.']; }
    return { text: 'Work out ' + p + '% of ' + amt + '.', kind: 'number', answer: ans, steps: steps, hint: function () { return 'Start by finding 10% (divide by 10), then build up the percentage you need.'; } };
  }
  /* ---------- reasoning ---------- */
  function largest(tier, r) {
    var base = r.int(2, 8) * 10 + r.int(1, 8), den = r.pick([[4, 25], [5, 20], [20, 5], [25, 4], [8, 12.5]]), n = Math.max(1, Math.round((base + r.pick([-6, 6])) / den[1])), v = [base, Math.round(n * den[1] * 10) / 10, base + r.pick([-3, 3])];
    if (v[0] === v[1] || v[1] === v[2] || v[0] === v[2] || n >= den[0] || Q.gcd(n, den[0]) !== 1) return largest(tier, r);
    var labels = ['§' + v[0] + '%', fr(n, den[0]), '§' + d(v[2], 2)], big = r.bool(), target = big ? Math.max.apply(null, v) : Math.min.apply(null, v), idx = v.indexOf(target);
    return mcq(r, 'Which is the ' + b(big ? 'largest' : 'smallest') + ': ' + v[0] + '%, ' + fr(n, den[0]) + ' or ' + d(v[2], 2) + '?', labels[idx], labels.filter(function (x, i) { return i !== idx; }),
      ['Change all three to percentages so they can be compared.', fr(n, den[0]) + ' = ' + v[1] + '% and ' + d(v[2], 2) + ' = ' + v[2] + '%.', 'The three values are ' + v[0] + '%, ' + v[1] + '% and ' + v[2] + '%. The ' + (big ? 'largest' : 'smallest') + ' is ' + b(idx === 0 ? v[0] + '%' : idx === 1 ? fr(n, den[0]) : d(v[2], 2)) + '.'], 'Convert all three to the same form, for example percentages.');
  }
  function rest(tier, r) {
    var a = r.int(15, 45), c = r.int(15, 45), item = r.pick([['walk to work', 'cycle', 'travels by bus'], ['choose tea', 'choose coffee', 'chooses water'], ['prefer red', 'prefer blue', 'prefers green']]);
    return { text: 'In a survey, ' + a + '% of people ' + item[0] + ' and ' + c + '% ' + item[1] + '. Everyone else ' + item[2] + '.<br>What percentage is that?', kind: 'number', unit: '%', answer: 100 - a - c,
      steps: ['The whole group is 100%.', K(a + ' + ' + c + ' = ' + (a + c)), K('100 − ' + (a + c) + ' = ' + b(100 - a - c)) + '%'], hint: function () { return 'All the percentages must add up to 100%.'; } };
  }
  function swap(tier, r) {
    var t = r.pick([[4, 75], [8, 25], [12, 50], [16, 25], [36, 50], [28, 25], [44, 50], [24, 75], [48, 25], [15, 20], [35, 20], [45, 20]]);
    return { text: 'Work out ' + t[0] + '% of ' + t[1] + '.<br>(It may help to know that ' + t[0] + '% of ' + t[1] + ' is the same as ' + t[1] + '% of ' + t[0] + '.)', kind: 'number', answer: t[0] * t[1] / 100,
      steps: [t[0] + '% of ' + t[1] + ' means ' + K(t[0] + ' × ' + t[1] + ' ÷ 100') + ', and ' + t[1] + '% of ' + t[0] + ' means ' + K(t[1] + ' × ' + t[0] + ' ÷ 100') + '. They are equal because multiplication can be done in either order.', t[1] + '% of ' + t[0] + ' is easier: ' + (t[1] === 50 ? 'half of ' + t[0] : t[1] === 25 ? 'a quarter of ' + t[0] : t[1] === 75 ? 'three quarters of ' + t[0] : 'a fifth of ' + t[0]) + '.', b(t[0] * t[1] / 100)], hint: function () { return 'Swap the numbers round and use a fraction you know.'; } };
  }
  /* ---------- problem solving ---------- */
  function score(tier, r) {
    var out = r.pick(tier === 'H' ? [40, 60, 80, 120, 150] : [20, 25, 40, 50]), pct = r.int(8, 19) * 5, got = pct * out / 100;
    if (got % 1 !== 0) return score(tier, r);
    return { text: r.pick(Q.NAMES) + ' scores ' + got + ' out of ' + out + ' in a test.<br>What is this as a percentage?', kind: 'number', unit: '%', answer: pct,
      steps: ['Write the score as a fraction: ' + fr(got, out), 'Change to a percentage: ' + K(got + ' ÷ ' + out + ' × 100'), b(pct) + '%'], hint: function () { return 'Divide the score by the total, then multiply by 100.'; } };
  }
  function howMany(tier, r) {
    var total = r.int(4, 30) * 20, p = r.pick([15, 35, 45, 55, 65, 30, 70]), n = total * p / 100;
    return { text: 'A school has ' + total + ' pupils. ' + p + '% of them have school lunch.<br>How many pupils do ' + b('not') + ' have school lunch?', kind: 'number', answer: total - n,
      steps: ['Those who do not: ' + K('100% − ' + p + '% = ' + (100 - p) + '%'), '10% of ' + total + ' is ' + total / 10 + (p % 10 ? ', and 5% is ' + total / 20 : '') + '.', (100 - p) + '% of ' + total + ' = ' + b(total - n) + ' pupils'], hint: function (given) { return given === n ? 'That is the number who do have school lunch.' : null; } };
  }
  function compareMarks(tier, r) {
    var names = r.shuffle(Q.NAMES).slice(0, 2), o1 = r.pick([20, 25, 50]), o2 = r.pick([40, 80, 10]), p1 = r.int(11, 18) * 5, p2 = p1 + r.pick([-5, 5]), g1 = p1 * o1 / 100, g2b = p2 * o2 / 100;
    if (g1 % 1 !== 0 || g2b % 1 !== 0) return compareMarks(tier, r);
    var first = p1 > p2;
    return mcq(r, names[0] + ' scores ' + g1 + ' out of ' + o1 + ' in French. ' + names[1] + ' scores ' + g2b + ' out of ' + o2 + ' in Spanish.<br>Who has the higher percentage?', '§' + (first ? names[0] : names[1]), ['§' + (first ? names[1] : names[0]), '§They have the same percentage'],
      ['Change each score to a percentage.', names[0] + ': ' + K(g1 + ' ÷ ' + o1 + ' × 100 = ' + p1) + '%. ' + names[1] + ': ' + K(g2b + ' ÷ ' + o2 + ' × 100 = ' + p2) + '%.', b(first ? names[0] : names[1]) + ' has the higher percentage.'], 'Scores out of different totals can only be compared as percentages.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Percentages, fractions, decimals', gens: [toDecimal, toPercent, toFraction, ofAmount] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Compare and reason', gens: [largest, rest, swap] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Percentages in context', gens: [score, howMany, compareMarks] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
