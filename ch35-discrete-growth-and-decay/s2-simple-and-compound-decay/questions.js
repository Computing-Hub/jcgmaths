/* Question generators for 35.2 Simple and compound decay. */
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
  function depreciate1(tier, r) {
    var V = r.pick([400, 600, 800, 1200, 2000, 5000, 8000, 12000]), rate = r.pick([5, 10, 15, 20, 25, 30, 40]), v = V * (100 - rate) / 100;
    return { text: 'A ' + r.pick(['laptop', 'car', 'bike', 'phone', 'machine']) + ' costs ' + money(V) + '. It loses ' + rate + '% of its value in the first year. What is it worth after one year, in pounds?', kind: 'number', answer: v, prefix: '£',
      steps: ['Losing ' + rate + '% leaves ' + (100 - rate) + '%, so multiply by ' + mul(rate, -1) + '.', K(V + ' × ' + mul(rate, -1)), b(money(v))], hint: function (given) { return given === V * rate / 100 ? 'That is the amount lost. Subtract it from the original value.' : 'What percentage is left?'; } };
  }
  function depreciate2(tier, r) {
    var V, rate, n, v; do { V = r.pick([1000, 2000, 5000, 8000, 10000, 20000]); rate = r.pick([10, 20, 50, 5, 25]); n = tier === 'H' ? r.int(2, 3) : 2; v = exact(V, 100 - rate, n); } while (v === null);
    return { text: 'A car is bought for ' + money(V) + '. Each year it loses ' + rate + '% of its value at the start of that year. What is it worth after ' + n + ' years, in pounds?', kind: 'number', answer: v, prefix: '£', calc: true,
      steps: ['Multiplier for a ' + rate + '% decrease: ' + K('1 − ' + rate / 100 + ' = ' + mul(rate, -1)), K(V + ' × ' + pw(mul(rate, -1), n)), b(money(v))], hint: function (given) { return Math.abs(given - (V - V * rate / 100 * n)) < 0.005 ? 'The loss each year is ' + rate + '% of the value at the start of that year, which keeps getting smaller.' : 'Multiply by ' + mul(rate, -1) + ' once for each year.'; } };
  }
  /* ---------- reasoning ---------- */
  function decayMultiplier(tier, r) {
    var V = r.pick([600, 900, 1500, 4000, 7500]), rate = r.int(3, 18), n = r.int(3, 7), m = mul(rate, -1);
    return mcq(r, 'A machine worth ' + money(V) + ' loses ' + rate + '% of its value each year. Which calculation gives its value after ' + n + ' years?', K(V + ' × ' + pw(m, n)), [K(V + ' × ' + pw(mul(rate, 1), n)), K(V + ' × ' + m + ' × ' + n), K(V + ' × ' + pw((rate / 100).toString(), n)), K(V + ' − ' + rate + ' × ' + n)],
      ['A decrease of ' + rate + '% leaves ' + (100 - rate) + '%, which is a multiplier of ' + m + '.', 'It is applied ' + n + ' times, so it is raised to the power ' + n + '.', b(K(V + ' × ' + pw(m, n)))], 'What percentage of the value is left after one year?');
  }
  function overallPercent(tier, r) {
    var rate = r.pick([10, 20, 30, 40, 50]), left = (100 - rate) * (100 - rate) / 100;
    return { text: 'Something loses ' + rate + '% of its value each year for 2 years. What is the overall percentage decrease? (Number only.)', kind: 'number', answer: 100 - left,
      steps: ['The multiplier for two years is ' + K(pw(mul(rate, -1), 2) + ' = ' + left / 100) + '.', 'So ' + left + '% of the value is left.', 'Overall decrease: ' + K('100 − ' + left) + ' = ' + b(100 - left + '%')], hint: function (given) { return given === 2 * rate ? 'The second year’s loss is ' + rate + '% of a smaller amount, so the total is less than ' + 2 * rate + '%.' : 'Square the multiplier to see what fraction is left.'; } };
  }
  /* ---------- problem solving ---------- */
  function reverse(tier, r) {
    var rate = r.pick([10, 20, 25, 40, 50, 5]), W = r.pick([180, 360, 450, 720, 900, 1800, 3600, 5400]), orig = W * 100 / (100 - rate); if (orig % 1 !== 0) return reverse(tier, r);
    return { text: 'After losing ' + rate + '% of its value in one year, a bike is worth ' + money(W) + '. What was it worth at the start of the year, in pounds?', kind: 'number', answer: orig, prefix: '£',
      steps: [money(W) + ' is ' + (100 - rate) + '% of the original value, so original × ' + mul(rate, -1) + ' = ' + W + '.', K(W + ' ÷ ' + mul(rate, -1)), b(money(orig))], hint: function (given) { return Math.abs(given - W * (100 + rate) / 100) < 0.005 ? 'Adding ' + rate + '% of the new value does not undo the decrease. Divide by the multiplier instead.' : 'The new value is ' + (100 - rate) + '% of the original.'; } };
  }
  function yearsBelow(tier, r) {
    var V = r.pick([8000, 12000, 16000, 20000, 24000]), rate = r.pick([50, 20, 25, 10]), m = (100 - rate) / 100, n = r.int(2, rate === 10 ? 5 : 4), T = Math.round(V * Math.pow(m, n) * 1.12 / 100) * 100, k = 0, v = V, list = [];
    while (v >= T) { v = v * m; k++; list.push(money(Math.round(v))); }
    return { text: 'A van is worth ' + money(V) + ' and loses ' + rate + '% of its value each year. After how many whole years is it first worth less than ' + money(T) + '?', kind: 'number', answer: k, calc: true,
      steps: ['Multiply by ' + m + ' each year and watch the value fall.', 'Year by year: ' + list.join(', ') + '.', 'It first drops below ' + money(T) + ' after ' + b(k) + ' years.'], hint: function () { return 'Work it out one year at a time.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Losing value', gens: [depreciate1, depreciate2] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Decay multipliers', gens: [decayMultiplier, overallPercent] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Backwards and how long', gens: [reverse, yearsBelow] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
