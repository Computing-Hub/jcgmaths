/* Question generators for 40.1 Expressing inequalities. */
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
  /* ---------- fluency ---------- */
  function trueStatement(tier, r) {
    var p = r.int(-9, 8), q = r.int(p + 1, 9), right = r.bool() ? f(p) + ' &lt; ' + f(q) : f(q) + ' &gt; ' + f(p);
    return mcq(r, 'Which of these statements is true?', right, [f(p) + ' &gt; ' + f(q), f(q) + ' &lt; ' + f(p), f(p) + ' ≥ ' + f(q)],
      ['On a number line ' + f(p) + ' is to the left of ' + f(q) + ', so ' + f(p) + ' is the smaller number.', 'The symbol always points at the smaller number.', b(K(right))], 'Which number is further left on a number line?');
  }
  function countIntegers(tier, r) {
    var a = r.int(-5, 3), len = r.int(3, 7), c = a + len, o1 = r.pick(['lt', 'le']), o2 = r.pick(['lt', 'le']), vals = range(o1 === 'le' ? a : a + 1, o2 === 'le' ? c : c - 1);
    return { text: 'How many integers ' + I('n') + ' satisfy ' + K(f(a) + ' ' + SYM[o1] + ' ' + I('n') + ' ' + SYM[o2] + ' ' + f(c)) + '?', kind: 'number', answer: vals.length,
      steps: [f(a) + ' is ' + (o1 === 'le' ? 'included (≤)' : 'not included (&lt;)') + ' and ' + f(c) + ' is ' + (o2 === 'le' ? 'included (≤)' : 'not included (&lt;)') + '.', I('n') + ' can be ' + lst(vals) + '.', 'That is ' + b(vals.length) + ' integers.'], hint: function () { return 'List them. Check carefully whether each end is included.'; } };
  }
  var PHR = [['is at least', 'ge'], ['is at most', 'le'], ['is more than', 'gt'], ['is less than', 'lt'], ['is no more than', 'le'], ['is no less than', 'ge'], ['is greater than', 'gt'], ['is fewer than', 'lt']];
  var WHY = { ge: ' is allowed, and so is anything bigger', le: ' is allowed, and so is anything smaller', gt: ' itself is not allowed, only values bigger than it', lt: ' itself is not allowed, only values smaller than it' };
  function wordsToSymbols(tier, r) {
    var ph = r.pick(PHR), v = r.pick(['x', 'n', 't', 'p']), k = r.int(2, 20), op = ph[1];
    return mcq(r, 'Which inequality means “' + I(v) + ' ' + ph[0] + ' ' + k + '”?', iq(v, op, k), others(op).map(function (o) { return iq(v, o, k); }),
      ['“' + ph[0].replace('is ', '').replace(/^./, function (m) { return m.toUpperCase(); }) + ' ' + k + '”: ' + k + WHY[op] + '.', b(C(iq(v, op, k)))], 'Is ' + k + ' itself allowed?');
  }
  /* ---------- reasoning ---------- */
  function extremeInteger(tier, r) {
    var k = r.int(-6, 9), kind = r.int(0, 5), half = kind === 2 || kind === 5, big = kind < 3, op = ['lt', 'le', 'lt', 'gt', 'ge', 'gt'][kind];
    var bound = half ? k + 0.5 : k, ans = big ? (kind === 0 ? k - 1 : k) : (kind === 4 ? k : k + 1);
    return { text: I('x') + ' is an integer and ' + C(iq('x', op, f(bound))) + '.<br>What is the ' + (big ? 'largest' : 'smallest') + ' possible value of ' + I('x') + '?', kind: 'number', answer: ans,
      steps: [half ? f(bound) + ' is not an integer, so look for the nearest integer on the correct side.' : (op === 'le' || op === 'ge') ? 'The symbol includes “or equal to”, so ' + f(k) + ' itself is allowed.' : 'The inequality is strict, so ' + f(k) + ' itself is not allowed.', 'The ' + (big ? 'largest' : 'smallest') + ' integer that works is ' + b(f(ans)) + '.'], hint: function (given) { return given === k && ans !== k ? f(k) + ' is not allowed. Look again at the symbol.' : 'Is the boundary itself allowed?'; } };
  }
  function listIntegers(tier, r) {
    var a = r.int(-4, 2), c = a + r.int(3, 5), o1 = r.pick(['lt', 'le']), o2 = r.pick(['lt', 'le']);
    function L(x, y) { return '§' + lst(range(x === 'le' ? a : a + 1, y === 'le' ? c : c - 1)); }
    return mcq(r, I('n') + ' is an integer and ' + K(f(a) + ' ' + SYM[o1] + ' ' + I('n') + ' ' + SYM[o2] + ' ' + f(c)) + '.<br>Which list shows all the possible values of ' + I('n') + '?', L(o1, o2), [L(TOG[o1], o2), L(o1, TOG[o2]), L(TOG[o1], TOG[o2])],
      [f(a) + ' is ' + (o1 === 'le' ? 'included, because of ≤' : 'not included, because of &lt;') + '.', f(c) + ' is ' + (o2 === 'le' ? 'included, because of ≤' : 'not included, because of &lt;') + '.', b(L(o1, o2).slice(1))], 'Check each end separately.');
  }
  function flipQ(tier, r) {
    var op = r.pick(OPS), k = r.int(-9, 12), right = iq(f(k), FLIP[op], 'x');
    return mcq(r, 'Which of these means the same as ' + C(iq('x', op, f(k))) + '?', right, [iq(f(k), op, 'x'), iq('x', FLIP[op], f(k)), iq(f(k), TOG[FLIP[op]], 'x')],
      ['Swapping the two sides means the symbol must turn round too, so that it still points at the same thing.', 'In ' + C(iq('x', op, f(k))) + ' the symbol points at ' + (op === 'lt' || op === 'le' ? I('x') : f(k)) + '. It must still do so.', b(C(right))], 'The pointed end of the symbol must stay next to the same quantity.');
  }
  /* ---------- problem solving ---------- */
  function context(tier, r) {
    var t = r.pick([['A lift can carry at most K people. There are <i>p</i> people in the lift.', 'p', 'le', r.int(6, 12)], ['You must be over K years old to go on a ride. A rider is <i>a</i> years old.', 'a', 'gt', r.int(8, 14)], ['A suitcase must weigh less than K kg. A suitcase that is allowed weighs <i>w</i> kg.', 'w', 'lt', r.int(15, 25)], ['A team needs at least K players. A team that can play has <i>n</i> players.', 'n', 'ge', r.int(5, 11)], ['The speed limit is K mph. A car obeying the limit travels at <i>s</i> mph.', 's', 'le', r.pick([20, 30, 40, 50, 60, 70])], ['Every film at a festival is longer than K minutes. One of the films lasts <i>t</i> minutes.', 't', 'gt', r.int(90, 150)]]);
    var op = t[2], k = t[3];
    return mcq(r, t[0].replace('K', k) + '<br>Which inequality describes this?', iq(t[1], op, k), others(op).map(function (o) { return iq(t[1], o, k); }),
      ['Decide whether ' + k + ' itself is allowed, and which side of ' + k + ' the values lie.', k + WHY[op] + '.', b(C(iq(t[1], op, k)))], 'Is exactly ' + k + ' allowed?');
  }
  function sumIntegers(tier, r) {
    var a = r.int(-3, 2), c = a + r.int(3, 5), o1 = r.pick(['lt', 'le']), o2 = r.pick(['lt', 'le']), vals = range(o1 === 'le' ? a : a + 1, o2 === 'le' ? c : c - 1), s = vals.reduce(function (x, y) { return x + y; }, 0);
    return { text: I('n') + ' is an integer and ' + K(f(a) + ' ' + SYM[o1] + ' ' + I('n') + ' ' + SYM[o2] + ' ' + f(c)) + '.<br>Work out the sum of all the possible values of ' + I('n') + '.', kind: 'number', answer: s,
      steps: ['List the values: ' + lst(vals) + '.', 'Add them: ' + K(vals.map(function (v) { return Q.p(v); }).join(' + ') + ' = ' + f(s)), b(f(s))], hint: function () { return 'List every integer that fits, then add.'; } };
  }
  function combine(tier, r) {
    var a = r.int(-6, 4), c = a + r.int(2, 8), o1 = r.pick(['lt', 'le']), o2 = r.pick(['lt', 'le']);
    function D(x, y, p, q) { return f(p) + ' ' + SYM[x] + ' x ' + SYM[y] + ' ' + f(q); }
    return mcq(r, I('x') + ' is ' + (o1 === 'lt' ? 'greater than ' : 'at least ') + f(a) + ' and ' + (o2 === 'lt' ? 'less than ' : 'at most ') + f(c) + '.<br>Which inequality shows this?', D(o1, o2, a, c), [o1 === o2 ? D(TOG[o1], TOG[o2], a, c) : D(o2, o1, a, c), D(o1, o2, c, a), D(FLIP[o1], FLIP[o2], a, c)],
      ['Put the smaller number on the left, ' + I('x') + ' in the middle and the larger number on the right.', '“' + (o1 === 'lt' ? 'Greater than' : 'At least') + ' ' + f(a) + '” gives ' + C(f(a) + ' ' + SYM[o1] + ' x') + '. “' + (o2 === 'lt' ? 'Less than' : 'At most') + ' ' + f(c) + '” gives ' + C('x ' + SYM[o2] + ' ' + f(c)) + '.', b(C(D(o1, o2, a, c)))], 'Write each condition separately first.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Read and write the symbols', gens: [trueStatement, countIntegers, wordsToSymbols] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Which values fit?', gens: [extremeInteger, listIntegers, flipQ] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Inequalities from situations', gens: [context, sumIntegers, combine] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
