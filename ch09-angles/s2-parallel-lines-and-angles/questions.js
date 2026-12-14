/* Question generators for 9.2 Parallel lines and angles. */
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
  var SETUP = 'A straight line crosses two parallel lines. ';
  /* ---------- fluency ---------- */
  function alternate(tier, r) {
    var a = r.int(25, 155);
    return { text: SETUP + 'One angle is ' + deg(a) + '.<br>What is the size of the angle that is ' + b('alternate') + ' to it?', kind: 'number', unit: '°', answer: a,
      steps: ['Alternate angles are on opposite sides of the crossing line, between the parallel lines. They make a Z shape.', 'Alternate angles are equal, so the angle is ' + b(a) + '°.'], hint: function (given) { return given === 180 - a ? 'Alternate angles are equal. It is co-interior angles that add to 180°.' : null; } };
  }
  function corresponding(tier, r) {
    var a = r.int(25, 155);
    return { text: SETUP + 'One angle is ' + deg(a) + '.<br>What is the size of the angle that is ' + b('corresponding') + ' to it?', kind: 'number', unit: '°', answer: a,
      steps: ['Corresponding angles are in the same position at each crossing. They make an F shape.', 'Corresponding angles are equal, so the angle is ' + b(a) + '°.'], hint: function (given) { return given === 180 - a ? 'Corresponding angles are equal.' : null; } };
  }
  function coInterior(tier, r) {
    var a = r.int(25, 155);
    return { text: SETUP + 'One angle between the parallel lines is ' + deg(a) + '.<br>What is the size of the angle that is ' + b('co-interior') + ' with it?', kind: 'number', unit: '°', answer: 180 - a,
      steps: ['Co-interior angles are between the parallel lines, on the same side of the crossing line. They make a C shape.', 'Co-interior angles add up to 180°: ' + K('180 − ' + a + ' = ' + b(180 - a)) + '°'], hint: function (given) { return given === a ? 'Co-interior angles are not equal (unless both are 90°). They add up to 180°.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function nameIt(tier, r) {
    var kind = r.int(0, 2), names = ['Alternate angles', 'Corresponding angles', 'Co-interior angles'];
    var desc = ['Two angles lie between the parallel lines, on opposite sides of the crossing line. They form a Z shape.', 'Two angles are in the same position at each crossing, both above a parallel line and both to the right of the crossing line. They form an F shape.', 'Two angles lie between the parallel lines, on the same side of the crossing line. They form a C shape.'];
    return mcq(r, SETUP + desc[kind] + '<br>What are these angles called?', '§' + names[kind], names.filter(function (x, i) { return i !== kind; }).map(function (x) { return '§' + x; }).concat(['§Vertically opposite angles']),
      ['Z shape: alternate. F shape: corresponding. C shape: co-interior.', 'These are ' + b(names[kind].toLowerCase()) + '.', kind === 2 ? 'Co-interior angles add up to 180°.' : names[kind] + ' are equal.'], 'Think about the letter shape the angles make: Z, F or C.');
  }
  function areParallel(tier, r) {
    var a = r.int(40, 140), ok = r.bool(), c = ok ? 180 - a : 180 - a + r.pick([-8, -4, 4, 8]);
    return mcq(r, 'A straight line crosses two other lines. The two angles between the lines, on the same side of the crossing line, are ' + deg(a) + ' and ' + deg(c) + '.<br>Are the two lines parallel?', ok ? '§Yes, because the co-interior angles add up to 180°' : '§No, because the co-interior angles add up to ' + (a + c) + '°', ok ? ['§No, because the angles are not equal', '§No, because they add up to ' + (a + c + 10) + '°', '§It is impossible to tell'] : ['§Yes, because the co-interior angles add up to 180°', '§Yes, because one is acute and one is obtuse', '§It is impossible to tell'],
      ['The two angles described are co-interior. If lines are parallel, co-interior angles add up to exactly 180°.', K(a + ' + ' + c + ' = ' + (a + c)), ok ? b('Yes') + ', the lines are parallel.' : b('No') + ', the lines are not parallel. They would meet if extended.'], 'Add the two angles and compare with 180°.');
  }
  function whichEqual(tier, r) {
    var a = r.int(35, 85);
    return { text: SETUP + 'It makes eight angles. One of them is ' + deg(a) + '.<br>How many of the eight angles are ' + deg(180 - a) + '?', kind: 'number', answer: 4,
      steps: ['At the first crossing: ' + deg(a) + ', its opposite angle ' + deg(a) + ', and two angles of ' + K('180 − ' + a + ' = ' + (180 - a)) + '°.', 'The second crossing is an exact copy of the first (corresponding angles are equal).', 'So there are four angles of ' + deg(a) + ' and ' + b(4) + ' angles of ' + deg(180 - a) + '.'], hint: function () { return 'Each crossing has two pairs of equal angles, and both crossings look the same.'; } };
  }
  /* ---------- problem solving ---------- */
  function algebraAlt(tier, r) {
    var p = r.int(2, 4), q = p + r.int(1, 3), x = r.int(8, 25), c1 = r.int(1, 6) * 5, c2 = (p - q) * x + c1, ang = p * x + c1;
    if (ang >= 175) return algebraAlt(tier, r);
    return { text: SETUP + 'Two alternate angles are ' + K('(' + E([[p, 'x'], [c1, '']]) + ')°') + ' and ' + K('(' + E([[q, 'x'], [c2, '']]) + ')°') + '.<br>Find the value of ' + it('x') + '.', kind: 'number', answer: x,
      steps: ['Alternate angles are equal: ' + K(E([[p, 'x'], [c1, '']]) + ' = ' + E([[q, 'x'], [c2, '']])), 'Subtract ' + K(E([[p, 'x']])) + ' from both sides: ' + K(f(c1) + ' = ' + E([[q - p, 'x'], [c2, '']])) + ', so ' + K(E([[q - p, 'x']]) + ' = ' + (c1 - c2)), it('x') + ' = ' + b(x) + '. Each angle is ' + ang + '°.'], hint: function (given) { return given === ang ? 'That is the size of each angle. The question asks for x.' : 'Alternate angles are equal, so set the two expressions equal.'; } };
  }
  function algebraCo(tier, r) {
    var p = r.int(2, 4), x = r.int(10, 30), c = 180 - (p + 1) * x;
    if (c < 5 || p * x + c >= 175) return algebraCo(tier, r);
    return { text: SETUP + 'Two co-interior angles are ' + K(it('x') + '°') + ' and ' + K('(' + E([[p, 'x'], [c, '']]) + ')°') + '.<br>Find the value of ' + it('x') + '.', kind: 'number', answer: x,
      steps: ['Co-interior angles add up to 180°: ' + K(it('x') + ' + ' + E([[p, 'x'], [c, '']]) + ' = 180'), K(E([[p + 1, 'x']]) + ' = ' + (180 - c)), it('x') + ' = ' + b(x)], hint: function () { return 'Co-interior angles add up to 180°. They are not equal.'; } };
  }
  function zigzag(tier, r) {
    var a = r.int(20, 70), c = r.int(20, 70);
    return { text: 'A zigzag line runs between two parallel lines. It leaves the top line at an angle of ' + deg(a) + ', bends once, and meets the bottom line at an angle of ' + deg(c) + ', making a < shape.<br>What is the angle at the bend?', kind: 'number', unit: '°', answer: a + c,
      steps: ['Draw a third parallel line through the bend. It splits the angle at the bend into two parts.', 'The top part is alternate to the ' + deg(a) + ' angle, and the bottom part is alternate to the ' + deg(c) + ' angle.', K(a + ' + ' + c + ' = ' + b(a + c)) + '°'], hint: function (given) { return given === 180 - a - c ? 'Add a parallel line through the bend and use alternate angles.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Alternate, corresponding, co-interior', gens: [alternate, corresponding, coInterior] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Name the angle fact', gens: [nameIt, areParallel, whichEqual] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Parallel lines with algebra', gens: [algebraAlt, algebraCo, zigzag] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
