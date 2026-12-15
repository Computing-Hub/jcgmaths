/* Question generators for 41.3 Other functions. */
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
  function sq(a, p) { return (a === 0 ? I('x') : '(' + I('x') + (a > 0 ? ' − ' + a : ' + ' + (-a)) + ')') + '<sup>' + (p || 2) + '</sup>'; }   // (x − a)²
  function pm(v) { return v > 0 ? ' + ' + v : v < 0 ? ' − ' + (-v) : ''; }
  function fx(inner, outer, neg) { return (neg ? '−' : '') + 'f(' + inner + ')' + (outer || ''); }
  function shiftWords(a, bq) { var w = []; if (a) w.push(Math.abs(a) + ' unit' + (Math.abs(a) === 1 ? '' : 's') + ' to the ' + (a > 0 ? 'right' : 'left')); if (bq) w.push(Math.abs(bq) + ' unit' + (Math.abs(bq) === 1 ? '' : 's') + ' ' + (bq > 0 ? 'up' : 'down')); return w.join(' and '); }
  function uniq(right, list) { var seen = {}; seen[right] = 1; return list.filter(function (x) { if (seen[x]) return false; seen[x] = 1; return true; }); }
  function nzr(r, lo, hi) { var v; do { v = r.int(lo, hi); } while (v === 0); return v; }
  function pw(base, e) { return base + '<sup>' + e + '</sup>'; }
  /* ---------- fluency ---------- */
  function identify(tier, r) {
    var k = r.int(0, 3), names = [X3, fr(1, I('x')), pw(2, I('x')), X2], fns = [function (x) { return x * x * x; }, function (x) { return Math.abs(x) < 0.12 ? NaN : 1 / x; }, function (x) { return Math.pow(2, x); }, function (x) { return x * x; }], q = mcq(r, 'Which equation matches this graph?' + gph({ x: [-4, 4], y: [-6, 8], xl: 2, yl: 2, w: 200, h: 220 }, [{ fn: fns[k] }]), eqOpt(names[k]), names.filter(function (x, i) { return i !== k; }).map(eqOpt),
      [['A cubic runs from bottom left to top right, flattening as it passes through the origin.', 'A reciprocal graph has two separate branches and never touches either axis.', 'An exponential graph is always above the ' + I('x') + '-axis, passes through (0, 1) and climbs faster and faster.', 'A quadratic is a symmetrical U-shape.'][k], b(eqOpt(names[k]))], 'Does the graph have one piece or two? Does it go below the x-axis?');
    q.dbg = k; return q;
  }
  function expValue(tier, r) {
    var a = r.pick([2, 3, 5, 10]), k = r.pick([1, 1, 2, 3, 5]), n = r.int(0, a === 2 ? 5 : 3);
    return { text: 'Find the value of ' + I('y') + ' when ' + K(I('x') + ' = ' + n) + ' for ' + K(Yq + (k === 1 ? '' : k + ' × ') + pw(a, I('x'))) + '.', kind: 'number', answer: k * Math.pow(a, n),
      steps: [K(pw(a, n) + ' = ' + Math.pow(a, n)) + (n === 0 ? ' (anything to the power 0 is 1)' : ''), k === 1 ? b(Math.pow(a, n)) : K(k + ' × ' + Math.pow(a, n)) + ' = ' + b(k * Math.pow(a, n))], hint: function (given) { return given === k * a * n ? 'A power means repeated multiplication, not ' + a + ' × ' + n + '.' : 'Work out the power first, then multiply.'; } };
  }
  /* ---------- reasoning ---------- */
  function asymptote(tier, r) {
    var c = nzr(r, -5, 5), horiz = r.bool(), eq = horiz ? fr(1, I('x')) + pm(c) : fr(1, I('x') + pm(-c)), line = function (v, n) { return K(I(v) + ' = ' + f(n)); };
    return mcq(r, 'The graph of ' + K(Yq + fr(1, I('x'))) + ' has the axes as asymptotes. Which line is the ' + (horiz ? 'horizontal' : 'vertical') + ' asymptote of ' + K(Yq + eq) + '?', line(horiz ? 'y' : 'x', c), [line(horiz ? 'y' : 'x', -c), line(horiz ? 'x' : 'y', c), line(horiz ? 'x' : 'y', -c)],
      [horiz ? 'Adding ' + f(c) + ' outside moves the whole graph ' + (c > 0 ? 'up' : 'down') + ' by ' + Math.abs(c) + ', so the horizontal asymptote moves from ' + K(I('y') + ' = 0') + '.' : 'The fraction has no value when its denominator is zero, which is when ' + K(I('x') + ' = ' + f(c)) + '. The graph has moved ' + Math.abs(c) + ' to the ' + (c > 0 ? 'right' : 'left') + '.', b(line(horiz ? 'y' : 'x', c))], horiz ? 'What happens to y when x is very large?' : 'What value of x makes the denominator zero?');
  }
  function findBase(tier, r) {
    var a, bq, n; do { a = r.pick([2, 3, 4, 5, 10]); bq = r.pick([2, 3, 4, 5]); n = r.pick([1, 2, 2, 3]); } while (a * Math.pow(bq, n) >= 1000);
    return { text: 'The curve ' + K(Yq + I('a') + pw(I('b'), I('x'))) + ' passes through ' + K(pt(0, a)) + ' and ' + K(pt(n, a * Math.pow(bq, n))) + ', where ' + I('b') + ' is positive. Find the value of ' + I('b') + '.', kind: 'number', answer: bq,
      steps: ['When ' + K(I('x') + ' = 0') + ', ' + K(pw(I('b'), 0) + ' = 1') + ', so ' + K(I('a') + ' = ' + a) + '.', 'When ' + K(I('x') + ' = ' + n) + ': ' + K(a + pw(I('b'), n) + ' = ' + a * Math.pow(bq, n)) + ', so ' + K(pw(I('b'), n) + ' = ' + Math.pow(bq, n)), I('b') + ' = ' + b(bq)], hint: function () { return 'Use the point where x = 0 to find a first.'; } };
  }
  /* ---------- problem solving ---------- */
  function translateEquation(tier, r) {
    var cubic = r.bool(), a = nzr(r, -4, 4), bq = nzr(r, -4, 4), mk = function (a2, b2) { return eqOpt((cubic ? sq(a2, 3) : fr(1, I('x') + pm(-a2))) + pm(b2)); };
    return mcq(r, 'The graph of ' + K(Yq + (cubic ? X3 : fr(1, I('x')))) + ' is translated ' + shiftWords(a, bq) + '. What is the equation of the new graph?', mk(a, bq), [mk(-a, bq), mk(a, -bq), mk(-a, -bq)],
      ['Moving ' + Math.abs(a) + ' to the ' + (a > 0 ? 'right' : 'left') + ' replaces ' + I('x') + ' by ' + K(I('x') + pm(-a)) + ': the sign is the opposite of what you might expect.', 'Moving ' + Math.abs(bq) + ' ' + (bq > 0 ? 'up' : 'down') + ' adds ' + f(bq) + ' on the end.', b(mk(a, bq))], 'A sideways move changes x inside the function, with the opposite sign. An up or down move is added outside.');
  }
  function pointMap(tier, r) {
    var p = nzr(r, -6, 6), q = nzr(r, -6, 6), a = r.int(1, 5); if (Math.abs(p) === Math.abs(q)) q += q > 0 ? 1 : -1;
    var T = [[fx(I('x'), ' + ' + a), [p, q + a], 'every point moves up ' + a], [fx(I('x'), ' − ' + a), [p, q - a], 'every point moves down ' + a], [fx(I('x') + ' − ' + a), [p + a, q], 'every point moves ' + a + ' to the right'], [fx(I('x') + ' + ' + a), [p - a, q], 'every point moves ' + a + ' to the left'], [fx(I('x'), '', true), [p, -q], 'the graph is reflected in the ' + I('x') + '-axis, so ' + I('y') + ' changes sign'], [fx('−' + I('x')), [-p, q], 'the graph is reflected in the ' + I('y') + '-axis, so ' + I('x') + ' changes sign']], k = r.int(0, 5), right = K(pt(T[k][1][0], T[k][1][1]));
    var wrongs = uniq(right, r.shuffle(T.filter(function (t, i) { return i !== k; }).map(function (t) { return K(pt(t[1][0], t[1][1])); }))).slice(0, 3);
    return mcq(r, 'The point ' + K(pt(p, q)) + ' lies on the graph of ' + K(Yq + 'f(' + I('x') + ')') + '. Which point must lie on the graph of ' + K(Yq + T[k][0]) + '?', right, wrongs, ['For ' + K(Yq + T[k][0]) + ', ' + T[k][2] + '.', K(pt(p, q)) + ' moves to ' + b(pt(T[k][1][0], T[k][1][1]))], 'Changes inside the bracket affect x (and work “backwards”). Changes outside affect y.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Recognising and evaluating', gens: [identify, expValue] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Asymptotes and exponentials', gens: [asymptote, findBase] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Moving graphs and points', gens: [translateEquation, pointMap] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
