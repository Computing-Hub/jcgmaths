/* Question generators for 4.1 Sequences and patterns. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  function seq(a, d, k) { var out = []; for (var i = 0; i < k; i++) out.push(a + d * i); return out; }
  function show(list) { return Q.calc(list.map(f).join(', ') + ', ...'); }
  function arith(tier, r) { var d = r.nz(tier === 'H' ? -9 : -6, 9), a = d < 0 ? r.int(tier === 'H' ? 5 : 40, 60) : r.int(1, 15); return { a: a, d: d }; }
  function word(d) { return d > 0 ? 'add ' + d : 'subtract ' + (-d); }
  /* ---------- fluency ---------- */
  function nextTerm(tier, r) {
    var s = arith(tier, r), list = seq(s.a, s.d, 4), ans = s.a + 4 * s.d;
    return { text: 'What is the next term in this sequence?<br>' + show(list), kind: 'number', answer: ans,
      steps: ['Find the difference between neighbouring terms: ' + C(f(list[1]) + ' − ' + (list[0] < 0 ? '(' + f(list[0]) + ')' : list[0]) + ' = ' + f(s.d)) + '. It is the same every time.', 'The term-to-term rule is “' + word(s.d) + '”.', C(f(list[3]) + (s.d > 0 ? ' + ' : ' − ') + Math.abs(s.d) + ' = ' + b(f(ans)))],
      hint: function (given) { return given === list[3] - s.d ? 'Check the direction: is the sequence going up or down?' : null; } };
  }
  function rule(tier, r) {
    var geo = r.int(1, 3) === 1, k = r.int(2, 3), s = arith(tier, r), a = r.int(1, 5), list = geo ? [a, a * k, a * k * k, a * k * k * k] : seq(s.a, s.d, 4);
    var right = '§' + (geo ? 'Multiply by ' + k : word(s.d).replace(/^./, function (m) { return m.toUpperCase(); }));
    var wrongs = geo ? ['§Add ' + (list[1] - list[0]), '§Multiply by ' + (k + 1), '§Add ' + k, '§Divide by ' + k] : ['§' + (s.d > 0 ? 'Subtract ' + s.d : 'Add ' + (-s.d)), '§' + (s.d > 0 ? 'Add ' + (s.d + 1) : 'Subtract ' + (1 - s.d)), '§Multiply by ' + Math.abs(s.d === 1 || s.d === -1 ? 2 : s.d), '§Add ' + Math.abs(list[0])];
    return mcq(r, 'What is the term-to-term rule for this sequence?<br>' + show(list), right, wrongs,
      ['A term-to-term rule says how to get from one term to the next.', geo ? 'The differences are not equal (' + (list[1] - list[0]) + ', then ' + (list[2] - list[1]) + '), so try dividing: ' + C(list[1] + ' ÷ ' + list[0] + ' = ' + k) + ' and ' + C(list[2] + ' ÷ ' + list[1] + ' = ' + k) + '.' : 'Each term is ' + Math.abs(s.d) + (s.d > 0 ? ' more' : ' less') + ' than the one before.', 'The rule is ' + b(right.slice(1).toLowerCase()) + '.'], 'Compare each term with the one before it. The same rule must work every time.');
  }
  function missing(tier, r) {
    var s = arith(tier, r), list = seq(s.a, s.d, 5), gap = r.int(1, 3), shown = list.map(function (x, i) { return i === gap ? '□' : f(x); });
    return { text: 'Find the missing term.<br>' + Q.calc(shown.join(', ')), kind: 'number', answer: list[gap],
      steps: ['Use two neighbouring terms that are both given to find the difference: ' + f(s.d) + ' each time.', 'Apply the rule “' + word(s.d) + '” to the term before the gap: ' + C(f(list[gap - 1]) + (s.d > 0 ? ' + ' : ' − ') + Math.abs(s.d) + ' = ' + f(list[gap])), 'The missing term is ' + b(f(list[gap])) + '. Check it leads on to ' + f(list[gap + 1]) + '.'],
      hint: function () { return 'Find the step size from two terms that are next to each other.'; } };
  }
  /* ---------- reasoning ---------- */
  function member(tier, r) {
    var d = r.int(3, 9), a = r.int(1, d - 1), list = seq(a, d, 4), k = r.int(8, tier === 'H' ? 40 : 15), right = a + d * k, wrongs = [right + 1, right - 1, right + 2 === right + d ? right + 3 : right + 2];
    return mcq(r, 'Which of these numbers is in the sequence?<br>' + show(list), String(right), wrongs.map(String),
      ['The sequence goes up in ' + d + 's, starting at ' + a + '. So every term is ' + a + ' more than a multiple of ' + d + '.', 'Subtract ' + a + ' from each option and see whether the result is in the ' + d + ' times table.', C(right + ' − ' + a + ' = ' + (right - a) + ' = ' + d + ' × ' + k) + ', so ' + b(right) + ' is in the sequence.'], 'Every term is a multiple of ' + d + ', plus ' + a + '.');
  }
  function pattern(tier, r) {
    var d = r.int(2, 5), c = r.int(1, 4), n = tier === 'H' ? r.pick([20, 30, 50, 100]) : r.pick([8, 10, 12]), ans = d * n + c;
    return { text: 'A pattern is made from matchsticks. Pattern 1 uses ' + (d + c) + ', pattern 2 uses ' + (2 * d + c) + ' and pattern 3 uses ' + (3 * d + c) + '.<br>How many matchsticks does pattern ' + n + ' use?', kind: 'number', answer: ans,
      steps: ['Each pattern uses ' + d + ' more matchsticks than the one before.', 'Pattern 1 is ' + d + ' + ' + c + '. Pattern 2 is 2 × ' + d + ' + ' + c + '. So pattern number × ' + d + ', plus ' + c + '.', 'Pattern ' + n + ': ' + C(n + ' × ' + d + ' + ' + c + ' = ' + b(ans))],
      hint: function (given) { return given === d * n ? 'Multiplying by ' + d + ' is nearly right. Check it against pattern 1: 1 × ' + d + ' is not ' + (d + c) + '.' : given === (d + c) * n ? 'Pattern ' + n + ' is not ' + n + ' copies of pattern 1. Only ' + d + ' sticks are added each time.' : null; } };
  }
  function linear(tier, r) {
    var s = arith(tier, r), a = r.int(1, 4), opts = [show(seq(s.a, s.d, 4)), show([a, a * 2, a * 4, a * 8]), show([1, 4, 9, 16]), show([a, a + 1, 2 * a + 1, 3 * a + 2])];
    return mcq(r, 'Which sequence goes up or down by the same amount each time?', opts[0], opts.slice(1),
      ['Find the differences between neighbouring terms in each sequence.', 'Doubling, square numbers and “add the last two terms” all have differences that change.', 'Only ' + b(opts[0]) + ' has a constant difference (' + f(s.d) + '). A sequence like this is called arithmetic, or linear.'], 'Subtract each term from the next and compare.');
  }
  /* ---------- problem solving ---------- */
  function savings(tier, r) {
    var a = r.int(5, 40), d = r.int(3, 9), T = a + d * r.int(4, tier === 'H' ? 30 : 12) - r.int(0, d - 1), weeks = Math.ceil((T - a) / d);
    return { text: 'Mia has £' + a + '. She saves £' + d + ' every week.<br>After how many weeks will she first have at least £' + T + '?', kind: 'number', unit: 'weeks', answer: weeks,
      steps: ['She needs ' + C(T + ' − ' + a + ' = ' + (T - a)) + ' pounds more.', 'Each week adds £' + d + ': ' + C((T - a) + ' ÷ ' + d + ' = ' + ((T - a) % d === 0 ? weeks : Math.floor((T - a) / d) + ' remainder ' + (T - a) % d)), ((T - a) % d === 0 ? 'Exactly ' : 'After ' + (weeks - 1) + ' weeks she has £' + (a + d * (weeks - 1)) + ', not enough, so round up. ') + 'She needs ' + b(weeks) + ' weeks, when she has £' + (a + d * weeks) + '.'],
      hint: function (given) { return given === weeks - 1 && (T - a) % d !== 0 ? 'After ' + given + ' weeks she has £' + (a + d * given) + ', which is not yet £' + T + '.' : null; } };
  }
  function tables(tier, r) {
    var side = r.int(1, 3) * 2, ends = 2, k = r.int(6, tier === 'H' ? 25 : 12);
    if (tier === 'H') { var P = side * k + ends; return { text: 'Square tables are joined in a row. One table seats ' + (side + ends) + ' people, two tables seat ' + (2 * side + ends) + ' and three seat ' + (3 * side + ends) + '.<br>How many tables are needed to seat exactly ' + P + ' people?', kind: 'number', unit: 'tables', answer: k,
      steps: ['Each extra table adds ' + side + ' seats. The 2 end seats are always there.', 'Take off the end seats: ' + C(P + ' − ' + ends + ' = ' + (P - ends)), 'Divide by the seats per table: ' + C((P - ends) + ' ÷ ' + side + ' = ' + b(k))], hint: function () { return 'People = ' + side + ' × tables + ' + ends + '. Work backwards.'; } }; }
    return { text: 'Square tables are joined in a row. One table seats ' + (side + ends) + ' people, two tables seat ' + (2 * side + ends) + ' and three seat ' + (3 * side + ends) + '.<br>How many people can sit at ' + k + ' tables?', kind: 'number', unit: 'people', answer: side * k + ends,
      steps: ['Each extra table adds ' + side + ' seats.', 'The rule is: number of tables × ' + side + ', plus ' + ends + ' for the two ends.', C(k + ' × ' + side + ' + ' + ends + ' = ' + b(side * k + ends))], hint: function (given) { return given === (side + ends) * k ? 'Joining tables loses the seats where they touch. Only ' + side + ' seats are added per table.' : null; } };
  }
  function twoStepRule(tier, r) {
    var m = r.int(2, 3), c = r.int(1, 4), a = r.int(2, 5), list = [a], n = tier === 'H' ? 5 : 4; for (var i = 1; i < n; i++) list.push(list[i - 1] * m - c);
    return { text: 'A sequence starts with ' + a + '. The rule is “multiply by ' + m + ', then subtract ' + c + '”.<br>What is the ' + (n === 5 ? '5th' : '4th') + ' term?', kind: 'number', answer: list[n - 1],
      steps: list.slice(1).map(function (v, i) { return 'Term ' + (i + 2) + ': ' + C(list[i] + ' × ' + m + ' − ' + c + ' = ' + (i + 2 === n ? b(v) : v)); }),
      hint: function (given) { return list.indexOf(given) !== -1 ? 'That is a term of the sequence, but not the ' + (n === 5 ? '5th' : '4th') + '. The starting number is the 1st term.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Continue sequences', gens: [nextTerm, rule, missing] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Spot the structure', gens: [member, pattern, linear] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Sequences in real situations', gens: [savings, tables, twoStepRule] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
