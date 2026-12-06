/* GIP 뮤직 스튜디오 엔진 — 브라우저 안에서 곡을 합성(서버·회원가입·결제 없음)
   곡 정보(JSON) → 코드 진행·드럼·베이스·장르 악기·가이드 멜로디 → WAV
   가사 줄마다 음절 수만큼 가이드 멜로디 음표를 배치해, 사람 보컬이나 AI 보컬이 따라 부를 수 있게 함 */
(function () {
  'use strict';
  var M = window.GIPMUSIC = {};
  var GENRES = {
    acoustic: { name: '어쿠스틱', bpm: [78, 96], rev: 0.32 },
    folk: { name: '포크', bpm: [92, 112], rev: 0.26 },
    hardrock: { name: '하드록', bpm: [128, 152], rev: 0.12 },
    edm: { name: 'EDM', bpm: [122, 128], rev: 0.2 }
  };
  M.GENRES = GENRES;
  var PC = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
  var MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10];
  var ROMAN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7 };

  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  M.hash = hash;

  /* 곡 정보 정리: 빠진 값은 장르 기본값으로 채움 */
  M.normalize = function (s, i) {
    s = s || {};
    var g = String(s.genre || '').toLowerCase().replace(/[\s_-]/g, '');
    if (/acou|어쿠/.test(g)) g = 'acoustic'; else if (/folk|포크/.test(g)) g = 'folk'; else if (/rock|록|락/.test(g)) g = 'hardrock'; else if (/edm|electro|house|dance|일렉/.test(g)) g = 'edm';
    if (!GENRES[g]) g = 'acoustic';
    var G = GENRES[g];
    var bpm = parseInt(s.bpm, 10); if (!(bpm >= 50 && bpm <= 200)) bpm = Math.round((G.bpm[0] + G.bpm[1]) / 2);
    var key = String(s.key || 'C').trim().replace(/m(in(or)?)?$/i, ''); key = key.charAt(0).toUpperCase() + key.slice(1);
    if (!(key in PC)) key = 'C';
    var mode = /min|단조|minor/i.test(String(s.mode || '')) || /m$/.test(String(s.key || '')) ? 'minor' : 'major';
    var prog = Array.isArray(s.progression) ? s.progression : String(s.progression || '').split(/[-\s,]+/);
    prog = prog.map(function (x) { return String(x).trim(); }).filter(function (x) { return parseRoman(x, mode); });
    if (!prog.length) prog = mode === 'minor' ? ['i', 'VI', 'III', 'VII'] : ['I', 'V', 'vi', 'IV'];
    return {
      no: s.no || (i + 1), title: String(s.title || ('무제 ' + (i + 1))).slice(0, 60), genre: g, bpm: bpm, key: key, mode: mode,
      progression: prog.slice(0, 8), mood: String(s.mood || ''), lyrics: String(s.lyrics || ''), style_prompt: String(s.style_prompt || ''),
      human: String(s.human || ''), _orig: s._orig !== undefined ? s._orig : String(s.lyrics || '')
    };
  };

  function parseRoman(r, mode) {
    var m = /^([b#]?)([ivIV]+)(°|o|dim|7|maj7|m7)?$/.exec(String(r).trim());
    if (!m) return null;
    var deg = ROMAN[m[2].toLowerCase()]; if (!deg) return null;
    var scale = mode === 'minor' ? MIN : MAJ;
    var semi = scale[deg - 1] + (m[1] === 'b' ? -1 : m[1] === '#' ? 1 : 0);
    var minor = m[2] === m[2].toLowerCase();
    var dim = m[3] === '°' || m[3] === 'o' || m[3] === 'dim';
    var iv = dim ? [0, 3, 6] : minor ? [0, 3, 7] : [0, 4, 7];
    if (m[3] === '7' || m[3] === 'm7') iv = iv.concat([10]); else if (m[3] === 'maj7') iv = iv.concat([11]);
    return { semi: (semi + 12) % 12, iv: iv };
  }

  /* 가사를 [Verse] [Chorus] [Bridge] 단위로 나눔 */
  function parseLyrics(text) {
    var out = { verse: [], chorus: [], bridge: [] }, cur = 'verse', vcount = 0;
    String(text || '').split(/\r?\n/).forEach(function (line) {
      var t = line.trim(); if (!t) return;
      var tag = /^\[(.+?)\]$/.exec(t) || /^\((.+?)\)$/.exec(t);
      if (tag) {
        var k = tag[1].toLowerCase();
        if (/chorus|후렴|hook/.test(k)) cur = 'chorus'; else if (/bridge|브릿지/.test(k)) cur = 'bridge';
        else if (/verse|절|pre/.test(k)) { cur = 'verse'; vcount++; } else cur = 'verse';
        return;
      }
      out[cur].push(t);
    });
    return out;
  }
  function syl(line) { var n = (line.replace(/[^\p{L}\p{N}]/gu, '')).length; return Math.max(4, Math.min(14, n || 6)); }

  /* 곡 구성표 */
  M.plan = function (song, length) {
    var L = parseLyrics(song.lyrics);
    var secs = length === 'long'
      ? [['intro', 4], ['verse', 8], ['chorus', 8], ['verse', 8], ['chorus', 8], ['bridge', 4], ['chorus', 8], ['outro', 4]]
      : [['intro', 2], ['verse', 8], ['chorus', 8], ['outro', 2]];
    var bars = [], vIdx = 0, cIdx = 0, bIdx = 0;
    secs.forEach(function (sc) {
      var type = sc[0], n = sc[1], lines = [];
      if (type === 'verse') { lines = L.verse.slice(vIdx, vIdx + n / 2); vIdx += n / 2; if (vIdx >= L.verse.length) vIdx = 0; }
      if (type === 'chorus') { lines = L.chorus.slice(0, n / 2); if (!lines.length) lines = L.verse.slice(0, n / 2); cIdx++; }
      if (type === 'bridge') { lines = L.bridge.slice(bIdx, bIdx + n / 2); }
      for (var b = 0; b < n; b++) bars.push({ sec: type, bi: b, n: n, line: (b % 2 === 0) ? (lines[b / 2] || null) : undefined });
    });
    return bars;
  };

  /* ===== 소리 재료 ===== */
  function noiseBuffer(ctx) { var b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = b.getChannelData(0), r = rng(7); for (var i = 0; i < d.length; i++) d[i] = r() * 2 - 1; return b; }
  function impulse(ctx, sec) { var len = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, len, ctx.sampleRate), r = rng(11); for (var c = 0; c < 2; c++) { var d = b.getChannelData(c); for (var i = 0; i < len; i++) d[i] = (r() * 2 - 1) * Math.pow(1 - i / len, 3); } return b; }
  function distCurve(k) { var n = 2048, c = new Float32Array(n); for (var i = 0; i < n; i++) { var x = i * 2 / n - 1; c[i] = (1 + k) * x / (1 + k * Math.abs(x)); } return c; }
  /* 기타 줄 튕김(Karplus-Strong) */
  function pluckBuffer(ctx, freq, sec, bright, cache) {
    var key = Math.round(freq * 10) + ':' + bright;
    if (cache[key]) return cache[key];
    var sr = ctx.sampleRate, len = Math.floor(sr * sec), N = Math.max(2, Math.round(sr / freq));
    var b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0), r = rng(Math.round(freq));
    var ring = new Float32Array(N); for (var i = 0; i < N; i++) ring[i] = r() * 2 - 1;
    var prev = 0, damp = 0.4 + bright * 0.5, decay = 0.996;
    for (var n = 0, p = 0; n < len; n++) { var cur = ring[p]; var nx = ring[(p + 1) % N]; var v = decay * (damp * cur + (1 - damp) * (cur + nx) * 0.5); ring[p] = v; d[n] = cur * 0.6; p = (p + 1) % N; prev = v; }
    cache[key] = b; return b;
  }

  /* ===== 곡 합성 ===== */
  M.render = function (song, opts) {
    opts = opts || {};
    var sr = opts.sampleRate || 44100;
    var G = GENRES[song.genre];
    var bars = M.plan(song, opts.length || 'short');
    var spb = 60 / song.bpm, bar = spb * 4, total = bars.length * bar + 2.5;
    var ctx = new OfflineAudioContext(2, Math.ceil(total * sr), sr);
    var R = rng(hash(song.title + song.genre + song.key));
    var noise = noiseBuffer(ctx), pcache = {};

    var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = 0.005; comp.release.value = 0.2;
    var master = ctx.createGain(); master.gain.value = 0.8; master.connect(comp); comp.connect(ctx.destination);
    var verb = ctx.createConvolver(); verb.buffer = impulse(ctx, 2.2); var wet = ctx.createGain(); wet.gain.value = G.rev; verb.connect(wet); wet.connect(master);
    function bus(vol, send) { var g = ctx.createGain(); g.gain.value = vol; g.connect(master); if (send) { var s = ctx.createGain(); s.gain.value = send; g.connect(s); s.connect(verb); } return g; }
    var drums = bus(0.9, 0.1), bassB = bus(0.75, 0), harm = bus(0.55, 0.6), lead = bus(0.5, 0.7);
    var duck = null;
    if (song.genre === 'edm') { duck = ctx.createGain(); duck.connect(harm); }
    var guitarIn = null;
    if (song.genre === 'hardrock') {
      var sh = ctx.createWaveShaper(); sh.curve = distCurve(60); sh.oversample = '2x';
      var cab = ctx.createBiquadFilter(); cab.type = 'lowpass'; cab.frequency.value = 3200; cab.Q.value = 0.8;
      var hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 90;
      guitarIn = ctx.createGain(); guitarIn.gain.value = 0.5; guitarIn.connect(hp); hp.connect(sh); sh.connect(cab); cab.connect(harm);
    }

    function env(g, t, a, peak, d, sus, rel, end) {
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a);
      g.gain.setTargetAtTime(peak * sus, t + a, d); g.gain.setValueAtTime(peak * sus, Math.max(t + a, end)); g.gain.exponentialRampToValueAtTime(0.0001, end + rel);
    }
    function osc(type, f, t, dur, dest, vel, o) {
      o = o || {}; var s = ctx.createOscillator(); s.type = type; s.frequency.value = f; if (o.det) s.detune.value = o.det;
      var g = ctx.createGain(); env(g, t, o.a || 0.005, vel, o.d || 0.2, o.s === undefined ? 0.6 : o.s, o.r || 0.1, t + dur);
      var node = g;
      if (o.lp) { var f1 = ctx.createBiquadFilter(); f1.type = 'lowpass'; f1.frequency.value = o.lp; f1.Q.value = o.q || 0.7; s.connect(f1); f1.connect(g); } else s.connect(g);
      if (o.vib) { var l = ctx.createOscillator(); l.frequency.value = 5.2; var lg = ctx.createGain(); lg.gain.value = o.vib; l.connect(lg); lg.connect(s.frequency); l.start(t); l.stop(t + dur + (o.r || 0.1) + 0.05); }
      node.connect(dest); s.start(t); s.stop(t + dur + (o.r || 0.1) + 0.05);
    }
    function nz(t, dur, dest, vel, type, freq, q) {
      var s = ctx.createBufferSource(); s.buffer = noise; var f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; if (q) f.Q.value = q;
      var g = ctx.createGain(); g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(dest); s.start(t, R() * 0.5); s.stop(t + dur + 0.02);
    }
    function kick(t, v) { var s = ctx.createOscillator(); s.frequency.setValueAtTime(150, t); s.frequency.exponentialRampToValueAtTime(45, t + 0.12); var g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38); s.connect(g); g.connect(drums); s.start(t); s.stop(t + 0.4); }
    function snare(t, v) { nz(t, 0.18, drums, v * 0.7, 'highpass', 1300); osc('triangle', 190, t, 0.05, drums, v * 0.4, { d: 0.05, s: 0.01, r: 0.05 }); }
    function hat(t, v, open) { nz(t, open ? 0.28 : 0.05, drums, v * 0.35, 'highpass', 7500); }
    function shaker(t, v) { nz(t, 0.07, drums, v * 0.18, 'bandpass', 6000, 1.5); }
    function crash(t) { nz(t, 1.6, drums, 0.22, 'highpass', 4500); }
    function pluck(f, t, v, dest, bright) { var s = ctx.createBufferSource(); s.buffer = pluckBuffer(ctx, f, 1.8, bright, pcache); var g = ctx.createGain(); g.gain.value = v; s.connect(g); g.connect(dest); s.start(t); }

    var rootPc = PC[song.key];
    var scale = song.mode === 'minor' ? MIN : MAJ;
    function chordAt(i) { return parseRoman(song.progression[i % song.progression.length], song.mode); }
    function voicing(ch) { var base = 48 + ((rootPc + ch.semi) % 12); if (base < 52) base += 12; return ch.iv.map(function (x) { return base + x; }); }
    var melody = [];
    var prevNote = 64 + rootPc % 12;

    bars.forEach(function (B, bi) {
      var t0 = 0.6 + bi * bar;
      var ci = (B.sec === 'bridge') ? (song.progression.length - 1 - (bi % song.progression.length)) : bi;
      var ch = chordAt(Math.abs(ci)), notes = voicing(ch), root = 36 + ((rootPc + ch.semi) % 12);
      var energy = B.sec === 'chorus' ? 1 : B.sec === 'verse' ? 0.7 : B.sec === 'bridge' ? 0.6 : 0.45;
      var fadeOut = B.sec === 'outro' ? (1 - B.bi / B.n) : 1;
      var v = energy * fadeOut;
      if (B.sec === 'chorus' && B.bi === 0) crash(t0);
      var g = song.genre;

      /* 드럼 */
      for (var s16 = 0; s16 < 16; s16++) {
        var t = t0 + s16 * spb / 4, beat = s16 / 4;
        if (B.sec === 'intro' && g !== 'edm') { if (s16 % 4 === 0) shaker(t, 0.6 * v); continue; }
        if (g === 'edm') {
          if (s16 % 4 === 0 && B.sec !== 'intro') kick(t, 0.95 * v + 0.05);
          if (s16 % 4 === 2) hat(t, 0.8 * v, true);
          if (s16 % 8 === 4 && B.sec === 'chorus') snare(t, 0.7);
          if (B.sec === 'verse' && B.bi === B.n - 1 && s16 >= 8) snare(t, 0.25 + (s16 - 8) * 0.07);
        } else if (g === 'hardrock') {
          if (s16 === 0 || s16 === 8 || (B.sec === 'chorus' && s16 === 10)) kick(t, 0.95 * v + 0.05);
          if (s16 === 4 || s16 === 12) snare(t, 0.9 * v + 0.1);
          if (s16 % 2 === 0) hat(t, 0.6 * v, B.sec === 'chorus' && s16 % 4 === 2);
          if (B.sec === 'verse' && B.bi === B.n - 1 && s16 >= 12) snare(t, 0.6);
        } else if (g === 'folk') {
          if (s16 === 0 || s16 === 8) kick(t, 0.55 * v);
          if (s16 === 4 || s16 === 12) snare(t, 0.35 * v);
          if (s16 % 2 === 0) shaker(t, (s16 % 4 ? 0.6 : 1) * v);
        } else {
          if (s16 === 0 || (s16 === 10 && B.sec === 'chorus')) kick(t, 0.45 * v);
          if (s16 === 8 && B.sec === 'chorus') snare(t, 0.22);
          if (s16 % 2 === 0) shaker(t, 0.55 * v);
        }
      }

      /* 베이스 */
      var bf = mtof(root);
      if (g === 'edm') { for (var e = 0; e < 4; e++) osc('sawtooth', bf, t0 + e * spb + spb / 2, spb / 2 * 0.9, bassB, 0.5 * v, { lp: 380, s: 0.8, r: 0.04 }); }
      else if (g === 'hardrock') { for (var e2 = 0; e2 < 8; e2++) osc('sawtooth', bf, t0 + e2 * spb / 2, spb / 2 * 0.85, bassB, 0.45 * v, { lp: 600, s: 0.9, r: 0.03 }); }
      else if (B.sec !== 'intro') { osc('triangle', bf, t0, spb * 1.8, bassB, 0.55 * v, { lp: 500, s: 0.7 }); osc('triangle', bf * (ch.iv[2] === 7 ? 1.4983 : 1.4142), t0 + spb * 2, spb * 1.8, bassB, 0.45 * v, { lp: 500, s: 0.7 }); }

      /* 화음 악기 */
      if (g === 'acoustic') {
        var arp = [notes[0] - 12, notes[1], notes[2], notes[0] + 12, notes[1] + 12, notes[2], notes[1], notes[2]];
        for (var a = 0; a < 8; a++) pluck(mtof(arp[a]), t0 + a * spb / 2, 0.42 * (0.6 + 0.4 * v), harm, 0.7);
      } else if (g === 'folk') {
        var pat = [[0, 1], [1, 1], [1.5, 0], [2.5, 0], [3, 1], [3.5, 0]];
        var strum = [notes[0] - 12, notes[0], notes[1], notes[2], notes[0] + 12];
        pat.forEach(function (p) { var down = p[1]; strum.forEach(function (n, k) { var idx = down ? k : strum.length - 1 - k; pluck(mtof(n), t0 + p[0] * spb + idx * 0.012, (down ? 0.3 : 0.2) * (0.6 + 0.4 * v), harm, 0.85); }); });
      } else if (g === 'hardrock') {
        var pw = [root + 12, root + 19, root + 24];
        for (var e3 = 0; e3 < 8; e3++) { var sus = (B.sec === 'chorus') ? 0.95 : 0.45; pw.forEach(function (n) { osc('sawtooth', mtof(n), t0 + e3 * spb / 2, spb / 2 * sus, guitarIn, 0.5 * v + 0.1, { s: 0.9, r: 0.03, det: (R() - 0.5) * 10 }); }); }
      } else {
        var lp = B.sec === 'chorus' ? 4200 : B.sec === 'intro' ? 700 : 1400;
        notes.concat([notes[0] + 12]).forEach(function (n) { [-12, 0, 12].forEach(function (d) { osc('sawtooth', mtof(n), t0, bar * 0.98, duck, 0.11, { det: d, lp: lp, a: 0.02, s: 0.85, r: 0.15 }); }); });
        for (var k2 = 0; k2 < 4; k2++) { var tb = t0 + k2 * spb; duck.gain.setValueAtTime(0.25, tb); duck.gain.linearRampToValueAtTime(1, tb + spb * 0.6); }
        if (B.sec === 'chorus') for (var p16 = 0; p16 < 16; p16++) osc('square', mtof(notes[p16 % 3] + 12 + (p16 % 6 > 2 ? 12 : 0)), t0 + p16 * spb / 4, spb / 4 * 0.6, harm, 0.07, { lp: 3000, d: 0.08, s: 0.2, r: 0.04 });
      }

      /* 가이드 멜로디: 가사 한 줄 = 2마디, 음절 수 = 음표 수 */
      if (B.line !== undefined && (B.sec === 'verse' || B.sec === 'chorus' || B.sec === 'bridge')) {
        var n = B.line ? syl(B.line) : (B.sec === 'chorus' ? 8 : B.sec === 'verse' ? 6 : 0);
        if (n) {
          var lift = B.sec === 'chorus' ? 5 : 0, ch2 = chordAt(Math.abs(ci) + 1);
          for (var q = 0; q < n; q++) {
            var slot = Math.round(q * 15 / n), tt = t0 + slot * spb / 2;
            var useCh = slot < 8 ? ch : ch2;
            var tones = [];
            for (var o2 = 58; o2 <= 80; o2++) { var rel = (o2 - rootPc + 120) % 12, chordRel = (rel - useCh.semi + 12) % 12; if (useCh.iv.indexOf(chordRel) >= 0 || (q % 2 && scale.indexOf(rel) >= 0)) tones.push(o2); }
            var target = prevNote + Math.round((R() - 0.5) * 6) + (q === 0 ? lift : 0);
            var best = tones[0]; tones.forEach(function (x) { if (Math.abs(x - target) < Math.abs(best - target)) best = x; });
            prevNote = Math.min(78, Math.max(60, best));
            var nextSlot = q + 1 < n ? Math.round((q + 1) * 15 / n) : 16;
            var dur = Math.max(1, nextSlot - slot) * spb / 2 * 0.9;
            melody.push({ bar: bi + 1, beat: +(slot / 2 + 1).toFixed(2), midi: prevNote, dur_beats: +(dur / spb).toFixed(2), syllable: B.line ? (Array.from(B.line.replace(/\s/g, ''))[q] || '') : '' });
            var f = mtof(prevNote), lv = 0.32 * (0.7 + 0.3 * energy);
            if (g === 'acoustic') { osc('sine', f, tt, dur, lead, lv, { a: 0.01, d: 0.4, s: 0.35, r: 0.25 }); osc('sine', f * 2, tt, dur, lead, lv * 0.25, { a: 0.01, d: 0.2, s: 0.2, r: 0.2 }); }
            else if (g === 'folk') osc('square', f, tt, dur, lead, lv * 0.45, { lp: 1800, q: 2, a: 0.04, s: 0.8, r: 0.12, vib: 4 });
            else if (g === 'hardrock') osc('sawtooth', f, tt, dur, guitarIn || lead, lv * 0.9, { a: 0.01, s: 0.9, r: 0.08, vib: 3 });
            else osc('sawtooth', f, tt, dur, lead, lv * 0.7, { lp: 2600, a: 0.01, d: 0.15, s: 0.6, r: 0.1, det: 6 });
          }
        }
      }
    });

    return ctx.startRendering().then(function (buf) {
      var peak = 0, chs = [buf.getChannelData(0), buf.getChannelData(1)];
      chs.forEach(function (c) { for (var i = 0; i < c.length; i++) { var a = Math.abs(c[i]); if (a > peak) peak = a; } });
      var gain = peak > 0 ? 0.92 / peak : 1;
      chs.forEach(function (c) { for (var i = 0; i < c.length; i++) c[i] *= gain; });
      return { buffer: buf, melody: melody, bars: bars.length, seconds: +(buf.length / sr).toFixed(1) };
    });
  };

  /* WAV(16비트 스테레오) */
  M.wav = function (buf) {
    var ch = buf.numberOfChannels, len = buf.length, sr = buf.sampleRate, bytes = len * ch * 2;
    var ab = new ArrayBuffer(44 + bytes), v = new DataView(ab), p = 0;
    function str(s) { for (var i = 0; i < s.length; i++) v.setUint8(p++, s.charCodeAt(i)); }
    str('RIFF'); v.setUint32(p, 36 + bytes, true); p += 4; str('WAVEfmt '); v.setUint32(p, 16, true); p += 4; v.setUint16(p, 1, true); p += 2; v.setUint16(p, ch, true); p += 2;
    v.setUint32(p, sr, true); p += 4; v.setUint32(p, sr * ch * 2, true); p += 4; v.setUint16(p, ch * 2, true); p += 2; v.setUint16(p, 16, true); p += 2; str('data'); v.setUint32(p, bytes, true); p += 4;
    var data = []; for (var c = 0; c < ch; c++) data.push(buf.getChannelData(c));
    for (var i = 0; i < len; i++) for (var c2 = 0; c2 < ch; c2++) { var s = Math.max(-1, Math.min(1, data[c2][i])); v.setInt16(p, s < 0 ? s * 0x8000 : s * 0x7FFF, true); p += 2; }
    return new Uint8Array(ab);
  };

  /* ZIP(무압축, 한글 파일 이름 UTF-8) */
  var CRC = (function () { var t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u8) { var c = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  M.zip = function (files) {
    var enc = new TextEncoder(), parts = [], central = [], offset = 0;
    var d = new Date(), dt = ((d.getFullYear() - 1980) << 25) | ((d.getMonth() + 1) << 21) | (d.getDate() << 16) | (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    files.forEach(function (f) {
      var name = enc.encode(f.name), data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(data);
      var h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint32(10, dt, true);
      h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      parts.push(new Uint8Array(h.buffer), name, data);
      var c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint32(12, dt, true);
      c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true);
      c.setUint32(42, offset, true);
      central.push(new Uint8Array(c.buffer), name);
      offset += 30 + name.length + data.length;
    });
    var csize = central.reduce(function (s, x) { return s + x.length; }, 0);
    var e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csize, true); e.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [new Uint8Array(e.buffer)]), { type: 'application/zip' });
  };

  /* 클로드 대답에서 JSON만 꺼내기(```json 감싸기, 앞뒤 설명 허용) */
  M.extractJSON = function (text) {
    text = String(text || '').trim();
    var fence = /```(?:json)?\s*([\s\S]*?)```/i.exec(text); if (fence) text = fence[1];
    var a = text.indexOf('{'), b = text.lastIndexOf('}'), a2 = text.indexOf('['), b2 = text.lastIndexOf(']');
    var cand = [];
    if (a >= 0 && b > a) cand.push(text.slice(a, b + 1));
    if (a2 >= 0 && b2 > a2) cand.push(text.slice(a2, b2 + 1));
    for (var i = 0; i < cand.length; i++) { try { var o = JSON.parse(cand[i]); if (Array.isArray(o)) o = { songs: o }; if (o && Array.isArray(o.songs)) return o; if (o && o.title) return { songs: [o] }; } catch (e) {} }
    throw new Error('JSON을 찾지 못했습니다. 클로드 대답 전체를 그대로 붙여 넣어 주세요.');
  };

  M.safeName = function (s) { return String(s).replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 40) || 'song'; };
})();
