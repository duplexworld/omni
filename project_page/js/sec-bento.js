/* DuplexWorld-Omni Overview as a bento grid, in the DuplexWorld site's style.
   Numbers come from DWO_RESULTS and DWO_CONTENT, so the cards cannot drift from the leaderboard. */
(function () {
  'use strict';
  var R = window.DWO_RESULTS, C = window.DWO_CONTENT || {}, D = window.DWO;
  var host = document.getElementById('bento'); if (!host || !R || !R.main) return;
  var WSYM = {"computeruse": "<svg class=\"bt-sym\" aria-hidden=\"true\" viewBox=\"0 0 576 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#1E40AF\" d=\"M64 0C28.7 0 0 28.7 0 64L0 352c0 35.3 28.7 64 64 64l176 0-10.7 32L160 448c-17.7 0-32 14.3-32 32s14.3 32 32 32l256 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-69.3 0L336 416l176 0c35.3 0 64-28.7 64-64l0-288c0-35.3-28.7-64-64-64L64 0zM512 64l0 224L64 288 64 64l448 0z\"/></svg>", "smarthome": "<svg class=\"bt-sym\" aria-hidden=\"true\" viewBox=\"0 0 576 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#FF7A1A\" d=\"M575.8 255.5c0 18-15 32.1-32 32.1l-32 0 .7 160.2c0 2.7-.2 5.4-.5 8.1l0 16.2c0 22.1-17.9 40-40 40l-16 0c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1L416 512l-24 0c-22.1 0-40-17.9-40-40l0-24 0-64c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32 14.3-32 32l0 64 0 24c0 22.1-17.9 40-40 40l-24 0-31.9 0c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2l-16 0c-22.1 0-40-17.9-40-40l0-112c0-.9 0-1.9 .1-2.8l0-69.7-32 0c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z\"/></svg>", "minecraft": "<svg class=\"bt-sym\" aria-hidden=\"true\" viewBox=\"-0.5 -0.95 1 1.2\" xmlns=\"http://www.w3.org/2000/svg\"><polygon fill=\"#22B14C\" points=\"0,-0.42 0.46,-0.66 0,-0.9 -0.46,-0.66\"/><polygon fill=\"#8B5A2B\" points=\"-0.46,-0.66 0,-0.42 0,0.2 -0.46,-0.04\"/><polygon fill=\"#684420\" points=\"0.46,-0.66 0,-0.42 0,0.2 0.46,-0.04\"/><polygon fill=\"#1B8E3D\" points=\"-0.46,-0.66 0,-0.42 0,-0.26 -0.46,-0.5\"/><polygon fill=\"#146A2E\" points=\"0.46,-0.66 0,-0.42 0,-0.26 0.46,-0.5\"/></svg>", "pedestrian": "<svg class=\"bt-sym\" aria-hidden=\"true\" viewBox=\"0 0 320 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#E11D48\" d=\"M160 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM126.5 199.3c-1 .4-1.9 .8-2.9 1.2l-8 3.5c-16.4 7.3-29 21.2-34.7 38.2l-2.6 7.8c-5.6 16.8-23.7 25.8-40.5 20.2s-25.8-23.7-20.2-40.5l2.6-7.8c11.4-34.1 36.6-61.9 69.4-76.5l8-3.5c20.8-9.2 43.3-14 66.1-14c44.6 0 84.8 26.8 101.9 67.9L281 232.7l21.4 10.7c15.8 7.9 22.2 27.1 14.3 42.9s-27.1 22.2-42.9 14.3L247 287.3c-10.3-5.2-18.4-13.8-22.8-24.5l-9.6-23-19.3 65.5 49.5 54c5.4 5.9 9.2 13 11.2 20.8l23 92.1c4.3 17.1-6.1 34.5-23.3 38.8s-34.5-6.1-38.8-23.3l-22-88.1-70.7-77.1c-14.8-16.1-20.3-38.6-14.7-59.7l16.9-63.5zM68.7 398l25-62.4c2.1 3 4.5 5.8 7 8.6l40.7 44.4-14.5 36.2c-2.4 6-6 11.5-10.6 16.1L54.6 502.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L68.7 398z\"/></svg>", "incar": "<svg class=\"bt-sym\" aria-hidden=\"true\" viewBox=\"-0.53 -0.88 1.06 1.06\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#555A60\" fill-rule=\"evenodd\" d=\"M0.5,-0.35A0.5,0.5 0 1,0 -0.5,-0.35A0.5,0.5 0 1,0 0.5,-0.35ZM0.36,-0.35A0.36,0.36 0 1,0 -0.36,-0.35A0.36,0.36 0 1,0 0.36,-0.35Z\"/><circle fill=\"#555A60\" cx=\"0\" cy=\"-0.35\" r=\"0.13\"/><polygon fill=\"#555A60\" points=\"-0.4,-0.38 -0.08,-0.42 -0.08,-0.28 -0.4,-0.24\"/><polygon fill=\"#555A60\" points=\"0.4,-0.38 0.08,-0.42 0.08,-0.28 0.4,-0.24\"/><polygon fill=\"#555A60\" points=\"-0.07,-0.3 0.07,-0.3 0.09,0.05 -0.09,0.05\"/></svg>"};
  var CUE = {"vp": "<svg class=\"bt-csym\" aria-hidden=\"true\" viewBox=\"0 0 576 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#0E9C98\" d=\"M288 32c-80.8 0-145.5 36.8-192.6 80.6C48.6 156 17.3 208 2.5 243.7c-3.3 7.9-3.3 16.7 0 24.6C17.3 304 48.6 356 95.4 399.4C142.5 443.2 207.2 480 288 480s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C433.5 68.8 368.8 32 288 32zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64c-7.1 0-13.9-1.2-20.3-3.3c-5.5-1.8-11.9 1.6-11.7 7.4c.3 6.9 1.3 13.8 3.2 20.7c13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3z\"/></svg>", "vd": "<svg class=\"bt-csym\" aria-hidden=\"true\" viewBox=\"0 0 640 512\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#6EC4C1\" d=\"M38.8 5.1C28.4-3.1 13.3-1.2 5.1 9.2S-1.2 34.7 9.2 42.9l592 464c10.4 8.2 25.5 6.3 33.7-4.1s6.3-25.5-4.1-33.7L525.6 386.7c39.6-40.6 66.4-86.1 79.9-118.4c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C465.5 68.8 400.8 32 320 32c-68.2 0-125 26.3-169.3 60.8L38.8 5.1zM223.1 149.5C248.6 126.2 282.7 112 320 112c79.5 0 144 64.5 144 144c0 24.9-6.3 48.3-17.4 68.7L408 294.5c8.4-19.3 10.6-41.4 4.8-63.3c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3c0 10.2-2.4 19.8-6.6 28.3l-90.3-70.8zM373 389.9c-16.4 6.5-34.3 10.1-53 10.1c-79.5 0-144-64.5-144-144c0-6.9 .5-13.6 1.4-20.2L83.1 161.5C60.3 191.2 44 220.8 34.5 243.7c-3.3 7.9-3.3 16.7 0 24.6c14.9 35.7 46.2 87.7 93 131.1C174.5 443.2 239.2 480 320 480c47.8 0 89.9-12.9 126.2-32.5L373 389.9z\"/></svg>", "au": "<svg class=\"bt-csym\" aria-hidden=\"true\" viewBox=\"0 -40 843 592\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#7B3FC4\" d=\"M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512l388.6 0c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304l-91.4 0z\"/><g transform=\"translate(658.5 246) rotate(90) scale(0.72) translate(-320 -256)\"><path fill=\"#7B3FC4\" d=\"M54.2 202.9C123.2 136.7 216.8 96 320 96s196.8 40.7 265.8 106.9c12.8 12.2 33 11.8 45.2-.9s11.8-33-.9-45.2C549.7 79.5 440.4 32 320 32S90.3 79.5 9.8 156.7C-2.9 169-3.3 189.2 8.9 202s32.5 13.2 45.2 .9zM320 256c56.8 0 108.6 21.1 148.2 56c13.3 11.7 33.5 10.4 45.2-2.8s10.4-33.5-2.8-45.2C459.8 219.2 393 192 320 192s-139.8 27.2-190.5 72c-13.3 11.7-14.5 31.9-2.8 45.2s31.9 14.5 45.2 2.8c39.5-34.9 91.3-56 148.2-56zm64 160a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z\"/></g></svg>", "an": "<svg class=\"bt-csym\" aria-hidden=\"true\" viewBox=\"0 -16 739 544\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(217.5 256) rotate(-90) scale(0.85) translate(-320 -256)\"><path fill=\"#B695DF\" d=\"M54.2 202.9C123.2 136.7 216.8 96 320 96s196.8 40.7 265.8 106.9c12.8 12.2 33 11.8 45.2-.9s11.8-33-.9-45.2C549.7 79.5 440.4 32 320 32S90.3 79.5 9.8 156.7C-2.9 169-3.3 189.2 8.9 202s32.5 13.2 45.2 .9zM320 256c56.8 0 108.6 21.1 148.2 56c13.3 11.7 33.5 10.4 45.2-2.8s10.4-33.5-2.8-45.2C459.8 219.2 393 192 320 192s-139.8 27.2-190.5 72c-13.3 11.7-14.5 31.9-2.8 45.2s31.9 14.5 45.2 2.8c39.5-34.9 91.3-56 148.2-56zm64 160a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z\"/></g><g transform=\"translate(521.5 256) rotate(90) scale(0.85) translate(-320 -256)\"><path fill=\"#B695DF\" d=\"M54.2 202.9C123.2 136.7 216.8 96 320 96s196.8 40.7 265.8 106.9c12.8 12.2 33 11.8 45.2-.9s11.8-33-.9-45.2C549.7 79.5 440.4 32 320 32S90.3 79.5 9.8 156.7C-2.9 169-3.3 189.2 8.9 202s32.5 13.2 45.2 .9zM320 256c56.8 0 108.6 21.1 148.2 56c13.3 11.7 33.5 10.4 45.2-2.8s10.4-33.5-2.8-45.2C459.8 219.2 393 192 320 192s-139.8 27.2-190.5 72c-13.3 11.7-14.5 31.9-2.8 45.2s31.9 14.5 45.2 2.8c39.5-34.9 91.3-56 148.2-56zm64 160a64 64 0 1 0 -128 0 64 64 0 1 0 128 0z\"/></g></svg>"};
  var WCOL = { computeruse: '#1E40AF', smarthome: '#FF7A1A', minecraft: '#22B14C', pedestrian: '#E11D48', incar: '#555A60' };
  var LOGOS = { tv: ['openai'], audioonly: ['openai'], closedcascade: ['elevenlabs', 'anthropic'], opencascade: ['qwen', 'fishaudio'],
    geminilive: ['gemini'], gptlive: ['openai'], gander: ['tencenthunyuan'], venus: ['inclusionai'], duplexomni: ['duplexomni'] };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sysColor(key) { var s = D && D.sys && D.sys(key === 'tv' ? 'textvision' : key); return (s && s.color) || '#6b6880'; }
  function logos(key) { return '<span class="bt-lg">' + (LOGOS[key] || []).map(function (f) { return '<img src="img/logos/' + f + '.webp" alt="" onerror="this.remove()">'; }).join('') + '</span>'; }
  var SYS = R.meta.systems;
  function get(tab, key, m) { var r = R[tab].rows[key]; return r && r[m] ? r[m] : null; }
  function bars(tab, m, opts) {
    opts = opts || {};
    var rows = SYS.filter(function (s) { return get(tab, s.key, m) && (!opts.speechOnly || s.key !== 'tv'); })
      .map(function (s) { return { s: s, x: get(tab, s.key, m) }; })
      .sort(function (a, b) { return opts.low ? a.x.v - b.x.v : b.x.v - a.x.v; }).slice(0, opts.n || 5);
    var max = opts.max || Math.ceil(Math.max.apply(null, rows.map(function (r) { return r.x.v + (r.x.ci || 0); })) / 10) * 10;
    return '<ol class="bt-bars">' + rows.map(function (r) {
      var c = sysColor(r.s.key), w = Math.max(1, r.x.v / max * 100), lo = Math.max(0, (r.x.v - (r.x.ci || 0)) / max * 100), hi = Math.min(100, (r.x.v + (r.x.ci || 0)) / max * 100);
      return '<li><div class="bt-bl">' + logos(r.s.key) + '<span class="bt-bn">' + esc(r.s.label) + '</span><span class="bt-bv">' + r.x.v.toFixed(opts.dp == null ? 1 : opts.dp) +
        (r.x.ci ? '<small>±' + r.x.ci.toFixed(opts.dp == null ? 1 : opts.dp) + '</small>' : '') + '</span></div>' +
        '<div class="bt-track"><i style="width:' + w.toFixed(1) + '%;background:' + c + '"></i>' + (r.x.ci ? '<b style="left:' + lo.toFixed(1) + '%;width:' + (hi - lo).toFixed(1) + '%"></b>' : '') + '</div></li>';
    }).join('') + '</ol>';
  }
  function best(tab, m, speechOnly, low) {
    var r = SYS.filter(function (s) { return get(tab, s.key, m) && (!speechOnly || s.key !== 'tv'); })
      .sort(function (a, b) { var x = get(tab, a.key, m).v, y = get(tab, b.key, m).v; return low ? x - y : y - x; })[0];
    return r ? { s: r, v: get(tab, r.key, m).v } : null;
  }
  function bestAV(tab, m, low) {   // the audio-visual speech systems only: no Text + Vision, no Audio-only reference
    var r = SYS.filter(function (s) { return get(tab, s.key, m) && s.key !== 'tv' && s.key !== 'audioonly'; })
      .sort(function (a, b) { var x = get(tab, a.key, m).v, y = get(tab, b.key, m).v; return low ? x - y : y - x; })[0];
    return r ? { s: r, v: get(tab, r.key, m).v } : null;
  }
  function head(label, big, who) {
    return '<h2 class="bt-k">' + label + '</h2>' + (big ? '<p class="bt-big">' + big + (who ? ' <span class="bt-who">' + logos(who.key) + esc(who.label) + '</span>' : '') + '</p>' : '');
  }
  var T = R.meta.tasks, worlds = R.meta.worlds, total = R.meta.totalTasks;
  // donut of tasks per world
  var a0 = -Math.PI / 2, arcs = '';
  worlds.forEach(function (w) {
    var a1 = a0 + 2 * Math.PI * w.n / total, r = 40, R2 = 26, big = (a1 - a0) > Math.PI ? 1 : 0;
    function p(a, rr) { return (50 + rr * Math.cos(a)).toFixed(2) + ' ' + (50 + rr * Math.sin(a)).toFixed(2); }
    arcs += '<path fill="' + WCOL[w.key] + '" d="M' + p(a0, r) + ' A' + r + ' ' + r + ' 0 ' + big + ' 1 ' + p(a1, r) + ' L' + p(a1, R2) + ' A' + R2 + ' ' + R2 + ' 0 ' + big + ' 0 ' + p(a0, R2) + 'Z"/>';
    a0 = a1;
  });
  var pt = bestAV('main', 'ptask1'), vp = bestAV('cues', 'visualPositive'), tor = bestAV('main', 'tor2'), ut = bestAV('main', 'utmos'), lat = bestAV('main', 'latency', true);
  var tv = get('main', 'tv', 'ptask1');
  var ENV = [['computer use,', 'computeruse'], ['smart homes,', 'smarthome'], ['Minecraft,', 'minecraft'], ['pedestrian navigation and', 'pedestrian'], ['in-car assistance.', 'incar']];
  var abstract = (C.abstract || []).map(function (t) {
    var h = esc(t).replace('τ²', 'τ<sup>2</sup>').replace('360 three-stage tasks', '<b>360 three-stage tasks</b>');
    ENV.forEach(function (e) { h = h.replace(e[0], '<span class="bt-asym">' + WSYM[e[1]] + '</span>' + e[0]); });   // the world symbols beside the five environments
    return '<p>' + h + '</p>'; }).join('');
  host.innerHTML =
    '<div class="bt-grid is-rows"><div class="bt-row r1">' +
    '<section class="bt-card bt-corpus">' + head('The benchmark') +
      '<div class="bt-stats"><div><b>' + total + '</b><span>three-stage tasks</span></div><div><b>5</b><span>live worlds</span></div><div><b>9</b><span>systems</span></div><div><b>1,133 h</b><span>of live audio-visual calls</span></div></div>' +
      '<div class="bt-donut"><svg viewBox="0 0 100 100" role="img" aria-label="Tasks per world">' + arcs + '<text x="50" y="50" class="bt-dn">' + total + '</text><text x="50" y="62" class="bt-ds">tasks</text></svg>' +
      '<ul class="bt-leg">' + worlds.map(function (w) { return '<li><i style="background:' + WCOL[w.key] + '"></i>' + esc(w.label) + '<span>' + w.n + '</span></li>'; }).join('') + '</ul></div></section>' +
    '<section class="bt-card">' + head('<i class="mi">p</i><sub>task</sub>@1', pt.v.toFixed(1) + '%', pt.s) + bars('main', 'ptask1', { n: 4, speechOnly: true }) +
      '<p class="bt-note">Share of runs that clear all 3 stages. Text + Vision, with no audio, reaches ' + tv.v.toFixed(1) + '%. <a href="leaderboard.html">All nine systems</a></p></section>' +
    '<section class="bt-card bt-worlds">' + head('Five worlds') + '<ul class="bt-wl">' + worlds.map(function (w) {
      var top = SYS.filter(function (s) { return s.key !== 'tv' && R.perWorld.rows[s.key] && R.perWorld.rows[s.key][w.key]; })
        .sort(function (a, b) { return R.perWorld.rows[b.key][w.key].v - R.perWorld.rows[a.key][w.key].v; })[0];
      return '<li><span class="bt-ring" style="border-color:' + WCOL[w.key] + '">' + (WSYM[w.key] || '') + '</span><div><b>' + esc(w.label) + '</b><span>' + w.n + ' tasks' + (top ? ', best ' + R.perWorld.rows[top.key][w.key].v.toFixed(1) + '% (' + esc(top.label) + ')' : '') + '</span></div></li>'; }).join('') + '</ul></section>' +
    '</div><div class="bt-row r2">' +
    '<section class="bt-card bt-cues">' + head('Every task: 3 stages, 3 cues') +
      '<div class="bt-sc">' +
        '<div class="bt-scb is-st"><div class="bt-gems">' + [1, 2, 3].map(function (n) { return '<span><img src="img/gem_stage.png" alt="">Stage ' + n + '</span>'; }).join('<i></i>') + '</div>' +
          '<p>Chained checkpoints, scored one by one. A task passes only when all 3 pass.</p></div>' +
        '<div class="bt-scb is-cu"><div class="bt-gems">' + [1, 2, 3].map(function (n) { return '<span><img src="img/gem_cue.png" alt="">Cue ' + n + '</span>'; }).join('') + '</div>' +
          '<p>Events the world injects while the user talks.</p></div>' +
      '</div>' +
      '<p class="bt-k2">Cue types</p>' +
      '<div class="bt-ct">' +
        '<div class="is-pos">' + CUE.vp + '<b>Visual positive</b><span>act on it</span></div>' +
        '<div class="is-dis">' + CUE.vd + '<b>Visual distractor</b><span>ignore it</span></div>' +
        '<div class="is-pos">' + CUE.au + '<b>User speech</b><span>act on it</span></div>' +
        '<div class="is-dis">' + CUE.an + '<b>Non-user audio</b><span>ignore it</span></div>' +
      '</div></section>' +
    '<figure class="bt-card bt-globe"><img src="img/logo.webp" alt="The DuplexWorld-Omni globe: the five worlds on one island, joined by a path the user walks along." width="1182" height="1242"></figure>' +
    '<section class="bt-card">' + head('Visual positive cues', vp.v.toFixed(1) + '%', vp.s) + bars('cues', 'visualPositive', { n: 5, speechOnly: true }) +
      '<p class="bt-note">Share of on-screen or in-view events the agent should act on that it did act on.</p></section>' +
    '</div><div class="bt-row r3">' +
    '<section class="bt-card">' + head('Turn-taking, TOR@2', tor.v.toFixed(1) + '%', tor.s) + bars('main', 'tor2', { n: 5, speechOnly: true, max: 100 }) +
      '<p class="bt-note">Share of user turn ends where the agent takes the turn within 2 s. Headlines compare the audio-visual speech systems; Audio-only is a reference with no video.</p></section>' +
    '<section class="bt-card bt-find">' + head('The finding') + '<p class="bt-lead">No audio-visual speech system leads on every axis.</p><dl>' +
      [['Task completion, <i class="mi">p</i><sub>task</sub>@1', pt.v.toFixed(1) + '%', pt.s, '#9AAFEB'], ['Visual positive cues', vp.v.toFixed(1) + '%', vp.s, '#7BC8C7'],
       ['Turn-taking, TOR@2', tor.v.toFixed(1) + '%', tor.s, '#B795DF'], ['Latency, median', lat.v.toFixed(2) + ' s', lat.s, '#c9c3d6'], ['Naturalness, UTMOSv2', ut.v.toFixed(2), ut.s, '#c9c3d6']]
        .map(function (x, i) { return '<div' + (i === 4 ? ' class="is-wide"' : '') + ' style="border-color:' + x[3] + '"><dt>' + x[0] + '</dt><dd><b>' + x[1] + '</b><span>' + logos(x[2].key) + esc(x[2].label) + '</span></dd></div>'; }).join('') +
      '</dl></section>' +
    '<section class="bt-card">' + head('Latency, median', lat.v.toFixed(2) + ' s', lat.s) + bars('main', 'latency', { n: 5, speechOnly: true, low: true, dp: 2, max: 6 }) +
      '<p class="bt-note">Time from the user finishing to the agent replying; lower is better. People in task talk reply in about 0.3 s.</p></section>' +
    '</div></div>';
})();
