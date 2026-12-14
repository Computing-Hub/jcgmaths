/* A tiny order-of-operations engine used by both the visual and the questions.
   An expression is a list of tokens: numbers, + - * /, brackets, and ^n (a power
   written after a number or a closing bracket).
   Bidmas.parse("3 + 4 * (5 - 2)^2") -> tokens
   Bidmas.next(tokens)               -> index of the operation that must be done next
   Bidmas.apply(tokens, index)       -> { tokens, line, why }   one step of working
   Bidmas.solve(tokens)              -> { value, steps: [{ before, after, line, why }] } */
(function (g) {
  'use strict';
  var M = '−';
  var SYMBOL = { '+': '+', '-': M, '*': '×', '/': '÷' };
  var SUP = { 2: '²', 3: '³' };
  function fnum(n) { return (n < 0 ? M : '') + Math.abs(n); }

  function parse(str) {
    var out = [], re = /\s*(\d+|\^\d|[-+*/()])/g, m;
    while ((m = re.exec(str))) {
      var t = m[1];
      if (/^\d+$/.test(t)) out.push({ t: 'num', v: Number(t) });
      else if (t[0] === '^') out.push({ t: 'pow', v: Number(t[1]) });
      else if (t === '(' || t === ')') out.push({ t: t });
      else out.push({ t: 'op', v: t });
    }
    return out;
  }

  function show(tokens) {
    var s = '';
    tokens.forEach(function (k, i) {
      if (k.t === 'num') {
        // a negative number in the middle of a calculation is shown in brackets
        var prev = tokens[i - 1], next = tokens[i + 1];
        var wrap = k.v < 0 && ((prev && prev.t === 'op') || (next && next.t === 'pow'));
        s += wrap ? '(' + fnum(k.v) + ')' : fnum(k.v);
      } else if (k.t === 'op') s += ' ' + SYMBOL[k.v] + ' ';
      else if (k.t === 'pow') s += SUP[k.v];
      else s += k.t;
    });
    return s;
  }

  // The innermost pair of brackets, or the whole expression if there are none.
  function scope(tokens) {
    var close = -1;
    for (var i = 0; i < tokens.length; i++) if (tokens[i].t === ')') { close = i; break; }
    if (close === -1) return { from: 0, to: tokens.length - 1, inBrackets: false };
    var open = close;
    while (tokens[open].t !== '(') open--;
    return { from: open + 1, to: close - 1, inBrackets: true };
  }

  function next(tokens) {
    var sc = scope(tokens), i;
    for (i = sc.from; i <= sc.to; i++) if (tokens[i].t === 'pow') return i;
    for (i = sc.from; i <= sc.to; i++) if (tokens[i].t === 'op' && (tokens[i].v === '*' || tokens[i].v === '/')) return i;
    for (i = sc.from; i <= sc.to; i++) if (tokens[i].t === 'op') return i;
    return -1;
  }

  // Remove brackets that now hold a single number.
  function tidy(tokens) {
    var changed = true;
    while (changed) {
      changed = false;
      for (var i = 0; i + 2 < tokens.length; i++) {
        if (tokens[i].t === '(' && tokens[i + 1].t === 'num' && tokens[i + 2].t === ')') {
          tokens.splice(i, 3, tokens[i + 1]); changed = true; break;
        }
      }
    }
    return tokens;
  }

  function apply(tokens, idx) {
    var sc = scope(tokens), k = tokens[idx], out = tokens.slice(), line, why, val;
    var where = sc.inBrackets ? 'Inside the brackets' : null;
    if (k.t === 'pow') {
      var base = tokens[idx - 1].v;
      val = Math.pow(base, k.v);
      line = (base < 0 ? '(' + fnum(base) + ')' : fnum(base)) + SUP[k.v] + ' = ' + fnum(val);
      why = (where ? where + ', indices' : 'Indices') + ' come before ×, ÷, + and ' + M;
      out.splice(idx - 1, 2, { t: 'num', v: val });
    } else {
      var a = tokens[idx - 1].v, c = tokens[idx + 1].v;
      val = k.v === '+' ? a + c : k.v === '-' ? a - c : k.v === '*' ? a * c : a / c;
      line = fnum(a) + ' ' + SYMBOL[k.v] + ' ' + (c < 0 ? '(' + fnum(c) + ')' : fnum(c)) + ' = ' + fnum(val);
      var md = k.v === '*' || k.v === '/';
      var others = false;
      for (var i = sc.from; i <= sc.to; i++) {
        if (i !== idx && tokens[i].t === 'op' && (md ? (tokens[i].v === '+' || tokens[i].v === '-') : true)) others = true;
      }
      var name = { '+': 'Addition', '-': 'Subtraction', '*': 'Multiplication', '/': 'Division' }[k.v];
      if (where && !others) why = 'Brackets first';
      else if (md) why = (where ? where + ', ' : '') + (others ? (where ? name.toLowerCase() : name) + ' comes before + and ' + M : name + ' is all that is left');
      else why = (where ? where + ', ' : '') + (others ? (where ? '+ and ' : '+ and ') + M + ' have equal priority, so work from left to right' : name + ' is all that is left');
      if (!where && md) {
        var moreMd = false;
        for (var j = 0; j < tokens.length; j++) if (j !== idx && tokens[j].t === 'op' && (tokens[j].v === '*' || tokens[j].v === '/')) moreMd = true;
        if (moreMd && !others) why = '× and ÷ have equal priority, so work from left to right';
      }
      out.splice(idx - 1, 3, { t: 'num', v: val });
    }
    return { tokens: tidy(out), line: line, why: why };
  }

  function solve(tokens) {
    var steps = [], cur = tidy(tokens.slice()), guard = 0;
    while (cur.length > 1 && guard++ < 50) {
      var idx = next(cur);
      if (idx === -1) break;
      var r = apply(cur, idx);
      steps.push({ before: show(cur), after: show(r.tokens), line: r.line, why: r.why });
      cur = r.tokens;
    }
    return { value: cur[0].v, steps: steps };
  }

  // The common wrong method: ignore the rules and work strictly left to right.
  function leftToRight(tokens) {
    var flat = tokens.filter(function (k) { return k.t !== '(' && k.t !== ')'; });
    var acc = null, op = null;
    for (var i = 0; i < flat.length; i++) {
      var k = flat[i];
      if (k.t === 'num') {
        var v = k.v;
        if (flat[i + 1] && flat[i + 1].t === 'pow') { v = Math.pow(v, flat[i + 1].v); i++; }
        acc = acc === null ? v : op === '+' ? acc + v : op === '-' ? acc - v : op === '*' ? acc * v : acc / v;
      } else if (k.t === 'op') op = k.v;
    }
    return acc;
  }

  g.Bidmas = { parse: parse, show: show, next: next, apply: apply, solve: solve, leftToRight: leftToRight, fnum: fnum };
  if (typeof module !== 'undefined') module.exports = g.Bidmas;
})(typeof window !== 'undefined' ? window : globalThis);
