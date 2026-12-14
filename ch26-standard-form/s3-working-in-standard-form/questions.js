/* Question generators for 26.3 Working in standard form (without a calculator). */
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
  function multiplySimple(tier, r) {
    var a = r.int(2, 4), c = r.int(2, Math.floor(9 / a)), m = tier === 'H' ? r.nz(-5, 7) : r.int(2, 6), n = tier === 'H' ? r.nz(-5, 7) : r.int(2, 6), wantA = r.bool();
    return { text: 'Work out ' + K('(' + sf(a * 100, m) + ') × (' + sf(c * 100, n) + ')') + '. The answer is ' + FORM + '.<br>What is ' + I(wantA ? 'a' : 'n') + '?', kind: 'number', answer: wantA ? a * c : m + n,
      steps: ['Multiply the numbers in front: ' + K(a + ' × ' + c + ' = ' + a * c), 'Add the indices: ' + K(f(m) + ' + ' + (n < 0 ? '(' + f(n) + ')' : n) + ' = ' + f(m + n)), 'The answer is ' + K(sf(a * c * 100, m + n)) + ', so ' + I(wantA ? 'a' : 'n') + ' = ' + b(f(wantA ? a * c : m + n))], hint: function () { return 'Multiply the front numbers and add the powers.'; } };
  }
  function multiplyAdjust(tier, r) {
    var a = r.int(3, 9), c = r.int(Math.ceil(10 / a) + (10 % a === 0 ? 1 : 0), 9), m = tier === 'H' ? r.nz(-5, 7) : r.int(2, 6), n = r.int(2, 6);
    if (a * c < 10 || a * c % 10 === 0 && false) return multiplyAdjust(tier, r);
    return { text: 'Work out ' + K('(' + sf(a * 100, m) + ') × (' + sf(c * 100, n) + ')') + '. Written in standard form, the answer is ' + K(mant(a * c * 10) + ' × ' + pw(10, I('n'))) + '.<br>What is ' + I('n') + '?', kind: 'number', answer: m + n + 1,
      steps: ['Multiply the numbers in front and add the indices: ' + K(a * c + ' × ' + pw(10, m + n)), a * c + ' is not between 1 and 10. Write it as ' + K(mant(a * c * 10) + ' × ' + pw(10, 1)) + '.', K(mant(a * c * 10) + ' × ' + pw(10, 1) + ' × ' + pw(10, m + n) + ' = ' + mant(a * c * 10) + ' × ' + pw(10, m + n + 1)) + ', so ' + I('n') + ' = ' + b(f(m + n + 1))], hint: function (given) { return given === m + n ? a * c + ' is bigger than 10, so the answer is not yet in standard form. Adjust it.' : null; } };
  }
  function divide(tier, r) {
    var c = r.int(2, 4), q2 = r.int(2, Math.floor(9 / c)), a = c * q2, m = r.int(4, 9), n = tier === 'H' ? r.nz(-4, 6) : r.int(1, 3), wantA = r.bool();
    return { text: 'Work out ' + K('(' + sf(a * 100, m) + ') ÷ (' + sf(c * 100, n) + ')') + '. The answer is ' + FORM + '.<br>What is ' + I(wantA ? 'a' : 'n') + '?', kind: 'number', answer: wantA ? q2 : m - n,
      steps: ['Divide the numbers in front: ' + K(a + ' ÷ ' + c + ' = ' + q2), 'Subtract the indices: ' + K(m + ' − ' + (n < 0 ? '(' + f(n) + ')' : n) + ' = ' + f(m - n)), 'The answer is ' + K(sf(q2 * 100, m - n)) + ', so ' + I(wantA ? 'a' : 'n') + ' = ' + b(f(wantA ? q2 : m - n))], hint: function () { return 'Divide the front numbers and subtract the powers.'; } };
  }
  function add(tier, r) {
    var e = r.int(3, 7), a = r.int(11, 49), c = r.int(11, 49), sub = tier === 'H' && r.bool() && a !== c, big = Math.max(a, c), small = Math.min(a, c), res = sub ? big - small : a + c;
    if (res >= 100 || res < 10) return add(tier, r);
    return { text: 'Work out ' + K('(' + sf(sub ? big * 10 : a * 10, e) + ') ' + (sub ? '−' : '+') + ' (' + sf(sub ? small * 10 : c * 10, e) + ')') + '. The answer is ' + K(I('a') + ' × ' + pw(10, e)) + '.<br>What is ' + I('a') + '?', kind: 'number', decimal: true, answer: res / 10,
      steps: ['Both numbers have the same power of 10, so they are like terms: ' + (sub ? 'subtract' : 'add') + ' the numbers in front.', K(mant((sub ? big : a) * 10) + (sub ? ' − ' : ' + ') + mant((sub ? small : c) * 10) + ' = ' + res / 10), 'The answer is ' + K(sf(res * 10, e)) + ', so ' + I('a') + ' = ' + b(res / 10) + '. The power of 10 does not change when adding.'], hint: function () { return 'The powers are the same, so only the front numbers are ' + (sub ? 'subtracted' : 'added') + '.'; } };
  }
  /* ---------- reasoning ---------- */
  function addDifferent(tier, r) {
    var e = r.int(3, 6), a = r.int(2, 8), c = r.int(1, 9), res = a * 10 + c;        // a × 10^e + c × 10^(e−1) = (a + c/10) × 10^e
    return { text: 'Work out ' + K('(' + sf(a * 100, e) + ') + (' + sf(c * 100, e - 1) + ')') + '. The answer is ' + K(I('a') + ' × ' + pw(10, e)) + '.<br>What is ' + I('a') + '?', kind: 'number', decimal: true, answer: res / 10,
      steps: ['The powers are different, so the numbers cannot be added as they stand. Rewrite the smaller one with the same power: ' + K(sf(c * 100, e - 1) + ' = ' + mant(c * 10) + ' × ' + pw(10, e)), 'Now add the numbers in front: ' + K(a + ' + ' + mant(c * 10) + ' = ' + res / 10), I('a') + ' = ' + b(res / 10) + '. (As ordinary numbers: ' + grouped(ordinary(a * 100, e)) + ' + ' + grouped(ordinary(c * 100, e - 1)) + ' = ' + grouped(ordinary(res * 10, e)) + '.)'], hint: function (given) { return given === a + c ? 'The powers of 10 are different. Make them the same before adding.' : null; } };
  }
  function whichMethod(tier, r) {
    var a = r.int(2, 4), c = r.int(2, 4), m = r.int(3, 6), n = r.int(2, 5), name = r.pick(Q.NAMES);
    return mcq(r, name + ' works out ' + K('(' + sf(a * 100, m) + ') × (' + sf(c * 100, n) + ')') + ' and writes ' + K(sf(a * c * 100, m * n)) + '.<br>What is her mistake?', '§She multiplied the indices instead of adding them', ['§She multiplied the front numbers instead of adding them', '§She should have subtracted the indices', '§There is no mistake'],
      ['The numbers in front are multiplied: ' + K(a + ' × ' + c + ' = ' + a * c) + '. That part is right.', 'Powers of 10 being multiplied have their indices added: ' + K(pw(10, m) + ' × ' + pw(10, n) + ' = ' + pw(10, m + n)) + ', not ' + pw(10, m * n) + '.', b('She multiplied the indices instead of adding them') + '. The correct answer is ' + K(sf(a * c * 100, m + n)) + '.'], 'Which law of indices applies when powers of the same base are multiplied?');
  }
  function squaring(tier, r) {
    var a = r.int(2, 3), e = tier === 'H' ? r.nz(-4, 6) : r.int(2, 6), wantA = r.bool();
    return { text: 'Work out ' + K('(' + sf(a * 100, e) + ')<sup>2</sup>') + '. The answer is ' + FORM + '.<br>What is ' + I(wantA ? 'a' : 'n') + '?', kind: 'number', answer: wantA ? a * a : 2 * e,
      steps: ['Squaring means multiplying the number by itself: ' + K('(' + sf(a * 100, e) + ') × (' + sf(a * 100, e) + ')'), 'Front numbers: ' + K(a + ' × ' + a + ' = ' + a * a) + '. Indices: ' + K(f(e) + ' + ' + (e < 0 ? '(' + f(e) + ')' : e) + ' = ' + f(2 * e)), 'The answer is ' + K(sf(a * a * 100, 2 * e)) + ', so ' + I(wantA ? 'a' : 'n') + ' = ' + b(f(wantA ? a * a : 2 * e))], hint: function () { return 'Square the front number and double the index.'; } };
  }
  /* ---------- problem solving ---------- */
  function rectangle(tier, r) {
    var a = r.int(2, 4), c = r.int(2, Math.floor(9 / a)), m = r.int(2, 5), n = r.int(1, 4);
    return { text: 'A rectangular field is ' + K(sf(a * 100, m)) + ' m long and ' + K(sf(c * 100, n)) + ' m wide.<br>Its area is ' + K(a * c + ' × ' + pw(10, I('n'))) + ' m². What is ' + I('n') + '?', kind: 'number', answer: m + n,
      steps: ['Area = length × width: ' + K('(' + sf(a * 100, m) + ') × (' + sf(c * 100, n) + ')'), K(a + ' × ' + c + ' = ' + a * c) + ' and ' + K(pw(10, m) + ' × ' + pw(10, n) + ' = ' + pw(10, m + n)), I('n') + ' = ' + b(m + n)], hint: function () { return 'Multiply the two lengths.'; } };
  }
  function share(tier, r) {
    var q2 = r.int(2, 4), c = r.int(2, Math.floor(9 / q2)), a = q2 * c, m = r.int(6, 9), n = r.int(2, 4);
    return { text: 'A lottery prize of £' + K(sf(a * 100, m)) + ' is shared equally between ' + K(sf(c * 100, n)) + ' winners.<br>Each winner gets £' + K(q2 + ' × ' + pw(10, I('n'))) + '. What is ' + I('n') + '?', kind: 'number', answer: m - n,
      steps: ['Divide the prize by the number of winners: ' + K('(' + sf(a * 100, m) + ') ÷ (' + sf(c * 100, n) + ')'), K(a + ' ÷ ' + c + ' = ' + q2) + ' and ' + K(pw(10, m) + ' ÷ ' + pw(10, n) + ' = ' + pw(10, m - n)), I('n') + ' = ' + b(m - n) + ', so each winner gets £' + grouped(ordinary(q2 * 100, m - n)) + '.'], hint: function () { return 'Divide: front numbers divided, indices subtracted.'; } };
  }
  function total(tier, r) {
    var e = r.int(4, 7), a = r.int(2, 6), c = r.int(2, 6), d2 = r.int(1, 3), res = a * 10 + c + d2 * 10;
    if (res >= 100) return total(tier, r);
    return { text: 'Three towns have populations of ' + K(sf(a * 100, e)) + ', ' + K(sf(c * 100, e - 1)) + ' and ' + K(sf(d2 * 100, e)) + '.<br>The total population is ' + K(I('a') + ' × ' + pw(10, e)) + '. What is ' + I('a') + '?', kind: 'number', decimal: true, answer: res / 10,
      steps: ['Write all three with the same power of 10: ' + K(sf(c * 100, e - 1) + ' = ' + mant(c * 10) + ' × ' + pw(10, e)), 'Add the numbers in front: ' + K(a + ' + ' + mant(c * 10) + ' + ' + d2 + ' = ' + res / 10), I('a') + ' = ' + b(res / 10)], hint: function () { return 'One of the numbers has a different power of 10. Rewrite it first.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Multiply, divide, add', gens: [multiplySimple, multiplyAdjust, divide, add] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Different powers and common slips', gens: [addDifferent, whichMethod, squaring] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Standard form in context', gens: [rectangle, share, total] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
