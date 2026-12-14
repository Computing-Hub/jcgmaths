/* Question generators for 19.4 Plotting, sketching and recognising graphs. */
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
  var SHAPES = { line: [function (x) { return x + 1; }, 'A straight line', 'the same steepness everywhere'], quadratic: [function (x) { return x * x - 3; }, 'A quadratic curve', 'one smooth U-shaped bend and a line of symmetry'], cubic: [function (x) { return x * x * x / 3 - 2 * x; }, 'A cubic curve', 'an S-shape with two bends'], reciprocal: [function (x) { return 4 / x; }, 'A reciprocal curve', 'two separate parts that never touch the axes'] }, TYPES = Object.keys(SHAPES);
  /* ---------- fluency ---------- */
  function completeTable(tier, r) {
    var quad = r.bool(), m = r.int(2, 4), c = r.int(-5, 5), xs = [-2, -1, 0, 1, 2], fn = quad ? function (x) { return x * x + c; } : function (x) { return m * x + c; }, miss = r.int(0, 4), eq = quad ? quadT(0, c) : lin(m, c);
    return { text: 'Complete the table for ' + K(Yq + eq) + '. What is the missing value?' + tbl([[I('x')].concat(xs.map(function (x) { return f(x); })), [I('y')].concat(xs.map(function (x, i) { return i === miss ? '?' : f(fn(x)); }))]), kind: 'number', answer: fn(xs[miss]),
      steps: ['Substitute ' + I('x') + ' = ' + f(xs[miss]) + ' into the equation.', quad ? K(sg(xs[miss]) + '² ' + (c >= 0 ? '+ ' + c : '− ' + (-c)) + ' = ' + xs[miss] * xs[miss] + (c >= 0 ? ' + ' + c : ' − ' + (-c))) : K(m + ' × ' + sg(xs[miss]) + (c >= 0 ? ' + ' + c : ' − ' + (-c))), b(f(fn(xs[miss])))], hint: function () { return quad && xs[miss] < 0 ? 'A negative number squared is positive.' : 'Put the x value into the equation.'; } };
  }
  function recogniseF(tier, r) {
    var k = r.pick(TYPES), flip = r.bool();
    return mcq(r, 'What type of graph is this?' + gph({ x: [-5, 5], y: [-6, 6], yl: 2 }, [{ fn: function (x) { return (flip ? -1 : 1) * SHAPES[k][0](x); } }]), '§' + SHAPES[k][1], TYPES.filter(function (x) { return x !== k; }).map(function (x) { return '§' + SHAPES[x][1]; }),
      ['This graph has ' + SHAPES[k][2] + '.', b(SHAPES[k][1])], 'How many bends does it have? Is it in one piece?');
  }
  /* ---------- reasoning ---------- */
  function equationTypeF(tier, r) {
    var a = r.int(2, 6), c = r.int(1, 9), t = r.pick([['line', lin(a, -c)], ['quadratic', quadT(0, -c)], ['quadratic', quadT(0, c)], ['cubic', X3], ['cubic', X3 + ' + ' + c], ['reciprocal', fr(a, I('x'))], ['line', lin(-a, c)]]);
    return mcq(r, 'What type of graph does ' + K(Yq + t[1]) + ' give?', '§' + SHAPES[t[0]][1], TYPES.filter(function (x) { return x !== t[0]; }).map(function (x) { return '§' + SHAPES[x][1]; }),
      [t[0] === 'line' ? 'The highest power of ' + I('x') + ' is 1.' : t[0] === 'quadratic' ? 'The highest power of ' + I('x') + ' is 2.' : t[0] === 'cubic' ? 'The highest power of ' + I('x') + ' is 3.' : I('x') + ' is on the bottom of a fraction.', 'That gives ' + b(SHAPES[t[0]][1].toLowerCase()) + '.'], 'Look at the highest power of x, or whether x is underneath.');
  }
  function onCurve(tier, r) {
    var c = r.int(-6, 6), xs = r.shuffle([-3, -2, -1, 1, 2, 3]).slice(0, 4);
    return mcq(r, 'Which of these points lies on the curve ' + K(Yq + quadT(0, c)) + '?', pt(xs[0], xs[0] * xs[0] + c), [pt(xs[1], 2 * xs[1] + c + (xs[1] === 2 ? 1 : 0)), pt(xs[2], xs[2] * xs[2] - c + (c === 0 ? 1 : 0)), pt(xs[3], -xs[3] * xs[3] + c)],
      ['Square the ' + I('x') + '-coordinate, then ' + (c >= 0 ? 'add ' + c : 'subtract ' + (-c)) + '.', K(sg(xs[0]) + '² ' + (c >= 0 ? '+ ' + c : '− ' + (-c)) + ' = ' + f(xs[0] * xs[0] + c)), b(pt(xs[0], xs[0] * xs[0] + c))], 'Substitute each x-coordinate. Remember that squaring a negative gives a positive.');
  }
  /* ---------- problem solving ---------- */
  function yCross(tier, r) {
    var c = r.nz(-9, 9), quad = r.bool(), m = r.nz(-5, 5);
    return { text: 'Where does the graph of ' + K(Yq + (quad ? quadT(m, c) : lin(m, c))) + ' cross the ' + I('y') + '-axis? Give the ' + I('y') + '-coordinate.', kind: 'number', answer: c,
      steps: ['On the ' + I('y') + '-axis, ' + I('x') + ' = 0.', 'Substituting ' + I('x') + ' = 0 leaves only the constant: ' + I('y') + ' = ' + f(c) + '.', b(f(c))], hint: function () { return 'Every point on the y-axis has x = 0.'; } };
  }
  function xCross(tier, r) {
    var m = r.pick([-4, -3, -2, 2, 3, 4, 5]), x = r.nz(-5, 5), c = -m * x;
    return { text: 'Where does the line ' + K(Yq + lin(m, c)) + ' cross the ' + I('x') + '-axis? Give the ' + I('x') + '-coordinate.', kind: 'number', answer: x,
      steps: ['On the ' + I('x') + '-axis, ' + I('y') + ' = 0, so solve ' + K(lin(m, c) + ' = 0') + '.', K((m === -1 ? '−' : m) + I('x') + ' = ' + f(-c)), I('x') + ' = ' + b(f(x))], hint: function (given) { return given === c ? 'That is where it crosses the y-axis. On the x-axis, y = 0.' : 'Put y = 0 and solve the equation.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Tables and shapes', gens: [completeTable, recogniseF] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Equations and points', gens: [equationTypeF, onCurve] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Where graphs cross the axes', gens: [yCross, xCross] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
