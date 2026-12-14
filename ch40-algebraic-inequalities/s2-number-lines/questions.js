/* Question generators for 40.2 Number lines. */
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
  function closed(op) { return op === 'le' || op === 'ge'; }
  function dir(op) { return op === 'gt' || op === 'ge' ? 1 : -1; }
  function desc(op) { return (closed(op) ? 'A filled circle' : 'An open circle') + ', with the arrow pointing ' + (dir(op) > 0 ? 'right' : 'left'); }
  function seg(r) { var a = r.int(-5, 1), c = Math.min(5, a + r.int(2, 6)); return { a: a, c: c, o1: r.pick(['lt', 'le']), o2: r.pick(['lt', 'le']) }; }
  function segPic(s) { return nl(-6, 6, { a: s.a, closed: s.o1 === 'le', b: s.c, bclosed: s.o2 === 'le' }); }
  function segVals(s) { return range(s.o1 === 'le' ? s.a : s.a + 1, s.o2 === 'le' ? s.c : s.c - 1); }
  function segSteps(s) { return 'The circle at ' + f(s.a) + ' is ' + (s.o1 === 'le' ? 'filled, so ' + f(s.a) + ' is included' : 'open, so ' + f(s.a) + ' is not included') + '. The circle at ' + f(s.c) + ' is ' + (s.o2 === 'le' ? 'filled, so ' + f(s.c) + ' is included' : 'open, so ' + f(s.c) + ' is not included') + '.'; }
  /* ---------- fluency ---------- */
  function readRay(tier, r) {
    var a = r.int(-4, 4), op = r.pick(OPS);
    return mcq(r, 'Which inequality is shown on this number line?' + nl(-6, 6, { a: a, closed: closed(op), dir: dir(op) }), iq('x', op, f(a)), others(op).map(function (o) { return iq('x', o, f(a)); }),
      ['The circle at ' + f(a) + ' is ' + (closed(op) ? 'filled in, so ' + f(a) + ' is included.' : 'open, so ' + f(a) + ' is not included.'), 'The arrow points ' + (dir(op) > 0 ? 'right, towards the larger numbers.' : 'left, towards the smaller numbers.'), b(C(iq('x', op, f(a))))], 'Look at the circle first, then the direction of the arrow.');
  }
  function circleType(tier, r) {
    var a = r.int(-8, 8), op = r.pick(OPS);
    return mcq(r, C(iq('x', op, f(a))) + ' is drawn on a number line. What goes at ' + f(a) + '?', '§' + desc(op), others(op).map(function (o) { return '§' + desc(o); }),
      [(closed(op) ? 'The symbol includes “or equal to”, so ' + f(a) + ' is included: a filled circle.' : 'The symbol is strict, so ' + f(a) + ' is not included: an open circle.'), I('x') + ' is ' + (dir(op) > 0 ? 'greater' : 'less') + ' than ' + f(a) + ', so the arrow points ' + (dir(op) > 0 ? 'right' : 'left') + '.', b(desc(op))], 'Filled means included. Open means not included.');
  }
  function readSegment(tier, r) {
    var s = seg(r); function D(x, y) { return f(s.a) + ' ' + SYM[x] + ' x ' + SYM[y] + ' ' + f(s.c); }
    return mcq(r, 'Which inequality is shown on this number line?' + segPic(s), D(s.o1, s.o2), [D(TOG[s.o1], s.o2), D(s.o1, TOG[s.o2]), D(TOG[s.o1], TOG[s.o2])],
      [segSteps(s), I('x') + ' lies between the two circles.', b(C(D(s.o1, s.o2)))], 'Filled circles are included (≤). Open circles are not (&lt;).');
  }
  /* ---------- reasoning ---------- */
  function whichValue(tier, r) {
    var a = r.int(-4, 4), op = r.pick(OPS), d = dir(op), right = closed(op) ? a : a + d * 0.5, wrongs = closed(op) ? [a - d, a - d * 0.5, a - d * 3] : [a, a - d, a - d * 2];
    return mcq(r, 'Which of these values of ' + I('x') + ' is included on this number line?' + nl(-6, 6, { a: a, closed: closed(op), dir: d }), f(right), wrongs.map(function (w) { return f(w); }),
      ['The line shows ' + C(iq('x', op, f(a))) + '.', closed(op) ? 'The circle is filled in, so ' + f(a) + ' itself is included. The other values are on the wrong side.' : 'The circle is open, so ' + f(a) + ' itself is not included, but ' + f(right) + ' is on the shaded side.', b(f(right))], 'Is the circle filled in or open?');
  }
  function countOnLine(tier, r) {
    var s = seg(r), vals = segVals(s);
    return { text: 'How many integers are included on this number line?' + segPic(s), kind: 'number', answer: vals.length,
      steps: [segSteps(s), 'The integers included are ' + lst(vals) + '.', 'That is ' + b(vals.length) + '.'], hint: function () { return 'An open circle means that end is not counted.'; } };
  }
  function whichDiagram(tier, r) {
    var a = r.int(-4, 4), op = r.pick(OPS); function P(o) { return nl(-6, 6, { a: a, closed: closed(o), dir: dir(o) }); }
    return mcq(r, 'Which number line shows ' + C(iq('x', op, f(a))) + '?', P(op), others(op).map(P),
      [(closed(op) ? f(a) + ' is included, so the circle is filled in.' : f(a) + ' is not included, so the circle is open.'), I('x') + ' is ' + (dir(op) > 0 ? 'greater' : 'less') + ' than ' + f(a) + ', so the arrow points ' + (dir(op) > 0 ? 'right' : 'left') + '.', b(desc(op))], 'Decide the circle first, then the direction.');
  }
  /* ---------- problem solving ---------- */
  function both(tier, r) {
    var a = r.int(-4, 1), c = a + r.int(3, 6), o1 = r.pick(['gt', 'ge']), o2 = r.pick(['lt', 'le']), vals = range(o1 === 'ge' ? a : a + 1, o2 === 'le' ? c : c - 1);
    return { text: I('x') + ' is an integer. Both ' + C(iq('x', o1, f(a))) + ' and ' + C(iq('x', o2, f(c))) + ' are true.<br>How many possible values of ' + I('x') + ' are there?', kind: 'number', answer: vals.length,
      steps: ['Together the two inequalities say ' + K(f(a) + ' ' + SYM[FLIP[o1]] + ' ' + I('x') + ' ' + SYM[o2] + ' ' + f(c)) + '.', 'The integers that fit are ' + lst(vals) + '.', 'That is ' + b(vals.length) + ' values.'], hint: function () { return 'Picture both on one number line. Where do they overlap?'; } };
  }
  function greatestExpr(tier, r) {
    var s = seg(r), vals = segVals(s), m = r.int(2, 4), c = r.int(1, 5), big = r.bool(), n = big ? vals[vals.length - 1] : vals[0], v = m * n + c;
    return { text: 'The number line shows the possible values of an integer ' + I('n') + '.' + segPic(s) + 'Work out the ' + (big ? 'greatest' : 'least') + ' possible value of ' + K(E([[m, 'n'], [c, '']])) + '.', kind: 'number', answer: v,
      steps: [segSteps(s), 'The ' + (big ? 'greatest' : 'least') + ' integer value of ' + I('n') + ' is ' + f(n) + '.', K(m + ' × ' + Q.p(n) + ' + ' + c) + ' = ' + b(f(v))], hint: function () { return 'Find the ' + (big ? 'largest' : 'smallest') + ' integer on the line first.'; } };
  }
  function smallestOnLine(tier, r) {
    var s = seg(r), vals = segVals(s), big = r.bool(), n = big ? vals[vals.length - 1] : vals[0];
    return { text: 'The number line shows the possible values of an integer ' + I('n') + '.' + segPic(s) + 'What is the ' + (big ? 'largest' : 'smallest') + ' possible value of ' + I('n') + '?', kind: 'number', answer: n,
      steps: [segSteps(s), 'The ' + (big ? 'largest' : 'smallest') + ' integer included is ' + b(f(n)) + '.'], hint: function () { return 'Check whether the end circle is filled in.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Read a number line', gens: [readRay, circleType, readSegment] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Included or not?', gens: [whichValue, countOnLine, whichDiagram] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Using the values shown', gens: [both, greatestExpr, smallestOnLine] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
