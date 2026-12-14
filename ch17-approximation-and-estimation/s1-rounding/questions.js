/* Question generators for 17.1 Rounding. */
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
  // Decimals are held as a whole number N with p decimal places, so all rounding is exact integer arithmetic.
  function d(n, places) { var s = (n / Math.pow(10, places)).toFixed(places); return s.indexOf('.') === -1 ? s : s.replace(/0+$/, '').replace(/\.$/, ''); }
  function fx(n, places) { return (n / Math.pow(10, places)).toFixed(places); }        // keeps trailing zeros
  function num(n, places) { return Number((n / Math.pow(10, places)).toFixed(places)); }
  function sep(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function roundInt(N, drop) { var k = Math.pow(10, drop); return Math.round(N / k) * k; }   // round N to the nearest 10^drop (halves go up)
  function I(s) { return '<i>' + s + '</i>'; }
  var ORD = ['', 'first', 'second', 'third', 'fourth'];
  /* ---------- fluency ---------- */
  function nearest(tier, r) {
    var k = r.int(1, tier === 'H' ? 4 : 3), unit = Math.pow(10, k), N = r.int(unit, tier === 'H' ? 999999 : 99999), ans = roundInt(N, k), digit = Math.floor(N / (unit / 10)) % 10;
    if (N % unit === 0) N += r.int(1, unit - 1), ans = roundInt(N, k), digit = Math.floor(N / (unit / 10)) % 10;
    var lo = Math.floor(N / unit) * unit;
    return { text: 'Round ' + sep(N) + ' to the nearest ' + sep(unit) + '.', kind: 'number', answer: ans,
      steps: [sep(N) + ' lies between ' + sep(lo) + ' and ' + sep(lo + unit) + '.', 'Look at the next digit along, the ' + ['', 'ones', 'tens', 'hundreds', 'thousands'][k] + ' digit: it is ' + digit + '. ' + (digit >= 5 ? '5 or more, so round up.' : 'Less than 5, so round down.'), b(ans) + (ans >= 1000 ? ' (' + sep(ans) + ')' : '')], hint: function (given) { return given === lo + unit || given === lo ? 'Check the deciding digit: 5 or more rounds up.' : 'The answer must be a multiple of ' + sep(unit) + '.'; } };
  }
  function decimalPlaces(tier, r) {
    var p = r.int(3, 4), k = r.int(1, tier === 'H' ? 3 : 2); if (k >= p) k = p - 1;
    var N = r.int(1, 99) * Math.pow(10, p) + r.int(1, Math.pow(10, p) - 1); if (N % 10 === 0) N += r.int(1, 9);
    var R = Math.round(N / Math.pow(10, p - k)), digit = Math.floor(N / Math.pow(10, p - k - 1)) % 10;
    return { text: 'Round ' + fx(N, p) + ' to ' + k + ' decimal place' + (k > 1 ? 's' : '') + '.', kind: 'number', decimal: true, answer: num(R, k),
      steps: ['Keep ' + k + ' digit' + (k > 1 ? 's' : '') + ' after the decimal point. The deciding digit is the next one, the ' + ORD[k + 1] + ' decimal place: ' + digit + '.', digit >= 5 ? '5 or more, so the last kept digit goes up by one.' : 'Less than 5, so the kept digits stay as they are.', b(num(R, k)) + (fx(R, k) !== String(num(R, k)) ? ', written ' + fx(R, k) + ' to show it is correct to ' + k + ' decimal place' + (k > 1 ? 's' : '') : '')], hint: function () { return 'Find the digit in decimal place ' + (k + 1) + '. Is it 5 or more?'; } };
  }
  function sigFigs(tier, r) {
    var s = r.int(1, tier === 'H' ? 3 : 2), L = r.int(s + 1, 5), N = r.int(Math.pow(10, L - 1), Math.pow(10, L) - 1), p = tier === 'H' ? r.int(0, L + 1) : r.int(0, Math.min(2, L - 1));
    if (N % 10 === 0) N += r.int(1, 9);
    var Rn = roundInt(N, L - s), digit = Math.floor(N / Math.pow(10, L - s - 1)) % 10, shown = p > L - 1 ? (N / Math.pow(10, p)).toFixed(p) : fx(N, p);
    return { text: 'Round ' + shown + ' to ' + s + ' significant figure' + (s > 1 ? 's' : '') + '.', kind: 'number', answer: num(Rn, p),
      steps: ['Count significant figures from the first non-zero digit. Keep ' + s + ': the digits ' + String(N).slice(0, s) + '.', 'The deciding digit is the next one: ' + digit + '. ' + (digit >= 5 ? '5 or more, so round up.' : 'Less than 5, so round down.'), (p < L ? 'Fill the remaining places before the decimal point with zeros so the number keeps its size: ' : 'The zeros straight after the decimal point stay, to keep the number the same size: ') + b(num(Rn, p))], hint: function (given) { return Math.abs(given - Rn / Math.pow(10, L - s) ) < 1e-12 && L - s !== p ? 'The rounded number must be about the same size as the original. Keep the place value with zeros.' : 'Start counting at the first digit that is not zero.'; } };
  }
  /* ---------- reasoning ---------- */
  function whichRounds(tier, r) {
    var k = r.int(1, 2), base = r.int(11, 98), unit = Math.pow(10, 3 - k);      // numbers have 3 decimal places; target has k
    var target = base * unit + r.int(1, 9) * unit, opts = [target - Math.floor(unit / 2) + r.int(0, 2), target + Math.floor(unit / 2) + r.int(0, 3), target - Math.floor(unit / 2) - r.int(1, 4), target + unit];
    var okIdx = 0, labels = opts.map(function (v) { return '§' + fx(v, 3); });
    if (labels.filter(function (x, i) { return labels.indexOf(x) === i; }).length < 4) return whichRounds(tier, r);
    return mcq(r, 'Which of these numbers rounds to ' + fx(target / unit, k) + ' when rounded to ' + k + ' decimal place' + (k > 1 ? 's' : '') + '?', labels[0], labels.slice(1),
      ['Round each number to ' + k + ' decimal place' + (k > 1 ? 's' : '') + '.', opts.map(function (v) { return fx(v, 3) + ' → ' + fx(Math.round(v / unit), k); }).join(', ') + '.', 'Only ' + b(fx(opts[0], 3)) + ' gives ' + fx(target / unit, k) + '.'], 'Round each option and compare.');
  }
  function smallest(tier, r) {
    var k = r.int(1, 3), unit = Math.pow(10, k), n = r.int(2, 90) * unit, least = n - unit / 2, big = r.bool();
    return { text: 'A whole number rounds to ' + sep(n) + ' to the nearest ' + sep(unit) + '.<br>What is the ' + b(big ? 'largest' : 'smallest') + ' whole number it could be?', kind: 'number', answer: big ? n + unit / 2 - 1 : least,
      steps: ['Halfway down to the previous multiple of ' + sep(unit) + ' is ' + sep(least) + '. Halves round up, so ' + sep(least) + ' itself rounds to ' + sep(n) + '.', 'Halfway up to the next multiple is ' + sep(n + unit / 2) + ', which rounds up to ' + sep(n + unit) + ', so it is not included.', 'The ' + (big ? 'largest' : 'smallest') + ' whole number is ' + b(big ? n + unit / 2 - 1 : least) + '.'], hint: function (given) { return given === n + unit / 2 ? sep(n + unit / 2) + ' rounds up to ' + sep(n + unit) + '. Go one lower.' : null; } };
  }
  function truncate(tier, r) {
    var a = r.int(1, 9), c = r.int(5, 9), e = r.int(1, 9), whole = r.int(2, 40), N = whole * 1000 + a * 100 + c * 10 + e;
    return mcq(r, 'A calculator shows ' + fx(N, 3) + '. One student rounds it to 1 decimal place. Another truncates it (cuts it off) after 1 decimal place.<br>What do they get?', '§Rounded: ' + fx(Math.round(N / 100), 1) + ', truncated: ' + fx(Math.floor(N / 100), 1), ['§Rounded: ' + fx(Math.floor(N / 100), 1) + ', truncated: ' + fx(Math.round(N / 100), 1), '§Both get ' + fx(Math.floor(N / 100), 1), '§Both get ' + fx(Math.round(N / 100), 1)],
      ['Truncating just removes the unwanted digits: ' + fx(N, 3) + ' becomes ' + fx(Math.floor(N / 100), 1) + '.', 'Rounding looks at the next digit, ' + c + ', which is 5 or more, so the tenths digit goes up: ' + fx(Math.round(N / 100), 1) + '.', b('Rounded: ' + fx(Math.round(N / 100), 1) + ', truncated: ' + fx(Math.floor(N / 100), 1))], 'Truncating never rounds up.');
  }
  /* ---------- problem solving ---------- */
  function coaches(tier, r) {
    var seats = r.pick([48, 52, 53, 57]), people = r.int(120, 600); if (people % seats === 0) people += 7;
    return { text: people + ' people are going on a trip. Each coach has ' + seats + ' seats.<br>How many coaches are needed?', kind: 'number', answer: Math.ceil(people / seats),
      steps: [K(people + ' ÷ ' + seats + ' = ' + (people / seats).toFixed(2) + '…'), Math.floor(people / seats) + ' coaches would leave ' + (people - Math.floor(people / seats) * seats) + ' people behind, so round up, whatever the decimal part is.', b(Math.ceil(people / seats)) + ' coaches'], hint: function (given) { return given === Math.floor(people / seats) ? 'That leaves some people without a seat. Round up.' : null; } };
  }
  function share(tier, r) {
    var n = r.pick([3, 6, 7, 9, 11]), total = r.int(20, 200) * 100 + r.int(1, 99); if (total % n === 0) total += 1;
    var each = Math.round(total / n);
    return { text: 'A bill of £' + fx(total, 2) + ' is shared equally between ' + n + ' people.<br>How much does each person pay, to the nearest penny?', kind: 'number', prefix: '£', calc: true, answer: num(each, 2),
      steps: [K(fx(total, 2) + ' ÷ ' + n + ' = ' + (total / n / 100).toFixed(4) + '…'), 'Money is rounded to 2 decimal places. The third decimal place is ' + Math.floor(total / n * 10) % 10 + '.', b(num(each, 2)) + ', written £' + fx(each, 2)], hint: function () { return 'Divide, then round to 2 decimal places.'; } };
  }
  function attendance(tier, r) {
    var k = r.pick([2, 3]), unit = Math.pow(10, k), n = r.int(3, 60) * unit, other = r.int(3, 60) * unit;
    return { text: 'The attendance at one match was ' + sep(n) + ' and at another was ' + sep(other) + ', both rounded to the nearest ' + sep(unit) + '.<br>What is the greatest possible total attendance at the two matches?', kind: 'number', answer: n + other + unit - 2,
      steps: ['The largest whole number that rounds to ' + sep(n) + ' is ' + sep(n + unit / 2 - 1) + '.', 'The largest that rounds to ' + sep(other) + ' is ' + sep(other + unit / 2 - 1) + '.', K((n + unit / 2 - 1) + ' + ' + (other + unit / 2 - 1) + ' = ' + b(n + other + unit - 2))], hint: function (given) { return given === n + other + unit ? 'A number ending in exactly half the rounding unit rounds up, so the largest possible value is one less.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Round to a given accuracy', gens: [nearest, decimalPlaces, sigFigs] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What could it have been?', gens: [whichRounds, smallest, truncate] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Rounding in context', gens: [coaches, share, attendance] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
