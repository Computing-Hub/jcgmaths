/* Question generators for 2.3 Multiples and factors: HCF and LCM. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, calc = Q.calc;
  function idx(n) { return Q.indexForm(Q.primeFactors(n)); }
  function multiples(n, upTo) { var out = []; for (var x = n; x <= upTo; x += n) out.push(x); return out; }
  // two numbers with a known HCF greater than 1 that are not multiples of each other
  function pair(tier, r) {
    var H = tier === 'H', gcf, m, n;
    do { gcf = r.int(2, H ? 18 : 8); m = r.int(2, H ? 7 : 5); n = r.int(2, H ? 9 : 6); } while (m >= n || Q.gcd(m, n) !== 1 || gcf * n > (H ? 150 : 48));
    return r.bool() ? [gcf * m, gcf * n] : [gcf * n, gcf * m];
  }
  function common(a, bb) { var pa = Q.primeFactors(a), pb = Q.primeFactors(bb).slice(), out = []; pa.forEach(function (p) { var i = pb.indexOf(p); if (i !== -1) { out.push(p); pb.splice(i, 1); } }); return out; }

  function hcfSteps(a, bb, tier) {
    var h = Q.gcd(a, bb);
    if (tier === 'H') {
      var c = common(a, bb);
      return ['Write each number as a product of prime factors: ' + calc(a + ' = ' + idx(a)) + ' and ' + calc(bb + ' = ' + idx(bb)), 'Pick out the primes that appear in both products, taking each as many times as it is shared: ' + calc(c.join(' × ')), 'Multiply the shared primes: ' + calc('HCF = ' + c.join(' × ') + ' = ' + b(h))];
    }
    var fa = Q.factors(a), fb = Q.factors(bb), cf = fa.filter(function (x) { return fb.indexOf(x) !== -1; });
    return ['List the factors of each number. ' + a + ': ' + fa.join(', ') + '. ' + bb + ': ' + fb.join(', ') + '.', 'The factors in both lists (the common factors) are ' + Q.list(cf) + '.', 'The highest common factor is ' + b(h) + '.'];
  }
  function lcmSteps(a, bb, tier) {
    var l = Q.lcm(a, bb), h = Q.gcd(a, bb);
    if (tier === 'H') {
      var c = common(a, bb), restA = Q.primeFactors(a / h), restB = Q.primeFactors(bb / h), all = c.concat(restA, restB).sort(function (x, y) { return x - y; });
      return ['Write each number as a product of prime factors: ' + calc(a + ' = ' + idx(a)) + ' and ' + calc(bb + ' = ' + idx(bb)), 'The LCM needs every prime from both numbers, but shared primes are only used once. Shared: ' + c.join(', ') + '. Left over: ' + restA.concat(restB).join(', ') + '.', 'Multiply them all: ' + calc('LCM = ' + all.join(' × ') + ' = ' + b(l))];
    }
    return ['List the multiples of each number. ' + a + ': ' + multiples(a, l).join(', ') + ' ...', bb + ': ' + multiples(bb, l).join(', ') + ' ...', 'The first number in both lists is ' + b(l) + '. That is the lowest common multiple.'];
  }

  /* ---------- fluency ---------- */
  function hcf(tier, r) {
    var p = pair(tier, r), h = Q.gcd(p[0], p[1]), cf = Q.factors(h);
    return { text: 'Find the highest common factor (HCF) of ' + b(p[0]) + ' and ' + b(p[1]) + '.', kind: 'number', answer: h, steps: hcfSteps(p[0], p[1], tier),
      hint: function (given) {
        if (given === Q.lcm(p[0], p[1])) return 'That is the lowest common multiple. The HCF is a factor, so it cannot be bigger than either number.';
        if (given !== h && cf.indexOf(given) !== -1) return given + ' is a common factor, but there is a higher one.';
        return null; } };
  }
  function lcm(tier, r) {
    var p = pair(tier, r), l = Q.lcm(p[0], p[1]);
    return { text: 'Find the lowest common multiple (LCM) of ' + b(p[0]) + ' and ' + b(p[1]) + '.', kind: 'number', answer: l, steps: lcmSteps(p[0], p[1], tier),
      hint: function (given) {
        if (given === p[0] * p[1]) return p[0] + ' × ' + p[1] + ' is a common multiple, but not the lowest one.';
        if (given === Q.gcd(p[0], p[1])) return 'That is the highest common factor. A multiple cannot be smaller than the numbers themselves.';
        return null; } };
  }
  function countCommon(tier, r) {
    var p, h, tries = 0;
    do { p = pair(tier, r); h = Q.gcd(p[0], p[1]); } while (Q.factors(h).length < 3 && tries++ < 100);
    var cf = Q.factors(h);
    return { text: 'How many common factors do ' + b(p[0]) + ' and ' + b(p[1]) + ' have?', kind: 'number', answer: cf.length,
      steps: ['List the factors of each number. ' + p[0] + ': ' + Q.factors(p[0]).join(', ') + '. ' + p[1] + ': ' + Q.factors(p[1]).join(', ') + '.', 'The numbers in both lists are ' + Q.list(cf) + '.', 'There are ' + b(cf.length) + ' common factors. They are exactly the factors of the HCF, ' + h + '.'],
      hint: function (given) { return given === cf.length - 1 ? '1 is a factor of every number, so it is always a common factor.' : given === h ? 'That is the highest common factor. The question asks how many common factors there are.' : null; } };
  }

  /* ---------- reasoning ---------- */
  function claim(tier, r) {
    var p = pair(tier, r), l = Q.lcm(p[0], p[1]), name = r.pick(Q.NAMES);
    return { text: name + ' says: “The LCM of ' + p[0] + ' and ' + p[1] + ' is ' + p[0] * p[1] + ', because ' + p[0] + ' × ' + p[1] + ' = ' + p[0] * p[1] + '.”<br>' + name + ' is wrong. What is the LCM?', kind: 'number', answer: l,
      steps: ['Multiplying the two numbers always gives a common multiple, but it is only the lowest one when the numbers share no factors. ' + p[0] + ' and ' + p[1] + ' share the factor ' + Q.gcd(p[0], p[1]) + '.'].concat(lcmSteps(p[0], p[1], tier)),
      hint: function (given) { return given === p[0] * p[1] ? 'That is ' + name + '’s answer. Look for a smaller number that both divide into.' : null; } };
  }
  function whichPair(tier, r) {
    var gcf = r.int(3, tier === 'H' ? 12 : 6), opts, tries = 0;
    do {
      var m = r.int(2, 5), n = r.int(3, 7);
      opts = [[gcf * m, gcf * n], [gcf * 2, gcf * 2 * r.int(2, 3)], [gcf * r.int(2, 4), gcf * r.int(2, 5) + 1], [gcf * 2 * 3, gcf * 2 * 5]];
    } while ((Q.gcd(opts[0][0], opts[0][1]) !== gcf || opts.slice(1).some(function (o) { return Q.gcd(o[0], o[1]) === gcf; }) || new Set(opts.map(String)).size < 4) && tries++ < 300);
    var right = opts[0]; opts = r.shuffle(opts);
    return { text: 'Which pair of numbers has a highest common factor of ' + b(gcf) + '?', kind: 'choice', answer: opts.indexOf(right), choices: opts.map(function (o) { return o[0] + ' and ' + o[1]; }),
      steps: opts.map(function (o) { var h = Q.gcd(o[0], o[1]); return o[0] + ' and ' + o[1] + ': the HCF is ' + h + (h === gcf ? '.' : o[0] % gcf || o[1] % gcf ? ', because ' + gcf + ' does not divide into both.' : ', because both numbers also share a larger factor.'); }).concat(['The pair is ' + b(right[0] + ' and ' + right[1]) + '.']),
      hint: function () { return gcf + ' must divide into both numbers, and nothing bigger may divide into both.'; } };
  }
  function other(tier, r) {
    if (tier === 'H') {
      var p = pair(tier, r), h = Q.gcd(p[0], p[1]), l = Q.lcm(p[0], p[1]);
      return { text: 'Two numbers have an HCF of ' + h + ' and an LCM of ' + l + '. One of the numbers is ' + p[0] + '.<br>What is the other number?', kind: 'number', answer: p[1],
        steps: ['For any two numbers, HCF × LCM equals the product of the two numbers. (The Venn diagram shows why: together they use every prime exactly as often as the two numbers do.)', calc(h + ' × ' + l + ' = ' + h * l), 'Divide by the number you know: ' + calc(h * l + ' ÷ ' + p[0] + ' = ' + b(p[1]))],
        hint: function (given) { return given === l / p[0] * 1 && given !== p[1] ? 'Use HCF × LCM = product of the two numbers.' : null; } };
    }
    var a, bb, l2, lo, hi, tries = 0;
    do { a = r.int(3, 9); bb = r.int(4, 12); l2 = Q.lcm(a, bb); lo = l2 * r.int(1, 2) - r.int(2, 8); hi = lo + r.int(10, l2 - 1); }
    while ((a >= bb || bb % a === 0 || multiples(l2, hi).filter(function (x) { return x > lo; }).length !== 1 || lo < 1) && tries++ < 500);
    var ans = multiples(l2, hi).filter(function (x) { return x > lo; })[0];
    return { text: 'A number is a multiple of ' + a + ' and a multiple of ' + bb + '. It is between ' + lo + ' and ' + hi + '.<br>What is the number?', kind: 'number', answer: ans,
      steps: ['A number that is a multiple of both ' + a + ' and ' + bb + ' is a common multiple. Every common multiple is a multiple of the LCM.', 'The LCM of ' + a + ' and ' + bb + ' is ' + l2 + ', so the common multiples are ' + multiples(l2, Math.max(hi, l2 * 3)).join(', ') + ' ...', 'The only one between ' + lo + ' and ' + hi + ' is ' + b(ans) + '.'],
      hint: function (given) { return given % a === 0 && given % bb !== 0 ? given + ' is a multiple of ' + a + ' but not of ' + bb + '.' : given % bb === 0 && given % a !== 0 ? given + ' is a multiple of ' + bb + ' but not of ' + a + '.' : null; } };
  }

  /* ---------- problem solving ---------- */
  function buses(tier, r) {
    var p = pair(tier === 'H' ? 'F' : 'F', r), a = p[0], bb = p[1], l = Q.lcm(a, bb);
    if (tier === 'H') { a = r.pick([12, 15, 18, 20, 24]); bb = r.pick([16, 25, 27, 30, 45].filter(function (x) { return x % a !== 0 && a % x !== 0; })); l = Q.lcm(a, bb); }
    return { text: 'Bus A leaves the station every ' + a + ' minutes. Bus B leaves every ' + bb + ' minutes. Both leave together at 9 am.<br>After how many minutes do they next leave together?', kind: 'number', answer: l, unit: 'minutes',
      steps: ['Bus A leaves after ' + multiples(a, a * 3).join(', ') + ' ... minutes: the multiples of ' + a + '. Bus B leaves at the multiples of ' + bb + '. They leave together at a common multiple, and the next time is the lowest one.'].concat(lcmSteps(a, bb, tier)).concat(['They next leave together after ' + b(l) + ' minutes.']),
      hint: function (given) { return given === Q.gcd(a, bb) ? 'That is the HCF. The buses meet when both lists of times reach the same number, so you need a multiple.' : given === a * bb && given !== l ? 'They do leave together then, but there is an earlier time.' : null; } };
  }
  function ribbons(tier, r) {
    var p = pair(tier, r), h = Q.gcd(p[0], p[1]), H = tier === 'H', ans = H ? (p[0] + p[1]) / h : h;
    return { text: 'Two ribbons are ' + p[0] + ' cm and ' + p[1] + ' cm long. Both are cut into pieces of the same length, as long as possible, with nothing left over.<br>' + (H ? 'How many pieces are there altogether?' : 'How long is each piece?'), kind: 'number', answer: ans, unit: H ? 'pieces' : 'cm',
      steps: ['The piece length must divide exactly into both ' + p[0] + ' and ' + p[1] + ', so it is a common factor. “As long as possible” means the highest one.'].concat(hcfSteps(p[0], p[1], tier)).concat([H ? 'Each piece is ' + h + ' cm. Number of pieces: ' + calc(p[0] + ' ÷ ' + h + ' + ' + p[1] + ' ÷ ' + h + ' = ' + p[0] / h + ' + ' + p[1] / h + ' = ' + b(ans)) : 'Each piece is ' + b(h) + ' cm long.']),
      hint: function (given) { return H && given === h ? 'That is the length of each piece. How many pieces does each ribbon give?' : given === Q.lcm(p[0], p[1]) ? 'A piece cannot be longer than the ribbon. You need a factor, not a multiple.' : null; } };
  }
  function packs(tier, r) {
    var a, bb; do { a = r.pick(tier === 'H' ? [6, 8, 9, 12, 15] : [4, 6, 8]); bb = r.pick(tier === 'H' ? [10, 14, 16, 18, 20] : [6, 9, 10, 12]); } while (a === bb || bb % a === 0 || a % bb === 0);
    var l = Q.lcm(a, bb);
    return { text: 'Burgers are sold in packs of ' + a + '. Buns are sold in packs of ' + bb + '. Leah wants exactly the same number of burgers and buns.<br>What is the smallest number of packs of burgers she can buy?', kind: 'number', answer: l / a, unit: 'packs',
      steps: ['The number of burgers is a multiple of ' + a + ' and the number of buns is a multiple of ' + bb + '. They are equal at a common multiple, and the smallest is the LCM.'].concat(lcmSteps(a, bb, tier)).concat(['She needs ' + l + ' of each. Packs of burgers: ' + calc(l + ' ÷ ' + a + ' = ' + b(l / a)) + ' (and ' + l / bb + ' packs of buns).']),
      hint: function (given) { return given === l ? 'That is the number of burgers. How many packs of ' + a + ' is that?' : given === l / bb ? 'That is the number of packs of buns.' : null; } };
  }

  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Find HCFs and LCMs', gens: [hcf, lcm, countCommon] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Compare methods and test claims', gens: [claim, whichPair, other] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Decide: factor or multiple?', gens: [buses, ribbons, packs] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
