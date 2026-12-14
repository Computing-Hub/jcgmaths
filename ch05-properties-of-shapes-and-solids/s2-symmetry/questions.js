/* Question generators for 5.2 Symmetry. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  // [name, lines of symmetry, order of rotational symmetry]
  var SHAPES = [['an equilateral triangle', 3, 3], ['an isosceles triangle', 1, 1], ['a scalene triangle', 0, 1], ['a square', 4, 4], ['a rectangle', 2, 2], ['a rhombus', 2, 2], ['a parallelogram', 0, 2], ['a kite', 1, 1], ['a regular pentagon', 5, 5], ['a regular hexagon', 6, 6], ['a regular octagon', 8, 8]];
  function bare(n) { return n.replace(/^an? /, ''); }
  /* ---------- fluency ---------- */
  function lines(tier, r) {
    var s = r.pick(SHAPES);
    return { text: 'How many lines of symmetry does ' + b(s[0]) + ' have?', kind: 'number', answer: s[1],
      steps: ['A line of symmetry is a mirror line: folding along it makes the two halves match exactly.', s[1] === 0 ? 'No fold makes the two halves of ' + s[0] + ' match.' + (bare(s[0]) === 'parallelogram' ? ' Folding along a diagonal does not work: the halves do not land on each other.' : '') : 'Count every mirror line, including ones through corners and ones through the middles of sides.', cap(s[0]) + ' has ' + b(s[1]) + ' line' + (s[1] === 1 ? '' : 's') + ' of symmetry.'],
      hint: function (given) { return bare(s[0]) === 'parallelogram' && given === 2 ? 'Try folding a parallelogram along a diagonal. The two halves do not match up.' : bare(s[0]) === 'rectangle' && given === 4 ? 'The diagonals of a rectangle are not lines of symmetry. Only a square has those.' : null; } };
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function order(tier, r) {
    var s = r.pick(SHAPES);
    return { text: 'What is the order of rotational symmetry of ' + b(s[0]) + '?', kind: 'number', answer: s[2],
      steps: ['The order of rotational symmetry is the number of positions in one full turn where the shape looks exactly the same.', s[2] === 1 ? cap(s[0]) + ' only looks the same after a complete turn.' : cap(s[0]) + ' looks the same every ' + 360 / s[2] + '°.', 'The order is ' + b(s[2]) + '.' + (s[2] === 1 ? ' Order 1 means it has no rotational symmetry.' : '')],
      hint: function (given) { return given === 0 ? 'Every shape fits onto itself after a full turn, so the smallest possible order is 1.' : null; } };
  }
  function regularN(tier, r) {
    var n = r.int(5, tier === 'H' ? 20 : 12), what = r.bool();
    return { text: 'A regular polygon has ' + n + ' sides.<br>' + (what ? 'How many lines of symmetry does it have?' : 'What is its order of rotational symmetry?'), kind: 'number', answer: n,
      steps: ['A regular polygon has equal sides and equal angles, so it is as symmetrical as a polygon can be.', 'Its number of lines of symmetry and its order of rotational symmetry both equal its number of sides.', 'The answer is ' + b(n) + '.'], hint: function () { return 'Think about an equilateral triangle (3 and 3) and a square (4 and 4).'; } };
  }
  /* ---------- reasoning ---------- */
  function whichShape(tier, r) {
    var s = r.pick(SHAPES.filter(function (x) { return SHAPES.filter(function (y) { return y[1] === x[1] && y[2] === x[2]; }).length <= 2; }));
    var wrongs = r.shuffle(SHAPES.filter(function (x) { return x[1] !== s[1] || x[2] !== s[2]; })).slice(0, 3);
    return mcq(r, 'Which shape has exactly ' + b(s[1] + ' line' + (s[1] === 1 ? '' : 's') + ' of symmetry') + ' and ' + b('rotational symmetry of order ' + s[2]) + '?', '§' + cap(bare(s[0])), wrongs.map(function (w) { return '§' + cap(bare(w[0])); }),
      wrongs.map(function (w) { return cap(bare(w[0])) + ': ' + w[1] + ' line' + (w[1] === 1 ? '' : 's') + ', order ' + w[2] + '.'; }).concat([cap(bare(s[0])) + ': ' + s[1] + ' line' + (s[1] === 1 ? '' : 's') + ', order ' + s[2] + '. The answer is ' + b('the ' + bare(s[0])) + '.']), 'Check both properties for each shape.');
  }
  function letters(tier, r) {
    var yes = 'AHIMOTUVWXY'.split(''), no = 'BCDEFGJKLNPQRSZ'.split(''), k = r.int(1, 4), list = r.shuffle(r.shuffle(yes).slice(0, k).concat(r.shuffle(no).slice(0, 5 - k))), hits = list.filter(function (l) { return yes.indexOf(l) !== -1; });
    return { text: 'How many of these capital letters have a ' + b('vertical') + ' line of symmetry?<br>' + Q.calc(list.join(' &nbsp; ')), kind: 'number', answer: k,
      steps: ['A vertical line of symmetry runs top to bottom, so the left half is a mirror image of the right half.', 'The letters that work are ' + Q.list(hits) + '. Letters such as B, C, D and E have a horizontal mirror line instead, and N, S and Z have none.', b(k) + ' of the letters ' + (k === 1 ? 'has' : 'have') + ' a vertical line of symmetry.'], hint: function () { return 'Imagine a mirror standing upright down the middle of each letter.'; } };
  }
  function turn(tier, r) {
    var k = r.pick(tier === 'H' ? [5, 8, 9, 10, 12, 15, 18, 20] : [2, 3, 4, 5, 6, 8]);
    return { text: 'A shape has rotational symmetry of order ' + k + '.<br>What is the smallest angle it can be turned through so that it looks exactly the same?', kind: 'number', unit: '°', answer: 360 / k,
      steps: ['Order ' + k + ' means the shape matches itself ' + k + ' times in a full turn of 360°.', 'The matches are equally spaced: ' + C('360 ÷ ' + k + ' = ' + 360 / k), 'The smallest angle is ' + b(360 / k + '°') + '.'], hint: function () { return 'Share 360° equally between the ' + k + ' matching positions.'; } };
  }
  /* ---------- problem solving ---------- */
  function sidesFromTurn(tier, r) {
    var n = r.pick(tier === 'H' ? [9, 10, 12, 15, 18, 20, 24] : [3, 4, 5, 6, 8, 10]);
    return { text: 'A regular polygon looks exactly the same after a turn of ' + 360 / n + '°, and after no smaller turn.<br>How many sides does it have?', kind: 'number', answer: n,
      steps: ['A regular polygon with ' + it('n') + ' sides has rotational symmetry of order ' + it('n') + ', so it matches every 360° ÷ ' + it('n') + '.', C('360 ÷ ' + 360 / n + ' = ' + n), 'The polygon has ' + b(n) + ' sides.'], hint: function () { return 'How many turns of ' + 360 / n + '° make a full turn?'; } };
  }
  function total(tier, r) {
    var pick = r.shuffle(SHAPES.filter(function (s) { return s[1] > 0; })).slice(0, 3), ans = pick[0][1] + pick[1][1] + pick[2][1];
    return { text: 'A pattern is made from three separate shapes: ' + pick[0][0] + ', ' + pick[1][0] + ' and ' + pick[2][0] + '.<br>How many lines of symmetry do the three shapes have in total?', kind: 'number', answer: ans,
      steps: pick.map(function (s) { return cap(s[0]) + ' has ' + s[1] + '.'; }).concat([C(pick.map(function (s) { return s[1]; }).join(' + ') + ' = ' + b(ans))]), hint: function () { return 'Find the number for each shape, then add.'; } };
  }
  function spokes(tier, r) {
    var n = r.pick(tier === 'H' ? [9, 12, 15, 16, 18, 24] : [3, 4, 5, 6, 8, 10]);
    return { text: 'A wheel has ' + n + ' identical spokes, equally spaced.<br>What is the angle between one spoke and the next?', kind: 'number', unit: '°', answer: 360 / n,
      steps: ['The wheel has rotational symmetry of order ' + n + ': it looks the same each time one spoke moves to where the next one was.', 'The spokes share the full turn equally: ' + C('360 ÷ ' + n + ' = ' + 360 / n), 'The angle between spokes is ' + b(360 / n + '°') + '.'], hint: function () { return 'A full turn is 360°.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Lines and orders of symmetry', gens: [lines, order, regularN] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Compare the two kinds of symmetry', gens: [whichShape, letters, turn] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Use symmetry to find angles and sides', gens: [sidesFromTurn, total, spokes] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
