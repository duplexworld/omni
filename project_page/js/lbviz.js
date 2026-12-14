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
    { key: 'ptask1', src: 'main', fam: 'stage', name: 'Task success, one run', html: PTH + '@1', svg: PTS + '@1', unit: '%' },
    { key: 'ptask3', src: 'main', fam: 'stage', name: 'Task success, best of 3 runs', html: PTH + '@3', svg: PTS + '@3', unit: '%' },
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
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function s(tag, a, kids) { var n = document.createElementNS(NS, tag); for (var k in a) n.setAttribute(k, a[k]); (kids || []).forEach(function (c) { n.appendChild(c); }); return n; }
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
    node.setAttribute('data-k', k);
    node.addEventListener('pointerenter', function () { F.hov = k; F.emit(); });
    node.addEventListener('pointerleave', function () { F.hov = null; F.emit(); hideTip(); });
    node.addEventListener('pointermove', function (e) { if (tipFn) showTip(tipFn(), e); });
    node.addEventListener('click', function () { F.pin = F.pin === k ? null : k; F.emit(); pinNote(); });
  }
  var pinBars = [];
  function pinNote() { pinBars.forEach(function (b) { b.innerHTML = F.pin ? 'Tracing <b>' + esc(NAME[F.pin]) + '</b> in every chart. <button type="button">Clear</button>' : 'Hover a system to trace it; click to keep it highlighted in every chart.'; var bt = b.querySelector('button'); if (bt) bt.onclick = function () { F.pin = null; F.emit(); pinNote(); }; }); }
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
    if (reduce) { step(1); if (done) done(); return; }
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

  /* =====================================================================
     1. Stage funnel: where each system's tasks stop (Table 3, stage columns)
     ===================================================================== */
  function funnel() {
    var W = 1000, H = 430, L = 48, Rr = 200, T = 22, B = 62, pw = W - L - Rr, ph = H - T - B;
    var ST = [{ k: 's1', at: 0, t: 'Stage 1', u: 'S≥1' }, { k: 's2', at: .34, t: 'Stage 2', u: 'S≥2' }, { k: 'ptask1', at: .68, t: 'All 3 stages', u: PTS + '@1' }, { k: 'ptask3', at: 1, t: 'Any of 3 runs', u: PTS + '@3' }];
    var xs = function (a) { return L + a * pw; }, ys = function (v) { return T + (1 - v / 100) * ph; };
    var fig = el('figure', { class: 'vz-card vz-funnel' });
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Share of tasks each system carries through stage 1, stage 2 and all three stages, and the share it completes in any of three runs.' });
    fig.appendChild(svg);
    var g0 = s('g', { class: 'vz-axis' }); svg.appendChild(g0);
    [0, 25, 50, 75, 100].forEach(function (v) { g0.appendChild(s('line', { x1: L, x2: L + pw, y1: ys(v), y2: ys(v), class: 'grid' })); g0.appendChild(svgText(L - 10, ys(v) + 4, v + '%', 'tick', 'end')); });
    ST.forEach(function (st, i) {
      g0.appendChild(s('line', { x1: xs(st.at), x2: xs(st.at), y1: T, y2: T + ph, class: i === 3 ? 'col alt' : 'col' }));
      g0.appendChild(svgText(xs(st.at), T + ph + 24, st.t, 'xl', 'middle'));
      g0.appendChild(svgText(xs(st.at), T + ph + 42, st.u, 'xs', 'middle'));
    });
    g0.appendChild(svgText(xs(.84), T + 12, 'retries', 'xs', 'middle'));
    var rows = SYS.filter(function (k) { return R.main.rows[k] && R.main.rows[k].ptask1; });
    var gl = s('g'); svg.appendChild(gl);
    var labs = rows.map(function (k) { return { k: k, y: ys(R.main.rows[k].ptask3 ? R.main.rows[k].ptask3.v : R.main.rows[k].ptask1.v) }; });
    spread(labs, 17, T + 4, T + ph);
    function tipFor(k) { return function () { return sysHead(k) + ST.map(function (st) { return row(st.t + ' (' + st.u.replace(/<[^>]+>/g, '') .replace('ptask', 'p_task') + ')', R.main.rows[k][st.k], MK[st.k]); }).join('') + '<div class="f">' + esc(group(k)) + '</div>'; }; }
    rows.forEach(function (k, i) {
      var r = R.main.rows[k], c = col(k), g = s('g', { class: 'sys' });
      var pts = ST.slice(0, 3).map(function (st) { return [xs(st.at), ys(r[st.k].v)]; });
      var d = 'M' + pts.map(function (p) { return p.join(','); }).join('L');
      g.appendChild(s('path', { d: d, class: 'ln', stroke: c, pathLength: 1, style: 'transition-delay:' + (i * 70) + 'ms' }));
      if (r.ptask3) g.appendChild(s('line', { x1: pts[2][0], y1: pts[2][1], x2: xs(1), y2: ys(r.ptask3.v), class: 'ln2', stroke: c }));
      pts.forEach(function (p, j) { g.appendChild(s('circle', { cx: p[0], cy: p[1], r: 4.5, fill: c, class: 'dot', style: 'transition-delay:' + (i * 70 + j * 120) + 'ms' })); });
      if (r.ptask3) g.appendChild(s('circle', { cx: xs(1), cy: ys(r.ptask3.v), r: 5, fill: '#fff', stroke: c, 'stroke-width': 2.5, class: 'dot' }));
      g.appendChild(s('path', { d: d + (r.ptask3 ? 'L' + xs(1) + ',' + ys(r.ptask3.v) : ''), class: 'hit' }));
      var lb = labs.filter(function (x) { return x.k === k; })[0];
      var lg = s('g', { class: 'lab' });
      lg.appendChild(s('line', { x1: xs(1) + 8, y1: r.ptask3 ? ys(r.ptask3.v) : pts[2][1], x2: xs(1) + 22, y2: lb.ly, stroke: c, class: 'lead' }));
      lg.appendChild(s('rect', { x: xs(1) + 24, y: lb.ly - 5, width: 10, height: 10, rx: 2, fill: c }));
      lg.appendChild(svgText(xs(1) + 40, lb.ly + 4.5, esc(NAME[k]), 'nm'));
      g.appendChild(lg);
      gl.appendChild(g); bindSys(g, k, tipFor(k));
    });
    F.on(fig);
    whenSeen(fig, function () {});
    return fig;
  }

  /* =====================================================================
     2. Bar grid: one small bar chart per metric, systems in rows (Tables 3 and 4)
     ===================================================================== */
  function barGrid(spec) {
    var keys = spec.keys, ms = keys.map(function (k) { return MK[k]; });
    var st = { sort: null };
    var card = el('div', { class: 'vz-card vz-grid', style: '--n:' + ms.length });
    var scale = {};
    ms.forEach(function (m) { var mx = 0; SYS.forEach(function (k) { var c = val(k, m); if (c) mx = Math.max(mx, c.v + (c.ci || 0)); }); scale[m.key] = m.key === 'utmos' ? 5 : m.unit === '%' ? Math.min(100, nice(mx)) : nice(mx); });
    function best(m) { var vs = SYS.map(function (k) { var c = val(k, m); return c ? c.v : null; }).filter(function (v) { return v != null; }); return m.lower ? Math.min.apply(null, vs) : Math.max.apply(null, vs); }
    var B = {}; ms.forEach(function (m) { B[m.key] = best(m); });
    function order() {
      var rows = SYS.slice();
      if (!st.sort) return rows;
      var m = MK[st.sort];
      return rows.sort(function (a, b) { var x = val(a, m), y = val(b, m); if (!x && !y) return 0; if (!x) return 1; if (!y) return -1; return m.lower ? x.v - y.v : y.v - x.v; });
    }
    var head = el('div', { class: 'vz-gh' });
    head.appendChild(el('div', { class: 'vz-gc0', html: '<span>System</span>' }));
    if (spec.groups) {
      var gh = el('div', { class: 'vz-ggrp' });
      head.appendChild(el('div', { class: 'vz-gc0 sp' })); // keeps the grid aligned on narrow screens
    }
    var hdBtns = {};
    ms.forEach(function (m, i) {
      var g = spec.groups ? spec.groups.filter(function (g) { return g.keys.indexOf(m.key) >= 0; })[0] : null;
      var b = el('button', { type: 'button', class: 'vz-gch' + (g && g.keys[0] === m.key && i ? ' gs' : ''), title: 'Rank systems by this metric' });
      b.innerHTML = (g && g.keys[0] === m.key ? '<em class="grp" style="--gc:' + g.c + '">' + g.label + '</em>' : '<em class="grp">&nbsp;</em>') +
        '<span class="mh">' + m.html + '</span><span class="dir">' + (m.lower ? 'lower is better ↓' : 'higher is better ↑') + '</span>';
      b.addEventListener('click', function () { st.sort = st.sort === m.key ? null : m.key; draw(true); });
      hdBtns[m.key] = b; head.appendChild(b);
    });
    head.querySelectorAll('.sp').forEach(function (n) { n.remove(); });
    card.appendChild(head);
    var body = el('div', { class: 'vz-gb' }); card.appendChild(body);
    var rowsEl = {};
    SYS.forEach(function (k) {
      var r = el('div', { class: 'vz-gr' });
      r.appendChild(el('div', { class: 'vz-gc0', html: '<i class="sw" style="background:' + col(k) + '"></i><i class="lg">' + logos(k) + '</i><span class="nm">' + esc(NAME[k]) + '</span>' }));
      ms.forEach(function (m) {
        var c = val(k, m), sc = scale[m.key];
        var cell = el('div', { class: 'vz-gcell' + (c ? '' : ' na') });
        if (c) {
          var w = Math.max(.6, c.v / sc * 100), lo = Math.max(0, c.v - (c.oneSided ? 0 : (c.ci || 0))) / sc * 100, hi = Math.min(sc, c.v + (c.ci || 0)) / sc * 100;
          var isBest = c.v === B[m.key];
          cell.innerHTML = '<span class="trk"><span class="bar" style="--w:' + w + '%;background:' + col(k) + '"></span>' + (c.ci ? '<span class="wh" style="left:' + lo + '%;width:' + Math.max(0, hi - lo) + '%"></span>' : '') + '</span><span class="v' + (isBest ? ' best' : '') + '">' + fmt(m, c.v).replace(/ s$/, 's') + '</span>';
        } else cell.innerHTML = '<span class="trk"></span><span class="v">n/a</span>';
        cell.addEventListener('pointermove', function (e) {
          var rk = c ? SYS.filter(function (o) { var x = val(o, m); return x && (m.lower ? x.v < c.v : x.v > c.v); }).length + 1 : null;
          showTip(sysHead(k) + ms.map(function (mm) { return row(mm.name, val(k, mm), mm, mm === m); }).join('') + '<div class="f">' + (c ? 'Rank ' + rk + ' of ' + SYS.filter(function (o) { return val(o, m); }).length + ' on ' + esc(m.name.toLowerCase()) + '.' : esc(spec.na || 'Not applicable to this system.')) + '</div>', e);
        });
        r.appendChild(cell);
      });
      bindSys(r, k, null); rowsEl[k] = r;
    });
    var ghRows = GROUPS.map(function (g) { return el('div', { class: 'vz-ggh', html: '<i>' + esc(g.label) + '</i><span>' + esc(g.mod) + '</span>' }); });
    function draw(anim) {
      Object.keys(hdBtns).forEach(function (k) { hdBtns[k].classList.toggle('is-sort', st.sort === k); });
      var first = {}; if (anim && !reduce) SYS.forEach(function (k) { first[k] = rowsEl[k].getBoundingClientRect().top; });
      body.innerHTML = '';
      if (st.sort) order().forEach(function (k, i) { rowsEl[k].querySelector('.vz-gc0').setAttribute('data-rk', String(i + 1)); body.appendChild(rowsEl[k]); });
      else GROUPS.forEach(function (g, gi) { body.appendChild(ghRows[gi]); g.sys.forEach(function (k) { rowsEl[k].querySelector('.vz-gc0').removeAttribute('data-rk'); body.appendChild(rowsEl[k]); }); });
      card.classList.toggle('sorted', !!st.sort);
      if (anim && !reduce) SYS.forEach(function (k) {
        var dy = first[k] - rowsEl[k].getBoundingClientRect().top; if (!dy) return;
        var n = rowsEl[k]; n.style.transition = 'none'; n.style.transform = 'translateY(' + dy + 'px)';
        requestAnimationFrame(function () { requestAnimationFrame(function () { n.style.transition = ''; n.style.transform = ''; }); });
      });
    }
    draw(false);
    F.on(card);
    whenSeen(card, function () {});
    return card;
  }

  /* =====================================================================
     3. Scatter: any metric against any other
     ===================================================================== */
  function scatter() {
    var PRE = [
      { x: 'latency', y: 'ptask1', t: 'Task success vs latency' },
      { x: 'visualPositive', y: 'visualDistractor', t: 'Acting on cues vs ignoring distractors' },
      { x: 'visualAll', y: 'audioAll', t: 'Seeing vs hearing' },
      { x: 'tor2', y: 'ptask1', t: 'Turn-taking vs task success' },
      { x: 'easy', y: 'hard', t: 'Easy vs hard tasks' },
      { x: 'ptask1', y: 'ptask3', t: 'One run vs best of three' }
    ];
    /* the three headline metrics, one click each; everything else sits under More metrics */
    var KEY = [{ k: 'ptask1', t: 'Task success (' + PTH + '@1)' }, { k: 'visualPositive', t: 'Visual positive cues' }, { k: 'audioUser', t: 'User speech cues' }];
    var st = { x: 'visualPositive', y: 'ptask1' };
    var wrap = el('div', { class: 'vz-sc' });
    var FAMS = [['stage', 'Task success'], ['conv', 'Conversation'], ['cue', 'Cue handling'], ['world', 'Per world'], ['diff', 'By difficulty']];
    function sel(axis) {
      var sl = el('select', { 'aria-label': axis.toUpperCase() + ' axis metric' });
      FAMS.forEach(function (f) { var og = el('optgroup', { label: f[1] }); MET.filter(function (m) { return m.fam === f[0]; }).forEach(function (m) { og.appendChild(el('option', { value: m.key, text: m.name + (m.lower ? ' (lower is better)' : '') })); }); sl.appendChild(og); });
      sl.addEventListener('change', function () { st[axis] = sl.value; draw(); });
      return sl;
    }
    var sx = sel('x'), sy = sel('y');
    var swap = el('button', { type: 'button', class: 'vz-swap', title: 'Swap the axes', html: '⇄' });
    swap.addEventListener('click', function () { var t = st.x; st.x = st.y; st.y = t; draw(); });
    var chips = el('div', { class: 'vz-chips', role: 'group', 'aria-label': 'Suggested comparisons' });
    PRE.forEach(function (p) { var b = el('button', { type: 'button', text: p.t }); b.addEventListener('click', function () { st.x = p.x; st.y = p.y; draw(); }); p.b = b; chips.appendChild(b); });
    function keyRow(axis) {
      var r = el('div', { class: 'vz-seg', role: 'group', 'aria-label': axis.toUpperCase() + ' axis' });
      KEY.forEach(function (q) { var b = el('button', { type: 'button', html: q.t }); b.addEventListener('click', function () { var o = axis === 'x' ? 'y' : 'x'; if (st[o] === q.k) st[o] = st[axis]; st[axis] = q.k; draw(); }); q[axis] = b; r.appendChild(b); });
      return r;
    }
    var kx = keyRow('x'), ky = keyRow('y');
    var kswap = el('button', { type: 'button', class: 'vz-swap', title: 'Swap the axes', html: '\u21c5' });
    kswap.addEventListener('click', function () { var t = st.x; st.x = st.y; st.y = t; draw(); });
    wrap.appendChild(el('div', { class: 'vz-keys' }, [
      el('div', { class: 'vz-krow' }, [el('span', { class: 'vz-kl', text: 'Y axis' }), ky]),
      kswap,
      el('div', { class: 'vz-krow' }, [el('span', { class: 'vz-kl', text: 'X axis' }), kx])]));
    var more = el('details', { class: 'vz-more' });
    more.appendChild(el('summary', { text: 'More metrics: conversation, worlds, difficulty' }));
    more.appendChild(el('div', { class: 'vz-ctl' }, [el('label', {}, [el('span', { text: 'Y axis' }), sy]), swap, el('label', {}, [el('span', { text: 'X axis' }), sx])]));
    more.appendChild(chips);
    wrap.appendChild(more);
    var fig = el('figure', { class: 'vz-card' });
    var W = 1000, H = 520, L = 74, Rr = 34, T = 26, B = 70, pw = W - L - Rr, ph = H - T - B;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img' });
    var gAx = s('g', { class: 'vz-axis' }), gDots = s('g');
    svg.appendChild(gAx); svg.appendChild(gDots); fig.appendChild(svg);
    var miss = el('p', { class: 'vz-miss' }); fig.appendChild(miss);
    wrap.appendChild(fig);
    var P = {};
    SYS.forEach(function (k) {
      var g = s('g', { class: 'pt' });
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
      KEY.forEach(function (q) { q.x.classList.toggle('on', st.x === q.k); q.y.classList.toggle('on', st.y === q.k); });
      var mx = MK[st.x], my = MK[st.y];
      var ks = SYS.filter(function (k) { return val(k, mx) && val(k, my); });
      var out = SYS.filter(function (k) { return ks.indexOf(k) < 0; });
      miss.innerHTML = out.length ? 'Not shown, as one of the two metrics does not apply: ' + out.map(function (k) { return esc(NAME[k]); }).join(', ') + '.' : '';
      svg.setAttribute('aria-label', my.name + ' against ' + mx.name + ', one point per system.');
      gAx.innerHTML = ''; refade(gAx);
      if (!ks.length) return;
      var dx = dom(mx, ks), dy = dom(my, ks);
      var X = function (v) { return L + (v - dx.lo) / (dx.hi - dx.lo) * pw; }, Y = function (v) { return T + (1 - (v - dy.lo) / (dy.hi - dy.lo)) * ph; };
      dx.tk.forEach(function (v) { gAx.appendChild(s('line', { x1: X(v), x2: X(v), y1: T, y2: T + ph, class: 'grid' })); gAx.appendChild(svgText(X(v), T + ph + 20, fmt(mx, v).replace(/\.0(%| s)?$/, '$1'), 'tick', 'middle')); });
      dy.tk.forEach(function (v) { gAx.appendChild(s('line', { x1: L, x2: L + pw, y1: Y(v), y2: Y(v), class: 'grid' })); gAx.appendChild(svgText(L - 10, Y(v) + 4, fmt(my, v).replace(/\.0(%| s)?$/, '$1'), 'tick', 'end')); });
      gAx.appendChild(svgText(L + pw / 2, H - 14, esc(mx.name) + (mx.lower ? ' · ← lower is better' : ' · higher is better →'), 'at', 'middle'));
      var yt = svgText(0, 0, esc(my.name) + (my.lower ? ' · lower is better ↓' : ' · higher is better ↑'), 'at', 'middle'); yt.setAttribute('transform', 'translate(18,' + (T + ph / 2) + ') rotate(-90)'); gAx.appendChild(yt);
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
     4. Per world: rank (or value) across the five worlds (Table 5)
     ===================================================================== */
  function bump() {
    var WS = R.meta.worlds, n = SYS.length;
    var st = { mode: 'rank', vals: false };
    var W = 1000, H = 470, L = 176, Rr = 176, T = 64, B = 26, pw = W - L - Rr, ph = H - T - B;
    var xs = function (i) { return L + i / (WS.length - 1) * pw; };
    var rank = {};
    WS.forEach(function (w) {
      var o = SYS.slice().sort(function (a, b) { var x = R.perWorld.rows[a][w.key], y = R.perWorld.rows[b][w.key]; var d = (y ? y.v : -1) - (x ? x.v : -1); return d || R.main.rows[b].ptask1.v - R.main.rows[a].ptask1.v; });
      o.forEach(function (k, i) { (rank[k] = rank[k] || {})[w.key] = i + 1; });
    });
    var vmax = 0; SYS.forEach(function (k) { WS.forEach(function (w) { var c = R.perWorld.rows[k][w.key]; if (c) vmax = Math.max(vmax, c.v); }); });
    vmax = Math.ceil(vmax / 10) * 10;
    function Y(k, w) { if (st.mode === 'rank') return T + (rank[k][w.key] - 1) / (n - 1) * ph; var c = R.perWorld.rows[k][w.key]; return T + (1 - (c ? c.v : 0) / vmax) * ph; }
    var wrap = el('div', { class: 'vz-bump' });
    var seg = el('div', { class: 'vz-seg', role: 'group', 'aria-label': 'Vertical position' });
    [['rank', 'Rank in each world'], ['value', 'Task success (%)']].forEach(function (m) { var b = el('button', { type: 'button', text: m[1] }); b.addEventListener('click', function () { if (st.mode !== m[0]) { st.mode = m[0]; draw(true); } }); m.b = b; seg.appendChild(b); m.k = m[0]; seg[m[0]] = b; });
    var vb = el('input', { type: 'checkbox' }); vb.addEventListener('change', function () { st.vals = vb.checked; fig.classList.toggle('show-vals', st.vals); });
    wrap.appendChild(el('div', { class: 'vz-ctl' }, [seg, el('label', { class: 'lbx-chk is-ci' }, [vb, el('span', { text: 'Values on the points' })])]));
    var fig = el('figure', { class: 'vz-card' });
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Each system’s task success rank in each of the five worlds.' });
    var gAx = s('g', { class: 'vz-axis' }), gL = s('g');
    svg.appendChild(gAx); svg.appendChild(gL); fig.appendChild(svg); wrap.appendChild(fig);
    WS.forEach(function (w, i) {
      gAx.appendChild(s('line', { x1: xs(i), x2: xs(i), y1: T - 12, y2: T + ph + 8, class: 'col' }));
      var fo = s('foreignObject', { x: xs(i) - 80, y: 0, width: 160, height: 46 });
      fo.innerHTML = '<div xmlns="http://www.w3.org/1999/xhtml" class="vz-wh"><span class="ic">' + (X.WSYM[w.key] || '') + '</span><b>' + esc(w.label) + '</b><span>' + w.n + ' tasks</span></div>';
      gAx.appendChild(fo);
    });
    var yAx = s('g', { class: 'vz-axis' }); svg.insertBefore(yAx, gL);
    var G = {};
    SYS.forEach(function (k, i) {
      var g = s('g', { class: 'sys' }), c = col(k);
      g.appendChild(s('path', { class: 'ln', stroke: c, pathLength: 1, style: 'transition-delay:' + (i * 60) + 'ms' }));
      g.appendChild(s('path', { class: 'hit' }));
      var nodes = WS.map(function (w) {
        var nd = s('g', { class: 'nd' });
        nd.appendChild(s('circle', { r: 11, fill: c }));
        var cv = R.perWorld.rows[k][w.key], t = s('text', { 'text-anchor': 'middle', y: 3.6, class: 'nv' }); t.textContent = cv ? (cv.v >= 10 ? Math.round(cv.v) : cv.v.toFixed(1)) : '–'; nd.appendChild(t);
        g.appendChild(nd); return nd;
      });
      var l0 = svgText(0, 0, esc(NAME[k]), 'nm', 'end'), l1 = svgText(0, 0, esc(NAME[k]), 'nm', 'start');
      g.appendChild(l0); g.appendChild(l1);
      gL.appendChild(g);
      G[k] = { g: g, nodes: nodes, l0: l0, l1: l1, cur: null };
      bindSys(g, k, function () { return sysHead(k) + WS.map(function (w) { var cv = R.perWorld.rows[k][w.key]; return '<div class="r"><i style="background:transparent"></i><span>' + esc(w.label) + (cv && cv.reduced ? '*' : '') + '</span><b>' + (cv ? cv.v.toFixed(1) + '%' : 'n/a') + '</b><span>#' + rank[k][w.key] + '</span></div>'; }).join('') + '<div class="f">' + (WS.some(function (w) { var cv = R.perWorld.rows[k][w.key]; return cv && cv.reduced; }) ? '* averaged over the tasks with a valid run (' + WS.filter(function (w) { var cv = R.perWorld.rows[k][w.key]; return cv && cv.reduced; }).map(function (w) { return R.perWorld.rows[k][w.key].n + ' of ' + w.n + ' in ' + w.label; }).join(', ') + ').' : 'Rank 1 is the best in that world.') + '</div>'; });
    });
    function path(ys) { var d = 'M' + xs(0) + ',' + ys[0]; for (var i = 1; i < ys.length; i++) { var x0 = xs(i - 1), x1 = xs(i), m = (x1 - x0) * .5; d += 'C' + (x0 + m) + ',' + ys[i - 1] + ' ' + (x1 - m) + ',' + ys[i] + ' ' + x1 + ',' + ys[i]; } return d; }
    function draw(anim) {
      seg.rank.classList.toggle('on', st.mode === 'rank'); seg.value.classList.toggle('on', st.mode === 'value');
      yAx.innerHTML = ''; if (anim) refade(yAx);
      if (st.mode === 'value') ticks(0, vmax, 5).forEach(function (v) { var y = T + (1 - v / vmax) * ph; yAx.appendChild(s('line', { x1: xs(0) - 14, x2: xs(WS.length - 1) + 14, y1: y, y2: y, class: 'grid' })); yAx.appendChild(svgText(xs(0) - 18, y + 4, v + '%', 'tick', 'end')); });
      var tgt = {};
      SYS.forEach(function (k) { tgt[k] = WS.map(function (w) { return Y(k, w); }); });
      var L0 = spread(SYS.map(function (k) { return { k: k, y: tgt[k][0] }; }), 16, T - 4, T + ph + 4), L1 = spread(SYS.map(function (k) { return { k: k, y: tgt[k][WS.length - 1] }; }), 16, T - 4, T + ph + 4);
      var l0 = {}, l1 = {}; L0.forEach(function (o) { l0[o.k] = o.ly; }); L1.forEach(function (o) { l1[o.k] = o.ly; });
      var from = {}; SYS.forEach(function (k) { from[k] = G[k].cur || { ys: tgt[k], a: l0[k], b: l1[k] }; });
      var lx0 = st.mode === 'rank' ? xs(0) - 20 : xs(0) - 62, lx1 = xs(WS.length - 1) + 20;
      function step(e) {
        SYS.forEach(function (k) {
          var f = from[k], ys = tgt[k].map(function (y, i) { return f.ys[i] + (y - f.ys[i]) * e; }), d = path(ys), o = G[k];
          o.g.querySelector('.ln').setAttribute('d', d); o.g.querySelector('.hit').setAttribute('d', d);
          o.nodes.forEach(function (nd, i) { nd.setAttribute('transform', 'translate(' + xs(i) + ',' + ys[i] + ')'); });
          o.l0.setAttribute('x', lx0); o.l0.setAttribute('y', f.a + (l0[k] - f.a) * e + 4.5);
          o.l1.setAttribute('x', lx1); o.l1.setAttribute('y', f.b + (l1[k] - f.b) * e + 4.5);
        });
      }
      if (anim) tween(750, step, function () { SYS.forEach(function (k) { G[k].cur = { ys: tgt[k], a: l0[k], b: l1[k] }; }); });
      else { step(1); SYS.forEach(function (k) { G[k].cur = { ys: tgt[k], a: l0[k], b: l1[k] }; }); }
    }
    draw(false);
    F.on(fig);
    whenSeen(fig, function () {});
    return wrap;
  }

  /* ---------- the full table, one click away ---------- */
  function fullTable(label, node) {
    var d = el('details', { class: 'vz-full' });
    d.appendChild(el('summary', { html: '<span>' + label + '</span>' }));
    d.appendChild(node); return d;
  }

  return { funnel: funnel, barGrid: barGrid, scatter: scatter, bump: bump, fullTable: fullTable, pinBar: pinBar };
};
