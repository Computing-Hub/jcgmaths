/* Question generators for 36.4 Inverse proportion. */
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
  function workers(tier, r) {
    var T = r.pick([12, 24, 36, 48, 60, 72]), ds = [2, 3, 4, 6, 8, 12].filter(function (x) { return T % x === 0 && T / x <= 24; }), p = r.shuffle(ds).slice(0, 2), job = r.pick(['build a wall', 'paint a hall', 'dig a trench', 'harvest a field']);
    return { text: p[0] + ' workers take ' + T / p[0] + ' days to ' + job + '. Working at the same rate, how many days would ' + p[1] + ' workers take?', kind: 'number', answer: T / p[1], unit: 'days',
      steps: ['The job needs ' + K(p[0] + ' × ' + T / p[0] + ' = ' + T) + ' days of work for one person.', 'Share it among ' + p[1] + ' workers: ' + K(T + ' ÷ ' + p[1]), b(T / p[1]) + ' days'], hint: function (given) { return p[1] > p[0] && given > T / p[0] ? 'More workers should take less time, not more.' : 'How long would one worker take?'; } };
  }
  function speedTime(tier, r) {
    var dd = r.pick([120, 180, 240, 300, 360]), ss = [20, 30, 40, 45, 60, 80, 90].filter(function (x) { return (dd / x * 2) % 1 === 0; }), p = r.shuffle(ss).slice(0, 2);
    return { text: 'A journey takes ' + dd / p[0] + ' hours at ' + p[0] + ' mph. How many hours would the same journey take at ' + p[1] + ' mph?', kind: 'number', answer: dd / p[1], unit: 'hours',
      steps: ['The distance is ' + K(p[0] + ' × ' + dd / p[0] + ' = ' + dd) + ' miles.', K(dd + ' ÷ ' + p[1]), b(dd / p[1]) + ' hours'], hint: function () { return 'Speed × time is the same for both journeys.'; } };
  }
  /* ---------- reasoning ---------- */
  function inverseK(tier, r) {
    var k = r.pick([24, 36, 48, 60, 72, 120]), ds = [2, 3, 4, 5, 6, 8, 10, 12].filter(function (x) { return k % x === 0; }), p = r.shuffle(ds).slice(0, 2);
    return { text: I('y') + ' is inversely proportional to ' + I('x') + '. When ' + I('x') + ' = ' + p[0] + ', ' + I('y') + ' = ' + k / p[0] + '.<br>Find ' + I('y') + ' when ' + I('x') + ' = ' + p[1] + '.', kind: 'number', answer: k / p[1],
      steps: ['Write ' + K(Yq + fr(I('k'), I('x'))) + '. Then ' + K(I('k') + ' = ' + I('x') + I('y') + ' = ' + p[0] + ' × ' + k / p[0] + ' = ' + k) + '.', K(Yq + fr(k, p[1])), I('y') + ' = ' + b(k / p[1])], hint: function () { return 'For inverse proportion, x × y is always the same number.'; } };
  }
  function isInverse(tier, r) {
    var k = r.pick([12, 24, 36, 60]), yes = r.bool(), xs = [1, 2, 3, 4].filter(function (x) { return k % x === 0; }).slice(0, 4), ys = xs.map(function (x) { return yes ? k / x : k - (x - 1) * (k / 6); });
    var opts = ['§Yes: ' + I('x') + ' × ' + I('y') + ' is ' + k + ' every time', '§No: ' + I('x') + ' × ' + I('y') + ' is not the same every time', '§Yes: ' + I('y') + ' goes down as ' + I('x') + ' goes up', '§No: ' + I('y') + ' is bigger than ' + I('x')], ans = yes ? 0 : 1;
    return mcq(r, 'Is ' + I('y') + ' inversely proportional to ' + I('x') + '?' + tbl([[I('x')].concat(xs), [I('y')].concat(ys)]), opts[ans], opts.filter(function (o, i) { return i !== ans; }),
      ['For inverse proportion, ' + I('x') + ' × ' + I('y') + ' must be the same for every pair.', ys.map(function (y, i) { return K(xs[i] + ' × ' + y + ' = ' + xs[i] * y); }).join(', ') + '.', b(opts[ans].slice(1)) + (yes ? '' : '. Going down is not enough: here ' + I('y') + ' falls by the same amount each time, which is a straight line, not inverse proportion.')], 'Multiply each x by its y.');
  }
  /* ---------- problem solving ---------- */
  function effectInverse(tier, r) {
    var n = r.pick([2, 3, 4, 5, 10]), down = r.bool();
    var right = down ? '§It is multiplied by ' + n : '§It is divided by ' + n, wrongs = down ? ['§It is divided by ' + n, '§It increases by ' + n, '§It stays the same'] : ['§It is multiplied by ' + n, '§It decreases by ' + n, '§It is divided by ' + n * n];
    return mcq(r, I('y') + ' is inversely proportional to ' + I('x') + '. ' + I('x') + ' is ' + (down ? 'divided' : 'multiplied') + ' by ' + n + '. What happens to ' + I('y') + '?', right, wrongs,
      [I('x') + ' × ' + I('y') + ' must stay the same.', 'So if ' + I('x') + ' is ' + (down ? 'divided' : 'multiplied') + ' by ' + n + ', ' + I('y') + ' must be ' + (down ? 'multiplied' : 'divided') + ' by ' + n + ' to balance it.', b(right.slice(1))], 'The product of x and y does not change.');
  }
  function findXinv(tier, r) {
    var k = r.pick([24, 36, 48, 60, 72, 120]), ds = [2, 3, 4, 5, 6, 8, 10, 12].filter(function (x) { return k % x === 0; }), p = r.shuffle(ds).slice(0, 2);
    return { text: 'The time, ' + I('t') + ' minutes, to fill a tank is inversely proportional to the number of pumps, ' + I('n') + '. With ' + p[0] + ' pumps it takes ' + k / p[0] + ' minutes.<br>How many pumps are needed to fill it in ' + k / p[1] + ' minutes?', kind: 'number', answer: p[1],
      steps: [I('n') + ' × ' + I('t') + ' is constant: ' + K(p[0] + ' × ' + k / p[0] + ' = ' + k), K(I('n') + ' = ' + k + ' ÷ ' + k / p[1]), b(p[1]) + ' pumps'], hint: function () { return 'Pumps × minutes is the same every time.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'More means less', gens: [workers, speedTime] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'A constant product', gens: [inverseK, isInverse] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Scaling and working backwards', gens: [effectInverse, findXinv] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
