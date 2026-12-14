/* Question generators for 2.1 Review of number properties:
   factors, multiples, primes, square, cube and triangular numbers. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var f = Q.f, b = Q.b, calc = Q.calc;

  function isSquare(n) { var r = Math.round(Math.sqrt(n)); return r * r === n; }
  function isCube(n) { var r = Math.round(Math.cbrt(n)); return r * r * r === n; }
  function isTri(n) { var k = Math.round((Math.sqrt(8 * n + 1) - 1) / 2); return k * (k + 1) / 2 === n; }
  function pairs(n) { var out = []; for (var i = 1; i * i <= n; i++) if (n % i === 0) out.push([i, n / i]); return out; }
  function pairText(n) { return pairs(n).map(function (p) { return p[0] + ' × ' + p[1]; }).join(', '); }
  function why(type, n) {
    var r;
    if (type === 'prime') {
      if (n === 1) return '1 has only one factor, so it is not prime';
      if (Q.isPrime(n)) return n + ' has exactly two factors, 1 and ' + n + ', so it is prime';
      var p = pairs(n)[1]; return n + ' = ' + p[0] + ' × ' + p[1] + ', so it has more than two factors and is not prime';
    }
    if (type === 'square') {
      r = Math.floor(Math.sqrt(n));
      return isSquare(n) ? n + ' = ' + r + ' × ' + r + ', so it is a square number' : n + ' is between ' + r + '² = ' + r * r + ' and ' + (r + 1) + '² = ' + (r + 1) * (r + 1) + ', so it is not a square number';
    }
    if (type === 'cube') {
      r = Math.floor(Math.cbrt(n) + 1e-9);
      return isCube(n) ? n + ' = ' + r + ' × ' + r + ' × ' + r + ', so it is a cube number' : n + ' is between ' + r + '³ = ' + r * r * r + ' and ' + (r + 1) + '³ = ' + Math.pow(r + 1, 3) + ', so it is not a cube number';
    }
    var k = Math.floor((Math.sqrt(8 * n + 1) - 1) / 2), list = []; for (var i = 1; i <= k; i++) list.push(i);
    return isTri(n) ? n + ' = ' + list.join(' + ') + ', so it is a triangular number' : n + ' is between the triangular numbers ' + k * (k + 1) / 2 + ' and ' + (k + 1) * (k + 2) / 2 + ', so it is not triangular';
  }
  var TEST = { prime: Q.isPrime, square: isSquare, cube: isCube, triangular: isTri };

  /* ---------- fluency ---------- */
  function countFactors(tier, r) {
    var n = r.pick(tier === 'H' ? [48, 60, 64, 72, 84, 90, 96, 100, 120, 144] : [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 45, 50]);
    var fs = Q.factors(n), sq = isSquare(n);
    return {
      text: 'How many factors does ' + b(n) + ' have?', kind: 'number', answer: fs.length,
      steps: [
        'Find the factors in pairs that multiply to make ' + n + ', starting from 1: ' + calc(pairText(n)),
        'Stop when the pairs start to repeat. ' + (sq ? Math.sqrt(n) + ' × ' + Math.sqrt(n) + ' gives the factor ' + Math.sqrt(n) + ' only once. ' : '') + 'In order, the factors are ' + fs.join(', ') + '.',
        n + ' has ' + b(fs.length) + ' factors.'
      ],
      hint: function (given) {
        if (given === fs.length - 2) return 'Remember that 1 and ' + n + ' are factors too.';
        if (sq && given === fs.length + 1) return Math.sqrt(n) + ' × ' + Math.sqrt(n) + ' gives the same factor twice. Count it once.';
        if (given === pairs(n).length) return 'That is the number of factor pairs. Each pair gives two factors.';
        return 'Work in pairs: 1 × ' + n + ', then try 2, 3, 4 and so on.';
      }
    };
  }

  function whichType(tier, r) {
    var H = tier === 'H', type = r.pick(['prime', 'square', 'cube', 'triangular']);
    var right = r.pick({ prime: H ? [53, 59, 61, 67, 71, 73, 79, 83, 89, 97] : [13, 17, 19, 23, 29, 31, 37, 41, 43, 47], square: H ? [121, 144, 169, 196, 225] : [16, 25, 36, 49, 64, 81, 100], cube: H ? [64, 125, 216, 343] : [8, 27, 64, 125], triangular: H ? [36, 45, 55, 66, 78] : [6, 10, 15, 21, 28] }[type]);
    var pool = { prime: H ? [51, 57, 63, 77, 87, 91, 93, 1] : [9, 15, 21, 27, 33, 39, 49, 1], square: H ? [120, 125, 150, 180, 200, 222] : [8, 12, 24, 27, 48, 50, 90], cube: H ? [36, 100, 121, 144, 200, 300] : [9, 16, 25, 36, 81, 100], triangular: H ? [35, 48, 56, 64, 72, 80] : [8, 12, 16, 18, 20, 25] }[type];
    var opts = r.shuffle([right].concat(r.shuffle(pool).slice(0, 3)));
    var a = type === 'triangular' ? 'a triangular number' : type === 'prime' ? 'a prime number' : 'a ' + type + ' number';
    return {
      text: 'Which of these is ' + b(a) + '?', kind: 'choice', answer: opts.indexOf(right), choices: opts.map(String),
      steps: opts.map(function (n) { return why(type, n) + '.'; }).concat(['The answer is ' + b(right) + '.']),
      hint: function () { return { prime: 'A prime number has exactly two factors: 1 and itself.', square: 'A square number is a whole number multiplied by itself.', cube: 'A cube number is a whole number used three times in a multiplication, like 2 × 2 × 2.', triangular: 'Triangular numbers come from adding 1 + 2 + 3 + 4 and so on.' }[type]; }
    };
  }

  function nth(tier, r) {
    var H = tier === 'H', type = r.pick(H ? ['sq', 'cube', 'root', 'croot', 'tri'] : ['sq', 'cube', 'root', 'tri']), n, ans, text, steps, wrong = null;
    if (type === 'sq') { n = r.int(4, H ? 15 : 12); ans = n * n; text = 'Work out ' + calc(n + '²'); steps = [n + '² means ' + n + ' × ' + n + ', not ' + n + ' × 2.', calc(n + ' × ' + n + ' = ' + b(ans))]; wrong = [n * 2, n + '² means ' + n + ' multiplied by itself, not ' + n + ' × 2.']; }
    else if (type === 'cube') { n = r.int(2, H ? 6 : 5); ans = n * n * n; text = 'Work out ' + calc(n + '³'); steps = [n + '³ means ' + n + ' × ' + n + ' × ' + n + '.', calc(n + ' × ' + n + ' = ' + n * n) + ', then ' + calc(n * n + ' × ' + n + ' = ' + b(ans))]; wrong = [n * 3, n + '³ means ' + n + ' × ' + n + ' × ' + n + ', not ' + n + ' × 3.']; }
    else if (type === 'root') { ans = r.int(4, H ? 15 : 12); n = ans * ans; text = 'Work out ' + calc('√' + n); steps = ['The square root asks: which number multiplied by itself makes ' + n + '?', calc(ans + ' × ' + ans + ' = ' + n) + ', so ' + calc('√' + n + ' = ' + b(ans))]; wrong = [n / 2, 'A square root is not the same as halving.']; }
    else if (type === 'croot') { ans = r.int(2, 6); n = ans * ans * ans; text = 'Work out ' + calc('∛' + n); steps = ['The cube root asks: which number, used three times in a multiplication, makes ' + n + '?', calc(ans + ' × ' + ans + ' × ' + ans + ' = ' + n) + ', so ' + calc('∛' + n + ' = ' + b(ans))]; }
    else { n = r.int(4, H ? 12 : 8); ans = n * (n + 1) / 2; var l = []; for (var i = 1; i <= n; i++) l.push(i); text = 'What is the ' + n + 'th triangular number?'; steps = ['Triangular numbers are made by adding the counting numbers in order: 1, 1 + 2, 1 + 2 + 3, ...', 'The ' + n + 'th one adds the first ' + n + ' counting numbers: ' + calc(l.join(' + ') + ' = ' + b(ans))]; }
    return { text: text, kind: 'number', answer: ans, steps: steps, hint: function (given) { return wrong && given === wrong[0] ? wrong[1] : null; } };
  }

  /* ---------- reasoning ---------- */
  function both(tier, r) {
    var N, m, cands, right, d1, d2, d3, tries = 0;
    do {
      N = r.pick(tier === 'H' ? [72, 84, 90, 96, 108, 120, 144] : [24, 36, 40, 48, 60, 72]); m = r.pick([3, 4, 5, 6, 8, 9]);
      cands = Q.factors(N).filter(function (x) { return x % m === 0 && x !== m && x !== N; });
      right = cands.length ? r.pick(cands) : null;
      d1 = m * r.int(2, 9);                                             // multiple of m, not a factor of N
      d2 = r.pick(Q.factors(N).filter(function (x) { return x > 1; })); // factor of N, not a multiple of m
      d3 = r.int(5, 50);                                                // neither
    } while ((!right || N % d1 === 0 || d2 % m === 0 || d3 % m === 0 || N % d3 === 0 || new Set([right, d1, d2, d3]).size < 4) && tries++ < 400);
    var opts = r.shuffle([right, d1, d2, d3]);
    return {
      text: 'Which number is a ' + b('multiple of ' + m) + ' and also a ' + b('factor of ' + N) + '?', kind: 'choice', answer: opts.indexOf(right), choices: opts.map(String),
      steps: opts.map(function (x) {
        return x + ': ' + (x % m === 0 ? x + ' = ' + m + ' × ' + x / m + ', so it is a multiple of ' + m : 'not in the ' + m + ' times table') + '; ' +
          (N % x === 0 ? N + ' ÷ ' + x + ' = ' + N / x + ', so it is a factor of ' + N : N + ' ÷ ' + x + ' is not a whole number, so it is not a factor of ' + N) + '.';
      }).concat(['Only ' + b(right) + ' passes both tests.']),
      hint: function () { return 'Test each number twice: is it in the ' + m + ' times table, and does it divide into ' + N + ' exactly?'; }
    };
  }

  function counterexample(tier, r) {
    var bank = [
      { s: 'All prime numbers are odd.', right: '2', wrong: ['3', '9', '1'], because: '2 is prime (its only factors are 1 and 2) and it is even.' },
      { s: 'Every square number is even.', right: r.pick(['9', '25', '49']), wrong: ['4', '16', '7'], because: 'It is a square number and it is odd.' },
      { s: 'The sum of two prime numbers is always even.', right: '2 + 5 = 7', wrong: ['3 + 5 = 8', '5 + 7 = 12', '4 + 5 = 9'], because: '2 and 5 are both prime and their sum, 7, is odd. (4 + 5 does not count, because 4 is not prime.)' },
      { s: 'Every multiple of 3 is odd.', right: r.pick(['6', '12', '18']), wrong: ['9', '15', '8'], because: 'It is in the 3 times table and it is even.' },
      { s: 'Every whole number has an even number of factors.', right: '16', wrong: ['12', '10', '15'], because: '16 has five factors: 1, 2, 4, 8 and 16. Square numbers have an odd number of factors because one factor pairs with itself.' },
      { s: 'The product of two prime numbers is always odd.', right: '2 × 7 = 14', wrong: ['3 × 5 = 15', '3 × 7 = 21', '2 × 4 = 8'], because: '2 and 7 are both prime and their product, 14, is even. (2 × 4 does not count, because 4 is not prime.)' }
    ];
    if (tier === 'H') bank.push({ s: 'The square of a number is always greater than the number.', right: '1', wrong: ['2', '3', '10'], because: '1² = 1, which is equal to 1, not greater.' });
    var it = r.pick(bank), opts = r.shuffle([it.right].concat(it.wrong));
    return {
      text: 'A student says: “' + it.s + '”<br>Which of these shows that the student is wrong?', kind: 'choice', answer: opts.indexOf(it.right), choices: opts.map(function (o) { return calc(o); }),
      steps: ['One example that breaks a rule is enough to show the rule is false. It is called a counterexample.', 'A counterexample must fit the first part of the statement but not the second part.', b(it.right) + ' is the counterexample. ' + it.because],
      hint: function () { return 'Look for an example that the statement is about, but where the claim fails.'; }
    };
  }

  function howManyPrimes(tier, r) {
    var H = tier === 'H';
    var primes = r.shuffle(H ? [2, 37, 41, 43, 53, 59, 61, 67] : [2, 3, 5, 7, 11, 13, 17, 19, 23]).slice(0, r.int(1, 3));
    var others = r.shuffle(H ? [1, 51, 57, 63, 77, 87, 91, 49] : [1, 9, 15, 21, 25, 27, 33, 39]).slice(0, 5 - primes.length);
    var list = r.shuffle(primes.concat(others)), has1 = list.indexOf(1) !== -1;
    return {
      text: 'How many of these numbers are prime?<br>' + calc(list.join(' &nbsp; ')), kind: 'number', answer: primes.length,
      steps: list.map(function (n) { return why('prime', n) + '.'; }).concat([b(primes.length) + (primes.length === 1 ? ' of the numbers is' : ' of the numbers are') + ' prime: ' + Q.list(primes.slice().sort(function (x, y) { return x - y; })) + '.']),
      hint: function (given) {
        if (has1 && given === primes.length + 1) return '1 is not a prime number. A prime has exactly two different factors.';
        return 'Odd does not mean prime. Check each number for a factor other than 1 and itself.';
      }
    };
  }

  /* ---------- problem solving ---------- */
  function mystery(tier, r) {
    var H = tier === 'H', props = [], lo, hi, A, B, hits, tries = 0;
    [3, 4, 5, 6, 7, 8, 9].forEach(function (m) { props.push({ say: 'a multiple of ' + m, t: function (x) { return x % m === 0; } }); });
    [36, 48, 60, 72, 90, 96, 100, 120].forEach(function (N) { props.push({ say: 'a factor of ' + N, t: function (x) { return N % x === 0; } }); });
    props.push({ say: 'a square number', t: isSquare }, { say: 'a prime number', t: Q.isPrime }, { say: 'an odd number', t: function (x) { return x % 2 === 1; } }, { say: 'an even number', t: function (x) { return x % 2 === 0; } }, { say: 'a triangular number', t: isTri });
    if (H) props.push({ say: 'a cube number', t: isCube });
    function range(t) { var out = []; for (var x = lo + 1; x < hi; x++) if (t(x)) out.push(x); return out; }
    do {
      lo = r.int(1, H ? 9 : 6) * 10; hi = lo + r.pick([10, 20, 30]); A = r.pick(props); B = r.pick(props);
      hits = range(function (x) { return A.t(x) && B.t(x); });
    } while ((A === B || hits.length !== 1 || range(A.t).length < 2 || range(A.t).length > 8 || range(B.t).length < 2) && tries++ < 2000);
    var first = range(A.t);
    return {
      text: 'A whole number is between ' + lo + ' and ' + hi + '.<br>It is ' + A.say + ' and it is also ' + B.say + '.<br>What is the number?', kind: 'number', answer: hits[0],
      steps: ['Take one condition first. The numbers between ' + lo + ' and ' + hi + ' that are ' + A.say + ': ' + first.join(', ') + '.', 'Now test each of those against the second condition, ' + B.say + '. Only ' + hits[0] + ' passes.', 'The number is ' + b(hits[0]) + '.'],
      hint: function (given) {
        if (given <= lo || given >= hi) return 'The number must be between ' + lo + ' and ' + hi + '.';
        if (A.t(given) !== B.t(given)) return given + ' fits one condition but not the other. It has to fit both.';
        return null;
      }
    };
  }

  function rectangles(tier, r) {
    var n = r.pick(tier === 'H' ? [48, 60, 72, 84, 90, 96, 100, 144] : [12, 16, 18, 20, 24, 30, 36, 40]), ps = pairs(n);
    return {
      text: 'Maya has ' + n + ' square tiles. She arranges all of them to make a rectangle.<br>How many different rectangles can she make? (A 2 by 3 rectangle and a 3 by 2 rectangle count as the same.)', kind: 'number', answer: ps.length,
      steps: ['The two side lengths must multiply to make ' + n + ', so each rectangle is a factor pair of ' + n + '.', 'List the factor pairs: ' + calc(pairText(n)), 'There are ' + b(ps.length) + ' different rectangles' + (isSquare(n) ? ' (one of them is a square, which is a special rectangle).' : '.')],
      hint: function (given) { return given === Q.factors(n).length ? 'That is the number of factors. Each rectangle uses two factors, and turning a rectangle round does not make a new one.' : null; }
    };
  }

  function prizes(tier, r) {
    var H = tier === 'H', N = H ? r.int(13, 30) * 10 : r.int(4, 12) * 10, sq = [], cu = [], i;
    for (i = 1; i * i <= N; i++) sq.push(i * i);
    for (i = 1; i * i * i <= N; i++) cu.push(i * i * i);
    if (!H) return {
      text: 'Raffle tickets are numbered from 1 to ' + N + '. Every ticket with a square number wins a prize.<br>How many tickets win a prize?', kind: 'number', answer: sq.length,
      steps: ['List the square numbers up to ' + N + ': ' + sq.join(', ') + '.', 'The next square number, ' + (sq.length + 1) + '² = ' + (sq.length + 1) * (sq.length + 1) + ', is bigger than ' + N + ', so the list stops there.', b(sq.length) + ' tickets win a prize.'],
      hint: function (given) { return given === sq.length - 1 ? '1 is a square number too: 1 × 1 = 1.' : null; }
    };
    var bothList = sq.filter(function (x) { return cu.indexOf(x) !== -1; }), ans = sq.length + cu.length - bothList.length;
    return {
      text: 'Raffle tickets are numbered from 1 to ' + N + '. A ticket wins a prize if its number is a square number or a cube number.<br>How many tickets win a prize?', kind: 'number', answer: ans,
      steps: ['Square numbers up to ' + N + ': ' + sq.join(', ') + '. That is ' + sq.length + ' tickets.', 'Cube numbers up to ' + N + ': ' + cu.join(', ') + '. That is ' + cu.length + ' tickets.', Q.list(bothList) + (bothList.length === 1 ? ' is' : ' are') + ' in both lists, so do not count ' + (bothList.length === 1 ? 'it' : 'them') + ' twice: ' + calc(sq.length + ' + ' + cu.length + ' − ' + bothList.length + ' = ' + ans), b(ans) + ' tickets win a prize.'],
      hint: function (given) { return given === sq.length + cu.length ? 'Some numbers are both square and cube, such as 1 and 64. Count each ticket once.' : null; }
    };
  }

  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Recognise and find number types', gens: [countFactors, whichType, nth] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Test statements and combine properties', gens: [both, counterexample, howManyPrimes] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Use number properties in context', gens: [mystery, rectangles, prizes] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
