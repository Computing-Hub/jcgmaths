/* Question generators for 15.2 Circumference of a circle. Calculator allowed. */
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
  var USE = ' Give your answer to 1 decimal place.';
  /* ---------- fluency ---------- */
  function fromDiameter(tier, r) {
    var dm = tier === 'H' ? r.int(11, 99) / 10 * r.pick([1, 10]) : r.int(2, 30), Cc = PI * dm;
    return { text: 'A circle has a diameter of ' + d(Math.round(dm * 10), 1) + ' cm.<br>Find its circumference.' + USE, kind: 'number', unit: 'cm', calc: true, tol: tol(Cc), answer: r1(Cc),
      steps: ['Circumference = π × diameter.', K('π × ' + d(Math.round(dm * 10), 1) + ' = ' + Cc.toFixed(3) + '…'), b(r1(Cc)) + ' cm to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(2 * Cc)) < 0.2 ? 'The length given is already the diameter. Do not double it.' : null; } };
  }
  function fromRadius(tier, r) {
    var rad = tier === 'H' ? r.int(11, 99) / 10 : r.int(2, 20), Cc = 2 * PI * rad;
    return { text: 'A circle has a radius of ' + d(Math.round(rad * 10), 1) + ' cm.<br>Find its circumference.' + USE, kind: 'number', unit: 'cm', calc: true, tol: tol(Cc), answer: r1(Cc),
      steps: ['The diameter is twice the radius: ' + K('2 × ' + d(Math.round(rad * 10), 1) + ' = ' + d(Math.round(rad * 20), 1)) + ' cm', K('π × ' + d(Math.round(rad * 20), 1) + ' = ' + Cc.toFixed(3) + '…'), b(r1(Cc)) + ' cm to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(Cc / 2)) < 0.2 ? 'You have used the radius as if it were the diameter. Double it first.' : null; } };
  }
  function inTermsOfPi(tier, r) {
    var rad = r.int(2, 15), useR = r.bool();
    return { text: 'A circle has a ' + (useR ? 'radius of ' + rad : 'diameter of ' + 2 * rad) + ' cm. Its circumference is ' + I('k') + 'π cm.<br>What is the value of ' + I('k') + '?', kind: 'number', answer: 2 * rad,
      steps: [useR ? 'Diameter = ' + K('2 × ' + rad + ' = ' + 2 * rad) + ' cm' : 'The diameter is ' + 2 * rad + ' cm.', 'Circumference = π × ' + 2 * rad + ' = ' + 2 * rad + 'π cm. Leaving π in the answer keeps it exact.', I('k') + ' = ' + b(2 * rad)], hint: function (given) { return given === rad ? 'The circumference is π times the diameter, not the radius.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function findDiameter(tier, r) {
    var dm = r.int(3, 40), Cc = r1(PI * dm);
    return { text: 'A circle has a circumference of ' + Cc + ' cm.<br>Find its diameter, to the nearest centimetre.', kind: 'number', unit: 'cm', calc: true, answer: dm,
      steps: ['Circumference = π × diameter, so diameter = circumference ÷ π.', K(Cc + ' ÷ π = ' + (Cc / PI).toFixed(3) + '…'), b(dm) + ' cm to the nearest centimetre'], hint: function (given) { return Math.abs(given - Math.round(Cc * PI)) < 0.6 ? 'Divide by π to go from the circumference back to the diameter.' : null; } };
  }
  function estimate(tier, r) {
    var dm = r.int(4, 30);
    return mcq(r, 'Without a calculator, which is the best estimate of the circumference of a circle with diameter ' + dm + ' cm?', '§' + 3 * dm + ' cm', ['§' + 2 * dm + ' cm', '§' + 6 * dm + ' cm', '§' + dm * dm + ' cm'],
      ['π is a little more than 3.', 'So the circumference is a little more than 3 diameters: ' + K('3 × ' + dm + ' = ' + 3 * dm), 'The best estimate is ' + b(3 * dm + ' cm') + '. (The exact value is ' + r1(PI * dm) + ' cm.)'], 'The circumference is just over three times the diameter.');
  }
  function doubleIt(tier, r) {
    var k = r.pick([2, 3, 10]);
    return mcq(r, 'The diameter of a circle is multiplied by ' + k + '.<br>What happens to its circumference?', '§It is multiplied by ' + k, ['§It is multiplied by ' + k * k, '§It increases by ' + k, '§It is multiplied by ' + k + 'π'],
      ['Circumference = π × diameter.', 'If the diameter is ' + k + ' times as big, π × diameter is also ' + k + ' times as big.', b('It is multiplied by ' + k) + '. The circumference is directly proportional to the diameter.'], 'Try it with a diameter of 1 and then ' + k + '.');
  }
  /* ---------- problem solving ---------- */
  function semicircle(tier, r) {
    var dm = r.int(4, 30), P = PI * dm / 2 + dm;
    return { text: 'A semicircle has a diameter of ' + dm + ' cm.' + fig(200, 110, '<path d="M30 90A70 70 0 0 1 170 90Z" style="' + ST + '"/>' + tx(100, 106, dm + ' cm')) + 'Find its perimeter.' + USE, kind: 'number', unit: 'cm', calc: true, tol: tol(P), answer: r1(P),
      steps: ['The curved edge is half a circumference: ' + K('π × ' + dm + ' ÷ 2 = ' + (PI * dm / 2).toFixed(3) + '…'), 'The perimeter also includes the straight edge, ' + dm + ' cm.', K((PI * dm / 2).toFixed(3) + ' + ' + dm + ' = ' + b(r1(P))) + ' cm to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(PI * dm / 2)) < 0.2 ? 'That is only the curved part. Add the straight edge.' : null; } };
  }
  function wheel(tier, r) {
    var dm = r.pick([50, 60, 65, 70]), turns = r.int(2, 9) * 100, dist = PI * dm * turns / 100;
    return { text: 'A bicycle wheel has a diameter of ' + dm + ' cm.<br>How far does the bicycle travel when the wheel turns ' + turns + ' times? Give your answer in metres, to the nearest metre.', kind: 'number', unit: 'm', calc: true, tol: 1.2, answer: Math.round(dist),
      steps: ['One turn moves the bicycle forward by one circumference: ' + K('π × ' + dm + ' = ' + (PI * dm).toFixed(2)) + ' cm', turns + ' turns: ' + K((PI * dm).toFixed(2) + ' × ' + turns + ' = ' + (PI * dm * turns).toFixed(0)) + ' cm', 'Convert to metres (÷ 100): ' + b(Math.round(dist)) + ' m'], hint: function () { return 'Each turn covers one circumference. Remember to change centimetres to metres.'; } };
  }
  function quarter(tier, r) {
    if (tier !== 'H') { var rad = r.int(2, 12), Cc = 2 * PI * rad + 0; var around = r.int(2, 6);
      return { text: 'A circular pond has a radius of ' + rad + ' m. ' + r.pick(Q.NAMES) + ' walks round the edge ' + around + ' times.<br>How far does she walk?' + USE, kind: 'number', unit: 'm', calc: true, tol: tol(Cc * around), answer: r1(Cc * around),
        steps: ['Diameter: ' + K('2 × ' + rad + ' = ' + 2 * rad) + ' m. Circumference: ' + K('π × ' + 2 * rad + ' = ' + Cc.toFixed(3) + '…'), K(Cc.toFixed(3) + ' × ' + around + ' = ' + b(r1(Cc * around))) + ' m to 1 decimal place'], hint: function () { return 'Find the circumference, then multiply by ' + around + '.'; } }; }
    var rd = r.int(3, 20), P = PI * rd / 2 + 2 * rd;
    return { text: 'A quarter circle has a radius of ' + rd + ' cm.' + fig(160, 130, '<path d="M30 110V20A90 90 0 0 1 120 110Z" style="' + ST + '"/>' + tx(75, 126, rd + ' cm')) + 'Find its perimeter.' + USE, kind: 'number', unit: 'cm', calc: true, tol: tol(P), answer: r1(P),
      steps: ['A full circle of radius ' + rd + ' cm has circumference ' + K('2 × π × ' + rd + ' = ' + (2 * PI * rd).toFixed(3) + '…'), 'The curved edge is a quarter of that: ' + K((2 * PI * rd).toFixed(3) + ' ÷ 4 = ' + (PI * rd / 2).toFixed(3) + '…'), 'Add the two straight edges, each ' + rd + ' cm: ' + K((PI * rd / 2).toFixed(3) + ' + ' + 2 * rd + ' = ' + b(r1(P))) + ' cm'], hint: function (given) { return Math.abs(given - r1(PI * rd / 2)) < 0.2 ? 'Add the two straight edges as well.' : null; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Use C = πd', gens: [fromDiameter, fromRadius, inTermsOfPi] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Estimate and work backwards', gens: [findDiameter, estimate, doubleIt] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Parts of circles and wheels', gens: [semicircle, wheel, quarter] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
