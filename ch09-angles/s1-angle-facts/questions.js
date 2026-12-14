/* Question generators for 9.1 Angle facts. */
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
  function onLine(tier, r) {
    var a = r.int(15, 165);
    return { text: 'Two angles lie next to each other on a straight line. One of them is ' + deg(a) + '.<br>What is the other angle?', kind: 'number', unit: '°', answer: 180 - a,
      steps: ['Angles on a straight line add up to 180°.', K('180 − ' + a + ' = ' + b(180 - a)) + '°'], hint: function (given) { return given === 360 - a ? 'A straight line is a half turn: 180°, not 360°.' : given === 90 - a ? 'A straight line is 180°. 90° is a right angle.' : null; } };
  }
  function aroundPoint(tier, r) {
    var n = tier === 'H' ? 3 : r.int(2, 3), as = [], left = 360, i;
    for (i = 0; i < n; i++) { var a = r.int(40, Math.min(150, left - 40 * (n - i))); as.push(a); left -= a; }
    return { text: (n + 1) + ' angles meet at a point and make a full turn. ' + (n === 2 ? 'Two' : 'Three') + ' of them are ' + Q.list(as.map(deg)) + '.<br>What is the remaining angle?', kind: 'number', unit: '°', answer: left,
      steps: ['Angles around a point add up to 360°.', 'Add the known angles: ' + K(as.join(' + ') + ' = ' + (360 - left)), K('360 − ' + (360 - left) + ' = ' + b(left)) + '°'], hint: function (given) { return given === 180 - (360 - left) ? 'A full turn is 360°.' : null; } };
  }
  function opposite(tier, r) {
    var a = r.int(20, 160), want = r.bool();
    return { text: 'Two straight lines cross. One of the four angles at the crossing is ' + deg(a) + '.<br>What is the angle ' + (want ? b('opposite') + ' it?' : b('next to') + ' it?'), kind: 'number', unit: '°', answer: want ? a : 180 - a,
      steps: want ? ['Vertically opposite angles are equal.', 'The opposite angle is also ' + b(a) + '°.'] : ['The angle next to it lies on the same straight line, and angles on a straight line add up to 180°.', K('180 − ' + a + ' = ' + b(180 - a)) + '°'], hint: function (given) { return given === (want ? 180 - a : a) ? (want ? 'Opposite angles at a crossing are equal.' : 'The angle next to it is on a straight line with it.') : null; } };
  }
  function rightAngle(tier, r) {
    var a = r.int(8, 82);
    return { text: 'A right angle is split into two parts. One part is ' + deg(a) + '.<br>What is the other part?', kind: 'number', unit: '°', answer: 90 - a,
      steps: ['A right angle is 90°.', K('90 − ' + a + ' = ' + b(90 - a)) + '°'], hint: function (given) { return given === 180 - a ? 'A right angle is 90°.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function classify(tier, r) {
    var type = r.pick(['acute', 'obtuse', 'reflex', 'right']), a = type === 'acute' ? r.int(5, 89) : type === 'obtuse' ? r.int(91, 179) : type === 'reflex' ? r.int(181, 355) : 90;
    return mcq(r, 'What type of angle is ' + deg(a) + '?', '§' + type.charAt(0).toUpperCase() + type.slice(1), ['Acute', 'Obtuse', 'Reflex', 'Right'].filter(function (t) { return t.toLowerCase() !== type; }).map(function (t) { return '§' + t; }),
      ['Acute: less than 90°. Right: exactly 90°. Obtuse: between 90° and 180°. Reflex: between 180° and 360°.', deg(a) + ' is ' + (type === 'right' ? 'exactly 90°' : type === 'acute' ? 'less than 90°' : type === 'obtuse' ? 'between 90° and 180°' : 'more than 180°') + '.', 'It is ' + (type === 'right' ? 'a ' : type === 'acute' ? 'an ' : type === 'obtuse' ? 'an ' : 'a ') + b(type) + ' angle.'], 'Compare the angle with 90° and 180°.');
  }
  function straightOrNot(tier, r) {
    var a = r.int(30, 150), ok = r.bool(), c = ok ? 180 - a : 180 - a + r.pick([-10, -5, 5, 10]);
    return mcq(r, 'Sam says angles of ' + deg(a) + ' and ' + deg(c) + ' fit together to make a straight line.<br>Is Sam right?', ok ? '§Yes, because they add up to 180°' : '§No, because they add up to ' + (a + c) + '°, not 180°', ok ? ['§No, because they add up to ' + (a + c + 10) + '°', '§No, because they are not equal', '§Yes, because they add up to 360°'] : ['§Yes, because they add up to 180°', '§Yes, because one is acute and one is obtuse', '§No, because they are not equal'],
      ['Two angles make a straight line only if they add up to 180°.', K(a + ' + ' + c + ' = ' + (a + c)), ok ? b('Yes') + ', the total is 180°.' : b('No') + ', the total is ' + (a + c) + '°.'], 'Add the two angles.');
  }
  function reason(tier, r) {
    var a = r.int(25, 155), kind = r.int(0, 2);
    var qs = ['Two straight lines cross. One angle is ' + deg(a) + ' and the angle opposite it is also ' + deg(a) + '.', 'A straight line has two angles on one side of it: ' + deg(a) + ' and ' + deg(180 - a) + '.', 'Three angles at a point are ' + deg(a) + ', ' + deg(100) + ' and ' + deg(260 - a) + '.'];
    var rs = ['§Vertically opposite angles are equal', '§Angles on a straight line add up to 180°', '§Angles around a point add up to 360°'];
    return mcq(r, qs[kind] + '<br>Which angle fact explains this?', rs[kind], rs.filter(function (x, i) { return i !== kind; }).concat(['§Angles in a triangle add up to 180°']),
      ['Look at how the angles are arranged: at a crossing, along a line, or all the way round a point.', kind === 0 ? 'The angles are across the crossing from each other.' : kind === 1 ? K(a + ' + ' + (180 - a) + ' = 180') + ', and they sit along a straight line.' : K(a + ' + 100 + ' + (260 - a) + ' = 360') + ', a full turn.', b(rs[kind].slice(1)) + '.'], 'In an exam the reason must be stated in words like these.');
  }
  /* ---------- problem solving ---------- */
  function algebraLine(tier, r) {
    var k = r.int(2, 4), x = r.int(15, Math.floor(170 / (k + 1))), c = 180 - (k + 1) * x;
    return { text: 'Three angles on a straight line are ' + K(it('x') + '°') + ', ' + K(k + it('x') + '°') + ' and ' + deg(c) + '.<br>Find the value of ' + it('x') + '.', kind: 'number', answer: x,
      steps: ['Angles on a straight line add up to 180°: ' + K(it('x') + ' + ' + k + it('x') + ' + ' + c + ' = 180'), K((k + 1) + it('x') + ' = ' + (180 - c)), it('x') + ' = ' + b(x)], hint: function () { return 'Add the three angles and set the total equal to 180.'; } };
  }
  function algebraPoint(tier, r) {
    var x = r.int(20, 50), a = r.int(2, 3), c = 360 - (a + 2) * x - 90;
    return { text: 'The angles around a point are ' + K(it('x') + '°') + ', ' + K(a + it('x') + '°') + ', ' + K(it('x') + '°') + ', ' + deg(c) + ' and a right angle.<br>Find the value of ' + it('x') + '.', kind: 'number', answer: x,
      steps: ['Angles around a point add up to 360°, and the right angle is 90°: ' + K((a + 2) + it('x') + ' + ' + c + ' + 90 = 360'), K((a + 2) + it('x') + ' = ' + (270 - c)), it('x') + ' = ' + b(x)], hint: function () { return 'Remember the right angle is 90°. The total is 360°.'; } };
  }
  function clock(tier, r) {
    var h = r.int(1, 5), half = tier === 'H' && r.bool();
    return half ? { text: 'What is the smaller angle between the hands of a clock at half past ' + h + '?', kind: 'number', unit: '°', answer: 180 - 30 * h - 15,
        steps: ['Each hour mark is ' + K('360 ÷ 12 = 30') + '° from the next.', 'At half past, the minute hand points at 6. The hour hand is halfway between ' + h + ' and ' + (h + 1) + ', which is ' + (h + 0.5) + ' hour marks round.', 'The gap is ' + K('6 − ' + (h + 0.5) + ' = ' + (5.5 - h)) + ' hour marks: ' + K((5.5 - h) + ' × 30 = ' + b(180 - 30 * h - 15)) + '°'], hint: function (given) { return given === 180 - 30 * h ? 'At half past, the hour hand has moved halfway to the next number.' : null; } }
      : { text: 'What is the smaller angle between the hands of a clock at ' + h + ' o’clock?', kind: 'number', unit: '°', answer: 30 * h,
        steps: ['A full turn is 360° and the clock face has 12 equal gaps: ' + K('360 ÷ 12 = 30') + '° each.', 'At ' + h + ' o’clock the hands are ' + h + ' gap' + (h > 1 ? 's' : '') + ' apart.', K(h + ' × 30 = ' + b(30 * h)) + '°'], hint: function () { return 'Work out the angle between two neighbouring numbers on the clock first.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Find missing angles', gens: [onLine, aroundPoint, opposite, rightAngle] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Name angles and give reasons', gens: [classify, straightOrNot, reason] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Angles with algebra', gens: [algebraLine, algebraPoint, clock] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
