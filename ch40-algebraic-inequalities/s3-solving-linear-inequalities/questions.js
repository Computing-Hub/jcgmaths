/* Question generators for 40.3 Solving linear inequalities. */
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
  var SYM = { lt: '&lt;', le: '≤', gt: '&gt;', ge: '≥' }, FLIP = { lt: 'gt', le: 'ge', gt: 'lt', ge: 'le' }, TOG = { lt: 'le', le: 'lt', gt: 'ge', ge: 'gt' }, OPS = ['lt', 'le', 'gt', 'ge'];
  function holds(op, a, c) { return op === 'lt' ? a < c : op === 'le' ? a <= c : op === 'gt' ? a > c : a >= c; }
  function iq(left, op, right) { return left + ' ' + SYM[op] + ' ' + right; }       // plain text; letters are italicised later
  function others(op) { return OPS.filter(function (o) { return o !== op; }); }
  function range(a, c) { var out = [], i; for (i = a; i <= c; i++) out.push(i); return out; }
  function lst(arr) { return arr.map(function (v) { return f(v); }).join(', '); }
  // a number line for question text. s = { a, closed, dir } for a ray, or { a, closed, b, bclosed } for a segment
  function nl(lo, hi, s) {
    var W = 320, pad = 24, u = (W - 2 * pad) / (hi - lo), y = 24, o = '', i, col = '#0f766e';
    function X(v) { return +(pad + (v - lo) * u).toFixed(1); }
    o += '<path d="M6 ' + y + 'H' + (W - 6) + '" style="stroke:#1d2733;stroke-width:1.6;fill:none"/>';
    for (i = lo; i <= hi; i++) o += '<path d="M' + X(i) + ' ' + (y - 5) + 'V' + (y + 5) + '" style="stroke:#1d2733;stroke-width:1.2;fill:none"/><text x="' + X(i) + '" y="' + (y + 20) + '" style="font:10px ui-monospace,monospace;fill:#55606d;text-anchor:middle">' + f(i) + '</text>';
    if (s.b === undefined) { var end = s.dir > 0 ? W - 12 : 12; o += '<path d="M' + X(s.a) + ' ' + y + 'H' + end + '" style="stroke:' + col + ';stroke-width:4;fill:none"/><path d="M' + (end + s.dir * 8) + ' ' + y + 'l' + (-s.dir * 11) + ' -7v14z" style="fill:' + col + '"/>'; }
    else { o += '<path d="M' + X(s.a) + ' ' + y + 'H' + X(s.b) + '" style="stroke:' + col + ';stroke-width:4;fill:none"/><circle cx="' + X(s.b) + '" cy="' + y + '" r="5.5" style="fill:' + (s.bclosed ? col : '#fff') + ';stroke:' + col + ';stroke-width:2.4"/>'; }
    o += '<circle cx="' + X(s.a) + '" cy="' + y + '" r="5.5" style="fill:' + (s.closed ? col : '#fff') + ';stroke:' + col + ';stroke-width:2.4"/>';
    return '<svg viewBox="0 0 ' + W + ' 50" style="display:block;width:100%;max-width:21rem;margin:.5rem auto" role="img" aria-label="A number line">' + o + '</svg>';
  }
  function X(op, v) { return iq('x', op, f(v)); }
  function dec(v) { return Number.isInteger(v) ? f(v) : (Math.round(v * 100) / 100 === v ? String(v) : v.toFixed(2) + '…').replace('-', '−'); }
  /* ---------- fluency ---------- */
  function oneStep(tier, r) {
    var op = r.pick(OPS), add = r.bool(), a = add ? r.nz(-9, 9) : r.int(2, 6), v = r.nz(-8, 8), c = add ? v + a : a * v, wrong = add ? c + a : a * a * v;
    var lhs = add ? E([[1, 'x'], [a, '']]) : E([[a, 'x']]);
    return mcq(r, 'Solve ' + K(lhs + ' ' + SYM[op] + ' ' + f(c)) + '.', X(op, v), [X(FLIP[op], v), X(op, wrong), X(FLIP[op], wrong)],
      [add ? (a > 0 ? 'Subtract ' + a + ' from' : 'Add ' + (-a) + ' to') + ' both sides, just as with an equation.' : 'Divide both sides by ' + a + ', just as with an equation.', add ? K(I('x') + ' ' + SYM[op] + ' ' + f(c) + (a > 0 ? ' − ' + a : ' + ' + (-a))) : K(I('x') + ' ' + SYM[op] + ' ' + f(c) + ' ÷ ' + a), b(C(X(op, v)))], 'Solve it like an equation, keeping the same symbol.');
  }
  function twoStep(tier, r) {
    var op = r.pick(OPS), a = r.int(2, 6), v = r.int(-5, 8), bb = r.nz(-9, 9), c = a * v + bb;
    return mcq(r, 'Solve ' + K(E([[a, 'x'], [bb, '']]) + ' ' + SYM[op] + ' ' + f(c)) + '.', X(op, v), [X(FLIP[op], v), X(op, c - bb), X(FLIP[op], c - bb), X(op, v + 1), X(op, v - 1)],
      [(bb > 0 ? 'Subtract ' + bb + ' from' : 'Add ' + (-bb) + ' to') + ' both sides: ' + K(E([[a, 'x']]) + ' ' + SYM[op] + ' ' + f(c - bb)), 'Divide both sides by ' + a + '.', b(C(X(op, v)))], 'Undo the ' + (bb > 0 ? '+ ' + bb : '− ' + (-bb)) + ' first, then divide.');
  }
  function extremeSolve(tier, r) {
    var op = r.pick(OPS), a = r.int(2, 5), v = r.int(-3, 8), bb = r.nz(-9, 9), extra = r.bool() ? r.int(1, a - 1) : 0, c = a * v + bb + extra, bound = (c - bb) / a, big = op === 'lt' || op === 'le';
    var ans = extra ? (big ? v : v + 1) : op === 'gt' ? v + 1 : op === 'lt' ? v - 1 : v;
    return { text: 'Solve ' + K(E([[a, 'x'], [bb, '']]) + ' ' + SYM[op] + ' ' + f(c)) + '.<br>What is the ' + (big ? 'largest' : 'smallest') + ' integer value of ' + I('x') + '?', kind: 'number', answer: ans,
      steps: [(bb > 0 ? 'Subtract ' + bb : 'Add ' + (-bb)) + ': ' + K(E([[a, 'x']]) + ' ' + SYM[op] + ' ' + f(c - bb)), 'Divide by ' + a + ': ' + K(I('x') + ' ' + SYM[op] + ' ' + dec(bound)), extra ? dec(bound) + ' is not an integer. The ' + (big ? 'largest integer below' : 'smallest integer above') + ' it is ' + b(f(ans)) + '.' : (op === 'le' || op === 'ge' ? f(v) + ' itself is allowed, so the answer is ' : f(v) + ' itself is not allowed, so the answer is ') + b(f(ans)) + '.'], hint: function (given) { return given === v && ans !== v ? 'Is ' + f(v) + ' itself allowed?' : 'Solve the inequality first.'; } };
  }
  /* ---------- reasoning ---------- */
  function negCoef(tier, r) {
    var op = r.pick(OPS), a = r.int(2, 5), v = r.nz(-6, 6), bb = r.bool() ? r.int(1, 9) : 0, c = bb - a * v;
    return mcq(r, 'Solve ' + K(E([[bb, ''], [-a, 'x']]) + ' ' + SYM[op] + ' ' + f(c)) + '.', X(FLIP[op], v), [X(op, v), X(FLIP[op], -v), X(op, -v)],
      (bb ? ['Subtract ' + bb + ' from both sides: ' + K(E([[-a, 'x']]) + ' ' + SYM[op] + ' ' + f(c - bb))] : []).concat(['Divide both sides by −' + a + '. Dividing by a negative number reverses the inequality sign.', b(C(X(FLIP[op], v))) + '. Check with a value: ' + I('x') + ' = ' + f(v + (FLIP[op] === 'lt' || FLIP[op] === 'le' ? -1 : 1)) + ' gives ' + f(bb - a * (v + (FLIP[op] === 'lt' || FLIP[op] === 'le' ? -1 : 1))) + ', which fits.']), 'What happens to the sign when you divide by a negative number?');
  }
  function bothSides(tier, r) {
    var op = r.pick(OPS), a = r.int(3, 7), c2 = r.int(1, a - 1), v = r.int(-4, 7), d = r.int(-8, 8), bb = (c2 - a) * v + d, k = a - c2;
    return mcq(r, 'Solve ' + K(E([[a, 'x'], [bb, '']]) + ' ' + SYM[op] + ' ' + E([[c2, 'x'], [d, '']])) + '.', X(op, v), [X(FLIP[op], v), X(op, -v), X(op, v + 1), X(FLIP[op], v + 1), X(op, v - 1)],
      ['Subtract ' + E([[c2, 'x']]) + ' from both sides: ' + K(E([[k, 'x'], [bb, '']]) + ' ' + SYM[op] + ' ' + f(d)), (bb > 0 ? 'Subtract ' + bb + ': ' : bb < 0 ? 'Add ' + (-bb) + ': ' : 'So ') + K(E([[k, 'x']]) + ' ' + SYM[op] + ' ' + f(d - bb)) + (k > 1 ? ', then divide by ' + k + '.' : '.'), b(C(X(op, v)))], 'Collect the x terms on the side that has more of them.');
  }
  function checkValue(tier, r) {
    var a = r.int(2, 5), v = r.int(1, 8), bb = r.nz(-9, 9), c = a * v + bb, gt = r.bool(), s = gt ? 1 : -1, right = v + s * r.int(1, 3), op = gt ? 'gt' : 'lt';
    return mcq(r, 'Which of these values of ' + I('x') + ' satisfies ' + K(E([[a, 'x'], [bb, '']]) + ' ' + SYM[op] + ' ' + f(c)) + '?', f(right), [f(v), f(v - s), f(v - s * r.int(2, 4))],
      ['Solve it: ' + C(X(op, v)) + '. Or test each value.', I('x') + ' = ' + f(v) + ' gives exactly ' + f(c) + ', which is not ' + (gt ? 'greater' : 'less') + ' than ' + f(c) + '.', I('x') + ' = ' + b(f(right)) + ' gives ' + K(a + ' × ' + Q.p(right) + (bb > 0 ? ' + ' + bb : ' − ' + (-bb)) + ' = ' + f(a * right + bb)) + ', which fits.'], 'Substitute each value, or solve the inequality.');
  }
  /* ---------- problem solving ---------- */
  function double(tier, r) {
    var a = r.int(2, 4), p = r.int(-4, 2), q = p + r.int(2, 6), bb = r.nz(-6, 6), o1 = r.pick(['lt', 'le']), o2 = r.pick(['lt', 'le']), vals = range(o1 === 'le' ? p : p + 1, o2 === 'le' ? q : q - 1);
    return { text: 'How many integers ' + I('x') + ' satisfy ' + K(f(a * p + bb) + ' ' + SYM[o1] + ' ' + E([[a, 'x'], [bb, '']]) + ' ' + SYM[o2] + ' ' + f(a * q + bb)) + '?', kind: 'number', answer: vals.length,
      steps: ['Do the same to all three parts. ' + (bb > 0 ? 'Subtract ' + bb : 'Add ' + (-bb)) + ': ' + K(f(a * p) + ' ' + SYM[o1] + ' ' + E([[a, 'x']]) + ' ' + SYM[o2] + ' ' + f(a * q)), 'Divide by ' + a + ': ' + K(f(p) + ' ' + SYM[o1] + ' ' + I('x') + ' ' + SYM[o2] + ' ' + f(q)), 'The integers are ' + lst(vals) + ', so there are ' + b(vals.length) + '.'], hint: function () { return 'Whatever you do, do it to all three parts.'; } };
  }
  function tickets(tier, r) {
    var t = r.int(4, 12), fee = r.int(1, 5), n = r.int(2, 9), M = t * n + fee + r.int(0, t - 1), name = r.pick(Q.NAMES);
    return { text: 'Tickets cost £' + t + ' each, and there is one booking fee of £' + fee + ' for the whole order. ' + name + ' has £' + M + '.<br>What is the greatest number of tickets she can buy?', kind: 'number', answer: n,
      steps: ['For ' + I('n') + ' tickets the cost is ' + K(t + I('n') + ' + ' + fee) + ', which must be at most ' + M + ': ' + K(t + I('n') + ' + ' + fee + ' ≤ ' + M), 'Subtract ' + fee + ' and divide by ' + t + ': ' + K(I('n') + ' ≤ ' + dec((M - fee) / t)), I('n') + ' must be a whole number, so the greatest is ' + b(n) + '.'], hint: function (given) { return given === n + 1 ? 'She cannot afford ' + (n + 1) + ' tickets. Always round down here.' : 'Take off the booking fee first.'; } };
  }
  function perimeter(tier, r) {
    var x = r.int(2, 10), k = r.int(1, 6), P = 4 * x + 2 * k + r.int(1, 4);
    return { text: 'A rectangle is ' + I('x') + ' cm wide and ' + K('(' + I('x') + ' + ' + k + ')') + ' cm long. Its perimeter is less than ' + P + ' cm.<br>' + I('x') + ' is a whole number. What is the greatest possible value of ' + I('x') + '?', kind: 'number', answer: x,
      steps: ['Perimeter = two widths and two lengths: ' + K('2' + I('x') + ' + 2(' + I('x') + ' + ' + k + ') = ' + E([[4, 'x'], [2 * k, '']])), K(E([[4, 'x'], [2 * k, '']]) + ' &lt; ' + P) + ', so ' + K(E([[4, 'x']]) + ' &lt; ' + (P - 2 * k)) + ' and ' + K(I('x') + ' &lt; ' + dec((P - 2 * k) / 4)), 'The greatest whole number that fits is ' + b(x) + '.'], hint: function (given) { return given === x + 1 ? 'The perimeter must be less than ' + P + ', not equal to it.' : 'Write the perimeter in terms of x first.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Solve like an equation', gens: [oneStep, twoStep, extremeSolve] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Negatives and both sides', gens: [negCoef, bothSides, checkValue] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Set up and solve', gens: [double, tickets, perimeter] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
