/* Course map for OCR GCSE Mathematics (J560).
   n = Higher chapter number, f = Foundation chapter number (null = Higher only).
   Sections: "Title" (both tiers), "Title|H" (Higher only), "Title|F" (Foundation only).
   Each section also carries grade: [low, high], an approximate grade range (see GRADES).
   BUILT lists finished sections as "chapter.position" (position counts every entry, starting at 1). */
(function (g) {
  var BUILT = ['1.1', '1.2', '1.3', '2.1', '2.2', '2.3', '3.1', '3.2', '3.3', '3.4', '3.5', '4.1', '4.2', '4.3', '4.4', '5.1', '5.2', '5.3', '5.4', '5.5', '6.1', '6.2', '6.3', '6.4', '7.1', '7.2', '7.3', '7.4', '7.5', '8.1', '8.2', '8.3', '8.4', '8.5', '8.6', '8.7', '9.1', '9.2', '9.3', '9.4', '10.1', '10.2', '10.3', '11.1', '11.2', '11.3', '12.1', '12.2', '12.3', '13.1', '13.2', '13.3', '14.1', '14.2', '14.3', '14.4', '15.1', '15.2', '15.3', '16.1', '16.2', '16.3', '17.1', '17.2', '17.3', '18.1', '18.2', '18.3', '18.4', '20.1', '20.2', '20.3', '21.1', '21.2', '21.3', '22.1', '22.2', '22.3', '24.1', '24.2', '24.3', '25.1', '25.2', '25.3', '26.1', '26.2', '26.3', '27.1', '27.2', '27.3', '40.1', '40.2', '40.3', '40.4', '40.5', '40.6', '30.1', '30.2', '31.1', '31.2', '31.3', '32.1', '32.2', '32.3', '32.4', '32.5', '32.6', '32.7', '33.1', '33.2', '33.3', '33.4', '33.5', '34.1', '34.2', '34.3', '19.1', '19.2', '19.3', '19.4', '19.5', '19.6', '23.1', '23.2', '23.3', '23.4', '23.5', '23.6', '23.7', '28.1', '28.2', '28.3', '28.4', '29.1', '29.2', '29.3', '29.4', '35.1', '35.2', '36.1', '36.2', '36.3', '36.4', '37.1', '37.2', '37.3', '37.4', '37.5', '38.1', '38.2', '38.3', '39.1', '39.2', '39.3', '41.1', '41.2', '41.3', '41.4'];

  var STRANDS = [
    { id: 'number', name: 'Number' },
    { id: 'algebra', name: 'Algebra' },
    { id: 'ratio', name: 'Ratio, proportion and rates of change' },
    { id: 'geometry', name: 'Geometry and measures' },
    { id: 'probability', name: 'Probability' },
    { id: 'statistics', name: 'Statistics' }
  ];

  var RAW = [
    [1, 1, 'number', 'Basic calculation skills', ['Basic calculations', 'Order of operations', 'Inverse operations']],
    [2, 2, 'number', 'Whole number theory', ['Review of number properties', 'Prime numbers and prime factors', 'Multiples and factors']],
    [3, 3, 'algebra', 'Algebraic expressions', ['Algebraic notation', 'Simplifying expressions', 'Multiplying out brackets', 'Factorising expressions', 'Using algebra to solve problems']],
    [4, 4, 'algebra', 'Functions and sequences', ['Sequences and patterns', 'Finding the nth term', 'Functions', 'Special sequences']],
    [5, 5, 'geometry', 'Properties of shapes and solids', ['Types of shapes', 'Symmetry', 'Triangles', 'Quadrilaterals', 'Properties of 3D objects']],
    [6, 6, 'geometry', 'Construction and loci', ['Geometrical instruments', 'Bisectors and perpendiculars', 'Loci', 'More complex problems']],
    [7, 7, 'algebra', 'Further algebraic expressions', ['Multiplying two binomials', 'Factorising quadratic expressions', 'Completing the square|H', 'Algebraic fractions|H', 'Apply your skills']],
    [8, 8, 'algebra', 'Equations', ['Linear equations', 'Quadratic equations', 'Simultaneous equations', 'Using graphs to solve equations', 'Using equations and their graphs|F', 'Finding approximate solutions by iteration|H', 'Using equations and graphs to solve problems|H']],
    [9, 9, 'geometry', 'Angles', ['Angle facts', 'Parallel lines and angles', 'Angles in triangles', 'Angles in polygons']],
    [10, 10, 'number', 'Fractions', ['Equivalent fractions', 'Operations with fractions', 'Fractions of quantities']],
    [11, 11, 'number', 'Decimals', ['Decimals and fractions', 'Calculating with decimals', 'Converting recurring decimals to exact fractions|H']],
    [12, 12, 'ratio', 'Units and measurement', ['Standard units of measurement', 'Compound units of measurement', 'Maps, scale drawings and bearings']],
    [13, 13, 'number', 'Percentages', ['Review of percentages', 'Percentage calculations', 'Percentage change']],
    [14, 14, 'algebra', 'Algebraic formulae', ['Writing formulae', 'Substituting values into formulae', 'Changing the subject of a formula', 'Working with formulae']],
    [15, 15, 'geometry', 'Perimeter', ['Perimeter of simple and composite shapes', 'Circumference of a circle', 'Problems involving perimeter and circumference']],
    [16, 16, 'geometry', 'Area', ['Area of polygons', 'Area of circles and sectors', 'Area of composite shapes']],
    [17, 17, 'number', 'Approximation and estimation', ['Rounding', 'Approximation and estimation', 'Limits of accuracy']],
    [18, 18, 'algebra', 'Straight-line graphs', ['Plotting graphs', 'Using the features of straight-line graphs', 'Parallel and perpendicular lines', 'Working with straight-line graphs']],
    [19, 19, 'algebra', 'Graphs of equations and functions', ['Review of linear graphs', 'Graphs of quadratic functions', 'Graphs of other polynomials and reciprocals', 'Plotting, sketching and recognising graphs|F', 'Exponential functions|H', 'Circles and their equations|H']],
    [20, 20, 'geometry', 'Three-dimensional shapes', ['Review of 3D solids', 'Drawing 3D objects', 'Plan and elevation views']],
    [21, 21, 'geometry', 'Volume and surface area', ['Prisms and cylinders', 'Cones and spheres', 'Pyramids']],
    [22, 22, 'ratio', 'Calculations with ratio', ['Introducing ratios', 'Sharing in a given ratio', 'Comparing ratios']],
    [23, 23, 'probability', 'Basic probability and experiments', ['The probability scale|F', 'Calculating probability|F', 'Experimental probability|F', 'Mixed probability questions|F', 'Review of probability concepts|H', 'Further probability|H', 'Working with probability|H']],
    [24, 24, 'probability', 'Combined events and probability diagrams', ['Representing combined events', 'Theoretical probability of combined events', 'Conditional probability|H']],
    [25, 25, 'number', 'Powers and roots', ['Index notation', 'The laws of indices', 'Working with powers and roots']],
    [26, 26, 'number', 'Standard form', ['Expressing numbers in standard form', 'Calculators and standard form', 'Working in standard form']],
    [27, null, 'number', 'Surds', ['Approximate and exact values', 'Manipulating surds', 'Working with surds']],
    [28, 27, 'geometry', 'Plane vector geometry', ['Vector notation and representation', 'Vector arithmetic', 'Mixed practice|F', 'Using vectors in geometric proofs|H']],
    [29, 28, 'geometry', 'Plane isometric transformations', ['Reflections', 'Translations', 'Rotations', 'Combined transformations|H']],
    [30, 29, 'geometry', 'Congruent triangles', ['Congruent triangles', 'Applying congruency']],
    [31, 30, 'geometry', 'Similarity', ['Similar triangles', 'Enlargements', 'Similar shapes and objects']],
    [32, 31, 'geometry', 'Pythagoras’ theorem', ['Finding the length of the hypotenuse|F', 'Finding the length of any side|F', 'Proving that a triangle is right-angled|F', 'Understanding Pythagoras’ theorem|H', 'Using Pythagoras’ theorem|H', 'Pythagoras in three dimensions|H', 'Using Pythagoras’ theorem to solve problems']],
    [33, 32, 'geometry', 'Trigonometry', ['Trigonometry in right-angled triangles', 'Exact values of trigonometric ratios', 'The sine, cosine and area rules|H', 'Solving problems using trigonometry', 'Graphs of trigonometric functions|H']],
    [34, null, 'geometry', 'Circle theorems', ['Review of parts of a circle', 'Circle theorems and proofs', 'Applications of circle theorems']],
    [35, 33, 'ratio', 'Discrete growth and decay', ['Simple and compound growth', 'Simple and compound decay']],
    [36, 34, 'ratio', 'Direct and inverse proportion', ['Direct proportion', 'Algebraic and graphical representations', 'Proportional to the square, square root and other expressions|H', 'Inverse proportion']],
    [37, 35, 'statistics', 'Collecting and displaying data', ['Populations and samples', 'Tables and graphs', 'Pie charts', 'Cumulative frequency curves and histograms|H', 'Line graphs for time-series data']],
    [38, 36, 'statistics', 'Analysing data', ['Summary statistics', 'Misleading graphs', 'Scatter diagrams']],
    [39, 37, 'algebra', 'Interpreting graphs', ['Graphs of real-world contexts', 'Gradients', 'Areas under graphs|H']],
    [40, 38, 'algebra', 'Algebraic inequalities', ['Expressing inequalities', 'Number lines', 'Solving linear inequalities', 'Working with inequalities|F', 'Solving quadratic inequalities|H', 'Graphing linear inequalities|H']],
    [41, null, 'algebra', 'Transformations of curves and their equations', ['Quadratic functions and parabolas', 'Trigonometric functions', 'Other functions', 'Translation and reflection problems']]
  ];

  /* Approximate GCSE grade range (1 to 9) for each section, in section order.
     OCR does not publish grades for content: these are a guide for choosing work,
     set by judgement and open to revision. */
  var GRADES = {
    1: '1-2 2-3 1-3', 2: '1-2 3-4 3-4', 3: '1-2 2-3 3-4 3-4 4-5',
    4: '2-3 3-5 3-6 4-6', 5: '1-2 1-3 2-3 2-3 1-3', 6: '2-3 4-5 4-5 4-6',
    7: '4-5 5-7 7-8 7-9 5-7', 8: '3-5 5-8 5-7 4-6 4-5 7-9 6-8', 9: '1-3 3-4 2-4 4-5',
    10: '1-3 3-5 2-4', 11: '2-3 2-4 7-8', 12: '2-3 4-6 3-5',
    13: '2-3 3-4 4-6', 14: '2-4 2-4 4-7 4-6', 15: '1-3 4-5 4-6',
    16: '2-4 4-6 4-6', 17: '1-3 3-4 5-8', 18: '2-4 4-5 5-7 5-7',
    19: '3-4 4-6 5-7 4-5 7-8 7-9', 20: '1-3 2-3 2-4', 21: '4-6 5-7 5-7',
    22: '2-3 3-5 4-5', 23: '1-2 2-3 3-4 3-5 3-5 5-6 5-7', 24: '3-5 5-7 7-9',
    25: '2-4 4-7 4-7', 26: '4-5 4-5 5-6', 27: '6-7 7-8 8-9',
    28: '3-5 4-6 4-5 7-9', 29: '2-4 2-4 3-4 5-6', 30: '4-6 5-8',
    31: '4-6 3-7 5-8', 32: '4-5 4-5 4-5 4-5 5-6 7-8 5-7', 33: '5-6 5-7 7-8 5-8 7-8',
    34: '3-4 6-8 7-9', 35: '4-6 4-6', 36: '3-5 5-7 7-8 5-7',
    37: '2-4 1-3 3-4 6-8 3-4', 38: '2-5 3-4 3-5', 39: '3-5 4-8 7-9',
    40: '3-4 3-4 4-5 4-5 8-9 6-8', 41: '7-8 8-9 8-9 7-9'
  };

  function slugify(s) {
    return s.toLowerCase().replace(/’/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function gradeOf(n, i) {
    var g = ((GRADES[n] || '').split(' ')[i] || '').split('-');
    return g.length === 2 ? [Number(g[0]), Number(g[1])] : null;
  }

  var chapters = RAW.map(function (r) {
    var ch = { n: r[0], f: r[1], strand: r[2], title: r[3] };
    ch.slug = 'ch' + pad(ch.n) + '-' + slugify(ch.title);
    ch.sections = r[4].map(function (raw, i) {
      var parts = raw.split('|');
      // A Higher-only chapter has only Higher sections.
      var tier = parts[1] || (ch.f === null ? 'H' : 'B');
      return {
        pos: i + 1,
        title: parts[0],
        tier: tier,
        slug: 's' + (i + 1) + '-' + slugify(parts[0]),
        grade: gradeOf(ch.n, i),
        built: BUILT.indexOf(ch.n + '.' + (i + 1)) !== -1
      };
    });
    return ch;
  });

  // Sections whose questions.js needs another file from the same folder loaded first.
  // Used by the teacher tools and the Ready? check; test/check-links.js checks this list.
  var HELPERS = { '1.2': ['bidmas.js'] };

  g.CURRICULUM = { strands: STRANDS, chapters: chapters, helpers: HELPERS };
  if (typeof module !== 'undefined') module.exports = g.CURRICULUM;
})(typeof window !== 'undefined' ? window : globalThis);
