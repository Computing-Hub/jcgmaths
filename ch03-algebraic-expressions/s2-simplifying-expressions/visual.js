/* Visual for 3.2 Simplifying expressions: x-tiles and unit tiles collected into like terms. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  ready('tiles', function (root) {
    var a = 3, bb = 2, c = 2, d = 4;
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('<i>x</i> tiles in first group', 0, 5, a, function (v) { a = v; draw(); }));
    controls.appendChild(E.slider('Ones in first group', 0, 6, bb, function (v) { bb = v; draw(); }));
    controls.appendChild(E.slider('<i>x</i> tiles in second group', 0, 5, c, function (v) { c = v; draw(); }));
    controls.appendChild(E.slider('Ones in second group', 0, 6, d, function (v) { d = v; draw(); }));
    var stage = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(label); root.appendChild(stage); root.appendChild(say);
    function group(xs, ones, title) {
      var g = el('div', 'tile-group'); g.appendChild(el('p', 'bar-caption', title));
      var row = el('div', 'tile-row'), i;
      for (i = 0; i < xs; i++) row.appendChild(el('span', 'tile-x', '<i>x</i>'));
      for (i = 0; i < ones; i++) row.appendChild(el('span', 'tile-1', '1'));
      if (!xs && !ones) row.appendChild(el('span', 'soon', 'nothing'));
      g.appendChild(row); return g;
    }
    function draw() {
      stage.innerHTML = '';
      stage.appendChild(group(a, bb, 'First group')); stage.appendChild(group(c, d, 'Second group')); stage.appendChild(group(a + c, bb + d, 'Collected: like tiles together'));
      label.innerHTML = Q.expr([[a, 'x'], [bb, '']]) + ' &nbsp;+&nbsp; ' + Q.expr([[c, 'x'], [d, '']]) + ' = <strong>' + Q.expr([[a + c, 'x'], [bb + d, '']]) + '</strong>';
      say.textContent = 'An x tile has an unknown length, so it can never be swapped for ones. x tiles are counted with x tiles and ones with ones: that is collecting like terms.';
    }
    draw();
  });
})();
