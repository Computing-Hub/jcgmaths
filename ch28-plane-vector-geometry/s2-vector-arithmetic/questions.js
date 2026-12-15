/* Question generators for 28.2 Vector arithmetic. */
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
  // a column vector as inline HTML
  function cv(a, c) { return '<span class="colvec" style="display:inline-flex;align-items:center;vertical-align:middle;margin:0 .12em"><span style="font-size:2.1em;font-weight:200;line-height:1;transform:scaleX(.7)">(</span><span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.15;font-family:ui-monospace,monospace;font-weight:600"><span>' + (typeof a === 'number' ? f(a) : a) + '</span><span>' + (typeof c === 'number' ? f(c) : c) + '</span></span><span style="font-size:2.1em;font-weight:200;line-height:1;transform:scaleX(.7)">)</span></span>'; }
  function Vb(s) { return '<b style="font-family:Georgia,serif">' + s + '</b>'; }
  function arr(s) { return '<span style="text-decoration:overline;font-style:italic;font-family:Georgia,serif">' + s + '</span>'; }       // the vector from one point to another
  function dirWords(a, c) { var p = []; if (a) p.push(Math.abs(a) + (a > 0 ? ' right' : ' left')); if (c) p.push(Math.abs(c) + (c > 0 ? ' up' : ' down')); return p.length ? p.join(' and ') : 'no movement'; }
  // a squared grid for question text. o = { x: [min, max], y: [min, max], u, axes }; items: { arrow: [x1, y1, x2, y2], label, col }, { poly: [[x, y], ...], fill, label }, { line: [x1, y1, x2, y2] }, { pt: [x, y], label }
  function grid(o, items) {
    var u = o.u || 22, pad = 14, W = (o.x[1] - o.x[0]) * u + 2 * pad, H = (o.y[1] - o.y[0]) * u + 2 * pad, s = '', i, COLS = { teal: '#0f766e', coral: '#d2472a', purple: '#6b4a8a', ink: '#1d2733' };
    function X(x) { return +(pad + (x - o.x[0]) * u).toFixed(1); } function Y(y) { return +(pad + (o.y[1] - y) * u).toFixed(1); }
    for (i = o.x[0]; i <= o.x[1]; i++) s += '<path d="M' + X(i) + ' ' + Y(o.y[0]) + 'V' + Y(o.y[1]) + '" style="stroke:#ddd7c6;stroke-width:1;fill:none"/>';
    for (i = o.y[0]; i <= o.y[1]; i++) s += '<path d="M' + X(o.x[0]) + ' ' + Y(i) + 'H' + X(o.x[1]) + '" style="stroke:#ddd7c6;stroke-width:1;fill:none"/>';
    if (o.axes) { s += '<path d="M' + X(o.x[0]) + ' ' + Y(0) + 'H' + X(o.x[1]) + 'M' + X(0) + ' ' + Y(o.y[0]) + 'V' + Y(o.y[1]) + '" style="stroke:#1d2733;stroke-width:1.7;fill:none"/>'; for (i = o.x[0]; i <= o.x[1]; i++) if (i && i % (o.lab || 1) === 0) s += '<text x="' + X(i) + '" y="' + (Y(0) + 11) + '" style="font:8.5px ui-monospace,monospace;fill:#55606d;text-anchor:middle">' + f(i) + '</text>'; for (i = o.y[0]; i <= o.y[1]; i++) if (i && i % (o.lab || 1) === 0) s += '<text x="' + (X(0) - 4) + '" y="' + (Y(i) + 3) + '" style="font:8.5px ui-monospace,monospace;fill:#55606d;text-anchor:end">' + f(i) + '</text>'; s += '<text x="' + (X(o.x[1]) + 8) + '" y="' + (Y(0) + 4) + '" style="font:italic 11px Georgia,serif;fill:#1d2733;text-anchor:middle">x</text><text x="' + X(0) + '" y="' + (Y(o.y[1]) - 4) + '" style="font:italic 11px Georgia,serif;fill:#1d2733;text-anchor:middle">y</text>'; }
    items.forEach(function (t) {
      var c = COLS[t.col || 'teal'];
      if (t.poly) { s += '<path d="M' + t.poly.map(function (p) { return X(p[0]) + ' ' + Y(p[1]); }).join('L') + 'Z" style="fill:' + (t.fill || '#bfe3dd') + ';fill-opacity:.85;stroke:#1d2733;stroke-width:1.8;stroke-linejoin:round"/>'; if (t.label) { var cx = 0, cy = 0; t.poly.forEach(function (p) { cx += p[0]; cy += p[1]; }); s += '<text x="' + X(cx / t.poly.length) + '" y="' + (Y(cy / t.poly.length) + 4) + '" style="font:700 12px Georgia,serif;fill:#1d2733;text-anchor:middle">' + t.label + '</text>'; } }
      if (t.line) s += '<path d="M' + X(t.line[0]) + ' ' + Y(t.line[1]) + 'L' + X(t.line[2]) + ' ' + Y(t.line[3]) + '" style="stroke:' + COLS.coral + ';stroke-width:2.2;stroke-dasharray:6 4;fill:none"/>';
      if (t.arrow) { var x1 = X(t.arrow[0]), y1 = Y(t.arrow[1]), x2 = X(t.arrow[2]), y2 = Y(t.arrow[3]), L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L; s += '<path d="M' + x1 + ' ' + y1 + 'L' + (x2 - ux * 7).toFixed(1) + ' ' + (y2 - uy * 7).toFixed(1) + '" style="stroke:' + c + ';stroke-width:2.6;fill:none;stroke-linecap:round"/><path d="M' + x2 + ' ' + y2 + 'L' + (x2 - ux * 11 - uy * 5).toFixed(1) + ' ' + (y2 - uy * 11 + ux * 5).toFixed(1) + 'L' + (x2 - ux * 11 + uy * 5).toFixed(1) + ' ' + (y2 - uy * 11 - ux * 5).toFixed(1) + 'Z" style="fill:' + c + '"/>'; if (t.label) s += '<text x="' + ((x1 + x2) / 2 - uy * 12).toFixed(1) + '" y="' + ((y1 + y2) / 2 + ux * 12 + 4).toFixed(1) + '" style="font:700 13px Georgia,serif;fill:' + c + ';text-anchor:middle">' + t.label + '</text>'; }
      if (t.pt) s += '<circle cx="' + X(t.pt[0]) + '" cy="' + Y(t.pt[1]) + '" r="3.6" style="fill:#f6a623;stroke:#1d2733;stroke-width:1.4"/>' + (t.label ? '<text x="' + (X(t.pt[0]) + 8) + '" y="' + (Y(t.pt[1]) - 6) + '" style="font:italic 700 12px Georgia,serif;fill:#1d2733">' + t.label + '</text>' : '');
    });
    return '<svg viewBox="0 0 ' + (W + (o.axes ? 8 : 0)) + ' ' + H + '" style="display:block;width:100%;max-width:' + Math.round(W / 14) + 'rem;margin:.5rem auto" role="img" aria-label="A squared grid">' + s + '</svg>';
  }
  function vopts(right, wrongs) { var seen = {}, out = []; wrongs.forEach(function (w) { var k = w[0] + ',' + w[1]; if (k !== right[0] + ',' + right[1] && !seen[k]) { seen[k] = 1; out.push(cv(w[0], w[1])); } }); return out; }
  function popts(right, wrongs) { var seen = {}, out = []; wrongs.forEach(function (w) { var k = w[0] + ',' + w[1]; if (k !== right[0] + ',' + right[1] && !seen[k]) { seen[k] = 1; out.push(pt(w[0], w[1])); } }); return out; }
  function vec(r, m) { return [r.nz(-m, m), r.nz(-m, m)]; }
  function sgn(v) { return v < 0 ? ' − ' + (-v) : ' + ' + v; }
  /* ---------- fluency ---------- */
  function addSub(tier, r) {
    var a = vec(r, 7), c = vec(r, 7), sub = r.bool(), res = sub ? [a[0] - c[0], a[1] - c[1]] : [a[0] + c[0], a[1] + c[1]];
    return mcq(r, 'Work out ' + cv(a[0], a[1]) + (sub ? ' − ' : ' + ') + cv(c[0], c[1]) + '.', cv(res[0], res[1]), vopts(res, [sub ? [a[0] + c[0], a[1] + c[1]] : [a[0] - c[0], a[1] - c[1]], [res[1], res[0]], [a[0] * c[0], a[1] * c[1]], [res[0], sub ? a[1] + c[1] : a[1] - c[1]], [res[0] + 1, res[1]]]),
      [(sub ? 'Subtract' : 'Add') + ' the top numbers: ' + K(f(a[0]) + (sub ? ' − ' : ' + ') + Q.p(c[0]) + ' = ' + f(res[0])), (sub ? 'Subtract' : 'Add') + ' the bottom numbers: ' + K(f(a[1]) + (sub ? ' − ' : ' + ') + Q.p(c[1]) + ' = ' + f(res[1])), b(cv(res[0], res[1]))], 'Work with the top numbers and the bottom numbers separately.');
  }
  function scalar(tier, r) {
    var a = vec(r, 6), k = r.pick([2, 3, 4, 5, -1, -2, -3]);
    return mcq(r, Vb('a') + ' = ' + cv(a[0], a[1]) + '. Work out ' + K(f(k) + Vb('a')).replace('−1<b', '−<b') + '.', cv(k * a[0], k * a[1]), vopts([k * a[0], k * a[1]], [[k * a[0], a[1]], [a[0] + k, a[1] + k], [a[0], k * a[1]], [-k * a[0], -k * a[1]], [k * a[1], k * a[0]]]),
      ['Multiply both numbers by ' + f(k) + '.', K(f(k) + ' × ' + Q.p(a[0]) + ' = ' + f(k * a[0])) + ' and ' + K(f(k) + ' × ' + Q.p(a[1]) + ' = ' + f(k * a[1])), b(cv(k * a[0], k * a[1])) + (k < 0 ? '. The negative reverses the direction.' : '')], 'Multiply the top and the bottom number.');
  }
  /* ---------- reasoning ---------- */
  function combo(tier, r) {
    var a = vec(r, 5), c = vec(r, 5), m2 = r.int(2, 4), n2 = r.pick([1, 2, 3]), sub = r.bool(), top = r.bool(), i = top ? 0 : 1, v = m2 * a[i] + (sub ? -1 : 1) * n2 * c[i];
    return { text: Vb('a') + ' = ' + cv(a[0], a[1]) + ' and ' + Vb('b') + ' = ' + cv(c[0], c[1]) + '.<br>Work out the ' + b(top ? 'top' : 'bottom') + ' number of ' + m2 + Vb('a') + (sub ? ' − ' : ' + ') + (n2 === 1 ? '' : n2) + Vb('b') + '.', kind: 'number', answer: v,
      steps: [m2 + Vb('a') + ' has ' + (top ? 'top' : 'bottom') + ' number ' + K(m2 + ' × ' + Q.p(a[i]) + ' = ' + f(m2 * a[i])) + '. ' + (n2 === 1 ? '' : n2) + Vb('b') + ' has ' + (top ? 'top' : 'bottom') + ' number ' + K(n2 + ' × ' + Q.p(c[i]) + ' = ' + f(n2 * c[i])) + '.', K(f(m2 * a[i]) + (sub ? ' − ' : ' + ') + Q.p(n2 * c[i])), b(f(v))], hint: function () { return 'Multiply each vector first, then ' + (sub ? 'subtract' : 'add') + '.'; } };
  }
  function journey(tier, r) {
    var a = vec(r, 6), c = vec(r, 6), res = [a[0] + c[0], a[1] + c[1]];
    return mcq(r, arr('AB') + ' = ' + cv(a[0], a[1]) + ' and ' + arr('BC') + ' = ' + cv(c[0], c[1]) + '. Work out ' + arr('AC') + '.', cv(res[0], res[1]), vopts(res, [[a[0] - c[0], a[1] - c[1]], [c[0] - a[0], c[1] - a[1]], [-res[0], -res[1]], [res[1], res[0]], [res[0], a[1] - c[1]]]),
      ['Going from ' + I('A') + ' to ' + I('C') + ' directly is the same as going from ' + I('A') + ' to ' + I('B') + ' and then ' + I('B') + ' to ' + I('C') + ', so add the vectors.', K(f(a[0]) + ' + ' + Q.p(c[0]) + ' = ' + f(res[0])) + ' and ' + K(f(a[1]) + ' + ' + Q.p(c[1]) + ' = ' + f(res[1])), b(cv(res[0], res[1]))], 'A to C is A to B followed by B to C.');
  }
  /* ---------- problem solving ---------- */
  function missingVec(tier, r) {
    var a = vec(r, 6), x = vec(r, 6), c = [a[0] + x[0], a[1] + x[1]];
    return mcq(r, cv(a[0], a[1]) + ' + ' + Vb('x') + ' = ' + cv(c[0], c[1]) + '. Find the vector ' + Vb('x') + '.', cv(x[0], x[1]), vopts(x, [[a[0] + c[0], a[1] + c[1]], [-x[0], -x[1]], [x[1], x[0]], [x[0], a[1] + c[1]], [x[0] + 1, x[1] - 1]]),
      ['Subtract ' + cv(a[0], a[1]) + ' from both sides, like solving an equation.', K(f(c[0]) + ' − ' + Q.p(a[0]) + ' = ' + f(x[0])) + ' and ' + K(f(c[1]) + ' − ' + Q.p(a[1]) + ' = ' + f(x[1])), b(cv(x[0], x[1]))], 'What must be added to each number?');
  }
  function findScalar(tier, r) {
    var a = vec(r, 4), k = r.pick([2, 3, 4, 5, -2, -3]);
    return { text: I('k') + cv(a[0], a[1]) + ' = ' + cv(k * a[0], k * a[1]) + '. Find the value of ' + I('k') + '.', kind: 'number', answer: k,
      steps: ['The top numbers give ' + K(I('k') + ' × ' + Q.p(a[0]) + ' = ' + f(k * a[0])) + ', so ' + K(I('k') + ' = ' + f(k)) + '.', 'Check with the bottom numbers: ' + K(f(k) + ' × ' + Q.p(a[1]) + ' = ' + f(k * a[1])) + '.', I('k') + ' = ' + b(f(k))], hint: function (given) { return given === -k ? 'Check the signs: has the direction been reversed?' : 'Divide a number in the answer by the matching number in the vector.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Add, subtract and multiply', gens: [addSub, scalar] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Combinations and journeys', gens: [combo, journey] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Find the missing part', gens: [missingVec, findScalar] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
