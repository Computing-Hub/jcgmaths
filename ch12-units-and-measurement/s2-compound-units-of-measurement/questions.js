/* Question generators for 12.2 Compound units of measurement. */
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
  /* ---------- fluency ---------- */
  function speed(tier, r) {
    var s = r.int(3, 14) * 5, t = r.int(2, 6), half = tier === 'H' && r.bool(), tt = half ? t * 2 + 1 : t * 2, dist = s * tt / 2;   // tt in half hours
    if (dist % 1 !== 0) return speed(tier, r);
    return { text: 'A car travels ' + dist + ' km in ' + d(tt * 5, 1) + ' hours.<br>What is its average speed?', kind: 'number', unit: 'km/h', answer: s,
      steps: ['Speed = distance ÷ time.', K(dist + ' ÷ ' + d(tt * 5, 1) + ' = ' + b(s)) + ' km/h'], hint: function (given) { return Math.abs(given - dist * tt / 2) < 1e-9 ? 'Divide the distance by the time.' : null; } };
  }
  function distance(tier, r) {
    var s = r.int(4, 22) * 5, q = r.pick(tier === 'H' ? [15, 20, 40, 45, 90, 150] : [30, 60, 90, 120, 150, 180]), dist = s * q / 60;
    if (dist % 1 !== 0) return distance(tier, r);
    var hrs = q / 60;
    return { text: 'A train travels at an average speed of ' + s + ' km/h for ' + (q >= 60 && q % 60 === 0 ? q / 60 + ' hour' + (q > 60 ? 's' : '') : q + ' minutes') + '.<br>How far does it travel?', kind: 'number', unit: 'km', answer: dist,
      steps: (q % 60 === 0 ? [] : [q + ' minutes = ' + K(q + ' ÷ 60 = ' + Q.frac(q / Q.gcd(q, 60), 60 / Q.gcd(q, 60))) + ' hours. The time must be in hours because the speed is in km per hour.']).concat(['Distance = speed × time.', K(s + ' × ' + (q % 60 === 0 ? q / 60 : Q.frac(q / Q.gcd(q, 60), 60 / Q.gcd(q, 60))) + ' = ' + b(dist)) + ' km']), hint: function (given) { return given === s * q ? 'Change the minutes to hours before multiplying.' : null; } };
  }
  function timeTaken(tier, r) {
    var s = r.int(2, 12) * 10, mins = r.pick(tier === 'H' ? [12, 24, 36, 45, 75, 105] : [30, 60, 90, 120, 150, 180]), dist = s * mins / 60;
    if (dist % 1 !== 0) return timeTaken(tier, r);
    return { text: 'A coach travels ' + dist + ' km at an average speed of ' + s + ' km/h.<br>How long does the journey take, in minutes?', kind: 'number', unit: 'minutes', answer: mins,
      steps: ['Time = distance ÷ speed: ' + K(dist + ' ÷ ' + s + ' = ' + d(Math.round(mins / 60 * 1000), 3)) + ' hours', 'Change to minutes: ' + K(d(Math.round(mins / 60 * 1000), 3) + ' × 60 = ' + b(mins)) + ' minutes'], hint: function (given) { return Math.abs(given - mins / 60) < 1e-9 ? 'That is the time in hours. Multiply by 60 for minutes.' : null; } };
  }
  function density(tier, r) {
    var den = r.pick([2, 3, 5, 8, 9, 11]), pl = tier === 'H' ? 1 : 0, dv = tier === 'H' ? den * 10 + r.int(1, 9) : den, vol = r.int(2, 12) * 10, kind = r.int(0, tier === 'H' ? 2 : 1), mass = dv * vol / Math.pow(10, pl);
    if (kind === 0) return { text: 'A block has a mass of ' + mass + ' g and a volume of ' + vol + ' cm³.<br>What is its density?', kind: 'number', unit: 'g/cm³', answer: num(dv, pl),
      steps: ['Density = mass ÷ volume.', K(mass + ' ÷ ' + vol + ' = ' + b(d(dv, pl))) + ' g/cm³'], hint: function () { return 'Divide the mass by the volume.'; } };
    if (kind === 1) return { text: 'A metal has a density of ' + d(dv, pl) + ' g/cm³.<br>What is the mass of ' + vol + ' cm³ of the metal?', kind: 'number', unit: 'g', answer: mass,
      steps: ['Mass = density × volume.', K(d(dv, pl) + ' × ' + vol + ' = ' + b(mass)) + ' g'], hint: function () { return 'Each cm³ has a mass of ' + d(dv, pl) + ' g.'; } };
    return { text: 'A metal has a density of ' + d(dv, pl) + ' g/cm³.<br>What is the volume of a piece with a mass of ' + mass + ' g?', kind: 'number', unit: 'cm³', answer: vol,
      steps: ['Volume = mass ÷ density.', K(mass + ' ÷ ' + d(dv, pl) + ' = ' + b(vol)) + ' cm³'], hint: function () { return 'How many lots of ' + d(dv, pl) + ' g make ' + mass + ' g?'; } };
  }
  /* ---------- reasoning ---------- */
  function bestBuy(tier, r) {
    var n1 = r.pick([2, 3, 4, 5]), n2 = n1 * r.pick([2, 3]), p1 = r.int(8, 30) * 5, each1 = p1, tot1 = n1 * each1, off = r.pick([-10, -5, 5, 10]), tot2 = n2 * (each1 + off);
    var firstBetter = off > 0, item = r.pick(['pens', 'bread rolls', 'batteries', 'yoghurts']);
    var A = '§The pack of ' + n1, Bv = '§The pack of ' + n2;
    return mcq(r, 'A pack of ' + n1 + ' ' + item + ' costs ' + money(tot1) + '. A pack of ' + n2 + ' of the same ' + item + ' costs ' + money(tot2) + '.<br>Which pack is better value?', firstBetter ? A : Bv, [firstBetter ? Bv : A, '§They are the same value'],
      ['Find the cost of one item in each pack.', 'Pack of ' + n1 + ': ' + K(money(tot1) + ' ÷ ' + n1 + ' = ' + money(each1)) + ' each. Pack of ' + n2 + ': ' + K(money(tot2) + ' ÷ ' + n2 + ' = ' + money(each1 + off)) + ' each.', b('The pack of ' + (firstBetter ? n1 : n2)) + ' is better value. A bigger pack is not always cheaper per item.'], 'Work out the price of one item in each pack.');
  }
  function unitsOf(tier, r) {
    var t = r.pick([['a distance in metres is divided by a time in seconds', 'm/s', ['m s', 's/m', 'm²']], ['a mass in kilograms is divided by a volume in cubic metres', 'kg/m³', ['kg m³', 'm³/kg', 'kg/m²']], ['a cost in pounds is divided by a mass in kilograms', '£/kg', ['kg/£', '£ kg', '£/g']], ['a number of litres is divided by a time in minutes', 'litres/minute', ['minutes/litre', 'litre minutes', 'litres/hour']]]);
    return mcq(r, 'A rate is worked out when ' + t[0] + '.<br>What are the units of the answer?', '§' + t[1], t[2].map(function (u) { return '§' + u; }),
      ['The units are combined in the same way as the numbers.', 'The first quantity is divided by the second, so the first unit goes before “per” and the second after.', b(t[1]) + ', read as “' + t[1].replace('/', ' per ') + '”.'], 'Dividing gives “the first unit per the second unit”.');
  }
  function faster(tier, r) {
    var names = r.shuffle(Q.NAMES).slice(0, 2), s1 = r.int(4, 9), s2 = s1 + r.pick([-1, 1]), t1 = r.int(2, 5) * 10, t2 = r.int(2, 5) * 10 + 5, d1 = s1 * t1, d2 = s2 * t2;
    var first = s1 > s2;
    return mcq(r, names[0] + ' runs ' + d1 + ' m in ' + t1 + ' seconds. ' + names[1] + ' runs ' + d2 + ' m in ' + t2 + ' seconds.<br>Who is the faster runner?', '§' + (first ? names[0] : names[1]), ['§' + (first ? names[1] : names[0]), '§They run at the same speed'],
      ['Compare speeds, not distances. Speed = distance ÷ time.', names[0] + ': ' + K(d1 + ' ÷ ' + t1 + ' = ' + s1) + ' m/s. ' + names[1] + ': ' + K(d2 + ' ÷ ' + t2 + ' = ' + s2) + ' m/s.', b(first ? names[0] : names[1]) + ' is faster.'], 'Work out each speed in metres per second.');
  }
  /* ---------- problem solving ---------- */
  function convertSpeed(tier, r) {
    var ms = r.int(2, 30), toKmh = r.bool();
    if (tier !== 'H') { var sp = r.int(3, 12) * 10, mins = r.pick([15, 20, 30, 45]), dist = sp * mins / 60; if (dist % 1 !== 0) return convertSpeed(tier, r);
      return { text: 'A bus travels ' + dist + ' km in ' + mins + ' minutes.<br>What is its average speed in km/h?', kind: 'number', unit: 'km/h', answer: sp,
        steps: [mins + ' minutes is ' + Q.frac(mins / Q.gcd(mins, 60), 60 / Q.gcd(mins, 60)) + ' of an hour, so in one hour the bus would travel ' + (60 / mins % 1 === 0 ? 60 / mins + ' times as far.' : 'the same distance scaled up by 60 ÷ ' + mins + '.'), K(dist + ' ÷ ' + mins + ' × 60 = ' + b(sp)) + ' km/h'], hint: function (given) { return Math.abs(given - dist / mins) < 1e-9 ? 'That is km per minute. Multiply by 60 for km per hour.' : null; } }; }
    return toKmh ? { text: 'Convert ' + ms * 5 + ' m/s to km/h.', kind: 'number', unit: 'km/h', answer: ms * 18,
        steps: ['In one hour there are ' + K('60 × 60 = 3600') + ' seconds, so the distance in an hour is ' + K(ms * 5 + ' × 3600 = ' + sep(ms * 5 * 3600)) + ' m.', 'Change metres to kilometres: ' + K(sep(ms * 5 * 3600) + ' ÷ 1000 = ' + b(ms * 18)) + ' km/h', 'Shortcut: multiply m/s by 3.6.'].slice(0, 2), hint: function () { return 'Find how many metres are travelled in 3600 seconds, then convert to kilometres.'; } }
      : { text: 'Convert ' + ms * 18 + ' km/h to m/s.', kind: 'number', unit: 'm/s', answer: ms * 5,
        steps: [ms * 18 + ' km = ' + sep(ms * 18000) + ' m, and 1 hour = 3600 seconds.', K(sep(ms * 18000) + ' ÷ 3600 = ' + b(ms * 5)) + ' m/s'], hint: function () { return 'Write the distance in metres and the time in seconds, then divide.'; } };
  }
  function twoStage(tier, r) {
    var s1 = r.int(3, 6) * 10, t1 = r.int(1, 3), s2 = r.int(7, 10) * 10, t2 = r.int(1, 3), total = s1 * t1 + s2 * t2, avg = total / (t1 + t2);
    if (avg % 1 !== 0 || s1 === s2) return twoStage(tier, r);
    return { text: 'A driver travels at ' + s1 + ' km/h for ' + t1 + ' hour' + (t1 > 1 ? 's' : '') + ' and then at ' + s2 + ' km/h for ' + t2 + ' hour' + (t2 > 1 ? 's' : '') + '.<br>What is the average speed for the whole journey?', kind: 'number', unit: 'km/h', answer: avg,
      steps: ['Average speed = total distance ÷ total time.', 'Total distance: ' + K(s1 + ' × ' + t1 + ' + ' + s2 + ' × ' + t2 + ' = ' + total) + ' km. Total time: ' + K(t1 + ' + ' + t2 + ' = ' + (t1 + t2)) + ' hours.', K(total + ' ÷ ' + (t1 + t2) + ' = ' + b(avg)) + ' km/h'], hint: function (given) { return given === (s1 + s2) / 2 && given !== avg ? 'Averaging the two speeds only works when the times are equal. Use total distance ÷ total time.' : null; } };
  }
  function pressure(tier, r) {
    if (tier !== 'H') { var rate = r.int(3, 12) * 5, mins = r.int(4, 20), tank = rate * mins;
      return { text: 'Water flows into a tank at ' + rate + ' litres per minute.<br>How many minutes does it take to fill a ' + tank + ' litre tank?', kind: 'number', unit: 'minutes', answer: mins,
        steps: ['Each minute adds ' + rate + ' litres.', K(tank + ' ÷ ' + rate + ' = ' + b(mins)) + ' minutes'], hint: function () { return 'How many lots of ' + rate + ' litres make ' + tank + ' litres?'; } }; }
    var area = r.pick([2, 4, 5, 8, 10]), p = r.int(3, 30) * 10, force = p * area, kind = r.int(0, 1);
    return kind === 0 ? { text: 'A force of ' + force + ' N acts on an area of ' + area + ' m².<br>What is the pressure, in N/m²?', kind: 'number', unit: 'N/m²', answer: p,
        steps: ['Pressure = force ÷ area.', K(force + ' ÷ ' + area + ' = ' + b(p)) + ' N/m²'], hint: function () { return 'The unit N/m² tells you to divide newtons by square metres.'; } }
      : { text: 'A pressure of ' + p + ' N/m² acts on an area of ' + area + ' m².<br>What is the force, in newtons?', kind: 'number', unit: 'N', answer: force,
        steps: ['Pressure = force ÷ area, so force = pressure × area.', K(p + ' × ' + area + ' = ' + b(force)) + ' N'], hint: function () { return 'Each square metre carries ' + p + ' N.'; } };
  }
  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Speed and density', gens: [speed, distance, timeTaken, density] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Compare rates', gens: [bestBuy, unitsOf, faster] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Rates in context', gens: [convertSpeed, twoStage, pressure] }
  ];
  if (node) module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
