/* Question generators for 36.1 Direct proportion. */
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
  function unitary(tier, r) {
    var unit = r.pick([0.35, 0.4, 0.6, 0.75, 1.2, 1.5, 2.5, 0.45, 0.8]), n = r.int(3, 8), m2 = r.int(2, 12); if (m2 === n) m2 = n + 3;
    var item = r.pick(['pens', 'apples', 'stickers', 'bread rolls', 'pencils']);
    return { text: n + ' ' + item + ' cost ' + money(unit * n) + '. How much do ' + m2 + ' ' + item + ' cost, in pounds?', kind: 'number', answer: r2(unit * m2), prefix: '£',
      steps: ['Find the cost of one: ' + K(money(unit * n) + ' ÷ ' + n + ' = ' + money(unit)), 'Multiply by ' + m2 + ': ' + K(money(unit) + ' × ' + m2), b(money(unit * m2))], hint: function () { return 'Find the cost of one first.'; } };
  }
  function recipe(tier, r) {
    var per = r.pick([25, 40, 50, 75, 60, 30]), a = r.pick([4, 6, 8]), c = r.pick([2, 3, 5, 10, 12, 15].filter(function (x) { return x !== a; })), what = r.pick(['flour', 'rice', 'pasta', 'sugar', 'butter']);
    return { text: 'A recipe for ' + a + ' people needs ' + per * a + ' g of ' + what + '. How many grams are needed for ' + c + ' people?', kind: 'number', answer: per * c, unit: 'g',
      steps: ['For one person: ' + K(per * a + ' ÷ ' + a + ' = ' + per) + ' g', 'For ' + c + ' people: ' + K(per + ' × ' + c), b(per * c) + ' g'], hint: function () { return 'How much is needed for one person?'; } };
  }
  /* ---------- reasoning ---------- */
  function isProportional(tier, r) {
    var k = r.int(2, 6), c = r.int(1, 5), yes = r.bool(), xs = r.pick([[1, 2, 3, 4], [2, 4, 6, 8], [1, 3, 5, 7]]), ys = xs.map(function (x) { return yes ? k * x : k * x + c; });
    var opts = ['§Yes: ' + I('y') + ' ÷ ' + I('x') + ' is ' + k + ' every time', '§No: ' + I('y') + ' ÷ ' + I('x') + ' is not the same every time', '§Yes: ' + I('y') + ' goes up by the same amount each time', '§No: ' + I('y') + ' is bigger than ' + I('x')], ans = yes ? 0 : 1;
    return mcq(r, 'Is ' + I('y') + ' directly proportional to ' + I('x') + '?' + tbl([[I('x')].concat(xs), [I('y')].concat(ys)]), opts[ans], opts.filter(function (o, i) { return i !== ans; }),
      ['For direct proportion, ' + I('y') + ' ÷ ' + I('x') + ' must be the same for every pair.', ys.map(function (y, i) { return K(y + ' ÷ ' + xs[i] + ' = ' + r2(y / xs[i])); }).join(', ') + '.', b(opts[ans].slice(1)) + (yes ? '' : '. Going up in equal steps is not enough: the values must also start from zero.')], 'Divide each y by its x.');
  }
  function exchange(tier, r) {
    var t = r.pick([['euros', '€', 1.2], ['US dollars', '$', 1.25], ['Swiss francs', 'CHF ', 1.1], ['Australian dollars', 'A$', 1.9], ['euros', '€', 1.15]]), toF = r.bool(), amt = r.pick([20, 40, 60, 80, 100, 200, 300]), foreign = r2(amt * t[2]);
    return { text: 'The exchange rate is £1 = ' + t[1] + t[2].toFixed(2) + '. ' + (toF ? 'How many ' + t[0] + ' do you get for ' + money(amt) + '?' : 'How many pounds do you get for ' + t[1] + f(foreign) + '?'), kind: 'number', answer: toF ? foreign : amt, prefix: toF ? t[1] : '£',
      steps: toF ? ['Each pound is worth ' + t[1] + t[2].toFixed(2) + ', so multiply.', K(amt + ' × ' + t[2]), b(t[1] + f(foreign))] : ['Going back to pounds, divide by the rate.', K(f(foreign) + ' ÷ ' + t[2]), b(money(amt))], hint: function () { return toF ? 'Multiply the pounds by the rate.' : 'Divide by the rate to get back to pounds.'; } };
  }
  /* ---------- problem solving ---------- */
  function bestBuy(tier, r) {
    var n1 = r.pick([3, 4, 5, 6]), n2 = n1 * r.pick([2, 3]), u1 = r.pick([40, 45, 50, 60, 75, 80]), u2 = u1 + r.pick([-10, -5, 5, 10]), p1 = n1 * u1 / 100, p2 = n2 * u2 / 100, item = r.pick(['batteries', 'yoghurts', 'cans of drink', 'toilet rolls']);
    var opts = ['§The pack of ' + n1, '§The pack of ' + n2, '§They are exactly the same value'], ans = u1 < u2 ? 0 : 1;
    return mcq(r, 'A pack of ' + n1 + ' ' + item + ' costs ' + money(p1) + '. A pack of ' + n2 + ' costs ' + money(p2) + '. Which pack is better value?', opts[ans], opts.filter(function (o, i) { return i !== ans; }),
      ['Find the cost of one in each pack.', K(money(p1) + ' ÷ ' + n1 + ' = ' + u1 + 'p') + ' and ' + K(money(p2) + ' ÷ ' + n2 + ' = ' + u2 + 'p'), b(opts[ans].slice(1)) + ', because each one costs less.'], 'Work out the price of one item in each pack.');
  }
  function rate(tier, r) {
    var per = r.pick([3, 4, 5, 6, 8, 12]), a = r.pick([5, 10, 15, 20]), c = r.pick([25, 30, 45, 60, 35].filter(function (x) { return x !== a; }));
    return { text: 'A machine makes ' + per * a + ' boxes in ' + a + ' minutes, working at a steady rate. How many boxes does it make in ' + c + ' minutes?', kind: 'number', answer: per * c,
      steps: ['In one minute: ' + K(per * a + ' ÷ ' + a + ' = ' + per) + ' boxes', K(per + ' × ' + c), b(per * c)], hint: function () { return 'How many does it make in one minute?'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'The unitary method', gens: [unitary, recipe] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Is it proportional?', gens: [isProportional, exchange] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Best buys and rates', gens: [bestBuy, rate] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
