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
    NAMES: ['Amira', 'Beth', 'Chloe', 'Dara', 'Esme', 'Farah', 'Grace', 'Hana', 'Isla', 'Jaya', 'Kira', 'Lena', 'Maya', 'Nia']
  };
  g.QHelp = Q;
  if (typeof module !== 'undefined') module.exports = Q;
})(typeof window !== 'undefined' ? window : globalThis);
