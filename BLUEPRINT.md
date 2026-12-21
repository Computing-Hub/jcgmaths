# Blueprint

Free, interactive OCR GCSE Mathematics (J560) site for both tiers. Chapter and section order follows the Cambridge *GCSE Mathematics for OCR* scheme. All explanations and exercises are written fresh: similar in style to textbook questions, never copied.

## Section page template

0. **Ready?** (added by the engine from `data/prereqs.js`): links to the sections this one builds on, and three quick questions from them.
1. **Hook**: one short question that makes the idea worth having.
2. **See it**: an interactive visual the student can move before any rule is stated.
3. **Key idea**: the rule in a few sentences, with vocabulary and the common mistake.
4. **Worked examples**: two to four, revealed one step at a time (`<ol data-steps>`).
5. **Practice**: randomised generators in three bands: fluency (AO1), reasoning (AO2), problem solving (AO3). Five in a row at the first attempt secures a band.
6. **Walkthrough**: every question carries its own step-by-step solution built from the same numbers, plus hints tied to likely misconceptions.
7. **Exam-style question and check-out**: one multi-mark question with a mark-scheme-style solution, then an "I can" checklist.

## Definition of done for a section

- The visual can be manipulated and shows the idea before the rule
- Two to four worked examples reveal step by step
- At least three generators per page, covering all three bands
- `node test/check-questions.js <questions.js>` passes (2,000 seeds per generator per tier)
- `node test/check-links.js` passes (folder names match the links)
- Generators take all their randomness from the seeded helper, never `Math.random`, so a set code rebuilds the question
- Wrong options in multiple choice come from named mistakes, each with its own hint, not from answer ± 1
- Numbers are chosen so answers come out clean unless rounding is the point
- Common misconceptions each have a targeted hint or question
- Higher-only parts use the `h-only` class
- Works on a phone (no sideways scroll) and with a keyboard
- The section is added to `BUILT` in `data/curriculum.js`
- Its prerequisites are listed in `data/prereqs.js`

## Chapters and sections

Chapter numbers are Higher, with Foundation in brackets where different. (H) and (F) mark single-tier sections. A tick marks a built section.

### Number

- **1 Basic calculation skills**
  - [x] Basic calculations
  - [x] Order of operations
  - [x] Inverse operations
- **2 Whole number theory**
  - [x] Review of number properties
  - [x] Prime numbers and prime factors
  - [x] Multiples and factors
- **10 Fractions**
  - [x] Equivalent fractions
  - [x] Operations with fractions
  - [x] Fractions of quantities
- **11 Decimals**
  - [x] Decimals and fractions
  - [x] Calculating with decimals
  - [x] Converting recurring decimals to exact fractions (H)
- **13 Percentages**
  - [x] Review of percentages
  - [x] Percentage calculations
  - [x] Percentage change
- **17 Approximation and estimation**
  - [x] Rounding
  - [x] Approximation and estimation
  - [x] Limits of accuracy
- **25 Powers and roots**
  - [x] Index notation
  - [x] The laws of indices
  - [x] Working with powers and roots
- **26 Standard form**
  - [x] Expressing numbers in standard form
  - [x] Calculators and standard form
  - [x] Working in standard form
- **27 (Higher only) Surds**
  - [x] Approximate and exact values
  - [x] Manipulating surds
  - [x] Working with surds

### Algebra

- **3 Algebraic expressions**
  - [x] Algebraic notation
  - [x] Simplifying expressions
  - [x] Multiplying out brackets
  - [x] Factorising expressions
  - [x] Using algebra to solve problems
- **4 Functions and sequences**
  - [x] Sequences and patterns
  - [x] Finding the nth term
  - [x] Functions
  - [x] Special sequences
- **7 Further algebraic expressions**
  - [x] Multiplying two binomials
  - [x] Factorising quadratic expressions
  - [x] Completing the square (H)
  - [x] Algebraic fractions (H)
  - [x] Apply your skills
- **8 Equations**
  - [x] Linear equations
  - [x] Quadratic equations
  - [x] Simultaneous equations
  - [x] Using graphs to solve equations
  - [x] Using equations and their graphs (F)
  - [x] Finding approximate solutions by iteration (H)
  - [x] Using equations and graphs to solve problems (H)
- **14 Algebraic formulae**
  - [x] Writing formulae
  - [x] Substituting values into formulae
  - [x] Changing the subject of a formula
  - [x] Working with formulae
- **18 Straight-line graphs**
  - [x] Plotting graphs
  - [x] Using the features of straight-line graphs
  - [x] Parallel and perpendicular lines
  - [x] Working with straight-line graphs
- **19 Graphs of equations and functions**
  - [x] Review of linear graphs
  - [x] Graphs of quadratic functions
  - [x] Graphs of other polynomials and reciprocals
  - [x] Plotting, sketching and recognising graphs (F)
  - [x] Exponential functions (H)
  - [x] Circles and their equations (H)
