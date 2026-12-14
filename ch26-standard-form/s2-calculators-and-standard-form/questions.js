/* Question generators for 26.2 Calculators and standard form. Calculator allowed. */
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
  function pw(base, e) { return base + '<sup>' + (typeof e === 'number' ? f(e) : e) + '</sup>'; }       // a power, with a proper minus sign in the index
  function P(n, dd) { var g2 = Q.gcd(Math.abs(n), dd) || 1; return { n: n / g2, d: dd / g2 }; }
  function F(o) { return o.d === 1 ? f(o.n) : (o.n < 0 ? '−' : '') + fr(Math.abs(o.n), o.d); }
  function sep(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  // a × 10^e written as an ordinary number, exactly (a has at most two decimal places and is given as a whole number of hundredths)
  function ordinary(a100, e) { var digits = String(a100), shift = e - 2, s; if (shift >= 0) s = digits + Array(shift + 1).join('0'); else { var pad = Array(Math.max(0, -shift - digits.length + 1) + 1).join('0') + digits; s = pad.slice(0, pad.length + shift) + '.' + pad.slice(pad.length + shift); s = s.replace(/0+$/, '').replace(/\.$/, ''); } return s; }
  function grouped(s) { var p = s.split('.'); return p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (p[1] ? '.' + p[1] : ''); }
  function mant(a100) { return String(a100 / 100); }
  function sf(a100, e) { return mant(a100) + ' × ' + pw(10, e); }
  // a mantissa between 1 and 10 with up to two decimal places, as a whole number of hundredths (never ending in two zeros unless whole)
  function mantissa(r, places) { var v = places === 0 ? r.int(1, 9) * 100 : places === 1 ? r.int(11, 99) * 10 : r.int(101, 999); if (places === 1 && v % 100 === 0) v += 10; if (places === 2 && v % 10 === 0) v += 1; return v; }
  var FORM = K(I('a') + ' × ' + pw(10, I('n')));
  // normalise a product or quotient to standard form: returns [mantissa rounded to 2 d.p., exponent]
  function norm(v) { var e = Math.floor(Math.log(Math.abs(v)) / Math.LN10 + 1e-12), a = v / Math.pow(10, e); if (Math.round(a * 100) / 100 >= 10) { a /= 10; e += 1; } return [Math.round(a * 100) / 100, e]; }
  function pair(tier, r) { return [mantissa(r, 1), tier === 'H' ? r.nz(-6, 9) : r.int(2, 8)]; }
  function val(p) { return p[0] / 100 * Math.pow(10, p[1]); }
  function safe(a) { var x = a * 100 % 1; return Math.abs(x - 0.5) > 0.03 && a < 9.99; }
  /* ---------- fluency ---------- */
  function productN(tier, r) {
    var p = pair(tier, r), q2 = pair(tier, r), res = norm((p[0] / 100) * (q2[0] / 100) * Math.pow(10, 0)), e = p[1] + q2[1] + res[1];
    if (!safe((p[0] / 100) * (q2[0] / 100) / Math.pow(10, res[1]))) return productN(tier, r);
    return { text: 'Use a calculator to work out ' + K('(' + sf(p[0], p[1]) + ') × (' + sf(q2[0], q2[1]) + ')') + '. The answer in standard form is ' + FORM + '.<br>What is ' + I('a') + ', to 2 decimal places?', kind: 'number', calc: true, decimal: true, tol: 0.006, answer: res[0],
      steps: ['Enter each number with the ×10ˣ (or EXP) key, for example ' + mant(p[0]) + ' ×10ˣ ' + f(p[1]) + '.', 'The calculator gives ' + K(res[0].toFixed(2) + '… × ' + pw(10, e)) + (res[1] === 1 ? ' (it has already adjusted the power so the first number is below 10).' : '.'), I('a') + ' = ' + b(res[0]) + ' and ' + I('n') + ' = ' + f(e)], hint: function () { return 'Use the ×10ˣ key to enter each number, and read the first part of the display.'; } };
  }
  function productIndex(tier, r) {
    var p = pair(tier, r), q2 = pair(tier, r), res = norm((p[0] / 100) * (q2[0] / 100)), e = p[1] + q2[1] + res[1];
    return { text: 'Use a calculator to work out ' + K('(' + sf(p[0], p[1]) + ') × (' + sf(q2[0], q2[1]) + ')') + '. The answer in standard form is ' + FORM + '.<br>What is ' + I('n') + '?', kind: 'number', calc: true, answer: e,
      steps: ['The numbers in front: ' + K(mant(p[0]) + ' × ' + mant(q2[0]) + ' = ' + Math.round(p[0] * q2[0]) / 10000) + '. The powers: ' + K(pw(10, p[1]) + ' × ' + pw(10, q2[1]) + ' = ' + pw(10, p[1] + q2[1])) + '.', res[1] === 1 ? Math.round(p[0] * q2[0]) / 10000 + ' is 10 or more, so write it as ' + K(Math.round(p[0] * q2[0]) / 100000 + ' × 10') + ' and increase the power by 1.' : 'The number in front is already between 1 and 10.', I('n') + ' = ' + b(f(e))], hint: function (given) { return res[1] === 1 && given === e - 1 ? 'The numbers in front multiply to more than 10, so the power goes up by 1.' : 'Add the indices, then check the number in front is between 1 and 10.'; } };
  }
  function quotient(tier, r) {
    var p = pair(tier, r), q2 = pair(tier, r), raw = p[0] / q2[0], res = norm(raw), e = p[1] - q2[1] + res[1];
    if (!safe(raw / Math.pow(10, res[1]))) return quotient(tier, r);
    return { text: 'Use a calculator to work out ' + K('(' + sf(p[0], p[1]) + ') ÷ (' + sf(q2[0], q2[1]) + ')') + '. The answer in standard form is ' + FORM + '.<br>What is ' + I('n') + '?', kind: 'number', calc: true, answer: e,
      steps: ['The numbers in front: ' + K(mant(p[0]) + ' ÷ ' + mant(q2[0]) + ' = ' + raw.toFixed(3) + '…') + '. The powers: ' + K(pw(10, p[1]) + ' ÷ ' + pw(10, q2[1]) + ' = ' + pw(10, p[1] - q2[1])) + ' (subtract the indices).', res[1] === -1 ? raw.toFixed(3) + ' is less than 1, so write it as ' + K((raw * 10).toFixed(2) + ' × ' + pw(10, -1)) + ' and decrease the power by 1.' : 'The number in front is already between 1 and 10.', I('n') + ' = ' + b(f(e))], hint: function () { return 'Subtract the indices, then check the number in front is between 1 and 10.'; } };
  }
  /* ---------- reasoning ---------- */
  function display(tier, r) {
    var a = mantissa(r, 1), e = r.int(5, 12), neg = tier === 'H' && r.bool(), ee = neg ? -e : e;
    return mcq(r, 'A calculator display shows ' + b(mant(a) + 'E' + (neg ? '−' : '') + e) + ' (on some calculators, ' + mant(a) + ' ×10<sup>' + f(ee) + '</sup>).<br>What number does this mean?', '§' + sf(a, ee), ['§' + mant(a) + '<sup>' + f(ee) + '</sup>', '§' + mant(a) + ' × ' + f(ee), '§' + sf(a, -ee)],
      ['The E stands for “times ten to the power of”.', 'So the display means ' + mant(a) + ' multiplied by 10 to the power ' + f(ee) + '.', b(K(sf(a, ee))) + '. It does not mean ' + mant(a) + ' to the power ' + f(ee) + '.'], 'E is short for “× 10 to the power”.');
  }
  function howManyTimes(tier, r) {
    var a = r.int(2, 9), k = r.int(2, 4), e1 = r.int(3, 8), d2 = r.int(1, 4), big = [a * k * 100, e1 + d2], small = [a * 100, e1], res = norm(k);
    if (a * k >= 10) return howManyTimes(tier, r);
    return { text: 'How many times bigger is ' + K(sf(big[0], big[1])) + ' than ' + K(sf(small[0], small[1])) + '?', kind: 'number', calc: true, answer: k * Math.pow(10, d2),
      steps: ['“How many times bigger” means divide the larger by the smaller.', K(mant(big[0]) + ' ÷ ' + mant(small[0]) + ' = ' + k) + ' and ' + K(pw(10, big[1]) + ' ÷ ' + pw(10, small[1]) + ' = ' + pw(10, d2)), K(k + ' × ' + pw(10, d2)) + ' = ' + b(k * Math.pow(10, d2))], hint: function () { return 'Divide the bigger number by the smaller one.'; } };
  }
  function sensible(tier, r) {
    var t = r.pick([['the mass of a car in kilograms', '1.2 × ' + pw(10, 3), ['1.2 × ' + pw(10, -3), '1.2 × ' + pw(10, 8), '1.2 × ' + pw(10, 0)]], ['the number of seconds in a day', '8.64 × ' + pw(10, 4), ['8.64 × ' + pw(10, 1), '8.64 × ' + pw(10, 9), '8.64 × ' + pw(10, -4)]], ['the height of a person in metres', '1.7 × ' + pw(10, 0), ['1.7 × ' + pw(10, 3), '1.7 × ' + pw(10, -3), '1.7 × ' + pw(10, 2)]], ['the width of a human hair in metres', '8 × ' + pw(10, -5), ['8 × ' + pw(10, 5), '8 × ' + pw(10, 0), '8 × ' + pw(10, -20)]], ['the population of the world', '8 × ' + pw(10, 9), ['8 × ' + pw(10, 3), '8 × ' + pw(10, 30), '8 × ' + pw(10, -9)]]]);
    return mcq(r, 'Which of these is a sensible value for ' + t[0] + '?', '§' + t[1], t[2].map(function (x) { return '§' + x; }),
      ['Turn each option into an ordinary number in your head, at least roughly.', 'A negative power gives a number smaller than 1. A power of 3 is thousands, 6 is millions, 9 is billions.', b(t[1])], 'Roughly how big should the answer be? Thousands? Millions? Less than 1?');
  }
  /* ---------- problem solving ---------- */
  function lightTime(tier, r) {
    var t = r.pick([['The Sun is ' + sf(150, 8) + ' km from the Earth. Light travels at ' + sf(300, 5) + ' km per second.', 'How many seconds does light from the Sun take to reach the Earth?', 500, 'seconds', '1.5 × ' + pw(10, 8) + ' ÷ (3 × ' + pw(10, 5) + ')'], ['A spacecraft travels at ' + sf(400, 4) + ' km per hour. The Moon is ' + sf(384, 5) + ' km away.', 'How many hours would it take to reach the Moon?', 9.6, 'hours', '3.84 × ' + pw(10, 5) + ' ÷ (4 × ' + pw(10, 4) + ')'], ['A computer carries out ' + sf(250, 9) + ' calculations per second.', 'How many calculations does it carry out in one minute? Give the value of ' + I('n') + ' when the answer is written ' + K('1.5 × ' + pw(10, I('n'))) + '.', 11, '', '2.5 × ' + pw(10, 9) + ' × 60'], ['A country has a population of ' + sf(640, 7) + ' and a land area of ' + sf(250, 5) + ' km².', 'How many people are there per km² on average?', 256, 'people', '6.4 × ' + pw(10, 7) + ' ÷ (2.5 × ' + pw(10, 5) + ')']]);
    return { text: t[0] + '<br>' + t[1], kind: 'number', calc: true, unit: t[3] || undefined, answer: t[2],
      steps: ['Decide on the calculation: ' + K(t[4]), 'Enter the numbers using the ×10ˣ key and brackets where shown.', b(t[2]) + (t[3] ? ' ' + t[3] : '')], hint: function () { return 'Work out whether to multiply or divide, then use the ×10ˣ key.'; } };
  }
  function massOfMany(tier, r) {
    var a = mantissa(r, 1), e = -r.int(2, 6), n = r.int(2, 9), ne = r.int(3, 8), res = norm(a / 100 * n), ans = e + ne + res[1];
    return { text: 'One grain of sand has a mass of ' + K(sf(a, e)) + ' kg. A beach has about ' + K(sf(n * 100, ne)) + ' grains.<br>The total mass is ' + FORM + ' kg. What is ' + I('n') + '?', kind: 'number', calc: true, answer: ans,
      steps: ['Multiply: ' + K('(' + sf(a, e) + ') × (' + sf(n * 100, ne) + ')'), 'Numbers in front: ' + K(mant(a) + ' × ' + n + ' = ' + Math.round(a * n) / 100) + '. Powers: ' + K(pw(10, e) + ' × ' + pw(10, ne) + ' = ' + pw(10, e + ne)), (res[1] === 1 ? Math.round(a * n) / 100 + ' is 10 or more, so the power goes up by 1. ' : '') + I('n') + ' = ' + b(f(ans))], hint: function () { return 'Multiply, then make sure the number in front is between 1 and 10.'; } };
  }
  function average(tier, r) {
    var a = r.int(2, 9), e = r.int(4, 8), c = r.int(2, 9), total = a + c, ans = total / 2;
    return { text: 'Work out the mean of ' + K(sf(a * 100, e)) + ' and ' + K(sf(c * 100, e)) + '. The answer is ' + K(I('a') + ' × ' + pw(10, e)) + '.<br>What is ' + I('a') + '?', kind: 'number', calc: true, decimal: true, answer: ans,
      steps: ['Both numbers have the same power of 10, so add the numbers in front: ' + K(a + ' + ' + c + ' = ' + total) + ', giving ' + K(total + ' × ' + pw(10, e)), 'Divide by 2 for the mean: ' + K(total + ' ÷ 2 = ' + ans), I('a') + ' = ' + b(ans)], hint: function () { return 'Add the two numbers, then divide by 2. The power of 10 stays the same.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Standard form on a calculator', gens: [productN, productIndex, quotient] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Read the display, judge the size', gens: [display, howManyTimes, sensible] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Real very large and very small numbers', gens: [lightTime, massOfMany, average] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
