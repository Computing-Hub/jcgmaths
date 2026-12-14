/* Question generators for 5.3 Triangles. */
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
    var a = r.int(20, 110), c = r.int(15, 150 - a), ans = 180 - a - c;
    return { text: 'Two angles of a triangle are ' + a + '° and ' + c + '°.<br>What is the third angle?', kind: 'number', unit: '°', answer: ans,
      steps: ['The angles in a triangle add up to 180°.', 'Add the two you know: ' + C(a + ' + ' + c + ' = ' + (a + c)), 'Subtract from 180: ' + C('180 − ' + (a + c) + ' = ' + b(ans)) + '°'], hint: function (given) { return given === 360 - a - c ? 'Angles in a triangle add up to 180°, not 360°.' : null; } };
  }
  function isosceles(tier, r) {
    var base = r.int(25, 85), apex = 180 - 2 * base, giveApex = r.bool();
    if (giveApex) return { text: 'An isosceles triangle has an angle of ' + apex + '° between its two equal sides.<br>What is the size of each of the other two angles?', kind: 'number', unit: '°', answer: base,
      steps: ['The two angles opposite the equal sides (the base angles) are equal.', 'Together they make ' + C('180 − ' + apex + ' = ' + (180 - apex)) + '°', 'Share equally: ' + C((180 - apex) + ' ÷ 2 = ' + b(base)) + '°'], hint: function (given) { return given === 180 - apex ? 'That is the two base angles together. They are equal, so halve it.' : null; } };
    return { text: 'An isosceles triangle has two equal base angles of ' + base + '°.<br>What is the third angle?', kind: 'number', unit: '°', answer: apex,
      steps: ['The two base angles are both ' + base + '°: ' + C(base + ' × 2 = ' + 2 * base), 'Angles in a triangle add up to 180°: ' + C('180 − ' + 2 * base + ' = ' + apex), 'The third angle is ' + b(apex) + '°.'], hint: function (given) { return given === 180 - base ? 'There are two angles of ' + base + '°, not one.' : null; } };
  }
  function classify(tier, r) {
    var kinds = { 'Equilateral': [60, 60, 60], 'Right-angled': null, 'Isosceles': null, 'Scalene': null }, t = r.pick(Object.keys(kinds)), a, c;
    if (t === 'Right-angled') { a = r.int(20, 40); kinds[t] = [90, a, 90 - a]; }
    else if (t === 'Isosceles') { a = r.pick([35, 40, 50, 55, 65, 70, 75, 80]); kinds[t] = [a, a, 180 - 2 * a]; }
    else if (t === 'Scalene') { do { a = r.int(31, 59); c = r.int(61, 79); } while (180 - a - c === a || 180 - a - c === c || 180 - a - c === 90); kinds[t] = [a, c, 180 - a - c]; }
    var angles = r.shuffle(kinds[t]);
    return mcq(r, 'A triangle has angles of ' + angles.join('°, ') + '°.<br>What type of triangle is it?', '§' + t, Object.keys(kinds).filter(function (k) { return k !== t; }).map(function (k) { return '§' + k; }),
      ['Equilateral: three angles of 60°. Isosceles: exactly two equal angles. Right-angled: one angle of 90°. Scalene: all three angles different (and none of 90°).', 'Here the angles are ' + angles.join('°, ') + '°.', 'The triangle is ' + b(t.toLowerCase()) + '.'], 'Look for equal angles and for a 90° angle.');
  }
  /* ---------- reasoning ---------- */
  function possible(tier, r) {
    var a = r.int(30, 80), c = r.int(30, 80), good = [a, c, 180 - a - c], bads = [[a, c, 190 - a - c], [a + 10, c, 180 - a - c], [a, c + 20, 200 - a - c - 30]];
    var fmt = function (l) { return l.join('°, ') + '°'; };
    return mcq(r, 'Which set of three angles could be the angles of a triangle?', '§' + fmt(good), bads.map(function (l) { return '§' + fmt(l); }),
      ['The three angles of any triangle add up to exactly 180°.', bads.map(function (l) { return fmt(l) + ' add up to ' + (l[0] + l[1] + l[2]) + '°'; }).join('. ') + '.', fmt(good) + ' add up to 180°, so ' + b('these') + ' can make a triangle.'], 'Add each set of three angles.');
  }
  function obtuseIso(tier, r) {
    var apex = r.pick([96, 100, 104, 110, 116, 120, 124, 130, 136, 140, 150]), base = (180 - apex) / 2;
    return { text: 'One angle of an isosceles triangle is ' + apex + '°.<br>What is the size of each of the other two angles?', kind: 'number', unit: '°', answer: base,
      steps: ['Could ' + apex + '° be one of the two equal angles? No: two angles of ' + apex + '° already add up to more than 180°.', 'So ' + apex + '° is the odd one out and the other two are equal. They share ' + C('180 − ' + apex + ' = ' + (180 - apex)) + '°', C((180 - apex) + ' ÷ 2 = ' + b(base)) + '°'], hint: function (given) { return given === apex ? 'A triangle cannot have two angles of ' + apex + '°.' : null; } };
  }
  function exterior(tier, r) {
    var a = r.int(25, 80), c = r.int(25, 80);
    return { text: 'Two angles of a triangle are ' + a + '° and ' + c + '°. The side at the third corner is extended to make an exterior angle.<br>What is the size of the exterior angle?', kind: 'number', unit: '°', answer: a + c,
      steps: ['The third interior angle is ' + C('180 − ' + a + ' − ' + c + ' = ' + (180 - a - c)) + '°', 'The exterior angle and that interior angle lie on a straight line: ' + C('180 − ' + (180 - a - c) + ' = ' + (a + c)), 'The exterior angle is ' + b(a + c) + '°. It equals the sum of the two opposite interior angles: ' + a + ' + ' + c + '.'], hint: function (given) { return given === 180 - a - c ? 'That is the interior angle. The exterior angle is on the other side of the straight line.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function multiples(tier, r) {
    var ks = r.pick([[1, 2, 3], [2, 3, 4], [1, 1, 2], [2, 3, 5], [1, 4, 5], [3, 4, 5], [2, 2, 5], [1, 3, 5], [1, 2, 6], [2, 5, 8]]), sum = ks[0] + ks[1] + ks[2], x = 180 / sum;
    var names = ks.map(function (k) { return (k === 1 ? '' : k) + 'x'; });
    return { text: 'The angles of a triangle are ' + names.map(C).join(', ').replace(/, ([^,]*)$/, ' and $1') + ' (in degrees).<br>Find the value of ' + it('x') + '.', kind: 'number', answer: x,
      steps: ['The angles add up to 180°: ' + C(names.join(' + ') + ' = 180'), 'Collect like terms: ' + C(sum + 'x = 180'), 'Divide by ' + sum + ': ' + it('x') + ' = ' + b(x) + '. The angles are ' + ks.map(function (k) { return k * x + '°'; }).join(', ') + '.'], hint: function (given) { return given === Math.max.apply(null, ks) * x ? 'That is the largest angle. The question asks for x.' : null; } };
  }
  function isoAlgebra(tier, r) {
    var d = r.pick([15, 30, 45, 60, 75, 90, 120]), x = (180 - d) / 3;
    return { text: 'The angles of a triangle are ' + C('x') + ', ' + C('x') + ' and ' + C('x + ' + d) + ' (in degrees).<br>Find the value of ' + it('x') + '.', kind: 'number', answer: x,
      steps: ['The angles add up to 180°: ' + C('x + x + x + ' + d + ' = 180'), 'Simplify: ' + C('3x + ' + d + ' = 180') + ', so ' + C('3x = ' + (180 - d)), 'Divide by 3: ' + it('x') + ' = ' + b(x) + '. The angles are ' + x + '°, ' + x + '° and ' + (x + d) + '°.'], hint: function () { return 'Write an equation using the fact that the angles total 180°.'; } };
  }
  function difference(tier, r) {
    var C1 = r.pick([40, 50, 60, 70, 80, 90]), t = r.pick([10, 20, 30, 40]), B = (180 - C1 - t) / 2;
    return { text: 'In triangle ABC, angle C is ' + C1 + '°. Angle A is ' + t + '° bigger than angle B.<br>What is the size of angle B?', kind: 'number', unit: '°', answer: B,
      steps: ['Angles A and B together make ' + C('180 − ' + C1 + ' = ' + (180 - C1)) + '°', 'If the extra ' + t + '° is taken off angle A, the two angles would be equal: ' + C((180 - C1) + ' − ' + t + ' = ' + (180 - C1 - t)), 'Halve it: angle B = ' + b(B) + '°, and angle A = ' + (B + t) + '°.'], hint: function (given) { return given === B + t ? 'That is angle A, the bigger one.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Angles and types of triangle', gens: [missing, isosceles, classify] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What is possible in a triangle?', gens: [possible, obtuseIso, exterior] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Angles with algebra', gens: [multiples, isoAlgebra, difference] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
