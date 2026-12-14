/* Question generators for 27.2 Manipulating surds. */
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
  function sd(a, n) { return n === 1 ? f(a) : (a === 1 ? '' : a === -1 ? '−' : f(a)) + '√' + n; }      // a√n
  function simp(n) { var i; for (i = Math.floor(Math.sqrt(n)); i > 1; i--) if (n % (i * i) === 0) return [i, n / (i * i)]; return [1, n]; }
  function isSq(n) { var s = Math.round(Math.sqrt(n)); return s * s === n; }
  var NS = [2, 3, 5, 6, 7, 10, 11, 13];
  var PAIRS = [[2, 8], [3, 12], [2, 18], [5, 20], [3, 27], [2, 32], [6, 24], [2, 50], [5, 45], [7, 28], [3, 48], [10, 40]];
  var QUOT = [[18, 2], [50, 2], [27, 3], [48, 3], [20, 5], [45, 5], [72, 2], [32, 2], [75, 3], [80, 5], [28, 7], [63, 7], [24, 6], [54, 6]];
  /* ---------- fluency ---------- */
  function coef(tier, r) {
    var a = r.int(2, 7), n = r.pick([2, 3, 5, 6, 7, 10]), N = a * a * n;
    return { text: K('√' + N + ' = ' + I('k') + '√' + n) + '<br>Find the value of ' + I('k') + '.', kind: 'number', answer: a,
      steps: ['Write ' + N + ' as a square number times ' + n + ': ' + K(N + ' = ' + a * a + ' × ' + n), K('√' + N + ' = √' + a * a + ' × √' + n + ' = ' + a + '√' + n), I('k') + ' = ' + b(a)], hint: function (given) { return given === a * a ? 'The ' + a * a + ' comes out of the root as its square root.' : 'Divide ' + N + ' by ' + n + '. What square number do you get?'; } };
  }
  function multiply(tier, r) {
    var p = r.pick(PAIRS), sw = r.bool(), a = sw ? p[1] : p[0], c = sw ? p[0] : p[1], v = Math.sqrt(a * c);
    return { text: 'Work out ' + K('√' + a + ' × √' + c) + '.', kind: 'number', answer: v,
      steps: ['Multiply the numbers under the roots: ' + K('√' + a + ' × √' + c + ' = √' + a * c), a * c + ' is a square number.', K('√' + a * c) + ' = ' + b(v)], hint: function (given) { return given === a * c ? 'That is the number under the root. Now take its square root.' : 'Multiply the two numbers first, then take the root.'; } };
  }
  function addLike(tier, r) {
    var n = r.pick(NS), a = r.int(2, 9), c = r.int(1, 8), minus = r.bool(); if (minus && c >= a) a = c + r.int(1, 4);
    var k = minus ? a - c : a + c;
    return { text: K(sd(a, n) + (minus ? ' − ' : ' + ') + sd(c, n) + ' = ' + I('k') + '√' + n) + '<br>Find the value of ' + I('k') + '.', kind: 'number', answer: k,
      steps: ['Both terms are multiples of ' + K('√' + n) + ', so they collect like terms in algebra.', K(a + (minus ? ' − ' : ' + ') + c + ' = ' + k), I('k') + ' = ' + b(k)], hint: function () { return 'Treat √' + n + ' like a letter: ' + a + 'x ' + (minus ? '−' : '+') + ' ' + c + 'x.'; } };
  }
  /* ---------- reasoning ---------- */
  function simplifyChoice(tier, r) {
    var a = r.int(2, 6), n = r.pick([2, 3, 5, 6, 7, 10]), N = a * a * n, wrongs = [];
    if (a === 4 || a === 6) wrongs.push(sd(2, N / 4));
    wrongs.push(sd(a * a, n), sd(n, a), sd(a, a * n), sd(a + 1, n));
    return mcq(r, 'Simplify ' + K('√' + N) + ' fully.', sd(a, n), wrongs,
      ['Find the largest square number that is a factor of ' + N + ': ' + K(N + ' = ' + a * a + ' × ' + n), K('√' + N + ' = √' + a * a + ' × √' + n), b(K(sd(a, n))) + ((a === 4 || a === 6) ? '. (' + K(sd(2, N / 4)) + ' has the same value but is not fully simplified, because ' + N / 4 + ' still has a square factor.)' : '')], 'Look for the largest square number that divides into ' + N + '.');
  }
  function simplifyThenAdd(tier, r) {
    var n = r.pick([2, 3, 5]), a = r.int(2, 5), c = r.int(2, 5), minus = r.bool(); if (a === c) c = a === 5 ? 2 : a + 1; if (minus && c > a) { var t = a; a = c; c = t; }
    var k = minus ? a - c : a + c;
    return { text: K('√' + a * a * n + (minus ? ' − ' : ' + ') + '√' + c * c * n + ' = ' + I('k') + '√' + n) + '<br>Find the value of ' + I('k') + '.', kind: 'number', answer: k,
      steps: ['Simplify each surd first: ' + K('√' + a * a * n + ' = ' + sd(a, n)) + ' and ' + K('√' + c * c * n + ' = ' + sd(c, n)), 'Now they are like terms: ' + K(sd(a, n) + (minus ? ' − ' : ' + ') + sd(c, n) + ' = ' + sd(k, n)), I('k') + ' = ' + b(k)], hint: function () { return 'The surds cannot be added as they are. Simplify each one into a multiple of √' + n + ' first.'; } };
  }
  function divide(tier, r) {
    var p = r.pick(QUOT), v = Math.sqrt(p[0] / p[1]), stacked = r.bool();
    return { text: 'Work out ' + K(stacked ? fr('√' + p[0], '√' + p[1]) : '√' + p[0] + ' ÷ √' + p[1]) + '.', kind: 'number', answer: v,
      steps: ['Divide the numbers under the roots: ' + K('√' + p[0] + ' ÷ √' + p[1] + ' = √' + p[0] / p[1]), K('√' + p[0] / p[1]) + ' = ' + b(v)], hint: function (given) { return given === p[0] / p[1] ? 'That is the number under the root. Now take its square root.' : 'Divide ' + p[0] + ' by ' + p[1] + ' first, then take the root.'; } };
  }
  /* ---------- problem solving ---------- */
  function expandSingle(tier, r) {
    var a = r.pick([2, 3, 5, 7]), k = r.int(2, 6); if (k === a) k = a + 1;
    var right = a + ' + ' + sd(k, a);
    return mcq(r, 'Expand and simplify ' + K('√' + a + '(√' + a + ' + ' + k + ')') + '.', right, [a * a + ' + ' + sd(k, a), sd(a, a) + ' + ' + k, sd(a + k, a), a + ' + ' + sd(k + 1, a)],
      ['Multiply each term in the bracket by ' + K('√' + a) + '.', K('√' + a + ' × √' + a + ' = ' + a) + ' and ' + K('√' + a + ' × ' + k + ' = ' + sd(k, a)), b(K(right))], '√' + a + ' × √' + a + ' is a whole number.');
  }
  function surdArea(tier, r) {
    var n = r.pick([2, 3, 5, 6, 7]), a = r.int(2, 6), c = r.int(2, 6);
    return { text: 'A rectangle measures ' + K(sd(a, n)) + ' cm by ' + K(sd(c, n)) + ' cm. Work out its area, in cm².', kind: 'number', answer: a * c * n, unit: 'cm²',
      steps: [K(sd(a, n) + ' × ' + sd(c, n) + ' = ' + a + ' × ' + c + ' × √' + n + ' × √' + n), K('= ' + a * c + ' × ' + n), b(a * c * n) + ' cm²'], hint: function (given) { return given === a * c ? 'Do not forget √' + n + ' × √' + n + ' = ' + n + '.' : 'Multiply the whole numbers, then multiply the surds.'; } };
  }
  function missing(tier, r) {
    var a = r.int(2, 7), n = r.pick([2, 3, 5, 6, 7, 10]), N = a * a * n;
    return { text: K('√' + Q.box + ' = ' + sd(a, n)) + '<br>Find the missing number.', kind: 'number', answer: N,
      steps: ['Work backwards. Put the ' + a + ' back under the root by squaring it: ' + K(a + ' = √' + a * a), K(sd(a, n) + ' = √' + a * a + ' × √' + n + ' = √(' + a * a + ' × ' + n + ')'), 'The missing number is ' + b(N) + '.'], hint: function (given) { return given === a * n ? 'The ' + a + ' must be squared before it goes back under the root.' : 'Square the ' + a + ', then multiply by ' + n + '.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Simplify, multiply and collect', gens: [coef, multiply, addLike] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Simplify fully', gens: [simplifyChoice, simplifyThenAdd, divide] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Brackets and areas', gens: [expandSingle, surdArea, missing] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
