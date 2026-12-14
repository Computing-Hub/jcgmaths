/* Visual for 20.3 Plan and elevations: three flat views of one solid. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  function m(n) { return String(Math.round(n * 100) / 100).replace('-', '−'); }
  var LINE = 'stroke:#1d2733;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round', TEAL = '#bfe3dd', GOLD = '#f6cf6b', LILAC = '#e3d9f0', TXT = 'font:700 12px ui-monospace,monospace;text-anchor:middle;fill:#1d2733', DASH = 'fill:none;stroke:#1d2733;stroke-width:1.4;stroke-dasharray:5 4';
  function add(svg, tag, at, txt) { var n = E.svg(tag, at); if (txt != null) n.textContent = txt; svg.appendChild(n); return n; }
  function I(s) { return '<i>' + s + '</i>'; }
  function canvas(W, H, label, max) { return E.svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'bar-svg', style: 'max-width:' + (max || 24) + 'rem;margin:.6rem auto', role: 'img', 'aria-label': label }); }
  function chips(names, onPick) { var row = el('div', 'chip-row'), list = []; names.forEach(function (nm, i) { var c = el('button', 'chip', nm); c.type = 'button'; c.addEventListener('click', function () { onPick(i); }); list.push(c); row.appendChild(c); }); row.mark = function (k) { list.forEach(function (c, i) { c.setAttribute('aria-pressed', i === k ? 'true' : 'false'); }); }; return row; }
  function iso(h, labels) {
    var rows = h.length, cols = h[0].length, w = 15, h2 = 8.5, hz = 17, maxz = 0, r, c, z, o = '';
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) maxz = Math.max(maxz, h[r][c]);
    var ox = 20 + rows * w, oy = 14 + maxz * hz, W = (rows + cols) * w + 40, H = (rows + cols) * h2 + maxz * hz + 44;
    function P(cc, rr, zz) { return (ox + (cc - rr) * w).toFixed(1) + ' ' + (oy + (cc + rr) * h2 - zz * hz).toFixed(1); }
    function face(pts, fill) { return '<path d="M' + pts.join('L') + 'Z" style="fill:' + fill + ';stroke:#1d2733;stroke-width:1.3;stroke-linejoin:round"/>'; }
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) for (z = 0; z < h[r][c]; z++) {
      o += face([P(c, r + 1, z + 1), P(c + 1, r + 1, z + 1), P(c + 1, r + 1, z), P(c, r + 1, z)], '#8fcfc5');     // front face
      o += face([P(c + 1, r, z + 1), P(c + 1, r + 1, z + 1), P(c + 1, r + 1, z), P(c + 1, r, z)], '#5fb3a7');     // side face
      o += face([P(c, r, z + 1), P(c + 1, r, z + 1), P(c + 1, r + 1, z + 1), P(c, r + 1, z + 1)], '#e6f4f1');     // top face
    }
    if (labels !== false) {
      var fx = ox + (cols / 2 - rows) * w - 16, fy = oy + (cols / 2 + rows) * h2 + 20, sx2 = ox + (cols - rows / 2) * w + 16, sy2 = oy + (cols + rows / 2) * h2 + 20;
      o += '<text x="' + fx.toFixed(0) + '" y="' + fy.toFixed(0) + '" style="font:600 10px ui-monospace,monospace;fill:#1d2733;text-anchor:middle">front</text><text x="' + sx2.toFixed(0) + '" y="' + sy2.toFixed(0) + '" style="font:600 10px ui-monospace,monospace;fill:#1d2733;text-anchor:middle">side</text>';
    }
    return '<svg viewBox="0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0) + '" style="display:block;max-width:' + Math.max(9, Math.round(W / 13)) + 'rem;margin:.5rem auto" role="img" aria-label="A solid made of cubes">' + o + '</svg>';
  }
  function flat(cells, caption) {
    var u = 16, rows = cells.length, cols = cells[0].length, o = '', r, c;
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) if (cells[r][c]) o += '<rect x="' + (4 + c * u) + '" y="' + (4 + r * u) + '" width="' + u + '" height="' + u + '" style="fill:#e6f4f1;stroke:#1d2733;stroke-width:1.3"/>';
    return '<svg viewBox="0 0 ' + (cols * u + 8) + ' ' + (rows * u + 8) + '" style="display:inline-block;vertical-align:middle;width:' + ((cols * u + 8) / 16).toFixed(2) + 'rem" role="img" aria-label="' + (caption || 'A view made of squares') + '">' + o + '</svg>';
  }
  function planOf(h) { return h.map(function (row) { return row.map(function (v) { return v > 0; }); }); }
  function frontOf(h) { var cols = h[0].length, mx = [], top = 0, c, r; for (c = 0; c < cols; c++) { mx[c] = 0; for (r = 0; r < h.length; r++) mx[c] = Math.max(mx[c], h[r][c]); top = Math.max(top, mx[c]); } var out = []; for (r = 0; r < top; r++) { out.push(mx.map(function (v) { return v >= top - r; })); } return out; }
  function sideOf(h) { var mx = h.map(function (row) { return Math.max.apply(null, row); }).reverse(), top = Math.max.apply(null, mx), out = [], r; for (r = 0; r < top; r++) out.push(mx.map(function (v) { return v >= top - r; })); return out; }
  function count(cells) { return cells.reduce(function (s, row) { return s + row.filter(Boolean).length; }, 0); }
  function total(h) { return h.reduce(function (s, row) { return s + row.reduce(function (a, v) { return a + v; }, 0); }, 0); }
  ready('views', function (root) {
    var h = [[3, 2], [2, 1]], holder = el('div'), views = el('div'), say = el('p', 'nl-say'), controls = el('div', 'controls');
    [['Back left', 0, 0], ['Back right', 0, 1], ['Front left', 1, 0], ['Front right', 1, 1]].forEach(function (s) { controls.appendChild(E.slider(s[0] + ' stack', 0, 3, h[s[1]][s[2]], function (v) { h[s[1]][s[2]] = v; draw(); })); });
    root.appendChild(controls); root.appendChild(holder); root.appendChild(views); root.appendChild(say);
    function cell(title, cells) { return '<div style="text-align:center"><div style="font:600 .8rem ui-monospace,monospace;margin-bottom:.25rem">' + title + '</div>' + (cells.length ? flat(cells, title) : '—') + '</div>'; }
    function draw() {
      holder.innerHTML = total(h) ? iso(h) : '<p class="nl-say">No cubes yet.</p>';
      views.innerHTML = '<div style="display:flex;justify-content:space-around;align-items:flex-end;gap:.5rem;margin:.4rem 0 .8rem">' + cell('Plan', total(h) ? planOf(h) : []) + cell('Front', frontOf(h)) + cell('Side', sideOf(h)) + '</div>';
      say.textContent = 'The plan is the view from directly above: one square for each stack, with the front at the bottom. The front elevation shows, for each column, the height of the tallest stack in it. The side elevation is the view from the right, so the front of the solid is on its left. Change one stack and see which views change: lowering a stack that stands behind a taller one changes nothing in the front elevation.';
    }
    draw();
  });
})();
