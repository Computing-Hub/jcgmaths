/* Question generators for 40.5 Solving quadratic inequalities. */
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
  var X2 = I('x') + '<sup>2</sup>';
  function quad(B, Cc) { var s = X2; if (B) s += (B < 0 ? ' − ' : ' + ') + (Math.abs(B) === 1 ? '' : Math.abs(B)) + I('x'); if (Cc) s += (Cc < 0 ? ' − ' : ' + ') + Math.abs(Cc); return s; }
  function fac(p) { return p === 0 ? I('x') : '(' + I('x') + (p > 0 ? ' − ' + p : ' + ' + (-p)) + ')'; }
  function strict(op) { return op === 'lt' || op === 'gt'; }
  function inside(op) { return op === 'lt' || op === 'le'; }
  function betw(p, q, st) { var s = st ? '&lt;' : '≤'; return K(f(p) + ' ' + s + ' ' + I('x') + ' ' + s + ' ' + f(q)); }
  function outs(p, q, st) { return K(I('x') + ' ' + (st ? '&lt;' : '≤') + ' ' + f(p)) + ' or ' + K(I('x') + ' ' + (st ? '&gt;' : '≥') + ' ' + f(q)); }
  function sol(op, p, q) { return inside(op) ? betw(p, q, strict(op)) : outs(p, q, strict(op)); }
  function alt(op, p, q) { return inside(op) ? outs(p, q, strict(op)) : betw(p, q, strict(op)); }
  function roots(r, lo, hi, gap) { var p = r.nz(lo, hi - gap), q = r.nz(p + gap, hi); return [p, q]; }
  function wrongSet(op, p, q) { return [alt(op, p, q), sol(op, -q, -p), alt(op, -q, -p), K(I('x') + ' ' + SYM[op] + ' ' + f(q)), K(I('x') + ' ' + SYM[op] + ' ' + f(p))]; }
  function why(op) { return 'The curve is U-shaped. It is ' + (inside(op) ? 'below the ' + I('x') + '-axis between the two values.' : 'above the ' + I('x') + '-axis outside the two values.'); }
  // a sketch of a U-shaped curve crossing the x-axis at p and q
  function para(p, q) {
    var o = '<path d="M14 80H206" style="stroke:#1d2733;stroke-width:1.6;fill:none"/><path d="M', x;
    for (x = 38; x <= 182; x += 4) o += (x > 38 ? 'L' : '') + x + ' ' + (80 - 0.0175 * (x - 70) * (x - 150)).toFixed(1);
    o += '" style="stroke:#0f766e;stroke-width:3;fill:none;stroke-linecap:round"/>';
    [[70, 56, p], [150, 164, q]].forEach(function (t) { o += '<circle cx="' + t[0] + '" cy="80" r="4" style="fill:#f6a623;stroke:#1d2733;stroke-width:1.5"/><text x="' + t[1] + '" y="96" style="font:700 12px ui-monospace,monospace;fill:#1d2733;text-anchor:middle">' + f(t[2]) + '</text>'; });
    o += '<text x="212" y="84" style="font:italic 12px Georgia,serif;fill:#1d2733;text-anchor:middle">x</text>';
    return '<svg viewBox="0 0 220 120" style="display:block;width:100%;max-width:15rem;margin:.5rem auto" role="img" aria-label="A sketch of a U-shaped curve crossing the x-axis twice">' + o + '</svg>';
  }
  /* ---------- fluency ---------- */
  function xsq(tier, r) {
    var k = r.int(2, 12), op = r.pick(OPS);
    return mcq(r, 'Solve ' + K(X2 + ' ' + SYM[op] + ' ' + k * k) + '.', sol(op, -k, k), [K(I('x') + ' ' + SYM[op] + ' ' + k), alt(op, -k, k), K(I('x') + ' ' + SYM[op] + ' ±' + k)],
      ['Solve ' + K(X2 + ' = ' + k * k) + ' first: ' + I('x') + ' = ' + k + ' or ' + I('x') + ' = −' + k + '.', 'The curve ' + K(I('y') + ' = ' + X2) + ' is ' + (inside(op) ? 'below ' + k * k + ' between these two values.' : 'above ' + k * k + ' outside these two values.'), b(sol(op, -k, k))], 'There are two critical values, one positive and one negative.');
  }
  function factored(tier, r) {
    var t = roots(r, -6, 6, 1), p = t[0], q = t[1], op = r.pick(OPS);
    return mcq(r, 'Solve ' + K(fac(p) + fac(q) + ' ' + SYM[op] + ' 0') + '.', sol(op, p, q), wrongSet(op, p, q),
      ['The critical values are where each bracket is zero: ' + I('x') + ' = ' + f(p) + ' and ' + I('x') + ' = ' + f(q) + '.', why(op), b(sol(op, p, q))], 'Find the two values that make a bracket zero, then think about the shape of the curve.');
  }
  function countInts(tier, r) {
    var n = r.int(5, 60), st = r.bool(), m = Math.floor(Math.sqrt(n)); if (st && m * m === n) m--;
    return { text: 'How many integers ' + I('x') + ' satisfy ' + K(X2 + ' ' + (st ? '&lt;' : '≤') + ' ' + n) + '?', kind: 'number', answer: 2 * m + 1,
      steps: [K(m + '² = ' + m * m) + ' fits, but ' + K((m + 1) + '² = ' + (m + 1) * (m + 1)) + ' is too big.', 'So ' + I('x') + ' can be any integer from −' + m + ' to ' + m + ', including 0 and the negatives.', 'That is ' + m + ' negative values, 0, and ' + m + ' positive values: ' + b(2 * m + 1) + '.'], hint: function (given) { return given === m || given === m + 1 ? 'Negative integers have positive squares too. And do not forget 0.' : 'Which is the largest integer whose square fits?'; } };
  }
  /* ---------- reasoning ---------- */
  function factorise(tier, r) {
    var t = roots(r, -7, 7, 1), p = t[0], q = t[1], op = r.pick(OPS);
    return mcq(r, 'Solve ' + K(quad(-(p + q), p * q) + ' ' + SYM[op] + ' 0') + '.', sol(op, p, q), wrongSet(op, p, q),
      ['Factorise: ' + K(fac(p) + fac(q) + ' ' + SYM[op] + ' 0'), 'The critical values are ' + I('x') + ' = ' + f(p) + ' and ' + I('x') + ' = ' + f(q) + '.', why(op), b(sol(op, p, q))], 'Factorise first to find the two critical values.');
  }
  function sketchRegion(tier, r) {
    var t = roots(r, -7, 7, 1), p = t[0], q = t[1], neg = r.bool(), opts = ['§Between ' + f(p) + ' and ' + f(q), '§Less than ' + f(p) + ' or greater than ' + f(q), '§Less than ' + f(p) + ' only', '§Greater than ' + f(q) + ' only'], k = neg ? 0 : 1;
    return mcq(r, 'The sketch shows the curve ' + K(I('y') + ' = ' + quad(-(p + q), p * q)) + '.' + para(p, q) + 'For which values of ' + I('x') + ' is ' + K(quad(-(p + q), p * q) + ' ' + (neg ? '&lt;' : '&gt;') + ' 0') + '?', opts[k], opts.filter(function (o, i) { return i !== k; }),
      [(neg ? 'Less than 0' : 'Greater than 0') + ' means the curve is ' + (neg ? 'below' : 'above') + ' the ' + I('x') + '-axis.', 'The curve is ' + (neg ? 'below the axis between the two crossing points.' : 'above the axis to the left of ' + f(p) + ' and to the right of ' + f(q) + '.'), b(opts[k].slice(1))], 'Where is the curve ' + (neg ? 'below' : 'above') + ' the x-axis?');
  }
  function testValue(tier, r) {
    var t = roots(r, -6, 6, 2), p = t[0], q = t[1], gt = r.bool(), right = gt ? (r.bool() ? q + r.int(1, 2) : p - r.int(1, 2)) : p + 1, wrongs = gt ? [p, q, p + 1] : [p, q, q + 1], B = -(p + q), Cc = p * q;
    function val(x) { return x * x + B * x + Cc; }
    return mcq(r, 'Which of these values of ' + I('x') + ' satisfies ' + K(quad(B, Cc) + ' ' + (gt ? '&gt;' : '&lt;') + ' 0') + '?', f(right), wrongs.map(function (w) { return f(w); }),
      ['Factorise: ' + K(fac(p) + fac(q)) + '. The critical values are ' + f(p) + ' and ' + f(q) + ', where the expression is exactly 0.', 'The expression is ' + (gt ? 'positive outside these values.' : 'negative between these values.'), I('x') + ' = ' + b(f(right)) + ' gives ' + f(val(right)) + ', which is ' + (gt ? 'greater' : 'less') + ' than 0.'], 'Substitute each value, or find the critical values.');
  }
  /* ---------- problem solving ---------- */
  function rearrange(tier, r) {
    var t = roots(r, -6, 7, 1), p = t[0], q = t[1], op = r.pick(OPS);
    return mcq(r, 'Solve ' + K(X2 + ' ' + SYM[op] + ' ' + E([[p + q, 'x'], [-p * q, '']])) + '.', sol(op, p, q), wrongSet(op, p, q),
      ['Rearrange so that one side is 0: ' + K(quad(-(p + q), p * q) + ' ' + SYM[op] + ' 0'), 'Factorise: ' + K(fac(p) + fac(q) + ' ' + SYM[op] + ' 0') + ', giving critical values ' + f(p) + ' and ' + f(q) + '.', why(op), b(sol(op, p, q))], 'Get 0 on one side before factorising.');
  }
  function smallestPos(tier, r) {
    var p = -r.int(1, 6), q = r.int(1, 7), st = r.bool(), ans = st ? q + 1 : q;
    return { text: 'What is the smallest positive integer that satisfies ' + K(quad(-(p + q), p * q) + ' ' + (st ? '&gt;' : '≥') + ' 0') + '?', kind: 'number', answer: ans,
      steps: ['Factorise: ' + K(fac(p) + fac(q) + ' ' + (st ? '&gt;' : '≥') + ' 0') + ', with critical values ' + f(p) + ' and ' + q + '.', 'The solution is ' + outs(p, q, st) + '. Positive values must come from the second part.', (st ? q + ' itself gives 0, which is not allowed, so the answer is ' : q + ' itself gives 0, which is allowed, so the answer is ') + b(ans) + '.'], hint: function (given) { return given === 1 && ans !== 1 ? 'Test x = 1. Is the expression positive?' : 'Find the critical values first.'; } };
  }
  function rectArea(tier, r) {
    var m = r.int(3, 9), k = r.int(1, 6), A = m * (m + k);
    return { text: 'A rectangle is ' + I('x') + ' cm wide and ' + K('(' + I('x') + ' + ' + k + ')') + ' cm long. Its area is less than ' + A + ' cm².<br>' + I('x') + ' is a whole number. What is the greatest possible value of ' + I('x') + '?', kind: 'number', answer: m - 1,
      steps: ['Area: ' + K(I('x') + '(' + I('x') + ' + ' + k + ') &lt; ' + A) + ', so ' + K(quad(k, -A) + ' &lt; 0'), 'Factorise: ' + K(fac(m) + fac(-(m + k)) + ' &lt; 0') + ', so ' + betw(-(m + k), m, true) + '.', 'A width is positive, and ' + m + ' itself is not allowed, so the greatest whole number is ' + b(m - 1) + '.'], hint: function (given) { return given === m ? 'x = ' + m + ' gives an area of exactly ' + A + ' cm², which is not less than ' + A + '.' : 'Write the area in terms of x and rearrange to get 0 on one side.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Critical values and regions', gens: [xsq, factored, countInts] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Factorise and sketch', gens: [factorise, sketchRegion, testValue] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Rearrange and apply', gens: [rearrange, smallestPos, rectArea] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
