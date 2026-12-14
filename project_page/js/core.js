/* DuplexWorld-Omni: shared core. No libraries, no network, works from file://.
   Everything lives on window.DWO. Section scripts (js/sec-*.js) load after this file and
   should start with:  if (!window.DWO) return;  and guard on their own data globals. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var DWO = window.DWO = window.DWO || {};

  /* systems and worlds */
  // Families: reference (greys), cascade (ambers), commercial live S2S (blue, purple),
  // open full-duplex (reds and roses). Colours mirror the --sys-* variables in site.css.
  DWO.FAMILIES = [
    { key: 'reference',  label: 'Reference',        color: '#55586F' },
    { key: 'cascade',    label: 'Cascaded',         color: '#F28C00' },
    { key: 'commercial', label: 'Commercial live',  color: '#4F277C' },
    { key: 'open',       label: 'Open full-duplex', color: '#C0392B' }
  ];
  // Order is the paper's table order.
  DWO.SYSTEMS = [
    { key: 'textvision',    label: 'Text + Vision',     family: 'reference',  color: '#2E3047',
      desc: "A GPT-6 Astra (medium reasoning) text agent that sees the screen or the camera view as still images and reads the user's words as text, with no audio." },
    { key: 'audioonly',     label: 'Audio-only',      family: 'reference',  color: '#9A9CB2',
      desc: 'GPT Live 1 with its GPT-6 Astra back end, but no video frames reach either of them, to show what vision adds.' },
    { key: 'closedcascade', label: 'Closed Cascaded', family: 'cascade', color: '#F28C00',
      desc: 'ElevenLabs Scribe v2 speech recognition, Claude Sonnet 5.5 as the language model, ElevenLabs text to speech. In Computer use it sees the newest screenshot after each user turn and each tool result, not a video stream.' },
    { key: 'opencascade',   label: 'Open Cascaded',   family: 'cascade',    color: '#B36800',
      desc: 'Qwen3-ASR speech recognition, Qwen3.8-27B as the language model, Fish Audio Drama 3 text to speech. In Computer use it sees the newest screenshot after each user turn and each tool result, not a video stream.' },
    { key: 'geminilive',    label: 'Gemini Live 3.8', family: 'commercial', color: '#4285F4',
      desc: 'Commercial live speech-to-speech model that receives the video stream.' },
    { key: 'gptlive',       label: 'GPT Live 1',        family: 'commercial', color: '#4F277C',
      desc: 'Commercial live speech-to-speech model; the voice model gets no frames, and a GPT-6 Astra back end that sees them does the tool calls.' },
    { key: 'gander',        label: 'Gander',              family: 'open',       color: '#C0392B',
      desc: 'Open full-duplex model (built on MiniCPM-o 4.5) that receives video at about 1 frame per second; tool work is handed to a GPT-6 Astra back end.' },
    { key: 'venus',         label: 'Realtime Venus',       family: 'open',       color: '#E3909B',
      desc: 'Open full-duplex model that receives video at about 1 frame per second; it delegates tool work to a GPT-6 Astra worker.' },
    { key: 'duplexomni',    label: 'DuplexOmni',      family: 'open',       color: '#7E1F35',
      desc: 'Open full-duplex omni model that receives video at about 1 frame per second; tool work is handed to a GPT-6 Astra back end.' }
  ];
  // Order and task counts from final_360_tables.md (360 tasks).
  DWO.WORLDS = [
    { key: 'computeruse', label: 'Computer use', tasks: 134, color: '#4F277C' },
    { key: 'smarthome',   label: 'Smart home',   tasks: 68,  color: '#8F389F' },
    { key: 'minecraft',   label: 'Minecraft',    tasks: 68,  color: '#B62B6C' },
    { key: 'pedestrian',  label: 'Pedestrian',   tasks: 45,  color: '#D33422' },
    { key: 'incar',       label: 'In-car',       tasks: 45,  color: '#FA8C0F' }
  ];
  DWO.ASOF = 'Results as of 2026-11-17.';

  function norm(s) { return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function finder(list) {
    var idx = {};
    list.forEach(function (o) { idx[norm(o.key)] = o; idx[norm(o.label)] = o; if (o.shortName || o.short) idx[norm(o.shortName || o.short)] = o; });
    return function (q) { return q && typeof q === 'object' ? q : (idx[norm(q)] || null); };
  }
  /** True on phone-width screens. Charts use short system names only there. */
  DWO.phone = function () { return (document.documentElement.clientWidth || window.innerWidth || 1024) < 560; };
  // s.short is the full name at tablet and desktop width and the short name on phones, so one
  // system reads the same in every chart. s.shortName is always the short form.
  DWO.SYSTEMS.forEach(function (s) {
    var sh = s.label; s.shortName = sh;
    Object.defineProperty(s, 'short', { enumerable: true, get: function () { return DWO.phone() ? sh : s.label; } });
  });
  /** DWO.sys('GPT Live 1') or DWO.sys('gptlive') -> system object (or null). */
  DWO.sys = finder(DWO.SYSTEMS);
  DWO.world = finder(DWO.WORLDS);
  DWO.family = finder(DWO.FAMILIES);
  /** Colour for a system, world or family key/label; grey if unknown. */
  DWO.color = function (q) {
    var o = DWO.sys(q) || DWO.world(q) || DWO.family(q);
    return o ? o.color : '#9A9CB2';
  };

  /* DOM */
  function append(node, kids) {
    if (kids == null || kids === false) return node;
    if (!Array.isArray(kids)) kids = [kids];
    kids.forEach(function (k) {
      if (k == null || k === false) return;
      if (Array.isArray(k)) return append(node, k);
      node.appendChild(typeof k === 'object' ? k : document.createTextNode(String(k)));
    });
    return node;
  }
  function setAttrs(node, attrs, isSvg) {
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') node.setAttribute('class', Array.isArray(v) ? v.filter(Boolean).join(' ') : v);
      else if (k === 'text') node.textContent = v;
      else if (k === 'html') node.innerHTML = v;
      else if (k === 'style' && typeof v === 'object') Object.keys(v).forEach(function (p) {
        if (p.indexOf('--') === 0) node.style.setProperty(p, v[p]); else node.style[p] = v[p];
      });
      else if (k === 'dataset') Object.keys(v).forEach(function (d) { node.dataset[d] = v[d]; });
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
      else if (!isSvg && (k === 'value' || k === 'checked' || k === 'disabled')) node[k] = v;
      else node.setAttribute(k, v === true ? '' : v);
    });
    return node;
  }
  /** el('div', {class: 'card', onclick: fn}, [child, 'text']) */
  DWO.el = function (tag, attrs, children) {
    return append(setAttrs(document.createElement(tag), attrs, false), children);
  };
  /** svg('rect', {x: 0, y: 0, width: 10, height: 10, class: 'bar'}, [children]) */
  DWO.svg = function (tag, attrs, children) {
    return append(setAttrs(document.createElementNS(NS, tag), attrs, true), children);
  };
  /** 'Figure 6. text' -> [<span class=fig-n>Figure 6. </span>, 'text'] so every caption number is bold. */
  DWO.figtext = function (s) {
    var m = /^(Figure \d+[a-z]?\. )([\s\S]*)$/.exec(String(s));
    return m ? m[2] : s;   // 2026-12-08: no figure numbers on the site
  };
  DWO.clear = function (node) { while (node && node.firstChild) node.removeChild(node.firstChild); return node; };
  DWO.$ = function (sel, root) { return (root || document).querySelector(sel); };
  DWO.ready = function (fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn();
  };
  /** Escape text for use inside tooltip html strings. */
  DWO.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  /* numbers */
  /** fmt(41.93) -> '41.9'; fmt(null) -> 'n/a'. */
  DWO.fmt = function (v, dp) {
    if (v == null || v === '' || (typeof v === 'number' && isNaN(v))) return 'n/a';
    // Round half away from zero (49.55 -> 49.6), not by the float's binary value.
    var p = Math.pow(10, dp == null ? 1 : dp), n = Number(v);
    return (Math.sign(n) * Math.round(Math.abs(n) * p + 1e-7) / p).toFixed(dp == null ? 1 : dp);
  };
  /** fmtCI(41.9, 4.5) -> '41.9 ± 4.5'; fmtCI(0, 1.1, true) -> '0.0 (+1.1)'; fmtCI(null) -> 'n/a'. */
  DWO.fmtCI = function (v, ci, oneSided, dp) {
    if (v == null || (typeof v === 'number' && isNaN(v))) return 'n/a';
    var s = DWO.fmt(v, dp);
    if (ci == null || ci === '') return s;
    return oneSided ? s + ' (+' + DWO.fmt(ci, dp) + ')' : s + ' ± ' + DWO.fmt(ci, dp);
  };
  /** Thousands separator: fmtInt(9821) -> '9,821'. */
  DWO.fmtInt = function (v) { return v == null ? 'n/a' : Math.round(v).toLocaleString('en-US'); };

  /* scales and axes */
  function niceStep(span, count) {
    var raw = span / Math.max(1, count), p = Math.pow(10, Math.floor(Math.log10(raw))), e = raw / p;
    return (e >= 7.5 ? 10 : e >= 3.5 ? 5 : e >= 1.5 ? 2 : 1) * p;
  }
  /** Linear scale. s = DWO.scale([0, 100], [0, 400]); s(50) -> 200; s.ticks(5); s.invert(200). */
  DWO.scale = function (domain, range) {
    var d0 = domain[0], d1 = domain[1], r0 = range[0], r1 = range[1];
    function s(v) { return d1 === d0 ? r0 : r0 + (v - d0) / (d1 - d0) * (r1 - r0); }
    s.domain = [d0, d1]; s.range = [r0, r1];
    s.invert = function (px) { return d0 + (px - r0) / (r1 - r0) * (d1 - d0); };
    s.clamp = function (v) { return Math.max(Math.min(r0, r1), Math.min(Math.max(r0, r1), s(v))); };
    s.ticks = function (n) {
      var lo = Math.min(d0, d1), hi = Math.max(d0, d1), st = niceStep(hi - lo, n || 5), out = [];
      for (var t = Math.ceil(lo / st - 1e-9) * st; t <= hi + st * 1e-9; t += st) out.push(+t.toFixed(10));
      return out;
    };
    return s;
  };
  /** Band scale for categories: b = DWO.band(keys, [0, 300], 0.25); b('gander') -> start px; b.bw. */
  DWO.band = function (keys, range, pad) {
    pad = pad == null ? 0.2 : pad;
    var n = keys.length, step = (range[1] - range[0]) / Math.max(1, n), bw = step * (1 - pad);
    function b(k) { var i = keys.indexOf(k); return i < 0 ? null : range[0] + i * step + (step - bw) / 2; }
    b.bw = bw; b.step = step; b.keys = keys;
    return b;
  };
  /** Nice upper bound: niceMax(87.3) -> 100; niceMax(4.35) -> 5. */
  DWO.niceMax = function (v, count) { var st = niceStep(v, count || 5); return Math.ceil(v / st) * st; };
  /**
   * Draw an axis with gridlines into an svg group.
   * DWO.axis(g, x, {orient: 'bottom', at: innerHeight, grid: innerHeight, ticks: 5, format: v => v + '%'})
   * orient 'bottom'|'top' uses a horizontal scale; 'left'|'right' a vertical one.
   * at: pixel position of the axis line; grid: gridline length (0 for none); title: axis title.
   */
  DWO.axis = function (g, scale, o) {
    o = o || {};
    var horiz = o.orient !== 'left' && o.orient !== 'right', at = o.at || 0, grid = o.grid || 0;
    var fmt = o.format || function (v) { return String(v); };
    var ticks = o.values || scale.ticks(o.ticks || 5);
    var ax = DWO.svg('g', { class: 'axis' });
    var gg = DWO.svg('g', { class: 'grid' });
    ticks.forEach(function (t) {
      var p = Math.round(scale(t)) + 0.5;
      if (horiz) {
        if (grid) gg.appendChild(DWO.svg('line', { class: 'gridline' + (t === 0 ? ' is-zero' : ''), x1: p, x2: p, y1: at - grid, y2: at }));
        ax.appendChild(DWO.svg('text', { x: p, y: o.orient === 'top' ? at - 8 : at + 20, 'text-anchor': 'middle', text: fmt(t) }));
      } else {
        if (grid) gg.appendChild(DWO.svg('line', { class: 'gridline' + (t === 0 ? ' is-zero' : ''), y1: p, y2: p, x1: at, x2: at + grid }));
        ax.appendChild(DWO.svg('text', { y: p, dy: '0.35em', x: o.orient === 'right' ? at + 8 : at - 8,
          'text-anchor': o.orient === 'right' ? 'start' : 'end', text: fmt(t) }));
      }
    });
    if (o.domain) {
      var r = scale.range;
      ax.insertBefore(DWO.svg('line', horiz ? { class: 'domain', x1: r[0], x2: r[1], y1: at + 0.5, y2: at + 0.5 }
        : { class: 'domain', y1: r[0], y2: r[1], x1: at + 0.5, x2: at + 0.5 }), ax.firstChild);
    }
    if (o.title) {
      var r2 = scale.range, mid = (r2[0] + r2[1]) / 2;
      ax.appendChild(horiz
        ? DWO.svg('text', { class: 'axis-title', x: mid, y: o.orient === 'top' ? at - 30 : at + 42, 'text-anchor': 'middle', text: o.title })
        : DWO.svg('text', { class: 'axis-title', transform: 'translate(' + (at - 44) + ',' + mid + ') rotate(-90)', 'text-anchor': 'middle', text: o.title }));
    }
    g.appendChild(gg); g.appendChild(ax);
    return { grid: gg, axis: ax };
  };
  /**
   * Make an svg sized to the container width (px, no viewBox scaling, so text stays 14px).
   * var f = DWO.frame(width, 320, {top: 10, right: 16, bottom: 36, left: 120});
   * f.svg, f.g (translated by the margins), f.w, f.h (inner size).
   */
  DWO.frame = function (width, height, m) {
    m = Object.assign({ top: 10, right: 16, bottom: 32, left: 40 }, m || {});
    var svg = DWO.svg('svg', { width: width, height: height, viewBox: '0 0 ' + width + ' ' + height, role: 'img' });
    var g = DWO.svg('g', { transform: 'translate(' + m.left + ',' + m.top + ')' });
    svg.appendChild(g);
    return { svg: svg, g: g, w: Math.max(10, width - m.left - m.right), h: Math.max(10, height - m.top - m.bottom), m: m };
  };

  /* responsive mount */
  /**
   * DWO.mount(container, function (node, width) { ... build into node ... })
   * Clears and re-renders whenever the container width changes (debounced). Returns
   * {redraw()} so controls can force a re-render after a state change.
   */
  DWO.mount = function (node, render) {
    if (!node) return { redraw: function () {} };
    var lastW = -1, raf = 0;
    function draw(force) {
      var w = Math.floor(node.clientWidth || node.getBoundingClientRect().width || 0);
      if (!force && (w === lastW || w === 0)) return;
      lastW = w;
      DWO.clear(node);
      try { render(node, w); } catch (e) {
        if (window.console) console.error('[DWO] render failed', e);
        node.appendChild(DWO.el('div', { class: 'chart-empty', text: 'This figure could not be drawn.' }));
      }
      rove(node);
    }
    function schedule() { cancelAnimationFrame(raf); raf = requestAnimationFrame(function () { draw(false); }); }
    var ro = null;
    if (window.ResizeObserver) { ro = new ResizeObserver(schedule); ro.observe(node); }
    else window.addEventListener('resize', schedule);
    draw(true);
    return { redraw: function () { draw(true); }, disconnect: function () { if (ro) ro.disconnect(); else window.removeEventListener('resize', schedule); } };
  };

  /* keyboard */
  // One tab stop per chart: the first mark takes Tab, the arrow keys move between marks.
  function marks(root) { return Array.prototype.slice.call(root.querySelectorAll('[data-tip]')); }
  function rove(root) {
    var list = marks(root);
    list.forEach(function (n, i) { n.setAttribute('tabindex', i === 0 ? '0' : '-1'); });
    if (root.__dwoRove) return;
    root.__dwoRove = true;
    root.addEventListener('keydown', function (e) {
      var k = e.key, step = k === 'ArrowRight' || k === 'ArrowDown' ? 1 : k === 'ArrowLeft' || k === 'ArrowUp' ? -1 : 0;
      if (!step && k !== 'Home' && k !== 'End') return;
      var all = marks(root), i = all.indexOf(e.target);
      if (i < 0) return;
      e.preventDefault();
      var j = k === 'Home' ? 0 : k === 'End' ? all.length - 1 : Math.max(0, Math.min(all.length - 1, i + step));
      all[i].setAttribute('tabindex', '-1'); all[j].setAttribute('tabindex', '0'); all[j].focus();
    });
  }
  DWO.rove = rove;

  /* tooltip */
  var tipNode = null, tipOwner = null, tipFocusAt = 0;
  function tipEl() {
    if (!tipNode) { tipNode = DWO.el('div', { class: 'tip', id: 'dwo-tip', role: 'tooltip' }); document.body.appendChild(tipNode); }
    return tipNode;
  }
  function place(x, y) {
    var t = tipEl(), w = t.offsetWidth, h = t.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var left = Math.min(Math.max(8, x + 14), vw - w - 8), top = y - h - 12;
    if (top < 8) top = Math.min(y + 18, vh - h - 8);
    t.style.left = left + 'px'; t.style.top = top + 'px';
  }
  DWO.tip = {
    /** Show html (trusted string or Node) at client x, y. */
    show: function (content, x, y) {
      var t = tipEl(); DWO.clear(t);
      if (typeof content === 'string') t.innerHTML = content; else append(t, content);
      t.classList.add('is-on'); place(x, y);
      if (tipOwner && tipOwner.setAttribute) tipOwner.setAttribute('aria-describedby', 'dwo-tip');
    },
    hide: function () { if (tipNode) tipNode.classList.remove('is-on'); if (tipOwner && tipOwner.removeAttribute) tipOwner.removeAttribute('aria-describedby'); tipOwner = null; },
    /**
     * Bind hover, focus and tap to a node. content is a string, a Node, or fn(evt) returning one.
     * DWO.tip.bind(rect, () => '<b>GPT Live 1</b><br>30.1 ± 3.8')
     */
    bind: function (node, content) {
      function get(e) { return typeof content === 'function' ? content(e) : content; }
      node.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { tipOwner = node; DWO.tip.show(get(e), e.clientX, e.clientY); } });
      node.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && tipOwner === node) place(e.clientX, e.clientY); });
      node.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') DWO.tip.hide(); });
      node.addEventListener('click', function (e) {
        if (tipOwner === node && tipNode && tipNode.classList.contains('is-on') && e.pointerType !== 'mouse') { DWO.tip.hide(); return; }
        e.stopPropagation(); tipOwner = node; DWO.tip.show(get(e), e.clientX, e.clientY);
      });
      node.setAttribute('data-tip', '');
      if (!node.hasAttribute('tabindex')) node.setAttribute('tabindex', '0');
      node.addEventListener('focus', function (e) {
        // Keyboard focus only. A tap also focuses the node, and showing the tip here would make
        // the click that follows read it as already open and close it again.
        try { if (!node.matches(':focus-visible')) return; } catch (err) { /* old browser: show it */ }
        var r = node.getBoundingClientRect(); tipOwner = node; tipFocusAt = Date.now(); DWO.tip.show(get(e), r.left + r.width / 2, r.top);
      });
      node.addEventListener('blur', function () { DWO.tip.hide(); });
      return node;
    }
  };
  document.addEventListener('click', function () { DWO.tip.hide(); });
  window.addEventListener('scroll', function () { if (Date.now() - tipFocusAt < 200) return; if (tipNode && tipNode.classList.contains('is-on')) DWO.tip.hide(); }, { passive: true });

  /* legend */
  /**
   * DWO.legend(items, opts) -> <ul class="legend">.
   * items: system/world keys or labels, or {label, color, shape: 'box'|'dot'|'line'}.
   * opts.onToggle(key, on): makes items clickable buttons that toggle .is-off.
   * opts.families: true groups systems under their family name.
   */
  DWO.legend = function (items, opts) {
    opts = opts || {};
    var ul = DWO.el('ul', { class: ['legend', opts.onToggle && 'is-interactive', opts.className] });
    var lastFam = null;
    items.forEach(function (it) {
      var o = typeof it === 'object' ? it : (DWO.sys(it) || DWO.world(it) || DWO.family(it) || { label: String(it) });
      if (opts.families && o.family && o.family !== lastFam) {
        lastFam = o.family; ul.appendChild(DWO.el('li', { class: 'fam', text: DWO.family(o.family).label }));
      }
      var shape = o.shape || opts.shape || 'box';
      var li = DWO.el('li', { dataset: { key: o.key || o.label } }, [
        DWO.el('span', { class: ['sw', shape === 'dot' && 'is-dot', shape === 'line' && 'is-line'], style: { background: o.color || DWO.color(o.key) } }),
        o.label
      ]);
      if (opts.onToggle) {
        li.setAttribute('role', 'button'); li.setAttribute('tabindex', '0'); li.setAttribute('aria-pressed', 'true');
        var toggle = function () {
          var off = li.classList.toggle('is-off'); li.setAttribute('aria-pressed', String(!off));
          opts.onToggle(o.key || o.label, !off);
        };
        li.addEventListener('click', toggle);
        li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      }
      ul.appendChild(li);
    });
    return ul;
  };

  /* section scaffolding */
  /**
   * Standard section header. DWO.head({eyebrow: 'Results', title: '...', lede: '...'})
   * returns <div class="sec-head">. Builders append it inside <div class="wrap">.
   */
  DWO.head = function (o) {
    // one tier: a noun title with a rule under it, then the lede. o.level = 1 makes the title the page's h1 (same look as h2).
    return DWO.el('div', { class: 'sec-head' }, [
      o.title && DWO.el(o.level === 1 ? 'h1' : 'h2', { class: o.level === 1 ? 'as-h2' : null, text: o.title }),
      o.lede && DWO.el('p', { class: 'lede', text: o.lede })
    ]);
  };
  /** Return the section by id, cleared and filled with a .wrap div, ready to build into. */
  DWO.section = function (id) {
    var s = document.getElementById(id);
    if (!s) return null;
    DWO.clear(s);
    var w = DWO.el('div', { class: 'wrap' }); s.appendChild(w);
    return w;
  };

  /* page chrome */
  DWO.ready(function () {
    // On a phone the nav scrolls sideways: bring the current page's tab into view (the nav only, never the page).
    var nv = document.querySelector('.nav'), na = nv && nv.querySelector('a.is-active');
    if (nv && na && nv.scrollWidth > nv.clientWidth) nv.scrollLeft = Math.max(0, na.offsetLeft - (nv.clientWidth - na.offsetWidth) / 2);
    // Same footer on every page: name and status, the as-of line, a link back to the top. One source for the text.
    // 2026-12-08: the two affiliations' logos at the right end of the top bar, on every page
    var tb = document.querySelector('.topbar-in');
    if (tb && !tb.querySelector('.tb-logos')) {
      var tl = DWO.el('span', { class: 'tb-logos' });
      tl.innerHTML = '<a href="https://umd.edu" target="_blank" rel="noopener" title="University of Maryland, College Park"><img src="img/logo_umd.webp" alt="University of Maryland" width="30" height="30"></a>'
        + '<a href="https://www.centific.com" target="_blank" rel="noopener" title="Centific Global Solutions, Inc."><img src="img/logo_centific.svg" alt="Centific" width="27" height="26"></a>';
      tb.appendChild(tl);
    }
    var fw = document.querySelector('.foot .wrap');
    if (fw) {
      DWO.clear(fw);
      fw.appendChild(DWO.el('a', { class: 'note', href: '#', text: 'Back to top', onclick: function (e) { e.preventDefault(); window.scrollTo({ top: 0 }); } }));
      // 2026-12-14: paper, code, dataset and the sibling DuplexWorld, from content.js links
      var lk = (window.DWO_CONTENT && window.DWO_CONTENT.links) || [];
      if (lk.length) {
        var fl = DWO.el('span', { class: 'foot-links' });
        lk.forEach(function (l) { if (l && l.href && l.href !== '#') fl.appendChild(DWO.el('a', { href: l.href, target: '_blank', rel: 'noopener', text: l.label })); });
        fw.appendChild(fl);
      }
      // 2026-12-08: the two affiliations, bottom right (logos as on the first author's homepage)
      var lg = DWO.el('span', { class: 'foot-logos' });
      lg.innerHTML = '<a href="https://umd.edu" target="_blank" rel="noopener" title="University of Maryland, College Park"><img src="img/logo_umd.webp" alt="University of Maryland" width="40" height="40"></a>'
        + '<a href="https://www.centific.com" target="_blank" rel="noopener" title="Centific Global Solutions, Inc."><img src="img/logo_centific.svg" alt="Centific" width="34" height="32"></a>';
      fw.appendChild(lg);
    }
  });
})();
