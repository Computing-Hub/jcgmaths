/* Question generators for 19.1 Review of linear graphs. */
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
  /* ---------- fluency ---------- */
  function gradInt(tier, r) {
    var m = r.nz(-6, 6), c = r.nz(-9, 9), g2 = r.bool();
    return { text: 'What is the ' + (g2 ? 'gradient' : I('y') + '-intercept') + ' of the line ' + K(Yq + lin(m, c)) + '?', kind: 'number', answer: g2 ? m : c,
      steps: ['In ' + K(Yq + I('m') + I('x') + ' + ' + I('c')) + ', ' + I('m') + ' is the gradient and ' + I('c') + ' is where the line crosses the ' + I('y') + '-axis.', g2 ? 'The number multiplying ' + I('x') + ' is ' + f(m) + '.' : 'The number on its own is ' + f(c) + '.', b(f(g2 ? m : c))], hint: function (given) { return given === (g2 ? c : m) ? 'That is the ' + (g2 ? 'intercept' : 'gradient') + '. Read the question again.' : 'Compare with y = mx + c.'; } };
  }
  function readLine(tier, r) {
    var m = r.pick([-2, -1, 1, 2, 3]), c = r.int(-3, 3);
    return mcq(r, 'What is the equation of this line?' + gph({ x: [-5, 5], y: [-6, 6], yl: 2 }, [{ fn: function (x) { return m * x + c; } }]), eqOpt(lin(m, c)), [eqOpt(lin(-m, c)), eqOpt(lin(c || 1, m)), eqOpt(lin(m, -c || 1)), eqOpt(lin(m + 1, c))],
      ['The line crosses the ' + I('y') + '-axis at ' + f(c) + ', so ' + I('c') + ' = ' + f(c) + '.', 'For every 1 across, the line goes ' + (m > 0 ? 'up ' : 'down ') + Math.abs(m) + ', so the gradient is ' + f(m) + '.', b(K(Yq + lin(m, c)))], 'Find where it crosses the y-axis, then how steep it is.');
  }
  /* ---------- reasoning ---------- */
  function onLine(tier, r) {
    var m = r.nz(-4, 4), c = r.int(-6, 6), xs = r.shuffle([-3, -2, -1, 1, 2, 3, 4]).slice(0, 4);
    return mcq(r, 'Which of these points lies on the line ' + K(Yq + lin(m, c)) + '?', pt(xs[0], m * xs[0] + c), [pt(xs[1], m * xs[1] + c + 1), pt(xs[2], m * xs[2] - c + (c === 0 ? 2 : 0)), pt(xs[3], m * xs[3] + c - 2)],
      ['Substitute each ' + I('x') + '-coordinate and see whether it gives the ' + I('y') + '-coordinate.', K(sg(m) + ' × ' + sg(xs[0]) + (c >= 0 ? ' + ' + c : ' − ' + (-c)) + ' = ' + f(m * xs[0] + c)), b(pt(xs[0], m * xs[0] + c))], 'Put the x-coordinate into the equation.');
  }
  function gradTwoPoints(tier, r) {
    var m = r.nz(-4, 4), x1 = r.int(-4, 2), run = r.int(1, 4), y1 = r.int(-5, 5), x2 = x1 + run, y2 = y1 + m * run;
    return { text: 'Work out the gradient of the line through ' + pt(x1, y1) + ' and ' + pt(x2, y2) + '.', kind: 'number', answer: m,
      steps: ['Gradient = change in ' + I('y') + ' ÷ change in ' + I('x') + '.', K(fr(f(y2) + ' − ' + sg(y1), f(x2) + ' − ' + sg(x1)) + ' = ' + fr(f(y2 - y1), run)), b(f(m))], hint: function (given) { return given === -m ? 'Subtract in the same order top and bottom.' : 'Rise over run.'; } };
  }
  /* ---------- problem solving ---------- */
  function eqFromPoints(tier, r) {
    var m = r.nz(-3, 3), c = r.nz(-5, 5), p = r.int(1, 4), q2 = m * p + c;
    return mcq(r, 'A straight line passes through ' + pt(0, c) + ' and ' + pt(p, q2) + '. What is its equation?', eqOpt(lin(m, c)), [eqOpt(lin(c, m)), eqOpt(lin(-m, c)), eqOpt(lin(m, q2 === c ? c + 1 : q2)), eqOpt(lin(m + 1, c))],
      ['It crosses the ' + I('y') + '-axis at ' + pt(0, c) + ', so ' + I('c') + ' = ' + f(c) + '.', 'Gradient: ' + K(fr(f(q2) + ' − ' + sg(c), p + ' − 0') + ' = ' + f(m)), b(K(Yq + lin(m, c)))], 'One of the points is on the y-axis. What does that tell you?');
  }
  function rearrange(tier, r) {
    var m = r.nz(-5, 5), c = r.int(-6, 6), k = r.int(2, 4), form = r.int(0, 1), eq = form ? K(k + I('y') + ' = ' + lin(k * m, k * c)) : K(I('y') + (m > 0 ? ' − ' : ' + ') + (Math.abs(m) === 1 ? '' : Math.abs(m)) + I('x') + ' = ' + f(c));
    return { text: 'Work out the gradient of the line ' + eq + '.', kind: 'number', answer: m,
      steps: ['Rearrange to make ' + I('y') + ' the subject.', form ? 'Divide every term by ' + k + ': ' + K(Yq + lin(m, c)) : (m > 0 ? 'Add ' : 'Subtract ') + (Math.abs(m) === 1 ? '' : Math.abs(m)) + I('x') + ' on both sides: ' + K(Yq + lin(m, c)), 'The gradient is ' + b(f(m)) + '.'], hint: function (given) { return form && given === k * m ? 'The equation starts with ' + k + 'y, not y. Divide by ' + k + ' first.' : !form && given === -m ? 'Move the x term to the other side first. Its sign changes.' : 'Get the equation into the form y = mx + c.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Gradient and intercept', gens: [gradInt, readLine] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Points and gradients', gens: [onLine, gradTwoPoints] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Finding and rearranging equations', gens: [eqFromPoints, rearrange] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
