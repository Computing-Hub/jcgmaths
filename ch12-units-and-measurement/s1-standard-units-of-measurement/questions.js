/* Question generators for 12.1 Standard units of measurement. */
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
  // [small unit, big unit, how many small in one big, quantity]
  var PAIRS = [['mm', 'cm', 10, 'length'], ['cm', 'm', 100, 'length'], ['m', 'km', 1000, 'length'], ['g', 'kg', 1000, 'mass'], ['ml', 'litres', 1000, 'capacity'], ['kg', 'tonnes', 1000, 'mass']];
  /* ---------- fluency ---------- */
  function toSmaller(tier, r) {
    var p = r.pick(PAIRS), v = tier === 'H' ? r.int(11, 999) : r.int(2, 99), pl = tier === 'H' ? r.int(1, 2) : r.int(0, 1), ans = v * p[2] / Math.pow(10, pl);
    return { text: 'Convert ' + d(v, pl) + ' ' + p[1] + ' to ' + p[0] + '.', kind: 'number', unit: p[0], answer: num(v * p[2], pl),
      steps: ['1 ' + (p[1] === 'litres' ? 'litre' : p[1] === 'tonnes' ? 'tonne' : p[1]) + ' = ' + p[2] + ' ' + p[0] + '.', 'Changing to a smaller unit means more of them, so multiply: ' + K(d(v, pl) + ' × ' + p[2]), b(d(v * p[2], pl)) + ' ' + p[0]], hint: function (given) { return Math.abs(given * p[2] * p[2] - ans) < 1e-9 ? 'The smaller unit needs a bigger number. Multiply by ' + p[2] + '.' : null; } };
  }
  function toBigger(tier, r) {
    var p = r.pick(PAIRS), v = tier === 'H' ? r.int(11, 9999) : r.int(2, 99) * (p[2] === 10 ? 1 : 10), places = Math.round(Math.log(p[2]) / Math.LN10);
    return { text: 'Convert ' + sep(v) + ' ' + p[0] + ' to ' + p[1] + '.', kind: 'number', unit: p[1], answer: num(v, places),
      steps: ['1 ' + (p[1] === 'litres' ? 'litre' : p[1] === 'tonnes' ? 'tonne' : p[1]) + ' = ' + p[2] + ' ' + p[0] + '.', 'Changing to a bigger unit means fewer of them, so divide: ' + K(v + ' ÷ ' + p[2]), b(d(v, places)) + ' ' + p[1]], hint: function (given) { return Math.abs(given - v * p[2]) < 1e-9 ? 'The bigger unit needs a smaller number. Divide by ' + p[2] + '.' : null; } };
  }
  function time(tier, r) {
    var h = r.int(1, tier === 'H' ? 9 : 4), mins = r.pick([10, 15, 20, 25, 30, 40, 45, 50]), toMin = r.bool();
    return toMin ? { text: 'How many minutes are there in ' + h + ' hour' + (h > 1 ? 's ' : ' ') + mins + ' minutes?', kind: 'number', unit: 'minutes', answer: h * 60 + mins,
        steps: ['1 hour = 60 minutes, so ' + h + ' hour' + (h > 1 ? 's' : '') + ' = ' + K(h + ' × 60 = ' + h * 60) + ' minutes.', K(h * 60 + ' + ' + mins + ' = ' + b(h * 60 + mins)) + ' minutes'], hint: function (given) { return given === h * 100 + mins ? 'There are 60 minutes in an hour, not 100.' : null; } }
      : { text: 'A film lasts ' + (h * 60 + mins) + ' minutes. It is ' + h + ' hour' + (h > 1 ? 's' : '') + ' and how many minutes long?', kind: 'number', unit: 'minutes', answer: mins,
        steps: [h + ' hour' + (h > 1 ? 's' : '') + ' = ' + K(h + ' × 60 = ' + h * 60) + ' minutes.', K((h * 60 + mins) + ' − ' + h * 60 + ' = ' + b(mins)) + ' minutes left over.'], hint: function () { return 'Take off ' + h * 60 + ' minutes for the ' + h + ' full hour' + (h > 1 ? 's' : '') + '.'; } };
  }
  /* ---------- reasoning ---------- */
  function sensible(tier, r) {
    var items = [['the mass of an apple', 'grams', ['kilograms', 'tonnes', 'millilitres']], ['the length of a pencil', 'centimetres', ['kilometres', 'metres', 'grams']], ['the distance from Jersey to London', 'kilometres', ['centimetres', 'metres', 'litres']], ['the amount of water in a teaspoon', 'millilitres', ['litres', 'grams', 'centimetres']], ['the mass of a car', 'tonnes', ['grams', 'millilitres', 'metres']], ['the height of a door', 'metres', ['kilometres', 'millimetres', 'kilograms']], ['the thickness of a coin', 'millimetres', ['metres', 'kilometres', 'grams']], ['the capacity of a bath', 'litres', ['millilitres', 'kilograms', 'metres']]];
    var t = r.pick(items);
    return mcq(r, 'Which unit is the most sensible for measuring ' + t[0] + '?', '§' + t[1].charAt(0).toUpperCase() + t[1].slice(1), t[2].map(function (u) { return '§' + u.charAt(0).toUpperCase() + u.slice(1); }),
      ['First decide what is being measured: a length, a mass or a capacity.', 'Then choose a unit of a suitable size, so that the number is neither huge nor tiny.', b(t[1].charAt(0).toUpperCase() + t[1].slice(1)) + '.'], 'Is it a length, a mass or a capacity? Then think about size.');
  }
  function compareUnits(tier, r) {
    var p = r.pick(PAIRS.slice(0, 5)), big = r.int(2, 9), pl = 1, bigV = big * 10 + r.int(1, 9), smallV = Math.round(bigV * p[2] / 10) + r.pick([-1, 1]) * r.int(1, 4) * (p[2] / 10 >= 10 ? 10 : 1);
    var bigMore = bigV * p[2] / 10 > smallV, A = d(bigV, pl) + ' ' + p[1], Bv = sep(smallV) + ' ' + p[0];
    return mcq(r, 'Which is the greater ' + p[3] + ', ' + A + ' or ' + Bv + '?', '§' + (bigMore ? A : Bv), ['§' + (bigMore ? Bv : A), '§They are equal'],
      ['Put both in the same unit. ' + A + ' = ' + K(d(bigV, pl) + ' × ' + p[2] + ' = ' + sep(bigV * p[2] / 10)) + ' ' + p[0] + '.', 'Compare ' + sep(bigV * p[2] / 10) + ' ' + p[0] + ' with ' + sep(smallV) + ' ' + p[0] + '.', b(bigMore ? A : Bv) + ' is greater.'], 'Convert both to the same unit before comparing.');
  }
  function areaUnits(tier, r) {
    if (tier !== 'H') return compareUnits(tier, r);
    var v = r.int(2, 30), pl = r.int(0, 1), cube = r.bool();
    return cube ? { text: 'Convert ' + d(v, pl) + ' m³ to cm³.', kind: 'number', unit: 'cm³', answer: num(v * 1000000, pl),
        steps: ['1 m = 100 cm, so a cube 1 m by 1 m by 1 m is 100 cm by 100 cm by 100 cm.', '1 m³ = ' + K('100 × 100 × 100 = 1 000 000') + ' cm³', K(d(v, pl) + ' × 1 000 000 = ' + sep(v * 1000000 / Math.pow(10, pl))) + ' cm³', 'Typed without spaces: ' + b(v * 1000000 / Math.pow(10, pl)) + ' cm³'], hint: function () { return 'The conversion factor for volume is 100 × 100 × 100, not 100.'; } }
      : { text: 'Convert ' + d(v, pl) + ' m² to cm².', kind: 'number', unit: 'cm²', answer: num(v * 10000, pl),
        steps: ['1 m = 100 cm, so a square 1 m by 1 m is 100 cm by 100 cm.', '1 m² = ' + K('100 × 100 = 10 000') + ' cm²', K(d(v, pl) + ' × 10 000 = ' + sep(v * 10000 / Math.pow(10, pl))) + ' cm²', 'Typed without spaces: ' + b(v * 10000 / Math.pow(10, pl)) + ' cm²'], hint: function (given) { return Math.abs(given - v * 100 / Math.pow(10, pl)) < 1e-9 ? 'For area the conversion factor is 100 × 100, not 100.' : null; } };
  }
  /* ---------- problem solving ---------- */
  function journey(tier, r) {
    var sh = r.int(7, 15), sm = r.pick([5, 10, 15, 20, 35, 40, 45, 50, 55]), dur = r.int(35, tier === 'H' ? 290 : 150), end = sh * 60 + sm + dur, eh = Math.floor(end / 60), em = end % 60;
    function clock(h, m2) { return (h < 10 ? '0' : '') + h + ':' + (m2 < 10 ? '0' : '') + m2; }
    return { text: 'A ferry leaves at ' + clock(sh, sm) + ' and arrives at ' + clock(eh, em) + '.<br>How long is the journey, in minutes?', kind: 'number', unit: 'minutes', answer: dur,
      steps: ['Count on to the next whole hour: ' + clock(sh, sm) + ' to ' + clock(sh + 1, 0) + ' is ' + (60 - sm) + ' minutes.', 'Then ' + clock(sh + 1, 0) + ' to ' + clock(eh, em) + ' is ' + (eh - sh - 1 > 0 ? (eh - sh - 1) + ' hour' + (eh - sh - 1 > 1 ? 's ' : ' ') : '') + em + ' minutes, which is ' + ((eh - sh - 1) * 60 + em) + ' minutes.', K((60 - sm) + ' + ' + ((eh - sh - 1) * 60 + em) + ' = ' + b(dur)) + ' minutes'], hint: function () { return 'Count on to the next hour first. Remember there are 60 minutes in an hour.'; } };
  }
  function glasses(tier, r) {
    var each = r.pick([125, 150, 200, 250, 300]), n = r.int(4, 14), total = each * n;
    if (total % 100 !== 0 && tier !== 'H') return glasses(tier, r);
    return { text: 'A jug holds ' + d(total, 3) + ' litres of juice.<br>How many ' + each + ' ml glasses can be filled from it?', kind: 'number', answer: n,
      steps: ['Use the same unit for both: ' + d(total, 3) + ' litres = ' + K(d(total, 3) + ' × 1000 = ' + total) + ' ml.', K(total + ' ÷ ' + each + ' = ' + b(n)) + ' glasses'], hint: function () { return 'Convert the litres to millilitres first.'; } };
  }
  function fence(tier, r) {
    var len = r.pick([45, 60, 75, 80, 120, 150]), n = r.int(6, tier === 'H' ? 40 : 15), gap = tier === 'H' ? r.pick([0, 5]) : 0, total = n * len + (n - 1) * gap;
    return gap ? { text: n + ' fence panels, each ' + len + ' cm wide, are fitted in a row with a ' + gap + ' cm post between each pair of panels.<br>How long is the row, in metres?', kind: 'number', unit: 'm', answer: num(total, 2),
        steps: ['Panels: ' + K(n + ' × ' + len + ' = ' + n * len) + ' cm.', n + ' panels have ' + (n - 1) + ' posts between them: ' + K((n - 1) + ' × ' + gap + ' = ' + (n - 1) * gap) + ' cm.', 'Total: ' + K(n * len + ' + ' + (n - 1) * gap + ' = ' + total) + ' cm = ' + b(d(total, 2)) + ' m'], hint: function (given) { return Math.abs(given - (n * len + n * gap) / 100) < 1e-9 ? 'There is one fewer post than there are panels.' : null; } }
      : { text: n + ' fence panels, each ' + len + ' cm wide, are fitted side by side.<br>How long is the row, in metres?', kind: 'number', unit: 'm', answer: num(total, 2),
        steps: [K(n + ' × ' + len + ' = ' + total) + ' cm', 'Convert to metres: ' + K(total + ' ÷ 100 = ' + b(d(total, 2))) + ' m'], hint: function (given) { return given === total ? 'That is the length in centimetres. Convert it to metres.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Convert between units', gens: [toSmaller, toBigger, time] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Choose and compare units', gens: [sensible, compareUnits, areaUnits] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Units in context', gens: [journey, glasses, fence] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
