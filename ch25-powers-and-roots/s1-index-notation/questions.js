/* Question generators for 25.1 Index notation. */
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
  function evaluate(tier, r) {
    var t = r.pick([[2, r.int(3, 7)], [3, r.int(2, 4)], [4, r.int(2, 3)], [5, r.int(2, 3)], [10, r.int(2, 6)], [6, 2], [7, 2], [9, 2], [2, 10]]), v = Math.pow(t[0], t[1]);
    return { text: 'Work out the value of ' + K(pw(t[0], t[1])) + '.', kind: 'number', answer: v,
      steps: [K(pw(t[0], t[1])) + ' means ' + t[1] + ' lots of ' + t[0] + ' multiplied together: ' + K(Array(t[1] + 1).join(t[0] + ' × ').slice(0, -3)), 'Multiply step by step' + (t[1] > 2 ? ': ' + Array.from({ length: t[1] }, function (_, i) { return Math.pow(t[0], i + 1); }).join(', ') : '') + '.', b(v)], hint: function (given) { return given === t[0] * t[1] ? 'The index tells you how many times to multiply the base by itself, not what to multiply it by.' : null; } };
  }
  function asPower(tier, r) {
    var base = r.int(2, 9), n = r.int(3, 7);
    return { text: 'Write ' + K(Array(n + 1).join(base + ' × ').slice(0, -3)) + ' as a single power of ' + base + '. It is ' + K(pw(base, I('n'))) + '.<br>What is ' + I('n') + '?', kind: 'number', answer: n,
      steps: ['Count how many times ' + base + ' appears in the multiplication.', 'It appears ' + n + ' times, so the product is ' + K(pw(base, n)) + '.', I('n') + ' = ' + b(n)], hint: function () { return 'Count the ' + base + 's.'; } };
  }
  function roots(tier, r) {
    var cube = r.bool(), n = cube ? r.int(2, tier === 'H' ? 10 : 5) : r.int(2, 15), v = cube ? n * n * n : n * n;
    return { text: 'Work out ' + K((cube ? '∛' : '√') + v) + '.', kind: 'number', answer: n,
      steps: [cube ? 'The cube root of ' + v + ' is the number that gives ' + v + ' when multiplied by itself three times.' : 'The square root of ' + v + ' is the positive number that gives ' + v + ' when multiplied by itself.', K(cube ? n + ' × ' + n + ' × ' + n + ' = ' + v : n + ' × ' + n + ' = ' + v), b(n)], hint: function (given) { return given === v / (cube ? 3 : 2) ? 'A root is not the same as dividing by ' + (cube ? 3 : 2) + '. Which number, multiplied by itself, makes ' + v + '?' : null; } };
  }
  function negative(tier, r) {
    if (tier !== 'H') { var base = r.int(2, 12), one = r.bool();
      return { text: 'What is the value of ' + K(pw(base, one ? 1 : 0)) + '?', kind: 'number', answer: one ? base : 1,
        steps: one ? ['A power of 1 means the number appears once in the multiplication.', K(pw(base, 1)) + ' = ' + b(base)] : ['Follow the pattern: ' + K(pw(base, 3) + ' = ' + base * base * base) + ', ' + K(pw(base, 2) + ' = ' + base * base) + ', ' + K(pw(base, 1) + ' = ' + base) + '. Each step down divides by ' + base + '.', 'One more step: ' + K(base + ' ÷ ' + base) + ' = ' + b(1) + '. Any non-zero number to the power 0 is 1.'], hint: function (given) { return !one && given === 0 ? 'Not 0. Follow the pattern of dividing by ' + base + ' each time the index goes down by 1.' : null; } }; }
    var bs = r.pick([[2, r.int(1, 5)], [3, r.int(1, 3)], [4, r.int(1, 2)], [5, r.int(1, 2)], [10, r.int(1, 3)]]), ans = P(1, Math.pow(bs[0], bs[1]));
    return { text: 'Write ' + K(pw(bs[0], -bs[1])) + ' as a fraction.', kind: 'fraction', answer: ans,
      steps: ['A negative index means “one over”: ' + K(pw(bs[0], -bs[1])) + ' = ' + fr(1, pw(bs[0], bs[1])), K(pw(bs[0], bs[1]) + ' = ' + Math.pow(bs[0], bs[1])), b(F(ans))], hint: function () { return 'A negative index gives the reciprocal. It does not make the answer negative.'; } };
  }
  /* ---------- reasoning ---------- */
  function notTimes(tier, r) {
    var base = r.int(2, 6), n = r.int(3, 4), name = r.pick(Q.NAMES);
    return mcq(r, name + ' says ' + K(pw(base, n) + ' = ' + base * n) + '.<br>What has she done wrong?', '§She multiplied ' + base + ' by ' + n + ' instead of multiplying ' + n + ' lots of ' + base + ' together', ['§She added instead of multiplying', '§Nothing: ' + base * n + ' is correct', '§She should have worked out ' + pw(n, base)],
      [K(pw(base, n)) + ' means ' + K(Array(n + 1).join(base + ' × ').slice(0, -3)) + '.', 'That is ' + Math.pow(base, n) + ', not ' + base * n + '.', b('She multiplied ' + base + ' by ' + n) + '. The index counts how many times the base is used as a factor.'], 'Write out what the power means as a multiplication.');
  }
  function compare(tier, r) {
    var p = r.pick([[2, 5, 5, 2], [2, 3, 3, 2], [2, 6, 6, 2], [3, 4, 4, 3], [2, 7, 7, 2], [3, 5, 5, 3], [2, 4, 4, 2], [10, 2, 2, 10]]), v1 = Math.pow(p[0], p[1]), v2 = Math.pow(p[2], p[3]);
    var right = v1 === v2 ? '§They are equal' : '§' + (v1 > v2 ? pw(p[0], p[1]) : pw(p[2], p[3]));
    return mcq(r, 'Which is greater, ' + K(pw(p[0], p[1])) + ' or ' + K(pw(p[2], p[3])) + '?', right, ['§' + pw(p[0], p[1]), '§' + pw(p[2], p[3]), '§They are equal'].filter(function (x) { return x !== right; }),
      ['Work out each one: ' + K(pw(p[0], p[1]) + ' = ' + v1) + ' and ' + K(pw(p[2], p[3]) + ' = ' + v2) + '.', v1 === v2 ? 'They are the same.' : (v1 > v2 ? v1 : v2) + ' is greater.', v1 === v2 ? b('They are equal') + ', which is unusual: swapping base and index normally changes the value.' : b(v1 > v2 ? pw(p[0], p[1]) : pw(p[2], p[3])) + ' is greater. Swapping the base and the index changes the value.'], 'Evaluate both powers.');
  }
  function fractional(tier, r) {
    if (tier !== 'H') { var n = r.int(2, 12);
      return { text: 'A square has an area of ' + n * n + ' cm².<br>How long is each side?', kind: 'number', unit: 'cm', answer: n,
        steps: ['Area of a square = side × side, so the side is the square root of the area.', K('√' + n * n + ' = ' + n), b(n) + ' cm'], hint: function (given) { return given === n * n / 4 ? 'That would be dividing by 4. The side is the square root of the area.' : null; } }; }
    var t = r.pick([[4, 1, 2, 2], [9, 1, 2, 3], [16, 1, 2, 4], [25, 1, 2, 5], [8, 1, 3, 2], [27, 1, 3, 3], [64, 1, 3, 4], [8, 2, 3, 4], [27, 2, 3, 9], [16, 3, 2, 64], [4, 3, 2, 8], [9, 3, 2, 27], [16, 1, 4, 2], [81, 1, 4, 3], [125, 1, 3, 5], [100, 1, 2, 10], [64, 2, 3, 16], [16, 3, 4, 8]]);
    return { text: 'Work out ' + K(pw(t[0], fr(t[1], t[2]))) + '.', kind: 'number', answer: t[3],
      steps: ['The denominator of the index is the root: ' + (t[2] === 2 ? 'square' : t[2] === 3 ? 'cube' : 'fourth') + ' root. ' + K((t[2] === 2 ? '√' : t[2] === 3 ? '∛' : '∜') + t[0] + ' = ' + Math.round(Math.pow(t[0], 1 / t[2]))), t[1] === 1 ? 'The numerator is 1, so that is the answer.' : 'The numerator is the power: ' + K(pw(Math.round(Math.pow(t[0], 1 / t[2])), t[1]) + ' = ' + t[3]), b(t[3])], hint: function () { return 'Take the root first (the bottom of the fraction), then the power (the top).'; } };
  }
  /* ---------- problem solving ---------- */
  function doubling(tier, r) {
    var n = r.int(4, tier === 'H' ? 12 : 8), start = r.pick([1, 3, 5]);
    return { text: 'A culture starts with ' + start + ' bacteri' + (start === 1 ? 'um' : 'a') + '. The number doubles every hour.<br>How many bacteria are there after ' + n + ' hours?', kind: 'number', answer: start * Math.pow(2, n),
      steps: ['Doubling ' + n + ' times multiplies by ' + K(pw(2, n)) + '.', K(pw(2, n) + ' = ' + Math.pow(2, n)), start === 1 ? b(Math.pow(2, n)) + ' bacteria' : K(start + ' × ' + Math.pow(2, n) + ' = ' + b(start * Math.pow(2, n))) + ' bacteria'], hint: function (given) { return given === start * 2 * n ? 'Doubling every hour is repeated multiplication by 2, not adding 2 lots each time.' : null; } };
  }
  function cubeVolume(tier, r) {
    var s = r.int(2, tier === 'H' ? 12 : 6), back = r.bool();
    return back ? { text: 'A cube has a volume of ' + s * s * s + ' cm³.<br>How long is each edge?', kind: 'number', unit: 'cm', answer: s,
        steps: ['Volume of a cube = edge³, so the edge is the cube root of the volume.', K('∛' + s * s * s + ' = ' + s) + ', because ' + K(s + ' × ' + s + ' × ' + s + ' = ' + s * s * s), b(s) + ' cm'], hint: function () { return 'Which number cubed gives ' + s * s * s + '?'; } }
      : { text: 'A cube has edges of ' + s + ' cm.<br>What is its volume?', kind: 'number', unit: 'cm³', answer: s * s * s,
        steps: ['Volume of a cube = edge³.', K(pw(s, 3) + ' = ' + s + ' × ' + s + ' × ' + s), b(s * s * s) + ' cm³'], hint: function (given) { return given === 3 * s ? 'Cubing means multiplying three lots of ' + s + ' together.' : null; } };
  }
  function findIndex(tier, r) {
    var base = r.pick([2, 3, 5, 10]), n = base === 2 ? r.int(3, 8) : base === 3 ? r.int(2, 5) : base === 5 ? r.int(2, 4) : r.int(2, 6);
    return { text: 'Find the value of ' + I('n') + ' in ' + K(pw(base, I('n')) + ' = ' + sep(Math.pow(base, n))) + '.', kind: 'number', answer: n,
      steps: ['Build up the powers of ' + base + ': ' + Array.from({ length: n }, function (_, i) { return sep(Math.pow(base, i + 1)); }).join(', ') + '.', sep(Math.pow(base, n)) + ' is the ' + n + (n === 2 ? 'nd' : n === 3 ? 'rd' : 'th') + ' in the list.', I('n') + ' = ' + b(n)], hint: function () { return 'Keep multiplying by ' + base + ' and count the steps.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Powers and roots', gens: [evaluate, asPower, roots, negative] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What an index means', gens: [notTimes, compare, fractional] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Powers in context', gens: [doubling, cubeVolume, findIndex] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
