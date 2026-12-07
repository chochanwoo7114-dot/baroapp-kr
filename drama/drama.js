/* GIP K-AI 드라마 스튜디오 — 대본(JSON) + 장면 이미지·영상 + (선택) 대사 녹음·배경음악 → 세로 드라마 영상
   모든 처리는 이용자 기기 안에서. 서버·회원가입·결제 없음 */
(function () {
  'use strict';
  var D = window.GIPDRAMA = {};
  var COLORS = ['#FFD84D', '#7FDBFF', '#FF8FA3', '#B5F28B', '#C9A7FF', '#FFB86B'];

  /* 대본 정리 */
  D.normalize = function (o) {
    o = o || {};
    var scenes = (o.scenes || []).map(function (s, i) {
      var lines = (s.lines || s.dialogue || []).map(function (l) {
        if (typeof l === 'string') { var m = /^([^:：]{1,12})[:：]\s*(.+)$/.exec(l); return m ? { who: m[1].trim(), text: m[2].trim() } : { who: '', text: l.trim() }; }
        return { who: String(l.who || l.speaker || l.character || '').trim(), text: String(l.text || l.line || '').trim() };
      }).filter(function (l) { return l.text; });
      return { no: i + 1, place: String(s.place || s.location || ''), image_prompt: String(s.image_prompt || s.prompt || ''), narration: String(s.narration || ''), lines: lines, duration: +s.duration || 0, mood: String(s.mood || '') };
    });
    return { series: String(o.series || o.title || 'K-AI 드라마'), episode: +o.episode || 1, title: String(o.episode_title || o.title || ''), logline: String(o.logline || ''), next: String(o.next || o.cliffhanger || ''), scenes: scenes };
  };
  function readSec(t) { return Math.max(1.8, String(t).replace(/\s/g, '').length * 0.14 + 0.6); }

  /* 시간표: 장면마다 (녹음 길이, 대사 읽는 시간, 지정 길이) 중 긴 것 */
  D.timeline = function (ep, audios, intro) {
    var t = intro, out = [], subs = [];
    ep.scenes.forEach(function (s, i) {
      var items = []; if (s.narration) items.push({ who: '', text: s.narration, nar: true }); s.lines.forEach(function (l) { items.push(l); });
      var need = items.reduce(function (a, l) { return a + readSec(l.text); }, 0), au = audios[i] ? audios[i].duration + 0.4 : 0;
      var dur = Math.max(3, s.duration || 0, need + 0.6, au), scale = (dur - 0.6) / Math.max(0.1, need), c = t + 0.3;
      items.forEach(function (l) { var d = readSec(l.text) * scale; subs.push({ t: c, end: c + d, who: l.who, text: l.text, nar: !!l.nar, scene: i }); c += d; });
      out.push({ t0: t, t1: t + dur, k: i }); t += dur;
    });
    return { scenes: out, subs: subs, end: t };
  };

  /* 그리기 */
  D.Painter = function (cv, ep, opt) {
    this.cv = cv; this.c = cv.getContext('2d'); this.ep = ep; this.o = opt; this.cur = -1; this.cast = {};
    var self = this, n = 0;
    ep.scenes.forEach(function (s) { s.lines.forEach(function (l) { if (l.who && !(l.who in self.cast)) self.cast[l.who] = COLORS[n++ % COLORS.length]; }); });
  };
  var P = D.Painter.prototype;
  P.media = function (i) { var m = this.o.media; return m && m.length ? m[i % m.length] : null; };
  P.switchTo = function (k) {
    var prev = this.media(this.cur), next = this.media(k);
    if (prev && prev.type === 'vid' && prev !== next) try { prev.el.pause(); } catch (e) {}
    if (next && next.type === 'vid' && this.o.running) try { next.el.currentTime = 0; next.el.play().catch(function () {}); } catch (e) {}
    this.cur = k;
  };
  P.stop = function () { (this.o.media || []).forEach(function (m) { if (m.type === 'vid') try { m.el.pause(); } catch (e) {} }); };
  P.bg = function (m, f, k) {
    var c = this.c, W = this.cv.width, H = this.cv.height;
    if (!m) { var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141a2e'); g.addColorStop(1, '#05070f'); c.fillStyle = g; c.fillRect(0, 0, W, H); return; }
    var el = m.el, iw = el.videoWidth || el.naturalWidth, ih = el.videoHeight || el.naturalHeight; if (!iw) return;
    var z = m.type === 'img' ? 1.05 + 0.12 * f : 1, s = Math.max(W / iw, H / ih) * z, dx = m.type === 'img' ? ((k % 3) - 1) * W * 0.04 * f : 0, dy = m.type === 'img' ? (k % 2 ? -1 : 1) * H * 0.015 * f : 0;
    c.drawImage(el, (W - iw * s) / 2 + dx, (H - ih * s) / 2 + dy, iw * s, ih * s);
  };
  function wrap(c, t, w) { return window.GIPMV.wrap(c, t, w); }
  P.box = function (x, y, w, h, r, fill) { var c = this.c; c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); c.fillStyle = fill; c.fill(); };
  P.draw = function (t, TL) {
    var c = this.c, W = this.cv.width, H = this.cv.height, ep = this.ep, o = this.o, intro = o.intro;
    var k = 0; TL.scenes.forEach(function (s, i) { if (t >= s.t0) k = i; });
    var sc = TL.scenes[k] || { t0: 0, t1: 1 };
    if (t >= intro && k !== this.cur && t < TL.end) this.switchTo(k);
    var f = Math.min(1, Math.max(0, (t - sc.t0) / Math.max(0.1, sc.t1 - sc.t0)));
    this.bg(t < intro ? this.media(0) : this.media(k), t < intro ? 0 : f, k);
    /* 장면 전환 페이드 */
    var fade = Math.min(1, Math.min(t - sc.t0, sc.t1 - t) / 0.35); if (t >= intro && t < TL.end && fade < 1) { c.fillStyle = 'rgba(0,0,0,' + (1 - Math.max(0, fade)) * 0.8 + ')'; c.fillRect(0, 0, W, H); }
    /* 영화 느낌 위아래 띠 + 아래쪽 어둡게 */
    var g = c.createLinearGradient(0, H * 0.55, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.75)'); c.fillStyle = g; c.fillRect(0, H * 0.55, W, H * 0.45);
    if (o.bars) { c.fillStyle = '#000'; var bh = H * 0.06; c.fillRect(0, 0, W, bh); c.fillRect(0, H - bh, W, bh); }
    var u = Math.min(W, H);
    if (t < intro) { this.titleCard(t, intro); }
    else if (t >= TL.end) { this.endCard(t - TL.end); }
    else {
      /* 장소 자막 */
      var s = ep.scenes[k]; if (s && s.place && t - sc.t0 < 2.2) { c.font = '700 ' + Math.round(u * 0.032) + 'px "Pretendard","Noto Sans KR",system-ui,sans-serif'; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillStyle = 'rgba(255,255,255,.9)'; c.fillText('📍 ' + s.place, u * 0.05, H * (o.bars ? 0.08 : 0.04)); }
      var sub = null; TL.subs.forEach(function (x) { if (t >= x.t && t < x.end) sub = x; });
      if (sub) this.subtitle(sub, t);
    }
    /* 시리즈 표시·AI 표기 */
    c.textBaseline = 'alphabetic'; c.font = '600 ' + Math.round(u * 0.022) + 'px system-ui,sans-serif';
    if (o.disclose) { c.textAlign = 'left'; c.fillStyle = 'rgba(255,255,255,.7)'; c.fillText('AI로 제작된 영상입니다', u * 0.04, H - (o.bars ? H * 0.065 : u * 0.03)); }
    if (o.mark) { c.textAlign = 'right'; c.fillStyle = 'rgba(255,255,255,.7)'; c.fillText(o.channel || 'baroapp.kr/drama', W - u * 0.04, H - (o.bars ? H * 0.065 : u * 0.03)); }
  };
  P.subtitle = function (sub, t) {
    var c = this.c, W = this.cv.width, H = this.cv.height, u = Math.min(W, H), a = Math.min(1, (t - sub.t) / 0.2, (sub.end - t) / 0.2);
    var size = Math.round(u * (sub.nar ? 0.042 : 0.05) * (this.o.fontScale || 1));
    c.save(); c.globalAlpha = Math.max(0, a); c.font = (sub.nar ? '500 italic ' : '800 ') + size + 'px "Pretendard","Noto Sans KR",system-ui,sans-serif';
    var lines = wrap(c, sub.text, W * 0.84), lh = size * 1.3, bh = lines.length * lh + size * 0.9, y0 = H * (this.o.bars ? 0.86 : 0.9) - bh;
    if (!sub.nar) this.box(W * 0.06, y0, W * 0.88, bh, size * 0.4, 'rgba(10,12,24,.72)');
    if (sub.who) { var col = this.cast[sub.who] || '#FFD84D'; c.font = '900 ' + Math.round(size * 0.7) + 'px system-ui,sans-serif'; var tw = c.measureText(sub.who).width + size * 0.8; this.box(W * 0.08, y0 - size * 0.55, tw, size * 1.0, size * 0.3, col); c.fillStyle = '#111'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(sub.who, W * 0.08 + size * 0.4, y0 - size * 0.05); }
    c.font = (sub.nar ? '500 italic ' : '800 ') + size + 'px "Pretendard","Noto Sans KR",system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    lines.forEach(function (l, i) { var y = y0 + size * 0.45 + lh * (i + 0.5); c.lineWidth = size * 0.14; c.strokeStyle = 'rgba(0,0,0,.7)'; c.strokeText(l, W / 2, y); c.fillStyle = sub.nar ? '#e8e3d0' : '#fff'; c.fillText(l, W / 2, y); });
    c.restore();
  };
  P.center = function (txt, y, size, col, a, weight) {
    var c = this.c, W = this.cv.width; c.save(); c.globalAlpha = a; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = (weight || 900) + ' ' + size + 'px "Pretendard","Noto Sans KR",system-ui,sans-serif';
    var ls = wrap(c, txt, W * 0.86), lh = size * 1.2, y0 = y - (ls.length - 1) * lh / 2;
    ls.forEach(function (l, i) { c.lineWidth = size * 0.14; c.strokeStyle = 'rgba(0,0,0,.75)'; c.strokeText(l, W / 2, y0 + i * lh); c.fillStyle = col; c.fillText(l, W / 2, y0 + i * lh); }); c.restore();
  };
  P.titleCard = function (t, intro) {
    var H = this.cv.height, u = Math.min(this.cv.width, H), a = Math.min(1, t / 0.5, (intro - t) / 0.4), ep = this.ep;
    this.c.fillStyle = 'rgba(0,0,0,.45)'; this.c.fillRect(0, 0, this.cv.width, H);
    this.center(ep.series, H * 0.4, Math.round(u * 0.085), '#fff', a);
    this.center(ep.episode + '화' + (ep.title ? ' · ' + ep.title : ''), H * 0.52, Math.round(u * 0.045), '#FFD84D', a, 800);
    if (this.o.hook) this.center(this.o.hook, H * 0.25, Math.round(u * 0.05), '#FFD84D', a, 900);
  };
  P.endCard = function (t) {
    var H = this.cv.height, u = Math.min(this.cv.width, H), a = Math.min(1, t / 0.5), ep = this.ep;
    this.c.fillStyle = 'rgba(0,0,0,' + 0.6 * a + ')'; this.c.fillRect(0, 0, this.cv.width, H);
    this.center('다음 화에 계속', H * 0.34, Math.round(u * 0.07), '#fff', a);
    if (ep.next) this.center(ep.next, H * 0.46, Math.round(u * 0.042), '#FFD84D', a, 800);
    this.center('구독하고 ' + (ep.episode + 1) + '화 알림 받기', H * 0.6, Math.round(u * 0.04), '#fff', a, 700);
    if (this.o.cta) this.center('무료로 나도 만들기 · baroapp.kr/drama', H * 0.7, Math.round(u * 0.03), 'rgba(255,255,255,.85)', a, 600);
  };

  /* SRT */
  function fmt(t) { var ms = Math.round(t * 1000); return String(Math.floor(ms / 3600000)).padStart(2, '0') + ':' + String(Math.floor(ms / 60000) % 60).padStart(2, '0') + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0') + ',' + String(ms % 1000).padStart(3, '0'); }
  D.srt = function (subs) { return subs.map(function (s, i) { return (i + 1) + '\n' + fmt(s.t) + ' --> ' + fmt(s.end) + '\n' + (s.who ? s.who + ': ' : '') + s.text + '\n'; }).join('\n'); };
})();
