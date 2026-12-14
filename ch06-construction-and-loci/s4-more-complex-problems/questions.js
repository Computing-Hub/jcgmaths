/* Question generators for 6.4 More complex problems (loci with scales and combined conditions). */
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
  function scaleRadius(tier, r) {
    var per = r.pick([2, 4, 5, 10]), real = per * r.int(3, 16) / (tier === 'H' ? 2 : 1);
    return { text: 'A map uses a scale of 1 cm to ' + per + ' km. A lifeboat can reach any point within ' + real + ' km of its station.<br>What radius, in centimetres, should be used to draw this region on the map?', kind: 'number', unit: 'cm', answer: real / per,
      steps: ['The region is a circle centred on the station.', 'Convert the real radius using the scale: ' + C(real + ' ÷ ' + per + ' = ' + real / per), 'Draw a circle of radius ' + b(real / per) + ' cm.'], hint: function (given) { return given === real * per ? 'The map is smaller than real life. Divide by the scale.' : null; } };
  }
  function realDistance(tier, r) {
    var per = r.pick([5, 10, 20, 50]), cm = tier === 'H' ? r.int(12, 78) / 10 : r.int(2, 12);
    return { text: 'On a plan with a scale of 1 cm to ' + per + ' m, the perpendicular bisector of two gateposts crosses a path ' + cm + ' cm from one gatepost.<br>How far is that in real life?', kind: 'number', unit: 'm', answer: Math.round(cm * per * 10) / 10,
      steps: ['Each centimetre on the plan represents ' + per + ' m.', C(cm + ' × ' + per + ' = ' + Math.round(cm * per * 10) / 10), 'The real distance is ' + b(Math.round(cm * per * 10) / 10) + ' m.'], hint: function () { return 'Multiply the length on the plan by the scale.'; } };
  }
  function whichLocus(tier, r) {
    var bank = [['A tree must be planted the same distance from two straight fences that meet at a corner.', 'The bisector of the angle between the fences'], ['A tap must be the same distance from two gateposts.', 'The perpendicular bisector of the line joining the gateposts'], ['A sprinkler must water everything within 6 m of it.', 'A circle of radius 6 m round the sprinkler'], ['A path must stay exactly 2 m from a straight wall.', 'A line parallel to the wall, 2 m from it']];
    var q = r.pick(bank);
    return mcq(r, q[0] + '<br>Which construction is needed?', '§' + q[1], bank.filter(function (x) { return x !== q; }).map(function (x) { return '§' + x[1]; }), ['Decide what the distance is measured from: one point, two points, one line or two lines.', 'One point gives a circle. Two points give a perpendicular bisector. One line gives a parallel line. Two lines give an angle bisector.', 'Here the construction is ' + b(q[1].charAt(0).toLowerCase() + q[1].slice(1)) + '.'], 'Is the distance measured from points or from lines, and how many?');
  }
  /* ---------- reasoning ---------- */
  function lineAndCircle(tier, r) {
    var h = r.int(2, 7), mode = r.int(0, 2), rad = mode === 0 ? h + r.int(1, 5) : mode === 1 ? h : h - r.int(1, h - 1), ans = [4, 2, 0][mode];
    return { text: 'P is a point on a long straight line. A point X is exactly ' + rad + ' cm from P and exactly ' + h + ' cm from the line.<br>How many possible positions are there for X?', kind: 'number', answer: ans,
      steps: ['“' + rad + ' cm from P” is a circle centred on P. “' + h + ' cm from the line” is a pair of parallel lines, one each side.', mode === 0 ? 'The parallel lines are ' + h + ' cm away, closer than the radius ' + rad + ' cm, so each one cuts the circle twice.' : mode === 1 ? 'The parallel lines are exactly one radius away, so each just touches the circle once.' : 'The parallel lines are ' + h + ' cm away, further than the radius ' + rad + ' cm, so they miss the circle.', 'There are ' + b(ans) + ' possible positions.'], hint: function (given) { return given === 2 && mode === 0 ? 'There is a parallel line on each side of the original line.' : null; } };
  }
  function bothConditions(tier, r) {
    var d = r.int(3, 8);
    var q = r.pick([['within ' + d + ' km of A, and nearer to B than to A', 'Inside the circle round A, on B’s side of the perpendicular bisector of AB', ['Inside the circle round A, on A’s side of the perpendicular bisector of AB', 'Outside the circle round A, on B’s side of the perpendicular bisector of AB', 'On the perpendicular bisector of AB only']], ['more than ' + d + ' km from A, and nearer to A than to B', 'Outside the circle round A, on A’s side of the perpendicular bisector of AB', ['Inside the circle round A, on A’s side of the perpendicular bisector of AB', 'Outside the circle round A, on B’s side of the perpendicular bisector of AB', 'Inside the circle round A, on B’s side of the perpendicular bisector of AB']]]);
    return mcq(r, 'Two towns A and B are on a map. A new shop must be ' + q[0] + '.<br>Which region should be shaded?', '§' + q[1], q[2].map(function (x) { return '§' + x; }), ['Deal with one condition at a time. The distance from A gives a circle of radius ' + d + ' km round A: inside for “within”, outside for “more than”.', '“Nearer to” one town gives the perpendicular bisector of AB as the boundary, and the region is the side containing that town.', 'The shop must satisfy both, so shade ' + b(q[1].charAt(0).toLowerCase() + q[1].slice(1)) + '.'], 'Shade lightly for each condition separately. The answer is where the two shadings overlap.');
  }
  function trianglePoints(tier, r) {
    var q = r.pick([['the same distance from all three corners of a triangle', 'Where the perpendicular bisectors of the sides meet', 'Each perpendicular bisector holds the points equidistant from two corners. Where two of them cross is equidistant from all three.'], ['the same distance from all three sides of a triangle', 'Where the bisectors of the angles meet', 'Each angle bisector holds the points equidistant from two sides. Where two of them cross is equidistant from all three.']]);
    return mcq(r, 'A point inside a triangle is ' + q[0] + '.<br>How can the point be found?', '§' + q[1], ['§' + (q[1] === 'Where the bisectors of the angles meet' ? 'Where the perpendicular bisectors of the sides meet' : 'Where the bisectors of the angles meet'), '§At the midpoint of the longest side', '§By drawing a circle of any radius round one corner'], ['Distances from points use perpendicular bisectors. Distances from lines use angle bisectors.', q[2], 'The point is ' + b(q[1].charAt(0).toLowerCase() + q[1].slice(1)) + '.'], 'Corners are points; sides are lines. Which bisector goes with which?');
  }
  /* ---------- problem solving ---------- */
  function coverage(tier, r) {
    if (tier === 'H') {
      var k = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), h = k[0], half = k[1], rad = k[2];
      return { text: 'A phone mast has a range of ' + rad + ' km. A straight road passes ' + h + ' km from the mast at its nearest point.<br>What length of the road is within range of the mast?', kind: 'number', unit: 'km', answer: 2 * half,
        steps: ['The range is a circle of radius ' + rad + ' km. The road cuts across it as a chord, ' + h + ' km from the centre.', 'The radius to one end of the chord, the ' + h + ' km perpendicular and half the chord make a right-angled triangle: ' + C('√(' + rad + '² − ' + h + '²) = √' + (rad * rad - h * h) + ' = ' + half), 'The chord is twice that: ' + C('2 × ' + half + ' = ' + b(2 * half)) + ' km'], hint: function (given) { return given === half ? 'That is half the length. The road is in range on both sides of the nearest point.' : null; } };
    }
    var r1 = r.int(4, 9), r2 = r.int(4, 9), d = r1 + r2 + r.int(1, 6);
    return { text: 'Two lighthouses are ' + d + ' km apart on a straight coast. Their lights can be seen from ' + r1 + ' km and ' + r2 + ' km away.<br>What length of the coast between them is out of range of both lights?', kind: 'number', unit: 'km', answer: d - r1 - r2,
      steps: ['The first light covers ' + r1 + ' km of the coast from its end. The second covers ' + r2 + ' km from the other end.', 'Together they cover ' + C(r1 + ' + ' + r2 + ' = ' + (r1 + r2)) + ' km of the ' + d + ' km.', 'The gap is ' + C(d + ' − ' + (r1 + r2) + ' = ' + b(d - r1 - r2)) + ' km'], hint: function () { return 'Mark how far each light reaches along the coast.'; } };
  }
  function planting(tier, r) {
    var per = r.pick([2, 4, 5]), real = per * r.int(2, 9) / 2;
    return { text: 'A garden plan uses a scale of 1 cm to ' + per + ' m. A tree must be planted at least ' + real + ' m from the house wall.<br>On the plan, how far from the wall should the boundary line be drawn?', kind: 'number', unit: 'cm', answer: real / per,
      steps: ['The boundary is a line parallel to the wall. The tree can go anywhere on the far side of it.', 'Convert ' + real + ' m with the scale: ' + C(real + ' ÷ ' + per + ' = ' + real / per), 'Draw the line ' + b(real / per) + ' cm from the wall.'], hint: function () { return 'Divide the real distance by the number of metres each centimetre represents.'; } };
  }
  function treasure(tier, r) {
    var ab = r.int(3, 8) * 2, rad = ab / 2 + r.int(1, 4);
    return { text: 'Treasure is buried the same distance from two trees, A and B, which are ' + ab + ' m apart. It is also exactly ' + rad + ' m from tree A.<br>How far is the treasure from tree B?', kind: 'number', unit: 'm', answer: rad,
      steps: ['“The same distance from A and B” puts the treasure on the perpendicular bisector of AB.', 'Every point on that bisector is as far from B as it is from A.', 'It is ' + rad + ' m from A, so it is ' + b(rad) + ' m from B. (There are two possible spots, one each side of the line AB.)'], hint: function (given) { return given === ab - rad || given === ab / 2 ? 'Use the fact that the treasure is equally far from both trees.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Loci on scale drawings', gens: [scaleRadius, realDistance, whichLocus] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Combine two conditions', gens: [lineAndCircle, bothConditions, trianglePoints] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Loci problems in context', gens: [coverage, planting, treasure] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
