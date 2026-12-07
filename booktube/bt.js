/* GIP 북튜브 스튜디오 — AI 책방지기(그림 캐릭터)가 책 한 권씩 소개하는 영상을 브라우저에서 만듭니다. */
(function () {
  'use strict';
  var BT = window.GIPBT = {};
  var STORE = 'https://intelcore.kr/';

  BT.storeLink = function (no, medium, first) {
    var q = 'utm_source=youtube&utm_medium=' + (medium || 'booktube') + '&utm_campaign=book' + no;
    return first ? STORE + 'books/' + no + '/?' + q : STORE + '?book=' + no + '&' + q + '#bookstore';
  };

  /* 형식 5가지를 돌려 써서 같은 틀 반복을 피합니다 */
  BT.FORMATS = [
    { id: 'core5', name: '핵심 5가지', hook: function (b) { return '「' + b.title + '」, 딱 5가지만 기억하세요'; } },
    { id: 'myth', name: '오해 바로잡기', hook: function (b) { return '많은 사람이 착각하는 것 — 「' + b.title + '」'; } },
    { id: 'scene', name: '한 장면 이야기', hook: function (b) { return '어느 월요일 아침, ' + b.sub; } },
    { id: 'qa', name: '질문과 답', hook: function (b) { return '질문 하나. ' + b.sub + '?'; } },
    { id: 'check', name: '체크리스트', hook: function (b) { return '지금 바로 점검하세요 — ' + b.title; } }
  ];

  BT.book = function (raw, themes) {
    return { no: raw[0], code: raw[1], title: raw[2], sub: raw[3], mids: raw[4] || [], first: raw[5] === 1, theme: themes[raw[6]] || '', ti: raw[6], bg: raw[7] || '#1E293B', ac: raw[8] || '#F5C451', series: raw[9] || '' };
  };

  /* 기본 대본(클로드 대본이 없을 때) — 책 정보만으로 만든 뼈대 */
  BT.draft = function (b, fmt, prev, next, kind) {
    var F = BT.FORMATS.filter(function (f) { return f.id === fmt; })[0] || BT.FORMATS[0];
    var ch = b.mids.slice(0, 5).map(function (m, i) {
      return { title: (i + 1) + '. ' + m, lines: kind === 'long' ? [m + ' — 이 책 ' + (i + 1) + '장에서 다룹니다.', '자세한 방법과 사례는 책에서 확인하세요.'] : ['책 ' + (i + 1) + '장의 핵심입니다.'] };
    });
    return {
      book: b.no, format: F.id,
      hook: F.hook(b),
      intro: (prev ? '지난 시간 「' + prev.title + '」에 이어, ' : '') + '오늘의 책은 「' + b.title + '」. ' + b.sub + '.',
      chapters: ch,
      author: '저자 한마디: (대표님의 실제 한 줄 — 칼럼·경험에서 직접 적어 주세요)',
      cta: '책 번호 ' + b.no + '번 「' + b.title + '」 — 설명란 링크에서 바로 보실 수 있습니다.',
      next: next ? '다음 시간: 「' + next.title + '」' : ''
    };
  };

  BT.normalize = function (o, b) {
    o = o || {};
    var ch = (o.chapters || []).map(function (c, i) {
      if (typeof c === 'string') c = { title: c, lines: [] };
      return { title: String(c.title || ('챕터 ' + (i + 1))), lines: (c.lines || c.points || []).map(String).filter(Boolean).slice(0, 6) };
    }).slice(0, 7);
    return { book: o.book || b.no, format: o.format || 'core5', hook: String(o.hook || b.title), intro: String(o.intro || ''), chapters: ch, author: String(o.author || ''), cta: String(o.cta || ''), next: String(o.next || '') };
  };

  /* 화면 흐름: 훅 → 표지 → 챕터들 → 저자 한마디 → 구매 안내 → 끝 */
  BT.timeline = function (sc, narr) {
    var t = 0, segs = [], subs = [];
    function rd(s) { return Math.max(2.2, s.length * 0.13 + 0.8); }
    function seg(kind, d, data, lines) {
      var s = { kind: kind, t0: t, t1: t + d, data: data };
      segs.push(s);
      if (lines && lines.length) {
        var each = d / lines.length;
        lines.forEach(function (ln, i) { subs.push({ t: t + i * each, end: t + (i + 1) * each, text: ln }); });
      }
      t += d;
    }
    seg('hook', Math.max(3, rd(sc.hook)), null, [sc.hook]);
    seg('cover', Math.max(4, rd(sc.intro)), null, sc.intro ? [sc.intro] : []);
    sc.chapters.forEach(function (c, i) {
      var lines = [c.title].concat(c.lines);
      var d = lines.reduce(function (a, l) { return a + rd(l); }, 0);
      seg('chap', d, { i: i, c: c }, lines);
    });
    if (sc.author) seg('author', Math.max(4, rd(sc.author)), null, [sc.author]);
    seg('cta', Math.max(5, rd(sc.cta)), null, [sc.cta].concat(sc.next ? [sc.next] : []));
    seg('end', 3.5, null, []);
    var total = t;
    if (narr && narr > total) {           // 녹음이 더 길면 그 길이에 맞춰 늘립니다
      var k = narr / total;
      segs.forEach(function (s) { s.t0 *= k; s.t1 *= k; });
      subs.forEach(function (s) { s.t *= k; s.end *= k; });
      total = narr;
    }
    return { segs: segs, subs: subs, end: total };
  };

  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function stamp(s) { var ms = Math.round(s * 1000); return pad(Math.floor(ms / 3600000), 2) + ':' + pad(Math.floor(ms / 60000) % 60, 2) + ':' + pad(Math.floor(ms / 1000) % 60, 2) + ',' + pad(ms % 1000, 3); }
  BT.srt = function (subs) { return subs.map(function (s, i) { return (i + 1) + '\n' + stamp(s.t) + ' --> ' + stamp(s.end) + '\n' + s.text + '\n'; }).join('\n'); };
  BT.chapters = function (TL) {
    var out = [], mm = function (s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + pad(s % 60, 2); };
    TL.segs.forEach(function (g) {
      if (g.kind === 'hook') out.push('0:00 시작');
      else if (g.kind === 'chap') out.push(mm(g.t0) + ' ' + g.data.c.title.replace(/^\d+\.\s*/, ''));
      else if (g.kind === 'author') out.push(mm(g.t0) + ' 저자 한마디');
      else if (g.kind === 'cta') out.push(mm(g.t0) + ' 책 보러 가기');
    });
    return out;
  };

  function wrap(c, text, maxW) {
    var out = [], line = '';
    String(text).split(/(\s+)/).forEach(function (w) {
      var test = line + w;
      if (c.measureText(test).width > maxW && line.trim()) { out.push(line.trim()); line = w.trim(); }
      else line = test;
      while (c.measureText(line).width > maxW && line.length > 1) {
        var k = line.length - 1; while (k > 1 && c.measureText(line.slice(0, k)).width > maxW) k--;
        out.push(line.slice(0, k)); line = line.slice(k);
      }
    });
    if (line.trim()) out.push(line.trim());
    return out;
  }
  BT.wrap = wrap;

  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

  /* 책 표지(이미지가 없을 때 색으로 그림) */
  BT.drawCover = function (c, b, x, y, w, img) {
    var h = w * 1.5;
    c.save();
    c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = w * 0.12; c.shadowOffsetY = w * 0.05;
    c.fillStyle = b.bg; rr(c, x, y, w, h, w * 0.03); c.fill();
    c.shadowColor = 'transparent';
    c.save(); rr(c, x, y, w, h, w * 0.03); c.clip();
    if (img) { c.drawImage(img, x, y, w, h); }
    else {
      c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x, y, w * 0.04, h);
      c.strokeStyle = b.ac; c.globalAlpha = 0.35; c.lineWidth = w * 0.07; c.beginPath(); c.arc(x + w * 0.95, y + h * 0.72, w * 0.32, 0, 7); c.stroke(); c.globalAlpha = 1;
      c.fillStyle = '#fff'; c.font = '700 ' + Math.round(w * 0.045) + 'px sans-serif'; c.textBaseline = 'top';
      c.fillText((b.series.split('—')[0] || b.theme).trim().slice(0, 18), x + w * 0.09, y + h * 0.06);
      c.fillStyle = b.ac; c.fillRect(x + w * 0.09, y + h * 0.1, w * 0.82, Math.max(2, w * 0.008));
      c.fillStyle = '#fff'; c.font = '900 ' + Math.round(w * 0.1) + 'px sans-serif';
      wrap(c, b.title, w * 0.82).slice(0, 3).forEach(function (l, i) { c.fillText(l, x + w * 0.09, y + h * 0.2 + i * w * 0.125); });
      c.font = '500 ' + Math.round(w * 0.05) + 'px sans-serif'; c.globalAlpha = 0.9;
      wrap(c, b.sub, w * 0.82).slice(0, 3).forEach(function (l, i) { c.fillText(l, x + w * 0.09, y + h * 0.52 + i * w * 0.07); });
      c.globalAlpha = 1; c.font = '800 ' + Math.round(w * 0.055) + 'px sans-serif'; c.fillText('조 찬 우', x + w * 0.09, y + h * 0.88);
      c.font = '700 ' + Math.round(w * 0.04) + 'px sans-serif'; c.fillText('No.' + b.no, x + w * 0.78, y + h * 0.03);
    }
    c.restore(); c.restore();
  };

  /* AI 책방지기 — 실존 인물이 아닌 그림 캐릭터 */
  BT.drawHost = function (c, cx, cy, s, st) {
    var t = st.t, talk = st.level || 0, blink = (t % 4.2) > 4.05;
    c.save(); c.translate(cx, cy + Math.sin(t * 1.6) * s * 0.015);
    // 몸
    c.fillStyle = st.coat || '#1E3A8A'; rr(c, -s * 0.42, s * 0.42, s * 0.84, s * 0.7, s * 0.3); c.fill();
    c.fillStyle = '#F8FAFC'; c.beginPath(); c.moveTo(-s * 0.12, s * 0.42); c.lineTo(0, s * 0.62); c.lineTo(s * 0.12, s * 0.42); c.fill();
    c.fillStyle = st.tie || '#F59E0B'; c.beginPath(); c.moveTo(-s * 0.04, s * 0.48); c.lineTo(s * 0.04, s * 0.48); c.lineTo(s * 0.06, s * 0.66); c.lineTo(0, s * 0.72); c.lineTo(-s * 0.06, s * 0.66); c.fill();
    // 책 한 권(손에 든)
    c.save(); c.translate(s * 0.26, s * 0.62); c.rotate(-0.18); c.fillStyle = st.bookColor || '#B91C1C'; rr(c, 0, 0, s * 0.26, s * 0.34, s * 0.02); c.fill(); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(s * 0.04, s * 0.06, s * 0.17, s * 0.025); c.restore();
    // 머리
    c.fillStyle = '#FCD9B8'; c.beginPath(); c.ellipse(0, 0, s * 0.33, s * 0.38, 0, 0, 7); c.fill();
    c.fillStyle = st.hair || '#1F2937'; c.beginPath(); c.ellipse(0, -s * 0.2, s * 0.35, s * 0.22, 0, Math.PI, 0); c.fill();
    c.beginPath(); c.ellipse(-s * 0.08, -s * 0.24, s * 0.3, s * 0.13, -0.3, 0, 7); c.fill();
    // 안경
    c.strokeStyle = '#111827'; c.lineWidth = s * 0.02;
    [-1, 1].forEach(function (k) { c.beginPath(); c.arc(k * s * 0.13, -s * 0.02, s * 0.085, 0, 7); c.stroke(); });
    c.beginPath(); c.moveTo(-s * 0.045, -s * 0.02); c.lineTo(s * 0.045, -s * 0.02); c.stroke();
    // 눈
    c.fillStyle = '#111827';
    [-1, 1].forEach(function (k) { if (blink) c.fillRect(k * s * 0.13 - s * 0.03, -s * 0.02, s * 0.06, s * 0.01); else { c.beginPath(); c.arc(k * s * 0.13, -s * 0.02, s * 0.025, 0, 7); c.fill(); } });
    // 볼
    c.fillStyle = 'rgba(244,114,182,.35)'; [-1, 1].forEach(function (k) { c.beginPath(); c.arc(k * s * 0.2, s * 0.1, s * 0.045, 0, 7); c.fill(); });
    // 입(말할 때 움직임)
    var mo = Math.min(1, talk) * s * 0.07;
    c.fillStyle = '#7F1D1D'; c.beginPath(); c.ellipse(0, s * 0.17, s * 0.07, Math.max(s * 0.012, mo), 0, 0, 7); c.fill();
    c.restore();
  };

  BT.Painter = function (cv, book, sc, opt) {
    var c = cv.getContext('2d'), W = cv.width, H = cv.height, V = H > W;
    var u = Math.min(W, H) / 720;
    opt = opt || {};
    this.draw = function (t, TL, level) {
      var seg = TL.segs[0];
      for (var i = 0; i < TL.segs.length; i++) if (t >= TL.segs[i].t0) seg = TL.segs[i];
      var k = Math.min(1, (t - seg.t0) / 0.5);
      // 배경
      var g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0B1220'); g.addColorStop(1, book.bg); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.globalAlpha = 0.08; c.fillStyle = book.ac; for (var r = 0; r < 6; r++) { c.beginPath(); c.arc((r * 0.23 + (t * 0.01) % 1) * W, (0.2 + (r % 3) * 0.3) * H, 120 * u, 0, 7); c.fill(); } c.globalAlpha = 1;
      if (opt.bgimg) { c.globalAlpha = 0.25; var im = opt.bgimg, sr = Math.max(W / im.width, H / im.height); c.drawImage(im, (W - im.width * sr) / 2, (H - im.height * sr) / 2, im.width * sr, im.height * sr); c.globalAlpha = 1; }
      // 표지(장면별 위치)
      var cw = V ? W * 0.5 : W * 0.24, cx = V ? (W - cw) / 2 : W * 0.08, cy = V ? H * 0.12 : H * 0.18;
      if (seg.kind === 'chap' || seg.kind === 'author') { cw = V ? W * 0.26 : W * 0.15; cx = V ? W * 0.06 : W * 0.05; cy = V ? H * 0.06 : H * 0.08; }
      if (seg.kind !== 'hook') { c.globalAlpha = seg.kind === 'cover' ? k : 1; BT.drawCover(c, book, cx, cy, cw, opt.cover); c.globalAlpha = 1; }
      // 본문 글자
      c.textBaseline = 'top'; c.fillStyle = '#fff';
      var tx = V ? W * 0.08 : (seg.kind === 'cover' ? W * 0.4 : W * 0.24), tw = V ? W * 0.84 : W * (seg.kind === 'cover' ? 0.5 : 0.5), ty;
      if (seg.kind === 'hook') {
        c.font = '900 ' + Math.round(56 * u) + 'px sans-serif'; ty = H * 0.3;
        wrap(c, sc.hook, W * 0.84).slice(0, 4).forEach(function (l, i) { c.globalAlpha = k; c.fillText(l, W * 0.08, ty + i * 70 * u); });
        c.globalAlpha = 1; c.font = '700 ' + Math.round(24 * u) + 'px sans-serif'; c.fillStyle = book.ac; c.fillText('AI 책방지기의 책 한 권', W * 0.08, ty - 44 * u);
      } else if (seg.kind === 'cover') {
        ty = V ? H * 0.12 + cw * 1.5 + 30 * u : H * 0.24;
        c.font = '700 ' + Math.round(22 * u) + 'px sans-serif'; c.fillStyle = book.ac; c.fillText('No.' + book.no + ' · ' + (book.series.split('—')[0] || book.theme).trim(), tx, ty);
        c.fillStyle = '#fff'; c.font = '900 ' + Math.round(48 * u) + 'px sans-serif';
        wrap(c, book.title, tw).slice(0, 2).forEach(function (l, i) { c.fillText(l, tx, ty + 36 * u + i * 58 * u); });
        c.font = '500 ' + Math.round(26 * u) + 'px sans-serif'; c.globalAlpha = 0.9;
        wrap(c, book.sub, tw).slice(0, 3).forEach(function (l, i) { c.fillText(l, tx, ty + 160 * u + i * 36 * u); }); c.globalAlpha = 1;
      } else if (seg.kind === 'chap') {
        var ch = seg.data.c; ty = V ? H * 0.06 + cw * 1.5 + 34 * u : H * 0.12;
        var tX = V ? W * 0.08 : W * 0.24;
        c.font = '800 ' + Math.round(20 * u) + 'px sans-serif'; c.fillStyle = book.ac; c.fillText('CHAPTER ' + (seg.data.i + 1) + ' / ' + sc.chapters.length, V ? cx + cw + 20 * u : tX, V ? cy + 10 * u : ty);
        c.fillStyle = '#fff'; c.font = '900 ' + Math.round(40 * u) + 'px sans-serif';
        var tl = wrap(c, ch.title.replace(/^\d+\.\s*/, ''), V ? W * 0.84 : W * 0.66);
        tl.slice(0, 2).forEach(function (l, i) { c.fillText(l, tX, ty + 34 * u + i * 50 * u); });
        var by = ty + 34 * u + Math.min(2, tl.length) * 50 * u + 24 * u;
        c.font = '600 ' + Math.round(26 * u) + 'px sans-serif';
        var shown = Math.max(1, Math.ceil((t - seg.t0) / ((seg.t1 - seg.t0) / (ch.lines.length + 1))) - 1);
        ch.lines.slice(0, shown).forEach(function (ln, i) {
          var ls = wrap(c, ln, (V ? W * 0.78 : W * 0.58));
          c.fillStyle = book.ac; c.beginPath(); c.arc(tX + 8 * u, by + 15 * u, 6 * u, 0, 7); c.fill(); c.fillStyle = '#fff';
          ls.slice(0, 3).forEach(function (l, j) { c.fillText(l, tX + 26 * u, by + j * 34 * u); });
          by += Math.min(3, ls.length) * 34 * u + 16 * u;
        });
      } else if (seg.kind === 'author') {
        ty = V ? H * 0.38 : H * 0.3; var aX = V ? W * 0.08 : W * 0.24;
        c.font = '800 ' + Math.round(22 * u) + 'px sans-serif'; c.fillStyle = book.ac; c.fillText('저자 한마디', aX, ty);
        c.fillStyle = '#fff'; c.font = '700 ' + Math.round(34 * u) + 'px sans-serif';
        wrap(c, sc.author.replace(/^저자 한마디[:：]\s*/, ''), V ? W * 0.84 : W * 0.6).slice(0, 5).forEach(function (l, i) { c.fillText(l, aX, ty + 44 * u + i * 46 * u); });
      } else if (seg.kind === 'cta') {
        ty = V ? H * 0.12 + cw * 1.5 + 30 * u : H * 0.22;
        c.font = '900 ' + Math.round(40 * u) + 'px sans-serif'; c.fillStyle = '#fff';
        wrap(c, '책은 설명란 링크에서', tw).forEach(function (l, i) { c.fillText(l, tx, ty + i * 50 * u); });
        c.font = '700 ' + Math.round(26 * u) + 'px sans-serif'; c.fillStyle = book.ac; c.fillText('책 번호 ' + book.no + ' · 전자책 · 소장판', tx, ty + 64 * u);
        c.fillStyle = '#E2E8F0'; c.font = '600 ' + Math.round(22 * u) + 'px sans-serif';
        wrap(c, 'intelcore.kr 북스토어 → 가격을 누르면 장바구니', tw).forEach(function (l, i) { c.fillText(l, tx, ty + 108 * u + i * 30 * u); });
        if (sc.next) { c.fillStyle = '#fff'; c.font = '800 ' + Math.round(24 * u) + 'px sans-serif'; wrap(c, sc.next, tw).slice(0, 2).forEach(function (l, i) { c.fillText(l, tx, ty + 190 * u + i * 32 * u); }); }
      } else if (seg.kind === 'end') {
        c.textAlign = 'center'; c.font = '900 ' + Math.round(40 * u) + 'px sans-serif'; c.fillStyle = '#fff'; c.fillText('구독하고 다음 책도 함께', W / 2, H * 0.4);
        c.font = '600 ' + Math.round(24 * u) + 'px sans-serif'; c.fillStyle = '#CBD5E1'; c.fillText('더 자세한 기사는 thedailymoney.com에서 확인', W / 2, H * 0.4 + 60 * u); c.textAlign = 'left';
      }
      // 진행자
      var hs = V ? W * 0.34 : H * 0.36, hx = V ? W * 0.78 : W * 0.86, hy = V ? H * 0.74 : H * 0.62;
      if (seg.kind === 'hook' || seg.kind === 'end') { hs *= 1.15; }
      BT.drawHost(c, hx, hy, hs, { t: t, level: level, coat: opt.coat, tie: book.ac, bookColor: book.bg, hair: opt.hair });
      c.font = '800 ' + Math.round(16 * u) + 'px sans-serif'; c.fillStyle = 'rgba(255,255,255,.85)'; c.textAlign = 'center'; c.fillText(opt.hostName || 'AI 책방지기', hx, hy + hs * 1.16); c.textAlign = 'left';
      // 자막
      var sub = null; TL.subs.forEach(function (s) { if (t >= s.t && t < s.end) sub = s; });
      if (sub && opt.captions !== false && (seg.kind === 'cover')) {
        c.font = '700 ' + Math.round(26 * u * (opt.fs || 1)) + 'px sans-serif';
        var ls = wrap(c, sub.text, W * (V ? 0.86 : 0.6)).slice(0, 3), lh = 36 * u * (opt.fs || 1), bh = ls.length * lh + 22 * u, byy = H - bh - (V ? H * 0.04 : 30 * u), bx = V ? W * 0.05 : W * 0.06, bw = W * (V ? 0.9 : 0.64);
        if (V) byy = H * 0.9 - bh;
        c.fillStyle = 'rgba(0,0,0,.62)'; rr(c, bx, byy, bw, bh, 12 * u); c.fill(); c.fillStyle = '#fff';
        ls.forEach(function (l, i) { c.fillText(l, bx + 18 * u, byy + 12 * u + i * lh); });
      }
      // 표기
      c.font = '700 ' + Math.round(14 * u) + 'px sans-serif'; c.fillStyle = 'rgba(255,255,255,.75)';
      c.fillText('AI로 제작된 영상입니다 · 투자 권유 아님', 16 * u, H - 22 * u);
      c.textAlign = 'right'; c.fillText(opt.mark || 'intelcore.kr 북스토어', W - 16 * u, 14 * u); c.textAlign = 'left';
    };
  };

  BT.thumb = function (cv, book, hook, cover) {
    var c = cv.getContext('2d'), W = cv.width, H = cv.height, V = H > W, u = Math.min(W, H) / 720;
    var g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0B1220'); g.addColorStop(1, book.bg); c.fillStyle = g; c.fillRect(0, 0, W, H);
    var cw = V ? W * 0.56 : W * 0.3; BT.drawCover(c, book, V ? (W - cw) / 2 : W * 0.06, V ? H * 0.08 : H * 0.1, cw, cover);
    c.fillStyle = '#fff'; c.font = '900 ' + Math.round((V ? 64 : 70) * u) + 'px sans-serif'; c.textBaseline = 'top';
    var x = V ? W * 0.07 : W * 0.42, y = V ? H * 0.62 : H * 0.18, w = V ? W * 0.86 : W * 0.52;
    wrap(c, hook, w).slice(0, 3).forEach(function (l, i) { c.lineWidth = 10 * u; c.strokeStyle = 'rgba(0,0,0,.55)'; c.strokeText(l, x, y + i * 84 * u); c.fillText(l, x, y + i * 84 * u); });
    c.fillStyle = book.ac; c.font = '800 ' + Math.round(30 * u) + 'px sans-serif'; c.fillText('No.' + book.no + ' 「' + book.title + '」', x, y + 270 * u);
    BT.drawHost(c, V ? W * 0.82 : W * 0.9, V ? H * 0.5 : H * 0.72, V ? W * 0.2 : H * 0.3, { t: 0.5, level: 0.6, tie: book.ac, bookColor: book.bg });
  };
})();
