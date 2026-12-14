/* Question generators for 25.2 The laws of indices. */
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
  var ASK = '<br>What is the value of ' + I('n') + '?';
  function base(r) { return r.pick([2, 3, 5, 7, 'a', 'x']); }
  function B(bs) { return typeof bs === 'string' ? I(bs) : bs; }
  /* ---------- fluency ---------- */
  function multiply(tier, r) {
    var bs = base(r), m = r.int(2, 9), n = tier === 'H' ? r.nz(-6, 9) : r.int(2, 9);
    return { text: K(pw(B(bs), m) + ' × ' + pw(B(bs), n) + ' = ' + pw(B(bs), I('n'))) + ASK, kind: 'number', answer: m + n,
      steps: ['When multiplying powers of the same base, add the indices.', K(f(m) + ' + ' + (n < 0 ? '(' + f(n) + ')' : n) + ' = ' + f(m + n)), I('n') + ' = ' + b(f(m + n)) + ', so the answer is ' + K(pw(B(bs), m + n)) + '.'], hint: function (given) { return given === m * n ? 'Add the indices when multiplying. (You multiply them for a power of a power.)' : null; } };
  }
  function divide(tier, r) {
    var bs = base(r), n = r.int(2, 6), m = tier === 'H' ? r.int(1, 9) : n + r.int(1, 6);
    return { text: K(pw(B(bs), m) + ' ÷ ' + pw(B(bs), n) + ' = ' + pw(B(bs), I('n'))) + ASK, kind: 'number', answer: m - n,
      steps: ['When dividing powers of the same base, subtract the indices.', K(m + ' − ' + n + ' = ' + f(m - n)), I('n') + ' = ' + b(f(m - n)) + (m - n === 0 ? '. Anything divided by itself is 1, which is why a power of 0 equals 1.' : m - n < 0 ? '. A negative index means the answer is a fraction, 1 over ' + pw(B(bs), n - m) + '.' : '.')], hint: function (given) { return given === m / n ? 'Subtract the indices. Do not divide them.' : null; } };
  }
  function powerOfPower(tier, r) {
    var bs = base(r), m = r.int(2, 6), n = r.int(2, 5);
    return { text: K('(' + pw(B(bs), m) + ')<sup>' + n + '</sup> = ' + pw(B(bs), I('n'))) + ASK, kind: 'number', answer: m * n,
      steps: ['A power of a power: multiply the indices.', 'It is ' + n + ' lots of ' + K(pw(B(bs), m)) + ' multiplied together, which is ' + K(Array(n + 1).join(m + ' + ').slice(0, -3) + ' = ' + m * n) + ' factors of ' + B(bs) + '.', I('n') + ' = ' + b(m * n)], hint: function (given) { return given === m + n ? 'For a power of a power, multiply the indices.' : null; } };
  }
  function coefficients(tier, r) {
    var a = r.int(2, 6), c = r.int(2, 6), m = r.int(2, 6), n = r.int(2, 6), x = I('x'), div = tier === 'H' && r.bool();
    if (div) { var k = r.int(2, 5), hi = n + r.int(1, 4);
      return mcq(r, 'Simplify ' + K(a * k + pw(x, hi) + ' ÷ ' + k + pw(x, n)), '§' + a + pw(x, hi - n), ['§' + a + pw(x, hi + n), '§' + a * k + pw(x, hi - n), '§' + (a * k - k) + pw(x, hi - n)].filter(function (o, i, arr) { return arr.indexOf(o) === i && o !== '§' + a + pw(x, hi - n); }),
        ['Divide the numbers: ' + K(a * k + ' ÷ ' + k + ' = ' + a), 'Subtract the indices: ' + K(hi + ' − ' + n + ' = ' + (hi - n)), b(K(a + pw(x, hi - n)))], 'Deal with the numbers and the powers of x separately.'); }
    return mcq(r, 'Simplify ' + K(a + pw(x, m) + ' × ' + c + pw(x, n)), '§' + a * c + pw(x, m + n), ['§' + (a + c) + pw(x, m + n), '§' + a * c + pw(x, m * n), '§' + (a + c) + pw(x, m * n), '§' + a * c + pw(x, m + n + 1), '§' + (a * c + 1) + pw(x, m + n)].filter(function (o, i, arr) { return arr.indexOf(o) === i && o !== '§' + a * c + pw(x, m + n); }).slice(0, 3),
      ['Multiply the numbers: ' + K(a + ' × ' + c + ' = ' + a * c), 'Add the indices: ' + K(m + ' + ' + n + ' = ' + (m + n)), b(K(a * c + pw(x, m + n)))], 'The numbers are multiplied. The indices are added.');
  }
  /* ---------- reasoning ---------- */
  function differentBases(tier, r) {
    var m = r.int(2, 5), n = r.int(2, 5);
    return mcq(r, 'Can ' + K(pw(2, m) + ' × ' + pw(3, n)) + ' be written as a single power by adding the indices?', '§No, the bases are different', ['§Yes, it is ' + pw(6, m + n), '§Yes, it is ' + pw(5, m + n), '§Yes, it is ' + pw(6, m * n)],
      ['The law “add the indices” only works when the same number is being multiplied each time.', K(pw(2, m)) + ' is a product of 2s and ' + K(pw(3, n)) + ' is a product of 3s. They cannot be merged into one row of identical factors.', b('No, the bases are different') + '. The value is ' + K(Math.pow(2, m) + ' × ' + Math.pow(3, n) + ' = ' + Math.pow(2, m) * Math.pow(3, n)) + '.'], 'Do both powers have the same base?');
  }
  function whichLaw(tier, r) {
    var bs = r.pick([2, 3, 5, 7]), m = r.int(3, 7), n = r.int(2, 5), k = r.int(0, 2);
    var qs = [pw(bs, m) + ' × ' + pw(bs, n), pw(bs, m + n) + ' ÷ ' + pw(bs, n), '(' + pw(bs, m) + ')<sup>' + n + '</sup>'], ans = [m + n, m, m * n][k], wrong = [[m * n, m - n, m + n + 1], [m + 2 * n, (m + n) * n, m + n], [m + n, m - n, m * n + 1]][k];
    return mcq(r, 'Which of these is equal to ' + K(qs[k]) + '?', '§' + pw(bs, ans), wrong.filter(function (w, i, arr) { return w !== ans && w > 0 && arr.indexOf(w) === i; }).map(function (w) { return '§' + pw(bs, w); }),
      [['Multiplying: add the indices.', 'Dividing: subtract the indices.', 'A power of a power: multiply the indices.'][k], [K(m + ' + ' + n + ' = ' + ans), K((m + n) + ' − ' + n + ' = ' + ans), K(m + ' × ' + n + ' = ' + ans)][k], b(K(pw(bs, ans)))], 'Decide which law applies: multiply, divide or power of a power.');
  }
  function zeroIndex(tier, r) {
    var bs = r.pick([2, 3, 5, 7, 10]), m = r.int(2, 6);
    return { text: 'Use the laws of indices to work out the value of ' + K(pw(bs, m) + ' ÷ ' + pw(bs, m)) + '.', kind: 'number', answer: 1,
      steps: ['Subtract the indices: ' + K(pw(bs, m) + ' ÷ ' + pw(bs, m) + ' = ' + pw(bs, 0)), 'But any number divided by itself is 1.', 'So ' + K(pw(bs, 0)) + ' = ' + b(1) + '. This is why a zero index always gives 1.'], hint: function (given) { return given === 0 ? 'A number divided by itself is 1, not 0.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function combined(tier, r) {
    var bs = base(r), m = r.int(2, 6), n = r.int(2, 6), k = r.int(1, m + n - 1), ans = m + n - k;
    return { text: K(fr(pw(B(bs), m) + ' × ' + pw(B(bs), n), pw(B(bs), k)) + ' = ' + pw(B(bs), I('n'))) + ASK, kind: 'number', answer: ans,
      steps: ['Simplify the top first by adding indices: ' + K(pw(B(bs), m) + ' × ' + pw(B(bs), n) + ' = ' + pw(B(bs), m + n)), 'Then divide by subtracting: ' + K((m + n) + ' − ' + k + ' = ' + ans), I('n') + ' = ' + b(ans)], hint: function () { return 'Add the indices on the top, then subtract the index on the bottom.'; } };
  }
  function findMissing(tier, r) {
    var bs = r.pick([2, 3, 5]), m = r.int(2, 6), total = m + r.int(2, 6);
    return { text: K(pw(bs, m) + ' × ' + pw(bs, I('n')) + ' = ' + pw(bs, total)) + ASK, kind: 'number', answer: total - m,
      steps: ['Multiplying adds the indices, so ' + K(m + ' + ' + I('n') + ' = ' + total) + '.', K(I('n') + ' = ' + total + ' − ' + m), I('n') + ' = ' + b(total - m)], hint: function () { return 'The indices on the left must add up to the index on the right.'; } };
  }
  function changeBase(tier, r) {
    if (tier !== 'H') { var bs = r.pick([2, 3, 10]), m = r.int(2, 4), n = r.int(1, 3), v = Math.pow(bs, m + n);
      return { text: 'Work out the value of ' + K(pw(bs, m) + ' × ' + pw(bs, n)) + '.', kind: 'number', answer: v,
        steps: ['Add the indices: ' + K(pw(bs, m) + ' × ' + pw(bs, n) + ' = ' + pw(bs, m + n)), 'Evaluate: ' + K(pw(bs, m + n) + ' = ' + sep(v)), b(v)], hint: function () { return 'Write it as a single power first, then work it out.'; } }; }
    var t = r.pick([[4, 2, 2], [8, 2, 3], [9, 3, 2], [27, 3, 3], [16, 2, 4], [25, 5, 2]]), m2 = r.int(2, 5), n2 = r.int(1, 6);
    return { text: K(pw(t[0], m2) + ' × ' + pw(t[1], n2) + ' = ' + pw(t[1], I('n'))) + ASK, kind: 'number', answer: t[2] * m2 + n2,
      steps: ['The bases are different, but ' + K(t[0] + ' = ' + pw(t[1], t[2])) + ', so rewrite the first power: ' + K(pw(t[0], m2) + ' = (' + pw(t[1], t[2]) + ')<sup>' + m2 + '</sup> = ' + pw(t[1], t[2] * m2)), 'Now add the indices: ' + K(t[2] * m2 + ' + ' + n2 + ' = ' + (t[2] * m2 + n2)), I('n') + ' = ' + b(t[2] * m2 + n2)], hint: function () { return 'Write ' + t[0] + ' as a power of ' + t[1] + ' first.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Add, subtract and multiply indices', gens: [multiply, divide, powerOfPower, coefficients] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'When the laws apply', gens: [differentBases, whichLaw, zeroIndex] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Combine the laws', gens: [combined, findMissing, changeBase] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
