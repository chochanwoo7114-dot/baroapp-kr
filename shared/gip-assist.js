/* GIP 내 비서 v1.0 (2026-12-14) — 32개 홈 공통
   피클(Pickle) AI 에이전트의 기능을 검증해 웹 홈페이지에 맞게 옮긴 것:
   ① 말 한마디로 찾기(요청 → 맞는 홈·칸으로 안내, 피클의 '요청을 알맞은 처리로 보내기')
   ② 할 일 제안(방문 기록·계절 공고 시즌을 바탕으로 먼저 제안, 피클의 '선제적 제안')
   ③ 함께한 기록(내가 본 홈·관심 주제를 보여 주고 고치기·지우기, 피클의 '함께한 추억')
   ④ 마감·취소표처럼 기다리는 일 알림(달력 파일 .ics, 피클의 '취소표 알림')
   ⑤ 친구 초대(초대 링크, 피클의 '초대제')
   ⑥ 기억 공개 범위(기억 켜기·끄기·모두 지우기, 피클의 '정보 공개 범위')
   ⑦ 중요한 일은 승인 뒤에(결제·외부 이동 전 확인 문구, 피클의 '승인 후 실행')
   모든 기록은 이용자 기기(브라우저)에만 저장하고 서버로 보내지 않습니다. */
