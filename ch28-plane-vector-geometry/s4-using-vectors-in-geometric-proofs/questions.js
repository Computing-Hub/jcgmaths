/* Question generators for 28.4 Using vectors in geometric proofs. */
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
  var A = Vb('a'), Bv = Vb('b'), H = fr(1, 2);
  function term(k, v, first) { if (!k) return ''; var s = typeof k === 'string' ? k : (Math.abs(k) === 1 ? '' : Math.abs(k)); var neg = typeof k === 'number' && k < 0; return (first ? (neg ? '−' : '') : (neg ? ' − ' : ' + ')) + s + v; }
  function ab(p, q) { var s = term(p, A, true); return s ? s + term(q, Bv, false) : term(q, Bv, true); }
  /* ---------- fluency ---------- */
  function pathAB(tier, r) {
    var rev = r.bool(), right = rev ? ab(1, -1) : ab(-1, 1).replace(/^−<b[^>]*>a<\/b> \+ /, '') + ' − ' + A;
    right = rev ? A + ' − ' + Bv : Bv + ' − ' + A;
    return mcq(r, arr('OA') + ' = ' + A + ' and ' + arr('OB') + ' = ' + Bv + '. Write ' + arr(rev ? 'BA' : 'AB') + ' in terms of ' + A + ' and ' + Bv + '.', right, [rev ? Bv + ' − ' + A : A + ' − ' + Bv, A + ' + ' + Bv, '−' + A + ' − ' + Bv],
      ['Go from ' + I(rev ? 'B' : 'A') + ' to ' + I(rev ? 'A' : 'B') + ' by way of ' + I('O') + ': first ' + I(rev ? 'B' : 'A') + ' to ' + I('O') + ', which is backwards along ' + (rev ? Bv : A) + ', so −' + (rev ? Bv : A) + '.', 'Then ' + I('O') + ' to ' + I(rev ? 'A' : 'B') + ', which is ' + (rev ? A : Bv) + '.', b(right)], 'Travel via O. Going against an arrow gives a negative.');
  }
  function midpoint(tier, r) {
    var right = H + A + ' + ' + H + Bv;
    var t = r.pick([[arr('OM') + ', where ' + I('M') + ' is the midpoint of ' + I('AB'), right, [H + Bv + ' − ' + H + A, A + ' + ' + H + Bv, A + ' + ' + Bv], [arr('AB') + ' = ' + Bv + ' − ' + A + ', so ' + arr('AM') + ' = ' + H + '(' + Bv + ' − ' + A + ').', arr('OM') + ' = ' + arr('OA') + ' + ' + arr('AM') + ' = ' + A + ' + ' + H + Bv + ' − ' + H + A + '.']], [arr('AM') + ', where ' + I('M') + ' is the midpoint of ' + I('AB'), H + Bv + ' − ' + H + A, [right, H + A + ' − ' + H + Bv, Bv + ' − ' + A], [arr('AB') + ' = ' + Bv + ' − ' + A + '.', I('M') + ' is halfway along, so ' + arr('AM') + ' = ' + H + '(' + Bv + ' − ' + A + ').']], [arr('MB') + ', where ' + I('M') + ' is the midpoint of ' + I('OA'), Bv + ' − ' + H + A, [Bv + ' + ' + H + A, H + A + ' − ' + Bv, H + Bv + ' − ' + A], [arr('MO') + ' = −' + H + A + ', because ' + I('M') + ' is halfway along ' + I('OA') + '.', arr('MB') + ' = ' + arr('MO') + ' + ' + arr('OB') + ' = −' + H + A + ' + ' + Bv + '.']]]);
    return mcq(r, arr('OA') + ' = ' + A + ' and ' + arr('OB') + ' = ' + Bv + '. Find ' + t[0] + '.', t[1], t[2], t[3].concat([b(t[1])]), 'Build the journey from vectors you already know.');
  }
  /* ---------- reasoning ---------- */
  function ratioPoint(tier, r) {
    var m2 = r.int(1, 3), n2 = r.int(1, 3); if (m2 === n2) n2 = m2 + 1; var T = m2 + n2, g2 = Q.gcd(m2, T), g3 = Q.gcd(n2, T);
    function co(k) { var gg = Q.gcd(k, T); return fr(k / gg, T / gg); }
    var right = co(n2) + A + ' + ' + co(m2) + Bv;
    return mcq(r, arr('OA') + ' = ' + A + ' and ' + arr('OB') + ' = ' + Bv + '. ' + I('P') + ' lies on ' + I('AB') + ' with ' + I('AP') + ' : ' + I('PB') + ' = ' + m2 + ' : ' + n2 + '. Find ' + arr('OP') + '.', right, [co(m2) + A + ' + ' + co(n2) + Bv, A + ' + ' + co(m2) + Bv, co(m2) + Bv + ' − ' + co(m2) + A],
      [I('P') + ' is ' + fr(m2, T) + ' of the way from ' + I('A') + ' to ' + I('B') + ', so ' + arr('AP') + ' = ' + fr(m2, T) + '(' + Bv + ' − ' + A + ').', arr('OP') + ' = ' + arr('OA') + ' + ' + arr('AP') + ' = ' + A + ' + ' + fr(m2, T) + Bv + ' − ' + fr(m2, T) + A + '.', 'Collect the ' + A + ' terms: ' + b(right)], 'The ratio ' + m2 + ' : ' + n2 + ' has ' + T + ' parts, so P is ' + m2 + ' of the ' + T + ' parts along AB.');
  }
  function whatShows(tier, r) {
    var p = r.int(1, 3), q = r.nz(-3, 3), k = r.pick([2, 3, 4]), par = r.bool(), q2 = par ? k * q : k * q + r.pick([-1, 1]);
    var opts = ['§' + I('XY') + ' is parallel to ' + I('PQ') + ' and ' + k + ' times as long', '§' + I('XY') + ' is not parallel to ' + I('PQ'), '§' + I('XY') + ' is parallel to ' + I('PQ') + ' and the same length', '§' + I('XY') + ' is perpendicular to ' + I('PQ')], ans = par ? 0 : 1;
    return mcq(r, arr('PQ') + ' = ' + ab(p, q) + ' and ' + arr('XY') + ' = ' + ab(k * p, q2) + '. What does this show?', opts[ans], opts.filter(function (o, i) { return i !== ans; }),
      ['Try to write ' + arr('XY') + ' as a multiple of ' + arr('PQ') + '. The ' + A + ' terms need a multiplier of ' + k + '.', K(k + ' × ' + Q.p(q) + ' = ' + f(k * q)) + (par ? ', which matches the ' + Bv + ' term, so ' + arr('XY') + ' = ' + k + arr('PQ') + '.' : ', but the ' + Bv + ' term is ' + f(q2) + ', so it is not a multiple.'), b(opts[ans].slice(1))], 'Is one vector a multiple of the other?');
  }
  /* ---------- problem solving ---------- */
  function collinear(tier, r) {
    var p = r.int(1, 3), q = r.nz(-3, 3), k = r.int(2, 4), yes = r.bool(), q2 = yes ? k * q : k * q + r.pick([-1, 1, 2]);
    var opts = ['§Yes: ' + arr('BC') + ' is a multiple of ' + arr('AB') + ', and both pass through ' + I('B'), '§No: ' + arr('BC') + ' is not a multiple of ' + arr('AB'), '§Yes: any three points lie on a straight line', '§No: the two vectors have different lengths'], ans = yes ? 0 : 1;
    return mcq(r, arr('AB') + ' = ' + ab(p, q) + ' and ' + arr('BC') + ' = ' + ab(k * p, q2) + '. Do ' + I('A') + ', ' + I('B') + ' and ' + I('C') + ' lie on one straight line?', opts[ans], opts.filter(function (o, i) { return i !== ans; }),
      ['Check whether ' + arr('BC') + ' is a multiple of ' + arr('AB') + '. From the ' + A + ' terms the multiplier would be ' + k + '.', K(k + ' × ' + Q.p(q) + ' = ' + f(k * q)) + (yes ? ', which matches. So the two vectors are parallel, and they share the point ' + I('B') + '.' : ', but the ' + Bv + ' term of ' + arr('BC') + ' is ' + f(q2) + '. They are not parallel.'), b(opts[ans].slice(1))], 'Parallel vectors with a point in common make a straight line.');
  }
  function findK(tier, r) {
    var p = r.int(1, 3), q = r.nz(-4, 4), mult = r.int(2, 5);
    return { text: arr('PQ') + ' = ' + ab(mult * p, 0).replace(/$/, '') + ' + ' + I('k') + Bv + ' is parallel to ' + ab(p, q) + '.<br>Find the value of ' + I('k') + '.', kind: 'number', answer: mult * q,
      steps: ['Parallel means one is a multiple of the other. Compare the ' + A + ' terms: ' + K(mult * p + ' ÷ ' + p + ' = ' + mult) + ', so the multiplier is ' + mult + '.', 'The ' + Bv + ' terms must have the same multiplier: ' + K(I('k') + ' = ' + mult + ' × ' + Q.p(q)), I('k') + ' = ' + b(f(mult * q))], hint: function () { return 'Find the multiplier from the a terms, then use it on the b term.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Journeys in terms of a and b', gens: [pathAB, midpoint] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Ratios and parallel lines', gens: [ratioPoint, whatShows] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Straight lines', gens: [collinear, findK] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
