/* Question generators for 6.1 Geometrical instruments. */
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
  function scale(tier, r) {
    var a = r.int(2, 17) * 5 + r.pick([0, 0, 2, 3]), acute = r.bool(), ans = acute ? a : 180 - a; if (a === 90) a = 85, ans = acute ? 85 : 95;
    return { text: 'A protractor has two scales. For one angle the two scales read ' + a + ' and ' + (180 - a) + '.<br>The angle is clearly ' + b(acute ? 'acute' : 'obtuse') + '. What is its size?', kind: 'number', unit: '°', answer: ans,
      steps: ['The two scales on a protractor always add up to 180, so one reading is acute and the other is obtuse.', (acute ? 'An acute angle is less than 90°.' : 'An obtuse angle is between 90° and 180°.') + ' Choose the reading that fits.', 'The angle is ' + b(ans) + '°. Always decide first whether the angle is acute or obtuse, then choose the scale that starts at 0 on the arm of the angle.'], hint: function (given) { return given === 180 - ans ? 'That reading is ' + (acute ? 'obtuse' : 'acute') + ', but the angle is ' + (acute ? 'acute' : 'obtuse') + '.' : null; } };
  }
  function tool(tier, r) {
    var q = r.pick([['draw a triangle when you are given the lengths of all three sides', 'A ruler and a pair of compasses', 'Draw one side with the ruler. Set the compasses to each of the other lengths and draw an arc from each end. The arcs cross at the third corner.'], ['draw a triangle when you are given two sides and the angle between them', 'A ruler and a protractor', 'Draw one side, measure the angle at one end with the protractor, then mark the second side along the new line.'], ['draw a circle with a radius of 4 cm', 'A ruler and a pair of compasses', 'Use the ruler to set the compasses to 4 cm, then turn them about the centre.'], ['measure the size of an angle', 'A protractor', 'Place the centre of the protractor on the vertex and line up the zero line with one arm.']]);
    var all = ['A ruler and a pair of compasses', 'A ruler and a protractor', 'A protractor', 'A ruler only', 'A pair of compasses only'];
    return mcq(r, 'Which equipment do you need to ' + q[0] + '?', '§' + q[1], r.shuffle(all.filter(function (x) { return x !== q[1]; })).slice(0, 3).map(function (x) { return '§' + x; }), ['A ruler measures and draws straight lines. A protractor measures and draws angles. Compasses draw arcs and circles and copy lengths.', q[2], 'You need ' + b(q[1].toLowerCase()) + '.'], 'Think about what each instrument measures.');
  }
  function canMake(tier, r) {
    var a = r.int(3, 9), c = r.int(3, 9), good = [a, c, a + c - r.int(1, Math.min(a, c) - 1 || 1)], bads = [[a, c, a + c + r.int(1, 4)], [a, c, a + c], [a + c + 3, a, c - 1 || 1]];
    var fmt = function (l) { return l.join(' cm, ') + ' cm'; };
    return mcq(r, 'Which set of three lengths can be the sides of a triangle?', '§' + fmt(good), bads.map(function (l) { return '§' + fmt(l); }),
      ['A triangle can only be made if the two shorter sides together are longer than the longest side. Otherwise the two arcs never cross.', bads.map(function (l) { var s = l.slice().sort(function (p, q) { return p - q; }); return fmt(l) + ': ' + s[0] + ' + ' + s[1] + ' = ' + (s[0] + s[1]) + ', which is not more than ' + s[2]; }).join('. ') + '.', (function () { var s = good.slice().sort(function (p, q) { return p - q; }); return fmt(good) + ': ' + s[0] + ' + ' + s[1] + ' = ' + (s[0] + s[1]) + ', which is more than ' + s[2] + '. ' + b('This set') + ' makes a triangle.'; })()], 'Add the two shortest lengths and compare with the longest.');
  }
  /* ---------- reasoning ---------- */
  function thirdSide(tier, r) {
    var a = r.int(3, tier === 'H' ? 20 : 9), c = r.int(a + 1, a + (tier === 'H' ? 15 : 8)), longest = r.bool(), ans = longest ? a + c - 1 : c - a + 1;
    return { text: 'Two sides of a triangle are ' + a + ' cm and ' + c + ' cm. The third side is a whole number of centimetres.<br>What is the ' + b(longest ? 'longest' : 'shortest') + ' the third side can be?', kind: 'number', unit: 'cm', answer: ans,
      steps: ['In any triangle, each side must be shorter than the other two added together.', longest ? 'The third side must be less than ' + C(a + ' + ' + c + ' = ' + (a + c)) : 'The longest side, ' + c + ', must be less than ' + a + ' + the third side, so the third side must be more than ' + C(c + ' − ' + a + ' = ' + (c - a)), 'The ' + (longest ? 'longest' : 'shortest') + ' whole number is ' + b(ans) + ' cm.'], hint: function (given) { return given === (longest ? a + c : c - a) ? 'With that length the three sides would lie flat in a straight line, not make a triangle.' : null; } };
  }
  function fixes(tier, r) {
    var a = r.int(4, 9), c = r.int(4, 9), g1 = r.int(4, 8) * 10, g2 = r.int(3, 7) * 10;
    return mcq(r, 'Which set of information does ' + b('not') + ' fix the size of a triangle?', '§Three angles: ' + g1 + '°, ' + g2 + '° and ' + (180 - g1 - g2) + '°', ['§Three sides: ' + a + ' cm, ' + c + ' cm and ' + (a + c - 2) + ' cm', '§Two sides, ' + a + ' cm and ' + c + ' cm, and the ' + g1 + '° angle between them', '§One side of ' + a + ' cm and the angles at each end of it, ' + g1 + '° and ' + g2 + '°'],
      ['Three sides, or two sides and the angle between them, or one side and the angles at its ends, each give exactly one triangle.', 'Three angles fix the shape but not the size. The triangle can be drawn small or large and still have the same angles.', 'The answer is ' + b('three angles') + '.'], 'Could you draw two triangles of different sizes that fit the information?');
  }
  function anglesMeasured(tier, r) {
    var a = r.int(35, 70), c = r.int(35, 70), name = r.pick(Q.NAMES);
    return { text: name + ' draws a triangle and measures two of its angles as ' + a + '° and ' + c + '°. She then measures the third angle as ' + (180 - a - c + r.pick([-12, -8, 7, 11])) + '°.<br>One measurement must be wrong. If the first two are right, what should the third angle be?', kind: 'number', unit: '°', answer: 180 - a - c,
      steps: ['The angles of a triangle add up to 180°. This is a useful check on any measurements.', C(a + ' + ' + c + ' = ' + (a + c)), C('180 − ' + (a + c) + ' = ' + b(180 - a - c)) + '°'], hint: function () { return 'Use the angle sum of a triangle.'; } };
  }
  /* ---------- problem solving ---------- */
  function drawing(tier, r) {
    var per = r.pick(tier === 'H' ? [2.5, 20, 25, 50] : [2, 5, 10]), cm = tier === 'H' ? r.int(22, 96) / 10 : r.int(3, 14), ans = Math.round(cm * per * 100) / 100;
    return { text: 'On a scale drawing, 1 cm represents ' + per + ' m. A wall is drawn ' + cm + ' cm long.<br>How long is the real wall?', kind: 'number', unit: 'm', answer: ans,
      steps: ['Every centimetre on the drawing stands for ' + per + ' metres.', C(cm + ' × ' + per + ' = ' + ans), 'The real wall is ' + b(ans) + ' m long.'], hint: function (given) { return Math.abs(given - cm / per) < 1e-9 ? 'The real wall is bigger than the drawing. Multiply.' : null; } };
  }
  function toDrawing(tier, r) {
    var per = r.pick([2, 4, 5, 10, 20]), real = per * r.int(3, 30) / (tier === 'H' ? 2 : 1), ans = real / per;
    return { text: 'A plan uses a scale of 1 cm to ' + per + ' m. A garden is ' + real + ' m long.<br>How long should it be drawn on the plan?', kind: 'number', unit: 'cm', answer: ans,
      steps: ['Each ' + per + ' m in real life is drawn as 1 cm.', 'How many lots of ' + per + ' m are in ' + real + ' m? ' + C(real + ' ÷ ' + per + ' = ' + ans), 'Draw it ' + b(ans) + ' cm long.'], hint: function (given) { return given === real * per ? 'The drawing is smaller than the real thing. Divide.' : null; } };
  }
  function perimeter(tier, r) {
    var a = r.int(4, 9), c = r.int(4, 9), d = r.int(5, 10), per = r.pick([2, 5, 10]);
    return { text: 'A triangular field is drawn to scale with sides of ' + a + ' cm, ' + c + ' cm and ' + d + ' cm. The scale is 1 cm to ' + per + ' m.<br>What is the perimeter of the real field?', kind: 'number', unit: 'm', answer: (a + c + d) * per,
      steps: ['Perimeter on the drawing: ' + C(a + ' + ' + c + ' + ' + d + ' = ' + (a + c + d)) + ' cm', 'Convert with the scale: ' + C((a + c + d) + ' × ' + per + ' = ' + (a + c + d) * per), 'The real perimeter is ' + b((a + c + d) * per) + ' m.'], hint: function (given) { return given === a + c + d ? 'That is the perimeter of the drawing in centimetres. Use the scale.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Use the right instrument', gens: [scale, tool, canMake] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What can and cannot be drawn', gens: [thirdSide, fixes, anglesMeasured] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Scale drawings', gens: [drawing, toDrawing, perimeter] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
