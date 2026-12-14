/* Question generators for 20.1 Review of 3D solids. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  var K = Q.calc;
  function I(s) { return '<i>' + s + '</i>'; }
  // Isometric drawing of stacks of cubes. h[row][col] is the height of each stack; row 0 is at the back, the last row is at the front.
  // The viewer looks from the front-right, so the "front" faces point down-left and the "side" faces point down-right.
  function iso(h, labels) {
    var rows = h.length, cols = h[0].length, w = 15, h2 = 8.5, hz = 17, maxz = 0, r, c, z, o = '';
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) maxz = Math.max(maxz, h[r][c]);
    var ox = 20 + rows * w, oy = 14 + maxz * hz, W = (rows + cols) * w + 40, H = (rows + cols) * h2 + maxz * hz + 44;
    function P(cc, rr, zz) { return (ox + (cc - rr) * w).toFixed(1) + ' ' + (oy + (cc + rr) * h2 - zz * hz).toFixed(1); }
    function face(pts, fill) { return '<path d="M' + pts.join('L') + 'Z" style="fill:' + fill + ';stroke:#1d2733;stroke-width:1.3;stroke-linejoin:round"/>'; }
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) for (z = 0; z < h[r][c]; z++) {
      o += face([P(c, r + 1, z + 1), P(c + 1, r + 1, z + 1), P(c + 1, r + 1, z), P(c, r + 1, z)], '#8fcfc5');     // front face
      o += face([P(c + 1, r, z + 1), P(c + 1, r + 1, z + 1), P(c + 1, r + 1, z), P(c + 1, r, z)], '#5fb3a7');     // side face
      o += face([P(c, r, z + 1), P(c + 1, r, z + 1), P(c + 1, r + 1, z + 1), P(c, r + 1, z + 1)], '#e6f4f1');     // top face
    }
    if (labels !== false) {
      var fx = ox + (cols / 2 - rows) * w - 16, fy = oy + (cols / 2 + rows) * h2 + 20, sx2 = ox + (cols - rows / 2) * w + 16, sy2 = oy + (cols + rows / 2) * h2 + 20;
      o += '<text x="' + fx.toFixed(0) + '" y="' + fy.toFixed(0) + '" style="font:600 10px ui-monospace,monospace;fill:#1d2733;text-anchor:middle">front</text><text x="' + sx2.toFixed(0) + '" y="' + sy2.toFixed(0) + '" style="font:600 10px ui-monospace,monospace;fill:#1d2733;text-anchor:middle">side</text>';
    }
    return '<svg viewBox="0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0) + '" style="display:block;max-width:' + Math.max(9, Math.round(W / 13)) + 'rem;margin:.5rem auto" role="img" aria-label="A solid made of cubes">' + o + '</svg>';
  }
  // A flat view made of squares: cells[row][col] true where a square is drawn (row 0 at the top)
  function flat(cells, caption) {
    var u = 16, rows = cells.length, cols = cells[0].length, o = '', r, c;
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) if (cells[r][c]) o += '<rect x="' + (4 + c * u) + '" y="' + (4 + r * u) + '" width="' + u + '" height="' + u + '" style="fill:#e6f4f1;stroke:#1d2733;stroke-width:1.3"/>';
    return '<svg viewBox="0 0 ' + (cols * u + 8) + ' ' + (rows * u + 8) + '" style="display:inline-block;vertical-align:middle;width:' + ((cols * u + 8) / 16).toFixed(2) + 'rem" role="img" aria-label="' + (caption || 'A view made of squares') + '">' + o + '</svg>';
  }
  function planOf(h) { return h.map(function (row) { return row.map(function (v) { return v > 0; }); }); }
  function frontOf(h) { var cols = h[0].length, mx = [], top = 0, c, r; for (c = 0; c < cols; c++) { mx[c] = 0; for (r = 0; r < h.length; r++) mx[c] = Math.max(mx[c], h[r][c]); top = Math.max(top, mx[c]); } var out = []; for (r = 0; r < top; r++) { out.push(mx.map(function (v) { return v >= top - r; })); } return out; }
  // the side view is seen from the right: the front row appears on the left
  function sideOf(h) { var mx = h.map(function (row) { return Math.max.apply(null, row); }).reverse(), top = Math.max.apply(null, mx), out = [], r; for (r = 0; r < top; r++) out.push(mx.map(function (v) { return v >= top - r; })); return out; }
  function count(cells) { return cells.reduce(function (s, row) { return s + row.filter(Boolean).length; }, 0); }
  function total(h) { return h.reduce(function (s, row) { return s + row.reduce(function (a, v) { return a + v; }, 0); }, 0); }
  function randomSolid(r, rows, cols, maxh) {
    var h, t, r2, c2; do { h = []; for (r2 = 0; r2 < rows; r2++) { h.push([]); for (c2 = 0; c2 < cols; c2++) h[r2].push(r.int(0, maxh)); }
      // keep it readable: no stack may hide a taller... simply require the back row to be at least as tall as the front row in each column
      for (c2 = 0; c2 < cols; c2++) for (r2 = rows - 1; r2 > 0; r2--) if (h[r2][c2] > h[r2 - 1][c2]) { t = h[r2][c2]; h[r2][c2] = h[r2 - 1][c2]; h[r2 - 1][c2] = t; }
      for (r2 = 0; r2 < rows; r2++) h[r2].sort(function (a, b2) { return b2 - a; }).reverse(); h.forEach(function (row) { row.reverse(); });
    } while (total(h) < 4 || h[rows - 1][cols - 1] > h[0][0] || count(planOf(h)) < 3);
    return h;
  }
  var BASE = { 3: 'triangular', 4: 'square-based', 5: 'pentagonal', 6: 'hexagonal', 8: 'octagonal' };
  function prism(n) { return { name: n === 4 ? 'cuboid' : BASE[n] + ' prism', F: n + 2, E: 3 * n, V: 2 * n, why: { F: n + ' rectangles round the sides plus 2 ends', E: n + ' round each end and ' + n + ' joining the ends', V: n + ' at each end' } }; }
  function pyramid(n) { return { name: (n === 3 ? 'triangular-based' : BASE[n]) + ' pyramid', F: n + 1, E: 2 * n, V: n + 1, why: { F: n + ' triangles plus the base', E: n + ' round the base and ' + n + ' sloping up to the top', V: n + ' round the base plus the top point' } }; }
  function solid(r) { var n = r.pick([3, 4, 5, 6, 8]); return r.bool() ? prism(n) : pyramid(n); }
  var WORD = { F: 'faces', E: 'edges', V: 'vertices' };
  /* ---------- fluency ---------- */
  function counts(tier, r) {
    var s = solid(r), k = r.pick(['F', 'E', 'V']);
    return { text: 'How many ' + b(WORD[k]) + ' does a ' + s.name + ' have?', kind: 'number', answer: s[k],
      steps: ['Picture the solid, or sketch it, and count in an organised way.', s.why[k].charAt(0).toUpperCase() + s.why[k].slice(1) + '.', 'A ' + s.name + ' has ' + b(s[k]) + ' ' + WORD[k] + '.'], hint: function (given) { return given === s.F && k !== 'F' ? 'That is the number of faces.' : given === s.V && k !== 'V' ? 'That is the number of vertices (corners).' : given === s.E && k !== 'E' ? 'That is the number of edges.' : null; } };
  }
  function nameIt(tier, r) {
    var t = r.pick([['6 square faces', 'Cube', ['Cuboid', 'Square-based pyramid', 'Triangular prism']], ['2 triangular faces and 3 rectangular faces', 'Triangular prism', ['Triangular-based pyramid', 'Cuboid', 'Square-based pyramid']], ['1 square face and 4 triangular faces', 'Square-based pyramid', ['Triangular prism', 'Cube', 'Tetrahedron']], ['4 triangular faces and no others', 'Tetrahedron (triangular-based pyramid)', ['Triangular prism', 'Square-based pyramid', 'Cone']], ['2 circular faces and 1 curved surface', 'Cylinder', ['Cone', 'Sphere', 'Hemisphere']], ['1 circular face, 1 curved surface and a point', 'Cone', ['Cylinder', 'Sphere', 'Square-based pyramid']], ['2 hexagonal faces and 6 rectangular faces', 'Hexagonal prism', ['Hexagonal pyramid', 'Cuboid', 'Octagonal prism']]]);
    return mcq(r, 'Which solid has ' + t[0] + '?', '§' + t[1], t[2].map(function (x) { return '§' + x; }),
      ['A prism has two identical ends joined by rectangles. A pyramid has one base and triangles meeting at a point.', 'Match the shapes and the number of faces in the description.', b(t[1])], 'Think about what shape the ends or the base must be.');
  }
  function euler(tier, r) {
    var s = solid(r), k = r.pick(['F', 'E', 'V']), given2 = ['F', 'E', 'V'].filter(function (x) { return x !== k; });
    return { text: 'A solid with flat faces has ' + s[given2[0]] + ' ' + WORD[given2[0]] + ' and ' + s[given2[1]] + ' ' + WORD[given2[1]] + '.<br>Use Euler’s formula, ' + K(I('F') + ' + ' + I('V') + ' − ' + I('E') + ' = 2') + ', to find its number of ' + WORD[k] + '.', kind: 'number', answer: s[k],
      steps: ['Substitute what is known into ' + K(I('F') + ' + ' + I('V') + ' − ' + I('E') + ' = 2') + ': ' + K((k === 'F' ? I('F') : s.F) + ' + ' + (k === 'V' ? I('V') : s.V) + ' − ' + (k === 'E' ? I('E') : s.E) + ' = 2'), k === 'E' ? K(I('E') + ' = ' + s.F + ' + ' + s.V + ' − 2') : K(I(k) + ' = 2 + ' + s.E + ' − ' + (k === 'F' ? s.V : s.F)), b(s[k]) + ' ' + WORD[k] + '. (The solid is a ' + s.name + '.)'], hint: function () { return 'Faces plus vertices is always 2 more than edges.'; } };
  }
  /* ---------- reasoning ---------- */
  function prismOrNot(tier, r) {
    var t = r.pick([['a cylinder', false, 'Its cross-section is a circle, which is not a polygon, so it is not called a prism, although its volume is found in the same way.'], ['a cuboid', true, 'Its cross-section is the same rectangle all the way through.'], ['a square-based pyramid', false, 'Its cross-section gets smaller towards the top.'], ['a triangular prism', true, 'Its cross-section is the same triangle all the way through.'], ['a cone', false, 'It narrows to a point.'], ['a cube', true, 'Its cross-section is the same square all the way through.']]);
    return mcq(r, 'A prism is a solid with flat faces and the same cross-section all the way along its length.<br>Is ' + t[0] + ' a prism?', t[1] ? '§Yes' : '§No', [t[1] ? '§No' : '§Yes', '§Only if it is cut in half'],
      ['Imagine slicing the solid parallel to one end, anywhere along its length.', t[2], t[1] ? b('Yes') + ', it is a prism.' : b('No') + ', it is not a prism.'], 'Would every slice parallel to the end be exactly the same shape and size?');
  }
  function pattern(tier, r) {
    var n = r.pick([7, 9, 10, 12, 20]), pr = r.bool(), k = r.pick(['F', 'E', 'V']), s = pr ? { F: n + 2, E: 3 * n, V: 2 * n } : { F: n + 1, E: 2 * n, V: n + 1 };
    return { text: 'A ' + (pr ? 'prism' : 'pyramid') + ' has a base with ' + n + ' sides.<br>How many ' + WORD[k] + ' does it have?', kind: 'number', answer: s[k],
      steps: pr ? ['A prism has two ends, each with ' + n + ' sides, joined by ' + n + ' rectangles.', k === 'F' ? K(n + ' + 2') : k === 'E' ? K(n + ' + ' + n + ' + ' + n) + ' (two ends and the joining edges)' : K('2 × ' + n), b(s[k]) + ' ' + WORD[k]] : ['A pyramid has one base with ' + n + ' sides and ' + n + ' triangles meeting at a point.', k === 'F' ? K(n + ' + 1') : k === 'E' ? K(n + ' + ' + n) + ' (round the base and up to the top)' : K(n + ' + 1'), b(s[k]) + ' ' + WORD[k]], hint: function () { return 'Think about a smaller example, such as a base with 4 sides, and look for the rule.'; } };
  }
  function netOf(tier, r) {
    var t = r.pick([['six squares arranged in a cross shape', 'Cube', ['Square-based pyramid', 'Triangular prism', 'Cylinder']], ['a square with a triangle attached to each of its four sides', 'Square-based pyramid', ['Cube', 'Triangular prism', 'Tetrahedron']], ['three rectangles in a row with a triangle attached to each end of the middle one', 'Triangular prism', ['Square-based pyramid', 'Cuboid', 'Tetrahedron']], ['a rectangle with a circle attached to its top edge and another to its bottom edge', 'Cylinder', ['Cone', 'Sphere', 'Cuboid']], ['four equilateral triangles forming one large triangle', 'Tetrahedron', ['Square-based pyramid', 'Triangular prism', 'Cube']]]);
    return mcq(r, 'A net is made from ' + t[0] + '.<br>Which solid does it fold up to make?', '§' + t[1], t[2].map(function (x) { return '§' + x; }),
      ['Every shape in the net becomes one face of the solid.', 'Count the faces and note their shapes.', b(t[1])], 'How many faces will the solid have, and what shapes are they?');
  }
  /* ---------- problem solving ---------- */
  function edgesLength(tier, r) {
    var l = r.int(3, 12), w = r.int(2, 9), h = r.int(2, 9);
    return { text: 'A wire frame is made in the shape of a cuboid ' + l + ' cm long, ' + w + ' cm wide and ' + h + ' cm high.<br>What is the total length of wire needed?', kind: 'number', unit: 'cm', answer: 4 * (l + w + h),
      steps: ['A cuboid has 12 edges: 4 of each length.', K('4 × ' + l + ' + 4 × ' + w + ' + 4 × ' + h + ' = 4 × ' + (l + w + h)), b(4 * (l + w + h)) + ' cm'], hint: function (given) { return given === l + w + h ? 'There are four edges of each length.' : null; } };
  }
  function cutCorner(tier, r) {
    return mcq(r, 'One corner is sliced off a cube with a single straight cut, removing one vertex.<br>How many faces does the new solid have?', '§7', ['§6', '§8', '§5'],
      ['The cube starts with 6 faces. None of them is removed completely.', 'The cut creates one new triangular face where the corner was.', K('6 + 1') + ' = ' + b('7') + ' faces'], 'Does the cut remove a whole face? What does it add?');
  }
  function paintedCube(tier, r) {
    var n = r.int(3, tier === 'H' ? 6 : 4), k = r.int(0, 2), ans = [8, 12 * (n - 2), 6 * (n - 2) * (n - 2)][k], label = ['three', 'exactly two', 'exactly one'][k];
    return { text: 'A large cube is made from ' + n * n * n + ' small cubes (' + n + ' by ' + n + ' by ' + n + '). The outside of the large cube is painted.<br>How many small cubes have paint on ' + b(label) + ' of their faces?', kind: 'number', answer: ans,
      steps: k === 0 ? ['Cubes with three painted faces are at the corners of the large cube.', 'A cube has 8 vertices.', b(8) + ' small cubes'] : k === 1 ? ['Cubes with exactly two painted faces lie along the edges, but not at the corners.', 'Each edge has ' + n + ' cubes, and 2 of them are corners: ' + K(n + ' − 2 = ' + (n - 2)) + ' on each of the 12 edges.', K('12 × ' + (n - 2) + ' = ' + b(ans)) + ' small cubes'] : ['Cubes with exactly one painted face are in the middle of each face, away from the edges.', 'On each face that is a ' + (n - 2) + ' by ' + (n - 2) + ' square: ' + (n - 2) * (n - 2) + ' cubes.', K('6 × ' + (n - 2) * (n - 2) + ' = ' + b(ans)) + ' small cubes'], hint: function () { return 'Think about where on the large cube those small cubes must be: corners, edges or the middles of faces.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Faces, edges and vertices', gens: [counts, nameIt, euler] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Prisms, pyramids and nets', gens: [prismOrNot, pattern, netOf] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Thinking in three dimensions', gens: [edgesLength, cutCorner, paintedCube] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
