/* Question generators for 40.4 Working with inequalities. */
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
  function dec(v) { return Number.isInteger(v) ? f(v) : (Math.round(v * 100) / 100 === v ? String(v) : v.toFixed(2) + '…').replace('-', '−'); }
  var WORDS = { gt: 'more than', lt: 'less than', ge: 'at least', le: 'at most' };
  /* ---------- fluency ---------- */
  function form(tier, r) {
    var a = r.int(2, 9), bb = r.int(1, 12), c = r.int(20, 60), op = r.pick(OPS), minus = r.bool(), s = minus ? ' − ' : ' + '; if (a === bb) bb = bb + 1;
    return mcq(r, 'I think of a number ' + I('x') + ', multiply it by ' + a + ' and ' + (minus ? 'subtract ' : 'add ') + bb + '. The result is ' + WORDS[op] + ' ' + c + '.<br>Which inequality shows this?', a + 'x' + s + bb + ' ' + SYM[op] + ' ' + c, [a + 'x' + s + bb + ' ' + SYM[FLIP[op]] + ' ' + c, a + '(x' + s + bb + ') ' + SYM[op] + ' ' + c, bb + 'x' + s + a + ' ' + SYM[op] + ' ' + c],
      ['Multiply by ' + a + ' first: ' + K(a + I('x')) + '. Then ' + (minus ? 'subtract ' : 'add ') + bb + ': ' + K(a + I('x') + s + bb), '“' + WORDS[op].replace(/^./, function (m) { return m.toUpperCase(); }) + ' ' + c + '” is written ' + K(SYM[op] + ' ' + c) + '.', b(C(a + 'x' + s + bb + ' ' + SYM[op] + ' ' + c))], 'Build the expression in the order the words give it.');
  }
  function posInt(tier, r) {
    var a = r.int(2, 6), M = r.int(10, 40), strict = r.bool(), top = strict ? Math.ceil(M / a) - 1 : Math.floor(M / a);
    return { text: I('n') + ' is a positive integer and ' + K(a + I('n') + ' ' + (strict ? '&lt;' : '≤') + ' ' + M) + '.<br>How many possible values of ' + I('n') + ' are there?', kind: 'number', answer: top,
      steps: ['Divide both sides by ' + a + ': ' + K(I('n') + ' ' + (strict ? '&lt;' : '≤') + ' ' + dec(M / a)), 'Positive integers start at 1, so ' + I('n') + ' can be ' + (top > 4 ? '1, 2, 3, … , ' + top : lst(range(1, top))) + '.', 'That is ' + b(top) + ' values.'], hint: function (given) { return given === top + 1 ? (M % a === 0 && strict ? M / a + ' is not allowed, because the inequality is strict.' : 'Zero is not a positive integer.') : 'Solve the inequality, then count from 1.'; } };
  }
  function substCheck(tier, r) {
    var a = r.int(2, 6), bb = r.int(1, 9), x = r.int(1, 9), L = a * x - bb, c = L + r.int(-3, 3), op = r.pick(OPS), yes = holds(op, L, c), L2 = a * x + bb;
    function O(y, v) { return '§' + (y ? 'Yes' : 'No') + ': the left-hand side is ' + v; }
    return mcq(r, 'Does ' + I('x') + ' = ' + x + ' satisfy ' + K(E([[a, 'x'], [-bb, '']]) + ' ' + SYM[op] + ' ' + c) + '?', O(yes, L), [O(!yes, L), O(yes, L2), O(!yes, L2)],
      ['Substitute: ' + K(a + ' × ' + x + ' − ' + bb + ' = ' + L), 'Is ' + K(L + ' ' + SYM[op] + ' ' + c) + ' true? ' + (yes ? 'Yes.' : 'No.'), b(O(yes, L).slice(1))], 'Work out the left-hand side when x = ' + x + '.');
  }
  /* ---------- reasoning ---------- */
  function errorSpot(tier, r) {
    var kind = r.int(0, 2), a = r.int(2, 5), v = r.int(2, 8), bb = kind === 2 ? a * r.int(1, 3) : r.int(1, 9), c = a * v + bb, op = r.pick(['lt', 'gt']), name = r.pick(Q.NAMES);
    if ((c + bb) / a === c - bb) return errorSpot(tier, r);
    var got = [iq('x', op, c - bb), iq('x', FLIP[op], v), iq('x', op, (c + bb) / a)][kind];
    var opts = ['§She did not divide by ' + a, '§She reversed the inequality sign when there was no need to', '§She added ' + bb + ' instead of subtracting it', '§Nothing: her answer is correct'];
    return mcq(r, name + ' solves ' + K(E([[a, 'x'], [bb, '']]) + ' ' + SYM[op] + ' ' + c) + ' and gets ' + C(got) + '.<br>What went wrong?', opts[kind], opts.filter(function (o, i) { return i !== kind; }),
      ['Correct working: subtract ' + bb + ' to get ' + K(E([[a, 'x']]) + ' ' + SYM[op] + ' ' + (c - bb)) + ', then divide by ' + a + ' to get ' + C(iq('x', op, v)) + '.', 'Compare this with ' + C(got) + '.', b(opts[kind].slice(1))], 'Solve it yourself and compare.');
  }
  function agePair(tier, r) {
    var x = r.int(5, 15), k = r.int(1, 6), T = 2 * x + k + r.int(1, 2), n = r.shuffle(Q.NAMES.slice()).slice(0, 2);
    return { text: n[0] + ' is ' + I('x') + ' years old. ' + n[1] + ' is ' + k + ' year' + (k > 1 ? 's' : '') + ' older. The total of their ages is less than ' + T + '.<br>' + I('x') + ' is a whole number. What is the greatest possible value of ' + I('x') + '?', kind: 'number', answer: x,
      steps: [n[1] + ' is ' + K(I('x') + ' + ' + k) + ', so the total is ' + K(E([[2, 'x'], [k, '']]) + ' &lt; ' + T), 'Subtract ' + k + ' and halve: ' + K(I('x') + ' &lt; ' + dec((T - k) / 2)), 'The greatest whole number that fits is ' + b(x) + '.'], hint: function (given) { return given === x + 1 ? 'The total must be less than ' + T + ', not equal to it.' : 'Write the total of the two ages in terms of x.'; } };
  }
  function twoConditions(tier, r) {
    var a = r.int(2, 3), bb = r.int(1, 5), p = r.int(1, 6), A = a * p + bb, B = p + r.int(3, 6), vals = range(p + 1, B - 1);
    return { text: I('x') + ' is a whole number. ' + K(E([[a, 'x'], [bb, '']]) + ' &gt; ' + A) + ' and ' + K(I('x') + ' &lt; ' + B) + '.<br>How many possible values of ' + I('x') + ' are there?', kind: 'number', answer: vals.length,
      steps: ['Solve the first inequality: ' + K(E([[a, 'x']]) + ' &gt; ' + (A - bb)) + ', so ' + K(I('x') + ' &gt; ' + p), 'Together: ' + K(p + ' &lt; ' + I('x') + ' &lt; ' + B) + ', so ' + I('x') + ' can be ' + lst(vals) + '.', 'That is ' + b(vals.length) + ' values.'], hint: function () { return 'Solve the first inequality, then find the whole numbers that fit both.'; } };
  }
  /* ---------- problem solving ---------- */
  function hire(tier, r) {
    var fee = r.int(3, 10), rate = r.int(2, 6), n = r.int(2, 8), M = fee + rate * n + r.int(0, rate - 1), name = r.pick(Q.NAMES);
    return { text: 'Hiring a bike costs £' + fee + ' plus £' + rate + ' for each hour. ' + name + ' can spend at most £' + M + '.<br>What is the greatest whole number of hours she can hire the bike for?', kind: 'number', answer: n,
      steps: ['For ' + I('h') + ' hours the cost is ' + K(fee + ' + ' + rate + I('h')) + ', which must be at most ' + M + ': ' + K(fee + ' + ' + rate + I('h') + ' ≤ ' + M), 'Subtract ' + fee + ' and divide by ' + rate + ': ' + K(I('h') + ' ≤ ' + dec((M - fee) / rate)), 'The greatest whole number is ' + b(n) + '.'], hint: function (given) { return given === n + 1 ? (n + 1) + ' hours would cost £' + (fee + rate * (n + 1)) + ', which is too much.' : 'Take off the fixed £' + fee + ' first.'; } };
  }
  function triangle(tier, r) {
    var x = r.int(3, 12), p = r.int(1, 4), q = p + r.int(1, 4), P = 3 * x + p + q - r.int(0, 2);
    return { text: 'The sides of a triangle are ' + I('x') + ' cm, ' + K('(' + I('x') + ' + ' + p + ')') + ' cm and ' + K('(' + I('x') + ' + ' + q + ')') + ' cm. The perimeter is at least ' + P + ' cm.<br>' + I('x') + ' is a whole number. What is the smallest possible value of ' + I('x') + '?', kind: 'number', answer: x,
      steps: ['Add the three sides: ' + K(E([[3, 'x'], [p + q, '']]) + ' ≥ ' + P), 'Subtract ' + (p + q) + ' and divide by 3: ' + K(I('x') + ' ≥ ' + dec((P - p - q) / 3)), 'The smallest whole number that fits is ' + b(x) + '.'], hint: function (given) { return given === x - 1 ? 'Check: x = ' + (x - 1) + ' gives a perimeter of ' + (3 * (x - 1) + p + q) + ' cm, which is too small.' : 'Add the three sides to get the perimeter.'; } };
  }
  function average(tier, r) {
    var m = r.int(50, 80), s1 = m + r.int(-12, 12), s2 = m + r.int(-12, 12), need = 3 * m - s1 - s2, name = r.pick(Q.NAMES);
    if (need > 100 || need < 0 || s1 === s2) return average(tier, r);
    return { text: name + ' needs a mean of at least ' + m + ' marks over three tests. She scored ' + s1 + ' and ' + s2 + ' in the first two.<br>What is the lowest mark she can score in the third test?', kind: 'number', answer: need,
      steps: ['A mean of at least ' + m + ' over three tests means a total of at least ' + K('3 × ' + m + ' = ' + 3 * m) + '.', 'With a third mark of ' + I('x') + ': ' + K(s1 + ' + ' + s2 + ' + ' + I('x') + ' ≥ ' + 3 * m) + ', so ' + K(I('x') + ' ≥ ' + 3 * m + ' − ' + (s1 + s2)), 'The lowest mark is ' + b(need) + '.'], hint: function (given) { return given === m ? 'Think about the total of all three marks, not just the third one.' : 'What total does she need over the three tests?'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Form and test inequalities', gens: [form, posInt, substCheck] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Check the working', gens: [errorSpot, agePair, twoConditions] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Real situations', gens: [hire, triangle, average] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
