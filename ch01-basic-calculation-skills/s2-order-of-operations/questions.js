/* Question generators for 1.2 Order of operations.
   Every walkthrough is produced by the Bidmas engine from the same expression
   as the question, so the steps always match. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var B = node ? require('./bidmas.js') : g.Bidmas;
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var f = Q.f, b = Q.b, calc = Q.calc;

  /* ----- random expressions; level 1 = four operations, level 2 = brackets and indices ----- */
  function randomExpr(tier, r, level) {
    var H = tier === 'H';
    var a = r.int(2, H ? 30 : 15), x = r.int(2, 9), y = r.int(2, 9), k = r.int(2, H ? 12 : 6), d = r.int(2, 9);
    var s = r.int(2, H ? 9 : 5);
    var pool;
    if (level === 1) {
      pool = [
        a + ' + ' + x + ' * ' + y,
        (H ? a : x * y + r.int(1, 20)) + ' - ' + x + ' * ' + y,
        (x + k) + ' * ' + y + ' - ' + d * k + ' / ' + d,
        (a + x) + ' - ' + x + ' + ' + y,
        d * k + ' / ' + d + ' * ' + x,
        a + ' + ' + d * k + ' / ' + d,
        x + ' * ' + y + ' + ' + k + ' * ' + d
      ];
    } else if (!H) {
      pool = [
        '(' + a + ' + ' + x + ') * ' + y,
        x + ' * (' + (y + k) + ' - ' + y + ') + ' + d,
        a + ' + ' + s + '^2',
        '(' + r.int(1, 4) + ' + ' + r.int(1, 4) + ')^2',
        (s + 2) + '^2 - ' + r.int(2, 3) + ' * ' + r.int(2, 4),
        d * k + ' / (' + (d - 1) + ' + 1) + ' + x
      ];
    } else {
      var half = r.pick([4, 6, 8, 10, 12]), part = r.int(1, half - 1);
      var prod = x * y;
      pool = [
        a + ' + ' + x + ' * ' + s + '^2',
        '(' + part + ' + ' + (half - part) + ')^2 / ' + r.pick([2, 4]),
        x + ' * (' + k + ' + ' + y + ' * ' + d + ') - ' + a,
        '(' + (s + k) + ' - ' + k + ')^2 - ' + x + ' * ' + y,
        (prod + a) + ' - (' + (prod + k) + ' - ' + x + ' * ' + y + ')',
        s + '^2 + ' + d * k + ' / ' + d + ' - ' + x,
        '(' + a + ' - ' + x + ' * ' + r.int(1, 3) + ')^2'
      ];
    }
    return r.pick(pool);
  }

  function stepsFor(tokens) {
    var sol = B.solve(tokens);
    var steps = sol.steps.map(function (s) {
      return s.why + ': ' + calc(s.line) + (s.after === f(sol.value) || s.after === B.fnum(sol.value) ? '' : '<span class="why">The calculation is now ' + calc(s.after) + '</span>');
    });
    steps.push(calc(B.show(tokens) + ' = ' + b(f(sol.value))));
    return { value: sol.value, steps: steps };
  }

  function evalQuestion(level) {
    return function (tier, r) {
      var tokens = B.parse(randomExpr(tier, r, level));
      var sol = stepsFor(tokens), ltr = B.leftToRight(tokens);
      return {
        text: 'Work out ' + calc(B.show(tokens)), kind: 'number', answer: sol.value, steps: sol.steps,
        hint: function (given) {
          if (given === ltr && ltr !== sol.value) return 'You worked straight from left to right. Check for brackets, then indices, then × and ÷, before any + or ' + Q.M + '.';
          return null;
        }
      };
    };
  }
  var fourOps = evalQuestion(1), bracketsIndices = evalQuestion(2);
  function mixed(tier, r) { return (r.bool() ? fourOps : bracketsIndices)(tier, r); }

  /* ----- reasoning ----- */
  function mistake(tier, r) {
    var H = tier === 'H', name = r.pick(Q.NAMES);
    var x = r.int(2, 9), y = r.int(2, 9), a = r.int(x + 1, H ? 40 : 20), type = r.pick(['add', 'sub', 'lr']);
    var expr, claim, first;
    if (type === 'add') { expr = a + ' + ' + x + ' * ' + y; claim = (a + x) * y; first = 'added ' + a + ' + ' + x + ' first'; }
    else if (type === 'sub') { expr = a + ' - ' + x + ' * ' + y; claim = (a - x) * y; first = 'subtracted ' + a + ' ' + Q.M + ' ' + x + ' first'; }
    else { if (x === y) y = x + 1; a = x + y + r.int(2, 20); expr = a + ' - ' + x + ' + ' + y; claim = a - (x + y); first = 'added ' + x + ' + ' + y + ' first, because A comes before S in BIDMAS'; }
    var tokens = B.parse(expr), sol = stepsFor(tokens);
    return {
      text: name + ' writes ' + calc(B.show(tokens) + ' = ' + f(claim)) + '<br>' + name + ' has made a mistake. What is the correct answer?',
      kind: 'number', answer: sol.value,
      steps: [name + ' ' + first + '. ' + (type === 'lr'
        ? 'Addition and subtraction have equal priority, so they are done from left to right.'
        : 'Multiplication has to be done before addition or subtraction.')].concat(sol.steps),
      hint: function (given) { return given === claim ? 'That is ' + name + '’s answer. Which operation should be done first?' : null; }
    };
  }

  function brackets(tier, r) {
    var a, x, c, d, opts, vals, tries = 0;
    do {
      a = r.int(2, 9); x = r.int(2, 6); c = r.int(4, 9); d = r.int(1, c - 2);
      opts = [
        '(' + a + ' + ' + x + ') * ' + c + ' - ' + d,
        a + ' + ' + x + ' * (' + c + ' - ' + d + ')',
        '(' + a + ' + ' + x + ') * (' + c + ' - ' + d + ')',
        a + ' + ' + x + ' * ' + c + ' - ' + d
      ];
      vals = opts.map(function (o) { return B.solve(B.parse(o)).value; });
    } while (new Set(vals).size < 4 && tries++ < 50);
    var order = r.shuffle([0, 1, 2, 3]);
    var target = tier === 'H' ? r.int(0, 3) : r.int(0, 2);
    return {
      text: 'Which calculation has the answer ' + b(f(vals[target])) + '?',
      kind: 'choice', answer: order.indexOf(target),
      choices: order.map(function (i) { return calc(B.show(B.parse(opts[i]))); }),
      steps: order.map(function (i) {
        var sol = B.solve(B.parse(opts[i]));
        return calc(B.show(B.parse(opts[i]))) + ': ' + sol.steps.map(function (s) { return s.line; }).join(', then ') + '. Answer ' + f(vals[i]) + '.';
      }).concat(['Only ' + calc(B.show(B.parse(opts[target]))) + ' gives ' + b(f(vals[target])) + '.']),
      hint: function () { return 'Brackets change which part is done first. Work each one out in full.'; }
    };
  }

  function missingOp(tier, r) {
    var ops = ['+', '-', '*', '/'], sym = ['+', Q.M, '×', '÷'];
    var a, x, y, vals, right, tries = 0;
    do {
      x = r.int(2, 6); y = r.int(2, 6); a = x * r.int(2, tier === 'H' ? 9 : 5);
      vals = ops.map(function (o) { return o === '+' ? a + x * y : o === '-' ? a - x * y : o === '*' ? a * x * y : a / x * y; });
      right = r.int(0, 3);
    } while (new Set(vals).size < 4 && tries++ < 50);
    return {
      text: 'Which symbol goes in the box to make this correct?<br>' + calc(a + ' ' + Q.box + ' ' + x + ' × ' + y + ' = ' + f(vals[right])),
      kind: 'choice', answer: right,
      choices: sym.map(function (s) { return calc(s); }),
      steps: ops.map(function (o, i) {
        var sol = B.solve(B.parse(a + ' ' + o + ' ' + x + ' * ' + y));
        return 'Try ' + sym[i] + ': ' + sol.steps.map(function (s) { return s.line; }).join(', then ') + '. Answer ' + f(vals[i]) + '.';
      }).concat(['The symbol is ' + b(sym[right]) + ', because ' + calc(a + ' ' + sym[right] + ' ' + x + ' × ' + y + ' = ' + f(vals[right]))]),
      hint: function () { return 'Remember the × is done before a + or ' + Q.M + ', but × and ÷ are done from left to right.'; }
    };
  }

  /* ----- problem solving: write one calculation, then use the correct order ----- */
  function wordProblem(text, intro, expr, extra) {
    var tokens = B.parse(expr), sol = stepsFor(tokens);
    var q = { text: text, kind: 'number', answer: sol.value, steps: [intro + ' ' + calc(B.show(tokens))].concat(sol.steps) };
    Object.keys(extra || {}).forEach(function (k) { q[k] = extra[k]; });
    return q;
  }

  function tickets(tier, r) {
    var n1 = r.int(2, 4), n2 = r.int(2, 5), p1 = r.int(8, tier === 'H' ? 24 : 12), p2 = r.int(4, p1 - 2), v = r.int(3, 9);
    return wordProblem(
      'A cinema charges £' + p1 + ' for an adult and £' + p2 + ' for a child.<br>A family buys ' + n1 + ' adult tickets and ' + n2 + ' child tickets, then uses a voucher for £' + v + ' off the total.<br>How much do they pay?',
      'Write the whole problem as one calculation:', n1 + ' * ' + p1 + ' + ' + n2 + ' * ' + p2 + ' - ' + v,
      { prefix: '£', hint: function (given) { return given === (n1 + n2) * (p1 + p2) - v ? 'Adult and child tickets have different prices. Work out each cost separately.' : null; } });
  }

  function taxi(tier, r) {
    var per = r.int(2, 4), miles = r.int(3, tier === 'H' ? 18 : 9), people = r.pick([2, 4]);
    var fixed = r.int(1, 6) * people - (per * miles) % people; if (fixed <= 0) fixed += people;
    return wordProblem(
      'A taxi charges a fixed £' + fixed + ' plus £' + per + ' for every mile.<br>' + (people === 2 ? 'Two' : 'Four') + ' friends share the cost of a journey of ' + miles + ' miles equally.<br>How much does each friend pay?',
      'The fixed charge and the mileage charge are added before sharing, so the sum needs brackets:', '(' + fixed + ' + ' + per + ' * ' + miles + ') / ' + people,
      { prefix: '£', hint: function (given) { return given === fixed + per * miles ? 'That is the whole fare. It is shared between ' + people + ' friends.' : null; } });
  }

  function third(tier, r) {
    if (tier === 'H') {
      var side = r.int(3, 9), price = r.int(6, 15), del = r.int(12, 40);
      return wordProblem(
        'A square patio has sides of ' + side + ' m. Paving costs £' + price + ' per square metre, and delivery costs £' + del + '.<br>What is the total cost?',
        'Area of a square is side squared. Cost is area × price, plus delivery:', side + '^2 * ' + price + ' + ' + del,
        { prefix: '£', hint: function (given) { return given === side * 2 * price + del ? side + '² means ' + side + ' × ' + side + ', not ' + side + ' × 2.' : null; } });
    }
    var groups = r.int(3, 6), boxes = r.int(3, 8);
    var per = r.int(8, 15), taken = (boxes * per) % groups + groups * r.int(0, 1);
    if (taken === 0) taken = groups;
    return wordProblem(
      'A teacher has ' + boxes + ' boxes of pens with ' + per + ' pens in each box.<br>She keeps ' + taken + ' pens for herself and shares the rest equally between ' + groups + ' tables.<br>How many pens does each table get?',
      'Find the total, take away the pens she keeps, then share. The subtraction must happen before the division, so it needs brackets:', '(' + boxes + ' * ' + per + ' - ' + taken + ') / ' + groups,
      { hint: function (given) { return given === boxes * per - taken ? 'That is how many pens are shared out. How many does each table get?' : null; } });
  }

  g.randomExpr = randomExpr;
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Use the correct order', gens: [fourOps, bracketsIndices, mixed] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Spot mistakes and place brackets', gens: [mistake, brackets, missingOp] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Write the calculation yourself', gens: [tickets, taxi, third] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
