/* Question generators for 4.4 Special sequences. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  function show(list) { return Q.calc(list.map(f).join(', ') + ', ...'); }
  function fib(a, c, k) { var out = [a, c]; while (out.length < k) out.push(out[out.length - 1] + out[out.length - 2]); return out; }
  /* ---------- fluency ---------- */
  function identify(tier, r) {
    var a = r.int(2, 5), k = r.int(2, 3), d = r.int(3, 7);
    var types = { 'square numbers': [1, 4, 9, 16, 25], 'cube numbers': [1, 8, 27, 64, 125], 'triangular numbers': [1, 3, 6, 10, 15], 'a Fibonacci-type sequence': fib(a, a + r.int(1, 3), 5), 'a geometric sequence': [a, a * k, a * k * k, a * k * k * k, a * k * k * k * k], 'an arithmetic sequence': [a, a + d, a + 2 * d, a + 3 * d, a + 4 * d] };
    var why = { 'square numbers': '1 × 1, 2 × 2, 3 × 3, 4 × 4, 5 × 5', 'cube numbers': '1³, 2³, 3³, 4³, 5³', 'triangular numbers': 'the differences go up by one each time: 2, 3, 4, 5', 'a Fibonacci-type sequence': 'each term is the sum of the two before it', 'a geometric sequence': 'each term is the one before multiplied by ' + k, 'an arithmetic sequence': 'the same amount, ' + d + ', is added each time' };
    var names = Object.keys(types), target = r.pick(names);
    return mcq(r, 'What type of sequence is this?<br>' + show(types[target]), '§' + target.replace(/^an? /, '').replace(/^./, function (m) { return m.toUpperCase(); }), r.shuffle(names.filter(function (n) { return n !== target; })).slice(0, 3).map(function (n) { return '§' + n.replace(/^an? /, '').replace(/^./, function (m) { return m.toUpperCase(); }); }),
      ['Look at how the terms are made. Check differences first, then ratios, then sums of pairs.', 'Here, ' + why[target] + '.', 'The sequence is ' + b(target) + '.'], 'Try differences between terms, then see if each term is a multiple of the one before.');
  }
  function fibNext(tier, r) {
    var list = fib(r.int(1, 5), r.int(1, 6), tier === 'H' ? 7 : 6), n = list.length;
    return { text: 'In this sequence each term is the sum of the two terms before it.<br>' + show(list.slice(0, 5)) + '<br>What is the ' + (tier === 'H' ? '7th' : 'next') + ' term?', kind: 'number', answer: list[n - 1],
      steps: (tier === 'H' ? ['6th term: ' + C(list[3] + ' + ' + list[4] + ' = ' + list[5])] : []).concat(['Add the last two terms: ' + C(list[n - 3] + ' + ' + list[n - 2] + ' = ' + list[n - 1]), 'The ' + (tier === 'H' ? '7th' : 'next') + ' term is ' + b(list[n - 1]) + '.']),
      hint: function (given) { return given === list[4] + (list[4] - list[3]) ? 'The differences are not constant here. Add the two previous terms.' : null; } };
  }
  function geoNext(tier, r) {
    var half = tier === 'H' && r.bool(), k = r.int(2, 4), a = half ? r.pick([64, 96, 160, 320, 480]) : r.int(1, 5), list = [a], i; for (i = 1; i < 5; i++) list.push(half ? list[i - 1] / 2 : list[i - 1] * k);
    return { text: 'What is the next term in this geometric sequence?<br>' + show(list.slice(0, 4)), kind: 'number', answer: list[4],
      steps: ['In a geometric sequence each term is the one before multiplied by the same number. Find it by dividing: ' + C(list[1] + ' ÷ ' + list[0] + ' = ' + (half ? '½' : k)), 'Check with another pair: ' + C(list[2] + ' ÷ ' + list[1] + ' = ' + (half ? '½' : k)), half ? C(list[3] + ' ÷ 2 = ' + b(list[4])) : C(list[3] + ' × ' + k + ' = ' + b(f(list[4])))],
      hint: function (given) { return given === list[3] + (list[3] - list[2]) ? 'The differences are not constant, so adding will not work. Find what each term is multiplied by.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function fibMissing(tier, r) {
    var list = fib(r.int(1, 6), r.int(2, 9), 5);
    return { text: 'In this sequence each term is the sum of the two terms before it. One term is missing.<br>' + Q.calc(list[0] + ', □, ' + list[2] + ', ' + list[3] + ', ...') + '<br>Find the missing term.', kind: 'number', answer: list[1],
      steps: ['The third term is the first plus the second: ' + C(list[0] + ' + □ = ' + list[2]), 'So the missing term is ' + C(list[2] + ' − ' + list[0] + ' = ' + list[1]), 'The missing term is ' + b(list[1]) + '. Check with the next term: ' + C(list[1] + ' + ' + list[2] + ' = ' + list[3])], hint: function (given) { return given === (list[0] + list[2]) / 2 ? 'This is not an arithmetic sequence, so the missing term is not halfway between.' : null; } };
  }
  function quad(tier, r) {
    if (tier === 'H') {
      var c = r.nz(-6, 9), a = r.pick([1, 1, 2]), list = [1, 2, 3, 4, 5].map(function (n) { return a * n * n + c; }), right = E([[a, 'n²'], [c, '']]);
      return mcq(r, 'What is the ' + it('n') + 'th term of this sequence?<br>' + show(list), right, [E([[a, 'n²'], [-c, '']]), E([[list[1] - list[0], 'n'], [list[0] - (list[1] - list[0]), '']]), E([[a + 1, 'n²'], [c, '']]), E([[2 * a, 'n'], [c, '']]), E([[a, 'n²'], [c + 1, '']])],
        ['First differences: ' + [1, 2, 3, 4].map(function (i) { return list[i] - list[i - 1]; }).join(', ') + '. They are not constant, so the sequence is not linear. Second differences are all ' + 2 * a + ', so it is quadratic, and the ' + it('n') + '² term is ' + Q.calc(E([[a, 'n²']])) + ' (half the second difference).', 'Compare with ' + Q.calc(E([[a, 'n²']])) + ': ' + [1, 2, 3, 4, 5].map(function (n) { return a * n * n; }).join(', ') + '. Each term of the sequence is ' + Math.abs(c) + (c > 0 ? ' more' : ' less') + '.', it('n') + 'th term: ' + b(Q.calc(right))], 'Look at the second differences, then compare the sequence with n².');
    }
    var N = r.int(5, 14) * 10, k = Math.floor(Math.sqrt(N)) + 1;
    return { text: 'The square numbers are 1, 4, 9, 16, ...<br>What is the first square number greater than ' + N + '?', kind: 'number', answer: k * k,
      steps: ['Find square numbers near ' + N + ': ' + C((k - 1) + '² = ' + (k - 1) * (k - 1)) + ' and ' + C(k + '² = ' + k * k) + '.', (k - 1) * (k - 1) + ' is not greater than ' + N + ', but ' + k * k + ' is.', 'The first square number greater than ' + N + ' is ' + b(k * k) + '.'], hint: function (given) { return given === k ? 'That is the number being squared. Give the square number itself.' : null; } };
  }
  function ratio(tier, r) {
    var k = r.int(2, 5), a = r.int(2, 6), list = [a, a * k, a * k * k, a * k * k * k];
    return { text: 'A geometric sequence starts ' + show(list.slice(0, 3)) + '<br>What number is each term multiplied by to get the next?', kind: 'number', answer: k,
      steps: ['Divide any term by the one before it: ' + C(list[1] + ' ÷ ' + list[0] + ' = ' + k), 'Check: ' + C(list[2] + ' ÷ ' + list[1] + ' = ' + k), 'Each term is multiplied by ' + b(k) + '. This number is called the common ratio.'], hint: function (given) { return given === list[1] - list[0] ? 'That is the first difference. In a geometric sequence the terms are multiplied, not added to.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function doubling(tier, r) {
    var a = r.int(2, 9) * (tier === 'H' ? 50 : 10), h = r.int(3, tier === 'H' ? 7 : 5), list = [a], i; for (i = 1; i <= h; i++) list.push(list[i - 1] * 2);
    return { text: 'A dish holds ' + a + ' bacteria. The number doubles every hour.<br>How many bacteria are there after ' + h + ' hours?', kind: 'number', answer: list[h],
      steps: ['Doubling each hour makes a geometric sequence. Start: ' + a + '.', list.slice(1).map(function (v, i) { return 'after ' + (i + 1) + ' h: ' + f(v); }).join('; ') + '.', 'After ' + h + ' hours there are ' + b(f(list[h])) + ' bacteria.'], hint: function (given) { return given === a * 2 * h ? 'Doubling ' + h + ' times is not the same as multiplying by ' + 2 * h + '. Double, then double the result, and so on.' : null; } };
  }
  function handshakes(tier, r) {
    var n = r.int(5, tier === 'H' ? 12 : 8), list = [], i; for (i = 2; i <= n; i++) list.push(i * (i - 1) / 2);
    return { text: n + ' people meet. Each person shakes hands once with every other person.<br>How many handshakes are there altogether?', kind: 'number', answer: n * (n - 1) / 2,
      steps: ['Build it up from small groups. 2 people: 1 handshake. A 3rd person shakes 2 hands: 3 in total. A 4th shakes 3 hands: 6 in total.', 'Each new person adds one more handshake than the last person did, so the totals are the triangular numbers: ' + list.join(', ') + '.', 'For ' + n + ' people there are ' + b(n * (n - 1) / 2) + ' handshakes.'], hint: function (given) { return given === n * (n - 1) ? 'That counts every handshake twice: A with B is the same handshake as B with A.' : given === n * n ? 'Nobody shakes their own hand.' : null; } };
  }
  function fibTerm(tier, r) {
    var a = r.int(1, 5), c = r.int(1, 6), k = tier === 'H' ? 8 : 6, list = fib(a, c, k);
    return { text: 'A sequence starts with ' + a + ' and ' + c + '. Every term after that is the sum of the two terms before it.<br>What is the ' + k + 'th term?', kind: 'number', answer: list[k - 1],
      steps: ['Build the sequence one term at a time, adding the last two terms.', C(list.join(', ')), 'The ' + k + 'th term is ' + b(list[k - 1]) + '.'], hint: function (given) { return list.indexOf(given) !== -1 ? 'That is in the sequence, but count again: ' + a + ' is the 1st term and ' + c + ' is the 2nd.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Recognise and continue special sequences', gens: [identify, fibNext, geoNext] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'How is the sequence built?', gens: [fibMissing, quad, ratio] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Special sequences in context', gens: [doubling, handshakes, fibTerm] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
