/* Question generators for 17.2 Approximation and estimation. */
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
  // Decimals are held as a whole number N with p decimal places, so all rounding is exact integer arithmetic.
  function d(n, places) { var s = (n / Math.pow(10, places)).toFixed(places); return s.indexOf('.') === -1 ? s : s.replace(/0+$/, '').replace(/\.$/, ''); }
  function fx(n, places) { return (n / Math.pow(10, places)).toFixed(places); }        // keeps trailing zeros
  function num(n, places) { return Number((n / Math.pow(10, places)).toFixed(places)); }
  function sep(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function roundInt(N, drop) { var k = Math.pow(10, drop); return Math.round(N / k) * k; }   // round N to the nearest 10^drop (halves go up)
  function I(s) { return '<i>' + s + '</i>'; }
  // a number with one significant figure v × 10^e, nudged by a few per cent; returns [shown string, rounded value, rounded string]
  function near(r, v, e) {
    var N = v * 100 + (v === 1 ? 1 : r.pick([-1, 1])) * r.int(3, 38);        // three significant figures, still rounds to v (never below 100 when v is 1)
    if (Math.round(N / 100) !== v) N = v * 100 + 12;
    var places = 2 - e, shown = places > 0 ? (N / Math.pow(10, places)).toFixed(places) : String(N * Math.pow(10, -places));
    var val = v * Math.pow(10, e), rs = e < 0 ? val.toFixed(-e) : String(val);
    return [places > 0 ? shown : sep(Number(shown)), Number(rs), e < 0 ? rs : sep(Number(rs))];
  }
  /* ---------- fluency ---------- */
  function product(tier, r) {
    var a = near(r, r.int(2, 9), r.int(0, tier === 'H' ? 2 : 1)), c = near(r, r.int(2, 9), r.int(0, 1)), ans = a[1] * c[1];
    return { text: 'By rounding each number to 1 significant figure, estimate ' + K(a[0] + ' × ' + c[0]) + '.', kind: 'number', answer: ans,
      steps: ['Round each number to 1 significant figure: ' + a[0] + ' ≈ ' + a[2] + ' and ' + c[0] + ' ≈ ' + c[2] + '.', K(a[2] + ' × ' + c[2] + ' = ' + b(ans)) + (ans >= 10000 ? ' (' + sep(ans) + ')' : '')], hint: function () { return 'Round both numbers first, then multiply the rounded numbers.'; } };
  }
  function quotient(tier, r) {
    var q = r.int(2, 9), dv = r.int(2, 9), e2 = r.int(0, 1), e1 = e2 + r.int(0, 1), top = q * dv; 
    if (top >= 10 && top % 10 !== 0) { var cands = [[2, 4], [2, 5], [4, 5], [5, 4], [5, 2], [5, 6], [5, 8], [6, 5], [8, 5], [4, 2], [2, 3], [3, 2], [3, 3], [2, 2], [2, 4]]; var pr = r.pick(cands); q = pr[0]; dv = pr[1]; top = q * dv; }
    // numerator must itself have one significant figure: top is 4, 6, 8, 9 or a multiple of 10
    var tv = top >= 10 ? top / 10 : top, te = (top >= 10 ? 1 : 0) + e1, a = near(r, tv, te), c = near(r, dv, e2), ans = a[1] / c[1];
    return { text: 'By rounding each number to 1 significant figure, estimate ' + K(a[0] + ' ÷ ' + c[0]) + '.', kind: 'number', answer: Math.round(ans * 1000) / 1000,
      steps: ['Round each number to 1 significant figure: ' + a[0] + ' ≈ ' + a[2] + ' and ' + c[0] + ' ≈ ' + c[2] + '.', K(a[2] + ' ÷ ' + c[2] + ' = ' + b(Math.round(ans * 1000) / 1000))], hint: function () { return 'Round both numbers first, then divide.'; } };
  }
  function fractionCalc(tier, r) {
    var a = near(r, r.int(2, 9), 0), c = near(r, r.int(2, 9), 1), dv = r.pick(tier === 'H' ? [0.2, 0.5, 0.4] : [2, 5, 4, 10]), prod = a[1] * c[1], ans = Math.round(prod / dv * 100) / 100;
    var dShown = tier === 'H' ? (dv + r.pick([-0.02, 0.01, 0.02, -0.01])).toFixed(2) : (dv + r.pick([-0.2, 0.1, 0.2, -0.1])).toFixed(1);
    return { text: 'Estimate the value of ' + K(fr(a[0] + ' × ' + c[0], dShown)) + ' by rounding each number to 1 significant figure.', kind: 'number', answer: ans,
      steps: ['Round: ' + a[0] + ' ≈ ' + a[2] + ', ' + c[0] + ' ≈ ' + c[2] + ', ' + dShown + ' ≈ ' + dv + '.', 'Top: ' + K(a[2] + ' × ' + c[2] + ' = ' + prod), K(prod + ' ÷ ' + dv + ' = ' + b(ans)) + (dv < 1 ? '. Dividing by a number less than 1 makes the answer bigger.' : '')], hint: function () { return 'Round all three numbers, work out the top, then divide.'; } };
  }
  /* ---------- reasoning ---------- */
  function overUnder(tier, r) {
    var up = r.bool(), a = r.int(2, 8), c = r.int(2, 8), A = a * 10 + (up ? -r.int(1, 4) : r.int(1, 4)), Cc = c * 10 + (up ? -r.int(1, 4) : r.int(1, 4));
    return mcq(r, 'To estimate ' + K(d(A, 1) + ' × ' + d(Cc, 1)) + ', a student works out ' + K(a + ' × ' + c + ' = ' + a * c) + '.<br>Is the estimate bigger or smaller than the exact answer?', up ? '§Bigger, because both numbers were rounded up' : '§Smaller, because both numbers were rounded down', [up ? '§Smaller, because both numbers were rounded down' : '§Bigger, because both numbers were rounded up', '§Exactly equal', '§It is impossible to tell'],
      [d(A, 1) + ' was rounded ' + (up ? 'up' : 'down') + ' to ' + a + ', and ' + d(Cc, 1) + ' was rounded ' + (up ? 'up' : 'down') + ' to ' + c + '.', 'Multiplying two ' + (up ? 'larger' : 'smaller') + ' numbers gives a ' + (up ? 'larger' : 'smaller') + ' product.', 'The estimate is ' + b(up ? 'bigger' : 'smaller') + ' than the exact answer (' + d(A * Cc, 2) + ').'], 'Were the numbers rounded up or down?');
  }
  function sensible(tier, r) {
    var a = r.int(21, 89), c = r.int(21, 89), exact = a * c, est = Math.round(a / 10) * Math.round(c / 10) * 100;
    return mcq(r, 'One of these is the exact value of ' + K(a + ' × ' + c) + '. Use estimation to decide which.', '§' + sep(exact), ['§' + sep(exact * 10), '§' + sep(Math.round(exact / 10) + 1), '§' + sep(exact * 100)],
      ['Estimate: ' + K(Math.round(a / 10) * 10 + ' × ' + Math.round(c / 10) * 10 + ' = ' + sep(est)), 'The exact answer must be close to ' + sep(est) + '.', 'Only ' + b(sep(exact)) + ' is the right size.'], 'Round both numbers to the nearest 10 and multiply.');
  }
  function placePoint(tier, r) {
    var a = r.int(2, 8) * 10 + r.int(1, 9), c = r.int(2, 8) * 10 + r.int(1, 9), digits = a * c, pa = r.int(1, 2), pc = 1, A = d(a, pa), Cc = d(c, pc), exact = d(digits, pa + pc), est = Math.round(Number(A) < 1 ? Number(A) * 10 : Number(A)) / (Number(A) < 1 ? 10 : 1) * Math.round(Number(Cc));
    return mcq(r, 'The digits of ' + K(A + ' × ' + Cc) + ' are ' + digits + '.<br>Use estimation to decide where the decimal point goes.', '§' + exact, ['§' + d(digits, pa + pc - 1), '§' + d(digits, pa + pc + 1), '§' + d(digits, pa + pc - 2)].filter(function (x) { return x !== '§' + exact; }),
      ['Estimate with rounded numbers: ' + A + ' × ' + Cc + ' ≈ ' + K(Math.round(Number(A) * (Number(A) < 1 ? 10 : 1)) / (Number(A) < 1 ? 10 : 1) + ' × ' + Math.round(Number(Cc)) + ' = ' + Math.round(est * 100) / 100), 'The answer must be near ' + Math.round(est * 100) / 100 + '.', b(exact)], 'Round each number and multiply to see roughly how big the answer is.');
  }
  /* ---------- problem solving ---------- */
  function shopping(tier, r) {
    var items = [[r.int(2, 6), r.int(2, 9) * 100 - r.pick([1, 5, 10])], [r.int(2, 5), r.int(1, 4) * 100 - r.pick([1, 5, 21])], [1, r.int(5, 15) * 100 + r.pick([5, 10, 15])]];
    var est = items.reduce(function (s, it2) { return s + it2[0] * Math.round(it2[1] / 100); }, 0);
    return { text: 'Estimate the total cost of ' + items[0][0] + ' books at £' + fx(items[0][1], 2) + ' each, ' + items[1][0] + ' pens at £' + fx(items[1][1], 2) + ' each and a bag at £' + fx(items[2][1], 2) + ', by rounding each price to the nearest pound.', kind: 'number', prefix: '£', answer: est,
      steps: ['Round the prices: £' + fx(items[0][1], 2) + ' ≈ £' + Math.round(items[0][1] / 100) + ', £' + fx(items[1][1], 2) + ' ≈ £' + Math.round(items[1][1] / 100) + ', £' + fx(items[2][1], 2) + ' ≈ £' + Math.round(items[2][1] / 100) + '.', K(items[0][0] + ' × ' + Math.round(items[0][1] / 100) + ' + ' + items[1][0] + ' × ' + Math.round(items[1][1] / 100) + ' + ' + Math.round(items[2][1] / 100)), b(est) + ' pounds'], hint: function () { return 'Round each price to the nearest pound before multiplying.'; } };
  }
  function petrol(tier, r) {
    var mpl = r.pick([12, 15, 18, 20]), dist = r.int(2, 9) * 100, price = r.pick([140, 150, 160, 200]) , A = dist + r.pick([-12, -7, 8, 13]), Bm = mpl * 10 + r.pick([-3, 2, 3, -2]), P = price + r.pick([-3, -1, 2, 4]);
    var mplR = Number(String(Math.round(Bm / 10)).length > 1 ? Math.round(Bm / 100) * 10 : Math.round(Bm / 10)), litres = dist / mplR, pr = Math.round(P / (P >= 150 ? 100 : 100)) , cost = litres * (P >= 150 ? 2 : 1);
    return { text: 'A car travels about ' + d(Bm, 1) + ' km on each litre of fuel. Fuel costs £' + fx(P, 2) + ' per litre.<br>By rounding each number to 1 significant figure, estimate the cost of fuel for a journey of ' + A + ' km.', kind: 'number', prefix: '£', answer: Math.round(litres * pr * 100) / 100,
      steps: ['Round: ' + A + ' ≈ ' + dist + ' km, ' + d(Bm, 1) + ' ≈ ' + mplR + ' km per litre, £' + fx(P, 2) + ' ≈ £' + pr + '.', 'Litres needed: ' + K(dist + ' ÷ ' + mplR + ' = ' + Math.round(litres * 100) / 100), 'Cost: ' + K(Math.round(litres * 100) / 100 + ' × ' + pr + ' = ' + b(Math.round(litres * pr * 100) / 100)) + ' pounds'], hint: function () { return 'Estimate the litres first (distance ÷ km per litre), then multiply by the price.'; } };
  }
  function squareRoot(tier, r) {
    var n = r.int(3, 14), val = n * n + r.int(1, 2 * n), lower = val - n * n < (n + 1) * (n + 1) - val;
    return { text: 'Without a calculator, between which two consecutive whole numbers does √' + val + ' lie?<br>Give the ' + b('smaller') + ' of the two.', kind: 'number', answer: n,
      steps: ['Find the square numbers either side of ' + val + ': ' + K(n + '² = ' + n * n) + ' and ' + K((n + 1) + '² = ' + (n + 1) * (n + 1)) + '.', val + ' is between ' + n * n + ' and ' + (n + 1) * (n + 1) + ', so √' + val + ' is between ' + n + ' and ' + (n + 1) + ' (closer to ' + (lower ? n : n + 1) + ').', 'The smaller whole number is ' + b(n) + '.'], hint: function () { return 'Which square numbers is ' + val + ' between?'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Estimate by rounding to 1 s.f.', gens: [product, quotient, fractionCalc] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Is the answer sensible?', gens: [overUnder, sensible, placePoint] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Estimates in context', gens: [shopping, petrol, squareRoot] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
