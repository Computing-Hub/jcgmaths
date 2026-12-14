/* Question generators for 23.3 Experimental probability. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }

  var K = Q.calc;
  function I(s) { return '<i>' + s + '</i>'; }
  function P(n, dd) { var g2 = Q.gcd(Math.abs(n), dd) || 1; return { n: n / g2, d: dd / g2 }; }
  function F(o) { return o.d === 1 ? String(o.n) : fr(o.n, o.d); }
  function d2(v) { return Math.round(v * 100) / 100; } function d3(v) { return Math.round(v * 1000) / 1000; }
  var NOTE = '<br>Give your answer as a fraction.';
  function frq(text, n, dd, steps, hint) { var a = P(n, dd); return { text: text + NOTE, kind: 'fraction', simplest: false, answer: a, steps: steps.concat([b(fr(n, dd)) + (a.d !== dd ? ' = ' + b(F(a)) : '')]), hint: function () { return hint; } }; }
  function tbl(rows, head) { var c = 'style="border:1.5px solid #1d2733;padding:.2rem .55rem;text-align:center"'; return '<table style="border-collapse:collapse;margin:.5rem auto;font-size:.95rem">' + rows.map(function (r2, j) { return '<tr>' + r2.map(function (v, i) { var h = i === 0 || (head && j === 0); return '<t' + (h ? 'h' : 'd') + ' ' + c + '>' + v + '</t' + (h ? 'h' : 'd') + '>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
  var COL = ['red', 'blue', 'green', 'yellow'];
  /* ---------- fluency ---------- */
  function relFreq(tier, r) {
    var c = [r.int(5, 30), r.int(5, 30), r.int(5, 30)], T = c[0] + c[1] + c[2], i = r.int(0, 2);
    return frq('A spinner is spun ' + T + ' times. The table shows the results.' + tbl([['Colour', 'Red', 'Blue', 'Green'], ['Frequency'].concat(c)], true) + 'Use the results to estimate the probability that the spinner lands on ' + COL[i] + '.', c[i], T, ['Relative frequency = number of times it happened ÷ number of trials.', 'It landed on ' + COL[i] + ' ' + c[i] + ' times out of ' + T + '.'], 'Divide the frequency by the total number of spins.');
  }
  function expected(tier, r) {
    var t = r.pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [1, 6], [1, 3], [2, 3], [3, 10], [1, 10]]), n = t[1] * r.pick([10, 20, 30, 50, 100]);
    return { text: 'The probability of a spinner landing on red is ' + fr(t[0], t[1]) + '. The spinner is spun ' + n + ' times.<br>How many times would you expect it to land on red?', kind: 'number', answer: t[0] * n / t[1],
      steps: ['Expected number = probability × number of trials.', K(fr(t[0], t[1]) + ' × ' + n), b(t[0] * n / t[1])], hint: function () { return 'Find the fraction of ' + n + '.'; } };
  }
  /* ---------- reasoning ---------- */
  function scaleUp(tier, r) {
    var n = r.pick([20, 25, 40, 50]), a = r.int(3, n - 5), k = r.pick([2, 4, 5, 10]);
    return { text: 'A drawing pin is dropped ' + n + ' times and lands point up ' + a + ' times.<br>If it is dropped ' + n * k + ' times, how many times would you expect it to land point up?', kind: 'number', answer: a * k,
      steps: ['Estimated probability of point up: ' + fr(a, n) + '.', K(fr(a, n) + ' × ' + n * k) + ', or notice that ' + n * k + ' is ' + k + ' times as many drops: ' + K(a + ' × ' + k), b(a * k)], hint: function () { return 'How many times bigger is the second experiment?'; } };
  }
  function biased(tier, r) {
    var n = r.pick([120, 300, 600]), exp2 = n / 6, kind = r.int(0, 1), got = kind ? Math.round(exp2 * r.pick([1.9, 2.2, 2.5])) : exp2 + r.pick([-3, -2, 1, 2, 4]);
    var opts = ['§Probably fair: about ' + exp2 + ' sixes were expected, and ' + got + ' is close to that', '§Probably biased: about ' + exp2 + ' sixes were expected, and ' + got + ' is far more', '§Definitely biased: a fair dice would give exactly ' + exp2 + ' sixes', '§Impossible to say anything without more rolls'], ans = kind ? 1 : 0;
    return mcq(r, 'A dice is rolled ' + n + ' times and lands on six ' + got + ' times. What does this suggest about the dice?', opts[ans], opts.filter(function (o, i) { return i !== ans; }),
      ['For a fair dice the expected number of sixes is ' + K(fr(1, 6) + ' × ' + n + ' = ' + exp2) + '.', kind ? got + ' is about ' + d2(got / exp2).toFixed(1) + ' times the expected number, which is too big a difference to be chance.' : 'Results from an experiment are rarely exactly the expected number. ' + got + ' is close enough to ' + exp2 + '.', b(opts[ans].slice(1))], 'How many sixes would a fair dice be expected to give?');
  }
  /* ---------- problem solving ---------- */
  function reliable(tier, r) {
    var names = r.shuffle(Q.NAMES.slice()).slice(0, 3), ns = r.shuffle([10, 20, 50, 100, 200, 500, 1000]).slice(0, 3), mx = Math.max.apply(null, ns), who = names[ns.indexOf(mx)];
    return mcq(r, 'Three students each estimate the probability that a biased coin lands on heads. ' + names.map(function (nm, i) { return nm + ' throws it ' + ns[i] + ' times'; }).join('. ') + '.<br>Whose estimate is likely to be the most reliable?', '§' + who, names.filter(function (nm) { return nm !== who; }).map(function (nm) { return '§' + nm; }).concat(['§They are all equally reliable']),
      ['The more trials there are, the closer the relative frequency is likely to be to the true probability.', who + ' did the most throws: ' + f(mx) + '.', b(who)], 'Who did the most throws?');
  }
  function estimateBag(tier, r) {
    var T = r.pick([10, 20, 25, 40]), red = r.int(2, T - 3), k = r.pick([2, 4, 5]), draws = T * k;
    return { text: 'A bag contains ' + T + ' counters, some of them red. A counter is taken at random, its colour is noted, and it is put back. This is done ' + draws + ' times, and a red counter comes out ' + red * k + ' times.<br>Estimate the number of red counters in the bag.', kind: 'number', answer: red,
      steps: ['Estimated probability of red: ' + K(fr(red * k, draws)) + '.', 'Estimated number of red counters: ' + K(fr(red * k, draws) + ' × ' + T), b(red)], hint: function () { return 'Use the results to estimate the probability of red, then apply it to the ' + T + ' counters.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Relative frequency', gens: [relFreq, expected] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Fair or biased?', gens: [scaleUp, biased] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Reliable estimates', gens: [reliable, estimateBag] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
