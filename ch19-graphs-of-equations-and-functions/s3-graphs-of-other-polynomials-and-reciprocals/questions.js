/* Question generators for 19.3 Graphs of other polynomials and reciprocals. */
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
  var SHAPES = { line: [function (x) { return x + 1; }, 'A straight line', 'the same steepness everywhere'], quadratic: [function (x) { return x * x - 3; }, 'A quadratic curve', 'one smooth U-shaped bend and a line of symmetry'], cubic: [function (x) { return x * x * x / 3 - 2 * x; }, 'A cubic curve', 'an S-shape with two bends'], reciprocal: [function (x) { return 4 / x; }, 'A reciprocal curve', 'two separate parts that get closer and closer to the axes without touching them'] }, TYPES = Object.keys(SHAPES);
  function typePic(k, flip) { return gph({ x: [-5, 5], y: [-6, 6], yl: 2 }, [{ fn: function (x) { return (flip ? -1 : 1) * SHAPES[k][0](x); } }]); }
  /* ---------- fluency ---------- */
  function cubicValue(tier, r) {
    var x = r.nz(-3, 3), k = r.int(-5, 5), lin2 = r.bool(), v = x * x * x + (lin2 ? k * x : k);
    return { text: 'Work out the value of ' + I('y') + ' when ' + I('x') + ' = ' + f(x) + ' for ' + K(Yq + X3 + (k === 0 ? '' : (k > 0 ? ' + ' : ' − ') + (lin2 ? (Math.abs(k) === 1 ? '' : Math.abs(k)) + I('x') : Math.abs(k)))) + '.', kind: 'number', answer: v,
      steps: ['Cube first: ' + K(sg(x) + '³ = ' + f(x * x * x)) + (x < 0 ? '. A negative number cubed is negative.' : '.'), K(f(x * x * x) + (k === 0 ? '' : (k > 0 ? ' + ' : ' − ') + (lin2 ? Math.abs(k) + ' × ' + sg(x) : Math.abs(k)))), b(f(v))], hint: function () { return x < 0 ? 'Cubing a negative number gives a negative answer.' : 'Cube means multiply the number by itself three times.'; } };
  }
  function reciprocalValue(tier, r) {
    var x = r.pick([-6, -4, -3, -2, -1, 1, 2, 3, 4, 6]), k = x * r.nz(-4, 4) * (r.bool() ? 1 : 1), find = r.bool(), y = k / x;
    return { text: find ? 'For ' + K(Yq + fr(f(k), I('x'))) + ', work out ' + I('y') + ' when ' + I('x') + ' = ' + f(x) + '.' : 'For ' + K(Yq + fr(f(k), I('x'))) + ', work out the value of ' + I('x') + ' that gives ' + I('y') + ' = ' + f(y) + '.', kind: 'number', answer: find ? y : x,
      steps: find ? [K(f(k) + ' ÷ ' + sg(x)), b(f(y))] : [I('x') + ' × ' + I('y') + ' = ' + f(k) + ', so ' + K(I('x') + ' = ' + f(k) + ' ÷ ' + sg(y)), b(f(x))], hint: function () { return find ? 'Divide ' + f(k) + ' by x.' : 'x and y multiply to give ' + f(k) + '.'; } };
  }
  /* ---------- reasoning ---------- */
  function recognise(tier, r) {
    var k = r.pick(TYPES);
    return mcq(r, 'What type of graph is this?' + typePic(k, r.bool()), '§' + SHAPES[k][1], TYPES.filter(function (x) { return x !== k; }).map(function (x) { return '§' + SHAPES[x][1]; }),
      ['This graph has ' + SHAPES[k][2] + '.', b(SHAPES[k][1])], 'How many bends does it have? Is it in one piece?');
  }
  function equationType(tier, r) {
    var a = r.int(2, 6), c = r.int(1, 9), t = r.pick([['line', lin(a, -c)], ['quadratic', quadT(0, -c)], ['quadratic', quadT(a, c)], ['cubic', X3 + ' + ' + c], ['cubic', X3 + ' − ' + a + I('x')], ['reciprocal', fr(a, I('x'))], ['line', lin(-a, c)], ['reciprocal', fr('−' + c, I('x'))]]);
    return mcq(r, 'What type of graph does ' + K(Yq + t[1]) + ' give?', '§' + SHAPES[t[0]][1], TYPES.filter(function (x) { return x !== t[0]; }).map(function (x) { return '§' + SHAPES[x][1]; }),
      [t[0] === 'line' ? 'The highest power of ' + I('x') + ' is 1.' : t[0] === 'quadratic' ? 'The highest power of ' + I('x') + ' is 2.' : t[0] === 'cubic' ? 'The highest power of ' + I('x') + ' is 3.' : I('x') + ' is on the bottom of a fraction.', 'That gives ' + b(SHAPES[t[0]][1].toLowerCase()) + ', with ' + SHAPES[t[0]][2] + '.'], 'Look at the highest power of x, or whether x is underneath.');
  }
  /* ---------- problem solving ---------- */
  function cubicRoots(tier, r) {
    var rep = r.bool(), a = r.int(-4, 4), c = r.int(-4, 4), e = r.int(-4, 4); if (rep) { if (c === a) c = a + 1; if (c > 4) c = a - 1; e = a; } else if (a === c || a === e || c === e) return cubicRoots(tier, r);
    var n = rep ? 2 : 3, expr = rep ? fac(a) + '<sup>2</sup>' + fac(c) : fac(a) + fac(c) + fac(e); if (rep && a === 0) expr = X2 + fac(c);
    return { text: 'At how many different points does the graph of ' + K(Yq + expr) + ' meet the ' + I('x') + '-axis?', kind: 'number', answer: n,
      steps: ['The graph meets the ' + I('x') + '-axis where ' + I('y') + ' = 0, which happens when any bracket is zero.', rep ? 'That is at ' + I('x') + ' = ' + f(a) + ' and ' + I('x') + ' = ' + f(c) + '. The squared bracket gives only one point, where the curve touches the axis and turns back.' : 'That is at ' + I('x') + ' = ' + lst3([a, c, e]) + '.', b(n) + ' points'], hint: function () { return 'Find the value of x that makes each bracket zero.'; } };
  }
  function lst3(a) { a = a.slice().sort(function (x, y) { return x - y; }); return f(a[0]) + ', ' + f(a[1]) + ' and ' + f(a[2]); }
  function behaviour(tier, r) {
    var k = r.int(2, 12), t = r.pick([['What happens to ' + I('y') + ' as ' + I('x') + ' gets larger and larger?', 'It gets closer and closer to 0 but never reaches it', ['It gets larger and larger', 'It reaches 0 and then becomes negative', 'It stays the same'], 'Dividing ' + k + ' by a bigger and bigger number gives a smaller and smaller answer, but never exactly 0.'], ['What happens when ' + I('x') + ' = 0?', 'There is no value of ' + I('y') + ', so the graph has a gap', [I('y') + ' = 0', I('y') + ' = ' + k, 'The graph crosses the ' + I('y') + '-axis'], 'Division by 0 is impossible, so the curve never meets the ' + I('y') + '-axis.'], ['What happens to ' + I('y') + ' as ' + I('x') + ' gets closer to 0 from the positive side?', 'It gets larger and larger', ['It gets closer to 0', 'It gets closer to ' + k, 'It becomes negative'], 'Dividing ' + k + ' by a tiny positive number gives a very large answer.']]);
    return mcq(r, 'Think about the graph of ' + K(Yq + fr(k, I('x'))) + '.<br>' + t[0], '§' + t[1], t[2].map(function (x) { return '§' + x; }), [t[3], b(t[1])], 'Try some values, such as x = 1, 10, 100, or x = 0.1, 0.01.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Values of cubics and reciprocals', gens: [cubicValue, reciprocalValue] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Recognise the type', gens: [recognise, equationType] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'How the curves behave', gens: [cubicRoots, behaviour] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
