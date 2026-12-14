/* DuplexWorld-Omni Leaderboard (2026-11-24): only the paper's results (Tables 3, 4 and 5 and Figure 5), in one table
   whose columns and rows the reader chooses, like a model leaderboard: presets reproduce each paper table, the metric
   picker adds or removes columns, the model and family filters pick rows, a click on a header ranks by it.
   Data: window.DWO_RESULTS (data/results.js, from final_360_tables). Colours follow the paper: blue for task completion,
   teal for visual cues, purple for audio cues; bold best, underline second among the rows shown. */
(function () {
  'use strict';
  var R = window.DWO_RESULTS, host = document.getElementById('lbx');
  if (!R || !host) return;
  var WSYM = {"computeruse": "<svg aria-hidden=\"true\" viewBox=\"0 0 576 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#1E40AF\" d=\"M64 0C28.7 0 0 28.7 0 64L0 352c0 35.3 28.7 64 64 64l176 0-10.7 32L160 448c-17.7 0-32 14.3-32 32s14.3 32 32 32l256 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-69.3 0L336 416l176 0c35.3 0 64-28.7 64-64l0-288c0-35.3-28.7-64-64-64L64 0zM512 64l0 224L64 288 64 64l448 0z\"/></svg>", "smarthome": "<svg aria-hidden=\"true\" viewBox=\"0 0 576 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#FF7A1A\" d=\"M575.8 255.5c0 18-15 32.1-32 32.1l-32 0 .7 160.2c0 2.7-.2 5.4-.5 8.1l0 16.2c0 22.1-17.9 40-40 40l-16 0c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1L416 512l-24 0c-22.1 0-40-17.9-40-40l0-24 0-64c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32 14.3-32 32l0 64 0 24c0 22.1-17.9 40-40 40l-24 0-31.9 0c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2l-16 0c-22.1 0-40-17.9-40-40l0-112c0-.9 0-1.9 .1-2.8l0-69.7-32 0c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z\"/></svg>", "minecraft": "<svg aria-hidden=\"true\" viewBox=\"-0.5 -0.95 1 1.2\" xmlns=\"http://www.w3.org/2000/svg\"><polygon fill=\"#22B14C\" points=\"0,-0.42 0.46,-0.66 0,-0.9 -0.46,-0.66\"/><polygon fill=\"#8B5A2B\" points=\"-0.46,-0.66 0,-0.42 0,0.2 -0.46,-0.04\"/><polygon fill=\"#684420\" points=\"0.46,-0.66 0,-0.42 0,0.2 0.46,-0.04\"/><polygon fill=\"#1B8E3D\" points=\"-0.46,-0.66 0,-0.42 0,-0.26 -0.46,-0.5\"/><polygon fill=\"#146A2E\" points=\"0.46,-0.66 0,-0.42 0,-0.26 0.46,-0.5\"/></svg>", "pedestrian": "<svg aria-hidden=\"true\" viewBox=\"0 0 320 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#E11D48\" d=\"M160 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM126.5 199.3c-1 .4-1.9 .8-2.9 1.2l-8 3.5c-16.4 7.3-29 21.2-34.7 38.2l-2.6 7.8c-5.6 16.8-23.7 25.8-40.5 20.2s-25.8-23.7-20.2-40.5l2.6-7.8c11.4-34.1 36.6-61.9 69.4-76.5l8-3.5c20.8-9.2 43.3-14 66.1-14c44.6 0 84.8 26.8 101.9 67.9L281 232.7l21.4 10.7c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3L247 287.3c-10.3-5.2-18.4-13.8-22.8-24.5l-9.6-23-19.3 65.5 49.5 54c5.4 5.9 9.2 13 11.2 20.8l23 92.1c4.3 17.1-6.1 34.5-23.3 38.8s-34.5-6.1-38.8-23.3l-22-88.1-70.7-77.1c-14.8-16.1-20.3-38.6-14.7-59.7l16.9-63.5zM68.7 398l25-62.4c2.1 3 4.5 5.8 7 8.6l40.7 44.4-14.5 36.2c-2.4 6-6 11.5-10.6 16.1L54.6 502.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L68.7 398z\"/></svg>", "incar": "<svg aria-hidden=\"true\" viewBox=\"-0.53 -0.88 1.06 1.06\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#555A60\" fill-rule=\"evenodd\" d=\"M0.5,-0.35A0.5,0.5 0 1,0 -0.5,-0.35A0.5,0.5 0 1,0 0.5,-0.35ZM0.36,-0.35A0.36,0.36 0 1,0 -0.36,-0.35A0.36,0.36 0 1,0 0.36,-0.35Z\"/><circle fill=\"#555A60\" cx=\"0\" cy=\"-0.35\" r=\"0.13\"/><polygon fill=\"#555A60\" points=\"-0.4,-0.38 -0.08,-0.42 -0.08,-0.28 -0.4,-0.24\"/><polygon fill=\"#555A60\" points=\"0.4,-0.38 0.08,-0.42 0.08,-0.28 0.4,-0.24\"/><polygon fill=\"#555A60\" points=\"-0.07,-0.3 0.07,-0.3 0.09,0.05 -0.09,0.05\"/></svg>"};
  var CUE = {"vp": "<svg aria-hidden=\"true\" viewBox=\"0 0 576 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#0E9C98\" d=\"M288 32c-80.8 0-145.5 36.8-192.6 80.6C48.6 156 17.3 208 2.5 243.7c-3.3 7.9-3.3 16.7 0 24.6C17.3 304 48.6 356 95.4 399.4C142.5 443.2 207.2 480 288 480s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C433.5 68.8 368.8 32 288 32zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64c-7.1 0-13.9-1.2-20.3-3.3c-5.5-1.8-11.9 1.6-11.7 7.4c.3 6.9 1.3 13.8 3.2 20.7c13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3z\"/></svg>", "vd": "<svg aria-hidden=\"true\" viewBox=\"0 0 640 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#6EC4C1\" d=\"M38.8 5.1C28.4-3.1 13.3-1.2 5.1 9.2S-1.2 34.7 9.2 42.9l592 464c10.4 8.2 25.5 6.3 33.7-4.1s6.3-25.5-4.1-33.7L525.6 386.7c39.6-40.6 66.4-86.1 79.9-118.4c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C465.5 68.8 400.8 32 320 32c-68.2 0-125 26.3-169.3 60.8L38.8 5.1zM223.1 149.5C248.6 126.2 282.7 112 320 112c79.5 0 144 64.5 144 144c0 24.9-6.3 48.3-17.4 68.7L408 294.5c8.4-19.3 10.6-41.4 4.8-63.3c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3c0 10.2-2.4 19.8-6.6 28.3l-90.3-70.8zM373 389.9c-16.4 6.5-34.3 10.1-53 10.1c-79.5 0-144-64.5-144-144c0-6.9 .5-13.6 1.4-20.2L83.1 161.5C60.3 191.2 44 220.8 34.5 243.7c-3.3 7.9-3.3 16.7 0 24.6c14.9 35.7 46.2 87.7 93 131.1C174.5 443.2 239.2 480 320 480c47.8 0 89.9-12.9 126.2-32.5L373 389.9z\"/></svg>", "au": "<svg aria-hidden=\"true\" viewBox=\"0 -40 843 592\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#7B3FC4\" d=\"M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512l388.6 0c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304l-91.4 0z\"/><g transform=\"translate(658.5 246) rotate(90) scale(0.72) translate(-320 -256)\"><path fill=\"#7B3FC4\" d=\"M54.2 202.9C123.2 136.7 216.8 96 320 96s196.8 40.7 265.8 106.9c12.8 12.2 33 11.8 45.2-.9s11.8-33-.9-45.2C549.7 79.5 440.4 32 320 32S90.3 79.5 9.8 156.7C-2.9 169-3.3 189.2 8.9 202s32.5 13.2 45.2 .9zM320 256c56.8 0 108.6 21.1 148.2 56c13.3 11.7 33.5 10.4 45.2-2.8s10.4-33.5-2.8-45.2C459.8 219.2 393 192 320 192s-139.8 27.2-190.5 72c-13.3 11.7-14.5 31.9-2.8 45.2s31.9 14.5 45.2 2.8c39.5-34.9 91.3-56 148.2-56zm64 160a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z\"/></g></svg>", "an": "<svg aria-hidden=\"true\" viewBox=\"0 -16 739 544\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(217.5 256) rotate(-90) scale(0.85) translate(-320 -256)\"><path fill=\"#B695DF\" d=\"M54.2 202.9C123.2 136.7 216.8 96 320 96s196.8 40.7 265.8 106.9c12.8 12.2 33 11.8 45.2-.9s11.8-33-.9-45.2C549.7 79.5 440.4 32 320 32S90.3 79.5 9.8 156.7C-2.9 169-3.3 189.2 8.9 202s32.5 13.2 45.2 .9zM320 256c56.8 0 108.6 21.1 148.2 56c13.3 11.7 33.5 10.4 45.2-2.8s10.4-33.5-2.8-45.2C459.8 219.2 393 192 320 192s-139.8 27.2-190.5 72c-13.3 11.7-14.5 31.9-2.8 45.2s31.9 14.5 45.2 2.8c39.5-34.9 91.3-56 148.2-56zm64 160a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z\"/></g><g transform=\"translate(521.5 256) rotate(90) scale(0.85) translate(-320 -256)\"><path fill=\"#B695DF\" d=\"M54.2 202.9C123.2 136.7 216.8 96 320 96s196.8 40.7 265.8 106.9c12.8 12.2 33 11.8 45.2-.9s11.8-33-.9-45.2C549.7 79.5 440.4 32 320 32S90.3 79.5 9.8 156.7C-2.9 169-3.3 189.2 8.9 202s32.5 13.2 45.2 .9zM320 256c56.8 0 108.6 21.1 148.2 56c13.3 11.7 33.5 10.4 45.2-2.8s10.4-33.5-2.8-45.2C459.8 219.2 393 192 320 192s-139.8 27.2-190.5 72c-13.3 11.7-14.5 31.9-2.8 45.2s31.9 14.5 45.2 2.8c39.5-34.9 91.3-56 148.2-56zm64 160a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z\"/></g></svg>"};
  var LOGOS = { tv: ['openai'], audioonly: ['openai'], closedcascade: ['elevenlabs', 'anthropic'], opencascade: ['qwen', 'fishaudio'],
    geminilive: ['gemini'], gptlive: ['openai'], gander: ['tencenthunyuan'], venus: ['inclusionai'], duplexomni: ['duplexomni'] };
  var SUB = { tv: 'GPT-6 Astra (medium)', audioonly: 'GPT Live 1 + Astra (medium)', closedcascade: 'Scribe v2 + Sonnet 5.5 + Eleven v4',
    opencascade: 'Qwen3-ASR + Qwen3.8 + Fish Drama 3', gptlive: 'Astra (medium) back end', gander: 'Astra (medium) back end',
    venus: 'Astra (medium) back end', duplexomni: 'Astra (medium) back end' };
  var GROUPS = [
    { key: 'noaudio', label: 'No Audio Baseline', mod: 'Text, with visual input', sys: ['tv'] },
    { key: 'novision', label: 'No Vision Baseline', mod: 'Audio, no visual input', sys: ['audioonly'] },
    { key: 'cascade', label: 'Cascaded Baselines (ASR + MLLM + TTS)', mod: 'Audio, with visual input', sys: ['closedcascade', 'opencascade'] },
    { key: 'fullduplex', label: 'Full-Duplex Audio-Visual Baselines', mod: 'Audio, with visual input', sys: ['geminilive', 'gptlive', 'gander', 'venus', 'duplexomni'] }
  ];
  var BLUE = '154, 175, 235', TEAL = '123, 200, 199', PURP = '183, 149, 223';
  var PT = '<i class="mi">p</i><sub>task</sub>';
  var M = [
    { key: 's1', src: 'main', tab: 't3', grp: '<img class="gem" src="img/gem_stage.png" alt="">Stages Completed \u2191', label: 'S≥1', col: BLUE, hint: 'Share of tasks clearing stage 1' },
    { key: 's2', src: 'main', tab: 't3', grp: '<img class="gem" src="img/gem_stage.png" alt="">Stages Completed \u2191', label: 'S≥2', col: BLUE, hint: 'Share of tasks clearing stage 2' },
    { key: 'ptask1', src: 'main', tab: 't3', grp: '<img class="gem" src="img/gem_stage.png" alt="">Stages Completed \u2191', label: PT + '@1 (S<sub>\u22653</sub>)', col: BLUE, hint: 'Tasks fully completed (all 3 stages)' },
    { key: 'ptask3', src: 'main', tab: 't3', grp: '<img class="gem" src="img/gem_stage.png" alt="">Stages Completed \u2191', label: PT + '@3', col: BLUE, hint: 'Tasks completed in at least one of 3 runs' },
    { key: 'tor2', src: 'main', tab: 't3', grp: 'Turn-taking', label: 'TOR@2', hint: 'The agent takes the turn within 2 s of the user finishing' },
    { key: 'sbc', src: 'main', tab: 't3', grp: 'Turn-taking', label: 'S<sub>BC</sub>', hint: 'User backchannels the agent talks through' },
    { key: 'latency', src: 'main', tab: 't3', grp: 'Turn-taking', label: 'Latency', unit: 's', lower: true, dp: 2, hint: 'Median time from the user finishing to the agent replying' },
    { key: 'utmos', src: 'main', tab: 't3', grp: 'Naturalness', label: 'UTMOSv2', unit: '', dp: 2, hint: 'Predicted naturalness of the agent’s speech, 1 to 5' },
    { key: 'visualPositive', src: 'cues', tab: 't4', grp: '<img class="gem" src="img/gem_cue.png" alt="">Visual Cues \u2191', label: 'Positive', icon: CUE.vp, col: TEAL, hint: 'Visual cues to act on that the agent acted on' },
    { key: 'visualDistractor', src: 'cues', tab: 't4', grp: '<img class="gem" src="img/gem_cue.png" alt="">Visual Cues \u2191', label: 'Distractor', icon: CUE.vd, col: TEAL, hint: 'Visual distractors rightly ignored' },
    { key: 'visualAll', src: 'cues', tab: 't4', grp: '<img class="gem" src="img/gem_cue.png" alt="">Visual Cues \u2191', label: 'All', col: TEAL, hint: 'All visual cues handled' },
    { key: 'audioUser', src: 'cues', tab: 't4', grp: '<img class="gem" src="img/gem_cue.png" alt="">Audio Cues \u2191', label: 'User', icon: CUE.au, col: PURP, hint: 'User speech cues handled' },
    { key: 'audioNonUser', src: 'cues', tab: 't4', grp: '<img class="gem" src="img/gem_cue.png" alt="">Audio Cues \u2191', label: 'Non-user', icon: CUE.an, col: PURP, hint: 'Non-user audio rightly ignored' },
    { key: 'audioAll', src: 'cues', tab: 't4', grp: '<img class="gem" src="img/gem_cue.png" alt="">Audio Cues \u2191', label: 'All', col: PURP, hint: 'All audio cues handled' }
  ];
  (R.perWorld.columns || []).forEach(function (c) { M.push({ key: c.key, src: 'perWorld', tab: 't5', grp: '<img class="gem" src="img/gem_stage.png" alt="">All 3 Stages (' + PT + '@1) \u2191', label: c.label, wicon: c.key, col: BLUE, hint: c.label + ', ' + c.n + ' tasks' }); });
  (R.difficulty.levels || []).forEach(function (c) { M.push({ key: c.key, src: 'difficulty', tab: 'f5', grp: PT + '@1 by difficulty', label: c.label, col: BLUE, hint: c.label + ' tasks, ' + c.n }); });
  var SYS = R.meta.systems.map(function (s) { return s.key; });
  var NAME = {}; R.meta.systems.forEach(function (s) { NAME[s.key] = s.label; });
  var DIFF = {}; (R.difficulty.levels || []).forEach(function (l) { DIFF[l.key] = l; });

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k]; if (v == null || v === false) return;
      if (k === 'text') n.textContent = v; else if (k === 'html') n.innerHTML = v; else if (k === 'class') n.className = v;
      else if (k === 'style') n.setAttribute('style', v); else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    });
    (kids || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function mOf(k) { return M.filter(function (m) { return m.key === k; })[0]; }
  function cell(sys, m) { var t = R[m.src] && R[m.src].rows[sys]; var x = t && t[m.key]; return x && x.v != null ? x : null; }
  function logos(k) { return (LOGOS[k] || []).map(function (f) { return '<img src="img/logos/' + f + '.webp" alt="" onerror="this.remove()">'; }).join(''); }
  function closeOthers(except) { document.querySelectorAll('.lbx-dd[open]').forEach(function (d) { if (d !== except) d.open = false; }); }
  document.addEventListener('click', function (e) { if (!e.target.closest('.lbx-dd')) closeOthers(null); });

  /* a baselines picker: grouped as in the paper, with quick sets */
  function baselinePicker(st, redraw) {
    var box = el('div', { class: 'lbx-pick' }), cnt = el('em');
    var det = el('details', { class: 'lbx-dd' }, [el('summary', {}, ['Baselines ', cnt]), box]);
    det.addEventListener('toggle', function () { if (det.open) closeOthers(det); });
    var refs = [];
    GROUPS.forEach(function (g) {
      var gcb = el('input', { type: 'checkbox' });
      var fs = el('fieldset', { class: 'lbx-fs' }, [el('legend', {}, [el('label', { class: 'lbx-chk is-grp' }, [gcb, el('span', { text: g.label })])])]);
      gcb.addEventListener('change', function () { g.sys.forEach(function (k) { var i = st.rows.indexOf(k); if (gcb.checked && i < 0) st.rows.push(k); if (!gcb.checked && i >= 0) st.rows.splice(i, 1); }); redraw(); });
      var cbs = {};
      g.sys.forEach(function (k) {
        var cb = el('input', { type: 'checkbox', value: k });
        cb.addEventListener('change', function () { var i = st.rows.indexOf(k); if (cb.checked && i < 0) st.rows.push(k); if (!cb.checked && i >= 0) st.rows.splice(i, 1); redraw(); });
        fs.appendChild(el('label', { class: 'lbx-chk' }, [cb, el('span', { html: '<i class="lg">' + logos(k) + '</i>' + NAME[k] })])); cbs[k] = cb;
      });
      refs.push({ g: g, gcb: gcb, cbs: cbs }); box.appendChild(fs);
    });
    box.appendChild(el('div', { class: 'lbx-quick' }, [
      el('button', { type: 'button', text: 'All baselines', onclick: function () { st.rows = SYS.slice(); redraw(); } }),
      el('button', { type: 'button', text: 'Speech systems', onclick: function () { st.rows = SYS.filter(function (k) { return k !== 'tv'; }); redraw(); } }),
      el('button', { type: 'button', text: 'Audio-visual only', onclick: function () { st.rows = SYS.filter(function (k) { return k !== 'tv' && k !== 'audioonly'; }); redraw(); } }),
      el('button', { type: 'button', text: 'Top 4 by ' + 'p_task@1', onclick: function () { st.rows = SYS.slice().sort(function (a, b) { return R.main.rows[b].ptask1.v - R.main.rows[a].ptask1.v; }).slice(0, 4); redraw(); } })]));
    det.sync = function () {
      refs.forEach(function (r) { var on = r.g.sys.filter(function (k) { return st.rows.indexOf(k) >= 0; }).length; r.gcb.checked = on === r.g.sys.length; r.gcb.indeterminate = on > 0 && on < r.g.sys.length; r.g.sys.forEach(function (k) { r.cbs[k].checked = st.rows.indexOf(k) >= 0; }); });
      cnt.textContent = st.rows.length + ' of ' + SYS.length;
    };
    return det;
  }
  function metricPicker(ms, st, redraw, label) {
    var box = el('div', { class: 'lbx-pick is-narrow' }), cnt = el('em');
    var det = el('details', { class: 'lbx-dd' }, [el('summary', {}, [(label || 'Metrics') + ' ', cnt]), box]);
    det.addEventListener('toggle', function () { if (det.open) closeOthers(det); });
    var grps = []; ms.forEach(function (m) { if (grps.indexOf(m.grp) < 0) grps.push(m.grp); });
    grps.forEach(function (g) {
      var fs = el('fieldset', { class: 'lbx-fs' }, [el('legend', { html: g })]);
      ms.filter(function (m) { return m.grp === g; }).forEach(function (m) {
        var cb = el('input', { type: 'checkbox', value: m.key });
        cb.addEventListener('change', function () { var i = st.cols.indexOf(m.key); if (cb.checked && i < 0) st.cols.push(m.key); if (!cb.checked && i >= 0) st.cols.splice(i, 1); st.cols.sort(function (a, b) { return M.indexOf(mOf(a)) - M.indexOf(mOf(b)); }); redraw(); });
        m['cb_' + st.id] = cb;
        fs.appendChild(el('label', { class: 'lbx-chk', title: m.hint }, [cb, el('span', { html: (m.icon ? '<i class="ic">' + m.icon + '</i>' : '') + (m.wicon && WSYM[m.wicon] ? '<i class="ic">' + WSYM[m.wicon] + '</i>' : '') + m.label })]));
      });
      box.appendChild(fs);
    });
    box.appendChild(el('div', { class: 'lbx-quick' }, [el('button', { type: 'button', text: 'All', onclick: function () { st.cols = ms.map(function (m) { return m.key; }); redraw(); } })]));
    det.sync = function () { ms.forEach(function (m) { m['cb_' + st.id].checked = st.cols.indexOf(m.key) >= 0; }); cnt.textContent = st.cols.length + ' of ' + ms.length; };
    return det;
  }

  /* ---------- one paper table ---------- */
  function tableSection(spec) {
    var ms = M.filter(function (m) { return m.tab === spec.tab; });
    var st = { id: spec.tab, cols: ms.map(function (m) { return m.key; }), rows: SYS.slice(), sort: null, dir: 1, ci: !spec.noCI && !spec.ciOff };
    var sec = el('section', spec.bare ? { class: 'lbx-sec' } : { class: 'lbx-sec', id: spec.id });
    if (!spec.bare) sec.appendChild(el('div', { class: 'lbx-sech' }, [el('h2', { html: spec.title }), el('p', { html: spec.lede })]));
    var mp = metricPicker(ms, st, draw), bp = baselinePicker(st, draw);
    var ciCb = el('input', { type: 'checkbox' }); ciCb.checked = st.ci; ciCb.addEventListener('change', function () { st.ci = ciCb.checked; draw(); });
    sec.appendChild(el('div', { class: 'lbx-bar2' }, [mp, bp].concat(spec.noCI ? [] : [el('label', { class: 'lbx-chk is-ci' }, [ciCb, el('span', { text: '95% CI' })])])));
    var wrap = el('div', { class: 'lbx-wrap', tabindex: '0', 'aria-label': spec.label + ', scroll sideways when wide' });
    sec.appendChild(wrap);
    sec.appendChild(el('p', { class: 'lbx-cap', html: spec.cap }));
    function draw() {
      mp.sync(); bp.sync();
      var cols = st.cols.map(mOf), rows = rowsOf(st), rank = {};
      cols.forEach(function (m) {
        var vals = rows.map(function (k) { var c = cell(k, m); return c ? c.v : null; }).filter(function (v) { return v != null; });
        var u = vals.filter(function (v, i) { return vals.indexOf(v) === i; }).sort(function (a, b) { return m.lower ? a - b : b - a; });
        rank[m.key] = { best: u[0], second: u[1] };
      });
      var t = el('table', { class: 'lbx' }), th1 = el('tr'), th2 = el('tr');
      th1.appendChild(el('th', { class: 'sys corner', rowspan: '2', html: '<span class="mt">Metrics</span><span class="bl">Baselines</span>' }));
      var spans = []; cols.forEach(function (m) { var last = spans[spans.length - 1]; if (last && last.g === m.grp) last.n++; else spans.push({ g: m.grp, n: 1 }); });
      spans.forEach(function (sp) { th1.appendChild(el('th', { class: 'grp', colspan: String(sp.n), html: sp.g })); });
      cols.forEach(function (m) {
        var on = st.sort === m.key;
        var b = el('button', { type: 'button', class: 'srt' + (on ? ' is-on' : ''), title: m.hint + (m.lower ? ' (lower is better)' : ' (higher is better)') + '. Click to rank by it.',
          html: (m.icon ? '<i class="ic">' + m.icon + '</i>' : '') + (m.wicon && WSYM[m.wicon] ? '<i class="ic is-w">' + WSYM[m.wicon] + '</i>' : '') + '<span>' + m.label + '</span><em>' + (m.lower ? '↓' : '↑') + '</em>' });
        b.addEventListener('click', function () { if (st.sort !== m.key) { st.sort = m.key; st.dir = 1; } else if (st.dir === 1) st.dir = -1; else st.sort = null; draw(); });   // a third click returns to the paper's order
        th2.appendChild(el('th', { class: 'col' + (on ? ' is-on' : '') }, [b]));
      });
      t.appendChild(el('thead', {}, [th1, th2]));
      var tb = el('tbody');
      function row(k, i) {
        var tr = el('tr', { class: (k === 'tv' || k === 'audioonly') ? 'ref' : '' });
        tr.appendChild(el('td', { class: 'sys', html: (st.sort ? '<b class="rk">' + (i + 1) + '</b>' : '') + '<i class="lg">' + logos(k) + '</i><span class="nm">' + NAME[k] + ((SUB[k] || '').indexOf('back end') >= 0 ? '<sup>†</sup>' : '') + (SUB[k] ? '<small>' + SUB[k] + '</small>' : '') + '</span>' }));
        cols.forEach(function (m) {
          var c = cell(k, m), r = rank[m.key], cls = 'v' + (st.sort === m.key ? ' is-on' : '');
          if (!c) { tr.appendChild(el('td', { class: cls + ' na', text: '-' })); return; }
          if (c.v === r.best) cls += ' best'; else if (c.v === r.second) cls += ' second';
          var dp = m.dp != null ? m.dp : 1, sty = m.col ? 'background:rgba(' + m.col + ',' + Math.max(0.03, Math.min(1, c.v / 100)).toFixed(3) + ')' : '';
          tr.appendChild(el('td', { class: cls, style: sty, title: NAME[k] + ', ' + m.label.replace(/<[^>]+>/g, '') + ': ' + c.v.toFixed(dp) + (c.ci != null ? ' ± ' + c.ci : ''), html: '<span class="n">' + c.v.toFixed(dp) + '</span>' + (st.ci && c.ci != null ? '<small>±' + (+c.ci).toFixed(dp) + '</small>' : '') + '' }));
        });
        tb.appendChild(tr);
      }
      if (st.sort) rows.forEach(row);
      else GROUPS.forEach(function (g) {
        var rs = rows.filter(function (k) { return g.sys.indexOf(k) >= 0; }); if (!rs.length) return;
        tb.appendChild(el('tr', { class: 'gh' }, [el('td', { colspan: String(cols.length + 1), html: '<span class="ghs"><i>' + g.label + '</i> <span>(Conversation modality: ' + g.mod + ')</span></span>' })]));
        rs.forEach(row);
      });
      if (!rows.length || !cols.length) tb.appendChild(el('tr', {}, [el('td', { colspan: String(cols.length + 1), class: 'empty', text: 'Choose at least one metric and one baseline.' })]));
      t.appendChild(tb); wrap.innerHTML = ''; wrap.appendChild(t);
    }
    draw();
    return sec;
  }
  function rowsOf(st) {
    var rows = SYS.filter(function (k) { return st.rows.indexOf(k) >= 0; });
    if (st.sort) { var m = mOf(st.sort); rows.sort(function (a, b) { var x = cell(a, m), y = cell(b, m); if (!x && !y) return 0; if (!x) return 1; if (!y) return -1; return (m.lower ? 1 : -1) * st.dir * (x.v - y.v); }); }
    return rows;
  }

  /* ---------- Figure 5: grouped bars with hover ---------- */
  function figureSection() {
    var LV = [['easy', 'Easy', '#A9C4F5'], ['medium', 'Medium', '#3D7BE0'], ['hard', 'Hard', '#13379C']];
    var st = { id: 'f5', rows: SYS.slice(), cols: LV.map(function (l) { return l[0]; }), ci: true };
    var ms = M.filter(function (m) { return m.tab === 'f5'; });
    var sec = el('section', { class: 'lbx-sec', id: 'figure5' });
    sec.appendChild(el('div', { class: 'lbx-sech' }, [el('h2', { html: 'Stage Completion by Difficulty' }), el('p', { html: 'Share of tasks completing all three stages (' + PT + ') by expected tool-use complexity: Easy ' + DIFF.easy.n + ', Medium ' + DIFF.medium.n + ', Hard ' + DIFF.hard.n + ' tasks. Hover a bar for its value and interval.' })]));
    var mp = metricPicker(ms, st, draw, 'Difficulty'), bp = baselinePicker(st, draw);
    var ciCb = el('input', { type: 'checkbox', checked: true }); ciCb.addEventListener('change', function () { st.ci = ciCb.checked; draw(); });
    var lab = el('input', { type: 'checkbox', checked: true }); lab.addEventListener('change', draw);
    sec.appendChild(el('div', { class: 'lbx-bar2' }, [mp, bp, el('label', { class: 'lbx-chk is-ci' }, [ciCb, el('span', { text: 'Error bars' })]), el('label', { class: 'lbx-chk is-ci' }, [lab, el('span', { text: 'Values' })])]));
    var fig = el('figure', { class: 'lbx-fig' }), tip = el('div', { class: 'lbx-tip' });
    sec.appendChild(fig); document.body.appendChild(tip);
    function draw() {
      mp.sync(); bp.sync();
      var rows = rowsOf(st), lv = LV.filter(function (l) { return st.cols.indexOf(l[0]) >= 0; });
      var W = 1200, H = 470, L = 64, B = 96, T = 40, Rr = 20, pw = W - L - Rr, ph = H - T - B, ymax = 70;
      var n = Math.max(1, rows.length), gw = pw / n, nb = Math.max(1, lv.length), bw = Math.min(40, (gw * 0.78) / nb), gap = Math.min(6, bw * 0.15);
      var y = function (v) { return T + ph - Math.max(0, Math.min(ymax, v)) / ymax * ph; };
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Share of tasks completing all three stages by difficulty">';
      s += '<defs>' + LV.map(function (l) { return '<linearGradient id="g_' + l[0] + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + l[2] + '"/><stop offset="1" stop-color="' + l[2] + '" stop-opacity=".78"/></linearGradient>'; }).join('') + '</defs>';
      for (var g = 0; g <= ymax; g += 10) s += '<line x1="' + L + '" x2="' + (W - Rr) + '" y1="' + y(g) + '" y2="' + y(g) + '" class="gl"/><text x="' + (L - 10) + '" y="' + (y(g) + 5) + '" class="yt">' + g + '</text>';
      s += '<text x="18" y="' + (T + ph / 2) + '" class="yl" transform="rotate(-90 18 ' + (T + ph / 2) + ')">' + 'p_task (%)' + '</text>';
      rows.forEach(function (k, i) {
        var cx = L + gw * i + gw / 2, x0 = cx - (nb * bw + (nb - 1) * gap) / 2;
        s += '<g class="grp" data-k="' + k + '"><rect class="hit" x="' + (L + gw * i) + '" y="' + T + '" width="' + gw + '" height="' + (ph + B) + '" fill="transparent"/>';
        lv.forEach(function (l, j) {
          var c = R.difficulty.rows[k] && R.difficulty.rows[k][l[0]]; if (!c) return;
          var x = x0 + j * (bw + gap), yy = y(c.v), h = Math.max(1.5, T + ph - yy);
          s += '<path class="bar" data-k="' + k + '" data-l="' + l[0] + '" d="M' + x.toFixed(1) + ',' + (T + ph) + ' V' + (yy + Math.min(5, h)).toFixed(1) + ' Q' + x.toFixed(1) + ',' + yy.toFixed(1) + ' ' + (x + Math.min(5, bw / 2)).toFixed(1) + ',' + yy.toFixed(1) + ' H' + (x + bw - Math.min(5, bw / 2)).toFixed(1) + ' Q' + (x + bw).toFixed(1) + ',' + yy.toFixed(1) + ' ' + (x + bw).toFixed(1) + ',' + (yy + Math.min(5, h)).toFixed(1) + ' V' + (T + ph) + ' Z" fill="url(#g_' + l[0] + ')"/>';
          if (st.ci && c.ci != null) { var xm = x + bw / 2, a = y(c.v + c.ci), bb = y(c.v - c.ci); s += '<path class="eb" d="M' + xm + ',' + a + 'V' + bb + 'M' + (xm - 5) + ',' + a + 'H' + (xm + 5) + 'M' + (xm - 5) + ',' + bb + 'H' + (xm + 5) + '"/>'; }
          if (lab.checked && bw >= 18) s += '<text class="vl" x="' + (x + bw / 2) + '" y="' + (Math.min(y(c.v + (st.ci && c.ci ? c.ci : 0)), yy) - 6) + '">' + c.v.toFixed(1) + '</text>';
        });
        s += '<text x="' + cx + '" y="' + (T + ph + 22) + '" class="xt" transform="rotate(-24 ' + cx + ' ' + (T + ph + 22) + ')">' + NAME[k] + '</text></g>';
      });
      s += '<line x1="' + L + '" x2="' + (W - Rr) + '" y1="' + (T + ph) + '" y2="' + (T + ph) + '" class="ax"/>';
      lv.forEach(function (l, j) { var lx = L + 10 + j * 110; s += '<rect x="' + lx + '" y="10" width="16" height="12" rx="3" fill="' + l[2] + '"/><text x="' + (lx + 22) + '" y="21" class="lgt">' + l[1] + '</text>'; });
      s += '</svg>';
      fig.innerHTML = s + '<figcaption><b>Stage completion by difficulty.</b> Share of tasks completing all three stages (p<sub>task</sub>) by expected tool-use complexity, for the baselines chosen above. Error bars: 95% CI.</figcaption>';
      var svg = fig.querySelector('svg');
      svg.querySelectorAll('.bar').forEach(function (b) {
        b.addEventListener('pointermove', function (e) {
          var k = b.getAttribute('data-k'), l = b.getAttribute('data-l'), c = R.difficulty.rows[k][l];
          svg.classList.add('is-hover'); svg.querySelectorAll('.grp').forEach(function (g) { g.classList.toggle('on', g.getAttribute('data-k') === k); }); b.classList.add('on');
          var all = LV.map(function (x) { var cc = R.difficulty.rows[k][x[0]]; return '<div class="r' + (x[0] === l ? ' on' : '') + '"><i style="background:' + x[2] + '"></i>' + x[1] + '<b>' + (cc ? cc.v.toFixed(1) + '%' : '-') + '</b><span>' + (cc && cc.ci != null ? '± ' + cc.ci : '') + '</span></div>'; }).join('');
          tip.innerHTML = '<div class="h"><i class="lg">' + logos(k) + '</i>' + NAME[k] + '</div>' + all + '<div class="f">' + DIFF[l].label + ' tasks: ' + DIFF[l].n + '. 95% interval, task-level bootstrap.</div>';
          tip.style.display = 'block';
          var tw = tip.offsetWidth, th = tip.offsetHeight;
          tip.style.left = Math.max(8, Math.min(window.innerWidth - tw - 8, e.clientX + 16)) + 'px'; tip.style.top = Math.max(8, e.clientY - th - 12) + 'px';
        });
        b.addEventListener('pointerleave', function () { b.classList.remove('on'); svg.classList.remove('is-hover'); svg.querySelectorAll('.grp').forEach(function (g) { g.classList.remove('on'); }); tip.style.display = 'none'; });
      });
    }
    draw();
    return sec;
  }

  /* ---------- task success bar chart (first section) ---------- */
  // flat, saturated provider colours (OpenAI in black and grey, Google in green, Anthropic in terracotta)
  var BRAND = { tv: '#1b1b1f', audioonly: '#55555e', gptlive: '#1b1b1f', closedcascade: '#c0644b', opencascade: '#6a4fd8',
      geminilive: '#2b9a48', gander: '#1570e6', venus: '#f07a0c', duplexomni: '#d6246e' };
  function successChart() {
    /* each system takes its provider's brand colour; shared providers get shades of one family */
    function mix(h, t, a) { var n = parseInt(h.slice(1), 16), r = [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) { return Math.round(v + (t - v) * a); }); return 'rgb(' + r.join(',') + ')'; }
    function colOf(k) { var c = BRAND[k] || '#7d89a8'; return { col: 'color-mix(in srgb,' + c + ' 52%, #fff)', top: c }; }   // full color at the top, fading toward the base
    var all = SYS.filter(function (k) { return R.main.rows[k] && R.main.rows[k].ptask1 && R.main.rows[k].ptask1.v != null; })
      .sort(function (a, b) { return R.main.rows[b].ptask1.v - R.main.rows[a].ptask1.v; });
    var vmax = 0; all.forEach(function (k) { var c = R.main.rows[k].ptask1; vmax = Math.max(vmax, c.v + (c.ci || 0)); });
    var ymax = Math.max(10, Math.ceil(vmax / 10) * 10 + (vmax % 10 === 0 ? 10 : 0));
    var played = false;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var sec = el('section', { class: 'lbx-sec', id: 'success' });
    sec.appendChild(el('div', { class: 'lbx-sech' }, [el('h2', { html: 'Task success (p<sub>task</sub>@1)' })]));
    ymax = 100;   // settles on the full 0-100 scale; the intro starts zoomed in at 0-50
    var ticks = ''; for (var t = 0; t <= ymax; t += 10) ticks += '<div class="sc-tick' + (t % 20 ? ' odd' : '') + '" style="--t:' + t + '"><span>' + t + '%</span></div>';
    var card = el('div', { class: 'sc-card' });
    card.innerHTML = '<aside class="sc-brand"><img src="img/logo.webp" alt="" width="1182" height="1242"><p>DuplexWorld-<b>Omni</b></p><span>Leaderboard</span></aside>' +
      '<div class="sc-main"><div class="sc-scale" role="group" aria-label="Y-axis scale"><button type="button" data-z="50">0\u201350%</button><button type="button" data-z="100" class="on">0\u2013100%</button></div>' +
      '<div class="sc-scroll"><div class="sc-chart"><div class="sc-grid"><span class="sc-yt">Task success, ' + PT + '@1 (%)</span><div class="sc-ticks">' + ticks + '</div><div class="sc-cols"></div></div><p class="sc-xt">Agent</p></div></div>' +
      '</div><div class="sc-tip" role="tooltip"></div>';
    sec.appendChild(card);
    var colsEl = card.querySelector('.sc-cols'), tip = card.querySelector('.sc-tip'), zoomT = null;
    function setScale(z) { clearTimeout(zoomT); card.classList.toggle('zin', z === 50); card.querySelectorAll('.sc-scale button').forEach(function (b) { var on = +b.getAttribute('data-z') === z; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }); }
    // after the intro the scale alternates every 5 s; hovering pauses it, choosing a scale stops it
    var alt = { on: !reduce, timer: null, hover: false, seen: true };
    function altNext() { clearInterval(alt.timer); if (!alt.on || reduce) return; alt.timer = setInterval(function () { if (!alt.hover && alt.seen) setScale(card.classList.contains('zin') ? 100 : 50); }, 5000); }
    card.addEventListener('pointerenter', function () { alt.hover = true; }); card.addEventListener('pointerleave', function () { alt.hover = false; });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { alt.seen = es[0].isIntersecting; }).observe(card);
    card.querySelectorAll('.sc-scale button').forEach(function (b) { b.addEventListener('click', function () { alt.on = false; clearInterval(alt.timer); setScale(+b.getAttribute('data-z')); }); });
    function esc(s) { return String(s).replace(/"/g, '&quot;'); }
    function hideTip() { tip.style.display = 'none'; colsEl.classList.remove('is-hover'); card.querySelectorAll('.sc-col.on').forEach(function (c) { c.classList.remove('on'); }); }
    function show(col, e) {
      var k = col.getAttribute('data-k'), c = R.main.rows[k].ptask1;
      colsEl.classList.add('is-hover'); card.querySelectorAll('.sc-col.on').forEach(function (x) { x.classList.remove('on'); }); col.classList.add('on');
      var TYPE = { noaudio: 'No-audio baseline', novision: 'No-vision baseline', cascade: 'Cascaded', fullduplex: 'Full-duplex' };
      var grp = GROUPS.filter(function (g) { return g.sys.indexOf(k) >= 0; })[0];
      var RS = SYS.filter(function (x) { return x !== 'tv'; }), rk = 1 + RS.filter(function (x) { return R.main.rows[x].ptask1.v > c.v; }).length;   // ranked without the no-audio baseline
      tip.style.setProperty('--tc', BRAND[k] || '#5b3a9b');
      tip.innerHTML = '<div class="tt"><i class="lg">' + logos(k) + '</i><div><span class="n">' + NAME[k] + '</span><em>' + (grp ? TYPE[grp.key] : '') + '</em></div></div>' +
        '<div class="tv"><b>' + c.v.toFixed(1) + '<small>%</small></b><span class="rk">' + (k === 'tv' ? '<small class="nr">Not ranked</small>' : (rk <= 3 ? '<i class="medal m' + rk + '">' + rk + '</i>' : '#' + rk) + '<small> of ' + RS.length + '</small>') + '</span></div>' +
        '<div class="tm">Task success (' + PT + '@1)</div>';
      tip.style.display = 'block';
      var cr = card.getBoundingClientRect(), br = col.getBoundingClientRect();
      var cx = br.left + br.width / 2 - cr.left, vl = col.querySelector('.sc-val').getBoundingClientRect(), ty = vl.top - cr.top - tip.offsetHeight - 6;
      tip.style.left = Math.max(8, Math.min(cr.width - tip.offsetWidth - 8, cx - tip.offsetWidth / 2)) + 'px';
      tip.style.top = Math.max(6, ty) + 'px';
    }
    function render(animate) {
      var rows = all;
      colsEl.style.gridTemplateColumns = 'repeat(' + Math.max(1, rows.length) + ',1fr)';
      colsEl.classList.toggle('is-anim', !!animate);
      colsEl.innerHTML = rows.map(function (k) {
        var c = R.main.rows[k].ptask1, f = colOf(k), Z = function (v) { return 'calc(' + v + ' / var(--ymax) * 100%)'; };
        var w = false ? '<i class="sc-wh" style="bottom:' + Z(Math.max(0, c.v - c.ci)) + ';height:' + Z(Math.min(ymax, c.v + c.ci) - Math.max(0, c.v - c.ci)) + '"></i>' : '';
        var lab = NAME[k] + ' ' + c.v.toFixed(1) + '%';
        return '<div class="sc-col' + (k === 'tv' ? ' base' : '') + '" tabindex="0" role="img" data-k="' + k + '" aria-label="' + esc(lab + (k === 'tv' ? ', no-audio baseline' : '')) + '">' + (k === 'tv' ? '<em class="sc-btag">No-audio baseline</em>' : '') +
          '<div class="sc-plot"><div class="sc-bar" style="height:' + Z(c.v) + ';--bg0:linear-gradient(180deg,' + f.top + ' 0%,' + f.col + ' 100%);background:var(--bg0);border-color:#17162F;--bc:color-mix(in srgb,' + f.col + ' 72%,#000)"></div>' + w +
          (c.v >= 8 ? '<b class="sc-val in" style="bottom:calc(' + c.v + ' / var(--ymax) * 50% - 10px)">' : '<b class="sc-val" style="bottom:calc(' + c.v + ' / var(--ymax) * 100% + 4px)">') + c.v.toFixed(1) + '</b></div>' +
          '<div class="sc-lab"><i class="lg">' + logos(k) + '</i><span>' + NAME[k] + '</span></div></div>';
      }).join('');
      colsEl.querySelectorAll('.sc-col').forEach(function (col) {
        col.addEventListener('pointermove', function (e) { show(col, e); });
        col.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') show(col, e); });
        col.addEventListener('focus', function () { show(col, null); });
        col.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') hideTip(); });
        col.addEventListener('blur', hideTip);
      });
      if (animate) {
        requestAnimationFrame(function () { requestAnimationFrame(function () {
          colsEl.querySelectorAll('.sc-col').forEach(function (c, i) { c.style.setProperty('--d', (i * 60) + 'ms'); });
          colsEl.classList.add('is-in');
          setTimeout(function () { colsEl.classList.add('is-done'); }, 1400 + all.length * 60);
          zoomT = setTimeout(function () { setScale(100); altNext(); }, 1900 + all.length * 60);
        }); });
      }
    }
    render(false);
    if (!reduce && 'IntersectionObserver' in window) {
      colsEl.innerHTML = ''; var armed = false;
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting && !played) { played = true; io.disconnect(); card.style.transition = 'none'; setScale(50); void card.offsetWidth; card.style.transition = ''; render(true); }
      }, { threshold: 0.25 });
      colsEl.classList.add('is-pre'); io.observe(card);
    }
    return sec;
  }

  /* ---------- the page: the paper's results, one below the other ---------- */
  var COMMON = 'Point estimates with 95% intervals (task-level bootstrap for task outcomes and cues, call-level for the conversation metrics). Bold is best and underline second among the baselines shown; † ran with GPT-6 Astra (medium) as the back-end model; - not measured. Click a column to rank by it.';
  var IC = {
    compare: '<circle cx="7" cy="16" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="17" cy="6" r="2"/><path d="M3 3v18h18" fill="none"/>',
    stages: '<path d="M4 20h4v-6h4V9h4V4h4" fill="none"/>',
    cues: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" fill="none"/><circle cx="12" cy="12" r="2.5"/>',
    conv: '<path d="M4 5h16v10H9l-5 4z" fill="none"/><path d="M8 10h8" fill="none"/>',
    world: '<circle cx="12" cy="12" r="9" fill="none"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" fill="none"/>',
    diff: '<path d="M5 20v-4M10 20v-8M15 20v-12M20 20V4" fill="none"/>',
    model: '<rect x="3" y="3" width="8" height="10" rx="2" fill="none"/><rect x="13" y="3" width="8" height="6" rx="2" fill="none"/><rect x="3" y="15" width="8" height="6" rx="2" fill="none"/><rect x="13" y="11" width="8" height="10" rx="2" fill="none"/>'
  };
  var IDX = [['compare', 'Compare metrics', 'Plot any two metrics against each other', 'compare'], ['table3', 'Stage completion', 'How far each system gets through a task', 'stages'],
    ['table4', 'Cue handling', 'Acting on the right visual and audio cues', 'cues'], ['conversation', 'Conversation', 'Turn-taking, backchannels, latency, naturalness', 'conv'],
    ['table5', 'By world', 'Task success in each of the five worlds', 'world'], ['figure5', 'By difficulty', 'Easy, medium and hard tasks', 'diff'], ['models', 'Per model', 'Every metric for one system at a glance', 'model']];
  var nav = el('nav', { class: 'vz-idx', id: 'contents', 'aria-label': 'Results on this page' }, [el('h2', { class: 'vz-idxh', text: 'On this page' }), el('ol', {}, IDX.map(function (x, i) {
    return el('li', {}, [el('a', { href: '#' + x[0], html: '<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">' + IC[x[3]] + '</svg></span><span class="tx"><b><span class="n">' + (i + 1) + '</span>' + x[1] + '</b><em>' + x[2] + '</em></span><i aria-hidden="true">→</i>' })]); }))]);
  function vsec(id, title, lede, kids) {
    var sec = el('section', { class: 'lbx-sec vz-sec', id: id });
    sec.appendChild(el('div', { class: 'lbx-sech' }, [el('div', { class: 'vz-hrow' }, [el('h2', { html: title }), el('a', { class: 'vz-back', href: '#contents', html: '\u2191 Contents' })])]));
    kids.forEach(function (k) { if (k) sec.appendChild(k); });
    // one line under the plot says what it shows; it sits above the full table
    if (lede) { var cap = el('p', { class: 'vz-axcap', html: lede }), full = sec.querySelector('.vz-full'); if (full) sec.insertBefore(cap, full); else sec.appendChild(cap); }
    return sec;
  }
  function sub(t, p) { return el('div', { class: 'vz-sub' }, [el('h3', { html: t }), el('p', { html: p })]); }
  var V = window.DWO_LBVIZ({ R: R, SYS: SYS, NAME: NAME, BRAND: BRAND, GROUPS: GROUPS, logos: logos, el: el, WSYM: WSYM, LOGOS: LOGOS });
  var succ = successChart(), contact = document.getElementById('contact');
  var scHead = succ.querySelector('.lbx-sech');
  if (contact) (scHead || succ).appendChild(contact);   // the invitation: one line beside the chart's heading
  succ.appendChild(V.insights());   // then the key findings
  host.appendChild(succ);
  host.appendChild(nav);
  var fab = el('a', { class: 'vz-fab', href: '#contents', 'aria-label': 'Back to On this page', html: '<span aria-hidden="true">\u2191</span> On this page' });
  document.body.appendChild(fab);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { var e = es[0]; fab.classList.toggle('on', !e.isIntersecting && e.boundingClientRect.top < 0); }).observe(nav);
  host.appendChild(vsec('compare', 'Compare any two metrics', 'Each point is one system; whiskers are 95% intervals. Dashed lines mark the median system; the green corner is better than the median on both metrics.', [V.pinBar(), V.scatter()]));
  host.appendChild(vsec('table3', 'Stage completion', 'Bars: share of tasks each system clears through stage 1, stage 2 and all three stages (' + PT + '@1).', [
    V.gbars({ brand: true, series: [{ key: 's1', shade: .66, label: 'Stage 1 (S<sub>≥1</sub>)' }, { key: 's2', shade: .38, label: 'Stage 2 (S<sub>≥2</sub>)' }, { key: 'ptask1', shade: 0, label: 'All 3 stages (' + PT + '@1)' }],
      aria: 'Share of tasks clearing each stage, for each system.' }),
    V.fullTable('Full table', tableSection({ id: 'table3', bare: true, tab: 't3', label: 'Main results', ciOff: true, cap: COMMON }))]));
  host.appendChild(vsec('table4', 'Cue handling', 'Bars: share of cues each system handles correctly for the selected cue type; whiskers are 95% intervals.', [
    V.rotbar({ keys: ['visualPositive', 'visualDistractor', 'visualAll', 'audioUser', 'audioNonUser', 'audioAll'], every: 2600,
      groups: [{ label: 'Visual', c: 'var(--seed)', keys: ['visualPositive', 'visualDistractor', 'visualAll'] }, { label: 'Audio', c: 'var(--heard)', keys: ['audioUser', 'audioNonUser', 'audioAll'] }],
      short: { visualPositive: 'Positive', visualDistractor: 'Distractor', visualAll: 'All', audioUser: 'User', audioNonUser: 'Non-user', audioAll: 'All' },
      na: 'Text + Vision hears no audio, and Audio-only sees no frames. ',
      desc: { visualPositive: 'visual cues the agent should act on, and did', visualDistractor: 'visual distractors the agent rightly ignored', visualAll: 'all visual cues handled correctly', audioUser: 'speech from the user the agent handled', audioNonUser: 'speech from other people the agent rightly ignored', audioAll: 'all audio cues handled correctly' } }),
    V.fullTable('Full table', tableSection({ id: 'table4', bare: true, tab: 't4', label: 'Cue handling', cap: COMMON }))]));
  host.appendChild(vsec('conversation', 'Conversational performance', 'Bars: the selected conversation metric for each system; whiskers are 95% intervals.', [
    V.rotbar({ keys: ['tor2', 'sbc', 'latency', 'utmos'], every: 2000, skip: ['tv'],
      desc: { tor2: 'the agent takes the turn within 2 s of the user finishing', sbc: 'user backchannels the agent talks through', latency: 'median time from the user finishing to the agent replying', utmos: 'predicted naturalness of the agent’s speech, 1 to 5' } })]));
  host.appendChild(vsec('table5', 'Performance by world', 'Left: ' + PT + '@1 of each system per world. Right: each system\u2019s rank in every world.', [
    V.worlds(),
    V.fullTable('Full table', tableSection({ id: 'table5', bare: true, tab: 't5', label: 'Per world', noCI: true, cap: COMMON }))]));
  host.appendChild(vsec('figure5', 'Performance by difficulty', 'Bars: ' + PT + '@1 of each system on Easy (' + DIFF.easy.n + '), Medium (' + DIFF.medium.n + ') and Hard (' + DIFF.hard.n + ') tasks.', [
    V.gbars({ brand: true, series: [{ key: 'easy', shade: .66, label: 'Easy' }, { key: 'medium', shade: .38, label: 'Medium' }, { key: 'hard', shade: 0, label: 'Hard' }], aria: 'Task success on easy, medium and hard tasks for each system.' })]));
  host.appendChild(vsec('models', 'Per model', 'Each tile: the chosen system\u2019s score, its rank among the nine systems, and a bar relative to the best.', [V.models()]));
  /* click any system's bar to open its per-model view */
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.sc-col[data-k], .golink[data-k]');
    if (t && window.DWO_GOMODEL) window.DWO_GOMODEL(t.getAttribute('data-k'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var t = e.target.closest && e.target.closest('.sc-col[data-k]');
    if (t && window.DWO_GOMODEL) window.DWO_GOMODEL(t.getAttribute('data-k'));
  });
})();
