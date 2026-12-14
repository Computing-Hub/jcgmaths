/* Question generators for 1.1 Basic calculations.
   Each generator takes (tier, rnd) and returns
   { text, kind, answer, steps, hint?, choices?, unit?, prefix?, calc? }.
   The steps are built from the same numbers as the question, so the
   walkthrough always matches. */
(function (g) {
  'use strict';

  var M = '−'; // proper minus sign
  function f(n) { return (n < 0 ? M : '') + Math.abs(n).toLocaleString('en-GB'); }
  function p(n) { return n < 0 ? '(' + f(n) + ')' : f(n); }       // negative numbers in brackets
  function b(s) { return '<strong>' + s + '</strong>'; }
  function calcHtml(s) { return '<span class="calcline">' + s + '</span>'; }
  var NAMES = ['Amira', 'Beth', 'Chloe', 'Dara', 'Esme', 'Farah', 'Grace', 'Hana', 'Isla', 'Jaya'];

  /* ---------- fluency ---------- */

  function addSub(tier, r) {
    var lim = tier === 'H' ? 30 : 12;
    var type = r.pick(['addneg', 'subpos', 'subneg']);
    var a, n, ans, text, steps, wrong;
    if (type === 'addneg') {
      a = r.int(-lim, lim); n = r.int(1, lim); ans = a - n;
      text = f(a) + ' + ' + p(-n);
      steps = [
        'Adding a negative number is the same as subtracting: ' + calcHtml(text + ' = ' + f(a) + ' ' + M + ' ' + n),
        'Start at ' + f(a) + ' on the number line and move ' + n + ' to the ' + b('left') + '.',
        calcHtml(text + ' = ' + b(f(ans)))
      ];
      wrong = [[a + n, 'Adding a negative moves you left on the number line, not right.']];
    } else if (type === 'subneg') {
      a = r.int(-lim, lim); n = r.int(1, lim); ans = a + n;
      text = f(a) + ' ' + M + ' ' + p(-n);
      steps = [
        'Subtracting a negative number is the same as adding: ' + calcHtml(text + ' = ' + f(a) + ' + ' + n),
        'Start at ' + f(a) + ' on the number line and move ' + n + ' to the ' + b('right') + '.',
        calcHtml(text + ' = ' + b(f(ans)))
      ];
      wrong = [[a - n, 'Subtracting a negative flips the direction: you move right, so the answer is bigger than ' + f(a) + '.']];
    } else {
      n = r.int(2, lim); a = r.int(-lim, n - 1); ans = a - n;
      text = f(a) + ' ' + M + ' ' + n;
      steps = [
        'Start at ' + f(a) + ' on the number line.',
        'Subtracting ' + n + ' moves ' + n + ' to the ' + b('left') + (a > 0 ? ': ' + a + ' steps takes you to 0, then ' + (n - a) + ' more below zero.' : ', further below zero.'),
        calcHtml(text + ' = ' + b(f(ans)))
      ];
      wrong = [
        [-ans, 'The size is right, but which side of zero do you finish on?'],
        [n - Math.abs(a), a < 0 ? 'You start below zero and move further left, so the two sizes add.' : null],
        [Math.abs(a) + n, a < 0 ? '“Two negatives make a positive” is for multiplying and dividing. Here you start below zero and go further down.' : null]
      ];
    }
    return {
      text: 'Work out ' + calcHtml(text), kind: 'number', answer: ans, steps: steps,
      hint: function (given) {
        for (var i = 0; i < wrong.length; i++) if (wrong[i][1] && given === wrong[i][0] && given !== ans) return wrong[i][1];
        return null;
      }
    };
  }

  function mulDiv(tier, r) {
    var top = tier === 'H' ? 12 : 9;
    var m = r.int(2, top), k = r.int(2, top);
    var signs = r.pick([[-1, 1], [1, -1], [-1, -1]]);
    var same = signs[0] === signs[1];
    var isMul = r.bool();
    var x = isMul ? signs[0] * m : signs[0] * m * k;
    var y = signs[1] * k;
    var ans = isMul ? x * y : x / y;
    var op = isMul ? ' × ' : ' ÷ ';
    var text = f(x) + op + p(y);
    var rule = same
      ? 'Both numbers are negative. The signs are the same, so the answer is ' + b('positive') + '.'
      : 'One number is negative and one is positive. The signs are different, so the answer is ' + b('negative') + '.';
    return {
      text: 'Work out ' + calcHtml(text), kind: 'number', answer: ans,
      steps: [
        'Ignore the signs first: ' + calcHtml(Math.abs(x) + op + Math.abs(y) + ' = ' + Math.abs(ans)),
        rule,
        calcHtml(text + ' = ' + b(f(ans)))
      ],
      hint: function (given) {
        return given === -ans ? 'The size is right. Now check the sign: same signs give a positive answer, different signs give a negative answer.' : null;
      }
    };
  }

  function parts(n) {
    var out = [], place = 1;
    while (n > 0) { var d = n % 10; if (d) out.unshift(d * place); n = Math.floor(n / 10); place *= 10; }
    return out;
  }

  function written(tier, r) {
    var x, y;
    do { x = tier === 'H' ? r.int(112, 489) : r.int(12, 49); } while (x % 10 === 0);
    do { y = tier === 'H' ? r.int(13, 79) : r.int(12, 39); } while (y % 10 === 0);
    var px = parts(x), py = parts(y), prods = [], lines = [];
    px.forEach(function (u) { py.forEach(function (v) { prods.push(u * v); lines.push(f(u) + ' × ' + v + ' = ' + f(u * v)); }); });
    var diagonal = 0, ux = px.slice().reverse(), uy = py.slice().reverse();
    for (var i = 0; i < Math.min(ux.length, uy.length); i++) diagonal += ux[i] * uy[i];
    var ans = x * y;
    return {
      text: 'Work out ' + calcHtml(f(x) + ' × ' + y), kind: 'number', answer: ans,
      steps: [
        'Split each number into its place-value parts: ' + calcHtml(x + ' = ' + px.join(' + ')) + ' and ' + calcHtml(y + ' = ' + py.join(' + ')),
        'Multiply every part of ' + x + ' by every part of ' + y + ' (' + prods.length + ' boxes in the grid):<br>' + lines.map(calcHtml).join('<br>'),
        'Add the ' + prods.length + ' results: ' + calcHtml(prods.map(f).join(' + ') + ' = ' + b(f(ans)))
      ],
      hint: function (given) {
        if (given === diagonal) return 'You multiplied tens by tens and units by units only. Every part of one number must multiply every part of the other.';
        if (String(given).slice(-1) !== String(ans).slice(-1)) return 'Check the last digit: ' + (x % 10) + ' × ' + (y % 10) + ' ends in ' + ((x % 10) * (y % 10) % 10) + '.';
        return null;
      }
    };
  }

  /* ---------- reasoning ---------- */

  function claim(tier, r) {
    var lim = tier === 'H' ? 25 : 10;
    var a = r.int(2, lim), n = r.int(2, lim), name = r.pick(NAMES);
    var ans = -(a + n);
    var expr = f(-a) + ' ' + M + ' ' + n;
    return {
      text: name + ' writes ' + calcHtml(expr + ' = ' + (a + n)) + ' and says “two negatives make a positive”.<br>' +
        name + ' has made a mistake. What is the correct answer?',
      kind: 'number', answer: ans,
      steps: [
        '“Two negatives make a positive” only works when you multiply or divide two negative numbers, or subtract a negative number.',
        'Here ' + n + ' is being subtracted, and ' + n + ' is positive. Start at ' + f(-a) + ' and move ' + n + ' further to the left.',
        calcHtml(expr + ' = ' + b(f(ans)))
      ],
      hint: function (given) {
        if (given === a + n) return 'That is ' + name + '’s answer. Picture the number line: you start below zero and subtract.';
        if (given === n - a || given === a - n) return 'You start at ' + f(-a) + ' and move left, away from zero. The sizes add.';
        return null;
      }
    };
  }

  function whichNegative(tier, r) {
    var top = tier === 'H' ? 12 : 9;
    function two() { var u = r.int(2, top), v = r.int(2, top); while (v === u) v = r.int(2, top); return [Math.min(u, v), Math.max(u, v)]; }
    var negPool = [
      function () { var t = two(); return [p(-t[0]) + ' × ' + t[1], -t[0] * t[1]]; },
      function () { var t = two(); return [t[0] + ' ' + M + ' ' + t[1], t[0] - t[1]]; },
      function () { var t = two(); return [f(-t[1]) + ' + ' + t[0], -t[1] + t[0]]; },
      function () { var t = two(); return [t[0] * t[1] + ' ÷ ' + p(-t[0]), -t[1]]; }
    ];
    var posPool = [
      function () { var t = two(); return [p(-t[0]) + ' × ' + p(-t[1]), t[0] * t[1]]; },
      function () { var t = two(); return [t[0] + ' ' + M + ' ' + p(-t[1]), t[0] + t[1]]; },
      function () { var t = two(); return [f(-t[0]) + ' + ' + t[1], t[1] - t[0]]; },
      function () { var t = two(); return [p(-t[0] * t[1]) + ' ÷ ' + p(-t[0]), t[1]]; },
      function () { var t = two(); return [f(-t[0]) + ' ' + M + ' ' + p(-t[1]), t[1] - t[0]]; }
    ];
    var right = r.pick(negPool)();
    var others = r.shuffle(posPool).slice(0, 3).map(function (fn) { return fn(); });
    var opts = r.shuffle([right].concat(others));
    return {
      text: 'Which calculation has a ' + b('negative') + ' answer?',
      kind: 'choice', answer: opts.indexOf(right),
      choices: opts.map(function (o) { return calcHtml(o[0]); }),
      steps: opts.map(function (o) {
        return calcHtml(o[0] + ' = ' + f(o[1])) + ' → ' + (o[1] < 0 ? b('negative') : 'positive');
      }).concat(['Only ' + calcHtml(right[0]) + ' is negative. Its value is ' + b(f(right[1])) + '.']),
      hint: function () { return 'Work each one out fully. Watch for subtracting a negative, and for two negatives being multiplied or divided.'; }
    };
  }

  function missing(tier, r) {
    var lim = tier === 'H' ? 20 : 10;
    var type = r.pick(['sub', 'add', 'mul']);
    var box = '<span class="box" aria-label="missing number">□</span>';
    var n = r.int(2, lim), c, ans, text, steps;
    if (type === 'sub') {
      ans = r.int(-lim, lim); c = ans + n;
      text = box + ' ' + M + ' ' + p(-n) + ' = ' + f(c);
      steps = [
        'Subtracting ' + f(-n) + ' is the same as adding ' + n + ', so the statement is ' + calcHtml(box + ' + ' + n + ' = ' + f(c)),
        'Undo the “+ ' + n + '” with its inverse, subtract ' + n + ': ' + calcHtml(f(c) + ' ' + M + ' ' + n + ' = ' + f(ans)),
        'The missing number is ' + b(f(ans)) + '. Check: ' + calcHtml(f(ans) + ' ' + M + ' ' + p(-n) + ' = ' + f(c))
      ];
    } else if (type === 'add') {
      ans = r.int(-lim, lim); c = ans - n;
      text = box + ' + ' + p(-n) + ' = ' + f(c);
      steps = [
        'Adding ' + f(-n) + ' is the same as subtracting ' + n + ', so the statement is ' + calcHtml(box + ' ' + M + ' ' + n + ' = ' + f(c)),
        'Undo the “' + M + ' ' + n + '” with its inverse, add ' + n + ': ' + calcHtml(f(c) + ' + ' + n + ' = ' + f(ans)),
        'The missing number is ' + b(f(ans)) + '. Check: ' + calcHtml(f(ans) + ' + ' + p(-n) + ' = ' + f(c))
      ];
    } else {
      var k = r.int(2, tier === 'H' ? 12 : 9), s = r.pick([-1, 1]);
      ans = -s * k; c = s * n * ans;
      text = f(s * n) + ' × ' + box + ' = ' + f(c);
      steps = [
        'Undo the multiplication with its inverse, division: ' + calcHtml(box + ' = ' + f(c) + ' ÷ ' + p(s * n)),
        'Size: ' + calcHtml(Math.abs(c) + ' ÷ ' + n + ' = ' + k) + '. Signs: ' + (s < 0 ? 'both negative, so the answer is positive.' : 'different, so the answer is negative.'),
        'The missing number is ' + b(f(ans)) + '. Check: ' + calcHtml(f(s * n) + ' × ' + p(ans) + ' = ' + f(c))
      ];
    }
    return {
      text: 'Find the missing number.<br>' + calcHtml(text), kind: 'number', answer: ans, steps: steps,
      hint: function (given) {
        if (given === -ans && ans !== 0) return 'The size is right. Put your number back into the statement and check the sign.';
        return 'Put your number into the box and work the left side out. Does it give ' + f(c) + '?';
      }
    };
  }

  /* ---------- problem solving ---------- */

  function temperature(tier, r) {
    if (tier === 'H') {
      var s = r.int(2, 9), rate = r.int(2, 4), h = r.int(4, 7), ans = s - rate * h;
      return {
        text: 'At 6 pm the temperature on a hillside is ' + s + '°C. It then falls by ' + rate + '°C every hour.<br>What is the temperature ' + h + ' hours later?',
        kind: 'number', answer: ans, unit: '°C',
        steps: [
          'Falling ' + rate + '°C each hour for ' + h + ' hours is a repeated subtraction, so multiply: ' + calcHtml(rate + ' × ' + h + ' = ' + rate * h) + '. The total fall is ' + rate * h + '°C.',
          'Subtract the fall from the starting temperature: ' + calcHtml(s + ' ' + M + ' ' + rate * h),
          s + ' steps down reaches 0, then ' + (rate * h - s) + ' more below zero: ' + calcHtml(s + ' ' + M + ' ' + rate * h + ' = ' + b(f(ans))) + '°C'
        ],
        hint: function (given) {
          if (given === -ans) return 'The fall is bigger than the starting temperature, so you finish below zero.';
          if (given === s - rate) return 'That is the temperature after one hour. It falls ' + rate + '°C in every one of the ' + h + ' hours.';
          return null;
        }
      };
    }
    var a = r.int(2, 12), d = r.int(2, 14), rise = a + d;
    return {
      text: 'At midnight the temperature at a weather station is ' + f(-a) + '°C. By midday it is ' + d + '°C.<br>By how many degrees has the temperature risen?',
      kind: 'number', answer: rise, unit: '°C',
      steps: [
        'A rise is a difference, so subtract the start from the end: ' + calcHtml(d + ' ' + M + ' ' + p(-a)),
        'On the number line: from ' + f(-a) + ' up to 0 is ' + a + ' degrees, then from 0 up to ' + d + ' is ' + d + ' more.',
        calcHtml(d + ' ' + M + ' ' + p(-a) + ' = ' + d + ' + ' + a + ' = ' + b(String(rise))) + '°C'
      ],
      hint: function (given) {
        return given === Math.abs(d - a) ? 'The two temperatures are on opposite sides of zero. Count up to 0 first, then carry on.' : null;
      }
    };
  }

  function bank(tier, r) {
    var scale = tier === 'H' ? 5 : 1;
    var a = r.int(15, 60) * scale, d = r.int(20, 90) * scale, c = r.int(25, 95) * scale;
    var mid = -a + d, ans = mid - c;
    return {
      text: 'A bank account is overdrawn by £' + a + ', so the balance is ' + M + '£' + a + '.<br>£' + d + ' is paid in. Then a bill of £' + c + ' is paid from the account.<br>What is the new balance?',
      kind: 'number', answer: ans, prefix: '£',
      steps: [
        'Money paid in is added and money paid out is subtracted: ' + calcHtml(f(-a) + ' + ' + d + ' ' + M + ' ' + c),
        'Paying in £' + d + ': start at ' + f(-a) + ' and move ' + d + ' to the right. ' + calcHtml(f(-a) + ' + ' + d + ' = ' + f(mid)),
        'Paying the bill: move ' + c + ' to the left. ' + calcHtml(f(mid) + ' ' + M + ' ' + c + ' = ' + f(ans)),
        'The new balance is ' + b((ans < 0 ? M : '') + '£' + Math.abs(ans)) + (ans < 0 ? ', so the account is overdrawn by £' + Math.abs(ans) + '.' : '.') + ' As a number: ' + b(f(ans))
      ],
      hint: function (given) {
        if (given === -ans && ans !== 0) return 'The size is right. Is the account in credit or overdrawn at the end?';
        if (given === a + d - c) return 'Overdrawn by £' + a + ' means the starting balance is negative: ' + f(-a) + '.';
        if (given === mid) return 'That is the balance after the money is paid in. The bill still has to be paid.';
        return null;
      }
    };
  }

  function coaches(tier, r) {
    var cap = r.pick([48, 52, 53, 57]);
    var k = tier === 'H' ? r.int(11, 24) : r.int(3, 9);
    var rem = r.int(1, cap - 1), n = cap * k + rem, ans = k + 1;
    return {
      text: 'A coach has ' + cap + ' seats. ' + f(n) + ' supporters need to travel to a match.<br>What is the smallest number of coaches needed?',
      kind: 'number', answer: ans,
      steps: [
        'The supporters are being put into equal groups of ' + cap + ', so this is a division: ' + calcHtml(f(n) + ' ÷ ' + cap),
        calcHtml(cap + ' × ' + k + ' = ' + f(cap * k)) + ', and ' + calcHtml(f(n) + ' ' + M + ' ' + f(cap * k) + ' = ' + rem) + '. So ' + k + ' coaches are full and ' + rem + (rem === 1 ? ' supporter is' : ' supporters are') + ' left over.',
        'The ' + (rem === 1 ? 'person' : 'people') + ' left over still need' + (rem === 1 ? 's' : '') + ' a seat, so round up: ' + b(String(ans)) + ' coaches.'
      ],
      hint: function (given) {
        if (given === k) return k + ' coaches hold ' + f(cap * k) + ' people. What happens to the other ' + rem + '?';
        if (given === rem) return 'That is the number of people left over, not the number of coaches.';
        return null;
      }
    };
  }

  function lastOne(tier, r) {
    if (tier === 'H') {
      var k = r.int(3, 8), price = r.int(14, 48), each = r.int(2, 5), fee = k * each;
      var total = k * price + fee, ans = price + each;
      return {
        text: k + ' friends buy ' + k + ' concert tickets costing £' + price + ' each. There is one booking fee of £' + fee + ' for the whole order.<br>They share the total cost equally. How much does each friend pay?',
        kind: 'number', answer: ans, prefix: '£',
        steps: [
          'Tickets: equal amounts repeated, so multiply. ' + calcHtml(k + ' × ' + price + ' = ' + f(k * price)),
          'Add the single booking fee: ' + calcHtml(f(k * price) + ' + ' + fee + ' = ' + f(total)),
          'Share equally between ' + k + ', so divide: ' + calcHtml(f(total) + ' ÷ ' + k + ' = ' + ans),
          'Each friend pays ' + b('£' + ans) + '. Check: ' + calcHtml(k + ' × ' + ans + ' = ' + f(total))
        ],
        hint: function (given) {
          if (given === price + fee) return 'The booking fee is paid once for the whole order, not once per ticket.';
          if (given === total) return 'That is the total for the group. It is shared equally between ' + k + ' friends.';
          if (given === price) return 'Don’t forget the booking fee is shared too.';
          return null;
        }
      };
    }
    var start = r.int(2, 6), down = r.int(start + 1, start + 4), up = r.int(1, down - 1);
    var mid = start - down, end = mid + up;
    return {
      text: 'In a building, the ground floor is floor 0 and the car park levels are ' + M + '1, ' + M + '2, ' + M + '3 and so on.<br>A lift starts on floor ' + start + ', goes down ' + down + ' floors, then goes up ' + up + (up === 1 ? ' floor' : ' floors') + '.<br>Which floor is the lift on now?',
      kind: 'number', answer: end,
      steps: [
        'Going down is subtracting and going up is adding: ' + calcHtml(start + ' ' + M + ' ' + down + ' + ' + up),
        'Down ' + down + ' from floor ' + start + ': ' + start + ' floors reaches the ground, then ' + (down - start) + ' more. ' + calcHtml(start + ' ' + M + ' ' + down + ' = ' + f(mid)),
        'Up ' + up + ' from floor ' + f(mid) + ': ' + calcHtml(f(mid) + ' + ' + up + ' = ' + f(end)),
        'The lift is on floor ' + b(f(end)) + '.'
      ],
      hint: function (given) {
        if (given === mid) return 'That is where the lift is after going down. It then goes up ' + up + '.';
        if (given === -end && end !== 0) return 'Check whether the lift finishes above or below the ground floor.';
        return null;
      }
    };
  }

  g.SECTION_BANDS = [
    { id: 'fluency', label: 'Fluency', ao: 'AO1', blurb: 'Use the method accurately', gens: [addSub, mulDiv, written] },
    { id: 'reasoning', label: 'Reasoning', ao: 'AO2', blurb: 'Explain, spot mistakes, work backwards', gens: [claim, whichNegative, missing] },
    { id: 'solving', label: 'Problem solving', ao: 'AO3', blurb: 'Choose the operations yourself', gens: [temperature, bank, coaches, lastOne] }
  ];
  if (typeof module !== 'undefined') module.exports = g.SECTION_BANDS;
})(typeof window !== 'undefined' ? window : globalThis);
