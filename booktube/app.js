(function () {
  'use strict';
  var BT = window.GIPBT, M = window.GIPMUSIC, $ = function (i) { return document.getElementById(i); }, cv = $('cv');
  var S = { D: null, book: null, prev: null, next: null, sc: null, TL: null, voice: null, bg: null, bgm: null, playing: null };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
  function toast(s) { if (window.BARO && BARO.toast) BARO.toast(s); }
  function copy(t, msg, open) {
    var ok = function () { toast(msg); if (open) window.open('https://claude.ai/new', '_blank', 'noopener'); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () { window.prompt('복사해서 쓰세요', t); }); else window.prompt('복사해서 쓰세요', t);
  }
  function dl(b, n) { var u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = n; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 8000); }
  function safe(s) { return M && M.safeName ? M.safeName(s) : String(s).replace(/[^\w가-힣 .-]/g, '').trim(); }

  function byNo(n) { var r = null; S.D.books.forEach(function (b) { if (b[0] === n) r = b; }); return r ? BT.book(r, S.D.themes) : null; }
  function size() { var long = $('kind').value === 'long'; cv.width = long ? 1280 : 720; cv.height = long ? 720 : 1280; }

  function pickBook() {
    if (!S.D) return;
    var n = Math.max(1, Math.min(S.D.books.length, parseInt($('bno').value, 10) || 1));
    S.book = byNo(n); S.prev = byNo(n - 1); S.next = byNo(n + 1);
    if (S.next && S.next.ti !== S.book.ti) S.next = null;
    if (S.prev && S.prev.ti !== S.book.ti) S.prev = null;
    $('theme').value = S.book.ti;
    $('fmt').value = BT.FORMATS[(n - 1) % BT.FORMATS.length].id;
    $('bkinfo').innerHTML = '<span style="display:inline-block;width:38px;height:56px;border-radius:4px;background:' + S.book.bg + ';box-shadow:inset 3px 0 0 ' + S.book.ac + '"></span><div><b>No.' + S.book.no + ' 「' + esc(S.book.title) + '」</b>' + (S.book.first ? ' <small style="background:#F5C451;border-radius:99px;padding:0 6px;font-weight:800">1차</small>' : '') + '<br>' + esc(S.book.sub) + '<br><small>' + esc(S.book.series || S.book.theme) + ' · 형식 자동 선택: ' + BT.FORMATS.filter(function (f) { return f.id === $('fmt').value; })[0].name + '</small></div>';
  }

  // 책 목록이 오기 전에 누른 단추는 안내만 하고 멈춘다
  ['click', 'change', 'input'].forEach(function (t) { document.addEventListener(t, function (e) { if (S.D || !e.target.closest || !e.target.closest('main') || e.target.closest('a')) return; e.stopPropagation(); $('status').textContent = '책 목록을 불러오는 중입니다. 잠시 뒤 다시 눌러 주세요.'; }, true); });
  function makeDraft() { if (!S.D) return; pickBook(); S.sc = BT.draft(S.book, $('fmt').value, S.prev, S.next, $('kind').value); $('sc').value = JSON.stringify(S.sc, null, 2); apply(); }

  function apply() {
    try {
      var t = $('sc').value, a = t.indexOf('{'), b = t.lastIndexOf('}');
      var o = JSON.parse(t.slice(a, b + 1));
      if (o.book && +o.book !== S.book.no) { $('bno').value = o.book; pickBook(); }
      S.sc = BT.normalize(o, S.book);
      if (!S.sc.chapters.length) throw new Error('챕터가 없어요');
    } catch (e) { toast('대본을 읽지 못했어요: ' + e.message); return; }
    size(); S.TL = BT.timeline(S.sc, S.voice ? S.voice.duration : 0);
    new BT.Painter(cv, S.book, S.sc, opts()).draw(Math.min(S.TL.end - 0.1, (S.TL.segs[1] || S.TL.segs[0]).t0 + 1), S.TL, 0.3);
    ['play', 'rec', 'srt', 'thumb', 'desc'].forEach(function (i) { $(i).disabled = false; });
    $('status').textContent = 'No.' + S.book.no + ' 「' + S.book.title + '」 · ' + ($('kind').value === 'long' ? '롱폼' : '쇼츠') + ' · 약 ' + Math.round(S.TL.end) + '초' + (S.voice ? ' (녹음 길이 기준)' : '');
  }
  function opts() { return { bgimg: S.bg, hostName: 'AI 책방지기', mark: 'intelcore.kr 북스토어' }; }

  function claudePrompt(b, prev, next, fmt) {
    var F = BT.FORMATS.filter(function (f) { return f.id === fmt; })[0] || BT.FORMATS[0];
    return '너는 경제·금융 교양서 북튜브 작가야. 진행자는 실존 인물이 아닌 그림 캐릭터 "AI 책방지기"이고, 책의 저자는 조찬우(40년 경력 경제 기자)야.\n' +
      '책: No.' + b.no + ' 「' + b.title + '」 — ' + b.sub + '\n시리즈: ' + (b.series || b.theme) + '\n목차 핵심 5가지: ' + b.mids.join(' / ') + '\n' +
      (prev ? '지난 영상의 책: 「' + prev.title + '」 (첫 문장에서 한 줄로 이어 줘)\n' : '') + (next ? '다음 영상의 책: 「' + next.title + '」 (마지막에 예고)\n' : '') +
      '형식: ' + F.name + ' — 같은 틀 반복이 되지 않게 이 형식에 맞춰 구성해.\n' +
      '규칙: 책에 없는 사실·통계·수익률을 지어내지 마(모르면 쓰지 마). 특정 종목·상품 매수 권유 금지. 과장 금지. 첫 3초 안에 시청자가 얻을 것을 말해. 문장은 짧게(한 줄 30자 안팎).\n' +
      '저자 한마디는 "(대표님 확인 필요)"라고 표시한 초안 한 줄만 써 줘 — 대표님이 직접 고칠 거야.\n' +
      '출력은 JSON 하나만:\n{"book":' + b.no + ',"format":"' + F.id + '","hook":"","intro":"","chapters":[{"title":"1. ","lines":["",""]}],"author":"저자 한마디: (대표님 확인 필요) ","cta":"책 번호 ' + b.no + '번 「' + b.title + '」 — 설명란 링크에서 바로 보실 수 있습니다.","next":"' + (next ? '다음 시간: 「' + next.title + '」' : '') + '"}\n' +
      '챕터는 5개, 쇼츠용이면 챕터당 lines 1개, 롱폼용이면 3~5개.';
  }

  function geminiPrompt(b, hook) {
    return '유튜브 섬네일용 이미지 1장(16:9)과 쇼츠 표지 1장(9:16)을 만들어 줘.\n주제: 책 「' + b.title + '」 — ' + b.sub + '\n분위기: 고급 경제 다큐멘터리, 색감 ' + b.bg + ' 바탕에 ' + b.ac + ' 포인트, 시네마틱 조명.\n' +
      '반드시: 실존 인물 얼굴 없음, 글자·로고 없음(제목은 내가 따로 얹음), 오른쪽 아래는 캐릭터를 놓을 빈 공간.\n큰 문구(내가 얹을 글): ' + hook;
  }

  function description(b, TL) {
    var link = BT.storeLink(b.no, $('kind').value === 'long' ? 'booktube_long' : 'booktube_short', b.first);
    var title = ($('kind').value === 'long' ? '' : '') + b.title + ' — ' + S.sc.hook.replace(/[「」]/g, '').slice(0, 40) + ' | AI 책방지기 No.' + b.no;
    var d = '📕 이 책 바로 보기·구매: ' + link + '\n\n' + S.sc.intro + '\n\n[챕터]\n' + BT.chapters(TL).join('\n') +
      '\n\n저자: 조찬우(데일리머니 대기자) · 진행: AI 책방지기(그림 캐릭터)\n이 영상은 AI를 활용해 제작했습니다(대본 초안·캐릭터·편집). 저자 한마디와 내용 확인은 사람이 했습니다.\n모든 내용은 정보 제공·교육 목적이며 투자 권유가 아닙니다.\n' +
      (S.next ? '\n▶ 다음 책: 「' + S.next.title + '」\n' : '') + '\n더 자세한 기사는 thedailymoney.com에서 확인\n\n#AI책방지기 #북튜브 #' + b.title.replace(/\s/g, '') + ' #전자책 #경제책';
    var pin = '📌 「' + b.title + '」 전자책·소장판은 여기서: ' + link + '\n가격을 누르면 장바구니에 담기고, 주문 접수 후 안내해 드립니다.';
    return '[제목]\n' + title + '\n\n[설명란]\n' + d + '\n\n[고정 댓글]\n' + pin + '\n\n[업로드 체크]\n· 변경되거나 합성된 콘텐츠: 예\n· 재생목록: ' + (b.series.split('—')[0] || b.theme).trim() + '\n· 끝 화면: 다음 책 영상 + 구독\n· 자막: SRT 업로드';
  }

  function run(mode) {
    if (!S.sc) return; stop(); size(); S.TL = BT.timeline(S.sc, S.voice ? S.voice.duration : 0);
    var ac = new (window.AudioContext || window.webkitAudioContext)(), mix = ac.createGain(), an = ac.createAnalyser(), dest = null, rec = null, chunks = [], mime = '';
    an.fftSize = 512; mix.connect(ac.destination);
    var start = ac.currentTime + 0.25, TL = S.TL, total = TL.end, buf = new Uint8Array(an.fftSize);
    if (S.voice) { var vs = ac.createBufferSource(); vs.buffer = S.voice; vs.connect(mix); vs.connect(an); vs.start(start); }
    if (S.bgm) { var bs = ac.createBufferSource(), bg = ac.createGain(); bs.buffer = S.bgm; bs.loop = true; bs.connect(bg); bg.connect(mix); bg.gain.setValueAtTime(S.voice ? 0.08 : 0.25, start); bg.gain.setTargetAtTime(0.0001, start + total - 1.5, 0.4); bs.start(start); bs.stop(start + total + 0.5); }
    if (mode === 'rec') {
      dest = ac.createMediaStreamDestination(); mix.connect(dest);
      var st = cv.captureStream(30); dest.stream.getAudioTracks().forEach(function (t) { st.addTrack(t); });
      mime = ['video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1', 'video/webm;codecs=vp9,opus', 'video/webm', 'video/mp4'].filter(function (m) { return window.MediaRecorder && MediaRecorder.isTypeSupported(m); })[0];
      if (!mime) { toast('이 브라우저는 녹화를 지원하지 않아요. 크롬을 써 주세요'); ac.close(); return; }
      rec = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: $('kind').value === 'long' ? 8000000 : 6000000 });
      rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      rec.onstop = function () { var ext = mime.indexOf('mp4') >= 0 ? 'mp4' : 'webm', b = new Blob(chunks, { type: mime.split(';')[0] }); dl(b, 'No' + S.book.no + '_' + safe(S.book.title) + '_' + ($('kind').value === 'long' ? '롱폼' : '쇼츠') + '.' + ext); $('status').textContent = '완성! ' + ext.toUpperCase() + ' ' + (b.size / 1048576).toFixed(1) + 'MB'; $('rec').disabled = false; if (window.BARO) BARO.track('use', 'booktube'); };
      rec.start(500);
    }
    var p = new BT.Painter(cv, S.book, S.sc, opts()), P = { ac: ac, rec: rec, stop: false }; S.playing = P;
    (function loop() {
      if (P.stop) return; var t = ac.currentTime - start, lv = 0;
      if (S.voice) { an.getByteTimeDomainData(buf); var sum = 0; for (var i = 0; i < buf.length; i++) { var v = (buf[i] - 128) / 128; sum += v * v; } lv = Math.min(1, Math.sqrt(sum / buf.length) * 6); }
      else { var talking = TL.subs.some(function (s) { return t >= s.t && t < s.end - 0.3; }); lv = talking ? (0.35 + 0.35 * Math.abs(Math.sin(t * 13))) : 0; }
      p.draw(Math.max(0, t), TL, lv); $('pg').style.width = Math.min(100, t / total * 100) + '%';
      if (mode === 'rec') $('status').textContent = '녹화 중… ' + Math.max(0, Math.round(total - t)) + '초 남음';
      if (t > total + 0.3) { fin(P); return; } requestAnimationFrame(loop);
    })();
  }
  function fin(P) { P.stop = true; if (P.rec && P.rec.state !== 'inactive') P.rec.stop(); setTimeout(function () { P.ac.close(); }, 300); if (S.playing === P) S.playing = null; }
  function stop() { if (S.playing) { var P = S.playing; if (P.rec) { P.rec.ondataavailable = null; P.rec.onstop = null; } fin(P); $('rec').disabled = false; } }

  function week() {
    var from = Math.max(1, parseInt($('wkfrom').value, 10) || 1), list = [];
    for (var n = from; n < from + 7; n++) { var b = byNo(n); if (b) list.push(b); }
    return list;
  }
  function weekPrompt() {
    var list = week();
    return '아래 책 ' + list.length + '권의 북튜브 대본을 차례대로 만들어 줘. 각 책마다 아래 형식의 JSON을 하나씩, 총 ' + list.length + '개를 코드 블록으로 따로 출력해. 앞 책과 뒤 책이 자연스럽게 이어지게(지난 책 한 줄 연결 + 다음 책 예고).\n\n' +
      list.map(function (b, i) { var f = BT.FORMATS[(b.no - 1) % BT.FORMATS.length]; return (i + 1) + ') ' + claudePrompt(b, i ? list[i - 1] : byNo(b.no - 1), list[i + 1] || byNo(b.no + 1), f.id).split('\n').slice(1, 5).join(' / ') + ' / 형식: ' + f.name; }).join('\n\n') +
      '\n\n공통 규칙: 진행자는 실존 인물이 아닌 그림 캐릭터 "AI 책방지기". 책에 없는 사실·수익률을 지어내지 말 것. 매수 권유 금지. 저자 한마디는 "(대표님 확인 필요)" 표시한 초안 한 줄.\nJSON 형식: {"book":번호,"format":"","hook":"","intro":"","chapters":[{"title":"1. ","lines":[""]}],"author":"저자 한마디: (대표님 확인 필요) ","cta":"","next":""}';
  }
  function weekCSV() {
    var d0 = $('wkdate').value ? new Date($('wkdate').value + 'T18:00:00') : new Date(Date.now() + 86400000), rows = [['공개일시', '종류', '제목', '파일 이름', '책 번호', '책 링크']];
    week().forEach(function (b, i) {
      var d = new Date(d0.getTime() + i * 86400000), ds = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
      rows.push([ds + ' 18:00', '쇼츠', b.title + ' | AI 책방지기 No.' + b.no, 'No' + b.no + '_' + safe(b.title) + '_쇼츠.mp4', b.no, BT.storeLink(b.no, 'booktube_short', b.first)]);
      rows.push([ds + ' 20:00', '롱폼', b.title + ' 완전 정리 | AI 책방지기 No.' + b.no, 'No' + b.no + '_' + safe(b.title) + '_롱폼.mp4', b.no, BT.storeLink(b.no, 'booktube_long', b.first)]);
    });
    return '﻿' + rows.map(function (r) { return r.map(function (x) { return '"' + String(x).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
  }

  function init(D) {
    S.D = D;
    $('theme').innerHTML = D.themes.map(function (t, i) { return '<option value="' + i + '">' + (i + 1) + '. ' + esc(t) + '</option>'; }).join('');
    $('fmt').innerHTML = BT.FORMATS.map(function (f) { return '<option value="' + f.id + '">' + f.name + '</option>'; }).join('');
    var q = parseInt(new URLSearchParams(location.search).get('book'), 10); if (q) $('bno').value = q;
    var d = new Date(Date.now() + 86400000); $('wkdate').value = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    makeDraft(); $('wkpre').textContent = weekPrompt().slice(0, 1200) + '…';
  }

  $('theme').onchange = function () { if (!S.D) return; var ti = +$('theme').value, f = null; S.D.books.forEach(function (b) { if (!f && b[6] === ti) f = b; }); if (f) { $('bno').value = f[0]; makeDraft(); } };
  $('bno').onchange = makeDraft; $('fmt').onchange = function () { if (!S.book) return; S.sc = BT.draft(S.book, $('fmt').value, S.prev, S.next, $('kind').value); $('sc').value = JSON.stringify(S.sc, null, 2); apply(); };
  $('kind').onchange = makeDraft; $('mk').onclick = makeDraft; $('load').onclick = apply;
  $('cpcl').onclick = function () { if (!S.book) { $('status').textContent = '책 목록을 불러오는 중입니다. 잠시 뒤 다시 눌러 주세요.'; return; } copy(claudePrompt(S.book, S.prev, S.next, $('fmt').value) + ($('kind').value === 'long' ? '\n(롱폼용: 챕터당 lines 3~5개)' : '\n(쇼츠용: 챕터당 lines 1개, 전체 60초 안)'), '클로드 프롬프트를 복사했어요', true); };
  $('cpgm').onclick = function () { copy(geminiPrompt(S.book, S.sc ? S.sc.hook : S.book.title), '제미나이 프롬프트를 복사했어요'); };
  $('voice').onchange = function (e) { var f = e.target.files[0]; if (!f) return; var ac = new (window.AudioContext || window.webkitAudioContext)(); f.arrayBuffer().then(function (b) { return ac.decodeAudioData(b); }).then(function (b) { S.voice = b; ac.close(); apply(); toast('내레이션을 넣었어요(' + b.duration.toFixed(0) + '초)'); }).catch(function () { toast('이 음성 파일은 열 수 없어요'); }); };
  $('bg').onchange = function (e) { var f = e.target.files[0]; if (!f) return; var im = new Image(); im.onload = function () { S.bg = im; apply(); }; im.src = URL.createObjectURL(f); };
  $('bgm').onchange = function () { if (!$('bgm').checked) { S.bgm = null; return; } try { var pl = JSON.parse(localStorage.getItem('gipmusic:pl') || 'null'); if (!pl || !pl.songs || !pl.songs.length) { toast('스튜디오 곡이 없어요. AI 뮤직 스튜디오에서 먼저 만들어 주세요'); $('bgm').checked = false; return; } $('status').textContent = '배경음악 준비 중…'; M.render(M.normalize(pl.songs[0], 0), { length: 'long' }).then(function (r) { S.bgm = r.buffer; $('status').textContent = '배경음악 준비 완료'; }); } catch (e) { } };
  $('play').onclick = function () { run('play'); }; $('stop').onclick = stop; $('rec').onclick = function () { $('rec').disabled = true; run('rec'); };
  $('srt').onclick = function () { dl(new Blob([BT.srt(S.TL.subs)], { type: 'text/plain;charset=utf-8' }), 'No' + S.book.no + '_' + safe(S.book.title) + '.srt'); };
  $('thumb').onclick = function () { var c = document.createElement('canvas'), long = $('kind').value === 'long'; c.width = long ? 1280 : 1080; c.height = long ? 720 : 1920; BT.thumb(c, S.book, S.sc.hook, S.bg); c.toBlob(function (b) { dl(b, 'No' + S.book.no + '_' + safe(S.book.title) + '_섬네일.png'); }); };
  $('desc').onclick = function () { copy(description(S.book, S.TL), '제목·설명란·고정 댓글을 복사했어요'); };
  $('share').onclick = function () { if (window.BARO) BARO.share('AI 아바타 북튜브 스튜디오 — 얼굴 없이 책 소개 영상 무료 제작', ''); };
  $('wkcp').onclick = function () { copy(weekPrompt(), '7권 묶음 프롬프트를 복사했어요', true); };
  $('wkcsv').onclick = function () { dl(new Blob([weekCSV()], { type: 'text/csv;charset=utf-8' }), '북튜브_예약업로드_No' + $('wkfrom').value + '부터_7권.csv'); };
  $('wkfrom').onchange = function () { $('wkpre').textContent = weekPrompt().slice(0, 1200) + '…'; };

  ['play', 'rec', 'srt', 'thumb', 'desc'].forEach(function (i) { $(i).disabled = true; });
  fetch('/data/books.json').then(function (r) { return r.json(); }).then(init).catch(function () { $('status').textContent = '책 목록을 불러오지 못했어요. 새로고침해 주세요.'; });
  BT._state = S;
})();
