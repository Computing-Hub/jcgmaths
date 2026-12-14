/* Question generators for 11.1 Decimals and fractions. */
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
  // decimals are held as whole numbers of thousandths (or smaller) to avoid floating-point slips
  function d(n, places) { var s = (n / Math.pow(10, places)).toFixed(places); return s.indexOf('.') === -1 ? s : s.replace(/0+$/, '').replace(/\.$/, ''); }
  function num(n, places) { return Number((n / Math.pow(10, places)).toFixed(places)); }
  var TERM = [[2, 1], [4, 2], [5, 1], [8, 3], [10, 1], [20, 2], [25, 2], [50, 2], [40, 3], [16, 4]];   // denominator, decimal places needed
  function F2(n, den) { var g2 = Q.gcd(n, den); return fr(n / g2, den / g2); }
  /* ---------- fluency ---------- */
  function toDecimal(tier, r) {
    var t = r.pick(TERM.slice(0, tier === 'H' ? 10 : 7)), den = t[0], n; do { n = r.int(1, den - 1); } while (Q.gcd(n, den) !== 1);
    var k = Math.pow(10, t[1]) / den, val = n * k;
    return { text: 'Write ' + fr(n, den) + ' as a decimal.', kind: 'number', decimal: true, answer: num(val, t[1]),
      steps: den === 10 ? ['The denominator is 10, so the fraction is a number of tenths.', n + ' tenths is ' + b(d(val, t[1])) + '.'] : ['Make the denominator a power of 10: multiply top and bottom by ' + k + '. ' + fr(n, den) + ' = ' + fr(n * k, Math.pow(10, t[1])), fr(n * k, Math.pow(10, t[1])) + ' = ' + b(d(val, t[1])) + '. (Dividing ' + n + ' by ' + den + ' gives the same result.)'], hint: function () { return 'Find an equivalent fraction with denominator 10, 100 or 1000, or divide ' + n + ' by ' + den + '.'; } };
  }
  function toFraction(tier, r) {
    var places = tier === 'H' ? r.int(2, 3) : r.int(1, 2), den = Math.pow(10, places), n; do { n = r.int(1, den - 1); } while (n % 10 === 0 || Q.gcd(n, den) === 1 && r.bool());
    var g2 = Q.gcd(n, den);
    return { text: 'Write ' + d(n, places) + ' as a fraction in its simplest form.', kind: 'fraction', answer: { n: n / g2, d: den / g2 },
      steps: ['The last digit is in the ' + ['tenths', 'hundredths', 'thousandths'][places - 1] + ' column, so ' + d(n, places) + ' = ' + fr(n, den), g2 === 1 ? n + ' and ' + den + ' have no common factor, so the fraction is already in its simplest form.' : 'Divide top and bottom by ' + g2 + '.', b(fr(n / g2, den / g2))], hint: function () { return 'Use the place value of the last digit as the denominator, then simplify.'; } };
  }
  function digitValue(tier, r) {
    var ds = r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5), pos = r.int(2, 4), names = ['tens', 'ones', 'tenths', 'hundredths', 'thousandths'], vals = ['0', '', '0.', '0.0', '0.00'];
    var numStr = '' + ds[0] + ds[1] + '.' + ds[2] + ds[3] + ds[4], right = [ds[pos] + ' ' + names[pos]];
    var opts = [2, 3, 4, 0].filter(function (p) { return p !== pos; }).map(function (p) { return '§' + ds[pos] + ' ' + names[p]; });
    return mcq(r, 'What is the value of the digit ' + ds[pos] + ' in the number ' + numStr + '?', '§' + right[0], opts,
      ['The columns after the decimal point are tenths, hundredths, thousandths.', 'The ' + ds[pos] + ' is the ' + ['first', 'second', 'third'][pos - 2] + ' digit after the point.', 'Its value is ' + b(ds[pos] + ' ' + names[pos]) + ', which is ' + fr(ds[pos], Math.pow(10, pos - 1)) + ' or ' + vals[pos] + ds[pos] + '.'], 'Count the columns after the decimal point: tenths, hundredths, thousandths.');
  }
  /* ---------- reasoning ---------- */
  function ordering(tier, r) {
    var a = r.int(1, 8), big = r.bool(), set = r.shuffle([[a * 100 + r.int(1, 9) * 10, 3], [a * 100 + r.int(1, 9), 3], [a * 110 + r.int(11, 89), 3], [a * 100 + 99, 3]]);
    var vals = set.map(function (s) { return s[0]; }), uniq = vals.filter(function (v, i) { return vals.indexOf(v) === i; });
    if (uniq.length < 4) return ordering(tier, r);
    var target = big ? Math.max.apply(null, vals) : Math.min.apply(null, vals), sorted = vals.slice().sort(function (x, y) { return x - y; });
    return mcq(r, 'Which of these numbers is the ' + b(big ? 'largest' : 'smallest') + '?', '§' + d(target, 3), vals.filter(function (v) { return v !== target; }).map(function (v) { return '§' + d(v, 3); }),
      ['Write every number with three decimal places so the columns line up: ' + sorted.map(function (v) { return (v / 1000).toFixed(3); }).join(', ') + ' (shown in order).', 'Compare tenths first, then hundredths, then thousandths. A longer decimal is not automatically bigger.', 'The ' + (big ? 'largest' : 'smallest') + ' is ' + b(d(target, 3)) + '.'], 'Give every number the same number of decimal places, then compare.');
  }
  function recurs(tier, r) {
    var rec = r.pick([3, 6, 7, 9, 11, 12, 15]), others = r.shuffle([2, 4, 5, 8, 10, 20, 25]).slice(0, 3), n = function (den) { var k; do { k = r.int(1, den - 1); } while (Q.gcd(k, den) !== 1); return k; };
    var right = fr(n(rec), rec), fac = Q.primeFactors(rec).filter(function (p) { return p !== 2 && p !== 5; })[0];
    return mcq(r, 'Which of these fractions gives a ' + b('recurring') + ' decimal?', right, others.map(function (den) { return fr(n(den), den); }),
      ['A fraction in its simplest form gives a terminating decimal only when its denominator has no prime factors other than 2 and 5.', 'The denominators ' + Q.list(others.slice().sort(function (x, y) { return x - y; })) + ' are built only from 2s and 5s. The denominator ' + rec + ' has a factor of ' + fac + '.', 'The fraction with denominator ' + b(rec) + ' recurs.'], 'Look at the prime factors of each denominator.');
  }
  function compare(tier, r) {
    var t = r.pick(TERM.slice(0, 7)), den = t[0], n; do { n = r.int(1, den - 1); } while (Q.gcd(n, den) !== 1);
    var val = Math.round(n / den * 1000), off = r.pick([-30, -20, -10, 10, 20, 30]), dec = val + off;
    if (dec <= 0 || dec >= 1000) return compare(tier, r);
    var fracBigger = off < 0;
    return mcq(r, 'Which is larger, ' + fr(n, den) + ' or ' + d(dec, 3) + '?', fracBigger ? fr(n, den) : '§' + d(dec, 3), [fracBigger ? '§' + d(dec, 3) : fr(n, den), '§They are equal'],
      ['Change the fraction to a decimal: ' + fr(n, den) + ' = ' + d(val, 3), 'Compare ' + (val / 1000).toFixed(3) + ' with ' + (dec / 1000).toFixed(3) + '.', b(fracBigger ? fr(n, den) : d(dec, 3)) + ' is larger.'], 'Convert the fraction to a decimal first.');
  }
  /* ---------- problem solving ---------- */
  function sharing(tier, r) {
    var den = r.pick([4, 5, 8, 20, 25]), n; do { n = r.int(1, den - 1); } while (Q.gcd(n, den) !== 1);
    var pct = n / den, kg = r.pick([2, 4, 8, 10, 20, 40]), ans = Math.round(pct * kg * 1000);
    return { text: 'A recipe uses ' + fr(n, den) + ' of a ' + kg + ' kg bag of flour.<br>How many kilograms is that? Give your answer as a decimal.', kind: 'number', decimal: true, unit: 'kg', answer: num(ans, 3),
      steps: [fr(n, den) + ' as a decimal is ' + d(Math.round(pct * 1000), 3) + '.', K(d(Math.round(pct * 1000), 3) + ' × ' + kg + ' = ' + b(d(ans, 3))) + ' kg'], hint: function () { return 'Convert the fraction to a decimal, then multiply by ' + kg + '.'; } };
  }
  function between(tier, r) {
    var den = r.pick([4, 5, 8]), n = r.pick(den === 4 ? [1] : den === 5 ? [1, 2, 3] : [1, 3, 5]), lo = Math.round(n / den * 1000), hi = Math.round((n + 1) / den * 1000), mid = (lo + hi) / 2;
    return { text: 'What decimal is exactly halfway between ' + fr(n, den) + ' and ' + F2(n + 1, den) + '?', kind: 'number', decimal: true, answer: num(mid * 10, 4),
      steps: ['As decimals: ' + fr(n, den) + ' = ' + d(lo, 3) + ' and ' + F2(n + 1, den) + ' = ' + d(hi, 3) + '.', 'Halfway is the mean of the two: ' + K('(' + d(lo, 3) + ' + ' + d(hi, 3) + ') ÷ 2 = ' + d(lo + hi, 3) + ' ÷ 2'), b(d(mid * 10, 4))], hint: function () { return 'Convert both fractions to decimals, add them and halve the total.'; } };
  }
  function longJump(tier, r) {
    var names = r.shuffle(Q.NAMES).slice(0, 3), whole = r.int(3, 5), js = [[whole * 1000 + r.pick([250, 500, 750]), 0], [whole * 1000 + r.int(1, 9) * 100 + r.int(1, 9) * 10, 1], [whole * 1000 + r.int(1, 9) * 100 + r.int(1, 9), 2]];
    var fracOf = { 250: [1, 4], 500: [1, 2], 750: [3, 4] }, rem = js[0][0] - whole * 1000, vals = js.map(function (j) { return j[0]; });
    if (vals[0] === vals[1] || vals[1] === vals[2] || vals[0] === vals[2]) return longJump(tier, r);
    var best = vals.indexOf(Math.max.apply(null, vals));
    return mcq(r, 'Three long jumps are measured: ' + names[0] + ' jumps ' + Q.mixed(whole * fracOf[rem][1] + fracOf[rem][0], fracOf[rem][1]) + ' m, ' + names[1] + ' jumps ' + d(vals[1], 3) + ' m and ' + names[2] + ' jumps ' + d(vals[2], 3) + ' m.<br>Who jumps the furthest?', '§' + names[best], names.filter(function (x, i) { return i !== best; }).map(function (x) { return '§' + x; }),
      ['Write all three as decimals with three places: ' + names[0] + ' ' + (vals[0] / 1000).toFixed(3) + ', ' + names[1] + ' ' + (vals[1] / 1000).toFixed(3) + ', ' + names[2] + ' ' + (vals[2] / 1000).toFixed(3) + '.', 'Compare column by column from the left.', b(names[best]) + ' jumps the furthest.'], 'Convert the mixed number to a decimal and line up the decimal places.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Convert between fractions and decimals', gens: [toDecimal, toFraction, digitValue] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Order and compare', gens: [ordering, recurs, compare] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Decimals in context', gens: [sharing, between, longJump] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
