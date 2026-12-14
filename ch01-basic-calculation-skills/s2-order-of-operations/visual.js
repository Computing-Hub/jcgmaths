/* Visuals for 1.2 Order of operations:
   1. "tap the operation that goes first": the student reduces an expression one step at a time
   2. a dot picture showing why 4 + 2 x 6 and (4 + 2) x 6 are different amounts */
(function () {
  'use strict';
  var B = window.Bidmas, NS = 'http://www.w3.org/2000/svg';
  var SYMBOL = { '+': '+', '-': '−', '*': '×', '/': '÷' }, SUP = { 2: '²', 3: '³' };
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  /* ---------- tap the next operation ---------- */
  function tapper(root) {
    var tokens, level = 1, done;
    var bar = el('div', 'controls');
    var levels = el('div', 'ctl ops'); levels.setAttribute('role', 'group'); levels.setAttribute('aria-label', 'Difficulty');
    [[1, 'Four operations'], [2, 'Brackets and indices']].forEach(function (l) {
      var btn = el('button', null, l[1]); btn.type = 'button';
      btn.addEventListener('click', function () { level = l[0]; fresh(); });
      btn.setAttribute('data-level', l[0]); levels.appendChild(btn);
    });
    var again = el('button', 'btn btn-quiet', 'New calculation'); again.type = 'button';
    again.addEventListener('click', function () { fresh(); });
    bar.appendChild(levels); bar.appendChild(again);
    var stage = el('div', 'tap-stage'); stage.setAttribute('aria-live', 'polite');
    var msg = el('p', 'nl-say');
    var working = el('ol', 'tap-working');
    root.appendChild(bar); root.appendChild(stage); root.appendChild(msg); root.appendChild(working);

    function fresh() {
      var seed = Math.floor(Math.random() * 4294967296);
      tokens = B.parse(window.randomExpr(window.Engine.getTier(), window.makeRnd(seed), level));
      done = false; working.innerHTML = '';
      var first = el('li', null, B.show(tokens)); working.appendChild(first);
      msg.textContent = 'Tap the operation that must be done first.';
      Array.prototype.forEach.call(levels.children, function (btn) {
        btn.setAttribute('aria-pressed', Number(btn.getAttribute('data-level')) === level ? 'true' : 'false');
      });
      draw();
    }
    function draw() {
      stage.innerHTML = '';
      tokens.forEach(function (k, i) {
        if (k.t === 'num') stage.appendChild(el('span', 'tok tok-num', B.fnum(k.v)));
        else if (k.t === '(' || k.t === ')') stage.appendChild(el('span', 'tok tok-br', k.t));
        else {
          var btn = el('button', 'tok tok-op' + (k.t === 'pow' ? ' tok-pow' : ''), k.t === 'pow' ? SUP[k.v] : SYMBOL[k.v]);
          btn.type = 'button'; btn.disabled = done;
          btn.setAttribute('aria-label', k.t === 'pow' ? 'power of ' + k.v : { '+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide' }[k.v]);
          btn.addEventListener('click', function () { tap(i, btn); });
          stage.appendChild(btn);
        }
      });
    }
    function tap(i, btn) {
      var want = B.next(tokens), r = B.apply(tokens, want);
      if (i !== want) {
        btn.classList.add('tok-no');
        setTimeout(function () { btn.classList.remove('tok-no'); }, 500);
        msg.innerHTML = '<strong>Not that one yet.</strong> ' + r.why + '.';
        return;
      }
      tokens = r.tokens;
      var li = el('li'); li.innerHTML = '= ' + B.show(tokens) + ' <span class="why">' + r.why + ': ' + r.line + '</span>';
      working.appendChild(li);
      if (tokens.length === 1) { done = true; msg.innerHTML = 'Finished. The answer is <strong>' + B.fnum(tokens[0].v) + '</strong>. Each line of working is shown below.'; }
      else msg.textContent = 'Correct. ' + r.why + '. What is next?';
      draw();
    }
    fresh();
    window.Engine.onTier(fresh);
  }

  /* ---------- dots: a + b x c versus (a + b) x c ---------- */
  function dots(root) {
    var a = 4, bb = 2, c = 6;
    var controls = el('div', 'controls');
    function slider(label, min, max, get, set) {
      var wrap = el('label', 'ctl'), cap = el('span', 'ctl-cap'), range = document.createElement('input');
      range.type = 'range'; range.min = min; range.max = max; range.step = 1; range.value = get();
      function paint() { cap.innerHTML = label + ' <strong>' + get() + '</strong>'; }
      range.addEventListener('input', function () { set(Number(range.value)); paint(); draw(); });
      paint(); wrap.appendChild(cap); wrap.appendChild(range); return wrap;
    }
    controls.appendChild(slider('First number', 1, 6, function () { return a; }, function (v) { a = v; }));
    controls.appendChild(slider('Second number', 1, 6, function () { return bb; }, function (v) { bb = v; }));
    controls.appendChild(slider('Third number', 1, 6, function () { return c; }, function (v) { c = v; }));
    var pair = el('div', 'dot-pair');
    root.appendChild(controls); root.appendChild(pair);

    function picture(title, value, caption, build) {
      var card = el('div', 'dot-card');
      card.appendChild(el('p', 'dot-title', title));
      var S = 17, cols = 12, rows = 8;
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + (cols * S + 6) + ' ' + (rows * S + 6));
      svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', title + ' shown as ' + value + ' dots');
      build(function (col, row, cls) {
        var d = document.createElementNS(NS, 'circle');
        d.setAttribute('cx', 3 + col * S + S / 2); d.setAttribute('cy', 3 + row * S + S / 2); d.setAttribute('r', 6.2);
        d.setAttribute('class', cls); svg.appendChild(d);
      });
      card.appendChild(svg);
      var v = el('p', 'dot-value'); v.innerHTML = '= <strong>' + value + '</strong>'; card.appendChild(v);
      card.appendChild(el('p', 'dot-cap', caption));
      return card;
    }
    function draw() {
      pair.innerHTML = '';
      pair.appendChild(picture(a + ' + ' + bb + ' × ' + c, a + bb * c,
        bb + ' × ' + c + ' is done first: ' + c + ' rows of ' + bb + '. Then ' + a + ' more ' + (a === 1 ? 'dot is' : 'dots are') + ' added.',
        function (dot) {
          for (var i = 0; i < a; i++) dot(i, 0, 'dot-a');
          for (var row = 0; row < c; row++) for (var col = 0; col < bb; col++) dot(col, row + 1.6, 'dot-b');
        }));
      pair.appendChild(picture('(' + a + ' + ' + bb + ') × ' + c, (a + bb) * c,
        'The brackets are done first: ' + a + ' + ' + bb + ' = ' + (a + bb) + ' in every row, and there are ' + c + ' rows.',
        function (dot) {
          for (var row = 0; row < c; row++) for (var col = 0; col < a + bb; col++) dot(col, row + 0.6, col < a ? 'dot-a' : 'dot-b');
        }));
    }
    draw();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var t = document.getElementById('tapper'); if (t) tapper(t);
    var d = document.getElementById('dots'); if (d) dots(d);
  });
})();
