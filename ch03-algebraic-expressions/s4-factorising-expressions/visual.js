/* Visual for 3.4 Factorising: choose a common factor as the height of the rectangle. */
(function () {
  'use strict';
  var E = window.Engine, Q = window.QHelp;
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function ready(id, fn) { document.addEventListener('DOMContentLoaded', function () { var n = document.getElementById(id); if (n) fn(n); }); }
  function width(root) { return Math.max(280, Math.min(640, root.clientWidth || 640)); }
  // A rectangle split into an x part and a number part. Returns an SVG.
  function areaModel(h, p, q, x, W) {
    var unit = Math.min(26, (W - 60) / (p * x + q)), H = Math.max(46, Math.min(150, h * unit)), w1 = p * x * unit, w2 = q * unit;
    var svg = E.svg("svg", { viewBox: "0 0 " + W + " " + (H + 46), class: "bar-svg", role: "img", "aria-label": "Area model" });
    function text(x0, y0, s, cls) { var t = E.svg("text", { x: x0, y: y0, class: "bar-text " + (cls || "") }); t.textContent = s; svg.appendChild(t); }
    svg.appendChild(E.svg("rect", { x: 40, y: 24, width: w1, height: H, class: "bar-part fill-a" }));
    svg.appendChild(E.svg("rect", { x: 40 + w1, y: 24, width: w2, height: H, class: "bar-part fill-b" }));
    text(40 + w1 / 2, 12, (p === 1 ? "" : p) + "x"); text(40 + w1 + w2 / 2, 12, String(q)); text(20, 24 + H / 2, String(h));
    text(40 + w1 / 2, 24 + H / 2, h * p + "x", "on-fill"); text(40 + w1 + w2 / 2, 24 + H / 2, String(h * q));
    return svg;
  }
  ready('factor', function (root) {
    var P = 12, K = 18, fac = 1, W = width(root);
    var controls = el('div', 'controls');
    controls.appendChild(E.slider('Number of <i>x</i>s', 2, 24, P, function (v) { P = v; fac = 1; draw(); }));
    controls.appendChild(E.slider('Number term', 2, 24, K, function (v) { K = v; fac = 1; draw(); }));
    var chips = el('div', 'chip-row'), holder = el('div'), label = el('p', 'bar-label'), say = el('p', 'nl-say');
    root.appendChild(controls); root.appendChild(chips); root.appendChild(label); root.appendChild(holder); root.appendChild(say);
    function draw() {
      var h = Q.gcd(P, K), common = Q.factors(h);
      chips.innerHTML = ''; chips.appendChild(el('span', 'chooser-label', 'Common factor to take out:'));
      common.forEach(function (c) {
        var btn = el('button', 'chip', String(c)); btn.type = 'button'; btn.setAttribute('aria-pressed', c === fac ? 'true' : 'false');
        btn.addEventListener('click', function () { fac = c; draw(); }); chips.appendChild(btn);
      });
      holder.innerHTML = ''; holder.appendChild(areaModel(fac, P / fac, K / fac, 1, W));
      label.innerHTML = P + '<i>x</i> + ' + K + ' = <strong>' + (fac === 1 ? '' : fac) + '(' + (P / fac === 1 ? '' : P / fac) + '<i>x</i> + ' + K / fac + ')</strong>';
      say.textContent = h === 1 ? P + ' and ' + K + ' share no factor except 1, so this expression cannot be factorised.' : fac === h ? 'Fully factorised: ' + h + ' is the highest common factor, so nothing more can come out of the bracket.' : 'The area is still ' + P + 'x + ' + K + ', but ' + P / fac + ' and ' + K / fac + ' still share a factor. Choose a bigger common factor.';
    }
    draw();
  });
})();
