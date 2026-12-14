/* Question generators for 20.2 Drawing 3D objects. */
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
  /* ---------- fluency ---------- */
  function howMany(tier, r) {
    var h = randomSolid(r, 2, tier === 'H' ? 3 : 2, tier === 'H' ? 3 : 2), n = total(h);
    return { text: 'This solid is made from identical cubes. There are no gaps and no cubes hidden behind others except those needed to hold up the cubes you can see.' + iso(h) + 'How many cubes are there altogether?', kind: 'number', answer: n,
      steps: ['Count the cubes in each stack. From above, the stacks have these heights (back row first): ' + h.map(function (row) { return row.join(', '); }).join(' | ') + '.', K(h.map(function (row) { return row.filter(function (v) { return v > 0; }).join(' + '); }).filter(Boolean).join(' + ') + ' = ' + n), b(n) + ' cubes. Remember the cubes underneath: a stack 3 high contains 3 cubes, although only the top one shows its top face.'], hint: function () { return 'Count stack by stack, including the cubes underneath the ones on top.'; } };
  }
  function cuboidCubes(tier, r) {
    var a = r.int(2, 4), c = r.int(2, 3), z = r.int(2, 3), h = []; for (var i = 0; i < c; i++) { h.push([]); for (var j = 0; j < a; j++) h[i].push(z); }
    return { text: 'This cuboid is built from centimetre cubes.' + iso(h, false) + 'How many cubes are needed to build it?', kind: 'number', answer: a * c * z,
      steps: ['Each layer has ' + a + ' rows of ' + c + ' cubes: ' + K(a + ' × ' + c + ' = ' + a * c) + '.', 'There are ' + z + ' layers.', K(a * c + ' × ' + z + ' = ' + b(a * c * z)) + ' cubes'], hint: function () { return 'Find how many cubes are in one layer, then multiply by the number of layers.'; } };
  }
  function isoFacts(tier, r) {
    var t = r.pick([['On isometric paper, in which direction are vertical edges of a solid drawn?', 'Straight up the page', ['Sloping at 30°', 'Horizontally', 'Sloping at 45°']], ['On an isometric drawing, how many faces of a single cube can be seen at once?', '3', ['2', '4', '6']], ['On isometric paper, at what angle to the horizontal are the sloping grid lines?', '30°', ['45°', '60°', '90°']], ['In an isometric drawing, lengths along the three grid directions are drawn…', 'to the same scale in all three directions', ['shorter the further away they are', 'to scale only if they are vertical', 'at half size if they slope']]]);
    return mcq(r, t[0], '§' + t[1], t[2].map(function (x) { return '§' + x; }),
      ['Isometric paper has dots or lines in three directions: vertical, and sloping at 30° to the horizontal to the left and to the right.', 'Vertical edges go straight up. The other two directions follow the sloping lines, all to the same scale. A cube shows three faces: top, front and side.', b(t[1])], 'Picture a single cube drawn on isometric paper.');
  }
  /* ---------- reasoning ---------- */
  function visibleFaces(tier, r) {
    var a = r.int(2, 4), c = r.int(1, 3), z = r.int(1, 3), h = []; for (var i = 0; i < c; i++) { h.push([]); for (var j = 0; j < a; j++) h[i].push(z); }
    var ans = a * c + a * z + c * z;
    return { text: 'This cuboid is made from cubes.' + iso(h) + 'How many small square faces can be seen in the drawing?', kind: 'number', answer: ans,
      steps: ['Three faces of the cuboid are visible: the top, the front and the side.', 'Top: ' + K(a + ' × ' + c + ' = ' + a * c) + '. Front: ' + K(a + ' × ' + z + ' = ' + a * z) + '. Side: ' + K(c + ' × ' + z + ' = ' + c * z) + '.', K(a * c + ' + ' + a * z + ' + ' + c * z + ' = ' + b(ans)) + ' square faces'], hint: function () { return 'Count the squares on the top, on the front and on the side separately.'; } };
  }
  function addCubes(tier, r) {
    var h = randomSolid(r, 2, 2, 3), mx = Math.max.apply(null, h.map(function (row) { return Math.max.apply(null, row); })), need = 4 * mx - total(h);
    if (need === 0) return addCubes(tier, r);
    return { text: 'This solid is made from cubes.' + iso(h) + 'What is the smallest number of extra cubes needed to turn it into a complete cuboid, 2 cubes long, 2 cubes wide and ' + mx + ' cube' + (mx > 1 ? 's' : '') + ' high?', kind: 'number', answer: need,
      steps: ['The finished cuboid needs ' + K('2 × 2 × ' + mx + ' = ' + 4 * mx) + ' cubes.', 'The solid already has ' + total(h) + ' cubes (stack heights ' + h.map(function (row) { return row.join(', '); }).join(' | ') + ').', K(4 * mx + ' − ' + total(h) + ' = ' + b(need)) + ' more cubes'], hint: function () { return 'Work out how many cubes the full cuboid has, then subtract the number already there.'; } };
  }
  function tallest(tier, r) {
    var h = randomSolid(r, 2, 3, 3), mx = 0, n = 0; h.forEach(function (row) { row.forEach(function (v) { if (v > mx) { mx = v; n = 1; } else if (v === mx) n++; }); });
    return { text: 'This solid is made from cubes of side 2 cm.' + iso(h) + 'How tall is the solid at its highest point?', kind: 'number', unit: 'cm', answer: 2 * mx,
      steps: ['The tallest stack is ' + mx + ' cube' + (mx > 1 ? 's' : '') + ' high.', 'Each cube is 2 cm tall.', K(mx + ' × 2 = ' + b(2 * mx)) + ' cm'], hint: function (given) { return given === mx ? 'That is the number of cubes. Each cube is 2 cm tall.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function volumeOf(tier, r) {
    var h = randomSolid(r, 2, tier === 'H' ? 3 : 2, 3), s = r.pick([2, 3]), n = total(h);
    return { text: 'This solid is made from cubes of side ' + s + ' cm.' + iso(h) + 'What is the volume of the solid?', kind: 'number', unit: 'cm³', answer: n * s * s * s,
      steps: ['Count the cubes: ' + n + ' (stack heights ' + h.map(function (row) { return row.join(', '); }).join(' | ') + ').', 'Each cube has volume ' + K(s + ' × ' + s + ' × ' + s + ' = ' + s * s * s) + ' cm³.', K(n + ' × ' + s * s * s + ' = ' + b(n * s * s * s)) + ' cm³'], hint: function (given) { return given === n ? 'That is the number of cubes. Each one has a volume of ' + s * s * s + ' cm³.' : null; } };
  }
  function surface(tier, r) {
    var a = r.int(2, 4), c = r.int(1, 3), z = r.int(1, 3), h = []; for (var i = 0; i < c; i++) { h.push([]); for (var j = 0; j < a; j++) h[i].push(z); }
    var ans = 2 * (a * c + a * z + c * z);
    return { text: 'This cuboid is made from centimetre cubes.' + iso(h, false) + 'The whole outside of the cuboid, including the faces you cannot see, is painted. How many square centimetres are painted?', kind: 'number', unit: 'cm²', answer: ans,
      steps: ['The three faces you can see have ' + K(a * c + ' + ' + a * z + ' + ' + c * z + ' = ' + ans / 2) + ' squares.', 'Each visible face has an identical hidden face opposite it (bottom, back, other side).', K('2 × ' + ans / 2 + ' = ' + b(ans)) + ' cm²'], hint: function (given) { return given === ans / 2 ? 'Those are the faces you can see. There are matching faces at the back, underneath and on the far side.' : null; } };
  }
  function layers(tier, r) {
    var n = r.int(3, tier === 'H' ? 7 : 5), totalC = n * (n + 1) * (2 * n + 1) / 6;
    return { text: 'A stepped pyramid is built from cubes. The bottom layer is a ' + n + ' by ' + n + ' square of cubes, the next layer is ' + (n - 1) + ' by ' + (n - 1) + ', and so on up to a single cube on top.<br>How many cubes are used?', kind: 'number', answer: totalC,
      steps: ['Add the layers from the bottom: ' + K(Array.from({ length: n }, function (_, i) { return (n - i) + '²'; }).join(' + ')), K(Array.from({ length: n }, function (_, i) { return (n - i) * (n - i); }).join(' + ')), b(totalC) + ' cubes'], hint: function () { return 'Each layer is a square number of cubes. Add them up.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Read isometric drawings', gens: [howMany, cuboidCubes, isoFacts] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What you can and cannot see', gens: [visibleFaces, addCubes, tallest] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Volumes and surfaces of cube solids', gens: [volumeOf, surface, layers] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
