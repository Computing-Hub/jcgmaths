/* Question generators for 19.5 Exponential functions. */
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
  function pw(base, e) { return base + '<sup>' + e + '</sup>'; }
  function ex(a, bb) { return (a === 1 ? '' : a + ' × ') + pw(bb, I('x')); }
  /* ---------- fluency ---------- */
  function expValue(tier, r) {
    var a = r.pick([1, 1, 2, 3, 5]), bb = r.pick([2, 3, 4, 10]), x = r.int(0, bb === 2 ? 5 : 3), v = a * Math.pow(bb, x);
    return { text: 'Work out the value of ' + I('y') + ' when ' + I('x') + ' = ' + x + ' for ' + K(Yq + ex(a, bb)) + '.', kind: 'number', answer: v,
      steps: ['Work out the power first: ' + K(pw(bb, x) + ' = ' + f(Math.pow(bb, x))) + (x === 0 ? '. Anything to the power 0 is 1.' : '.'), a === 1 ? I('y') + ' = ' + b(f(v)) : K(a + ' × ' + f(Math.pow(bb, x))) + ' = ' + b(f(v))], hint: function (given) { return given === a * bb * x ? 'A power is not a multiplication: ' + bb + ' to the power ' + x + ' means ' + x + ' lots of ' + bb + ' multiplied together.' : x === 0 ? 'What is any number to the power 0?' : 'Do the power before multiplying.'; } };
  }
  function growthDecay(tier, r) {
    var a = r.int(2, 9), t = r.pick([[2, 1], [3, 1], ['1.5', 1], ['0.5', 0], ['0.25', 0], [fr(1, 3), 0], ['0.8', 0], ['1.2', 1]]);
    function O(g2, c) { return '§Exponential ' + (g2 ? 'growth' : 'decay') + ', crossing the ' + I('y') + '-axis at ' + c; }
    return mcq(r, 'Describe the graph of ' + K(Yq + a + ' × ' + (/</.test(String(t[0])) ? '(' + t[0] + ')' : t[0]) + '<sup>' + I('x') + '</sup>') + '.', O(t[1], a), [O(!t[1], a), O(t[1], 1), O(!t[1], 1), O(t[1], 0)],
      ['The number being raised to the power ' + I('x') + ' is ' + (t[1] ? 'greater than 1, so each step multiplies ' + I('y') + ' by more than 1: growth.' : 'between 0 and 1, so each step makes ' + I('y') + ' smaller: decay.'), 'When ' + I('x') + ' = 0 the power is 1, so ' + I('y') + ' = ' + a + '.', b(O(t[1], a).slice(1))], 'Is the multiplier bigger or smaller than 1? What is y when x = 0?');
  }
  /* ---------- reasoning ---------- */
  function findBase(tier, r) {
    var a = r.int(1, 6), bb = r.int(2, 5), two = r.bool();
    return { text: 'The curve ' + K(Yq + I('a') + ' × ' + pw(I('b'), I('x'))) + ' passes through ' + pt(0, a) + ' and ' + pt(two ? 2 : 1, a * Math.pow(bb, two ? 2 : 1)) + ', and ' + I('b') + ' is positive.<br>Find the value of ' + I('b') + '.', kind: 'number', answer: bb,
      steps: ['At ' + I('x') + ' = 0 the power is 1, so ' + I('a') + ' = ' + a + '.', two ? 'At ' + I('x') + ' = 2: ' + K(a + ' × ' + pw(I('b'), 2) + ' = ' + a * bb * bb) + ', so ' + K(pw(I('b'), 2) + ' = ' + bb * bb) : 'At ' + I('x') + ' = 1: ' + K(a + ' × ' + I('b') + ' = ' + a * bb), I('b') + ' = ' + b(bb)], hint: function (given) { return two && given === bb * bb ? 'That is b². Take the square root.' : 'Use the point on the y-axis first to find a.'; } };
  }
  function recogniseExp(tier, r) {
    var k = r.int(0, 3), fns = [function (x) { return Math.pow(2, x); }, function (x) { return 6 * Math.pow(0.5, x); }, function (x) { return x * x; }, function (x) { return 4 / x; }], names = [pw(2, I('x')), '6 × ' + pw('0.5', I('x')), X2, fr(4, I('x'))].map(function (s) { return K(Yq + s); }), why = ['It rises faster and faster, never goes below the ' + I('x') + '-axis, and crosses the ' + I('y') + '-axis at 1.', 'It falls quickly at first and then levels off towards the ' + I('x') + '-axis, crossing the ' + I('y') + '-axis at 6.', 'It is a symmetrical U-shape touching the origin.', 'It is in two separate parts and never meets either axis.'];
    return mcq(r, 'Which equation matches this graph?' + gph({ x: [-4, 4], y: [-2, 10], yl: 2 }, [{ fn: fns[k] }]), names[k], names.filter(function (n, i) { return i !== k; }),
      ['Look at where the curve crosses the ' + I('y') + '-axis and whether it is symmetrical.', why[k], b(names[k])], 'Does it cross the y-axis? Is it symmetrical? Does it level off?');
  }
  /* ---------- problem solving ---------- */
  function doubling(tier, r) {
    var N = r.pick([50, 100, 200, 250, 500]), bb = r.pick([2, 2, 3]), t = r.int(2, bb === 2 ? 6 : 4), what = r.pick(['bacteria', 'yeast cells', 'algae cells']);
    return { text: 'A dish contains ' + N + ' ' + what + '. The number ' + (bb === 2 ? 'doubles' : 'trebles') + ' every hour.<br>How many are there after ' + t + ' hours?', kind: 'number', answer: N * Math.pow(bb, t),
      steps: ['Each hour multiplies the number by ' + bb + ', so after ' + t + ' hours it has been multiplied by ' + K(pw(bb, t) + ' = ' + Math.pow(bb, t)) + '.', K(N + ' × ' + Math.pow(bb, t)), b(f(N * Math.pow(bb, t)))], hint: function (given) { return given === N * bb * t ? 'It multiplies by ' + bb + ' every hour: that is ' + bb + ' to the power ' + t + ', not ' + bb + ' × ' + t + '.' : 'Multiply by ' + bb + ' once for each hour.'; } };
  }
  function halving(tier, r) {
    var t = r.int(2, 5), v = r.pick([3, 5, 7, 10, 15, 25]) * 100, V = v * Math.pow(2, t), thing = r.pick([['A car is worth', 'Its value halves every 3 years', 3], ['A radioactive sample has a mass of', 'Its mass halves every 6 days', 6], ['A machine is worth', 'Its value halves every 2 years', 2]]), unit = thing[1].indexOf('mass') > -1 ? ['', ' g'] : ['£', ''];
    return { text: thing[0] + ' ' + unit[0] + f(V) + unit[1] + '. ' + thing[1] + '.<br>What will it be after ' + t * thing[2] + ' ' + (thing[2] === 6 ? 'days' : 'years') + '? Give the number only.', kind: 'number', answer: v,
      steps: [t * thing[2] + ' ' + (thing[2] === 6 ? 'days' : 'years') + ' is ' + t + ' lots of ' + thing[2] + ', so it halves ' + t + ' times.', K(f(V) + ' ÷ ' + pw(2, t) + ' = ' + f(V) + ' ÷ ' + Math.pow(2, t)), b(unit[0] + f(v) + unit[1])], hint: function () { return 'How many times does it halve?'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Values, growth and decay', gens: [expValue, growthDecay] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Find the multiplier', gens: [findBase, recogniseExp] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Doubling and halving', gens: [doubling, halving] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
