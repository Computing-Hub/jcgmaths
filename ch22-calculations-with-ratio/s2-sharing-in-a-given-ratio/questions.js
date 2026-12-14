/* Question generators for 22.2 Sharing in a given ratio. */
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
  function share(tier, r) {
    var p = coprime(r, 1, tier === 'H' ? 9 : 6), k = r.int(2, 12) * (tier === 'H' ? 5 : 1), total = (p[0] + p[1]) * k, first = r.bool(), names = r.shuffle(Q.NAMES).slice(0, 2);
    return { text: names[0] + ' and ' + names[1] + ' share £' + total + ' in the ratio ' + K(p[0] + ' : ' + p[1]) + '.<br>How much does ' + b(first ? names[0] : names[1]) + ' get?', kind: 'number', prefix: '£', answer: (first ? p[0] : p[1]) * k,
      steps: ['Total number of parts: ' + K(p[0] + ' + ' + p[1] + ' = ' + (p[0] + p[1])), 'One part: ' + K(total + ' ÷ ' + (p[0] + p[1]) + ' = ' + k), (first ? names[0] : names[1]) + ' gets ' + (first ? p[0] : p[1]) + ' part' + ((first ? p[0] : p[1]) > 1 ? 's' : '') + ': ' + K((first ? p[0] : p[1]) + ' × ' + k + ' = ' + b((first ? p[0] : p[1]) * k)) + ' pounds'], hint: function (given) { return given === (first ? p[1] : p[0]) * k ? 'That is the other person’s share. The order of the names matches the order of the ratio.' : given === total / (first ? p[0] : p[1]) ? 'Divide by the total number of parts, ' + (p[0] + p[1]) + ', not by one of the numbers in the ratio.' : null; } };
  }
  function shareThree(tier, r) {
    var a = r.int(1, 4), c = r.int(1, 5), e = r.int(2, 6), k = r.int(2, 9) * 5, total = (a + c + e) * k, which = r.int(0, 2), parts = [a, c, e];
    if (Q.gcd(Q.gcd(a, c), e) !== 1) return shareThree(tier, r);
    return { text: 'A prize of £' + total + ' is shared between three people in the ratio ' + K(a + ' : ' + c + ' : ' + e) + '.<br>How much is the ' + b(['first', 'second', 'third'][which]) + ' share?', kind: 'number', prefix: '£', answer: parts[which] * k,
      steps: ['Total parts: ' + K(a + ' + ' + c + ' + ' + e + ' = ' + (a + c + e)), 'One part: ' + K(total + ' ÷ ' + (a + c + e) + ' = ' + k), K(parts[which] + ' × ' + k + ' = ' + b(parts[which] * k)) + ' pounds'], hint: function () { return 'Add all three numbers to find the total number of parts.'; } };
  }
  function oneShareGiven(tier, r) {
    var p = coprime(r, 1, 7), k = r.int(2, 12), t = r.pick([['adults', 'children'], ['milk', 'dark chocolates'], ['wins', 'losses']]), wantTotal = r.bool();
    return { text: 'The ratio of ' + t[0] + ' to ' + t[1] + ' is ' + K(p[0] + ' : ' + p[1]) + '. There are ' + p[0] * k + ' ' + t[0].split(' ')[0] + (t[0] === 'milk' ? ' chocolates' : '') + '.<br>How many ' + (wantTotal ? 'are there altogether' : t[1] + ' are there') + '?', kind: 'number', answer: wantTotal ? (p[0] + p[1]) * k : p[1] * k,
      steps: [p[0] + ' part' + (p[0] > 1 ? 's are ' : ' is ') + p[0] * k + ', so one part is ' + K(p[0] * k + ' ÷ ' + p[0] + ' = ' + k) + '.', wantTotal ? 'There are ' + K(p[0] + ' + ' + p[1] + ' = ' + (p[0] + p[1])) + ' parts altogether: ' + K((p[0] + p[1]) + ' × ' + k) : 'The other quantity is ' + p[1] + ' part' + (p[1] > 1 ? 's' : '') + ': ' + K(p[1] + ' × ' + k), b(wantTotal ? (p[0] + p[1]) * k : p[1] * k)], hint: function (given) { return given === p[0] * k / (p[0] + p[1]) ? p[0] * k + ' is one share, not the total. Divide it by ' + p[0] + '.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function difference(tier, r) {
    var p = coprime(r, 1, 8), k = r.int(2, 12), big = Math.max(p[0], p[1]), small = Math.min(p[0], p[1]), names = r.shuffle(Q.NAMES).slice(0, 2);
    return { text: names[0] + ' and ' + names[1] + ' share some money in the ratio ' + K(big + ' : ' + small) + '. ' + names[0] + ' gets £' + (big - small) * k + ' more than ' + names[1] + '.<br>How much money was shared altogether?', kind: 'number', prefix: '£', answer: (big + small) * k,
      steps: ['The difference between the shares is ' + K(big + ' − ' + small + ' = ' + (big - small)) + ' part' + (big - small > 1 ? 's' : '') + ', and that is £' + (big - small) * k + '.', 'One part: ' + K((big - small) * k + ' ÷ ' + (big - small) + ' = ' + k), 'Total: ' + K((big + small) + ' × ' + k + ' = ' + b((big + small) * k)) + ' pounds'], hint: function () { return 'The extra money corresponds to the difference between the two numbers in the ratio.'; } };
  }
  function checkTotal(tier, r) {
    var p = coprime(r, 1, 6), k = r.int(3, 9), total = (p[0] + p[1]) * k, name = r.pick(Q.NAMES);
    return mcq(r, name + ' shares ' + total + ' sweets in the ratio ' + K(p[0] + ' : ' + p[1]) + ' and works out ' + K(total + ' ÷ ' + p[0]) + ' for the first share.<br>What mistake has she made?', '§She should divide by the total number of parts, ' + (p[0] + p[1]), ['§She should divide by ' + p[1], '§She should multiply ' + total + ' by ' + p[0], '§There is no mistake'],
      ['Sharing in the ratio ' + p[0] + ' : ' + p[1] + ' means splitting the sweets into ' + K(p[0] + ' + ' + p[1] + ' = ' + (p[0] + p[1])) + ' equal parts.', 'One part is ' + K(total + ' ÷ ' + (p[0] + p[1]) + ' = ' + k) + ', so the first share is ' + K(p[0] + ' × ' + k + ' = ' + p[0] * k) + '.', b('She should divide by the total number of parts, ' + (p[0] + p[1])) + '.'], 'How many equal parts are the sweets split into?');
  }
  function fractionShare(tier, r) {
    var p = coprime(r, 1, 7), dd = p[0] + p[1], g2 = Q.gcd(p[1], dd);
    return { text: 'Two people share a pizza in the ratio ' + K(p[0] + ' : ' + p[1]) + '.<br>What fraction of the pizza does the second person get?', kind: 'fraction', answer: { n: p[1] / g2, d: dd / g2 },
      steps: ['Total parts: ' + K(p[0] + ' + ' + p[1] + ' = ' + dd), 'The second person gets ' + p[1] + ' of the ' + dd + ' parts.', b(fr(p[1] / g2, dd / g2))], hint: function () { return 'The denominator is the total number of parts.'; } };
  }
  /* ---------- problem solving ---------- */
  function ages(tier, r) {
    var a1 = r.int(5, 12), a2 = a1 + r.int(1, 6), g2 = Q.gcd(a1, a2), k = r.int(2, 9) * 5, total = (a1 + a2) / g2 * k;
    return { text: 'Two children aged ' + a1 + ' and ' + a2 + ' share £' + total + ' in the ratio of their ages.<br>How much does the older child get?', kind: 'number', prefix: '£', answer: a2 / g2 * k,
      steps: ['The ratio of their ages is ' + K(a1 + ' : ' + a2) + (g2 > 1 ? ', which simplifies to ' + K(a1 / g2 + ' : ' + a2 / g2) : '') + '.', 'Total parts: ' + (a1 + a2) / g2 + '. One part: ' + K(total + ' ÷ ' + (a1 + a2) / g2 + ' = ' + k), 'Older child: ' + K(a2 / g2 + ' × ' + k + ' = ' + b(a2 / g2 * k)) + ' pounds'], hint: function () { return 'Use the ages as the ratio.'; } };
  }
  function alloy(tier, r) {
    var p = coprime(r, 1, 9), k = r.int(2, 9) * 10, total = (p[0] + p[1]) * k;
    return { text: 'Brass is made from copper and zinc in the ratio ' + K(p[0] + ' : ' + p[1]) + ' by mass.<br>How much zinc is there in ' + total + ' g of brass?', kind: 'number', unit: 'g', answer: p[1] * k,
      steps: ['Total parts: ' + K(p[0] + ' + ' + p[1] + ' = ' + (p[0] + p[1])), 'One part: ' + K(total + ' ÷ ' + (p[0] + p[1]) + ' = ' + k) + ' g', 'Zinc: ' + K(p[1] + ' × ' + k + ' = ' + b(p[1] * k)) + ' g'], hint: function (given) { return given === p[0] * k ? 'That is the copper. Zinc is the second number in the ratio.' : null; } };
  }
  function angles(tier, r) {
    var t = r.pick([[1, 2, 3], [2, 3, 4], [1, 1, 2], [3, 4, 5], [2, 3, 5], [1, 3, 5], [1, 4, 4], [2, 2, 5]]), s = t[0] + t[1] + t[2], quad = tier === 'H' && r.bool();
    if (quad) { var q4 = r.pick([[1, 2, 3, 4], [2, 3, 3, 4], [1, 2, 2, 4], [3, 4, 5, 6], [1, 3, 5, 9]]), s4 = q4.reduce(function (a, v) { return a + v; }, 0), part = 360 / s4;
      return { text: 'The angles of a quadrilateral are in the ratio ' + K(q4.join(' : ')) + '.<br>What is the size of the largest angle?', kind: 'number', unit: '°', answer: q4[3] * part,
        steps: ['The angles of a quadrilateral add up to 360°. Total parts: ' + K(q4.join(' + ') + ' = ' + s4), 'One part: ' + K('360 ÷ ' + s4 + ' = ' + part) + '°', 'Largest angle: ' + K(q4[3] + ' × ' + part + ' = ' + b(q4[3] * part)) + '°'], hint: function () { return 'The four angles add up to 360°.'; } }; }
    return { text: 'The angles of a triangle are in the ratio ' + K(t.join(' : ')) + '.<br>What is the size of the largest angle?', kind: 'number', unit: '°', answer: t[2] * 180 / s,
      steps: ['The angles of a triangle add up to 180°. Total parts: ' + K(t.join(' + ') + ' = ' + s), 'One part: ' + K('180 ÷ ' + s + ' = ' + 180 / s) + '°', 'Largest angle: ' + K(t[2] + ' × ' + 180 / s + ' = ' + b(t[2] * 180 / s)) + '°'], hint: function () { return 'The three angles add up to 180°.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Share an amount in a ratio', gens: [share, shareThree, oneShareGiven] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Parts, differences and fractions', gens: [difference, checkTotal, fractionShare] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Ratio problems', gens: [ages, alloy, angles] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
