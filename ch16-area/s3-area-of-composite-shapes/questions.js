/* Question generators for 16.3 Area of composite shapes. */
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
  function num(n, places) { return Number((n / Math.pow(10, places)).toFixed(places)); }
  function I(s) { return '<i>' + s + '</i>'; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function tol(v) { return 0.06 + Math.abs(v) * 0.0012; }      // accepts answers worked with π, 3.142 or 3.14
  function sep(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  // small inline diagrams for question text
  var ST = 'fill:#e6f4f1;stroke:#1d2733;stroke-width:2;stroke-linejoin:round', DASH = 'stroke:#1d2733;stroke-width:1.5;stroke-dasharray:4 3;fill:none', TX = 'font:600 12px ui-monospace,monospace;fill:#1d2733;text-anchor:middle';
  function fig(w, h, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="display:block;max-width:' + Math.round(w / 16) + 'rem;margin:.5rem auto" role="img" aria-label="Diagram, not drawn to scale">' + body + '</svg>'; }
  function tx(x, y, s) { return '<text x="' + x + '" y="' + y + '" style="' + TX + '">' + s + '</text>'; }
  function path(dd, style) { return '<path d="' + dd + '" style="' + (style || ST) + '"/>'; }
  function rect(wl, hl) { return fig(220, 120, '<rect x="30" y="16" width="160" height="76" style="' + ST + '"/>' + tx(110, 108, wl) + tx(206, 58, hl)); }
  function lshape(lab) { return fig(250, 170, path('M40 20H130V80H210V140H40Z') + tx(85, 14, lab.top) + tx(152, 54, lab.stepV) + tx(170, 74, lab.stepH) + tx(230, 114, lab.right) + tx(125, 158, lab.bottom) + tx(18, 84, lab.left)); }
  function triangle(bl, hl) { return fig(220, 130, path('M30 100H190L80 20Z') + path('M80 20V100', DASH) + path('M80 92H88V100', DASH) + tx(110, 116, bl) + tx(104, 66, hl)); }
  function parallelogram(bl, hl, sl) { return fig(240, 130, path('M30 100H170L210 24H70Z') + path('M70 24V100', DASH) + path('M70 92H78V100', DASH) + tx(100, 116, bl) + tx(94, 66, hl) + (sl ? tx(214, 70, sl) : '')); }
  function trapezium(al, bl, hl) { return fig(230, 130, path('M30 100H200L160 24H70Z') + path('M70 24V100', DASH) + path('M70 92H78V100', DASH) + tx(115, 17, al) + tx(115, 116, bl) + tx(94, 66, hl)); }
  var USE = ' Give your answer to 1 decimal place.';
  /* ---------- fluency ---------- */
  function lArea(tier, r) {
    var W = r.int(8, 20), H = r.int(6, 15), cw = r.int(2, W - 3), ch = r.int(2, H - 3), A = W * H - cw * ch;
    return { text: 'Find the area of this L-shape. All the corners are right angles.' + lshape({ top: (W - cw) + ' cm', stepV: ch + ' cm', stepH: '', right: '', bottom: W + ' cm', left: H + ' cm' }), kind: 'number', unit: 'cm²', answer: A,
      steps: ['Split the shape into two rectangles with a vertical line down from the step. Left rectangle: ' + K((W - cw) + ' × ' + H + ' = ' + (W - cw) * H) + ' cm².', 'Right rectangle: its width is ' + K(W + ' − ' + (W - cw) + ' = ' + cw) + ' cm and its height is ' + K(H + ' − ' + ch + ' = ' + (H - ch)) + ' cm, so its area is ' + K(cw + ' × ' + (H - ch) + ' = ' + cw * (H - ch)) + ' cm².', 'Total: ' + K((W - cw) * H + ' + ' + cw * (H - ch) + ' = ' + b(A)) + ' cm². (Check: whole rectangle minus the missing corner, ' + K(W * H + ' − ' + cw * ch + ' = ' + A) + '.)'].map(function (s, i) { return i === 2 ? 'Check with the other method: whole rectangle minus the missing corner is ' + K(W * H + ' − ' + cw * ch) + '. Total: ' + K((W - cw) * H + ' + ' + cw * (H - ch) + ' = ' + b(A)) + ' cm²' : s; }), hint: function (given) { return given === W * H ? 'That is the full rectangle. Take off the missing corner.' : null; } };
  }
  function house(tier, r) {
    var w = r.int(4, 12), h = r.int(3, 9), t = r.int(2, 6); if (w * t % 2) t += 1;
    var A = w * h + w * t / 2;
    return { text: 'This shape is a rectangle with a triangle on top.' + fig(200, 170, path('M40 150V80L100 24L160 80V150Z') + path('M40 80H160', DASH) + path('M100 24V80', DASH) + tx(100, 165, w + ' cm') + tx(178, 120, h + ' cm') + tx(118, 62, t + ' cm')) + 'Find its area.', kind: 'number', unit: 'cm²', answer: A,
      steps: ['Rectangle: ' + K(w + ' × ' + h + ' = ' + w * h) + ' cm²', 'Triangle (base ' + w + ' cm, height ' + t + ' cm): ' + K(Q.frac(1, 2) + ' × ' + w + ' × ' + t + ' = ' + w * t / 2) + ' cm²', 'Total: ' + K(w * h + ' + ' + w * t / 2 + ' = ' + b(A)) + ' cm²'], hint: function (given) { return given === w * h + w * t ? 'Halve the triangle part.' : null; } };
  }
  function frame(tier, r) {
    var W = r.int(8, 20), H = r.int(6, 14), bw = r.int(1, 2), A = W * H - (W - 2 * bw) * (H - 2 * bw);
    return { text: 'A picture frame is ' + W + ' cm by ' + H + ' cm on the outside. The frame is ' + bw + ' cm wide all the way round.' + fig(220, 140, '<rect x="30" y="16" width="160" height="100" style="' + ST + '"/><rect x="48" y="34" width="124" height="64" style="fill:#fff;stroke:#1d2733;stroke-width:2"/>' + tx(110, 132, W + ' cm') + tx(206, 70, H + ' cm')) + 'Find the area of the frame itself (the shaded part).', kind: 'number', unit: 'cm²', answer: A,
      steps: ['Outside rectangle: ' + K(W + ' × ' + H + ' = ' + W * H) + ' cm²', 'The hole is ' + bw + ' cm narrower on each side: ' + K((W - 2 * bw) + ' × ' + (H - 2 * bw) + ' = ' + (W - 2 * bw) * (H - 2 * bw)) + ' cm²', 'Frame: ' + K(W * H + ' − ' + (W - 2 * bw) * (H - 2 * bw) + ' = ' + b(A)) + ' cm²'], hint: function (given) { return given === W * H - (W - bw) * (H - bw) ? 'The frame takes ' + bw + ' cm from both sides, so each inside length is ' + 2 * bw + ' cm shorter.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function twoWays(tier, r) {
    var W = r.int(8, 16), H = r.int(6, 12), cw = r.int(2, W - 3), ch = r.int(2, H - 3);
    return mcq(r, 'An L-shape is made by cutting a ' + cw + ' cm by ' + ch + ' cm rectangle from the corner of a ' + W + ' cm by ' + H + ' cm rectangle.<br>Which calculation gives its area?', '§' + W + ' × ' + H + ' − ' + cw + ' × ' + ch, ['§' + W + ' × ' + H + ' + ' + cw + ' × ' + ch, '§(' + W + ' − ' + cw + ') × (' + H + ' − ' + ch + ')', '§2 × (' + W + ' + ' + H + ')'],
      ['Start with the area of the whole rectangle: ' + K(W + ' × ' + H) + '.', 'Take away the piece that was cut out: ' + K(cw + ' × ' + ch) + '.', b(K(W + ' × ' + H + ' − ' + cw + ' × ' + ch)) + ', which is ' + (W * H - cw * ch) + ' cm².'], 'Area of the whole rectangle, minus the area removed.');
  }
  function shadedFraction(tier, r) {
    var s = r.pick([4, 6, 8, 10, 12]);
    return mcq(r, 'A square of side ' + s + ' cm has its diagonal drawn, splitting it into two triangles. One triangle is shaded.<br>What is the shaded area?', '§' + s * s / 2 + ' cm²', ['§' + s * s + ' cm²', '§' + 2 * s + ' cm²', '§' + s * s / 4 + ' cm²'],
      ['The square has area ' + K(s + ' × ' + s + ' = ' + s * s) + ' cm².', 'The diagonal cuts it into two identical triangles, each with base ' + s + ' cm and height ' + s + ' cm.', 'Shaded area: ' + K(s * s + ' ÷ 2') + ' = ' + b(s * s / 2 + ' cm²')], 'The diagonal splits the square into two equal halves.');
  }
  function unitsSq(tier, r) {
    var a = r.int(2, 9);
    return mcq(r, 'A shape has an area of ' + a + ' m².<br>What is this in cm²?', '§' + sep(a * 10000) + ' cm²', ['§' + sep(a * 100) + ' cm²', '§' + sep(a * 1000) + ' cm²', '§' + sep(a * 1000000) + ' cm²'],
      ['A square metre is 100 cm by 100 cm.', '1 m² = ' + K('100 × 100 = 10 000') + ' cm²', K(a + ' × 10 000') + ' = ' + b(sep(a * 10000) + ' cm²')], 'How many centimetre squares fit along each side of a metre square?');
  }
  /* ---------- problem solving ---------- */
  function lawnPath(tier, r) {
    var l = r.int(8, 20), w = r.int(5, 12), p = r.int(1, 2), A = (l + 2 * p) * (w + 2 * p) - l * w;
    return { text: 'A rectangular lawn is ' + l + ' m by ' + w + ' m. A path ' + p + ' m wide runs all the way round the outside of it.<br>What is the area of the path?', kind: 'number', unit: 'm²', answer: A,
      steps: ['The lawn and path together make a larger rectangle: ' + K((l + 2 * p) + ' × ' + (w + 2 * p) + ' = ' + (l + 2 * p) * (w + 2 * p)) + ' m²', 'Lawn: ' + K(l + ' × ' + w + ' = ' + l * w) + ' m²', 'Path: ' + K((l + 2 * p) * (w + 2 * p) + ' − ' + l * w + ' = ' + b(A)) + ' m²'], hint: function (given) { return given === (l + p) * (w + p) - l * w ? 'The path is on both sides, so each length grows by ' + 2 * p + ' m.' : null; } };
  }
  function stadium(tier, r) {
    var w = r.int(2, 10) * 2, l = w + r.int(2, 12), A = l * w + PI * w * w / 4;
    return { text: 'This shape is a rectangle with a semicircle on each end.' + fig(240, 110, path('M70 20H170A35 35 0 0 1 170 90H70A35 35 0 0 1 70 20Z') + path('M70 20V90', DASH) + path('M170 20V90', DASH) + tx(120, 14, l + ' cm') + tx(96, 60, w + ' cm')) + 'Find its area.' + USE, kind: 'number', unit: 'cm²', calc: true, tol: tol(A), answer: r1(A),
      steps: ['Rectangle: ' + K(l + ' × ' + w + ' = ' + l * w) + ' cm²', 'The two semicircles make one circle of radius ' + w / 2 + ' cm: ' + K('π × ' + w / 2 + '² = ' + (PI * w * w / 4).toFixed(3) + '…'), 'Total: ' + K(l * w + ' + ' + (PI * w * w / 4).toFixed(3) + ' = ' + b(r1(A))) + ' cm²'], hint: function () { return 'Two semicircles make a whole circle. Its radius is half the width.'; } };
  }
  function squareCircle(tier, r) {
    var s = r.int(2, 12) * 2, A = s * s - PI * s * s / 4;
    return { text: 'A circle fits exactly inside a square of side ' + s + ' cm.' + fig(150, 140, '<rect x="25" y="14" width="100" height="100" style="' + ST + '"/><circle cx="75" cy="64" r="50" style="fill:#fff;stroke:#1d2733;stroke-width:2"/>' + tx(75, 132, s + ' cm')) + 'Find the area of the shaded corners.' + USE, kind: 'number', unit: 'cm²', calc: true, tol: tol(A), answer: r1(A),
      steps: ['Square: ' + K(s + ' × ' + s + ' = ' + s * s) + ' cm²', 'The circle’s diameter equals the side of the square, so its radius is ' + s / 2 + ' cm: ' + K('π × ' + s / 2 + '² = ' + (PI * s * s / 4).toFixed(3) + '…'), 'Shaded: ' + K(s * s + ' − ' + (PI * s * s / 4).toFixed(3) + ' = ' + b(r1(A))) + ' cm²'], hint: function () { return 'Subtract the circle from the square. The circle’s radius is half the side.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Split, or subtract', gens: [lArea, house, frame] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Choose a method', gens: [twoWays, shadedFraction, unitsSq] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Paths, ends and corners', gens: [lawnPath, stadium, squareCircle] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
