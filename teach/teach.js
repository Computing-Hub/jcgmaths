/* Teacher tools: a board starter and a printable worksheet with mark scheme
   and worked solutions, built from the same generators as the section pages.
   The whole selection lives in the address, so a link reopens the same set:
     ?s=10.2,10.3&t=F&n=6&b=fluency,reasoning&c=any&set=4821&view=board
   Teach.buildSet() is pure and is also run by test/check-teach.js. */
(function (g) {
  'use strict';
  var node = typeof module !== 'undefined';
  var makeRnd = node ? require('../engine/rnd.js') : g.makeRnd;
  var QSchema = node ? require('../engine/schema.js') : g.QSchema;
  var BAND_IDS = ['fluency', 'reasoning', 'solving'];
  var BAND_NAMES = { fluency: 'Fluency', reasoning: 'Reasoning', solving: 'Problem solving' };
  var COUNTS = [4, 6, 8, 10, 12, 16, 20];
  // Sections whose questions.js needs another file from the same folder loaded first.
  // test/check-links.js fails if a section page loads a helper that is not listed here.
  var HELPERS = { '1.2': ['bidmas.js'] };

  /* secs: [{ ch, sec, bands }]   opts: { tier, n, bands: [ids], calc: 'any' | 'no' | 'yes', set }
     Sections take turns; bands run from the first chosen to the last across the
     set, so the questions get harder. Returns questions with q.meta attached. */
  function buildSet(secs, opts) {
    var out = [], seen = {};
    if (!secs.length) return out;
    for (var i = 0; i < opts.n; i++) {
      var s = secs[i % secs.length];
      var bands = s.bands.filter(function (b) { return opts.bands.indexOf(b.id) !== -1; });
      if (!bands.length) continue;
      var band = bands[Math.min(bands.length - 1, Math.floor(i * bands.length / opts.n))];
      var bi = s.bands.indexOf(band), key = s.ch.n * 100 + s.sec.pos, pickQ = null, spare = null;
      var start = makeRnd.derive(opts.set, key, bi, i);
      for (var t = 0; t < 24 && !pickQ; t++) {
        var gen = band.gens[(start + t) % band.gens.length];
        var seed = makeRnd.derive(opts.set, key, bi, i, t);
        var q = gen(opts.tier, makeRnd(seed));
        if (opts.calc === 'no' && q.calc) continue;
        if (opts.calc === 'yes' && !q.calc) continue;
        QSchema.describe(q, { ch: s.ch, sec: s.sec, band: band, gen: gen, tier: opts.tier, seed: seed, set: opts.set, n: i + 1 });
        if (seen[q.text]) { spare = spare || q; continue; }
        pickQ = q;
      }
      pickQ = pickQ || spare;
      if (pickQ) { seen[pickQ.text] = true; out.push(pickQ); }
    }
    return out;
  }

  if (node) { module.exports = { buildSet: buildSet, HELPERS: HELPERS }; return; }

  var E = g.Engine, el = E.el, CUR = g.CURRICULUM;
  var cache = {};      // 'ch.pos' -> bands
  var state, root;

  function refOf(ch, sec) { return ch.n + '.' + sec.pos; }
  function find(ref) {
    var p = String(ref).split('.'), ch = CUR.chapters.filter(function (c) { return c.n === Number(p[0]); })[0];
    var sec = ch && ch.sections[Number(p[1]) - 1];
    return sec && sec.built ? { ch: ch, sec: sec } : null;
  }
  function usable(x) { return E.inTier(x.sec, state.tier) && E.chapterInTier(x.ch, state.tier); }

  // Each questions.js sets window.SECTION_BANDS, so the files are loaded one at a time.
  function loadScript(src, title) {
    return new Promise(function (resolve, reject) {
      var sc = document.createElement('script');
      sc.src = src;
      sc.onload = function () { sc.remove(); resolve(); };
      sc.onerror = function () { reject(new Error('Could not load ' + title)); };
      document.head.appendChild(sc);
    });
  }
  function loadBands(x) {
    var ref = refOf(x.ch, x.sec), base = E.root + x.ch.slug + '/' + x.sec.slug + '/';
    if (cache[ref]) return Promise.resolve(cache[ref]);
    return (HELPERS[ref] || []).reduce(function (p, f) { return p.then(function () { return loadScript(base + f, x.sec.title); }); }, Promise.resolve())
      .then(function () { g.SECTION_BANDS = undefined; return loadScript(base + 'questions.js', x.sec.title); })
      .then(function () {
        if (!g.SECTION_BANDS) throw new Error('Could not read the questions for ' + x.sec.title);
        cache[ref] = g.SECTION_BANDS; g.SECTION_BANDS = undefined; return cache[ref];
      });
  }
  function loadAll(list) {
    return list.reduce(function (p, x) {
      return p.then(function (acc) { return loadBands(x).then(function (b) { acc.push({ ch: x.ch, sec: x.sec, bands: b }); return acc; }); });
    }, Promise.resolve([]));
  }

  /* ---------- state in the address ---------- */
  function readState() {
    var P = new URLSearchParams(location.search);
    var n = parseInt(P.get('n'), 10), set = parseInt(P.get('set'), 10), t = P.get('t');
    if (t === 'F' || t === 'H') E.setTier(t);
    var bands = (P.get('b') || '').split(',').filter(function (b) { return BAND_IDS.indexOf(b) !== -1; });
    return {
      refs: (P.get('s') || '').split(',').filter(function (r) { return find(r); }),
      tier: E.getTier(),
      n: COUNTS.indexOf(n) !== -1 ? n : 6,
      bands: bands.length ? bands : BAND_IDS.slice(),
      calc: ['any', 'no', 'yes'].indexOf(P.get('c')) !== -1 ? P.get('c') : 'any',
      set: set >= 1 && set <= 999999 ? set : newSet(),
      view: ['board', 'paper'].indexOf(P.get('view')) !== -1 ? P.get('view') : 'setup',
      ms: P.get('ms') !== '0', ws: P.get('ws') !== '0'
    };
  }
  function newSet() { return 1000 + Math.floor(Math.random() * 9000); }
  function writeState() {
    var q = '?s=' + state.refs.join(',') + '&t=' + state.tier + '&n=' + state.n + '&b=' + state.bands.join(',') + '&c=' + state.calc + '&set=' + state.set;
    if (state.view !== 'setup') q += '&view=' + state.view;
    if (!state.ms) q += '&ms=0';
    if (!state.ws) q += '&ws=0';
    history.replaceState(null, '', q);
  }
  function selected() { return state.refs.map(find).filter(function (x) { return x && usable(x); }); }
  function heading() {
    var sel = selected();
    if (sel.length === 1) return sel[0].sec.title;
    var chs = sel.map(function (x) { return x.ch.title; }).filter(function (t, i, a) { return a.indexOf(t) === i; });
    return chs.length === 1 ? chs[0] : 'Mixed practice';
  }
  function tierName() { return state.tier === 'H' ? 'Higher' : 'Foundation'; }

  /* ---------- setup ---------- */
  function drawSetup() {
    root.innerHTML = '';
    root.appendChild(el('p', { class: 'eyebrow', text: 'Teacher tools' }));
    root.appendChild(el('h1', { text: 'Starters and worksheets' }));
    root.appendChild(el('p', { class: 'lead', text: 'Pick sections, then put questions on the board or print a worksheet with its mark scheme and worked solutions. The same set code always gives the same questions.' }));

    var sel = selected();
    var picker = el('div', { class: 'panel' });
    picker.appendChild(el('h2', { class: 't-h', text: '1. Sections' }));
    var chosen = el('p', { class: 't-chosen', 'aria-live': 'polite' });
    function paintChosen() {
      var s = selected();
      chosen.textContent = s.length ? s.length + ' chosen: ' + s.map(function (x) { return x.sec.title; }).join(', ') : 'None chosen yet. Open a chapter and tick the sections you want.';
      go.forEach(function (b) { b.disabled = !s.length || !state.bands.length; });
    }
    picker.appendChild(chosen);
    var list = el('div', { class: 't-chapters' });
    CUR.chapters.filter(function (c) { return E.chapterInTier(c, state.tier); }).forEach(function (ch) {
      var secs = ch.sections.filter(function (s) { return s.built && E.inTier(s, state.tier); });
      if (!secs.length) return;
      var hasSel = secs.some(function (s) { return state.refs.indexOf(refOf(ch, s)) !== -1; });
      var d = el('details', { class: 't-ch' });
      if (hasSel) d.open = true;
      d.appendChild(el('summary', null, [el('span', { class: 'ch-no', text: String(E.chapterNo(ch, state.tier)) }), el('span', { text: ch.title })]));
      secs.forEach(function (s) {
        var ref = refOf(ch, s), box = el('input', { type: 'checkbox' });
        box.checked = state.refs.indexOf(ref) !== -1;
        box.addEventListener('change', function () {
          state.refs = state.refs.filter(function (r) { return r !== ref; });
          if (box.checked) state.refs.push(ref);
          writeState(); paintChosen();
        });
        d.appendChild(el('label', { class: 't-sec' }, [box, el('span', { text: s.title }), el('span', { class: 'sec-grade', title: 'Approximate grade range', text: E.gradeText(s) })]));
      });
      list.appendChild(d);
    });
    picker.appendChild(list);
    root.appendChild(picker);

    var opt = el('div', { class: 'panel' });
    opt.appendChild(el('h2', { class: 't-h', text: '2. Questions' }));
    var grid = el('div', { class: 't-opts' });

    var count = el('select', { 'aria-label': 'Number of questions' });
    COUNTS.forEach(function (c) { var o = el('option', { value: c, text: c + ' questions' }); if (c === state.n) o.selected = true; count.appendChild(o); });
    count.addEventListener('change', function () { state.n = Number(count.value); writeState(); });
    grid.appendChild(el('label', { class: 't-field' }, [el('span', { text: 'How many' }), count]));

    var calc = el('select', { 'aria-label': 'Calculator' });
    [['any', 'Calculator and non-calculator'], ['no', 'Non-calculator only'], ['yes', 'Calculator only']].forEach(function (c) {
      var o = el('option', { value: c[0], text: c[1] }); if (c[0] === state.calc) o.selected = true; calc.appendChild(o);
    });
    calc.addEventListener('change', function () { state.calc = calc.value; writeState(); });
    grid.appendChild(el('label', { class: 't-field' }, [el('span', { text: 'Calculator' }), calc]));

    var setIn = el('input', { type: 'number', min: 1, max: 999999, value: state.set, 'aria-label': 'Set code' });
    setIn.addEventListener('change', function () { var v = parseInt(setIn.value, 10); state.set = v >= 1 && v <= 999999 ? v : newSet(); setIn.value = state.set; writeState(); });
    grid.appendChild(el('label', { class: 't-field' }, [el('span', { text: 'Set code' }), el('span', { class: 't-set' }, [setIn, el('button', { type: 'button', class: 'btn btn-quiet', text: 'New', onclick: function () { state.set = newSet(); setIn.value = state.set; writeState(); } })])]));
    opt.appendChild(grid);

    var bandRow = el('div', { class: 't-bands', role: 'group', 'aria-label': 'Question types' });
    BAND_IDS.forEach(function (id) {
      var box = el('input', { type: 'checkbox' }); box.checked = state.bands.indexOf(id) !== -1;
      box.addEventListener('change', function () {
        state.bands = BAND_IDS.filter(function (b) { return b === id ? box.checked : state.bands.indexOf(b) !== -1; });
        writeState(); paintChosen();
      });
      bandRow.appendChild(el('label', { class: 't-sec' }, [box, el('span', { text: BAND_NAMES[id] })]));
    });
    opt.appendChild(bandRow);
    root.appendChild(opt);

    var go = [
      el('button', { type: 'button', class: 'btn btn-primary', text: 'Show on the board', onclick: function () { show('board'); } }),
      el('button', { type: 'button', class: 'btn', text: 'Make a worksheet', onclick: function () { show('paper'); } })
    ];
    root.appendChild(el('div', { class: 't-go' }, go));
    paintChosen();
    if (!sel.length && state.refs.length) root.appendChild(el('p', { class: 'notice', text: 'The sections in this link are not in the ' + tierName() + ' tier. Switch tier at the top of the page.' }));
  }

  /* ---------- shared pieces ---------- */
  function show(view) { state.view = view; writeState(); draw(); window.scrollTo(0, 0); }
  function toolbar(buttons) {
    var bar = el('div', { class: 't-bar no-print' });
    bar.appendChild(el('button', { type: 'button', class: 'btn btn-quiet', text: '← Change selection', onclick: function () { show('setup'); } }));
    buttons.forEach(function (b) { bar.appendChild(b); });
    bar.appendChild(el('button', { type: 'button', class: 'btn btn-quiet', text: 'New set', onclick: function () { state.set = newSet(); writeState(); draw(); } }));
    bar.appendChild(el('span', { class: 't-code', text: 'Set ' + state.set + ' · ' + tierName() }));
    return bar;
  }
  function choiceList(q) {
    if (q.kind !== 'choice') return null;
    var ol = el('ol', { class: 't-choices' });
    q.choices.forEach(function (c) { ol.appendChild(el('li', { html: c })); });
    return ol;
  }
  function answerHtml(q) {
    return q.kind === 'choice' ? '<strong>' + 'ABCDEF'.charAt(q.answer) + '</strong>: ' + q.choices[q.answer] : QSchema.answerHtml(q);
  }
  function calcChip(q) { return el('span', { class: 'calc ' + (q.calc ? 'calc-yes' : 'calc-no'), text: q.calc ? 'Calculator' : 'Non-calculator' }); }
  function withQuestions(then) {
    root.innerHTML = '';
    root.appendChild(el('p', { class: 'notice', text: 'Building questions…' }));
    loadAll(selected()).then(function (secs) {
      var qs = buildSet(secs, state);
      root.innerHTML = '';
      if (!qs.length) {
        root.appendChild(toolbar([]));
        root.appendChild(el('p', { class: 'notice', text: 'No questions match this selection. Choose a section, allow more question types, or change the calculator setting.' }));
        return;
      }
      then(qs);
    }).catch(function (e) {
      root.innerHTML = '';
      root.appendChild(toolbar([]));
      root.appendChild(el('p', { class: 'notice', text: e.message + '. Check the connection and try again.' }));
    });
  }

  /* ---------- board ---------- */
  function drawBoard() {
    withQuestions(function (qs) {
      var answers = [];
      function setAll(open) { answers.forEach(function (a) { a(open); }); }
      root.appendChild(toolbar([
        el('button', { type: 'button', class: 'btn', text: 'Show all answers', onclick: function () { setAll(true); } }),
        el('button', { type: 'button', class: 'btn btn-quiet', text: 'Hide answers', onclick: function () { setAll(false); } })
      ]));
      root.appendChild(el('h1', { class: 't-title', text: heading() }));
      var gridEl = el('ol', { class: 'board' });
      qs.forEach(function (q, i) {
        var ans = el('div', { class: 'board-ans', hidden: '' }, [el('span', { html: answerHtml(q) })]);
        var btn = el('button', { type: 'button', class: 'btn btn-quiet board-btn', text: 'Answer' });
        function set(open) { ans.hidden = !open; btn.textContent = open ? 'Hide' : 'Answer'; }
        btn.addEventListener('click', function () { set(ans.hidden); });
        answers.push(set);
        gridEl.appendChild(el('li', { class: 'board-q' }, [
          el('div', { class: 'board-head' }, [el('span', { class: 'board-no', text: String(i + 1) }), calcChip(q), btn]),
          el('div', { class: 'qtext', html: q.text }), choiceList(q), ans
        ]));
      });
      root.appendChild(gridEl);
      if (qs.length < state.n) root.appendChild(el('p', { class: 'notice no-print', text: 'Only ' + qs.length + ' of ' + state.n + ' questions fit this selection.' }));
    });
  }

  /* ---------- worksheet ---------- */
  function drawPaper() {
    withQuestions(function (qs) {
      var total = qs.reduce(function (t, q) { return t + q.meta.marks; }, 0);
      function tick(label, key) {
        var box = el('input', { type: 'checkbox' }); box.checked = state[key];
        box.addEventListener('change', function () { state[key] = box.checked; writeState(); paint(); });
        return el('label', { class: 't-sec' }, [box, el('span', { text: label })]);
      }
      root.appendChild(toolbar([
        el('button', { type: 'button', class: 'btn btn-primary', text: 'Print', onclick: function () { window.print(); } }),
        tick('Mark scheme', 'ms'), tick('Worked solutions', 'ws')
      ]));

      var sheet = el('article', { class: 'sheet' });
      sheet.appendChild(el('header', { class: 'sheet-head' }, [
        el('p', { class: 'sheet-kicker', text: 'GCSE Maths · OCR J560 · ' + tierName() }),
        el('h1', { text: heading() }),
        el('p', { class: 'sheet-fill' }, [el('span', { text: 'Name' }), el('i'), el('span', { text: 'Date' }), el('i', { class: 'short' })]),
        el('p', { class: 'sheet-info', text: qs.length + ' questions · ' + total + ' marks · Set ' + state.set + (qs.every(function (q) { return !q.calc; }) ? ' · Do not use a calculator' : qs.every(function (q) { return q.calc; }) ? ' · You may use a calculator' : ' · A calculator is allowed only where shown') })
      ]));
      var mixed = qs.some(function (q) { return q.calc; }) && qs.some(function (q) { return !q.calc; });
      var ol = el('ol', { class: 'sheet-qs' });
      qs.forEach(function (q) {
        var line = q.kind === 'choice'
          ? el('p', { class: 'sheet-ans' }, [el('span', { text: 'Answer' }), el('i', { class: 'short' })])
          : el('p', { class: 'sheet-ans' }, [el('span', { text: 'Answer ' + (q.prefix || '') }), el('i'), q.unit ? el('span', { text: q.unit }) : null]);
        ol.appendChild(el('li', null, [
          mixed && q.calc ? el('p', { class: 'sheet-calc', text: 'Calculator allowed' }) : null,
          el('div', { class: 'qtext', html: q.text }), choiceList(q),
          el('div', { class: 'sheet-work' }), line,
          el('p', { class: 'sheet-marks', text: '[' + q.meta.marks + ']' })
        ]));
      });
      sheet.appendChild(ol);
      root.appendChild(sheet);

      var ms = el('article', { class: 'sheet sheet-ms' });
      ms.appendChild(el('header', { class: 'sheet-head' }, [el('p', { class: 'sheet-kicker', text: 'Mark scheme · Set ' + state.set + ' · ' + tierName() }), el('h1', { text: heading() })]));
      var table = el('table', { class: 'ms-table' });
      table.appendChild(el('thead', null, [el('tr', null, [el('th', { text: 'Q' }), el('th', { text: 'Answer' }), el('th', { text: 'Marks' }), el('th', { text: 'Section' }), el('th', { text: 'Type' })])]));
      var tb = el('tbody');
      qs.forEach(function (q, i) {
        tb.appendChild(el('tr', null, [
          el('td', { text: String(i + 1) }), el('td', { html: answerHtml(q) + (q.tol ? ' <span class="ms-tol">(accept ±' + QSchema.num(q.tol) + ')</span>' : '') }),
          el('td', { text: String(q.meta.marks) }), el('td', { text: q.meta.ref + ' ' + q.meta.section }), el('td', { text: q.meta.ao })
        ]));
      });
      table.appendChild(tb);
      ms.appendChild(table);
      ms.appendChild(el('p', { class: 'sheet-note', text: 'Total ' + total + ' marks. Marks are a guide: 1 for fluency (AO1), 2 for reasoning (AO2) and 3 for problem solving (AO3) unless a question sets its own.' }));
      root.appendChild(ms);

      var ws = el('article', { class: 'sheet sheet-ws' });
      ws.appendChild(el('header', { class: 'sheet-head' }, [el('p', { class: 'sheet-kicker', text: 'Worked solutions · Set ' + state.set + ' · ' + tierName() }), el('h1', { text: heading() })]));
      var wl = el('ol', { class: 'sheet-qs sheet-sol' });
      qs.forEach(function (q) {
        var steps = el('ol', { class: 'sol-steps' });
        q.steps.forEach(function (s) { steps.appendChild(el('li', { html: s })); });
        wl.appendChild(el('li', null, [el('div', { class: 'qtext', html: q.text }), choiceList(q), steps]));
      });
      ws.appendChild(wl);
      root.appendChild(ws);

      function paint() { ms.hidden = !state.ms; ws.hidden = !state.ws; }
      paint();
    });
  }

  function draw() {
    if (state.view !== 'setup' && !selected().length) state.view = 'setup';
    document.body.setAttribute('data-view', state.view);
    if (state.view === 'board') drawBoard();
    else if (state.view === 'paper') drawPaper();
    else drawSetup();
  }

  g.Teach = {
    buildSet: buildSet,
    start: function (node) {
      root = node; state = readState(); writeState(); draw();
      E.onTier(function (t) { state.tier = t; writeState(); draw(); });
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
