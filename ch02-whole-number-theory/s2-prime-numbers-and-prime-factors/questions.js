/* Question generators for 2.2 Prime numbers and prime factors. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, calc = Q.calc;
  var F_NUMS = [12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 72, 75, 80, 90];
  var H_NUMS = [84, 96, 108, 120, 126, 132, 140, 144, 150, 168, 180, 196, 200, 210, 216, 252, 300, 360];
  function pick(tier, r) { return r.pick(tier === 'H' ? H_NUMS : F_NUMS); }
  function idx(n) { return Q.indexForm(Q.primeFactors(n)); }
  // The repeated-division working: 60 = 2 × 30, 30 = 2 × 15, 15 = 3 × 5
  function ladder(n) {
    var out = [], pf = Q.primeFactors(n), cur = n;
    for (var i = 0; i < pf.length - 1; i++) { out.push(cur + ' = ' + pf[i] + ' × ' + cur / pf[i]); cur /= pf[i]; }
    return out;
  }
  function ladderSteps(n) {
    var pf = Q.primeFactors(n);
    return [
      'Split ' + n + ' into a pair of factors, then keep splitting any number that is not prime: ' + ladder(n).map(calc).join(', '),
      'Every number at the end of a branch is now prime: ' + calc(n + ' = ' + pf.join(' × '))
    ];
  }

  /* ---------- fluency ---------- */
  function indexChoice(tier, r) {
    var n = pick(tier, r), pf = Q.primeFactors(n), right = idx(n), wrong = [], k;
    // not all prime: merge the first two factors
    wrong.push(pf[0] * pf[1] + ' × ' + pf.slice(2).join(' × '));
    // not all prime: leave a composite at the end
    wrong.push(pf[0] + ' × ' + n / pf[0]);
    // prime, but the wrong value (one factor too many or too few)
    k = pf.slice(); k.push(pf[0]); k.sort(function (x, y) { return x - y; }); wrong.push(Q.indexForm(k));
    var opts = r.shuffle([right].concat(wrong));
    return {
      text: 'Which shows ' + b(n) + ' written as a product of its prime factors?', kind: 'choice', answer: opts.indexOf(right), choices: opts.map(calc),
      steps: ladderSteps(n).concat(['Collect repeated primes using index notation: ' + calc(n + ' = ' + b(right)), 'The other options either contain a number that is not prime, or do not multiply to make ' + n + '.']),
      hint: function (given) { return 'Check two things: every number in the product is prime, and the product really equals ' + n + '.'; }
    };
  }

  function evaluate(tier, r) {
    var n = pick(tier, r), pf = Q.primeFactors(n), groups = [], i = 0;
    while (i < pf.length) { var j = i; while (pf[j] === pf[i]) j++; groups.push([pf[i], j - i]); i = j; }
    var powers = groups.map(function (gp) { return Math.pow(gp[0], gp[1]); });
    var powText = groups.filter(function (gp) { return gp[1] > 1; }).map(function (gp) { return Q.indexForm(Array(gp[1]).fill(gp[0])) + ' = ' + Math.pow(gp[0], gp[1]); });
    return {
      text: 'A number written as a product of its prime factors is ' + calc(idx(n)) + '<br>What is the number?', kind: 'number', answer: n,
      steps: [powText.length ? 'Work out the powers first: ' + powText.map(calc).join(', ') : 'There are no powers, so just multiply.', 'Multiply the results: ' + calc(powers.join(' × ') + ' = ' + b(n))],
      hint: function (given) { return given === groups.reduce(function (a, gp) { return a * gp[0] * gp[1]; }, 1) ? 'A power means repeated multiplication: 2³ is 2 × 2 × 2 = 8, not 2 × 3.' : null; }
    };
  }

  function largestPrime(tier, r) {
    var n = pick(tier, r), pf = Q.primeFactors(n), ans = pf[pf.length - 1];
    return {
      text: 'What is the largest prime factor of ' + b(n) + '?', kind: 'number', answer: ans,
      steps: ladderSteps(n).concat(['The prime factors are ' + Q.list(pf.filter(function (x, i) { return pf.indexOf(x) === i; })) + '. The largest is ' + b(ans) + '.']),
      hint: function (given) {
        if (n % given === 0 && !Q.isPrime(given)) return given + ' is a factor of ' + n + ', but it is not prime.';
        if (Q.isPrime(given) && n % given !== 0) return given + ' is prime, but it does not divide into ' + n + ' exactly.';
        return null;
      }
    };
  }

  /* ---------- reasoning ---------- */
  function exponent(tier, r) {
    var n, pf, tries = 0;
    do { n = pick(tier, r); pf = Q.primeFactors(n); } while (pf.filter(function (x) { return x === 2; }).length < 2 && tries++ < 50);
    var distinct = pf.filter(function (x, i) { return pf.indexOf(x) === i; }), letters = ['a', 'b', 'c'];
    var a = pf.filter(function (x) { return x === 2; }).length;
    return {
      text: calc(n + ' = ' + distinct.map(function (p, i) { return p + '<sup>' + letters[i] + '</sup>'; }).join(' × ')) + '<br>Find the value of ' + b('a') + '.', kind: 'number', answer: a,
      steps: ladderSteps(n).concat(['Count how many times 2 appears: ' + a + ' times. So ' + calc(n + ' = ' + idx(n)) + ' and a = ' + b(a) + '.']),
      hint: function () { return 'a is the number of 2s in the product of prime factors, not the number 2 itself.'; }
    };
  }

  function squareChoice(tier, r) {
    var H = tier === 'H';
    function form(ps, es) { var l = []; ps.forEach(function (p, i) { for (var k = 0; k < es[i]; k++) l.push(p); }); return l; }
    var right = form(r.pick([[2, 3], [2, 5], [3, 5], [2, 7]]), r.pick(H ? [[4, 2], [2, 4], [6, 2]] : [[2, 2], [4, 2], [2, 2]]));
    var wrong = [form([2, 3], [3, 2]), form(r.pick([[2, 5], [3, 5]]), [1, 2]), form([2, 3, r.pick([5, 7])], [2, 1, 1])];
    var opts = r.shuffle([right].concat(wrong));
    var root = right.filter(function (x, i) { return i % 2 === 0; }), rootVal = root.reduce(function (a, x) { return a * x; }, 1);
    return {
      text: 'These numbers are written as products of prime factors. Which one is a ' + b('square number') + '?', kind: 'choice', answer: opts.indexOf(right), choices: opts.map(function (o) { return calc(Q.indexForm(o)); }),
      steps: ['A square number is something multiplied by itself, so its prime factors can be shared into two identical groups. That needs every index to be even.',
        'Only ' + calc(Q.indexForm(right)) + ' has all even indices.',
        'Split it into two equal groups: ' + calc('(' + Q.indexForm(root) + ') × (' + Q.indexForm(root) + ')') + '. Each group is ' + rootVal + ', so the number is ' + b(rootVal + '² = ' + rootVal * rootVal) + '.'],
      hint: function () { return 'Look at the indices. A prime written without an index has index 1, which is odd.'; }
    };
  }

  function shared(tier, r) {
    var set = r.pick([[2, 3, 5, 7], [2, 3, 5, 11], [2, 3, 7, 11], [2, 5, 7, 3]]);
    var c1 = set[0], c2 = set[1], onlyA = set[2], onlyB = set[3], H = tier === 'H';
    var A = [c1, c1, c2, onlyA].concat(H ? [c1] : []).sort(function (x, y) { return x - y; });
    var B = [c1, c2, c2, onlyB].sort(function (x, y) { return x - y; });
    var right = Q.list([c1, c2].sort(function (x, y) { return x - y; }));
    var opts = r.shuffle([right, Q.list(set.slice().sort(function (x, y) { return x - y; })), Q.list([onlyA, onlyB].sort(function (x, y) { return x - y; })), 'only ' + c1]);
    return {
      text: calc('A = ' + Q.indexForm(A)) + ' and ' + calc('B = ' + Q.indexForm(B)) + '<br>Which prime numbers are factors of ' + b('both') + ' A and B?', kind: 'choice', answer: opts.indexOf(right), choices: opts,
      steps: ['The prime factors of A are ' + Q.list(A.filter(function (x, i) { return A.indexOf(x) === i; })) + '.', 'The prime factors of B are ' + Q.list(B.filter(function (x, i) { return B.indexOf(x) === i; })) + '.', 'The primes in both lists are ' + b(right) + '. These shared primes are what the highest common factor is built from.'],
      hint: function () { return 'A prime is a factor of both only if it appears in both products.'; }
    };
  }

  /* ---------- problem solving ---------- */
  function squareMaker(tier, r) {
    var n = r.pick(tier === 'H' ? [24, 54, 60, 72, 90, 96, 108, 120, 126, 150, 180, 240] : [12, 18, 20, 28, 45, 50, 63, 75, 98]);
    var pf = Q.primeFactors(n), odd = pf.filter(function (p, i) { return pf.indexOf(p) === i && pf.filter(function (x) { return x === p; }).length % 2 === 1; });
    var ans = odd.reduce(function (a, x) { return a * x; }, 1), root = Math.sqrt(n * ans);
    return {
      text: calc(n + ' = ' + idx(n)) + '<br>What is the smallest whole number that ' + n + ' can be multiplied by to give a square number?', kind: 'number', answer: ans,
      steps: ['In a square number every prime factor has an even index, so the primes can be shared into two identical groups.', 'In ' + calc(idx(n)) + ' the prime' + (odd.length > 1 ? 's ' : ' ') + Q.list(odd) + (odd.length > 1 ? ' have odd indices' : ' has an odd index') + '. Each needs one more to make a pair.', 'Multiply by ' + calc(odd.join(' × ') + (odd.length > 1 ? ' = ' + ans : '')) + '. Check: ' + calc(n + ' × ' + ans + ' = ' + n * ans + ' = ' + root + '²'), 'The smallest number is ' + b(ans) + '.'],
      hint: function (given) {
        if (given === n) return n + ' × ' + n + ' is a square number, but a smaller multiplier works. Look at which primes have an odd index.';
        var t = Math.round(Math.sqrt(n * given)); if (given > 0 && t * t === n * given && given !== ans) return 'That does give a square number, but it is not the smallest.';
        return null;
      }
    };
  }

  function rows(tier, r) {
    var n = pick(tier, r), pf = Q.primeFactors(n), ans = pf[pf.length - 1];
    return {
      text: 'A hall has ' + n + ' chairs. They are set out in equal rows with no chairs left over.<br>The number of chairs in each row must be a prime number. What is the largest possible number of chairs in a row?', kind: 'number', answer: ans,
      steps: ['Equal rows with none left over means the row size is a factor of ' + n + '. It must also be prime, so it is a prime factor.'].concat(ladderSteps(n)).concat(['The largest prime factor is ' + b(ans) + ', giving ' + n / ans + ' rows of ' + ans + '.']),
      hint: function (given) { return n % given === 0 && !Q.isPrime(given) ? given + ' chairs per row would work for equal rows, but ' + given + ' is not prime.' : null; }
    };
  }

  function padlock(tier, r) {
    var p = r.pick(tier === 'H' ? [7, 11, 13] : [3, 5, 7]), q = r.pick(tier === 'H' ? [17, 19, 23, 29] : [11, 13, 17, 19]), n = p * q;
    var tried = [2, 3, 5, 7, 11, 13].filter(function (x) { return x < p; });
    return {
      text: 'The number ' + b(n) + ' is the product of two prime numbers.<br>What is the larger of the two primes?', kind: 'number', answer: q,
      steps: ['Try dividing ' + n + ' by the prime numbers in order: 2, 3, 5, 7, 11, ...', (tried.length ? tried.join(', ') + (tried.length > 1 ? ' do' : ' does') + ' not divide exactly. ' : '') + calc(n + ' ÷ ' + p + ' = ' + q), q + ' is prime, so ' + calc(n + ' = ' + p + ' × ' + q) + '. The larger prime is ' + b(q) + '.'],
      hint: function (given) { return given === p ? 'That is the smaller prime. What is ' + n + ' ÷ ' + p + '?' : null; }
    };
  }

  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Write and use products of primes', gens: [indexChoice, evaluate, largestPrime] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Read what a prime factor form tells you', gens: [exponent, squareChoice, shared] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Use prime factors to solve problems', gens: [squareMaker, rows, padlock] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
