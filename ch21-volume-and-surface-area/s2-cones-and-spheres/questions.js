/* Question generators for 21.2 Cones and spheres. Calculator allowed; the formulae are given in each question. */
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
  var CONE = K(I('V') + ' = ' + Q.frac(1, 3) + 'π' + I('r') + '²' + I('h')), SPH = K(I('V') + ' = ' + Q.frac(4, 3) + 'π' + I('r') + '³');
  /* ---------- fluency ---------- */
  function coneVolume(tier, r) {
    var rad = r.int(2, 9), h = r.int(3, 15), V = PI * rad * rad * h / 3;
    return { text: 'The volume of a cone is ' + CONE + '. Find the volume of this cone.' + cone(rad + ' cm', h + ' cm') + USE, kind: 'number', unit: 'cm³', calc: true, tol: tol(V), answer: r1(V),
      steps: ['Substitute ' + I('r') + ' = ' + rad + ' and ' + I('h') + ' = ' + h + ': ' + K(Q.frac(1, 3) + ' × π × ' + rad + '² × ' + h), K(Q.frac(1, 3) + ' × π × ' + rad * rad * h + ' = ' + V.toFixed(3) + '…'), b(r1(V)) + ' cm³ to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(3 * V)) < 0.5 ? 'That is the cylinder with the same base and height. A cone is one third of it.' : null; } };
  }
  function sphereVolume(tier, r) {
    var rad = r.int(2, 12), V = 4 / 3 * PI * rad * rad * rad;
    return { text: 'The volume of a sphere is ' + SPH + '.<br>Find the volume of a sphere of radius ' + rad + ' cm.' + USE, kind: 'number', unit: 'cm³', calc: true, tol: tol(V), answer: r1(V),
      steps: ['Substitute ' + I('r') + ' = ' + rad + ': ' + K(Q.frac(4, 3) + ' × π × ' + rad + '³'), K(rad + '³ = ' + rad * rad * rad) + ', so ' + K(Q.frac(4, 3) + ' × π × ' + rad * rad * rad + ' = ' + V.toFixed(3) + '…'), b(r1(V)) + ' cm³ to 1 decimal place'], hint: function () { return 'Cube the radius first, then multiply by π and by 4 ÷ 3.'; } };
  }
  function sphereSurface(tier, r) {
    var rad = r.int(2, 12), S = 4 * PI * rad * rad;
    return { text: 'The surface area of a sphere is ' + K(I('A') + ' = 4π' + I('r') + '²') + '.<br>Find the surface area of a sphere of radius ' + rad + ' cm.' + USE, kind: 'number', unit: 'cm²', calc: true, tol: tol(S), answer: r1(S),
      steps: ['Substitute ' + I('r') + ' = ' + rad + ': ' + K('4 × π × ' + rad + '²'), K('4 × π × ' + rad * rad + ' = ' + 4 * rad * rad + 'π = ' + S.toFixed(3) + '…'), b(r1(S)) + ' cm² to 1 decimal place'], hint: function () { return 'Square the radius, then multiply by 4 and by π.'; } };
  }
  function exact(tier, r) {
    var kind = r.bool(), rad = r.pick([3, 6, 9]), h = r.int(2, 8);
    return kind ? { text: 'The volume of a cone is ' + CONE + '.<br>A cone has radius ' + rad + ' cm and height ' + h + ' cm. Its volume is ' + I('k') + 'π cm³. What is ' + I('k') + '?', kind: 'number', answer: rad * rad * h / 3,
        steps: [K(Q.frac(1, 3) + ' × π × ' + rad + '² × ' + h + ' = ' + Q.frac(1, 3) + ' × ' + rad * rad * h + ' × π'), K(rad * rad * h + ' ÷ 3 = ' + rad * rad * h / 3), I('k') + ' = ' + b(rad * rad * h / 3)], hint: function () { return 'Work out everything except π.'; } }
      : { text: 'The volume of a sphere is ' + SPH + '.<br>A sphere has radius ' + rad + ' cm. Its volume is ' + I('k') + 'π cm³. What is ' + I('k') + '?', kind: 'number', answer: 4 * rad * rad * rad / 3,
        steps: [K(Q.frac(4, 3) + ' × π × ' + rad + '³ = ' + Q.frac(4, 3) + ' × ' + rad * rad * rad + ' × π'), K('4 × ' + rad * rad * rad + ' ÷ 3 = ' + 4 * rad * rad * rad / 3), I('k') + ' = ' + b(4 * rad * rad * rad / 3)], hint: function () { return 'Work out everything except π.'; } };
  }
  /* ---------- reasoning ---------- */
  function coneCylinder(tier, r) {
    var rad = r.int(2, 8), h = r.int(3, 12);
    return mcq(r, 'A cone and a cylinder have the same radius, ' + rad + ' cm, and the same height, ' + h + ' cm.<br>How do their volumes compare?', '§The cone has one third of the volume of the cylinder', ['§The cone has half the volume of the cylinder', '§They have the same volume', '§The cone has two thirds of the volume of the cylinder'],
      ['Cylinder: π' + I('r') + '²' + I('h') + '. Cone: ' + Q.frac(1, 3) + 'π' + I('r') + '²' + I('h') + '.', 'The only difference is the ' + Q.frac(1, 3) + '.', b('The cone has one third of the volume of the cylinder') + '. Three cones of water fill the cylinder exactly.'], 'Compare the two formulae.');
  }
  function hemisphere(tier, r) {
    var rad = r.int(2, 10), V = 2 / 3 * PI * rad * rad * rad;
    return { text: 'The volume of a sphere is ' + SPH + '.<br>Find the volume of a hemisphere (half a sphere) of radius ' + rad + ' cm.' + USE, kind: 'number', unit: 'cm³', calc: true, tol: tol(V), answer: r1(V),
      steps: ['Whole sphere: ' + K(Q.frac(4, 3) + ' × π × ' + rad + '³ = ' + (2 * V).toFixed(3) + '…'), 'Halve it: ' + K((2 * V).toFixed(3) + ' ÷ 2 = ' + V.toFixed(3) + '…'), b(r1(V)) + ' cm³ to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(2 * V)) < 0.5 ? 'That is the whole sphere. Halve it.' : null; } };
  }
  function doubleRadius(tier, r) {
    return mcq(r, 'The radius of a sphere is doubled.<br>What happens to its volume?', '§It is multiplied by 8', ['§It is multiplied by 2', '§It is multiplied by 4', '§It is multiplied by 6'],
      ['The volume formula contains ' + I('r') + '³.', 'Replacing ' + I('r') + ' with 2' + I('r') + ' gives ' + K('(2' + I('r') + ')³ = 8' + I('r') + '³') + '.', b('It is multiplied by 8') + '. (Its surface area, which depends on ' + I('r') + '², is multiplied by 4.)'], 'What is 2 cubed?');
  }
  /* ---------- problem solving ---------- */
  function slant(tier, r) {
    var t = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]), rad = t[0], h = t[1], l = t[2];
    if (tier !== 'H') { var V = PI * rad * rad * h / 3, n = r.int(2, 6);
      return { text: 'The volume of a cone is ' + CONE + '.<br>An ice-cream cone has radius ' + rad + ' cm and height ' + h + ' cm. What is the total volume of ' + n + ' of these cones?' + USE, kind: 'number', unit: 'cm³', calc: true, tol: tol(n * V), answer: r1(n * V),
        steps: ['One cone: ' + K(Q.frac(1, 3) + ' × π × ' + rad + '² × ' + h + ' = ' + V.toFixed(3) + '…'), K(V.toFixed(3) + ' × ' + n + ' = ' + (n * V).toFixed(3) + '…'), b(r1(n * V)) + ' cm³ to 1 decimal place'], hint: function () { return 'Find the volume of one cone, then multiply.'; } }; }
    var S = PI * rad * l;
    return { text: 'The curved surface area of a cone is ' + K(I('A') + ' = π' + I('r') + I('l')) + ', where ' + I('l') + ' is the slant height.' + cone(rad + ' cm', h + ' cm') + 'Find the curved surface area of this cone.' + USE, kind: 'number', unit: 'cm²', calc: true, tol: tol(S), answer: r1(S),
      steps: ['The slant height is not given. It is the hypotenuse of the right-angled triangle made by the radius and the height: ' + K(I('l') + '² = ' + rad + '² + ' + h + '² = ' + l * l) + ', so ' + I('l') + ' = ' + l + ' cm.', K('π × ' + rad + ' × ' + l + ' = ' + rad * l + 'π = ' + S.toFixed(3) + '…'), b(r1(S)) + ' cm² to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(PI * rad * h)) < 0.3 ? 'The formula needs the slant height, not the vertical height. Use Pythagoras first.' : null; } };
  }
  function ballsInTube(tier, r) {
    var rad = r.int(2, 5), n = r.int(2, 4), cyl = PI * rad * rad * 2 * rad * n, balls = n * 4 / 3 * PI * rad * rad * rad, empty = cyl - balls;
    return { text: 'The volume of a sphere is ' + SPH + '.<br>' + n + ' tennis balls of radius ' + rad + ' cm fit exactly in a cylindrical tube, stacked one on top of another.<br>What volume of the tube is empty space?' + USE, kind: 'number', unit: 'cm³', calc: true, tol: tol(empty), answer: r1(empty),
      steps: ['The tube has radius ' + rad + ' cm and height ' + K(n + ' × ' + 2 * rad + ' = ' + 2 * rad * n) + ' cm: volume ' + K('π × ' + rad + '² × ' + 2 * rad * n + ' = ' + cyl.toFixed(3) + '…'), 'The balls: ' + K(n + ' × ' + Q.frac(4, 3) + ' × π × ' + rad + '³ = ' + balls.toFixed(3) + '…'), K(cyl.toFixed(3) + ' − ' + balls.toFixed(3) + ' = ' + b(r1(empty))) + ' cm³. The balls always fill two thirds of the tube.'], hint: function () { return 'Find the volume of the tube and subtract the volume of the balls. The tube’s height is ' + n + ' diameters.'; } };
  }
  function radiusFromVolume(tier, r) {
    var rad = r.pick([3, 6, 9, 12]), k = 4 * rad * rad * rad / 3;
    return { text: 'The volume of a sphere is ' + SPH + '.<br>A sphere has a volume of ' + k + 'π cm³. What is its radius?', kind: 'number', unit: 'cm', answer: rad,
      steps: [K(Q.frac(4, 3) + 'π' + I('r') + '³ = ' + k + 'π') + '. Divide both sides by π: ' + K(Q.frac(4, 3) + I('r') + '³ = ' + k), 'Multiply by 3 and divide by 4: ' + K(I('r') + '³ = ' + k + ' × 3 ÷ 4 = ' + rad * rad * rad), 'Cube root: ' + I('r') + ' = ' + b(rad) + ' cm'], hint: function () { return 'Cancel π, then undo the 4/3, then take the cube root.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Use the given formulae', gens: [coneVolume, sphereVolume, sphereSurface, exact] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Compare and scale', gens: [coneCylinder, hemisphere, doubleRadius] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Cones, balls and tubes', gens: [slant, ballsInTube, radiusFromVolume] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
