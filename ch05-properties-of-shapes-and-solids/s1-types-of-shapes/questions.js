/* Question generators for 5.1 Types of shapes. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  var POLY = { 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon' };
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* ---------- fluency ---------- */
  function polygonName(tier, r) {
    var n = r.int(5, 10), others = r.shuffle([5, 6, 7, 8, 9, 10].filter(function (k) { return k !== n; })).slice(0, 3);
    if (r.bool()) return { text: 'How many sides does ' + (/^[aeio]/.test(POLY[n]) ? 'an ' : 'a ') + b(POLY[n]) + ' have?', kind: 'number', answer: n,
      steps: ['The names of polygons come from Greek number words: penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10.', cap(POLY[n]) + ' starts with “' + POLY[n].slice(0, n === 7 ? 5 : 4) + '”.', 'It has ' + b(n) + ' sides.'], hint: function () { return 'Think of other words with the same beginning, such as octopus or decade.'; } };
    return mcq(r, 'What is the name of a polygon with ' + b(n) + ' sides?', '§' + cap(POLY[n]), others.map(function (k) { return '§' + cap(POLY[k]); }), ['A polygon is a closed shape with straight sides. Its name tells you the number of sides.', 'penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10.', 'A polygon with ' + n + ' sides is ' + (/^[aeio]/.test(POLY[n]) ? 'an ' : 'a ') + b(POLY[n]) + '.'], 'penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10.');
  }
  function angleType(tier, r) {
    var type = r.pick(['acute', 'obtuse', 'reflex', 'right']), a = type === 'acute' ? r.int(5, 89) : type === 'obtuse' ? r.int(91, 179) : type === 'reflex' ? r.int(181, 355) : 90;
    var names = { acute: 'Acute', right: 'Right angle', obtuse: 'Obtuse', reflex: 'Reflex' };
    return mcq(r, 'What type of angle is ' + b(a + '°') + '?', '§' + names[type], Object.keys(names).filter(function (k) { return k !== type; }).map(function (k) { return '§' + names[k]; }),
      ['Acute: less than 90°. Right angle: exactly 90°. Obtuse: between 90° and 180°. Reflex: between 180° and 360°.', a + '° is ' + (type === 'acute' ? 'less than 90°' : type === 'right' ? 'exactly 90°' : type === 'obtuse' ? 'between 90° and 180°' : 'more than 180°') + '.', 'It is ' + (type === 'right' ? 'a ' : type === 'acute' || type === 'obtuse' ? 'an ' : 'a ') + b(names[type].toLowerCase()) + (type === 'right' ? '.' : ' angle.')], 'Compare the angle with 90° and with 180°.');
  }
  function circlePart(tier, r) {
    var bank = { radius: 'a straight line from the centre to the edge of the circle', diameter: 'a straight line across the circle through its centre', chord: 'a straight line joining two points on the circle that does not have to pass through the centre', tangent: 'a straight line outside the circle that touches it at exactly one point', arc: 'a part of the curved edge of the circle', sector: 'the region between two radii and an arc, shaped like a slice of pizza', segment: 'the region between a chord and an arc', circumference: 'the distance all the way round the circle' };
    var keys = Object.keys(bank), t = r.pick(keys);
    return mcq(r, 'Which part of a circle is ' + bank[t] + '?', '§' + cap(t), r.shuffle(keys.filter(function (k) { return k !== t; })).slice(0, 3).map(function (k) { return '§' + cap(k); }),
      ['Lines: radius (centre to edge), diameter (edge to edge through the centre), chord (edge to edge), tangent (touches once).', 'Curves and regions: arc (part of the edge), circumference (the whole edge), sector (slice from the centre), segment (cut off by a chord).', 'The description fits the ' + b(t) + '.'], 'Decide first whether it is a line, a curve or a region.');
  }
  /* ---------- reasoning ---------- */
  function regular(tier, r) {
    var right = r.pick(['Square', 'Equilateral triangle']), reason = { 'Rectangle': 'a rectangle has equal angles but its sides are not all equal', 'Rhombus': 'a rhombus has equal sides but its angles are not all equal', 'Isosceles triangle': 'an isosceles triangle has only two equal sides', 'Kite': 'a kite has two pairs of equal sides, not four equal sides' };
    var wrongs = r.shuffle(Object.keys(reason)).slice(0, 3);
    return mcq(r, 'Which of these shapes is a ' + b('regular') + ' polygon?', '§' + right, wrongs.map(function (w) { return '§' + w; }),
      ['A regular polygon has all its sides equal and all its angles equal. Both conditions are needed.', wrongs.map(function (w) { return cap(reason[w]); }).join('. ') + '.', 'The regular polygon is the ' + b(right.toLowerCase()) + '.'], 'Regular means equal sides and equal angles.');
  }
  function diameter(tier, r) {
    var rad = tier === 'H' ? r.int(3, 40) / 2 * 2 + r.pick([0, 0.5]) : r.int(2, 25), toD = r.bool();
    return { text: 'A circle has a ' + (toD ? 'radius' : 'diameter') + ' of ' + (toD ? rad : 2 * rad) + ' cm.<br>What is its ' + (toD ? 'diameter' : 'radius') + '?', kind: 'number', unit: 'cm', answer: toD ? 2 * rad : rad,
      steps: ['The diameter goes right across the circle through the centre, so it is two radii end to end.', toD ? C(rad + ' × 2 = ' + 2 * rad) : C(2 * rad + ' ÷ 2 = ' + rad), 'The ' + (toD ? 'diameter' : 'radius') + ' is ' + b(toD ? 2 * rad : rad) + ' cm.'], hint: function (given) { return given === (toD ? rad / 2 : 4 * rad) ? 'The diameter is the longer one: twice the radius.' : null; } };
  }
  function countObtuse(tier, r) {
    var type = r.pick(['acute', 'obtuse', 'reflex']), list = [r.int(10, 85), r.int(95, 175), r.int(185, 350), r.pick([r.int(10, 85), r.int(95, 175)]), r.pick([90, 180, r.int(185, 350), r.int(95, 175)])];
    list = r.shuffle(list); var test = { acute: function (a) { return a < 90; }, obtuse: function (a) { return a > 90 && a < 180; }, reflex: function (a) { return a > 180; } }[type], hits = list.filter(test);
    return { text: 'How many of these angles are ' + b(type) + '?<br>' + Q.calc(list.map(function (a) { return a + '°'; }).join(' &nbsp; ')), kind: 'number', answer: hits.length,
      steps: [{ acute: 'Acute angles are less than 90°.', obtuse: 'Obtuse angles are more than 90° but less than 180°.', reflex: 'Reflex angles are more than 180°.' }[type] + ' An angle of exactly 90° is a right angle and exactly 180° is a straight line, so neither counts.', hits.length ? 'The ' + type + ' angles are ' + Q.list(hits.map(function (a) { return a + '°'; })) + '.' : 'None of the angles is ' + type + '.', 'There ' + (hits.length === 1 ? 'is ' : 'are ') + b(hits.length) + '.'], hint: function () { return 'Compare each angle with 90° and 180°.'; } };
  }
  /* ---------- problem solving ---------- */
  function perimeterRegular(tier, r) {
    var n = r.int(5, 10), s = tier === 'H' ? r.int(12, 95) / 10 : r.int(3, 15), ans = Math.round(n * s * 10) / 10;
    return { text: 'A regular ' + POLY[n] + ' has sides of length ' + s + ' cm.<br>What is its perimeter?', kind: 'number', unit: 'cm', answer: ans,
      steps: ['A ' + POLY[n] + ' has ' + n + ' sides. In a regular polygon they are all the same length.', C(n + ' × ' + s + ' = ' + ans), 'The perimeter is ' + b(ans) + ' cm.'], hint: function () { return 'How many sides does a ' + POLY[n] + ' have?'; } };
  }
  function sidesTotal(tier, r) {
    var p = r.int(5, 7), q = r.int(8, 10), a = r.int(2, 6), c = r.int(2, 6), ans = a * p + c * q;
    return { text: 'Zara cuts out ' + a + ' ' + POLY[p] + 's and ' + c + ' ' + POLY[q] + 's.<br>How many sides do her shapes have altogether?', kind: 'number', answer: ans,
      steps: ['A ' + POLY[p] + ' has ' + p + ' sides and a ' + POLY[q] + ' has ' + q + '.', C(a + ' × ' + p + ' = ' + a * p) + ' and ' + C(c + ' × ' + q + ' = ' + c * q), C(a * p + ' + ' + c * q + ' = ' + b(ans))], hint: function () { return 'Work out the sides for each type of shape, then add.'; } };
  }
  function sideFromPerimeter(tier, r) {
    var n = r.int(5, 10), s = r.int(3, tier === 'H' ? 40 : 12);
    return { text: 'A regular ' + POLY[n] + ' has a perimeter of ' + n * s + ' cm.<br>How long is each side?', kind: 'number', unit: 'cm', answer: s,
      steps: ['A regular ' + POLY[n] + ' has ' + n + ' equal sides.', 'Share the perimeter equally between them: ' + C(n * s + ' ÷ ' + n + ' = ' + s), 'Each side is ' + b(s) + ' cm.'], hint: function () { return 'Divide the perimeter by the number of sides.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Name shapes, angles and circle parts', gens: [polygonName, angleType, circlePart] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Apply the definitions', gens: [regular, diameter, countObtuse] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Use shape facts', gens: [perimeterRegular, sidesTotal, sideFromPerimeter] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
