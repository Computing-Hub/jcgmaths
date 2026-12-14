/* Question generators for 12.3 Maps, scale drawings and bearings. */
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
  // decimals are built from whole numbers to avoid floating-point slips: d(1234, 2) is "12.34"
  function d(n, places) { var s = (n / Math.pow(10, places)).toFixed(places); return s.indexOf('.') === -1 ? s : s.replace(/0+$/, '').replace(/\.$/, ''); }
  function num(n, places) { return Number((n / Math.pow(10, places)).toFixed(places)); }
  function sep(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }     // thin grouping for large whole numbers
  function money(p) { return '£' + (p / 100).toFixed(2); }
  function three(n) { return (n < 10 ? '00' : n < 100 ? '0' : '') + n + '°'; }
  /* ---------- fluency ---------- */
  function mapToReal(tier, r) {
    var sc = r.pick(tier === 'H' ? [25000, 50000, 20000, 250000] : [50000, 100000, 10000]), cm = r.int(2, 15), pl = tier === 'H' ? 1 : 0, cmv = tier === 'H' ? cm * 10 + 5 : cm, realCm = cmv * sc / Math.pow(10, pl);
    return { text: 'A map has a scale of 1 : ' + sep(sc) + '. Two villages are ' + d(cmv, pl) + ' cm apart on the map.<br>What is the real distance between them, in kilometres?', kind: 'number', unit: 'km', answer: realCm / 100000,
      steps: ['1 cm on the map is ' + sep(sc) + ' cm in real life.', K(d(cmv, pl) + ' × ' + sep(sc) + ' = ' + sep(realCm)) + ' cm', 'Convert to kilometres (÷ 100 for metres, ÷ 1000 for kilometres): ' + K(sep(realCm) + ' ÷ 100 000 = ' + b(realCm / 100000)) + ' km'], hint: function (given) { return Math.abs(given - realCm) < 1e-6 ? 'That is the distance in centimetres. Divide by 100 000 to get kilometres.' : null; } };
  }
  function realToMap(tier, r) {
    var sc = r.pick([50000, 25000, 100000, 20000]), cm = r.int(2, 18), km = cm * sc / 100000;
    return { text: 'A map has a scale of 1 : ' + sep(sc) + '. A road is ' + km + ' km long.<br>How long is the road on the map, in centimetres?', kind: 'number', unit: 'cm', answer: cm,
      steps: ['Write the real length in centimetres: ' + K(km + ' × 100 000 = ' + sep(km * 100000)) + ' cm', 'Divide by the scale factor: ' + K(sep(km * 100000) + ' ÷ ' + sep(sc) + ' = ' + b(cm)) + ' cm'], hint: function () { return 'Convert the kilometres to centimetres, then divide by ' + sep(sc) + '.'; } };
  }
  function scaleDrawing(tier, r) {
    var per = r.pick([2, 4, 5, 10, 20]), cm = r.int(3, 14), half = tier === 'H' && r.bool(), cmv = half ? cm * 10 + 5 : cm * 10, real = cmv * per / 10;
    return { text: 'A scale drawing uses 1 cm to represent ' + per + ' m. A wall is ' + d(cmv, 1) + ' cm long on the drawing.<br>How long is the real wall?', kind: 'number', unit: 'm', answer: real,
      steps: ['Each centimetre on the drawing stands for ' + per + ' m.', K(d(cmv, 1) + ' × ' + per + ' = ' + b(real)) + ' m'], hint: function () { return 'Multiply the drawing length by ' + per + '.'; } };
  }
  function backBearing(tier, r) {
    var a = r.int(1, 71) * 5, back = a < 180 ? a + 180 : a - 180;
    return { text: 'The bearing of B from A is ' + three(a) + '.<br>What is the bearing of A from B?', kind: 'number', unit: '°', answer: back,
      steps: ['Travelling back from B to A is the opposite direction, a half turn of 180°.', a < 180 ? 'The bearing is less than 180°, so add 180°: ' + K(a + ' + 180 = ' + back) : 'The bearing is 180° or more, so subtract 180°: ' + K(a + ' − 180 = ' + back), 'The bearing of A from B is ' + b(three(back)) + (back < 100 ? ' (written with three figures).' : '.')], hint: function (given) { return given === 360 - a ? 'A return journey is a half turn: add or subtract 180°.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function compass(tier, r) {
    var t = r.pick([['north-east', 45], ['east', 90], ['south-east', 135], ['south', 180], ['south-west', 225], ['west', 270], ['north-west', 315]]);
    return mcq(r, 'A ship sails due ' + t[0] + '.<br>What is its bearing?', '§' + three(t[1]), [three((t[1] + 90) % 360), three((t[1] + 180) % 360), three((t[1] + 270) % 360)].map(function (x) { return '§' + x; }),
      ['Bearings are measured from north, clockwise, and written with three figures.', 'Turning clockwise from north to ' + t[0] + ' is ' + t[1] + '°.', 'The bearing is ' + b(three(t[1])) + '.'], 'Start facing north and turn clockwise.');
  }
  function validBearing(tier, r) {
    var a = r.int(1, 9) * 5, right = three(a);
    return mcq(r, 'A boat sails on a course ' + a + '° clockwise from north.<br>How should this bearing be written?', '§' + right, ['§' + a + '°', '§N ' + a + '° E', '§' + (360 - a) + '°'],
      ['A bearing always has three figures.', 'An angle below 100° is filled out with zeros at the front.', 'The bearing is ' + b(right) + '.'], 'Bearings are always written with three figures.');
  }
  function scaleMeaning(tier, r) {
    var sc = r.pick([[25000, '250 m'], [50000, '500 m'], [100000, '1 km'], [200000, '2 km'], [10000, '100 m']]), wrong = { '250 m': ['25 km', '2.5 km', '25 m'], '500 m': ['50 km', '5 km', '50 m'], '1 km': ['100 km', '10 km', '100 m'], '2 km': ['200 km', '20 km', '200 m'], '100 m': ['10 km', '1 km', '10 m'] };
    return mcq(r, 'A map has a scale of 1 : ' + sep(sc[0]) + '.<br>What real distance does 1 cm on the map represent?', '§' + sc[1], wrong[sc[1]].map(function (x) { return '§' + x; }),
      ['1 cm on the map represents ' + sep(sc[0]) + ' cm.', 'Divide by 100 to get metres: ' + K(sep(sc[0]) + ' ÷ 100 = ' + sep(sc[0] / 100)) + ' m.', '1 cm represents ' + b(sc[1]) + '.'], 'Both sides of the scale are in the same unit. Convert ' + sep(sc[0]) + ' cm to a more sensible unit.');
  }
  /* ---------- problem solving ---------- */
  function findScale(tier, r) {
    var n = r.pick([20000, 25000, 40000, 50000, 100000, 200000]), cm = r.int(2, 10), km = cm * n / 100000;
    return { text: 'On a map, a distance of ' + km + ' km is shown by a line ' + cm + ' cm long.<br>The scale of the map is 1 : ' + it('n') + '. What is ' + it('n') + '?', kind: 'number', answer: n,
      steps: ['Write both lengths in centimetres: ' + km + ' km = ' + sep(km * 100000) + ' cm.', 'The scale is ' + K(cm + ' : ' + sep(km * 100000)) + '. Divide both sides by ' + cm + '.', K('1 : ' + b(sep(n)))].map(function (s, i) { return i === 2 ? '1 : ' + b(n) + ' (that is, 1 : ' + sep(n) + ')' : s; }), hint: function () { return 'Put both distances in centimetres, then simplify the ratio so the map side is 1.'; } };
  }
  function turn(tier, r) {
    var a = r.int(2, 30) * 5, t = r.int(4, 30) * 5, clockwise = r.bool(), res = ((clockwise ? a + t : a - t) % 360 + 360) % 360;
    return { text: 'A plane is flying on a bearing of ' + three(a) + '. It turns ' + t + '° ' + (clockwise ? 'clockwise' : 'anticlockwise') + '.<br>What is its new bearing?', kind: 'number', unit: '°', answer: res,
      steps: ['Bearings increase clockwise, so a clockwise turn is added and an anticlockwise turn is subtracted.', K(a + (clockwise ? ' + ' : ' − ') + t + ' = ' + f(clockwise ? a + t : a - t)) + ((clockwise ? a + t : a - t) < 0 ? '. A negative result means going past north: add 360°. ' + K(f(a - t) + ' + 360 = ' + res) : (a + t >= 360 && clockwise ? '. That is past a full turn: subtract 360°. ' + K((a + t) + ' − 360 = ' + res) : '')), 'The new bearing is ' + b(three(res)) + '.'], hint: function () { return 'Clockwise turns add to a bearing. Keep the answer between 0° and 360°.'; } };
  }
  function area(tier, r) {
    var per = r.pick([2, 5, 10]), w = r.int(2, 8), h = r.int(2, 8);
    return { text: 'On a plan with a scale of 1 cm to ' + per + ' m, a rectangular garden measures ' + w + ' cm by ' + h + ' cm.<br>What is the real area of the garden, in m²?', kind: 'number', unit: 'm²', answer: w * h * per * per,
      steps: ['Convert each length first: ' + K(w + ' × ' + per + ' = ' + w * per) + ' m and ' + K(h + ' × ' + per + ' = ' + h * per) + ' m.', 'Then find the area: ' + K(w * per + ' × ' + h * per + ' = ' + b(w * h * per * per)) + ' m²'], hint: function (given) { return given === w * h * per ? 'Both lengths must be scaled, so the area is scaled by ' + per + ' × ' + per + '.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Scales and bearings', gens: [mapToReal, realToMap, scaleDrawing, backBearing] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Read scales and directions', gens: [compass, validBearing, scaleMeaning] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Plans and journeys', gens: [findScale, turn, area] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
