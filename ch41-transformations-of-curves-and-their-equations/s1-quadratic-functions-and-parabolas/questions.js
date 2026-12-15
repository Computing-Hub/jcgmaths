/* Question generators for 41.1 Quadratic functions and parabolas. */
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
  function pt(x, y) { return '(' + f(x) + ', ' + f(y) + ')'; }
  function sg(n) { return n < 0 ? '(' + f(n) + ')' : String(n); }
  var X2 = I('x') + '<sup>2</sup>', X3 = I('x') + '<sup>3</sup>', Yq = I('y') + ' = ';
  function lin(m, c) { var mx = m === 0 ? '' : (m === 1 ? '' : m === -1 ? '−' : f(m)) + I('x'); return mx ? mx + (c > 0 ? ' + ' + c : c < 0 ? ' − ' + (-c) : '') : f(c); }
  function quadT(B, Cc, lead) { var s = (lead === -1 ? '−' : lead && lead !== 1 ? lead : '') + X2; if (B) s += (B < 0 ? ' − ' : ' + ') + (Math.abs(B) === 1 ? '' : Math.abs(B)) + I('x'); if (Cc) s += (Cc < 0 ? ' − ' : ' + ') + Math.abs(Cc); return s; }
  function fac(p) { return p === 0 ? I('x') : '(' + I('x') + (p > 0 ? ' − ' + p : ' + ' + (-p)) + ')'; }
  // a small graph for question text. o = { x: [min, max], y: [min, max], xl, yl (label every n), w, h }; items: { fn }, { pt: [x, y], label }, { circle: r }
  function gph(o, items) {
    var W = o.w || 236, H = o.h || 210, pad = 15, xs = (W - 2 * pad) / (o.x[1] - o.x[0]), ys = (H - 2 * pad) / (o.y[1] - o.y[0]), s = '', i, xl = o.xl || 1, yl = o.yl || 1, cols = ['#0f766e', '#d2472a', '#6b4a8a'], n = 0;
    function X(x) { return +(pad + (x - o.x[0]) * xs).toFixed(1); } function Y(y) { return +(pad + (o.y[1] - y) * ys).toFixed(1); }
    for (i = Math.ceil(o.x[0]); i <= o.x[1]; i++) if (i % (o.xg || 1) === 0) s += '<path d="M' + X(i) + ' ' + Y(o.y[0]) + 'V' + Y(o.y[1]) + '" style="stroke:#e0dbcc;stroke-width:1;fill:none"/>';
    for (i = Math.ceil(o.y[0]); i <= o.y[1]; i++) if (i % (o.yg || 1) === 0) s += '<path d="M' + X(o.x[0]) + ' ' + Y(i) + 'H' + X(o.x[1]) + '" style="stroke:#e0dbcc;stroke-width:1;fill:none"/>';
    s += '<path d="M' + X(o.x[0]) + ' ' + Y(0) + 'H' + X(o.x[1]) + 'M' + X(0) + ' ' + Y(o.y[0]) + 'V' + Y(o.y[1]) + '" style="stroke:#1d2733;stroke-width:1.7;fill:none"/>';
    for (i = Math.ceil(o.x[0]); i <= o.x[1]; i++) if (i !== 0 && i % xl === 0) s += '<text x="' + X(i) + '" y="' + (Y(0) + 11) + '" style="font:9px ui-monospace,monospace;fill:#55606d;text-anchor:middle">' + f(i) + '</text>';
    for (i = Math.ceil(o.y[0]); i <= o.y[1]; i++) if (i !== 0 && i % yl === 0) s += '<text x="' + (X(0) - 4) + '" y="' + (Y(i) + 3) + '" style="font:9px ui-monospace,monospace;fill:#55606d;text-anchor:end">' + f(i) + '</text>';
    s += '<text x="' + (X(o.x[1]) + 8) + '" y="' + (Y(0) + 4) + '" style="font:italic 11px Georgia,serif;fill:#1d2733;text-anchor:middle">x</text><text x="' + X(0) + '" y="' + (Y(o.y[1]) - 4) + '" style="font:italic 11px Georgia,serif;fill:#1d2733;text-anchor:middle">y</text>';
    items.forEach(function (it2) {
      if (it2.fn) { var dstr = '', pen = false, k, N = 480, prev = null; for (k = 0; k <= N; k++) { var x = o.x[0] + (o.x[1] - o.x[0]) * k / N, y = it2.fn(x); if (!isFinite(y) || y > o.y[1] + 1e-9 || y < o.y[0] - 1e-9 || (prev !== null && Math.abs(y - prev) > (o.y[1] - o.y[0]) / 2)) { pen = false; prev = null; continue; } dstr += (pen ? 'L' : 'M') + X(x) + ' ' + Y(y); pen = true; prev = y; } s += '<path d="' + dstr + '" style="stroke:' + cols[n++ % 3] + ';stroke-width:2.5;fill:none;stroke-linecap:round;stroke-linejoin:round"/>'; }
      if (it2.circle) s += '<circle cx="' + X(0) + '" cy="' + Y(0) + '" r="' + (it2.circle * xs).toFixed(1) + '" style="stroke:#0f766e;stroke-width:2.5;fill:none"/>';
      if (it2.pt) s += '<circle cx="' + X(it2.pt[0]) + '" cy="' + Y(it2.pt[1]) + '" r="4" style="fill:#f6a623;stroke:#1d2733;stroke-width:1.5"/>' + (it2.label ? '<text x="' + (X(it2.pt[0]) + 8) + '" y="' + (Y(it2.pt[1]) - 6) + '" style="font:700 11px ui-monospace,monospace;fill:#1d2733">' + it2.label + '</text>' : '');
    });
    return '<svg viewBox="0 0 ' + (W + 10) + ' ' + H + '" style="display:block;width:100%;max-width:' + Math.round(W / 14) + 'rem;margin:.5rem auto" role="img" aria-label="A graph">' + s + '</svg>';
  }
  function tbl(rows) { var c = 'style="border:1.5px solid #1d2733;padding:.2rem .55rem;text-align:center"'; return '<table style="border-collapse:collapse;margin:.5rem auto;font:500 .95rem ui-monospace,monospace">' + rows.map(function (r2) { return '<tr>' + r2.map(function (v, i) { return '<t' + (i ? 'd' : 'h') + ' ' + c + '>' + v + '</t' + (i ? 'd' : 'h') + '>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
  function eqOpt(s) { return K(Yq + s); }
  function sq(a, p) { return (a === 0 ? I('x') : '(' + I('x') + (a > 0 ? ' − ' + a : ' + ' + (-a)) + ')') + '<sup>' + (p || 2) + '</sup>'; }   // (x − a)²
  function pm(v) { return v > 0 ? ' + ' + v : v < 0 ? ' − ' + (-v) : ''; }
  function fx(inner, outer, neg) { return (neg ? '−' : '') + 'f(' + inner + ')' + (outer || ''); }
  function shiftWords(a, bq) { var w = []; if (a) w.push(Math.abs(a) + ' unit' + (Math.abs(a) === 1 ? '' : 's') + ' to the ' + (a > 0 ? 'right' : 'left')); if (bq) w.push(Math.abs(bq) + ' unit' + (Math.abs(bq) === 1 ? '' : 's') + ' ' + (bq > 0 ? 'up' : 'down')); return w.join(' and '); }
  function uniq(right, list) { var seen = {}; seen[right] = 1; return list.filter(function (x) { if (seen[x]) return false; seen[x] = 1; return true; }); }
  function nzr(r, lo, hi) { var v; do { v = r.int(lo, hi); } while (v === 0); return v; }
  function ab(r) { var a, bq; do { a = nzr(r, -5, 5); bq = nzr(r, -6, 6); } while (Math.abs(a) === Math.abs(bq)); return [a, bq]; }
  /* ---------- fluency ---------- */
  function vertex(tier, r) {
    var p = ab(r), a = p[0], bq = p[1];
    return mcq(r, 'Write down the coordinates of the turning point of ' + K(Yq + sq(a) + pm(bq)) + '.', K(pt(a, bq)), [K(pt(-a, bq)), K(pt(a, -bq)), K(pt(bq, a)), K(pt(-a, -bq))],
      [K(Yq + '(' + I('x') + ' − ' + I('a') + ')<sup>2</sup> + ' + I('b')) + ' has its turning point at ' + K('(' + I('a') + ', ' + I('b') + ')') + '.', 'The bracket is zero when ' + K(I('x') + ' = ' + f(a)) + ', and then ' + K(I('y') + ' = ' + f(bq)) + '.', b(pt(a, bq))], 'What value of x makes the bracket equal to zero?');
  }
  function describeShift(tier, r) {
    var horiz = r.bool(), a = nzr(r, -5, 5), right = '§A translation of ' + shiftWords(horiz ? a : 0, horiz ? 0 : a);
    return mcq(r, 'Describe the transformation that maps the graph of ' + K(Yq + X2) + ' onto the graph of ' + K(Yq + (horiz ? sq(a) : X2 + pm(a))) + '.', right, uniq(right, ['§A translation of ' + shiftWords(horiz ? -a : 0, horiz ? 0 : -a), '§A translation of ' + shiftWords(horiz ? 0 : a, horiz ? a : 0), '§A translation of ' + shiftWords(horiz ? 0 : -a, horiz ? -a : 0)]),
      [horiz ? 'A number inside the bracket with ' + I('x') + ' moves the graph sideways, in the opposite direction to the sign.' : 'A number added outside moves the graph up or down, in the same direction as the sign.', 'The turning point moves from (0, 0) to ' + pt(horiz ? a : 0, horiz ? 0 : a) + '.', b(right.slice(1))], 'Where is the turning point of the new graph?');
  }
  /* ---------- reasoning ---------- */
  function minValue(tier, r) {
    var p = nzr(r, -5, 5), q = r.int(-6, 12), ask = r.bool();
    return { text: 'By completing the square, find the ' + (ask ? 'minimum value of ' + I('y') : I('x') + '-coordinate of the turning point') + ' for ' + K(Yq + quadT(2 * p, q)) + '.', kind: 'number', answer: ask ? q - p * p : -p,
      steps: ['Halve the coefficient of ' + I('x') + ': ' + K(quadT(2 * p, q) + ' = ' + sq(-p) + ' − ' + p * p + pm(q)), K(Yq + sq(-p) + pm(q - p * p)), 'The turning point is ' + pt(-p, q - p * p) + ', so the ' + (ask ? 'minimum value is ' + b(f(q - p * p)) : I('x') + '-coordinate is ' + b(f(-p))) + '.'], hint: function (given) { return !ask && given === p ? 'Check the sign: the bracket is zero when x = ' + f(-p) + '.' : 'Write the expression in the form (x + p)² + q.'; } };
  }
  function equationFromGraph(tier, r) {
    var a = nzr(r, -3, 3), bq = nzr(r, -3, 3); if (Math.abs(a) === Math.abs(bq)) bq = bq > 0 ? (bq % 3) + 1 : -((-bq % 3) + 1);
    var right = eqOpt(sq(a) + pm(bq)), q = mcq(r, 'This graph is a translation of ' + K(Yq + X2) + '. What is its equation?' + gph({ x: [-6, 6], y: [-4, 8], xl: 2, yl: 2 }, [{ fn: function (x) { return (x - a) * (x - a) + bq; } }, { pt: [a, bq] }]), right, [eqOpt(sq(-a) + pm(bq)), eqOpt(sq(a) + pm(-bq)), eqOpt(sq(bq) + pm(a))],
      ['The turning point is at ' + pt(a, bq) + '.', 'A turning point at ' + K('(' + I('a') + ', ' + I('b') + ')') + ' gives ' + K(Yq + '(' + I('x') + ' − ' + I('a') + ')<sup>2</sup> + ' + I('b')) + '.', b(right)], 'Read the coordinates of the turning point first.');
    q.dbg = [a, bq]; return q;
  }
  /* ---------- problem solving ---------- */
  function symmetry(tier, r) {
    var p = nzr(r, -6, 6), q = r.int(-8, 8);
    return { text: 'The graph of ' + K(Yq + quadT(2 * p, q)) + ' has a vertical line of symmetry ' + K(I('x') + ' = ' + I('k')) + '. Find ' + I('k') + '.', kind: 'number', answer: -p,
      steps: ['Complete the square: ' + K(Yq + sq(-p) + pm(q - p * p)), 'The line of symmetry passes through the turning point, where the bracket is zero.', I('k') + ' = ' + b(f(-p))], hint: function (given) { return given === p ? 'Check the sign.' : 'The line of symmetry goes through the turning point.'; } };
  }
  function maximum(tier, r) {
    var p = ab(r), a = p[0], bq = p[1], right = '§A maximum at ' + pt(a, bq);
    return mcq(r, 'What kind of turning point does ' + K(Yq + '−' + sq(a) + pm(bq)) + ' have, and where is it?', right, ['§A minimum at ' + pt(a, bq), '§A maximum at ' + pt(-a, bq), '§A minimum at ' + pt(-a, bq), '§A maximum at ' + pt(a, -bq)],
      ['The minus sign in front of the bracket reflects the parabola, so it opens downwards and has a maximum.', 'The bracket is zero when ' + K(I('x') + ' = ' + f(a)) + ', giving ' + K(I('y') + ' = ' + f(bq)) + '.', b(right.slice(1))], 'A negative squared term gives a “hill”, not a “valley”.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Turning points and translations', gens: [vertex, describeShift] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Completing the square', gens: [minValue, equationFromGraph] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Symmetry and maximum points', gens: [symmetry, maximum] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
