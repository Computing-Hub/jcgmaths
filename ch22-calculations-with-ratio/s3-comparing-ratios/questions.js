/* Question generators for 22.3 Comparing ratios. */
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
  function dec(v) { return String(Math.round(v * 1000) / 1000); }
  /* ---------- fluency ---------- */
  function unitRatio(tier, r) {
    var a = r.pick([2, 4, 5, 8, 10]), n = r.pick(tier === 'H' ? [1.5, 2.5, 0.4, 1.25, 3.2, 0.75] : [2, 3, 1.5, 2.5, 4, 0.5]), c = a * n;
    if (c % 1) return unitRatio(tier, r);
    return { text: 'Write the ratio ' + K(a + ' : ' + c) + ' in the form ' + K('1 : ' + I('n')) + '.<br>What is the value of ' + I('n') + '?', kind: 'number', answer: n,
      steps: ['To make the first number 1, divide both numbers by ' + a + '.', K(a + ' ÷ ' + a + ' = 1') + ' and ' + K(c + ' ÷ ' + a + ' = ' + dec(n)), 'The ratio is ' + K('1 : ' + dec(n)) + ', so ' + I('n') + ' = ' + b(dec(n)) + '. In this form the second number need not be whole.'], hint: function (given) { return Math.abs(given - a / c) < 1e-9 ? 'Divide both numbers by the first number, ' + a + '.' : null; } };
  }
  function recipe(tier, r) {
    var from = r.pick([2, 4, 6, 8]), to = r.pick([3, 5, 6, 10, 12, 9].filter(function (v) { return v !== from; })), per = r.pick([30, 50, 60, 75, 120, 25, 40]), amt = per * from, ans = per * to, item = r.pick(['flour', 'rice', 'sugar', 'butter']);
    return { text: 'A recipe for ' + from + ' people uses ' + amt + ' g of ' + item + '.<br>How much ' + item + ' is needed for ' + to + ' people?', kind: 'number', unit: 'g', answer: ans,
      steps: ['Find the amount for one person: ' + K(amt + ' ÷ ' + from + ' = ' + per) + ' g', 'Multiply by the number of people: ' + K(per + ' × ' + to), b(ans) + ' g'], hint: function () { return 'Work out how much one person needs first.'; } };
  }
  function exchange(tier, r) {
    var rate = r.pick([115, 120, 125, 130, 150, 160]), pounds = r.int(2, 12) * (tier === 'H' ? 15 : 20), back = r.bool(), euros = pounds * rate / 100;
    if (euros % 1) return exchange(tier, r);
    return back ? { text: 'The exchange rate is £1 = €' + (rate / 100).toFixed(2) + '.<br>How many pounds is €' + euros + ' worth?', kind: 'number', prefix: '£', calc: true, answer: pounds,
        steps: ['Each pound is worth €' + (rate / 100).toFixed(2) + ', so divide the euros by ' + (rate / 100).toFixed(2) + '.', K(euros + ' ÷ ' + (rate / 100).toFixed(2)), b(pounds) + ' pounds'], hint: function (given) { return Math.abs(given - euros * rate / 100) < 1e-6 ? 'Going from euros back to pounds, divide by the rate.' : null; } }
      : { text: 'The exchange rate is £1 = €' + (rate / 100).toFixed(2) + '.<br>How many euros do you get for £' + pounds + '?', kind: 'number', prefix: '€', calc: true, answer: euros,
        steps: ['Each pound gives €' + (rate / 100).toFixed(2) + ', so multiply.', K(pounds + ' × ' + (rate / 100).toFixed(2)), b(euros) + ' euros'], hint: function () { return 'Multiply the number of pounds by the rate.'; } };
  }
  /* ---------- reasoning ---------- */
  function stronger(tier, r) {
    var a1 = r.int(1, 4), w1 = r.int(a1 + 1, 9), a2 = r.int(1, 4), w2 = r.int(a2 + 1, 9);
    if (a1 * w2 === a2 * w1) return stronger(tier, r);
    var firstStronger = a1 * w2 > a2 * w1;
    return mcq(r, 'Drink A mixes squash and water in the ratio ' + K(a1 + ' : ' + w1) + '. Drink B mixes them in the ratio ' + K(a2 + ' : ' + w2) + '.<br>Which drink has the stronger squash flavour?', '§Drink ' + (firstStronger ? 'A' : 'B'), ['§Drink ' + (firstStronger ? 'B' : 'A'), '§They are equally strong'],
      ['Compare the amount of water for each 1 part of squash. A: ' + K('1 : ' + dec(w1 / a1)) + '. B: ' + K('1 : ' + dec(w2 / a2)) + '.', 'Less water for each part of squash means a stronger drink.', b('Drink ' + (firstStronger ? 'A' : 'B')) + ' is stronger.'], 'Write both ratios in the form 1 : n and compare.');
  }
  function bestBuy(tier, r) {
    var s1 = r.pick([200, 250, 300, 400]), s2 = r.pick([500, 600, 750, 800, 1000]), unit = r.int(3, 9) * 2, p1 = s1 / 100 * unit * 5, off = r.pick([-1, 1]), p2 = s2 / 100 * (unit + off) * 5;
    if (p1 % 1 || p2 % 1) return bestBuy(tier, r);
    var firstBetter = off > 0;
    return mcq(r, 'Coffee is sold in a ' + s1 + ' g jar for ' + money(p1) + ' and a ' + s2 + ' g jar for ' + money(p2) + '.<br>Which jar is better value?', '§The ' + (firstBetter ? s1 : s2) + ' g jar', ['§The ' + (firstBetter ? s2 : s1) + ' g jar', '§They are the same value'],
      ['Compare the cost of the same amount, for example 100 g.', s1 + ' g jar: ' + K(money(p1) + ' ÷ ' + s1 / 100 + ' = ' + money(unit * 5)) + ' per 100 g. ' + s2 + ' g jar: ' + K(money(p2) + ' ÷ ' + s2 / 100 + ' = ' + money((unit + off) * 5)) + ' per 100 g.', b('The ' + (firstBetter ? s1 : s2) + ' g jar') + ' is better value.'], 'Find the cost of 100 g in each jar.');
  }
  function same(tier, r) {
    var p = coprime(r, 1, 6), k = r.int(2, 6), eq = r.bool(), a = p[0] * k, c = eq ? p[1] * k : p[1] * k + r.pick([-1, 1]);
    if (c <= 0) return same(tier, r);
    return mcq(r, 'Are the ratios ' + K(p[0] + ' : ' + p[1]) + ' and ' + K(a + ' : ' + c) + ' equivalent?', eq ? '§Yes, both numbers have been multiplied by ' + k : '§No, the numbers have not been multiplied by the same amount', [eq ? '§No, the numbers are different' : '§Yes, both numbers have been multiplied by ' + k, '§It is impossible to tell'],
      ['The first number has been multiplied by ' + K(a + ' ÷ ' + p[0] + ' = ' + k) + '.', 'Multiplying the second number by ' + k + ' gives ' + p[1] * k + '.', eq ? b('Yes') + ', the ratios are equivalent.' : b('No') + ': the second number is ' + c + ', not ' + p[1] * k + '.'], 'Check whether both numbers were multiplied by the same amount.');
  }
  /* ---------- problem solving ---------- */
  function combine(tier, r) {
    if (tier !== 'H') { var perHour = r.int(6, 15), h1 = r.int(2, 5), h2 = h1 + r.int(1, 5);
      return { text: r.pick(Q.NAMES) + ' earns £' + perHour * h1 + ' for ' + h1 + ' hours’ work.<br>At the same rate, how much does she earn for ' + h2 + ' hours?', kind: 'number', prefix: '£', answer: perHour * h2,
        steps: ['One hour: ' + K(perHour * h1 + ' ÷ ' + h1 + ' = ' + perHour) + ' pounds', K(perHour + ' × ' + h2), b(perHour * h2) + ' pounds'], hint: function () { return 'Find the pay for one hour first.'; } }; }
    var a = r.int(1, 4), b1 = r.int(2, 5), b2 = r.int(2, 5), c = r.int(1, 5);
    if (b1 === b2 || Q.gcd(a, b1) !== 1 || Q.gcd(b2, c) !== 1) return combine(tier, r);
    var L = Q.lcm(b1, b2), A = a * L / b1, Cc = c * L / b2, g2 = Q.gcd(A, Cc);
    return mcq(r, K(I('a') + ' : ' + I('b') + ' = ' + a + ' : ' + b1) + ' and ' + K(I('b') + ' : ' + I('c') + ' = ' + b2 + ' : ' + c) + '.<br>What is the ratio ' + K(I('a') + ' : ' + I('c')) + ' in its simplest form?', '§' + A / g2 + ' : ' + Cc / g2, ['§' + a + ' : ' + c, '§' + Cc / g2 + ' : ' + A / g2, '§' + a * b2 + ' : ' + (c * b1 + 1)].filter(function (x, i, arr) { return arr.indexOf(x) === i && x !== '§' + A / g2 + ' : ' + Cc / g2; }),
      ['Make the ' + I('b') + ' parts match. The lowest common multiple of ' + b1 + ' and ' + b2 + ' is ' + L + '.', K(a + ' : ' + b1 + ' = ' + A + ' : ' + L) + ' and ' + K(b2 + ' : ' + c + ' = ' + L + ' : ' + Cc) + ', so ' + K(I('a') + ' : ' + I('b') + ' : ' + I('c') + ' = ' + A + ' : ' + L + ' : ' + Cc) + '.', K(I('a') + ' : ' + I('c') + ' = ' + A + ' : ' + Cc) + (g2 > 1 ? ', which simplifies to ' : ' = ') + b(A / g2 + ' : ' + Cc / g2)], 'Rewrite both ratios so that b is the same number in each.');
  }
  function paint(tier, r) {
    var p = coprime(r, 1, 5), k = r.int(2, 8), haveA = p[0] * k + r.int(1, 3) * p[0], haveB = p[1] * k, limit = Math.min(Math.floor(haveA / p[0]), Math.floor(haveB / p[1])), total = limit * (p[0] + p[1]);
    return { text: 'Green paint is made by mixing blue and yellow in the ratio ' + K(p[0] + ' : ' + p[1]) + '. A decorator has ' + haveA + ' litres of blue and ' + haveB + ' litres of yellow.<br>What is the greatest amount of green paint she can make?', kind: 'number', unit: 'litres', answer: total,
      steps: ['The blue is enough for ' + K(haveA + ' ÷ ' + p[0] + ' = ' + dec(haveA / p[0])) + ' lots. The yellow is enough for ' + K(haveB + ' ÷ ' + p[1] + ' = ' + dec(haveB / p[1])) + ' lots.', 'The smaller number limits the mix: ' + limit + ' lots, each of ' + K(p[0] + ' + ' + p[1] + ' = ' + (p[0] + p[1])) + ' litres.', K(limit + ' × ' + (p[0] + p[1]) + ' = ' + b(total)) + ' litres'], hint: function (given) { return given === haveA + haveB ? 'She cannot use all of both colours: one of them runs out first.' : null; } };
  }
  function speed(tier, r) {
    var d1 = r.int(3, 9) * 10, t1 = r.pick([2, 3, 4, 5]), sp = d1 / t1, t2 = r.pick([6, 7, 8, 9, 10]);
    if (sp % 1) return speed(tier, r);
    return { text: 'A machine fills ' + d1 * 10 + ' bottles in ' + t1 + ' minutes.<br>At the same rate, how many bottles does it fill in ' + t2 + ' minutes?', kind: 'number', answer: sp * 10 * t2,
      steps: ['In one minute: ' + K(d1 * 10 + ' ÷ ' + t1 + ' = ' + sp * 10) + ' bottles', K(sp * 10 + ' × ' + t2), b(sp * 10 * t2) + ' bottles'], hint: function () { return 'Find how many it fills in one minute.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Unit ratios and scaling', gens: [unitRatio, recipe, exchange] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Which is stronger, cheaper, the same?', gens: [stronger, bestBuy, same] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Combine and compare', gens: [combine, paint, speed] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
