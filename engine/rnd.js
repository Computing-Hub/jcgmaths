/* Seeded random helper shared by the browser and the Node tests.
   makeRnd(seed) returns { int, nz, pick, shuffle, bool } so a question can be
   rebuilt exactly from its seed.
   makeRnd.derive(a, b, ...) mixes whole numbers into one seed, so a set code
   plus a section, band and question number always gives the same question. */
(function (g) {
  function makeRnd(seed) {
    var a = seed >>> 0;
    function next() {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    var r = {
      next: next,
      int: function (lo, hi) { return lo + Math.floor(next() * (hi - lo + 1)); },
      nz: function (lo, hi) { var v = 0; while (v === 0) v = r.int(lo, hi); return v; },
      pick: function (arr) { return arr[Math.floor(next() * arr.length)]; },
      bool: function () { return next() < 0.5; },
      shuffle: function (arr) {
        var c = arr.slice();
        for (var i = c.length - 1; i > 0; i--) {
          var j = Math.floor(next() * (i + 1));
          var tmp = c[i]; c[i] = c[j]; c[j] = tmp;
        }
        return c;
      }
    };
    return r;
  }
  makeRnd.derive = function () {
    var h = 0x811c9dc5;
    for (var i = 0; i < arguments.length; i++) {
      var v = arguments[i] >>> 0;
      for (var k = 0; k < 4; k++) { h ^= (v >>> (8 * k)) & 255; h = Math.imul(h, 16777619); }
    }
    h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15;
    return h >>> 0;
  };
  g.makeRnd = makeRnd;
  if (typeof module !== 'undefined') module.exports = makeRnd;
})(typeof window !== 'undefined' ? window : globalThis);