- **39 (F37) Interpreting graphs**
  - [x] Graphs of real-world contexts
  - [x] Gradients
  - [x] Areas under graphs (H)
- **40 (F38) Algebraic inequalities**
  - [x] Expressing inequalities
  - [x] Number lines
  - [x] Solving linear inequalities
  - [x] Working with inequalities (F)
  - [x] Solving quadratic inequalities (H)
  - [x] Graphing linear inequalities (H)
- **41 (Higher only) Transformations of curves and their equations**
  - [x] Quadratic functions and parabolas
  - [x] Trigonometric functions
  - [x] Other functions
  - [x] Translation and reflection problems

### Ratio, proportion and rates of change

- **12 Units and measurement**
  - [x] Standard units of measurement
  - [x] Compound units of measurement
  - [x] Maps, scale drawings and bearings
- **22 Calculations with ratio**
  - [x] Introducing ratios
  - [x] Sharing in a given ratio
  - [x] Comparing ratios
- **35 (F33) Discrete growth and decay**
  - [x] Simple and compound growth
  - [x] Simple and compound decay
- **36 (F34) Direct and inverse proportion**
  - [x] Direct proportion
  - [x] Algebraic and graphical representations
  - [x] Proportional to the square, square root and other expressions (H)
  - [x] Inverse proportion

### Geometry and measures

- **5 Properties of shapes and solids**
  - [x] Types of shapes
  - [x] Symmetry
  - [x] Triangles
  - [x] Quadrilaterals
  - [x] Properties of 3D objects
- **6 Construction and loci**
  - [x] Geometrical instruments
  - [x] Bisectors and perpendiculars
  - [x] Loci
  - [x] More complex problems
- **9 Angles**
  - [x] Angle facts
  - [x] Parallel lines and angles
  - [x] Angles in triangles
  - [x] Angles in polygons
- **15 Perimeter**
  - [x] Perimeter of simple and composite shapes
  - [x] Circumference of a circle
  - [x] Problems involving perimeter and circumference
- **16 Area**
  - [x] Area of polygons
  - [x] Area of circles and sectors
  - [x] Area of composite shapes
- **20 Three-dimensional shapes**
  - [x] Review of 3D solids
  - [x] Drawing 3D objects
  - [x] Plan and elevation views
- **21 Volume and surface area**
  - [x] Prisms and cylinders
  - [x] Cones and spheres
  - [x] Pyramids
- **28 (F27) Plane vector geometry**
  - [x] Vector notation and representation
  - [x] Vector arithmetic
  - [x] Mixed practice (F)
  - [x] Using vectors in geometric proofs (H)
- **29 (F28) Plane isometric transformations**
  - [x] Reflections
  - [x] Translations
  - [x] Rotations
  - [x] Combined transformations (H)
- **30 (F29) Congruent triangles**
  - [x] Congruent triangles
  - [x] Applying congruency
- **31 (F30) Similarity**
  - [x] Similar triangles
  - [x] Enlargements
  - [x] Similar shapes and objects
- **32 (F31) Pythagoras’ theorem**
  - [x] Finding the length of the hypotenuse (F)
  - [x] Finding the length of any side (F)
  - [x] Proving that a triangle is right-angled (F)
  - [x] Understanding Pythagoras’ theorem (H)
  - [x] Using Pythagoras’ theorem (H)
  - [x] Pythagoras in three dimensions (H)
  - [x] Using Pythagoras’ theorem to solve problems
- **33 (F32) Trigonometry**
  - [x] Trigonometry in right-angled triangles
  - [x] Exact values of trigonometric ratios
  - [x] The sine, cosine and area rules (H)
  - [x] Solving problems using trigonometry
  - [x] Graphs of trigonometric functions (H)
- **34 (Higher only) Circle theorems**
  - [x] Review of parts of a circle
  - [x] Circle theorems and proofs
  - [x] Applications of circle theorems

### Probability

- **23 Basic probability and experiments**
  - [x] The probability scale (F)
  - [x] Calculating probability (F)
  - [x] Experimental probability (F)
  - [x] Mixed probability questions (F)
  - [x] Review of probability concepts (H)
  - [x] Further probability (H)
  - [x] Working with probability (H)
- **24 Combined events and probability diagrams**
  - [x] Representing combined events
  - [x] Theoretical probability of combined events
  - [x] Conditional probability (H)

### Statistics

- **37 (F35) Collecting and displaying data**
  - [x] Populations and samples
  - [x] Tables and graphs
  - [x] Pie charts
  - [x] Cumulative frequency curves and histograms (H)
  - [x] Line graphs for time-series data
- **38 (F36) Analysing data**
  - [x] Summary statistics
  - [x] Misleading graphs
  - [x] Scatter diagrams
