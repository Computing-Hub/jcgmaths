/* Question generators for 26.1 Expressing numbers in standard form. */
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
  /* ---------- fluency ---------- */
  function findN(tier, r) {
    var a = mantissa(r, r.int(0, 2)), e = tier === 'H' ? r.nz(-7, 9) : r.int(2, 8), ord = grouped(ordinary(a, e));
    return { text: 'In standard form, ' + ord + ' is written ' + K(mant(a) + ' × ' + pw(10, I('n'))) + '.<br>What is the value of ' + I('n') + '?', kind: 'number', answer: e,
      steps: ['Count how many places the digits move to turn ' + mant(a) + ' into ' + ord + '.', e > 0 ? 'The number is bigger than ' + mant(a) + ': the digits move ' + e + ' place' + (e > 1 ? 's' : '') + ' to the left, which is multiplying by 10 that many times.' : 'The number is smaller than ' + mant(a) + ': the digits move ' + (-e) + ' place' + (e < -1 ? 's' : '') + ' to the right, which is dividing by 10 that many times, so the index is negative.', I('n') + ' = ' + b(f(e))], hint: function (given) { return given === -e ? (e > 0 ? 'A large number has a positive index.' : 'A number smaller than 1 has a negative index.') : 'Count the places between the first digit and where the decimal point is now.'; } };
  }
  function toOrdinary(tier, r) {
    var a = mantissa(r, r.int(0, 2)), e = tier === 'H' ? r.nz(-5, 7) : r.int(1, 6), ord = ordinary(a, e);
    return { text: 'Write ' + K(sf(a, e)) + ' as an ordinary number.', kind: 'number', decimal: e < 0, answer: Number(ord),
      steps: [K(pw(10, e)) + ' is ' + (e > 0 ? grouped(ordinary(100, e)) : ordinary(100, e)) + ', so ' + (e > 0 ? 'multiply ' + mant(a) + ' by ' + grouped(ordinary(100, e)) : 'divide ' + mant(a) + ' by ' + grouped(ordinary(100, -e))) + '.', 'The digits move ' + Math.abs(e) + ' place' + (Math.abs(e) > 1 ? 's' : '') + ' to the ' + (e > 0 ? 'left' : 'right') + '.', b(ord) + (Number(ord) >= 10000 ? ' (' + grouped(ord) + ')' : '')], hint: function () { return (e > 0 ? 'Multiply' : 'Divide') + ' by 10, ' + Math.abs(e) + ' time' + (Math.abs(e) > 1 ? 's' : '') + '.'; } };
  }
  function findA(tier, r) {
    var a = mantissa(r, r.int(1, 2)), e = tier === 'H' ? r.nz(-6, 8) : r.int(2, 7), ord = grouped(ordinary(a, e));
    return { text: 'In standard form, ' + ord + ' is written ' + K(I('a') + ' × ' + pw(10, e)) + '.<br>What is the value of ' + I('a') + '?', kind: 'number', decimal: true, answer: a / 100,
      steps: ['In standard form the first number must be at least 1 and less than 10.', 'Take the digits of ' + ord + ' and put the decimal point after the first non-zero digit.', I('a') + ' = ' + b(mant(a))], hint: function (given) { return 'The number in front must be between 1 and 10: one non-zero digit before the decimal point.'; } };
  }
  /* ---------- reasoning ---------- */
  function isStandard(tier, r) {
    var a = mantissa(r, 1), e = r.int(2, 6), right = sf(a, e), wrongs = [mant(a * 10) + ' × ' + pw(10, e - 1), mant(a / 10) + ' × ' + pw(10, e + 1), mant(a) + ' × ' + pw(100, e)];
    return mcq(r, 'Which of these numbers is written correctly in standard form?', '§' + right, wrongs.map(function (w) { return '§' + w; }),
      ['Standard form is ' + FORM + ', where ' + I('a') + ' is at least 1 and less than 10, and the power is of 10.', mant(a * 10) + ' is too big, ' + mant(a / 10) + ' is less than 1, and ' + pw(100, e) + ' is not a power of 10.', b(right)], 'Check the first number is between 1 and 10 and that it is multiplied by a power of 10.');
  }
  function fix(tier, r) {
    var a = r.int(11, 99), e = r.int(2, 7), tooBig = r.bool();
    // a/10 is the true mantissa (e.g. 4.7). Shown as 47 × 10^(e−1) or 0.47 × 10^(e+1)
    return { text: (tooBig ? a : mant(a)) + ' × ' + pw(10, tooBig ? e - 1 : e + 1) + ' is not in standard form. Written correctly it is ' + K(mant(a * 10) + ' × ' + pw(10, I('n'))) + '.<br>What is the value of ' + I('n') + '?', kind: 'number', answer: e,
      steps: [tooBig ? a + ' is too big. ' + K(a + ' = ' + mant(a * 10) + ' × 10') : mant(a) + ' is too small. ' + K(mant(a) + ' = ' + mant(a * 10) + ' ÷ 10 = ' + mant(a * 10) + ' × ' + pw(10, -1)), tooBig ? 'So the number is ' + K(mant(a * 10) + ' × 10 × ' + pw(10, e - 1)) + '. Add the indices: ' + K('1 + ' + (e - 1)) : 'So the number is ' + K(mant(a * 10) + ' × ' + pw(10, -1) + ' × ' + pw(10, e + 1)) + '. Add the indices: ' + K('−1 + ' + (e + 1)), I('n') + ' = ' + b(e)], hint: function () { return tooBig ? 'Making the first number 10 times smaller means the power of 10 must go up by 1.' : 'Making the first number 10 times bigger means the power of 10 must go down by 1.'; } };
  }
  function largest(tier, r) {
    var items = [], used = {}; while (items.length < 4) { var a = mantissa(r, 1), e = tier === 'H' ? r.int(-4, 6) : r.int(2, 7), key = a + ':' + e; if (!used[key]) { used[key] = 1; items.push([a, e]); } }
    var big = r.bool(), cmp = function (p, q) { return p[1] !== q[1] ? p[1] - q[1] : p[0] - q[0]; }, sorted = items.slice().sort(cmp), target = big ? sorted[3] : sorted[0];
    return mcq(r, 'Which of these numbers is the ' + b(big ? 'largest' : 'smallest') + '?', '§' + sf(target[0], target[1]), items.filter(function (it2) { return it2 !== target; }).map(function (it2) { return '§' + sf(it2[0], it2[1]); }),
      ['Compare the powers of 10 first: a higher power means a bigger number, whatever is in front.', 'Only if two powers are equal do you compare the numbers in front.', 'In order of size: ' + sorted.map(function (it2) { return sf(it2[0], it2[1]); }).join(', ') + '. The ' + (big ? 'largest' : 'smallest') + ' is ' + b(sf(target[0], target[1])) + '.'], 'Look at the powers of 10 before the numbers in front.');
  }
  /* ---------- problem solving ---------- */
  function context(tier, r) {
    var t = r.pick([['The distance from the Earth to the Sun is about 150 000 000 km.', 150, 8], ['Light travels about 300 000 km in one second.', 300, 5], ['The population of the UK is about 67 000 000.', 670, 7], ['A red blood cell is about 0.000 007 m across.', 700, -6], ['The Earth is about 4 500 000 000 years old.', 450, 9], ['A sheet of paper is about 0.0001 m thick.', 100, -4], ['Mount Everest is about 8800 m high.', 880, 3]].filter(function (x) { return tier === 'H' || x[2] > 0; }));
    return { text: t[0] + '<br>In standard form this is ' + K(mant(t[1]) + ' × ' + pw(10, I('n'))) + '. What is ' + I('n') + '?', kind: 'number', answer: t[2],
      steps: ['The first number must be ' + mant(t[1]) + ', between 1 and 10.', 'Count the places the digits have moved: ' + Math.abs(t[2]) + (t[2] > 0 ? ' to the left (a large number, so a positive index).' : ' to the right (a small number, so a negative index).'), I('n') + ' = ' + b(f(t[2]))], hint: function () { return 'Count from just after the first non-zero digit to the decimal point.'; } };
  }
  function digits(tier, r) {
    var a = mantissa(r, r.int(0, 1)), e = r.int(3, 9);
    return { text: 'When ' + K(sf(a, e)) + ' is written as an ordinary number, how many digits does it have?', kind: 'number', answer: e + 1,
      steps: [K(pw(10, e)) + ' is a 1 followed by ' + e + ' zeros, so it has ' + (e + 1) + ' digits.', 'Multiplying by ' + mant(a) + ' (a number between 1 and 10) changes the digits but not how many there are before the decimal point.', b(e + 1) + ' digits: ' + grouped(ordinary(a, e))], hint: function (given) { return given === e ? 'A 1 followed by ' + e + ' zeros has one more digit than that.' : null; } };
  }
  function convertUnits(tier, r) {
    var a = mantissa(r, 1), e = r.int(1, 4), t = r.pick([['km', 'm', 3], ['m', 'cm', 2], ['kg', 'g', 3], ['tonnes', 'kg', 3]]);
    return { text: 'A distance or mass is ' + K(sf(a, e)) + ' ' + t[0] + '. In ' + t[1] + ' this is ' + K(mant(a) + ' × ' + pw(10, I('n'))) + ' ' + t[1] + '.<br>What is ' + I('n') + '?', kind: 'number', answer: e + t[2],
      steps: ['There are ' + K(pw(10, t[2]) + ' = ' + Math.pow(10, t[2])) + ' ' + t[1] + ' in each ' + t[0].replace(/s$/, '') + ', so multiply by ' + K(pw(10, t[2])) + '.', K(pw(10, e) + ' × ' + pw(10, t[2]) + ' = ' + pw(10, e + t[2])) + ' (add the indices).', I('n') + ' = ' + b(e + t[2])], hint: function () { return 'Multiply by the conversion factor, written as a power of 10, and add the indices.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'To and from standard form', gens: [findN, toOrdinary, findA] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Is it standard form? Which is bigger?', gens: [isStandard, fix, largest] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Very large and very small', gens: [context, digits, convertUnits] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
