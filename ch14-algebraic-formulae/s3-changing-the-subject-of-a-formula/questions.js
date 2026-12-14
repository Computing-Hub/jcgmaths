/* Question generators for 14.3 Changing the subject of a formula. */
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
  function eq(l, rr) { return '§' + K(l + ' = ' + rr); }
  /* ---------- fluency ---------- */
  function oneStep(tier, r) {
    var k = r.int(2, 9), t = r.pick([
      [I('y') + ' = ' + I('x') + ' + ' + k, I('x'), I('y') + ' − ' + k, [I('y') + ' + ' + k, k + ' − ' + I('y'), fr(I('y'), k)], 'Subtract ' + k + ' from both sides.'],
      [I('y') + ' = ' + I('x') + ' − ' + k, I('x'), I('y') + ' + ' + k, [I('y') + ' − ' + k, k + ' − ' + I('y'), k + I('y')], 'Add ' + k + ' to both sides.'],
      [I('y') + ' = ' + k + I('x'), I('x'), fr(I('y'), k), [k + I('y'), I('y') + ' − ' + k, fr(k, I('y'))], 'Divide both sides by ' + k + '.'],
      [I('A') + ' = ' + I('l') + I('w'), I('l'), fr(I('A'), I('w')), [I('A') + I('w'), I('A') + ' − ' + I('w'), fr(I('w'), I('A'))], 'Divide both sides by ' + I('w') + '.'],
      [I('y') + ' = ' + fr(I('x'), k), I('x'), k + I('y'), [fr(I('y'), k), I('y') + ' + ' + k, fr(k, I('y'))], 'Multiply both sides by ' + k + '.'],
      [I('C') + ' = π' + I('d'), I('d'), fr(I('C'), 'π'), ['π' + I('C'), I('C') + ' − π', fr('π', I('C'))], 'Divide both sides by π.']]);
    return mcq(r, 'Make ' + t[1] + ' the subject of ' + K(t[0]) + '.', eq(t[1], t[2]), t[3].map(function (w) { return eq(t[1], w); }),
      ['The aim is to get ' + t[1] + ' on its own. Undo what has been done to it.', t[4], b(K(t[1] + ' = ' + t[2]))], 'What has been done to ' + t[1].replace(/<[^>]+>/g, '') + '? Do the opposite to both sides.');
  }
  function twoStep(tier, r) {
    var a = r.int(2, 9), c = r.int(1, 9), t = r.pick([
      [I('y') + ' = ' + a + I('x') + ' + ' + c, I('x'), fr(I('y') + ' − ' + c, a), [fr(I('y'), a) + ' − ' + c, fr(I('y') + ' + ' + c, a), a + I('y') + ' − ' + c], 'Subtract ' + c + ' from both sides: ' + K(I('y') + ' − ' + c + ' = ' + a + I('x')), 'Divide both sides by ' + a + '.'],
      [I('y') + ' = ' + a + I('x') + ' − ' + c, I('x'), fr(I('y') + ' + ' + c, a), [fr(I('y'), a) + ' + ' + c, fr(I('y') + ' − ' + c, a), a + I('y') + ' + ' + c], 'Add ' + c + ' to both sides: ' + K(I('y') + ' + ' + c + ' = ' + a + I('x')), 'Divide both sides by ' + a + '.'],
      [I('v') + ' = ' + I('u') + ' + ' + I('a') + I('t'), I('a'), fr(I('v') + ' − ' + I('u'), I('t')), [fr(I('v'), I('t')) + ' − ' + I('u'), fr(I('v') + ' + ' + I('u'), I('t')), I('t') + '(' + I('v') + ' − ' + I('u') + ')'], 'Subtract ' + I('u') + ' from both sides: ' + K(I('v') + ' − ' + I('u') + ' = ' + I('a') + I('t')), 'Divide both sides by ' + I('t') + '.'],
      [I('y') + ' = ' + fr(I('x'), a) + ' + ' + c, I('x'), a + '(' + I('y') + ' − ' + c + ')', [a + I('y') + ' − ' + c, fr(I('y') + ' − ' + c, a), a + '(' + I('y') + ' + ' + c + ')'], 'Subtract ' + c + ' from both sides: ' + K(I('y') + ' − ' + c + ' = ' + fr(I('x'), a)), 'Multiply both sides by ' + a + '. The whole of the left side is multiplied, so it needs a bracket.'],
      [I('P') + ' = 2' + I('l') + ' + 2' + I('w'), I('l'), fr(I('P') + ' − 2' + I('w'), 2), [fr(I('P'), 2) + ' − 2' + I('w'), fr(I('P') + ' + 2' + I('w'), 2), I('P') + ' − ' + I('w')], 'Subtract 2' + I('w') + ' from both sides: ' + K(I('P') + ' − 2' + I('w') + ' = 2' + I('l')), 'Divide both sides by 2.']]);
    return mcq(r, 'Make ' + t[1] + ' the subject of ' + K(t[0]) + '.', eq(t[1], t[2]), t[3].map(function (w) { return eq(t[1], w); }),
      [t[4], t[5], b(K(t[1] + ' = ' + t[2]))], 'Undo the operations in reverse order: the last thing done is the first to be undone.');
  }
  function powers(tier, r) {
    if (tier !== 'H') return twoStep(tier, r);
    var k = r.int(2, 9), t = r.pick([
      [I('A') + ' = π' + I('r') + '²', I('r'), '√' + fr(I('A'), 'π'), [fr('√' + I('A'), 'π'), fr(I('A') + '²', 'π'), '√(' + I('A') + 'π)'], 'Divide both sides by π: ' + K(fr(I('A'), 'π') + ' = ' + I('r') + '²'), 'Take the square root of both sides.'],
      [I('y') + ' = ' + I('x') + '² + ' + k, I('x'), '√(' + I('y') + ' − ' + k + ')', ['√' + I('y') + ' − ' + k, '(' + I('y') + ' − ' + k + ')²', '√(' + I('y') + ' + ' + k + ')'], 'Subtract ' + k + ' from both sides: ' + K(I('y') + ' − ' + k + ' = ' + I('x') + '²'), 'Take the square root of the whole of the left side.'],
      [I('y') + ' = √' + I('x') + ' − ' + k, I('x'), '(' + I('y') + ' + ' + k + ')²', [I('y') + '² + ' + k, '√(' + I('y') + ' + ' + k + ')', '(' + I('y') + ' − ' + k + ')²'], 'Add ' + k + ' to both sides: ' + K(I('y') + ' + ' + k + ' = √' + I('x')), 'Square both sides. The whole of the left side is squared.'],
      [I('E') + ' = ' + fr(1, 2) + I('m') + I('v') + '²', I('v'), '√' + fr('2' + I('E'), I('m')), ['√' + fr(I('E'), '2' + I('m')), fr('2' + I('E'), I('m')), fr('√(2' + I('E') + ')', I('m'))], 'Multiply both sides by 2 and divide by ' + I('m') + ': ' + K(fr('2' + I('E'), I('m')) + ' = ' + I('v') + '²'), 'Take the square root of both sides.'],
      [I('a') + I('x') + ' + ' + k + ' = ' + I('b') + I('x') + ' + ' + I('c'), I('x'), fr(I('c') + ' − ' + k, I('a') + ' − ' + I('b')), [fr(I('c') + ' − ' + k, I('a') + ' + ' + I('b')), fr(I('c') + ' + ' + k, I('a') + ' − ' + I('b')), fr(I('a') + ' − ' + I('b'), I('c') + ' − ' + k)], I('x') + ' appears twice. Collect the ' + I('x') + ' terms on one side: ' + K(I('a') + I('x') + ' − ' + I('b') + I('x') + ' = ' + I('c') + ' − ' + k), 'Factorise: ' + K(I('x') + '(' + I('a') + ' − ' + I('b') + ') = ' + I('c') + ' − ' + k) + ', then divide by the bracket.']]);
    return mcq(r, 'Make ' + t[1] + ' the subject of ' + K(t[0]) + '.', eq(t[1], t[2]), t[3].map(function (w) { return eq(t[1], w); }),
      [t[4], t[5], b(K(t[1] + ' = ' + t[2]))], 'Isolate the term containing the subject first, then undo the power or root.');
  }
  /* ---------- reasoning ---------- */
  function firstStep(tier, r) {
    var a = r.int(2, 9), c = r.int(1, 9);
    return mcq(r, 'To make ' + I('x') + ' the subject of ' + K(I('y') + ' = ' + a + I('x') + ' + ' + c) + ', what is the best first step?', '§Subtract ' + c + ' from both sides', ['§Divide the ' + a + I('x') + ' by ' + a + ' only', '§Add ' + c + ' to both sides', '§Multiply both sides by ' + a],
      [I('x') + ' has been multiplied by ' + a + ', and then ' + c + ' has been added.', 'Undo the last operation first.', b('Subtract ' + c + ' from both sides') + ', giving ' + K(I('y') + ' − ' + c + ' = ' + a + I('x')) + '.'], 'Undo the operations in reverse order.');
  }
  function checkNumbers(tier, r) {
    var a = r.int(2, 5), c = r.int(1, 9), x = r.int(2, 9), y = a * x + c;
    return { text: 'The formula ' + K(I('y') + ' = ' + a + I('x') + ' + ' + c) + ' rearranges to ' + K(I('x') + ' = ' + fr(I('y') + ' − ' + c, a)) + '.<br>Use the rearranged formula to find ' + I('x') + ' when ' + I('y') + ' = ' + y + '.', kind: 'number', answer: x,
      steps: ['Substitute ' + I('y') + ' = ' + y + ': ' + K(I('x') + ' = ' + fr(y + ' − ' + c, a)), 'Work out the top first: ' + K(y + ' − ' + c + ' = ' + (y - c)), K((y - c) + ' ÷ ' + a + ' = ' + b(x)) + '. Check with the original: ' + K(a + ' × ' + x + ' + ' + c + ' = ' + y) + '.'], hint: function () { return 'Work out the numerator before dividing.'; } };
  }
  function equivalent(tier, r) {
    var a = r.int(2, 9);
    return mcq(r, 'Which formula is ' + b('not') + ' a correct rearrangement of ' + K(I('y') + ' = ' + a + I('x')) + '?', eq(I('x'), a + I('y')), [eq(I('x'), fr(I('y'), a)), eq(a + I('x'), I('y')), eq(fr(I('y'), I('x')), a)],
      ['Test each with numbers. If ' + I('x') + ' = 2 then ' + I('y') + ' = ' + 2 * a + '.', K(I('x') + ' = ' + a + I('y')) + ' would give ' + K(a + ' × ' + 2 * a + ' = ' + 2 * a * a) + ', which is not 2.', b(K(I('x') + ' = ' + a + I('y'))) + ' is not a correct rearrangement. The other three are all true for ' + I('x') + ' = 2, ' + I('y') + ' = ' + 2 * a + '.'], 'Pick simple numbers that fit the original formula and test each option.');
  }
  /* ---------- problem solving ---------- */
  function celsius(tier, r) {
    var c = r.int(tier === 'H' ? -4 : 0, 8) * 5, fv = 1.8 * c + 32;
    return { text: 'Temperatures are converted with ' + K(I('F') + ' = 1.8' + I('C') + ' + 32') + '.<br>Rearrange the formula to find the temperature in °C when it is ' + f(fv) + ' °F.', kind: 'number', unit: '°C', answer: c,
      steps: ['Make ' + I('C') + ' the subject. Subtract 32: ' + K(I('F') + ' − 32 = 1.8' + I('C')) + '. Divide by 1.8: ' + K(I('C') + ' = ' + fr(I('F') + ' − 32', '1.8')), 'Substitute: ' + K(fr(f(fv) + ' − 32', '1.8') + ' = ' + fr(f(fv - 32), '1.8')), I('C') + ' = ' + b(f(c))], hint: function () { return 'Subtract 32 first, then divide by 1.8.'; } };
  }
  function width(tier, r) {
    var l = r.int(5, 20), w = r.int(2, l - 1), P = 2 * l + 2 * w;
    return { text: 'The perimeter of a rectangle is ' + A('P = 2l + 2w') + '.<br>A rectangle has perimeter ' + P + ' cm and length ' + l + ' cm. Find its width.', kind: 'number', unit: 'cm', answer: w,
      steps: ['Make ' + I('w') + ' the subject: ' + K(I('P') + ' − 2' + I('l') + ' = 2' + I('w')) + ', so ' + K(I('w') + ' = ' + fr(I('P') + ' − 2' + I('l'), 2)), 'Substitute: ' + K(fr(P + ' − ' + 2 * l, 2) + ' = ' + fr(P - 2 * l, 2)), I('w') + ' = ' + b(w) + ' cm'], hint: function (given) { return given === P - 2 * l ? 'That is the two widths together. Halve it.' : null; } };
  }
  function radius(tier, r) {
    if (tier !== 'H') { var s = r.int(3, 12) * 5, t = r.int(2, 9), dist = s * t;
      return { text: 'Speed, distance and time are connected by ' + K(I('s') + ' = ' + fr(I('d'), I('t'))) + '.<br>A journey of ' + dist + ' km is made at a speed of ' + s + ' km/h. Rearrange the formula to find the time taken, in hours.', kind: 'number', unit: 'hours', answer: t,
        steps: ['Multiply both sides by ' + I('t') + ': ' + K(I('s') + I('t') + ' = ' + I('d')) + '. Divide by ' + I('s') + ': ' + K(I('t') + ' = ' + fr(I('d'), I('s'))), 'Substitute: ' + K(fr(dist, s)), I('t') + ' = ' + b(t) + ' hours'], hint: function () { return 'Rearranged, the formula is t = d ÷ s.'; } }; }
    var rr = r.int(2, 12), k = rr * rr;
    return { text: 'The area of a circle is ' + K(I('A') + ' = π' + I('r') + '²') + '.<br>A circle has an area of ' + k + 'π cm². Find its radius.', kind: 'number', unit: 'cm', answer: rr,
      steps: ['Make ' + I('r') + ' the subject: ' + K(I('r') + '² = ' + fr(I('A'), 'π')) + ', so ' + K(I('r') + ' = √' + fr(I('A'), 'π')), 'Substitute: ' + K(fr(k + 'π', 'π') + ' = ' + k) + '. The πs cancel.', I('r') + ' = √' + k + ' = ' + b(rr) + ' cm'], hint: function (given) { return given === k ? 'That is r². Take the square root.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Rearrange formulae', gens: [oneStep, twoStep, powers] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Choose steps and check', gens: [firstStep, checkNumbers, equivalent] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Rearrange, then calculate', gens: [celsius, width, radius] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
