/* Question generators for 21.3 Pyramids. */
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
  var PYR = K(I('V') + ' = ' + Q.frac(1, 3) + ' × base area × height');
  /* ---------- fluency ---------- */
  function squarePyramid(tier, r) {
    var s = r.int(3, 12), h = r.int(3, 12); if (s * s * h % 3) h = 3 * r.int(1, 4);
    return { text: 'The volume of a pyramid is ' + PYR + '. Find the volume of this square-based pyramid.' + pyramid(s + ' cm', h + ' cm'), kind: 'number', unit: 'cm³', answer: s * s * h / 3,
      steps: ['Base area: ' + K(s + ' × ' + s + ' = ' + s * s) + ' cm²', K(Q.frac(1, 3) + ' × ' + s * s + ' × ' + h + ' = ' + s * s * h + ' ÷ 3'), b(s * s * h / 3) + ' cm³'], hint: function (given) { return given === s * s * h ? 'That is the cuboid with the same base and height. A pyramid is one third of it.' : null; } };
  }
  function rectPyramid(tier, r) {
    var l = r.int(4, 12), w = r.int(3, 9), h = 3 * r.int(1, 4);
    return { text: 'A pyramid has a rectangular base ' + l + ' cm by ' + w + ' cm and a perpendicular height of ' + h + ' cm.<br>Find its volume. (' + PYR + ')', kind: 'number', unit: 'cm³', answer: l * w * h / 3,
      steps: ['Base area: ' + K(l + ' × ' + w + ' = ' + l * w) + ' cm²', K(Q.frac(1, 3) + ' × ' + l * w + ' × ' + h), b(l * w * h / 3) + ' cm³'], hint: function () { return 'Find the area of the base, multiply by the height and divide by 3.'; } };
  }
  function triPyramid(tier, r) {
    var bb = r.int(4, 12), th = 2 * r.int(2, 5), h = 3 * r.int(1, 4), base = bb * th / 2;
    return { text: 'A pyramid has a triangular base. The triangle has base ' + bb + ' cm and height ' + th + ' cm. The pyramid is ' + h + ' cm tall.<br>Find its volume. (' + PYR + ')', kind: 'number', unit: 'cm³', answer: base * h / 3,
      steps: ['Area of the triangular base: ' + K(Q.frac(1, 2) + ' × ' + bb + ' × ' + th + ' = ' + base) + ' cm²', K(Q.frac(1, 3) + ' × ' + base + ' × ' + h), b(base * h / 3) + ' cm³'], hint: function (given) { return given === bb * th * h / 3 ? 'The base is a triangle: halve its base × height first.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function findHeight(tier, r) {
    var s = r.int(3, 9), h = r.int(2, 12), V = s * s * h / 3; if (V % 1) return findHeight(tier, r);
    return { text: 'A square-based pyramid has a base of side ' + s + ' cm and a volume of ' + V + ' cm³.<br>What is its perpendicular height? (' + PYR + ')', kind: 'number', unit: 'cm', answer: h,
      steps: ['Base area: ' + K(s + ' × ' + s + ' = ' + s * s) + ' cm²', K(Q.frac(1, 3) + ' × ' + s * s + ' × ' + I('h') + ' = ' + V) + ', so ' + K(s * s + I('h') + ' = ' + 3 * V), I('h') + ' = ' + K(3 * V + ' ÷ ' + s * s + ' = ' + b(h)) + ' cm'], hint: function () { return 'Multiply the volume by 3, then divide by the base area.'; } };
  }
  function third(tier, r) {
    var s = r.int(3, 9), h = 3 * r.int(1, 4);
    return mcq(r, 'A pyramid and a cuboid have the same square base of side ' + s + ' cm and the same height, ' + h + ' cm.<br>How many of the pyramids have the same total volume as the cuboid?', '§3', ['§2', '§4', '§6'],
      ['Cuboid: ' + K(s + ' × ' + s + ' × ' + h + ' = ' + s * s * h) + ' cm³', 'Pyramid: ' + K(Q.frac(1, 3) + ' × ' + s * s + ' × ' + h + ' = ' + s * s * h / 3) + ' cm³', K(s * s * h + ' ÷ ' + s * s * h / 3) + ' = ' + b('3') + '. A pyramid is always one third of the prism with the same base and height.'], 'Compare the formula for a pyramid with base area × height.');
  }
  function faces(tier, r) {
    var s = r.int(4, 12), l = r.int(5, 15), S = s * s + 2 * s * l;
    return { text: 'A square-based pyramid has a base of side ' + s + ' cm. Each triangular face has a slant height of ' + l + ' cm.' + pyramid(s + ' cm', '', l + ' cm') + 'What is the total surface area of the pyramid?', kind: 'number', unit: 'cm²', answer: S,
      steps: ['Base: ' + K(s + ' × ' + s + ' = ' + s * s) + ' cm²', 'Each triangular face has base ' + s + ' cm and height ' + l + ' cm: ' + K(Q.frac(1, 2) + ' × ' + s + ' × ' + l + ' = ' + s * l / 2) + ' cm². There are four: ' + K('4 × ' + s * l / 2 + ' = ' + 2 * s * l) + ' cm².', 'Total: ' + K(s * s + ' + ' + 2 * s * l + ' = ' + b(S)) + ' cm²'], hint: function (given) { return given === 2 * s * l ? 'Add the square base as well.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function slantHeight(tier, r) {
    var t = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), half = t[0], h = t[1], l = t[2], s = 2 * half;
    if (tier !== 'H') { var V = s * s * h / 3; if (V % 1) return slantHeight(tier, r);
      var dens = r.pick([2, 3, 5]);
      return { text: 'A solid square-based pyramid has a base of side ' + s + ' cm and a height of ' + h + ' cm. It is made of metal with a density of ' + dens + ' g/cm³.<br>What is the mass of the pyramid? (' + PYR + ')', kind: 'number', unit: 'g', answer: V * dens,
        steps: ['Volume: ' + K(Q.frac(1, 3) + ' × ' + s * s + ' × ' + h + ' = ' + V) + ' cm³', 'Mass = density × volume: ' + K(dens + ' × ' + V), b(V * dens) + ' g'], hint: function () { return 'Find the volume first, then multiply by the density.'; } }; }
    return { text: 'A square-based pyramid has a base of side ' + s + ' cm and a perpendicular height of ' + h + ' cm.' + pyramid(s + ' cm', h + ' cm') + 'What is the slant height of each triangular face (from the top to the midpoint of a base edge)?', kind: 'number', unit: 'cm', answer: l,
      steps: ['The height, half the base and the slant height make a right-angled triangle inside the pyramid.', 'Half the base is ' + half + ' cm: ' + K(I('l') + '² = ' + half + '² + ' + h + '² = ' + l * l), I('l') + ' = √' + l * l + ' = ' + b(l) + ' cm'], hint: function (given) { return 'Use Pythagoras with the height and half the base.'; } };
  }
  function frustum(tier, r) {
    if (tier !== 'H') { var s = r.pick([3, 6, 9]), h = r.int(2, 6), hc = r.int(2, 6), V = s * s * hc + s * s * h / 3;
      return { text: 'A model tower is a cube-like block with a square base of side ' + s + ' cm and height ' + hc + ' cm, with a square-based pyramid of height ' + h + ' cm on top.<br>What is the total volume? (' + PYR + ')', kind: 'number', unit: 'cm³', answer: V,
        steps: ['Block: ' + K(s + ' × ' + s + ' × ' + hc + ' = ' + s * s * hc) + ' cm³', 'Pyramid: ' + K(Q.frac(1, 3) + ' × ' + s * s + ' × ' + h + ' = ' + s * s * h / 3) + ' cm³', 'Total: ' + K(s * s * hc + ' + ' + s * s * h / 3 + ' = ' + b(V)) + ' cm³'], hint: function () { return 'Find the two volumes separately and add them.'; } }; }
    var S = r.pick([6, 12]), H = r.pick([9, 12, 18]), big = S * S * H / 3, small = (S / 2) * (S / 2) * (H / 2) / 3;
    if (small % 1) return frustum(tier, r);
    return { text: 'A square-based pyramid has a base of side ' + S + ' cm and a height of ' + H + ' cm. The top is cut off halfway up, parallel to the base, removing a small pyramid with base ' + S / 2 + ' cm and height ' + H / 2 + ' cm.<br>What is the volume of the part that is left (the frustum)? (' + PYR + ')', kind: 'number', unit: 'cm³', answer: big - small,
      steps: ['Whole pyramid: ' + K(Q.frac(1, 3) + ' × ' + S * S + ' × ' + H + ' = ' + big) + ' cm³', 'Small pyramid removed: ' + K(Q.frac(1, 3) + ' × ' + (S / 2) * (S / 2) + ' × ' + H / 2 + ' = ' + small) + ' cm³', K(big + ' − ' + small + ' = ' + b(big - small)) + ' cm³. The small pyramid is only one eighth of the whole, so seven eighths is left.'], hint: function (given) { return given === big / 2 ? 'Cutting halfway up does not halve the volume. Subtract the volume of the small pyramid.' : null; } };
  }
  function tent(tier, r) {
    var s = r.pick([3, 6]), h = r.pick([2, 3, 4]), n = r.int(2, 5), V = s * s * h / 3;
    return { text: 'A tent is a square-based pyramid with a base of side ' + s + ' m and a height of ' + h + ' m. Each person needs at least ' + (V / n >= 2 ? 2 : 1) + ' m³ of air space.<br>What is the greatest number of people the tent can hold? (' + PYR + ')', kind: 'number', answer: Math.floor(V / (V / n >= 2 ? 2 : 1)),
      steps: ['Volume: ' + K(Q.frac(1, 3) + ' × ' + s * s + ' × ' + h + ' = ' + V) + ' m³', K(V + ' ÷ ' + (V / n >= 2 ? 2 : 1) + ' = ' + V / (V / n >= 2 ? 2 : 1)), b(Math.floor(V / (V / n >= 2 ? 2 : 1))) + ' people' + (V / (V / n >= 2 ? 2 : 1) % 1 ? ' (round down)' : '')], hint: function () { return 'Find the volume of the tent, then divide by the space each person needs.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'One third × base area × height', gens: [squarePyramid, rectPyramid, triPyramid] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Thirds, heights and faces', gens: [findHeight, third, faces] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Pyramids in problems', gens: [slantHeight, frustum, tent] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
