/* Question generators for 19.2 Graphs of quadratic functions. */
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
  function qfn(p, q2, a) { return function (x) { return (a || 1) * (x - p) * (x - q2); }; }
  function rootsFit(r) { var p = r.int(-4, 1), q2 = p + 2 * r.int(1, 2); return [p, q2]; }       // roots an even distance apart, turning point not too low
  /* ---------- fluency ---------- */
  function tableValue(tier, r) {
    var B = r.int(-4, 4), Cc = r.int(-6, 6), x = r.nz(-4, 4), v = x * x + B * x + Cc;
    return { text: 'Work out the value of ' + I('y') + ' when ' + I('x') + ' = ' + f(x) + ' for ' + K(Yq + quadT(B, Cc)) + '.', kind: 'number', answer: v,
      steps: ['Substitute, taking care with the square: ' + K(sg(x) + '² = ' + x * x) + (x < 0 ? '. A negative number squared is positive.' : '.'), K(x * x + (B ? (B > 0 ? ' + ' : ' − ') + Math.abs(B) + ' × ' + sg(x) : '') + (Cc ? (Cc > 0 ? ' + ' : ' − ') + Math.abs(Cc) : '')), b(f(v))], hint: function (given) { return x < 0 && given === -x * x + B * x + Cc ? 'Squaring a negative number gives a positive answer.' : 'Square first, then do the rest.'; } };
  }
  function rootsFromGraph(tier, r) {
    var t = rootsFit(r), p = t[0], q2 = t[1], big = r.bool(), B = -(p + q2), Cc = p * q2;
    return { text: 'The graph shows ' + K(Yq + quadT(B, Cc)) + '.' + gph({ x: [-6, 6], y: [-6, 10], yl: 2 }, [{ fn: qfn(p, q2) }]) + 'Use it to find the ' + (big ? 'larger' : 'smaller') + ' solution of ' + K(quadT(B, Cc) + ' = 0') + '.', kind: 'number', answer: big ? q2 : p,
      steps: ['The solutions of ' + K(quadT(B, Cc) + ' = 0') + ' are where ' + I('y') + ' = 0: where the curve crosses the ' + I('x') + '-axis.', 'It crosses at ' + I('x') + ' = ' + f(p) + ' and ' + I('x') + ' = ' + f(q2) + '.', 'The ' + (big ? 'larger' : 'smaller') + ' is ' + b(f(big ? q2 : p)) + '.'], hint: function () { return 'Where does the curve cross the x-axis?'; } };
  }
  /* ---------- reasoning ---------- */
  function turningPoint(tier, r) {
    var h = r.int(-3, 3), k = r.int(-4, 3), a = r.pick([1, 1, -1]); if (a === -1) k = r.int(1, 6);
    return mcq(r, 'What are the coordinates of the turning point of this curve?' + gph({ x: [-6, 6], y: [-7, 9], yl: 2 }, [{ fn: function (x) { return a * (x - h) * (x - h) + k; } }]), pt(h, k), [pt(k, h), pt(-h || 1, k), pt(h, -k || 1), pt(0, a * h * h + k)].filter(function (p) { return p !== pt(h, k); }),
      ['The turning point is the ' + (a > 0 ? 'lowest' : 'highest') + ' point of the curve.', 'It is at ' + I('x') + ' = ' + f(h) + ', ' + I('y') + ' = ' + f(k) + '. The ' + I('x') + '-coordinate comes first.', b(pt(h, k))], 'Find the ' + (a > 0 ? 'lowest' : 'highest') + ' point. Across first, then up.');
  }
  function shapeSign(tier, r) {
    var a = r.pick([-3, -2, -1, 1, 2, 3]), B = r.int(-5, 5), Cc = r.nz(-8, 8);
    function O(u, c) { return '§' + (u ? 'U-shaped' : 'An upside-down U') + ', crossing the ' + I('y') + '-axis at ' + f(c); }
    return mcq(r, 'Without plotting it, describe the graph of ' + K(Yq + quadT(B, Cc, a)) + '.', O(a > 0, Cc), [O(a < 0, Cc), O(a > 0, -Cc), O(a < 0, -Cc), O(a > 0, B === Cc ? B + 1 : B)],
      ['The number in front of ' + X2 + ' is ' + (a > 0 ? 'positive, so the curve is U-shaped.' : 'negative, so the curve is an upside-down U.'), 'When ' + I('x') + ' = 0, ' + I('y') + ' = ' + f(Cc) + ', so it crosses the ' + I('y') + '-axis at ' + f(Cc) + '.', b(O(a > 0, Cc).slice(1))], 'Look at the sign of the x² term and at the constant.');
  }
  /* ---------- problem solving ---------- */
  function symmetry(tier, r) {
    var t = rootsFit(r), p = t[0], q2 = p + 2 * r.int(1, 4);
    return { text: 'The curve ' + K(Yq + fac(p) + fac(q2)) + ' has a line of symmetry ' + I('x') + ' = ' + I('k') + '. Find ' + I('k') + '.', kind: 'number', answer: (p + q2) / 2,
      steps: ['The curve crosses the ' + I('x') + '-axis where each bracket is zero: ' + I('x') + ' = ' + f(p) + ' and ' + I('x') + ' = ' + f(q2) + '.', 'The line of symmetry is halfway between them: ' + K(fr(f(p) + ' + ' + sg(q2), 2)), I('k') + ' = ' + b(f((p + q2) / 2))], hint: function () { return 'A quadratic curve is symmetrical. The mirror line is halfway between the two roots.'; } };
  }
  function matchEquation(tier, r) {
    var t = rootsFit(r), p = t[0], q2 = t[1]; if (p === -q2) { p -= 1; q2 -= 1; }
    function O(a, c) { return K(Yq + fac(a) + fac(c)); }
    return mcq(r, 'Which equation matches this graph?' + gph({ x: [-7, 7], y: [-6, 10], yl: 2 }, [{ fn: qfn(p, q2) }]), O(p, q2), [O(-q2, -p), O(p, q2 + 1), O(p - 1, q2)],
      ['The curve crosses the ' + I('x') + '-axis at ' + f(p) + ' and ' + f(q2) + '.', 'A root at ' + f(p) + ' comes from the bracket ' + K(fac(p)) + ', which is zero when ' + I('x') + ' = ' + f(p) + '. The signs in the brackets are the opposite of the roots.', b(O(p, q2))], 'Which values of x make each bracket zero?');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Values and roots', gens: [tableValue, rootsFromGraph] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Shape and turning point', gens: [turningPoint, shapeSign] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Symmetry and equations', gens: [symmetry, matchEquation] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
