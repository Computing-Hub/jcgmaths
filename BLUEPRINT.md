# Blueprint

Free, interactive OCR GCSE Mathematics (J560) site for both tiers. Chapter and section order follows the Cambridge *GCSE Mathematics for OCR* scheme. All explanations and exercises are written fresh: similar in style to textbook questions, never copied.

## Section page template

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
- Common misconceptions each have a targeted hint or question
- Higher-only parts use the `h-only` class
- Works on a phone (no sideways scroll) and with a keyboard
- The section is added to `BUILT` in `data/curriculum.js`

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
  - [ ] Decimals and fractions
  - [ ] Calculating with decimals
  - [ ] Converting recurring decimals to exact fractions (H)
- **13 Percentages**
  - [ ] Review of percentages
  - [ ] Percentage calculations
  - [ ] Percentage change
- **17 Approximation and estimation**
  - [ ] Rounding
  - [ ] Approximation and estimation
  - [ ] Limits of accuracy
- **25 Powers and roots**
  - [ ] Index notation
  - [ ] The laws of indices
  - [ ] Working with powers and roots
- **26 Standard form**
  - [ ] Expressing numbers in standard form
  - [ ] Calculators and standard form
  - [ ] Working in standard form
- **27 (Higher only) Surds**
  - [ ] Approximate and exact values
  - [ ] Manipulating surds
  - [ ] Working with surds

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
  - [ ] Multiplying two binomials
  - [ ] Factorising quadratic expressions
  - [ ] Completing the square (H)
  - [ ] Algebraic fractions (H)
  - [ ] Apply your skills
- **8 Equations**
  - [ ] Linear equations
  - [ ] Quadratic equations
  - [ ] Simultaneous equations
  - [ ] Using graphs to solve equations
  - [ ] Using equations and their graphs (F)
  - [ ] Finding approximate solutions by iteration (H)
  - [ ] Using equations and graphs to solve problems (H)
- **14 Algebraic formulae**
  - [ ] Writing formulae
  - [ ] Substituting values into formulae
  - [ ] Changing the subject of a formula
  - [ ] Working with formulae
- **18 Straight-line graphs**
  - [ ] Plotting graphs
  - [ ] Using the features of straight-line graphs
  - [ ] Parallel and perpendicular lines
  - [ ] Working with straight-line graphs
- **19 Graphs of equations and functions**
  - [ ] Review of linear graphs
  - [ ] Graphs of quadratic functions
  - [ ] Graphs of other polynomials and reciprocals
  - [ ] Plotting, sketching and recognising graphs (F)
  - [ ] Exponential functions (H)
  - [ ] Circles and their equations (H)
- **39 (F37) Interpreting graphs**
  - [ ] Graphs of real-world contexts
  - [ ] Gradients
  - [ ] Areas under graphs (H)
- **40 (F38) Algebraic inequalities**
  - [ ] Expressing inequalities
  - [ ] Number lines
  - [ ] Solving linear inequalities
  - [ ] Working with inequalities (F)
  - [ ] Solving quadratic inequalities (H)
  - [ ] Graphing linear inequalities (H)
- **41 (Higher only) Transformations of curves and their equations**
  - [ ] Quadratic functions and parabolas
  - [ ] Trigonometric functions
  - [ ] Other functions
  - [ ] Translation and reflection problems

### Ratio, proportion and rates of change

- **12 Units and measurement**
  - [ ] Standard units of measurement
  - [ ] Compound units of measurement
  - [ ] Maps, scale drawings and bearings
- **22 Calculations with ratio**
  - [ ] Introducing ratios
  - [ ] Sharing in a given ratio
  - [ ] Comparing ratios
- **35 (F33) Discrete growth and decay**
  - [ ] Simple and compound growth
  - [ ] Simple and compound decay
- **36 (F34) Direct and inverse proportion**
  - [ ] Direct proportion
  - [ ] Algebraic and graphical representations
  - [ ] Proportional to the square, square root and other expressions (H)
  - [ ] Inverse proportion

### Geometry and measures

- **5 Properties of shapes and solids**
  - [ ] Types of shapes
  - [ ] Symmetry
  - [ ] Triangles
  - [ ] Quadrilaterals
  - [ ] Properties of 3D objects
- **6 Construction and loci**
  - [ ] Geometrical instruments
  - [ ] Bisectors and perpendiculars
  - [ ] Loci
  - [ ] More complex problems
- **9 Angles**
  - [ ] Angle facts
  - [ ] Parallel lines and angles
  - [ ] Angles in triangles
  - [ ] Angles in polygons
- **15 Perimeter**
  - [ ] Perimeter of simple and composite shapes
  - [ ] Circumference of a circle
  - [ ] Problems involving perimeter and circumference
- **16 Area**
  - [ ] Area of polygons
  - [ ] Area of circles and sectors
  - [ ] Area of composite shapes
- **20 Three-dimensional shapes**
  - [ ] Review of 3D solids
  - [ ] Drawing 3D objects
  - [ ] Plan and elevation views
- **21 Volume and surface area**
  - [ ] Prisms and cylinders
  - [ ] Cones and spheres
  - [ ] Pyramids
- **28 (F27) Plane vector geometry**
  - [ ] Vector notation and representation
  - [ ] Vector arithmetic
  - [ ] Mixed practice (F)
  - [ ] Using vectors in geometric proofs (H)
- **29 (F28) Plane isometric transformations**
  - [ ] Reflections
  - [ ] Translations
  - [ ] Rotations
  - [ ] Combined transformations (H)
- **30 (F29) Congruent triangles**
  - [ ] Congruent triangles
  - [ ] Applying congruency
- **31 (F30) Similarity**
  - [ ] Similar triangles
  - [ ] Enlargements
  - [ ] Similar shapes and objects
- **32 (F31) Pythagoras’ theorem**
  - [ ] Finding the length of the hypotenuse (F)
  - [ ] Finding the length of any side (F)
  - [ ] Proving that a triangle is right-angled (F)
  - [ ] Understanding Pythagoras’ theorem (H)
  - [ ] Using Pythagoras’ theorem (H)
  - [ ] Pythagoras in three dimensions (H)
  - [ ] Using Pythagoras’ theorem to solve problems
- **33 (F32) Trigonometry**
  - [ ] Trigonometry in right-angled triangles
  - [ ] Exact values of trigonometric ratios
  - [ ] The sine, cosine and area rules (H)
  - [ ] Solving problems using trigonometry
  - [ ] Graphs of trigonometric functions (H)
- **34 (Higher only) Circle theorems**
  - [ ] Review of parts of a circle
  - [ ] Circle theorems and proofs
  - [ ] Applications of circle theorems

### Probability

- **23 Basic probability and experiments**
  - [ ] The probability scale (F)
  - [ ] Calculating probability (F)
  - [ ] Experimental probability (F)
  - [ ] Mixed probability questions (F)
  - [ ] Review of probability concepts (H)
  - [ ] Further probability (H)
  - [ ] Working with probability (H)
- **24 Combined events and probability diagrams**
  - [ ] Representing combined events
  - [ ] Theoretical probability of combined events
  - [ ] Conditional probability (H)

### Statistics

- **37 (F35) Collecting and displaying data**
  - [ ] Populations and samples
  - [ ] Tables and graphs
  - [ ] Pie charts
  - [ ] Cumulative frequency curves and histograms (H)
  - [ ] Line graphs for time-series data
- **38 (F36) Analysing data**
  - [ ] Summary statistics
  - [ ] Misleading graphs
  - [ ] Scatter diagrams
