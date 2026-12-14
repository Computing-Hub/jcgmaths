/* Question generators for 25.3 Working with powers and roots. */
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
  /* ---------- fluency ---------- */
  function between(tier, r) {
    var n = r.int(2, tier === 'H' ? 19 : 11), v = n * n + r.int(1, 2 * n);
    return { text: 'Without a calculator: ' + K('√' + v) + ' lies between two consecutive whole numbers.<br>What is the smaller of the two?', kind: 'number', answer: n,
      steps: ['Find the square numbers either side of ' + v + ': ' + K(pw(n, 2) + ' = ' + n * n) + ' and ' + K(pw(n + 1, 2) + ' = ' + (n + 1) * (n + 1)) + '.', v + ' is between them, so ' + K('√' + v) + ' is between ' + n + ' and ' + (n + 1) + '.', 'The smaller is ' + b(n) + '.'], hint: function () { return 'Which two square numbers is ' + v + ' between?'; } };
  }
  function calcRoot(tier, r) {
    var cube = tier === 'H' && r.bool(), v = cube ? r.int(10, 900) : r.int(10, 300), root = cube ? Math.cbrt(v) : Math.sqrt(v);
    if (Math.abs(root - Math.round(root)) < 1e-9 || Math.abs(root * 100 % 1 - 0.5) < 0.02) return calcRoot(tier, r);
    return { text: 'Use a calculator to work out ' + K((cube ? '∛' : '√') + v) + '. Give your answer to 2 decimal places.', kind: 'number', calc: true, decimal: true, answer: Math.round(root * 100) / 100,
      steps: ['Type the root on your calculator: ' + K((cube ? '∛' : '√') + v + ' = ' + root.toFixed(5) + '…'), 'The third decimal place is ' + Math.floor(root * 1000) % 10 + ', so round ' + (Math.floor(root * 1000) % 10 >= 5 ? 'up' : 'down') + '.', b(Math.round(root * 100) / 100) + (((Math.round(root * 100) / 100).toFixed(2) !== String(Math.round(root * 100) / 100)) ? ', written ' + (Math.round(root * 100) / 100).toFixed(2) : '')], hint: function () { return 'Use the ' + (cube ? 'cube' : 'square') + ' root key, then round to 2 decimal places.'; } };
  }
  function mixed(tier, r) {
    var a = r.int(2, 6), c = r.int(2, 5), n = r.int(2, 9), kind = r.int(0, 2), v = [a * a + c * c * c, n * n - Math.pow(2, 3), Math.pow(a, 2) * Math.sqrt(n * n)][kind];
    var txt = [pw(a, 2) + ' + ' + pw(c, 3), pw(n, 2) + ' − ' + pw(2, 3), pw(a, 2) + ' × √' + n * n][kind];
    return { text: 'Work out ' + K(txt) + '.', kind: 'number', answer: v,
      steps: ['Powers and roots are worked out before multiplying, adding or subtracting.', [K(pw(a, 2) + ' = ' + a * a) + ' and ' + K(pw(c, 3) + ' = ' + c * c * c), K(pw(n, 2) + ' = ' + n * n) + ' and ' + K(pw(2, 3) + ' = 8'), K(pw(a, 2) + ' = ' + a * a) + ' and ' + K('√' + n * n + ' = ' + n)][kind], [K(a * a + ' + ' + c * c * c), K(n * n + ' − 8'), K(a * a + ' × ' + n)][kind] + ' = ' + b(f(v))], hint: function () { return 'Evaluate each power or root first.'; } };
  }
  /* ---------- reasoning ---------- */
  function twoRoots(tier, r) {
    var n = r.int(2, 12);
    return mcq(r, 'How many solutions does the equation ' + K(pw(I('x'), 2) + ' = ' + n * n) + ' have?', '§Two: ' + I('x') + ' = ' + n + ' and ' + I('x') + ' = −' + n, ['§One: ' + I('x') + ' = ' + n, '§One: ' + I('x') + ' = ' + n * n / 2, '§None'],
      [K(n + ' × ' + n + ' = ' + n * n) + ', so ' + I('x') + ' = ' + n + ' works.', K('(−' + n + ') × (−' + n + ') = ' + n * n) + ' as well, because a negative times a negative is positive.', b('Two: ' + I('x') + ' = ' + n + ' and ' + I('x') + ' = −' + n) + '. (The symbol √ on its own means only the positive root.)'], 'What happens when you square a negative number?');
  }
  function rootOfSum(tier, r) {
    var t = r.pick([[9, 16, 25], [36, 64, 100], [25, 144, 169], [64, 225, 289], [81, 144, 225]]);
    return mcq(r, 'Is ' + K('√(' + t[0] + ' + ' + t[1] + ')') + ' equal to ' + K('√' + t[0] + ' + √' + t[1]) + '?', '§No: the first is ' + Math.sqrt(t[2]) + ' and the second is ' + (Math.sqrt(t[0]) + Math.sqrt(t[1])), ['§Yes, both are ' + (Math.sqrt(t[0]) + Math.sqrt(t[1])), '§Yes, both are ' + Math.sqrt(t[2]), '§No: the first is ' + (Math.sqrt(t[0]) + Math.sqrt(t[1])) + ' and the second is ' + Math.sqrt(t[2])],
      [K('√(' + t[0] + ' + ' + t[1] + ') = √' + t[2] + ' = ' + Math.sqrt(t[2])), K('√' + t[0] + ' + √' + t[1] + ' = ' + Math.sqrt(t[0]) + ' + ' + Math.sqrt(t[1]) + ' = ' + (Math.sqrt(t[0]) + Math.sqrt(t[1]))), b('No') + '. A square root cannot be split across an addition. (It can be split across a multiplication: ' + K('√(4 × 9) = √4 × √9') + '.)'], 'Work out each side separately.');
  }
  function orderPowers(tier, r) {
    var set = r.shuffle([[pw(2, 5), 32], [pw(3, 3), 27], [pw(5, 2), 25], ['√900', 30], [pw(6, 2), 36], [pw(4, 2), 16], ['∛1000', 10], [pw(2, 4), 16.0001], [pw(10, 1), 10.0001]]).slice(0, 4), big = r.bool();
    var vals = set.map(function (s) { return Math.round(s[1]); }); if (vals.filter(function (v, i) { return vals.indexOf(v) === i; }).length < 4) return orderPowers(tier, r);
    var target = big ? Math.max.apply(null, vals) : Math.min.apply(null, vals), idx = vals.indexOf(target);
    return mcq(r, 'Which of these has the ' + b(big ? 'greatest' : 'smallest') + ' value?', '§' + set[idx][0], set.filter(function (s, i) { return i !== idx; }).map(function (s) { return '§' + s[0]; }),
      ['Evaluate each one.', set.map(function (s, i) { return K(s[0] + ' = ' + vals[i]); }).join(', ') + '.', 'The ' + (big ? 'greatest' : 'smallest') + ' is ' + b(K(set[idx][0])) + '.'], 'Work out the value of each one.');
  }
  /* ---------- problem solving ---------- */
  function solvePower(tier, r) {
    var a = r.int(2, 5), x = r.int(2, tier === 'H' ? 10 : 6), cube = tier === 'H' && r.bool(), v = a * (cube ? x * x * x : x * x);
    return { text: 'Find the positive value of ' + I('x') + ' in ' + K(a + pw(I('x'), cube ? 3 : 2) + ' = ' + v) + '.', kind: 'number', answer: x,
      steps: ['Divide both sides by ' + a + ': ' + K(pw(I('x'), cube ? 3 : 2) + ' = ' + v / a), 'Take the ' + (cube ? 'cube' : 'square') + ' root: ' + K((cube ? '∛' : '√') + v / a), I('x') + ' = ' + b(x)], hint: function (given) { return given === v / a ? 'That is x' + (cube ? '³' : '²') + '. Take the root.' : 'Divide by ' + a + ' first, then take the root.'; } };
  }
  function negativeFraction(tier, r) {
    if (tier !== 'H') { var s = r.int(3, 12), n = r.int(2, 5);
      return { text: 'A square patio has an area of ' + s * s + ' m². Paving slabs are squares of side 1 m, and a border of slabs is laid along one side only.<br>How many slabs are needed for the border?', kind: 'number', answer: s,
        steps: ['The side of the patio is the square root of its area: ' + K('√' + s * s + ' = ' + s) + ' m', 'Each slab covers 1 m of the side.', b(s) + ' slabs'], hint: function () { return 'Find the length of one side of the patio first.'; } }; }
    var t = r.pick([[4, 9, 1, 2, 3, 2], [8, 27, 1, 3, 3, 2], [9, 16, 1, 2, 4, 3], [1, 4, 1, 2, 2, 1], [8, 125, 1, 3, 5, 2], [16, 25, 1, 2, 5, 4], [8, 27, 2, 3, 9, 4], [4, 9, 3, 2, 27, 8], [1, 8, 2, 3, 4, 1]]);
    return { text: 'Work out ' + K('(' + fr(t[0], t[1]) + ')<sup>−' + fr(t[2], t[3]) + '</sup>') + '. Give your answer as a fraction or a whole number.', kind: 'fraction', answer: P(t[4], t[5]),
      steps: ['The negative sign turns the fraction upside down: ' + K('(' + fr(t[1], t[0]) + ')<sup>' + fr(t[2], t[3]) + '</sup>'), 'The denominator ' + t[3] + ' means the ' + (t[3] === 2 ? 'square' : 'cube') + ' root of top and bottom: ' + fr(Math.round(Math.pow(t[1], 1 / t[3])), Math.round(Math.pow(t[0], 1 / t[3]))) + (t[2] > 1 ? '. Then raise to the power ' + t[2] + '.' : '.'), b(F(P(t[4], t[5])))], hint: function () { return 'Negative: flip the fraction. Denominator of the index: root. Numerator: power.'; } };
  }
  function pythag(tier, r) {
    var t = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]]);
    return { text: 'Work out ' + K('√(' + pw(t[0], 2) + ' + ' + pw(t[1], 2) + ')') + '.', kind: 'number', answer: t[2],
      steps: ['Work out the powers inside the root first: ' + K(pw(t[0], 2) + ' = ' + t[0] * t[0]) + ' and ' + K(pw(t[1], 2) + ' = ' + t[1] * t[1]), 'Add: ' + K(t[0] * t[0] + ' + ' + t[1] * t[1] + ' = ' + t[2] * t[2]), K('√' + t[2] * t[2]) + ' = ' + b(t[2])], hint: function (given) { return given === t[0] + t[1] ? 'The root applies to the whole sum. Square, add, then take the root.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Estimate and calculate roots', gens: [between, calcRoot, mixed] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Rules that do and do not work', gens: [twoRoots, rootOfSum, orderPowers] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Equations with powers', gens: [solvePower, negativeFraction, pythag] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
