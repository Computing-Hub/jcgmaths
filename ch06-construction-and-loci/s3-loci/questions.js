/* Question generators for 6.3 Loci. */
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
  function basic(tier, r) {
    var d = r.int(2, 9);
    var bank = [['exactly ' + d + ' cm from a fixed point P', 'A circle with centre P and radius ' + d + ' cm', 'Every point at a fixed distance from one point lies on a circle.'], ['the same distance from two fixed points A and B', 'The perpendicular bisector of AB', 'Points equidistant from A and B lie on the line that cuts AB in half at right angles.'], ['the same distance from two lines that cross', 'The bisectors of the angles between the lines', 'Points equidistant from two crossing lines lie on the angle bisectors.'], ['exactly ' + d + ' cm from a long straight line', 'Two lines parallel to it, one on each side, ' + d + ' cm away', 'A fixed distance from a line gives a parallel line on each side.']];
    var q = r.pick(bank);
    return mcq(r, 'What is the locus of points that are ' + q[0] + '?', '§' + q[1], bank.filter(function (x) { return x !== q; }).map(function (x) { return '§' + x[1]; }), ['A locus is the set of all points that obey a rule.', q[2], 'The locus is ' + b(q[1].charAt(0).toLowerCase() + q[1].slice(1)) + '.'], 'Mark a few points that obey the rule and see what shape they make.');
  }
  function region(tier, r) {
    var d = r.int(2, 9), type = r.pick(['less', 'more', 'nearer']);
    var q = { less: ['less than ' + d + ' cm from a point P', 'The inside of a circle, centre P, radius ' + d + ' cm', ['The circle itself, centre P, radius ' + d + ' cm', 'The outside of a circle, centre P, radius ' + d + ' cm', 'A square of side ' + d + ' cm centred on P'], 'The circle is the boundary: points exactly ' + d + ' cm away. Points nearer than that are inside it.'],
      more: ['more than ' + d + ' cm from a point P', 'The outside of a circle, centre P, radius ' + d + ' cm', ['The circle itself, centre P, radius ' + d + ' cm', 'The inside of a circle, centre P, radius ' + d + ' cm', 'A line ' + d + ' cm from P'], 'The circle is the boundary. Points further away than ' + d + ' cm are outside it.'],
      nearer: ['nearer to A than to B', 'The side of the perpendicular bisector of AB that contains A', ['The perpendicular bisector of AB itself', 'The side of the perpendicular bisector of AB that contains B', 'A circle with centre A passing through B'], 'The perpendicular bisector is the boundary: points on it are equally far from A and B. Points on A’s side of it are nearer to A.'] }[type];
    return mcq(r, 'Which region contains all the points that are ' + q[0] + '?', '§' + q[1], q[2].map(function (x) { return '§' + x; }), ['Find the boundary first: the locus of points where the two sides of the rule are exactly equal.', q[3], 'The region is ' + b(q[1].charAt(0).toLowerCase() + q[1].slice(1)) + '.'], 'Draw the boundary, then test one point on each side of it.');
  }
  function acrossLocus(tier, r) {
    var L = r.int(4, 12), d = r.int(1, 5);
    return { text: 'The locus of points exactly ' + d + ' cm from a line segment AB is drawn. AB is ' + L + ' cm long.<br>The locus is shaped like a running track. How long is it from one end to the other?', kind: 'number', unit: 'cm', answer: L + 2 * d,
      steps: ['Along the sides of AB the locus is two parallel lines, ' + d + ' cm away. Around each end it is a semicircle of radius ' + d + ' cm.', 'So the shape reaches ' + d + ' cm beyond A and ' + d + ' cm beyond B.', C(L + ' + ' + d + ' + ' + d + ' = ' + b(L + 2 * d)) + ' cm'], hint: function (given) { return given === L + d ? 'The locus extends past both ends of the segment.' : given === L ? 'The locus curves round each end of AB.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function howMany(tier, r) {
    var rad = r.int(4, 9), mode = r.int(0, 2), ab = mode === 0 ? r.int(3, 2 * rad - 1) : mode === 1 ? 2 * rad : 2 * rad + r.int(1, 5), ans = [2, 1, 0][mode];
    return { text: 'A and B are ' + ab + ' cm apart. A point is exactly ' + rad + ' cm from A and is also the same distance from A as from B.<br>How many such points are there?', kind: 'number', answer: ans,
      steps: ['“' + rad + ' cm from A” is a circle, centre A, radius ' + rad + '. “Same distance from A and B” is the perpendicular bisector of AB, which is ' + ab / 2 + ' cm from A at its nearest.', ab / 2 < rad ? ab / 2 + ' is less than ' + rad + ', so the bisector cuts through the circle.' : ab / 2 === rad ? ab / 2 + ' equals the radius, so the bisector only just touches the circle (at the midpoint of AB).' : ab / 2 + ' is more than ' + rad + ', so the bisector misses the circle completely.', 'There ' + (ans === 1 ? 'is ' : 'are ') + b(ans) + ' such point' + (ans === 1 ? '' : 's') + '.'], hint: function () { return 'Sketch the circle and the perpendicular bisector. How many times do they cross?'; } };
  }
  function twoCircles(tier, r) {
    var r1 = r.int(3, 8), r2 = r.int(3, 8), mode = r.int(0, 2), d = mode === 0 ? r.int(Math.abs(r1 - r2) + 1, r1 + r2 - 1) : mode === 1 ? r1 + r2 : r1 + r2 + r.int(1, 5), ans = [2, 1, 0][mode];
    return { text: 'P and Q are ' + d + ' cm apart. A point is exactly ' + r1 + ' cm from P and exactly ' + r2 + ' cm from Q.<br>How many such points are there?', kind: 'number', answer: ans,
      steps: ['The first condition is a circle of radius ' + r1 + ' cm round P. The second is a circle of radius ' + r2 + ' cm round Q. The points wanted are where the circles cross.', 'Compare the gap with the two radii added together: ' + C(r1 + ' + ' + r2 + ' = ' + (r1 + r2)) + ', and the centres are ' + d + ' cm apart.', (mode === 0 ? 'The circles overlap, so they cross twice' : mode === 1 ? 'The circles just touch' : 'The circles are too far apart to meet') + ': ' + b(ans) + ' point' + (ans === 1 ? '' : 's') + '.'], hint: function () { return 'Two circles can cross twice, touch once, or miss each other.'; } };
  }
  function overlap(tier, r) {
    var r1 = r.int(4, 9), r2 = r.int(4, 9), d = r.int(Math.max(r1, r2) + 1, r1 + r2 - 1);
    return { text: 'Two radio masts are ' + d + ' km apart. One has a range of ' + r1 + ' km and the other a range of ' + r2 + ' km.<br>On the straight road between the masts, what length of road can receive both signals?', kind: 'number', unit: 'km', answer: r1 + r2 - d,
      steps: ['The first signal covers the first ' + r1 + ' km of the road. The second covers the last ' + r2 + ' km.', 'Together those lengths make ' + C(r1 + ' + ' + r2 + ' = ' + (r1 + r2)) + ' km, but the road is only ' + d + ' km long.', 'The extra is the part counted twice, where both reach: ' + C((r1 + r2) + ' − ' + d + ' = ' + b(r1 + r2 - d)) + ' km'], hint: function () { return 'Mark on a line how far each signal reaches from its own end.'; } };
  }
  /* ---------- problem solving ---------- */
  function goat(tier, r) {
    var rope = r.int(2, 6) * 2, where = r.pick(['field', 'wall', 'corner']), k = where === 'field' ? rope * rope : where === 'wall' ? rope * rope / 2 : rope * rope / 4;
    var place = { field: 'a post in the middle of a large field', wall: 'a ring on a long straight wall', corner: 'a ring in the corner of a large walled yard, where two long walls meet at a right angle' }[where];
    return { text: 'A goat is tied by a ' + rope + ' m rope to ' + place + '.<br>The area it can reach is ' + it('k') + 'π square metres. What is the value of ' + it('k') + '?', kind: 'number', answer: k,
      steps: ['The goat can reach every point within ' + rope + ' m of where the rope is fixed: a circle of radius ' + rope + ' m, with area ' + C('π × ' + rope + '² = ' + rope * rope + 'π') + '.', where === 'field' ? 'Nothing is in the way, so it can reach the whole circle.' : where === 'wall' ? 'The wall blocks half of the circle, leaving a semicircle: ' + C(rope * rope + ' ÷ 2 = ' + k) : 'The two walls leave only a quarter of the circle: ' + C(rope * rope + ' ÷ 4 = ' + k), 'The area is ' + k + 'π m², so ' + it('k') + ' = ' + b(k) + '.'], hint: function (given) { return given === rope * rope && where !== 'field' ? 'The walls stop the goat reaching the whole circle.' : given === 2 * rope ? 'Area of a circle is π × radius², not π × diameter.' : null; } };
  }
  function sprinkler(tier, r) {
    var w = r.int(6, 14), rad = r.int(2, Math.floor(w / 2) - 1 || 2);
    return { text: 'A sprinkler in the centre of a square lawn waters everything within ' + rad + ' m of it. The lawn has sides of ' + w + ' m.<br>What is the shortest distance from the edge of the watered region to the edge of the lawn?', kind: 'number', unit: 'm', answer: w / 2 - rad,
      steps: ['The watered region is a circle of radius ' + rad + ' m at the centre of the lawn.', 'From the centre to the nearest edge of the lawn is half the side: ' + C(w + ' ÷ 2 = ' + w / 2) + ' m', 'The gap is ' + C(w / 2 + ' − ' + rad + ' = ' + b(w / 2 - rad)) + ' m'], hint: function (given) { return given === w - rad ? 'The sprinkler is in the centre, so start from half the side length.' : null; } };
  }
  function patrol(tier, r) {
    var L = r.int(10, 40), d = r.int(2, 6);
    return { text: 'A guard dog runs along a straight fence ' + L + ' m long. It can reach anything within ' + d + ' m of any point on the fence.<br>What is the greatest distance between two points the dog can reach?', kind: 'number', unit: 'm', answer: L + 2 * d,
      steps: ['The region the dog can reach is everything within ' + d + ' m of the fence: a rectangle with a semicircle on each end.', 'The two furthest points are at the tips of the semicircles, in line with the fence.', C(d + ' + ' + L + ' + ' + d + ' = ' + b(L + 2 * d)) + ' m'], hint: function (given) { return given === L ? 'The dog can also reach ' + d + ' m beyond each end of the fence.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'The four standard loci', gens: [basic, region, acrossLocus] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Where loci meet', gens: [howMany, twoCircles, overlap] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Loci in real situations', gens: [goat, sprinkler, patrol] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
