/* Question generators for 8.4 Using graphs to solve equations. */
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
  /* ---------- fluency ---------- */
  function lineMeets(tier, r) {
    var a = r.int(2, 5), bb = r.nz(-6, 6), x = tier === 'H' ? r.nz(-5, 8) : r.int(1, 8), k = a * x + bb;
    return { text: 'The line ' + Q.calc(it('y') + ' = ' + lin(a, bb)) + ' crosses the line ' + C('y = ' + f(k)) + '.<br>What is the ' + it('x') + '-coordinate of the point where they cross?', kind: 'number', answer: x,
      steps: ['Where the lines cross they have the same ' + it('y') + ' value, so ' + Q.calc(lin(a, bb) + ' = ' + f(k)), 'Solve: ' + C(a + 'x = ' + f(k - bb)), it('x') + ' = ' + b(f(x)) + '. On a graph, read across from ' + f(k) + ' on the ' + it('y') + '-axis to the line, then down to the ' + it('x') + '-axis.'], hint: function (given) { return given === k ? 'That is the y-coordinate. Solve for x.' : null; } };
  }
  function rootsFromGraph(tier, r) {
    var u = r.nz(-6, 4), v = u + r.int(1, 6); if (v === 0) v = 1; if (u + v === 0) v++;
    var right = '§' + it('x') + ' = ' + f(u) + ' and ' + it('x') + ' = ' + f(v);
    return mcq(r, 'The graph of ' + Q.calc(it('y') + ' = ' + quad(1, -u - v, u * v)) + ' crosses the ' + it('x') + '-axis at ' + f(u) + ' and ' + f(v) + ', and crosses the ' + it('y') + '-axis at ' + f(u * v) + '.<br>What are the solutions of ' + Q.calc(quad(1, -u - v, u * v) + ' = 0') + '?', right, ['§' + it('x') + ' = ' + f(u * v) + ' only', '§' + it('x') + ' = ' + f(-u) + ' and ' + it('x') + ' = ' + f(-v), '§' + it('x') + ' = 0 and ' + it('x') + ' = ' + f(u * v)],
      ['The equation asks where ' + it('y') + ' is 0.', it('y') + ' = 0 on the ' + it('x') + '-axis, so the solutions are the ' + it('x') + ' values where the curve crosses that axis.', 'The solutions are ' + b(it('x') + ' = ' + f(u) + ' and ' + it('x') + ' = ' + f(v)) + '. The ' + it('y') + '-intercept, ' + f(u * v) + ', is the value of ' + it('y') + ' when ' + it('x') + ' = 0, which is a different thing.'], 'Solutions of “… = 0” are where the graph meets the x-axis.');
  }
  function curveMeetsLine(tier, r) {
    var k = r.int(2, tier === 'H' ? 12 : 7), c = r.int(0, 9);
    return { text: 'The curve ' + C('y = x²' + (c ? ' + ' + c : '')) + ' meets the horizontal line ' + C('y = ' + (k * k + c)) + ' at two points.<br>What is the ' + it('x') + '-coordinate of the point on the right?', kind: 'number', answer: k,
      steps: ['At the crossing points, ' + C('x²' + (c ? ' + ' + c : '') + ' = ' + (k * k + c)), (c ? 'Subtract ' + c + ': ' : '') + C('x² = ' + k * k) + ', so ' + it('x') + ' = ' + k + ' or ' + it('x') + ' = −' + k + '.', 'The point on the right has ' + it('x') + ' = ' + b(k) + '.'], hint: function (given) { return given === -k ? 'That is the point on the left.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function countSolutions(tier, r) {
    var mode = r.int(0, 2), k = [r.int(1, 20), 0, -r.int(1, 20)][mode], ans = [2, 1, 0][mode];
    return { text: 'The graph of ' + C('y = x²') + ' is a U-shaped curve whose lowest point is at (0, 0).<br>How many solutions does ' + C('x² = ' + f(k)) + ' have?', kind: 'number', answer: ans,
      steps: ['Solutions are where the curve ' + C('y = x²') + ' meets the horizontal line ' + C('y = ' + f(k)) + '.', mode === 0 ? 'The line is above the lowest point of the curve, so it cuts the curve on both sides.' : mode === 1 ? 'The line is the ' + it('x') + '-axis, which just touches the curve at its lowest point.' : 'The line is below the lowest point of the curve, so it never reaches it.', 'There ' + (ans === 1 ? 'is ' : 'are ') + b(ans) + ' solution' + (ans === 1 ? '' : 's') + '.'], hint: function () { return 'Picture a horizontal line at height ' + f(k) + ' and the U-shaped curve.'; } };
  }
  function whichLine(tier, r) {
    var bq = r.nz(-5, 5), k = r.int(1, 9), m = r.int(1, 4), c = r.int(1, 6), H = tier === 'H';
    var curve = quad(1, bq, 0), eqn = H ? Q.calc(curve + ' = ' + lin(m, c)) : Q.calc(curve + ' = ' + k), right = H ? it('y') + ' = ' + lin(m, c) : it('y') + ' = ' + k;
    return mcq(r, 'The graph of ' + Q.calc(it('y') + ' = ' + curve) + ' has been drawn.<br>Which line should be added to solve ' + eqn + '?', '§' + right, H ? ['§' + it('y') + ' = ' + lin(-m, -c), '§' + it('y') + ' = ' + lin(c, m), '§' + it('x') + ' = ' + c] : ['§' + it('x') + ' = ' + k, '§' + it('y') + ' = −' + k, '§' + it('y') + ' = ' + it('x') + ' + ' + k],
      ['Each side of the equation can be drawn as a graph. The left side, ' + Q.calc(curve) + ', is the curve already drawn.', 'Draw the right side as ' + b(right) + '. Where the two graphs cross, both sides are equal.', 'The ' + it('x') + '-coordinates of the crossing points are the solutions.'], 'Draw a graph of the other side of the equation.');
  }
  /* ---------- problem solving ---------- */
  function breakEven(tier, r) {
    var r1 = r.int(2, 5), r2 = r1 + r.int(1, 4), m = r.int(3, tier === 'H' ? 20 : 10), fixed = (r2 - r1) * m;
    return { text: 'Graphs are drawn for two taxi firms. Firm A charges £' + fixed + ' plus £' + r1 + ' per mile. Firm B charges £' + r2 + ' per mile with no fixed charge.<br>At how many miles do the two graphs cross?', kind: 'number', unit: 'miles', answer: m,
      steps: ['For ' + it('m') + ' miles: A costs ' + C(fixed + ' + ' + r1 + 'm') + ' and B costs ' + C(r2 + 'm') + '. The graphs cross where the costs are equal.', C(fixed + ' + ' + r1 + 'm = ' + r2 + 'm') + ', so ' + C(fixed + ' = ' + (r2 - r1) + 'm'), it('m') + ' = ' + b(m) + '. At ' + m + ' miles both firms charge £' + r2 * m + '. Beyond that, firm A is cheaper.'], hint: function () { return 'Set the two costs equal.'; } };
  }
  function crossingHeight(tier, r) {
    var a = r.int(1, 4), bb = r.int(1, 9), c = a + r.int(1, 3), x = r.int(1, 6), d = (a - c) * x + bb;
    return { text: 'The lines ' + Q.calc(it('y') + ' = ' + lin(a, bb)) + ' and ' + Q.calc(it('y') + ' = ' + lin(c, d)) + ' cross at one point.<br>What is the ' + it('y') + '-coordinate of that point?', kind: 'number', answer: a * x + bb,
      steps: ['At the crossing point the ' + it('y') + ' values are equal: ' + Q.calc(lin(a, bb) + ' = ' + lin(c, d)), 'Solve: ' + C(f(bb - d) + ' = ' + (c - a) + 'x') + ', so ' + it('x') + ' = ' + x + '.', 'Substitute into either line: ' + C(a + ' × ' + x + ' + ' + bb + ' = ' + b(a * x + bb))], hint: function (given) { return given === x ? 'That is the x-coordinate. Substitute it into one of the lines.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Read solutions from graphs', gens: [lineMeets, rootsFromGraph, curveMeetsLine] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What a crossing point means', gens: [countSolutions, whichLine] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Crossing points in context', gens: [breakEven, crossingHeight] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
