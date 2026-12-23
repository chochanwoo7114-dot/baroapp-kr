/* GIP 「AI 감시 알림 — 이 홈이 지켜봐 드리는 것」 v1.0 (2026-12-19) — 40개 홈 공통
   큐번식 감시 에이전트를 홈마다 맞춤: 공공 API(조달청·농산물 유통정보·기업마당 등)로 매일 확인해 조건에 맞는 것만 알림.
   알림 신청은 GIP 통합 상담 창구(우리 접수기)로 접수합니다. 조달도움 홈에는 정보공개 청구서 초안 만들기를 함께 둡니다. */
(function () {
  if (window.__gipWatch) return; window.__gipWatch = '1.0';
  var D = document, INBOX = 'https://script.google.com/macros/s/AKfycbxnUP6X57M3JTer8jl56So7u6NucBsU-rota2gJB8LC4-Cr-9x_79cWO_TGRRC6S2Kstg/exec';
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var W = {
    'GIP 지주': ['40개 홈의 새 상품·무료 상품 소식', '중소기업 정부 지원사업 새 공고', 'AI·1인 기업 관련 제도 변화'],
    '인텔코어': ['기준금리·물가·고용 등 주요 경제지표 발표', '관심 업종 주요 공시·정책 발표', '데일리머니 새 분석 기사'],
    '큐렌즈': ['금리·환율·물가 지표 업데이트', '새 정량 분석 강의 공개', '관심 지표 급변(평소 범위를 벗어난 움직임)'],
    '통합 구독': ['「조찬우의 직설」 새 칼럼', '새 브리핑·신간', '구독 혜택 소식'],
    '뉴스엔진': ['우리 회사·대표 이름이 나온 새 기사', '업종 보도자료 이슈·행사 일정', '경쟁사 언론 노출'],
    '마이이북스토어': ['관심 분야 신간', '예약 할인 시작', '전자책 무료 미리보기 공개'],
    '바로앱': ['새 웹 앱 공개', '쓰던 앱 기능 업데이트', '업종별 추천 앱'],
    '남는장사': ['주요 원자재·농산물 도매가 변동', '공공요금·전기요금 변경', '납품단가 조정 근거가 생긴 시점'],
    '용돈학교': ['새 어린이 금융 수업', '가족 금융 교육 행사', '나이별 추천 수업'],
    '보조24': ['내 조건에 맞는 지원금 새 공고', '신청 마감 임박(D-7·D-3·D-1)', '지역 주민센터 신청형 혜택'],
    '정책자금': ['정책자금 융자 새 공고·변경 공고', '마감 임박 알림', '업종·지역별 맞춤 자금'],
    '나홀로사장': ['1인 창업 지원사업 공고', '무료 창업 교육 일정', '1인 기업 세금·제도 변화'],
    '일손덜기': ['우리 업무에 맞는 새 자동화 도구', '스마트공장·업무 자동화 지원사업', '반복 업무 줄이는 팁'],
    '일터새단장': ['AI 바우처·디지털 전환 지원 공고', '업종별 AI 도입 사례', '마감 임박 지원사업'],
    '밤낮상담원': ['놓친 문의·답 못 한 질문', '자주 묻는 질문의 변화', '업종 상담 트렌드'],
    '콘텐츠방앗간': ['업종 인기 검색어 변화', '시즌 이슈·기념일 일정', '경쟁사 새 콘텐츠'],
    '경력 책방': ['출판·콘텐츠 제작 지원 공모', '강연·강의 모집 공고', '관심 주제 신간 동향'],
    'K-메디투어': ['외국인 환자 유치 지원사업', '의료관광 박람회·설명회', '국가별 의료관광 제도 변화'],
    '삶의 신호': ['이번 주 운세 소식', '절기·명절 이벤트', '새 타로·별자리 콘텐츠'],
    '뷰티수출관': ['수출국 화장품 규제 변경', 'K-뷰티 수출 지원사업', '해외 바이어 상담회'],
    '다국어 영상': ['해외 진출 콘텐츠 지원 공모', '국가별 인기 영상 주제', '새 더빙 언어 추가'],
    '맡김': ['오늘 할 일·마감 알림', '놓친 메일·연락 요약', '반복 업무 자동 처리 결과'],
    'GIP 보안관': ['새 보안 취약점·랜섬웨어 경보', '우리 업종 해킹 사고 사례', '보안 지원사업(무료 진단 등) 공고'],
    'AI 웹스튜디오': ['홈페이지·온라인 판로 지원사업', '검색 노출 규칙 변화', '경쟁사 홈페이지 변경'],
    '한류지금': ['K-팝·드라마·공연 새 소식', '한국 문화 행사 일정', '관심 분야 팬 이벤트'],
    '헬로법': ['생활 법령 개정', '내 서류의 기한·시효 임박', '새 표준 서식 공개'],
    '세무도움': ['부가세·종소세 등 신고 마감', '세법 개정 사항', '내 사업에 맞는 공제·감면'],
    '인사도움': ['최저임금·4대보험 요율 변경', '노동법 개정', '연차·퇴직금 발생 시점'],
    '받을돈 지킴이': ['외상값 소멸시효 임박', '거래처 휴업·폐업 여부 변화', '미수금 회수 기한'],
    '조달도움': ['관심 업종·지역 새 입찰 공고', '낙찰 결과·경쟁사 입찰 흐름', '공고 정정·마감 임박'],
    'AI 창업스쿨': ['창업 지원사업(K-Startup 등) 새 공고', '무료 창업 교육·멘토링', '마감 임박 공고'],
    '안전도움': ['산업안전 법령 개정', '위험성평가·안전 지원사업', '같은 업종 중대재해 사례'],
    '함께사요': ['공동구매 모집 시작', '품목 단가가 내려간 시점', '묶음 견적 마감'],
    '재고현금': ['내 재고를 사려는 매입 요청', '품목별 처분 시세 변화', '재고 거래처 새 공고'],
    '반나절임원': ['업종 평균 재무 지표 변화', '자금 조달·지원 공고', '경영 위험 신호(매출·원가 급변)'],
    '수출길': ['해외 바이어 발주 정보', '수출바우처·수출 지원 공고', '관심 국가 관세·규제 변화'],
    '평판도움': ['새 리뷰·낮은 별점 즉시 알림', '답글 안 단 리뷰', '경쟁 매장 평판 변화'],
    '승계 이음': ['승계 세제 개정', '매수·인수 희망 소식', '승계 지원사업 공고'],
    '사장님 공부방': ['새 강의·실습 공개', '대표 모임·특강 일정', '이번 주 꼭 알아야 할 경영 이슈']
  };
  var DEF = ['관심 분야 새 소식', '정부 지원사업 공고', '마감 임박 알림'];

  function famMap() { var m = {}; (window.GIP_FAM || []).forEach(function (f) { m[f[3]] = f[0]; }); return m; }
  function here(M) {
    var k = function (u) { return String(u).replace(/^https?:\/\/(www\.)?/, '').split('#')[0].replace(/\/$/, '').replace(/\.html$/, '').toLowerCase(); };
    var h = k(decodeURIComponent(location.href)), best = '', bl = 0;
    Object.keys(M).forEach(function (n) { var u = k(decodeURIComponent(M[n])); if (u && h.indexOf(u) === 0 && u.length > bl) { best = n; bl = u.length; } });
    return best;
  }
  function rid() { var d = new Date(); return 'W' + String(d.getFullYear()).slice(2) + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2) + '-' + Math.random().toString(36).slice(2, 6).toUpperCase(); }

  var CSS = '#gip-watch{max-width:1200px;margin:48px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0f172a}#gip-watch *{box-sizing:border-box}' +
    '#gip-watch h2:before,#gip-watch h2:after,#gip-watch h3:before,#gip-watch h3:after{display:none!important;content:none!important}#gip-watch h2,#gip-watch h3{border:0!important;padding:0!important;background:none!important;text-transform:none!important}' +
    '#gip-watch .w-in{border:1px solid #dbe3ee;border-radius:22px;background:#fff;padding:24px;display:grid;grid-template-columns:1.1fr 1fr;gap:22px}' +
    '#gip-watch .w-k{margin:0 0 8px;font-size:14px;font-weight:700;color:#0E7490}#gip-watch h2{margin:0 0 8px;font-size:clamp(21px,3vw,28px);line-height:1.3;word-break:keep-all}' +
    '#gip-watch .w-s{margin:0 0 14px;font-size:15px;line-height:1.7;color:#334155;word-break:keep-all}' +
    '#gip-watch ul.w-l{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:8px}#gip-watch ul.w-l li{display:flex;gap:10px;align-items:flex-start;padding:11px 12px;border:1px solid #e2e8f0;border-radius:12px;font-size:14.5px;line-height:1.5}' +
    '#gip-watch ul.w-l li:before{content:"";flex:none;width:10px;height:10px;margin-top:6px;border-radius:50%;background:#0E7490;box-shadow:0 0 0 4px #CFFAFE}' +
    '#gip-watch .w-n{margin:0;font-size:12.5px;line-height:1.6;color:#64748b;word-break:keep-all}' +
    '#gip-watch form{background:#F8FAFC;border:1px solid #e2e8f0;border-radius:16px;padding:16px;display:grid;gap:10px;align-content:start}' +
    '#gip-watch label{font-size:13px;font-weight:700;color:#334155}#gip-watch input[type=text],#gip-watch textarea{width:100%;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;font:inherit;font-size:14.5px;background:#fff}' +
    '#gip-watch textarea{min-height:64px;resize:vertical}#gip-watch .w-ck{display:flex;gap:8px;align-items:flex-start;font-size:12.5px;font-weight:400;color:#475569;line-height:1.5}' +
    '#gip-watch button{height:46px;border:0;border-radius:12px;background:#0E7490;color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}#gip-watch button:disabled{opacity:.6}' +
    '#gip-watch button:focus-visible,#gip-watch input:focus-visible,#gip-watch textarea:focus-visible{outline:3px solid #67E8F9;outline-offset:2px}' +
    '#gip-watch .w-msg{font-size:13.5px;line-height:1.6}#gip-watch .w-msg.ok{color:#047857}#gip-watch .w-msg.err{color:#B91C1C}' +
    '#gip-watch .w-foi{grid-column:1/-1;border-top:1px dashed #cbd5e1;padding-top:18px}#gip-watch .w-foi h3{margin:0 0 6px;font-size:18px}' +
    '#gip-watch .w-foi .g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0}#gip-watch .w-foi pre{white-space:pre-wrap;background:#0f172a;color:#e2e8f0;border-radius:12px;padding:14px;font:13.5px/1.7 "Noto Sans KR",system-ui,sans-serif;margin:10px 0 8px;max-height:360px;overflow:auto}' +
    '#gip-watch .w-foi .b{display:flex;gap:8px;flex-wrap:wrap}#gip-watch .w-foi .b button{padding:0 16px}#gip-watch .w-foi .b a{display:inline-flex;align-items:center;height:46px;padding:0 16px;border-radius:12px;border:1px solid #0E7490;color:#0E7490;font-weight:700;text-decoration:none}' +
    '@media(max-width:860px){#gip-watch .w-in{grid-template-columns:1fr;padding:18px 14px}#gip-watch .w-foi .g{grid-template-columns:1fr}}';

  function foi() {
    return '<div class="w-foi"><h3>정보공개 청구서 초안 만들기</h3><p class="w-s">경쟁사가 따낸 공공 계약의 계약서·과업지시서 사본이 필요할 때, 청구서 문장을 자동으로 만들어 드립니다. 제출은 본인 인증이 필요하므로 정보공개포털(open.go.kr)에서 직접 하시면 됩니다. 기관은 청구를 받은 날부터 10일 안에 공개 여부를 정해야 합니다.</p>' +
      '<div class="g"><div><label for="gwt-org">청구할 기관</label><input type="text" id="gwt-org" placeholder="예) ○○시청 회계과"></div><div><label for="gwt-no">공고·계약 번호</label><input type="text" id="gwt-no" placeholder="예) 20261201234-00"></div><div><label for="gwt-name">사업명</label><input type="text" id="gwt-name" placeholder="예) 청사 시설관리 용역"></div></div>' +
      '<label for="gwt-want">받고 싶은 자료</label><input type="text" id="gwt-want" value="계약서, 과업지시서(과업내용서), 산출내역서 사본">' +
      '<pre id="gwt-out" aria-live="polite"></pre><div class="b"><button type="button" id="gwt-copy">청구서 문장 복사</button><a href="https://www.open.go.kr" target="_blank" rel="noopener">정보공개포털 열기</a></div>' +
      '<p class="w-n">개인정보·영업비밀이 담긴 부분은 기관이 가리고 공개할 수 있습니다. 청구 내용은 이 화면에서만 만들어지고 어디에도 저장되지 않습니다.</p></div>';
  }
  function foiText() {
    var v = function (id) { var e = D.getElementById(id); return e && e.value.trim() ? e.value.trim() : ''; };
    var org = v('gwt-org') || '(청구할 기관)', no = v('gwt-no'), nm = v('gwt-name') || '(사업명)', want = v('gwt-want') || '계약서 사본';
    return '■ 청구 대상 기관\n' + org + '\n\n■ 청구 내용\n' + nm + (no ? ' (공고·계약 번호 ' + no + ')' : '') + '와 관련하여 아래 자료의 사본 공개를 청구합니다.\n- ' + want.split(/[,，]/).map(function (s) { return s.trim(); }).filter(Boolean).join('\n- ') +
      '\n\n■ 공개 방법\n전자파일(PDF 등)로 정보공개시스템을 통해 받기를 원합니다.\n\n■ 청구 목적\n공공조달 입찰 참여 준비와 시장 조사를 위한 참고 자료로 활용하고자 합니다.\n\n■ 참고\n개인정보 등 비공개 대상 정보가 포함된 경우, 해당 부분을 제외한 부분 공개를 요청합니다.';
  }

  function build() {
    if (D.getElementById('gip-watch')) return;
    var M = famMap(); if (!Object.keys(M).length) return;
    var me = here(M), L = W[me] || DEF, label = me || 'GIP';
    var st = D.createElement('style'); st.id = 'gip-watch-css'; st.textContent = CSS; D.head.appendChild(st);
    var sec = D.createElement('section'); sec.id = 'gip-watch'; sec.setAttribute('aria-labelledby', 'gip-watch-t');
    sec.innerHTML = '<div class="w-in"><div><p class="w-k">AI 감시 알림 · ' + esc(label) + '</p><h2 id="gip-watch-t">매일 봐야 할 것, 대신 지켜봐 드립니다</h2>' +
      '<p class="w-s">매일 들여다봐야 하는 일은 AI 에이전트에게 맡기세요. 공공기관이 공개하는 자료를 매일 확인해, 등록하신 조건에 맞는 것만 골라 알려 드립니다. 쓸모없는 알림이 쌓이지 않도록 하루 한 번 요약해서 보내 드립니다.</p>' +
      '<ul class="w-l">' + L.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<p class="w-n">알림은 공공기관 공개 자료(조달청 나라장터, 농산물 유통정보, 기업마당 등)를 바탕으로 하며, 원문 확인 후 판단해 주세요. 지금 신청하시면 알림이 시작되는 대로 가장 먼저 보내 드립니다.</p></div>' +
      '<form id="gwt-form" novalidate><label for="gwt-kw">지켜볼 조건</label><textarea id="gwt-kw" placeholder="예) 서울·경기 시설관리 용역, 5천만 원 이상"></textarea>' +
      '<label for="gwt-n">이름 또는 회사명</label><input type="text" id="gwt-n" autocomplete="organization"><label for="gwt-c">받을 곳 (이메일 또는 휴대폰)</label><input type="text" id="gwt-c" autocomplete="email">' +
      '<label class="w-ck"><input type="checkbox" id="gwt-ag"> 알림 발송을 위한 개인정보(이름·연락처) 수집·이용에 동의합니다. 알림을 끊으시면 바로 지웁니다.</label>' +
      '<button type="submit">알림 신청하기</button><p class="w-msg" id="gwt-msg" role="status"></p></form>' + (me === '조달도움' ? foi() : '') + '</div>';
    var at = D.getElementById('gip-jobs') || D.getElementById('gip-solo') || D.getElementById('gip-ai100') || D.getElementById('gip-desk') || D.querySelector('body > footer') || [].slice.call(D.querySelectorAll('footer')).pop();
    if (at && at.parentNode) at.parentNode.insertBefore(sec, at); else D.body.appendChild(sec);

    D.getElementById('gwt-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var m = D.getElementById('gwt-msg'), kw = D.getElementById('gwt-kw').value.trim(), n = D.getElementById('gwt-n').value.trim(), c = D.getElementById('gwt-c').value.trim(), ag = D.getElementById('gwt-ag').checked, b = this.querySelector('button');
      if (!kw || !n || !c) { m.className = 'w-msg err'; m.textContent = '지켜볼 조건, 이름, 받을 곳을 모두 적어 주세요.'; return; }
      if (!ag) { m.className = 'w-msg err'; m.textContent = '개인정보 수집·이용에 동의해 주셔야 신청됩니다.'; return; }
      var id = rid(); b.disabled = true; b.textContent = '신청 중…';
      var data = { _subject: '[GIP 알림 신청 ' + id + '][' + label + '] ' + n, _template: 'table', _captcha: 'false', '신청번호': id, '홈': label, '지켜볼 조건': kw, '알림 항목': L.join(' / '), '이름·회사': n, '받을 곳': c, '신청 페이지': location.href };
      if (/@/.test(c)) data._replyto = c;
      fetch(INBOX, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw 0; m.className = 'w-msg ok'; m.innerHTML = '신청되었습니다. 신청번호 <b>' + id + '</b><br>알림이 시작되면 적어 주신 곳으로 먼저 보내 드립니다.'; })
        .catch(function () { m.className = 'w-msg err'; m.innerHTML = '전송이 되지 않았습니다. <a href="mailto:chochanwoo7114@gmail.com?subject=' + encodeURIComponent('[GIP 알림 신청][' + label + '] ' + n) + '&body=' + encodeURIComponent('지켜볼 조건: ' + kw + '\n받을 곳: ' + c) + '">메일로 신청하기</a> 또는 02-783-3114'; })
        .then(function () { b.disabled = false; b.textContent = '알림 신청하기'; });
    });
    if (me === '조달도움') {
      var out = D.getElementById('gwt-out'), upd = function () { out.textContent = foiText(); };
      ['gwt-org', 'gwt-no', 'gwt-name', 'gwt-want'].forEach(function (id) { D.getElementById(id).addEventListener('input', upd); }); upd();
      D.getElementById('gwt-copy').addEventListener('click', function () { var t = foiText(), b = this; var ok = function () { b.textContent = '복사됨 ✓'; setTimeout(function () { b.textContent = '청구서 문장 복사'; }, 1600); }; if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () { window.prompt('아래 글을 복사해 주세요', t); }); else window.prompt('아래 글을 복사해 주세요', t); });
    }
  }
  var n = 0; (function t() { if ((window.GIP_FAM && (D.getElementById('gip-solo') || n > 14)) || n > 28) return build(); n++; setTimeout(t, 400); })();
})();
