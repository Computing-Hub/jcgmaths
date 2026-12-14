/* Question generators for 15.3 Problems involving perimeter and circumference. Calculator allowed. */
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
  function track(L, dm) { return fig(240, 110, '<path d="M70 20H170A35 35 0 0 1 170 90H70A35 35 0 0 1 70 20Z" style="' + ST + '"/>' + tx(120, 14, L) + '<line x1="70" y1="20" x2="70" y2="90" style="stroke:#1d2733;stroke-dasharray:4 3"/>' + tx(96, 60, dm)); }
  /* ---------- fluency ---------- */
  function stadium(tier, r) {
    var L = r.int(4, 12) * 10, dm = r.int(2, 6) * 10, P = 2 * L + PI * dm;
    return { text: 'A running track has two straight sides of ' + L + ' m joined by two semicircular ends of diameter ' + dm + ' m.' + track(L + ' m', dm + ' m') + 'How long is one lap of the track?' + USE, kind: 'number', unit: 'm', calc: true, tol: tol(P), answer: r1(P),
      steps: ['The two semicircular ends together make one whole circle of diameter ' + dm + ' m: ' + K('π × ' + dm + ' = ' + (PI * dm).toFixed(3) + '…'), 'The two straights: ' + K('2 × ' + L + ' = ' + 2 * L) + ' m', K((PI * dm).toFixed(3) + ' + ' + 2 * L + ' = ' + b(r1(P))) + ' m to 1 decimal place'], hint: function (given) { return Math.abs(given - r1(2 * L + 2 * dm)) < 0.2 ? 'The ends are curved. Together they make a full circle of diameter ' + dm + ' m.' : null; } };
  }
  function turns(tier, r) {
    var dm = r.pick([40, 50, 60, 70, 80]), n = r.int(5, 60) * 10, dist = Math.round(PI * dm * n / 100), ratio = dist * 100 / (PI * dm);
    if (Math.abs(ratio - Math.round(ratio)) < 0.35) return turns(tier, r);      // keep clear of a whole number so rounded values of π agree
    return { text: 'A wheel has a diameter of ' + dm + ' cm. It rolls ' + dist + ' m along a path.<br>How many complete turns does it make?', kind: 'number', calc: true, answer: Math.floor(dist * 100 / (PI * dm)),
      steps: ['One turn covers one circumference: ' + K('π × ' + dm + ' = ' + (PI * dm).toFixed(2)) + ' cm', 'Use the same units: ' + dist + ' m = ' + dist * 100 + ' cm. ' + K(dist * 100 + ' ÷ ' + (PI * dm).toFixed(2) + ' = ' + (dist * 100 / (PI * dm)).toFixed(2)), 'The number of complete turns is ' + b(Math.floor(dist * 100 / (PI * dm))) + ' (round down: the last turn is not finished).'], hint: function (given) { return given === Math.ceil(dist * 100 / (PI * dm)) && given !== Math.floor(dist * 100 / (PI * dm)) ? 'Only count turns that are finished. Round down.' : 'Divide the distance by the circumference, with both in centimetres.'; } };
  }
  function window1(tier, r) {
    var w = r.int(4, 12) * 10, h = r.int(5, 15) * 10, P = w + 2 * h + PI * w / 2;
    return { text: 'A window is a rectangle ' + w + ' cm wide and ' + h + ' cm high with a semicircle on top.' + fig(160, 170, '<path d="M40 150V70A40 40 0 0 1 120 70V150Z" style="' + ST + '"/>' + tx(80, 165, w + ' cm') + tx(140, 114, h + ' cm') + '<line x1="40" y1="70" x2="120" y2="70" style="stroke:#1d2733;stroke-dasharray:4 3"/>') + 'Find the perimeter of the window.' + USE, kind: 'number', unit: 'cm', calc: true, tol: tol(P), answer: r1(P),
      steps: ['The outside edge is the bottom, the two upright sides and the curve. The dashed line is inside the shape, so it is not part of the perimeter.', 'Curve: half the circumference of a circle of diameter ' + w + ' cm: ' + K('π × ' + w + ' ÷ 2 = ' + (PI * w / 2).toFixed(3) + '…'), K(w + ' + ' + h + ' + ' + h + ' + ' + (PI * w / 2).toFixed(3) + ' = ' + b(r1(P))) + ' cm'], hint: function (given) { return Math.abs(given - r1(P + w)) < 0.2 ? 'The dashed line across the top of the rectangle is inside the window, not on its edge.' : null; } };
  }
  /* ---------- reasoning ---------- */
  function exactForm(tier, r) {
    var L = r.int(2, 9) * 10, dm = r.int(2, 9) * 2;
    return mcq(r, 'A shape has two straight sides of ' + L + ' cm joined by two semicircular ends of diameter ' + dm + ' cm.' + track(L + ' cm', dm + ' cm') + 'Which expression gives its exact perimeter in centimetres?', '§' + 2 * L + ' + ' + dm + 'π', ['§' + 2 * L + ' + ' + 2 * dm + 'π', '§' + L + ' + ' + dm + 'π', '§' + (2 * L + dm) + 'π'],
      ['The two straights: ' + K('2 × ' + L + ' = ' + 2 * L), 'The two semicircles make one full circle of diameter ' + dm + ': circumference ' + dm + 'π.', b(2 * L + ' + ' + dm + 'π') + '. The number and the multiple of π are different kinds of term, so they cannot be combined.'], 'Find the straight part and the curved part separately.');
  }
  function sameString(tier, r) {
    var side = r.int(3, 12), P = 4 * side, dm = P / PI;
    return { text: 'A piece of wire is bent into a square with sides of ' + side + ' cm. The same wire is then bent into a circle.<br>What is the diameter of the circle?' + USE, kind: 'number', unit: 'cm', calc: true, tol: tol(dm), answer: r1(dm),
      steps: ['The length of the wire is the perimeter of the square: ' + K('4 × ' + side + ' = ' + P) + ' cm', 'That length becomes the circumference of the circle. Diameter = circumference ÷ π: ' + K(P + ' ÷ π = ' + dm.toFixed(3) + '…'), b(r1(dm)) + ' cm to 1 decimal place'], hint: function () { return 'The wire does not change length: the square’s perimeter equals the circle’s circumference.'; } };
  }
  function innerOuter(tier, r) {
    var w = r.pick([1, 2, 5, 10]);
    return mcq(r, 'A circular running track has an inner edge and an outer edge. The outer circle has a radius ' + w + ' m greater than the inner circle.<br>How much longer is the outer edge than the inner edge?', '§' + 2 * w + 'π m, whatever the size of the track', ['§' + w + 'π m, whatever the size of the track', '§' + w + ' m', '§It depends on the radius of the track'],
      ['Inner edge: ' + K('2π' + I('r')) + '. Outer edge: ' + K('2π(' + I('r') + ' + ' + w + ') = 2π' + I('r') + ' + ' + 2 * w + 'π') + '.', 'Subtract: the ' + K('2π' + I('r')) + ' terms cancel, leaving ' + 2 * w + 'π.', b(2 * w + 'π m') + ', about ' + r1(2 * w * PI) + ' m. The radius of the track does not matter.'], 'Write both circumferences using r for the inner radius, then subtract.');
  }
  /* ---------- problem solving ---------- */
  function edging(tier, r) {
    var dm = r.int(2, 9), price = r.int(3, 9) + r.pick([0.25, 0.5, 0.75]), Cc = PI * dm, cost = Cc * price;
    return { text: 'A circular flower bed has a diameter of ' + dm + ' m. Edging costs £' + price.toFixed(2) + ' per metre.<br>How much does it cost to edge the whole flower bed? Give your answer to the nearest pound.', kind: 'number', prefix: '£', calc: true, tol: 0.6, answer: Math.round(cost),
      steps: ['Circumference: ' + K('π × ' + dm + ' = ' + Cc.toFixed(3) + '…') + ' m', 'Cost: ' + K(Cc.toFixed(3) + ' × ' + price.toFixed(2) + ' = ' + cost.toFixed(2)), 'To the nearest pound: ' + b(Math.round(cost)) + ' pounds'], hint: function () { return 'Find the circumference first, then multiply by the price per metre.'; } };
  }
  function sector(tier, r) {
    if (tier !== 'H') { var s = r.int(4, 20), P = 3 * s + PI * s / 2;
      return { text: 'A shape is made from a square of side ' + s + ' cm with a semicircle attached to one side.' + fig(180, 120, '<path d="M30 20H110A40 40 0 0 1 110 100H30Z" style="' + ST + '"/>' + tx(70, 114, s + ' cm') + '<line x1="110" y1="20" x2="110" y2="100" style="stroke:#1d2733;stroke-dasharray:4 3"/>') + 'Find the perimeter of the shape.' + USE, kind: 'number', unit: 'cm', calc: true, tol: tol(P), answer: r1(P),
        steps: ['Three sides of the square are on the outside: ' + K('3 × ' + s + ' = ' + 3 * s) + ' cm. The fourth (dashed) is inside the shape.', 'The semicircle has diameter ' + s + ' cm: ' + K('π × ' + s + ' ÷ 2 = ' + (PI * s / 2).toFixed(3) + '…'), K(3 * s + ' + ' + (PI * s / 2).toFixed(3) + ' = ' + b(r1(P))) + ' cm'], hint: function (given) { return Math.abs(given - r1(P + s)) < 0.2 ? 'The dashed side is inside the shape, so it is not part of the perimeter.' : null; } }; }
    var ang = r.pick([30, 40, 45, 60, 72, 120, 135, 150]), rd = r.int(4, 20), arc = ang / 360 * 2 * PI * rd, P2 = arc + 2 * rd;
    return { text: 'A sector of a circle has a radius of ' + rd + ' cm and an angle of ' + ang + '° at the centre.<br>Find the perimeter of the sector.' + USE, kind: 'number', unit: 'cm', calc: true, tol: tol(P2), answer: r1(P2),
      steps: ['The arc is ' + Q.frac(ang, 360) + ' of the full circumference: ' + K(Q.frac(ang, 360) + ' × 2 × π × ' + rd + ' = ' + arc.toFixed(3) + '…'), 'The perimeter of a sector is the arc plus two radii.', K(arc.toFixed(3) + ' + ' + rd + ' + ' + rd + ' = ' + b(r1(P2))) + ' cm'], hint: function (given) { return Math.abs(given - r1(arc)) < 0.2 ? 'That is the arc length. The perimeter also includes the two straight edges.' : null; } };
  }
  function laps(tier, r) {
    var L = r.pick([80, 85, 90, 100]), dm = r.pick([60, 64, 70]), lap = 2 * L + PI * dm, km = r.pick([3, 5, 10]), n = Math.ceil(km * 1000 / lap);
    if (Math.abs(km * 1000 / lap - Math.round(km * 1000 / lap)) < 0.06) return laps(tier, r);
    return { text: 'One lap of a track is made of two straights of ' + L + ' m and two semicircular ends of diameter ' + dm + ' m.<br>How many complete laps are needed to run at least ' + km + ' km?', kind: 'number', calc: true, answer: n,
      steps: ['One lap: ' + K('2 × ' + L + ' + π × ' + dm + ' = ' + lap.toFixed(2)) + ' m', km + ' km = ' + km * 1000 + ' m. ' + K(km * 1000 + ' ÷ ' + lap.toFixed(2) + ' = ' + (km * 1000 / lap).toFixed(2)), 'Round up, because the distance must be at least ' + km + ' km: ' + b(n) + ' laps'], hint: function (given) { return given === n - 1 ? 'That many laps falls just short. Round up.' : 'Find the length of one lap, then divide ' + km * 1000 + ' m by it.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Shapes with curved edges', gens: [stadium, turns, window1] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Exact answers and comparisons', gens: [exactForm, sameString, innerOuter] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Tracks, wheels and costs', gens: [edging, sector, laps] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
