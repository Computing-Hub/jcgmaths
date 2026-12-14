/* Question generators for 8.5 Using equations and their graphs (Foundation). */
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
  function readX(tier, r) {
    var a = r.int(2, 6), bb = r.int(1, 9), x = r.int(2, 12);
    return { text: 'A straight-line graph has equation ' + Q.calc(it('y') + ' = ' + lin(a, bb)) + '.<br>What is the value of ' + it('x') + ' when ' + it('y') + ' = ' + (a * x + bb) + '?', kind: 'number', answer: x,
      steps: ['Put ' + it('y') + ' = ' + (a * x + bb) + ' into the equation: ' + Q.calc(lin(a, bb) + ' = ' + (a * x + bb)), 'Subtract ' + bb + ': ' + C(a + 'x = ' + a * x), 'Divide by ' + a + ': ' + it('x') + ' = ' + b(x)], hint: function (given) { return given === a * (a * x + bb) + bb ? 'You were given y, not x. Form an equation and solve it.' : null; } };
  }
  function sameCost(tier, r) {
    var r1 = r.int(2, 6), r2 = r1 + r.int(1, 4), n = r.int(3, 12), fixed = (r2 - r1) * n;
    return { text: 'Gym A costs £' + fixed + ' to join and then £' + r1 + ' a visit. Gym B has no joining fee and costs £' + r2 + ' a visit.<br>For how many visits is the total cost the same at both gyms?', kind: 'number', unit: 'visits', answer: n,
      steps: ['For ' + it('v') + ' visits: A costs ' + C(fixed + ' + ' + r1 + 'v') + ', B costs ' + C(r2 + 'v') + '.', 'Set them equal: ' + C(fixed + ' + ' + r1 + 'v = ' + r2 + 'v') + ', so ' + C(fixed + ' = ' + (r2 - r1) + 'v'), it('v') + ' = ' + b(n) + '. Both cost £' + r2 * n + '. On a graph this is where the two lines cross.'], hint: function () { return 'Write an expression for each cost and set them equal.'; } };
  }
  /* ---------- reasoning ---------- */
  function meaning(tier, r) {
    var h = r.int(2, 9), cost = r.int(3, 9) * 10;
    return mcq(r, 'Two plumbers’ charges are drawn as straight-line graphs of cost against hours worked. The lines cross at the point (' + h + ', ' + cost + ').<br>What does this point tell you?', '§For a job of ' + h + ' hours, both plumbers charge £' + cost, ['§One plumber charges £' + cost + ' per hour', '§Both plumbers charge a call-out fee of £' + cost, '§After ' + cost + ' hours both plumbers have charged £' + h],
      ['The horizontal axis is hours and the vertical axis is cost, so the point means ' + h + ' hours and £' + cost + '.', 'It lies on both lines, so it is true for both plumbers.', b('For a job of ' + h + ' hours, both plumbers charge £' + cost) + '. For shorter or longer jobs, one of them is cheaper.'], 'Read the point as (hours, cost), and remember it is on both lines.');
  }
  function model(tier, r) {
    var fixed = r.int(2, 9) * 5, rate = r.int(2, 9) * 5;
    return mcq(r, 'An electrician charges a £' + fixed + ' call-out fee plus £' + rate + ' for each hour.<br>Which formula gives the cost, £' + it('C') + ', of a job lasting ' + it('h') + ' hours?', 'C = ' + fixed + ' + ' + rate + 'h', ['C = ' + (fixed + rate) + 'h', 'C = ' + fixed + 'h + ' + rate, 'C = ' + fixed * rate + 'h'],
      ['The call-out fee is paid once, whatever the length of the job: ' + fixed + '.', 'The hourly charge is paid for every hour: ' + C(rate + 'h') + '.', 'Add them: ' + b(C('C = ' + fixed + ' + ' + rate + 'h')) + '. On a graph, ' + fixed + ' is where the line starts and ' + rate + ' is how steeply it rises.'].map(function (s) { return s.replace(/<i>C<\/i>/g, 'C'); }), 'Which amount is paid once and which is paid every hour?');
  }
  /* ---------- problem solving ---------- */
  function cheaperAfter(tier, r) {
    var r1 = r.int(2, 5) * 5, r2 = r1 + r.int(1, 3) * 5, h = r.int(2, 8), fixed = (r2 - r1) * h;
    return { text: 'Hire firm A charges £' + fixed + ' plus £' + r1 + ' per day. Firm B charges £' + r2 + ' per day with no fixed charge.<br>Firm A is cheaper for hires longer than how many days?', kind: 'number', unit: 'days', answer: h,
      steps: ['Find where the costs are equal: ' + C(fixed + ' + ' + r1 + 'd = ' + r2 + 'd'), C(fixed + ' = ' + (r2 - r1) + 'd') + ', so ' + it('d') + ' = ' + h + '.', 'After that point A’s lower daily rate wins, so A is cheaper for more than ' + b(h) + ' days.'], hint: function () { return 'Find the number of days at which both firms cost the same.'; } };
  }
  function numberPuzzle(tier, r) {
    var a, x, bb, d; do { a = r.int(2, 5); x = r.int(2, 12); bb = r.int(1, 9); d = (a - 1) * x - bb; } while (d < 1);
    return { text: 'I think of a number. If I multiply it by ' + a + ' and subtract ' + bb + ', I get the same answer as when I add ' + d + ' to the number.<br>What is my number?', kind: 'number', answer: x,
      steps: ['Call the number ' + it('x') + ': ' + Q.calc(lin(a, -bb) + ' = ' + lin(1, d)), 'Subtract ' + it('x') + ' from both sides: ' + Q.calc(lin(a - 1, -bb) + ' = ' + d) + '. Add ' + bb + ': ' + C((a - 1) + 'x = ' + (d + bb)), it('x') + ' = ' + b(x) + '. Check: ' + C(a + ' × ' + x + ' − ' + bb + ' = ' + (a * x - bb)) + ' and ' + C(x + ' + ' + d + ' = ' + (x + d))], hint: function () { return 'Write both descriptions as expressions in x and set them equal.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Equations behind graphs', gens: [readX, sameCost] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Interpret graphs and formulae', gens: [meaning, model] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Set up and solve', gens: [cheaperAfter, numberPuzzle] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
