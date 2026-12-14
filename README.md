# jcgmaths

Free, interactive GCSE Maths for OCR J560, Foundation and Higher. Every section has a visual you can move, worked examples revealed step by step, and randomised practice where each question has its own walkthrough solution.

Plain HTML, CSS and JavaScript. No build step, no login, no personal data. Progress is stored on the student's device only.

## Layout

```
index.html                  home page (built from data/curriculum.js)
data/curriculum.js          every chapter and section, tier tags, and the BUILT list
engine/site.css             shared styles
engine/engine.js            page shell, tier switch, step reveals, practice runner, keypad, progress
engine/rnd.js               seeded random helper (browser and tests)
engine/qhelp.js             formatting and number helpers for question files (fractions, primes, HCF, LCM)
chNN-name/index.html        chapter page (folder names must match the slugs in data/curriculum.js)
chNN-name/sN-name/          one section: index.html, visual.js, questions.js
test/check-questions.js     checks every question generator
test/check-links.js         checks that built sections exist under the folder names the site links to
BLUEPRINT.md                page template, definition of done, full section list
```

## Adding a section

1. Copy an existing section folder and rename it to the slug shown in `data/curriculum.js`.
2. Write the content in `index.html`, the visual in `visual.js`, and the generators in `questions.js`.
3. Run `node test/check-questions.js path/to/questions.js` and `node test/check-links.js`.
4. Add the section to `BUILT` in `data/curriculum.js` (for example `'1.2'`).

## Viewing locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publishing

GitHub Pages: Settings, Pages, deploy from the `main` branch, root folder.
