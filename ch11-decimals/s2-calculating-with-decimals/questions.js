/* Question generators for 11.2 Calculating with decimals. */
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
  /* ---------- fluency ---------- */
  function addSub(tier, r) {
    var a = r.int(101, 989), Cc = r.int(11, 99) * 10 + (tier === 'H' ? r.int(1, 9) : 0), add = r.bool();
    var A = a * 10, res = add ? A + Cc : A - Cc;
    if (res <= 0) return addSub(tier, r);
    return { text: 'Work out ' + K(d(A, 3) + (add ? ' + ' : ' − ') + d(Cc, 3)), kind: 'number', decimal: true, answer: num(res, 3),
      steps: ['Line up the decimal points. Fill empty columns with zeros: ' + K((A / 1000).toFixed(3) + (add ? ' + ' : ' − ') + (Cc / 1000).toFixed(3)), 'Work column by column from the right, exactly as with whole numbers.', b(d(res, 3))], hint: function () { return 'Write the numbers one above the other with the decimal points lined up.'; } };
  }
  function multiply(tier, r) {
    var a = r.int(2, tier === 'H' ? 99 : 9), pa = tier === 'H' ? r.int(1, 2) : 1, c = r.int(2, 9), pc = r.int(1, tier === 'H' ? 2 : 1);
    if (a % 10 === 0) a += 1;
    var prod = a * c, places = pa + pc;
    return { text: 'Work out ' + K(d(a, pa) + ' × ' + d(c, pc)), kind: 'number', decimal: true, answer: num(prod, places),
      steps: ['Ignore the decimal points and multiply the whole numbers: ' + K(a + ' × ' + c + ' = ' + prod), 'Count the decimal places in the question: ' + pa + ' + ' + pc + ' = ' + places + '. The answer needs ' + places + ' decimal places.', b(d(prod, places))], hint: function (given) { return Math.abs(given - num(prod, places - 1)) < 1e-9 || Math.abs(given - num(prod, places + 1)) < 1e-9 ? 'The digits are right. Count the decimal places in both numbers.' : null; } };
  }
  function divide(tier, r) {
    var q = r.int(2, tier === 'H' ? 60 : 12), dv = r.int(2, 9), pd = r.int(1, tier === 'H' ? 2 : 1), qp = tier === 'H' && r.bool() ? 1 : 0;
    var top = q * dv;    // (q/10^qp) × (dv/10^pd) = top / 10^(qp+pd)
    return { text: 'Work out ' + K(d(top, qp + pd) + ' ÷ ' + d(dv, pd)), kind: 'number', decimal: true, answer: num(q, qp),
      steps: ['Make the divisor a whole number: multiply both numbers by ' + Math.pow(10, pd) + '. ' + K(d(top, qp + pd) + ' ÷ ' + d(dv, pd) + ' = ' + d(top, qp) + ' ÷ ' + dv), K(d(top, qp) + ' ÷ ' + dv + ' = ' + b(d(q, qp))), 'Dividing by a number less than 1 makes the answer bigger than the number you started with.'].slice(0, 2).concat([b(d(q, qp)) + '. Dividing by a number less than 1 gives an answer bigger than the starting number.']), hint: function () { return 'Multiply both numbers by ' + Math.pow(10, pd) + ' so that you are dividing by a whole number.'; } };
  }
  /* ---------- reasoning ---------- */
  function useFact(tier, r) {
    var a = r.int(12, 49), c = r.int(12, 49), prod = a * c, pa = r.int(1, 2), pc = r.int(0, 2); if (pa + pc === 0) pc = 1;
    return { text: 'You are told that ' + K(a + ' × ' + c + ' = ' + prod) + '.<br>Use this to work out ' + K(d(a, pa) + ' × ' + d(c, pc)), kind: 'number', decimal: true, answer: num(prod, pa + pc),
      steps: [d(a, pa) + ' is ' + a + ' ÷ ' + Math.pow(10, pa) + (pc ? ', and ' + d(c, pc) + ' is ' + c + ' ÷ ' + Math.pow(10, pc) : '') + '.', 'So the answer is ' + prod + ' ÷ ' + Math.pow(10, pa + pc) + '.', b(d(prod, pa + pc))], hint: function () { return 'The digits will be the same. Decide where the decimal point goes.'; } };
  }
  function biggerSmaller(tier, r) {
    var n = r.int(12, 95), m = r.pick([[2, 1], [5, 1], [8, 1], [25, 2], [9, 1]]), op = r.bool(), dec = d(m[0], m[1]);
    return mcq(r, 'Without calculating, which statement about ' + K(n + (op ? ' × ' : ' ÷ ') + dec) + ' is true?', '§The answer is ' + (op ? 'less' : 'greater') + ' than ' + n, ['§The answer is ' + (op ? 'greater' : 'less') + ' than ' + n, '§The answer is equal to ' + n, '§The answer is negative'],
      [dec + ' is less than 1.', op ? 'Multiplying by a number less than 1 gives only part of the starting number.' : 'Dividing by a number less than 1 asks how many small pieces fit, which is more than the starting number.', 'The answer is ' + b((op ? 'less' : 'greater') + ' than ' + n) + '.'], 'Is ' + dec + ' bigger or smaller than 1?');
  }
  function estimate(tier, r) {
    var a = r.int(2, 9), c = r.int(2, 9), A = a * 10 + r.pick([-2, -1, 1, 2]), Cc = c * 10 + r.pick([-3, -2, -1, 1, 2, 3]), right = a * c;
    return mcq(r, 'Which is the best estimate for ' + K(d(A, 1) + ' × ' + d(Cc, 1)) + '?', '§' + right, ['§' + right * 10, '§' + d(right, 1), '§' + right * 100],
      ['Round each number to one significant figure: ' + d(A, 1) + ' ≈ ' + a + ' and ' + d(Cc, 1) + ' ≈ ' + c + '.', K(a + ' × ' + c + ' = ' + right), 'The best estimate is ' + b(right) + '. An estimate like this is a quick check that the decimal point is in the right place.'], 'Round each number to the nearest whole number first.');
  }
  /* ---------- problem solving ---------- */
  function change(tier, r) {
    var n = r.int(2, 6), price = r.int(8, 39) * 5 + 100, total = n * price, note = total <= 500 ? 500 : total <= 1000 ? 1000 : 2000, item = r.pick(['notebooks', 'sandwiches', 'bus tickets', 'magazines']);
    return { text: n + ' ' + item + ' cost £' + (price / 100).toFixed(2) + ' each.<br>How much change is there from a £' + note / 100 + ' note?', kind: 'number', prefix: '£', answer: num(note - total, 2),
      steps: ['Total cost: ' + K(n + ' × ' + (price / 100).toFixed(2) + ' = ' + (total / 100).toFixed(2)), 'Change: ' + K((note / 100).toFixed(2) + ' − ' + (total / 100).toFixed(2) + ' = ' + ((note - total) / 100).toFixed(2)), b('£' + ((note - total) / 100).toFixed(2))], hint: function (given) { return Math.abs(given - total / 100) < 1e-9 ? 'That is the total cost. Subtract it from £' + note / 100 + '.' : null; } };
  }
  function perKg(tier, r) {
    var kg = r.pick([15, 25, 35, 45, 12, 18, 24]), price = r.int(2, 9) * 20 + (tier === 'H' ? 100 : 0), cost = kg * price / 10;
    if (cost % 1 !== 0) return perKg(tier, r);
    return { text: 'Apples cost £' + (price / 100).toFixed(2) + ' per kilogram.<br>How much do ' + d(kg, 1) + ' kg of apples cost?', kind: 'number', prefix: '£', answer: num(cost, 2),
      steps: ['Multiply the price by the mass: ' + K((price / 100).toFixed(2) + ' × ' + d(kg, 1)), 'Without decimal points: ' + K(price + ' × ' + kg + ' = ' + price * kg) + '. There are 2 + 1 = 3 decimal places in the question.', b('£' + (cost / 100).toFixed(2))], hint: function () { return 'Multiply the cost of one kilogram by the number of kilograms.'; } };
  }
  function howMany(tier, r) {
    var each = r.pick([25, 35, 45, 75, 125, 15]), n = r.int(4, tier === 'H' ? 40 : 16), total = each * n;
    return { text: 'A ribbon ' + d(total, 2) + ' m long is cut into pieces that are each ' + d(each, 2) + ' m long.<br>How many pieces are there?', kind: 'number', answer: n,
      steps: ['Divide the total length by the length of one piece: ' + K(d(total, 2) + ' ÷ ' + d(each, 2)), 'Multiply both by 100 to remove the decimals: ' + K(total + ' ÷ ' + each), b(n) + ' pieces'], hint: function () { return 'How many lots of ' + d(each, 2) + ' fit into ' + d(total, 2) + '?'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Four operations with decimals', gens: [addSub, multiply, divide] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Place the decimal point', gens: [useFact, biggerSmaller, estimate] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Money and measures', gens: [change, perKg, howMany] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
