/* Overview bento, row 1: the paper's Figure 3 "Composition of DuplexWorld-Omni" as three interactive donuts (2026-11-24).
   Runs after js/sec-bento.js and replaces every .bt-row.r1. Inline SVG, no libraries; the tooltip is position:fixed
   on <body> so the bento's scale transform does not move it.
   Data: stages per world and skill, and cues by modality, type and skill, for the final 360 tasks (items.csv, one row
   per unique world, task, item). The 17 Minecraft turn-taking cues (barge-in, backchannel, mid-turn pause) carry no skill
   label in item_skill_map.csv; they are filed as approach3.py files them: barge-in under Plan change adaptability,
   backchannel and mid-turn pause under Background audio filtering, so cues equal stages per world and sum to 1,080.
   Hours: call durations from the run records (9 systems x 3 runs, 360 tasks) were 331.8 / 236.2 / 256.0 / 188.0 / 121.1
   after scaling their sum (1,195.9 h raw: CU 350.2, In-car 249.3, Minecraft 270.2, Pedestrian 198.5, Smart home 127.8)
   to the paper's 1,133 h. */
(function () {
  'use strict';
  var WSYM = {"computeruse": "<svg class=\"wsym\" aria-hidden=\"true\" viewBox=\"0 0 576 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#1E40AF\" d=\"M64 0C28.7 0 0 28.7 0 64L0 352c0 35.3 28.7 64 64 64l176 0-10.7 32L160 448c-17.7 0-32 14.3-32 32s14.3 32 32 32l256 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-69.3 0L336 416l176 0c35.3 0 64-28.7 64-64l0-288c0-35.3-28.7-64-64-64L64 0zM512 64l0 224L64 288 64 64l448 0z\"/></svg>", "smarthome": "<svg class=\"wsym\" aria-hidden=\"true\" viewBox=\"0 0 576 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#FF7A1A\" d=\"M575.8 255.5c0 18-15 32.1-32 32.1l-32 0 .7 160.2c0 2.7-.2 5.4-.5 8.1l0 16.2c0 22.1-17.9 40-40 40l-16 0c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1L416 512l-24 0c-22.1 0-40-17.9-40-40l0-24 0-64c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32 14.3-32 32l0 64 0 24c0 22.1-17.9 40-40 40l-24 0-31.9 0c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2l-16 0c-22.1 0-40-17.9-40-40l0-112c0-.9 0-1.9 .1-2.8l0-69.7-32 0c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z\"/></svg>", "minecraft": "<svg class=\"wsym\" aria-hidden=\"true\" viewBox=\"-0.5 -0.95 1 1.2\" xmlns=\"http://www.w3.org/2000/svg\"><polygon fill=\"#22B14C\" points=\"0,-0.42 0.46,-0.66 0,-0.9 -0.46,-0.66\"/><polygon fill=\"#8B5A2B\" points=\"-0.46,-0.66 0,-0.42 0,0.2 -0.46,-0.04\"/><polygon fill=\"#684420\" points=\"0.46,-0.66 0,-0.42 0,0.2 0.46,-0.04\"/><polygon fill=\"#1B8E3D\" points=\"-0.46,-0.66 0,-0.42 0,-0.26 -0.46,-0.5\"/><polygon fill=\"#146A2E\" points=\"0.46,-0.66 0,-0.42 0,-0.26 0.46,-0.5\"/></svg>", "pedestrian": "<svg class=\"wsym\" aria-hidden=\"true\" viewBox=\"0 0 320 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#E11D48\" d=\"M160 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM126.5 199.3c-1 .4-1.9 .8-2.9 1.2l-8 3.5c-16.4 7.3-29 21.2-34.7 38.2l-2.6 7.8c-5.6 16.8-23.7 25.8-40.5 20.2s-25.8-23.7-20.2-40.5l2.6-7.8c11.4-34.1 36.6-61.9 69.4-76.5l8-3.5c20.8-9.2 43.3-14 66.1-14c44.6 0 84.8 26.8 101.9 67.9L281 232.7l21.4 10.7c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3L247 287.3c-10.3-5.2-18.4-13.8-22.8-24.5l-9.6-23-19.3 65.5 49.5 54c5.4 5.9 9.2 13 11.2 20.8l23 92.1c4.3 17.1-6.1 34.5-23.3 38.8s-34.5-6.1-38.8-23.3l-22-88.1-70.7-77.1c-14.8-16.1-20.3-38.6-14.7-59.7l16.9-63.5zM68.7 398l25-62.4c2.1 3 4.5 5.8 7 8.6l40.7 44.4-14.5 36.2c-2.4 6-6 11.5-10.6 16.1L54.6 502.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L68.7 398z\"/></svg>", "incar": "<svg class=\"wsym\" aria-hidden=\"true\" viewBox=\"-0.53 -0.88 1.06 1.06\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#555A60\" fill-rule=\"evenodd\" d=\"M0.5,-0.35A0.5,0.5 0 1,0 -0.5,-0.35A0.5,0.5 0 1,0 0.5,-0.35ZM0.36,-0.35A0.36,0.36 0 1,0 -0.36,-0.35A0.36,0.36 0 1,0 0.36,-0.35Z\"/><circle fill=\"#555A60\" cx=\"0\" cy=\"-0.35\" r=\"0.13\"/><polygon fill=\"#555A60\" points=\"-0.4,-0.38 -0.08,-0.42 -0.08,-0.28 -0.4,-0.24\"/><polygon fill=\"#555A60\" points=\"0.4,-0.38 0.08,-0.42 0.08,-0.28 0.4,-0.24\"/><polygon fill=\"#555A60\" points=\"-0.07,-0.3 0.07,-0.3 0.09,0.05 -0.09,0.05\"/></svg>"};
  var CSYM = {"vp": "<svg class=\"bt-csym\" aria-hidden=\"true\" viewBox=\"0 0 576 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#0E9C98\" d=\"M288 32c-80.8 0-145.5 36.8-192.6 80.6C48.6 156 17.3 208 2.5 243.7c-3.3 7.9-3.3 16.7 0 24.6C17.3 304 48.6 356 95.4 399.4C142.5 443.2 207.2 480 288 480s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C433.5 68.8 368.8 32 288 32zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64c-7.1 0-13.9-1.2-20.3-3.3c-5.5-1.8-11.9 1.6-11.7 7.4c.3 6.9 1.3 13.8 3.2 20.7c13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3z\"/></svg>", "vd": "<svg class=\"bt-csym\" aria-hidden=\"true\" viewBox=\"0 0 640 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#6EC4C1\" d=\"M38.8 5.1C28.4-3.1 13.3-1.2 5.1 9.2S-1.2 34.7 9.2 42.9l592 464c10.4 8.2 25.5 6.3 33.7-4.1s6.3-25.5-4.1-33.7L525.6 386.7c39.6-40.6 66.4-86.1 79.9-118.4c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C465.5 68.8 400.8 32 320 32c-68.2 0-125 26.3-169.3 60.8L38.8 5.1zM223.1 149.5C248.6 126.2 282.7 112 320 112c79.5 0 144 64.5 144 144c0 24.9-6.3 48.3-17.4 68.7L408 294.5c8.4-19.3 10.6-41.4 4.8-63.3c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3c0 10.2-2.4 19.8-6.6 28.3l-90.3-70.8zM373 389.9c-16.4 6.5-34.3 10.1-53 10.1c-79.5 0-144-64.5-144-144c0-6.9 .5-13.6 1.4-20.2L83.1 161.5C60.3 191.2 44 220.8 34.5 243.7c-3.3 7.9-3.3 16.7 0 24.6c14.9 35.7 46.2 87.7 93 131.1C174.5 443.2 239.2 480 320 480c47.8 0 89.9-12.9 126.2-32.5L373 389.9z\"/></svg>", "au": "<svg class=\"bt-csym\" aria-hidden=\"true\" viewBox=\"0 -40 843 592\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#7B3FC4\" d=\"M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512l388.6 0c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304l-91.4 0z\"/><g transform=\"translate(658.5 246) rotate(90) scale(0.72) translate(-320 -256)\"><path fill=\"#7B3FC4\" d=\"M54.2 202.9C123.2 136.7 216.8 96 320 96s196.8 40.7 265.8 106.9c12.8 12.2 33 11.8 45.2-.9s11.8-33-.9-45.2C549.7 79.5 440.4 32 320 32S90.3 79.5 9.8 156.7C-2.9 169-3.3 189.2 8.9 202s32.5 13.2 45.2 .9zM320 256c56.8 0 108.6 21.1 148.2 56c13.3 11.7 33.5 10.4 45.2-2.8s10.4-33.5-2.8-45.2C459.8 219.2 393 192 320 192s-139.8 27.2-190.5 72c-13.3 11.7-14.5 31.9-2.8 45.2s31.9 14.5 45.2 2.8c39.5-34.9 91.3-56 148.2-56zm64 160a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z\"/></g></svg>", "an": "<svg class=\"bt-csym\" aria-hidden=\"true\" viewBox=\"0 -16 739 544\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(217.5 256) rotate(-90) scale(0.85) translate(-320 -256)\"><path fill=\"#B695DF\" d=\"M54.2 202.9C123.2 136.7 216.8 96 320 96s196.8 40.7 265.8 106.9c12.8 12.2 33 11.8 45.2-.9s11.8-33-.9-45.2C549.7 79.5 440.4 32 320 32S90.3 79.5 9.8 156.7C-2.9 169-3.3 189.2 8.9 202s32.5 13.2 45.2 .9zM320 256c56.8 0 108.6 21.1 148.2 56c13.3 11.7 33.5 10.4 45.2-2.8s10.4-33.5-2.8-45.2C459.8 219.2 393 192 320 192s-139.8 27.2-190.5 72c-13.3 11.7-14.5 31.9-2.8 45.2s31.9 14.5 45.2 2.8c39.5-34.9 91.3-56 148.2-56zm64 160a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z\"/></g><g transform=\"translate(521.5 256) rotate(90) scale(0.85) translate(-320 -256)\"><path fill=\"#B695DF\" d=\"M54.2 202.9C123.2 136.7 216.8 96 320 96s196.8 40.7 265.8 106.9c12.8 12.2 33 11.8 45.2-.9s11.8-33-.9-45.2C549.7 79.5 440.4 32 320 32S90.3 79.5 9.8 156.7C-2.9 169-3.3 189.2 8.9 202s32.5 13.2 45.2 .9zM320 256c56.8 0 108.6 21.1 148.2 56c13.3 11.7 33.5 10.4 45.2-2.8s10.4-33.5-2.8-45.2C459.8 219.2 393 192 320 192s-139.8 27.2-190.5 72c-13.3 11.7-14.5 31.9-2.8 45.2s31.9 14.5 45.2 2.8c39.5-34.9 91.3-56 148.2-56zm64 160a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z\"/></g></svg>"};

  /* ---------- data ---------- */
  var WORLDS = [
    { id: 'computeruse', name: 'Computer use', col: '#1E40AF', hours: 332, skills: [
      ['Instruction following', 195, '#1E40AF'], ['Multi-hop reasoning', 113, '#5B73C4'], ['Perceptual grounding', 94, '#9DB0E0']] },
    { id: 'minecraft', name: 'Minecraft', col: '#22B14C', hours: 256, skills: [
      ['Multi-hop reasoning', 71, '#1B9A41'], ['Spatial reasoning', 68, '#58BE78'], ['World knowledge', 65, '#9DD8AE']] },
    { id: 'smarthome', name: 'Smart home', col: '#FF7A1A', hours: 121, skills: [
      ['Perceptual grounding', 50, '#EE8B4A'], ['Proactivity', 84, '#D9691B'], ['Instruction following', 36, '#F2A468'], ['Episodic memory', 34, '#F3C3A0']] },
    { id: 'pedestrian', name: 'Pedestrian', col: '#E11D48', hours: 188, skills: [
      ['Spatial reasoning', 52, '#BE1A3D'], ['Perceptual grounding', 46, '#D9566F'], ['Multi-hop reasoning', 37, '#EA94A6']] },
    { id: 'incar', name: 'In-car', col: '#555A60', hours: 236, skills: [
      ['Proactivity', 35, '#62666B'], ['Perceptual grounding', 23, '#767A7F'], ['Instruction following', 15, '#8C9095'],
      ['Spatial reasoning', 44, '#464A4F'], ['Episodic memory', 11, '#A1A4A8'], ['Multi-hop reasoning', 7, '#B8BABD']] }
  ];
  var CUES = [
    { id: 'vp', name: 'Visual, positive', col: '#0E9C98', skills: [
      ['Visual evidence use', 198, '#0B8580'], ['Notification use', 178, '#4DA9A5'], ['Pointing resolution', 27, '#8ED0CD']] },
    { id: 'vd', name: 'Visual, distractor', col: '#6EC4C1', skills: [
      ['Notification and visual distractor filtering', 243, '#5BB3AF']] },
    { id: 'au', name: 'Audio, positive', col: '#7B3FC4', skills: [
      ['Plan change adaptability', 187, '#6531A8'], ['Consent gating', 75, '#B39AD9']] },
    { id: 'an', name: 'Audio, distractor', col: '#B695DF', skills: [
      ['Background audio filtering', 172, '#A383D2']] }
  ];

  /* ---------- helpers ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function pct(a, b) { return (100 * a / b).toFixed(1) + '%'; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function sum(a, f) { return a.reduce(function (s, x) { return s + f(x); }, 0); }
  var C = 120;
  function pt(r, a) { return [C + r * Math.cos(a), C + r * Math.sin(a)]; }
  function sector(r0, r1, a0, a1) {
    var big = (a1 - a0) > Math.PI ? 1 : 0, p = pt(r1, a0), q = pt(r1, a1), s = pt(r0, a1), t = pt(r0, a0);
    function f(v) { return v.map(function (x) { return x.toFixed(2); }).join(' '); }
    return 'M' + f(p) + 'A' + r1 + ' ' + r1 + ' 0 ' + big + ' 1 ' + f(q) + 'L' + f(s) + 'A' + r0 + ' ' + r0 + ' 0 ' + big + ' 0 ' + f(t) + 'Z';
  }
  function icon(s, cx, cy, size) {
    var vb = (s.match(/viewBox="([^"]+)"/) || [])[1] || '0 0 512 512';
    var inner = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    return '<svg x="' + (cx - size / 2).toFixed(2) + '" y="' + (cy - size / 2).toFixed(2) + '" width="' + size + '" height="' + size +
      '" viewBox="' + vb + '" preserveAspectRatio="xMidYMid meet" pointer-events="none">' + inner + '</svg>';
  }
  function badge(s, cx, cy, r, size) {
    /* bare symbol, no disc behind it: drawn white so it reads on the slice colour */
    var w = s.replace(/fill="#[0-9A-Fa-f]{3,6}"/g, 'fill="#fff"');
    return '<g class="dn-badge" pointer-events="none">' + icon(w, cx, cy, size) + '</g>';
  }

  /* ---------- tooltip (one, on body) ---------- */
  var tip = document.createElement('div');
  tip.className = 'dn-tip'; tip.setAttribute('role', 'status'); tip.hidden = true;
  document.body.appendChild(tip);
  function showTip(html, x, y) {
    tip.innerHTML = html; tip.hidden = false;
    var w = tip.offsetWidth, h = tip.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var left = x + 14, top = y + 16;
    if (left + w > vw - 8) left = x - w - 14;
    if (left < 8) left = 8;
    if (top + h > vh - 8) top = y - h - 14;
    if (top < 8) top = 8;
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  function hideTip() { tip.hidden = true; }

  /* ---------- one donut card ---------- */
  /* cfg: { title, unit, centre, groups:[{id,name,col,sym,total,items:[[name,n,col]]}], rings:'one'|'two', total, label } */
  function card(cfg) {
    var sec = document.createElement('section');
    sec.className = 'bt-card dn-card';
    var total = cfg.total, two = cfg.rings === 'two';
    var rOut0 = two ? 84 : 62, rOut1 = 114, rIn0 = 56, rIn1 = 81;
    var slices = [], a = -Math.PI / 2, svg = '';
    cfg.groups.forEach(function (g) {
      var span = 2 * Math.PI * g.total / total, a0 = a, a1 = a + span;
      slices.push({ ring: 'o', g: g.id, k: g.id, d: sector(rOut0, rOut1, a0, a1), col: g.col, a0: a0, a1: a1,
        title: g.name, n: g.total, sym: g.sym, gname: g.name });
      if (two) {
        var b = a0;
        g.items.forEach(function (it, i) {
          var sp = span * it[1] / g.total;
          slices.push({ ring: 'i', g: g.id, k: g.id + ':' + i, d: sector(rIn0, rIn1, b, b + sp), col: it[2], title: it[0], n: it[1], gtotal: g.total, gname: g.name });
          b += sp;
        });
      }
      a = a1;
    });
    slices.forEach(function (s, i) {
      svg += '<path class="dn-s" data-i="' + i + '" d="' + s.d + '" fill="' + s.col + '" tabindex="0"/>';
    });
    slices.forEach(function (s) {
      if (s.ring !== 'o' || !s.sym) return;
      var m = (s.a0 + s.a1) / 2, r = (rOut0 + rOut1) / 2, p = pt(r, m), br = two ? 11.5 : 15;
      svg += badge(s.sym, p[0], p[1], br, br * 1.45);
    });
    svg += '<text class="dn-n" x="120" y="' + (two ? 124 : 124) + '" text-anchor="middle">' + esc(cfg.centre) + '</text>' +
           '<text class="dn-u" x="120" y="141" text-anchor="middle">' + esc(cfg.unit) + '</text>';
    var leg = cfg.groups.map(function (g) {
      return '<li class="dn-g" data-g="' + g.id + '"><span class="dn-gs">' + (g.legsym || '') + '</span><b>' + esc(g.name) + '</b>' +
        (two ? '<span class="dn-sw">' + g.items.map(function (it, i) {
          return '<i data-k="' + g.id + ':' + i + '" style="background:' + it[2] + '" tabindex="0"></i>'; }).join('') + '</span>' : '') +
        '<em>' + fmt(g.total) + '</em></li>';
    }).join('');
    sec.innerHTML = '<h3 class="bt-k">' + cfg.title + '</h3>' +
      '<svg class="dn-svg" viewBox="0 0 240 240" role="img" aria-label="' + esc(cfg.label) + '">' + svg + '</svg>' +
      '<ul class="dn-leg">' + leg + '</ul>' +
      (cfg.note ? '<p class="bt-note dn-note">' + cfg.note + '</p>' : '');
    var root = sec.querySelector('.dn-svg'), paths = sec.querySelectorAll('.dn-s'),
        rows = sec.querySelectorAll('.dn-g'), sws = sec.querySelectorAll('.dn-sw i');

    function light(match) {
      root.classList.add('hov'); sec.classList.add('hov');
      Array.prototype.forEach.call(paths, function (p) { p.classList.toggle('on', match(slices[+p.dataset.i])); });
      Array.prototype.forEach.call(rows, function (r) { r.classList.toggle('on', slices.some(function (s) { return s.g === r.dataset.g && match(s); })); });
      Array.prototype.forEach.call(sws, function (w) { w.classList.toggle('on', match({ k: w.dataset.k, g: w.dataset.k.split(':')[0], ring: 'i' })); });
    }
    function clear() {
      root.classList.remove('hov'); sec.classList.remove('hov'); hideTip();
      Array.prototype.forEach.call(sec.querySelectorAll('.on'), function (e) { e.classList.remove('on'); });
    }
    function html(s) {
      var h = '<i class="dn-ti" style="background:' + s.col + '"></i><b>' + esc(s.title) + '</b>';
      if (cfg.unit === 'hours') return h + '<span class="dn-tn">' + pct(s.n, total) + '</span><span>of all run time</span>';   // 2026-12-08: share only, no exact hours on hover
      if (s.ring === 'i') h += '<span>' + esc(s.gname) + '</span>';
      h += '<span class="dn-tn">' + fmt(s.n) + ' ' + (s.ring === 'i' || cfg.unit !== 'hours' ? cfg.unit : 'hours') + '</span>';
      h += '<span>' + pct(s.n, total) + ' of ' + fmt(total) + (s.ring === 'i' ? '; ' + pct(s.n, s.gtotal) + ' of ' + esc(s.gname) : '') + '</span>';
      return h;
    }
    function byKey(k) { for (var i = 0; i < slices.length; i++) if (slices[i].k === k && slices[i].ring === (k.indexOf(':') < 0 ? 'o' : 'i')) return slices[i]; }
    function enterSlice(s, x, y) {
      light(s.ring === 'o' ? function (t) { return t.g === s.g; } : function (t) { return t.k === s.k; });
      showTip(html(s), x, y);
    }
    Array.prototype.forEach.call(paths, function (p) {
      var s = slices[+p.dataset.i];
      p.addEventListener('pointerenter', function (e) { enterSlice(s, e.clientX, e.clientY); });
      p.addEventListener('pointermove', function (e) { if (!tip.hidden) showTip(html(s), e.clientX, e.clientY); });
      p.addEventListener('pointerleave', clear);
      p.addEventListener('focus', function () { var r = p.getBoundingClientRect(); enterSlice(s, r.left + r.width / 2, r.top + r.height / 2); });
      p.addEventListener('blur', clear);
    });
    Array.prototype.forEach.call(rows, function (r) {
      var g = r.dataset.g, s = byKey(g);
      r.addEventListener('pointerenter', function (e) { if (e.target.closest && e.target.closest('.dn-sw')) return; light(function (t) { return t.g === g; }); var b = r.getBoundingClientRect(); showTip(html(s), b.left + 40, b.top - 4); });
      r.addEventListener('pointerleave', clear);
    });
    Array.prototype.forEach.call(sws, function (w) {
      var s = byKey(w.dataset.k);
      w.addEventListener('pointerenter', function (e) { e.stopPropagation(); light(function (t) { return t.k === s.k; }); var b = w.getBoundingClientRect(); showTip(html(s), b.left, b.top - 4); });
      w.addEventListener('pointerleave', function (e) { var r = w.closest('.dn-g'); clear(); });
      w.addEventListener('focus', function () { var b = w.getBoundingClientRect(); light(function (t) { return t.k === s.k; }); showTip(html(s), b.left, b.top - 4); });
      w.addEventListener('blur', clear);
    });
    return sec;
  }

  /* ---------- build ---------- */
  function build() {
    var wsym = function (id) { return WSYM[id]; };
    var hours = card({
      title: 'Duration of runs', unit: 'hours', centre: '1,133', rings: 'one', total: sum(WORLDS, function (w) { return w.hours; }),
      label: 'Total duration of runs per world, 1,133 hours',
      groups: WORLDS.map(function (w) { return { id: w.id, name: w.name, col: w.col, sym: wsym(w.id), legsym: wsym(w.id), total: w.hours, items: [] }; })
    });
    var stages = card({
      title: 'Agentic skills', unit: 'stages', centre: '1,080', rings: 'two', total: 1080,
      label: '1,080 task stages by world and by agentic skill',
      groups: WORLDS.map(function (w) { return { id: w.id, name: w.name, col: w.col, sym: wsym(w.id), legsym: wsym(w.id),
        total: sum(w.skills, function (s) { return s[1]; }), items: w.skills }; })
    });
    var cues = card({
      title: 'Interaction skills', unit: 'cues', centre: '1,080', rings: 'two', total: 1080,
      label: '1,080 cues by modality and type and by interaction skill',
      groups: CUES.map(function (c) { return { id: c.id, name: c.name, col: c.col, sym: CSYM[c.id], legsym: CSYM[c.id],
        total: sum(c.skills, function (s) { return s[1]; }), items: c.skills }; })
    });
    return [hours, stages, cues];
  }

  function run() {
    var rows = document.querySelectorAll('.bt-row.r1');
    Array.prototype.forEach.call(rows, function (row) {
      row.classList.add('dn-row');
      row.textContent = '';
      build().forEach(function (c) { row.appendChild(c); });
    });
  }
  run();
})();
