/* Question generators for 8.3 Simultaneous equations. */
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
  function two(a, c, e) { return E([[a, 'x'], [c, 'y']]) + ' = ' + f(e); }
  function sys(tier, r) {
    var x = r.int(1, 9), y = r.int(1, 9), a, bb, c, d;
    if (tier === 'H') { do { a = r.int(2, 5); bb = r.int(2, 5); c = r.int(2, 5); d = r.nz(-5, 5); } while (a * d === bb * c || bb === Math.abs(d) || a === c); }
    else { a = r.int(2, 5); c = a + r.int(1, 3); bb = r.int(1, 4); d = r.bool() ? bb : -bb; }
    return { x: x, y: y, a: a, b: bb, c: c, d: d, e: a * x + bb * y, f: c * x + d * y };
  }
  function elimSteps(s) {
    if (Math.abs(s.b) === Math.abs(s.d)) {
      var add = s.b === -s.d;
      return ['The ' + it('y') + ' terms are ' + (add ? 'equal and opposite, so add' : 'the same, so subtract') + ' the equations to remove ' + it('y') + ': ' + Q.calc(E([[add ? s.a + s.c : s.c - s.a, 'x']]) + ' = ' + (add ? s.e + s.f : s.f - s.e)), it('x') + ' = ' + s.x + '. Substitute into the first equation: ' + C(s.a + ' × ' + s.x + ' + ' + (s.b === 1 ? '' : s.b) + 'y = ' + s.e) + ', so ' + C((s.b === 1 ? '' : s.b) + 'y = ' + (s.e - s.a * s.x)), 'Solution: ' + it('x') + ' = ' + s.x + ', ' + it('y') + ' = ' + s.y + '. Check in the second equation: ' + C(s.c * s.x + pm(s.d * s.y) + ' = ' + s.f)];
    }
    var L = Q.lcm(s.b, Math.abs(s.d)), m1 = L / s.b, m2 = L / Math.abs(s.d), add2 = s.d < 0;
    return ['Make the ' + it('y') + ' terms match. ' + (m1 === 1 ? 'Multiply the second equation by ' + m2 : m2 === 1 ? 'Multiply the first equation by ' + m1 : 'Multiply the first equation by ' + m1 + ' and the second by ' + m2) + ': ' + Q.calc(two(s.a * m1, s.b * m1, s.e * m1)) + ' and ' + Q.calc(two(s.c * m2, s.d * m2, s.f * m2)), (add2 ? 'Add' : 'Subtract') + ' to remove ' + it('y') + ': ' + Q.calc(E([[add2 ? s.a * m1 + s.c * m2 : s.a * m1 - s.c * m2, 'x']]) + ' = ' + f(add2 ? s.e * m1 + s.f * m2 : s.e * m1 - s.f * m2)) + ', so ' + it('x') + ' = ' + s.x + '.', 'Substitute into the first equation: ' + C(s.a * s.x + ' + ' + s.b + 'y = ' + s.e) + ', so ' + it('y') + ' = ' + s.y + '. Solution: ' + it('x') + ' = ' + s.x + ', ' + it('y') + ' = ' + s.y + '.'];
  }
  /* ---------- fluency ---------- */
  function solveFor(tier, r) {
    var s = sys(tier, r), wantX = r.bool();
    return { text: 'Solve the simultaneous equations.<br>' + Q.calc(two(s.a, s.b, s.e)) + '<br>' + Q.calc(two(s.c, s.d, s.f)) + '<br>What is the value of ' + it(wantX ? 'x' : 'y') + '?', kind: 'number', answer: wantX ? s.x : s.y,
      steps: elimSteps(s).concat([it(wantX ? 'x' : 'y') + ' = ' + b(wantX ? s.x : s.y)]), hint: function (given) { return given === (wantX ? s.y : s.x) && s.x !== s.y ? 'That is the value of the other letter.' : null; } };
  }
  function sumDiff(tier, r) {
    var x = r.int(5, tier === 'H' ? 60 : 20), y = r.int(1, x - 1);
    return { text: 'Solve the simultaneous equations.<br>' + C('x + y = ' + (x + y)) + '<br>' + C('x − y = ' + (x - y)) + '<br>What is the value of ' + it('x') + '?', kind: 'number', answer: x,
      steps: ['Add the two equations. The ' + it('y') + ' terms cancel: ' + C('2x = ' + (x + y) + ' + ' + (x - y) + ' = ' + 2 * x), 'Divide by 2: ' + it('x') + ' = ' + x + '.', 'Then ' + it('y') + ' = ' + C((x + y) + ' − ' + x + ' = ' + y) + '. So ' + it('x') + ' = ' + b(x) + '.'], hint: function (given) { return given === y ? 'That is y.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function checkPair(tier, r) {
    var s = sys(tier, r), P = function (x, y) { return '§' + it('x') + ' = ' + x + ', ' + it('y') + ' = ' + y; };
    var wrongs = [P(s.x + s.b, s.y - s.a), P(s.y, s.x), P(s.x + 1, s.y + 1), P(s.x + 1, s.y)].filter(function (w) { return w !== P(s.x, s.y); });
    return mcq(r, 'Which pair of values satisfies both equations?<br>' + Q.calc(two(s.a, s.b, s.e)) + '<br>' + Q.calc(two(s.c, s.d, s.f)), P(s.x, s.y), wrongs,
      ['A solution must make both equations true at the same time. Test each pair in both.', 'With ' + it('x') + ' = ' + s.x + ' and ' + it('y') + ' = ' + s.y + ': first equation ' + C(s.a * s.x + ' + ' + s.b * s.y + ' = ' + s.e) + ', second equation ' + C(s.c * s.x + pm(s.d * s.y) + ' = ' + s.f) + '.', 'Both are true, so the solution is ' + b(it('x') + ' = ' + s.x + ', ' + it('y') + ' = ' + s.y) + '. Some other pairs satisfy one equation only.'], 'A pair that works in only one of the equations is not a solution.');
  }
  function multiplier(tier, r) {
    var bb = r.int(2, 4), k = r.int(2, 4), a = r.int(2, 5), c = r.int(2, 7), x = r.int(1, 6), y = r.int(1, 6);
    return { text: 'To eliminate ' + it('y') + ' from these equations, the first equation is multiplied by a whole number so that the ' + it('y') + ' terms match.<br>' + Q.calc(two(a, bb, a * x + bb * y)) + '<br>' + Q.calc(two(c, bb * k, c * x + bb * k * y)) + '<br>What number should the first equation be multiplied by?', kind: 'number', answer: k,
      steps: ['The ' + it('y') + ' terms are ' + C(bb + 'y') + ' and ' + C(bb * k + 'y') + '.', C(bb + ' × ' + k + ' = ' + bb * k) + ', so multiplying the first equation by ' + k + ' makes them match.', 'Multiply every term of the first equation by ' + b(k) + ', then subtract.'], hint: function () { return 'What does ' + bb + ' need to be multiplied by to make ' + bb * k + '?'; } };
  }
  /* ---------- problem solving ---------- */
  function tickets(tier, r) {
    var ad = r.int(6, 15), ch = r.int(3, ad - 2), a1 = r.int(1, 3), c1 = r.int(1, 4), a2 = a1 + r.int(1, 2), c2 = c1;
    return { text: a1 + ' adult ticket' + (a1 > 1 ? 's' : '') + ' and ' + c1 + ' child ticket' + (c1 > 1 ? 's' : '') + ' cost £' + (a1 * ad + c1 * ch) + '. ' + a2 + ' adult tickets and ' + c2 + ' child ticket' + (c2 > 1 ? 's' : '') + ' cost £' + (a2 * ad + c2 * ch) + '.<br>How much is one child ticket?', kind: 'number', prefix: '£', answer: ch,
      steps: ['Let an adult ticket cost ' + it('a') + ' and a child ticket cost ' + it('c') + ': ' + C(a1 + 'a + ' + c1 + 'c = ' + (a1 * ad + c1 * ch)) + ' and ' + C(a2 + 'a + ' + c2 + 'c = ' + (a2 * ad + c2 * ch)), 'The child terms match, so subtract: ' + C((a2 - a1) + 'a = ' + (a2 - a1) * ad) + ', giving ' + it('a') + ' = ' + ad + '.', 'Substitute: ' + C(a1 * ad + ' + ' + c1 + 'c = ' + (a1 * ad + c1 * ch)) + ', so ' + C(c1 + 'c = ' + c1 * ch) + ' and a child ticket costs ' + b('£' + ch) + '.'], hint: function (given) { return given === ad ? 'That is the adult price.' : null; } };
  }
  function twoNumbers(tier, r) {
    var x = r.int(10, tier === 'H' ? 90 : 40), y = r.int(2, x - 2);
    return { text: 'Two numbers add up to ' + (x + y) + '. Their difference is ' + (x - y) + '.<br>What is the larger number?', kind: 'number', answer: x,
      steps: ['Call the numbers ' + it('x') + ' and ' + it('y') + ': ' + C('x + y = ' + (x + y)) + ' and ' + C('x − y = ' + (x - y)), 'Add the equations: ' + C('2x = ' + 2 * x), 'The larger number is ' + b(x) + ', and the smaller is ' + y + '.'], hint: function (given) { return given === y ? 'That is the smaller number.' : null; } };
  }
  function shop(tier, r) {
    var pen = r.int(2, 9) * 10, ru = r.int(2, 9) * 5, n = r.int(2, 4), r1 = r.int(1, 3), r2 = r1 + r.int(1, 3);
    return { text: n + ' pens and ' + r1 + ' ruler' + (r1 > 1 ? 's' : '') + ' cost ' + (n * pen + r1 * ru) + 'p. ' + n + ' pens and ' + r2 + ' rulers cost ' + (n * pen + r2 * ru) + 'p.<br>How much does one ruler cost?', kind: 'number', unit: 'p', answer: ru,
      steps: ['Both purchases include the same ' + n + ' pens, so the difference in price is due to the extra rulers.', (r2 - r1) + ' extra ruler' + (r2 - r1 > 1 ? 's cost ' : ' costs ') + Q.calc((n * pen + r2 * ru) + ' − ' + (n * pen + r1 * ru) + ' = ' + (r2 - r1) * ru) + 'p', 'One ruler costs ' + C((r2 - r1) * ru + ' ÷ ' + (r2 - r1)) + ' = ' + b(ru) + 'p. (Each pen costs ' + pen + 'p.)'], hint: function (given) { return given === pen ? 'That is the price of a pen.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Solve by elimination', gens: [solveFor, sumDiff] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Both equations at once', gens: [checkPair, multiplier] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Two unknowns in context', gens: [tickets, twoNumbers, shop] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
