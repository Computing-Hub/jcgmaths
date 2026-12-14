/* Question generators for 15.1 Perimeter of simple and composite shapes. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var Q = node ? require('../../engine/qhelp.js') : g.QHelp;
  var b = Q.b, f = Q.f, it = Q.it, E = Q.expr, fr = Q.frac;
  function C(s) { return Q.calc(it(s)); }
  // options that are already HTML are left alone; a leading § marks a plain sentence
  function opt(c) { return c.charAt(0) === '§' ? c.slice(1) : /</.test(c) ? c : C(c); }
  function mcq(r, text, right, wrongs, steps, hint) { var m = Q.mc(r, right, wrongs); return { text: text, kind: 'choice', answer: m.answer, choices: m.choices.map(opt), steps: steps, hint: function () { return hint; } }; }
  var K = Q.calc, PI = Math.PI;
  function d(n, places) { var s = (n / Math.pow(10, places)).toFixed(places); return s.indexOf('.') === -1 ? s : s.replace(/0+$/, '').replace(/\.$/, ''); }
  function I(s) { return '<i>' + s + '</i>'; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function tol(v) { return 0.06 + Math.abs(v) * 0.0006; }      // accepts answers worked with π, 3.142 or 3.14
  // small inline diagrams for question text
  var ST = 'fill:#e6f4f1;stroke:#1d2733;stroke-width:2;stroke-linejoin:round', TX = 'font:600 12px ui-monospace,monospace;fill:#1d2733;text-anchor:middle';
  function fig(w, h, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="display:block;max-width:' + Math.round(w / 16) + 'rem;margin:.5rem auto" role="img" aria-label="Diagram, not drawn to scale">' + body + '</svg>'; }
  function tx(x, y, s) { return '<text x="' + x + '" y="' + y + '" style="' + TX + '">' + s + '</text>'; }
  // L-shape: W by H rectangle with a cw by ch rectangle removed from the top-right corner; labels are strings ('' to hide)
  function lshape(lab) {
    return fig(250, 170, '<path d="M40 20H130V80H210V140H40Z" style="' + ST + '"/>' + tx(85, 14, lab.top) + tx(152, 54, lab.stepV) + tx(170, 74, lab.stepH) + tx(228, 114, lab.right) + tx(125, 158, lab.bottom) + tx(20, 84, lab.left));
  }
  function rect(wl, hl) { return fig(220, 120, '<rect x="30" y="16" width="160" height="76" style="' + ST + '"/>' + tx(110, 108, wl) + tx(204, 58, hl)); }
  /* ---------- fluency ---------- */
  function rectangle(tier, r) {
    var pl = tier === 'H' ? 1 : 0, l = r.int(6, 20) * (pl ? 10 : 1) + (pl ? r.int(1, 9) : 0), w = r.int(2, 5) * (pl ? 10 : 1) + (pl ? r.int(1, 9) : 0), P = 2 * (l + w);
    return { text: 'Find the perimeter of this rectangle.' + rect(d(l, pl) + ' cm', d(w, pl) + ' cm'), kind: 'number', unit: 'cm', answer: Number(d(P, pl)),
      steps: ['The perimeter is the distance all the way round: two lengths and two widths.', K(d(l, pl) + ' + ' + d(w, pl) + ' = ' + d(l + w, pl)) + ', then double.', K('2 × ' + d(l + w, pl) + ' = ' + b(d(P, pl))) + ' cm'], hint: function (given) { return Math.abs(given - l * w / Math.pow(100, pl)) < 1e-6 ? 'That is the area. The perimeter is the distance around the edge.' : Math.abs(given - (l + w) / Math.pow(10, pl)) < 1e-6 ? 'There are four sides: two of each.' : null; } };
  }
  function regular(tier, r) {
    var n = r.pick([3, 5, 6, 8, 10]), name = { 3: 'an equilateral triangle', 5: 'a regular pentagon', 6: 'a regular hexagon', 8: 'a regular octagon', 10: 'a regular decagon' }[n], s = tier === 'H' ? r.int(11, 99) : r.int(2, 15) * 10, back = r.bool();
    return back ? { text: 'The perimeter of ' + name + ' is ' + d(n * s, 1) + ' cm.<br>How long is each side?', kind: 'number', unit: 'cm', answer: Number(d(s, 1)),
        steps: [name.charAt(0).toUpperCase() + name.slice(1) + ' has ' + n + ' equal sides.', K(d(n * s, 1) + ' ÷ ' + n + ' = ' + b(d(s, 1))) + ' cm'], hint: function () { return 'Share the perimeter equally between the ' + n + ' sides.'; } }
      : { text: 'Each side of ' + name + ' is ' + d(s, 1) + ' cm long.<br>What is its perimeter?', kind: 'number', unit: 'cm', answer: Number(d(n * s, 1)),
        steps: [name.charAt(0).toUpperCase() + name.slice(1) + ' has ' + n + ' equal sides.', K(n + ' × ' + d(s, 1) + ' = ' + b(d(n * s, 1))) + ' cm'], hint: function () { return 'How many sides does the shape have?'; } };
  }
  function lPerimeter(tier, r) {
    var W = r.int(8, 20), H = r.int(6, 15), cw = r.int(2, W - 3), ch = r.int(2, H - 3);
    return { text: 'Find the perimeter of this L-shape. All the corners are right angles.' + lshape({ top: (W - cw) + ' cm', stepV: ch + ' cm', stepH: '', right: '', bottom: W + ' cm', left: H + ' cm' }), kind: 'number', unit: 'cm', answer: 2 * (W + H),
      steps: ['Find the two missing sides. The short horizontal side: ' + K(W + ' − ' + (W - cw) + ' = ' + cw) + ' cm. The short vertical side on the right: ' + K(H + ' − ' + ch + ' = ' + (H - ch)) + ' cm.', 'Add all six sides, going round: ' + K((W - cw) + ' + ' + ch + ' + ' + cw + ' + ' + (H - ch) + ' + ' + W + ' + ' + H), b(2 * (W + H)) + ' cm'], hint: function (given) { return given === (W - cw) + ch + W + H ? 'Two sides have no label. Work them out first, then add all six.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function sameAsRectangle(tier, r) {
    var W = r.int(8, 20), H = r.int(6, 15);
    return { text: 'A rectangle measures ' + W + ' cm by ' + H + ' cm. A smaller rectangle is cut out of one corner, leaving this L-shape.' + lshape({ top: '', stepV: '', stepH: '', right: '', bottom: W + ' cm', left: H + ' cm' }) + 'What is the perimeter of the L-shape?', kind: 'number', unit: 'cm', answer: 2 * (W + H),
      steps: ['The two horizontal pieces along the top add up to the full width, ' + W + ' cm. The two vertical pieces on the right add up to the full height, ' + H + ' cm.', 'So the perimeter is the same as that of the original rectangle, whatever the size of the cut.', K('2 × (' + W + ' + ' + H + ') = ' + b(2 * (W + H))) + ' cm'], hint: function () { return 'Slide the step’s two edges outwards. What shape do you get?'; } };
  }
  function areaVsPerimeter(tier, r) {
    var s = r.pick([[12, 1], [6, 2], [4, 3]]), t; do { t = r.pick([[12, 1], [6, 2], [4, 3]]); } while (t === s);
    var P1 = 2 * (s[0] + s[1]), P2 = 2 * (t[0] + t[1]), right = P1 > P2 ? s : t;
    return mcq(r, 'Rectangle A is ' + s[0] + ' cm by ' + s[1] + ' cm. Rectangle B is ' + t[0] + ' cm by ' + t[1] + ' cm. Both have an area of 12 cm².<br>Which statement is true?', '§Rectangle ' + (right === s ? 'A' : 'B') + ' has the longer perimeter', ['§Rectangle ' + (right === s ? 'B' : 'A') + ' has the longer perimeter', '§They have the same perimeter because they have the same area', '§It is impossible to tell'],
      ['A: ' + K('2 × (' + s[0] + ' + ' + s[1] + ') = ' + P1) + ' cm. B: ' + K('2 × (' + t[0] + ' + ' + t[1] + ') = ' + P2) + ' cm.', 'Equal areas do not mean equal perimeters. Long thin shapes have more edge.', b('Rectangle ' + (right === s ? 'A' : 'B') + ' has the longer perimeter') + '.'], 'Work out both perimeters.');
  }
  function algebraic(tier, r) {
    var a = r.int(2, 5), c = r.int(1, 6), e = r.int(1, 4), k = r.int(1, 6);
    var right = E([[2 * a + 2 * e, 'x'], [2 * c + 2 * k, '']]);
    return mcq(r, 'A rectangle has length ' + K('(' + E([[a, 'x'], [c, '']]) + ')') + ' cm and width ' + K('(' + E([[e, 'x'], [k, '']]) + ')') + ' cm.<br>Which expression gives its perimeter in centimetres?', right, [E([[a + e, 'x'], [c + k, '']]), E([[2 * a + e, 'x'], [2 * c + k, '']]), E([[a * e, 'x²'], [c * k, '']])],
      ['Add the length and the width: ' + K(E([[a + e, 'x'], [c + k, '']])), 'Double, because there are two of each: ' + K('2(' + E([[a + e, 'x'], [c + k, '']]) + ')'), b(K(right))], 'Add the length and width, then double.');
  }
  /* ---------- problem solving ---------- */
  function findSide(tier, r) {
    var l = r.int(6, 25), w = r.int(2, l - 1), P = 2 * (l + w);
    return { text: 'A rectangle has a perimeter of ' + P + ' cm. Its length is ' + l + ' cm.<br>What is its width?', kind: 'number', unit: 'cm', answer: w,
      steps: ['Length + width is half the perimeter: ' + K(P + ' ÷ 2 = ' + (l + w)), K((l + w) + ' − ' + l + ' = ' + b(w)) + ' cm'], hint: function (given) { return given === P - l ? 'The perimeter includes two lengths and two widths.' : null; } };
  }
  function fencing(tier, r) {
    var l = r.int(6, 20), w = r.int(4, 12), gate = r.int(1, 2), price = r.int(4, 12) * (tier === 'H' ? 0.5 : 1) + (tier === 'H' ? 0.5 : 0), len = 2 * (l + w) - gate;
    return { text: 'A rectangular garden measures ' + l + ' m by ' + w + ' m. It is fenced all the way round except for a gate ' + gate + ' m wide. Fencing costs £' + price.toFixed(2) + ' per metre.<br>How much does the fencing cost?', kind: 'number', prefix: '£', answer: len * price,
      steps: ['Perimeter: ' + K('2 × (' + l + ' + ' + w + ') = ' + 2 * (l + w)) + ' m', 'Take off the gate: ' + K(2 * (l + w) + ' − ' + gate + ' = ' + len) + ' m of fencing', K(len + ' × ' + price.toFixed(2) + ' = ' + b(len * price)) + ' pounds'], hint: function (given) { return Math.abs(given - 2 * (l + w) * price) < 1e-6 ? 'No fencing is needed across the gate.' : null; } };
  }
  function formEquation(tier, r) {
    var x = r.int(3, 12), a = r.int(2, 4), c = r.int(1, 8), P = 2 * (a * x + c + x);
    return { text: 'The length of a rectangle is ' + K('(' + E([[a, 'x'], [c, '']]) + ')') + ' cm and its width is ' + K(I('x')) + ' cm. Its perimeter is ' + P + ' cm.<br>Find the value of ' + I('x') + '.', kind: 'number', answer: x,
      steps: ['Perimeter: ' + K('2(' + E([[a, 'x'], [c, '']]) + ' + ' + I('x') + ') = ' + P), 'Simplify: ' + K(E([[2 * a + 2, 'x'], [2 * c, '']]) + ' = ' + P) + ', so ' + K(E([[2 * a + 2, 'x']]) + ' = ' + (P - 2 * c)), I('x') + ' = ' + b(x)], hint: function () { return 'Write an expression for the perimeter and set it equal to ' + P + '.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Find perimeters', gens: [rectangle, regular, lPerimeter] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Perimeter is not area', gens: [sameAsRectangle, areaVsPerimeter, algebraic] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Work back from a perimeter', gens: [findSide, fencing, formEquation] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
