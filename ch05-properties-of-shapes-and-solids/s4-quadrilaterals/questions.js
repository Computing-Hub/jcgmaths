/* Question generators for 5.4 Quadrilaterals. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  /* ---------- fluency ---------- */
  function missing(tier, r) {
    var a = r.int(60, 120), c = r.int(60, 120), d = r.int(50, 110), ans = 360 - a - c - d;
    return { text: 'Three angles of a quadrilateral are ' + a + '°, ' + c + '° and ' + d + '°.<br>What is the fourth angle?', kind: 'number', unit: '°', answer: ans,
      steps: ['The angles in any quadrilateral add up to 360°. (A diagonal splits it into two triangles: 2 × 180°.)', 'Add the three you know: ' + C(a + ' + ' + c + ' + ' + d + ' = ' + (a + c + d)), 'Subtract from 360: ' + C('360 − ' + (a + c + d) + ' = ' + b(ans)) + '°'], hint: function (given) { return given === 180 - a - c - d + 180 ? null : given === 540 - a - c - d ? 'Angles in a quadrilateral add up to 360°.' : 'Add the three angles, then subtract the total from 360°.'; } };
  }
  var PROPS = { 'Square': 'four equal sides and four right angles', 'Rectangle': 'four right angles, and opposite sides equal but not all four sides equal', 'Rhombus': 'four equal sides, opposite angles equal, and no right angles', 'Parallelogram': 'two pairs of parallel sides, no right angles, and sides that are not all equal', 'Trapezium': 'exactly one pair of parallel sides', 'Kite': 'two pairs of equal sides that are next to each other, and no parallel sides' };
  function identify(tier, r) {
    var keys = Object.keys(PROPS), t = r.pick(keys);
    return mcq(r, 'Which quadrilateral has ' + PROPS[t] + '?', '§' + t, r.shuffle(keys.filter(function (k) { return k !== t; })).slice(0, 3).map(function (k) { return '§' + k; }),
      ['Sort quadrilaterals by their parallel sides first: two pairs (parallelogram family), one pair (trapezium), none (kite).', 'Within the parallelogram family: right angles make a rectangle, equal sides make a rhombus, and both make a square.', 'The description fits the ' + b(t.toLowerCase()) + '.'], 'Start with how many pairs of parallel sides there are.');
  }
  function parallelogram(tier, r) {
    var a = r.int(35, 145), opp = r.bool(); if (a === 90) a = 75;
    return { text: 'One angle of a parallelogram is ' + a + '°.<br>What is the size of the angle ' + (opp ? 'opposite it' : 'next to it') + '?', kind: 'number', unit: '°', answer: opp ? a : 180 - a,
      steps: opp ? ['In a parallelogram, opposite angles are equal.', 'So the opposite angle is also ' + a + '°.', 'Answer: ' + b(a) + '°'] : ['In a parallelogram, angles next to each other lie between parallel sides, so they add up to 180°.', C('180 − ' + a + ' = ' + (180 - a)), 'Answer: ' + b(180 - a) + '°'],
      hint: function (given) { return given === (opp ? 180 - a : a) ? (opp ? 'Opposite angles are equal. It is the neighbouring angles that add to 180°.' : 'Neighbouring angles add to 180°. It is the opposite angle that is equal.') : null; } };
  }
  /* ---------- reasoning ---------- */
  function always(tier, r) {
    var truths = [['A square is a special kind of rectangle', 'a square has four right angles, which is all a rectangle needs'], ['A rhombus is a special kind of parallelogram', 'a rhombus has two pairs of parallel sides'], ['The diagonals of a rectangle are equal in length', 'the two diagonals of a rectangle are mirror images of each other'], ['The diagonals of a kite cross at right angles', 'one diagonal of a kite is its line of symmetry, and it cuts the other at 90°'], ['Opposite angles of a parallelogram are equal', 'this follows from its two pairs of parallel sides']];
    var falses = ['Every rectangle is a square', 'Every parallelogram is a rhombus', 'A trapezium has two pairs of parallel sides', 'The diagonals of every parallelogram are equal in length', 'A kite has two lines of symmetry', 'Every rhombus has four right angles'];
    var t = r.pick(truths);
    return mcq(r, 'Which statement is ' + b('always') + ' true?', '§' + t[0], r.shuffle(falses).slice(0, 3).map(function (x) { return '§' + x; }),
      ['Test each statement against the definitions. One counterexample is enough to rule a statement out.', 'For example, a long thin rectangle is not a square, and a leaning parallelogram has diagonals of different lengths.', b(t[0]) + ': ' + t[1] + '.'], 'Try to draw an example where the statement fails.');
  }
  function diagonals(tier, r) {
    var bank = [['cross at right angles', ['Rhombus', 'Kite', 'Square'], ['Rectangle', 'Parallelogram', 'Trapezium']], ['are equal in length', ['Rectangle', 'Square'], ['Rhombus', 'Parallelogram', 'Kite']], ['cut each other exactly in half', ['Parallelogram', 'Rhombus', 'Rectangle'], ['Kite', 'Trapezium']]];
    var q = r.pick(bank), right = r.pick(q[1]), wrongs = q[2].slice(); if (wrongs.length < 3) wrongs.push('None of these');
    return mcq(r, 'In which of these quadrilaterals do the diagonals always ' + b(q[0]) + '?', '§' + right, wrongs.slice(0, 3).map(function (w) { return '§' + w; }),
      ['Diagonals join opposite corners. Sketch each shape and draw both diagonals.', 'Diagonals that ' + q[0] + ': ' + Q.list(q[1].map(function (x) { return x.toLowerCase(); })) + '.', 'From these options, the answer is the ' + b(right.toLowerCase()) + '.'], 'Sketch each shape with its diagonals.');
  }
  function kite(tier, r) {
    var a = r.int(40, 100), e = r.int(80, 125), ans = 360 - a - 2 * e;
    return { text: 'A kite has one pair of equal angles, each ' + e + '°. One of its other angles is ' + a + '°.<br>What is the fourth angle?', kind: 'number', unit: '°', answer: ans,
      steps: ['A kite has a line of symmetry, so the two angles either side of it are equal: both ' + e + '°.', 'Add the three known angles: ' + C(e + ' + ' + e + ' + ' + a + ' = ' + (2 * e + a)), 'Angles in a quadrilateral total 360°: ' + C('360 − ' + (2 * e + a) + ' = ' + b(ans)) + '°'], hint: function (given) { return given === 360 - a - e ? 'There are two angles of ' + e + '°.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function multiples(tier, r) {
    var ks = r.pick([[1, 2, 3, 4], [1, 2, 2, 3], [2, 3, 3, 4], [1, 1, 2, 2], [2, 3, 5, 8], [1, 2, 4, 5], [3, 4, 5, 6], [1, 3, 3, 5]]), sum = ks.reduce(function (p, q) { return p + q; }, 0), x = 360 / sum;
    var names = ks.map(function (k) { return (k === 1 ? '' : k) + 'x'; });
    return { text: 'The angles of a quadrilateral are ' + names.map(C).join(', ').replace(/, ([^,]*)$/, ' and $1') + ' (in degrees).<br>Find the value of ' + it('x') + '.', kind: 'number', answer: x,
      steps: ['The angles add up to 360°: ' + C(names.join(' + ') + ' = 360'), 'Collect like terms: ' + C(sum + 'x = 360'), 'Divide by ' + sum + ': ' + it('x') + ' = ' + b(x) + '.'], hint: function (given) { return given === 180 / sum ? 'A quadrilateral’s angles add up to 360°, not 180°.' : null; } };
  }
  function adjacent(tier, r) {
    var d = r.pick([10, 20, 30, 40, 50, 60, 70, 80]), x = (180 - d) / 2;
    return { text: 'Two neighbouring angles of a parallelogram are ' + C('x') + ' and ' + C('x + ' + d) + ' (in degrees).<br>Find the value of ' + it('x') + '.', kind: 'number', answer: x,
      steps: ['Neighbouring angles in a parallelogram add up to 180°: ' + C('x + x + ' + d + ' = 180'), C('2x = ' + (180 - d)), it('x') + ' = ' + b(x) + '. The angles are ' + x + '° and ' + (x + d) + '°.'], hint: function (given) { return given === (360 - d) / 2 ? 'Only the two neighbouring angles are used here, and they total 180°.' : null; } };
  }
  function trapezium(tier, r) {
    var a = r.int(50, 130), c = r.int(50, 130); if (a === 90) a = 85;
    return { text: 'ABCD is a trapezium with AB parallel to DC. Angle A is ' + a + '° and angle B is ' + c + '°.<br>What is the size of angle D?', kind: 'number', unit: '°', answer: 180 - a,
      steps: ['Angles A and D lie between the parallel sides AB and DC, on the same side AD. They add up to 180°.', C('180 − ' + a + ' = ' + (180 - a)), 'Angle D is ' + b(180 - a) + '°. (In the same way, angle C is ' + (180 - c) + '°.)'], hint: function (given) { return given === 180 - c ? 'That is angle C. Angle D pairs with angle A.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Angles and names of quadrilaterals', gens: [missing, identify, parallelogram] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Properties that are always true', gens: [always, diagonals, kite] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Angles with algebra', gens: [multiples, adjacent, trapezium] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
