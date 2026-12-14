/* Question generators for 13.3 Percentage change. */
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
  function change(tier, r) {
    var orig = r.pick(tier === 'H' ? [40, 80, 120, 160, 250, 400, 64] : [20, 40, 50, 80, 200]), p = tier === 'H' ? r.int(1, 15) * 2.5 : r.int(1, 9) * 5, up = r.bool(), diff = orig * p / 100, now = up ? orig + diff : orig - diff;
    if (now % 1 !== 0) return change(tier, r);
    return { text: 'A value ' + (up ? 'rises' : 'falls') + ' from ' + orig + ' to ' + now + '.<br>What is the percentage ' + (up ? 'increase' : 'decrease') + '?', kind: 'number', unit: '%', answer: p,
      steps: ['Find the change: ' + K(up ? now + ' − ' + orig + ' = ' + diff : orig + ' − ' + now + ' = ' + diff), 'Divide by the ' + b('original') + ' value and multiply by 100: ' + K(diff + ' ÷ ' + orig + ' × 100'), b(p) + '%'], hint: function (given) { return Math.abs(given - diff / now * 100) < 1e-6 ? 'Divide by the original value, ' + orig + ', not the new value.' : Math.abs(given - diff) < 1e-9 ? 'That is the change itself. Write it as a percentage of ' + orig + '.' : null; } };
  }
  function profit(tier, r) {
    var cost = r.pick([20, 40, 50, 80, 120, 200, 250]), p = r.int(1, 12) * 5, gain = r.bool() || tier !== 'H', sell = gain ? cost * (100 + p) / 100 : cost * (100 - p) / 100;
    if (sell % 1 !== 0) return profit(tier, r);
    return { text: 'A trader buys a chair for £' + cost + ' and sells it for £' + sell + '.<br>What is the percentage ' + (gain ? 'profit' : 'loss') + '?', kind: 'number', unit: '%', answer: p,
      steps: [(gain ? 'Profit: ' : 'Loss: ') + K(gain ? sell + ' − ' + cost + ' = ' + (sell - cost) : cost + ' − ' + sell + ' = ' + (cost - sell)), 'As a percentage of the cost price: ' + K(Math.abs(sell - cost) + ' ÷ ' + cost + ' × 100'), b(p) + '%'], hint: function () { return 'Percentage profit or loss is always worked out on the cost price.'; } };
  }
  function reverse(tier, r) {
    var p = r.pick(tier === 'H' ? [15, 20, 25, 30, 35, 40, 12, 8] : [10, 20, 25, 50]), orig = r.int(2, 30) * 20, up = r.bool(), now = orig * (up ? 100 + p : 100 - p) / 100;
    if (now % 1 !== 0) return reverse(tier, r);
    var mult = (up ? 100 + p : 100 - p);
    return { text: up ? 'After a ' + p + '% pay rise, a weekly wage is £' + now + '.<br>What was the wage before the rise?' : 'In a sale, prices are reduced by ' + p + '%. A jacket costs £' + now + ' in the sale.<br>What was its price before the sale?', kind: 'number', prefix: '£', answer: orig,
      steps: ['The ' + (up ? 'new wage' : 'sale price') + ' is ' + K('100% ' + (up ? '+ ' : '− ') + p + '% = ' + mult + '%') + ' of the original.', 'So original × ' + mult / 100 + ' = ' + now + '. Undo the multiplication by dividing: ' + K(now + ' ÷ ' + mult / 100), b(orig) + '. Check: ' + p + '% of ' + orig + ' is ' + orig * p / 100 + ', and ' + K(orig + (up ? ' + ' : ' − ') + orig * p / 100 + ' = ' + now) + '.'], hint: function (given) { var wrong = up ? now * (100 - p) / 100 : now * (100 + p) / 100; return Math.abs(given - wrong) < 1e-6 ? 'The ' + p + '% was a percentage of the original amount, not of £' + now + '. Divide by ' + mult / 100 + ' instead.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function whichBase(tier, r) {
    var orig = r.pick([40, 50, 80]), now = orig + r.pick([10, 20]), name = r.pick(Q.NAMES);
    return mcq(r, 'A price rises from £' + orig + ' to £' + now + '. ' + name + ' wants the percentage increase.<br>Which calculation is correct?', '§' + (now - orig) + ' ÷ ' + orig + ' × 100', ['§' + (now - orig) + ' ÷ ' + now + ' × 100', '§' + orig + ' ÷ ' + now + ' × 100', '§' + now + ' ÷ ' + (now - orig) + ' × 100'],
      ['Percentage change = change ÷ original × 100.', 'The change is ' + K(now + ' − ' + orig + ' = ' + (now - orig)) + ' and the original is ' + orig + '.', b(K((now - orig) + ' ÷ ' + orig + ' × 100')) + ', which is ' + (now - orig) / orig * 100 + '%.'], 'The change is always compared with the value at the start.');
  }
  function combined(tier, r) {
    var a = r.pick([10, 20, 25, 50]), c = r.pick([10, 20, 50]), mult = (100 + a) * (100 + c) / 100, total = mult - 100;
    return { text: 'A quantity is increased by ' + a + '% and the result is then increased by ' + c + '%.<br>What single percentage increase has the same effect?', kind: 'number', unit: '%', answer: total,
      steps: ['Use multipliers: ' + K((100 + a) / 100 + ' × ' + (100 + c) / 100 + ' = ' + mult / 100), 'A multiplier of ' + mult / 100 + ' means ' + mult + '% of the original.', 'That is an increase of ' + b(total) + '%, not ' + (a + c) + '%: the second increase also applies to the first increase.'], hint: function (given) { return given === a + c ? 'The second increase is a percentage of the already increased amount. Multiply the multipliers.' : null; } };
  }
  function whoRight(tier, r) {
    var p = r.pick([10, 20, 25]), orig = r.int(2, 9) * 100 / (p === 25 ? 1 : 1), now = orig * (100 - p) / 100, wrong = now * (100 + p) / 100;
    return mcq(r, 'A sale price of £' + now + ' is the result of a ' + p + '% reduction. Two students work out the original price.<br>Amy: ' + K(now + ' ÷ ' + (100 - p) / 100) + '<br>Bella: ' + K(now + ' × ' + (100 + p) / 100) + '<br>Who is correct?', '§Amy, who gets £' + orig, ['§Bella, who gets £' + d(Math.round(wrong * 100), 2), '§Both methods give the same answer', '§Neither is correct'],
      ['The sale price is ' + (100 - p) + '% of the original: original × ' + (100 - p) / 100 + ' = ' + now + '.', 'To undo multiplying by ' + (100 - p) / 100 + ', divide by ' + (100 - p) / 100 + ': ' + K(now + ' ÷ ' + (100 - p) / 100 + ' = ' + orig), b('Amy') + ' is correct. Bella has added ' + p + '% of the sale price, but the reduction was ' + p + '% of the original price.'], 'Check each answer: reduce it by ' + p + '% and see whether you get £' + now + '.');
  }
  /* ---------- problem solving ---------- */
  function population(tier, r) {
    var orig = r.pick([400, 800, 1200, 2000, 2500, 5000]), p = r.pick(tier === 'H' ? [2.5, 4, 6, 12, 17.5] : [5, 10, 15, 20, 25]), up = r.bool(), now = orig * (up ? 100 + p : 100 - p) / 100;
    if (now % 1 !== 0) return population(tier, r);
    return { text: 'The number of members of a club ' + (up ? 'grows' : 'falls') + ' from ' + orig + ' to ' + now + '.<br>What is the percentage ' + (up ? 'increase' : 'decrease') + '?', kind: 'number', unit: '%', answer: p,
      steps: ['Change: ' + K(up ? now + ' − ' + orig + ' = ' + (now - orig) : orig + ' − ' + now + ' = ' + (orig - now)), K(Math.abs(now - orig) + ' ÷ ' + orig + ' × 100'), b(p) + '%'], hint: function () { return 'Change ÷ original × 100.'; } };
  }
  function compound(tier, r) {
    if (tier !== 'H') { var price = r.int(2, 20) * 20, p1 = r.pick([10, 20, 25, 50]), sale = price * (100 - p1) / 100;
      return { text: 'A game costs £' + sale + ' after a ' + p1 + '% reduction.<br>How much money is saved compared with the original price?', kind: 'number', prefix: '£', answer: price - sale,
        steps: ['£' + sale + ' is ' + (100 - p1) + '% of the original price: ' + K(sale + ' ÷ ' + (100 - p1) / 100 + ' = ' + price), 'The original price was £' + price + '.', 'Saving: ' + K(price + ' − ' + sale + ' = ' + b(price - sale))], hint: function (given) { return Math.abs(given - sale * p1 / 100) < 1e-6 ? 'The reduction was ' + p1 + '% of the original price, so find the original price first.' : null; } }; }
    var P = r.pick([200, 400, 500, 800, 1000, 2000]), rate = r.pick([10, 20, 5]), yrs = 2, val = P * (100 + rate) * (100 + rate) / 10000;
    return { text: '£' + P + ' is invested at ' + rate + '% compound interest per year.<br>How much is the investment worth after 2 years?', kind: 'number', prefix: '£', answer: val,
      steps: ['Each year the amount is multiplied by ' + (100 + rate) / 100 + '.', 'After 1 year: ' + K(P + ' × ' + (100 + rate) / 100 + ' = ' + P * (100 + rate) / 100), 'After 2 years: ' + K(P * (100 + rate) / 100 + ' × ' + (100 + rate) / 100 + ' = ' + b(val)) + '. With compound interest, the second year earns interest on the first year’s interest too.'], hint: function (given) { return given === P + 2 * P * rate / 100 ? 'That is simple interest. In the second year, the interest is worked out on the new, larger amount.' : null; } };
  }
  function depreciation(tier, r) {
    var P = r.pick([4000, 5000, 8000, 10000, 12000, 20000]), rate = r.pick([10, 20, 25]), val1 = P * (100 - rate) / 100, val2 = val1 * (100 - rate) / 100;
    return tier === 'H' ? { text: 'A car is bought for £' + P + '. Its value falls by ' + rate + '% each year.<br>What is the car worth after 2 years?', kind: 'number', prefix: '£', answer: val2,
        steps: ['Each year the value is multiplied by ' + (100 - rate) / 100 + '.', 'After 1 year: ' + K(P + ' × ' + (100 - rate) / 100 + ' = ' + val1), 'After 2 years: ' + K(val1 + ' × ' + (100 - rate) / 100 + ' = ' + b(val2)) + '. In one step: ' + K(P + ' × ' + (100 - rate) / 100 + '²') + '.'], hint: function (given) { return given === P - 2 * P * rate / 100 ? 'The second fall is ' + rate + '% of the reduced value, not of the original.' : null; } }
      : { text: 'A car is bought for £' + P + '. After one year its value has fallen by ' + rate + '%.<br>What is the car worth now?', kind: 'number', prefix: '£', answer: val1,
        steps: [rate + '% of ' + P + ' is ' + P * rate / 100 + '.', K(P + ' − ' + P * rate / 100 + ' = ' + b(val1))], hint: function (given) { return given === P * rate / 100 ? 'That is the fall in value. Subtract it from £' + P + '.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Change and original values', gens: [change, profit, reverse] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Percentage of what?', gens: [whichBase, combined, whoRight] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Growth, decay and savings', gens: [population, compound, depreciation] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
