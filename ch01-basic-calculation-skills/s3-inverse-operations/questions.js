/* Question generators for 1.3 Inverse operations.
   A "chain" is a list of operations applied to a starting number. The
   walkthrough undoes the chain in reverse order using the same numbers. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var f = Q.f, b = Q.b, calc = Q.calc, M = Q.M;

  function op(type, n) {
    switch (type) {
      case '+': return { type: type, n: n, say: 'add ' + n, undo: 'subtract ' + n, sym: '+ ' + n, isym: M + ' ' + n, fn: function (x) { return x + n; }, inv: function (x) { return x - n; } };
      case '-': return { type: type, n: n, say: 'subtract ' + n, undo: 'add ' + n, sym: M + ' ' + n, isym: '+ ' + n, fn: function (x) { return x - n; }, inv: function (x) { return x + n; } };
      case '*': return { type: type, n: n, say: 'multiply by ' + n, undo: 'divide by ' + n, sym: '× ' + n, isym: '÷ ' + n, fn: function (x) { return x * n; }, inv: function (x) { return x / n; } };
      case '/': return { type: type, n: n, say: 'divide by ' + n, undo: 'multiply by ' + n, sym: '÷ ' + n, isym: '× ' + n, fn: function (x) { return x / n; }, inv: function (x) { return x * n; } };
      default: return { type: 'sq', say: 'square it', undo: 'take the positive square root', sym: 'squared', isym: 'square root', fn: function (x) { return x * x; }, inv: function (x) { return Math.sqrt(x); } };
    }
  }
  function run(start, ops) { return ops.reduce(function (acc, o) { return acc.concat([o.fn(acc[acc.length - 1])]); }, [start]); }
  function line(x, o, toInverse) {
    if (o.type === 'sq') return toInverse ? '√' + f(x) + ' = ' + f(o.inv(x)) : f(x) + '² = ' + f(o.fn(x));
    return f(x) + ' ' + (toInverse ? o.isym : o.sym) + ' = ' + f(toInverse ? o.inv(x) : o.fn(x));
  }
  // Steps that undo a chain, last operation first.
  function undoSteps(vals, ops) {
    var steps = [], n = ops.length;
    for (var i = n - 1; i >= 0; i--) {
      steps.push((i === n - 1
        ? 'Start from the result. The last operation was “' + ops[i].say + '”, so undo it first: ' + ops[i].undo + '. '
        : 'Next, undo “' + ops[i].say + '”: ' + ops[i].undo + '. ') + calc(line(vals[i + 1], ops[i], true)));
    }
    return steps;
  }
  function forwardCheck(vals, ops) {
    return 'Check by going forwards: ' + ops.map(function (o, i) { return calc(line(vals[i], o, false)); }).join(', then ');
  }
  function sayChain(ops) {
    return ops.map(function (o, i) { return (i === 0 ? 'I ' : i === ops.length - 1 ? 'then ' : '') + (o.type === 'sq' ? 'square it' : o.say.replace(' by ', ' it by ').replace(/^(add|subtract) /, '$1 ')); }).join(', ');
  }
  function wrongOrder(result, ops) { return ops.reduce(function (acc, o) { return o.inv(acc); }, result); }

  function twoStep(tier, r) {
    var H = tier === 'H', m = r.int(2, H ? 9 : 5), k = r.int(2, H ? 20 : 10), n, ops;
    var shape = r.pick(['ma', 'ms', 'am', 'da', 'sd']);
    if (shape === 'ma') { n = r.int(2, 12); ops = [op('*', m), op('+', k)]; }
    else if (shape === 'ms') { n = r.int(Math.ceil((k + 1) / m) + 1, 14); ops = [op('*', m), op('-', k)]; }
    else if (shape === 'am') { n = r.int(2, 12); ops = [op('+', k), op('*', m)]; }
    else if (shape === 'da') { n = m * r.int(2, 9); ops = [op('/', m), op('+', k)]; }
    else { n = k + m * r.int(1, 9); ops = [op('-', k), op('/', m)]; }
    return { n: n, ops: ops };
  }

  /* ---------- fluency ---------- */

  function thinkOf(tier, r) {
    var c = twoStep(tier, r), ops = c.ops;
    if (tier === 'H' && r.bool()) ops = ops.concat([op('-', r.int(2, 9))]);
    var vals = run(c.n, ops), result = vals[vals.length - 1], wrong = wrongOrder(result, ops);
    return {
      text: 'I think of a number. ' + sayChain(ops) + '. The answer is ' + b(f(result)) + '.<br>What number did I think of?',
      kind: 'number', answer: c.n,
      steps: undoSteps(vals, ops).concat(['The number was ' + b(f(c.n)) + '. ' + forwardCheck(vals, ops)]),
      hint: function (given) {
        if (Math.abs(given - wrong) < 1e-9 && wrong !== c.n) return 'You used the right inverses but in the wrong order. Undo the last operation first.';
        if (given === ops.reduce(function (a, o) { return o.fn(a); }, result)) return 'You carried on forwards from ' + f(result) + '. Work backwards using the inverse of each operation.';
        return null;
      }
    };
  }

  function missingBox(tier, r) {
    var H = tier === 'H', type = r.pick(H ? ['+', '-', '*', '/', 'sq', 'two'] : ['+', '-', '*', '/']);
    var n, o, text, ans, steps;
    if (type === 'sq') {
      ans = r.int(4, 15);
      return {
        text: 'Find the positive number that goes in the box.<br>' + calc(Q.box + '² = ' + f(ans * ans)), kind: 'number', answer: ans,
        steps: ['The number has been squared. The inverse of squaring is taking the square root.', calc('√' + f(ans * ans) + ' = ' + ans) + ', because ' + calc(ans + ' × ' + ans + ' = ' + f(ans * ans)), 'The missing number is ' + b(String(ans)) + '.'],
        hint: function (given) { return given === ans * ans / 2 ? 'Squaring is multiplying a number by itself, not by 2. Use the square root, not halving.' : null; }
      };
    }
    if (type === 'two') {
      var k = r.int(2, 12), m = r.int(2, 9); ans = r.int(2, 15);
      var ops = [op('+', k), op('*', m)], vals = run(ans, ops);
      return {
        text: 'Find the missing number.<br>' + calc('(' + Q.box + ' + ' + k + ') × ' + m + ' = ' + f(vals[2])), kind: 'number', answer: ans,
        steps: ['Read the left side in order: the number has ' + k + ' added (brackets first), then the result is multiplied by ' + m + '.']
          .concat(undoSteps(vals, ops)).concat(['The missing number is ' + b(f(ans)) + '. ' + forwardCheck(vals, ops)]),
        hint: function (given) { return Math.abs(given - wrongOrder(vals[2], ops)) < 1e-9 ? 'The multiplication was done last, so undo it first.' : null; }
      };
    }
    n = type === '*' || type === '/' ? r.int(3, H ? 19 : 9) : r.int(15, H ? 480 : 95);
    o = op(type, n);
    ans = type === '-' ? n + r.int(5, H ? 400 : 90) : type === '/' ? n * r.int(3, H ? 25 : 12) : type === '*' ? r.int(4, H ? 36 : 14) : r.int(8, H ? 500 : 99);
    var res = o.fn(ans);
    text = Q.box + ' ' + o.sym + ' = ' + f(res);
    return {
      text: 'Find the missing number.<br>' + calc(text), kind: 'number', answer: ans,
      steps: [
        'The number has had “' + o.say + '” done to it. The inverse is “' + o.undo + '”.',
        'Apply the inverse to the result: ' + calc(line(res, o, true)),
        'The missing number is ' + b(f(ans)) + '. Check: ' + calc(line(ans, o, false))
      ],
      hint: function (given) { return given === o.fn(res) ? 'You did the same operation again. Use its inverse: ' + o.undo + '.' : null; }
    };
  }

  function checkCalc(tier, r) {
    var H = tier === 'H', type = r.pick(['+', '-', '*', '/']), x, y, z, right, wrong;
    var S = { '+': '+', '-': M, '*': '×', '/': '÷' };
    if (type === '+') { x = r.int(120, H ? 4800 : 780); y = r.int(110, H ? 3900 : 690); z = x + y; right = [z, '-', y]; wrong = [[z, '+', y], [x, '-', y], [y, '-', z]]; }
    else if (type === '-') { y = r.int(110, H ? 2900 : 480); z = r.int(105, H ? 2700 : 460); x = y + z; right = [z, '+', y]; wrong = [[z, '-', y], [x, '+', y], [z, '*', y]]; }
    else if (type === '*') { x = r.int(12, H ? 86 : 39); y = r.int(4, H ? 38 : 9); z = x * y; right = [z, '/', y]; wrong = [[z, '*', y], [x, '/', y], [y, '/', z]]; }
    else { y = r.int(4, H ? 38 : 9); z = r.int(12, H ? 86 : 39); x = y * z; right = [z, '*', y]; wrong = [[z, '/', y], [x, '*', y], [z, '+', y]]; }
    function sh(c) { return f(c[0]) + ' ' + S[c[1]] + ' ' + f(c[2]); }
    var inverse = { '+': 'subtraction', '-': 'addition', '*': 'division', '/': 'multiplication' }[type];
    var name = { '+': 'addition', '-': 'subtraction', '*': 'multiplication', '/': 'division' }[type];
    var opts = r.shuffle([right].concat(wrong));
    return {
      text: 'A student works out ' + calc(f(x) + ' ' + S[type] + ' ' + f(y) + ' = ' + f(z)) + '<br>Which calculation uses the inverse operation to check the answer?',
      kind: 'choice', answer: opts.indexOf(right), choices: opts.map(function (c) { return calc(sh(c)); }),
      steps: [
        'The calculation is a' + (name === 'addition' ? 'n ' : ' ') + name + '. Its inverse is ' + inverse + '.',
        'A check starts from the answer, ' + f(z) + ', and undoes the “' + S[type] + ' ' + f(y) + '”.',
        'So the check is ' + b(sh(right)) + '. It should give ' + f(x) + ', the number the student started with.'
      ],
      hint: function () { return 'Start from the answer, ' + f(z) + ', and undo what was done to get there.'; }
    };
  }

  /* ---------- reasoning ---------- */

  function whichWrong(tier, r) {
    var H = tier === 'H', S = { '+': '+', '-': M, '*': '×', '/': '÷' };
    var items = r.shuffle(['+', '-', '*', '/']).map(function (type) {
      var x, y, z;
      if (type === '+') { x = r.int(130, H ? 990 : 490); y = r.int(120, H ? 950 : 380); z = x + y; }
      else if (type === '-') { y = r.int(120, H ? 700 : 300); z = r.int(110, H ? 800 : 350); x = y + z; }
      else if (type === '*') { x = r.int(13, H ? 64 : 29); y = r.int(3, H ? 19 : 9); z = x * y; }
      else { y = r.int(3, H ? 19 : 9); z = r.int(13, H ? 64 : 29); x = y * z; }
      return { type: type, x: x, y: y, z: z, shown: z };
    });
    var bad = r.int(0, 3), it = items[bad];
    it.shown = it.z + r.pick(it.type === '*' || it.type === '+' || it.type === '-' ? [10, -10, 20] : [1, -1, 2]);
    var INV = { '+': '-', '-': '+', '*': '/', '/': '*' };
    function sh(i) { return f(i.x) + ' ' + S[i.type] + ' ' + f(i.y) + ' = ' + f(i.shown); }
    function check(i) {
      var back = i.type === '+' ? i.shown - i.y : i.type === '-' ? i.shown + i.y : i.type === '*' ? i.shown / i.y : i.shown * i.y;
      var backText = Number.isInteger(back) ? f(back) : 'not a whole number';
      return calc(sh(i)) + ': check with ' + calc(f(i.shown) + ' ' + S[INV[i.type]] + ' ' + f(i.y)) + ', which gives ' + backText + '. ' +
        (back === i.x ? 'That matches ' + f(i.x) + ', so it is correct.' : 'That does not match ' + f(i.x) + ', so it is ' + b('wrong') + '.');
    }
    return {
      text: 'One of these calculations is wrong. Use inverse operations to find it.',
      kind: 'choice', answer: bad, choices: items.map(function (i) { return calc(sh(i)); }),
      steps: items.map(check).concat(['The wrong one is ' + calc(sh(it)) + '. The correct answer is ' + b(f(it.z)) + '.']),
      hint: function () { return 'Pick one, start from its answer and apply the inverse operation. Do you get back to the first number?'; }
    };
  }

  function undoOrder(tier, r) {
    var a = op(r.pick(['+', '-']), r.int(2, 9)), m = op(r.pick(['*', '/']), r.int(2, 6));
    var ops = r.bool() ? [m, a] : [a, m];
    function inv(o) { return op({ '+': '-', '-': '+', '*': '/', '/': '*' }[o.type], o.n); }
    function sh(pair) { return pair[0].sym + ', then ' + pair[1].sym; }
    var right = [inv(ops[1]), inv(ops[0])];
    var opts = r.shuffle([right, [inv(ops[0]), inv(ops[1])], [ops[1], ops[0]], [ops[0], ops[1]]]);
    var start = ops[0].type === '/' || ops[1].type === '/' ? m.n * (a.n + r.int(2, 6)) * 1 : r.int(a.n + 2, 12);
    if (ops[0].type === '-' && ops[1].type === '/') start = a.n + m.n * r.int(2, 6);
    if (ops[0].type === '+' && ops[1].type === '/') start = m.n * r.int(3, 8) - a.n > 0 ? m.n * r.int(3, 8) + m.n * a.n - a.n : m.n * 9 - a.n;
    var vals = run(start, ops);
    if (!Number.isInteger(vals[1]) || !Number.isInteger(vals[2])) { start = m.n * a.n * 2; ops[0].type === '+' && ops[1].type === '/' && (start = m.n * (a.n + 2) - a.n); vals = run(start, ops); }
    return {
      text: 'A number machine does ' + b(sh(ops)) + '.<br>Which pair of operations undoes the machine and gets back to the starting number?',
      kind: 'choice', answer: opts.indexOf(right), choices: opts.map(function (o) { return calc(sh(o)); }),
      steps: [
        'To undo a chain, use the inverse of each operation and work in reverse order. The last thing done is the first thing undone.',
        'The machine’s last operation is “' + ops[1].sym + '”, so undo it first with “' + right[0].sym + '”. Then undo “' + ops[0].sym + '” with “' + right[1].sym + '”.',
        'Test it with ' + f(start) + ': forwards gives ' + calc(f(start) + ' → ' + f(vals[1]) + ' → ' + f(vals[2])) + '. Backwards gives ' + calc(f(vals[2]) + ' → ' + f(right[0].fn(vals[2])) + ' → ' + f(right[1].fn(right[0].fn(vals[2])))) + '.',
        'The answer is ' + b(sh(right)) + '.'
      ],
      hint: function (given) {
        var pick = opts[given];
        if (pick[0].type === inv(ops[0]).type && pick[0].n === ops[0].n && pick !== right) return 'Those are the right inverses but in the wrong order. Think of socks and shoes: the last thing on is the first thing off.';
        return 'Each operation must be replaced by its inverse, and the order must be reversed.';
      }
    };
  }

  function wrongWay(tier, r) {
    var m = r.int(2, tier === 'H' ? 8 : 5), k = m * r.int(1, 4), n = r.int(k + 2, k + 12), name = r.pick(Q.NAMES);
    var ops = [op('*', m), op('+', k)], vals = run(n, ops), result = vals[2], claim = result / m - k;
    var claimVals = run(claim, ops);
    return {
      text: 'A number is multiplied by ' + m + ', then ' + k + ' is added. The answer is ' + b(f(result)) + '.<br>' + name + ' says the starting number was ' + f(claim) + '. ' + name + ' is wrong. What was the starting number?',
      kind: 'number', answer: n,
      steps: ['Test ' + name + '’s number by going forwards: ' + calc(line(claim, ops[0], false)) + ', then ' + calc(line(claimVals[1], ops[1], false)) + '. That is not ' + f(result) + '. ' + name + ' divided first, but the addition was the last thing done.']
        .concat(undoSteps(vals, ops)).concat(['The starting number was ' + b(f(n)) + '. ' + forwardCheck(vals, ops)]),
      hint: function (given) { return given === claim ? 'That is ' + name + '’s number. Put it through the two operations: does it give ' + f(result) + '?' : null; }
    };
  }

  /* ---------- problem solving ---------- */

  function context(text, n, ops, labels, extra) {
    var vals = run(n, ops);
    var steps = ['Work out what happened to the unknown amount, in order: ' + ops.map(function (o) { return '“' + o.sym + '”'; }).join(' then ') + ', giving ' + f(vals[vals.length - 1]) + '.']
      .concat(undoSteps(vals, ops)).concat([labels.answer(b(f(n))) + ' ' + forwardCheck(vals, ops)]);
    var q = { text: text(vals[vals.length - 1]), kind: 'number', answer: n, steps: steps,
      hint: function (given) { return Math.abs(given - wrongOrder(vals[vals.length - 1], ops)) < 1e-9 && wrongOrder(vals[vals.length - 1], ops) !== n ? 'Right inverses, wrong order. Undo the last thing that happened first.' : null; } };
    Object.keys(extra || {}).forEach(function (k) { q[k] = extra[k]; });
    return q;
  }

  function notebooks(tier, r) {
    var count = r.int(3, tier === 'H' ? 12 : 7), pen = r.int(2, 6), price = r.int(2, tier === 'H' ? 14 : 5);
    return context(function (total) {
      return 'Zara buys ' + count + ' identical notebooks and one pen. The pen costs £' + pen + '. She pays £' + total + ' altogether.<br>How much does one notebook cost?';
    }, price, [op('*', count), op('+', pen)], { answer: function (a) { return 'One notebook costs £' + a + '.'; } }, { prefix: '£' });
  }

  function taxiMiles(tier, r) {
    var fixed = r.int(3, 7), per = r.int(2, 4), miles = r.int(4, tier === 'H' ? 26 : 12);
    return context(function (fare) {
      return 'A taxi charges £' + per + ' for every mile, plus a fixed charge of £' + fixed + '. A journey costs £' + fare + '.<br>How many miles was the journey?';
    }, miles, [op('*', per), op('+', fixed)], { answer: function (a) { return 'The journey was ' + a + ' miles.'; } }, { unit: 'miles' });
  }

  function third(tier, r) {
    if (tier === 'H') {
      var people = r.int(6, 24), per = r.pick([4, 6, 8, 12]), fee = r.pick([10, 20, 30]);
      return context(function (paid) {
        return 'A group books a climbing session. The cost is £' + per + ' per person plus a £' + fee + ' booking fee. A discount then halves the total, and the group pays £' + paid + '.<br>How many people are in the group?';
      }, people, [op('*', per), op('+', fee), op('/', 2)], { answer: function (a) { return 'There are ' + a + ' people in the group.'; } }, { unit: 'people' });
    }
    var given = r.int(5, 15), groups = r.int(3, 6), each = r.int(4, 9);
    return context(function (got) {
      return 'Priya has a bag of sweets. She gives ' + given + ' to her brother, then shares the rest equally between ' + groups + ' friends. Each friend gets ' + got + ' sweets.<br>How many sweets were in the bag at the start?';
    }, each * groups + given, [op('-', given), op('/', groups)], { answer: function (a) { return 'There were ' + a + ' sweets at the start.'; } }, { unit: 'sweets' });
  }

  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Undo operations accurately', gens: [missingBox, thinkOf, checkCalc] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Check, compare and find mistakes', gens: [whichWrong, undoOrder, wrongWay] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Work backwards from a result', gens: [notebooks, taxiMiles, third] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
