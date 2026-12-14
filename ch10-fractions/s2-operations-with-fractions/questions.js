/* Question generators for 10.2 Operations with fractions: add, subtract,
   multiply and divide, including mixed numbers at Higher. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, calc = Q.calc, fr = Q.frac;
  var DENS = [2, 3, 4, 5, 6, 8, 10, 12];
  function red(n, d) { var h = Q.gcd(n, d); return { n: n / h, d: d / h }; }
  function proper(r, dens) { var d, n; do { d = r.pick(dens || DENS); n = r.int(1, d - 1); } while (Q.gcd(n, d) !== 1); return { n: n, d: d }; }
  function two(r, dens) { var x, y; do { x = proper(r, dens); y = proper(r, dens); } while (x.d === y.d); return [x, y]; }
  function show(x) { return x.d === 1 ? String(x.n) : fr(x.n, x.d); }
  // "= 7/4 = 1 3/4" style ending that always names the simplest improper fraction
  function finish(raw) {
    var s = red(raw.n, raw.d), out = '';
    if (s.n !== raw.n) out += ' = ' + show(s);
    if (s.n > s.d && s.d !== 1) out += ' = ' + Q.mixed(s.n, s.d);
    return { s: s, text: out };
  }
  function mixedPart(r) { var p = proper(r, [2, 3, 4, 5, 6, 8]), w = r.int(1, 3); return { n: w * p.d + p.n, d: p.d }; }
  function eq(given, n, d) { return Math.abs(given - n / d) < 1e-9; }

  function addSteps(x, y, sign) {
    var L = Q.lcm(x.d, y.d), a = x.n * (L / x.d), c = y.n * (L / y.d), top = sign > 0 ? a + c : a - c, fin = finish({ n: top, d: L });
    return {
      answer: fin.s, wrongTops: red(Math.abs(x.n + sign * y.n) || 1, x.d + y.d),
      steps: ['The denominators are different, so find a common denominator. The lowest common multiple of ' + x.d + ' and ' + y.d + ' is ' + L + '.',
        'Rewrite each fraction with denominator ' + L + ': ' + show(x) + ' = ' + fr(a, L) + ' and ' + show(y) + ' = ' + fr(c, L),
        (sign > 0 ? 'Add' : 'Subtract') + ' the numerators and keep the denominator: ' + fr(a, L) + (sign > 0 ? ' + ' : ' − ') + fr(c, L) + ' = ' + fr(top, L),
        'Answer: ' + fr(top, L) + fin.text + (fin.text ? '' : ', which is already in its simplest form') + '. So the result is ' + b(show(fin.s)) + '.']
    };
  }

  /* ---------- fluency ---------- */
  function addSub(tier, r) {
    // Higher always uses mixed numbers; Foundation meets them about one time in four.
    var H = tier === 'H' || r.int(1, 4) === 1, sign = r.bool() ? 1 : -1, x, y, pre = [];
    if (H) {
      do { x = mixedPart(r); y = mixedPart(r); } while (x.d === y.d || (sign < 0 && x.n * y.d <= y.n * x.d));
      pre = ['Change the mixed numbers to improper fractions: ' + Q.mixed(x.n, x.d) + ' = ' + show(x) + ' and ' + Q.mixed(y.n, y.d) + ' = ' + show(y)];
    } else {
      var t = two(r); x = t[0]; y = t[1];
      if (sign < 0 && x.n * y.d < y.n * x.d) { var tmp = x; x = y; y = tmp; }
    }
    var w = addSteps(x, y, sign);
    return {
      text: 'Work out ' + (H ? Q.mixed(x.n, x.d) : show(x)) + (sign > 0 ? ' + ' : ' − ') + (H ? Q.mixed(y.n, y.d) : show(y)), kind: 'fraction', answer: w.answer, steps: pre.concat(w.steps),
      hint: function (given) { return !H && eq(given, w.wrongTops.n, w.wrongTops.d) ? 'You cannot add or subtract the denominators. The parts must be the same size first, so use a common denominator.' : null; }
    };
  }

  function multiply(tier, r) {
    var H = tier === 'H' || r.int(1, 4) === 1, x, y, pre = [], whole = !H && r.int(1, 3) === 1;
    if (H) { x = mixedPart(r); y = r.bool() ? mixedPart(r) : proper(r); pre = ['Change any mixed numbers to improper fractions: ' + Q.mixed(x.n, x.d) + ' = ' + show(x) + (y.n > y.d ? ' and ' + Q.mixed(y.n, y.d) + ' = ' + show(y) : '')]; }
    else if (whole) { x = { n: r.int(2, 9), d: 1 }; y = proper(r); pre = ['Write the whole number as a fraction: ' + x.n + ' = ' + fr(x.n, 1)]; }
    else { var t = two(r); x = t[0]; y = t[1]; }
    var raw = { n: x.n * y.n, d: x.d * y.d }, fin = finish(raw);
    return {
      text: 'Work out ' + (H ? Q.mixed(x.n, x.d) : show(x)) + ' × ' + (H && y.n > y.d ? Q.mixed(y.n, y.d) : show(y)), kind: 'fraction', answer: fin.s,
      steps: pre.concat(['Multiply the numerators together and the denominators together: ' + fr(x.n + ' × ' + y.n, x.d + ' × ' + y.d) + ' = ' + fr(raw.n, raw.d), 'Answer: ' + fr(raw.n, raw.d) + fin.text + '. So the result is ' + b(show(fin.s)) + '.']),
      hint: function (given) { return whole && eq(given, x.n * y.n, x.n * y.d) ? 'Only the numerator is multiplied by the whole number. ' + x.n + ' is ' + x.n + '/1, not ' + x.n + '/' + x.n + '.' : null; }
    };
  }

  function divide(tier, r) {
    var H = tier === 'H', x, y, pre = [], byWhole = !H && r.int(1, 3) === 1;
    if (H) { x = mixedPart(r); y = proper(r); pre = ['Change the mixed number to an improper fraction: ' + Q.mixed(x.n, x.d) + ' = ' + show(x)]; }
    else if (byWhole) { x = proper(r); y = { n: r.int(2, 6), d: 1 }; pre = ['Write the whole number as a fraction: ' + y.n + ' = ' + fr(y.n, 1)]; }
    else { var t = two(r); x = t[0]; y = t[1]; }
    var raw = { n: x.n * y.d, d: x.d * y.n }, fin = finish(raw);
    return {
      text: 'Work out ' + (H ? Q.mixed(x.n, x.d) : show(x)) + ' ÷ ' + show(y), kind: 'fraction', answer: fin.s,
      steps: pre.concat(['Dividing by a fraction is the same as multiplying by its reciprocal. Turn the second fraction upside down and multiply: ' + fr(x.n, x.d) + ' × ' + fr(y.d, y.n), 'Multiply the numerators and the denominators: ' + fr(x.n + ' × ' + y.d, x.d + ' × ' + y.n) + ' = ' + fr(raw.n, raw.d), 'Answer: ' + fr(raw.n, raw.d) + fin.text + '. So the result is ' + b(show(fin.s)) + '.']),
      hint: function (given) {
        if (eq(given, x.n * y.n, x.d * y.d)) return 'That is the answer to the multiplication. For a division, turn the second fraction upside down first.';
        if (eq(given, x.d * y.n, x.n * y.d)) return 'Turn only the second fraction upside down, not the first.';
        return null;
      }
    };
  }

  /* ---------- reasoning ---------- */
  function mistake(tier, r) {
    var t = two(r, [2, 3, 4, 5, 6, 8]), x = t[0], y = t[1], name = r.pick(Q.NAMES), w = addSteps(x, y, 1);
    return {
      text: name + ' says ' + show(x) + ' + ' + show(y) + ' = ' + fr(x.n + y.n, x.d + y.d) + ', because ' + calc(x.n + ' + ' + y.n + ' = ' + (x.n + y.n)) + ' and ' + calc(x.d + ' + ' + y.d + ' = ' + (x.d + y.d)) + '.<br>' + name + ' is wrong. What is the correct answer?', kind: 'fraction', answer: w.answer,
      steps: [name + ' added the denominators. That cannot be right: ' + fr(x.n + y.n, x.d + y.d) + ' is smaller than ' + (x.n * y.d > y.n * x.d ? show(x) : show(y)) + ', but adding should make the total bigger. Parts can only be added when they are the same size.'].concat(w.steps),
      hint: function (given) { return eq(given, x.n + y.n, x.d + y.d) ? 'That is ' + name + '’s answer. Use a common denominator.' : null; }
    };
  }

  function greaterThanOne(tier, r) {
    function val(e) { return e.v.n / e.v.d; }
    function make(kind) {
      var t = two(r, [2, 3, 4, 5, 6, 8]), x = t[0], y = t[1], v, sym;
      if (kind === 'add') { v = red(x.n * y.d + y.n * x.d, x.d * y.d); sym = ' + '; }
      else if (kind === 'sub') { if (x.n * y.d < y.n * x.d) { var s = x; x = y; y = s; } v = red(x.n * y.d - y.n * x.d, x.d * y.d); sym = ' − '; }
      else if (kind === 'mul') { v = red(x.n * y.n, x.d * y.d); sym = ' × '; }
      else { v = red(x.n * y.d, x.d * y.n); sym = ' ÷ '; }
      return { html: show(x) + sym + show(y), v: v, kind: kind };
    }
    var right, wrong, tries = 0;
    do { right = make(r.pick(['add', 'div'])); } while (val(right) <= 1 && tries++ < 200);
    do {
      wrong = [make('mul'), make('sub'), make(r.pick(['add', 'div']))];
    } while ((wrong.some(function (e) { return val(e) >= 1 || val(e) <= 0; }) || new Set(wrong.concat([right]).map(function (e) { return e.html; })).size < 4) && tries++ < 2000);
    var opts = r.shuffle([right].concat(wrong));
    return {
      text: 'Which calculation has an answer ' + b('greater than 1') + '?', kind: 'choice', answer: opts.indexOf(right), choices: opts.map(function (e) { return e.html; }),
      steps: opts.map(function (e) { return e.html + ' = ' + show(e.v) + (val(e) > 1 ? ' = ' + Q.mixed(e.v.n, e.v.d) + ', which is ' + b('greater than 1') + '.' : ', which is less than 1.'); }).concat(['Only ' + right.html + ' is greater than 1. Its value is ' + b(show(right.v)) + '.', 'Useful to notice: multiplying two fractions that are each less than 1 always gives an answer less than both. Dividing by a fraction less than 1 makes a number bigger.'].slice(0, 2)),
      hint: function () { return 'Work each one out, or estimate: is each fraction more or less than a half?'; }
    };
  }

  function missingFrac(tier, r) {
    var t = two(r, [2, 3, 4, 5, 6, 8]), x = t[0], y = t[1], type = tier === 'H' && r.bool() ? 'mul' : r.pick(['add', 'sub']), res, text, steps;
    if (type === 'add') {
      var w = addSteps(x, y, 1); res = w.answer; text = Q.box + ' + ' + show(y) + ' = ' + show(res);
      var back = addSteps(res, y, -1);
      steps = ['Undo the addition with its inverse: subtract ' + show(y) + ' from ' + show(res) + '.'].concat(back.steps); x = back.answer;
    } else if (type === 'sub') {
      if (x.n * y.d < y.n * x.d) { var s = x; x = y; y = s; }
      res = addSteps(x, y, -1).answer; text = Q.box + ' − ' + show(y) + ' = ' + show(res);
      var fwd = addSteps(res, y, 1);
      steps = ['Undo the subtraction with its inverse: add ' + show(y) + ' to ' + show(res) + '.'].concat(fwd.steps); x = fwd.answer;
    } else {
      res = red(x.n * y.n, x.d * y.d); text = Q.box + ' × ' + show(y) + ' = ' + show(res);
      var raw = { n: res.n * y.d, d: res.d * y.n }, fin = finish(raw);
      steps = ['Undo the multiplication with its inverse: divide ' + show(res) + ' by ' + show(y) + '.', 'To divide, multiply by the reciprocal: ' + show(res) + ' × ' + fr(y.d, y.n) + ' = ' + fr(raw.n, raw.d), 'Answer: ' + fr(raw.n, raw.d) + fin.text + '. So the missing fraction is ' + b(show(fin.s)) + '.']; x = fin.s;
    }
    return { text: 'Find the missing fraction.<br>' + text, kind: 'fraction', answer: x, steps: steps, hint: function () { return 'Use the inverse operation, just as you would with whole numbers.'; } };
  }

  /* ---------- problem solving ---------- */
  function total(tier, r) {
    var t = two(r), x = t[0], y = t[1], w = addSteps(x, y, 1);
    return { text: 'A recipe uses ' + show(x) + ' kg of flour and ' + show(y) + ' kg of sugar.<br>What is the total mass of flour and sugar?', kind: 'fraction', unit: 'kg', answer: w.answer,
      steps: ['A total means add: ' + show(x) + ' + ' + show(y)].concat(w.steps), hint: function (given) { return eq(given, w.wrongTops.n, w.wrongTops.d) ? 'Use a common denominator before adding.' : null; } };
  }
  function left(tier, r) {
    var t = two(r), x = t[0], y = t[1]; if (x.n * y.d < y.n * x.d) { var s = x; x = y; y = s; }
    var w = addSteps(x, y, -1);
    return { text: 'A water tank is ' + show(x) + ' full. Then ' + show(y) + ' of a full tank is used.<br>What fraction of the tank is full now?', kind: 'fraction', answer: w.answer,
      steps: ['Water has been taken away, so subtract: ' + show(x) + ' − ' + show(y)].concat(w.steps), hint: function () { return 'Subtract the fraction used from the fraction that was there. Use a common denominator.'; } };
  }
  function pieces(tier, r) {
    var p, L, k;
    do { p = r.pick([[1, 2], [1, 4], [3, 4], [2, 3], [2, 5], [3, 5], [3, 8], [5, 8], [1, 3], [4, 5]]); L = r.int(2, tier === 'H' ? 15 : 9); k = L * p[1] / p[0]; } while (k % 1 !== 0);
    return { text: 'A ribbon is ' + L + ' m long. It is cut into pieces that are each ' + fr(p[0], p[1]) + ' m long.<br>How many pieces are there?', kind: 'number', unit: 'pieces', answer: k,
      steps: ['“How many of these fit into that” is a division: ' + calc(L + ' ÷') + ' ' + fr(p[0], p[1]), 'Multiply by the reciprocal instead: ' + fr(L, 1) + ' × ' + fr(p[1], p[0]) + ' = ' + fr(L * p[1], p[0]), calc(L * p[1] + ' ÷ ' + p[0] + ' = ' + k) + ', so there are ' + b(k) + ' pieces.'],
      hint: function (given) { return eq(given, L * p[0], p[1]) ? 'That is ' + L + ' multiplied by the fraction. The pieces are shorter than 1 m, so there must be more than ' + L + ' of them.' : null; } };
  }
  function ofOf(tier, r) {
    if (tier === 'H') {
      var x = mixedPart(r), y = mixedPart(r), raw = { n: x.n * y.n, d: x.d * y.d }, fin = finish(raw);
      return { text: 'A rectangular rug is ' + Q.mixed(x.n, x.d) + ' m long and ' + Q.mixed(y.n, y.d) + ' m wide.<br>What is its area?', kind: 'fraction', unit: 'm²', answer: fin.s,
        steps: ['Area of a rectangle is length × width: ' + Q.mixed(x.n, x.d) + ' × ' + Q.mixed(y.n, y.d), 'Change to improper fractions: ' + show(x) + ' × ' + show(y), 'Multiply numerators and denominators: ' + fr(raw.n, raw.d), 'Answer: ' + fr(raw.n, raw.d) + fin.text + ' m². So the area is ' + b(show(fin.s)) + ' m².'],
        hint: function () { return 'Change both mixed numbers to improper fractions before multiplying. Multiplying the whole numbers and the fractions separately does not work.'; } };
    }
    var t = two(r, [2, 3, 4, 5, 6]), a = t[0], c = t[1], raw2 = { n: a.n * c.n, d: a.d * c.d }, fin2 = finish(raw2);
    return { text: show(a) + ' of a pizza is left. Sam eats ' + show(c) + ' of what is left.<br>What fraction of the whole pizza does Sam eat?', kind: 'fraction', answer: fin2.s,
      steps: ['“Of” means multiply: ' + show(c) + ' of ' + show(a) + ' is ' + show(c) + ' × ' + show(a), 'Multiply numerators and denominators: ' + fr(c.n + ' × ' + a.n, c.d + ' × ' + a.d) + ' = ' + fr(raw2.n, raw2.d), 'Answer: ' + fr(raw2.n, raw2.d) + fin2.text + '. So Sam eats ' + b(show(fin2.s)) + ' of the whole pizza.'],
      hint: function (given) { return eq(given, c.n, c.d) ? 'Sam eats that fraction of what is left, not of the whole pizza.' : null; } };
  }

  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Add, subtract, multiply, divide', gens: [addSub, multiply, divide] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Find mistakes and work backwards', gens: [mistake, greaterThanOne, missingFrac] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Choose the operation', gens: [total, left, pieces, ofOf] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
