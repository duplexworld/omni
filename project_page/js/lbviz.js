/* DuplexWorld-Omni leaderboard: charts that stand in for the paper's tables.
   2026-12-14. Called from lb.js with its context; every chart reads window.DWO_RESULTS through it.
   Systems keep the provider colours of the task-success chart, and every mark also carries the
   system's name or logo, so colour is never the only cue. Hover a system to trace it; click to pin it. */
window.DWO_LBVIZ = function (X) {
  'use strict';
  var R = X.R, SYS = X.SYS, NAME = X.NAME, BRAND = X.BRAND, GROUPS = X.GROUPS, logos = X.logos, el = X.el;
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PTH = '<i class="mi">p</i><sub>task</sub>';
  var PTS = '<tspan font-style="italic">p</tspan><tspan baseline-shift="sub" font-size="72%">task</tspan>';

  /* ---------- the metrics any chart can show ---------- */
  var MET = [
    { key: 'ptask1', src: 'main', fam: 'stage', name: 'Task success (pₜₐₛₖ@1)', nameH: 'Task success (' + PTH + '@1)', nameS: 'Task success (' + PTS + '@1)', html: PTH + '@1', svg: PTS + '@1', unit: '%' },
    { key: 's1', src: 'main', fam: 'stage', name: 'Stage 1 cleared', html: 'S<sub>≥1</sub>', svg: 'S≥1', unit: '%' },
    { key: 's2', src: 'main', fam: 'stage', name: 'Stage 2 cleared', html: 'S<sub>≥2</sub>', svg: 'S≥2', unit: '%' },
    { key: 'tor2', src: 'main', fam: 'conv', name: 'Turn taken within 2 s', html: 'TOR@2', svg: 'TOR@2', unit: '%' },
    { key: 'sbc', src: 'main', fam: 'conv', name: 'Backchannel score', html: 'S<sub>BC</sub>', svg: 'S_BC', unit: '%' },
    { key: 'latency', src: 'main', fam: 'conv', name: 'Response latency', html: 'Latency', svg: 'Latency', unit: 's', lower: true, dp: 2 },
    { key: 'utmos', src: 'main', fam: 'conv', name: 'Speech naturalness', html: 'UTMOSv2', svg: 'UTMOSv2', unit: '', dp: 2 },
    { key: 'visualPositive', src: 'cues', fam: 'cue', name: 'Visual cues acted on', html: 'Visual, positive', svg: 'Visual positive', unit: '%' },
    { key: 'visualDistractor', src: 'cues', fam: 'cue', name: 'Visual distractors ignored', html: 'Visual, distractor', svg: 'Visual distractor', unit: '%' },
    { key: 'visualAll', src: 'cues', fam: 'cue', name: 'All visual cues', html: 'Visual, all', svg: 'Visual all', unit: '%' },
    { key: 'audioUser', src: 'cues', fam: 'cue', name: 'User audio cues handled', html: 'Audio, user', svg: 'Audio user', unit: '%' },
    { key: 'audioNonUser', src: 'cues', fam: 'cue', name: 'Non-user audio ignored', html: 'Audio, non-user', svg: 'Audio non-user', unit: '%' },
    { key: 'audioAll', src: 'cues', fam: 'cue', name: 'All audio cues', html: 'Audio, all', svg: 'Audio all', unit: '%' }
  ];
  R.meta.worlds.forEach(function (w) { MET.push({ key: w.key, src: 'perWorld', fam: 'world', name: w.label + ', task success', html: w.label, svg: w.label, unit: '%' }); });
  (R.difficulty.levels || []).forEach(function (l) { MET.push({ key: l.key, src: 'difficulty', fam: 'diff', name: l.label + ' tasks, task success', html: l.label, svg: l.label, unit: '%' }); });
  var MK = {}; MET.forEach(function (m) { MK[m.key] = m; });
  function val(k, m) { var t = R[m.src] && R[m.src].rows[k]; var c = t && t[m.key]; return c && c.v != null ? c : null; }
  function fmt(m, v) { return v == null ? 'n/a' : (+v).toFixed(m.dp != null ? m.dp : 1) + (m.unit === '%' ? '%' : m.unit === 's' ? ' s' : ''); }
  function ciTxt(c) { if (!c || c.ci == null) return ''; return c.oneSided ? '+' + c.ci : '±' + c.ci; }
  function col(k) { return BRAND[k] || '#7d89a8'; }
  function mix(h, a) { var n = parseInt(h.slice(1), 16), m = /rgb\((\d+),(\d+),(\d+)\)/.exec(h), r = (m ? [+m[1], +m[2], +m[3]] : [n >> 16 & 255, n >> 8 & 255, n & 255]).map(function (v) { return Math.round(v + (255 - v) * a); }); return 'rgb(' + r.join(',') + ')'; }
  /* a tone of one color: a > 0 lightens toward white, a < 0 deepens toward black */
  function tone(h, a) { if (a >= 0) return mix(h, a); var n = parseInt(h.slice(1), 16), m = /rgb\((\d+),(\d+),(\d+)\)/.exec(h), r = (m ? [+m[1], +m[2], +m[3]] : [n >> 16 & 255, n >> 8 & 255, n & 255]).map(function (v) { return Math.round(v * (1 + a)); }); return 'rgb(' + r.join(',') + ')'; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var RO = 'ResizeObserver' in window ? new ResizeObserver(function (es) { es.forEach(function (e) { var vb = e.target.viewBox && e.target.viewBox.baseVal; if (vb && vb.width && e.contentRect.width) e.target.style.setProperty('--fs', (vb.width / e.contentRect.width).toFixed(4)); }); }) : null;
  function s(tag, a, kids) { var n = document.createElementNS(NS, tag); if (tag === 'svg' && RO) RO.observe(n); for (var k in a) n.setAttribute(k, a[k]); (kids || []).forEach(function (c) { n.appendChild(c); }); return n; }
  function nice(max) { var p = Math.pow(10, Math.floor(Math.log10(max))), f = max / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
  function ticks(lo, hi, n) { var st = nice((hi - lo) / n), a = Math.floor(lo / st) * st, out = []; for (var v = a; v <= hi + st * 1e-6; v += st) out.push(+v.toFixed(6)); return out; }
  function sysHead(k) { return '<div class="h"><i class="lg">' + logos(k) + '</i>' + esc(NAME[k]) + '</div>'; }
  function group(k) { var g = GROUPS.filter(function (g) { return g.sys.indexOf(k) >= 0; })[0]; return g ? g.label : ''; }

  /* ---------- one focus for the whole page: hover traces a system, click pins it ---------- */
  var F = { pin: null, hov: null, subs: [] };
  F.cur = function () { return F.hov || F.pin; };
  F.emit = function () { var k = F.cur(); F.subs.forEach(function (f) { f(k); }); };
  F.on = function (root) {
    F.subs.push(function (k) {
      root.classList.toggle('has-focus', !!k);
      root.querySelectorAll('[data-k]').forEach(function (n) { n.classList.toggle('on', n.getAttribute('data-k') === k); });
    });
  };
  function bindSys(node, k, tipFn) {
    node.setAttribute('data-k', k); node.classList.add('golink');   // a click opens this system's per-model view
    node.addEventListener('pointerenter', function () { F.hov = k; F.emit(); });
    node.addEventListener('pointerleave', function () { F.hov = null; F.emit(); hideTip(); });
    node.addEventListener('pointermove', function (e) { if (tipFn) showTip(tipFn(), e); });
    node.addEventListener('click', function () { if (window.DWO_GOMODEL) return; F.pin = F.pin === k ? null : k; F.emit(); pinNote(); });
  }
  var pinBars = [];
  function pinNote() { pinBars.forEach(function (b) { b.innerHTML = F.pin ? 'Tracing <b>' + esc(NAME[F.pin]) + '</b> in every chart. <button type="button">Clear</button>' : ''; var bt = b.querySelector('button'); if (bt) bt.onclick = function () { F.pin = null; F.emit(); pinNote(); }; }); }
  function pinBar() { var b = el('p', { class: 'vz-pin' }); pinBars.push(b); pinNote(); return b; }

  /* ---------- tooltip ---------- */
  var tip = el('div', { class: 'lbx-tip vz-tip', role: 'status' }); document.body.appendChild(tip);
  function showTip(html, e) {
    tip.innerHTML = html; tip.style.display = 'block';
    var w = tip.offsetWidth, h = tip.offsetHeight, x = e.clientX + 16, y = e.clientY + 14;
    if (x + w > innerWidth - 8) x = e.clientX - w - 16; if (y + h > innerHeight - 8) y = e.clientY - h - 14;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  }
  function hideTip() { tip.style.display = 'none'; }
  function row(label, c, m, on) { return '<div class="r' + (on ? ' on' : '') + '"><i style="background:transparent"></i><span>' + label + '</span><b>' + (c ? fmt(m, c.v) : 'n/a') + '</b><span>' + ciTxt(c) + '</span></div>'; }

  /* ---------- play an entrance once the chart is on screen ---------- */
  function whenSeen(node, fn) {
    if (reduce || !('IntersectionObserver' in window)) { node.classList.add('is-in', 'no-anim'); fn(); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); node.classList.add('is-in'); fn(); } }, { threshold: 0.2 });
    io.observe(node);
  }
  function tween(ms, step, done) {
    if (reduce || !(ms > 0)) { step(1); if (done) done(); return; }
    var t0 = performance.now();
    (function f(t) { var p = Math.min(1, (t - t0) / ms), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; step(e); if (p < 1) requestAnimationFrame(f); else if (done) done(); })(t0);
  }
  /* spread labels that would overlap: ys sorted, at least gap apart, inside [lo, hi] */
  function spread(items, gap, lo, hi) {
    items.sort(function (a, b) { return a.y - b.y; });
    for (var i = 0; i < items.length; i++) { items[i].ly = Math.max(items[i].y, i ? items[i - 1].ly + gap : lo); }
    var over = items.length ? items[items.length - 1].ly - hi : 0;
    if (over > 0) for (var j = items.length - 1; j >= 0; j--) { items[j].ly = Math.min(items[j].ly, j === items.length - 1 ? hi : items[j + 1].ly - gap); }
    return items;
  }
  function refade(n) { if (reduce) return; n.classList.remove('vz-fadein'); void n.getBoundingClientRect(); n.classList.add('vz-fadein'); }
  function svgText(x, y, html, cls, anchor) { var t = s('text', { x: x, y: y, class: cls || '', 'text-anchor': anchor || 'start' }); t.innerHTML = html; return t; }

  /* ---------- bar paint: a lit, rounded look plus a texture; one world texture per world ---------- */
  (function defs() {
    if (document.getElementById('vzDefs')) return;
    var d = document.createElementNS(NS, 'svg'); d.id = 'vzDefs'; d.setAttribute('width', 0); d.setAttribute('height', 0); d.setAttribute('aria-hidden', 'true'); d.style.position = 'absolute';
    d.innerHTML = '<defs>' +
      '<linearGradient id="vzFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".35" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient>' +
      '<linearGradient id="vzShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".14" stop-color="#fff" stop-opacity=".1"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>' +
      '<linearGradient id="vzSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".1"/><stop offset=".32" stop-color="#fff" stop-opacity=".14"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>' +
      '<linearGradient id="vzCyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".18" stop-color="#000" stop-opacity=".04"/><stop offset=".34" stop-color="#fff" stop-opacity=".38"/><stop offset=".46" stop-color="#fff" stop-opacity=".1"/><stop offset=".78" stop-color="#000" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>' +
      '<radialGradient id="vzCap" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="vzGradV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>' +
      '<linearGradient id="vzGloss" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".28" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>' +
      '<pattern id="vzZebra" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="5" fill="#000" fill-opacity=".32"/><rect y="5" width="10" height="1" fill="#fff" fill-opacity=".6"/></pattern>' +
      '<pattern id="vzSheen" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="8" fill="#fff" fill-opacity=".1"/></pattern>' +
      // Computer use: screen scanlines
      '<pattern id="vzTex-computeruse" width="24" height="24" patternUnits="userSpaceOnUse"><rect x="0.4" y="0.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.12"/><rect x="4.4" y="0.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.22"/><rect x="12.4" y="0.4" width="3.2" height="3.2" fill="#000" fill-opacity="0.18"/><rect x="16.4" y="0.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><rect x="20.4" y="0.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><rect x="0.4" y="4.4" width="3.2" height="3.2" fill="#000" fill-opacity="0.1"/><rect x="4.4" y="4.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><rect x="8.4" y="4.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.12"/><rect x="12.4" y="4.4" width="3.2" height="3.2" fill="#000" fill-opacity="0.1"/><rect x="16.4" y="4.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><rect x="20.4" y="4.4" width="3.2" height="3.2" fill="#000" fill-opacity="0.1"/><rect x="0.4" y="8.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.22"/><rect x="4.4" y="8.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><rect x="8.4" y="8.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><rect x="20.4" y="8.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><rect x="0.4" y="12.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.22"/><rect x="4.4" y="12.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><rect x="8.4" y="12.4" width="3.2" height="3.2" fill="#000" fill-opacity="0.1"/><rect x="16.4" y="12.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><rect x="20.4" y="12.4" width="3.2" height="3.2" fill="#000" fill-opacity="0.1"/><rect x="0.4" y="16.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><rect x="4.4" y="16.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.22"/><rect x="8.4" y="16.4" width="3.2" height="3.2" fill="#000" fill-opacity="0.18"/><rect x="12.4" y="16.4" width="3.2" height="3.2" fill="#000" fill-opacity="0.18"/><rect x="16.4" y="16.4" width="3.2" height="3.2" fill="#000" fill-opacity="0.1"/><rect x="20.4" y="16.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><rect x="0.4" y="20.4" width="3.2" height="3.2" fill="#000" fill-opacity="0.1"/><rect x="4.4" y="20.4" width="3.2" height="3.2" fill="#000" fill-opacity="0.1"/><rect x="12.4" y="20.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><rect x="16.4" y="20.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.22"/><rect x="20.4" y="20.4" width="3.2" height="3.2" fill="#fff" fill-opacity="0.34"/><path d="M0 0V24M0 0H24M4 0V24M0 4H24M8 0V24M0 8H24M12 0V24M0 12H24M16 0V24M0 16H24M20 0V24M0 20H24" stroke="#000" stroke-opacity=".28" stroke-width=".8"/></pattern>' +
      // Smart home: brickwork
      '<pattern id="vzTex-smarthome" width="12" height="8" patternUnits="userSpaceOnUse"><path d="M0 .5H12M0 4.5H12M.5 0V4M6.5 4V8" stroke="#fff" stroke-opacity=".55" stroke-width="1.1" fill="none"/></pattern>' +
      // Minecraft: pixel blocks
      '<pattern id="vzTex-minecraft" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff" fill-opacity=".34"/><rect x="4" y="4" width="4" height="4" fill="#fff" fill-opacity=".18"/><rect x="4" width="4" height="4" fill="#000" fill-opacity=".18"/><rect y="4" width="4" height="4" fill="#000" fill-opacity=".08"/></pattern>' +
      // Pedestrian: zebra crossing
      '<pattern id="vzTex-pedestrian" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="4.5" fill="#fff" fill-opacity=".55"/></pattern>' +
      // In-car: a dashed lane line down the middle, on fine asphalt grain
      '<pattern id="vzTex-incar" width="10" height="14" patternUnits="userSpaceOnUse"><rect x="4.1" y="1" width="1.8" height="7" fill="#fff" fill-opacity=".8"/><circle cx="1.5" cy="11" r=".7" fill="#fff" fill-opacity=".22"/><circle cx="8" cy="4" r=".7" fill="#fff" fill-opacity=".22"/></pattern>' +
      '</defs>';
    document.body.appendChild(d);
  })();
  function worldPath(w, x, y, bw, h) {
    if (bw <= .3 || h <= .2) return '';
    var b = y + h;
    return barPath(x, y, bw, h, Math.min(2, bw / 3));
  }
  var MCN = 0, MCBLK = '<rect width="16" height="2" fill="#fff" fill-opacity=".4"/><rect width="2" height="16" fill="#fff" fill-opacity=".3"/><rect y="14" width="16" height="2" fill="#000" fill-opacity=".38"/><rect x="14" width="2" height="16" fill="#000" fill-opacity=".32"/><rect x="2" y="2" width="2" height="2" fill="#fff" fill-opacity="0.12"/><rect x="4" y="2" width="2" height="2" fill="#000" fill-opacity="0.14"/><rect x="6" y="2" width="2" height="2" fill="#000" fill-opacity="0.14"/><rect x="8" y="2" width="2" height="2" fill="#fff" fill-opacity="0.12"/><rect x="12" y="2" width="2" height="2" fill="#000" fill-opacity="0.14"/><rect x="4" y="4" width="2" height="2" fill="#000" fill-opacity="0.26"/><rect x="6" y="4" width="2" height="2" fill="#000" fill-opacity="0.14"/><rect x="8" y="4" width="2" height="2" fill="#fff" fill-opacity="0.24"/><rect x="10" y="4" width="2" height="2" fill="#000" fill-opacity="0.14"/><rect x="12" y="4" width="2" height="2" fill="#fff" fill-opacity="0.24"/><rect x="6" y="6" width="2" height="2" fill="#000" fill-opacity="0.14"/><rect x="8" y="6" width="2" height="2" fill="#fff" fill-opacity="0.12"/><rect x="10" y="6" width="2" height="2" fill="#fff" fill-opacity="0.12"/><rect x="12" y="6" width="2" height="2" fill="#000" fill-opacity="0.26"/><rect x="4" y="8" width="2" height="2" fill="#000" fill-opacity="0.14"/><rect x="6" y="8" width="2" height="2" fill="#000" fill-opacity="0.14"/><rect x="12" y="8" width="2" height="2" fill="#000" fill-opacity="0.26"/><rect x="2" y="10" width="2" height="2" fill="#fff" fill-opacity="0.12"/><rect x="4" y="10" width="2" height="2" fill="#fff" fill-opacity="0.12"/><rect x="6" y="10" width="2" height="2" fill="#000" fill-opacity="0.26"/><rect x="8" y="10" width="2" height="2" fill="#fff" fill-opacity="0.12"/><rect x="10" y="10" width="2" height="2" fill="#000" fill-opacity="0.14"/><rect x="2" y="12" width="2" height="2" fill="#000" fill-opacity="0.26"/><rect x="4" y="12" width="2" height="2" fill="#fff" fill-opacity="0.24"/><rect x="6" y="12" width="2" height="2" fill="#000" fill-opacity="0.26"/><rect x="8" y="12" width="2" height="2" fill="#fff" fill-opacity="0.24"/><rect x="10" y="12" width="2" height="2" fill="#fff" fill-opacity="0.12"/><rect x="12" y="12" width="2" height="2" fill="#000" fill-opacity="0.14"/><rect x=".25" y=".25" width="15.5" height="15.5" fill="none" stroke="#17162F" stroke-opacity=".7" stroke-width=".5"/>';
  function barG(d, fill, delay, tex, cls, k) {
    var g = s('g', { class: cls || 'bar' }); if (k) { g.setAttribute('data-k', k); g.classList.add('golink'); } if (delay) g.style.transitionDelay = delay;
    g.appendChild(s('path', { d: d, fill: fill, class: 'wfill' }));                               // the brand color
    g.appendChild(s('path', { d: d, fill: 'url(#vzFade)' }));                                     // fades lighter toward the base
    g.appendChild(s('path', { d: d, fill: 'url(#vzSide)' }));                                     // a soft side light
    if (tex === 'minecraft') {   // its own pattern, so each block is exactly one bar wide and sits on the base
      var pid = 'vzMC' + (++MCN), pat = s('pattern', { id: pid, patternUnits: 'userSpaceOnUse', viewBox: '0 0 16 16', width: 1, height: 1 });
      pat.innerHTML = MCBLK; document.getElementById('vzDefs').appendChild(pat);
      g.appendChild(s('path', { d: d, fill: 'url(#' + pid + ')' }));
      g.setBox = function (x, y, w, h) { if (w > .3) { pat.setAttribute('x', x); pat.setAttribute('y', y + h); pat.setAttribute('width', w); pat.setAttribute('height', w); } };
    } else if (tex) g.appendChild(s('path', { d: d, fill: 'url(#vzTex-' + tex + ')' }));         // the world's texture
    g.appendChild(s('path', { d: d, fill: 'none', stroke: '#17162F', 'stroke-width': 2.2, 'stroke-linejoin': 'miter', class: 'ol' }));   // bold outline
    g.setD = function (nd) { for (var i = 0; i < g.childNodes.length; i++) g.childNodes[i].setAttribute('d', nd); };
    return g;
  }

  function cylG(fill) {
    var g = s('g', { class: 'mbar cyl' }), body = s('path', { fill: fill }), lit = s('path', { fill: 'url(#vzCyl)' }), cap = s('ellipse', { fill: mix(fill, .3) }), rim = s('ellipse', { fill: 'url(#vzCap)' });
    [body, lit, cap, rim].forEach(function (n) { g.appendChild(n); });
    g.setFill = function (c) { body.style.fill = c; cap.style.fill = mix(c, .3); };
    g.set = function (x, y, w, h) {
      if (w <= .5 || h <= .2) { body.setAttribute('d', ''); lit.setAttribute('d', ''); cap.setAttribute('rx', 0); rim.setAttribute('rx', 0); return; }
      var ry = Math.min(w * .17, 9, h / 2 + 2), rx = w / 2, cx = x + rx, b = y + h - ry;
      var d = 'M' + x + ',' + y + 'V' + b + 'A' + rx + ',' + ry + ' 0 0 0 ' + (x + w) + ',' + b + 'V' + y + 'Z';
      body.setAttribute('d', d); lit.setAttribute('d', d);
      [cap, rim].forEach(function (e) { e.setAttribute('cx', cx); e.setAttribute('cy', y); e.setAttribute('rx', rx); e.setAttribute('ry', ry); });
    };
    return g;
  }

  /* ---------- shared bits for bar charts ---------- */
  var ORD = SYS.slice().sort(function (a, b) { return R.main.rows[b].ptask1.v - R.main.rows[a].ptask1.v; });   // the task-success order, kept in every bar chart
  var X_ORD = ORD;
  function barPath(x, y, w, h, r) { if (h <= 0.01) return ''; r = Math.min(r, w / 2, h); return 'M' + x + ',' + (y + h) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h) + 'Z'; }
  function yMax(ms) { var mx = 0; ms.forEach(function (m) { SYS.forEach(function (k) { var c = val(k, m); if (c) mx = Math.max(mx, c.v + (c.ci || 0)); }); }); if (ms.some(function (m) { return m.key === 'utmos'; })) return 5; if (ms[0].unit === '%') return Math.min(100, Math.ceil(mx / 10) * 10); return nice(mx); }
  function regrow(node) { node.classList.remove('is-in'); void node.getBoundingClientRect(); requestAnimationFrame(function () { node.classList.add('is-in'); }); }
  function logoImgs(k, x, y, sz) {
    var fs = (X.LOGOS && X.LOGOS[k]) || [], g = s('g'), w = fs.length * (sz + 2) - 2;
    fs.forEach(function (f, i) { g.appendChild(s('image', { href: 'img/logos/' + f + '.webp', x: x - w / 2 + i * (sz + 2), y: y, width: sz, height: sz })); });
    return g;
  }
  function nameLines(k) { var n = NAME[k]; if (n.length <= 12) return [n]; var i = n.lastIndexOf(' ', 12); if (i < 0) i = n.indexOf(' '); return i < 0 ? [n] : [n.slice(0, i), n.slice(i + 1)]; }
  function xLabels(g, k, cx, y) {
    g.appendChild(logoImgs(k, cx, y, 15));
    nameLines(k).forEach(function (ln, i) { var t = s('text', { x: cx, y: y + 31 + i * 14, 'text-anchor': 'middle', class: 'xn' }); t.textContent = ln; g.appendChild(t); });
  }
  function whisker(g, cx, c, Y, lo) {
    if (!c || !c.ci) return;
    var y1 = Y(c.v + c.ci), y0 = Y(c.oneSided ? c.v : Math.max(lo, c.v - c.ci));
    g.appendChild(s('path', { d: 'M' + cx + ',' + y0 + 'V' + y1 + 'M' + (cx - 3.5) + ',' + y1 + 'H' + (cx + 3.5) + (c.oneSided ? '' : 'M' + (cx - 3.5) + ',' + y0 + 'H' + (cx + 3.5)), class: 'ci' }));
  }
  function check(label, on, fn) { var i = el('input', { type: 'checkbox' }); i.checked = on; i.addEventListener('change', function () { fn(i.checked); }); return el('label', { class: 'lbx-chk is-ci' }, [i, el('span', { text: label })]); }

  /* =====================================================================
     0. Key findings: a rotating one-line takeaway with its own small chart
     ===================================================================== */
  function insights() {
    var M = R.main.rows, C = R.cues.rows, f1 = function (v) { return (+v).toFixed(1) + '%'; };
    var byT = function (ks) { return ks.slice().sort(function (a, b) { return M[b].ptask1.v - M[a].ptask1.v; }); };
    var grp = function (key) { return GROUPS.filter(function (g) { return g.key === key; })[0].sys; };
    var AV = byT(grp('cascade').concat(grp('fullduplex'))), FD = byT(grp('fullduplex'));
    var top = AV[0], fd = FD[0] === top ? FD[1] : FD[0], low = FD.slice(-3);
    var OPEN = ['gander', 'duplexomni', 'venus'].filter(function (k) { return M[k]; });   // the open-weight full-duplex agents
    var FIND = [
      { h: 'The best audio-visual speech system completes only ' + f1(M[top].ptask1.v) + ' of tasks.',
        p: esc(NAME[top]) + ' leads; the best full-duplex agent, ' + esc(NAME[fd]) + ', reaches ' + f1(M[fd].ptask1.v) + '. Text + Vision, with no speech, reaches ' + f1(M.tv.ptask1.v) + '.',
        bars: ['tv', top, fd, FD.filter(function (k) { return k !== fd && k !== top; })[0]].map(function (k) { return { k: k, v: M[k].ptask1.v }; }), unit: '%', cap: PTH + '@1, all five worlds' },
      { h: 'Audio-visual agents handle audio cues better than visual cues.',
        p: esc(NAME[top]) + ' handles ' + f1(C[top].audioUser.v) + ' of user speech cues but acts on only ' + f1(C[top].visualPositive.v) + ' of the visual cues it should; ' + esc(NAME[fd]) + ' shows the same gap (' + f1(C[fd].audioUser.v) + ' vs ' + f1(C[fd].visualPositive.v) + ').',
        bars: [{ k: top, v: C[top].visualPositive.v, t: 'Visual cues|acted on', sh: .38 }, { k: top, v: C[top].audioUser.v, t: 'User speech|cues handled', sh: 0 }, { k: fd, v: C[fd].visualPositive.v, t: 'Visual cues|acted on', sh: .38 }, { k: fd, v: C[fd].audioUser.v, t: 'User speech|cues handled', sh: 0 }],
        unit: '%', cap: 'Visual positive cues acted on vs user speech cues handled' },
      { h: 'Open full-duplex audio-visual agents barely finish a task.',   // Gander, Realtime Venus and DuplexOmni: open weights (Apache-2.0)
        p: OPEN.map(function (k) { return esc(NAME[k]) + ' ' + f1(M[k].ptask1.v); }).join(', ') + '; the closed ' + esc(NAME[fd]) + ' reaches ' + f1(M[fd].ptask1.v) + '.',
        bars: [fd].concat(OPEN).map(function (k) { return { k: k, v: M[k].ptask1.v }; }), unit: '%', cap: PTH + '@1, all five worlds' }
    ];
    var DWELL = 6000, st = { i: 0, timer: null, paused: false, seen: false };
    var box = el('section', { class: 'vz-ins', 'aria-roledescription': 'carousel', 'aria-label': 'Key findings' });
    var stage = el('div', { class: 'vz-ins-stage', 'aria-live': 'polite' }), left = el('div', { class: 'vz-ins-left' }, [stage]);
    box.appendChild(left);
    var nav = el('div', { class: 'vz-ins-nav' });
    var dots = FIND.map(function (f, i) { var b = el('button', { type: 'button', 'aria-label': 'Finding ' + (i + 1), html: '<i></i>' }); b.addEventListener('click', function () { show(i); }); nav.appendChild(b); return b; });
    var prev = el('button', { type: 'button', class: 'ar', 'aria-label': 'Previous finding', html: '‹' }), next = el('button', { type: 'button', class: 'ar', 'aria-label': 'Next finding', html: '›' });
    prev.addEventListener('click', function () { show((st.i + FIND.length - 1) % FIND.length); }); next.addEventListener('click', function () { show((st.i + 1) % FIND.length); });
    nav.insertBefore(prev, nav.firstChild); nav.appendChild(next);
    left.appendChild(nav);
    /* one chart for every finding: four bar slots that morph (height, place, colour, scale) between findings */
    var GW = 460, GH = 280, GL = 10, GT = 28, GB = 90, gph = GH - GT - GB, NS_ = 4;
    var gfig = el('figure', { class: 'vz-ins-fig' }), cap = el('figcaption');
    var gsvg = s('svg', { viewBox: '0 0 ' + GW + ' ' + GH, role: 'img' });
    gsvg.appendChild(s('line', { x1: GL, x2: GW - GL, y1: GT + gph, y2: GT + gph, class: 'base' }));
    var slots = [];
    for (var q = 0; q < NS_; q++) {
      var sg = s('g', { class: 'slot' }), bar = cylG('#ccc');
      var iv = svgText(0, 0, '', 'iv', 'middle'), lab = s('g', { class: 'lab' });
      sg.appendChild(bar); sg.appendChild(iv); sg.appendChild(lab); gsvg.appendChild(sg);
      slots.push({ g: sg, bar: bar, iv: iv, lab: lab, cur: { x: GL + (q + .5) * (GW - 2 * GL) / NS_, w: 0, v: 0 } });
    }
    gfig.appendChild(gsvg); gfig.appendChild(cap);
    var gv = { vm: 60 };
    function layout(f) {
      var n = f.bars.length, gw = (GW - 2 * GL) / n, bw = Math.min(70, gw * .56);
      return slots.map(function (sl, i) { var b = f.bars[i]; return b ? { x: GL + i * gw + gw / 2, w: bw, v: b.v, b: b } : { x: sl.cur.x, w: 0, v: 0 }; });
    }
    function morph(f, instant) {
      var tg = layout(f), vm1 = Math.max(10, Math.ceil(Math.max.apply(null, f.bars.map(function (b) { return b.v; })) * 1.12 / 10) * 10), vm0 = gv.vm;
      gsvg.setAttribute('aria-label', f.h);
      cap.innerHTML = f.cap; refade(cap);
      slots.forEach(function (sl, i) {
        var t = tg[i]; sl.from = { x: sl.cur.x, w: sl.cur.w, v: sl.cur.v }; sl.to = t;
        if (t.b) {
          sl.bar.setFill(t.b.sh ? mix(col(t.b.k), t.b.sh) : col(t.b.k));
          sl.lab.innerHTML = '';
          sl.lab.appendChild(logoImgs(t.b.k, t.x, GT + gph + 8, 16));
          var wrap = function (txt) { var i = txt.lastIndexOf(' '); return txt.length > 10 && i > 0 ? [txt.slice(0, i), txt.slice(i + 1)] : [txt]; };
          var lines = (t.b.t ? t.b.t.split('|').map(function (l) { return [l, 'xn']; }) : []).concat(wrap(NAME[t.b.k]).map(function (l) { return [esc(l), t.b.t ? 'xs2' : 'xn']; }));
          lines.forEach(function (l, j) { sl.lab.appendChild(svgText(t.x, GT + gph + 41 + j * 15, l[0], l[1], 'middle')); });
          sl.g.classList.remove('off');
        } else sl.g.classList.add('off');
        refade(sl.lab);
      });
      tween(instant ? 0 : 950, function (e) {
        gv.vm = vm0 + (vm1 - vm0) * e;
        slots.forEach(function (sl) {
          var a = sl.from, b = sl.to, x = a.x + (b.x - a.x) * e, w = a.w + (b.w - a.w) * e, v = a.v + (b.v - a.v) * e;
          sl.cur = { x: x, w: w, v: v };
          var h = Math.max(0, v / gv.vm * gph), y = GT + gph - h;
          sl.bar.set(x - w / 2, y, w, h > .3 ? Math.max(h, 1.5) : 0);
          sl.iv.setAttribute('x', x); sl.iv.setAttribute('y', y - Math.min(w * .17, 9) - 8); sl.iv.textContent = b.b ? v.toFixed(1) + '%' : '';
        });
      });
    }
    function show(i, first) {
      st.i = i;
      dots.forEach(function (d, j) { d.classList.toggle('on', j === i); d.setAttribute('aria-current', String(j === i)); d.classList.remove('run'); });
      var f = FIND[i];
      var slide = el('div', { class: 'vz-ins-slide' + (first ? '' : ' enter') });
      slide.appendChild(el('p', { class: 'eb', text: 'Key finding ' + (i + 1) + ' of ' + FIND.length }));
      slide.appendChild(el('h3', { html: f.h })); slide.appendChild(el('p', { class: 'sub', html: f.p }));
      var old = stage.querySelector('.vz-ins-slide:not(.leave)');
      if (old) { old.classList.add('leave'); setTimeout(function () { old.remove(); }, 650); }
      stage.appendChild(slide);
      requestAnimationFrame(function () { requestAnimationFrame(function () { slide.classList.remove('enter'); }); });
      if (!first) morph(f);
      schedule();
    }
    function schedule() {
      clearTimeout(st.timer);
      if (reduce || st.paused || !st.seen) return;
      var d = dots[st.i]; d.classList.remove('run'); void d.offsetWidth; d.style.setProperty('--dwell', DWELL + 'ms'); d.classList.add('run');
      st.timer = setTimeout(function () { show((st.i + 1) % FIND.length); }, DWELL);
    }
    function pause() { st.paused = true; clearTimeout(st.timer); dots.forEach(function (d) { d.classList.remove('run'); }); }
    box.addEventListener('pointerenter', pause); box.addEventListener('focusin', pause);
    box.addEventListener('pointerleave', function () { st.paused = false; schedule(); }); box.addEventListener('focusout', function () { st.paused = false; schedule(); });
    box.appendChild(gfig);
    show(0, true);
    var grown = false;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { st.seen = es[0].isIntersecting; if (st.seen) { if (!grown) { grown = true; morph(FIND[st.i]); } schedule(); } else { pause(); st.paused = false; } }, { threshold: 0.35 }).observe(box);
    else { st.seen = true; grown = true; morph(FIND[0], true); schedule(); }
    return box;
  }

  /* =====================================================================
     1. Grouped bars: a few metrics side by side for every system
     ===================================================================== */
  function gbars(spec) {
    var SER = spec.series.map(function (x) { var m = MK[x.key]; return { m: m, fill: spec.brand ? mix('#3A3C55', x.shade || 0) : x.fill, shade: x.shade || 0, outline: x.outline, label: x.label || m.html, on: true }; });
    function fillOf(sr, k) { return spec.brand ? mix(col(k), sr.shade) : sr.fill; }
    var st = { ci: !!spec.ci, vals: !!spec.vals };
    var wrap = el('div', { class: 'vz-gbars' });
    var leg = el('div', { class: 'vz-legend', role: 'group', 'aria-label': 'Bars shown' });
    SER.forEach(function (sr) {
      var b = el('button', { type: 'button', class: 'on', 'aria-pressed': 'true', html: '<i class="sw' + (sr.outline ? ' ol' : '') + '" style="--c:' + sr.fill + '"></i><span>' + sr.label + '</span>' });
      b.addEventListener('click', function () { if (sr.on && SER.filter(function (x) { return x.on; }).length === 1) return; sr.on = !sr.on; b.classList.toggle('on', sr.on); b.setAttribute('aria-pressed', String(sr.on)); draw(true); });
      leg.appendChild(b);
    });
    wrap.appendChild(el('div', { class: 'vz-ctl' }, [leg, check('95% intervals', st.ci, function (v) { st.ci = v; fig.classList.toggle('show-ci', v); }), check('Values', st.vals, function (v) { st.vals = v; fig.classList.toggle('show-vals', v); })]));
    var fig = el('figure', { class: 'vz-card vz-bars' + (st.ci ? ' show-ci' : '') + (st.vals ? ' show-vals' : '') });
    var W = 1000, H = 430, L = 50, Rr = 8, T = 26, B = 80, pw = W - L - Rr, ph = H - T - B;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': spec.aria || '' });
    fig.appendChild(svg); wrap.appendChild(fig);
    if (spec.note) wrap.appendChild(el('p', { class: 'vz-miss', html: spec.note }));
    function draw(again) {
      svg.innerHTML = '';
      var on = SER.filter(function (x) { return x.on; }), vm = yMax(on.map(function (x) { return x.m; }));
      var Y = function (v) { return T + (1 - Math.max(0, Math.min(vm, v)) / vm) * ph; };
      var ax = s('g', { class: 'vz-axis' }); svg.appendChild(ax);
      ticks(0, vm, 5).forEach(function (v) { ax.appendChild(s('line', { x1: L, x2: W - Rr, y1: Y(v), y2: Y(v), class: v ? 'grid' : 'base' })); ax.appendChild(svgText(L - 10, Y(v) + 4, v + (on[0].m.unit === '%' ? '%' : ''), 'tick', 'end')); });
      var n = ORD.length, gw = pw / n, inner = gw * (on.length > 3 ? .88 : .8), gap = 2, bw = (inner - gap * (on.length - 1)) / on.length;
      ORD.forEach(function (k, i) {
        var g = s('g', { class: 'sys' }), gx = L + i * gw + (gw - inner) / 2;
        g.appendChild(s('rect', { x: L + i * gw, y: T, width: gw, height: ph + B, class: 'hitr' }));
        on.forEach(function (sr, j) {
          var c = val(k, sr.m), x = gx + j * (bw + gap), cx = x + bw / 2, d = (i * 45 + j * 90) + 'ms';
          if (!c) { g.appendChild(svgText(cx, T + ph - 5, 'n/a', 'na', 'middle')); return; }
          var y = Y(c.v), h = T + ph - y;
          if (sr.outline) g.appendChild(s('path', { d: barPath(x + 1, y + 1, bw - 2, Math.max(0, h - 1), 3.5), class: 'bar', fill: '#fff', stroke: sr.fill, 'stroke-width': 2, style: 'transition-delay:' + d }));
          else g.appendChild(barG(barPath(x, y, bw, h, 3.5), fillOf(sr, k), d, 0, 0, k));
          var cg = s('g', { class: 'cig' }); whisker(cg, cx, c, Y, 0); g.appendChild(cg);
          var t = svgText(cx, y - 6, (+c.v).toFixed(c.v < 10 ? 1 : 0), 'bv', 'middle'); g.appendChild(t);
        });
        xLabels(g, k, L + i * gw + gw / 2, T + ph + 10);
        svg.appendChild(g);
        bindSys(g, k, function () { return sysHead(k) + on.map(function (sr) { return row(sr.m.name, val(k, sr.m), sr.m); }).join('') + '<div class="f">' + esc(group(k)) + '</div>'; });
      });
      F.emit();
      if (again) regrow(fig);
    }
    draw(false);
    F.on(fig);
    whenSeen(fig, function () {});
    return wrap;
  }

  /* =====================================================================
     2. Panels: one vertical bar chart per metric, same system order and colours in each
     ===================================================================== */
  function vpanels(spec) {
    var ms = spec.keys.map(function (k) { return MK[k]; });
    var st = { one: null };
    var wrap = el('div', { class: 'vz-vp' });
    var chips = el('div', { class: 'vz-chips', role: 'group', 'aria-label': 'Metrics shown' });
    var allB = el('button', { type: 'button', class: 'on', text: spec.allLabel || 'All metrics' }); allB.addEventListener('click', function () { set(null); }); chips.appendChild(allB);
    var mB = {};
    ms.forEach(function (m) { var b = el('button', { type: 'button', html: m.html }); b.addEventListener('click', function () { set(m.key); }); mB[m.key] = b; chips.appendChild(b); });
    wrap.appendChild(chips);
    var grid = el('div', { class: 'vz-pgrid' }); wrap.appendChild(grid);
    var leg = el('div', { class: 'vz-syslegend' });
    ORD.forEach(function (k) { var b = el('span', { class: 'it', html: '<i class="sw" style="background:' + col(k) + '"></i><i class="lg">' + logos(k) + '</i>' + esc(NAME[k]) }); bindSys(b, k, null); leg.appendChild(b); });
    wrap.appendChild(leg);
    if (spec.note) wrap.appendChild(el('p', { class: 'vz-miss', html: spec.note }));
    function grpOf(m) { return spec.groups ? spec.groups.filter(function (g) { return g.keys.indexOf(m.key) >= 0; })[0] : null; }
    function panel(m, big) {
      var p = el('div', { class: 'vz-panel' + (big ? ' big' : '') });
      var g0 = grpOf(m);
      var hd = el('button', { type: 'button', class: 'vz-ph', title: big ? 'Back to all metrics' : 'Enlarge this metric', html: (g0 ? '<em style="--gc:' + g0.c + '">' + g0.label + '</em>' : '') + '<b>' + m.html + '</b><span>' + esc(m.name) + ' · ' + (m.lower ? 'lower is better ↓' : 'higher is better ↑') + '</span>' });
      hd.addEventListener('click', function () { set(big ? null : m.key); });
      p.appendChild(hd);
      var W = big ? 1000 : 340, H = big ? 380 : 232, L = big ? 50 : 38, Rr = 6, T = big ? 26 : 20, B = big ? 70 : 28, pw = W - L - Rr, ph = H - T - B;
      var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': m.name + ' for each system' });
      var vm = yMax([m]), Y = function (v) { return T + (1 - Math.max(0, Math.min(vm, v)) / vm) * ph; };
      var ax = s('g', { class: 'vz-axis' }); svg.appendChild(ax);
      ticks(0, vm, big ? 5 : 3).forEach(function (v) { ax.appendChild(s('line', { x1: L, x2: W - Rr, y1: Y(v), y2: Y(v), class: v ? 'grid' : 'base' })); ax.appendChild(svgText(L - 8, Y(v) + 4, String(v) + (m.unit === '%' ? '%' : m.unit === 's' ? 's' : ''), 'tick', 'end')); });
      var n = ORD.length, gw = pw / n, bw = gw * (big ? .66 : .78);
      var vs = ORD.map(function (k) { var c = val(k, m); return c ? c.v : null; }).filter(function (v) { return v != null; });
      var best = m.lower ? Math.min.apply(null, vs) : Math.max.apply(null, vs);
      ORD.forEach(function (k, i) {
        var c = val(k, m), g = s('g', { class: 'sys' }), x = L + i * gw + (gw - bw) / 2, cx = x + bw / 2;
        g.appendChild(s('rect', { x: L + i * gw, y: T, width: gw, height: ph + B, class: 'hitr' }));
        if (c) {
          var y = Y(c.v);
          g.appendChild(barG(barPath(x, y, bw, T + ph - y, big ? 4 : 3), col(k), (i * 50) + 'ms', 0, 0, k));
          var cg = s('g', { class: 'cig' }); whisker(cg, cx, c, Y, 0); g.appendChild(cg);
          if (big || c.v === best) g.appendChild(svgText(cx, Math.min(y, c.ci ? Y(c.v + c.ci) : y) - 6, fmt(m, c.v).replace(/%$/, '').replace(/ s$/, ''), 'bv' + (c.v === best ? ' best' : '') + (big ? ' all' : ''), 'middle'));
        } else g.appendChild(svgText(cx, T + ph - 5, 'n/a', 'na', 'middle'));
        if (big) xLabels(g, k, cx, T + ph + 10); else g.appendChild(logoImgs(k, cx, T + ph + 7, Math.min(14, (gw - 4) / Math.max(1, ((X.LOGOS && X.LOGOS[k]) || []).length) - 2)));
        svg.appendChild(g);
        bindSys(g, k, function () { return sysHead(k) + ms.map(function (mm) { return row(mm.name, val(k, mm), mm, mm === m); }).join('') + '<div class="f">' + (c ? 'Rank ' + (ORD.filter(function (o) { var x = val(o, m); return x && (m.lower ? x.v < c.v : x.v > c.v); }).length + 1) + ' of ' + vs.length + ' on ' + esc(m.name.toLowerCase()) + '.' : esc(spec.na || 'Not applicable to this system.')) + '</div>'; });
      });
      p.appendChild(svg);
      return p;
    }
    function set(one) {
      st.one = one;
      allB.classList.toggle('on', !one); ms.forEach(function (m) { mB[m.key].classList.toggle('on', one === m.key); });
      grid.innerHTML = ''; grid.classList.toggle('one', !!one); grid.style.setProperty('--cols', spec.cols || Math.min(ms.length, 4));
      (one ? [MK[one]] : ms).forEach(function (m) { grid.appendChild(panel(m, !!one)); });
      F.emit(); refade(grid); regrow(grid);
    }
    grid.style.setProperty('--cols', spec.cols || Math.min(ms.length, 4));
    ms.forEach(function (m) { grid.appendChild(panel(m, false)); });
    F.on(wrap);
    whenSeen(grid, function () {});
    return wrap;
  }

  /* =====================================================================
     3. One bar chart, one metric at a time: chips to choose, or let it rotate
     ===================================================================== */
  function rotbar(spec) {
    var ORD = X_ORD.filter(function (k) { return !spec.skip || spec.skip.indexOf(k) < 0; });   // systems shown in this chart
    var ms = spec.keys.map(function (k) { return MK[k]; });
    var st = { i: 0, auto: !reduce, paused: false, seen: false, timer: null };
    var DWELL = spec.every || 2000;
    var wrap = el('div', { class: 'vz-rot' });
    var chips = el('div', { class: 'vz-chips vz-rchips', role: 'tablist', 'aria-label': 'Metric' });
    var cB = ms.map(function (m, i) {
      var gr = spec.groups && spec.groups.filter(function (g) { return g.keys[0] === m.key; })[0];
      if (gr) chips.appendChild(el('span', { class: 'vz-cgrp', style: 'color:' + gr.c, text: gr.label }));
      var b = el('button', { type: 'button', role: 'tab', html: '<span>' + (spec.short && spec.short[m.key] || m.html) + '</span><i class="prog"></i>' });
      b.addEventListener('click', function () { stop(); go(i); });
      chips.appendChild(b); return b;
    });
    var play = el('button', { type: 'button', class: 'vz-play', title: 'Pause the rotation' });
    play.addEventListener('click', function () { if (st.auto) stop(); else { st.auto = true; play.classList.remove('off'); play.title = 'Pause the rotation'; schedule(); } });
    wrap.appendChild(el('div', { class: 'vz-ctl' }, [chips, reduce ? null : play].filter(Boolean)));
    var cap = el('p', { class: 'vz-rcap' }); wrap.appendChild(cap);
    var fig = el('figure', { class: 'vz-card vz-bars vz-rfig2' });
    var W = 1000, H = 400, L = 54, Rr = 8, T = 30, B = 76, pw = W - L - Rr, ph = H - T - B;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img' });
    var ax = s('g', { class: 'vz-axis' }), gB = s('g');
    svg.appendChild(ax); svg.appendChild(gB); fig.appendChild(svg); wrap.appendChild(fig);
    if (spec.note) wrap.appendChild(el('p', { class: 'vz-miss', html: spec.note }));
    var n = ORD.length, gw = pw / n, bw = gw * .7, G = {};
    ORD.forEach(function (k, i) {
      var g = s('g', { class: 'sys' }), x = L + i * gw + (gw - bw) / 2;
      g.appendChild(s('rect', { x: L + i * gw, y: T, width: gw, height: ph + B, class: 'hitr' }));
      var bar = barG('', col(k), 0, 0, 'mbar', k), ci = s('path', { class: 'ci' }), bv = svgText(x + bw / 2, 0, '', 'bv all', 'middle'), na = svgText(x + bw / 2, T + ph - 6, 'n/a', 'na', 'middle');
      g.appendChild(bar); g.appendChild(ci); g.appendChild(bv); g.appendChild(na);
      xLabels(g, k, x + bw / 2, T + ph + 10);
      gB.appendChild(g);
      G[k] = { g: g, x: x, bar: bar, ci: ci, bv: bv, na: na, cur: { v: 0, lo: 0, hi: 0 } };
      bindSys(g, k, function () { var m = ms[st.i], c = val(k, m); return sysHead(k) + ms.map(function (mm, j) { return row(mm.name, val(k, mm), mm, j === st.i); }).join('') + '<div class="f">' + (c ? '' : esc(spec.na || 'Not applicable to this system.')) + esc(group(k)) + '</div>'; });
    });
    function go(i, first) {
      st.i = i; var m = ms[i];
      cB.forEach(function (b, j) { b.classList.toggle('on', j === i); b.setAttribute('aria-selected', String(j === i)); b.classList.remove('run'); });
      cap.innerHTML = '<b>' + esc(m.name) + '</b>' + (m.lower ? ' · lower is better' : '') + (spec.desc && spec.desc[m.key] ? ' · ' + spec.desc[m.key] : '');
      svg.setAttribute('aria-label', m.name + ' for each system');
      var vm = yMax([m]), Y = function (v) { return T + (1 - Math.max(0, Math.min(vm, v)) / vm) * ph; };
      ax.innerHTML = ''; refade(ax);
      ticks(0, vm, 5).forEach(function (v) { ax.appendChild(s('line', { x1: L, x2: W - Rr, y1: Y(v), y2: Y(v), class: v ? 'grid' : 'base' })); ax.appendChild(svgText(L - 10, Y(v) + 4, String(v) + (m.unit === '%' ? '%' : m.unit === 's' ? ' s' : ''), 'tick', 'end')); });
      var vs = ORD.map(function (k) { var c = val(k, m); return c ? c.v : null; }).filter(function (v) { return v != null; });
      var best = m.lower ? Math.min.apply(null, vs) : Math.max.apply(null, vs);
      var from = {}, to = {};
      ORD.forEach(function (k) {
        var c = val(k, m), o = G[k];
        from[k] = o.cur;
        to[k] = c ? { v: c.v, y: Y(c.v), lo: c.ci ? Y(c.oneSided ? c.v : Math.max(0, c.v - c.ci)) : null, hi: c.ci ? Y(c.v + c.ci) : null } : { v: 0, y: T + ph, lo: null, hi: null };
        if (from[k].y == null) from[k] = { v: 0, y: T + ph, lo: null, hi: null };
        o.na.style.opacity = c ? '0' : '1';
        o.bv.classList.toggle('best', !!c && c.v === best);
        o.bv.style.opacity = c ? '' : '0';
      });
      tween(first ? 1000 : 650, function (e) {
        ORD.forEach(function (k) {
          var f = from[k], t = to[k], o = G[k], y = f.y + (t.y - f.y) * e, v = f.v + (t.v - f.v) * e;
          o.bar.setD(barPath(o.x, y, bw, T + ph - y, 4));
          var cx = o.x + bw / 2;
          if (t.hi != null) { var hi = (f.hi != null ? f.hi : f.y) + (t.hi - (f.hi != null ? f.hi : f.y)) * e, lo = (f.lo != null ? f.lo : f.y) + (t.lo - (f.lo != null ? f.lo : f.y)) * e; o.ci.setAttribute('d', 'M' + cx + ',' + lo + 'V' + hi + 'M' + (cx - 3.5) + ',' + hi + 'H' + (cx + 3.5) + 'M' + (cx - 3.5) + ',' + lo + 'H' + (cx + 3.5)); o.ci.style.opacity = e; }
          else o.ci.style.opacity = 1 - e;
          o.bv.setAttribute('y', Math.min(y, t.hi != null ? (f.hi != null ? f.hi : f.y) + (t.hi - (f.hi != null ? f.hi : f.y)) * e : y) - 7);
          o.bv.textContent = (+v).toFixed(m.dp != null ? m.dp : 1);
        });
      }, function () { ORD.forEach(function (k) { G[k].cur = to[k]; }); });
      F.emit();
      schedule();
    }
    function schedule() {
      clearTimeout(st.timer);
      if (!st.auto || !st.seen || st.paused) return;
      var b = cB[st.i]; b.classList.remove('run'); void b.offsetWidth; b.style.setProperty('--dwell', DWELL + 'ms'); b.classList.add('run');
      st.timer = setTimeout(function () { go((st.i + 1) % ms.length); }, DWELL);
    }
    function stop() { st.auto = false; clearTimeout(st.timer); cB.forEach(function (b) { b.classList.remove('run'); }); play.classList.add('off'); play.title = 'Rotate through the metrics'; }
    // pause while the reader is on the chart, and whenever it is off screen
    fig.addEventListener('pointerenter', function () { st.paused = true; clearTimeout(st.timer); cB.forEach(function (b) { b.classList.remove('run'); }); });
    fig.addEventListener('pointerleave', function () { st.paused = false; schedule(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { var vis = es[0].isIntersecting; if (vis && !st.seen) { st.seen = true; go(st.i, true); } else if (vis) { st.seen = true; schedule(); } else { st.seen = false; clearTimeout(st.timer); cB.forEach(function (b) { b.classList.remove('run'); }); } }, { threshold: 0.35 }).observe(fig);
    else { st.seen = true; go(0, true); }
    F.on(fig);
    return wrap;
  }

  /* =====================================================================
     3. Scatter: any metric against any other
     ===================================================================== */
  function scatter() {
    var PRE = [
      { x: 'visualPositive', y: 'ptask1', t: 'Seeing vs task success' },
      { x: 'audioUser', y: 'ptask1', t: 'Hearing vs task success' },
      { x: 'latency', y: 'ptask1', t: 'Task success vs latency' }
    ];
    /* any metric on either axis; the suggested pairs start from the headline numbers */
    var st = { x: 'visualPositive', y: 'ptask1' };
    var wrap = el('div', { class: 'vz-sc' });
    var FAMS = [['stage', 'Task success'], ['cue', 'Cue handling'], ['conv', 'Conversation']];
    var KEEP = ['ptask1', 'visualPositive', 'visualDistractor', 'audioUser', 'audioNonUser', 'tor2', 'sbc', 'latency', 'utmos'];
    function sel(axis) {
      var sl = el('select', { 'aria-label': axis.toUpperCase() + ' axis metric' });
      FAMS.forEach(function (f) { var og = el('optgroup', { label: f[1] }); MET.filter(function (m) { return m.fam === f[0] && KEEP.indexOf(m.key) >= 0; }).forEach(function (m) { og.appendChild(el('option', { value: m.key, text: m.name + (m.lower ? ' (lower is better)' : '') })); }); sl.appendChild(og); });
      sl.addEventListener('change', function () { st[axis] = sl.value; draw(); });
      return sl;
    }
    var sx = sel('x'), sy = sel('y');
    sx.value = st.x; sy.value = st.y;
    var swap = el('button', { type: 'button', class: 'vz-swap', title: 'Swap the axes', html: '⇄' });
    swap.addEventListener('click', function () { var t = st.x; st.x = st.y; st.y = t; draw(); });
    var chips = el('div', { class: 'vz-chips', role: 'group', 'aria-label': 'Suggested comparisons' });
    PRE.forEach(function (p) { var b = el('button', { type: 'button', text: p.t }); b.addEventListener('click', function () { st.x = p.x; st.y = p.y; draw(); }); p.b = b; chips.appendChild(b); });
    var side = el('div', { class: 'vz-scside' }), read = el('div', { class: 'vz-read', 'aria-live': 'polite' });
    side.appendChild(el('div', { class: 'vz-ctl vz-axes' }, [el('label', {}, [el('span', { text: 'Y axis' }), sy]), swap, el('label', {}, [el('span', { text: 'X axis' }), sx])]));
    side.appendChild(read);
    side.appendChild(el('p', { class: 'vz-kl vz-sugg', text: 'Suggested comparisons' }));
    side.appendChild(chips);
    wrap.appendChild(side);
    var fig = el('figure', { class: 'vz-card' });
    var W = 760, H = 540, L = 74, Rr = 30, T = 26, B = 70, pw = W - L - Rr, ph = H - T - B;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img' });
    var gAx = s('g', { class: 'vz-axis' }), gDots = s('g');
    svg.appendChild(gAx); svg.appendChild(gDots); fig.appendChild(svg);
    var miss = el('p', { class: 'vz-miss' }); fig.appendChild(miss);
    wrap.appendChild(fig);
    var P = {};
    SYS.forEach(function (k) {
      var g = s('g', { class: 'pt', style: 'display:none' });
      g.appendChild(s('line', { class: 'wx', stroke: col(k) })); g.appendChild(s('line', { class: 'wy', stroke: col(k) }));
      g.appendChild(s('line', { class: 'lead', stroke: col(k) }));
      g.appendChild(s('circle', { r: 18, class: 'hitc' }));
      g.appendChild(s('circle', { r: 8, fill: col(k), class: 'mk' }));
      var t = s('text', { class: 'nm' }); t.textContent = NAME[k]; g.appendChild(t);
      gDots.appendChild(g);
      P[k] = { g: g, cur: null };
      bindSys(g, k, function () { var mx = MK[st.x], my = MK[st.y]; return sysHead(k) + row(my.name, val(k, my), my) + row(mx.name, val(k, mx), mx) + '<div class="f">' + esc(group(k)) + '</div>'; });
    });
    function dom(m, ks) {
      var lo = Infinity, hi = -Infinity;
      ks.forEach(function (k) { var c = val(k, m); lo = Math.min(lo, c.v - (c.oneSided ? 0 : (c.ci || 0))); hi = Math.max(hi, c.v + (c.ci || 0)); });
      var pad = (hi - lo) * .08 || 1; lo -= pad; hi += pad;
      if (m.unit === '%') { lo = Math.max(0, lo); hi = Math.min(100, hi); }
      var tk = ticks(lo, hi, 6); return { lo: Math.min(lo, tk[0]), hi: Math.max(hi, tk[tk.length - 1]), tk: tk.filter(function (v) { return v >= lo - 1e-9 && v <= hi + 1e-9; }) };
    }
    function draw() {
      sx.value = st.x; sy.value = st.y;
      PRE.forEach(function (p) { p.b.classList.toggle('on', p.x === st.x && p.y === st.y); });
      var mx = MK[st.x], my = MK[st.y];
      var ks = SYS.filter(function (k) { return val(k, mx) && val(k, my); });
      var out = SYS.filter(function (k) { return ks.indexOf(k) < 0; });
      var best = function (m) { var b = null; ks.forEach(function (k) { var c = val(k, m); if (c && (!b || (m.lower ? c.v < b.v : c.v > b.v))) b = { k: k, v: c.v }; }); return b; };
      var fv = function (m, v) { return v.toFixed(m.dp != null ? m.dp : 1) + (m.unit === '%' ? '%' : m.unit === 's' ? ' s' : ''); };
      var by = best(my), bx = best(mx);
      read.innerHTML = by && bx ? '<p><span>Best on ' + (my.nameH || esc(my.name.toLowerCase())) + '</span><b>' + logos(by.k) + esc(NAME[by.k]) + '</b><i>' + fv(my, by.v) + '</i></p>' +
        '<p><span>Best on ' + (mx.nameH || esc(mx.name.toLowerCase())) + '</span><b>' + logos(bx.k) + esc(NAME[bx.k]) + '</b><i>' + fv(mx, bx.v) + '</i></p>' : '';
      refade(read);
      miss.innerHTML = out.length ? 'Not shown, as one of the two metrics does not apply: ' + out.map(function (k) { return esc(NAME[k]); }).join(', ') + '.' : '';
      svg.setAttribute('aria-label', my.name + ' against ' + mx.name + ', one point per system.');
      gAx.innerHTML = ''; refade(gAx);
      if (!ks.length) return;
      var dx = dom(mx, ks), dy = dom(my, ks);
      var X = function (v) { return L + (v - dx.lo) / (dx.hi - dx.lo) * pw; }, Y = function (v) { return T + (1 - (v - dy.lo) / (dy.hi - dy.lo)) * ph; };
      dx.tk.forEach(function (v) { gAx.appendChild(s('line', { x1: X(v), x2: X(v), y1: T, y2: T + ph, class: 'grid' })); gAx.appendChild(svgText(X(v), T + ph + 20, fmt(mx, v).replace(/\.0(%| s)?$/, '$1'), 'tick', 'middle')); });
      dy.tk.forEach(function (v) { gAx.appendChild(s('line', { x1: L, x2: L + pw, y1: Y(v), y2: Y(v), class: 'grid' })); gAx.appendChild(svgText(L - 10, Y(v) + 4, fmt(my, v).replace(/\.0(%| s)?$/, '$1'), 'tick', 'end')); });
      // the best quadrant: better than the median system on both metrics
      var med = function (m) { var v = ks.map(function (k) { return val(k, m).v; }).sort(function (a, b) { return a - b; }), n = v.length; return n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2; };
      var qx = X(med(mx)), qy = Y(med(my)), qx0 = mx.lower ? L : qx, qx1 = mx.lower ? qx : L + pw, qy0 = my.lower ? qy : T, qy1 = my.lower ? T + ph : qy;
      var qr = s('rect', { x: qx0, y: qy0, width: Math.max(0, qx1 - qx0), height: Math.max(0, qy1 - qy0), rx: 6, class: 'bestq' });
      gAx.insertBefore(qr, gAx.firstChild);
      gAx.appendChild(s('line', { x1: qx, x2: qx, y1: T, y2: T + ph, class: 'medl' })); gAx.appendChild(s('line', { x1: L, x2: L + pw, y1: qy, y2: qy, class: 'medl' }));
      gAx.appendChild(svgText(mx.lower ? qx0 + 10 : qx1 - 10, my.lower ? qy1 - 10 : qy0 + 20, '★ Best on both', 'bestt', mx.lower ? 'start' : 'end'));
      gAx.appendChild(svgText(L + pw / 2, H - 14, (mx.nameS || esc(mx.name)) + (mx.lower ? '  ←' : '  →'), 'at', 'middle'));
      var yt = svgText(0, 0, (my.nameS || esc(my.name)) + (my.lower ? '  ↓' : '  ↑'), 'at', 'middle'); yt.setAttribute('transform', 'translate(18,' + (T + ph / 2) + ') rotate(-90)'); gAx.appendChild(yt);
      if (mx.unit === '%' && my.unit === '%' && mx.fam === my.fam) {
        var a = Math.max(dx.lo, dy.lo), b = Math.min(dx.hi, dy.hi);
        if (b > a) { gAx.appendChild(s('line', { x1: X(a), y1: Y(a), x2: X(b), y2: Y(b), class: 'diag' })); gAx.appendChild(svgText(X(b) - 4, Y(b) + 14, 'equal', 'xs', 'end')); }
      }
      // where each point goes, and where its name fits
      var boxes = [], tgt = {};
      ks.map(function (k) { return { k: k, x: X(val(k, mx).v), y: Y(val(k, my).v) }; }).sort(function (a, b) { return a.y - b.y; }).forEach(function (p) {
        var w = NAME[p.k].length * 7.2 + 4, h = 14, cand = [[13, 4.5, 'start'], [-13, 4.5, 'end'], [0, -14, 'middle'], [0, 24, 'middle'], [13, -10, 'start'], [13, 18, 'start'], [-13, -10, 'end'], [-13, 18, 'end'],
          [26, -24, 'start'], [26, 34, 'start'], [-26, -24, 'end'], [-26, 34, 'end'], [0, -32, 'middle'], [40, -40, 'start'], [40, 50, 'start'], [-40, -40, 'end'], [0, 46, 'middle']];
        var pick = cand[0], ok = false;
        for (var i = 0; i < cand.length && !ok; i++) {
          var c = cand[i], x0 = p.x + c[0] - (c[2] === 'end' ? w : c[2] === 'middle' ? w / 2 : 0), y0 = p.y + c[1] - 11;
          if (x0 < L - 30 || x0 + w > W - 4 || y0 < 4 || y0 + h > T + ph + 8) continue;
          ok = !boxes.some(function (bx) { return x0 < bx[0] + bx[2] && x0 + w > bx[0] && y0 < bx[1] + bx[3] && y0 + h > bx[1]; }) &&
            !ks.some(function (o) { var ox = X(val(o, mx).v), oy = Y(val(o, my).v); return o !== p.k && ox > x0 - 8 && ox < x0 + w + 8 && oy > y0 - 8 && oy < y0 + h + 8; });
          if (ok) { pick = c; boxes.push([x0, y0, w, h]); }
          if (!ok && i === cand.length - 1) { pick = cand[0]; ok = true; }
        }
        var cx = val(p.k, mx), cy = val(p.k, my);
        tgt[p.k] = { x: p.x, y: p.y, lx: pick[0], ly: pick[1], la: pick[2], show: ok,
          wx: [X(Math.max(dx.lo, cx.v - (cx.oneSided ? 0 : (cx.ci || 0)))), X(Math.min(dx.hi, cx.v + (cx.ci || 0)))],
          wy: [Y(Math.max(dy.lo, cy.v - (cy.oneSided ? 0 : (cy.ci || 0)))), Y(Math.min(dy.hi, cy.v + (cy.ci || 0)))] };
      });
      SYS.forEach(function (k) { P[k].g.style.display = tgt[k] ? '' : 'none'; });
      var from = {}; ks.forEach(function (k) { from[k] = P[k].cur || { x: tgt[k].x, y: T + ph, wx: [tgt[k].x, tgt[k].x], wy: [T + ph, T + ph] }; });
      ks.forEach(function (k) { var t = P[k].g.querySelector('text'); t.setAttribute('text-anchor', tgt[k].la); t.setAttribute('x', tgt[k].lx); t.setAttribute('y', tgt[k].ly); t.style.opacity = tgt[k].show ? '' : '0';
        var far = Math.abs(tgt[k].ly) > 20 || Math.abs(tgt[k].lx) > 20, ld = P[k].g.querySelector('.lead');
        ld.setAttribute('x2', far ? tgt[k].lx * .8 : 0); ld.setAttribute('y2', far ? (tgt[k].ly - 4) * .8 : 0); ld.style.opacity = far ? '' : '0'; });
      function lerp(a, b, e) { return a + (b - a) * e; }
      tween(700, function (e) {
        ks.forEach(function (k) {
          var f = from[k], t = tgt[k], x = lerp(f.x, t.x, e), y = lerp(f.y, t.y, e), g = P[k].g;
          g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
          var wx = g.querySelector('.wx'), wy = g.querySelector('.wy');
          wx.setAttribute('x1', lerp(f.wx[0], t.wx[0], e) - x); wx.setAttribute('x2', lerp(f.wx[1], t.wx[1], e) - x); wx.setAttribute('y1', 0); wx.setAttribute('y2', 0);
          wy.setAttribute('y1', lerp(f.wy[0], t.wy[0], e) - y); wy.setAttribute('y2', lerp(f.wy[1], t.wy[1], e) - y); wy.setAttribute('x1', 0); wy.setAttribute('x2', 0);
        });
      }, function () { ks.forEach(function (k) { P[k].cur = tgt[k]; }); });
    }
    F.on(fig);
    var started = false;
    whenSeen(fig, function () { if (!started) { started = true; draw(); } });
    return wrap;
  }

  /* =====================================================================
     4. Per world: grouped bars, world by world, with each system's rank alongside
     ===================================================================== */
  function worlds() {
    var WS = R.meta.worlds, n = SYS.length;
    var on = {}; SYS.forEach(function (k) { on[k] = true; });
    var wrap = el('div', { class: 'vz-worlds' });
    var leg = el('div', { class: 'vz-legend vz-wleg', role: 'group', 'aria-label': 'Systems shown' });
    var lb = {};
    ORD.forEach(function (k) {
      var b = el('button', { type: 'button', class: 'on', 'aria-pressed': 'true', html: '<i class="sw" style="--c:' + col(k) + '"></i><i class="lg">' + logos(k) + '</i><span>' + esc(NAME[k]) + '</span>' });
      b.addEventListener('click', function () { if (on[k] && ORD.filter(function (x) { return on[x]; }).length === 1) return; on[k] = !on[k]; b.classList.toggle('on', on[k]); b.setAttribute('aria-pressed', String(on[k])); drawBars(true); });
      b.addEventListener('pointerenter', function () { if (on[k]) { F.hov = k; F.emit(); } });
      b.addEventListener('pointerleave', function () { F.hov = null; F.emit(); });
      lb[k] = b; leg.appendChild(b);
    });
    var quick = el('div', { class: 'vz-chips vz-wq' });
    [['All nine', function () { return true; }], ['Top four', function (k) { return ORD.indexOf(k) < 4; }], ['Speech systems', function (k) { return k !== 'tv'; }], ['Full-duplex', function (k) { return ['geminilive', 'gptlive', 'gander', 'venus', 'duplexomni'].indexOf(k) >= 0; }]].forEach(function (q) {
      var b = el('button', { type: 'button', text: q[0] });
      b.addEventListener('click', function () { ORD.forEach(function (k) { on[k] = q[1](k); lb[k].classList.toggle('on', on[k]); lb[k].setAttribute('aria-pressed', String(on[k])); }); drawBars(true); });
      quick.appendChild(b);
    });
    wrap.appendChild(leg); wrap.appendChild(quick);
    var row2 = el('div', { class: 'vz-wrow' }); wrap.appendChild(row2);

    /* the bars */
    var fb = el('figure', { class: 'vz-card vz-bars' });
    var W = 1000, H = 470, L = 50, Rr = 8, T = 24, B = 94, pw = W - L - Rr, ph = H - T - B;
    var sb = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Task success of each system, grouped by world.' });
    fb.appendChild(sb); row2.appendChild(fb);
    var max = 0; SYS.forEach(function (k) { WS.forEach(function (w) { var c = R.perWorld.rows[k][w.key]; if (c) max = Math.max(max, c.v); }); });
    var vm = Math.ceil(max / 10) * 10, Y = function (v) { return T + (1 - Math.max(0, v) / vm) * ph; };
    function wTip(k, w) {
      return function () {
        var cv = R.perWorld.rows[k][w.key];
        return sysHead(k) + WS.map(function (x) { var c = R.perWorld.rows[k][x.key]; return '<div class="r' + (x === w ? ' on' : '') + '"><i style="background:transparent"></i><span>' + esc(x.label) + (c && c.reduced ? '*' : '') + '</span><b>' + (c ? c.v.toFixed(1) + '%' : 'n/a') + '</b><span>#' + rank[k][x.key] + '</span></div>'; }).join('') +
          '<div class="f">' + (cv && cv.reduced ? '* ' + w.label + ': averaged over the ' + cv.n + ' of ' + w.n + ' tasks with a valid run.' : 'Rank among all nine systems in each world.') + '</div>';
      };
    }
    var focus = null, built = null, geo = null, yv = { vm: vm };
    function build() {
      sb.innerHTML = '';
      var ax = s('g', { class: 'vz-axis' }), grid = s('g'); ax.appendChild(grid); sb.appendChild(ax);
      var ks = ORD.filter(function (k) { return on[k]; }), gs = {}, items = [], heads = [], seps = [], built0 = {};
      ks.forEach(function (k) { gs[k] = s('g', { class: 'sys' }); });
      WS.forEach(function (w, wi) {
        if (wi) { var sp = s('line', { y1: T, y2: T + ph, class: 'sep' }); ax.appendChild(sp); seps.push(sp); }
        (built0.bgs = built0.bgs || []);
        var fo = s('foreignObject', { y: T + ph + 30, height: 52 });
        fo.innerHTML = '<div xmlns="http://www.w3.org/1999/xhtml" class="vz-wh"><span class="ic">' + (X.WSYM[w.key] || '') + '</span><b>' + esc(w.label) + '</b><span>' + w.n + ' tasks</span></div>';
        ax.appendChild(fo); heads.push(fo);
        ks.forEach(function (k, j) {
          var c = R.perWorld.rows[k][w.key], g = gs[k], it = { wi: wi, j: j, k: k, c: c };
          it.hit = s('rect', { y: T, height: ph, class: 'hitr' }); g.appendChild(it.hit);
          if (c) { it.bar = barG('', col(k), (wi * 90 + j * 35) + 'ms', w.key, 0, k); g.appendChild(it.bar); it.t = svgText(0, 0, '', 'bv', 'middle'); g.appendChild(it.t); }
          var lf = ((X.LOGOS && X.LOGOS[k]) || [])[0];
          if (lf) { it.img = s('image', { href: 'img/logos/' + lf + '.webp' }); g.appendChild(it.img); }
          it.hit.addEventListener('pointermove', function (e) { showTip(wTip(k, w)(), e); });
          items.push(it);
        });
      });
      ks.forEach(function (k) { sb.appendChild(gs[k]); bindSys(gs[k], k, null); });
      built = { ax: ax, grid: grid, ks: ks, items: items, heads: heads, seps: seps, bgs: built0.bgs };
      F.emit();
    }
    function target(f) {   // where each world sits: all side by side, or one filling the plot
      var gw = pw / WS.length;
      return WS.map(function (w, wi) { return f == null ? { x: L + wi * gw, w: gw } : wi === f ? { x: L, w: pw } : wi < f ? { x: L, w: 0 } : { x: W - Rr, w: 0 }; });
    }
    function vmFor(f) {
      if (f == null) return vm;
      var m = 0; ORD.forEach(function (k) { var c = R.perWorld.rows[k][WS[f].key]; if (c) m = Math.max(m, c.v); });
      return Math.max(10, Math.ceil(m * 1.1 / 10) * 10);
    }
    function axis(v1) {
      var gr = built.grid; gr.innerHTML = ''; refade(gr);
      var Yv = function (v) { return T + (1 - v / v1) * ph; };
      ticks(0, v1, 5).forEach(function (v) { gr.appendChild(s('line', { x1: L, x2: W - Rr, y1: Yv(v), y2: Yv(v), class: v ? 'grid' : 'base' })); gr.appendChild(svgText(L - 10, Yv(v) + 4, v + '%', 'tick', 'end')); });
    }
    /* each world grows its bars its own way */
    function growE(w, e, j, n) {
      var sd = w === 'pedestrian' ? .07 : w === 'minecraft' ? .05 : .03, p = Math.max(0, Math.min(1, (e - j * sd) / Math.max(.2, 1 - (n - 1) * sd)));
      var out = function (t) { return 1 - Math.pow(1 - t, 3); }, back = function (t, k) { return 1 + (k + 1) * Math.pow(t - 1, 3) + k * Math.pow(t - 1, 2); };
      if (w === 'minecraft') return Math.floor(out(p) * 7) / 7;   // block by block
      if (w === 'pedestrian') return back(p, 1.4);                                          // steps in with a small bounce
      if (w === 'incar') return p < .55 ? 1.12 * Math.pow(p / .55, 2) : 1.12 - .12 * out((p - .55) / .45);   // accelerate, overshoot, brake
      if (w === 'computeruse') return p;                                                    // a steady progress bar
      return out(p);                                                                        // smart home: a smooth glide
    }
    function paint(G, v, mo) {
      var n = built.ks.length, Yv = function (x) { return T + (1 - Math.max(0, Math.min(v, x)) / v) * ph; };
      built.heads.forEach(function (fo, wi) { var g = G[wi]; fo.setAttribute('y', T + ph + 30 + (g.w > pw * .6 ? 8 : 0)); fo.setAttribute('x', g.x); fo.setAttribute('width', Math.max(1, g.w)); fo.style.opacity = Math.min(1, g.w / 120); });
      built.seps.forEach(function (sp, i) { var x = G[i + 1].x; sp.setAttribute('x1', x); sp.setAttribute('x2', x); sp.style.opacity = focus == null || G[i + 1].w > 1 || G[i].w > 1 ? Math.min(1, Math.min(G[i].w, G[i + 1].w) / 60) : 0; });
      built.items.forEach(function (it) {
        var g = G[it.wi], inner = g.w * .86, gap = Math.min(10, inner * .012 + (n > 6 ? 1.5 : 3)), bw = Math.min(84, Math.max(0, (inner - gap * (n - 1)) / n));
        var span = n * bw + (n - 1) * gap, x = g.x + (g.w - span) / 2 + it.j * (bw + gap), big = g.w > pw * .6;
        it.hit.setAttribute('x', x - gap / 2); it.hit.setAttribute('width', Math.max(0, bw + gap));
        if (it.bar) {
          var vv = it.c.v;
          if (mo && it.wi === mo.wi) { var pc = mo.from >= 0 ? R.perWorld.rows[it.k][WS[mo.from].key] : null, p0 = pc ? pc.v : 0; vv = p0 + (it.c.v - p0) * growE(WS[it.wi].key, mo.e, it.j, n); }
          var y = Yv(vv);
          it.bar.setD(worldPath(WS[it.wi].key, x, y, bw, T + ph - y)); if (it.bar.setBox) it.bar.setBox(x, y, bw, T + ph - y);
          it.t.setAttribute('x', x + bw / 2); it.t.setAttribute('y', y - 6);
          it.t.textContent = big ? vv.toFixed(1) : vv >= 10 ? Math.round(vv) : vv.toFixed(1);
          it.t.style.display = 'none';
        }
        if (it.img) { var lz = Math.max(0, Math.min(big ? 24 : 15, bw + gap - 1)); it.img.setAttribute('x', x + bw / 2 - lz / 2); it.img.setAttribute('y', T + ph + 6); it.img.setAttribute('width', lz); it.img.setAttribute('height', lz); }
      });
    }
    function place(f, instant) {
      var prev = focus; focus = f;
      var to = target(f), from = geo || to, v0 = yv.vm, v1 = vmFor(f);
      axis(v1);
      wcB.forEach(function (b, i) { var on2 = (i === 0 && f == null) || i - 1 === f; b.classList.toggle('on', on2); b.setAttribute('aria-selected', String(on2)); });
      band.style.opacity = f == null ? 0 : 1; if (f != null) band.setAttribute('x', rx(f) - 20);
      fr.classList.toggle('foc', f != null);
      Array.prototype.forEach.call(sr.querySelectorAll('.nd'), function (nd) { nd.classList.toggle('dim', f != null && +nd.getAttribute('data-w') !== f); });
      sb.setAttribute('aria-label', f == null ? 'Task success of each system, grouped by world.' : 'Task success of each system in ' + WS[f].label + '.');
      if (prev != null && f != null && prev !== f && !instant) {   // world to world: bars stay put, only heights move
        geo = to;
        tween(1100, function (e) { yv.vm = v0 + (v1 - v0) * Math.min(1, e * 1.5); paint(to, yv.vm, { wi: f, from: prev, e: e }); });
        return;
      }
      var grow = prev == null && f != null && !instant;
      tween(instant ? 0 : grow ? 1300 : 900, function (e) {
        var ez = grow ? Math.min(1, e * 1.6) : e;
        var G = to.map(function (t, i) { return { x: from[i].x + (t.x - from[i].x) * ez, w: from[i].w + (t.w - from[i].w) * ez }; });
        yv.vm = v0 + (v1 - v0) * ez; geo = G; paint(G, yv.vm, grow ? { wi: f, from: -1, e: e } : null);
      });
    }
    function drawBars(again) { build(); place(focus, true); if (again) regrow(fb); }

    /* world chips: all, or one world at a time; they step through on their own */
    var wst = { auto: !reduce, seen: false, paused: false, timer: null };
    var wchips = el('div', { class: 'vz-chips vz-rchips vz-wchips', role: 'tablist', 'aria-label': 'World' });
    var wcB = [null].concat(WS.map(function (w, i) { return i; })).map(function (f) {
      var w = f == null ? null : WS[f];
      var b = el('button', { type: 'button', role: 'tab', html: '<span>' + (w ? '<i class="wi">' + (X.WSYM[w.key] || '') + '</i>' + esc(w.label) : 'All worlds') + '</span><i class="prog"></i>' });
      b.addEventListener('click', function () { wstop(); place(f); });
      wchips.appendChild(b); return b;
    });
    var wplay = el('button', { type: 'button', class: 'vz-play', title: 'Pause the tour' });
    wplay.addEventListener('click', function () { if (wst.auto) wstop(); else { wst.auto = true; wplay.classList.remove('off'); wplay.title = 'Pause the tour'; wsched(); } });
    wrap.insertBefore(el('div', { class: 'vz-ctl' }, [wchips, reduce ? null : wplay].filter(Boolean)), leg);
    function cur() { return focus == null ? 0 : focus + 1; }
    function wsched() {
      clearTimeout(wst.timer);
      wcB.forEach(function (b) { b.classList.remove('run'); });
      if (!wst.auto || !wst.seen || wst.paused) return;
      var d = focus == null ? 3600 : 2800, b = wcB[cur()]; void b.offsetWidth; b.style.setProperty('--dwell', d + 'ms'); b.classList.add('run');
      wst.timer = setTimeout(function () { var nx = (cur() + 1) % wcB.length; place(nx === 0 ? null : nx - 1); wsched(); }, d);
    }
    function wstop() { wst.auto = false; clearTimeout(wst.timer); wcB.forEach(function (b) { b.classList.remove('run'); }); wplay.classList.add('off'); wplay.title = 'Tour the worlds'; }
    row2.addEventListener('pointerenter', function () { wst.paused = true; wsched(); });
    row2.addEventListener('pointerleave', function () { wst.paused = false; wsched(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { wst.seen = es[0].isIntersecting; wsched(); }, { threshold: 0.35 }).observe(fb);

    /* the ranks */
    var rank = {};
    WS.forEach(function (w) {
      SYS.slice().sort(function (a, b) { var x = R.perWorld.rows[a][w.key], y = R.perWorld.rows[b][w.key]; return ((y ? y.v : -1) - (x ? x.v : -1)) || (R.main.rows[b].ptask1.v - R.main.rows[a].ptask1.v); })
        .forEach(function (k, i) { (rank[k] = rank[k] || {})[w.key] = i + 1; });
    });
    var fr = el('figure', { class: 'vz-card vz-ranks' });
    var RW = 470, RH = 462, RL = 34, RR = 150, RT = 24, RB = 64, rpw = RW - RL - RR, rph = RH - RT - RB;
    var sr = s('svg', { viewBox: '0 0 ' + RW + ' ' + RH, role: 'img', 'aria-label': 'Each system’s rank in each world, connected across worlds.' });
    fr.appendChild(el('p', { class: 'vz-kl vz-rk', text: 'Rank in each world' }));
    fr.appendChild(sr); row2.appendChild(fr);
    var rx = function (i) { return RL + i / (WS.length - 1) * rpw; }, ry = function (r) { return RT + (r - 1) / (n - 1) * rph; };
    var band = s('rect', { y: RT - 14, width: 40, height: rph + 28, rx: 10, class: 'wband' }); sr.appendChild(band);
    var rax = s('g', { class: 'vz-axis' }); sr.appendChild(rax);
    for (var r = 1; r <= n; r++) { rax.appendChild(s('line', { x1: rx(0), x2: rx(WS.length - 1), y1: ry(r), y2: ry(r), class: 'grid' })); rax.appendChild(svgText(RL - 12, ry(r) + 4, '#' + r, 'tick', 'end')); }
    WS.forEach(function (w, i) {
      var fo = s('foreignObject', { x: rx(i) - 16, y: RT + rph + 12, width: 32, height: 28 });
      fo.innerHTML = '<div xmlns="http://www.w3.org/1999/xhtml" class="vz-wh sm" title="' + esc(w.label) + '"><span class="ic">' + (X.WSYM[w.key] || '') + '</span></div>';
      rax.appendChild(fo);
    });
    ORD.forEach(function (k, i) {
      var g = s('g', { class: 'sys rk' }), c = col(k), ys = WS.map(function (w) { return ry(rank[k][w.key]); });
      var d = 'M' + rx(0) + ',' + ys[0]; for (var j = 1; j < ys.length; j++) { var x0 = rx(j - 1), x1 = rx(j), m = (x1 - x0) / 2; d += 'C' + (x0 + m) + ',' + ys[j - 1] + ' ' + (x1 - m) + ',' + ys[j] + ' ' + x1 + ',' + ys[j]; }
      g.appendChild(s('path', { d: d, class: 'ln', stroke: c, pathLength: 1, style: 'transition-delay:' + (i * 70) + 'ms' }));
      g.appendChild(s('path', { d: d, class: 'hit' }));
      ys.forEach(function (y, j) { g.appendChild(s('circle', { cx: rx(j), cy: y, r: 7, fill: c, class: 'nd', 'data-w': j, style: 'transition-delay:' + (500 + j * 90) + 'ms' })); });
      var t = svgText(rx(WS.length - 1) + 12, ys[ys.length - 1] + 4.5, esc(NAME[k]), 'nm'); g.appendChild(t);
      sr.appendChild(g);
      bindSys(g, k, wTip(k, WS[0]));
    });
    drawBars(false);
    F.on(wrap);
    whenSeen(fb, function () {}); whenSeen(fr, function () {});
    return wrap;
  }


  /* =====================================================================
     Per model: pick a system, see every metric in a bento grid
     ===================================================================== */
  function models() {
    var st = { k: ORD.filter(function (k) { return k !== 'tv'; })[0] };
    var wrap = el('div', { class: 'vz-models' });
    var pick = el('div', { class: 'vz-mpick', role: 'tablist', 'aria-label': 'Model' }), pB = {};
    ORD.forEach(function (k) {
      var b = el('button', { type: 'button', role: 'tab', html: '<i class="lg">' + logos(k) + '</i><span>' + esc(NAME[k]) + '</span>', style: '--c:' + col(k) });
      b.addEventListener('click', function () { show(k); }); pB[k] = b; pick.appendChild(b);
    });
    wrap.appendChild(pick);
    var grid = el('div', { class: 'vz-bento' }); wrap.appendChild(grid);
    function rank(m, k) {
      var c = val(k, m); if (!c) return null;
      var vs = SYS.map(function (x) { var d = val(x, m); return d ? d.v : null; }).filter(function (v) { return v != null; });
      var rs = SYS.filter(function (x) { return x !== 'tv'; }).map(function (x) { var d = val(x, m); return d ? d.v : null; }).filter(function (v) { return v != null; });   // ranks leave out the no-audio baseline
      return { r: 1 + rs.filter(function (v) { return m.lower ? v < c.v : v > c.v; }).length, n: rs.length, best: m.lower ? Math.min.apply(null, vs) : Math.max.apply(null, vs), max: Math.max.apply(null, vs) };
    }
    // tiles: [key, size class, group label]
    var T = [['ptask1', 'hero', 'Task success'], ['s1', '', 'Stages'], ['s2', '', 'Stages'],
      ['visualPositive', '', 'Visual cues'], ['visualDistractor', '', 'Visual cues'], ['audioUser', '', 'Audio cues'], ['audioNonUser', '', 'Audio cues'],
      ['tor2', '', 'Conversation'], ['sbc', '', 'Conversation'], ['latency', '', 'Conversation'], ['utmos', '', 'Conversation']];
    var tiles = {};
    T.forEach(function (t) {
      var m = MK[t[0]], d = el('div', { class: 'vz-tile ' + t[1] });
      d.innerHTML = '<p class="g">' + t[2] + '</p><p class="nm">' + (m.nameH || esc(m.name)) + (m.lower ? ' <em>lower is better</em>' : '') + '</p><p class="v"><b>0</b><span class="rk"></span></p><div class="bar"><i></i></div>';
      grid.appendChild(d); tiles[t[0]] = { d: d, m: m, b: d.querySelector('.v b'), rk: d.querySelector('.rk'), bar: d.querySelector('.bar i'), cur: 0 };
    });
    // worlds and difficulty: small bar sets
    function setTile(title, cls, items) {
      var d = el('div', { class: 'vz-tile set ' + cls }); d.innerHTML = '<p class="g">' + title + '</p><p class="nm">' + PTH + '@1</p><div class="rows"></div>';
      var rows = d.querySelector('.rows'), R2 = items.map(function (it) {
        var r = el('div', { class: 'r', html: '<span class="l">' + it.label + '</span><span class="t"><i></i></span><b>0%</b>' }); rows.appendChild(r);
        return { it: it, i: r.querySelector('.t i'), b: r.querySelector('b'), cur: 0 };
      });
      grid.appendChild(d); return R2;
    }
    var WR = setTile('By world', 'worlds', R.meta.worlds.map(function (w) { return { label: '<i class="wi">' + (X.WSYM[w.key] || '') + '</i>' + esc(w.label), get: function (k) { var c = R.perWorld.rows[k][w.key]; return c ? c.v : null; } }; }));
    var DR = setTile('By difficulty', 'diff', ['easy', 'medium', 'hard'].map(function (h) { return { label: h.charAt(0).toUpperCase() + h.slice(1), get: function (k) { var c = R.difficulty.rows[k][h]; return c ? c.v : null; } }; }));
    function show(k, instant) {
      st.k = k;
      ORD.forEach(function (x) { pB[x].classList.toggle('on', x === k); pB[x].setAttribute('aria-selected', String(x === k)); });
      grid.style.setProperty('--c', col(k));
      var from = {}, to = {};
      T.forEach(function (t) {
        var o = tiles[t[0]], m = o.m, c = val(k, m), r = rank(m, k);
        o.d.classList.toggle('na', !c);
        o.rk.innerHTML = k === 'tv' && c ? 'Baseline, not ranked' : r ? (r.r <= 3 ? '<i class="medal m' + r.r + '">' + r.r + '</i>' : '<span>#' + r.r + '</span>') + ' of ' + r.n : 'not applicable';
        o.d.classList.toggle('top', !!r && r.r === 1 && k !== 'tv');
        var frac = c ? (m.lower ? r.best / c.v : c.v / r.max) : 0;
        o.bar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, frac)) + ')';
        from[t[0]] = o.cur; to[t[0]] = c ? c.v : 0;
      });
      [WR, DR].forEach(function (set) { var mx = 0; SYS.forEach(function (x) { set.forEach(function (o) { var v = o.it.get(x); if (v != null) mx = Math.max(mx, v); }); });
        set.forEach(function (o) { var v = o.it.get(k); o.to = v == null ? 0 : v; o.fr = o.cur; o.i.style.transform = 'scaleX(' + (v == null ? 0 : v / mx) + ')'; }); });
      tween(instant ? 0 : 700, function (e) {
        T.forEach(function (t) { var o = tiles[t[0]], v = from[t[0]] + (to[t[0]] - from[t[0]]) * e; o.cur = v; o.b.textContent = o.d.classList.contains('na') ? 'n/a' : fmt(o.m, v); });
        [WR, DR].forEach(function (set) { set.forEach(function (o) { o.cur = o.fr + (o.to - o.fr) * e; o.b.textContent = o.cur.toFixed(1) + '%'; }); });
      });
    }
    whenSeen(grid, function () { show(st.k); });
    window.DWO_GOMODEL = function (k) {
      if (!pB[k]) return;
      var sec = document.getElementById('models');
      show(k);
      sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#models');
      pB[k].focus({ preventScroll: true });
      grid.classList.remove('flash'); void grid.offsetWidth; grid.classList.add('flash');
    };   // values count up the first time the grid is seen
    return wrap;
  }

  /* ---------- the full table, one click away ---------- */
  function fullTable(label, node) {
    var d = el('details', { class: 'vz-full' });
    d.appendChild(el('summary', { html: '<span>' + label + '</span>' }));
    d.appendChild(node); return d;
  }

  return { insights: insights, gbars: gbars, vpanels: vpanels, rotbar: rotbar, scatter: scatter, worlds: worlds, models: models, fullTable: fullTable, pinBar: pinBar };
};
