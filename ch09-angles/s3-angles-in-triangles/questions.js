/* Question generators for 9.3 Angles in triangles. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  var K = Q.calc; function deg(n) { return n + '°'; }
  /* ---------- fluency ---------- */
  function third(tier, r) {
    var a = r.int(20, 110), c = r.int(20, 150 - a);
    return { text: 'Two angles of a triangle are ' + deg(a) + ' and ' + deg(c) + '.<br>What is the third angle?', kind: 'number', unit: '°', answer: 180 - a - c,
      steps: ['Angles in a triangle add up to 180°.', K(a + ' + ' + c + ' = ' + (a + c)), K('180 − ' + (a + c) + ' = ' + b(180 - a - c)) + '°'], hint: function (given) { return given === 360 - a - c ? 'The angles of a triangle add up to 180°, not 360°.' : null; } };
  }
  function isosBase(tier, r) {
    var base = r.int(20, 85), apex = 180 - 2 * base;
    return { text: 'An isosceles triangle has an angle of ' + deg(apex) + ' between its two equal sides.<br>What is the size of each of the other two angles?', kind: 'number', unit: '°', answer: base,
      steps: ['The other two angles are the base angles of an isosceles triangle, so they are equal.', 'Together they make ' + K('180 − ' + apex + ' = ' + (180 - apex)) + '°', K((180 - apex) + ' ÷ 2 = ' + b(base)) + '°'], hint: function (given) { return given === 180 - apex ? 'That is the total of the two equal angles. Halve it.' : null; } };
  }
  function isosApex(tier, r) {
    var base = r.int(20, 85);
    return { text: 'Each base angle of an isosceles triangle is ' + deg(base) + '.<br>What is the third angle?', kind: 'number', unit: '°', answer: 180 - 2 * base,
      steps: ['The two base angles are equal: ' + K(base + ' + ' + base + ' = ' + 2 * base), K('180 − ' + 2 * base + ' = ' + b(180 - 2 * base)) + '°'], hint: function (given) { return given === 180 - base ? 'There are two base angles of ' + base + '°.' : null; } };
  }
  function exterior(tier, r) {
    var a = r.int(25, 80), c = r.int(25, 80);
    return { text: 'Two angles of a triangle are ' + deg(a) + ' and ' + deg(c) + '. The side at the third corner is extended to make an exterior angle.<br>What is the exterior angle?', kind: 'number', unit: '°', answer: a + c,
      steps: ['The third interior angle is ' + K('180 − ' + a + ' − ' + c + ' = ' + (180 - a - c)) + '°', 'The exterior angle is on a straight line with it: ' + K('180 − ' + (180 - a - c) + ' = ' + b(a + c)) + '°', 'Shortcut: an exterior angle equals the sum of the two opposite interior angles, ' + K(a + ' + ' + c + ' = ' + (a + c)) + '.'], hint: function (given) { return given === 180 - a - c ? 'That is the interior angle at the third corner. The exterior angle is on a straight line with it.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function possible(tier, r) {
    var a = r.int(30, 80), c = r.int(30, 80), ok = r.bool(), d = ok ? 180 - a - c : 180 - a - c + r.pick([-10, 10, 20]);
    return mcq(r, 'Can a triangle have angles of ' + deg(a) + ', ' + deg(c) + ' and ' + deg(d) + '?', ok ? '§Yes, because they add up to 180°' : '§No, because they add up to ' + (a + c + d) + '°', ok ? ['§No, because they add up to ' + (a + c + d + 10) + '°', '§No, because the angles are all different', '§Yes, because they add up to 360°'] : ['§Yes, because they add up to 180°', '§Yes, because each angle is less than 180°', '§No, because the angles are all different'],
      ['The three angles of any triangle add up to exactly 180°.', K(a + ' + ' + c + ' + ' + d + ' = ' + (a + c + d)), ok ? b('Yes') + ', such a triangle exists.' : b('No') + ', these cannot be the angles of a triangle.'], 'Add the three angles.');
  }
  function typeOf(tier, r) {
    var kind = r.pick(['isosceles', 'right-angled', 'equilateral', 'scalene']), a, c;
    if (kind === 'isosceles') { a = r.pick([35, 40, 50, 65, 70, 75, 80]); c = 180 - 2 * a; }
    else if (kind === 'right-angled') { a = r.pick([25, 35, 40, 55, 62, 71]); c = 90 - a; }
    else if (kind === 'equilateral') { a = 60; c = 60; }
    else { a = r.pick([35, 48, 52, 73]); c = a + r.pick([10, 20, 30]); if (180 - a - c === a || 180 - a - c === c || 180 - a - c === 90) c += 7; }
    var third = 180 - a - c, names = { isosceles: 'Isosceles', 'right-angled': 'Right-angled', equilateral: 'Equilateral', scalene: 'Scalene' };
    return mcq(r, 'Two angles of a triangle are ' + deg(a) + ' and ' + deg(c) + '.<br>What type of triangle is it?', '§' + names[kind], Object.keys(names).filter(function (k) { return k !== kind; }).map(function (k) { return '§' + names[k]; }),
      ['Find the third angle: ' + K('180 − ' + a + ' − ' + c + ' = ' + third) + '°', 'The angles are ' + deg(a) + ', ' + deg(c) + ' and ' + deg(third) + '. ' + (kind === 'isosceles' ? 'Two of them are equal.' : kind === 'right-angled' ? 'One of them is 90°.' : kind === 'equilateral' ? 'All three are equal.' : 'All three are different and none is 90°.'), 'The triangle is ' + b(kind) + '.'], 'Work out the third angle before deciding.');
  }
  function isosTwoAnswers(tier, r) {
    var a = r.pick([20, 30, 40, 50, 70, 80]);
    return { text: 'One angle of an isosceles triangle is ' + deg(a) + '. There are two different triangles this could be.<br>In the triangle where ' + deg(a) + ' is the ' + b('odd one out') + ' (not one of the equal pair), what is each of the equal angles?', kind: 'number', unit: '°', answer: (180 - a) / 2,
      steps: ['If ' + deg(a) + ' is the single angle, the other two are equal and share ' + K('180 − ' + a + ' = ' + (180 - a)) + '°', '(The other possible triangle has two angles of ' + deg(a) + ' and a third of ' + (180 - 2 * a) + '°. When a question does not say which angle is which, check both cases.)', K((180 - a) + ' ÷ 2 = ' + b((180 - a) / 2)) + '°'], hint: function (given) { return given === 180 - 2 * a ? 'That is the case where ' + a + '° is one of the equal pair. Here it is the odd one out.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function multiples(tier, r) {
    var t = r.pick([[1, 2, 3], [1, 1, 2], [2, 3, 4], [1, 2, 2], [2, 3, 5], [1, 3, 5], [3, 4, 5], [1, 4, 5]]), s = t[0] + t[1] + t[2], x = 180 / s;
    return { text: 'The angles of a triangle are ' + K((t[0] === 1 ? '' : t[0]) + it('x') + '°') + ', ' + K((t[1] === 1 ? '' : t[1]) + it('x') + '°') + ' and ' + K(t[2] + it('x') + '°') + '.<br>What is the size of the largest angle?', kind: 'number', unit: '°', answer: t[2] * x,
      steps: ['The angles add up to 180°: ' + K(s + it('x') + ' = 180'), it('x') + ' = ' + K('180 ÷ ' + s + ' = ' + x), 'The largest angle is ' + K(t[2] + ' × ' + x + ' = ' + b(t[2] * x)) + '°'], hint: function (given) { return given === x ? 'That is x. The largest angle is ' + t[2] + 'x.' : null; } };
  }
  function extIsos(tier, r) {
    var base = r.int(25, 80), ext = 180 - base;
    return { text: 'In an isosceles triangle, one of the base angles has an exterior angle of ' + deg(ext) + '.<br>What is the angle between the two equal sides?', kind: 'number', unit: '°', answer: 180 - 2 * base,
      steps: ['The base angle is on a straight line with the exterior angle: ' + K('180 − ' + ext + ' = ' + base) + '°', 'Both base angles are ' + deg(base) + '.', 'The third angle is ' + K('180 − ' + base + ' − ' + base + ' = ' + b(180 - 2 * base)) + '°'], hint: function (given) { return given === base ? 'That is a base angle. Now find the third angle.' : null; } };
  }
  function expressions(tier, r) {
    if (tier !== 'H') return multiples(tier, r);
    var x = r.int(15, 35), c1 = r.int(1, 4) * 5, a = x + c1, bb = 2 * x - c1 + 10, c = 180 - a - bb, c3 = c - 2 * x;   // angles x + c1, 2x − c1 + 10, 2x + c3
    if (c < 10 || bb < 10) return expressions(tier, r);
    var e1 = E([[1, 'x'], [c1, '']]), e2 = E([[2, 'x'], [10 - c1, '']]), e3 = E([[2, 'x'], [c3, '']]);
    return { text: 'The angles of a triangle are ' + K('(' + e1 + ')°') + ', ' + K('(' + e2 + ')°') + ' and ' + K('(' + e3 + ')°') + '.<br>Find the value of ' + it('x') + '.', kind: 'number', answer: x,
      steps: ['The angles add up to 180°. Collect the ' + it('x') + ' terms and the numbers: ' + K(E([[5, 'x'], [10 + c3, '']]) + ' = 180'), K('5' + it('x') + ' = ' + (170 - c3)), it('x') + ' = ' + b(x) + '. The angles are ' + a + '°, ' + bb + '° and ' + c + '°.'], hint: function () { return 'Add the three expressions and set the total equal to 180.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Missing angles in triangles', gens: [third, isosBase, isosApex, exterior] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Possible or impossible?', gens: [possible, typeOf, isosTwoAnswers] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Triangles with algebra', gens: [multiples, extIsos, expressions] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
