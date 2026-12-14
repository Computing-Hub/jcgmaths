/* Question generators for 16.1 Area of polygons. */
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
  /* ---------- fluency ---------- */
  function rectArea(tier, r) {
    var pl = tier === 'H' ? 1 : 0, l = r.int(5, 15) * (pl ? 10 : 1) + (pl ? 5 : 0), w = r.int(2, 9) * (pl ? 10 : 1);
    return { text: 'Find the area of this rectangle.' + rect(d(l, pl) + ' cm', d(w, pl) + ' cm'), kind: 'number', unit: 'cm²', answer: num(l * w, 2 * pl),
      steps: ['Area of a rectangle = length × width.', K(d(l, pl) + ' × ' + d(w, pl) + ' = ' + b(d(l * w, 2 * pl))) + ' cm²'], hint: function (given) { return Math.abs(given - 2 * (l + w) / Math.pow(10, pl)) < 1e-9 ? 'That is the perimeter. For area, multiply the length by the width.' : null; } };
  }
  function triArea(tier, r) {
    var bb = r.int(4, 20), h = r.int(3, 14); if (bb * h % 2 && tier !== 'H') h += 1;
    return { text: 'Find the area of this triangle.' + triangle(bb + ' cm', h + ' cm'), kind: 'number', unit: 'cm²', answer: bb * h / 2,
      steps: ['Area of a triangle = ' + Q.frac(1, 2) + ' × base × perpendicular height.', K(bb + ' × ' + h + ' = ' + bb * h), 'Halve: ' + b(bb * h / 2) + ' cm²'], hint: function (given) { return given === bb * h ? 'A triangle is half of the rectangle around it. Remember to halve.' : null; } };
  }
  function paraArea(tier, r) {
    var bb = r.int(5, 18), h = r.int(3, 12), slant = h + r.int(1, 4);
    return { text: 'Find the area of this parallelogram.' + parallelogram(bb + ' cm', h + ' cm', slant + ' cm'), kind: 'number', unit: 'cm²', answer: bb * h,
      steps: ['Area of a parallelogram = base × perpendicular height.', 'The perpendicular height is the dashed line, ' + h + ' cm. The slanting side, ' + slant + ' cm, is not needed.', K(bb + ' × ' + h + ' = ' + b(bb * h)) + ' cm²'], hint: function (given) { return given === bb * slant ? 'Use the perpendicular height (the dashed line), not the slanting side.' : null; } };
  }
  function trapArea(tier, r) {
    var a = r.int(3, 10), c = a + r.int(2, 9), h = r.int(2, 10); if ((a + c) * h % 2) h += 1;
    return { text: 'Find the area of this trapezium.' + trapezium(a + ' cm', c + ' cm', h + ' cm'), kind: 'number', unit: 'cm²', answer: (a + c) * h / 2,
      steps: ['Area of a trapezium = ' + Q.frac(1, 2) + ' × (sum of the parallel sides) × height.', 'Parallel sides: ' + K(a + ' + ' + c + ' = ' + (a + c)) + '. Multiply by the height: ' + K((a + c) + ' × ' + h + ' = ' + (a + c) * h), 'Halve: ' + b((a + c) * h / 2) + ' cm²'], hint: function (given) { return given === (a + c) * h ? 'Remember to halve.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function findHeight(tier, r) {
    var bb = r.int(4, 16), h = r.int(3, 12), tri = r.bool(), area = tri ? bb * h / 2 : bb * h;
    if (tri && bb * h % 2) return findHeight(tier, r);
    return { text: 'A ' + (tri ? 'triangle' : 'parallelogram') + ' has an area of ' + area + ' cm² and a base of ' + bb + ' cm.<br>What is its perpendicular height?', kind: 'number', unit: 'cm', answer: h,
      steps: tri ? ['Area = ' + Q.frac(1, 2) + ' × base × height, so base × height is double the area: ' + K('2 × ' + area + ' = ' + 2 * area), K(2 * area + ' ÷ ' + bb + ' = ' + b(h)) + ' cm'] : ['Area = base × height, so height = area ÷ base.', K(area + ' ÷ ' + bb + ' = ' + b(h)) + ' cm'], hint: function (given) { return tri && given === h / 2 ? 'For a triangle, double the area before dividing by the base.' : null; } };
  }
  function whichHeight(tier, r) {
    var bb = r.int(6, 14), h = r.int(4, 9), slant = h + r.int(1, 3);
    return mcq(r, 'Which calculation gives the area of this parallelogram?' + parallelogram(bb + ' cm', h + ' cm', slant + ' cm'), '§' + bb + ' × ' + h, ['§' + bb + ' × ' + slant, '§' + Q.frac(1, 2) + ' × ' + bb + ' × ' + h, '§2 × (' + bb + ' + ' + slant + ')'],
      ['Cut the triangle off one end of a parallelogram and move it to the other end: it becomes a rectangle with the same base and the same perpendicular height.', 'So the area is base × perpendicular height. The slanting side measures the edge, not how tall the shape is.', b(K(bb + ' × ' + h)) + ', which is ' + bb * h + ' cm².'], 'The height must be measured at right angles to the base.');
  }
  function sameArea(tier, r) {
    var bb = r.pick([6, 8, 10, 12]), h = r.pick([4, 6, 8]);
    return mcq(r, 'A triangle and a rectangle both have a base of ' + bb + ' cm and a height of ' + h + ' cm.<br>How do their areas compare?', '§The triangle has half the area of the rectangle', ['§They have the same area', '§The triangle has twice the area of the rectangle', '§The triangle has a quarter of the area'],
      ['Rectangle: ' + K(bb + ' × ' + h + ' = ' + bb * h) + ' cm².', 'Triangle: ' + K(Q.frac(1, 2) + ' × ' + bb + ' × ' + h + ' = ' + bb * h / 2) + ' cm².', b('The triangle has half the area of the rectangle') + '. Two copies of the triangle fit together to fill the rectangle.'], 'Work out both areas.');
  }
  /* ---------- problem solving ---------- */
  function carpet(tier, r) {
    var l = r.int(3, 8), w = r.int(2, 6), half = tier === 'H', lv = half ? l * 2 + 1 : l * 2, price = r.int(8, 25), area = lv * w / 2, cost = area * price;
    return { text: 'A rectangular room is ' + d(lv * 5, 1) + ' m long and ' + w + ' m wide. Carpet costs £' + price + ' per square metre.<br>How much does it cost to carpet the room?', kind: 'number', prefix: '£', answer: cost,
      steps: ['Area of the floor: ' + K(d(lv * 5, 1) + ' × ' + w + ' = ' + area) + ' m²', 'Cost: ' + K(area + ' × ' + price + ' = ' + b(cost)) + ' pounds'], hint: function (given) { return Math.abs(given - area) < 1e-9 ? 'That is the area. Multiply by the price per square metre.' : null; } };
  }
  function tiles(tier, r) {
    var t = r.pick([20, 25, 50]), l = r.int(2, 6), w = r.int(1, 4), n = (l * 100 / t) * (w * 100 / t);
    return { text: 'A wall ' + l + ' m long and ' + w + ' m high is covered with square tiles of side ' + t + ' cm.<br>How many tiles are needed?', kind: 'number', answer: n,
      steps: ['Work in centimetres: the wall is ' + l * 100 + ' cm by ' + w * 100 + ' cm.', 'Tiles along the length: ' + K(l * 100 + ' ÷ ' + t + ' = ' + l * 100 / t) + '. Tiles up the height: ' + K(w * 100 + ' ÷ ' + t + ' = ' + w * 100 / t) + '.', K(l * 100 / t + ' × ' + w * 100 / t + ' = ' + b(n)) + ' tiles'], hint: function () { return 'Change the metres to centimetres, then find how many tiles fit each way.'; } };
  }
  function algebraTri(tier, r) {
    var x = r.int(3, 10), k = r.int(2, 6), area = x * k * (tier === 'H' ? x : 1) / 2;
    if (tier !== 'H') { if (x * k % 2) return algebraTri(tier, r);
      return { text: 'A triangle has a base of ' + I('x') + ' cm, a height of ' + k + ' cm and an area of ' + area + ' cm².<br>Find the value of ' + I('x') + '.', kind: 'number', answer: x,
        steps: [K(Q.frac(1, 2) + ' × ' + I('x') + ' × ' + k + ' = ' + area), 'Double both sides: ' + K(k + I('x') + ' = ' + 2 * area), I('x') + ' = ' + b(x)], hint: function () { return 'Write the area formula with x in it and solve the equation.'; } }; }
    if (x * x * k % 2) return algebraTri(tier, r);
    return { text: 'A triangle has a base of ' + I('x') + ' cm and a height of ' + k + I('x') + ' cm. Its area is ' + area + ' cm².<br>Find the value of ' + I('x') + '.', kind: 'number', answer: x,
      steps: [K(Q.frac(1, 2) + ' × ' + I('x') + ' × ' + k + I('x') + ' = ' + area) + ', so ' + K(Q.frac(k, 2) + I('x') + '² = ' + area), K(I('x') + '² = ' + area + ' × 2 ÷ ' + k + ' = ' + x * x), I('x') + ' = ' + b(x) + ' (a length is positive)'], hint: function () { return 'The formula gives an equation in x². Find x², then take the square root.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Rectangle, triangle, parallelogram, trapezium', gens: [rectArea, triArea, paraArea, trapArea] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Which height? Which formula?', gens: [findHeight, whichHeight, sameArea] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Areas in context', gens: [carpet, tiles, algebraTri] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
