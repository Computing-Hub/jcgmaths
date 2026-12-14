/* Question generators for 4.2 Finding the nth term. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  function nth(d, c) { return E([[d, 'n'], [c, '']]); }
  function seq(d, c, k) { var out = []; for (var i = 1; i <= k; i++) out.push(d * i + c); return out; }
  function show(list) { return Q.calc(list.map(f).join(', ') + ', ...'); }
  function lin(tier, r) { var d = r.nz(tier === 'H' ? -7 : 2, 9), c = r.nz(-9, 12); if (d === 1) d = 3; return { d: d, c: c }; }
  /* ---------- fluency ---------- */
  function term(tier, r) {
    var s = lin(tier, r), k = r.int(5, tier === 'H' ? 50 : 20), sq = tier === 'H' && r.int(1, 3) === 1, c2 = r.nz(-9, 9), ans = sq ? k * k + c2 : s.d * k + s.c;
    return { text: 'The ' + it('n') + 'th term of a sequence is ' + Q.calc(sq ? E([[1, 'n²'], [c2, '']]) : nth(s.d, s.c)) + '.<br>What is the ' + k + 'th term?', kind: 'number', answer: ans,
      steps: [it('n') + ' is the position in the sequence. For the ' + k + 'th term, substitute ' + it('n') + ' = ' + k + '.', sq ? C(k + '² ' + (c2 < 0 ? '− ' : '+ ') + Math.abs(c2) + ' = ' + k * k + (c2 < 0 ? ' − ' : ' + ') + Math.abs(c2)) : C(f(s.d) + ' × ' + k + (s.c < 0 ? ' − ' : ' + ') + Math.abs(s.c) + ' = ' + f(s.d * k) + (s.c < 0 ? ' − ' : ' + ') + Math.abs(s.c)), 'The ' + k + 'th term is ' + b(f(ans)) + '.'],
      hint: function (given) { return sq && given === 2 * k + c2 ? 'n² means n × n.' : null; } };
  }
  function findNth(tier, r) {
    var s = lin(tier, r), list = seq(s.d, s.c, 4), right = nth(s.d, s.c);
    return mcq(r, 'What is the ' + it('n') + 'th term of this sequence?<br>' + show(list), right, [nth(1, s.d), nth(s.d, 0), nth(s.d, list[0]), nth(list[0], s.d), nth(s.d, -s.c)],
      ['The terms change by ' + f(s.d) + ' each time, so the rule starts with ' + Q.calc(nth(s.d, 0)) + '.', 'Compare with the multiples of ' + f(s.d) + ': ' + seq(s.d, 0, 4).map(f).join(', ') + '. Each term of the sequence is ' + Math.abs(s.c) + (s.c > 0 ? ' more' : ' less') + '.', it('n') + 'th term: ' + b(Q.calc(right)) + '. Check with ' + it('n') + ' = 1: ' + C(f(s.d) + ' × 1 ' + (s.c < 0 ? '− ' : '+ ') + Math.abs(s.c) + ' = ' + f(list[0]))], 'The common difference is the number in front of n. Then compare with that times table.');
  }
  function listFrom(tier, r) {
    var s = lin(tier, r), right = show(seq(s.d, s.c, 4));
    return mcq(r, 'Which sequence has the ' + it('n') + 'th term ' + Q.calc(nth(s.d, s.c)) + '?', right, [show(seq(s.d, 0, 4)), show(seq(s.c, s.d, 4)), show(seq(s.d, s.c + s.d, 4)), show(seq(s.d + 1, s.c, 4))],
      ['Substitute ' + it('n') + ' = 1, 2, 3 and 4 into ' + Q.calc(nth(s.d, s.c)) + '.', seq(s.d, s.c, 4).map(function (v, i) { return it('n') + ' = ' + (i + 1) + ' gives ' + f(v); }).join('; ') + '.', 'The sequence is ' + b(right) + '.'], 'The first term comes from n = 1, not n = 0.');
  }
  /* ---------- reasoning ---------- */
  function isTerm(tier, r) {
    var d = r.int(3, 9), c = r.nz(-(d - 1), d - 1), k = r.int(6, tier === 'H' ? 60 : 20), right = d * k + c;
    return mcq(r, 'The ' + it('n') + 'th term of a sequence is ' + Q.calc(nth(d, c)) + '.<br>Which of these numbers is a term of the sequence?', String(right), [right + 1, right - 1, right + 2 === right + d ? right + 4 : right + 2].map(String),
      ['A number is in the sequence if ' + Q.calc(nth(d, c)) + ' can equal it for a whole number ' + it('n') + '.', 'Undo the ' + (c < 0 ? '− ' : '+ ') + Math.abs(c) + ', then check for a multiple of ' + d + ': ' + C(right + (c < 0 ? ' + ' : ' − ') + Math.abs(c) + ' = ' + (right - c) + ' = ' + d + ' × ' + k), b(right) + ' is the ' + k + 'th term. The other options do not give a whole number for ' + it('n') + '.'], 'Work backwards: undo the number term, then divide by ' + d + '.');
  }
  function claim(tier, r) {
    var d = r.int(2, 7), c = r.int(1, 9), list = seq(d, c, 4), name = r.pick(Q.NAMES), right = nth(d, c);
    return mcq(r, name + ' says the ' + it('n') + 'th term of ' + show(list) + ' is ' + Q.calc(nth(1, d)) + ', “because you add ' + d + ' each time”.<br>What is the correct ' + it('n') + 'th term?', right, [nth(1, d), nth(d, 0), nth(d, list[0]), nth(c, d)],
      [name + ' has given the term-to-term rule. ' + Q.calc(nth(1, d)) + ' would give ' + [1 + d, 2 + d, 3 + d].join(', ') + ', which is the wrong sequence.', 'Adding ' + d + ' each time means the sequence is linked to the ' + d + ' times table: ' + Q.calc(nth(d, 0)) + '. Each term is ' + c + ' more than that.', 'Correct ' + it('n') + 'th term: ' + b(Q.calc(right))], 'Test the rule with n = 1 and n = 2. Does it give the first two terms?');
  }
  function position(tier, r) {
    var s = lin('F', r), k = r.int(8, tier === 'H' ? 80 : 30), V = s.d * k + s.c;
    return { text: 'The ' + it('n') + 'th term of a sequence is ' + Q.calc(nth(s.d, s.c)) + '.<br>Which term of the sequence is equal to ' + V + '? Give the value of ' + it('n') + '.', kind: 'number', answer: k,
      steps: ['Set the rule equal to ' + V + ' and undo it: ' + Q.calc(nth(s.d, s.c) + ' = ' + V), 'Undo the ' + (s.c < 0 ? '− ' : '+ ') + Math.abs(s.c) + ': ' + C(V + (s.c < 0 ? ' + ' : ' − ') + Math.abs(s.c) + ' = ' + (V - s.c)), 'Divide by ' + s.d + ': ' + C((V - s.c) + ' ÷ ' + s.d + ' = ' + k) + '. It is the ' + b(k) + 'th term.'],
      hint: function (given) { return given === s.d * V + s.c ? 'You substituted ' + V + ' for n. Here ' + V + ' is the value of the term, and n is what you need to find.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function sticks(tier, r) {
    var d = r.int(2, 5), c = r.int(1, 4), k = r.int(9, tier === 'H' ? 60 : 25), S = d * k + c;
    return { text: 'Pattern ' + it('n') + ' in a sequence of matchstick patterns uses ' + Q.calc(nth(d, c)) + ' matchsticks.<br>Which pattern number uses exactly ' + S + ' matchsticks?', kind: 'number', answer: k,
      steps: ['Work backwards from ' + S + '. Take off the ' + c + ': ' + C(S + ' − ' + c + ' = ' + (S - c)), 'Divide by ' + d + ': ' + C((S - c) + ' ÷ ' + d + ' = ' + k), 'Pattern ' + b(k) + ' uses ' + S + ' matchsticks. Check: ' + C(d + ' × ' + k + ' + ' + c + ' = ' + S)], hint: function () { return 'Use inverse operations on ' + d + 'n + ' + c + '.'; } };
  }
  function firstOver(tier, r) {
    var d = r.int(3, 9), c = r.int(1, 9), T = r.int(10, tier === 'H' ? 60 : 20) * 10, k = Math.floor((T - c) / d) + 1;
    return { text: 'The ' + it('n') + 'th term of a sequence is ' + Q.calc(nth(d, c)) + '.<br>Which term is the first to be greater than ' + T + '? Give the value of ' + it('n') + '.', kind: 'number', answer: k,
      steps: ['Find where the rule would equal ' + T + ': ' + C('(' + T + ' − ' + c + ') ÷ ' + d + ' = ' + (T - c) + ' ÷ ' + d) + ', which is ' + ((T - c) % d === 0 ? 'exactly ' + (T - c) / d : 'between ' + Math.floor((T - c) / d) + ' and ' + (Math.floor((T - c) / d) + 1)) + '.', 'Test the terms around there: ' + it('n') + ' = ' + (k - 1) + ' gives ' + (d * (k - 1) + c) + ', and ' + it('n') + ' = ' + k + ' gives ' + (d * k + c) + '.', 'The first term greater than ' + T + ' is when ' + it('n') + ' = ' + b(k) + '.'],
      hint: function (given) { return given === k - 1 ? 'That term is ' + (d * (k - 1) + c) + ', which is not greater than ' + T + '.' : null; } };
  }
  function compare(tier, r) {
    var d1 = r.int(2, 5), c1 = r.int(1, 9), d2 = d1 + r.int(1, 4), c2 = r.nz(-9, 5), k = r.pick(tier === 'H' ? [20, 30, 50] : [10, 12, 15]), v1 = d1 * k + c1, v2 = d2 * k + c2;
    return { text: 'Sequence A has ' + it('n') + 'th term ' + Q.calc(nth(d1, c1)) + '. Sequence B has ' + it('n') + 'th term ' + Q.calc(nth(d2, c2)) + '.<br>What is the difference between their ' + k + 'th terms?', kind: 'number', answer: Math.abs(v1 - v2),
      steps: ['A: ' + C(d1 + ' × ' + k + ' + ' + c1 + ' = ' + v1), 'B: ' + C(d2 + ' × ' + k + (c2 < 0 ? ' − ' : ' + ') + Math.abs(c2) + ' = ' + v2), 'Difference: ' + C(Math.max(v1, v2) + ' − ' + Math.min(v1, v2) + ' = ' + b(Math.abs(v1 - v2)))], hint: function () { return 'Substitute n = ' + k + ' into both rules.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Use and find position-to-term rules', gens: [term, findNth, listFrom] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Is it in the sequence?', gens: [isTerm, claim, position] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Use the nth term to jump ahead', gens: [sticks, firstOver, compare] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
