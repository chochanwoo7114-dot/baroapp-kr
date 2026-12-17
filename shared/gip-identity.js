/* GIP 패밀리 홈별 개성(정체성) 레이어 v1 — 2026-12-17
   1) 홈마다 다른 제목 글꼴·색·바탕 질감·제목 장식·탭 모양
   2) 본문 중간에 「핵심 메뉴 5」 상자: 위에 메뉴 제목 5칸, 상자 안에 메뉴별 내용 노출
   생명신호(lifesignal)는 전담 에이전트 관리 — 제외 */
(function () {
  'use strict';
  var D = document;
  if (D.getElementById('gid-css')) return;
  var here = (location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '')).toLowerCase();
  if (/lifesignal/.test(here)) return;
  var qs = decodeURIComponent(location.search || '');

  // [제목 글꼴, 글꼴 굵기, 주색, 보조색, 바탕 질감, 제목 장식, 탭 모양, 상자 이름, 메뉴 5]
  var SITE = {
    'globalinvestpartner.com': ['Nanum Myeongjo', 800, '#0F2A4A', '#B8892B', 'paper', 'rule', 'folder', 'GIP 지주 핵심 5', [['GIP만 하는 일', /GIP만 하는 일/], ['30초 길찾기', /길찾기/], ['24개 사이트', /각자의 일과 다음 행동/], ['IR·연혁', /IR·연혁/], ['조찬우의 직설', /칼럼 피드/]]],
    'intelcore.kr': ['Hahmlet', 700, '#1E3A8A', '#C2410C', 'lines', 'rule', 'under', '인텔코어 서재 5', [['프리즘 브리핑', /프리즘 브리핑/], ['대가 104인', /대가 104인/], ['주식대학 100강', /주식대학 · 100강/], ['30대 메가섹터', /메가섹터/], ['리서치 데스크', /리서치 데스크/]]],
    'intelcore.kr/qlens': ['IBM Plex Sans KR', 700, '#0E6B58', '#0F172A', 'grid', 'mono', 'seg', '큐렌즈 지표 5', null],
    'intelcore.kr/solo': ['Do Hyeon', 400, '#3730A3', '#F59E0B', 'dots', 'mark', 'pill', '나홀로사장 시작 5', [['1인 기업 5단계', /다섯 단계 흐름/], ['성공 업종 베스트 10', /한국에서 AI로 성공/], ['추천 업종 39', /추천 업종 39/], ['10문항 체크', /10문항/], ['회원 등급', /기본 · 골드/]]],
    'chochanwoo7114-dot.github.io/gip-reserve': ['Gowun Batang', 700, '#7C2D12', '#4F46E5', 'paper', 'center', 'folder', '서재 둘러보기 5', null],
    'newsengineai.com': ['Noto Serif KR', 900, '#4C1D95', '#111827', 'lines', 'rule', 'under', '편집국 데스크 5', [['편집국 세 가지 일', /편집국이 맡는/], ['보도자료의 길', /보도자료 한 건/], ['IR 스튜디오', /IR 스토리보드/], ['기업 뉴스룸', /기업 뉴스룸/], ['매체 진단', /1분 매체/]]],
    'baroapp.kr': ['Jua', 400, '#86198F', '#0EA5E9', 'dots', 'sticker', 'pill', '바로앱 층별 5', [['오늘의 신상 앱', /신상 앱/], ['층별 안내', /층별 안내/], ['계산표', /계산표/], ['검증 기준', /검증 기준/], ['무료 입점', /입점/]]],
    'fingame.kr': ['Black Han Sans', 400, '#9F1239', '#FACC15', 'grid', 'stamp', 'seg', '오늘의 판 5', [['바로 플레이', /바로 플레이/], ['실시간 라운드', /새 라운드/], ['신작 판 10', /신작 판/], ['1분 뉴스 퀴즈', /1분 퀴즈/], ['내 기록판', /내 기록판/]]],
    'kidsmoneyai.com': ['Gaegu', 700, '#BE123C', '#0EA5E9', 'dots', 'mark', 'pill', '용돈학교 교실 5', [['나이별 수업', /나이를 골라요/], ['돈의 기초 이야기', /돈의 기초/], ['청소년 트랙', /청소년 금융/], ['금융 감각 진단', /금융 감각 진단/], ['어른을 위한 안내', /수업을 계획하는 어른/]]],
    'bojo24.co.kr': ['Gothic A1', 900, '#1D4ED8', '#0D9488', 'plain', 'under', 'seg', '보조24 바로 찾기 5', [['3분 혜택 진단', /3분 AI 혜택/], ['부처별 지원금', /부처별/], ['자치단체별', /자치단체별/], ['주민센터 신청형', /주민센터/], ['모든 국민 혜택', /모든 국민/]]],
    'policyfund.co.kr': ['Sunflower', 700, '#15803D', '#1E3A8A', 'grid', 'rule', 'folder', '정책자금 길잡이 5', [['자격 진단 나침반', /자격 진단 나침반/], ['부처별 자금', /어느 부처/], ['16개 시·도', /16개 시/], ['사업계획서', /사업계획서/], ['상담 신청', /상담 신청서/]]],
    'bizauto.co.kr': ['Orbit', 400, '#C2410C', '#0F172A', 'grid', 'mono', 'seg', '자동화 엔진 5', [['5단계 파이프라인', /파이프라인/], ['자동화 전후', /자동화 전후/], ['업종별 레버', /레버/], ['마케팅 도구 52', /52가지/], ['돌려받는 시간', /돌려받을 수 있는 시간/]]],
    'gipax.kr': ['Nanum Gothic Coding', 700, '#1D4ED8', '#B45309', 'grid', 'mono', 'under', '일터새단장 작업대 5', [['지금 돌려 보기', /지금 직접 돌려/], ['무료 체험', /무료 체험 상품/], ['업종 선택', /GIP-AITX 업종 선택/], ['신규 56종', /56종 — 상품 카드/], ['정부 지원', /정부 지원금 완전 가이드/]]],
    'gipax.kr/agentbuild': ['Stylish', 400, '#0F766E', '#1E293B', 'lines', 'under', 'pill', '밤낮상담원 5', [['다섯 단계', /다섯 단계로/], ['일하는 세 장면', /세 장면/], ['서비스 여섯', /서비스 여섯/], ['요금 계산기', /요금 계산기/], ['응대 5원칙', /응대 5원칙/]]],
    'gipax.kr/content': ['Bagel Fat One', 400, '#DC2626', '#111827', 'dots', 'sticker', 'seg', '방앗간 메뉴 5', [['다섯 단계', /다섯 단계로/], ['서비스 일곱', /서비스 일곱/], ['AI UGC 광고', /UGC/], ['요금 계산기', /요금 계산기/], ['편집 5원칙', /편집 5원칙/]]],
    'gipax.kr/creator': ['Song Myung', 400, '#92400E', '#1F2937', 'paper', 'center', 'folder', '경력책방 서가 5', [['다섯 단계', /다섯 단계로/], ['서비스 여섯', /서비스 여섯/], ['강의를 원고로', /강의 녹음/], ['요금 계산기', /요금 계산기/], ['목차 초안', /목차 초안/]]],
    'gipax.kr/meditour': ['Gowun Dodum', 400, '#0E7490', '#15803D', 'plain', 'under', 'pill', 'K-메디투어 5', [['역발상', /역발상/], ['환자의 눈', /환자의 눈/], ['직접 써 보는 도구', /직접 써 보는/], ['1단계 상품', /1단계 상품/], ['요금', /요금 — 병원/]]],
    'gipax.kr/kbeauty': ['Diphylleia', 400, '#9D174D', '#B45309', 'paper', 'center', 'under', '뷰티수출관 5', [['역발상 10', /역발상 10/], ['10가지를 더', /10가지를 더/], ['왜 지금인가', /왜 지금인가/], ['요금', /PRICE/], ['1분 진단', /1분 진단/]]],
    'gipax.kr/dub': ['Yeon Sung', 400, '#6D28D9', '#0F766E', 'lines', 'stamp', 'seg', '다국어 영상 5', [['역발상', /반대로 갑니다/], ['작업실', /작업실/], ['먼저 들어 보기', /먼저 들려/], ['요금', /요금 — 사람/], ['확대 상품', /확대 상품/]]],
    'matgimai.com': ['Hi Melody', 400, '#0F766E', '#7C3AED', 'dots', 'mark', 'pill', '맡김AI 비서실 5', [['GIP만 하는 일', /GIP만 하는 일/], ['디지털 직원 20', /디지털 직원/], ['중소기업 특화', /중소기업 특화/], ['CEO 전용', /CEO 전용/], ['요금제', /^요금제/]]],
    'gipguard.kr': ['Gugi', 400, '#991B1B', '#0F172A', 'grid', 'stamp', 'seg', '보안관 상황실 5', [['오늘의 위협', /위협 브리핑/], ['3분 자가 진단', /3분 보안 자가/], ['4대 상품', /4대 보안 상품/], ['3중 방화벽', /3중 방화벽/], ['정부 지원', /정부 지원으로/]]],
    'gipax.kr/kwave': ['Single Day', 400, '#BE185D', '#1D4ED8', 'dots', 'sticker', 'pill', '한류지금 5', [['오늘의 한국', /오늘의 한국 소식/], ['엔터·K-컬처', /엔터/], ['여행자 코너', /여행자/], ['팬 영상', /팬들이 보는/], ['직접 체험', /직접 체험/]]],
    'gipax.kr/story': ['East Sea Dokdo', 400, '#7F1D1D', '#111827', 'paper', 'center', 'folder', '전쟁 서재 메뉴', null],
    'gipax.kr/unicorn': ['Gasoek One', 400, '#6D28D9', '#F59E0B', 'grid', 'rule', 'under', '유니콘패스 5', [['세 사업', /세 사업/], ['성장 엔진 6', /성장 엔진/], ['무료 진단', /준비도 무료/], ['6단계', /6단계/], ['유니콘 순위', /유니콘 가능성 순위/]]],
    'hellolaw.kr': ['Noto Serif KR', 700, '#1E3A5F', '#A16207', 'paper', 'rule', 'folder', '헬로법 안내 5', null]
  };
  var key = '', k;
  for (k in SITE) if ((here === k || here.indexOf(k + '/') === 0) && k.length > key.length) key = k;
  if (key === 'chochanwoo7114-dot.github.io/gip-reserve' && /마이이북스토어/.test(qs)) { SITE[key] = SITE[key].slice(); SITE[key][2] = '#3730A3'; SITE[key][7] = '이북스토어 서가 5'; }
  if (window.__GID_HERE) key = window.__GID_HERE;
  var C = SITE[key]; if (!C) return;
  var F = C[0], W = C[1], A = C[2], B = C[3], BG = C[4], H = C[5], T = C[6], NAME = C[7], MENU = C[8];

  // 글꼴 (무료 Google Fonts)
  var lk = D.createElement('link'); lk.rel = 'stylesheet';
  lk.href = 'https://fonts.googleapis.com/css2?family=' + F.replace(/ /g, '+') + ':wght@' + (W >= 700 && !/Black Han|Do Hyeon|Jua|Gugi|Orbit|Stylish|Bagel|Song Myung|Gowun Dodum|Diphylleia|Yeon Sung|Hi Melody|Single Day|East Sea|Gasoek/.test(F) ? W : 400) + '&display=swap';
  D.head.appendChild(lk);

  var ff = "'" + F + "',serif";
  var bgCss = {
    paper: 'background-image:radial-gradient(rgba(120,90,40,.045) 1px,transparent 1.2px)!important;background-size:5px 5px!important',
    lines: 'background-image:repeating-linear-gradient(0deg,transparent 0 31px,rgba(15,23,42,.035) 31px 32px)!important',
    grid: 'background-image:linear-gradient(rgba(15,23,42,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(15,23,42,.035) 1px,transparent 1px)!important;background-size:28px 28px!important',
    dots: 'background-image:radial-gradient(' + A + '14 2px,transparent 2.5px)!important;background-size:22px 22px!important',
    plain: ''
  }[BG];
  var hx = 'html.gid-on body :is(main,section,article,div):not([id^=gip]):not([id^=gph]) > h2';
  var hCss = {
    rule: hx + '{border-top:3px solid ' + A + '!important;padding-top:12px!important}' + hx + '::after{content:"";display:block;width:56px;height:3px;background:' + B + ';margin-top:8px}',
    under: hx + '{text-decoration:underline!important;text-decoration-color:' + B + '59!important;text-decoration-thickness:.32em!important;text-underline-offset:-.12em!important;text-decoration-skip-ink:none!important}',
    mono: hx + '::before{content:"// ";color:' + B + ';font-family:ui-monospace,Menlo,monospace;font-weight:700}',
    mark: hx + '::before{content:"";display:inline-block;width:.55em;height:.55em;border-radius:50%;background:' + B + ';margin-right:.35em;vertical-align:.12em}',
    sticker: hx + '::before{content:"";display:inline-block;width:.6em;height:.6em;background:' + B + ';transform:rotate(45deg);margin-right:.4em;vertical-align:.1em;border-radius:2px}',
    stamp: hx + '::before{content:"■";color:' + B + ';margin-right:.3em;font-size:.8em;vertical-align:.08em}',
    center: hx + '::before{content:"— ";color:' + B + '}' + hx + '::after{content:" —";color:' + B + '}'
  }[H];

  var tab = {
    folder: '#gid5 .gt{display:flex;gap:4px;padding:0 10px;border-bottom:2px solid ' + A + '}#gid5 .gt button{border:1px solid #CBD5E1;border-bottom:0;border-radius:10px 10px 0 0;background:#F1F5F9;color:#334155}#gid5 .gt button[aria-selected=true]{background:' + A + ';color:#fff;border-color:' + A + '}',
    under: '#gid5 .gt{display:flex;gap:18px;border-bottom:1px solid #E2E8F0;padding:0 6px}#gid5 .gt button{border:0;background:none;color:#475569;border-bottom:3px solid transparent;border-radius:0;margin-bottom:-1px}#gid5 .gt button[aria-selected=true]{color:' + A + ';border-bottom-color:' + B + '}',
    seg: '#gid5 .gt{display:grid;grid-template-columns:repeat(5,1fr);gap:0;border:2px solid ' + A + ';border-radius:10px;overflow:hidden}#gid5 .gt button{border:0;border-left:1px solid ' + A + '40;border-radius:0;background:#fff;color:' + A + '}#gid5 .gt button:first-child{border-left:0}#gid5 .gt button[aria-selected=true]{background:' + A + ';color:#fff}',
    pill: '#gid5 .gt{display:flex;flex-wrap:wrap;gap:8px}#gid5 .gt button{border:2px solid ' + A + '33;border-radius:999px;background:#fff;color:' + A + '}#gid5 .gt button[aria-selected=true]{background:' + A + ';border-color:' + A + ';color:#fff}'
  }[T];

  var st = D.createElement('style'); st.id = 'gid-css';
  st.textContent =
    'html.gid-on body{' + bgCss + '}' +
    'html.gid-on body :is(h1,h2,h3):not(#gid5 *):not([id^=gip] *):not([id^=gph] *){font-family:' + ff + '!important;letter-spacing:-.01em}' +
    hCss +
    '#gid5{max-width:1120px;margin:40px auto;padding:0 16px;box-sizing:border-box;font:15px/1.6 "Noto Sans KR",system-ui,sans-serif;color:#1E293B}' +
    '#gid5 *{box-sizing:border-box}' +
    '#gid5 .gh{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 12px}' +
    '#gid5 .gh b{font-family:' + ff + ';font-size:24px;color:' + A + ';font-weight:' + W + '}' +
    '#gid5 .gh span{font-size:13px;color:#64748B}' +
    '#gid5 .gt button{font:700 15px/1.25 "Noto Sans KR",system-ui,sans-serif;padding:11px 14px;cursor:pointer;min-height:44px;word-break:keep-all}' +
    '#gid5 .gt button:focus-visible{outline:3px solid ' + B + ';outline-offset:2px}' +
    tab +
    '#gid5 .gp{background:#fff;border:1px solid #E2E8F0;border-top:0;border-radius:0 0 14px 14px;padding:22px 22px 20px;min-height:220px;box-shadow:0 10px 26px -18px rgba(15,23,42,.35)}' +
    '#gid5.t-seg .gp,#gid5.t-pill .gp{border-top:1px solid #E2E8F0;border-radius:14px;margin-top:10px}' +
    '#gid5 .gp .k{font:700 12px/1 ui-monospace,Menlo,monospace;letter-spacing:.08em;color:' + B + ';margin:0 0 8px}' +
    '#gid5 .gp h3{font-family:' + ff + ';font-size:21px;margin:0 0 8px;color:#0F172A;font-weight:' + W + '}' +
    '#gid5 .gp p{margin:0 0 14px;color:#475569}' +
    '#gid5 .gp ul{list-style:none;margin:0 0 16px;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px}' +
    '#gid5 .gp li{border:1px solid #E2E8F0;border-left:4px solid ' + A + ';border-radius:8px;padding:9px 12px;font-weight:600;font-size:14.5px;background:#FBFDFF;word-break:keep-all}' +
    '#gid5 .gp a.go{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:8px;background:' + A + ';color:#fff;font-weight:800;text-decoration:none}' +
    '#gid5 .gp a.go:hover{filter:brightness(1.1)}' +
    '@media(max-width:700px){#gid5 .gt{display:flex!important;overflow-x:auto;flex-wrap:nowrap!important;-webkit-overflow-scrolling:touch}#gid5 .gt button{flex:0 0 auto}#gid5 .gp{padding:18px 14px}#gid5 .gh b{font-size:20px}}';
  D.head.appendChild(st);
  D.documentElement.classList.add('gid-on');

  // ---- 핵심 메뉴 5 상자 ----
  function txt(e) { return (e.textContent || '').replace(/\s+/g, ' ').trim(); }
  function injected(e) { return e.closest && e.closest('[id^=gip],[id^=gph],#gid5,.gip-family,dialog,footer,body>header,body>nav'); }
  var COMMON = /24개 홈페이지|함께 쓰면 좋은|좋았던 상품|패밀리 홈페이지|CEO를 위한 정부|이용약관|자주 묻는|묻고 답하기|완벽 조건|통합 서비스|AI를 쓰는 고객이|1,000권|INTELCORE 북스|조찬우의 직설|칼럼 피드|데일리머니 · 경제투데이|12월 출간|고객 문의 창|개인 AI 에이전트의 강점|^Q&A|CI|마크|심벌|운영 원칙|정직하게/;
  function build() {
    if (D.getElementById('gid5')) return;
    var hs = [].filter.call(D.querySelectorAll('h2'), function (h) { return !injected(h) && txt(h).length > 1 && h.offsetParent !== null; });
    var picks = [], used = [];
    if (MENU) MENU.forEach(function (m) { for (var i = 0; i < hs.length; i++) if (used.indexOf(i) < 0 && m[1].test(txt(hs[i]))) { picks.push([m[0], hs[i]]); used.push(i); return; } });
    if (picks.length < 5) for (var i = 1; i < hs.length && picks.length < 5; i++) { if (used.indexOf(i) >= 0) continue; var t = txt(hs[i]); if (COMMON.test(t)) continue; var s0 = t.split(/ — | · |[:：,]/)[0]; if (s0.length > 14) { s0 = s0.slice(0, 15); s0 = s0.slice(0, Math.max(s0.lastIndexOf(' '), 8)); } picks.push([s0, hs[i]]); used.push(i); }
    if (picks.length < 3) return;
    picks.sort(function (a, b) { return a[1].compareDocumentPosition(b[1]) & 2 ? 1 : -1; });
    // 상자 위치: 페이지 중간쯤의 본문 블록 앞
    function top(e) { var p = e; while (p.parentElement && p.parentElement !== D.body) { var par = p.parentElement, n = 0; for (var c = par.firstElementChild; c; c = c.nextElementSibling) if (c.querySelector && (c.tagName === 'H2' || c.querySelector('h2'))) n++; if (n >= 3) break; p = par; } return p; }
    var mid = D.documentElement.scrollHeight * 0.4, best = null, bd = 1e9;
    hs.forEach(function (h) { var y = h.getBoundingClientRect().top + scrollY, d = Math.abs(y - mid); if (d < bd && !COMMON.test(txt(h))) { bd = d; best = h; } });
    var anchor = top(best || picks[0][1]); if (!anchor || !anchor.parentElement) return;
    var box = D.createElement('section'); box.id = 'gid5'; box.className = 't-' + T; box.setAttribute('aria-label', NAME);
    var g = '<div class="gh"><b>' + NAME + '</b><span>메뉴를 누르면 이 상자 안에서 바로 보입니다</span></div><div class="gt" role="tablist">';
    picks.forEach(function (p, i) { g += '<button type="button" role="tab" id="gidt' + i + '" aria-controls="gidp" aria-selected="' + (i ? 'false' : 'true') + '" tabindex="' + (i ? -1 : 0) + '">' + p[0].replace(/</g, '&lt;') + '</button>'; });
    g += '</div><div class="gp" id="gidp" role="tabpanel" aria-live="polite"></div>';
    box.innerHTML = g;
    anchor.parentElement.insertBefore(box, anchor);
    function unit(h) { var u = h; while (u.parentElement && u.parentElement !== D.body && u.parentElement.querySelectorAll('h2').length === 1) u = u.parentElement; return u; }
    function show(i) {
      var h = picks[i][1], u = unit(h), t = txt(h), ps = [].filter.call(u.querySelectorAll('p'), function (p) { return txt(p).length > 20 && !injected(p); });
      var lead = ps.length ? txt(ps[0]) : ''; if (lead.length > 170) lead = lead.slice(0, 168) + '…';
      var items = [].map.call(u.querySelectorAll('h3,h4'), txt).filter(function (x) { return x && x.length < 60; });
      if (items.length < 3) items = [].map.call(u.querySelectorAll('li,td:first-child'), txt).filter(function (x) { return x && x.length > 2 && x.length < 70; });
      if (items.length < 3) items = [].map.call(u.querySelectorAll('b,strong,button,label,[class*=title],[class*=name]'), txt).filter(function (x) { return x && x.length > 2 && x.length < 46 && !/^[\d.,%원\s]+$/.test(x); });
      var seen = {}; items = items.filter(function (x) { if (seen[x]) return false; seen[x] = 1; return true; }); var all = items; items = items.filter(function (x) { return !all.some(function (y) { return y !== x && y.length >= 3 && x.indexOf(y) === 0; }); }).slice(0, 8);
      if (!h.id) h.id = 'gid-sec-' + i;
      var e = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
      D.getElementById('gidp').innerHTML = '<div class="k">MENU ' + (i + 1) + ' / ' + picks.length + '</div><h3>' + e(t) + '</h3>' + (lead ? '<p>' + e(lead) + '</p>' : '') + (items.length ? '<ul>' + items.map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ul>' : '') + '<a class="go" href="#' + h.id + '">' + e(picks[i][0]) + ' 전체 보기 →</a>';
      [].forEach.call(box.querySelectorAll('[role=tab]'), function (b, j) { b.setAttribute('aria-selected', j === i ? 'true' : 'false'); b.tabIndex = j === i ? 0 : -1; });
      D.getElementById('gidp').setAttribute('aria-labelledby', 'gidt' + i);
    }
    box.querySelector('.gt').addEventListener('click', function (ev) { var b = ev.target.closest('[role=tab]'); if (b) show(+b.id.slice(4)); });
    box.querySelector('.gt').addEventListener('keydown', function (ev) { var b = ev.target.closest('[role=tab]'); if (!b) return; var i = +b.id.slice(4), n = picks.length; if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { i = (i + (ev.key === 'ArrowRight' ? 1 : n - 1)) % n; show(i); D.getElementById('gidt' + i).focus(); ev.preventDefault(); } });
    show(0);
  }
  if (D.readyState === 'complete') setTimeout(build, 400); else addEventListener('load', function () { setTimeout(build, 400); });
  window.GIP_IDENTITY = { v: 1, key: key };
})();
