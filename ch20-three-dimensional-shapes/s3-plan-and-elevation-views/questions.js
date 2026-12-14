/* Question generators for 20.3 Plan and elevation views. */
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
  var VIEW = { plan: ['plan', 'looking straight down from above', planOf], front: ['front elevation', 'looking from the front', frontOf], side: ['side elevation', 'looking from the side', sideOf] };
  function pick(tier, r) { return randomSolid(r, 2, tier === 'H' ? 3 : 2, tier === 'H' ? 3 : 2); }
  /* ---------- fluency ---------- */
  function squaresIn(tier, r) {
    var h = pick(tier, r), k = r.pick(['plan', 'front', 'side']), v = VIEW[k], cells = v[2](h), n = count(cells);
    return { text: 'This solid is made from cubes.' + iso(h) + 'How many squares are there in its ' + b(v[0]) + '?', kind: 'number', answer: n,
      steps: ['The ' + v[0] + ' is the flat view ' + v[1] + '.', k === 'plan' ? 'From above you see one square for every stack, however tall it is. There are ' + n + ' stacks.' : 'From the ' + k + ' you see, in each column, a number of squares equal to the tallest stack in that line of sight.', 'The ' + v[0] + ' looks like this: ' + flat(cells) + ' It has ' + b(n) + ' squares.'], hint: function (given) { return given === total(h) ? 'That is the number of cubes. A view is flat: cubes behind or below others are not counted again.' : null; } };
  }
  function whichView(tier, r) {
    var h = pick(tier, r), keys = r.shuffle(['plan', 'front', 'side']), k = keys[0], cells = VIEW[k][2](h), sig = function (cs) { return JSON.stringify(cs); };
    if (sig(VIEW[keys[1]][2](h)) === sig(cells) || sig(VIEW[keys[2]][2](h)) === sig(cells)) return whichView(tier, r);
    return mcq(r, 'This solid is made from cubes.' + iso(h) + 'Which view of the solid is this? ' + flat(cells), '§' + VIEW[k][0].charAt(0).toUpperCase() + VIEW[k][0].slice(1), [keys[1], keys[2]].map(function (x) { return '§' + VIEW[x][0].charAt(0).toUpperCase() + VIEW[x][0].slice(1); }).concat(['§None of them']),
      ['The plan shows one square per stack. The elevations show the height of the tallest stack in each line of sight.', 'Compare the outline with what you would see ' + VIEW[k][1] + '.', 'It is the ' + b(VIEW[k][0]) + '.'], 'Imagine looking straight down, then from the front, then from the side.');
  }
  function heightFromFront(tier, r) {
    var h = pick(tier, r), cells = frontOf(h), cols = h[0].length, c = r.int(0, cols - 1), col = 0; for (var i = 0; i < h.length; i++) col = Math.max(col, h[i][c]);
    var names = cols === 2 ? ['left', 'right'] : ['left', 'middle', 'right'];
    return { text: 'This is the front elevation of a solid made from cubes. ' + flat(cells) + '<br>How many cubes high is the tallest stack in the ' + b(names[c]) + ' column?', kind: 'number', answer: col,
      steps: ['A front elevation shows, for each column, the height of the tallest stack in that column.', 'The ' + names[c] + ' column of the drawing is ' + col + ' square' + (col === 1 ? '' : 's') + ' high.', b(col) + (col === 0 ? ' (there are no cubes in that column)' : ' cube' + (col === 1 ? '' : 's') + ' high')], hint: function () { return 'Count the squares in that column of the drawing.'; } };
  }
  /* ---------- reasoning ---------- */
  function planHides(tier, r) {
    return mcq(r, 'Two different solids made from cubes have exactly the same plan view.<br>What must be true about them?', '§Their stacks stand on the same squares, but may have different heights', ['§They are identical', '§They contain the same number of cubes', '§They have the same front elevation'],
      ['A plan shows which squares have a stack on them.', 'It shows nothing about how tall each stack is.', b('Their stacks stand on the same squares, but may have different heights') + '. To know the heights you also need an elevation.'], 'What information does a view from directly above lose?');
  }
  function fewestCubes(tier, r) {
    var h = pick(tier, r), cells = planOf(h), n = count(cells), most = r.bool(), top = r.int(2, 4);
    return { text: 'The plan view of a solid made from cubes is ' + flat(cells) + ' and no stack is more than ' + top + ' cubes high.<br>What is the ' + b(most ? 'largest' : 'smallest') + ' number of cubes the solid could contain?', kind: 'number', answer: most ? n * top : n,
      steps: ['The plan has ' + n + ' squares, so there are ' + n + ' stacks.', most ? 'For the most cubes, every stack is as tall as allowed: ' + top + ' cubes.' : 'For the fewest cubes, every stack is just 1 cube high.', most ? K(n + ' × ' + top + ' = ' + b(n * top)) + ' cubes' : b(n) + ' cubes'], hint: function () { return 'Each square in the plan is a stack of at least one cube.'; } };
  }
  function cuboidViews(tier, r) {
    var l = r.int(4, 9), w = r.int(2, l - 1), h = r.int(1, w - 1) || 1, k = r.pick(['plan', 'front', 'side']);
    if (h === w || w === l) return cuboidViews(tier, r);
    var dims = { plan: [l, w], front: [l, h], side: [w, h] }[k];
    return mcq(r, 'A cuboid is ' + l + ' cm long (left to right), ' + w + ' cm wide (front to back) and ' + h + ' cm high.<br>What shape is its ' + b(VIEW[k][0]) + '?', '§A rectangle ' + dims[0] + ' cm by ' + dims[1] + ' cm', [[l, w], [l, h], [w, h]].filter(function (d2) { return d2[0] !== dims[0] || d2[1] !== dims[1]; }).map(function (d2) { return '§A rectangle ' + d2[0] + ' cm by ' + d2[1] + ' cm'; }).concat(['§A square of side ' + l + ' cm']),
      ['Each view flattens the cuboid along one direction.', k === 'plan' ? 'From above, the height disappears: you see the length and the width.' : k === 'front' ? 'From the front, the width (front to back) disappears: you see the length and the height.' : 'From the side, the length disappears: you see the width and the height.', b('A rectangle ' + dims[0] + ' cm by ' + dims[1] + ' cm')], 'Which of the three measurements can you not see from that direction?');
  }
  /* ---------- problem solving ---------- */
  function totalFromViews(tier, r) {
    var h = pick(tier, r), n = total(h);
    return { text: 'The plan of a solid made from cubes is drawn below, with the height of each stack written as a list (back row first): ' + b(h.map(function (row) { return row.join(', '); }).join(' | ')) + '. ' + flat(planOf(h)) + '<br>How many cubes are in the solid?', kind: 'number', answer: n,
      steps: ['Each number is the height of one stack, so it is the number of cubes in that stack.', K(h.map(function (row) { return row.join(' + '); }).join(' + ') + ' = ' + n), b(n) + ' cubes'], hint: function () { return 'Add up the heights of all the stacks.'; } };
  }
  function solidViews(tier, r) {
    var t = r.pick([['cylinder standing on its circular base', 'plan', 'A circle', ['A rectangle', 'A triangle', 'An ellipse']], ['cylinder standing on its circular base', 'front elevation', 'A rectangle', ['A circle', 'A triangle', 'A semicircle']], ['cone standing on its circular base', 'front elevation', 'A triangle', ['A circle', 'A rectangle', 'A sector']], ['cone standing on its circular base', 'plan', 'A circle (with the point at its centre)', ['A triangle', 'A rectangle', 'A semicircle']], ['square-based pyramid standing on its base', 'plan', 'A square (with its diagonals drawn)', ['A triangle', 'A rectangle that is not square', 'A circle']], ['square-based pyramid standing on its base', 'front elevation', 'A triangle', ['A square', 'A circle', 'A trapezium']], ['triangular prism lying on one of its rectangular faces', 'plan', 'A rectangle', ['A triangle', 'A circle', 'A hexagon']], ['sphere', 'side elevation', 'A circle', ['A semicircle', 'An ellipse', 'A square']]]);
    return mcq(r, 'What shape is the ' + b(t[1]) + ' of a ' + t[0] + '?', '§' + t[2], t[3].map(function (x) { return '§' + x; }),
      ['Imagine looking at the solid ' + (t[1] === 'plan' ? 'from directly above' : 'from directly in front, at eye level') + '.', 'Only the outline matters: depth is flattened.', b(t[2])], 'Picture the outline you would see from that direction.');
  }
  function differenceOfViews(tier, r) {
    var h = pick(tier, r), a = count(frontOf(h)), s = count(sideOf(h)), p = count(planOf(h));
    return { text: 'This solid is made from cubes.' + iso(h) + 'How many squares are there altogether in its plan, front elevation and side elevation?', kind: 'number', answer: a + s + p,
      steps: ['Plan: ' + flat(planOf(h)) + ' has ' + p + ' squares.', 'Front elevation: ' + flat(frontOf(h)) + ' has ' + a + '. Side elevation: ' + flat(sideOf(h)) + ' has ' + s + '.', K(p + ' + ' + a + ' + ' + s + ' = ' + b(a + s + p)) + ' squares'], hint: function () { return 'Work out each of the three views separately, then add.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Plans and elevations of cube solids', gens: [squaresIn, whichView, heightFromFront] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'What each view shows and hides', gens: [planHides, fewestCubes, cuboidViews] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Build the solid from its views', gens: [totalFromViews, solidViews, differenceOfViews] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
