/* Question generators for 10.3 Fractions of quantities. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, calc = Q.calc, fr = Q.frac, f = Q.f;
  function proper(r, maxD, minN) { var d, n; do { d = r.int(3, maxD); n = r.int(minN || 1, d - 1); } while (Q.gcd(n, d) !== 1); return { n: n, d: d }; }
  function ofSteps(p, A, unitBefore, unitAfter) {
    var one = A / p.d, u = function (x) { return (unitBefore || '') + f(x) + (unitAfter || ''); };
    return ['Divide by the denominator to find one part: ' + calc(u(A) + ' ÷ ' + p.d + ' = ' + u(one)) + '. This is ' + fr(1, p.d) + ' of ' + u(A) + '.', 'Multiply by the numerator to get ' + p.n + ' part' + (p.n > 1 ? 's' : '') + ': ' + calc(u(one) + ' × ' + p.n + ' = ' + u(one * p.n))];
  }

  /* ---------- fluency ---------- */
  function fracOf(tier, r) {
    var H = tier === 'H', p = proper(r, H ? 12 : 10, 2), A = p.d * r.int(2, H ? 30 : 12), ans = A / p.d * p.n;
    return { text: 'Work out ' + fr(p.n, p.d) + ' of ' + b(f(A)), kind: 'number', answer: ans,
      steps: ofSteps(p, A).concat([fr(p.n, p.d) + ' of ' + f(A) + ' is ' + b(f(ans)) + '.']),
      hint: function (given) {
        if (given === A / p.d) return 'That is ' + fr(1, p.d) + ' of ' + A + ', one part. You need ' + p.n + ' parts.';
        if (given === A * p.d / p.n) return 'Divide by the denominator and multiply by the numerator, not the other way round. The answer must be less than ' + A + '.';
        return null; } };
  }

  function asFraction(tier, r) {
    var H = tier === 'H', p = proper(r, 9), k = r.int(2, 9), part = p.n * k, whole = p.d * k, text, pre = [];
    if (H) {
      var it = r.pick([['cm', 'm', 100, [20, 25, 35, 40, 45, 60, 75, 80, 125, 150]], ['g', 'kg', 1000, [125, 200, 250, 375, 400, 600, 750, 800]], ['minutes', 'hours', 60, [10, 15, 20, 25, 36, 40, 45, 50, 80, 90]], ['p', '£', 100, [15, 30, 45, 60, 75, 80, 120, 150]]]);
      var big = r.int(1, 3); part = r.pick(it[3]); whole = big * it[2];
      if (part >= whole) part = it[3][0];
      var s = Q.gcd(part, whole); p = { n: part / s, d: whole / s };
      text = 'Write ' + part + (it[0] === 'p' ? 'p' : ' ' + it[0]) + ' as a fraction of ' + (it[1] === '£' ? '£' + big : big + ' ' + (big === 1 && it[1] === 'hours' ? 'hour' : it[1])) + '.';
      pre = ['Put both amounts in the same units: ' + (it[1] === '£' ? '£' + big : big + ' ' + (big === 1 && it[1] === 'hours' ? 'hour' : it[1])) + ' = ' + whole + (it[0] === 'p' ? 'p' : ' ' + it[0]) + '.'];
    } else text = 'Write ' + part + ' as a fraction of ' + whole + '.';
    var h = Q.gcd(part, whole);
    return { text: text + ' Give your answer in its simplest form.', kind: 'fraction', answer: p,
      steps: pre.concat(['The amount after “of” is the whole, so it goes on the bottom: ' + fr(part, whole), 'Simplify by dividing top and bottom by ' + h + ': ' + fr(part, whole) + ' = ' + b(fr(p.n, p.d))]),
      hint: function (given) { return Math.abs(given - whole / part) < 1e-9 ? 'The fraction is upside down. The whole (the amount after “of”) is the denominator.' : null; } };
  }

  function incDec(tier, r) {
    var H = tier === 'H', p = proper(r, H ? 10 : 6), A = p.d * r.int(3, H ? 40 : 15), change = A / p.d * p.n, up = r.bool(), ans = up ? A + change : A - change;
    return { text: (up ? 'Increase ' : 'Decrease ') + b(f(A)) + ' by ' + fr(p.n, p.d), kind: 'number', answer: ans,
      steps: ['First find ' + fr(p.n, p.d) + ' of ' + f(A) + '.'].concat(ofSteps(p, A)).concat([(up ? 'Add this to' : 'Subtract this from') + ' the original amount: ' + calc(f(A) + (up ? ' + ' : ' − ') + f(change) + ' = ' + b(f(ans)))]),
      hint: function (given) { return given === change ? 'That is the size of the change. Now ' + (up ? 'add it to' : 'subtract it from') + ' ' + A + '.' : null; } };
  }

  /* ---------- reasoning ---------- */
  function compare(tier, r) {
    var H = tier === 'H', p1, p2, A, B;
    do { p1 = proper(r, H ? 9 : 6); p2 = proper(r, H ? 9 : 6); A = p1.d * r.int(3, H ? 20 : 12); B = p2.d * r.int(3, H ? 20 : 12); } while (p1.n === p2.n && p1.d === p2.d && A === B);
    var v1 = A / p1.d * p1.n, v2 = B / p2.d * p2.n, ans = v1 > v2 ? 0 : v1 < v2 ? 1 : 2;
    var c1 = fr(p1.n, p1.d) + ' of ' + f(A), c2 = fr(p2.n, p2.d) + ' of ' + f(B);
    return { text: 'Which is greater?', kind: 'choice', answer: ans, choices: [c1, c2, 'They are equal'],
      steps: [c1 + ': ' + calc(f(A) + ' ÷ ' + p1.d + ' × ' + p1.n + ' = ' + f(v1)), c2 + ': ' + calc(f(B) + ' ÷ ' + p2.d + ' × ' + p2.n + ' = ' + f(v2)), ans === 2 ? 'Both are ' + f(v1) + ', so ' + b('they are equal') + '.' : f(Math.max(v1, v2)) + ' is greater, so the answer is ' + b(ans === 0 ? c1 : c2) + '.'],
      hint: function () { return 'A bigger fraction of a smaller amount can be less. Work both out.'; } };
  }

  function reverse(tier, r) {
    var H = tier === 'H', p = proper(r, H ? 10 : 6, 2), k = r.int(2, H ? 25 : 12), v = p.n * k, whole = p.d * k;
    return { text: fr(p.n, p.d) + ' of a number is ' + b(f(v)) + '.<br>What is the number?', kind: 'number', answer: whole,
      steps: [f(v) + ' is ' + p.n + ' of the ' + p.d + ' equal parts. Find one part by dividing by the numerator: ' + calc(f(v) + ' ÷ ' + p.n + ' = ' + k), 'The whole number is all ' + p.d + ' parts: ' + calc(k + ' × ' + p.d + ' = ' + f(whole)), 'The number is ' + b(f(whole)) + '. Check: ' + fr(p.n, p.d) + ' of ' + f(whole) + ' is ' + calc(f(whole) + ' ÷ ' + p.d + ' × ' + p.n + ' = ' + f(v))],
      hint: function (given) {
        if (Math.abs(given - v * p.n / p.d) < 1e-9) return 'You found ' + p.n + '/' + p.d + ' of ' + v + '. But ' + v + ' is already the part. The whole number must be bigger than ' + v + '.';
        if (given === k) return 'That is one part. The whole number has ' + p.d + ' parts.';
        return null; } };
  }

  function whichCalc(tier, r) {
    var p = proper(r, 9, 2), A = p.d * p.n * r.int(1, 4), opts = r.shuffle([[A + ' ÷ ' + p.d + ' × ' + p.n, true], [A + ' ÷ ' + p.n + ' × ' + p.d, false], [A + ' × ' + p.d + ' − ' + p.n, false], [A + ' ÷ ' + p.d + ' + ' + p.n, false]]);
    var right = opts.filter(function (o) { return o[1]; })[0];
    return { text: 'Which calculation works out ' + fr(p.n, p.d) + ' of ' + A + '?', kind: 'choice', answer: opts.indexOf(right), choices: opts.map(function (o) { return calc(o[0]); }),
      steps: ['The denominator, ' + p.d + ', says how many equal parts to split ' + A + ' into, so divide by ' + p.d + '.', 'The numerator, ' + p.n + ', says how many of those parts are wanted, so multiply by ' + p.n + '.', 'The calculation is ' + b(right[0]) + ' = ' + A / p.d * p.n + '.'],
      hint: function () { return 'Divide by the bottom, times by the top.'; } };
  }

  /* ---------- problem solving ---------- */
  function sale(tier, r) {
    var H = tier === 'H', p = proper(r, H ? 8 : 5), P = p.d * r.int(4, H ? 40 : 15), off = P / p.d * p.n;
    return { text: 'A coat costs £' + P + '. In a sale its price is reduced by ' + fr(p.n, p.d) + '.<br>What is the sale price?', kind: 'number', prefix: '£', answer: P - off,
      steps: ['Find the reduction, ' + fr(p.n, p.d) + ' of £' + P + '.'].concat(ofSteps(p, P, '£')).concat(['Subtract the reduction from the original price: ' + calc('£' + P + ' − £' + off + ' = ' + b('£' + (P - off)))]),
      hint: function (given) { return given === off ? 'That is how much is taken off. The sale price is what is left.' : null; } };
  }

  function budget(tier, r) {
    var p1, p2; do { p1 = proper(r, 5); p2 = proper(r, 6); } while (p1.d === p2.d || p1.n / p1.d + p2.n / p2.d >= 0.9);
    var E = Q.lcm(p1.d, p2.d) * r.int(tier === 'H' ? 30 : 5, tier === 'H' ? 90 : 20) * (tier === 'H' ? 1 : 2), a = E / p1.d * p1.n, c = E / p2.d * p2.n;
    return { text: 'Farah earns £' + f(E) + ' a month. She spends ' + fr(p1.n, p1.d) + ' of it on rent and ' + fr(p2.n, p2.d) + ' of it on food.<br>How much does she have left?', kind: 'number', prefix: '£', answer: E - a - c,
      steps: ['Rent: ' + calc('£' + f(E) + ' ÷ ' + p1.d + ' × ' + p1.n + ' = £' + f(a)), 'Food: ' + calc('£' + f(E) + ' ÷ ' + p2.d + ' × ' + p2.n + ' = £' + f(c)), 'Subtract both from what she earns: ' + calc('£' + f(E) + ' − £' + f(a) + ' − £' + f(c) + ' = ' + b('£' + f(E - a - c)))],
      hint: function (given) { return given === a + c ? 'That is how much she spends. How much is left?' : given === E - a ? 'Take off the food as well as the rent.' : null; } };
  }

  function twoStage(tier, r) {
    if (tier === 'H') {
      var p = proper(r, 6), q = proper(r, 5), N = p.d * q.d * r.int(2, 6), girls = N / p.d * p.n, ans = girls / q.d * q.n;
      return { text: 'A year group has ' + N + ' students. ' + fr(p.n, p.d) + ' of them are girls. ' + fr(q.n, q.d) + ' of the girls play netball.<br>How many girls play netball?', kind: 'number', answer: ans,
        steps: ['Girls: ' + calc(N + ' ÷ ' + p.d + ' × ' + p.n + ' = ' + girls), 'The second fraction is of the girls, not of the whole year group: ' + calc(girls + ' ÷ ' + q.d + ' × ' + q.n + ' = ' + ans), b(ans) + ' girls play netball.'],
        hint: function (given) { return given === N / q.d * q.n ? 'The second fraction is a fraction of the girls, not of all ' + N + ' students.' : given === girls ? 'That is the number of girls. Now find the fraction of them who play netball.' : null; } };
    }
    var pp = proper(r, 8), M = pp.d * r.int(3, 12), walk = M / pp.d * pp.n;
    return { text: 'There are ' + M + ' students in a year group. ' + fr(pp.n, pp.d) + ' of them walk to school and the rest come by bus.<br>How many come by bus?', kind: 'number', answer: M - walk,
      steps: ['Students who walk: ' + calc(M + ' ÷ ' + pp.d + ' × ' + pp.n + ' = ' + walk), 'The rest come by bus: ' + calc(M + ' − ' + walk + ' = ' + (M - walk)), b(M - walk) + ' students come by bus. (Another way: the fraction who come by bus is ' + fr(pp.d - pp.n, pp.d) + '.)'],
      hint: function (given) { return given === walk ? 'That is the number who walk. The question asks about the rest.' : null; } };
  }

  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Find fractions of amounts', gens: [fracOf, asFraction, incDec] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Compare and work backwards', gens: [compare, reverse, whichCalc] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Fractions of amounts in context', gens: [sale, budget, twoStage] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
