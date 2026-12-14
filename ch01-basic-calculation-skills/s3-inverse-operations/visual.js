/* Visual for 1.3 Inverse operations: a two-step number machine that runs
   forwards, with the reverse machine underneath undoing it step by step. */
(function () {
  'use strict';
  var M = '−';
  var OPS = [
    { label: '+ 3', inv: M + ' 3', fn: function (x) { return x + 3; } },
    { label: '+ 7', inv: M + ' 7', fn: function (x) { return x + 7; } },
    { label: M + ' 4', inv: '+ 4', fn: function (x) { return x - 4; } },
    { label: M + ' 6', inv: '+ 6', fn: function (x) { return x - 6; } },
    { label: '× 2', inv: '÷ 2', fn: function (x) { return x * 2; } },
    { label: '× 4', inv: '÷ 4', fn: function (x) { return x * 4; } },
    { label: '× 5', inv: '÷ 5', fn: function (x) { return x * 5; } },
    { label: '÷ 2', inv: '× 2', fn: function (x) { return x / 2; } }
  ];
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function f(n) { var v = Math.round(n * 100) / 100; return (v < 0 ? M : '') + Math.abs(v); }

  function machine(root) {
    var input = 9, first = 5, second = 3;
    var controls = el('div', 'controls');
    function picker(label, get, set) {
      var wrap = el('label', 'ctl'), cap = el('span', 'ctl-cap', label), sel = document.createElement('select');
      OPS.forEach(function (o, i) { var opt = el('option', null, o.label); opt.value = i; sel.appendChild(opt); });
      sel.value = get();
      sel.addEventListener('change', function () { set(Number(sel.value)); draw(); });
      wrap.appendChild(cap); wrap.appendChild(sel); return wrap;
    }
    var slide = el('label', 'ctl'), cap = el('span', 'ctl-cap'), range = document.createElement('input');
    range.type = 'range'; range.min = 1; range.max = 12; range.step = 1; range.value = input;
    range.addEventListener('input', function () { input = Number(range.value); draw(); });
    slide.appendChild(cap); slide.appendChild(range);
    controls.appendChild(slide);
    controls.appendChild(picker('First machine', function () { return first; }, function (v) { first = v; }));
    controls.appendChild(picker('Second machine', function () { return second; }, function (v) { second = v; }));
    var stage = el('div', 'machines'); stage.setAttribute('aria-live', 'polite');
    var say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(stage); root.appendChild(say);

    function row(cls, label, cells) {
      var wrap = el('div');
      wrap.appendChild(el('p', 'mrow-label', label));
      var r = el('div', 'mrow ' + cls);
      cells.forEach(function (c, i) {
        if (i) r.appendChild(el('span', 'marrow', '→'));
        r.appendChild(el('span', c.box ? 'mbox' : 'mval' + (c.hi ? ' in' : ''), c.text));
      });
      wrap.appendChild(r); return wrap;
    }
    function draw() {
      var a = OPS[first], b = OPS[second], mid = a.fn(input), out = b.fn(mid);
      cap.innerHTML = 'Starting number <strong>' + input + '</strong>';
      stage.innerHTML = '';
      stage.appendChild(row('fwd', 'Forwards', [{ text: f(input), hi: true }, { text: a.label, box: true }, { text: f(mid) }, { text: b.label, box: true }, { text: f(out) }]));
      stage.appendChild(row('back', 'Backwards: inverse operations, in reverse order', [{ text: f(out) }, { text: b.inv, box: true }, { text: f(mid) }, { text: a.inv, box: true }, { text: f(input), hi: true }]));
      say.textContent = 'The second machine (' + b.label + ') was used last, so its inverse (' + b.inv + ') is used first. Then ' + a.inv + ' undoes ' + a.label + ' and you are back at ' + input + '.';
    }
    draw();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var m = document.getElementById('machine'); if (m) machine(m);
  });
})();
