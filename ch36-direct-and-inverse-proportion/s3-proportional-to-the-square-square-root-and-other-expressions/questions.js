/* Question generators for 36.3 Proportional to the square, square root and other expressions. */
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
  function money(v) { return '£' + (Math.round(v * 100) % 100 === 0 ? f(Math.round(v)) : (Math.round(v * 100) / 100).toFixed(2)); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function pw(base, e) { return base + '<sup>' + e + '</sup>'; }
  function exact(P, mult100, n) { var c = P * 100, i; for (i = 0; i < n; i++) { c = c * mult100; if (c % 100 !== 0) return null; c = c / 100; } return c / 100; }      // P × (mult100/100)^n if it is exact to the penny
  function mul(r, sign) { return ((100 + sign * r) / 100).toString(); }
  /* ---------- fluency ---------- */
  function squareProp(tier, r) {
    var k = r.pick([2, 3, 5, 0.5, 4]), b0 = k % 1 ? r.pick([2, 4, 6]) : r.int(2, 5), c = r.int(6, 10);
    return { text: I('y') + ' is directly proportional to the square of ' + I('x') + '. When ' + I('x') + ' = ' + b0 + ', ' + I('y') + ' = ' + k * b0 * b0 + '.<br>Find ' + I('y') + ' when ' + I('x') + ' = ' + c + '.', kind: 'number', answer: k * c * c,
      steps: ['Write ' + K(Yq + I('k') + X2) + ' and substitute: ' + K(k * b0 * b0 + ' = ' + I('k') + ' × ' + b0 + '² = ' + b0 * b0 + I('k')) + ', so ' + I('k') + ' = ' + k + '.', K(Yq + k + ' × ' + c + '² = ' + k + ' × ' + c * c), I('y') + ' = ' + b(k * c * c)], hint: function (given) { return Math.abs(given - k * b0 * c) < 1e-9 ? 'It is proportional to x squared, not to x. Use y = kx².' : 'Use y = kx² and find k first.'; } };
  }
  function rootProp(tier, r) {
    var k = r.pick([2, 3, 4, 5, 10]), x1 = r.pick([4, 9, 16, 25]), x2 = r.pick([36, 49, 64, 81, 100, 144]);
    return { text: I('y') + ' is directly proportional to the square root of ' + I('x') + '. When ' + I('x') + ' = ' + x1 + ', ' + I('y') + ' = ' + k * Math.sqrt(x1) + '.<br>Find ' + I('y') + ' when ' + I('x') + ' = ' + x2 + '.', kind: 'number', answer: k * Math.sqrt(x2),
      steps: ['Write ' + K(Yq + I('k') + '√' + I('x')) + ' and substitute: ' + K(k * Math.sqrt(x1) + ' = ' + I('k') + ' × √' + x1 + ' = ' + Math.sqrt(x1) + I('k')) + ', so ' + I('k') + ' = ' + k + '.', K(Yq + k + ' × √' + x2 + ' = ' + k + ' × ' + Math.sqrt(x2)), I('y') + ' = ' + b(k * Math.sqrt(x2))], hint: function () { return 'Use y = k√x and find k first.'; } };
  }
  /* ---------- reasoning ---------- */
  function invSquare(tier, r) {
    var k = r.pick([36, 64, 100, 144, 400, 900]), ds = [1, 2, 3, 4, 5, 6, 10].filter(function (x) { return k % (x * x) === 0; }), p = r.shuffle(ds).slice(0, 2), x1 = p[0], x2 = p[1];
    return { text: I('y') + ' is inversely proportional to the square of ' + I('x') + '. When ' + I('x') + ' = ' + x1 + ', ' + I('y') + ' = ' + k / (x1 * x1) + '.<br>Find ' + I('y') + ' when ' + I('x') + ' = ' + x2 + '.', kind: 'number', answer: k / (x2 * x2),
      steps: ['Write ' + K(Yq + fr(I('k'), X2)) + ' and substitute: ' + K(k / (x1 * x1) + ' = ' + fr(I('k'), x1 * x1)) + ', so ' + K(I('k') + ' = ' + k / (x1 * x1) + ' × ' + x1 * x1 + ' = ' + k) + '.', K(Yq + fr(k, x2 + '²') + ' = ' + fr(k, x2 * x2)), I('y') + ' = ' + b(k / (x2 * x2))], hint: function () { return 'Use y = k ÷ x² and find k first.'; } };
  }
  function effect(tier, r) {
    var t = r.pick([['directly proportional to the square of ' + I('x'), 2, 'multiplied by 4', '2² = 4'], ['directly proportional to the square of ' + I('x'), 3, 'multiplied by 9', '3² = 9'], ['directly proportional to the cube of ' + I('x'), 2, 'multiplied by 8', '2³ = 8'], ['directly proportional to the square root of ' + I('x'), 4, 'multiplied by 2', '√4 = 2'], ['directly proportional to the square root of ' + I('x'), 9, 'multiplied by 3', '√9 = 3'], ['inversely proportional to the square of ' + I('x'), 2, 'divided by 4', '2² = 4, and it is on the bottom'], ['inversely proportional to ' + I('x'), 3, 'divided by 3', 'the 3 is on the bottom'], ['inversely proportional to the square of ' + I('x'), 3, 'divided by 9', '3² = 9, and it is on the bottom']]);
    var all = ['multiplied by 2', 'multiplied by 3', 'multiplied by 4', 'multiplied by 8', 'multiplied by 9', 'divided by 3', 'divided by 4', 'divided by 9', 'multiplied by ' + t[1], 'divided by ' + t[1]].filter(function (x, i, a) { return a.indexOf(x) === i && x !== t[2]; });
    var pick = ['multiplied by ' + t[1], 'divided by ' + t[1]].filter(function (x) { return x !== t[2]; }).concat(r.shuffle(all)).filter(function (x, i, a) { return a.indexOf(x) === i; });
    return mcq(r, I('y') + ' is ' + t[0] + '. ' + I('x') + ' is multiplied by ' + t[1] + '. What happens to ' + I('y') + '?', '§It is ' + t[2], pick.map(function (x) { return '§It is ' + x; }),
      ['Replace ' + I('x') + ' by ' + t[1] + I('x') + ' in the formula and see what factor comes out: ' + t[3] + '.', b('It is ' + t[2])], 'Try it with a simple formula and numbers.');
  }
  /* ---------- problem solving ---------- */
  function formula(tier, r) {
    var k = r.pick([2, 3, 4, 5]), b0 = r.int(2, 5), a = k * b0 * b0;
    return mcq(r, I('y') + ' is directly proportional to ' + X2 + '. When ' + I('x') + ' = ' + b0 + ', ' + I('y') + ' = ' + a + '. Which formula connects ' + I('y') + ' and ' + I('x') + '?', eqOpt(k + X2), [eqOpt(a / b0 + X2), eqOpt(a + X2), eqOpt(a / b0 + I('x')), eqOpt(k + I('x'))],
      [K(Yq + I('k') + X2) + ', so ' + K(a + ' = ' + I('k') + ' × ' + b0 * b0), K(I('k') + ' = ' + a + ' ÷ ' + b0 * b0 + ' = ' + k), b(eqOpt(k + X2))], 'Square x before dividing to find k.');
  }
  function findXsq(tier, r) {
    var k = r.pick([2, 3, 5, 0.5]), b0 = k % 1 ? 2 : r.int(2, 4), x = r.int(5, 12);
    return { text: I('y') + ' is directly proportional to the square of ' + I('x') + ', and ' + I('x') + ' is positive. When ' + I('x') + ' = ' + b0 + ', ' + I('y') + ' = ' + k * b0 * b0 + '.<br>Find ' + I('x') + ' when ' + I('y') + ' = ' + k * x * x + '.', kind: 'number', answer: x,
      steps: [K(I('k') + ' = ' + k * b0 * b0 + ' ÷ ' + b0 * b0 + ' = ' + k) + ', so ' + K(Yq + k + X2), K(k * x * x + ' = ' + k + X2) + ', so ' + K(X2 + ' = ' + x * x), I('x') + ' = ' + K('√' + x * x) + ' = ' + b(x)], hint: function (given) { return given === x * x ? 'That is x². Take the square root.' : 'Find k, then solve for x² and take the square root.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Squares and square roots', gens: [squareProp, rootProp] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Inverse squares and scaling', gens: [invSquare, effect] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Formulas and working backwards', gens: [formula, findXsq] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
