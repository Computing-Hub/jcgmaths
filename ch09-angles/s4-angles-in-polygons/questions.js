/* Question generators for 9.4 Angles in polygons. */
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
  var NAME = { 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon' };
  var REG = [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36];     // regular polygons with whole-number angles
  function sides(n) { return NAME[n] ? 'a ' + (n === 8 ? 'n ' : ' ').trim() + NAME[n] : 'a polygon with ' + n + ' sides'; }
  function poly(n) { return NAME[n] ? (n === 8 ? 'an octagon' : 'a ' + NAME[n]) : 'a polygon with ' + n + ' sides'; }
  /* ---------- fluency ---------- */
  function sum(tier, r) {
    var n = r.pick(tier === 'H' ? [5, 6, 7, 8, 9, 10, 12, 15, 20] : [4, 5, 6, 7, 8, 9, 10]);
    return { text: 'What is the sum of the interior angles of ' + poly(n) + (NAME[n] ? ' (' + n + ' sides)' : '') + '?', kind: 'number', unit: '°', answer: (n - 2) * 180,
      steps: ['From one corner, a polygon with ' + n + ' sides splits into ' + K(n + ' − 2 = ' + (n - 2)) + ' triangles.', 'Each triangle has angles adding up to 180°.', K((n - 2) + ' × 180 = ' + b((n - 2) * 180)) + '°'], hint: function (given) { return given === n * 180 ? 'The number of triangles is two fewer than the number of sides.' : null; } };
  }
  function ext(tier, r) {
    var n = r.pick(REG.slice(tier === 'H' ? 2 : 0, tier === 'H' ? 14 : 8));
    return { text: 'What is the size of each exterior angle of a regular polygon with ' + n + ' sides?', kind: 'number', unit: '°', answer: 360 / n,
      steps: ['The exterior angles of any polygon add up to 360°.', 'A regular polygon has ' + n + ' equal exterior angles.', K('360 ÷ ' + n + ' = ' + b(360 / n)) + '°'], hint: function (given) { return given === 180 - 360 / n ? 'That is the interior angle. The exterior angle is 360 ÷ ' + n + '.' : null; } };
  }
  function interior(tier, r) {
    var n = r.pick(REG.slice(tier === 'H' ? 2 : 0, tier === 'H' ? 14 : 8));
    return { text: 'What is the size of each interior angle of a regular polygon with ' + n + ' sides?', kind: 'number', unit: '°', answer: 180 - 360 / n,
      steps: ['Each exterior angle is ' + K('360 ÷ ' + n + ' = ' + 360 / n) + '°', 'An interior angle and its exterior angle lie on a straight line.', K('180 − ' + 360 / n + ' = ' + b(180 - 360 / n)) + '°'], hint: function (given) { return given === 360 / n ? 'That is the exterior angle. Subtract it from 180°.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function sidesFromExt(tier, r) {
    var n = r.pick(REG.slice(2));
    return { text: 'Each exterior angle of a regular polygon is ' + deg(360 / n) + '.<br>How many sides does the polygon have?', kind: 'number', answer: n,
      steps: ['The exterior angles add up to 360°, and they are all ' + deg(360 / n) + '.', K('360 ÷ ' + 360 / n + ' = ' + b(n)) + ' sides'], hint: function () { return 'How many angles of ' + 360 / n + '° make 360°?'; } };
  }
  function sidesFromInt(tier, r) {
    var n = r.pick(REG.slice(2));
    return { text: 'Each interior angle of a regular polygon is ' + deg(180 - 360 / n) + '.<br>How many sides does the polygon have?', kind: 'number', answer: n,
      steps: ['Find the exterior angle first: ' + K('180 − ' + (180 - 360 / n) + ' = ' + 360 / n) + '°', K('360 ÷ ' + 360 / n + ' = ' + b(n)) + ' sides'], hint: function () { return 'Work out the exterior angle, then divide 360° by it.'; } };
  }
  function canExist(tier, r) {
    var ok = r.bool(), n = r.pick(REG.slice(2, 10)), A = ok ? 180 - 360 / n : r.pick([100, 110, 125, 130, 145, 155]), e = 180 - A;
    return mcq(r, 'Can a regular polygon have interior angles of ' + deg(A) + '?', ok ? '§Yes, it has ' + n + ' sides' : '§No, because 360 ÷ ' + e + ' is not a whole number', ok ? ['§No, because 360 ÷ ' + A + ' is not a whole number', '§Yes, it has ' + (n + 1) + ' sides', '§No, interior angles must be less than 90°'] : ['§Yes, it has ' + Math.round(360 / e) + ' sides', '§Yes, any angle less than 180° is possible', '§No, because ' + A + ' is not a multiple of 60'],
      ['The exterior angle would be ' + K('180 − ' + A + ' = ' + e) + '°', 'The number of sides would be ' + K('360 ÷ ' + e + (ok ? ' = ' + n : ' = ' + (Math.round(3600 / e) / 10) + '…')), ok ? b('Yes') + ': it is a regular polygon with ' + n + ' sides.' : b('No') + ': the number of sides must be a whole number.'], 'Find the exterior angle and divide 360° by it.');
  }
  /* ---------- problem solving ---------- */
  function missing(tier, r) {
    var n = r.pick(tier === 'H' ? [5, 6] : [4, 5]), total = (n - 2) * 180, as = [], left = total, i;
    for (i = 0; i < n - 1; i++) { var avg = Math.round(left / (n - i)); var a = r.int(avg - 25, avg + 25); as.push(a); left -= a; }
    if (left < 30 || left > 170) return missing(tier, r);
    return { text: (n === 4 ? 'Three' : n === 5 ? 'Four' : 'Five') + ' angles of ' + poly(n) + ' are ' + Q.list(as.map(deg)) + '.<br>What is the remaining angle?', kind: 'number', unit: '°', answer: left,
      steps: ['Interior angles of ' + poly(n) + ' add up to ' + K((n - 2) + ' × 180 = ' + total) + '°', 'The known angles add up to ' + K(as.join(' + ') + ' = ' + (total - left)), K(total + ' − ' + (total - left) + ' = ' + b(left)) + '°'], hint: function () { return 'First find the total of the interior angles of ' + poly(n) + '.'; } };
  }
  function sidesFromSum(tier, r) {
    var n = r.int(5, tier === 'H' ? 22 : 12);
    return { text: 'The interior angles of a polygon add up to ' + (n - 2) * 180 + '°.<br>How many sides does it have?', kind: 'number', answer: n,
      steps: ['The sum is 180° for each triangle the polygon splits into: ' + K((n - 2) * 180 + ' ÷ 180 = ' + (n - 2)) + ' triangles', 'The number of sides is two more than the number of triangles.', K((n - 2) + ' + 2 = ' + b(n)) + ' sides'], hint: function (given) { return given === n - 2 ? 'That is the number of triangles. Add 2 for the number of sides.' : null; } };
  }
  function ratio(tier, r) {
    if (tier !== 'H') return sidesFromSum(tier, r);
    var k = r.pick([2, 3, 4, 5, 8, 9, 11]), n = 2 * (k + 1);
    return { text: 'In a regular polygon, each interior angle is ' + k + ' times as big as each exterior angle.<br>How many sides does the polygon have?', kind: 'number', answer: n,
      steps: ['Call the exterior angle ' + it('x') + '. The interior angle is ' + K(k + it('x')) + ', and together they make a straight line: ' + K(it('x') + ' + ' + k + it('x') + ' = 180'), it('x') + ' = ' + K('180 ÷ ' + (k + 1) + ' = ' + 180 / (k + 1)) + '°', 'Number of sides: ' + K('360 ÷ ' + 180 / (k + 1) + ' = ' + b(n))], hint: function () { return 'An interior angle and its exterior angle add up to 180°.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Angle sums and regular polygons', gens: [sum, ext, interior] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Work back to the number of sides', gens: [sidesFromExt, sidesFromInt, canExist] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Missing angles and sides', gens: [missing, sidesFromSum, ratio] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
