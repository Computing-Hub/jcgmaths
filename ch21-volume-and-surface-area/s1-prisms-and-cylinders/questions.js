/* Question generators for 21.1 Prisms and cylinders. */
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
  function cuboid(l, w, h) { return fig(220, 150, path('M30 60H150V130H30Z') + path('M30 60L70 30H190L150 60') + path('M190 30V100L150 130') + tx(90, 145, l) + tx(186, 126, w) + tx(206, 68, h)); }
  function cylinder(rl, hl) { return fig(170, 160, path('M35 40V120A50 16 0 0 0 135 120V40') + '<ellipse cx="85" cy="40" rx="50" ry="16" style="' + ST + '"/>' + path('M85 40H135', DASH) + tx(110, 34, rl) + tx(152, 84, hl)); }
  function cone(rl, hl, sl) { return fig(170, 170, path('M35 130L85 24L135 130A50 16 0 0 1 35 130Z') + path('M35 130A50 16 0 0 1 135 130', DASH) + path('M85 24V130H135', DASH) + tx(110, 144, rl) + tx(74, 90, hl) + (sl ? tx(128, 74, sl) : '')); }
  function pyramid(bl, hl, sl) { return fig(190, 170, path('M30 130H130L165 105L95 20Z') + path('M130 130L95 20') + path('M30 130L65 105H165', DASH) + path('M65 105L95 20', DASH) + path('M95 20V118', DASH) + tx(80, 146, bl) + tx(108, 80, hl) + (sl ? tx(160, 62, sl) : '')); }
  function prism(bl, hl, ll) { return fig(220, 150, path('M30 120H110L70 50Z') + path('M70 50L150 30L190 100L110 120') + path('M70 50V120', DASH) + tx(70, 136, bl) + tx(84, 96, hl) + tx(166, 122, ll)); }
  /* ---------- fluency ---------- */
  function cuboidVolume(tier, r) {
    var l = r.int(3, 12), w = r.int(2, 9), h = r.int(2, 9);
    return { text: 'Find the volume of this cuboid.' + cuboid(l + ' cm', w + ' cm', h + ' cm'), kind: 'number', unit: 'cm³', answer: l * w * h,
      steps: ['Volume of a cuboid = length × width × height.', K(l + ' × ' + w + ' × ' + h + ' = ' + l * w + ' × ' + h), b(l * w * h) + ' cm³'], hint: function (given) { return given === 2 * (l * w + l * h + w * h) ? 'That is the surface area. For volume, multiply the three lengths.' : null; } };
  }
  function cuboidSurface(tier, r) {
    var l = r.int(3, 10), w = r.int(2, 8), h = r.int(2, 8), S = 2 * (l * w + l * h + w * h);
    return { text: 'Find the total surface area of this cuboid.' + cuboid(l + ' cm', w + ' cm', h + ' cm'), kind: 'number', unit: 'cm²', answer: S,
      steps: ['A cuboid has three pairs of identical faces. Front and back: ' + K(l + ' × ' + h + ' = ' + l * h) + '. Top and bottom: ' + K(l + ' × ' + w + ' = ' + l * w) + '. Two ends: ' + K(w + ' × ' + h + ' = ' + w * h) + '.', 'Add one of each, then double: ' + K('2 × (' + l * h + ' + ' + l * w + ' + ' + w * h + ') = 2 × ' + S / 2), b(S) + ' cm²'], hint: function (given) { return given === S / 2 ? 'Each face has an identical opposite face. Double your total.' : given === l * w * h ? 'That is the volume. Surface area is the total area of the six faces.' : null; } };
  }
  function prismVolume(tier, r) {
    var bb = r.int(3, 10), h = r.int(2, 8), L = r.int(5, 15); if (bb * h % 2) h += 1;
    return { text: 'Find the volume of this triangular prism.' + prism(bb + ' cm', h + ' cm', L + ' cm'), kind: 'number', unit: 'cm³', answer: bb * h / 2 * L,
      steps: ['Volume of a prism = area of cross-section × length.', 'The cross-section is a triangle: ' + K(Q.frac(1, 2) + ' × ' + bb + ' × ' + h + ' = ' + bb * h / 2) + ' cm²', K(bb * h / 2 + ' × ' + L + ' = ' + b(bb * h / 2 * L)) + ' cm³'], hint: function (given) { return given === bb * h * L ? 'The cross-section is a triangle, so halve base × height.' : null; } };
  }
  function cylinderVolume(tier, r) {
    var rad = r.int(2, 9), h = r.int(3, 15), V = PI * rad * rad * h;
    return { text: 'Find the volume of this cylinder.' + cylinder(rad + ' cm', h + ' cm') + USE, kind: 'number', unit: 'cm³', calc: true, tol: tol(V), answer: r1(V),
      steps: ['A cylinder is like a prism with a circular cross-section: volume = π' + I('r') + '² × height.', 'Area of the circle: ' + K('π × ' + rad + '² = ' + rad * rad + 'π') + '. Multiply by the height: ' + K(rad * rad + 'π × ' + h + ' = ' + rad * rad * h + 'π = ' + V.toFixed(3) + '…'), b(r1(V)) + ' cm³ to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(2 * PI * rad * h)) < 0.3 ? 'Square the radius: the cross-section is a circle of area πr².' : null; } };
  }
  /* ---------- reasoning ---------- */
  function findHeight(tier, r) {
    var l = r.int(3, 10), w = r.int(2, 8), h = r.int(2, 9);
    return { text: 'A cuboid has a volume of ' + l * w * h + ' cm³. Its base is ' + l + ' cm by ' + w + ' cm.<br>What is its height?', kind: 'number', unit: 'cm', answer: h,
      steps: ['Area of the base: ' + K(l + ' × ' + w + ' = ' + l * w) + ' cm²', 'Volume = base area × height, so height = volume ÷ base area.', K(l * w * h + ' ÷ ' + l * w + ' = ' + b(h)) + ' cm'], hint: function () { return 'Find the area of the base first, then divide the volume by it.'; } };
  }
  function litres(tier, r) {
    var l = r.pick([20, 25, 30, 40, 50]), w = r.pick([10, 20, 25, 40]), h = r.pick([10, 20, 30, 40]);
    return { text: 'A fish tank is a cuboid ' + l + ' cm by ' + w + ' cm by ' + h + ' cm.<br>How many litres of water does it hold when full? (1 litre = 1000 cm³)', kind: 'number', unit: 'litres', answer: l * w * h / 1000,
      steps: ['Volume: ' + K(l + ' × ' + w + ' × ' + h + ' = ' + sep(l * w * h)) + ' cm³', 'Each litre is 1000 cm³: ' + K(sep(l * w * h) + ' ÷ 1000'), b(l * w * h / 1000) + ' litres'], hint: function (given) { return given === l * w * h ? 'That is the volume in cm³. Divide by 1000 for litres.' : null; } };
  }
  function scaling(tier, r) {
    var k = r.pick([2, 3]);
    return mcq(r, 'Every edge of a cuboid is made ' + k + ' times as long.<br>What happens to its volume?', '§It is multiplied by ' + k * k * k, ['§It is multiplied by ' + k, '§It is multiplied by ' + k * k, '§It is multiplied by ' + 3 * k],
      ['Volume = length × width × height. Each of the three is multiplied by ' + k + '.', K(k + ' × ' + k + ' × ' + k + ' = ' + k * k * k), b('It is multiplied by ' + k * k * k) + '. (The surface area would be multiplied by ' + k * k + '.)'], 'Try it with a 1 by 1 by 1 cube.');
  }
  /* ---------- problem solving ---------- */
  function cylinderSurface(tier, r) {
    var rad = r.int(2, 8), h = r.int(4, 15);
    if (tier !== 'H') { var CSA = 2 * PI * rad * h;
      return { text: 'A label is wrapped once around the curved surface of a tin of radius ' + rad + ' cm and height ' + h + ' cm, with no overlap.' + cylinder(rad + ' cm', h + ' cm') + 'What is the area of the label?' + USE, kind: 'number', unit: 'cm²', calc: true, tol: tol(CSA), answer: r1(CSA),
        steps: ['Unwrapped, the label is a rectangle. Its height is ' + h + ' cm and its length is the circumference of the tin.', 'Circumference: ' + K('2 × π × ' + rad + ' = ' + (2 * PI * rad).toFixed(3) + '…'), K((2 * PI * rad).toFixed(3) + ' × ' + h + ' = ' + b(r1(CSA))) + ' cm²'], hint: function () { return 'Unroll the label: it is a rectangle whose length is the circumference.'; } }; }
    var S = 2 * PI * rad * h + 2 * PI * rad * rad;
    return { text: 'Find the total surface area of this closed cylinder.' + cylinder(rad + ' cm', h + ' cm') + USE, kind: 'number', unit: 'cm²', calc: true, tol: tol(S), answer: r1(S),
      steps: ['Two circular ends: ' + K('2 × π × ' + rad + '² = ' + 2 * rad * rad + 'π'), 'Curved surface (a rectangle, circumference × height): ' + K('2 × π × ' + rad + ' × ' + h + ' = ' + 2 * rad * h + 'π'), 'Total: ' + K((2 * rad * rad + 2 * rad * h) + 'π = ' + b(r1(S))) + ' cm²'], hint: function (given) { return Math.abs(given - r1(2 * PI * rad * h)) < 0.3 ? 'That is only the curved surface. Add the two circular ends.' : null; } };
  }
  function boxes(tier, r) {
    var s = r.pick([2, 4, 5]), a = r.int(2, 5), c = r.int(2, 4), z = r.int(2, 4);
    return { text: 'Cube-shaped boxes of side ' + s + ' cm are packed into a carton ' + a * s + ' cm by ' + c * s + ' cm by ' + z * s + ' cm.<br>How many boxes fit?', kind: 'number', answer: a * c * z,
      steps: ['Find how many boxes fit along each edge: ' + K(a * s + ' ÷ ' + s + ' = ' + a) + ', ' + K(c * s + ' ÷ ' + s + ' = ' + c) + ', ' + K(z * s + ' ÷ ' + s + ' = ' + z) + '.', K(a + ' × ' + c + ' × ' + z), b(a * c * z) + ' boxes'], hint: function () { return 'Work out how many boxes fit along the length, the width and the height.'; } };
  }
  function pool(tier, r) {
    var l = r.pick([10, 12, 20, 25]), w = r.pick([4, 5, 8, 10]), d1 = r.int(1, 2), d2 = d1 + r.int(1, 2), V = (d1 + d2) / 2 * l * w;
    return { text: 'A swimming pool is ' + l + ' m long and ' + w + ' m wide. Its depth increases steadily from ' + d1 + ' m at one end to ' + d2 + ' m at the other, so its side view is a trapezium.<br>What is the volume of water in the pool when full?', kind: 'number', unit: 'm³', answer: V,
      steps: ['The pool is a prism whose cross-section is the trapezium seen from the side.', 'Area of the trapezium: ' + K(Q.frac(1, 2) + ' × (' + d1 + ' + ' + d2 + ') × ' + l + ' = ' + (d1 + d2) / 2 * l) + ' m²', 'Multiply by the width: ' + K((d1 + d2) / 2 * l + ' × ' + w + ' = ' + b(V)) + ' m³'], hint: function () { return 'Volume of a prism = area of cross-section × length. The cross-section is a trapezium.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Volume and surface area', gens: [cuboidVolume, cuboidSurface, prismVolume, cylinderVolume] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Work backwards and scale', gens: [findHeight, litres, scaling] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Tins, cartons and pools', gens: [cylinderSurface, boxes, pool] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
