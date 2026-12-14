/* Question generators for 23.5 Review of probability concepts. */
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
  function P(n, dd) { var g2 = Q.gcd(Math.abs(n), dd) || 1; return { n: n / g2, d: dd / g2 }; }
  function F(o) { return o.d === 1 ? String(o.n) : fr(o.n, o.d); }
  function d2(v) { return Math.round(v * 100) / 100; } function d3(v) { return Math.round(v * 1000) / 1000; }
  var NOTE = '<br>Give your answer as a fraction.';
  function frq(text, n, dd, steps, hint) { var a = P(n, dd); return { text: text + NOTE, kind: 'fraction', simplest: false, answer: a, steps: steps.concat([b(fr(n, dd)) + (a.d !== dd ? ' = ' + b(F(a)) : '')]), hint: function () { return hint; } }; }
  function tbl(rows, head) { var c = 'style="border:1.5px solid #1d2733;padding:.2rem .55rem;text-align:center"'; return '<table style="border-collapse:collapse;margin:.5rem auto;font-size:.95rem">' + rows.map(function (r2, j) { return '<tr>' + r2.map(function (v, i) { var h = i === 0 || (head && j === 0); return '<t' + (h ? 'h' : 'd') + ' ' + c + '>' + v + '</t' + (h ? 'h' : 'd') + '>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
  var COL = ['red', 'blue', 'green', 'yellow'];
  function venn(a, bb, c, n) { var o = '<rect x="6" y="6" width="248" height="138" rx="8" style="fill:#fff;stroke:#1d2733;stroke-width:1.8"/><circle cx="100" cy="76" r="54" style="fill:#bfe3dd;fill-opacity:.6;stroke:#1d2733;stroke-width:1.8"/><circle cx="160" cy="76" r="54" style="fill:#f6cf6b;fill-opacity:.6;stroke:#1d2733;stroke-width:1.8"/>'; function t(x, y, s, big) { return '<text x="' + x + '" y="' + y + '" style="font:700 ' + (big ? 14 : 12) + 'px ui-monospace,monospace;fill:#1d2733;text-anchor:middle">' + s + '</text>'; } return '<svg viewBox="0 0 260 150" style="display:block;width:100%;max-width:17rem;margin:.5rem auto" role="img" aria-label="A Venn diagram with two sets">' + o + t(74, 81, a, 1) + t(130, 81, bb, 1) + t(186, 81, c, 1) + t(232, 134, n, 1) + t(66, 20, 'A') + t(194, 20, 'B') + '</svg>'; }
  /* ---------- fluency ---------- */
  function sumToOne(tier, r) {
    var x = r.int(1, 3) * 5, k = r.int(2, 3), rest = 100 - x - k * x, a = r.int(2, Math.floor(rest / 5) - 2) * 5, c = rest - a;
    if (c <= 0 || a <= 0) return sumToOne(tier, r);
    return { text: 'A biased four-sided spinner has these probabilities.' + tbl([['Score', 1, 2, 3, 4], ['Probability', a / 100, I('x'), c / 100, k + I('x')]], true) + 'Find the value of ' + I('x') + '. Give a decimal.', kind: 'number', decimal: true, answer: x / 100,
      steps: ['The probabilities add up to 1: ' + K(a / 100 + ' + ' + I('x') + ' + ' + c / 100 + ' + ' + k + I('x') + ' = 1'), K((k + 1) + I('x') + ' = 1 − ' + d2((a + c) / 100) + ' = ' + d2((100 - a - c) / 100)), I('x') + ' = ' + b(x / 100)], hint: function () { return 'Add all four probabilities and set the total equal to 1.'; } };
  }
  function twoDice(tier, r) {
    var s = r.int(3, 11), n = 6 - Math.abs(7 - s), what = r.int(0, 1), v = what ? (function () { var c = 0, i, j; for (i = 1; i <= 6; i++) for (j = 1; j <= 6; j++) if (i + j >= s) c++; return c; })() : n;
    return frq('Two fair six-sided dice are rolled and the scores are added.<br>What is the probability that the total is ' + (what ? 'at least ' + s : 'exactly ' + s) + '?', v, 36, ['There are ' + K('6 × 6 = 36') + ' equally likely outcomes.', what ? 'Counting the outcomes in a sample space table with a total of ' + s + ' or more gives ' + v + '.' : 'There are ' + n + ' ways to make ' + s + ' (for example ' + (s <= 7 ? '1 + ' + (s - 1) : (s - 6) + ' + 6') + ').'], 'Sketch the 6 by 6 table of totals.');
  }
  /* ---------- reasoning ---------- */
  function exclusive(tier, r) {
    var t = r.pick([['rolling an even number', 'rolling a 3', 1, 'A 3 is odd, so both cannot happen on the same roll.'], ['rolling an even number', 'rolling a prime number', 0, '2 is both even and prime, so both can happen together.'], ['rolling a multiple of 3', 'rolling a number less than 3', 1, 'The multiples of 3 are 3 and 6, and neither is less than 3.'], ['rolling a square number', 'rolling an odd number', 0, '1 is both square and odd.'], ['rolling a number greater than 4', 'rolling a factor of 4', 1, 'The factors of 4 are 1, 2 and 4, and none is greater than 4.'], ['rolling a factor of 6', 'rolling an odd number', 0, '1 and 3 are both odd and factors of 6.']]);
    var opts = ['§Yes: they cannot both happen on the same roll', '§No: they can both happen on the same roll', '§Yes: they have different probabilities', '§No: they have the same probability'], ans = t[2] ? 0 : 1;
    return mcq(r, 'An ordinary dice is rolled once. Are the events “' + t[0] + '” and “' + t[1] + '” mutually exclusive?', opts[ans], opts.filter(function (o, i) { return i !== ans; }),
      ['Mutually exclusive events cannot happen at the same time.', t[3], b(opts[ans].slice(1))], 'Is there a number on the dice that fits both descriptions?');
  }
  function vennProb(tier, r) {
    var a = r.int(2, 12), bb = r.int(1, 9), c = r.int(2, 12), n = r.int(1, 10), T = a + bb + c + n, k = r.int(0, 4), what = ['in A', 'in both A and B', 'in A or B (or both)', 'in neither A nor B', 'in B but not in A'][k], v = [a + bb, bb, a + bb + c, n, c][k];
    return frq('The Venn diagram shows how many people are in each region.' + venn(a, bb, c, n) + 'One person is chosen at random. What is the probability that the person is ' + what + '?', v, T, ['Total: ' + K(a + ' + ' + bb + ' + ' + c + ' + ' + n + ' = ' + T), ['Set A is the whole left circle, including the overlap: ' + K(a + ' + ' + bb + ' = ' + v), 'Both means the overlap: ' + bb, 'A or B means anywhere inside the circles: ' + K(a + ' + ' + bb + ' + ' + c + ' = ' + v), 'Neither means outside both circles: ' + n, 'B but not A is the part of the right circle outside the overlap: ' + c][k] + '.'], 'Which regions of the diagram fit the description?');
  }
  /* ---------- problem solving ---------- */
  function expectedFromData(tier, r) {
    var c = [r.int(8, 30), r.int(8, 30), r.int(8, 30)], T0 = c[0] + c[1] + c[2], pad = (10 - T0 % 10) % 10; c[2] += pad; var T = c[0] + c[1] + c[2], i = r.int(0, 2), k = r.pick([2, 5, 10, 20]);
    return { text: 'A biased spinner is spun ' + T + ' times.' + tbl([['Colour', 'Red', 'Blue', 'Green'], ['Frequency'].concat(c)], true) + 'If it is spun ' + T * k + ' times, how many times would you expect it to land on ' + COL[i] + '?', kind: 'number', answer: c[i] * k,
      steps: ['Relative frequency of ' + COL[i] + ': ' + fr(c[i], T) + '.', K(fr(c[i], T) + ' × ' + T * k + ' = ' + c[i] + ' × ' + k), b(c[i] * k)], hint: function () { return 'Use the relative frequency as an estimate of the probability.'; } };
  }
  function addRule(tier, r) {
    var pa = r.int(3, 12) * 5, pb = r.int(3, 12) * 5, both = r.int(1, Math.min(pa, pb) / 5 - 1) * 5; if (pa + pb - both > 95) return addRule(tier, r);
    return { text: 'For two events A and B: ' + K('P(A) = ' + pa / 100) + ', ' + K('P(B) = ' + pb / 100) + ' and ' + K('P(A and B) = ' + both / 100) + '.<br>Work out ' + K('P(A or B)') + '. Give a decimal.', kind: 'number', decimal: true, answer: (pa + pb - both) / 100,
      steps: ['Adding P(A) and P(B) counts the overlap twice, so subtract it once: ' + K('P(A or B) = P(A) + P(B) − P(A and B)'), K(pa / 100 + ' + ' + pb / 100 + ' − ' + both / 100), b((pa + pb - both) / 100)], hint: function (given) { return Math.abs(given - (pa + pb) / 100) < 1e-9 ? 'The events can happen together, so the overlap has been counted twice.' : 'Picture a Venn diagram.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Totals of 1 and sample spaces', gens: [sumToOne, twoDice] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Exclusive events and Venn diagrams', gens: [exclusive, vennProb] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Estimates and the addition rule', gens: [expectedFromData, addRule] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
