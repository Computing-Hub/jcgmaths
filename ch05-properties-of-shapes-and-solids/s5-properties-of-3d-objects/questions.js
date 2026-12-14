/* Question generators for 5.5 Properties of 3D objects. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  var BASE = { 3: 'triangular', 4: 'square', 5: 'pentagonal', 6: 'hexagonal', 7: 'heptagonal', 8: 'octagonal' };
  // [name, faces, edges, vertices, description of faces]
  var SOLIDS = [['a cube', 6, 12, 8, '6 square faces'], ['a cuboid', 6, 12, 8, '6 rectangular faces'], ['a triangular prism', 5, 9, 6, '2 triangular faces and 3 rectangular faces'], ['a square-based pyramid', 5, 8, 5, '1 square face and 4 triangular faces'], ['a tetrahedron (triangular-based pyramid)', 4, 6, 4, '4 triangular faces'], ['a pentagonal prism', 7, 15, 10, '2 pentagonal faces and 5 rectangular faces'], ['a hexagonal prism', 8, 18, 12, '2 hexagonal faces and 6 rectangular faces'], ['a pentagonal pyramid', 6, 10, 6, '1 pentagonal face and 5 triangular faces'], ['a hexagonal pyramid', 7, 12, 7, '1 hexagonal face and 6 triangular faces']];
  var WHAT = ['faces', 'edges', 'vertices'];
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* ---------- fluency ---------- */
  function counts(tier, r) {
    var s = r.pick(SOLIDS), w = r.int(0, 2);
    return { text: 'How many ' + b(WHAT[w]) + ' does ' + s[0] + ' have?', kind: 'number', answer: s[w + 1],
      steps: ['Faces are the flat surfaces, edges are the lines where two faces meet, and vertices are the corners.', cap(s[0]) + ' has ' + s[4] + '. Count the ' + WHAT[w] + ' systematically: top, bottom, then the sides.', 'It has ' + b(s[w + 1]) + ' ' + WHAT[w] + '. (In full: ' + s[1] + ' faces, ' + s[2] + ' edges, ' + s[3] + ' vertices.)'],
      hint: function (given) { return given === s[1] || given === s[2] || given === s[3] ? 'That is a correct count for this solid, but of a different feature. The question asks for ' + WHAT[w] + '.' : null; } };
  }
  function name(tier, r) {
    var pool = SOLIDS.filter(function (s) { return s[0] !== 'a cuboid'; }), s = r.pick(pool);
    return mcq(r, 'Which solid has exactly ' + s[4] + '?', '§' + cap(s[0].replace(/^a /, '')), r.shuffle(pool.filter(function (x) { return x !== s; })).slice(0, 3).map(function (x) { return '§' + cap(x[0].replace(/^a /, '')); }),
      ['A prism has two identical end faces joined by rectangles. A pyramid has one base, and triangles that meet at a point.', 'The shape of the end face or base gives the solid its name.', 'The solid is ' + b(s[0]) + '.'], 'Is it a prism (two matching ends) or a pyramid (one base and a point)?');
  }
  function curved(tier, r) {
    var q = r.pick([['a cylinder', 'flat faces', 2, 'two flat circular ends and one curved surface'], ['a cylinder', 'curved surfaces', 1, 'two flat circular ends and one curved surface'], ['a cone', 'flat faces', 1, 'one flat circular base and one curved surface'], ['a cone', 'vertices', 1, 'one flat circular base, one curved surface and a single point (the apex)'], ['a cylinder', 'curved edges', 2, 'a curved edge around each circular end'], ['a hemisphere', 'flat faces', 1, 'one flat circular face and one curved surface']]);
    return { text: 'How many ' + b(q[1]) + ' does ' + q[0] + ' have?', kind: 'number', answer: q[2],
      steps: ['Solids with curved surfaces are not polyhedra, so count flat faces and curved surfaces separately.', cap(q[0]) + ' has ' + q[3] + '.', 'The answer is ' + b(q[2]) + '.'], hint: function () { return 'Picture a tin can, an ice-cream cone or half an orange.'; } };
  }
  /* ---------- reasoning ---------- */
  function euler(tier, r) {
    var s = r.pick(SOLIDS), w = r.int(0, 2), known = WHAT.filter(function (x, i) { return i !== w; }), vals = [s[1], s[2], s[3]];
    return { text: 'A solid with flat faces has ' + vals[(w + 1) % 3] + ' ' + WHAT[(w + 1) % 3] + ' and ' + vals[(w + 2) % 3] + ' ' + WHAT[(w + 2) % 3] + '.<br>Use Euler’s formula, faces + vertices − edges = 2, to find the number of ' + b(WHAT[w]) + '.', kind: 'number', answer: vals[w],
      steps: ['Write the formula with the numbers you know: ' + C((w === 0 ? '□' : s[1]) + ' + ' + (w === 2 ? '□' : s[3]) + ' − ' + (w === 1 ? '□' : s[2]) + ' = 2'), w === 1 ? C(s[1] + ' + ' + s[3] + ' = ' + (s[1] + s[3])) + ', and taking away the edges leaves 2, so the edges are ' + C((s[1] + s[3]) + ' − 2') : 'Rearrange: the missing number is ' + C('2 + ' + s[2] + ' − ' + (w === 0 ? s[3] : s[1])), 'There are ' + b(vals[w]) + ' ' + WHAT[w] + '. The solid could be ' + s[0] + '.'], hint: function () { return 'Put the two numbers you know into faces + vertices − edges = 2.'; } };
  }
  function prism(tier, r) {
    var n = r.int(5, tier === 'H' ? 12 : 8), w = r.int(0, 2), vals = [n + 2, 3 * n, 2 * n];
    return { text: 'The end face of a prism is a polygon with ' + n + ' sides.<br>How many ' + b(WHAT[w]) + ' does the prism have?', kind: 'number', answer: vals[w],
      steps: ['A prism has two identical end faces joined by rectangles, one rectangle for each side of the end face.', ['Faces: 2 ends and ' + n + ' rectangles.', 'Edges: ' + n + ' round each end, and ' + n + ' joining the two ends: 3 × ' + n + '.', 'Vertices: ' + n + ' on each end: 2 × ' + n + '.'][w], 'The prism has ' + b(vals[w]) + ' ' + WHAT[w] + '.'], hint: function (given) { return given === [n + 1, 2 * n, n + 1][w] ? 'That would be right for a pyramid. A prism has two end faces.' : null; } };
  }
  function pyramid(tier, r) {
    var n = r.int(5, tier === 'H' ? 12 : 8), w = r.int(0, 2), vals = [n + 1, 2 * n, n + 1];
    return { text: 'The base of a pyramid is a polygon with ' + n + ' sides.<br>How many ' + b(WHAT[w]) + ' does the pyramid have?', kind: 'number', answer: vals[w],
      steps: ['A pyramid has one base, and one triangular face for each side of the base. The triangles meet at a single point, the apex.', ['Faces: 1 base and ' + n + ' triangles.', 'Edges: ' + n + ' round the base and ' + n + ' sloping up to the apex: 2 × ' + n + '.', 'Vertices: ' + n + ' on the base and 1 apex.'][w], 'The pyramid has ' + b(vals[w]) + ' ' + WHAT[w] + '.'], hint: function (given) { return given === [n + 2, 3 * n, 2 * n][w] ? 'That would be right for a prism. A pyramid has only one base.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function straws(tier, r) {
    var s = r.pick(SOLIDS), k = tier === 'H' ? r.int(2, 5) : 1;
    return { text: 'Maya builds ' + (k === 1 ? 'a model' : k + ' separate models') + ' of ' + s[0] + ' using straws for the edges and balls of clay for the vertices.<br>How many straws and balls does she need altogether?', kind: 'number', answer: k * (s[2] + s[3]),
      steps: [cap(s[0]) + ' has ' + s[2] + ' edges, so ' + s[2] + ' straws.', 'It has ' + s[3] + ' vertices, so ' + s[3] + ' balls of clay.', (k === 1 ? C(s[2] + ' + ' + s[3] + ' = ' + (s[2] + s[3])) : C(k + ' × (' + s[2] + ' + ' + s[3] + ') = ' + k * (s[2] + s[3]))) + ', so she needs ' + b(k * (s[2] + s[3])) + ' pieces.'], hint: function (given) { return given === k * s[2] ? 'That is the straws only. Add the balls for the corners.' : null; } };
  }
  function joined(tier, r) {
    var w = r.int(0, 2), vals = [9, 16, 9];
    return { text: 'A square-based pyramid is glued onto the top of a cube. The base of the pyramid fits the top face of the cube exactly.<br>How many ' + b(WHAT[w]) + ' does the new solid have?', kind: 'number', answer: vals[w],
      steps: ['The cube has 6 faces, 12 edges, 8 vertices. The pyramid has 5 faces, 8 edges, 5 vertices.', ['The two glued squares disappear inside: (6 − 1) + (5 − 1).', 'The 4 edges around the join are shared, so count them once: 12 + 8 − 4.', 'The 4 corners at the join are shared: 8 + 5 − 4.'][w], 'The new solid has ' + b(vals[w]) + ' ' + WHAT[w] + '. Check with Euler: 9 + 9 − 16 = 2.'], hint: function (given) { return given === [11, 20, 13][w] ? 'Some ' + WHAT[w] + ' are shared or hidden where the solids join. Do not count them twice.' : null; } };
  }
  function crossSection(tier, r) {
    var n = r.int(5, tier === 'H' ? 15 : 9), w = r.int(0, 2), vals = [n + 2, 3 * n, 2 * n];
    return { text: 'A prism has ' + vals[w] + ' ' + WHAT[w] + '.<br>How many sides does its end face have?', kind: 'number', answer: n,
      steps: ['For a prism whose end face has ' + it('n') + ' sides: faces = ' + it('n') + ' + 2, edges = 3' + it('n') + ', vertices = 2' + it('n') + '.', ['Take off the 2 end faces: ' + C(vals[0] + ' − 2 = ' + n), 'Divide by 3: ' + C(vals[1] + ' ÷ 3 = ' + n), 'Divide by 2: ' + C(vals[2] + ' ÷ 2 = ' + n)][w], 'The end face has ' + b(n) + ' sides.'], hint: function () { return 'Think about how the ' + WHAT[w] + ' of a prism depend on its end face.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Faces, edges and vertices', gens: [counts, name, curved] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Rules that connect the counts', gens: [euler, prism, pyramid] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Build and combine solids', gens: [straws, joined, crossSection] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
