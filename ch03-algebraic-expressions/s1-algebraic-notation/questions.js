/* Question generators for 3.1 Algebraic notation. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }

  /* ---------- fluency ---------- */
  function phrase(tier, r) {
    var n = r.pick(['n', 'x', 'y', 'p']), k = r.int(2, 9), m = r.int(2, 6), N = it(n);
    var half = fr(N, 2), over = fr(N, k);
    var bank = [
      [k + ' more than ' + m + ' times ' + N, m + n + ' + ' + k, [k + n + ' + ' + m, m + '(' + n + ' + ' + k + ')', m + n + ' − ' + k], '“' + m + ' times ' + N + '” is written ' + C(m + n) + ', with no × sign. “' + k + ' more” adds ' + k + '.'],
      [k + ' less than ' + N, n + ' − ' + k, [k + ' − ' + n, k + n, n + ' + ' + k], 'Start with ' + N + ' and take ' + k + ' away. The order matters: ' + C(k + ' − ' + n) + ' would be ' + N + ' less than ' + k + '.'],
      [N + ' multiplied by itself', n + '²', ['2' + n, n + ' + 2', n + ' + ' + n], N + ' × ' + N + ' is written with an index: ' + C(n + '²') + '. It is not the same as ' + C('2' + n) + ', which means ' + N + ' + ' + N + '.'],
      [N + ' divided by ' + k, over, [fr(k, N), C(k + n), C(n + ' − ' + k)], 'Division is written as a fraction, with the number being divided on top.'],
      [m + ' times the sum of ' + N + ' and ' + k, m + '(' + n + ' + ' + k + ')', [m + n + ' + ' + k, m + ' + ' + n + ' + ' + k, m + k + n], '“The sum of ' + N + ' and ' + k + '” must be worked out first, so it goes in brackets. Then multiply by ' + m + '.'],
      ['half of ' + N + ', plus ' + k, half + ' + ' + k, [C('2' + n + ' + ' + k), fr(it(n + ' + ' + k), 2), C(n + ' + ' + 2 * k)], 'Half of ' + N + ' is ' + N + ' divided by 2. Then add ' + k + '.']
    ];
    var q = r.pick(bank);
    return mcq(r, 'Which expression means “' + q[0] + '”?', q[1], q[2], ['Translate the words a piece at a time.', q[3], 'The expression is ' + b(opt(q[1])) + '.'], 'Think about what is done to ' + N + ' first.');
  }

  function substitute(tier, r) {
    var H = tier === 'H', a = r.int(2, 6), c = r.int(1, 12), n = H && r.bool() ? -r.int(2, 6) : r.int(2, 8), type = r.pick(['lin', 'linm', 'sq', 'asq']), text, ans, steps, wrong = null, N = n < 0 ? '(' + f(n) + ')' : String(n);
    if (type === 'lin') { text = a + 'n + ' + c; ans = a * n + c; steps = [C(a + 'n') + ' means ' + a + ' × ' + it('n') + '. Replace ' + it('n') + ' with ' + f(n) + ': ' + C(a + ' × ' + N + ' + ' + c), 'Multiply first: ' + C(f(a * n) + ' + ' + c + ' = ' + b(f(ans)))]; wrong = [Number(String(a) + Math.abs(n)) + c, a + 'n means ' + a + ' times n, not the digits ' + a + ' and ' + Math.abs(n) + ' written side by side.']; }
    else if (type === 'linm') { c = r.int(20, 40); text = c + ' − ' + a + 'n'; ans = c - a * n; steps = ['Replace ' + it('n') + ' with ' + f(n) + ': ' + C(c + ' − ' + a + ' × ' + N), 'Multiply before subtracting: ' + C(a + ' × ' + N + ' = ' + f(a * n)) + ', then ' + C(c + ' − ' + (a * n < 0 ? '(' + f(a * n) + ')' : a * n) + ' = ' + b(f(ans)))]; wrong = [(c - a) * n, 'Do the multiplication before the subtraction.']; }
    else if (type === 'sq') { text = 'n² + ' + c; ans = n * n + c; steps = ['Replace ' + it('n') + ' with ' + f(n) + ': ' + C(N + '² + ' + c), C(N + '² = ' + N + ' × ' + N + ' = ' + n * n) + ', then ' + C(n * n + ' + ' + c + ' = ' + b(ans))]; wrong = [2 * n + c, 'n² means n × n, not n × 2.']; }
    else { text = a + 'n²'; ans = a * n * n; steps = ['Replace ' + it('n') + ' with ' + f(n) + ': ' + C(a + ' × ' + N + '²'), 'Indices come before multiplication, so square first: ' + C(N + '² = ' + n * n), 'Then multiply by ' + a + ': ' + C(a + ' × ' + n * n + ' = ' + b(ans))]; wrong = [a * n * a * n, 'Only n is squared, not the ' + a + '. Square first, then multiply by ' + a + '.']; }
    return { text: 'Find the value of ' + C(text) + ' when ' + C('n = ' + f(n)), kind: 'number', answer: ans, steps: steps, hint: function (given) { return wrong && given === wrong[0] && given !== ans ? wrong[1] : null; } };
  }

  function vocab(tier, r) {
    var a = r.int(2, 6), c = r.int(2, 9), d = a * r.int(2, 5) + c;
    var items = { expression: a + 'x + ' + c, equation: a + 'x + ' + c + ' = ' + d, formula: r.pick(['A = lw', 'P = 2l + 2w', 'v = u + at']), identity: a + '(x + ' + c + ') ≡ ' + a + 'x + ' + a * c };
    var keys = tier === 'H' ? ['expression', 'equation', 'formula', 'identity'] : ['expression', 'equation', 'formula'], target = r.pick(keys);
    var extra = tier === 'H' ? [] : [a + 'x'];
    var why = { expression: 'An expression is a collection of terms with no equals sign.', equation: 'An equation has an equals sign and is true only for particular values of the letter.', formula: 'A formula is a rule connecting two or more quantities, each with its own letter.', identity: 'An identity is true for every value of the letter. It uses the symbol ≡.' };
    var wrongs = keys.filter(function (k) { return k !== target; }).map(function (k) { return items[k]; }).concat(target === 'expression' ? [] : extra);
    if (wrongs.length < 3) wrongs.push(c + ' = ' + c);
    return mcq(r, 'Which of these is ' + (target === 'formula' ? 'a ' : 'an ') + b(target) + '?', items[target], wrongs, [why[target], 'Check each option against that description.', 'The ' + target + ' is ' + b(C(items[target])) + '.'], why[target]);
  }

  /* ---------- reasoning ---------- */
  function squareClaim(tier, r) {
    var a = r.int(2, 5), n = r.int(2, tier === 'H' ? 7 : 5), name = r.pick(Q.NAMES), ans = a * n * n;
    return { text: name + ' works out the value of ' + C(a + 'n²') + ' when ' + C('n = ' + n) + ' and gets ' + a * n * a * n + '.<br>' + name + ' is wrong. What is the correct value?', kind: 'number', answer: ans,
      steps: [name + ' multiplied ' + a + ' by ' + n + ' first and then squared. But in ' + C(a + 'n²') + ' only the ' + it('n') + ' is squared.', 'Square first: ' + C(n + '² = ' + n * n), 'Then multiply by ' + a + ': ' + C(a + ' × ' + n * n + ' = ' + b(ans))],
      hint: function (given) { return given === a * n * a * n ? 'That is ' + name + '’s answer. Which part does the index belong to?' : given === a * n * 2 ? 'n² means n × n.' : null; } };
  }

  function sameAs(tier, r) {
    var n = r.pick(['n', 'a', 'x', 't']), k = r.int(3, 6), N = it(n);
    var bank = [
      [n + ' + ' + n + ' + ' + n, '3' + n, [n + '³', n + ' + 3', '3 + ' + n + '²'], 'Three lots of ' + N + ' added together is 3 × ' + N + ', written ' + C('3' + n) + '.'],
      [n + ' × ' + n, n + '²', ['2' + n, n + ' + ' + n, n + ' + 2'], N + ' multiplied by itself is ' + C(n + '²') + '. Adding ' + N + ' to itself would be ' + C('2' + n) + '.'],
      [n + ' × ' + n + ' × ' + n, n + '³', ['3' + n, n + ' + 3', '3' + n + '²'], 'Three ' + N + 's multiplied together is ' + C(n + '³') + '.'],
      [k + ' × ' + n + ' + ' + n, (k + 1) + n, [k + n + '²', k + ' + 2' + n, k + n], k + ' lots of ' + N + ' and one more lot of ' + N + ' makes ' + (k + 1) + ' lots: ' + C((k + 1) + n) + '.'],
      ['2 × ' + n + ' × ' + k, 2 * k + n, [(2 + k) + n, '2' + n + ' + ' + k, n + '² + ' + 2 * k], 'Multiply the numbers together and write the number first: ' + C(2 * k + n) + '.']
    ];
    var q = r.pick(bank);
    return mcq(r, 'Which expression is always equal to ' + C(q[0]) + '?', q[1], q[2], [q[3], 'Test with a number to be sure. If ' + N + ' = 2, the original and the answer must give the same value.', 'The answer is ' + b(C(q[1])) + '.'], 'Try a number in place of ' + N + ' and compare values.');
  }

  function greatest(tier, r) {
    if (tier === 'H') {
      var a = r.int(2, 6), c = r.int(2, 9);
      return mcq(r, 'Which statement is true for ' + b('every') + ' value of ' + it('x') + '?', a + '(x + ' + c + ') = ' + a + 'x + ' + a * c, [a + 'x + ' + c + ' = ' + (a * 2 + c), 'x² = ' + a + 'x', 'x + ' + c + ' = ' + c + 'x'],
        ['A statement that is true for every value is an identity. Test each one with two different values, such as ' + it('x') + ' = 1 and ' + it('x') + ' = 2.', 'The others are equations: they work only for particular values. For example ' + C(a + 'x + ' + c + ' = ' + (a * 2 + c)) + ' is true only when ' + it('x') + ' = 2.', C(a + '(x + ' + c + ') = ' + a + 'x + ' + a * c) + ' is true for every value, because multiplying out the bracket gives exactly the right-hand side. It is ' + b('the identity') + '.'], 'Try x = 1 and x = 2 in each one.');
    }
    var n, opts, vals, tries = 0;
    do { n = r.int(2, 9); opts = [['2n', 2 * n], ['n²', n * n], ['n + ' + 10, n + 10], [(20) + ' − n', 20 - n]]; vals = opts.map(function (o) { return o[1]; }); } while (vals.filter(function (v) { return v === Math.max.apply(null, vals); }).length > 1 && tries++ < 50);
    var best = opts[vals.indexOf(Math.max.apply(null, vals))];
    return mcq(r, 'When ' + C('n = ' + n) + ', which expression has the greatest value?', best[0], opts.filter(function (o) { return o !== best; }).map(function (o) { return o[0]; }),
      opts.map(function (o) { return C(o[0]) + ' = ' + o[1]; }).concat(['The greatest is ' + b(C(best[0])) + ' with a value of ' + best[1] + '.']), 'Substitute ' + n + ' into each expression.');
  }

  /* ---------- problem solving ---------- */
  function cost(tier, r) {
    var x = r.int(2, 6), y = r.int(2, 6); if (x === y) y++;
    return mcq(r, 'A pen costs ' + it('p') + ' pence and a ruler costs ' + it('r') + ' pence.<br>Which expression gives the cost, in pence, of ' + x + ' pens and ' + y + ' rulers?', x + 'p + ' + y + 'r', [(x + y) + 'pr', x * y + 'pr', x + 'p × ' + y + 'r', (x + y) + '(p + r)'],
      [x + ' pens cost ' + x + ' × ' + it('p') + ', written ' + C(x + 'p') + '. ' + y + ' rulers cost ' + C(y + 'r') + '.', 'The total is the two costs added. They are unlike terms, so they cannot be combined.', 'The expression is ' + b(C(x + 'p + ' + y + 'r')) + '.'], 'Work out the cost of the pens and the cost of the rulers separately, then add.');
  }
  function ages(tier, r) {
    var a = r.int(2, 9), m = r.int(2, 4);
    return mcq(r, 'Tia is ' + it('x') + ' years old. Her brother is ' + a + ' years older than Tia. Her mum is ' + m + ' times as old as Tia.<br>Which expression gives the total of their three ages?', (m + 2) + 'x + ' + a, [(m + 1) + 'x + ' + a, m + 'x + ' + a, (m + 2) + 'x + ' + a * m, (m + 2) * a + 'x'],
      ['Tia: ' + C('x') + '. Brother: ' + C('x + ' + a) + '. Mum: ' + C(m + 'x') + '.', 'Add them: ' + C('x + x + ' + a + ' + ' + m + 'x'), 'Collect the ' + it('x') + ' terms: 1 + 1 + ' + m + ' = ' + (m + 2) + '. The total is ' + b(C((m + 2) + 'x + ' + a)) + '.'], 'Write an expression for each person first.');
  }
  function taxi(tier, r) {
    var fixed = r.int(2, 6), rate = r.int(2, 4), m = r.int(4, tier === 'H' ? 25 : 12), ans = fixed + rate * m;
    return { text: 'A taxi journey of ' + it('m') + ' miles costs ' + C(fixed + ' + ' + rate + 'm') + ' pounds.<br>How much does a journey of ' + m + ' miles cost?', kind: 'number', prefix: '£', answer: ans,
      steps: ['Replace ' + it('m') + ' with ' + m + ': ' + C(fixed + ' + ' + rate + ' × ' + m), 'Multiply before adding: ' + C(rate + ' × ' + m + ' = ' + rate * m), C(fixed + ' + ' + rate * m + ' = ' + ans) + ', so the journey costs ' + b('£' + ans) + '.'],
      hint: function (given) { return given === (fixed + rate) * m ? 'Multiply before adding: only the ' + rate + ' is multiplied by the number of miles.' : null; } };
  }

  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Read and write algebra', gens: [phrase, substitute, vocab] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What does the notation mean?', gens: [squareClaim, sameAs, greatest] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Turn situations into algebra', gens: [cost, ages, taxi] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
