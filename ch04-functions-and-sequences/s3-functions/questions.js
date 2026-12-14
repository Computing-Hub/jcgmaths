/* Question generators for 4.3 Functions. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  function mach(a, c) { return '× ' + a + ', then ' + (c < 0 ? '− ' + (-c) : '+ ' + c); }
  function pm(c) { return (c < 0 ? ' − ' : ' + ') + Math.abs(c); }
  /* ---------- fluency ---------- */
  function output(tier, r) {
    var a = r.int(2, tier === 'H' ? 9 : 6), c = r.nz(-9, 9), x = tier === 'H' && r.bool() ? -r.int(1, 6) : r.int(2, 12), ans = a * x + c;
    return { text: 'A function machine does ' + b(mach(a, c)) + '.<br>The input is ' + f(x) + '. What is the output?', kind: 'number', answer: ans,
      steps: ['Follow the machine in order. First ' + C(f(x) + ' × ' + a + ' = ' + f(a * x)), 'Then ' + C(f(a * x) + pm(c) + ' = ' + f(ans)), 'The output is ' + b(f(ans)) + '.'], hint: function (given) { return given === a * (x + c) ? 'Do the operations in the order the machine shows: multiply first.' : null; } };
  }
  function input(tier, r) {
    var a = r.int(2, tier === 'H' ? 9 : 6), c = r.nz(-9, 9), x = r.int(2, 12), out = a * x + c;
    return { text: 'A function machine does ' + b(mach(a, c)) + '.<br>The output is ' + f(out) + '. What was the input?', kind: 'number', answer: x,
      steps: ['Work backwards, using inverse operations in reverse order. Undo the last step first: ' + C(f(out) + pm(-c) + ' = ' + f(out - c)), 'Then undo the multiplication: ' + C(f(out - c) + ' ÷ ' + a + ' = ' + x), 'The input was ' + b(x) + '. Check: ' + C(x + ' × ' + a + pm(c) + ' = ' + f(out))], hint: function (given) { return Math.abs(given - (out / a - c)) < 1e-9 ? 'Right inverses, wrong order. Undo the last operation first.' : null; } };
  }
  function notation(tier, r) {
    var a = r.int(2, 7), c = r.nz(-9, 9), k = tier === 'H' ? r.nz(-5, 8) : r.int(1, 9), sq = tier === 'H' && r.int(1, 3) === 1, ans = sq ? k * k + c : a * k + c, K = k < 0 ? '(' + f(k) + ')' : String(k);
    var rule = sq ? E([[1, 'x²'], [c, '']]) : E([[a, 'x'], [c, '']]);
    if (tier === 'H') return { text: Q.calc('f(' + it('x') + ') = ' + rule) + '<br>Find ' + Q.calc('f(' + f(k) + ')') + '.', kind: 'number', answer: ans,
      steps: [Q.calc('f(' + f(k) + ')') + ' means the output of the function when the input is ' + f(k) + '. Replace ' + it('x') + ' with ' + f(k) + '.', sq ? C(K + '²' + pm(c) + ' = ' + k * k + pm(c)) : C(a + ' × ' + K + pm(c) + ' = ' + f(a * k) + pm(c)), Q.calc('f(' + f(k) + ') = ' + b(f(ans)))], hint: function (given) { return given === a * k && !sq ? 'f(' + k + ') does not mean f × ' + k + '. Substitute ' + k + ' for x in the whole rule.' : null; } };
    return { text: 'A rule connects ' + it('x') + ' and ' + it('y') + ': ' + Q.calc(it('y') + ' = ' + rule) + '<br>What is ' + it('y') + ' when ' + it('x') + ' = ' + k + '?', kind: 'number', answer: ans,
      steps: ['Replace ' + it('x') + ' with ' + k + ': ' + C(a + ' × ' + k + pm(c)), C(a * k + pm(c) + ' = ' + f(ans)), it('y') + ' = ' + b(f(ans))], hint: function () { return a + 'x means ' + a + ' × x.'; } };
  }
  /* ---------- reasoning ---------- */
  function findRule(tier, r) {
    var a = r.int(2, 5), c = r.int(1, 6), xs = r.shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3).sort(function (p, q) { return p - q; });
    var table = xs.map(function (x) { return x + ' → ' + (a * x + c); }).join(', &nbsp; ');
    var right = '§× ' + a + ', then + ' + c, wrongs = ['§+ ' + c + ', then × ' + a, '§× ' + (a + 1) + ', then + ' + (c - 1 || 2), '§+ ' + (a * xs[0] + c - xs[0]), '§× ' + a + ', then − ' + c];
    return mcq(r, 'A function machine gives these results (input → output):<br>' + Q.calc(table) + '<br>Which rule does the machine use?', right, wrongs,
      ['When the input goes up by 1 the output goes up by ' + a + ', so the machine multiplies by ' + a + '.', 'Test with the first pair: ' + C(xs[0] + ' × ' + a + ' = ' + a * xs[0]) + ', and ' + (a * xs[0] + c) + ' is ' + c + ' more.', 'The rule is ' + b('× ' + a + ', then + ' + c) + '. It works for all three pairs.'], 'A rule must work for every pair, not just the first one.');
  }
  function order(tier, r) {
    var a = r.int(2, 5), c = r.int(2, 6), x = r.int(2, 9), A = a * x + c, B = a * (x + c);
    return { text: 'Machine A does ' + b('× ' + a + ', then + ' + c) + '. Machine B does ' + b('+ ' + c + ', then × ' + a) + '.<br>The same input, ' + x + ', goes into both. What is the difference between the two outputs?', kind: 'number', answer: B - A,
      steps: ['Machine A: ' + C(x + ' × ' + a + ' = ' + a * x) + ', then ' + C(a * x + ' + ' + c + ' = ' + A), 'Machine B: ' + C(x + ' + ' + c + ' = ' + (x + c)) + ', then ' + C((x + c) + ' × ' + a + ' = ' + B), 'Difference: ' + C(B + ' − ' + A + ' = ' + b(B - A)) + '. The order of the operations matters.'], hint: function (given) { return given === 0 ? 'The machines use the same operations in a different order, and that changes the output.' : null; } };
  }
  function third(tier, r) {
    if (tier === 'H') {
      var a = r.int(2, 5), c = r.nz(-6, 6), d = r.int(1, 5), k = r.int(1, 5), inner = k + d, ans = a * inner + c;
      return { text: Q.calc('f(' + it('x') + ') = ' + E([[a, 'x'], [c, '']])) + ' and ' + Q.calc('g(' + it('x') + ') = ' + E([[1, 'x'], [d, '']])) + '<br>Find ' + Q.calc('fg(' + k + ')') + '.', kind: 'number', answer: ans,
        steps: [Q.calc('fg(' + k + ')') + ' means do g first, then put the result into f. The function nearest the bracket goes first.', Q.calc('g(' + k + ') = ' + k + ' + ' + d + ' = ' + inner), Q.calc('f(' + inner + ') = ' + a + ' × ' + inner + pm(c) + ' = ' + b(f(ans)))], hint: function (given) { return given === a * k + c + d ? 'That is gf(' + k + '): f first, then g. For fg, do g first.' : null; } };
    }
    var m = r.int(2, 4), bb = (m - 1) * r.int(2, 6), x = bb / (m - 1);
    return { text: 'A function machine does ' + b('× ' + m + ', then − ' + bb) + '.<br>For one input, the output is the same as the input. What is that input?', kind: 'number', answer: x,
      steps: ['Try some inputs and compare. Input ' + (x - 1) + ' gives ' + f(m * (x - 1) - bb) + '. Input ' + (x + 1) + ' gives ' + f(m * (x + 1) - bb) + '.', 'The output is too small for ' + (x - 1) + ' and too big for ' + (x + 1) + ', so try the number in between.', C(x + ' × ' + m + ' − ' + bb + ' = ' + x) + '. The input is ' + b(x) + '.'], hint: function () { return 'Try a few inputs and see whether the output is bigger or smaller than the input.'; } };
  }
  /* ---------- problem solving ---------- */
  function plumber(tier, r) {
    var call = r.int(3, 8) * 5, rate = r.int(4, 9) * 5, h = r.int(2, tier === 'H' ? 9 : 5);
    return { text: 'A plumber charges a £' + call + ' call-out fee plus £' + rate + ' for each hour of work.<br>A job costs £' + (call + rate * h) + '. How many hours did it take?', kind: 'number', unit: 'hours', answer: h,
      steps: ['The cost is a function machine: hours × ' + rate + ', then + ' + call + '. Work backwards.', 'Take off the call-out fee: ' + C((call + rate * h) + ' − ' + call + ' = ' + rate * h), 'Divide by the hourly rate: ' + C(rate * h + ' ÷ ' + rate + ' = ' + b(h))], hint: function () { return 'Undo the fee first, then the hourly rate.'; } };
  }
  function phone(tier, r) {
    var fixed = r.int(5, 15), per = r.int(2, 5), gb = r.int(3, tier === 'H' ? 30 : 12), ans = fixed + per * gb;
    return { text: 'A phone plan costs £' + fixed + ' a month plus £' + per + ' for every gigabyte of data used.<br>How much is the bill for a month when ' + gb + ' gigabytes are used?', kind: 'number', prefix: '£', answer: ans,
      steps: ['The rule is: gigabytes × ' + per + ', then + ' + fixed + '.', C(gb + ' × ' + per + ' = ' + per * gb), C(per * gb + ' + ' + fixed + ' = ' + ans) + ', so the bill is ' + b('£' + ans) + '.'], hint: function (given) { return given === (fixed + per) * gb ? 'The £' + fixed + ' is paid once, not for every gigabyte.' : null; } };
  }
  function money(tier, r) {
    var rate = r.int(2, 9), fee = r.int(2, 9), pounds = r.int(2, tier === 'H' ? 40 : 15) * 10, out = pounds * rate - fee;
    return { text: 'A travel shop changes pounds into another currency. It multiplies the number of pounds by ' + rate + ', then takes off a fee of ' + fee + ' units.<br>Zoe receives ' + f(out) + ' units. How many pounds did she change?', kind: 'number', prefix: '£', answer: pounds,
      steps: ['Work backwards. Add the fee back on: ' + C(f(out) + ' + ' + fee + ' = ' + f(out + fee)), 'Divide by ' + rate + ': ' + C(f(out + fee) + ' ÷ ' + rate + ' = ' + pounds), 'She changed ' + b('£' + pounds) + '.'], hint: function () { return 'Undo the fee first, then undo the multiplication.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Inputs and outputs', gens: [output, input, notation] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Find and compare rules', gens: [findRule, order, third] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Functions in real situations', gens: [plumber, phone, money] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
