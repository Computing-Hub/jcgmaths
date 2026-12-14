/* Question generators for 16.2 Area of circles and sectors. Calculator allowed. */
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
  function circ(label, isDiameter) { return fig(170, 130, '<circle cx="85" cy="65" r="52" style="' + ST + '"/>' + (isDiameter ? path('M33 65H137', DASH) + tx(85, 58, label) : path('M85 65H137', DASH) + tx(111, 58, label)) + '<circle cx="85" cy="65" r="2.5" style="fill:#1d2733"/>'); }
  /* ---------- fluency ---------- */
  function fromRadius(tier, r) {
    var rad = tier === 'H' ? r.int(11, 99) : r.int(2, 15) * 10, A = PI * rad * rad / 100;
    return { text: 'Find the area of this circle.' + circ(d(rad, 1) + ' cm', false) + USE, kind: 'number', unit: 'cm²', calc: true, tol: tol(A), answer: r1(A),
      steps: ['Area of a circle = π × radius².', K('π × ' + d(rad, 1) + '² = π × ' + d(rad * rad, 2) + ' = ' + A.toFixed(3) + '…'), b(r1(A)) + ' cm² to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(2 * PI * rad / 10)) < 0.2 ? 'That is the circumference. For area, square the radius and multiply by π.' : null; } };
  }
  function fromDiameter(tier, r) {
    var rad = r.int(2, tier === 'H' ? 30 : 12), A = PI * rad * rad;
    return { text: 'Find the area of this circle.' + circ(2 * rad + ' cm', true) + USE, kind: 'number', unit: 'cm²', calc: true, tol: tol(A), answer: r1(A),
      steps: ['The formula uses the radius, which is half the diameter: ' + K(2 * rad + ' ÷ 2 = ' + rad) + ' cm', K('π × ' + rad + '² = π × ' + rad * rad + ' = ' + A.toFixed(3) + '…'), b(r1(A)) + ' cm² to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(4 * A)) < 0.5 ? 'You have squared the diameter. Halve it first to get the radius.' : null; } };
  }
  function exact(tier, r) {
    var rad = r.int(2, 12), useD = r.bool();
    return { text: 'A circle has a ' + (useD ? 'diameter of ' + 2 * rad : 'radius of ' + rad) + ' cm. Its area is ' + I('k') + 'π cm².<br>What is the value of ' + I('k') + '?', kind: 'number', answer: rad * rad,
      steps: [useD ? 'Radius = ' + K(2 * rad + ' ÷ 2 = ' + rad) + ' cm' : 'The radius is ' + rad + ' cm.', 'Area = π × ' + rad + '² = ' + rad * rad + 'π cm²', I('k') + ' = ' + b(rad * rad)], hint: function (given) { return given === 2 * rad ? 'That would be the circumference (2πr). For area, square the radius.' : null; } };
  }
  function sector(tier, r) {
    if (tier !== 'H') { var rd = r.int(2, 15), A2 = PI * rd * rd / 2;
      return { text: 'Find the area of a semicircle of radius ' + rd + ' cm.' + fig(200, 100, path('M30 84A70 70 0 0 1 170 84Z') + path('M100 84H170', DASH) + tx(135, 78, rd + ' cm')) + USE, kind: 'number', unit: 'cm²', calc: true, tol: tol(A2), answer: r1(A2),
        steps: ['Area of the full circle: ' + K('π × ' + rd + '² = ' + (PI * rd * rd).toFixed(3) + '…'), 'A semicircle is half: ' + K((PI * rd * rd).toFixed(3) + ' ÷ 2 = ' + A2.toFixed(3) + '…'), b(r1(A2)) + ' cm² to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(2 * A2)) < 0.2 ? 'That is the whole circle. Halve it.' : null; } }; }
    var ang = r.pick([30, 40, 45, 60, 72, 80, 120, 135, 150, 210, 240]), rad = r.int(3, 20), A = ang / 360 * PI * rad * rad;
    return { text: 'A sector of a circle has a radius of ' + rad + ' cm and an angle of ' + ang + '° at the centre.<br>Find the area of the sector.' + USE, kind: 'number', unit: 'cm²', calc: true, tol: tol(A), answer: r1(A),
      steps: ['The sector is ' + Q.frac(ang, 360) + ' of the whole circle.', K(Q.frac(ang, 360) + ' × π × ' + rad + '² = ' + A.toFixed(3) + '…'), b(r1(A)) + ' cm² to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(PI * rad * rad)) < 0.2 ? 'That is the whole circle. Multiply by ' + ang + ' ÷ 360.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function findRadius(tier, r) {
    var rad = r.int(2, 15);
    return { text: 'A circle has an area of ' + rad * rad + 'π cm².<br>What is its radius?', kind: 'number', unit: 'cm', answer: rad,
      steps: ['Area = π' + I('r') + '², so ' + K('π' + I('r') + '² = ' + rad * rad + 'π'), 'Divide both sides by π: ' + K(I('r') + '² = ' + rad * rad), 'Square root: ' + I('r') + ' = ' + b(rad) + ' cm'], hint: function (given) { return given === rad * rad / 2 ? 'Take the square root, do not halve.' : null; } };
  }
  function scale(tier, r) {
    var k = r.pick([2, 3, 10]);
    return mcq(r, 'The radius of a circle is multiplied by ' + k + '.<br>What happens to its area?', '§It is multiplied by ' + k * k, ['§It is multiplied by ' + k, '§It is multiplied by ' + 2 * k, '§It is multiplied by ' + k + 'π'],
      ['Area = π' + I('r') + '². Replace ' + I('r') + ' with ' + k + I('r') + '.', K('π × (' + k + I('r') + ')² = π × ' + k * k + I('r') + '² = ' + k * k + ' × π' + I('r') + '²'), b('It is multiplied by ' + k * k) + ', because the radius is squared.'], 'Try it with a radius of 1 and then a radius of ' + k + '.');
  }
  function areaOrCirc(tier, r) {
    var rad = r.int(3, 12), wantArea = r.bool();
    return mcq(r, 'A circle has a radius of ' + rad + ' cm.<br>Which calculation gives its ' + b(wantArea ? 'area' : 'circumference') + '?', wantArea ? '§π × ' + rad + '²' : '§2 × π × ' + rad, [wantArea ? '§2 × π × ' + rad : '§π × ' + rad + '²', '§π × ' + 2 * rad + '²', '§π × ' + rad],
      ['Circumference is a length: 2π' + I('r') + ' (or π' + I('d') + '). Area is measured in square units, so its formula has ' + I('r') + ' squared: π' + I('r') + '².', wantArea ? 'Area: ' + K('π × ' + rad + '² = ' + rad * rad + 'π') + ' cm²' : 'Circumference: ' + K('2 × π × ' + rad + ' = ' + 2 * rad + 'π') + ' cm', b(wantArea ? 'π × ' + rad + '²' : '2 × π × ' + rad)], 'Area needs a squared length.');
  }
  /* ---------- problem solving ---------- */
  function ring(tier, r) {
    var r2 = r.int(2, 9), R = r2 + r.int(1, 6), A = PI * (R * R - r2 * r2);
    return { text: 'A circular pond of radius ' + r2 + ' m is surrounded by a path, making a larger circle of radius ' + R + ' m.' + fig(170, 130, '<circle cx="85" cy="65" r="56" style="' + ST + '"/><circle cx="85" cy="65" r="30" style="fill:#fff;stroke:#1d2733;stroke-width:2"/>') + 'Find the area of the path.' + USE, kind: 'number', unit: 'm²', calc: true, tol: tol(A), answer: r1(A),
      steps: ['Large circle: ' + K('π × ' + R + '² = ' + R * R + 'π') + '. Pond: ' + K('π × ' + r2 + '² = ' + r2 * r2 + 'π') + '.', 'Subtract: ' + K(R * R + 'π − ' + r2 * r2 + 'π = ' + (R * R - r2 * r2) + 'π = ' + A.toFixed(3) + '…'), b(r1(A)) + ' m² to 1 decimal place'], hint: function () { return 'Find the area of the big circle and subtract the area of the pond.'; } };
  }
  function pizza(tier, r) {
    var d1 = r.pick([20, 22, 24, 25]), d2 = d1 + r.pick([5, 6, 8, 10]), A1 = PI * d1 * d1 / 4, A2 = PI * d2 * d2 / 4;
    return { text: 'A small pizza has a diameter of ' + d1 + ' cm and a large pizza has a diameter of ' + d2 + ' cm.<br>How much greater is the area of the large pizza? Give your answer to the nearest cm².', kind: 'number', unit: 'cm²', calc: true, tol: 1.5, answer: Math.round(A2 - A1),
      steps: ['Radii: ' + d(d1 * 5, 1) + ' cm and ' + d(d2 * 5, 1) + ' cm.', 'Areas: ' + K('π × ' + d(d1 * 5, 1) + '² = ' + A1.toFixed(2)) + ' and ' + K('π × ' + d(d2 * 5, 1) + '² = ' + A2.toFixed(2)), 'Difference: ' + K(A2.toFixed(2) + ' − ' + A1.toFixed(2) + ' = ' + (A2 - A1).toFixed(2)) + ', which is ' + b(Math.round(A2 - A1)) + ' cm² to the nearest whole number'], hint: function () { return 'Halve each diameter, find both areas and subtract.'; } };
  }
  function radiusFromArea(tier, r) {
    var rad = r.int(21, 99) / 10, A = Math.round(PI * rad * rad), back = Math.sqrt(A / PI);
    return { text: 'A circular lawn has an area of ' + A + ' m².<br>Find its radius.' + USE, kind: 'number', unit: 'm', calc: true, tol: 0.06, answer: r1(back),
      steps: ['π' + I('r') + '² = ' + A + ', so ' + K(I('r') + '² = ' + A + ' ÷ π = ' + (A / PI).toFixed(3) + '…'), 'Square root: ' + K('√' + (A / PI).toFixed(3) + ' = ' + back.toFixed(3) + '…'), b(r1(back)) + ' m to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(A / PI)) < 0.06 ? 'That is r². Take the square root.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Use A = πr²', gens: [fromRadius, fromDiameter, exact, sector] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Area or circumference?', gens: [findRadius, scale, areaOrCirc] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Rings, pizzas and lawns', gens: [ring, pizza, radiusFromArea] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
