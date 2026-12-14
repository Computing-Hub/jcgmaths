/* Question generators for 13.2 Percentage calculations. */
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
  function multiplier(tier, r) {
    var p = tier === 'H' ? r.int(1, 99) : r.int(2, 19) * 5, amt = tier === 'H' ? r.int(11, 99) * 10 : r.int(2, 30) * 20, ans = p * amt;      // hundredths
    return { text: 'Work out ' + p + '% of ' + money(amt * 100) + '.', kind: 'number', prefix: '£', calc: tier === 'H', answer: num(ans, 2),
      steps: [p + '% as a decimal is ' + d(p, 2) + '.', K(d(p, 2) + ' × ' + amt + ' = ' + d(ans, 2)), b('£' + (ans % 100 === 0 ? ans / 100 : (ans / 100).toFixed(2)))].map(function (s, i) { return i === 2 ? b(d(ans, 2)) + ', so the answer is £' + (ans / 100).toFixed(2) + '.' : s; }), hint: function () { return 'Multiply by the decimal ' + d(p, 2) + '.'; } };
  }
  function asPercent(tier, r) {
    var total = r.pick(tier === 'H' ? [40, 80, 125, 160, 250, 400] : [20, 25, 40, 50, 200]), pct = tier === 'H' ? r.int(3, 39) * 2.5 : r.int(2, 19) * 5, part = pct * total / 100;
    if (part % 1 !== 0) return asPercent(tier, r);
    return { text: 'Write ' + part + ' as a percentage of ' + total + '.', kind: 'number', unit: '%', answer: pct,
      steps: ['Write as a fraction: ' + fr(part, total), 'Multiply by 100: ' + K(part + ' ÷ ' + total + ' × 100'), b(pct) + '%'], hint: function () { return 'Divide the first number by the second, then multiply by 100.'; } };
  }
  function increase(tier, r) {
    var p = r.pick(tier === 'H' ? [4, 8, 12, 15, 35, 17.5, 22, 2.5] : [10, 20, 25, 5, 15, 30, 50]), amt = r.int(2, 40) * 20, up = r.bool(), change = Math.round(p * amt * 10) / 1000, ans = up ? amt + change : amt - change;
    if (change * 100 % 1 !== 0) return increase(tier, r);
    var mult = up ? 100 + p : 100 - p;
    return { text: (up ? 'Increase ' : 'Decrease ') + amt + ' by ' + p + '%.', kind: 'number', answer: ans,
      steps: tier === 'H' ? ['The new amount is ' + K('100% ' + (up ? '+ ' : '− ') + p + '% = ' + mult + '%') + ' of the original, so the multiplier is ' + mult / 100 + '.', K(amt + ' × ' + mult / 100 + ' = ' + b(ans))] : [p + '% of ' + amt + ' is ' + change + '.', (up ? 'Add it on: ' : 'Take it off: ') + K(amt + (up ? ' + ' : ' − ') + change + ' = ' + b(ans))], hint: function (given) { return Math.abs(given - change) < 1e-9 ? 'That is ' + p + '% of the amount. Now ' + (up ? 'add it to' : 'subtract it from') + ' ' + amt + '.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function whichMultiplier(tier, r) {
    var p = r.pick([3, 5, 7, 12, 15, 20, 35, 60]), up = r.bool(), right = (up ? 100 + p : 100 - p) / 100;
    return mcq(r, 'Which multiplier ' + (up ? 'increases' : 'decreases') + ' an amount by ' + p + '%?', '§' + right, ['§' + (up ? 100 - p : 100 + p) / 100, '§' + p / 100, '§' + p],
      ['Start from 100% and ' + (up ? 'add' : 'subtract') + ' ' + p + '%: ' + K('100 ' + (up ? '+ ' : '− ') + p + ' = ' + (up ? 100 + p : 100 - p)) + '%', 'Divide by 100 to write it as a decimal.', 'The multiplier is ' + b(right) + '.'], 'The new amount is what percentage of the original?');
  }
  function notBack(tier, r) {
    var p = r.pick([10, 20, 25, 50]), amt = 100 * r.int(1, 8), upv = amt * (100 + p) / 100, down = upv * (100 - p) / 100;
    return { text: 'A price of £' + amt + ' is increased by ' + p + '%. The new price is then decreased by ' + p + '%.<br>What is the final price?', kind: 'number', prefix: '£', answer: down,
      steps: ['Increase: ' + p + '% of ' + amt + ' is ' + amt * p / 100 + ', so the price becomes £' + upv + '.', 'Decrease: the ' + p + '% is now taken from £' + upv + ', not from £' + amt + '. ' + p + '% of ' + upv + ' is ' + upv * p / 100 + '.', K(upv + ' − ' + upv * p / 100 + ' = ' + b(down)) + '. The price does not return to £' + amt + ', because the second percentage is of a bigger amount.'], hint: function (given) { return given === amt ? 'The decrease is ' + p + '% of the new, higher price, so it is more than the increase was.' : null; } };
  }
  function vat(tier, r) {
    var price = r.int(2, 30) * 10, p = r.pick([20, 5]), tax = price * p / 100;
    return mcq(r, 'A shop adds ' + p + '% tax to a price of £' + price + '. ' + r.pick(Q.NAMES) + ' works out ' + K(price + ' × ' + (p === 20 ? '0.2' : '0.05') + ' = ' + tax) + '.<br>What does this answer tell her?', '§The amount of tax, £' + tax, ['§The total price including tax', '§The price before tax', '§The percentage of tax'],
      ['Multiplying by ' + p / 100 + ' finds ' + p + '% of the price.', 'That is only the tax that is added. The total is ' + K(price + ' + ' + tax + ' = ' + (price + tax)) + '.', b('The amount of tax, £' + tax) + '. To get the total in one step, multiply by ' + (1 + p / 100) + ' instead.'], 'Multiplying by ' + p / 100 + ' gives ' + p + '% of the amount.');
  }
  /* ---------- problem solving ---------- */
  function sale(tier, r) {
    var price = r.int(3, 40) * (tier === 'H' ? 4 : 10), p = r.pick(tier === 'H' ? [15, 35, 12.5, 45, 5] : [10, 20, 25, 30, 50]), off = Math.round(price * p * 10) / 1000, pay = price - off;
    if (off * 100 % 1 !== 0) return sale(tier, r);
    return { text: 'A coat costs £' + price + '. In a sale, the price is reduced by ' + p + '%.<br>What is the sale price?', kind: 'number', prefix: '£', answer: pay,
      steps: ['Reduction: ' + p + '% of ' + price + ' = ' + K(p / 100 + ' × ' + price + ' = ' + off), 'Sale price: ' + K(price + ' − ' + off + ' = ' + pay), b('£' + pay.toFixed(2)) + (pay % 1 === 0 ? ' (£' + pay + ')' : '')].map(function (s, i) { return i === 2 ? b(pay) + ', so the sale price is £' + pay.toFixed(2) + '.' : s; }), hint: function (given) { return Math.abs(given - off) < 1e-9 ? 'That is the reduction. Subtract it from the original price.' : null; } };
  }
  function interest(tier, r) {
    var P = r.int(2, 40) * 100, rate = r.pick(tier === 'H' ? [1.5, 2.5, 3.5, 4.5] : [2, 3, 4, 5]), yrs = r.int(2, 5), intr = P * rate * yrs / 100;
    return { text: '£' + P + ' is invested at ' + rate + '% simple interest per year.<br>How much interest is earned in ' + yrs + ' years?', kind: 'number', prefix: '£', answer: intr,
      steps: ['Interest for one year: ' + K(rate + '% of ' + P + ' = ' + P * rate / 100), 'Simple interest is the same every year: ' + K(P * rate / 100 + ' × ' + yrs + ' = ' + b(intr)), 'The interest is £' + intr.toFixed(2) + '.'].map(function (s, i, arr) { return i === 1 ? 'Simple interest is the same every year: ' + K(P * rate / 100 + ' × ' + yrs + ' = ' + intr) : i === 2 ? 'The interest is ' + b(intr) + ' pounds, £' + intr.toFixed(2) + '.' : s; }), hint: function (given) { return Math.abs(given - P * rate / 100) < 1e-9 ? 'That is the interest for one year.' : null; } };
  }
  function deposit(tier, r) {
    var price = r.int(8, 60) * 50, p = r.pick([10, 20, 25, 15]), months = r.pick([6, 10, 12, 20]), dep = price * p / 100, rest2 = price - dep, each = rest2 / months;
    if (each * 100 % 1 !== 0 || each % 1 !== 0 && tier !== 'H') return deposit(tier, r);
    return { text: 'A sofa costs £' + price + '. A customer pays a ' + p + '% deposit and then pays the rest in ' + months + ' equal monthly payments.<br>How much is each monthly payment?', kind: 'number', prefix: '£', answer: each,
      steps: ['Deposit: ' + K(p + '% of ' + price + ' = ' + dep), 'Left to pay: ' + K(price + ' − ' + dep + ' = ' + rest2), 'Each month: ' + K(rest2 + ' ÷ ' + months + ' = ' + b(each))], hint: function (given) { return Math.abs(given - price / months) < 1e-9 ? 'Take off the deposit before sharing into monthly payments.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Find, express, increase, decrease', gens: [multiplier, asPercent, increase] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Multipliers and meaning', gens: [whichMultiplier, notBack, vat] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Sales, interest, deposits', gens: [sale, interest, deposit] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
