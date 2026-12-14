/* Question generators for 6.2 Bisectors and perpendiculars. */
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
  function halfAngle(tier, r) {
    var a = r.int(tier === 'H' ? 21 : 10, 85) * 2 + (tier === 'H' && r.bool() ? 1 : 0);
    return { text: 'An angle of ' + a + '° is bisected.<br>What is the size of each of the two angles made?', kind: 'number', unit: '°', answer: a / 2,
      steps: ['To bisect means to cut into two equal parts.', C(a + ' ÷ 2 = ' + a / 2), 'Each angle is ' + b(a / 2) + '°.'], hint: function (given) { return given === a * 2 ? 'Bisecting halves the angle.' : null; } };
  }
  function midpoint(tier, r) {
    var d = tier === 'H' ? r.int(31, 99) / 5 : r.int(3, 15) * 2; d = Math.round(d * 10) / 10;
    return { text: 'The perpendicular bisector of the line AB crosses AB at the point M. AB is ' + d + ' cm long.<br>How long is AM?', kind: 'number', unit: 'cm', answer: Math.round(d / 2 * 100) / 100,
      steps: ['A perpendicular bisector crosses a line at 90° and cuts it exactly in half.', 'M is the midpoint of AB: ' + C(d + ' ÷ 2 = ' + Math.round(d / 2 * 100) / 100), 'AM is ' + b(Math.round(d / 2 * 100) / 100) + ' cm.'], hint: function () { return 'A bisector cuts the line into two equal parts.'; } };
  }
  function whichConstruction(tier, r) {
    var bank = [['Open the compasses to more than half of AB. Draw arcs from A and from B, above and below the line. Join the two points where the arcs cross.', 'The perpendicular bisector of AB'], ['Draw an arc centred on the vertex that cuts both arms. From each of those two points draw arcs that cross. Join the crossing point to the vertex.', 'The bisector of an angle'], ['From point P, draw an arc that cuts the line in two places. From each of those two places draw arcs that cross on the other side of the line. Join P to the crossing point.', 'The perpendicular from a point P to a line'], ['Draw a line AB. With the compasses set to the length AB, draw arcs from A and from B. Join the crossing point to A and to B.', 'An equilateral triangle']];
    var q = r.pick(bank);
    return mcq(r, 'What do these steps construct?<br>' + q[0], '§' + q[1], bank.filter(function (x) { return x !== q; }).map(function (x) { return '§' + x[1]; }),
      ['Look at where the compass point is placed first. Starting from the two ends of a line gives a perpendicular bisector. Starting from the vertex of an angle gives an angle bisector.', 'Starting from a point that is off the line gives the perpendicular from that point. Using the length of the line itself as the radius gives an equilateral triangle.', 'These steps construct ' + b(q[1].toLowerCase()) + '.'], 'Where is the compass point placed first?');
  }
  /* ---------- reasoning ---------- */
  function equidistant(tier, r) {
    var pa = r.int(4, 15), ab = r.int(4, 2 * pa - 2);
    return { text: 'P is a point on the perpendicular bisector of AB. AB is ' + ab + ' cm and PA is ' + pa + ' cm.<br>How long is PB?', kind: 'number', unit: 'cm', answer: pa,
      steps: ['Every point on the perpendicular bisector of AB is the same distance from A as from B.', 'So PB = PA. The length of AB does not matter here.', 'PB is ' + b(pa) + ' cm.'], hint: function (given) { return given === ab / 2 ? 'That is the distance from A to the midpoint. P is a point on the bisector, not the midpoint itself.' : null; } };
  }
  function compassWidth(tier, r) {
    var ab = r.int(4, 9) * 2, half = ab / 2, right = half + r.int(1, 3);
    return mcq(r, 'To construct the perpendicular bisector of a line AB that is ' + ab + ' cm long, arcs are drawn from A and from B.<br>Which compass setting will work?', '§' + right + ' cm', ['§' + half + ' cm', '§' + (half - 1) + ' cm', '§' + (half - 2) + ' cm'],
      ['The arcs from A and B must cross each other in two places, one on each side of the line.', 'Half of AB is ' + half + ' cm. If the compasses are set to less than ' + half + ' cm the arcs do not reach each other. At exactly ' + half + ' cm they only touch, at one point on the line itself.', 'The setting must be more than half of AB: ' + b(right + ' cm') + '.'], 'How far is it from A to the middle of the line?');
  }
  function rhombus(tier, r) {
    var rad = r.int(5, 9), ab = r.int(4, 2 * rad - 2);
    return { text: 'AB is ' + ab + ' cm. Arcs of radius ' + rad + ' cm are drawn from A and from B. They cross at P and Q.<br>What is the perimeter of the quadrilateral APBQ?', kind: 'number', unit: 'cm', answer: 4 * rad,
      steps: ['P and Q are each on both arcs, so they are ' + rad + ' cm from A and ' + rad + ' cm from B.', 'That makes AP, PB, BQ and QA all ' + rad + ' cm: APBQ is a rhombus. (Its diagonals PQ and AB bisect each other at 90°, which is why the construction works.)', C('4 × ' + rad + ' = ' + b(4 * rad)) + ' cm'], hint: function (given) { return given === 2 * rad + ab ? 'AB is a diagonal of APBQ, not one of its sides.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function repeated(tier, r) {
    var start = r.pick([60, 90, 120]), k = r.int(1, tier === 'H' ? 3 : 2), ans = start / Math.pow(2, k);
    return { text: 'An angle of ' + start + '° is constructed and then bisected. ' + (k > 1 ? 'One of the new angles is bisected again' + (k > 2 ? ', and then one more time' : '') + '. ' : '') + '<br>What is the size of the smallest angle made?', kind: 'number', unit: '°', answer: ans,
      steps: ['Each bisection halves the angle.', (function () { var out = [], v = start; for (var i = 0; i < k; i++) { out.push(v + ' ÷ 2 = ' + v / 2); v /= 2; } return out.map(C).join(', then '); })(), 'The smallest angle is ' + b(ans) + '°. Angles such as 30°, 45° and 15° can be constructed exactly this way, with no protractor.'], hint: function () { return 'Halve the angle once for each bisection.'; } };
  }
  function shortest(tier, r) {
    var d = r.int(3, 9), k = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), m = tier === 'H' ? 1 : 0;
    if (m) return { text: 'A point P is ' + k[0] + ' cm from a straight road, measured along the perpendicular. A gate G is on the road, ' + k[1] + ' cm along from the foot of the perpendicular.<br>How far is P from the gate in a straight line?', kind: 'number', unit: 'cm', answer: k[2],
      steps: ['The perpendicular, the road and the line PG make a right-angled triangle with shorter sides ' + k[0] + ' and ' + k[1] + '.', 'By Pythagoras: ' + C(k[0] + '² + ' + k[1] + '² = ' + (k[0] * k[0] + k[1] * k[1])), C('√' + (k[0] * k[0] + k[1] * k[1]) + ' = ' + b(k[2])) + ' cm. This is longer than the perpendicular distance, ' + k[0] + ' cm, as it must be.'], hint: function () { return 'Sketch it: the perpendicular and the road meet at 90°.'; } };
    return mcq(r, 'A point P is not on the line L. Four straight paths are drawn from P to L. One is perpendicular to L and is ' + d + ' cm long.<br>What can you say about the other three paths?', '§They are all longer than ' + d + ' cm', ['§They are all shorter than ' + d + ' cm', '§They are all exactly ' + d + ' cm', '§Some are shorter and some are longer than ' + d + ' cm'],
      ['The shortest distance from a point to a line is always along the perpendicular.', 'Any other path is the longest side of a right-angled triangle that has the perpendicular as one of its shorter sides.', 'So the other paths are ' + b('all longer than ' + d + ' cm') + '.'], 'Which path from a point to a line is the shortest?');
  }
  function sumOfArcs(tier, r) {
    var rad = r.int(4, 12), ab = r.int(3, 2 * rad - 2);
    return { text: 'A and B are ' + ab + ' cm apart. Arcs of radius ' + rad + ' cm centred on A and on B cross at the point P.<br>What is the perimeter of triangle APB?', kind: 'number', unit: 'cm', answer: 2 * rad + ab,
      steps: ['P is on the arc centred on A, so AP = ' + rad + ' cm. It is also on the arc centred on B, so BP = ' + rad + ' cm.', 'Triangle APB is isosceles with sides ' + rad + ', ' + rad + ' and ' + ab + '.', C(rad + ' + ' + rad + ' + ' + ab + ' = ' + b(2 * rad + ab)) + ' cm'], hint: function (given) { return given === 2 * rad ? 'Include the side AB as well.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'What a bisector does', gens: [halfAngle, midpoint, whichConstruction] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Why the constructions work', gens: [equidistant, compassWidth, rhombus] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Use bisectors and perpendiculars', gens: [repeated, shortest, sumOfArcs] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
