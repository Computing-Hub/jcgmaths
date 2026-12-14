/* Question generators for 19.6 Circles and their equations. */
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
  var Y2 = I('y') + '<sup>2</sup>', TR = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [12, 5, 13]];
  function ceq(n) { return K(X2 + ' + ' + Y2 + ' = ' + n); }
  /* ---------- fluency ---------- */
  function radius(tier, r) {
    var rad = r.int(2, 12);
    return { text: 'What is the radius of the circle ' + ceq(rad * rad) + '?', kind: 'number', answer: rad,
      steps: ['A circle with centre (0, 0) and radius ' + I('r') + ' has equation ' + K(X2 + ' + ' + Y2 + ' = ' + I('r') + '<sup>2</sup>') + '.', K(I('r') + '<sup>2</sup> = ' + rad * rad) + ', so ' + I('r') + ' = ' + K('√' + rad * rad) + ' = ' + b(rad)], hint: function (given) { return given === rad * rad ? 'That is r². Take the square root.' : 'The number on the right is the radius squared.'; } };
  }
  function equationFromRadius(tier, r) {
    var rad = r.int(2, 9), diam = r.bool();
    return mcq(r, 'A circle has centre (0, 0) and ' + (diam ? 'diameter ' + 2 * rad : 'radius ' + rad) + '. What is its equation?', ceq(rad * rad), [ceq(rad), ceq(2 * rad), ceq(4 * rad * rad), K(I('x') + ' + ' + I('y') + ' = ' + rad)],
      [(diam ? 'The radius is half the diameter: ' + rad + '. ' : '') + 'The equation is ' + K(X2 + ' + ' + Y2 + ' = ' + I('r') + '<sup>2</sup>') + '.', K(rad + '² = ' + rad * rad), b(ceq(rad * rad))], 'Square the radius.');
  }
  /* ---------- reasoning ---------- */
  function onCircle(tier, r) {
    var t = r.pick(TR), k = r.int(-1, 1), sx = r.pick([-1, 1]), sy = r.pick([-1, 1]), x = sx * t[0], y = sy * (t[1] + k), S = x * x + y * y, R2 = t[2] * t[2], opts = ['§On the circle', '§Inside the circle', '§Outside the circle'], ans = S === R2 ? 0 : S < R2 ? 1 : 2;
    return mcq(r, 'Where is the point ' + pt(x, y) + ' in relation to the circle ' + ceq(R2) + '?', opts[ans], opts.filter(function (o, i) { return i !== ans; }),
      ['Work out ' + K(X2 + ' + ' + Y2) + ' for the point: ' + K(sg(x) + '² + ' + sg(y) + '² = ' + x * x + ' + ' + y * y + ' = ' + S), S === R2 ? 'This equals ' + R2 + ', so the point fits the equation.' : S < R2 ? S + ' is less than ' + R2 + ', so the point is closer to the centre than the radius.' : S + ' is more than ' + R2 + ', so the point is further from the centre than the radius.', b(opts[ans].slice(1))], 'Substitute the coordinates into x² + y².');
  }
  function pointOnCircle(tier, r) {
    var t = r.pick(TR), sx = r.pick([-1, 1]), sy = r.pick([-1, 1]), R2 = t[2] * t[2], right = [sx * t[0], sy * t[1]];
    return mcq(r, 'Which of these points lies on the circle ' + ceq(R2) + '?', pt(right[0], right[1]), [pt(t[0], t[1] + 1), pt(t[2], t[2]), pt(t[0] - 1, t[1]), pt(t[2], 1)],
      ['A point is on the circle if its coordinates give ' + K(X2 + ' + ' + Y2 + ' = ' + R2) + '.', K(sg(right[0]) + '² + ' + sg(right[1]) + '² = ' + right[0] * right[0] + ' + ' + right[1] * right[1] + ' = ' + R2), b(pt(right[0], right[1]))], 'Square both coordinates and add.');
  }
  /* ---------- problem solving ---------- */
  function tangentGradient(tier, r) {
    var t = r.pick(TR), sx = r.pick([-1, 1]), sy = r.pick([-1, 1]), x = sx * t[0], y = sy * t[1], g2 = Q.gcd(t[0], t[1]), n = -x / g2 * (y < 0 ? -1 : 1), d = Math.abs(y) / g2;
    return { text: 'The point ' + pt(x, y) + ' lies on the circle ' + ceq(t[2] * t[2]) + '.<br>Work out the gradient of the tangent to the circle at this point. Give your answer as a fraction.', kind: 'fraction', answer: { n: n, d: d },
      steps: ['The radius from (0, 0) to ' + pt(x, y) + ' has gradient ' + K(fr(f(y), f(x))) + '.', 'A tangent is perpendicular to the radius, so its gradient is the negative reciprocal: turn the fraction upside down and change the sign.', b((n < 0 ? '−' : '') + fr(Math.abs(n), d))], hint: function () { return 'Find the gradient of the radius first. The tangent is perpendicular to it.'; } };
  }
  function throughPoint(tier, r) {
    var a = r.nz(-6, 6), c = r.nz(-6, 6), S = a * a + c * c;
    return mcq(r, 'A circle with centre (0, 0) passes through the point ' + pt(a, c) + '. What is its equation?', ceq(S), [ceq(Math.abs(a) + Math.abs(c)), ceq(S * S), ceq(Math.abs(a * c) === S ? S + 1 : Math.abs(a * c)), ceq(Math.pow(Math.abs(a) + Math.abs(c), 2))],
      ['The point must fit ' + K(X2 + ' + ' + Y2 + ' = ' + I('r') + '<sup>2</sup>') + '.', K(I('r') + '<sup>2</sup> = ' + sg(a) + '² + ' + sg(c) + '² = ' + a * a + ' + ' + c * c + ' = ' + S), b(ceq(S)) + '. The radius is ' + K('√' + S) + ', but the equation uses ' + I('r') + '<sup>2</sup>.'], 'Substitute the point to find r².');
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Radius and equation', gens: [radius, equationFromRadius] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Points on, inside and outside', gens: [onCircle, pointOnCircle] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Tangents and points', gens: [tangentGradient, throughPoint] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