(function () {
  if (window.__gipAssist) return; window.__gipAssist = '1.0';
  var D = document, KEY = 'gipMem1', WKEY = 'gipWatch1', OFF = 'gipMemOff';
  var HM = window.GIP_HM || [
    ['GIP-QUANTUM 지주','https://globalinvestpartner.com','GIP 지주 32곳 관문 경제 칼럼 회사 소개'],['인텔코어','https://intelcore.kr','경제 브리핑 칼럼 투자 공부 뉴스'],['큐렌즈','https://intelcore.kr/qlens','기업 분석 재무제표 숫자 주식 공부'],
    ['ALL-ACCESS 통합 구독','https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS','구독 칼럼 브리핑 책 한 번에'],['뉴스엔진','https://newsengineai.com','보도자료 홍보 IR 언론 기사'],['마이이북스토어','https://chochanwoo7114-dot.github.io/gip-reserve/?p=' + encodeURIComponent('마이이북스토어'),'책 전자책 BOOK STORE 서점'],
    ['바로앱','https://baroapp.kr','계산기 웹 앱 도구 무료'],['남는장사','https://www.gipax.kr/margin/','납품단가 연동 원가 고정비 절감'],['용돈학교','https://kidsmoneyai.com','어린이 용돈 금융 교육 부모'],['보조24','https://bojo24.co.kr','지원금 정부 혜택 조회 가구'],
    ['정책자금','https://policyfund.co.kr','기업 정책자금 지원금 대출 사업계획서'],['나홀로사장','https://intelcore.kr/solo/','1인 창업 혼자 사업 자격 진단'],['비즈오토','https://bizauto.co.kr','업무 자동화 중소기업 반복 업무 M&A'],['GIP-AITX','https://www.gipax.kr','AI 전환 회사 진단 도입'],
    ['밤낮상담원','https://www.gipax.kr/agentbuild','AI 상담원 챗봇 24시간 고객 문의'],['콘텐츠방앗간','https://www.gipax.kr/content','블로그 SNS 콘텐츠 글감 영상'],['경력 책방','https://www.gipax.kr/creator','경력 책 쓰기 강의 전자책 출판'],['K-메디투어','https://www.gipax.kr/meditour','병원 외국인 환자 다국어 상담'],
    ['삶의 신호','https://www.gipax.kr/lifesignal/','사주 운세 타로 별자리 일진'],['뷰티수출관','https://www.gipax.kr/kbeauty','화장품 수출 해외 온라인몰'],['다국어 영상','https://www.gipax.kr/dub','더빙 번역 영상 외국어'],['맡김','https://matgimai.com','AI 비서 일정 업무 맡기기'],
    ['GIP 보안관','https://gipguard.kr','보안 해킹 점검 중소기업 랜섬웨어 피싱'],['AI 웹스튜디오','https://bizauto.co.kr/#webmall','홈페이지 제작 광고 디자인 쇼핑몰']];
  // 말 한마디 → 같은 뜻의 낱말을 더 붙여 찾기 쉽게
  var SYN = { '돈': '지원금 정책자금 용돈 투자', '대출': '정책자금 대출 융자', '창업': '1인 창업 정책자금 사업계획서', '사장': '정책자금 1인 업무 자동화', '아이': '어린이 용돈 금융 교육', '자녀': '어린이 용돈', '부모님': '지원금 가구', '어르신': '지원금 가구', '주식': '주식 기업 분석 투자 공부', '경제': '경제 브리핑 칼럼', '책': '책 전자책 BOOK STORE', '홈페이지': '홈페이지 제작', '해킹': '보안 해킹', '운세': '사주 운세 일진', '사주': '사주 운세', '번역': '번역 더빙 외국어', '수출': '수출 해외', '병원': '병원 외국인 환자', '홍보': '보도자료 홍보 콘텐츠', '유튜브': '유튜브 영상 콘텐츠 1인 창업', 'AI': 'AI 전환 비서 상담원' };

  function on() { try { return !localStorage.getItem(OFF); } catch (e) { return false; } }
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k) || '') || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
  function host() { var h = location.hostname; if (/\.translate\.goog$/.test(h)) h = h.replace(/\.translate\.goog$/, '').replace(/--/g, '\u0000').replace(/-/g, '.').replace(/\u0000/g, '-'); return h.replace(/^www\./, ''); }
  function here() { // 지금 홈 이름
    var u = host() + location.pathname.replace(/index\.html$/, ''), best = null, bl = 0;
    HM.forEach(function (m) { var k = m[1].replace(/^https?:\/\/(www\.)?/, '').split('#')[0].split('?')[0].replace(/\/$/, ''); if (u.replace(/\/$/, '').indexOf(k) === 0 && k.length > bl) { best = m; bl = k.length; } });
    if (/gip-reserve/.test(location.pathname)) { var p = ''; try { p = new URLSearchParams(location.search).get('p') || ''; } catch (e) {} HM.forEach(function (m) { if (p && m[1].indexOf(encodeURIComponent(p)) > 0 || p && m[1].indexOf('p=' + p) > 0) best = m; }); }
    return best;
  }
  function remember() { // ③ 방문 기록(이 기기에만)
    if (!on()) return; var m = here(); if (!m) return;
    var mem = load(KEY, { v: {}, t: {} }); var r = mem.v[m[0]] || { n: 0 }; r.n++; r.last = Date.now(); mem.v[m[0]] = r; save(KEY, mem);
  }
  function topic(word) { if (!on() || !word) return; var mem = load(KEY, { v: {}, t: {} }); mem.t[word] = (mem.t[word] || 0) + 1; save(KEY, mem); }

  function route(q) { // ① 말 한마디로 찾기
    q = String(q || '').trim(); if (!q) return [];
    var words = q.split(/\s+/); words.slice().forEach(function (w) { Object.keys(SYN).forEach(function (s) { if (w.indexOf(s) >= 0) words = words.concat(SYN[s].split(' ')); }); });
    var sc = HM.map(function (m) { var hay = (m[0] + ' ' + m[2]).toLowerCase(), s = 0; words.forEach(function (w) { w = w.toLowerCase(); if (w.length >= 1 && hay.indexOf(w) >= 0) s += w.length >= 2 ? 2 : 1; }); return [s, m]; }).filter(function (x) { return x[0] > 0; });
    sc.sort(function (a, b) { return b[0] - a[0]; }); return sc.slice(0, 3).map(function (x) { return x[1]; });
  }
  function suggest() { // ② 할 일 제안
    var out = [], mem = load(KEY, { v: {}, t: {} }), v = mem.v || {}, mo = new Date().getMonth() + 1, seen = Object.keys(v);
    var W = load(WKEY, []), now = Date.now();
    W.forEach(function (w) { var d = (new Date(w.d) - now) / 864e5; if (d >= 0 && d <= 7) out.push(['⏰', '「' + w.t + '」 마감이 ' + (Math.ceil(d) || '오늘') + (Math.ceil(d) ? '일 남았습니다' : ''), w.u || '#']); });
    if (mo <= 3) out.push(['📅', '연초는 정부 지원사업 공고가 몰리는 시기입니다 — 정책자금 1분 진단으로 우리 회사 자금부터 확인해 보세요', 'https://policyfund.co.kr/#compass']);
    if (mo === 12 || mo === 1) out.push(['🧾', '연말·연초에는 가구 지원금 신청·갱신을 놓치기 쉽습니다 — 보조24 3분 진단', 'https://bojo24.co.kr/#diag']);
    if (v['정책자금'] && !v['보조24']) out.push(['➕', '정책자금을 보셨다면 가족이 받을 지원금도 함께 확인해 보세요', 'https://bojo24.co.kr/#diag']);
    if (v['보조24'] && !v['정책자금']) out.push(['➕', '사업자라면 개인 지원금과 함께 회사 정책자금도 찾아보세요', 'https://policyfund.co.kr/']);
    if ((v['나홀로사장'] || v['정책자금']) && !v['비즈오토']) out.push(['⚙️', '혼자 일할수록 반복 업무 자동화가 시간을 벌어 줍니다 — 비즈오토 업무 진단', 'https://bizauto.co.kr/']);
    if (seen.length >= 3) out.push(['🎟️', 'GIP 홈을 ' + seen.length + '곳 이용하셨습니다 — 칼럼·책·교육을 한 번에 보는 ALL-ACCESS 사전 예약', 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS']);
    if (!v['보안관'] && !v['GIP 보안관'] && (v['비즈오토'] || v['GIP-AITX'])) out.push(['🛡️', '업무를 자동화했다면 계정·백업 보안도 점검할 때입니다 — GIP 보안관', 'https://gipguard.kr/']);
    out.push(['📚', '대표 도서 5권 — 예약 독자 10% 할인', '#gip-book5']);
    if (!seen.length) out.push(['👋', '처음 오셨나요? 위쪽 "말 한마디로 찾기"에 하고 싶은 일을 적어 보세요', '#']);
    return out.slice(0, 6);
  }
  function ics(t, d, u) { // ④ 달력 파일
    var dt = d.replace(/-/g, ''), uid = Date.now() + '@gip';
    var s = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//GIP//MyAssist//KO\r\nBEGIN:VEVENT\r\nUID:' + uid + '\r\nDTSTART;VALUE=DATE:' + dt + '\r\nSUMMARY:' + t.replace(/[,;\n]/g, ' ') + '\r\nDESCRIPTION:' + (u || '').replace(/[,;\n]/g, ' ') + '\r\nBEGIN:VALARM\r\nTRIGGER:-P1D\r\nACTION:DISPLAY\r\nDESCRIPTION:' + t.replace(/[,;\n]/g, ' ') + '\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n';
    var a = D.createElement('a'); a.href = URL.createObjectURL(new Blob([s], { type: 'text/calendar' })); a.download = 'GIP-알림-' + dt + '.ics'; D.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  var CSS = '#gip-as-btn b{color:#B45309}#gip-as{position:fixed;inset:0;z-index:2147483100;background:rgba(10,22,40,.45);display:flex;align-items:flex-start;justify-content:center;padding:70px 12px 12px;font-family:"Noto Sans KR",system-ui,sans-serif}#gip-as[hidden]{display:none}' +
    '#gip-as .pn{width:min(720px,100%);max-height:calc(100vh - 90px);overflow:auto;background:#fff;color:#0f172a;border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,.3)}#gip-as .hd{position:sticky;top:0;background:#0F2A4A;color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;gap:8px;border-radius:18px 18px 0 0}#gip-as .hd b{font-size:17px}#gip-as .hd small{display:block;color:#FDE68A;font-size:12px;font-weight:600}#gip-as .x{all:unset;cursor:pointer;color:#fff;font-size:22px;padding:2px 8px}' +
    '#gip-as .bd{padding:14px 16px 18px}#gip-as h3{margin:16px 0 8px;font-size:15.5px;color:#0F2A4A}#gip-as h3:first-child{margin-top:0}#gip-as .ask{display:flex;gap:6px}#gip-as .ask input{flex:1;min-width:0;border:2px solid #0F2A4A;border-radius:12px;padding:12px;font:500 15px "Noto Sans KR",sans-serif}#gip-as .ask button,#gip-as .bt{border:0;border-radius:10px;background:#0F2A4A;color:#FDE68A;font:800 14px "Noto Sans KR",sans-serif;padding:0 14px;cursor:pointer;min-height:44px}' +
    '#gip-as ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}#gip-as li a,#gip-as li .it{display:flex;gap:10px;align-items:flex-start;border:1px solid #dbe3ee;border-radius:12px;padding:10px 12px;color:#0f172a;text-decoration:none;font-size:14.5px;line-height:1.5}#gip-as li a:hover{border-color:#0F2A4A;background:#f8fafc}#gip-as li small{display:block;color:#64748b;font-size:12.5px}' +
    '#gip-as .rm{margin-left:auto;all:unset;cursor:pointer;color:#B91C1C;font-weight:800;font-size:13px;padding:0 4px}#gip-as .row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}#gip-as .row input{border:1px solid #cbd5e1;border-radius:10px;padding:10px;font:500 14px "Noto Sans KR",sans-serif;min-width:0}#gip-as .row input[type=text]{flex:1 1 180px}' +
    '#gip-as .note{margin:6px 0 0;font-size:12.5px;color:#64748b;line-height:1.55}#gip-as .tg{display:flex;align-items:center;gap:8px;font-size:14px}#gip-as .ghost{background:#fff;color:#0F2A4A;border:1px solid #0F2A4A}#gip-as .empty{color:#64748b;font-size:13.5px}' +
    '#gip-as-ok{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#0F2A4A;color:#fff;padding:10px 16px;border-radius:999px;font:700 14px "Noto Sans KR",sans-serif;z-index:2147483200}';
  function toast(t) { var o = D.getElementById('gip-as-ok'); if (o) o.remove(); o = D.createElement('div'); o.id = 'gip-as-ok'; o.setAttribute('role', 'status'); o.textContent = t; D.body.appendChild(o); setTimeout(function () { o.remove(); }, 2600); }

  function panel() {
    var w = D.getElementById('gip-as'); if (w) return w;
    w = D.createElement('div'); w.id = 'gip-as'; w.hidden = true; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', 'GIP 내 비서');
    w.innerHTML = '<div class="pn"><div class="hd"><div><b>🤖 GIP 내 비서</b><small>32개 홈을 한 번에 — 기록은 이 기기에만 저장됩니다</small></div><button type="button" class="x" aria-label="닫기">×</button></div><div class="bd">' +
      '<h3>① 말 한마디로 찾기</h3><form class="ask"><input type="search" placeholder="예: 부모님 지원금, 회사 대출, 아이 용돈, 홈페이지 만들기" aria-label="하고 싶은 일"><button type="submit">찾기</button></form><ul class="rs" aria-live="polite"></ul>' +
      '<h3>② 지금 챙길 일 제안</h3><ul class="sg"></ul>' +
      '<h3>③ 마감·기다리는 일 알림</h3><div class="row"><input type="text" class="wt" placeholder="예: 청년 월세 지원 신청 마감" aria-label="알림 제목"><input type="date" class="wd" aria-label="날짜"><button type="button" class="bt wa">추가</button></div><ul class="wl" style="margin-top:8px"></ul><p class="note">추가하면 달력 파일(.ics)을 내려받아 휴대폰 달력에 넣을 수 있고, 7일 전부터 이 비서가 먼저 알려 드립니다.</p>' +
      '<h3>④ 함께한 기록</h3><ul class="mm"></ul><p class="note">내가 이용한 GIP 홈 기록입니다. 필요 없는 기록은 ✕로 지울 수 있습니다.</p>' +
      '<h3>⑤ 친구 초대</h3><div class="row"><button type="button" class="bt iv">초대 링크 복사·공유</button><span class="note" style="margin:0">지금 보는 홈을 친구에게 보냅니다.</span></div>' +
      '<h3>⑥ 기억 공개 범위</h3><label class="tg"><input type="checkbox" class="on"> 이 기기에서 방문 기록·알림을 기억하기</label><div class="row" style="margin-top:8px"><button type="button" class="bt ghost cl">기록 모두 지우기</button></div>' +
      '<p class="note">⑦ 중요한 일은 승인 뒤에: 결제·예약·외부 사이트 이동은 언제나 이용자가 직접 확인하고 누릅니다. 내 비서는 서버로 기록을 보내지 않으며, 대신 결제하거나 전화하지 않습니다.</p></div></div>';
    D.body.appendChild(w);
    function close() { w.hidden = true; var b = D.getElementById('gip-as-btn'); if (b) { b.setAttribute('aria-expanded', 'false'); b.focus(); } }
    w.addEventListener('click', function (e) { if (e.target === w || e.target.closest('.x')) close(); });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !w.hidden) close(); });
    w.querySelector('.ask').addEventListener('submit', function (e) {
      e.preventDefault(); var q = w.querySelector('.ask input').value, r = route(q), ul = w.querySelector('.rs');
      ul.innerHTML = r.length ? r.map(function (m) { return '<li><a href="' + esc(m[1]) + '"><span>➡️</span><span><b>' + esc(m[0]) + '</b><small>' + esc(m[2]) + '</small></span></a></li>'; }).join('') : '<li class="empty">맞는 홈을 찾지 못했습니다. 다른 말로 적어 보시거나 대표전화 02-783-3114로 문의하세요.</li>';
      topic(q.slice(0, 20));
    });
    w.querySelector('.wa').addEventListener('click', function () {
      var t = w.querySelector('.wt').value.trim(), d = w.querySelector('.wd').value; if (!t || !d) { toast('제목과 날짜를 넣어 주세요'); return; }
      if (on()) { var W = load(WKEY, []); W.push({ t: t, d: d, u: location.href.split('#')[0] }); save(WKEY, W); }
      ics(t, d, location.href.split('#')[0]); w.querySelector('.wt').value = ''; fill(); toast(on() ? '알림을 추가했습니다' : '달력 파일만 내려받았습니다(기억 꺼짐)');
    });
    w.querySelector('.iv').addEventListener('click', function () {
      var u = location.href.split('#')[0]; try { var x = new URL(u); x.searchParams.set('utm_source', 'invite'); x.searchParams.set('utm_medium', 'friend'); u = x.href; } catch (e) {}
      var m = here(), txt = (m ? m[0] : 'GIP') + ' — 같이 써 봐요';
      if (navigator.share) navigator.share({ title: txt, url: u }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { toast('초대 링크를 복사했습니다'); }, function () { prompt('초대 링크', u); });
      else prompt('초대 링크', u);
    });
    w.querySelector('.on').addEventListener('change', function (e) { try { if (e.target.checked) localStorage.removeItem(OFF); else localStorage.setItem(OFF, '1'); } catch (x) {} toast(e.target.checked ? '기억을 켰습니다' : '기억을 껐습니다(새 기록을 남기지 않습니다)'); });
    w.querySelector('.cl').addEventListener('click', function () { if (!confirm('이 기기의 GIP 방문 기록과 알림을 모두 지울까요? 되돌릴 수 없습니다.')) return; try { localStorage.removeItem(KEY); localStorage.removeItem(WKEY); } catch (e) {} fill(); toast('기록을 모두 지웠습니다'); });
    w.addEventListener('click', function (e) {
      var r = e.target.closest('[data-rm]'); if (!r) return; var k = r.getAttribute('data-rm');
      if (k.indexOf('w:') === 0) { var W = load(WKEY, []); W.splice(+k.slice(2), 1); save(WKEY, W); } else { var mem = load(KEY, { v: {}, t: {} }); delete mem.v[k.slice(2)]; save(KEY, mem); }
      fill();
    });
    return w;
  }
  function fill() {
    var w = D.getElementById('gip-as'); if (!w) return;
    w.querySelector('.sg').innerHTML = suggest().map(function (s) { return '<li><a href="' + esc(s[2]) + '"><span>' + s[0] + '</span><span>' + esc(s[1]) + '</span></a></li>'; }).join('');
    var W = load(WKEY, []);
    w.querySelector('.wl').innerHTML = W.length ? W.map(function (x, i) { return '<li><div class="it"><span>⏰</span><span>' + esc(x.t) + '<small>' + esc(x.d) + '</small></span><button type="button" class="rm" data-rm="w:' + i + '" aria-label="' + esc(x.t) + ' 알림 지우기">✕</button></div></li>'; }).join('') : '<li class="empty">아직 등록한 알림이 없습니다.</li>';
    var mem = load(KEY, { v: {}, t: {} }), ks = Object.keys(mem.v || {}).sort(function (a, b) { return (mem.v[b].last || 0) - (mem.v[a].last || 0); });
    w.querySelector('.mm').innerHTML = ks.length ? ks.map(function (k) { var r = mem.v[k], d = r.last ? new Date(r.last) : null; return '<li><div class="it"><span>📌</span><span>' + esc(k) + '<small>' + r.n + '번 방문' + (d ? ' · 최근 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일' : '') + '</small></span><button type="button" class="rm" data-rm="v:' + esc(k) + '" aria-label="' + esc(k) + ' 기록 지우기">✕</button></div></li>'; }).join('') : '<li class="empty">' + (on() ? '아직 기록이 없습니다.' : '기억이 꺼져 있습니다.') + '</li>';
    w.querySelector('.on').checked = on();
  }
  function open() { var w = panel(); fill(); w.hidden = false; var b = D.getElementById('gip-as-btn'); if (b) b.setAttribute('aria-expanded', 'true'); setTimeout(function () { w.querySelector('.ask input').focus(); }, 30); }
  function mountBtn(n) {
    if (D.getElementById('gip-as-btn')) return;
    var hb = D.querySelector('#gip-hub .hb');
    if (!hb) { if (n < 12) setTimeout(function () { mountBtn(n + 1); }, 800); return; }
    if (!D.getElementById('gip-as-css')) { var st = D.createElement('style'); st.id = 'gip-as-css'; st.textContent = CSS; D.head.appendChild(st); }
    var b = D.createElement('button'); b.type = 'button'; b.id = 'gip-as-btn'; b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
    var W = load(WKEY, []), now = Date.now(), due = W.filter(function (w) { var d = (new Date(w.d) - now) / 864e5; return d >= 0 && d <= 7; }).length;
    b.innerHTML = '🤖 내 비서' + (due ? '<b>' + due + '</b>' : '');
    b.addEventListener('click', open); hb.insertBefore(b, hb.firstChild);
  }
  remember();
  function go() { mountBtn(0); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { setTimeout(go, 1600); }); else setTimeout(go, 1600);
})();
