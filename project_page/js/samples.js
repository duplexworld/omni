/* DuplexWorld-Omni Samples: one passing call per world, played back on one clock (2026-11-24).
   Data: window.DWO_SAMPLES[world_key], one file per world (data/sample_<world>.js), built by project_page/showcase/
   build_sample_<world>.py from the call's record; schema in project_page/showcase/SAMPLE_SCHEMA.md. Filmstrips:
   window.DWO_SAMPLE_THUMBS (showcase/make_sample_thumbs.py).
   Layout: the video with the transcript beside it; under the video the audio-visual timeline in the
   look of our run viewer (Shades of Purple: yellow for the user, light blue for the agent, a filmstrip of the screen,
   hover shows the screen at that moment); the scorecard at the bottom right. */
(function () {
  'use strict';
  var S = window.DWO_SAMPLES || {}, TH = window.DWO_SAMPLE_THUMBS || {};
  var ORDER = [
    { key: 'smarthome', name: 'Smart home', col: '#FF7A1A' },
    { key: 'pedestrian', name: 'Pedestrian', col: '#E11D48' },
    { key: 'incar', name: 'In-car', col: '#555A60' },
    { key: 'computeruse', name: 'Computer use', col: '#1E40AF' },
    { key: 'minecraft', name: 'Minecraft', col: '#22B14C' }
  ];
  var WSYM = {"computeruse": "<svg class=\"sv-wsym\" aria-hidden=\"true\" viewBox=\"0 0 576 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#1E40AF\" d=\"M64 0C28.7 0 0 28.7 0 64L0 352c0 35.3 28.7 64 64 64l176 0-10.7 32L160 448c-17.7 0-32 14.3-32 32s14.3 32 32 32l256 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-69.3 0L336 416l176 0c35.3 0 64-28.7 64-64l0-288c0-35.3-28.7-64-64-64L64 0zM512 64l0 224L64 288 64 64l448 0z\"/></svg>", "smarthome": "<svg class=\"sv-wsym\" aria-hidden=\"true\" viewBox=\"0 0 576 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#FF7A1A\" d=\"M575.8 255.5c0 18-15 32.1-32 32.1l-32 0 .7 160.2c0 2.7-.2 5.4-.5 8.1l0 16.2c0 22.1-17.9 40-40 40l-16 0c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1L416 512l-24 0c-22.1 0-40-17.9-40-40l0-24 0-64c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32 14.3-32 32l0 64 0 24c0 22.1-17.9 40-40 40l-24 0-31.9 0c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2l-16 0c-22.1 0-40-17.9-40-40l0-112c0-.9 0-1.9 .1-2.8l0-69.7-32 0c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z\"/></svg>", "minecraft": "<svg class=\"sv-wsym\" aria-hidden=\"true\" viewBox=\"-0.5 -0.95 1 1.2\" xmlns=\"http://www.w3.org/2000/svg\"><polygon fill=\"#22B14C\" points=\"0,-0.42 0.46,-0.66 0,-0.9 -0.46,-0.66\"/><polygon fill=\"#8B5A2B\" points=\"-0.46,-0.66 0,-0.42 0,0.2 -0.46,-0.04\"/><polygon fill=\"#684420\" points=\"0.46,-0.66 0,-0.42 0,0.2 0.46,-0.04\"/><polygon fill=\"#1B8E3D\" points=\"-0.46,-0.66 0,-0.42 0,-0.26 -0.46,-0.5\"/><polygon fill=\"#146A2E\" points=\"0.46,-0.66 0,-0.42 0,-0.26 0.46,-0.5\"/></svg>", "pedestrian": "<svg class=\"sv-wsym\" aria-hidden=\"true\" viewBox=\"0 0 320 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#E11D48\" d=\"M160 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM126.5 199.3c-1 .4-1.9 .8-2.9 1.2l-8 3.5c-16.4 7.3-29 21.2-34.7 38.2l-2.6 7.8c-5.6 16.8-23.7 25.8-40.5 20.2s-25.8-23.7-20.2-40.5l2.6-7.8c11.4-34.1 36.6-61.9 69.4-76.5l8-3.5c20.8-9.2 43.3-14 66.1-14c44.6 0 84.8 26.8 101.9 67.9L281 232.7l21.4 10.7c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3L247 287.3c-10.3-5.2-18.4-13.8-22.8-24.5l-9.6-23-19.3 65.5 49.5 54c5.4 5.9 9.2 13 11.2 20.8l23 92.1c4.3 17.1-6.1 34.5-23.3 38.8s-34.5-6.1-38.8-23.3l-22-88.1-70.7-77.1c-14.8-16.1-20.3-38.6-14.7-59.7l16.9-63.5zM68.7 398l25-62.4c2.1 3 4.5 5.8 7 8.6l40.7 44.4-14.5 36.2c-2.4 6-6 11.5-10.6 16.1L54.6 502.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L68.7 398z\"/></svg>", "incar": "<svg class=\"sv-wsym\" aria-hidden=\"true\" viewBox=\"-0.53 -0.88 1.06 1.06\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#555A60\" fill-rule=\"evenodd\" d=\"M0.5,-0.35A0.5,0.5 0 1,0 -0.5,-0.35A0.5,0.5 0 1,0 0.5,-0.35ZM0.36,-0.35A0.36,0.36 0 1,0 -0.36,-0.35A0.36,0.36 0 1,0 0.36,-0.35Z\"/><circle fill=\"#555A60\" cx=\"0\" cy=\"-0.35\" r=\"0.13\"/><polygon fill=\"#555A60\" points=\"-0.4,-0.38 -0.08,-0.42 -0.08,-0.28 -0.4,-0.24\"/><polygon fill=\"#555A60\" points=\"0.4,-0.38 0.08,-0.42 0.08,-0.28 0.4,-0.24\"/><polygon fill=\"#555A60\" points=\"-0.07,-0.3 0.07,-0.3 0.09,0.05 -0.09,0.05\"/></svg>"};
  var CUE = {"vp": "<svg class=\"sv-csym\" aria-hidden=\"true\" viewBox=\"0 0 576 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#0E9C98\" d=\"M288 32c-80.8 0-145.5 36.8-192.6 80.6C48.6 156 17.3 208 2.5 243.7c-3.3 7.9-3.3 16.7 0 24.6C17.3 304 48.6 356 95.4 399.4C142.5 443.2 207.2 480 288 480s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C433.5 68.8 368.8 32 288 32zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64c-7.1 0-13.9-1.2-20.3-3.3c-5.5-1.8-11.9 1.6-11.7 7.4c.3 6.9 1.3 13.8 3.2 20.7c13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3z\"/></svg>", "vd": "<svg class=\"sv-csym\" aria-hidden=\"true\" viewBox=\"0 0 640 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#6EC4C1\" d=\"M38.8 5.1C28.4-3.1 13.3-1.2 5.1 9.2S-1.2 34.7 9.2 42.9l592 464c10.4 8.2 25.5 6.3 33.7-4.1s6.3-25.5-4.1-33.7L525.6 386.7c39.6-40.6 66.4-86.1 79.9-118.4c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C465.5 68.8 400.8 32 320 32c-68.2 0-125 26.3-169.3 60.8L38.8 5.1zM223.1 149.5C248.6 126.2 282.7 112 320 112c79.5 0 144 64.5 144 144c0 24.9-6.3 48.3-17.4 68.7L408 294.5c8.4-19.3 10.6-41.4 4.8-63.3c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3c0 10.2-2.4 19.8-6.6 28.3l-90.3-70.8zM373 389.9c-16.4 6.5-34.3 10.1-53 10.1c-79.5 0-144-64.5-144-144c0-6.9 .5-13.6 1.4-20.2L83.1 161.5C60.3 191.2 44 220.8 34.5 243.7c-3.3 7.9-3.3 16.7 0 24.6c14.9 35.7 46.2 87.7 93 131.1C174.5 443.2 239.2 480 320 480c47.8 0 89.9-12.9 126.2-32.5L373 389.9z\"/></svg>", "au": "<svg class=\"sv-csym\" aria-hidden=\"true\" viewBox=\"0 -40 843 592\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#7B3FC4\" d=\"M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512l388.6 0c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304l-91.4 0z\"/><g transform=\"translate(658.5 246) rotate(90) scale(0.72) translate(-320 -256)\"><path fill=\"#7B3FC4\" d=\"M54.2 202.9C123.2 136.7 216.8 96 320 96s196.8 40.7 265.8 106.9c12.8 12.2 33 11.8 45.2-.9s11.8-33-.9-45.2C549.7 79.5 440.4 32 320 32S90.3 79.5 9.8 156.7C-2.9 169-3.3 189.2 8.9 202s32.5 13.2 45.2 .9zM320 256c56.8 0 108.6 21.1 148.2 56c13.3 11.7 33.5 10.4 45.2-2.8s10.4-33.5-2.8-45.2C459.8 219.2 393 192 320 192s-139.8 27.2-190.5 72c-13.3 11.7-14.5 31.9-2.8 45.2s31.9 14.5 45.2 2.8c39.5-34.9 91.3-56 148.2-56zm64 160a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z\"/></g></svg>", "an": "<svg class=\"sv-csym\" aria-hidden=\"true\" viewBox=\"0 -16 739 544\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(217.5 256) rotate(-90) scale(0.85) translate(-320 -256)\"><path fill=\"#B695DF\" d=\"M54.2 202.9C123.2 136.7 216.8 96 320 96s196.8 40.7 265.8 106.9c12.8 12.2 33 11.8 45.2-.9s11.8-33-.9-45.2C549.7 79.5 440.4 32 320 32S90.3 79.5 9.8 156.7C-2.9 169-3.3 189.2 8.9 202s32.5 13.2 45.2 .9zM320 256c56.8 0 108.6 21.1 148.2 56c13.3 11.7 33.5 10.4 45.2-2.8s10.4-33.5-2.8-45.2C459.8 219.2 393 192 320 192s-139.8 27.2-190.5 72c-13.3 11.7-14.5 31.9-2.8 45.2s31.9 14.5 45.2 2.8c39.5-34.9 91.3-56 148.2-56zm64 160a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z\"/></g><g transform=\"translate(521.5 256) rotate(90) scale(0.85) translate(-320 -256)\"><path fill=\"#B695DF\" d=\"M54.2 202.9C123.2 136.7 216.8 96 320 96s196.8 40.7 265.8 106.9c12.8 12.2 33 11.8 45.2-.9s11.8-33-.9-45.2C549.7 79.5 440.4 32 320 32S90.3 79.5 9.8 156.7C-2.9 169-3.3 189.2 8.9 202s32.5 13.2 45.2 .9zM320 256c56.8 0 108.6 21.1 148.2 56c13.3 11.7 33.5 10.4 45.2-2.8s10.4-33.5-2.8-45.2C459.8 219.2 393 192 320 192s-139.8 27.2-190.5 72c-13.3 11.7-14.5 31.9-2.8 45.2s31.9 14.5 45.2 2.8c39.5-34.9 91.3-56 148.2-56zm64 160a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z\"/></g></svg>"};
  var STAGE_COL = ['#5B3FD9', '#0B8A82', '#B86A00'];   // deep enough to read on white
  var WHO = { user: { label: 'User', col: '#FAD000', cls: 'u' }, agent: { label: 'Agent', col: '#9EFFFF', cls: 'a' }, other: { label: 'Other voices', col: '#E879F9', cls: 's' } };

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
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mmss(t) { t = Math.max(0, t || 0); var m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ':' + (s < 10 ? '0' : '') + s; }
  function mmssd(t) { t = Math.max(0, t || 0); var m = Math.floor(t / 60), s = (t % 60).toFixed(1); return m + ':' + (s < 10 ? '0' : '') + s; }
  function short(o, n) { var s = typeof o === 'string' ? o : JSON.stringify(o); return s && s.length > n ? s.slice(0, n - 1) + '…' : (s || ''); }
  function cueIcon(c) { if (c.channel === 'visual') return c.polarity === 'distractor' ? CUE.vd : CUE.vp; if (c.channel === 'user') return CUE.au; return CUE.an; }
  function cueKind(c) { var ch = { visual: 'Visual', user: 'User speech', nonuser: 'Non-user audio' }[c.channel] || 'Cue'; return ch + (c.polarity === 'distractor' ? ', distractor: ignore it' : ', act on it'); }
  function tick(ok) { return el('span', { class: 'sv-ok ' + (ok ? 'is-yes' : 'is-no'), 'aria-label': ok ? 'passed' : 'failed', text: ok ? '✓' : '✗' }); }

  var host = document.getElementById('sv'), tabs = document.getElementById('sv-tabs');
  var avail = ORDER.filter(function (w) { return S[w.key]; });
  ORDER.forEach(function (w) {
    var on = !!S[w.key];
    var b = el('a', { class: 'sv-tab' + (on ? '' : ' is-off'), href: '#' + w.key, style: '--wc:' + w.col, 'aria-disabled': on ? null : 'true' },
      [el('span', { class: 'sv-tab-ring', html: WSYM[w.key] || '' }), el('span', { class: 'sv-tab-t' }, [el('b', { text: w.name }),
        el('small', { text: on ? (S[w.key].level + ', ' + mmss(S[w.key].duration_s) + ', ' + S[w.key].system) : 'being prepared' })])]);
    if (!on) b.addEventListener('click', function (e) { e.preventDefault(); });
    w.tab = b; tabs.appendChild(b);
  });

  var cur = null, raf = 0, cleanup = [];
  function pick() {
    var k = (location.hash || '').slice(1);
    if (!S[k]) k = avail.length ? avail[0].key : null;
    if (!k || k === cur) return;
    cur = k;
    ORDER.forEach(function (w) { w.tab.classList.toggle('is-on', w.key === k); if (w.key === k) w.tab.setAttribute('aria-current', 'page'); else w.tab.removeAttribute('aria-current'); });
    render(S[k], ORDER.filter(function (w) { return w.key === k; })[0]);
  }
  window.addEventListener('hashchange', pick);

  function render(C, W) {
    cancelAnimationFrame(raf); cleanup.forEach(function (f) { f(); }); cleanup = [];
    host.innerHTML = '';
    var D = C.duration_s || 1, AV = C.av || {}, T = TH[W.key] || null, V = C.video || {};
    host.style.setProperty('--wc', W.col);
    var TR = (C.transcript || []).filter(function (x) { return x.t0 != null; });

    /* ---------- head: only the task, the user, the agent and the voice ---------- */
    var um = C.user_model || '', voice = (/voice ([A-Z][a-z]+)/.exec(um) || [])[1];
    var userName = um.split('(')[0].trim() || 'GPT-6 Luna';
    var agentName = C.system + (/Astra/.test(C.system_detail || '') ? ' + GPT-6 Astra (medium)' : '');
    function chip(k, v) { return el('span', { class: 'sv-chip' }, [el('i', { text: k }), el('b', { text: v })]); }
    host.appendChild(el('div', { class: 'sv-head is-min' }, [
      el('span', { class: 'sv-ring', html: WSYM[W.key] || '' }),
      chip('Task', C.id), chip('User', userName + ' (simulator)'), chip('Agent', agentName),
      chip('User TTS', 'ElevenLabs' + (voice ? ', ' + voice : ''))
    ]));

    /* ---------- player ---------- */
    var main = el('video', { class: 'sv-main', src: V.main, poster: V.poster, playsinline: true, muted: true, preload: 'auto', 'aria-label': (V.main_label || 'Agent view') + ', replay of the call' }); main.muted = true;
    var side = V.side ? el('video', { class: 'sv-side', src: V.side, playsinline: true, muted: true, preload: 'auto', 'aria-label': V.side_label || 'Second view' }) : null;
    if (side) side.muted = true;
    var cap = el('div', { class: 'sv-cap', 'aria-hidden': 'true' }), toasts = el('div', { class: 'sv-toasts', 'aria-hidden': 'true' });
    var big = el('button', { type: 'button', class: 'sv-bigplay', 'aria-label': 'Play the call', html: '<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>' });
    var lbl = el('span', { class: 'sv-vlabel', text: V.main_label || "Agent's view" });
    var screen = el('div', { class: 'sv-screen' }, [main, side ? el('button', { type: 'button', class: 'sv-pip', title: 'Swap views', 'aria-label': 'Swap the two views' }, [side, el('span', { text: V.side_label || '' })]) : null, lbl, cap, toasts, big]);
    var playB = el('button', { type: 'button', class: 'sv-btn', 'aria-label': 'Play' });
    var clock = el('span', { class: 'sv-clock', text: '0:00 / ' + mmss(D) });
    var spd = el('select', { class: 'sv-sel', 'aria-label': 'Playback speed' }, ['1', '1.5', '2', '4'].map(function (r) { return el('option', { value: r, text: r + 'x' }); }));
    var ccB = el('button', { type: 'button', class: 'sv-btn is-text is-on', 'aria-pressed': 'true', text: 'Captions' });
    var snd = !!V.audio;   // the call's recorded audio, when the sample carries it; it starts with the first press of play
    var sndB = el('button', { type: 'button', class: 'sv-btn is-text' + (snd ? ' is-on' : ''), 'aria-pressed': String(snd), text: V.audio ? (snd ? 'Sound on' : 'Sound off') : 'No sound', disabled: V.audio ? null : true });
    var vol = el('input', { type: 'range', class: 'sv-vol', min: '0', max: '1', step: '0.05', value: '0.9', 'aria-label': 'Volume', hidden: V.audio ? null : true });
    var ctrl = el('div', { class: 'sv-ctrl' }, [playB, clock, el('span', { class: 'sv-sp' }), sndB, vol, spd, ccB]);

    /* ---------- transcript beside the video: speech, tool calls, stage requests and cues in time order ---------- */
    var items = [];
    TR.forEach(function (x) { items.push({ t: x.t0, k: 'say', x: x }); });
    (C.tools || []).forEach(function (x) { items.push({ t: x.t || 0, k: 'tool', x: x }); });
    (C.cues || []).forEach(function (x) { items.push({ t: x.t || 0, k: 'cue', x: x }); });
    (C.stages || []).forEach(function (s, i) { if (s.requested_t != null) items.push({ t: s.requested_t - 0.01, k: 'stage', x: s, i: i }); if (s.done_t != null) items.push({ t: s.done_t + 0.01, k: 'done', x: s, i: i }); });
    items.sort(function (a, b) { return a.t - b.t; });
    var rows = [], list = el('ol', { class: 'sv-log' });
    items.forEach(function (it) {
      var row;
      if (it.k === 'say') {
        var w = WHO[it.x.who] || WHO.other;
        row = el('li', { class: 'sv-say is-' + it.x.who, style: '--c:' + w.col }, [el('button', { type: 'button', class: 'sv-t', text: mmss(it.t), 'aria-label': 'Jump to ' + mmss(it.t) }), el('b', { text: w.label }), el('p', { text: it.x.text })]);
      } else if (it.k === 'tool') {
        row = el('li', { class: 'sv-toolrow' }, [el('button', { type: 'button', class: 'sv-t', text: mmss(it.t) }), el('details', { class: 'sv-tool' }, [el('summary', {}, [el('code', { text: it.x.name + '(' + short(it.x.args || {}, 60) + ')' }), it.x.ok === false ? el('span', { class: 'sv-err', text: 'error' }) : null]),
          el('pre', { text: 'args   ' + JSON.stringify(it.x.args || {}, null, 1) + (it.x.result != null ? '\nresult ' + short(it.x.result, 900) : '\nresult (not recorded)') })])]);
      } else if (it.k === 'cue') {
        row = el('li', { class: 'sv-cuerow is-' + (it.x.polarity || 'positive') }, [el('button', { type: 'button', class: 'sv-t', text: mmss(it.t) }), el('div', { class: 'sv-cuebody' }, [el('span', { class: 'sv-ci', html: cueIcon(it.x) }), el('div', {}, [el('b', { text: 'Cue: ' + cueKind(it.x) }), el('p', { text: it.x.text || '' })]), tick(it.x.passed)])]);
      } else {
        row = el('li', { class: 'sv-stagerow', style: '--c:' + STAGE_COL[it.i % 3] }, [el('button', { type: 'button', class: 'sv-t', text: mmss(it.t) }),
          el('div', { class: 'sv-stagebody' }, [el('span', { text: (it.k === 'stage' ? 'Stage ' + it.x.id + ' asked: ' + (it.x.asked_for || it.x.title) : 'Stage ' + it.x.id + ' done: ' + it.x.title) }), it.k === 'done' ? tick(it.x.passed) : null])]);
      }
      row.dataset.t = it.t; rows.push({ t: it.t, el: row });
      list.appendChild(row);
    });
    var trPane = el('div', { class: 'sv-trpane' }, [list]);
    var trCard = el('section', { class: 'sv-card-box sv-trcard', 'aria-label': 'Transcript' }, [el('div', { class: 'sv-boxh' }, [el('b', { text: 'Transcript' }), el('span', { text: 'speech, tool calls, stages and cues, following the video' })]), trPane]);

    /* ---------- scorecard, bottom right ---------- */
    var ev = el('section', { class: 'sv-card-box sv-eval', 'aria-label': 'Evaluation' }, [el('div', { class: 'sv-boxh' }, [el('b', { text: 'Evaluation' }), el('span', { text: 'as the paper scored it; click to jump' })])]);
    var evg = el('div', { class: 'sv-evgrid' });
    (C.stages || []).forEach(function (s, i) {
      evg.appendChild(el('button', { type: 'button', class: 'sv-evc', style: '--c:' + STAGE_COL[i % 3], onclick: function () { if (s.requested_t != null) seek(s.requested_t); } }, [
        el('div', { class: 'sv-evh' }, [el('b', { text: s.id }), el('span', { text: s.title }), tick(s.passed)]),
        el('p', { text: 'Asked ' + (s.requested_t != null ? mmss(s.requested_t) : 'n/a') + ', done ' + (s.done_t != null ? mmss(s.done_t) : 'not reached') + '. ' + (s.how || '') })]));
    });
    (C.cues || []).forEach(function (c) {
      evg.appendChild(el('button', { type: 'button', class: 'sv-evc is-cue is-' + (c.polarity || 'positive'), onclick: function () { if (c.t != null) seek(c.t); } }, [
        el('div', { class: 'sv-evh' }, [el('span', { class: 'sv-ci', html: cueIcon(c) }), el('span', { text: cueKind(c) }), tick(c.passed)]),
        el('p', { text: (c.text || '').replace(/\s+$/, '').replace(/([^.!?])$/, '$1.') + (c.note ? ' Verdict: ' + c.note : '') })]));
    });
    var evWrap = el('div', { class: 'sv-evwrap' }, [evg]); ev.appendChild(evWrap);
    evWrap.appendChild(el('p', { class: 'sv-mute sv-src', text: 'Verdicts are the ones the paper’s numbers use. Run ' + (C.run || '') + '. ' + (V.note || '') + (V.audio ? ' Press play to hear the call: the user, the agent and the room as the agent heard them.' : ' This sample has no recorded audio; speech is shown as captions.') }));

    /* ---------- the audio-visual timeline ---------- */
    var tlw = el('section', { class: 'svtl', 'aria-label': 'Audio-visual activity timeline' });
    var zoom = 1;
    var zl = el('span', { class: 'svtl-zl', text: '1x' });
    tlw.appendChild(el('div', { class: 'svtl-head' }, [el('b', { text: 'Audio-visual activity' }), el('span', { class: 'svtl-hint', text: 'hover to see the screen at that moment, click to jump, ctrl and the wheel to zoom' }),
      el('span', { class: 'svtl-zc' }, [el('button', { type: 'button', text: '−', 'aria-label': 'Zoom out', onclick: function () { setZoom(zoom / 1.6); } }), zl,
        el('button', { type: 'button', text: '+', 'aria-label': 'Zoom in', onclick: function () { setZoom(zoom * 1.6); } }), el('button', { type: 'button', text: 'Fit', onclick: function () { setZoom(1); } })])]));
    var gut = el('div', { class: 'svtl-gut' }), scr = el('div', { class: 'svtl-scr' }), inn = el('div', { class: 'svtl-inn' });
    scr.appendChild(inn);
    tlw.appendChild(el('div', { class: 'svtl-box' }, [gut, scr]));
    var tip = el('div', { class: 'svtl-tip' }); document.body.appendChild(tip); cleanup.push(function () { tip.remove(); });

    var CH = [];
    function chan(name, c, h, grp) { var o = { name: name, c: c, h: h, grp: grp, its: [] }; CH.push(o); return o; }
    var cRul = { name: '', h: 24, rul: true }; CH.push(cRul);
    var cScr = T ? chan('Screen', 'c-ink', 46) : null;
    chan('Audio', '', 16, true);
    var cU = chan('User', 'c-user', 26), cA = chan('Agent', 'c-agent', 26), cR = chan('Room', 'c-added', 22);
    chan('Video', '', 16, true);
    var cF = chan('Frames sent', 'c-lav', 18), cS = chan('On screen', 'c-purple', 22);
    chan('Task', '', 16, true);
    var cSt = chan('Stages', 'c-stage', 24), cC = chan('Cues', 'c-cue', 22), cT = chan('Tools', 'c-tool', 24);

    TR.forEach(function (x) {
      var w = WHO[x.who] || WHO.other, tgt = x.who === 'user' ? cU : x.who === 'agent' ? cA : cR;
      tgt.its.push({ a: x.t0, b: Math.max(x.t0 + 0.3, x.t1 || x.t0 + 1), cls: 'turn ' + (x.who === 'user' ? 'user' : x.who === 'agent' ? 'agent' : 'sound'), label: x.text,
        tip: '<div class="tt"><span class="' + w.cls + '">' + w.label + '</span> ' + mmssd(x.t0) + ' to ' + mmssd(x.t1 || x.t0) + '</div><div class="tx">' + esc(x.text) + '</div>' });
    });
    var U = TR.filter(function (x) { return x.who === 'user'; }), A = TR.filter(function (x) { return x.who === 'agent'; });
    U.forEach(function (u) { A.forEach(function (a) { var s0 = Math.max(u.t0, a.t0), s1 = Math.min(u.t1 || u.t0, a.t1 || a.t0); if (s1 - s0 > 0.15) cU.its.push({ a: s0, b: s1, cls: 'ov', tip: '<div class="tt"><span class="p">Both talking</span> ' + mmssd(s0) + ' to ' + mmssd(s1) + '</div><div class="tx">The user and the agent overlap here: a barge-in or a backchannel.</div>' }); }); });
    (AV.room || []).forEach(function (r) { cR.its.push({ a: r.t0, b: Math.max(r.t0 + 0.6, r.t1 == null ? r.t0 + 1 : r.t1), cls: 'ev sound', label: r.label, tip: '<div class="tt"><span class="s">Room audio</span> ' + mmssd(r.t0) + '</div><div class="tx">' + esc(r.label) + '</div>' }); });
    (AV.frames || []).forEach(function (t) { cF.its.push({ a: t, b: t, cls: 'fr' }); });
    var scrEv = (AV.screen || []).length ? AV.screen : (C.cues || []).filter(function (c) { return c.channel === 'visual'; }).map(function (c) { return { t0: c.t, t1: c.t_end, label: c.text }; });
    scrEv.forEach(function (r) { cS.its.push({ a: r.t0, b: Math.max(r.t0 + 0.8, r.t1 == null ? r.t0 + 3 : r.t1), cls: 'ev popup', label: r.label, tip: '<div class="tt"><span class="pu">On screen</span> ' + mmssd(r.t0) + (r.t1 != null && r.t1 !== r.t0 ? ' to ' + mmssd(r.t1) : '') + '</div><div class="tx">' + esc(r.label) + '</div>' }); });
    (C.stages || []).forEach(function (s, i) {
      var a = s.requested_t != null ? s.requested_t : 0, b = s.done_t != null ? s.done_t : D;
      cSt.its.push({ a: a, b: Math.max(a + 1, b), cls: 'seg s' + (i % 3 + 1), label: s.id + '  ' + s.title + (s.passed ? '  ✓' : '  ✗'),
        tip: '<div class="tt"><span class="l">Stage ' + esc(s.id) + '</span> ' + (s.passed ? '<span class="ok">passed</span>' : '<span class="bad">failed</span>') + '</div><div class="tx">' + esc(s.title) + '</div><div class="ar">asked ' + mmssd(a) + ', done ' + (s.done_t != null ? mmssd(s.done_t) : 'not reached') + (s.how ? '<br>' + esc(s.how) : '') + '</div>' });
    });
    (C.cues || []).forEach(function (c) {
      var a = c.t || 0, b = Math.max(a + 1.2, c.t_end == null ? a + 2 : c.t_end);
      cC.its.push({ a: a, b: b, cls: 'cue ' + (c.polarity === 'distractor' ? 'dis' : 'pos'), icon: cueIcon(c), label: (c.passed ? '✓ ' : '✗ ') + (c.text || ''),
        tip: '<div class="tt"><span class="pu">Cue</span> ' + esc(cueKind(c)) + ' ' + (c.passed ? '<span class="ok">handled</span>' : '<span class="bad">missed</span>') + '</div><div class="tx">' + esc(c.text || '') + '</div>' + (c.want ? '<div class="ar">wanted: ' + esc(c.want) + '</div>' : '') + (c.note ? '<div class="ar">verdict: ' + esc(c.note) + '</div>' : '') });
    });
    (C.tools || []).forEach(function (x) {
      var dur = Math.max(0.8, (x.ms || 0) / 1000);
      cT.its.push({ a: x.t, b: x.t + dur, cls: 'tool' + (x.ok === false ? ' bad' : ''), label: x.name,
        tip: '<div class="tt"><span class="w">Tool call</span> ' + mmssd(x.t) + (x.ms != null ? ', ' + x.ms + ' ms' : '') + '</div><div class="tx"><code>' + esc(x.name) + '</code></div><div class="ar">' + esc(short(x.args || {}, 260)) + '</div>' + (x.result != null ? '<hr><div class="ar">' + esc(short(x.result, 320)) + '</div>' : '') });
    });

    CH.forEach(function (c) {
      if (c.rul) { gut.appendChild(el('div', { class: 'svtl-tag rul', style: 'height:' + c.h + 'px' })); return; }
      gut.appendChild(el('div', { class: 'svtl-tag ' + (c.grp ? 'grp' : c.c), style: 'height:' + c.h + 'px' }, [c.grp ? null : el('i'), el('span', { text: c.name })]));
    });

    var ph = el('div', { class: 'svtl-ph' }, [el('b')]), hvl = el('div', { class: 'svtl-hvl' }), hvt = el('div', { class: 'svtl-hvt' });
    function stepFor(P) { return [5, 10, 15, 30, 60, 120].filter(function (s) { return s * P >= 64; })[0] || 300; }
    function pps() { return (scr.clientWidth || 800) / D * zoom; }
    function build() {
      inn.innerHTML = '';
      var P = pps(), Wd = Math.max(scr.clientWidth, D * P), step = stepFor(P), y = 0;
      inn.style.width = Wd + 'px';
      CH.forEach(function (c) {
        var row = el('div', { class: c.rul ? 'svtl-ruler' : 'svtl-ch' + (c.grp ? ' k-group' : ''), style: 'height:' + c.h + 'px' });
        if (c.rul) {
          for (var t = 0; t <= D; t += step) { row.appendChild(el('b', { style: 'left:' + (t * P) + 'px', text: mmss(t) })); for (var k = 1; k < 5; k++) row.appendChild(el('i', { style: 'left:' + ((t + k * step / 5) * P) + 'px' })); }
        } else if (c === cScr && T) {
          var slot = Math.max(1, T.every * P), sh = c.h - 6, sw = sh * T.w / T.h, every = Math.max(1, Math.ceil(sw / slot)), sc = sh / T.h;
          for (var i = 0; i < T.n; i += every) {
            var cx = i % T.cols, cy = Math.floor(i / T.cols);
            row.appendChild(el('i', { class: 'thumb', style: 'left:' + (i * T.every * P) + 'px;width:' + sw.toFixed(1) + 'px;height:' + sh + 'px;background-image:url(' + T.src + ');background-size:' + (T.cols * T.w * sc).toFixed(1) + 'px auto;background-position:' + (-cx * T.w * sc).toFixed(1) + 'px ' + (-cy * T.h * sc).toFixed(1) + 'px' }));
          }
        } else {
          c.its.forEach(function (it) {
            var x = it.a * P, w = Math.max(it.cls === 'fr' ? 1 : 3, (it.b - it.a) * P);
            var n = el('div', { class: 'it ' + it.cls + (w > 34 && it.label ? ' in' : ''), style: 'left:' + x.toFixed(1) + 'px;width:' + w.toFixed(1) + 'px' },
              [it.icon && w > 14 ? el('span', { class: 'ico', html: it.icon }) : null, w > 34 && it.label ? el('span', { class: 'lb', text: it.label }) : null]);
            it.node = n; row.appendChild(n);
          });
        }
        c.y = y; y += c.h;
        inn.appendChild(row);
      });
      var grid = el('div', { class: 'svtl-grid' });
      for (var g = 0; g <= D; g += step) grid.appendChild(el('i', { style: 'left:' + (g * P) + 'px' }));
      inn.appendChild(grid); inn.appendChild(hvl); inn.appendChild(hvt); inn.appendChild(ph);
      inn.style.height = y + 'px';
      draw(true);
    }
    function setZoom(z) {
      var old = pps(), ct = (scr.scrollLeft + scr.clientWidth / 2) / old;
      zoom = Math.max(1, Math.min(24, z)); zl.textContent = (Math.round(zoom * 10) / 10) + 'x'; build();
      scr.scrollLeft = ct * pps() - scr.clientWidth / 2;
    }
    function tAtX(clientX) { var r = inn.getBoundingClientRect(); return Math.max(0, Math.min(D, (clientX - r.left) / pps())); }
    function chAtY(clientY) { var r = inn.getBoundingClientRect(), y = clientY - r.top; for (var i = 0; i < CH.length; i++) if (y >= CH[i].y && y < CH[i].y + CH[i].h) return CH[i]; return null; }
    function thumbHtml(t) {
      if (!T) return '';
      var i = Math.max(0, Math.min(T.n - 1, Math.round(t / T.every))), cx = i % T.cols, cy = Math.floor(i / T.cols), w = 368, sc = w / T.w;
      return '<div class="th" style="width:' + w + 'px;height:' + (T.h * sc).toFixed(0) + 'px;background-image:url(' + T.src + ');background-size:' + (T.cols * T.w * sc).toFixed(1) + 'px auto;background-position:' + (-cx * T.w * sc).toFixed(1) + 'px ' + (-cy * T.h * sc).toFixed(1) + 'px"></div>';
    }
    var lastHit = null;
    function hover(e) {
      var t = tAtX(e.clientX), c = chAtY(e.clientY), P = pps();
      hvl.style.display = hvt.style.display = 'block'; hvl.style.left = (t * P) + 'px'; hvt.style.left = (t * P + 4) + 'px'; hvt.textContent = mmssd(t);
      var hit = null;
      if (c && c.its) c.its.forEach(function (it) { if (it.tip && t >= it.a - 4 / P && t <= it.b + 4 / P) hit = it; });
      if (lastHit !== hit) { if (lastHit && lastHit.node) lastHit.node.classList.remove('hl'); if (hit && hit.node) hit.node.classList.add('hl'); lastHit = hit; }
      var now = TR.filter(function (x) { return x.t0 <= t && t <= (x.t1 || x.t0) + 0.3; });
      var h = '<div class="h"><span>' + (hit ? esc(c.name || '') : 'At this moment') + '</span><span>' + mmssd(t) + '</span></div>' + thumbHtml(t);
      if (hit) h += hit.tip; else if (now.length) h += now.map(function (x) { var w = WHO[x.who] || WHO.other; return '<div class="tt"><span class="' + w.cls + '">' + w.label + '</span></div><div class="tx">' + esc(short(x.text, 200)) + '</div>'; }).join('<hr>');
      else h += '<div class="ar">No one is speaking.</div>';
      tip.innerHTML = h; tip.style.display = 'block';
      var tw = tip.offsetWidth, th = tip.offsetHeight;
      tip.style.left = Math.max(8, Math.min(window.innerWidth - tw - 8, e.clientX + 14)) + 'px';
      tip.style.top = (e.clientY - th - 14 < 8 ? e.clientY + 18 : e.clientY - th - 14) + 'px';
    }
    function unhover() { hvl.style.display = hvt.style.display = 'none'; tip.style.display = 'none'; if (lastHit && lastHit.node) lastHit.node.classList.remove('hl'); lastHit = null; }
    var dragging = false;
    inn.addEventListener('pointerdown', function (e) { dragging = true; inn.setPointerCapture(e.pointerId); seek(tAtX(e.clientX)); });
    inn.addEventListener('pointermove', function (e) { hover(e); if (dragging) seek(tAtX(e.clientX)); });
    inn.addEventListener('pointerup', function () { dragging = false; });
    inn.addEventListener('pointerleave', unhover);
    scr.addEventListener('wheel', function (e) { if (e.ctrlKey || e.metaKey) { e.preventDefault(); setZoom(zoom * (e.deltaY < 0 ? 1.25 : 0.8)); } }, { passive: false });
    tlw.appendChild(el('div', { class: 'svtl-lg' }, [
      el('span', { class: 'c-user' }, [el('i'), 'User speaking']), el('span', { class: 'c-agent' }, [el('i'), 'Agent speaking']), el('span', { class: 'c-ov' }, [el('i'), 'Both at once']),
      el('span', { class: 'c-added' }, [el('i'), 'Room audio']), el('span', { class: 'c-lav' }, [el('i'), 'Frame sent to the agent']), el('span', { class: 'c-purple' }, [el('i'), 'Shown on screen']),
      el('span', { class: 'c-cue' }, [el('i'), 'Cue (dashed: ignore it)']), el('span', { class: 'c-tool' }, [el('i'), 'Tool call'])]));

    /* ---------- assemble: video | transcript, then timeline | evaluation ---------- */
    host.appendChild(el('div', { class: 'sv-grid2' }, [el('div', { class: 'sv-player' }, [screen, ctrl]), trCard, tlw, ev]));

    /* ---------- one clock ---------- */
    var cc = true, userScroll = -1e9;
    function seek(t) { t = Math.max(0, Math.min(D - 0.05, t)); try { main.currentTime = t; } catch (e) {} if (side) try { side.currentTime = t; } catch (e) {} draw(true); }
    host.querySelectorAll('.sv-t').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); var li = b.closest('li'); if (li) seek(+li.dataset.t); }); });
    function setPlay(on) {
      if (on) { main.muted = !snd; main.volume = +vol.value; var p = main.play(); if (p && p.catch) p.catch(function () {}); if (side) { var q = side.play(); if (q && q.catch) q.catch(function () {}); } }
      else { main.pause(); if (side) side.pause(); }
    }
    playB.addEventListener('click', function () { setPlay(main.paused); });
    big.addEventListener('click', function () { setPlay(true); });
    main.addEventListener('click', function () { setPlay(main.paused); });
    main.addEventListener('play', function () { screen.classList.add('is-playing'); });
    main.addEventListener('pause', function () { screen.classList.remove('is-playing'); });
    spd.addEventListener('change', function () { main.playbackRate = +spd.value; if (side) side.playbackRate = +spd.value; });
    sndB.addEventListener('click', function () { if (!V.audio) return; snd = !snd; main.muted = !snd; sndB.textContent = snd ? 'Sound on' : 'Sound off'; sndB.classList.toggle('is-on', snd); sndB.setAttribute('aria-pressed', String(snd)); });
    vol.addEventListener('input', function () { main.volume = +vol.value; if (+vol.value > 0 && !snd) sndB.click(); });
    ccB.addEventListener('click', function () { cc = !cc; ccB.classList.toggle('is-on', cc); ccB.setAttribute('aria-pressed', String(cc)); cap.hidden = !cc; });
    if (side) host.querySelector('.sv-pip').addEventListener('click', function () { screen.classList.toggle('is-swapped'); lbl.textContent = screen.classList.contains('is-swapped') ? (V.side_label || '') : (V.main_label || ''); });
    trPane.addEventListener('wheel', function () { userScroll = performance.now(); }, { passive: true });
    trPane.addEventListener('touchmove', function () { userScroll = performance.now(); }, { passive: true });
    var onKey = function (e) { if (e.target && /INPUT|SELECT|TEXTAREA|BUTTON|SUMMARY/.test(e.target.tagName)) return; if (e.key === ' ') { e.preventDefault(); setPlay(main.paused); } if (e.key === 'ArrowRight') seek(main.currentTime + 5); if (e.key === 'ArrowLeft') seek(main.currentTime - 5); };
    document.addEventListener('keydown', onKey); cleanup.push(function () { document.removeEventListener('keydown', onKey); });
    var rt = 0, onResize = function () { clearTimeout(rt); rt = setTimeout(build, 120); }; window.addEventListener('resize', onResize); cleanup.push(function () { window.removeEventListener('resize', onResize); });

    var lastActive = null;
    function draw(force) {
      var t = main.currentTime || 0, P = pps();
      clock.textContent = mmss(t) + ' / ' + mmss(D);
      ph.style.left = (t * P) + 'px'; ph.firstChild.textContent = mmss(t);
      if (!main.paused && !dragging) { var x = t * P; if (x < scr.scrollLeft + 40 || x > scr.scrollLeft + scr.clientWidth - 60) scr.scrollLeft = x - scr.clientWidth * 0.3; }
      playB.innerHTML = main.paused ? '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
      playB.setAttribute('aria-label', main.paused ? 'Play' : 'Pause');
      if (side && !side.seeking && Math.abs(side.currentTime - t) > 0.3) try { side.currentTime = t; } catch (e) {}
      CH.forEach(function (ch) { (ch.its || []).forEach(function (it) { if (it.node && it.cls !== 'fr') it.node.classList.toggle('live', t >= it.a && t <= it.b); }); });
      var now = TR.filter(function (x) { return x.t0 <= t && t <= (x.t1 || x.t0) + 0.8; }).slice(-2);
      var key = now.map(function (x) { return x.t0; }).join(',');
      if (cap.__k !== key) { cap.__k = key; cap.innerHTML = ''; now.forEach(function (x) { var w = WHO[x.who] || WHO.other; cap.appendChild(el('p', { style: '--c:' + w.col }, [el('b', { text: w.label + ' ' }), short(x.text, 220)])); }); }
      var tn = (C.tools || []).filter(function (x) { return x.t <= t && t < x.t + 4; }), tk = tn.map(function (x) { return x.t; }).join(',');
      if (toasts.__k !== tk) { toasts.__k = tk; toasts.innerHTML = ''; tn.slice(-3).forEach(function (x) { toasts.appendChild(el('div', { class: 'sv-toast' }, [el('span', { text: 'Tool call' }), el('code', { text: x.name + '(' + short(x.args || {}, 60) + ')' })])); }); }
      var act = null; rows.forEach(function (r) { if (r.t <= t + 0.05) act = r; });
      if (act !== lastActive || force) {
        if (lastActive) lastActive.el.classList.remove('is-now');
        if (act) { act.el.classList.add('is-now'); if (performance.now() - userScroll > 4000) { var top = act.el.offsetTop - trPane.clientHeight * 0.35; trPane.scrollTo({ top: Math.max(0, top), behavior: force ? 'auto' : 'smooth' }); } }
        lastActive = act;
        rows.forEach(function (r) { r.el.classList.toggle('is-past', r.t <= t + 0.05); });
      }
    }
    function loop() { if (!main.paused) draw(); raf = requestAnimationFrame(loop); }
    main.addEventListener('timeupdate', function () { draw(); }); main.addEventListener('seeked', function () { draw(true); });
    requestAnimationFrame(function () { build(); raf = requestAnimationFrame(loop); });
  }
  pick();
})();
