/* Question generators for 35.1 Simple and compound growth. */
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
  function simpleInterest(tier, r) {
    var P = r.pick([200, 300, 400, 500, 600, 800, 1000, 1500, 2000]), rate = r.int(2, 8), n = r.int(2, 6), int1 = P * rate / 100, total = r.bool();
    return { text: money(P) + ' is invested at ' + rate + '% simple interest per year for ' + n + ' years.<br>Work out the ' + (total ? 'total amount at the end' : 'total interest earned') + ', in pounds.', kind: 'number', answer: total ? P + int1 * n : int1 * n, prefix: '£',
      steps: ['Interest for one year: ' + K(rate + '% of ' + money(P) + ' = ' + money(int1)), 'Simple interest is the same every year: ' + K(money(int1) + ' × ' + n + ' = ' + money(int1 * n))].concat(total ? ['Add it to the original amount: ' + b(money(P + int1 * n))] : ['Total interest: ' + b(money(int1 * n))]), hint: function (given) { return total && given === int1 * n ? 'That is the interest. Add the original amount.' : 'Find one year’s interest, then multiply by the number of years.'; } };
  }
  function compound(tier, r) {
    var P, rate, n, v; do { P = r.pick([200, 400, 500, 800, 1000, 2000, 5000]); rate = r.pick([10, 5, 20, 2, 4]); n = tier === 'H' ? r.int(2, 3) : 2; v = exact(P, 100 + rate, n); } while (v === null);
    var m = mul(rate, 1);
    return { text: money(P) + ' is invested at ' + rate + '% compound interest per year. Work out the value of the investment after ' + n + ' years, in pounds.', kind: 'number', answer: v, prefix: '£', calc: true,
      steps: ['Each year the amount is multiplied by ' + m + ' (100% + ' + rate + '%).', K(P + ' × ' + pw(m, n) + ' = ' + P + ' × ' + r2(Math.pow(+m, n) * 1e6) / 1e6), b(money(v))], hint: function (given) { return Math.abs(given - (P + P * rate / 100 * n)) < 0.005 ? 'That is simple interest. With compound interest, each year’s interest is worked out on the new, larger amount.' : 'Multiply by ' + m + ' once for each year.'; } };
  }
  /* ---------- reasoning ---------- */
  function multiplierChoice(tier, r) {
    var P = r.pick([300, 500, 750, 1200, 2500]), rate = r.int(2, 9), n = r.int(3, 8), m = mul(rate, 1);
    return mcq(r, money(P) + ' is invested at ' + rate + '% compound interest per year. Which calculation gives its value after ' + n + ' years?', K(P + ' × ' + pw(m, n)), [K(P + ' × ' + m + ' × ' + n), K(P + ' × ' + pw((rate / 100).toString(), n)), K(P + ' × ' + pw('1.' + rate, n)), K(P + ' + ' + rate + ' × ' + n)],
      ['An increase of ' + rate + '% means multiplying by ' + K('1 + ' + rate / 100 + ' = ' + m) + '.', 'This happens ' + n + ' times, once each year, so the multiplier is raised to the power ' + n + '.', b(K(P + ' × ' + pw(m, n)))], 'What single number do you multiply by to increase something by ' + rate + '%?');
  }
  function simpleVsCompound(tier, r) {
    var P = r.pick([1000, 2000, 5000, 10000]), rate = r.pick([10, 5, 20, 4]), simple = P + 2 * P * rate / 100, comp = exact(P, 100 + rate, 2);
    return { text: money(P) + ' is invested for 2 years at ' + rate + '% per year. How much more does it earn with compound interest than with simple interest? Give your answer in pounds.', kind: 'number', answer: r2(comp - simple), prefix: '£',
      steps: ['Simple: ' + K(P + ' + 2 × ' + P * rate / 100 + ' = ' + simple), 'Compound: ' + K(P + ' × ' + pw(mul(rate, 1), 2) + ' = ' + comp), 'Difference: ' + b(money(comp - simple)) + '. This is the interest earned in year 2 on the first year’s interest.'], hint: function () { return 'Work out both final amounts, then subtract.'; } };
  }
  /* ---------- problem solving ---------- */
  function population(tier, r) {
    var N, rate, n, v; do { N = r.pick([1000, 2000, 4000, 5000, 8000, 10000]); rate = r.pick([10, 20, 50, 5, 25]); n = r.int(2, 3); v = exact(N, 100 + rate, n); } while (v === null || v % 1 !== 0);
    var what = r.pick(['The population of a village', 'The number of fish in a lake', 'The number of users of an app']);
    return { text: what + ' is ' + f(N) + ' and increases by ' + rate + '% every year. What will it be after ' + n + ' years?', kind: 'number', answer: v, calc: true,
      steps: ['Multiplier for a ' + rate + '% increase: ' + mul(rate, 1) + '.', K(f(N) + ' × ' + pw(mul(rate, 1), n)), b(f(v))], hint: function (given) { return given === N + N * rate / 100 * n ? 'The increase is ' + rate + '% of the new number each year, not of the original.' : 'Use a multiplier, once for each year.'; } };
  }
  function findRate(tier, r) {
    var P = r.pick([200, 400, 500, 800, 1000, 2000]), rate = r.pick([2, 3, 4, 5, 6, 8, 12, 15]), Q2 = P + P * rate / 100;
    return { text: 'An investment of ' + money(P) + ' is worth ' + money(Q2) + ' after one year. What is the annual interest rate, as a percentage (number only)?', kind: 'number', answer: rate,
      steps: ['Interest earned: ' + K(Q2 + ' − ' + P + ' = ' + (Q2 - P)), 'As a percentage of the original: ' + K(fr(Q2 - P, P) + ' × 100'), b(rate + '%')], hint: function () { return 'Find the interest, then write it as a percentage of the original amount.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Simple and compound interest', gens: [simpleInterest, compound] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Multipliers', gens: [multiplierChoice, simpleVsCompound] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Growth and rates', gens: [population, findRate] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
