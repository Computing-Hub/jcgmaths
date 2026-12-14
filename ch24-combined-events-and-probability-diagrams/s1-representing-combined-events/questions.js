/* Question generators for 24.1 Representing combined events. */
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
  function P(n, dd) { var g2 = Q.gcd(n, dd) || 1; return { n: n / g2, d: dd / g2 }; }
  function F(o) { return o.d === 1 ? String(o.n) : fr(o.n, o.d); }
  // Venn diagram with two sets: counts for A only, both, B only and neither
  function venn(la, lb, a, both, bb, neither) {
    var tx = function (x, y, s, w) { return '<text x="' + x + '" y="' + y + '" style="font:' + (w || 600) + ' 13px ui-monospace,monospace;fill:#1d2733;text-anchor:middle">' + s + '</text>'; };
    return '<svg viewBox="0 0 260 150" style="display:block;max-width:17rem;margin:.5rem auto" role="img" aria-label="A Venn diagram"><rect x="6" y="6" width="248" height="138" rx="6" style="fill:#fff;stroke:#1d2733;stroke-width:2"/><circle cx="103" cy="80" r="52" style="fill:#bfe3dd;fill-opacity:.7;stroke:#1d2733;stroke-width:2"/><circle cx="157" cy="80" r="52" style="fill:#f6cf6b;fill-opacity:.55;stroke:#1d2733;stroke-width:2"/>' + tx(70, 26, la, 700) + tx(190, 26, lb, 700) + tx(80, 85, a) + tx(130, 85, both) + tx(180, 85, bb) + tx(232, 134, neither) + '</svg>';
  }
  // two-way table: row labels, column labels, 2x2 counts
  function table(rows, cols, n) {
    var td = 'style="border:1.5px solid #1d2733;padding:.25rem .55rem;text-align:center"', th = 'style="border:1.5px solid #1d2733;padding:.25rem .55rem;background:#e6f4f1"';
    return '<table style="border-collapse:collapse;margin:.5rem auto;font-size:.95rem"><tr><th ' + th + '></th><th ' + th + '>' + cols[0] + '</th><th ' + th + '>' + cols[1] + '</th><th ' + th + '>Total</th></tr>' + [0, 1].map(function (i) { return '<tr><th ' + th + '>' + rows[i] + '</th><td ' + td + '>' + n[i][0] + '</td><td ' + td + '>' + n[i][1] + '</td><td ' + td + '>' + (n[i][0] + n[i][1]) + '</td></tr>'; }).join('') + '<tr><th ' + th + '>Total</th><td ' + td + '>' + (n[0][0] + n[1][0]) + '</td><td ' + td + '>' + (n[0][1] + n[1][1]) + '</td><td ' + td + '>' + (n[0][0] + n[0][1] + n[1][0] + n[1][1]) + '</td></tr></table>';
  }
  /* ---------- fluency ---------- */
  function outcomes(tier, r) {
    var t = r.pick([['a coin is flipped and a six-sided dice is rolled', 2, 6], ['two six-sided dice are rolled', 6, 6], ['a coin is flipped twice', 2, 2], ['a four-sided spinner is spun and a six-sided dice is rolled', 4, 6], ['a coin is flipped and a five-sided spinner is spun', 2, 5], ['a three-sided spinner is spun twice', 3, 3], ['a menu has 3 starters and 4 main courses, and a diner chooses one of each', 3, 4]]);
    return { text: 'In an experiment, ' + t[0] + '.<br>How many different outcomes are there in the sample space?', kind: 'number', answer: t[1] * t[2],
      steps: ['The first part has ' + t[1] + ' possible results and the second has ' + t[2] + '.', 'Each result of the first can be paired with every result of the second, as in a sample space grid with ' + t[1] + ' rows and ' + t[2] + ' columns.', K(t[1] + ' × ' + t[2] + ' = ' + b(t[1] * t[2])) + ' outcomes'], hint: function (given) { return given === t[1] + t[2] ? 'Each result of the first is combined with every result of the second: multiply.' : null; } };
  }
  function diceSum(tier, r) {
    var s = r.int(3, 11), n = s <= 7 ? s - 1 : 13 - s, list = []; for (var i = 1; i <= 6; i++) if (s - i >= 1 && s - i <= 6) list.push('(' + i + ', ' + (s - i) + ')');
    return { text: 'Two six-sided dice are rolled and the scores are added.<br>How many of the 36 outcomes in the sample space give a total of ' + s + '?', kind: 'number', answer: n,
      steps: ['List the pairs systematically, starting with the smallest possible score on the first dice.', list.join(', '), b(n) + ' outcomes. (1, 2) and (2, 1) count as different outcomes: the dice are separate.'], hint: function () { return 'List the pairs (first dice, second dice) that add up to ' + s + '. Order matters.'; } };
  }
  function vennRead(tier, r) {
    var a = r.int(3, 12), both = r.int(2, 9), bb = r.int(3, 12), ne = r.int(1, 8), k = r.int(0, 3), sets = r.pick([['French', 'Spanish', 'study'], ['Tea', 'Coffee', 'drink'], ['Cat', 'Dog', 'own a']]);
    var qs = ['How many people ' + sets[2] + ' ' + sets[0].toLowerCase() + '?', 'How many people ' + sets[2] + ' both?', 'How many people were asked altogether?', 'How many people ' + sets[2] + ' ' + sets[0].toLowerCase() + ' but not ' + sets[1].toLowerCase() + '?'];
    var ans = [a + both, both, a + both + bb + ne, a][k], why = ['The whole of the ' + sets[0] + ' circle: ' + K(a + ' + ' + both), 'The overlap of the two circles.', 'Add all four regions, including the number outside both circles: ' + K(a + ' + ' + both + ' + ' + bb + ' + ' + ne), 'The part of the ' + sets[0] + ' circle outside the overlap.'][k];
    return { text: 'The Venn diagram shows the results of a survey.' + venn(sets[0], sets[1], a, both, bb, ne) + qs[k], kind: 'number', answer: ans,
      steps: ['Each number belongs to one region: ' + sets[0] + ' only (' + a + '), both (' + both + '), ' + sets[1] + ' only (' + bb + ') and neither (' + ne + ').', why, b(ans)], hint: function (given) { return k === 0 && given === a ? 'The people in the overlap also ' + sets[2] + ' ' + sets[0].toLowerCase() + '.' : k === 2 && given === a + both + bb ? 'Include the people outside both circles.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function tableFill(tier, r) {
    var n = [[r.int(5, 20), r.int(5, 20)], [r.int(5, 20), r.int(5, 20)]], tot = n[0][0] + n[0][1] + n[1][0] + n[1][1];
    return { text: 'In a group of ' + tot + ' students, ' + (n[0][0] + n[0][1]) + ' are in Year 10 and the rest are in Year 11. ' + (n[0][0] + n[1][0]) + ' of the students walk to school, including ' + n[0][0] + ' from Year 10.<br>How many Year 11 students do ' + b('not') + ' walk to school?', kind: 'number', answer: n[1][1],
      steps: ['Organise the information in a two-way table and fill in the gaps:' + table(['Year 10', 'Year 11'], ['Walk', 'Do not walk'], n), 'Year 11 students: ' + K(tot + ' − ' + (n[0][0] + n[0][1]) + ' = ' + (n[1][0] + n[1][1])) + '. Year 11 walkers: ' + K((n[0][0] + n[1][0]) + ' − ' + n[0][0] + ' = ' + n[1][0]) + '.', K((n[1][0] + n[1][1]) + ' − ' + n[1][0] + ' = ' + b(n[1][1]))], hint: function () { return 'Draw a two-way table with rows for the year groups and columns for walk / do not walk.'; } };
  }
  function treeBranches(tier, r) {
    var a = r.int(2, 4), c = r.int(2, 3);
    return { text: 'A tree diagram is drawn for two events. The first event has ' + a + ' possible outcomes and the second has ' + c + '.<br>How many paths through the tree (from start to finish) are there?', kind: 'number', answer: a * c,
      steps: ['The tree starts with ' + a + ' branches.', 'From the end of each of those, ' + c + ' more branches are drawn.', K(a + ' × ' + c + ' = ' + b(a * c)) + ' paths, one for each combined outcome'], hint: function (given) { return given === a + a * c ? 'Count complete paths from the start to the far end, not individual branches.' : null; } };
  }
  function vennBuild(tier, r) {
    var both = r.int(3, 9), a = both + r.int(4, 12), bb = both + r.int(4, 12), ne = r.int(2, 9), tot = a + bb - both + ne;
    return { text: 'In a class of ' + tot + ' pupils, ' + a + ' play football, ' + bb + ' play tennis and ' + both + ' play both.<br>How many pupils play neither sport?', kind: 'number', answer: ne,
      steps: ['Fill in a Venn diagram from the middle outwards. Both: ' + both + '. Football only: ' + K(a + ' − ' + both + ' = ' + (a - both)) + '. Tennis only: ' + K(bb + ' − ' + both + ' = ' + (bb - both)) + '.', 'Pupils who play at least one sport: ' + K((a - both) + ' + ' + both + ' + ' + (bb - both) + ' = ' + (a + bb - both)), 'Neither: ' + K(tot + ' − ' + (a + bb - both) + ' = ' + b(ne))], hint: function (given) { return given === tot - a - bb ? 'The pupils who play both have been counted twice. Start with the overlap.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function products(tier, r) {
    var a = r.pick([[1, 2, 3], [2, 3, 4], [1, 3, 5], [2, 4, 6]]), c = r.pick([[1, 2], [2, 3], [1, 4], [3, 5]]), kind = r.pick(['even', 'odd']), n = 0, list = [];
    a.forEach(function (x) { c.forEach(function (y) { list.push(x * y); if ((x * y) % 2 === (kind === 'even' ? 0 : 1)) n++; }); });
    return { text: 'Spinner A has the numbers ' + a.join(', ') + '. Spinner B has the numbers ' + c.join(' and ') + '. Both are spun and the two numbers are multiplied.<br>How many of the possible outcomes give an ' + b(kind) + ' product?', kind: 'number', answer: n,
      steps: ['There are ' + K(a.length + ' × ' + c.length + ' = ' + list.length) + ' outcomes. List the products in a grid.', 'Products: ' + list.join(', ') + '.', b(n) + ' of them are ' + kind + '.'], hint: function () { return 'Draw a grid with spinner A along the top and spinner B down the side, and fill in every product.'; } };
  }
  function outfits(tier, r) {
    var a = r.int(2, 5), c = r.int(2, 4), e = r.int(2, 3), three = tier === 'H';
    return { text: 'A café meal deal lets you choose one of ' + a + ' sandwiches, one of ' + c + ' drinks' + (three ? ' and one of ' + e + ' snacks' : '') + '.<br>How many different meal deals are possible?', kind: 'number', answer: a * c * (three ? e : 1),
      steps: ['Each sandwich can go with each drink' + (three ? ', and each of those pairs with each snack' : '') + '.', K(a + ' × ' + c + (three ? ' × ' + e : '')), b(a * c * (three ? e : 1)) + ' meal deals'], hint: function () { return 'Multiply the numbers of choices.'; } };
  }
  function overlap(tier, r) {
    var a = r.int(12, 25), bb = r.int(12, 25), tot = Math.max(a, bb) + r.int(3, 9), both = a + bb - tot;
    if (both < 1) return overlap(tier, r);
    return { text: 'All ' + tot + ' members of a club play chess or draughts (or both). ' + a + ' play chess and ' + bb + ' play draughts.<br>How many play both?', kind: 'number', answer: both,
      steps: ['Adding the two groups counts the people who play both twice: ' + K(a + ' + ' + bb + ' = ' + (a + bb)), 'There are only ' + tot + ' members, so the extra is the overlap.', K((a + bb) + ' − ' + tot + ' = ' + b(both))], hint: function () { return 'Add the two numbers. How many more is that than the number of members?'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Sample spaces and Venn diagrams', gens: [outcomes, diceSum, vennRead] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Tables, trees and overlaps', gens: [tableFill, treeBranches, vennBuild] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Count the outcomes', gens: [products, outfits, overlap] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
