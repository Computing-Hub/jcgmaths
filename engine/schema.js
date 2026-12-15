/* Question schema shared by the practice runner, the teacher tools and the
   Node tests. Every question a generator returns is passed through
   QSchema.describe(), which checks nothing but attaches q.meta:

     id      '10.2/fluency/addSub'  section / band / generator
     ref     '10.2'                 Higher chapter number . section position
     chapter, section               titles
     strand                         number, algebra, ratio, geometry, probability, statistics
     tier    'F' | 'H'              the tier the question was generated for
     band    'fluency' | 'reasoning' | 'solving'
     ao      'AO1' | 'AO2' | 'AO3'
     gen     'addSub'               generator name, unique within the section
     calc    true | false           calculator allowed
     marks   1..6                   q.marks if the generator sets it, else the band tariff
     grade   [low, high]            approximate grade range of the section
     set, n, seed                   set code, question number and the seed that rebuilds it

   The question itself keeps the fields generators already return:
     text, kind ('number' | 'fraction' | 'choice'), answer, steps (the model answer),
     choices, unit, prefix, tol, calc, hint(given) and the fraction flags. */
(function (g) {
  'use strict';
  var M = '−';
  var TARIFF = { fluency: 1, reasoning: 2, solving: 3 };
  var KINDS = ['number', 'fraction', 'choice'];

  function genName(band, gen) {
    var i = band.gens.indexOf(gen), name = gen.name || 'gen';
    var clash = !gen.name || band.gens.filter(function (x) { return x.name === gen.name; }).length > 1;
    return clash ? name + (i + 1) : name;
  }

  function describe(q, c) {
    var name = genName(c.band, c.gen), ref = c.ch.n + '.' + c.sec.pos;
    q.meta = {
      id: ref + '/' + c.band.id + '/' + name, ref: ref,
      chapter: c.ch.title, section: c.sec.title, strand: c.ch.strand,
      tier: c.tier, band: c.band.id, ao: c.band.ao, gen: name,
      calc: !!q.calc,
      marks: Number.isInteger(q.marks) ? q.marks : (TARIFF[c.band.id] || 1),
      grade: c.sec.grade || null,
      set: c.set === undefined ? null : c.set, n: c.n === undefined ? null : c.n, seed: c.seed
    };
    return q;
  }

  // 1200 -> 1,200   -3.5 -> −3.5   0.1 + 0.2 -> 0.3
  function num(n) {
    var v = parseFloat(Number(n).toPrecision(12)), a = Math.abs(v);
    var s = Number.isInteger(a) && a < 1e15 ? a.toLocaleString('en-GB') : String(a);
    return (v < 0 ? M : '') + s;
  }
  function frac(n, d) { return '<span class="frac"><span>' + n + '</span><span>' + d + '</span></span>'; }

  // The answer as HTML, for a mark scheme or an answer reveal.
  function answerHtml(q) {
    if (q.kind === 'choice') return q.choices[q.answer];
    if (q.kind === 'fraction') {
      var n = q.answer.n, d = q.answer.d, sign = n < 0 ? M : '', a = Math.abs(n);
      if (d === 1) return sign + a;
      if (q.mixed && a > d) return sign + '<span class="mixed">' + Math.floor(a / d) + frac(a % d, d) + '</span>';
      return sign + frac(a, d);
    }
    var unit = q.unit ? (/^[°%]/.test(q.unit) ? '' : ' ') + q.unit : '';
    return (q.prefix || '') + num(q.answer) + unit;
  }

  // Returns a description of what is wrong with a question's shape, or null.
  function validate(q) {
    if (!q || typeof q !== 'object') return 'not an object';
    if (typeof q.text !== 'string' || !q.text) return 'missing text';
    if (KINDS.indexOf(q.kind) === -1) return 'unknown kind ' + q.kind;
    if (!Array.isArray(q.steps) || q.steps.length < 2) return 'fewer than 2 steps';
    if (q.steps.some(function (s) { return typeof s !== 'string' || !s; })) return 'empty or non-text step';
    if (q.calc !== undefined && typeof q.calc !== 'boolean') return 'calc must be true or false';
    if (q.marks !== undefined && !(Number.isInteger(q.marks) && q.marks >= 1 && q.marks <= 6)) return 'marks must be a whole number from 1 to 6';
    if (q.unit !== undefined && typeof q.unit !== 'string') return 'unit must be text';
    if (q.prefix !== undefined && typeof q.prefix !== 'string') return 'prefix must be text';
    if (q.tol !== undefined && !(q.tol > 0)) return 'tol must be positive';
    if (q.hint !== undefined && typeof q.hint !== 'function') return 'hint must be a function';
    if (q.kind === 'choice' && (!Array.isArray(q.choices) || q.choices.some(function (c) { return typeof c !== 'string' || !c; }))) return 'choices must be non-empty text';
    return null;
  }

  var S = { TARIFF: TARIFF, KINDS: KINDS, describe: describe, genName: genName, num: num, answerHtml: answerHtml, validate: validate };
  g.QSchema = S;
  if (typeof module !== 'undefined') module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
