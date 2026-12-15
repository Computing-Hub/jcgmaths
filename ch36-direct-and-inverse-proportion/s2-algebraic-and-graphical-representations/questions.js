/* Question generators for 36.2 Algebraic and graphical representations. */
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
  var KS = [2, 3, 4, 5, 0.5, 1.5, 2.5, 6];
  function setup(r) { var k = r.pick(KS), b0 = k % 1 ? 2 * r.int(1, 5) : r.int(2, 8); return { k: k, b: b0, a: k * b0 }; }
  function stem(s) { return I('y') + ' is directly proportional to ' + I('x') + '. When ' + I('x') + ' = ' + s.b + ', ' + I('y') + ' = ' + s.a + '.'; }
  /* ---------- fluency ---------- */
  function findK(tier, r) {
    var s = setup(r);
    return { text: stem(s) + '<br>The formula is ' + K(Yq + I('k') + I('x')) + '. Find the value of ' + I('k') + '.', kind: 'number', answer: s.k,
      steps: ['Substitute the pair of values: ' + K(s.a + ' = ' + I('k') + ' × ' + s.b), K(I('k') + ' = ' + s.a + ' ÷ ' + s.b), I('k') + ' = ' + b(s.k)], hint: function (given) { return Math.abs(given - s.b / s.a) < 1e-9 ? 'Divide y by x, not x by y.' : 'Put the two values into y = kx.'; } };
  }
  function findY(tier, r) {
    var s = setup(r), c = s.k % 1 ? 2 * r.int(6, 12) : r.int(9, 20);
    return { text: stem(s) + '<br>Find ' + I('y') + ' when ' + I('x') + ' = ' + c + '.', kind: 'number', answer: s.k * c,
      steps: ['Find the constant: ' + K(I('k') + ' = ' + s.a + ' ÷ ' + s.b + ' = ' + s.k) + ', so ' + K(Yq + s.k + I('x')), K(s.k + ' × ' + c), I('y') + ' = ' + b(s.k * c)], hint: function () { return 'Find k first, then use y = kx.'; } };
  }
  /* ---------- reasoning ---------- */
  function findX(tier, r) {
    var s = setup(r), x = s.k % 1 ? 2 * r.int(6, 12) : r.int(9, 20);
    return { text: stem(s) + '<br>Find ' + I('x') + ' when ' + I('y') + ' = ' + s.k * x + '.', kind: 'number', answer: x,
      steps: [K(I('k') + ' = ' + s.a + ' ÷ ' + s.b + ' = ' + s.k) + ', so ' + K(Yq + s.k + I('x')), K(s.k * x + ' = ' + s.k + I('x')) + ', so ' + K(I('x') + ' = ' + s.k * x + ' ÷ ' + s.k), I('x') + ' = ' + b(x)], hint: function () { return 'Find k, then rearrange y = kx.'; } };
  }
  function graphIs(tier, r) {
    var k = r.int(0, 3), m2 = r.pick([0.5, 1, 2]), fns = [function (x) { return m2 * x; }, function (x) { return m2 * x + 2; }, function (x) { return x * x / 4; }, function (x) { return x > 0.3 ? 4 / x : NaN; }];
    var opts = ['§Yes: it is a straight line through the origin', '§No: it is a straight line, but it does not pass through the origin', '§No: it is not a straight line', '§Yes: ' + I('y') + ' increases as ' + I('x') + ' increases'], ans = [0, 1, 2, 2][k];
    return mcq(r, 'Does this graph show that ' + I('y') + ' is directly proportional to ' + I('x') + '?' + gph({ x: [0, 8], y: [0, 8], xl: 2, yl: 2, w: 210, h: 200 }, [{ fn: fns[k] }]), opts[ans], opts.filter(function (o, i) { return i !== ans; }),
      ['A graph of direct proportion is a straight line that passes through (0, 0).', k === 0 ? 'This graph is straight and starts at the origin.' : k === 1 ? 'This graph is straight, but it crosses the ' + I('y') + '-axis at 2, so ' + I('y') + ' is not 0 when ' + I('x') + ' is 0.' : 'This graph is curved.', b(opts[ans].slice(1))], 'Two things are needed: a straight line, and passing through the origin.');
  }
  /* ---------- problem solving ---------- */
  function equationForm(tier, r) {
    var k = r.int(2, 9), c = r.int(1, 9);
    return mcq(r, 'Which equation shows that ' + I('y') + ' is directly proportional to ' + I('x') + '?', eqOpt(k + I('x')), [eqOpt(k + I('x') + ' + ' + c), eqOpt(fr(k, I('x'))), eqOpt(X2), eqOpt(I('x') + ' + ' + k)],
      ['Direct proportion has the form ' + K(Yq + I('k') + I('x')) + ': ' + I('x') + ' multiplied by a constant, with nothing added.', b(eqOpt(k + I('x')))], 'When x doubles, y must double too.');
  }
  function multiplyEffect(tier, r) {
    var n = r.pick([2, 3, 4, 5, 10]), half = r.bool();
    var right = half ? '§It is halved' : '§It is multiplied by ' + n, wrongs = half ? ['§It is doubled', '§It goes down by 2', '§It stays the same'] : ['§It is divided by ' + n, '§It increases by ' + n, '§It is multiplied by ' + n * n];
    return mcq(r, I('y') + ' is directly proportional to ' + I('x') + '. ' + (half ? I('x') + ' is halved.' : I('x') + ' is multiplied by ' + n + '.') + ' What happens to ' + I('y') + '?', right, wrongs,
      ['In ' + K(Yq + I('k') + I('x')) + ', whatever ' + I('x') + ' is multiplied by, ' + I('y') + ' is multiplied by the same number.', b(right.slice(1))], 'Try it with y = 3x and some numbers.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Find k, then find y', gens: [findK, findY] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Working backwards and graphs', gens: [findX, graphIs] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Recognising proportion', gens: [equationForm, multiplyEffect] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
