/* Visual for 13.3 Percentage change: original and new amounts side by side. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 1000) / 1000).replace('-', '−'); }
  var RAD = Math.PI / 180, LINE = 'stroke:#1d2733;stroke-width:2.5;stroke-linecap:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', CORAL = '#f3b8a8', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  ready('change', function (root) {
    var orig = 80, p = 25, holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    controls.appendChild(E.slider('Original amount', 1, 10, orig / 20, function (x) { orig = x * 20; draw(); }, function (x) { return x * 20; }));
    controls.appendChild(E.slider('Percentage change', -10, 20, p / 5, function (x) { p = x * 5; draw(); }, function (x) { return (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x * 5) + '%'; }));
    root.appendChild(controls); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var now = orig * (100 + p) / 100, W = 340, H = 120, x0 = 20, scale = 300 / (orig * 2), svg = E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:26rem;margin:.6rem auto', role: 'img', 'aria-label': 'Original and new amounts as bars' });
      add(svg, 'text', { x: x0, y: 14, style: TXT + ';text-anchor:start' }, 'Original: ' + orig + ' (100%)');
      add(svg, 'rect', { x: x0, y: 20, width: orig * scale, height: 26, style: 'fill:' + TEAL + ';stroke:#1d2733;stroke-width:2' });
      add(svg, 'text', { x: x0, y: 72, style: TXT + ';text-anchor:start' }, 'New: ' + m(now) + ' (' + (100 + p) + '%)');
      add(svg, 'rect', { x: x0, y: 78, width: Math.min(orig, now) * scale, height: 26, style: 'fill:' + TEAL + ';stroke:#1d2733;stroke-width:2' });
      if (p !== 0) add(svg, 'rect', { x: x0 + Math.min(orig, now) * scale, y: 78, width: Math.abs(now - orig) * scale, height: 26, style: 'fill:' + (p > 0 ? GOLD : '#fff') + ';stroke:#1d2733;stroke-width:2' + (p < 0 ? ';stroke-dasharray:5 4' : '') });
      holder.innerHTML = ''; holder.appendChild(svg);
      var mult = (100 + p) / 100, backPct = Math.round((orig - now) / now * 1000) / 10;
      label.innerHTML = orig + ' × ' + mult + ' = <strong>' + m(now) + '</strong><br>' + m(now) + ' ÷ ' + mult + ' = <strong>' + orig + '</strong>';
      say.textContent = p === 0 ? 'No change: the multiplier is 1.' : 'A change of ' + (p > 0 ? '+' : '−') + Math.abs(p) + '% means the new amount is ' + (100 + p) + '% of the original, so multiply by ' + mult + '. The change is ' + m(Math.abs(now - orig)) + ', and ' + m(Math.abs(now - orig)) + ' ÷ ' + orig + ' × 100 = ' + Math.abs(p) + '%. To get back to the original, divide by ' + mult + '. That is not a ' + Math.abs(p) + '% change the other way: from ' + m(now) + ' back to ' + orig + ' is a change of ' + m(backPct).replace('−', '−') + '%.';
    }
    draw();
  });
})();
