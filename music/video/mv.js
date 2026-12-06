/* GIP 뮤직비디오 자동 생성기 — 브라우저 안에서 그림·가사 자막·오디오 반응 영상을 그려 녹화
   서버·회원가입·결제 없음. 곡은 이용자 기기 안에서만 처리 */
(function () {
  'use strict';
  var V = window.GIPMV = {};
  var PAL = {
    acoustic: ['#2b1d0e', '#c9773b', '#f3d9a4', '#fff7e8'],
    folk: ['#1f2a1a', '#7a8f3c', '#e8c870', '#fbf3dc'],
    hardrock: ['#0c0c10', '#b3121b', '#ff6a2a', '#f5f5f5'],
    edm: ['#090322', '#5b2bff', '#00e0ff', '#ffffff'],
    night: ['#050816', '#1d3c78', '#6aa6ff', '#ffffff']
  };
  V.PAL = PAL;
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* 가사 타이밍: 스튜디오 곡은 마디 계산으로 정확히, 파일은 고르게 나눔 */
  V.timingFromPlan = function (song, length) {
    var M = window.GIPMUSIC, bars = M.plan(song, length), bar = 60 / song.bpm * 4, out = [], labels = [];
    bars.forEach(function (B, bi) {
      var t = 0.6 + bi * bar;
      if (B.bi === 0) labels.push({ t: t, sec: B.sec });
      if (B.line) out.push({ t: t, end: t + bar * 2, text: B.line, sec: B.sec });
    });
    return { lines: out, sections: labels };
  };
  V.timingEven = function (lyrics, dur) {
    var lines = String(lyrics || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(function (l) { return l && !/^[\[(].*[\])]$/.test(l); });
    if (!lines.length) return { lines: [], sections: [] };
    var a = dur * 0.08, b = dur * 0.94, step = (b - a) / lines.length;
    return { lines: lines.map(function (l, i) { return { t: a + i * step, end: a + (i + 1) * step, text: l, sec: '' }; }), sections: [] };
  };

  /* 그리기 */
  V.Scene = function (cv, opt) {
    this.cv = cv; this.c = cv.getContext('2d'); this.o = opt; this.media = opt.media || []; this.cur = -1;
    var r = rng(hash(opt.title + opt.style)); this.stars = [];
    for (var i = 0; i < 140; i++) this.stars.push({ x: r(), y: r(), z: r() * 0.8 + 0.2, p: r() * 6.28 });
  };
  V.Scene.prototype.lineAt = function (t) {
    var L = this.o.timing.lines, cur = null, nxt = null;
    for (var i = 0; i < L.length; i++) { if (t >= L[i].t && t < L[i].end) { cur = L[i]; nxt = L[i + 1] || null; } }
    return { cur: cur, nxt: nxt };
  };
  V.Scene.prototype.draw = function (t, freq, dur) {
    var c = this.c, W = this.cv.width, H = this.cv.height, o = this.o, P = PAL[o.palette] || PAL.night;
    var lvl = 0; if (freq) { for (var i = 0; i < 24; i++) lvl += freq[i]; lvl = lvl / (24 * 255); }
    var beat = Math.min(1, lvl * 1.6);
    /* 배경 */
    if (this.media.length) {
      var k = this.segAt(t, dur), seg = this.segs[k], f = Math.min(1, (t - seg.t0) / Math.max(0.1, seg.t1 - seg.t0));
      if (k !== this.cur) { this.switchTo(k); }
      this.paint(this.media[seg.k], f, k);
      var nx = this.segs[k + 1];
      if (nx && seg.t1 - t < 0.5 && this.media[nx.k].type === 'img') { c.globalAlpha = 1 - Math.max(0, (seg.t1 - t) / 0.5); this.paint(this.media[nx.k], 0, k + 1); c.globalAlpha = 1; }
      c.fillStyle = 'rgba(0,0,0,' + (o.dim === undefined ? 0.35 : o.dim) + ')'; c.fillRect(0, 0, W, H);
    } else {
      var g = c.createLinearGradient(0, 0, W * Math.cos(t * 0.05), H);
      g.addColorStop(0, P[0]); g.addColorStop(0.6, P[1]); g.addColorStop(1, P[0]); c.fillStyle = g; c.fillRect(0, 0, W, H);
      if (o.style === 'aurora' || o.style === 'auto') this.aurora(t, P, beat);
      if (o.style === 'stars' || o.style === 'auto') this.starfield(t, P, beat);
    }
    if (o.viz !== 'none') this.bars(freq, P, W, H);
    /* 타이틀·가사·엔딩 */
    var endStart = (dur || 0);
    if (t < 3.2) this.titleCard(t, P);
    else if (dur && t >= endStart) this.endCard(t - endStart, P);
    else this.lyric(t, P, beat);
    if (o.hookText && t >= (o.clipStart || 0) && t - (o.clipStart || 0) < 2.4) { var ha = Math.min(1, (2.4 - (t - (o.clipStart || 0))) / 0.4); this.text(o.hookText, H * 0.16, Math.round(H * 0.06), '#FFD84D', ha, 900); }
    if (o.mark) { c.font = '600 ' + Math.round(H * 0.022) + 'px "Pretendard",system-ui,sans-serif'; c.fillStyle = 'rgba(255,255,255,.75)'; c.textAlign = 'right'; c.fillText('baroapp.kr/music', W - H * 0.03, H - H * 0.03); }
    if (o.disclose) { c.font = '500 ' + Math.round(H * 0.018) + 'px system-ui,sans-serif'; c.fillStyle = 'rgba(255,255,255,.6)'; c.textAlign = 'left'; c.fillText('AI 활용' + (o.human ? ' · ' + o.human : ''), H * 0.03, H - H * 0.03); }
  };
  /* 장면 나누기: segs가 없으면 곡 길이를 미디어 수로 고르게 */
  V.Scene.prototype.segAt = function (t, dur) {
    if (!this.segs) { var n = this.media.length, d = Math.max(n * 2, dur || 60), o = this.o.segs; this.segs = o && o.length ? o : this.media.map(function (_, i) { return { t0: i * d / n, t1: (i + 1) * d / n, k: i }; }); }
    for (var i = 0; i < this.segs.length; i++) if (t < this.segs[i].t1) return i;
    return this.segs.length - 1;
  };
  V.Scene.prototype.switchTo = function (k) {
    var prev = this.segs[this.cur], next = this.segs[k];
    if (prev && this.media[prev.k].type === 'vid') { try { this.media[prev.k].el.pause(); } catch (e) {} }
    if (next && this.media[next.k].type === 'vid' && this.o.running) { var v = this.media[next.k].el; try { v.currentTime = 0; v.play().catch(function () {}); } catch (e) {} }
    this.cur = k;
  };
  V.Scene.prototype.stopMedia = function () { this.media.forEach(function (m) { if (m.type === 'vid') try { m.el.pause(); } catch (e) {} }); };
  V.Scene.prototype.paint = function (m, f, k) {
    var c = this.c, W = this.cv.width, H = this.cv.height, el = m.el, iw = el.videoWidth || el.naturalWidth || el.width, ih = el.videoHeight || el.naturalHeight || el.height;
    if (!iw || !ih) return;
    var zoom = m.type === 'img' ? 1.06 + 0.1 * f : 1, s = Math.max(W / iw, H / ih) * zoom, dx = m.type === 'img' ? (k % 2 ? -1 : 1) * W * 0.03 * f : 0;
    c.drawImage(el, (W - iw * s) / 2 + dx, (H - ih * s) / 2, iw * s, ih * s);
  };
  V.Scene.prototype.kb = function (img, f, k) { this.paint({ type: 'img', el: img }, f, k); };
  V.Scene.prototype.aurora = function (t, P, beat) {
    var c = this.c, W = this.cv.width, H = this.cv.height; c.save(); c.globalCompositeOperation = 'lighter';
    for (var k = 0; k < 3; k++) {
      c.beginPath(); var y0 = H * (0.35 + k * 0.15);
      for (var x = 0; x <= W; x += 16) { var y = y0 + Math.sin(x * 0.004 + t * (0.4 + k * 0.2) + k) * H * (0.06 + beat * 0.05); x === 0 ? c.moveTo(x, y) : c.lineTo(x, y); }
      c.lineTo(W, H); c.lineTo(0, H); c.closePath();
      c.fillStyle = (k === 1 ? P[2] : P[1]) + '22'; c.fill();
    }
    c.restore();
  };
  V.Scene.prototype.starfield = function (t, P, beat) {
    var c = this.c, W = this.cv.width, H = this.cv.height;
    this.stars.forEach(function (s) {
      var x = ((s.x + t * 0.01 * s.z) % 1) * W, y = s.y * H, r = (1 + s.z * 2) * (1 + beat * 0.8);
      c.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * s.z + s.p)); c.fillStyle = P[3]; c.beginPath(); c.arc(x, y, r, 0, 6.28); c.fill();
    }); c.globalAlpha = 1;
  };
  V.Scene.prototype.bars = function (freq, P, W, H) {
    if (!freq) return; var c = this.c, n = 48, bw = W / n, base = H * 0.86;
    for (var i = 0; i < n; i++) { var v = freq[Math.floor(i * freq.length / n / 2)] / 255, h = v * H * 0.16; c.fillStyle = i % 2 ? P[2] : P[3]; c.globalAlpha = 0.55; c.fillRect(i * bw + bw * 0.2, base - h, bw * 0.6, h); }
    c.globalAlpha = 1;
  };
  function wrap(c, text, maxW) {
    var words = String(text).split(' '), lines = [], cur = '';
    words.forEach(function (w) { var t2 = cur ? cur + ' ' + w : w; if (c.measureText(t2).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t2; });
    if (cur) lines.push(cur);
    var out = []; lines.forEach(function (l) { while (c.measureText(l).width > maxW && l.length > 2) { var cut = l.length - 1; while (cut > 1 && c.measureText(l.slice(0, cut)).width > maxW) cut--; out.push(l.slice(0, cut)); l = l.slice(cut); } out.push(l); });
    return out;
  }
  V.wrap = wrap;
  V.Scene.prototype.text = function (txt, y, size, color, alpha, weight) {
    var c = this.c, W = this.cv.width; c.save(); c.globalAlpha = alpha; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = (weight || 800) + ' ' + size + 'px "Pretendard","Noto Sans KR",system-ui,sans-serif';
    var ls = wrap(c, txt, W * 0.86); var lh = size * 1.25, y0 = y - (ls.length - 1) * lh / 2;
    ls.forEach(function (l, i) { c.lineWidth = Math.max(3, size * 0.12); c.strokeStyle = 'rgba(0,0,0,.55)'; c.strokeText(l, W / 2, y0 + i * lh); c.fillStyle = color; c.fillText(l, W / 2, y0 + i * lh); });
    c.restore();
  };
  V.Scene.prototype.titleCard = function (t, P) {
    var H = this.cv.height, a = Math.min(1, t / 0.6) * Math.min(1, (3.2 - t) / 0.6);
    this.text(this.o.title, H * 0.45, Math.round(H * 0.085), P[3], a, 900);
    if (this.o.sub) this.text(this.o.sub, H * 0.58, Math.round(H * 0.035), P[2], a, 600);
  };
  V.Scene.prototype.lyric = function (t, P, beat) {
    var c = this.c, W = this.cv.width, H = this.cv.height, x = this.lineAt(t), o = this.o, fs = o.fontScale || 1, st = o.lyricStyle || 'center';
    if (!x.cur) return;
    var f = (t - x.cur.t) / Math.max(0.5, x.cur.end - x.cur.t), a = Math.min(1, f * 6) * Math.min(1, (1 - f) * 6), chorus = x.cur.sec === 'chorus';
    if (st === 'bottom') {
      var sz = Math.round(H * 0.045 * fs); c.save(); c.font = '800 ' + sz + 'px "Pretendard","Noto Sans KR",system-ui,sans-serif';
      var ls = wrap(c, x.cur.text, W * 0.84), lh = sz * 1.3, bh = ls.length * lh + sz * 0.6, y0 = H * 0.86 - bh;
      c.globalAlpha = a * 0.55; c.fillStyle = '#000'; c.fillRect(W * 0.06, y0, W * 0.88, bh); c.restore();
      this.text(x.cur.text, y0 + bh / 2, sz, '#fff', a, 800);
      return;
    }
    var size = Math.round(H * (chorus ? 0.07 : 0.058) * fs * (1 + beat * 0.04));
    if (st === 'karaoke') {
      c.save(); c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = '900 ' + size + 'px "Pretendard","Noto Sans KR",system-ui,sans-serif';
      var lines = wrap(c, x.cur.text, W * 0.86), lh2 = size * 1.25, yy = H * 0.5 - (lines.length - 1) * lh2 / 2;
      var total = lines.reduce(function (s2, l) { return s2 + c.measureText(l).width; }, 0), done = total * Math.min(1, Math.max(0, (t - x.cur.t) / Math.max(0.5, (x.cur.end - x.cur.t) * 0.9))), acc = 0;
      lines.forEach(function (l, i) {
        var w = c.measureText(l).width, lx = (W - w) / 2, y = yy + i * lh2;
        c.globalAlpha = a; c.lineWidth = Math.max(3, size * 0.12); c.strokeStyle = 'rgba(0,0,0,.6)'; c.strokeText(l, lx, y);
        c.fillStyle = 'rgba(255,255,255,.55)'; c.fillText(l, lx, y);
        var fill = Math.max(0, Math.min(w, done - acc)); if (fill > 0) { c.save(); c.beginPath(); c.rect(lx, y - size, fill, size * 2); c.clip(); c.fillStyle = P[2] === '#ffffff' ? '#FFD84D' : '#FFD84D'; c.fillText(l, lx, y); c.restore(); }
        acc += w;
      });
      c.restore();
    } else this.text(x.cur.text, H * 0.5, size, P[3], a, chorus ? 900 : 800);
    if (st !== 'karaoke' && x.nxt && x.nxt.t - x.cur.end < 0.5) this.text(x.nxt.text, H * 0.62, Math.round(H * 0.032 * fs), P[2], a * 0.65, 600);
  };
  V.Scene.prototype.endCard = function (t, P) {
    var H = this.cv.height, a = Math.min(1, t / 0.5);
    this.text(this.o.title, H * 0.38, Math.round(H * 0.06), P[3], a, 900);
    if (this.o.endcard) {
      this.text('무료로 나도 만들기', H * 0.52, Math.round(H * 0.045), P[2], a, 800);
      this.text('baroapp.kr/music', H * 0.62, Math.round(H * 0.05), P[3], a, 900);
    }
  };

  /* 섬네일 */
  V.thumb = function (cv, o, img) {
    var c = cv.getContext('2d'), W = cv.width, H = cv.height, P = PAL[o.palette] || PAL.night;
    var iw = img && (img.videoWidth || img.naturalWidth || img.width), ih = img && (img.videoHeight || img.naturalHeight || img.height);
    if (img && iw && ih) { var s = Math.max(W / iw, H / ih); c.drawImage(img, (W - iw * s) / 2, (H - ih * s) / 2, iw * s, ih * s); c.fillStyle = 'rgba(0,0,0,.38)'; c.fillRect(0, 0, W, H); }
    else { var g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, P[0]); g.addColorStop(0.55, P[1]); g.addColorStop(1, P[2]); c.fillStyle = g; c.fillRect(0, 0, W, H);
      var sc = new V.Scene(cv, { title: o.title, style: 'aurora', timing: { lines: [] }, palette: o.palette }); sc.aurora(2, P, 0.3); sc.starfield(3, P, 0.2); }
    var big = Math.round(Math.min(W, H) * (W > H ? 0.15 : 0.11));
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 ' + big + 'px "Pretendard","Noto Sans KR",system-ui,sans-serif';
    var ls = wrap(c, o.hook || o.title, W * 0.88).slice(0, 3), lh = big * 1.15, y0 = H * 0.46 - (ls.length - 1) * lh / 2;
    ls.forEach(function (l, i) { c.lineWidth = big * 0.16; c.strokeStyle = '#000'; c.strokeText(l, W / 2, y0 + i * lh); c.fillStyle = i === 0 ? '#FFD84D' : '#fff'; c.fillText(l, W / 2, y0 + i * lh); });
    if (o.sub) { c.font = '800 ' + Math.round(big * 0.36) + 'px system-ui,sans-serif'; c.fillStyle = '#fff'; c.lineWidth = 6; c.strokeStyle = 'rgba(0,0,0,.6)'; c.strokeText(o.sub, W / 2, H * 0.84); c.fillText(o.sub, W / 2, H * 0.84); }
  };
})();
