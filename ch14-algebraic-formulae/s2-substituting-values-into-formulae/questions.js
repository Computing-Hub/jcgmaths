/* Question generators for 14.2 Substituting values into formulae. */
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
  function d(n, places) { var s = (n / Math.pow(10, places)).toFixed(places); return s.indexOf('.') === -1 ? s : s.replace(/0+$/, '').replace(/\.$/, ''); }
  function A(s) { return K(it(s)); }                 // algebra with italic letters
  function I(s) { return '<i>' + s + '</i>'; }       // one italic letter (capital or lower case)
  function F2(top, bottom) { return K(fr(top, bottom)); }
  function sg(n) { return n < 0 ? '(' + f(n) + ')' : String(n); }
  /* ---------- fluency ---------- */
  function vuat(tier, r) {
    var u = r.int(0, 20), a = tier === 'H' ? r.nz(-6, 9) : r.int(2, 9), t = r.int(2, 10);
    return { text: 'Use the formula ' + A('v = u + at') + ' to find ' + I('v') + ' when ' + I('u') + ' = ' + u + ', ' + I('a') + ' = ' + f(a) + ' and ' + I('t') + ' = ' + t + '.', kind: 'number', answer: u + a * t,
      steps: ['Substitute: ' + K(I('v') + ' = ' + u + ' + ' + sg(a) + ' × ' + t), 'Multiply first: ' + K(I('v') + ' = ' + u + ' + ' + sg(a * t)), I('v') + ' = ' + b(f(u + a * t))], hint: function (given) { return given === (u + a) * t ? 'Multiply a by t before adding u.' : null; } };
  }
  function triangle(tier, r) {
    var bb = r.int(2, 15), h = r.int(2, 12); if (bb * h % 2 && tier !== 'H') bb += 1;
    return { text: 'The area of a triangle is ' + K(I('A') + ' = ' + fr(1, 2) + I('b') + I('h')) + '.<br>Find ' + I('A') + ' when ' + I('b') + ' = ' + bb + ' and ' + I('h') + ' = ' + h + '.', kind: 'number', answer: bb * h / 2,
      steps: ['Substitute: ' + K(I('A') + ' = ' + fr(1, 2) + ' × ' + bb + ' × ' + h), K(bb + ' × ' + h + ' = ' + bb * h) + ', and half of that is ' + bb * h / 2 + '.', I('A') + ' = ' + b(bb * h / 2)], hint: function (given) { return given === bb * h ? 'Remember to halve.' : null; } };
  }
  function square(tier, r) {
    var k = r.int(2, 6), x = tier === 'H' ? r.nz(-6, 6) : r.int(2, 7), c = r.int(1, 12);
    return { text: 'Find the value of ' + A(k + 'x² + ' + c) + ' when ' + I('x') + ' = ' + f(x) + '.', kind: 'number', answer: k * x * x + c,
      steps: ['Square first: ' + K(sg(x) + '² = ' + x * x) + (x < 0 ? ' (a negative squared is positive)' : ''), 'Then multiply by ' + k + ': ' + K(k + ' × ' + x * x + ' = ' + k * x * x), 'Then add ' + c + ': ' + b(k * x * x + c)], hint: function (given) { return given === k * k * x * x + c ? 'Only the x is squared, not the ' + k + '. Square first, then multiply by ' + k + '.' : null; } };
  }
  function suvat(tier, r) {
    if (tier !== 'H') { var l = r.int(3, 15), w = r.int(2, 9);
      return { text: 'The perimeter of a rectangle is ' + A('P = 2l + 2w') + '.<br>Find ' + I('P') + ' when ' + I('l') + ' = ' + l + ' and ' + I('w') + ' = ' + w + '.', kind: 'number', answer: 2 * l + 2 * w,
        steps: ['Substitute: ' + K(I('P') + ' = 2 × ' + l + ' + 2 × ' + w), K(2 * l + ' + ' + 2 * w), I('P') + ' = ' + b(2 * l + 2 * w)], hint: function () { return 'Work out each multiplication, then add.'; } }; }
    var u = r.int(0, 12), a = r.pick([2, 4, 6, 8, 10, -2, -4]), t = r.int(2, 6), s = u * t + a * t * t / 2;
    return { text: 'Use ' + K(I('s') + ' = ' + I('u') + I('t') + ' + ' + fr(1, 2) + I('a') + I('t') + '²') + ' to find ' + I('s') + ' when ' + I('u') + ' = ' + u + ', ' + I('a') + ' = ' + f(a) + ' and ' + I('t') + ' = ' + t + '.', kind: 'number', answer: s,
      steps: ['Substitute: ' + K(I('s') + ' = ' + u + ' × ' + t + ' + ' + fr(1, 2) + ' × ' + sg(a) + ' × ' + t + '²'), 'Square first: ' + t + '² = ' + t * t + '. Then ' + K(u * t + ' + ' + fr(1, 2) + ' × ' + sg(a) + ' × ' + t * t + ' = ' + u * t + ' + ' + sg(a * t * t / 2)), I('s') + ' = ' + b(f(s))], hint: function () { return 'Square t first, then do the multiplications, then add.'; } };
  }
  /* ---------- reasoning ---------- */
  function spotError(tier, r) {
    var k = r.int(2, 5), x = r.int(2, 6), name = r.pick(Q.NAMES);
    return mcq(r, name + ' works out ' + A(k + 'x²') + ' when ' + I('x') + ' = ' + x + ' and gets ' + k * k * x * x + '.<br>What has she done wrong?', '§She multiplied by ' + k + ' before squaring', ['§She squared before multiplying by ' + k, '§She added instead of multiplying', '§Nothing, ' + k * k * x * x + ' is correct'],
      [A(k + 'x²') + ' means ' + k + ' × ' + I('x') + '². Only the ' + I('x') + ' is squared.', 'Correct: ' + K(x + '² = ' + x * x) + ', then ' + K(k + ' × ' + x * x + ' = ' + k * x * x) + '.', name + ' worked out ' + K('(' + k + ' × ' + x + ')² = ' + k * k * x * x) + ': ' + b('she multiplied by ' + k + ' before squaring') + '.'], 'Powers are worked out before multiplication.');
  }
  function negative(tier, r) {
    var a = r.int(2, 6), x = -r.int(2, 6), c = r.int(1, 9);
    return { text: 'Find the value of ' + A(c + ' − ' + a + 'x') + ' when ' + I('x') + ' = ' + f(x) + '.', kind: 'number', answer: c - a * x,
      steps: ['Substitute, using a bracket for the negative number: ' + K(c + ' − ' + a + ' × ' + sg(x)), K(a + ' × ' + sg(x) + ' = ' + f(a * x)) + ', so the calculation is ' + K(c + ' − ' + sg(a * x)), 'Subtracting a negative is adding: ' + K(c + ' + ' + (-a * x) + ' = ' + b(c - a * x))], hint: function (given) { return given === c + a * x ? 'Subtracting a negative number makes the total bigger.' : null; } };
  }
  function whichBigger(tier, r) {
    var x = r.pick([-3, -2, 2, 3, 4, 5]), e1 = 2 * x, e2 = x * x, e3 = x + 2, vals = [e1, e2, e3], labels = [A('2x'), A('x²'), A('x + 2')];
    var mx = Math.max.apply(null, vals); if (vals.filter(function (v) { return v === mx; }).length > 1) return whichBigger(tier, r);
    var idx = vals.indexOf(mx);
    return mcq(r, 'When ' + I('x') + ' = ' + f(x) + ', which of these has the greatest value?', labels[idx], labels.filter(function (l, i) { return i !== idx; }),
      ['Substitute ' + I('x') + ' = ' + f(x) + ' into each one.', A('2x') + ' = ' + f(e1) + ', ' + A('x²') + ' = ' + e2 + ', ' + A('x + 2') + ' = ' + f(e3) + '.', 'The greatest is ' + b(labels[idx]) + '.'], 'Work out the value of each expression.');
  }
  /* ---------- problem solving ---------- */
  function temperature(tier, r) {
    var c = r.int(tier === 'H' ? -4 : 1, 8) * 5;
    return { text: 'The formula ' + K(I('F') + ' = 1.8' + I('C') + ' + 32') + ' converts degrees Celsius to degrees Fahrenheit.<br>Convert ' + f(c) + ' °C to Fahrenheit.', kind: 'number', unit: '°F', answer: 1.8 * c + 32,
      steps: ['Substitute ' + I('C') + ' = ' + f(c) + ': ' + K(I('F') + ' = 1.8 × ' + sg(c) + ' + 32'), K('1.8 × ' + sg(c) + ' = ' + f(Math.round(18 * c) / 10)), K(sg(Math.round(18 * c) / 10) + ' + 32 = ' + b(f(Math.round(18 * c) / 10 + 32)))], hint: function () { return 'Multiply by 1.8 first, then add 32.'; } };
  }
  function findT(tier, r) {
    var u = r.int(2, 15), a = r.int(2, 6), t = r.int(2, 9), v = u + a * t;
    return { text: 'In the formula ' + A('v = u + at') + ', ' + I('v') + ' = ' + v + ', ' + I('u') + ' = ' + u + ' and ' + I('a') + ' = ' + a + '.<br>Find the value of ' + I('t') + '.', kind: 'number', answer: t,
      steps: ['Substitute the values you know: ' + K(v + ' = ' + u + ' + ' + a + I('t')), 'This is an equation in ' + I('t') + '. Subtract ' + u + ': ' + K(v - u + ' = ' + a + I('t')), 'Divide by ' + a + ': ' + I('t') + ' = ' + b(t)], hint: function () { return 'Substitute first, then solve the equation you get.'; } };
  }
  function cooking(tier, r) {
    var per = r.pick([20, 25, 30, 40]), extra = r.pick([15, 20, 25, 30]), kg = r.int(2, 6), half = tier === 'H', kgv = half ? kg * 2 + 1 : kg * 2, mins = per * kgv / 2 + extra;
    return { text: 'The cooking time for a joint of meat is ' + K(I('T') + ' = ' + per + I('w') + ' + ' + extra) + ', where ' + I('T') + ' is the time in minutes and ' + I('w') + ' is the mass in kilograms.<br>How many minutes does a ' + d(kgv * 5, 1) + ' kg joint take?', kind: 'number', unit: 'minutes', answer: mins,
      steps: ['Substitute ' + I('w') + ' = ' + d(kgv * 5, 1) + ': ' + K(I('T') + ' = ' + per + ' × ' + d(kgv * 5, 1) + ' + ' + extra), K(per * kgv / 2 + ' + ' + extra), b(mins) + ' minutes'], hint: function () { return 'Multiply the mass by ' + per + ', then add ' + extra + '.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Substitute and evaluate', gens: [vuat, triangle, square, suvat] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Order of operations and negatives', gens: [spotError, negative, whichBigger] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Formulae in context', gens: [temperature, findT, cooking] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
