# jcgmaths

Free, interactive GCSE Maths for OCR J560, Foundation and Higher. Every section has a visual you can move, worked examples revealed step by step, and randomised practice where each question has its own walkthrough solution.

Plain HTML, CSS and JavaScript. No build step, no login, no personal data. Progress is stored on the student's device only.

## Layout

```
index.html                  home page (built from data/curriculum.js)
data/curriculum.js          every chapter and section, tier tags, and the BUILT list
data/corbett.js             links from each section to its Corbettmaths topic pages (link only; one switch turns them off)
data/prereqs.js             the sections each section builds on; drives the Builds on / Used in links and the Ready? check
engine/site.css             shared styles
engine/engine.js            page shell, tier switch, step reveals, practice runner, keypad, progress
engine/rnd.js               seeded random helper and seed mixing (browser and tests)
engine/schema.js            question schema: the details attached to every question, answer display, shape checks
engine/qhelp.js             formatting and number helpers for question files (fractions, primes, HCF, LCM)
chNN-name/index.html        chapter page (folder names must match the slugs in data/curriculum.js)
chNN-name/sN-name/          one section: index.html, visual.js, questions.js
teach/                      teacher tools: board starter and printable worksheet, mark scheme and worked solutions
test/check-questions.js     checks every question generator (no arguments: every built section)
test/check-links.js         checks that built sections exist under the folder names the site links to, and the scripts they load
test/check-teach.js         checks that a set code always rebuilds the same starter or worksheet
BLUEPRINT.md                page template, definition of done, full section list
```

## Adding a section

1. Copy an existing section folder and rename it to the slug shown in `data/curriculum.js`.
2. Write the content in `index.html`, the visual in `visual.js`, and the generators in `questions.js`.
3. Run `node test/check-questions.js path/to/questions.js` and `node test/check-links.js`. If `questions.js` needs another file from its folder, list it in `HELPERS` in `data/curriculum.js`.
4. Add the section to `BUILT` in `data/curriculum.js` (for example `'1.2'`).
5. List the sections it builds on in `data/prereqs.js`. "Used in" links on the other pages update by themselves.

## Links between sections and the Ready? check

`data/prereqs.js` lists, for every section, the sections it builds on. The engine reads it on every section page (the pages themselves need no change) and adds:

- **Ready?** above the hook: links to the sections it builds on, and a button for three quick fluency questions drawn from them. A wrong answer shows the answer and its method, and the summary links back to the section to revisit. Nothing is saved.
- **Where this is used next** in the check-out: the sections that list this one as a prerequisite.

Only sections in the student's tier are shown. Where Foundation and Higher cover the same idea in different sections, list both. `node test/check-links.js` checks that every link is a real section, that there are no loops, and that each tier sees at least one prerequisite.

## Set codes

Every practice question comes from a set code, shown beside the question as `Set 4821 · Q3`. That chip is a link: opening it on any device gives exactly the same question, so a student can show a teacher the one they are stuck on. The teacher tools use the same idea: a link such as `teach/?s=10.2,13.3&t=F&n=8&set=4821&view=paper` always rebuilds the same worksheet.

## Question details

`engine/schema.js` attaches `q.meta` to every question: id, section, strand, tier, band, assessment objective, calculator, marks, approximate grade range and the seed that rebuilds it. Marks default to 1 for fluency, 2 for reasoning and 3 for problem solving; a generator can set `marks` itself. Grade ranges live in `data/curriculum.js` and are estimates, since OCR does not grade content.

When a wrong answer triggers a targeted hint, the section keeps a tally on the student's device and shows it under the practice as "Slips to watch".

## Tests

```
node test/check-questions.js            # every built section, about a minute
node test/check-questions.js --report   # also lists generators with little variety
node test/check-links.js
node test/check-teach.js
```

## Viewing locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publishing

GitHub Pages: Settings, Pages, deploy from the `main` branch, root folder.
