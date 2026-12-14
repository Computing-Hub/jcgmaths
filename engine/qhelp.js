/* Small formatting helpers shared by question files (browser and Node tests). */
(function (g) {
  'use strict';
  var M = '−';
  var Q = {
    M: M,
    // number with a proper minus sign and thousands separators
    f: function (n) { return (n < 0 ? M : '') + Math.abs(n).toLocaleString('en-GB'); },
    // negative numbers in brackets, for use inside a calculation
    p: function (n) { return n < 0 ? '(' + Q.f(n) + ')' : Q.f(n); },
    b: function (s) { return '<strong>' + s + '</strong>'; },
    calc: function (s) { return '<span class="calcline">' + s + '</span>'; },
    box: '<span class="box" aria-label="missing number">□</span>',
    // fractions shown stacked; mixed(7, 4) shows 1 3/4
    frac: function (n, d) { return '<span class="frac"><span>' + n + '</span><span>' + d + '</span></span>'; },
    mixed: function (n, d) {
      var w = Math.floor(n / d), r = n - w * d;
      return r === 0 ? String(w) : w === 0 ? Q.frac(r, d) : '<span class="mixed">' + w + Q.frac(r, d) + '</span>';
    },
    gcd: function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; },
    lcm: function (a, b) { return a / Q.gcd(a, b) * b; },
    isPrime: function (n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; },
    factors: function (n) { var out = []; for (var i = 1; i <= n; i++) if (n % i === 0) out.push(i); return out; },
    // prime factors in order, with repeats: 60 -> [2, 2, 3, 5]
    primeFactors: function (n) { var out = [], p = 2; while (n > 1) { if (n % p === 0) { out.push(p); n /= p; } else p++; } return out; },
    // index form as text: 60 -> 2² × 3 × 5
    indexForm: function (list) {
      var sup = ['\u2070', '\u00b9', '\u00b2', '\u00b3', '\u2074', '\u2075', '\u2076', '\u2077', '\u2078', '\u2079'], parts = [], i = 0;
      while (i < list.length) { var j = i; while (list[j] === list[i]) j++; parts.push(list[i] + (j - i > 1 ? sup[j - i] : '')); i = j; }
      return parts.join(' \u00d7 ');
    },
    // algebra: italic letters in a maths string, e.g. it('3(x + 4)')
    // italicise single letters for algebra; HTML tags, entities and letters that are already italic are left alone
    it: function (str) {
      return String(str).split(/(<i>[^<]*<\/i>|<[^>]+>|&[a-z]+;)/).map(function (part, i) {
        return i % 2 ? part : part.replace(/[a-z]/g, function (m) { return '<i>' + m + '</i>'; });
      }).join('');
    },
    // a sum of terms from [coefficient, letters] pairs: expr([[3,'x'],[-2,'y'],[5,'']]) -> 3x − 2y + 5
    expr: function (terms) {
      var out = '';
      terms.forEach(function (t) {
        var c = t[0], v = t[1] || '';
        if (c === 0) return;
        var size = Math.abs(c), body = (size === 1 && v ? '' : size) + v;
        out += out ? (c < 0 ? ' − ' : ' + ') + body : (c < 0 ? '−' : '') + body;
      });
      return Q.it(out || '0');
    },
    // multiple choice from one right answer and several wrong ones (duplicates removed)
    mc: function (r, right, wrongs) {
      var seen = [right], keep = [];
      wrongs.forEach(function (w) { if (seen.indexOf(w) === -1 && keep.length < 3) { seen.push(w); keep.push(w); } });
      var opts = r.shuffle([right].concat(keep));
      return { choices: opts, answer: opts.indexOf(right) };
    },
    list: function (arr) { return arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + ' and ' + arr[arr.length - 1]; },
    NAMES: ['Amira', 'Beth', 'Chloe', 'Dara', 'Esme', 'Farah', 'Grace', 'Hana', 'Isla', 'Jaya', 'Kira', 'Lena', 'Maya', 'Nia']
  };
  g.QHelp = Q;
  if (typeof module !== 'undefined') module.exports = Q;
})(typeof window !== 'undefined' ? window : globalThis);
