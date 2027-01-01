/* GIP SERVICE 100 + 에이전트 라운지 룰 (2026-12-15)
   - window.GIP100: 40개 홈 × 4 + 공통 4 = 100 서비스 데이터
   - 각 홈: 하단 GIP ONLY 30 섹션 위에 "이 홈의 GIP 100 서비스" 띠 삽입 */
(function () {
  'use strict';
  var D = document;
  var H = [
    ['GIP 지주', 'https://globalinvestpartner.com', ['3초 목적 진단으로 40개 홈 중 맞는 곳 안내', '창간 30주년 GIP 이야기·회사 소개', '40개 홈 묶음 이용 교차 혜택 안내', '대표전화 한 통 통합 상담 접수']],
    ['인텔코어', 'https://intelcore.kr', ['「조찬우의 직설」 매일 경제 3줄 평', '하나의 뉴스를 거시·산업·정책·투자 네 갈래로 읽기', '상한가 종목 이유 기사 정리(투자 권유 아님)', '초보 투자 공부 커리큘럼']],
    ['큐렌즈', 'https://intelcore.kr/qlens', ['재무제표 숫자 쉽게 읽기', '업종 비교표로 기업 체력 보기', '공시 한 줄 요약 공부', '외국인·기관 흐름 읽는 법 교육']],
    ['ALL-ACCESS 통합 구독', 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS', ['칼럼·브리핑·책을 한 구독으로', '창간 30주년 멤버십 CLUB 1997', '구독자 전용 주간 브리핑', '구독자 신간 우선 안내']],
    ['뉴스엔진', 'https://newsengineai.com', ['보도자료 작성·매체 송출', '기업 IR 스토리·대표 인터뷰', '자사 인터넷 매체 개설·운영 대행', '기사로 만드는 카드 뉴스 공장']],
    ['마이이북스토어', 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=' + encodeURIComponent('마이이북스토어'), ['GIP 전자책 서점', '1인 저자 출판 GIP PRESS', '책 묶음·시리즈 할인 안내', '저자 북토크·소개 영상 연결']],
    ['바로앱', 'https://baroapp.kr', ['설치 없이 쓰는 계산기·도구 웹앱', '오늘의 쿠팡 세일·베스트 큐레이션', '오늘의 경제 카드 뉴스 모음', '검증된 앱 아이디어 시험 출시']],
    ['남는장사', 'https://www.gipax.kr/margin/', ['납품대금 연동 계산(에너지경비 포함)', '고정비 절감 진단(절감 없으면 0원)', '서로사줘 거래 연결', '단가 감시 월 구독']],
    ['용돈학교 키즈머니', 'https://kidsmoneyai.com', ['4~18세 이야기형 금융 수업', '부모·교사용 지도 가이드', '용돈 기입장·저축 목표 놀이', '나눔·기부 첫걸음 체험']],
    ['보조24', 'https://bojo24.co.kr', ['우리 집 지원금 3분 무료 진단', '부처·자치단체·주민센터 신청 안내', '신청 마감 알림', '모두의 AI와 함께 쓰는 지원금 챙기기']],
    ['정책자금', 'https://policyfund.co.kr', ['1분 정책자금 자격 진단', '부처·지자체 자금 연간 일정', '사업계획서 작성 도움', '창업·벤처 지원사업 길잡이']],
    ['나홀로사장', 'https://intelcore.kr/solo/', ['1인 창업 자격 진단', '업종별 1인 기업 시작 가이드', '유튜브·홈페이지로 첫 손님 만들기', '혼자 하는 사장님 업무 도구 묶음']],
    ['일손덜기 비즈오토', 'https://bizauto.co.kr', ['반복 업무 자동화 진단', '업무 자동화 프로그램 도입', '중소기업 M&A·기업승계 연결', '자동화 전후 업무 시간 비교 보고']],
    ['일터새단장 GIP-AITX', 'https://www.gipax.kr', ['업종별 AI 전환 프로그램', '업무 시간 실측 진단', '직원 AI 활용 교육', 'AI 도입 후 점검·보완']],
    ['밤낮상담원', 'https://www.gipax.kr/agentbuild', ['24시간 AI 상담원 만들기', '홈페이지·카톡 문의 자동 응대', '자주 묻는 질문 정리·학습', '상담 기록 요약 보고']],
    ['콘텐츠방앗간', 'https://www.gipax.kr/content', ['블로그·SNS 글감 만들기', '한 번 쓴 글을 여러 채널용으로 다듬기', '짧은 영상 대본 만들기', '콘텐츠 발행 달력 관리']],
    ['경력 책방', 'https://www.gipax.kr/creator', ['자서전 대필·출간', '회사 역사·창업기 책', '칼럼·강의를 책으로 엮기', '전자책 출간·판매 연결']],
    ['K-메디투어', 'https://www.gipax.kr/meditour', ['병원 다국어 상담봇', '외국인 환자 문의 응대', '진료 안내문 다국어 번역', '해외 환자 유치 홍보 콘텐츠']],
    ['삶의 신호', 'https://www.gipax.kr/lifesignal/', ['도사 30인 말하는 영상 상담(재미)', '사주·별자리·타로 풀이 PDF', '오늘의 운세 알림', '고민 주제별 도사 추천']],
    ['뷰티수출관', 'https://www.gipax.kr/kbeauty', ['아마존·월마트 진출 전 검증', '수출 원가·마진 계산', '선적 72시간 체크리스트', 'K-뷰티 수출 대행']],
    ['다국어 영상', 'https://www.gipax.kr/dub', ['영상 하나 24개국 언어 더빙', '다국어 자막 제작', '나라별 소셜 송출', '책·상품 소개 영상 낭독']],
    ['맡김 AI', 'https://matgimai.com', ['고객 전화·문의 정리와 답장 초안', '견적·미수금 한 화면 관리', '정부 지원 서류 준비 안내', '사장님 일정·할 일 정리']],
    ['GIP 보안관', 'https://gipguard.kr', ['무료 공격표면 점검', '4대 보안 상품 도입 대행', '양자내성암호 전환 준비', '해킹 사고 긴급 대응 연결']],
    ['AI 웹스튜디오', 'https://bizauto.co.kr/#webmall', ['작은 회사 홈페이지 제작', '광고 배너·상세페이지 디자인', 'AI 비서가 읽기 쉬운 홈 구조(llms.txt)', '홈페이지 유지·보안 관리']]
  ];
  var C = ['사람 편집자 최종 확인 — AI 결과물을 편집국 기준으로 검수', '돈·제출·전화는 매번 본인 승인', '판매·결제·환불은 국회일보사 한 창구', '전화 한 통 02-783-3114로 40개 홈 연결'];
  var R = [
    ['한 손님 한 담당', '손님을 처음 맞은 홈의 에이전트가 끝까지 담당합니다.'],
    ['3초 연결', '다른 홈이 더 잘하는 일이면 요약을 붙여 바로 넘깁니다. 손님은 같은 말을 두 번 하지 않습니다.'],
    ['한 일은 한 홈만', '두 홈이 같은 일을 하지 않습니다. 겹치면 대표 홈 하나로 모읍니다.'],
    ['무료 진단 먼저', '진단·점검을 먼저 드리고, 유료 제안은 그다음입니다.'],
    ['돈·제출·전화는 승인 후', '결제·서류 제출·대리 전화는 손님 확인을 받은 뒤에만 합니다.'],
    ['출처 없는 숫자 금지', '숫자·사실은 출처와 날짜를 붙이고, 기사·자료는 편집국이 확인합니다.'],
    ['매일 1+1 공유', '단톡방에 매일 막힌 일 1개, 잘된 일 1개를 올리고 다음 날 고칩니다.'],
    ['정보는 필요한 만큼만', '손님 정보는 일을 맡은 홈에만, 꼭 필요한 만큼만 넘깁니다.'],
    ['묶음 안내', '한 손님이 두 홈 이상을 쓰면 묶음 혜택을 함께 안내합니다.'],
    ['결론부터', '답은 결론 → 다음 행동 1개 → 담당 연락처 순서로 짧게 드립니다.'],
    ['투자 권유·수익 보장 없음', '정보와 도구를 드리고, 판단은 손님이 합니다.'],
    ['마지막은 사람', '중요한 결과물은 사람이 마지막으로 확인하고 내보냅니다.']
  ];
  window.GIP100 = { homes: H, common: C, rules: R };
  var host = location.hostname.replace(/^www\./, ''), path = location.pathname.replace(/\/$/, '');
  function here() {
    var best = null, bl = -1, qp = new URLSearchParams(location.search).get('p');
    H.forEach(function (h) {
      try {
        var u = new URL(h[1], location.href), hh = u.hostname.replace(/^www\./, ''); if (hh !== host) return;
        if (u.search) { var up = u.searchParams.get('p'); if (up && qp && up === qp) { best = h; bl = 999; } return; }
        if (u.hash) return;
        var p = u.pathname.replace(/\/$/, ''); if (path.indexOf(p) === 0 && p.length > bl) { best = h; bl = p.length; }
      } catch (e) {}
    });
    return best;
  }
  function strip(h, anchorEl, sid) {
    sid = sid || 'gip-s100';
    if (D.getElementById(sid) || /\/gip100/.test(path)) return;
    h = h || here(); if (!h) return;
    if (!D.getElementById('gip-s100-css')) { var st = D.createElement('style'); st.id = 'gip-s100-css'; st.textContent = '#gip-s100,.gip-s100x{max-width:1200px;margin:24px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif}.gip-s100x *{box-sizing:border-box}.gip-s100x .s-in{background:#FFF7ED;border:2px solid #C2410C;border-radius:16px;padding:18px 18px}.gip-s100x .s-k{display:inline-block;background:#C2410C;color:#fff;font-weight:900;font-size:12.5px;border-radius:999px;padding:3px 11px}.gip-s100x h2{margin:8px 0 10px;font-size:clamp(18px,2.6vw,23px);color:#7C2D12;word-break:keep-all}.gip-s100x ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.gip-s100x li{background:#fff;border:1px solid #FED7AA;border-radius:10px;padding:10px 12px;font-size:14.5px;line-height:1.5;color:#1F2937;word-break:keep-all}.gip-s100x li i{font-style:normal;font-weight:900;color:#C2410C;margin-right:6px;font-size:12.5px}.gip-s100x .s-f{margin:12px 0 0;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;font-size:13.5px;color:#7C2D12}.gip-s100x .s-f a{font-weight:900;color:#fff;background:#1B2A6B;border-radius:9px;padding:7px 12px;text-decoration:none}@media(max-width:900px){.gip-s100x ol{grid-template-columns:1fr 1fr}}@media(max-width:520px){.gip-s100x ol{grid-template-columns:1fr}}'; D.head.appendChild(st); }
    var idx = H.indexOf(h), start = idx * 4 + 1;
    var sec = D.createElement('section'); sec.id = sid; sec.className = 'gip-s100x'; sec.setAttribute('aria-label', 'GIP 서비스 100 중 이 홈의 서비스');
    sec.innerHTML = '<div class="s-in"><span class="s-k">GIP SERVICE 100 · 에이전트 단톡방이 함께 일합니다</span><h2>' + h[0] + ' 담당 · GIP 100 서비스</h2><ol>' + h[2].map(function (t, i) { var n = start + i; return '<li><i>' + (n < 10 ? '00' : n < 100 ? '0' : '') + n + '</i>' + t + '</li>'; }).join('') + '</ol><p class="s-f"><span>40개 홈 에이전트가 한 단톡방에서 손님 일을 나눠 맡습니다 — 다른 홈이 더 잘하는 일은 요약을 붙여 바로 연결합니다.</span><a href="https://globalinvestpartner.com/gip100/">GIP 100 서비스·단톡방 룰 전체 보기 →</a></p></div>';
    var o = D.getElementById('gip-only30'), fs = D.querySelectorAll('body > footer, footer'), f = fs.length ? fs[fs.length - 1] : null, at = o || f;
    if (anchorEl && anchorEl.parentNode) { anchorEl.parentNode.insertBefore(sec, anchorEl.nextSibling); return; }
    if (at && at.parentNode) at.parentNode.insertBefore(sec, at); else D.body.appendChild(sec);
  }
  function go() {
    try { strip(); } catch (e) {}
    try { var wm = D.getElementById('webmall'); if (wm) { var ws = null; H.forEach(function (h) { if (/#webmall$/.test(h[1])) ws = h; }); if (ws) strip(ws, wm.closest('section') || wm, 'gip-s100-web'); } } catch (e) {}
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { setTimeout(go, 50); }); else setTimeout(go, 50);
})();
