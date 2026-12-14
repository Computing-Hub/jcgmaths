/* Question generators for 8.1 Linear equations. */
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
  function lin(a, c) { return E([[a, 'x'], [c, '']]); }
  function eq(l, rr) { return Q.calc(l + ' = ' + rr); }
  function X(tier, r) { return tier === 'H' ? r.nz(-9, 12) : r.int(1, 12); }
  /* ---------- fluency ---------- */
  function twoStep(tier, r) {
    var a = r.int(2, 9), x = X(tier, r), bb = r.nz(-12, 12), c = a * x + bb;
    return { text: 'Solve ' + eq(lin(a, bb), f(c)), kind: 'number', answer: x,
      steps: ['Undo the ' + (bb < 0 ? '− ' : '+ ') + Math.abs(bb) + ' first: ' + (bb < 0 ? 'add ' : 'subtract ') + Math.abs(bb) + ' on both sides. ' + eq(lin(a, 0), f(c - bb)), 'Undo the multiplication: divide both sides by ' + a + '. ' + C(f(c - bb) + ' ÷ ' + a + ' = ' + f(x)), it('x') + ' = ' + b(f(x)) + '. Check: ' + C(a + ' × ' + sg(x) + pm(bb) + ' = ' + f(c))], hint: function (given) { return Math.abs(given - (c + bb) / a) < 1e-9 ? 'To undo ' + (bb < 0 ? 'subtracting' : 'adding') + ' ' + Math.abs(bb) + ', do the opposite on both sides.' : null; } };
  }
  function bothSides(tier, r) {
    var c = r.int(1, 5), a = c + r.int(1, 6), x = X(tier, r), bb = r.nz(-9, 9), d = (a - c) * x + bb;
    return { text: 'Solve ' + eq(lin(a, bb), lin(c, d)), kind: 'number', answer: x,
      steps: ['Collect the ' + it('x') + ' terms on one side: subtract ' + C((c === 1 ? '' : c) + 'x') + ' from both sides. ' + eq(lin(a - c, bb), f(d)), (bb < 0 ? 'Add ' : 'Subtract ') + Math.abs(bb) + ' on both sides: ' + eq(lin(a - c, 0), f(d - bb)), 'Divide by ' + (a - c) + ': ' + it('x') + ' = ' + b(f(x)) + '. Check: left ' + f(a * x + bb) + ', right ' + f(c * x + d) + '.'], hint: function () { return 'Start by subtracting the smaller x term from both sides.'; } };
  }
  function brackets(tier, r) {
    var a = r.int(2, 7), x = X(tier, r), bb = r.nz(-9, 9), c = a * (x + bb);
    return { text: 'Solve ' + C(a + '(x' + pm(bb) + ') = ' + f(c)), kind: 'number', answer: x,
      steps: ['Divide both sides by ' + a + ' (or expand the bracket first): ' + C('x' + pm(bb) + ' = ' + f(c / a)), (bb < 0 ? 'Add ' : 'Subtract ') + Math.abs(bb) + ' on both sides: ' + C('x = ' + f(c / a) + pm(-bb)), it('x') + ' = ' + b(f(x))], hint: function (given) { return Math.abs(given - (c - bb) / a) < 1e-9 ? 'The ' + a + ' multiplies everything in the bracket, including the ' + f(bb) + '.' : null; } };
  }
  function fractional(tier, r) {
    if (tier !== 'H') return twoStep(tier, r);
    var a = r.int(2, 6), bb = r.nz(-8, 8), c = r.int(2, 9), x = a * c - bb;
    return { text: 'Solve ' + fr(it('x' + pm(bb)), a) + ' = ' + c, kind: 'number', answer: x,
      steps: ['The whole of ' + C('x' + pm(bb)) + ' is divided by ' + a + '. Undo that first: multiply both sides by ' + a + '. ' + C('x' + pm(bb) + ' = ' + a * c), (bb < 0 ? 'Add ' : 'Subtract ') + Math.abs(bb) + ' on both sides.', it('x') + ' = ' + b(f(x))], hint: function () { return 'Multiply both sides by the denominator first.'; } };
  }
  /* ---------- reasoning ---------- */
  function firstStep(tier, r) {
    var a = r.int(2, 9), bb = r.int(1, 12), c = a * r.int(2, 9) + bb;
    return mcq(r, 'To solve ' + eq(lin(a, bb), c) + ', what is the best first step?', '§Subtract ' + bb + ' from both sides', ['§Subtract ' + bb + ' from the left side only', '§Add ' + bb + ' to both sides', '§Divide ' + it(a + 'x') + ' by ' + a + ' and leave the rest'],
      ['An equation is a balance. Whatever is done to one side must be done to the other.', 'The ' + it('x') + ' has been multiplied by ' + a + ' and then had ' + bb + ' added. Undo the last operation first.', b('Subtract ' + bb + ' from both sides') + ', giving ' + eq(lin(a, 0), c - bb) + '.'], 'Undo the operations in reverse order, on both sides.');
  }
  function whichEquation(tier, r) {
    var k = r.int(2, 9), a = r.int(2, 6), bb = r.int(1, 9);
    return mcq(r, 'Which equation has the solution ' + C('x = ' + k) + '?', lin(a, bb) + ' = ' + (a * k + bb), [lin(a, bb) + ' = ' + (a * (k + 1) + bb), lin(a, -bb) + ' = ' + (a * k + bb), lin(a + 1, bb) + ' = ' + (a * k + bb)],
      ['A solution makes both sides equal. Substitute ' + it('x') + ' = ' + k + ' into each equation.', 'For ' + eq(lin(a, bb), a * k + bb) + ': ' + C(a + ' × ' + k + ' + ' + bb + ' = ' + (a * k + bb)) + '. Both sides match.', 'The equation is ' + b(eq(lin(a, bb), a * k + bb)) + '.'], 'Substitute the value into the left side of each equation.');
  }
  function bracketSlip(tier, r) {
    var a = r.int(2, 6), bb = r.int(1, 8), x = r.int(1, 9), c = a * (x + bb), name = r.pick(Q.NAMES);
    return { text: name + ' solves ' + C(a + '(x + ' + bb + ') = ' + c) + '. Her first line is ' + C(a + 'x + ' + bb + ' = ' + c) + '.<br>She has made a mistake. What is the correct solution?', kind: 'number', answer: x,
      steps: [name + ' multiplied the ' + it('x') + ' by ' + a + ' but not the ' + bb + '. The correct expansion is ' + C(a + 'x + ' + a * bb + ' = ' + c), 'Subtract ' + a * bb + ': ' + C(a + 'x = ' + (c - a * bb)), 'Divide by ' + a + ': ' + it('x') + ' = ' + b(x)], hint: function () { return 'Expand the bracket correctly, or divide both sides by ' + a + ' first.'; } };
  }
  /* ---------- problem solving ---------- */
  function perimeter(tier, r) {
    var a = r.int(2, 9), x = r.int(3, tier === 'H' ? 25 : 12), P = 2 * (x + a) + 2 * x;
    return { text: 'A rectangle is ' + it('x') + ' cm wide and ' + C('x + ' + a) + ' cm long. Its perimeter is ' + P + ' cm.<br>Find the value of ' + it('x') + '.', kind: 'number', answer: x,
      steps: ['Perimeter: two widths and two lengths. ' + C('2x + 2(x + ' + a + ') = ' + P), 'Expand and simplify: ' + C('4x + ' + 2 * a + ' = ' + P), 'Subtract ' + 2 * a + ' and divide by 4: ' + C((P - 2 * a) + ' ÷ 4') + ', so ' + it('x') + ' = ' + b(x)], hint: function (given) { return given === (P - a) / 2 ? 'A rectangle has four sides: two of each length.' : null; } };
  }
  function ages(tier, r) {
    var d = r.int(2, 9), m = r.int(2, 3), x = r.int(4, 14), S = x + (x + d) + m * x;
    return { text: 'Ana is ' + it('x') + ' years old. Ben is ' + d + ' years older than Ana. Cara is ' + (m === 2 ? 'twice' : 'three times') + ' as old as Ana. Their ages add up to ' + S + '.<br>How old is Ana?', kind: 'number', answer: x,
      steps: ['Ana: ' + C('x') + '. Ben: ' + C('x + ' + d) + '. Cara: ' + C(m + 'x') + '.', 'Total: ' + C('x + x + ' + d + ' + ' + m + 'x = ' + S) + ', which simplifies to ' + C((m + 2) + 'x + ' + d + ' = ' + S), C((m + 2) + 'x = ' + (S - d)) + ', so ' + it('x') + ' = ' + b(x) + '. Ana is ' + x + '.'], hint: function () { return 'Write each age using x, add them, and set the total equal to ' + S + '.'; } };
  }
  function consecutive(tier, r) {
    var n = r.int(5, tier === 'H' ? 60 : 25), S = 3 * n + 3;
    return { text: 'Three consecutive whole numbers add up to ' + S + '.<br>What is the smallest of the three?', kind: 'number', answer: n,
      steps: ['Call the numbers ' + C('n') + ', ' + C('n + 1') + ' and ' + C('n + 2') + '.', 'Their sum: ' + C('3n + 3 = ' + S), C('3n = ' + (S - 3)) + ', so the smallest number is ' + b(n) + '. The numbers are ' + n + ', ' + (n + 1) + ', ' + (n + 2) + '.'], hint: function (given) { return given === n + 1 ? 'That is the middle number.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Solve linear equations', gens: [twoStep, bothSides, brackets, fractional] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Keep the balance', gens: [firstStep, whichEquation, bracketSlip] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Form an equation, then solve', gens: [perimeter, ages, consecutive] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
