/* GIP AI 비서 · AI 서비스 활용 100가지 v1.0 (2026-12-18) — 40개 홈 공통
   메타 Muse · 피클 · 모두의 AI의 강점을 모아 웹 홈페이지에 맞게 옮긴 비서 체계:
   - 피클: 말 한마디에서 '의도'를 먼저 파악해 알맞은 처리로 보내기, 실행 전 승인, 비밀번호는 AI에 넘기지 않기
   - Muse: 주제별로 나눠 이어 가는 대화(사이드 채팅), 비서 이름·말투 맞춤, 남에게 보내는 글에 'AI 작성' 표시
   - 모두의 AI: 앱·가입 없이 전화·문자로도 시작, 공식 연결만 사용, 어르신·처음 쓰는 분을 위한 쉬운 모드
   기록은 이용자 기기(브라우저)에만 저장하고 서버로 보내지 않습니다. */
(function () {
  if (window.__gipAi100) return; window.__gipAi100 = '1.2';
  var D = document, KS = 'gipAi100', S = {};
  try { S = JSON.parse(localStorage.getItem(KS) || '{}'); } catch (e) {}
  function save() { try { localStorage.setItem(KS, JSON.stringify(S)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var U = {
    gip: ['GIP 지주', 'https://globalinvestpartner.com/'], ic: ['인텔코어', 'https://intelcore.kr/'], ql: ['큐렌즈', 'https://intelcore.kr/qlens'],
    ne: ['뉴스엔진', 'https://newsengineai.com/'], bk: ['마이이북스토어', 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=' + encodeURIComponent('마이이북스토어')],
    ba: ['바로앱', 'https://baroapp.kr/'], fg: ['핀게임', 'https://www.fingame.kr/'], km: ['용돈학교', 'https://kidsmoneyai.com/'], bj: ['보조24', 'https://bojo24.co.kr/'],
    pf: ['정책자금', 'https://policyfund.co.kr/'], so: ['나홀로사장', 'https://intelcore.kr/solo/'], bz: ['비즈오토', 'https://bizauto.co.kr/'], ax: ['GIP-AITX', 'https://www.gipax.kr/'],
    ag: ['밤낮상담원', 'https://www.gipax.kr/agentbuild'], ct: ['콘텐츠방앗간', 'https://www.gipax.kr/content'], cr: ['경력 책방', 'https://www.gipax.kr/creator'],
    md: ['K-메디투어', 'https://www.gipax.kr/meditour'], ls: ['삶의 신호', 'https://www.gipax.kr/lifesignal/'], kb: ['뷰티수출관', 'https://www.gipax.kr/kbeauty'],
    dub: ['다국어 영상', 'https://www.gipax.kr/dub'], mg: ['맡김', 'https://matgimai.com/'], gd: ['GIP 보안관', 'https://gipguard.kr/'], web: ['AI 웹스튜디오', 'https://bizauto.co.kr/#webmall'],
    kw: ['한류지금', 'https://www.gipax.kr/kwave/'], hl: ['헬로법', 'https://www.gipax.kr/hellawyer/'], tx: ['세무도움', 'https://www.gipax.kr/tax/'],
    ac: ['AI 창업스쿨', 'https://www.gipax.kr/academy/'], uc: ['유니콘패스', 'https://www.gipax.kr/unicorn/']
  };
  // [분야, [제목, 한 줄 설명, 연결 홈]]
  var C = [
    ['일정·생활 비서', [
      ['하루 일정 한 번에 정리', '흩어진 약속·마감을 한 줄 목록과 달력 파일로 정리합니다.', 'mg'], ['마감 알림 달력 등록', '지원금·세금·공고 마감을 휴대폰 달력에 미리 넣습니다.', 'bj'],
      ['출장·외근 동선 짜기', '방문지를 넣으면 순서와 준비물을 정리합니다.', 'mg'], ['회의록 요약과 할 일 뽑기', '녹음·메모를 넣으면 결정 사항과 담당을 나눕니다.', 'bz'],
      ['자주 쓰는 계산 바로', '대출 이자·할인·환율 같은 생활 계산을 바로 합니다.', 'ba'], ['장보기·살림 목록', '계절 살림 준비물을 목록으로 만들어 줍니다.', 'mg'],
      ['답장 초안 만들기', '받은 메시지에 맞는 정중한 답장 초안을 씁니다(보내기 전 확인).', 'mg'], ['오늘의 경제 브리핑 3줄', '출근길에 읽을 핵심 경제 뉴스를 짧게 받습니다.', 'ic'],
      ['운세·띠별 한마디(재미)', '하루를 여는 가벼운 운세 콘텐츠를 봅니다.', 'ls'], ['처음 쓰는 분 쉬운 모드', '큰 글씨·쉬운 말로 비서를 씁니다(아래 설정).', 'gip']]],
    ['돈·투자 공부', [
      ['기업 숫자 쉽게 읽기', '재무제표 핵심 숫자를 쉬운 말로 풀어 봅니다.', 'ql'], ['오늘 시장 흐름 공부', '지수·업종 흐름을 공부용으로 정리합니다(투자 권유 아님).', 'ic'],
      ['복리·적금 계산', '목표 금액까지 기간과 월 납입액을 계산합니다.', 'fg'], ['경제 용어 풀이', '어려운 경제 용어를 예시와 함께 설명합니다.', 'ic'],
      ['칼럼 요약 듣기', '「조찬우의 직설」 칼럼 핵심을 짧게 받아 봅니다.', 'ic'], ['투자 공부 책 고르기', '수준에 맞는 투자 공부 전자책을 찾습니다.', 'bk'],
      ['게임으로 금융 감각', '퀴즈·게임으로 금리·물가 감각을 익힙니다.', 'fg'], ['가계부 항목 나누기', '지출 내역을 항목별로 나눠 새는 돈을 찾습니다.', 'ba'],
      ['통합 구독으로 몰아 보기', '칼럼·브리핑·책을 한 번에 받는 방법을 봅니다.', 'gip'], ['위험 신호 체크리스트', '과장 광고·고수익 보장 권유를 걸러 내는 점검표.', 'gd']]],
    ['정부 지원·정책자금', [
      ['내 가구 받을 지원금 찾기', '나이·가구·소득 조건으로 받을 수 있는 지원을 찾습니다.', 'bj'], ['회사 정책자금 찾기', '업력·업종에 맞는 정책자금과 공고를 찾습니다.', 'pf'],
      ['사업계획서 뼈대 잡기', '공고 평가표에 맞춘 목차와 빈칸 질문을 받습니다.', 'pf'], ['창업 지원 단계 확인', '예비·초기·도약 단계별 지원을 정리합니다.', 'ac'],
      ['신청 서류 준비 목록', '공고별로 챙길 서류를 체크리스트로 받습니다.', 'bj'], ['1인 창업 자격 진단', '1인 창조기업 지원 자격을 스스로 점검합니다.', 'so'],
      ['AI 바우처 알아보기', 'AI·데이터 바우처 같은 디지털 전환 지원을 봅니다.', 'ax'], ['투자·팁스 공부', '투자 유치와 팁스 준비 순서를 배웁니다.', 'uc'],
      ['지원금 사기 피하기', '대행 수수료·선입금 요구 같은 위험 신호를 확인합니다.', 'gd'], ['마감 놓치지 않기', '관심 공고 마감일을 달력에 넣어 둡니다.', 'pf']]],
    ['사업 업무 자동화', [
      ['반복 업무 찾기 진단', '매일 손으로 하는 일을 적으면 자동화 후보를 고릅니다.', 'bz'], ['엑셀·PDF 정리 자동화', '표 합치기·서식 바꾸기를 도구로 처리합니다.', 'bz'],
      ['회사 AI 전환 진단', '부서별로 AI를 붙일 곳과 순서를 정리합니다.', 'ax'], ['업종별 AI 에이전트', '업종에 맞는 AI 일꾼 구성을 살펴봅니다.', 'ax'],
      ['견적·발주 문서 초안', '견적서·발주서 초안을 빠르게 만듭니다(최종 확인 필수).', 'bz'], ['직원 교육 자료 만들기', '업무 매뉴얼을 교육용 자료로 바꿉니다.', 'cr'],
      ['M&A·기업승계 알아보기', '회사를 넘기거나 인수할 때의 절차를 봅니다.', 'bz'], ['설치 없는 업무 앱', '설치 없이 바로 쓰는 웹 앱을 고릅니다.', 'ba'],
      ['CEO 업무 맡기기', '보고서 요약·일정 조율 같은 CEO 업무를 비서에게 맡깁니다.', 'mg'], ['1명이 AI 군단 지휘', '창업자 1명 + AI 에이전트 운영 원칙을 배웁니다.', 'uc']]],
    ['마케팅·콘텐츠', [
      ['블로그 글감 뽑기', '업종에 맞는 이번 달 글감 목록을 받습니다.', 'ct'], ['SNS 게시물 초안', '인스타·스레드용 짧은 글 초안을 만듭니다.', 'ct'],
      ['쇼츠 대본 쓰기', '30초 쇼츠 대본과 썸네일 문구를 만듭니다.', 'ct'], ['보도자료 초안', '신제품·행사 보도자료 뼈대를 씁니다.', 'ne'],
      ['홈페이지·광고 만들기', '홈페이지와 광고 소재 제작을 의뢰합니다.', 'web'], ['영상 여러 나라 말로', '한 영상을 여러 언어 자막·더빙으로 넓힙니다.', 'dub'],
      ['내 경력을 책으로', '경력을 전자책·강의로 묶는 순서를 봅니다.', 'cr'], ['IR 자료 정리', '투자자용 회사 소개 자료를 정리합니다.', 'ne'],
      ['고객 후기 모으는 법', '진짜 후기를 정직하게 모으는 방법(지어낸 후기 금지).', 'ag'], ['검색에 잘 보이기', 'AI 검색·포털에 잘 보이는 글쓰기 요령.', 'ct']]],
    ['법률·세무·서류', [
      ['생활 법률 질문', '임대차·계약 같은 생활 법률 정보를 쉽게 봅니다(법률 자문 아님).', 'hl'], ['계약서 서식 찾기', '자주 쓰는 계약서·내용증명 서식을 찾습니다.', 'hl'],
      ['세무 일정 챙기기', '부가세·원천세 같은 세무 마감을 미리 챙깁니다.', 'tx'], ['영수증·카드 정리', '카드 사용 내역을 항목별로 정리합니다.', 'tx'],
      ['홈택스 직접 신고 길잡이', '직접 신고 순서를 단계별로 따라 합니다.', 'tx'], ['서류 쉬운 말 풀이', '어려운 공문·약관을 쉬운 말로 요약합니다.', 'hl'],
      ['변호사·세무사 상담 준비', '상담 전에 정리할 사실·질문 목록을 만듭니다.', 'hl'], ['개인정보 처리 점검', '고객 정보 다루는 방식을 점검표로 봅니다.', 'gd'],
      ['법인 서류 준비', '법인 설립·변경 때 챙길 서류를 봅니다.', 'hl'], ['정부 지원금 세금 처리', '지원금 받은 뒤 세금 처리 기본을 확인합니다.', 'tx']]],
    ['고객 응대·상담', [
      ['24시간 AI 상담원', '밤에도 고객 문의에 먼저 답하는 상담원을 둡니다.', 'ag'], ['자주 묻는 질문 만들기', '문의 기록으로 FAQ를 자동으로 정리합니다.', 'ag'],
      ['문의 답변 초안', '고객 문의에 대한 답변 초안을 씁니다(보내기 전 확인).', 'mg'], ['불만 응대 문장', '화난 고객에게 보낼 차분한 답변을 만듭니다.', 'mg'],
      ['외국인 고객 응대', '외국어 문의를 번역하고 답합니다.', 'md'], ['병원 다국어 상담', '외국인 환자 상담 흐름을 준비합니다.', 'md'],
      ['전화 전 AI 먼저', '전화 대기 없이 AI 자동 응답부터 받습니다.', 'gip'], ['예약 안내 문자 초안', '예약 확인·변경 안내 문자를 만듭니다.', 'ag'],
      ['상담 내용 요약', '긴 상담 기록을 한눈에 보는 요약으로 바꿉니다.', 'ag'], ['소비자 안내 데스크', '40개 홈 공통 연락처와 상담 창구를 봅니다.', 'gip']]],
    ['교육·자녀', [
      ['아이 용돈 교육', '나이에 맞는 용돈·저축 습관 교육을 시작합니다.', 'km'], ['금융 게임으로 놀며 배우기', '아이와 함께 하는 금융 게임.', 'fg'],
      ['AI 창업 강의 듣기', '3·6·12개월 온라인 창업 과정을 봅니다.', 'ac'], ['AI 활용 공부 책', 'AI를 일에 쓰는 법을 책으로 배웁니다.', 'bk'],
      ['아이 질문에 쉬운 답', '아이의 경제 질문을 쉬운 말로 설명합니다.', 'km'], ['형성평가 퀴즈', '배운 내용을 3문제 퀴즈로 확인합니다.', 'ac'],
      ['경력 강의 만들기', '내 경험을 강의 커리큘럼으로 정리합니다.', 'cr'], ['부모 금융 상식', '부모가 먼저 알아 둘 금융 상식을 봅니다.', 'km'],
      ['실패에서 배우기 체크', '창업 실패를 배움으로 바꾸는 12가지 점검.', 'uc'], ['오디오로 듣는 공부', '책과 칼럼을 귀로 듣는 방법.', 'bk']]],
    ['해외·K-컬처', [
      ['24개국 언어로 보기', '홈페이지를 24개국 언어로 바꿔 봅니다.', 'gip'], ['K-뷰티 해외 판매', '아마존·월마트 수출 대행을 알아봅니다.', 'kb'],
      ['한류 소식 모아 보기', 'K-팝·드라마·푸드 소식을 한곳에서 봅니다.', 'kw'], ['외국인 환자 유치', '병원의 외국인 환자 맞이 준비.', 'md'],
      ['영상 다국어 더빙', '마케팅 영상을 여러 언어로 바꿉니다.', 'dub'], ['해외 진출 지원 찾기', '수출·해외 진출 정책자금을 찾습니다.', 'pf'],
      ['해외 바이어 메일 초안', '영문 제안 메일 초안을 씁니다(보내기 전 확인).', 'mg'], ['K-컬처 책 읽기', '세계가 한국에 빠지는 이유를 책으로 봅니다.', 'bk'],
      ['글로벌 IR 자료', '해외 투자자용 영문 회사 소개를 준비합니다.', 'ne'], ['해외 사기 주의', '해외 거래 사기 유형을 미리 확인합니다.', 'gd']]],
    ['보안·안전', [
      ['우리 회사 보안 점검', '중소기업 보안 기본 점검표로 진단합니다.', 'gd'], ['피싱 메일 구별', '의심 메일·문자를 구별하는 요령.', 'gd'],
      ['비밀번호는 AI에 주지 않기', '로그인 정보는 본인이 직접 입력하는 원칙.', 'gd'], ['악성 링크 확인', '수상한 링크를 누르기 전에 확인하는 방법.', 'gd'],
      ['직원 보안 교육', '직원용 보안 수칙을 교육 자료로 만듭니다.', 'gd'], ['고객 정보 보호', '고객 정보 보관·파기 기본을 점검합니다.', 'gd'],
      ['긴급 상담 연결', '보안 사고가 의심되면 바로 상담을 요청합니다.', 'gd'], ['AI가 한 일 기록 보기', '비서에게 맡긴 일과 결과를 기록으로 확인합니다.', 'mg'],
      ['백업 습관 만들기', '중요 파일 백업 주기를 정해 알림을 받습니다.', 'gd'], ['결제·외부 이동은 승인 뒤', '돈이 오가는 일은 꼭 본인이 확인한 뒤 진행합니다.', 'gip']]]
  ];
  var TOTAL = C.reduce(function (a, c) { return a + c[1].length; }, 0);
  var FIRST = [['kidsmoneyai', 7], ['fingame', 7], ['bojo24', 2], ['policyfund', 2], ['/solo', 2], ['/unicorn', 3], ['/academy', 7], ['bizauto', 3], ['/agentbuild', 6],
    ['/content', 4], ['/creator', 4], ['newsengine', 4], ['/meditour', 8], ['/kbeauty', 8], ['/dub', 8], ['/kwave', 8], ['gipguard', 9], ['/hellawyer', 5], ['hellolaw', 5],
    ['/tax', 5], ['/qlens', 1], ['intelcore', 1], ['matgimai', 0], ['baroapp', 0], ['/lifesignal', 0], ['gipax.kr', 3]];
  function first() { var h = location.host + location.pathname; for (var i = 0; i < FIRST.length; i++) if (h.indexOf(FIRST[i][0]) >= 0) return FIRST[i][1]; return 0; }
  var PR = ['피클 — 말 한마디의 의도를 먼저 파악해 알맞은 홈·도구로 보냅니다', '피클·모두의 AI — 돈이 오가거나 밖으로 보내는 일은 본인 승인 뒤에만', '피클 — 비밀번호·카드 번호는 AI에게 넘기지 않고 본인이 직접 입력',
    'Muse — 주제별로 나눠 이어 가는 대화, 다시 설명할 필요 없이', 'Muse — 비서 이름과 말투를 내 마음대로', 'Muse — 남에게 보내는 글에는 「AI 도움으로 작성」 표시',
    '모두의 AI — 앱·가입 없이 전화와 문자로도 시작', '모두의 AI — 처음 쓰는 분·어르신을 위한 큰 글씨 쉬운 모드', '기록은 내 기기에만 저장, 언제든 지우기'];
  function prompt(it, cat) {
    var nm = S.name || 'AI 비서', tone = S.tone || '정중하고 쉬운 말';
    return '[' + nm + '에게 맡길 일 · ' + cat + ']\n' + it[0] + ' — ' + it[1] + '\n' +
      '조건: ' + tone + '로 답해 주세요. 사실과 숫자는 출처를 붙이고, 모르면 모른다고 해 주세요. 결제·전송·예약 같은 실행은 하기 전에 저에게 먼저 확인받아 주세요. 비밀번호·카드 번호는 묻지 마세요.\n' +
      '참고 홈: ' + U[it[2]][0] + ' ' + U[it[2]][1] + '\n(남에게 보낼 글이면 끝에 「AI 도움으로 작성」을 붙여 주세요.)';
  }
  var CSS = '#gip-ai100{max-width:1200px;margin:48px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0f172a}' +
    '#gip-ai100 .a-hd{background:linear-gradient(135deg,#0B1F4D,#1E3A8A);color:#fff;border-radius:22px 22px 0 0;padding:26px 24px}#gip-ai100 .a-k{margin:0 0 8px;font:800 12.5px/1.2 system-ui,sans-serif;letter-spacing:.12em;color:#FDE68A}' +
    '#gip-ai100 h2{margin:0 0 8px;font-size:clamp(21px,3vw,30px);line-height:1.3;color:#fff;word-break:keep-all}#gip-ai100 .a-s{margin:0;color:#DCE4F5;font-size:15px;line-height:1.6;word-break:keep-all}' +
    '#gip-ai100 .a-bal{margin-top:8px;border-top:1px dashed #dbe3ee;padding-top:6px;font-size:12.5px;color:#334155}#gip-ai100 .a-bal summary{cursor:pointer;color:#0369A1;font-weight:700;list-style:none}#gip-ai100 .a-bal summary::-webkit-details-marker{display:none}#gip-ai100 .a-bal ol{margin:6px 0 4px;padding-left:18px}#gip-ai100 .a-g .a-bal ol li{display:list-item;margin:2px 0;padding:0;border:0;border-radius:0;background:none;box-shadow:none;min-height:0;font-size:12.5px;line-height:1.45;color:#334155}#gip-ai100 .a-g .a-bal ol li b{display:inline;font-size:12.5px;color:#0C4A6E;margin:0 4px 0 0}#gip-ai100 .a-g .a-bal a{display:inline-block;background:#0284C7;color:#fff;padding:5px 10px;border-radius:999px;margin:2px 0}#gip-ai100 .a-bal small{display:block;color:#64748b;font-size:11.5px}' +
    '#gip-ai100 .a-bd{border:1px solid #dbe3ee;border-top:0;border-radius:0 0 22px 22px;background:#fff;padding:18px}' +
    '#gip-ai100 .a-pr{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;margin:0 0 16px;padding:0;list-style:none}#gip-ai100 .a-pr li{background:#F5F7FB;border-radius:12px;padding:9px 12px;font-size:13.5px;line-height:1.5;word-break:keep-all}' +
    '#gip-ai100 .a-set{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 14px;font-size:14px}#gip-ai100 .a-set input,#gip-ai100 .a-set select{border:1px solid #cbd5e1;border-radius:10px;padding:8px 10px;font:inherit;max-width:100%}' +
    '#gip-ai100 .a-set label{display:inline-flex;gap:6px;align-items:center;white-space:nowrap}#gip-ai100 .a-q{flex:1 1 220px}' +
    '#gip-ai100 .a-tabs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:thin}#gip-ai100 .a-tabs button{flex:0 0 auto;border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:8px 13px;font:700 13.5px "Noto Sans KR",system-ui,sans-serif;cursor:pointer;color:#0B1F4D}' +
    '#gip-ai100 .a-tabs button[aria-selected=true]{background:#0B1F4D;color:#fff;border-color:#0B1F4D}' +
    '#gip-ai100 .a-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:10px;margin:0;padding:0;list-style:none}' +
    '#gip-ai100 .a-g li{border:1px solid #e2e8f0;border-radius:14px;padding:13px 14px;display:flex;flex-direction:column;gap:6px;background:#FCFDFF}#gip-ai100 .a-g i{font-style:normal;font-weight:900;color:#B45309;font-size:12.5px}' +
    '#gip-ai100 .a-g b{font-size:15.5px;line-height:1.35;word-break:keep-all}#gip-ai100 .a-g p{margin:0;font-size:13.5px;line-height:1.55;color:#475569;word-break:keep-all;flex:1}' +
    '#gip-ai100 .a-g .a-b{display:flex;flex-direction:column;align-items:flex-start;gap:6px}#gip-ai100 .a-g a,#gip-ai100 .a-g button{font:700 12.5px "Noto Sans KR",system-ui,sans-serif;border-radius:9px;padding:7px 10px;text-decoration:none;cursor:pointer}' +
    '#gip-ai100 .a-g a{background:#0B1F4D;color:#fff;border:1px solid #0B1F4D}#gip-ai100 .a-g button{background:#fff;color:#0B1F4D;border:1px solid #cbd5e1}' +
    '#gip-ai100 .a-ft{margin:14px 0 0;font-size:13px;color:#64748b;line-height:1.6;word-break:keep-all}#gip-ai100 .a-ft a{color:#1E3A8A}#gip-ai100 .a-n{font-size:13px;color:#64748b;margin:0 0 8px}' +
    '#gip-ai100 .a-more{display:block;width:100%;margin:14px 0 0;padding:16px 18px;border:0;border-radius:14px;background:#DC2626;color:#fff;font:900 clamp(16px,2vw,19px)/1.35 "Noto Sans KR",system-ui,sans-serif;cursor:pointer;letter-spacing:-.01em;word-break:keep-all;box-shadow:0 6px 16px rgba(220,38,38,.28)}#gip-ai100 .a-more:hover{background:#B91C1C}' +
    '#gip-ai100 .a-pw{display:flex;flex-direction:column;gap:8px;border-top:3px solid #0B1F4D;padding-top:10px;margin-top:4px}#gip-ai100 .a-pw label,#gip-ai100 .a-pw .p-t{font-weight:800;font-size:14.5px;color:#0B1F4D;display:block}#gip-ai100 .a-pw textarea{display:block;width:100%;box-sizing:border-box;margin-top:5px;border:2px solid #0B1F4D;border-radius:10px;padding:10px;font:400 16px/1.55 "Noto Sans KR",system-ui,sans-serif;color:#0f172a;background:#fff;resize:vertical}#gip-ai100 .a-pw .p2{border-color:#B45309}#gip-ai100 .a-pw .p-o{display:flex;flex-wrap:wrap;gap:6px}#gip-ai100 .a-pw button,#gip-ai100 .a-pw a{min-height:40px;display:inline-flex;align-items:center}#gip-ai100 .a-pw small{font-size:13px;line-height:1.5;color:#475569}' +
    'html.gip-big body{font-size:118%}html.gip-big #gip-ai100 .a-g b{font-size:18px}html.gip-big #gip-ai100 .a-g p{font-size:16px}';
  // 질문 창 → AI 열기 → AI 답 붙여 넣기 창
  function paste(li, t, no) {
    var K = 'gip-ai-ans-' + no, w = D.createElement('div'); w.className = 'a-pw';
    w.innerHTML = '<label>1. 질문 창<textarea class="p1" rows="7"></textarea></label><button type="button" data-w="cq">질문 복사</button>' +
      '<span class="p-t">2. AI 열기</span><div class="p-o"><a data-ai="g" href="https://chatgpt.com/" target="_blank" rel="noopener">챗GPT</a><a data-ai="m" href="https://gemini.google.com/app" target="_blank" rel="noopener">제미나이</a><a data-ai="c" href="https://claude.ai/new" target="_blank" rel="noopener">클로드</a></div><small>누르면 질문이 복사되고 AI가 열립니다. 대화 칸이 비어 있으면 붙여 넣으세요.</small>' +
      '<label>3. AI 답 붙여 넣기 창<textarea class="p2" rows="6" placeholder="AI가 준 답을 여기에 붙여 넣으세요."></textarea></label><div class="p-o"><button type="button" data-w="pa">붙여 넣기</button><button type="button" data-w="ca">답 복사</button><button type="button" data-w="xa">답 지우기</button></div><small class="p-m" role="status">답은 이 기기에만 남습니다. 비밀번호와 카드 번호는 넣지 마세요.</small>';
    li.insertBefore(w, li.querySelector('.a-bal'));
    var q = w.querySelector('.p1'), a = w.querySelector('.p2'), m = w.querySelector('.p-m'), say = function (x) { m.textContent = x; };
    q.value = t; try { a.value = localStorage.getItem(K) || ''; } catch (x) {}
    var keep = function () { try { localStorage.setItem(K, a.value); } catch (x) {} };
    var copy = function (el, x) { var no = function () { el.focus(); el.select(); say('글을 골라 두었습니다. 길게 누르거나 Ctrl+C로 복사하세요.'); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(el.value).then(function () { say(x); }, no); else no(); };
    a.addEventListener('input', keep);
    w.addEventListener('click', function (e) {
      var l = e.target.closest('a[data-ai]'), b = e.target.closest('button[data-w]');
      if (l) { var u = l.href.split('?')[0]; l.href = q.value === t && l.dataset.ai !== 'm' ? u + '?q=' + encodeURIComponent(t) : u; copy(q, '질문을 복사했습니다. AI 대화 칸에 붙여 넣으세요.'); return; }
      if (!b) return; var k = b.dataset.w;
      if (k === 'cq') copy(q, '질문을 복사했습니다. 2번에서 AI를 여세요.');
      if (k === 'ca') { if (a.value) copy(a, '답을 복사했습니다.'); else say('붙여 넣은 답이 없습니다.'); }
      if (k === 'xa') { a.value = ''; keep(); say('답을 지웠습니다.'); }
      if (k === 'pa') { var no = function () { a.focus(); say('창을 길게 눌러 붙여넣기를 고르세요. 컴퓨터는 Ctrl+V입니다.'); }; if (navigator.clipboard && navigator.clipboard.readText) navigator.clipboard.readText().then(function (x) { if (!x.trim()) return say('복사한 글이 없습니다. AI 답을 먼저 복사하세요.'); if (x.trim() === q.value.trim()) return say('지금 복사된 것은 질문입니다. AI 답을 복사해 오세요.'); a.value += (a.value ? '\n\n' : '') + x; keep(); say('답을 붙여 넣었습니다.'); }, no); else no(); }
    });
    q.scrollIntoView({ block: 'nearest' });
  }
  function build() {
    if (D.getElementById('gip-ai100')) return;
    var st = D.createElement('style'); st.id = 'gip-ai100-css'; st.textContent = CSS; D.head.appendChild(st);
    if (S.big) D.documentElement.classList.add('gip-big');
    var f = first(), sec = D.createElement('section'); sec.id = 'gip-ai100'; sec.setAttribute('aria-label', 'GIP AI 비서 — AI 서비스 활용 100가지');
    sec.innerHTML = '<div class="a-hd"><p class="a-k">GIP AI AGENT · 40개 홈 공통</p><h2>GIP AI 비서 — AI 서비스 활용 100가지</h2>' +
      '<p class="a-s">메타 Muse · 피클 · 모두의 AI의 강점을 모아, 40개 홈의 도구를 말 한마디로 찾아 쓰도록 엮었습니다. 할 일을 고르면 맞는 홈으로 안내하고, 쓰시는 AI(챗GPT·제미나이·클로드·피클 등)에 그대로 붙여 넣을 요청문을 만들어 드립니다.</p></div>' +
      '<div class="a-bd"><ul class="a-pr">' + PR.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
      '<div class="a-set"><input class="a-q" type="search" placeholder="무엇을 도와드릴까요? 예: 지원금, 세금, 쇼츠, 보안" aria-label="AI 활용 찾기">' +
      '<label>비서 이름 <input class="a-nm" type="text" maxlength="12" placeholder="AI 비서" style="width:110px"></label>' +
      '<label>말투 <select class="a-tn"><option>정중하고 쉬운 말</option><option>짧고 핵심만</option><option>친근한 말</option><option>보고서체</option></select></label>' +
      '<label><input class="a-bg" type="checkbox"> 큰 글씨 쉬운 모드</label></div>' +
      '<div class="a-tabs" role="tablist"></div><p class="a-n" aria-live="polite"></p><ul class="a-g"></ul><button type="button" class="a-more"></button>' +
      '<p class="a-ft">앱 없이 시작: 전화 <a href="tel:027833114">02-783-3114</a> · 문자 <a href="sms:01045996114">010-4599-6114</a>. 이 비서는 안내와 요청문 작성을 돕고, 결제·전송·예약은 대신 실행하지 않습니다. 투자·법률·세무 내용은 일반 정보이며 전문가 판단을 대신하지 않습니다. 설정은 이 기기에만 저장됩니다.</p></div>';
    var ft = D.querySelector('body > footer') || [].slice.call(D.querySelectorAll('footer')).pop();
    // 2026-12-18: 40개 홈 모두 본문 맨 아래(바닥글 바로 위)에 배치
    // 2026-12-18: 소비자 안내 데스크가 맨 아래, AI 비서 상자는 그 바로 위
    function anchor() { return D.getElementById('gip-desk') || D.querySelector('body > footer') || [].slice.call(D.querySelectorAll('footer')).pop(); }
    var ft0 = anchor(); if (ft0 && ft0.parentNode) ft0.parentNode.insertBefore(sec, ft0); else D.body.appendChild(sec);
    var keep = 0; (function stay() { var f2 = anchor(); if (f2 && f2.parentNode) { var p = f2.previousElementSibling; while (p && (/^(gbw-spacer)$/.test(p.id) || p.tagName === 'SCRIPT' || p.tagName === 'STYLE')) p = p.previousElementSibling; if (p !== sec) f2.parentNode.insertBefore(sec, f2); } if (++keep < 24) setTimeout(stay, 700); })();
    var more = sec.querySelector('.a-more'), tabs = sec.querySelector('.a-tabs'), grid = sec.querySelector('.a-g'), note = sec.querySelector('.a-n'), q = sec.querySelector('.a-q'), cur = f;
    var order = [f].concat(C.map(function (_, i) { return i; }).filter(function (i) { return i !== f; }));
    tabs.innerHTML = '<button type="button" data-c="all" aria-selected="false">전체 ' + TOTAL + '</button>' + order.map(function (i) { return '<button type="button" role="tab" data-c="' + i + '" aria-selected="' + (i === f) + '">' + esc(C[i][0]) + '</button>'; }).join('');
    function draw() {
      var kw = q.value.trim(), rows = [];
      var NN = 0; C.forEach(function (c, ci) { c[1].forEach(function (it, ii) { var n = ++NN; if ((cur === 'all' || cur === ci || kw) && (!kw || (c[0] + it[0] + it[1] + U[it[2]][0]).indexOf(kw) >= 0)) rows.push([n, c[0], it]); }); });
      // 2026-12-20 대표 지시: 한 분야를 볼 때 12개 노출(모자라면 다음 분야에서 채움)
      if (!kw && cur !== 'all' && rows.length < 12) { var all = [], N2 = 0; C.forEach(function (c) { c[1].forEach(function (it) { all.push([++N2, c[0], it]); }); }); var lastN = rows.length ? rows[rows.length - 1][0] : 0; for (var k = 0; rows.length < 12 && k < all.length; k++) { var cand = all[(lastN + k) % all.length]; if (!rows.some(function (r) { return r[0] === cand[0]; })) rows.push(cand); } }
      note.textContent = kw ? '「' + kw + '」 찾은 결과 ' + rows.length + '가지' : (cur === 'all' ? '전체 ' + TOTAL + '가지' : C[cur][0] + ' ' + C[cur][1].length + '가지');
      if (more) { if (kw) more.style.display = 'none'; else { more.style.display = ''; more.textContent = cur === 'all' ? '▲ 접고 ' + C[f][0] + '만 보기' : '▼ 나의 생활 비서 나머지 ' + (TOTAL - Math.max(12, C[cur][1].length)) + '가지 모두 펼쳐보기'; } }
      var BAL = '<details class="a-bal"><summary>💧 도움이 됐다면 물풍선 응원 · 🎁 감사 선물 5가지</summary><ol><li><b>1개 1,000원</b> 감사 카드 + 40개 홈 무료 상품 지도</li><li><b>5개 5,000원</b> + 2027 작은 회사 1년 달력</li><li><b>10개 10,000원</b> + 투자 준비 IR 10장 템플릿</li><li><b>30개 30,000원</b> + CEO 4대 점검표 묶음</li><li><b>100개 100,000원</b> + 회사 맞춤 5단 성장 진단 리포트</li></ol><a href="https://www.gipax.kr/growth/#balloon">물풍선 보내기 →</a><small>기부금이 아닌 응원 결제 · 영수증 발행 · 7일 안 전액 환불</small></details>';
      grid.innerHTML = rows.map(function (r) {
        var it = r[2]; return '<li><i>' + String(r[0]).padStart(3, '0') + ' · ' + esc(r[1]) + '</i><b>' + esc(it[0]) + '</b><p>' + esc(it[1]) + '</p><div class="a-b">' +
          '<a href="' + esc(U[it[2]][1]) + '">' + esc(U[it[2]][0]) + '에서 하기 →</a><button type="button" data-n="' + r[0] + '">AI 질문 창 열기</button></div>' + BAL + '</li>';
      }).join('');
    }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cur = b.dataset.c === 'all' ? 'all' : +b.dataset.c; [].forEach.call(tabs.children, function (x) { x.setAttribute('aria-selected', x === b); }); q.value = ''; draw(); });
    q.addEventListener('input', draw);
    more.addEventListener('click', function () { var to = cur === 'all' ? f : 'all'; var b = tabs.querySelector('button[data-c="' + to + '"]'); if (b) b.click(); if (to === f) sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-n]'); if (!b) return; var n = +b.dataset.n, ci = 0; while (n > C[ci][1].length) { n -= C[ci][1].length; ci++; } var it = C[ci][1][n - 1], t = prompt(it, C[ci][0]);
      var li = b.closest('li'), had = li.querySelector('.a-pw'); if (had) { had.remove(); b.textContent = 'AI 질문 창 열기'; return; }
      var o = grid.querySelector('.a-pw'); if (o) { var ob = o.closest('li').querySelector('button[data-n]'); o.remove(); if (ob) ob.textContent = 'AI 질문 창 열기'; }
      paste(li, t, b.dataset.n); b.textContent = '질문 창 닫기';
    });
    var nm = sec.querySelector('.a-nm'), tn = sec.querySelector('.a-tn'), bg = sec.querySelector('.a-bg');
    nm.value = S.name || ''; if (S.tone) tn.value = S.tone; bg.checked = !!S.big;
    nm.addEventListener('change', function () { S.name = nm.value.trim(); save(); });
    tn.addEventListener('change', function () { S.tone = tn.value; save(); });
    bg.addEventListener('change', function () { S.big = bg.checked; save(); D.documentElement.classList.toggle('gip-big', bg.checked); });
    draw();
  }
  function go() { var n = 0; (function t() { if (D.getElementById('gip-desk') || D.querySelector('footer') || ++n > 10) build(); else setTimeout(t, 400); })(); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { setTimeout(go, 600); }); else setTimeout(go, 600);
})();
