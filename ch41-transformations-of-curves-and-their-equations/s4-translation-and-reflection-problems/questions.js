/* Question generators for 41.4 Translation and reflection problems. */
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
  var YF = Yq + 'f(' + I('x') + ')';
  /* ---------- fluency ---------- */
  function describe(tier, r) {
    var a = r.int(1, 6), T = [[fx(I('x') + ' + ' + a), '§A translation of ' + shiftWords(-a, 0)], [fx(I('x') + ' − ' + a), '§A translation of ' + shiftWords(a, 0)], [fx(I('x'), ' + ' + a), '§A translation of ' + shiftWords(0, a)], [fx(I('x'), ' − ' + a), '§A translation of ' + shiftWords(0, -a)], [fx(I('x'), '', true), '§A reflection in the ' + I('x') + '-axis'], [fx('−' + I('x')), '§A reflection in the ' + I('y') + '-axis']], k = r.int(0, 5);
    var near = k < 4 ? [T[k ^ 1][1], T[(k + 2) % 4][1], T[((k + 2) % 4) ^ 1][1]] : [T[9 - k][1], T[0][1], T[2][1]];
    return mcq(r, 'Describe the transformation that maps the graph of ' + K(YF) + ' onto the graph of ' + K(Yq + T[k][0]) + '.', T[k][1], near,
      [k < 2 ? 'A number added to ' + I('x') + ' inside the bracket moves the graph sideways, in the opposite direction to its sign.' : k < 4 ? 'A number added outside the function moves the graph up or down, in the same direction as its sign.' : k === 4 ? 'A minus sign in front of the function changes the sign of every ' + I('y') + '-value.' : 'A minus sign in front of ' + I('x') + ' changes the sign of every ' + I('x') + '-value.', b(T[k][1].slice(1))], 'Is the change inside the bracket (affecting x) or outside it (affecting y)?');
  }
  function imageCoordinate(tier, r) {
    var p = nzr(r, -6, 6), q = nzr(r, -6, 6), a = r.int(1, 6), k = r.int(0, 3), T = [[fx(I('x'), ' + ' + a), 'y', q + a, 'The graph moves up ' + a + ', so add ' + a + ' to the ' + I('y') + '-coordinate.'], [fx(I('x'), ' − ' + a), 'y', q - a, 'The graph moves down ' + a + ', so subtract ' + a + ' from the ' + I('y') + '-coordinate.'], [fx(I('x') + ' − ' + a), 'x', p + a, 'The graph moves ' + a + ' to the right, so add ' + a + ' to the ' + I('x') + '-coordinate.'], [fx(I('x') + ' + ' + a), 'x', p - a, 'The graph moves ' + a + ' to the left, so subtract ' + a + ' from the ' + I('x') + '-coordinate.']][k];
    return { text: 'The point ' + K(pt(p, q)) + ' lies on the graph of ' + K(YF) + '. What is the ' + I(T[1]) + '-coordinate of the matching point on the graph of ' + K(Yq + T[0]) + '?', kind: 'number', answer: T[2],
      steps: [T[3], b(f(T[2])) + '. The matching point is ' + pt(k < 2 ? p : T[2], k < 2 ? T[2] : q) + '.'], hint: function (given) { return k >= 2 && given === (k === 2 ? p - a : p + a) ? 'A change inside the bracket moves the graph the opposite way to its sign.' : 'Decide which way the graph moves, and how far.'; } };
  }
  /* ---------- reasoning ---------- */
  function translatedFunction(tier, r) {
    var a = nzr(r, -5, 5), bq = nzr(r, -5, 5), mk = function (a2, b2) { return K(Yq + fx(I('x') + pm(-a2), pm(b2))); };
    return mcq(r, 'The graph of ' + K(YF) + ' is translated ' + shiftWords(a, bq) + '. What is the equation of the new graph?', mk(a, bq), [mk(-a, bq), mk(a, -bq), mk(-a, -bq)],
      ['Moving ' + Math.abs(a) + ' to the ' + (a > 0 ? 'right' : 'left') + ' replaces ' + I('x') + ' by ' + K(I('x') + pm(-a)) + '.', 'Moving ' + Math.abs(bq) + ' ' + (bq > 0 ? 'up' : 'down') + ' adds ' + f(bq) + ' outside.', b(mk(a, bq))], 'Sideways moves go inside the bracket with the opposite sign. Up and down moves go outside.');
  }
  function reflection(tier, r) {
    var inX = r.bool(), opts = [K(Yq + '−f(' + I('x') + ')'), K(Yq + 'f(−' + I('x') + ')'), K(Yq + '−f(−' + I('x') + ')'), K(Yq + 'f(' + I('x') + ') − 1')], k = inX ? 0 : 1;
    return mcq(r, 'The graph of ' + K(YF) + ' is reflected in the ' + I(inX ? 'x' : 'y') + '-axis. What is the equation of the new graph?', opts[k], opts.filter(function (x, i) { return i !== k; }),
      [inX ? 'Reflecting in the ' + I('x') + '-axis turns the graph upside down: every ' + I('y') + '-value changes sign.' : 'Reflecting in the ' + I('y') + '-axis swaps left and right: every ' + I('x') + '-value changes sign.', b(opts[k])], inX ? 'Which coordinate changes sign when you reflect in the x-axis?' : 'Which coordinate changes sign when you reflect in the y-axis?');
  }
  /* ---------- problem solving ---------- */
  function turningPoint(tier, r) {
    var p = nzr(r, -5, 5), q = nzr(r, -5, 5), a = nzr(r, -4, 4), bq = nzr(r, -4, 4), right = K(pt(p + a, q + bq));
    return mcq(r, 'The graph of ' + K(YF) + ' has a minimum point at ' + K(pt(p, q)) + '. Where is the minimum point of ' + K(Yq + fx(I('x') + pm(-a), pm(bq))) + '?', right, uniq(right, [K(pt(p - a, q + bq)), K(pt(p + a, q - bq)), K(pt(p - a, q - bq)), K(pt(p + bq, q + a)), K(pt(p + a + 1, q + bq))]).slice(0, 3),
      [K(Yq + fx(I('x') + pm(-a), pm(bq))) + ' is a translation of ' + shiftWords(a, bq) + '.', K(pt(p, q)) + ' moves to ' + K('(' + f(p) + pm(a) + ', ' + f(q) + pm(bq) + ')'), b(pt(p + a, q + bq))], 'Work out the translation first: which way sideways, and which way up or down?');
  }
  function reflectedTurningPoint(tier, r) {
    var p = nzr(r, -6, 6), q = nzr(r, -6, 6), inX = r.bool(), right = inX ? '§A maximum at ' + pt(p, -q) : '§A minimum at ' + pt(-p, q);
    return mcq(r, 'The graph of ' + K(YF) + ' has a minimum point at ' + K(pt(p, q)) + '. What does the graph of ' + K(Yq + (inX ? '−f(' + I('x') + ')' : 'f(−' + I('x') + ')')) + ' have?', right, uniq(right, ['§A minimum at ' + pt(p, -q), '§A maximum at ' + pt(-p, q), '§A maximum at ' + pt(p, -q), '§A minimum at ' + pt(-p, q), '§A maximum at ' + pt(-p, -q)]).slice(0, 3),
      [inX ? 'This is a reflection in the ' + I('x') + '-axis. The graph is turned upside down, so the minimum becomes a maximum and the ' + I('y') + '-coordinate changes sign.' : 'This is a reflection in the ' + I('y') + '-axis. The graph is flipped left to right, so it is still a minimum, and the ' + I('x') + '-coordinate changes sign.', b(right.slice(1))], inX ? 'Turning a valley upside down makes a hill.' : 'Flipping a valley left to right still gives a valley.');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Naming the transformation', gens: [describe, imageCoordinate] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Writing the new equation', gens: [translatedFunction, reflection] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Tracking turning points', gens: [turningPoint, reflectedTurningPoint] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
