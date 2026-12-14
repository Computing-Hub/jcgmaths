/* Question generators for 8.6 Finding approximate solutions by iteration (Higher). Calculator allowed. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  function quad(a, bb, c) { return E([[a, 'x²'], [bb, 'x'], [c, '']]); }
  function f1(p) { return '(x ' + (p < 0 ? '− ' : '+ ') + Math.abs(p) + ')'; }
  function f2(a, p) { return '(' + (a === 1 ? '' : a) + 'x ' + (p < 0 ? '− ' : '+ ') + Math.abs(p) + ')'; }
  function pair(p, q) { return p <= q ? f1(p) + f1(q) : f1(q) + f1(p); }      // (x + p)(x + q) in a fixed order
  function sg(n) { return n < 0 ? '(' + f(n) + ')' : String(n); }
  function pm(n) { return (n < 0 ? ' − ' : ' + ') + Math.abs(n); }
  function rd(v, dp) { var m = Math.pow(10, dp); return Math.round(v * m) / m; }
  // true when rounding v to dp places is safely away from a rounding boundary
  function safe(v, dp) { var m = Math.pow(10, dp), frac = Math.abs(v * m - Math.round(v * m)); return frac < 0.35; }
  function cube(a, k) { return function (x) { return x * x * x + a * x - k; }; }
  function cubeText(a, k) { return E([[1, 'x³'], [a, 'x'], [-k, '']]); }
  var SUB = ['₀', '₁', '₂', '₃', '₄', '₅'];
  /* ---------- fluency ---------- */
  function iterate(tier, r) {
    var a, c, x1, n = r.pick([2, 3, 4]), vals;
    do { a = r.int(1, 4); c = r.int(2, 12); x1 = r.int(1, 4); vals = [x1]; for (var i = 1; i < n; i++) vals.push(Math.sqrt(a * vals[i - 1] + c)); } while (!vals.slice(1).every(function (v) { return safe(v, 2) && v % 1 !== 0; }));
    var rule = it('x') + '<sub>' + it('n') + '+1</sub> = √(' + (a === 1 ? '' : a) + it('x') + '<sub>' + it('n') + '</sub> + ' + c + ')';
    return { text: 'An iteration uses the rule ' + Q.calc(rule) + ' with ' + Q.calc(it('x') + SUB[1] + ' = ' + x1) + '.<br>Work out ' + Q.calc(it('x') + SUB[n]) + '. Give your answer to 2 decimal places.', kind: 'number', calc: true, answer: rd(vals[n - 1], 2),
      steps: vals.slice(1).map(function (v, i) { return Q.calc(it('x') + SUB[i + 2] + ' = √(' + a + ' × ' + rd(vals[i], 4) + ' + ' + c + ') = ' + rd(v, 4)) + (i === 0 ? '<span class="why">Put the previous value into the rule. Keep the full calculator value for the next step (the Ans key does this).</span>' : ''); }).concat([Q.calc(it('x') + SUB[n]) + ' = ' + b(rd(vals[n - 1], 2)) + ' to 2 decimal places.']),
      hint: function (given) { return Math.abs(given - rd(vals[1], 2)) < 1e-9 && n > 2 ? 'That is x₂. Keep going: use each answer as the next input.' : 'Type the square root of (' + a + ' × Ans + ' + c + ') and press = once for each step.'; } };
  }
  function evaluate(tier, r) {
    var a = r.int(1, 5), k = r.int(5, 40), x = r.int(1, 4), v = cube(a, k)(x);
    return { text: Q.calc('f(' + it('x') + ') = ' + cubeText(a, k)) + '<br>Work out ' + Q.calc('f(' + x + ')') + '.', kind: 'number', calc: true, answer: v,
      steps: ['Substitute ' + it('x') + ' = ' + x + ': ' + C(x + '³ + ' + a + ' × ' + x + ' − ' + k), C(x * x * x + ' + ' + a * x + ' − ' + k), Q.calc('f(' + x + ') = ' + b(f(v)))], hint: function () { return 'Cube first, then multiply, then add and subtract.'; } };
  }
  /* ---------- reasoning ---------- */
  function signChange(tier, r) {
    var a, k, n, fn; do { a = r.int(1, 5); k = r.int(8, 60); fn = cube(a, k); n = 1; while (fn(n + 1) < 0) n++; } while (fn(n) === 0 || fn(n + 1) === 0 || n > 4);
    var right = '§' + n + ' and ' + (n + 1), wrongs = [n - 1, n + 1, n + 2].filter(function (m) { return m >= 0; }).map(function (m) { return '§' + m + ' and ' + (m + 1); });
    return mcq(r, 'The equation ' + Q.calc(cubeText(a, k) + ' = 0') + ' has one solution.<br>Between which two consecutive whole numbers does it lie?', right, wrongs,
      ['Work out ' + Q.calc(cubeText(a, k)) + ' for whole numbers and look for a change of sign.', [n - 1, n, n + 1, n + 2].filter(function (m) { return m >= 0; }).map(function (m) { return it('x') + ' = ' + m + ' gives ' + f(fn(m)); }).join('; ') + '.', 'The value changes from negative to positive between ' + b(n + ' and ' + (n + 1)) + ', so the graph crosses zero there.'], 'Look for where the value changes from negative to positive.');
  }
  function rearrange(tier, r) {
    var a = r.int(2, 5), k = r.int(8, 40), xn = it('x'), body = function (inner) { return it('x') + ' = ' + inner; };
    return mcq(r, 'Which of these is a correct rearrangement of ' + Q.calc(cubeText(a, k) + ' = 0') + '?', '§' + body('∛(' + k + ' − ' + a + xn + ')'), ['§' + body('∛(' + k + ' + ' + a + xn + ')'), '§' + body('(' + k + ' − ' + a + xn + ')³'), '§' + body('∛(' + a + xn + ' − ' + k + ')')],
      ['Aim to get ' + it('x') + ' on its own on one side. Move everything except ' + C('x³') + ' across: ' + C('x³ = ' + k + ' − ' + a + 'x'), 'Undo the cube by taking the cube root of both sides.', b(body('∛(' + k + ' − ' + a + xn + ')')) + '. This form gives the iteration ' + Q.calc(it('x') + '<sub>' + it('n') + '+1</sub> = ∛(' + k + ' − ' + a + it('x') + '<sub>' + it('n') + '</sub>)') + '.'], 'Subtract and add terms to isolate x³, then take the cube root.');
  }
  /* ---------- problem solving ---------- */
  function trial(tier, r) {
    var a, k, fn, lo, hi, root; do { a = r.int(1, 4); k = r.int(10, 80); fn = cube(a, k); lo = 1; while (fn(lo + 1) < 0) lo++; hi = lo + 1; var l = lo, h = hi; for (var i = 0; i < 50; i++) { var m = (l + h) / 2; if (fn(m) < 0) l = m; else h = m; } root = (l + h) / 2; } while (fn(lo) === 0 || lo > 4 || Math.abs(root * 10 - Math.round(root * 10)) > 0.4 || Math.abs(root * 10 - Math.round(root * 10)) < 0.08);
    var ans = rd(root, 1), d = Math.floor(root * 10) / 10;
    return { text: 'The equation ' + Q.calc(E([[1, 'x³'], [a, 'x']]) + ' = ' + k) + ' has a solution between ' + lo + ' and ' + hi + '.<br>Use trial and improvement to find this solution to 1 decimal place.', kind: 'number', calc: true, answer: ans,
      steps: ['Try values between ' + lo + ' and ' + hi + ' and compare the result with ' + k + '.', it('x') + ' = ' + d + ' gives ' + rd(fn(d) + k, 3) + ' (too small). ' + it('x') + ' = ' + rd(d + 0.1, 1) + ' gives ' + rd(fn(d + 0.1) + k, 3) + ' (too big). So the solution is between ' + d + ' and ' + rd(d + 0.1, 1) + '.', 'Test the halfway value to decide which is nearer: ' + it('x') + ' = ' + rd(d + 0.05, 2) + ' gives ' + rd(fn(d + 0.05) + k, 3) + ', which is too ' + (fn(d + 0.05) > 0 ? 'big' : 'small') + '.', 'So the solution is ' + b(ans) + ' to 1 decimal place.'],
      hint: function (given) { return Math.abs(given - (ans === d ? rd(d + 0.1, 1) : d)) < 1e-9 ? 'The solution is between ' + d + ' and ' + rd(d + 0.1, 1) + '. Test ' + rd(d + 0.05, 2) + ' to see which end it is closer to.' : null; } };
  }
  function squareRootIteration(tier, r) {
    var N, x1, vals; do { N = r.pick([7, 10, 13, 19, 20, 30, 40, 55, 70]); x1 = Math.round(Math.sqrt(N)) + r.pick([-1, 1]); vals = [x1]; for (var i = 1; i < 3; i++) vals.push((vals[i - 1] + N / vals[i - 1]) / 2); } while (x1 < 1 || !safe(vals[2], 2));
    return { text: 'The iteration ' + Q.calc(it('x') + '<sub>' + it('n') + '+1</sub> = (' + it('x') + '<sub>' + it('n') + '</sub> + ' + N + ' ÷ ' + it('x') + '<sub>' + it('n') + '</sub>) ÷ 2') + ' is used with ' + Q.calc(it('x') + SUB[1] + ' = ' + x1) + '.<br>Work out ' + Q.calc(it('x') + SUB[3]) + ' to 2 decimal places.', kind: 'number', calc: true, answer: rd(vals[2], 2),
      steps: [Q.calc(it('x') + SUB[2] + ' = (' + x1 + ' + ' + N + ' ÷ ' + x1 + ') ÷ 2 = ' + rd(vals[1], 4)), Q.calc(it('x') + SUB[3] + ' = (' + rd(vals[1], 4) + ' + ' + N + ' ÷ ' + rd(vals[1], 4) + ') ÷ 2 = ' + rd(vals[2], 4)), Q.calc(it('x') + SUB[3]) + ' = ' + b(rd(vals[2], 2)) + ' to 2 decimal places. This iteration homes in on √' + N + ' = ' + rd(Math.sqrt(N), 4) + ' very quickly.'], hint: function () { return 'Work out x₂ first, then use it to find x₃.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Carry out an iteration', gens: [iterate, evaluate] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Locate a solution', gens: [signChange, rearrange] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Home in on a solution', gens: [trial, squareRootIteration] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
