/* Question generators for 10.1 Equivalent fractions: simplifying, equivalence,
   mixed numbers and comparing. Fraction answers use kind 'fraction'. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, calc = Q.calc, fr = Q.frac;
  function proper(r, maxD) { var d, n; do { d = r.int(2, maxD); n = r.int(1, d - 1); } while (Q.gcd(n, d) !== 1); return [n, d]; }

  /* ---------- fluency ---------- */
  function simplify(tier, r) {
    var H = tier === 'H', p = proper(r, H ? 15 : 9), k = r.int(2, H ? 12 : 6), n = p[0] * k, d = p[1] * k;
    return {
      text: 'Write ' + fr(n, d) + ' in its simplest form.', kind: 'fraction', answer: { n: p[0], d: p[1] },
      steps: ['Find the highest common factor of ' + n + ' and ' + d + '. It is ' + k + '.', 'Divide the numerator and the denominator by ' + k + ': ' + calc(n + ' ÷ ' + k + ' = ' + p[0]) + ' and ' + calc(d + ' ÷ ' + k + ' = ' + p[1]), fr(n, d) + ' = ' + b(fr(p[0], p[1])) + '. ' + p[0] + ' and ' + p[1] + ' share no factor except 1, so this is the simplest form.'],
      hint: function () { return 'Look for a number that divides into both ' + n + ' and ' + d + '.'; }
    };
  }

  function missing(tier, r) {
    var H = tier === 'H', p = proper(r, 9), k = r.int(2, H ? 12 : 6), type = r.pick(['top', 'bottom', 'left']), text, ans, wrong;
    if (type === 'top') { text = fr(p[0], p[1]) + ' = ' + fr(Q.box, p[1] * k); ans = p[0] * k; wrong = p[0] + (p[1] * k - p[1]); }
    else if (type === 'bottom') { text = fr(p[0], p[1]) + ' = ' + fr(p[0] * k, Q.box); ans = p[1] * k; wrong = p[1] + (p[0] * k - p[0]); }
    else { text = fr(Q.box, p[1] * k) + ' = ' + fr(p[0], p[1]); ans = p[0] * k; wrong = p[0] + (p[1] * k - p[1]); }
    var known = type === 'bottom' ? [p[0], p[0] * k, 'numerator', 'denominator', p[1]] : [p[1], p[1] * k, 'denominator', 'numerator', p[0]];
    return {
      text: 'Find the missing number.<br>' + text, kind: 'number', answer: ans,
      steps: ['Compare the two ' + known[2] + 's: ' + known[0] + ' has been multiplied by ' + k + ' to make ' + known[1] + '.', 'Equivalent fractions multiply the top and the bottom by the same number, so multiply the ' + known[3] + ' by ' + k + ' too: ' + calc(known[4] + ' × ' + k + ' = ' + ans), 'The missing number is ' + b(ans) + '.'],
      hint: function (given) { return given === wrong ? 'Adding the same number to the top and the bottom changes the value of a fraction. Multiply instead.' : null; }
    };
  }

  function convert(tier, r) {
    var H = tier === 'H', d = r.int(2, 9), rem, w = r.int(1, H ? 9 : 5);
    do { rem = r.int(1, d - 1); } while (Q.gcd(rem, d) !== 1);
    var n = w * d + rem;
    if (r.bool()) return {
      text: 'Write ' + fr(n, d) + ' as a mixed number.', kind: 'fraction', mixed: true, answer: { n: n, d: d },
      steps: ['The denominator is ' + d + ', so every ' + d + ' parts make one whole. Divide: ' + calc(n + ' ÷ ' + d + ' = ' + w + ' remainder ' + rem), 'That is ' + w + ' whole' + (w > 1 ? 's' : '') + ' with ' + rem + ' part' + (rem > 1 ? 's' : '') + ' left over, out of ' + d + '.', fr(n, d) + ' = ' + b(Q.mixed(n, d))],
      hint: function () { return 'How many times does ' + d + ' go into ' + n + ', and what is left over?'; }
    };
    return {
      text: 'Write ' + Q.mixed(n, d) + ' as an improper fraction.', kind: 'fraction', improper: true, answer: { n: n, d: d },
      steps: ['Each whole is ' + d + ' parts, so ' + w + ' whole' + (w > 1 ? 's are ' : ' is ') + calc(w + ' × ' + d + ' = ' + w * d) + ' parts.', 'Add the ' + rem + ' extra part' + (rem > 1 ? 's' : '') + ': ' + calc(w * d + ' + ' + rem + ' = ' + n), Q.mixed(n, d) + ' = ' + b(fr(n, d))],
      hint: function (given) { return Math.abs(given - (w + rem) / d) < 1e-9 ? 'Each whole is worth ' + d + ' parts. Multiply ' + w + ' by ' + d + ' before adding ' + rem + '.' : null; }
    };
  }

  /* ---------- reasoning ---------- */
  function largest(tier, r) {
    var H = tier === 'H', L = r.pick(H ? [24, 36, 40, 60] : [12, 20, 24, 30]), want = r.bool() ? 'largest' : 'smallest';
    var dens = r.shuffle(Q.factors(L).filter(function (x) { return x > 1 && x < L || x === L; })).slice(0, H ? 4 : 3), fs, tries = 0;
    do { fs = dens.map(function (d) { var n; do { n = r.int(1, d - 1); } while (Q.gcd(n, d) !== 1 && d > 2); return [n, d, n * (L / d)]; }); }
    while ((new Set(fs.map(function (x) { return x[2]; })).size < fs.length || Math.max.apply(null, fs.map(function (x) { return x[2]; })) - Math.min.apply(null, fs.map(function (x) { return x[2]; })) > L / 2) && tries++ < 200);
    var vals = fs.map(function (x) { return x[2]; }), target = want === 'largest' ? Math.max.apply(null, vals) : Math.min.apply(null, vals);
    var right = vals.indexOf(target);
    return {
      text: 'Which fraction is the ' + b(want) + '?', kind: 'choice', answer: right, choices: fs.map(function (x) { return fr(x[0], x[1]); }),
      steps: ['To compare fractions, give them the same denominator. ' + L + ' is a multiple of every denominator here.', fs.map(function (x) { return fr(x[0], x[1]) + ' = ' + fr(x[2], L); }).join(', &nbsp; '), 'Now compare the numerators. The ' + want + ' is ' + fr(target, L) + ', which is ' + b(fr(fs[right][0], fs[right][1])) + '.'],
      hint: function () { return 'A bigger denominator does not mean a bigger fraction. Rewrite them all with the same denominator.'; }
    };
  }

  function notEquivalent(tier, r) {
    var p = proper(r, 7), ks = r.shuffle([2, 3, 4, 5, 6, 8, 10]).slice(0, 4);
    var opts = ks.slice(0, 3).map(function (k) { return [p[0] * k, p[1] * k, true]; });
    opts.push([p[0] * ks[3] + 1, p[1] * ks[3], false]);
    opts = r.shuffle(opts); var bad = opts.filter(function (o) { return !o[2]; })[0];
    return {
      text: 'Three of these fractions are equivalent to ' + fr(p[0], p[1]) + '. Which one is ' + b('not') + '?', kind: 'choice', answer: opts.indexOf(bad), choices: opts.map(function (o) { return fr(o[0], o[1]); }),
      steps: opts.map(function (o) {
        var k = o[1] / p[1];
        return fr(o[0], o[1]) + ': the denominator is ' + p[1] + ' × ' + k + ', so the numerator should be ' + p[0] + ' × ' + k + ' = ' + p[0] * k + '. ' + (o[2] ? 'It is, so this is equivalent.' : 'It is ' + o[0] + ', so this is ' + b('not') + ' equivalent.');
      }).concat(['The odd one out is ' + b(fr(bad[0], bad[1])) + '.']),
      hint: function () { return 'For each fraction, check that the top and the bottom have been multiplied by the same number.'; }
    };
  }

  function howMany(tier, r) {
    var p = proper(r, 6), count = r.int(1, 4), ks = r.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5);
    var list = ks.map(function (k, i) { return i < count ? [p[0] * k, p[1] * k, true] : [p[0] * k + (r.bool() ? 1 : -1), p[1] * k, false]; });
    list = r.shuffle(list);
    return {
      text: 'How many of these fractions are equivalent to ' + fr(p[0], p[1]) + '?<br>' + list.map(function (o) { return fr(o[0], o[1]); }).join(' &nbsp;&nbsp; '), kind: 'number', answer: count,
      steps: list.map(function (o) { var k = o[1] / p[1]; return fr(o[0], o[1]) + ': ' + p[1] + ' × ' + k + ' = ' + o[1] + ', and ' + p[0] + ' × ' + k + ' = ' + p[0] * k + (o[2] ? '. Equivalent.' : ', not ' + o[0] + '. Not equivalent.'); }).concat([b(count) + ' of the fractions ' + (count === 1 ? 'is' : 'are') + ' equivalent to ' + fr(p[0], p[1]) + '.']),
      hint: function () { return 'Find what the denominator was multiplied by, then check the numerator was multiplied by the same number.'; }
    };
  }

  /* ---------- problem solving ---------- */
  function classFraction(tier, r) {
    var N = r.pick(tier === 'H' ? [36, 42, 45, 48, 54, 56] : [24, 28, 30, 32, 36]), k, not = r.bool();
    do { k = r.int(4, N - 4); } while (Q.gcd(k, N) === 1 || Q.gcd(N - k, N) === 1);
    var part = not ? N - k : k, h = Q.gcd(part, N);
    return {
      text: 'There are ' + N + ' students in a class. ' + k + ' of them walk to school.<br>What fraction of the class ' + (not ? b('do not') + ' walk' : 'walk') + ' to school? Give your answer in its simplest form.', kind: 'fraction', answer: { n: part / h, d: N / h },
      steps: (not ? ['Students who do not walk: ' + calc(N + ' − ' + k + ' = ' + part)] : []).concat(['Write the part over the whole: ' + fr(part, N), 'Simplify by dividing top and bottom by their highest common factor, ' + h + '.', fr(part, N) + ' = ' + b(fr(part / h, N / h))]),
      hint: function (given) { return not && Math.abs(given - k / N) < 1e-9 ? 'That is the fraction who walk. The question asks for those who do not.' : null; }
    };
  }

  function tests(tier, r) {
    var pr = r.pick(tier === 'H' ? [[30, 45], [24, 36], [40, 60], [25, 40], [16, 40]] : [[20, 25], [20, 50], [10, 25], [40, 50], [10, 20]]), L = Q.lcm(pr[0], pr[1]);
    var a = r.int(Math.ceil(pr[0] * 0.5), pr[0] - 1), same = r.int(1, 6) === 1 && (a * pr[1]) % pr[0] === 0;
    var c = same ? a * pr[1] / pr[0] : Math.min(pr[1] - 1, Math.max(1, Math.round(a * pr[1] / pr[0]) + r.pick([-2, -1, 1, 2])));
    var va = a * (L / pr[0]), vc = c * (L / pr[1]), ans = va > vc ? 0 : va < vc ? 1 : 2;
    return {
      text: 'Hana scores ' + a + ' out of ' + pr[0] + ' in a maths test and ' + c + ' out of ' + pr[1] + ' in a science test.<br>In which test did she get the higher fraction of the marks?', kind: 'choice', answer: ans, choices: ['Maths', 'Science', 'The same in both'],
      steps: ['Write each score as a fraction: ' + fr(a, pr[0]) + ' and ' + fr(c, pr[1]) + '. The tests are out of different totals, so the raw marks cannot be compared.', 'Give both fractions the denominator ' + L + ': ' + fr(a, pr[0]) + ' = ' + fr(va, L) + ' and ' + fr(c, pr[1]) + ' = ' + fr(vc, L), ans === 2 ? 'The fractions are equal, so she did ' + b('the same in both') + '.' : fr(Math.max(va, vc), L) + ' is larger, so she did better in ' + b(ans === 0 ? 'maths' : 'science') + '.'],
      hint: function () { return 'More marks does not always mean a better result. Compare the fractions, using a common denominator.'; }
    };
  }

  function units(tier, r) {
    var it = r.pick([
      ['minutes', 'an hour', 60, 'There are 60 minutes in an hour', [10, 12, 15, 20, 24, 25, 36, 40, 45, 48, 50]],
      ['hours', 'a day', 24, 'There are 24 hours in a day', [3, 4, 6, 8, 9, 10, 15, 16, 18, 20]],
      ['pence', '£1', 100, 'There are 100 pence in £1', [5, 15, 25, 35, 40, 45, 60, 75, 85]],
      ['metres', 'a kilometre', 1000, 'There are 1000 metres in a kilometre', [125, 200, 250, 400, 600, 750]],
      ['centimetres', 'a metre', 100, 'There are 100 centimetres in a metre', [8, 20, 30, 45, 64, 70, 80, 95]]
    ]), x = r.pick(it[4]), h = Q.gcd(x, it[2]);
    return {
      text: 'What fraction of ' + it[1] + ' is ' + x + ' ' + it[0] + '? Give your answer in its simplest form.', kind: 'fraction', answer: { n: x / h, d: it[2] / h },
      steps: ['Both amounts must be in the same units. ' + it[3] + '.', 'Write the part over the whole: ' + fr(x, it[2]), 'Divide top and bottom by ' + h + ': ' + fr(x, it[2]) + ' = ' + b(fr(x / h, it[2] / h))],
      hint: function () { return it[3] + ', so the denominator starts as ' + it[2] + '.'; }
    };
  }

  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Simplify and convert fractions', gens: [simplify, missing, convert] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Compare and test for equivalence', gens: [largest, notEquivalent, howMany] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Fractions in context', gens: [classFraction, tests, units] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
