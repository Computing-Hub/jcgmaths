/* Shared engine for every page: page shell, tier switch, home and chapter
   listings, step-by-step reveals, the practice runner with walkthroughs,
   the maths keypad, answer checking and on-device progress.
   Pages load data/curriculum.js and engine/rnd.js before this file. */
(function () {
  'use strict';

  var ROOT = new URL('..', document.currentScript.src).href;
  var CUR = window.CURRICULUM;
  var SECURE_STREAK = 5;

  /* ---------- storage (device only, no personal data) ---------- */
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem('jcgm:' + k); return v === null ? d : JSON.parse(v); }
      catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem('jcgm:' + k, JSON.stringify(v)); } catch (e) { /* private mode */ }
    }
  };

  /* ---------- tier ---------- */
  var tier = store.get('tier', 'F') === 'H' ? 'H' : 'F';
  var tierListeners = [];
  function setTier(t) {
    tier = t;
    store.set('tier', t);
    document.documentElement.setAttribute('data-tier', t);
    tierListeners.forEach(function (fn) { fn(t); });
  }
  function onTier(fn) { tierListeners.push(fn); }
  document.documentElement.setAttribute('data-tier', tier);

  /* ---------- small helpers ---------- */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'html') n.innerHTML = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function chapterByN(n) { return CUR.chapters.filter(function (c) { return c.n === n; })[0]; }
  function inTier(sec, t) { return sec.tier === 'B' || sec.tier === t; }
  function chapterInTier(ch, t) { return t === 'H' || ch.f !== null; }
  function chapterNo(ch, t) { return t === 'H' ? ch.n : ch.f; }
  function visibleSections(ch, t) { return ch.sections.filter(function (s) { return inTier(s, t); }); }
  function sectionNo(ch, sec, t) { return visibleSections(ch, t).indexOf(sec) + 1; }
  function chapterUrl(ch) { return ROOT + ch.slug + '/index.html'; }
  function sectionUrl(ch, sec) { return ROOT + ch.slug + '/' + sec.slug + '/index.html'; }
  function hasBuilt(ch) { return ch.sections.some(function (s) { return s.built; }); }
  function progressKey(ch, sec) { return 'p:' + ch.n + '.' + sec.pos; }
  function sectionSecured(ch, sec) {
    var p = store.get(progressKey(ch, sec), null);
    if (!p || !p.bands) return false;
    var ids = Object.keys(p.bands);
    return ids.length >= 3 && ids.every(function (id) { return p.bands[id].secured; });
  }

  /* ---------- page shell ---------- */
  function shell(crumbs) {
    var header = el('header', { class: 'site-header' });
    var brand = el('a', { class: 'brand', href: ROOT + 'index.html' }, [
      el('span', { class: 'brand-mark', 'aria-hidden': 'true', text: '∑' }),
      el('span', { text: 'GCSE Maths' })
    ]);
    var nav = el('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' });
    (crumbs || []).forEach(function (c) {
      nav.appendChild(el('span', { class: 'crumb-sep', 'aria-hidden': 'true', text: '/' }));
      nav.appendChild(c.href ? el('a', { href: c.href, text: c.text }) : el('span', { text: c.text }));
    });
    var toggle = el('div', { class: 'tier-toggle', role: 'group', 'aria-label': 'Tier' });
    ['F', 'H'].forEach(function (t) {
      var b = el('button', {
        type: 'button', 'data-t': t, text: t === 'F' ? 'Foundation' : 'Higher',
        onclick: function () { setTier(t); }
      });
      toggle.appendChild(b);
    });
    function paint() {
      Array.prototype.forEach.call(toggle.children, function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-t') === tier ? 'true' : 'false');
      });
    }
    paint(); onTier(paint);
    header.appendChild(brand); header.appendChild(nav); header.appendChild(toggle);
    document.body.insertBefore(header, document.body.firstChild);

    document.body.appendChild(el('footer', { class: 'site-footer' }, [
      el('p', { text: 'Follows the OCR GCSE (9–1) Mathematics J560 specification. An independent, free resource. Progress is saved on this device only.' })
    ]));
  }

  /* ---------- home ---------- */
  function chapterCard(ch) {
    var secs = visibleSections(ch, tier);
    var built = secs.filter(function (s) { return s.built; }).length;
    var d = el('details', { class: 'chapter' + (built ? ' has-built' : '') });
    var sum = el('summary', null, [
      el('span', { class: 'ch-no', text: String(chapterNo(ch, tier)) }),
      el('span', { class: 'ch-title', text: ch.title }),
      el('span', { class: 'ch-count', text: built ? built + ' of ' + secs.length + ' ready' : secs.length + ' sections' })
    ]);
    d.appendChild(sum);
    var ol = el('ol', { class: 'sec-list' });
    secs.forEach(function (s) {
      var li = el('li');
      if (s.built) {
        li.appendChild(el('a', { href: sectionUrl(ch, s), text: s.title }));
        if (sectionSecured(ch, s)) li.appendChild(el('span', { class: 'tick', title: 'All three practice bands secured', text: '✓' }));
      } else {
        li.appendChild(el('span', { class: 'soon', text: s.title }));
      }
      if (s.tier === 'H' && ch.f !== null) li.appendChild(el('span', { class: 'tag-h', text: 'H' }));
      ol.appendChild(li);
    });
    d.appendChild(ol);
    if (built) d.appendChild(el('a', { class: 'ch-link', href: chapterUrl(ch), text: 'Chapter overview' }));
    if (built) d.open = true;
    return d;
  }

  function renderHome(root) {
    var mode = store.get('homeMode', 'strand');
    function draw() {
      root.innerHTML = '';
      var bar = el('div', { class: 'view-toggle', role: 'group', 'aria-label': 'Group chapters by' });
      [['strand', 'By topic area'], ['order', 'Teaching order']].forEach(function (m) {
        bar.appendChild(el('button', {
          type: 'button', text: m[1], 'aria-pressed': mode === m[0] ? 'true' : 'false',
          onclick: function () { mode = m[0]; store.set('homeMode', mode); draw(); }
        }));
      });
      root.appendChild(bar);
      var chapters = CUR.chapters.filter(function (c) { return chapterInTier(c, tier); });
      if (mode === 'order') {
        var list = el('div', { class: 'chapter-list' });
        chapters.forEach(function (c) { list.appendChild(chapterCard(c)); });
        root.appendChild(list);
      } else {
        CUR.strands.forEach(function (s) {
          var mine = chapters.filter(function (c) { return c.strand === s.id; });
          if (!mine.length) return;
          var sec = el('section', { class: 'strand strand-' + s.id });
          sec.appendChild(el('h2', { text: s.name }));
          var list = el('div', { class: 'chapter-list' });
          mine.forEach(function (c) { list.appendChild(chapterCard(c)); });
          sec.appendChild(list);
          root.appendChild(sec);
        });
      }
    }
    draw(); onTier(draw);
  }

  /* ---------- chapter page ---------- */
  function renderChapter(n, root) {
    var ch = chapterByN(n);
    shell([{ text: ch.title }]);
    function draw() {
      root.innerHTML = '';
      if (!chapterInTier(ch, tier)) {
        root.appendChild(el('p', { class: 'notice', text: 'This chapter is Higher tier only. Switch to Higher to see it.' }));
        return;
      }
      root.appendChild(el('p', { class: 'eyebrow', text: 'Chapter ' + chapterNo(ch, tier) }));
      var ol = el('ol', { class: 'sec-cards' });
      visibleSections(ch, tier).forEach(function (s) {
        var body = [
          el('span', { class: 'sec-no', text: chapterNo(ch, tier) + '.' + sectionNo(ch, s, tier) }),
          el('span', { class: 'sec-title', text: s.title }),
          el('span', { class: 'sec-state', text: s.built ? (sectionSecured(ch, s) ? 'Secured ✓' : 'Start') : 'Coming soon' })
        ];
        var li = el('li');
        li.appendChild(s.built ? el('a', { href: sectionUrl(ch, s) }, body) : el('div', { class: 'soon' }, body));
        ol.appendChild(li);
      });
      root.appendChild(ol);
    }
    draw(); onTier(draw);
  }

  /* ---------- step-by-step reveal ---------- */
  // Hides the items of an <ol> and reveals them one at a time.
  function stepper(ol, onDone) {
    var items = Array.prototype.slice.call(ol.children);
    var shown = 0;
    var bar = el('div', { class: 'step-bar' });
    var next = el('button', { type: 'button', class: 'btn', text: 'Next step' });
    var all = el('button', { type: 'button', class: 'btn btn-quiet', text: 'Show all' });
    var reset = el('button', { type: 'button', class: 'btn btn-quiet', text: 'Hide steps' });
    var count = el('span', { class: 'step-count', 'aria-live': 'polite' });
    function paint() {
      items.forEach(function (li, i) { li.hidden = i >= shown; });
      next.hidden = all.hidden = shown >= items.length;
      reset.hidden = shown === 0;
      next.textContent = shown === 0 ? 'Show first step' : 'Next step';
      count.textContent = shown ? 'Step ' + shown + ' of ' + items.length : '';
      if (shown >= items.length && onDone) onDone();
    }
    next.addEventListener('click', function () { shown++; paint(); });
    all.addEventListener('click', function () { shown = items.length; paint(); });
    reset.addEventListener('click', function () { shown = 0; paint(); });
    bar.appendChild(next); bar.appendChild(all); bar.appendChild(reset); bar.appendChild(count);
    ol.parentNode.insertBefore(bar, ol.nextSibling);
    paint();
    return { showAll: function () { shown = items.length; paint(); } };
  }
  function initSteps(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll('ol[data-steps]'), function (ol) { stepper(ol); });
  }

  /* ---------- answers ---------- */
  // Accepts 12, -12, −12, 1,200, 3.5, 7/2 and "£" or units typed by habit.
  function parseAnswer(str) {
    var s = String(str).replace(/−/g, '-').replace(/[\s,£°]/g, '').replace(/[a-zA-Z%]+$/, '');
    if (!s) return NaN;
    var m = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
    if (m) return Number(m[2]) === 0 ? NaN : Number(m[1]) / Number(m[2]);
    return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : NaN;
  }
  function sameNumber(a, b) { return Math.abs(a - b) < 1e-9; }
  // Accepts 3/4, -3/4, 7 and mixed numbers typed with a space: 1 3/4. Returns { n, d } or null.
  function parseFraction(str) {
    var s = String(str).replace(/−/g, '-').replace(/\s+/g, ' ').trim();
    var m = s.match(/^(-?)(\d+) (\d+)\/(\d+)$/);
    if (m) return Number(m[4]) === 0 ? null : { n: (m[1] ? -1 : 1) * (Number(m[2]) * Number(m[4]) + Number(m[3])), d: Number(m[4]), mixed: true };
    m = s.match(/^(-?\d+)\/(\d+)$/);
    if (m) return Number(m[2]) === 0 ? null : { n: Number(m[1]), d: Number(m[2]) };
    m = s.match(/^-?\d+$/);
    return m ? { n: Number(s), d: 1 } : null;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }

  /* ---------- practice runner ---------- */
  /* bands: [{ id, label, ao, blurb, gens: [fn(tier, rnd) -> question] }]
     question: { text, kind: 'number' | 'choice', answer, choices?, unit?, calc?, steps: [html], hint?(given) } */
  function practice(root, bands, key) {
    var saved = store.get(key, { bands: {} });
    var active = 0;
    var q = null, attempts = 0, settled = false, genIndex = {};

    function bandState(id) {
      if (!saved.bands[id]) saved.bands[id] = { streak: 0, secured: false, done: 0 };
      return saved.bands[id];
    }
    bands.forEach(function (b) { bandState(b.id); genIndex[b.id] = Math.floor(Math.random() * b.gens.length); });
    function persist() { store.set(key, saved); }

    var tabs = el('div', { class: 'tabs', role: 'tablist' });
    var card = el('div', { class: 'qcard' });
    root.appendChild(tabs); root.appendChild(card);

    function drawTabs() {
      tabs.innerHTML = '';
      bands.forEach(function (b, i) {
        var st = bandState(b.id);
        var dots = el('span', { class: 'dots', 'aria-hidden': 'true' });
        for (var d = 0; d < SECURE_STREAK; d++) dots.appendChild(el('i', { class: st.secured || d < st.streak ? 'on' : '' }));
        tabs.appendChild(el('button', {
          type: 'button', role: 'tab', 'aria-selected': i === active ? 'true' : 'false',
          class: st.secured ? 'secured' : '',
          onclick: function () { active = i; drawTabs(); newQuestion(); }
        }, [
          el('span', { class: 'tab-label', text: b.label }),
          el('span', { class: 'tab-ao', text: b.ao }),
          dots,
          el('span', { class: 'sr-only', text: st.secured ? ' secured' : ' ' + st.streak + ' of ' + SECURE_STREAK + ' in a row' })
        ]));
      });
    }

    function newQuestion() {
      var b = bands[active];
      genIndex[b.id] = (genIndex[b.id] + 1) % b.gens.length;
      var seed = Math.floor(Math.random() * 4294967296);
      q = b.gens[genIndex[b.id]](tier, window.makeRnd(seed));
      attempts = 0; settled = false;
      drawQuestion();
    }

    function drawQuestion() {
      var b = bands[active];
      card.innerHTML = '';
      card.appendChild(el('div', { class: 'qmeta' }, [
        el('span', { class: 'calc ' + (q.calc ? 'calc-yes' : 'calc-no'), text: q.calc ? 'Calculator allowed' : 'Non-calculator' }),
        el('span', { class: 'qblurb', text: b.blurb })
      ]));
      card.appendChild(el('div', { class: 'qtext', html: q.text }));

      var feedback = el('div', { class: 'feedback', 'aria-live': 'polite' });
      var walk = el('div', { class: 'walk', hidden: '' });
      var actions = el('div', { class: 'qactions' });
      var showBtn = el('button', { type: 'button', class: 'btn btn-quiet', text: 'Show me how' });
      var nextBtn = el('button', { type: 'button', class: 'btn btn-primary', text: 'Next question', hidden: '' });
      var input, choiceBtns = [];

      function lock() {
        if (input) input.disabled = true;
        choiceBtns.forEach(function (c) { c.disabled = true; });
        var kp = card.querySelector('.keypad'); if (kp) kp.hidden = true;
        var chk = card.querySelector('.check'); if (chk) chk.disabled = true;
        nextBtn.hidden = false;
      }
      function mark(correct, given) {
        var st = bandState(b.id);
        if (correct) {
          if (!settled) {
            st.done++;
            st.streak = attempts === 0 ? st.streak + 1 : st.streak;
            if (st.streak >= SECURE_STREAK) st.secured = true;
            persist(); drawTabs();
          }
          settled = true;
          feedback.className = 'feedback good';
          feedback.textContent = attempts === 0
            ? (st.streak >= SECURE_STREAK ? 'Correct. That’s ' + SECURE_STREAK + ' in a row: this band is secured.' : 'Correct.')
            : 'Correct this time. Check the method to see where the first attempt went wrong.';
          lock(); nextBtn.focus();
        } else {
          attempts++;
          if (!settled) { st.streak = 0; persist(); drawTabs(); }
          var hint = q.hint ? q.hint(given) : null;
          feedback.className = 'feedback bad';
          feedback.innerHTML = '<strong>Not yet.</strong> ' + (hint || 'Have another look, or press “Show me how”.');
          if (attempts >= 2) showBtn.classList.add('btn-nudge');
        }
      }

      if (q.kind === 'choice') {
        var group = el('div', { class: 'choices' });
        q.choices.forEach(function (c, i) {
          var btn = el('button', {
            type: 'button', class: 'choice', html: c,
            onclick: function () {
              if (i === q.answer) { btn.classList.add('right'); mark(true, i); }
              else { btn.classList.add('wrong'); btn.disabled = true; mark(false, i); }
            }
          });
          choiceBtns.push(btn); group.appendChild(btn);
        });
        card.appendChild(group);
      } else {
        input = el('input', { type: 'text', inputmode: 'none', autocomplete: 'off', 'aria-label': 'Your answer', class: 'ans' });
        var form = el('form', { class: 'answer' }, [
          el('label', { class: 'ans-wrap' }, [
            q.prefix ? el('span', { class: 'unit', text: q.prefix }) : null,
            input,
            q.unit ? el('span', { class: 'unit', text: q.unit }) : null
          ]),
          el('button', { type: 'submit', class: 'btn btn-primary check', text: 'Check' })
        ]);
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          if (q.kind === 'fraction') {
            var fr = parseFraction(input.value);
            if (!fr) {
              feedback.className = 'feedback bad';
              feedback.textContent = 'Type a fraction like 3/4. For a mixed number leave a space: 1 3/4.';
              return;
            }
            if (q.mixed && !fr.mixed && fr.d !== 1) {
              feedback.className = 'feedback bad';
              feedback.textContent = 'Give your answer as a mixed number: the whole number, a space, then the fraction. For example 2 1/3.';
              return;
            }
            if (q.improper && fr.mixed) {
              feedback.className = 'feedback bad';
              feedback.textContent = 'Give your answer as an improper fraction, for example 7/3.';
              return;
            }
            var equal = fr.n * q.answer.d === q.answer.n * fr.d;
            if (equal && q.simplest !== false && gcd(fr.n, fr.d) !== 1) {
              attempts++;
              feedback.className = 'feedback bad';
              feedback.innerHTML = '<strong>Nearly.</strong> Your fraction has the right value. Now simplify it fully.';
              return;
            }
            mark(equal, fr.n / fr.d);
            return;
          }
          if (q.decimal && /\//.test(input.value)) {
            feedback.className = 'feedback bad';
            feedback.textContent = 'Give your answer as a decimal, not a fraction.';
            return;
          }
          var v = parseAnswer(input.value);
          if (isNaN(v)) {
            feedback.className = 'feedback bad';
            feedback.textContent = 'Type a number, for example −7 or 3/4.';
            return;
          }
          mark(q.tol ? Math.abs(v - q.answer) <= q.tol : sameNumber(v, q.answer), v);
        });
        card.appendChild(form);
        card.appendChild(keypad(input, form, q.kind === 'fraction'));
      }

      card.appendChild(feedback);

      var ol = el('ol', { class: 'steps' });
      q.steps.forEach(function (s) { ol.appendChild(el('li', { html: s })); });
      walk.appendChild(el('h4', { text: 'Method for this question' }));
      walk.appendChild(ol);
      card.appendChild(walk);
      var walker = null;
      showBtn.addEventListener('click', function () {
        showBtn.hidden = true;
        walk.hidden = false;
        if (!settled) {
          // Seeing the method before answering ends the attempt for this question.
          var st = bandState(b.id); st.streak = 0; persist(); drawTabs();
        }
        if (!walker) walker = stepper(ol, function () { if (!settled) { settled = true; lock(); } });
        if (settled) walker.showAll();
      });
      nextBtn.addEventListener('click', newQuestion);
      actions.appendChild(showBtn); actions.appendChild(nextBtn);
      card.appendChild(actions);
    }

    drawTabs(); newQuestion();
    onTier(function () { newQuestion(); });
  }

  /* ---------- on-screen maths keypad ---------- */
  function keypad(input, form, forFractions) {
    var keys = ['7', '8', '9', '⌫', '4', '5', '6', '−', '1', '2', '3', '/', '0', forFractions ? 'space' : '.'];
    var pad = el('div', { class: 'keypad', 'aria-label': 'Number keypad' });
    keys.forEach(function (k) {
      pad.appendChild(el('button', {
        type: 'button', text: k, 'aria-label': k === '⌫' ? 'Delete' : k === '−' ? 'Minus' : k,
        onclick: function () {
          if (k === '⌫') input.value = input.value.slice(0, -1);
          else input.value += k === 'space' ? ' ' : k;
          input.focus();
        }
      }));
    });
    return pad;
  }

  /* ---------- "I can" checklist ---------- */
  function initIcan(root, key) {
    var list = (root || document).querySelector('[data-ican]');
    if (!list) return;
    var saved = store.get(key + ':ican', []);
    Array.prototype.forEach.call(list.children, function (li, i) {
      var id = 'ican' + i;
      var box = el('input', { type: 'checkbox', id: id });
      box.checked = saved.indexOf(i) !== -1;
      box.addEventListener('change', function () {
        saved = saved.filter(function (x) { return x !== i; });
        if (box.checked) saved.push(i);
        store.set(key + ':ican', saved);
      });
      var label = el('label', { for: id });
      while (li.firstChild) label.appendChild(li.firstChild);
      li.appendChild(box); li.appendChild(label);
    });
  }

  /* ---------- section page ---------- */
  function section(opts) {
    var ch = chapterByN(opts.chapter);
    var sec = ch.sections[opts.pos - 1];
    shell([{ text: ch.title, href: chapterUrl(ch) }, { text: sec.title }]);

    var eyebrow = document.querySelector('[data-eyebrow]');
    function paintEyebrow() {
      if (!eyebrow) return;
      eyebrow.textContent = inTier(sec, tier) && chapterInTier(ch, tier)
        ? 'Chapter ' + chapterNo(ch, tier) + ' · Section ' + sectionNo(ch, sec, tier)
        : 'Higher tier only';
    }
    paintEyebrow(); onTier(paintEyebrow);

    initSteps(document);
    var key = progressKey(ch, sec);
    var pr = document.querySelector('[data-practice]');
    if (pr && opts.bands) practice(pr, opts.bands, key);
    initIcan(document, key);

    // previous / next built section in this chapter
    var navEl = document.querySelector('[data-secnav]');
    if (navEl) {
      var built = ch.sections.filter(function (s) { return s.built; });
      var i = built.indexOf(sec);
      if (built[i - 1]) navEl.appendChild(el('a', { class: 'btn btn-quiet', href: sectionUrl(ch, built[i - 1]), text: '← ' + built[i - 1].title }));
      navEl.appendChild(el('a', { class: 'btn btn-quiet', href: chapterUrl(ch), text: 'Chapter overview' }));
      if (built[i + 1]) navEl.appendChild(el('a', { class: 'btn btn-quiet', href: sectionUrl(ch, built[i + 1]), text: built[i + 1].title + ' →' }));
    }
  }

  /* ---------- helpers for section visuals ---------- */
  // A labelled range slider. onChange is called after the value updates.
  function slider(label, min, max, value, onChange, format) {
    var wrap = el('label', { class: 'ctl' }), cap = el('span', { class: 'ctl-cap' });
    var range = el('input', { type: 'range', min: min, max: max, step: 1 });
    range.value = value;
    function paint() { cap.innerHTML = label + ' <strong>' + (format ? format(Number(range.value)) : range.value) + '</strong>'; }
    range.addEventListener('input', function () { paint(); onChange(Number(range.value)); });
    paint(); wrap.appendChild(cap); wrap.appendChild(range);
    wrap.set = function (v) { range.value = v; paint(); };
    return wrap;
  }
  function svgEl(tag, attrs) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  // A small graph plotter for section visuals.
  // plot({ xmin, xmax, ymin, ymax, width, height }) returns { svg, curve, line, hline, vline, point, label, sx, sy }.
  function plot(o) {
    var W = o.width || 320, H = o.height || 260, pad = 30;
    function sx(x) { return pad + (x - o.xmin) / (o.xmax - o.xmin) * (W - 2 * pad); }
    function sy(y) { return H - pad - (y - o.ymin) / (o.ymax - o.ymin) * (H - 2 * pad); }
    var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg plot-svg', role: 'img', 'aria-label': o.label || 'Graph' });
    var clip = 'clip' + Math.floor(Math.random() * 1e9), defs = svgEl('defs'), cp = svgEl('clipPath', { id: clip });
    cp.appendChild(svgEl('rect', { x: pad, y: pad, width: W - 2 * pad, height: H - 2 * pad })); defs.appendChild(cp); svg.appendChild(defs);
    var xs = o.xstep || 1, ys = o.ystep || 1, v, t;
    for (v = Math.ceil(o.xmin / xs) * xs; v <= o.xmax + 1e-9; v += xs) {
      svg.appendChild(svgEl('line', { x1: sx(v), y1: sy(o.ymin), x2: sx(v), y2: sy(o.ymax), class: Math.abs(v) < 1e-9 ? 'plot-axis' : 'plot-grid' }));
      if (Math.abs(v) > 1e-9 && Math.round(v / xs) % (o.xlabel || 1) === 0) { t = svgEl('text', { x: sx(v), y: Math.min(H - 6, Math.max(pad + 10, sy(0) + 13)), class: 'plot-num' }); t.textContent = String(Math.round(v * 100) / 100).replace('-', '−'); svg.appendChild(t); }
    }
    for (v = Math.ceil(o.ymin / ys) * ys; v <= o.ymax + 1e-9; v += ys) {
      svg.appendChild(svgEl('line', { x1: sx(o.xmin), y1: sy(v), x2: sx(o.xmax), y2: sy(v), class: Math.abs(v) < 1e-9 ? 'plot-axis' : 'plot-grid' }));
      if (Math.abs(v) > 1e-9 && Math.round(v / ys) % (o.ylabel || 1) === 0) { t = svgEl('text', { x: Math.max(pad - 4, Math.min(W - 12, sx(0) - 5)), y: sy(v) + 4, class: 'plot-num', style: 'text-anchor:end' }); t.textContent = String(Math.round(v * 100) / 100).replace('-', '−'); svg.appendChild(t); }
    }
    var api = {
      svg: svg, sx: sx, sy: sy,
      curve: function (fn, cls) {
        var d = '', n = 160, pen = false;
        for (var i = 0; i <= n; i++) { var x = o.xmin + (o.xmax - o.xmin) * i / n, y = fn(x); if (!isFinite(y) || Math.abs(y) > 1e6) { pen = false; continue; } d += (pen ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(y).toFixed(1); pen = true; }
        svg.appendChild(svgEl('path', { d: d, class: 'plot-curve ' + (cls || ''), 'clip-path': 'url(#' + clip + ')' })); return api;
      },
      line: function (x1, y1, x2, y2, cls) { svg.appendChild(svgEl('line', { x1: sx(x1), y1: sy(y1), x2: sx(x2), y2: sy(y2), class: cls || 'plot-dash', 'clip-path': 'url(#' + clip + ')' })); return api; },
      point: function (x, y, cls) { if (x >= o.xmin && x <= o.xmax && y >= o.ymin && y <= o.ymax) svg.appendChild(svgEl('circle', { cx: sx(x), cy: sy(y), r: 5, class: cls || 'plot-point' })); return api; },
      label: function (x, y, text, cls) { var n = svgEl('text', { x: sx(x), y: sy(y), class: 'plot-label ' + (cls || '') }); n.textContent = text; svg.appendChild(n); return api; }
    };
    return api;
  }

  window.Engine = {
    plot: plot, slider: slider, svg: svgEl, parseFraction: parseFraction,
    shell: shell, renderHome: renderHome, renderChapter: renderChapter, section: section,
    stepper: stepper, parseAnswer: parseAnswer, onTier: onTier,
    getTier: function () { return tier; }, el: el
  };
})();
