/* Question generators for 17.3 Limits of accuracy. */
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
  function fx(n, places) { return (n / Math.pow(10, places)).toFixed(places); }
  function num(n, places) { return Number((n / Math.pow(10, places)).toFixed(places)); }
  function trim(n, places) { var s = fx(n, places); return s.indexOf('.') === -1 ? s : s.replace(/0+$/, '').replace(/\.$/, ''); }
  function I(s) { return '<i>' + s + '</i>'; }
  // a measurement given to some accuracy: value v (in units of 10^-p), accuracy step a (same units); bounds are v ± a/2
  var ACC = [{ words: 'the nearest centimetre', unit: 'cm', p: 0, step: 1 }, { words: 'the nearest 10 metres', unit: 'm', p: 0, step: 10 }, { words: '1 decimal place', unit: 'kg', p: 1, step: 1 }, { words: 'the nearest gram', unit: 'g', p: 0, step: 1 }, { words: 'the nearest 100 ml', unit: 'ml', p: 0, step: 100 }, { words: '2 decimal places', unit: 's', p: 2, step: 1 }, { words: 'the nearest 0.5 cm', unit: 'cm', p: 1, step: 5 }];
  function measure(tier, r) {
    var a = r.pick(ACC.slice(0, tier === 'H' ? 7 : 5)), v = r.int(12, 98) * a.step + (a.step === 1 && a.p ? r.int(100, 900) : 0);
    // bounds need one more decimal place than the measurement
    var noun = { cm: 'length', m: 'distance', kg: 'mass', g: 'mass', ml: 'volume', s: 'time' }[a.unit];
    return { noun: noun, a: a, v: v, shown: fx(v, a.p), lo: v * 10 - a.step * 5, hi: v * 10 + a.step * 5, bp: a.p + 1, half: trim(a.step * 5, a.p + 1) };
  }
  /* ---------- fluency ---------- */
  function lower(tier, r) {
    var mq = measure(tier, r), up = r.bool();
    return { text: 'A measurement is given as ' + mq.shown + ' ' + mq.a.unit + ', correct to ' + mq.a.words + '.<br>What is the ' + b(up ? 'upper' : 'lower') + ' bound?', kind: 'number', unit: mq.a.unit, decimal: true, answer: num(up ? mq.hi : mq.lo, mq.bp),
      steps: ['The measurement could be up to half a rounding unit either side. Half of the rounding unit is ' + mq.half + ' ' + mq.a.unit + '.', (up ? 'Upper bound: ' + K(mq.shown + ' + ' + mq.half) : 'Lower bound: ' + K(mq.shown + ' − ' + mq.half)), b(num(up ? mq.hi : mq.lo, mq.bp)) + ' ' + mq.a.unit], hint: function (given) { return Math.abs(given - num(up ? mq.lo : mq.hi, mq.bp)) < 1e-9 ? 'That is the ' + (up ? 'lower' : 'upper') + ' bound.' : 'Find half of the rounding unit, then ' + (up ? 'add' : 'subtract') + ' it.'; } };
  }
  function interval(tier, r) {
    var mq = measure(tier, r), lo = trim(mq.lo, mq.bp), hi = trim(mq.hi, mq.bp), x = I('x');
    return mcq(r, 'A ' + mq.noun + ' ' + x + ' is ' + mq.shown + ' ' + mq.a.unit + ', correct to ' + mq.a.words + '.<br>Which is the correct error interval for ' + x + '?', '§' + lo + ' ≤ ' + x + ' &lt; ' + hi, ['§' + lo + ' &lt; ' + x + ' ≤ ' + hi, '§' + lo + ' ≤ ' + x + ' ≤ ' + hi, '§' + trim(mq.v * 10 - mq.a.step * 10, mq.bp) + ' ≤ ' + x + ' &lt; ' + trim(mq.v * 10 + mq.a.step * 10, mq.bp)],
      ['The bounds are half a rounding unit either side: ' + lo + ' and ' + hi + '.', 'The lower bound itself rounds up to ' + mq.shown + ', so it is included (≤). The upper bound would round up to the next value, so it is not included (&lt;).', b(lo + ' ≤ ' + x + ' &lt; ' + hi)], 'The lower bound is included, the upper bound is not.');
  }
  function truncated(tier, r) {
    var p = r.int(0, 1), v = r.int(12, 98) * (p ? 10 : 1) + (p ? r.int(1, 9) : 0), x = I('x');
    return mcq(r, 'A number ' + x + ' is ' + b('truncated') + ' to ' + (p ? '1 decimal place' : 'a whole number') + ', giving ' + fx(v, p) + '.<br>Which is the correct error interval for ' + x + '?', '§' + fx(v, p) + ' ≤ ' + x + ' &lt; ' + fx(v + 1, p), ['§' + trim(v * 10 - 5, p + 1) + ' ≤ ' + x + ' &lt; ' + trim(v * 10 + 5, p + 1), '§' + fx(v - 1, p) + ' &lt; ' + x + ' ≤ ' + fx(v, p), '§' + fx(v, p) + ' ≤ ' + x + ' ≤ ' + fx(v + 1, p)],
      ['Truncating cuts off the extra digits without rounding, so the number can only have been made smaller, never bigger.', 'The original was at least ' + fx(v, p) + ' and less than ' + fx(v + 1, p) + '.', b(fx(v, p) + ' ≤ ' + x + ' &lt; ' + fx(v + 1, p))], 'Truncation only ever removes digits, so the true value is not below the truncated one.');
  }
  /* ---------- reasoning ---------- */
  function couldBe(tier, r) {
    var mq = measure(tier, r), inside = r.bool(), val = inside ? mq.lo + r.int(0, mq.a.step * 10 - 1) : (r.bool() ? mq.hi + r.int(0, 3) : mq.lo - r.int(1, 4));
    var txt = trim(val, mq.bp);
    return mcq(r, 'A ' + mq.noun + ' is recorded as ' + mq.shown + ' ' + mq.a.unit + ', correct to ' + mq.a.words + '.<br>Could the actual value be ' + txt + ' ' + mq.a.unit + '?', inside ? '§Yes, it is within the bounds' : '§No, it is outside the bounds', [inside ? '§No, it is outside the bounds' : '§Yes, it is within the bounds', '§It is impossible to tell'],
      ['The bounds are ' + trim(mq.lo, mq.bp) + ' and ' + trim(mq.hi, mq.bp) + ': ' + trim(mq.lo, mq.bp) + ' ≤ value &lt; ' + trim(mq.hi, mq.bp) + '.', txt + ' is ' + (inside ? 'in that range' : (val >= mq.hi ? (val === mq.hi ? 'equal to the upper bound, which is not included' : 'above the upper bound') : 'below the lower bound')) + '.', inside ? b('Yes') + ', it would round to ' + mq.shown + '.' : b('No') + ', it would not round to ' + mq.shown + '.'], 'Work out the lower and upper bounds first.');
  }
  function accuracyOf(tier, r) {
    var t = r.pick([['12.5', '12.45', '12.55', '1 decimal place', ['the nearest whole number', '2 decimal places', 'the nearest 0.5']], ['340', '335', '345', 'the nearest 10', ['the nearest 100', 'the nearest whole number', 'the nearest 5']], ['7', '6.5', '7.5', 'the nearest whole number', ['1 decimal place', 'the nearest 10', 'the nearest 0.5']], ['2500', '2450', '2550', 'the nearest 100', ['the nearest 1000', 'the nearest 10', 'the nearest 50']], ['0.84', '0.835', '0.845', '2 decimal places', ['1 decimal place', '3 decimal places', 'the nearest whole number']]]);
    return mcq(r, 'A value recorded as ' + t[0] + ' has a lower bound of ' + t[1] + ' and an upper bound of ' + t[2] + '.<br>To what accuracy was it rounded?', '§To ' + t[3], t[4].map(function (x) { return '§To ' + x; }),
      ['The gap between the bounds is the size of the rounding unit: ' + K(t[2] + ' − ' + t[1] + ' = ' + Math.round((Number(t[2]) - Number(t[1])) * 1000) / 1000), 'So the value was rounded in steps of ' + Math.round((Number(t[2]) - Number(t[1])) * 1000) / 1000 + '.', b('To ' + t[3])], 'Subtract the lower bound from the upper bound.');
  }
  function perimeterBound(tier, r) {
    var l = r.int(6, 20), w = r.int(3, 12), up = r.bool(), ans = up ? 2 * (l + w) + 2 : 2 * (l + w) - 2;
    return { text: 'A rectangle measures ' + l + ' cm by ' + w + ' cm, each correct to the nearest centimetre.<br>What is the ' + b(up ? 'upper' : 'lower') + ' bound of its perimeter?', kind: 'number', unit: 'cm', answer: ans,
      steps: ['Use the ' + (up ? 'upper' : 'lower') + ' bound of each side: ' + (up ? l + 0.5 : l - 0.5) + ' cm and ' + (up ? w + 0.5 : w - 0.5) + ' cm.', K('2 × (' + (up ? l + 0.5 : l - 0.5) + ' + ' + (up ? w + 0.5 : w - 0.5) + ') = 2 × ' + (up ? l + w + 1 : l + w - 1)), b(ans) + ' cm'], hint: function (given) { return given === 2 * (l + w) + (up ? 1 : -1) ? 'Each of the four sides can be 0.5 cm ' + (up ? 'longer' : 'shorter') + '.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function areaBound(tier, r) {
    var l = r.int(4, 15), w = r.int(2, 9), up = r.bool(), L = up ? l * 10 + 5 : l * 10 - 5, W = up ? w * 10 + 5 : w * 10 - 5;
    return { text: 'A rectangle measures ' + l + ' cm by ' + w + ' cm, each correct to the nearest centimetre.<br>What is the ' + b(up ? 'upper' : 'lower') + ' bound of its area?', kind: 'number', unit: 'cm²', calc: true, decimal: true, answer: num(L * W, 2),
      steps: ['For the ' + (up ? 'largest' : 'smallest') + ' area, both sides are as ' + (up ? 'long' : 'short') + ' as possible: ' + fx(L, 1) + ' cm and ' + fx(W, 1) + ' cm.', K(fx(L, 1) + ' × ' + fx(W, 1) + ' = ' + b(num(L * W, 2))) + ' cm²'], hint: function (given) { return given === l * w ? 'That uses the rounded values. Use the bounds of each side.' : null; } };
  }
  function shelf(tier, r) {
    var n = r.int(4, 12), w = r.int(12, 45), total = n * w, shelfLen = total + r.pick([1, 2, 3]), worst = n * (w * 10 + 5);
    var fits = worst <= shelfLen * 10 - 5;
    return mcq(r, 'Each box is ' + w + ' cm wide, correct to the nearest centimetre. A shelf is ' + shelfLen + ' cm long, correct to the nearest centimetre.<br>Is it certain that ' + n + ' boxes will fit side by side on the shelf?', fits ? '§Yes, even in the worst case they fit' : '§No, the boxes could be too wide in total', [fits ? '§No, the boxes could be too wide in total' : '§Yes, even in the worst case they fit', '§Yes, because ' + n + ' × ' + w + ' = ' + total + ' is less than ' + shelfLen],
      ['Worst case: the boxes are as wide as possible and the shelf is as short as possible.', 'Widest boxes: ' + K(n + ' × ' + (w + 0.5) + ' = ' + worst / 10) + ' cm. Shortest shelf: ' + (shelfLen - 0.5) + ' cm.', fits ? b('Yes') + ': ' + worst / 10 + ' is not more than ' + (shelfLen - 0.5) + '.' : b('No') + ': ' + worst / 10 + ' is more than ' + (shelfLen - 0.5) + ', so they might not fit.'], 'Use the upper bound for the boxes and the lower bound for the shelf.');
  }
  function speedBound(tier, r) {
    if (tier !== 'H') { var n = r.int(3, 9), w = r.int(15, 60), up = r.bool();
      return { text: n + ' identical parcels each have a mass of ' + w + ' kg, correct to the nearest kilogram.<br>What is the ' + b(up ? 'greatest' : 'least') + ' possible total mass?', kind: 'number', unit: 'kg', decimal: true, answer: n * (w * 10 + (up ? 5 : -5)) / 10,
        steps: ['Each parcel could be ' + (up ? 'as heavy as ' + (w + 0.5) : 'as light as ' + (w - 0.5)) + ' kg' + (up ? ' (the upper bound)' : '') + '.', K(n + ' × ' + (up ? w + 0.5 : w - 0.5) + ' = ' + b(n * (w * 10 + (up ? 5 : -5)) / 10)) + ' kg'], hint: function () { return 'Find the bound for one parcel, then multiply.'; } }; }
    var t = r.pick([4, 5, 8, 10, 20]), sp = r.int(4, 12), dist = sp * t, D = dist * 10 + 5, T = t * 10 - 5, ans = D / T;
    return { text: 'A distance is ' + dist + ' m, correct to the nearest metre. The time taken is ' + t + ' s, correct to the nearest second.<br>What is the upper bound of the average speed? Give your answer to 2 decimal places.', kind: 'number', unit: 'm/s', calc: true, tol: 0.006, answer: Math.round(ans * 100) / 100,
      steps: ['Speed = distance ÷ time. For the greatest speed, use the greatest distance and the ' + b('least') + ' time.', 'Upper bound of distance: ' + fx(D, 1) + ' m. Lower bound of time: ' + fx(T, 1) + ' s.', K(fx(D, 1) + ' ÷ ' + fx(T, 1) + ' = ' + ans.toFixed(4) + '…') + ', which is ' + b(Math.round(ans * 100) / 100) + ' m/s'], hint: function (given) { return Math.abs(given - Math.round((dist * 10 + 5) / (t * 10 + 5) * 100) / 100) < 0.006 ? 'Dividing by a smaller number gives a bigger answer. Use the lower bound of the time.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Bounds and error intervals', gens: [lower, interval, truncated] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Inside or outside the bounds?', gens: [couldBe, accuracyOf, perimeterBound] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Bounds in calculations', gens: [areaBound, shelf, speedBound] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
