/* GIP 마스터링 — 브라우저 안에서 EQ·컴프레서·라우드니스(LUFS 근사)·리미터
   ITU-R BS.1770 방식(K-가중·400ms 블록·게이트)을 브라우저 필터로 근사해 측정 */
(function () {
  'use strict';
  var G = window.GIPMASTER = {};
  G.PRESETS = {
    flat: { name: '그대로', low: 0, mid: 0, high: 0 },
    vocal: { name: '보컬 선명', low: -1, mid: 2.5, high: 2 },
    bass: { name: '저음 강화', low: 4, mid: 0, high: 0.5 },
    bright: { name: '밝고 또렷', low: 0, mid: 1, high: 4 },
    warm: { name: '따뜻하게', low: 2, mid: -1, high: -2 },
    radio: { name: '라디오 느낌', low: -6, mid: 4, high: -3 }
  };
  G.TARGETS = { youtube: { name: '유튜브·스트리밍 (-14 LUFS)', lufs: -14 }, loud: { name: '크게 (-10 LUFS)', lufs: -10 }, soft: { name: '잔잔하게 (-16 LUFS)', lufs: -16 } };

  function ctxFor(buf) { return new OfflineAudioContext(buf.numberOfChannels, buf.length, buf.sampleRate); }

  /* 라우드니스 측정(근사 LUFS) */
  G.measure = function (buf) {
    var ctx = ctxFor(buf), src = ctx.createBufferSource(); src.buffer = buf;
    var sh = ctx.createBiquadFilter(); sh.type = 'highshelf'; sh.frequency.value = 1682; sh.gain.value = 4;
    var hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 38; hp.Q.value = -6;
    src.connect(sh); sh.connect(hp); hp.connect(ctx.destination); src.start();
    return ctx.startRendering().then(function (k) {
      var sr = k.sampleRate, blk = Math.round(sr * 0.4), hop = Math.round(sr * 0.1), chs = [], peak = 0;
      for (var c = 0; c < k.numberOfChannels; c++) chs.push(k.getChannelData(c));
      for (var c2 = 0; c2 < buf.numberOfChannels; c2++) { var d = buf.getChannelData(c2); for (var i = 0; i < d.length; i++) { var a = d[i] < 0 ? -d[i] : d[i]; if (a > peak) peak = a; } }
      var zs = [];
      for (var s = 0; s + blk <= k.length; s += hop) { var z = 0; chs.forEach(function (ch) { var sum = 0; for (var j = s; j < s + blk; j++) sum += ch[j] * ch[j]; z += sum / blk; }); zs.push(z); }
      var L = function (z) { return -0.691 + 10 * Math.log10(z || 1e-12); };
      var abs = zs.filter(function (z) { return L(z) > -70; });
      if (!abs.length) return { lufs: -70, peak: 20 * Math.log10(peak || 1e-9) };
      var m1 = abs.reduce(function (a, b) { return a + b; }, 0) / abs.length, rel = L(m1) - 10;
      var g = abs.filter(function (z) { return L(z) > rel; }), m2 = g.reduce(function (a, b) { return a + b; }, 0) / g.length;
      return { lufs: +L(m2).toFixed(1), peak: +(20 * Math.log10(peak || 1e-9)).toFixed(1) };
    });
  };

  /* EQ + 컴프레서 */
  function chain(buf, o) {
    var ctx = ctxFor(buf), src = ctx.createBufferSource(); src.buffer = buf;
    var lo = ctx.createBiquadFilter(); lo.type = 'lowshelf'; lo.frequency.value = 110; lo.gain.value = o.low || 0;
    var mi = ctx.createBiquadFilter(); mi.type = 'peaking'; mi.frequency.value = 1800; mi.Q.value = 0.9; mi.gain.value = o.mid || 0;
    var hi = ctx.createBiquadFilter(); hi.type = 'highshelf'; hi.frequency.value = 8000; hi.gain.value = o.high || 0;
    var last = hi; src.connect(lo); lo.connect(mi); mi.connect(hi);
    if (o.comp) { var cp = ctx.createDynamicsCompressor(); cp.threshold.value = o.threshold || -18; cp.ratio.value = o.ratio || 3; cp.knee.value = 6; cp.attack.value = 0.01; cp.release.value = 0.18; hi.connect(cp); last = cp; }
    last.connect(ctx.destination); src.start();
    return ctx.startRendering();
  }
  /* 리미터: 미리보기(lookahead) 방식으로 천장 이하로 */
  function limit(buf, gainDb, ceilDb) {
    var g = Math.pow(10, gainDb / 20), ceil = Math.pow(10, ceilDb / 20), n = buf.length, chs = [];
    for (var c = 0; c < buf.numberOfChannels; c++) chs.push(buf.getChannelData(c));
    var need = new Float32Array(n);
    for (var i = 0; i < n; i++) { var m = 0; for (var c2 = 0; c2 < chs.length; c2++) { var a = Math.abs(chs[c2][i] * g); if (a > m) m = a; } need[i] = m > ceil ? ceil / m : 1; }
    var rel = Math.exp(-1 / (buf.sampleRate * 0.08)), look = Math.max(1, Math.round(buf.sampleRate * 0.002)), step = 1 / look, e = 1;
    for (var f = 0; f < n; f++) { e = Math.min(need[f], 1 - (1 - e) * rel); need[f] = e; }
    for (var b = n - 2; b >= 0; b--) { var cap = need[b + 1] + step; if (need[b] > cap) need[b] = cap; }
    for (var c3 = 0; c3 < chs.length; c3++) { var d = chs[c3]; for (var k = 0; k < n; k++) { var v = d[k] * g * need[k]; d[k] = v > ceil ? ceil : v < -ceil ? -ceil : v; } }
    return buf;
  }
  /* 전체 처리: 측정 → EQ·컴프 → 목표 음량 → 리미터 → 재측정 */
  G.process = function (buf, o) {
    var before;
    return G.measure(buf).then(function (m) { before = m; return chain(buf, o); })
      .then(function (eq) { return G.measure(eq).then(function (m) { return limit(eq, (o.target || -14) - m.lufs, o.ceiling || -1); }); })
      .then(function (out) { return G.measure(out).then(function (after) { return { buffer: out, before: before, after: after }; }); });
  };


  /* 박자 감지: 에너지 변화(onset) 자기상관으로 60~180 BPM 추정 */
  G.detectBeat = function (buf) {
    var sr = buf.sampleRate, hop = 512, n = Math.floor(buf.length / hop), ch0 = buf.getChannelData(0), ch1 = buf.numberOfChannels > 1 ? buf.getChannelData(1) : ch0;
    var env = new Float32Array(n), on = new Float32Array(n);
    for (var i = 0; i < n; i++) { var s = 0; for (var j = i * hop; j < (i + 1) * hop; j++) { var v = (ch0[j] + ch1[j]) * 0.5; s += v * v; } env[i] = Math.sqrt(s / hop); }
    for (var k = 1; k < n; k++) { var d = env[k] - env[k - 1]; on[k] = d > 0 ? d : 0; }
    var fps = sr / hop, best = 0, bestLag = 0, lim = Math.min(n, Math.floor(fps * 60));
    function score(bpm) { var L = Math.round(fps * 60 / bpm), sc = 0; for (var a = 0; a + L < lim; a++) sc += on[a] * on[a + L]; return sc; }
    for (var bpm = 60; bpm <= 180; bpm += 0.5) { var sc = score(bpm); if (sc > best) { best = sc; bestLag = bpm; } }
    /* 두 배 빠르기로 잘못 잡는 경우 바로잡기: 절반 빠르기에서도 박자가 강하면 절반을 택함 */
    while (bestLag > 115 && bestLag / 2 >= 55) { var h = score(bestLag / 2); if (h >= best * 0.6) { bestLag = bestLag / 2; best = h; } else break; }
    var beatF = fps * 60 / bestLag, off = 0, bo = -1;
    for (var p = 0; p < Math.round(beatF); p++) { var sum = 0; for (var q = p; q < lim; q += beatF) sum += on[Math.round(q)] || 0; if (sum > bo) { bo = sum; off = p; } }
    return { bpm: +bestLag.toFixed(1), offset: +(off / fps).toFixed(3) };
  };
  /* 가장 센(후렴일 가능성이 큰) 구간 찾기 */
  G.loudest = function (buf, len) {
    var sr = buf.sampleRate, ch = buf.getChannelData(0), sec = Math.floor(buf.length / sr), e = [];
    for (var s = 0; s < sec; s++) { var t = 0; for (var i = s * sr; i < (s + 1) * sr; i += 4) t += ch[i] * ch[i]; e.push(t); }
    var best = 0, at = 0, W = Math.max(1, Math.round(len));
    for (var a = 0; a + W <= e.length; a++) { var sm = 0; for (var b = a; b < a + W; b++) sm += e[b]; if (sm > best) { best = sm; at = a; } }
    return at;
  };

  /* 가사 파일: SRT·LRC 읽기, SRT 쓰기 */
  function ts(h, m, s, ms) { return (+h) * 3600 + (+m) * 60 + (+s) + (+String(ms).padEnd(3, '0').slice(0, 3)) / 1000; }
  G.parseSubs = function (text) {
    text = String(text || '').replace(/\r/g, '').replace(/^﻿/, '');
    var out = [];
    if (/-->/.test(text)) {
      text.split(/\n\s*\n/).forEach(function (blk) {
        var m = /(\d+):(\d{1,2}):(\d{1,2})[,.](\d{1,3})\s*-->\s*(\d+):(\d{1,2}):(\d{1,2})[,.](\d{1,3})/.exec(blk);
        if (!m) return;
        var lines = blk.split('\n'), idx = lines.findIndex(function (l) { return l.indexOf('-->') >= 0; });
        var tx = lines.slice(idx + 1).join(' ').replace(/<[^>]+>/g, '').trim();
        if (tx) out.push({ t: ts(m[1], m[2], m[3], m[4]), end: ts(m[5], m[6], m[7], m[8]), text: tx, sec: '' });
      });
    } else {
      text.split('\n').forEach(function (l) {
        var re = /\[(\d+):(\d{1,2})(?:[.:](\d{1,3}))?\]/g, tsl = [], m, last = 0;
        while ((m = re.exec(l))) { tsl.push((+m[1]) * 60 + (+m[2]) + (m[3] ? (+String(m[3]).padEnd(3, '0').slice(0, 3)) / 1000 : 0)); last = re.lastIndex; }
        var tx = l.slice(last).trim(); tsl.forEach(function (t) { if (tx) out.push({ t: t, end: 0, text: tx, sec: '' }); });
      });
      out.sort(function (a, b) { return a.t - b.t; });
      out.forEach(function (x, i) { x.end = out[i + 1] ? out[i + 1].t : x.t + 5; });
    }
    return out;
  };
  function fmt(t) { var ms = Math.round(t * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60, r = ms % 1000; return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') + ',' + String(r).padStart(3, '0'); }
  G.toSRT = function (lines) { return lines.map(function (l, i) { return (i + 1) + '\n' + fmt(l.t) + ' --> ' + fmt(l.end) + '\n' + l.text + '\n'; }).join('\n'); };
})();
