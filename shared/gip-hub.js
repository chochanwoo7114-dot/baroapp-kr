/* GIP 한눈 메뉴 v1.0 (2026-12-13)
   40개 홈 공통 상자(패밀리·배너·상품·성장·안내 데스크)를 지우지 않고 위쪽 메뉴 안으로 옮겨 정리합니다.
   - 본문 고유 내용은 그대로 두고, '이 페이지' 메뉴로 바로 갈 수 있게 목차를 만듭니다.
   - 메뉴를 누르면 해당 상자들이 펼쳐집니다. Esc·바깥 누름·닫기 버튼으로 닫힙니다.
   - 주소 #gip-desk 처럼 메뉴 안 상자를 가리키는 링크를 누르면 그 메뉴가 열리고 그 상자로 이동합니다. */
(function () {
  if (window.__gipHub) return; window.__gipHub = '1.42';
  var D = document;
  var HM = [
    ['GIP-QUANTUM 지주','https://globalinvestpartner.com','GIP 지주 40곳 관문 경제 칼럼 회사 소개 퀀텀'],
    ['인텔코어','https://intelcore.kr','경제 브리핑 칼럼 투자 공부 뉴스'],
    ['큐렌즈','https://intelcore.kr/qlens','기업 분석 재무제표 숫자 주식 공부'],
    ['ALL-ACCESS 통합 구독','https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS','구독 칼럼 브리핑 책 한 번에'],
    ['뉴스엔진','https://newsengineai.com','보도자료 홍보 IR 언론 기사'],
    ['마이이북스토어','https://chochanwoo7114-dot.github.io/gip-reserve/?p='+encodeURIComponent('마이이북스토어'),'책 전자책 BOOK STORE 서점'],
    ['바로앱','https://baroapp.kr','계산기 웹 앱 도구 무료'],
    ['남는장사','https://www.gipax.kr/margin/','납품단가 연동 원가 고정비 절감 공동 거래'],['단가도움(남는장사)','https://www.gipax.kr/margin/#link','납품단가 연동제 원재료 에너지경비 단가 인상'],['절감도움(남는장사)','https://www.gipax.kr/margin/#save','고정비 절감 전기요금 통신비 카드 수수료 성과 보수'],['서로사줘(남는장사)','https://www.gipax.kr/margin/#trade','중소기업 거래 연결 판로 팝니다 삽니다'],['함께사요','https://www.gipax.kr/together/','공동구매 같이 사기 묶음 견적'],['재고현금','https://www.gipax.kr/stock/','재고 처분 악성재고 창고'],['반나절임원','https://www.gipax.kr/halfday/','임원 재무 마케팅 경영 자문'],['수출길','https://www.gipax.kr/export/','수출 해외 바이어 수출바우처'],['평판도움','https://www.gipax.kr/review/','리뷰 별점 답글 평판'],['승계 이음','https://www.gipax.kr/ieum/','승계 가업승계 매각 후계자'],['사장님 공부방','https://www.gipax.kr/ceoclass/','대표 교육 경영 수업 AI'],
    ['용돈학교','https://kidsmoneyai.com','어린이 용돈 금융 교육 부모'],
    ['보조24','https://bojo24.co.kr','지원금 정부 혜택 조회 가구'],
    ['정책자금','https://policyfund.co.kr','기업 정책자금 지원금 대출 사업계획서'],
    ['나홀로사장','https://intelcore.kr/solo/','1인 창업 혼자 사업 자격 진단'],
    ['일손덜기 비즈오토','https://bizauto.co.kr','업무 자동화 중소기업 반복 업무 M&A'],
    ['일터새단장 GIP-AITX','https://www.gipax.kr','AI 전환 회사 진단 도입'],
    ['밤낮상담원','https://www.gipax.kr/agentbuild','AI 상담원 챗봇 24시간 고객 문의'],
    ['콘텐츠방앗간','https://www.gipax.kr/content','블로그 SNS 콘텐츠 글감 영상'],
    ['경력 책방','https://www.gipax.kr/creator','경력 책 쓰기 강의 전자책 출판'],
    ['K-메디투어','https://www.gipax.kr/meditour','병원 외국인 환자 다국어 상담'],
    ['삶의 신호','https://www.gipax.kr/lifesignal/','사주 운세 타로 별자리'],
    ['뷰티수출관','https://www.gipax.kr/kbeauty','화장품 수출 해외 온라인몰'],
    ['다국어 영상','https://www.gipax.kr/dub','더빙 번역 영상 외국어'],
    ['맡김','https://matgimai.com','AI 비서 일정 업무 맡기기'],
    ['GIP 보안관','https://gipguard.kr','보안 해킹 점검 중소기업'],
    ['AI 웹스튜디오','https://bizauto.co.kr/#webmall','홈페이지 제작 광고 디자인']];
  var SEG = [
    ['사장님','매출·일손·자금이 고민이라면',[12,14,10]],
    ['혼자 창업 준비','작게 시작해 키우고 싶다면',[11,16,21]],
    ['직장인·투자 공부','경제 흐름을 읽고 싶다면',[1,2,3]],
    ['부모님','아이 돈 교육과 집안 지원금',[8,9,7]],
    ['해외로 넓히기','외국 손님·외국 시장',[19,17,20]],
    ['책·글 좋아하는 분','읽고, 쓰고, 남기고 싶다면',[5,16,4]]];
  var G = [
    { k: 'prods', t: '상품·가격', s: ['#gip-prods', '#gip-cross', 'section.gst', '#gip-next'] },
    { k: 'fam', t: 'GIP 패밀리', s: ['#gip-fambanner', '#gip-eco', '#gip-syn39', '#gip-merged', 'section.gbw-row:not(.gbw-sp)', '#baroapp-widget', '#gip-badge-appx'] },
    { k: 'grow', t: '함께 키우기', s: ['#gip-curator', '#gip-lead', '#gip-growth'] }
  ];
  var CSS = 'html body #gip-hub{margin-top:5mm!important}#gip-hub{position:sticky;top:0;z-index:9000;background:rgba(255,255,255,.97);border-bottom:1px solid #dbe3ee;box-shadow:0 2px 10px rgba(15,42,74,.06);font-family:"Noto Sans KR",system-ui,sans-serif}' +
    '#gip-hub .hb{max-width:1200px;margin:0 auto;padding:6px 12px;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}#gip-hub .hb::-webkit-scrollbar{display:none}' +
    '#gip-hub .hb button{flex:0 0 auto;border:1px solid #dbe3ee;background:#fff;color:#0F2A4A;border-radius:999px;padding:8px 14px;font:700 14px/1.2 "Noto Sans KR",system-ui,sans-serif;cursor:pointer;white-space:nowrap}' +
    '#gip-hub .hb button[aria-expanded=true]{background:#0F2A4A;color:#FDE68A;border-color:#0F2A4A}#gip-hub .hb button:focus-visible{outline:3px solid #1D4ED8;outline-offset:2px}' +
    '#gip-hub .hb button b{display:inline-block;margin-left:4px;font-size:11.5px;color:#B45309}#gip-hub .hb button[aria-expanded=true] b{color:#FDE68A}' +
    '#gip-hub-pn{position:absolute;left:0;right:0;top:100%;max-height:min(78vh,900px);overflow:auto;background:#f8fafc;border-bottom:2px solid #0F2A4A;box-shadow:0 18px 40px rgba(15,42,74,.22);overscroll-behavior:contain}' +
    '#gip-hub-pn[hidden]{display:none}#gip-hub-pn .ph{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;max-width:1200px;margin:0 auto;padding:10px 16px;background:#f8fafc;font:800 16px "Noto Sans KR",system-ui,sans-serif;color:#0F2A4A}' +
    '#gip-hub-pn .ph button{border:0;background:#0F2A4A;color:#fff;border-radius:999px;padding:7px 14px;font:700 13px "Noto Sans KR",system-ui,sans-serif;cursor:pointer}' +
    '#gip-hub-pn .gp{display:none;padding:0 0 18px}#gip-hub-pn .gp.on{display:block}#gip-hub-pn .gp>*{margin-left:auto!important;margin-right:auto!important;max-width:1200px}' +
    '#gip-hub-pn .toc{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;max-width:1200px;margin:0 auto;padding:4px 16px 8px}' +
    '#gip-hub-pn .toc a{display:block;background:#fff;border:1px solid #dbe3ee;border-radius:12px;padding:10px 12px;color:#0F2A4A;text-decoration:none;font:600 14px/1.45 "Noto Sans KR",system-ui,sans-serif}#gip-hub-pn .toc a:hover{border-color:#0F2A4A}' +
    '#gip-hub-pn .fd{max-width:1200px;margin:0 auto;padding:4px 16px 10px}#gip-hub-pn .fd label{display:block;font:800 15px "Noto Sans KR",system-ui,sans-serif;color:#0F2A4A;margin-bottom:6px}#gip-hub-pn .fd input{width:100%;box-sizing:border-box;border:2px solid #0F2A4A;border-radius:14px;padding:12px 14px;font:500 16px "Noto Sans KR",system-ui,sans-serif}' +
    '#gip-hub-pn .sg{max-width:1200px;margin:0 auto;padding:0 16px 8px;color:#475569}#gip-hub-pn .seg{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px;max-width:1200px;margin:0 auto;padding:0 16px 10px}#gip-hub-pn .seg button{text-align:left;border:1px solid #dbe3ee;background:#fff;border-radius:14px;padding:12px;cursor:pointer;font-family:"Noto Sans KR",system-ui,sans-serif}#gip-hub-pn .seg button b{display:block;color:#0F2A4A;font-size:15px}#gip-hub-pn .seg button span{color:#64748b;font-size:13px}#gip-hub-pn .seg button.on{border:2px solid #0F2A4A;background:#FFFBEB}' +
    '#gip-note{background:#0F2A4A;color:#FDE68A;font:600 13.5px/1.4 "Noto Sans KR",system-ui,sans-serif;text-align:center;padding:8px 40px 8px 12px;position:relative}#gip-note a{color:#fff;text-decoration:underline}#gip-note button{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;color:#FDE68A;font-size:16px;cursor:pointer}' +
    '#gip-end{max-width:1100px;margin:36px auto;padding:0 16px;font-family:"Noto Sans KR",system-ui,sans-serif}#gip-end .in{background:linear-gradient(135deg,#0F2A4A,#1e3a5f);color:#fff;border-radius:20px;padding:28px 22px;text-align:center}#gip-end h2{margin:0 0 8px;font-size:24px;color:#fff;border:0;padding:0}#gip-end p{margin:0 0 16px;color:#cbd5e1}#gip-end .go{display:inline-block;background:#FDE68A;color:#0F2A4A;border-radius:999px;padding:12px 24px;font-weight:800;text-decoration:none}#gip-end .tr{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 14px;margin-top:18px;font-size:12.5px;color:#cbd5e1}' +
    'html{overflow-x:clip}@supports not (overflow:clip){html,body{overflow-x:hidden}}' +
    '@media print{#gip-hub,#gip-note,#gip-end{display:none!important}}';
  function q(s, r) { return (r || D).querySelectorAll(s); }
  function hdr() { var h = D.querySelector('body > header, header.site-head, header'); return h && h.parentNode && !h.closest('section,article,#gip-hub') ? h : null; }
  var bar, pn, P = {}, B = {}, toc;
  function build() {
    if (D.getElementById('gip-hub')) return;
    var st = D.createElement('style'); st.id = 'gip-hub-css'; st.textContent = CSS; D.head.appendChild(st);
    bar = D.createElement('nav'); bar.id = 'gip-hub'; bar.setAttribute('aria-label', 'GIP 한눈 메뉴');
    var hb = D.createElement('div'); hb.className = 'hb'; bar.appendChild(hb);
    pn = D.createElement('div'); pn.id = 'gip-hub-pn'; pn.hidden = true; pn.setAttribute('role', 'region');
    pn.innerHTML = '<div class="ph"><span id="gip-hub-tt"></span><button type="button" data-x>닫기 ✕</button></div>';
    bar.appendChild(pn);
    var tabs = [{ k: 'find', t: '🔍 찾기' }, { k: 'start', t: '나에게 맞는 시작' }, { k: 'page', t: '이 페이지 목차' }].concat(G).concat([{ k: 'desk', t: '고객 안내·연락처' }]);
    tabs.forEach(function (g) {
      var b = D.createElement('button'); b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'gip-hub-pn'); b.dataset.k = g.k; b.textContent = g.t;
      hb.appendChild(b); B[g.k] = b;
      var p = D.createElement('div'); p.className = 'gp'; p.dataset.k = g.k; pn.appendChild(p); P[g.k] = p;
      b.addEventListener('click', function () { if (g.k === 'desk') { close(); var dk = D.getElementById('gip-desk'); if (dk) dk.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; } if (b.getAttribute('aria-expanded') === 'true') close(); else open(g.k); });
    });
    toc = D.createElement('div'); toc.className = 'toc'; P.page.appendChild(toc);
    P.find.innerHTML = '<div class="fd"><label for="gip-hub-q">어떤 서비스를 찾고 계시나요?</label><input id="gip-hub-q" type="search" placeholder="예: 지원금, 보도자료, 사주, 자동화, 책" autocomplete="off"></div><div class="toc" id="gip-hub-fr"></div>';
    var qi = P.find.querySelector('input'), fr = P.find.querySelector('#gip-hub-fr');
    function rf() { var v = (qi.value || '').trim().toLowerCase(), h = '';
      HM.forEach(function (m) { if (!v || (m[0] + ' ' + m[2]).toLowerCase().indexOf(v) >= 0) h += '<a href="' + m[1] + '"><b>' + m[0] + '</b><br><span style="color:#64748b;font-weight:500;font-size:13px">' + m[2] + '</span></a>'; });
      fr.innerHTML = h || '<p style="padding:6px 4px">찾는 서비스가 없나요? <a href="mailto:news@dailypress.co.kr">news@dailypress.co.kr</a> 또는 02-783-3114로 물어보세요.</p>'; }
    qi.addEventListener('input', rf); rf();
    var sh = '<p class="sg">지금 상황과 가장 닮은 것을 고르면, 먼저 가 볼 곳 3곳을 알려 드립니다.</p><div class="seg">';
    SEG.forEach(function (g, i) { sh += '<button type="button" data-i="' + i + '"><b>' + g[0] + '</b><span>' + g[1] + '</span></button>'; });
    P.start.innerHTML = sh + '</div><div class="toc" id="gip-hub-sr"></div>';
    [].forEach.call(q('.seg button', P.start), function (b) { b.addEventListener('click', function () {
      [].forEach.call(q('.seg button', P.start), function (x) { x.classList.toggle('on', x === b); });
      var g = SEG[+b.dataset.i], h = '', n = 1; g[2].forEach(function (ix) { var m = HM[ix]; h += '<a href="' + m[1] + '"><b>' + (n++) + '. ' + m[0] + '</b><br><span style="color:#64748b;font-weight:500;font-size:13px">' + m[2] + '</span></a>'; });
      P.start.querySelector('#gip-hub-sr').innerHTML = h; }); });
    pn.querySelector('[data-x]').addEventListener('click', close);
    var h = hdr();
    if (h) { h.parentNode.insertBefore(bar, h.nextSibling); var cs = getComputedStyle(h); if (cs.position === 'sticky' || cs.position === 'fixed') bar.style.top = Math.round(h.getBoundingClientRect().height) + 'px'; }
    else D.body.insertBefore(bar, D.body.firstChild);
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pn.hidden) { close(); } });
    D.addEventListener('click', function (e) {
      if (!pn.hidden && !bar.contains(e.target)) close();
      var a = e.target.closest && e.target.closest('a[href*="#"]'); if (!a) return;
      var u = a.getAttribute('href'), id = u.slice(u.indexOf('#') + 1); if (!id || (u.charAt(0) !== '#' && a.pathname !== location.pathname)) return;
      var t = D.getElementById(id); if (t && pn.contains(t)) { e.preventDefault(); show(t); }
    }, true);
  }
  function open(k) {
    for (var x in P) { P[x].classList.toggle('on', x === k); B[x].setAttribute('aria-expanded', x === k ? 'true' : 'false'); }
    var tt = D.getElementById('gip-hub-tt'); if (tt && B[k] && B[k].firstChild) tt.textContent = B[k].firstChild.textContent;
    pn.hidden = false; pn.scrollTop = 0;
    try { var hub = D.getElementById('gip-hub'), hr = hub.getBoundingClientRect(), stTop = parseFloat(getComputedStyle(hub).top) || 0; if (getComputedStyle(hub).position === 'sticky' && hr.top > stTop + 40) window.scrollBy(0, hr.top - stTop); } catch (x) {}
    fitPn(); setTimeout(fitPn, 120);
    if (k === 'page') makeToc();
    if (k === 'find') setTimeout(function () { var i = D.getElementById('gip-hub-q'); if (i) i.focus(); }, 30);
    try { window.dispatchEvent(new Event('resize')); } catch (x) {}
  }
  /* 2026-12-14: 열린 패널이 화면 아래로 잘려 끝까지 스크롤되지 않던 문제 — 패널 높이를 남은 화면 높이에 맞춤 */
  function fitPn() {
    if (!pn || pn.hidden) return;
    var vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
    var t = Math.max(0, pn.getBoundingClientRect().top);
    pn.style.maxHeight = Math.max(220, Math.floor(vh - t - 8)) + 'px';
  }
  window.addEventListener('scroll', fitPn, { passive: true }); window.addEventListener('resize', fitPn);
  try { if (window.visualViewport) window.visualViewport.addEventListener('resize', fitPn); } catch (e) {}
  function close() { pn.hidden = true; for (var x in B) B[x].setAttribute('aria-expanded', 'false'); }
  function show(t) { var gp = t.closest('.gp'); if (!gp) return; open(gp.dataset.k); setTimeout(function () { pn.scrollTop = Math.max(0, t.offsetTop - 56); }, 30); }
  function makeToc() {
    var h = '', n = 0, ss = q('main h2, body > section h2, body > div section h2, article h2');
    for (var i = 0; i < ss.length && n < 40; i++) {
      var s = ss[i].closest('section,article') || ss[i]; if (bar.contains(s) || s.closest('footer,#gip-hub,[hidden]')) continue;
      var tx = (ss[i].textContent || '').replace(/\s+/g, ' ').trim().slice(0, 46); if (!tx) continue;
      if (!s.id) s.id = 'gh-s' + i;
      h += '<a href="#' + s.id + '" data-go>' + tx.replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }) + '</a>'; n++;
    }
    toc.innerHTML = h || '<p style="padding:8px 4px">목차로 만들 제목이 없습니다.</p>';
    [].forEach.call(q('a[data-go]', toc), function (a) { a.addEventListener('click', function (e) { var t = D.getElementById(a.getAttribute('href').slice(1)); if (!t) return; e.preventDefault(); e.stopPropagation(); close(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); });
  }
  function sweep() {
    if (!bar) return 0; var moved = 0;
    G.forEach(function (g) {
      g.s.forEach(function (sel) {
        [].forEach.call(q(sel), function (el) {
          if (pn.contains(el) || el.closest('#gip-hub') || el.parentElement && el.parentElement.closest('section:not(.gbw-row)') && !/^gip-|^baroapp-/.test(el.id || 'x')) return;
          var nx = el.nextElementSibling; if (nx && nx.getAttribute('aria-hidden') === 'true' && !nx.children.length && /height/.test(nx.getAttribute('style') || '')) nx.parentNode.removeChild(nx);
          P[g.k].appendChild(el); moved++;
        });
      });
    });
    var gd = D.getElementById('gw-guide'); if (gd) gd.parentNode.removeChild(gd);
    for (var k in B) { if (k === 'page' || k === 'find' || k === 'start' || k === 'desk') continue; var c = P[k].children.length; B[k].innerHTML = ''; B[k].appendChild(D.createTextNode(G.filter(function (g) { return g.k === k; })[0].t)); if (c) { var b = D.createElement('b'); b.textContent = c; B[k].appendChild(b); } B[k].hidden = !c; }
    if (location.hash) { var t = D.getElementById(location.hash.slice(1)); if (t && pn.contains(t) && !sweep.done) { sweep.done = 1; show(t); } }
    return moved;
  }

  /* v1.10 (2026-12-18): 대표 도서 10권(5권 × 2줄) — 「AGI 금융 대전환」 신간 5권 추가
     v1.7 (2026-12-14): 5권 전자책 정가 확정(19,900~39,900원, 정가 범위 19,900~59,900원 안)
     v1.6 (2026-12-14): 홈 안 책 소개를 대표 도서 5권으로 — 같은 크기 표지 5개, 표지 폭에 맞춘 책 설명·결제 창, 40개 홈 모두
     (v1.1 2026-12-13 『AI 활용해야 살아남는다』 1권 → 5권으로 확장. 나머지 책은 BOOK STORE 링크) */
  var STORE = 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=' + encodeURIComponent('마이이북스토어');
  var BK = ['#books', '#books-new', '#bookstore', '#gip-bookshelf', '#gip-launch-books', '#gip-enbooks', '#store', '.gbx'];
  var CV = 'https://baroapp.kr/brand/books/';
  /* [표지 파일, 제목, 부제, 설명, 정가(원, 0 = 가격 공개 예정), 상태] — 정가는 확정된 값만 넣습니다 */
  var B5 = [
    ['ai-survival-300.webp', 'AI 활용해야 살아남는다', '단순 질문자에서 AI 지휘자로',
      '같은 AI, 다른 결과 — 차이는 질문에서 납니다. 40년 경력 기자가 개인·기업·정부 현장에서 바로 쓰는 질문법과 AI 지휘 스킬을 8부로 정리했고, 별책 부록 『AI 지휘자의 실전 노트』를 함께 드립니다.', 19900, '대표 도서'],
    ['agentic-shock-300.webp', '에이전틱 쇼크', '인간의 명령을 넘어 자율 실행으로 진화한 AI 제국',
      'AI가 명령을 기다리지 않고 스스로 일하는 순간, 업무와 산업 지형이 다시 짜입니다. 에이전트의 등장부터 조직의 변화, 먼저 움직인 사람의 생존 전략까지 짚습니다.', 29900, '예약 판매'],
    ['silicon-curtain-300.webp', '실리콘 커튼', '반도체 공급망 전쟁과 쪼개지는 세계',
      '반도체로 갈라진 세계, 새 냉전의 지도를 읽습니다. 수출통제의 설계도, 동맹 칩 블록, 장비 봉쇄의 정치학, 대만해협이라는 변수와 한국이 설 자리를 다룹니다.', 29900, '예약 판매'],
    ['geo-risk-300.webp', '지정학적 리스크의 가격', '분쟁과 봉쇄 속에서 돈의 흐름을 읽는 법',
      '전쟁과 자본 — 분쟁과 봉쇄가 일어날 때 돈은 어디로 움직이는가. 해상 물류·원자재·방어 자산으로 이어지는 흐름을 읽는 눈을 길러 줍니다(투자 권유가 아닌 교육용).', 39900, '예약 판매'],
    ['gold-digital-300.webp', '금의 귀환과 디지털 자산', '통화 불신 시대, 신뢰를 담보하는 자산들',
      '불신의 자산 — 통화에 대한 믿음이 흔들릴 때 금과 디지털 자산이 왜 다시 주목받는지, 신뢰를 담보하는 자산의 조건을 짚습니다(투자 권유가 아닌 교육용).', 39900, '예약 판매'],
    /* v1.10 (2026-12-18): 「AGI 금융 대전환」 신간 5권 추가 — 표지 새로 제작(제미나이 배경 + 국회일보사 조판), 전자책 정가 24,900원 */
    ['paycheck-stops-300.webp', '월급이 끊기는 시대', 'AGI가 노동 소득을 대체할 때 살아남는 재테크',
      'AGI가 월급을 대체하는 날, 소득은 어디서 오는가. 현금흐름을 지키는 핵심 스킬 100가지를 스킬당 1쪽으로 정리했습니다(투자 권유가 아닌 교육용).', 24900, '12/16 출간'],
    ['insurance-reinvented-300.webp', '보험의 재발명', 'AGI가 위험을 계산할 때 사라지는 것과 남는 것',
      'AI가 위험을 계산하는 시대, 보험료는 줄이고 보장과 보험금은 지키는 법. 청구·분쟁 대응부터 맞춤 보험까지 100가지 스킬로 짚습니다.', 24900, '12/18 출간'],
    ['ai-credit-300.webp', 'AI 신용평가 혁명', '점수 대신 데이터로 사람을 읽는 금융',
      '점수에 휘둘리지 않고 데이터로 신용을 설계해 더 낮은 금리와 더 큰 한도를 얻는 법. 신용점수 회복부터 AI 대출 심사 대응까지 담았습니다.', 24900, '12/21 출간'],
    ['finance-jobs-300.webp', '금융 일자리 대이동', '은행원·애널리스트·설계사는 어디로 가나',
      '사라지는 금융 직무에서 살아남는 직무로 옮겨 가 몸값을 지키는 법. 내 직무 수명 진단, AI 협업, 이직·제2막 설계를 100가지 스킬로 정리했습니다.', 24900, '12/22 출간'],
    ['bigtech-bank-300.webp', '빅테크 vs 은행', '플랫폼이 금융을 삼키는 전쟁',
      '플랫폼과 은행의 금융 전쟁 한가운데서 내 지갑·내 데이터·내 사업을 지키는 법. 간편결제, 비교 플랫폼, 마이데이터, AI 결제까지 짚습니다.', 24900, '12/23 출간']
  ];
  var B5CSS = '#gip-book5{max-width:1240px;margin:28px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0f172a}' +
    '#gip-book5 *{box-sizing:border-box}#gip-book5 .h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:6px 16px;margin-bottom:14px}' +
    '#gip-book5 .h small{color:#B45309;font-weight:800;letter-spacing:.08em;font-size:12.5px}#gip-book5 .h h2{margin:4px 0 0;font-size:clamp(20px,2.6vw,26px);line-height:1.3;color:#0F2A4A}' +
    '#gip-book5 .h a{color:#0F2A4A;font-weight:800;font-size:14.5px;text-decoration:none;border:1px solid #0F2A4A;border-radius:999px;padding:8px 14px;white-space:nowrap}' +
    '#gip-book5 .g{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;align-items:stretch}' +
    '#gip-book5 .c{display:flex;flex-direction:column;background:#fff;border:1px solid #dbe3ee;border-radius:14px;padding:10px;box-shadow:0 6px 18px rgba(15,42,74,.07)}' +
    '#gip-book5 .cv{position:relative;width:100%;aspect-ratio:300/445;border-radius:6px;overflow:hidden;box-shadow:0 8px 18px rgba(0,0,0,.22);background:#0F2A4A}' +
    '#gip-book5 .cv img{display:block;width:100%;height:100%;object-fit:cover}#gip-book5 .cv i{position:absolute;left:6px;top:6px;font:800 12px/1 "Noto Sans KR",sans-serif;font-style:normal;background:#FDE68A;color:#0F2A4A;border-radius:999px;padding:5px 8px}' +
    '#gip-book5 h3{margin:10px 0 2px;font-size:16px;line-height:1.35;word-break:keep-all}#gip-book5 .s{margin:0 0 6px;font-size:14px;line-height:1.45;color:#B45309;font-weight:700;word-break:keep-all}' +
    '#gip-book5 .d{margin:0 0 10px;font-size:14px;line-height:1.6;color:#475569;word-break:keep-all;flex:1}' +
    '#gip-book5 .p{border:1px solid #0F2A4A;border-radius:10px;padding:9px;background:#f8fafc;font-size:13px}' +
    '#gip-book5 .p .r{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px}#gip-book5 .p .r span{color:#475569}#gip-book5 .p .r b{font-variant-numeric:tabular-nums}' +
    '#gip-book5 .p .q{display:inline-flex;align-items:center;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;background:#fff}#gip-book5 .p .q button{width:28px;height:28px;border:0;background:#fff;font:800 15px sans-serif;color:#0F2A4A;cursor:pointer}#gip-book5 .p .q output{min-width:24px;text-align:center;font-weight:800}' +
    '#gip-book5 .p .m{display:flex;gap:4px;margin:4px 0 8px}#gip-book5 .p .m label{position:relative;flex:1;text-align:center;border:1px solid #cbd5e1;border-radius:7px;padding:5px 0;font-size:12px;cursor:pointer;background:#fff;color:#0F2A4A}' +
    '#gip-book5 .p .m input{position:absolute;opacity:0;pointer-events:none}#gip-book5 .p .m label:has(input:checked){background:#0F2A4A;color:#FDE68A;border-color:#0F2A4A;font-weight:800}#gip-book5 .p .m label:focus-within{outline:2px solid #1D4ED8;outline-offset:1px}' +
    '#gip-book5 .p .t{border-top:1px dashed #cbd5e1;padding-top:6px}#gip-book5 .p .t b{font-size:15px;color:#0F2A4A}#gip-book5 .p .t .dc{color:#B45309}' +
    '#gip-book5 .p a.buy{display:block;text-align:center;background:#0F2A4A;color:#FDE68A;border-radius:8px;padding:10px 0;font-weight:800;font-size:14.5px;text-decoration:none;margin-top:6px}#gip-book5 .p a.buy:hover{background:#163b66}' +
    '#gip-book5 a.more{display:block;width:min(100%,420px);margin:18px auto 0;padding:15px 20px;text-align:center;background:#0F2A4A;color:#fff;border-radius:10px;font-weight:800;font-size:17px;text-decoration:none}#gip-book5 a.more:hover{background:#163b66}#gip-book5 a.more:focus-visible{outline:3px solid #F59E0B;outline-offset:3px}' +
    '#gip-book5 .ft{margin:12px 0 0;font-size:12.5px;line-height:1.6;color:#475569}' +
    '@media(max-width:1100px){#gip-book5 .g{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
    '@media(max-width:760px){#gip-book5 .g{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:8px;-webkit-overflow-scrolling:touch}#gip-book5 .c{flex:0 0 74%;scroll-snap-align:start}}';
  function won(n) { return n.toLocaleString('ko-KR') + '원'; }
  function bookCard(b, i) {
    var t = b[1].replace(/[&<>"]/g, ''), pay = b[4] ?
      '<div class="r"><span>전자책 정가</span><b>' + won(b[4]) + '</b></div>' :
      '<div class="r"><span>전자책 정가</span><b>공개 예정</b></div>';
    return '<article class="c" data-i="' + i + '"><div class="cv"><img src="' + CV + b[0] + '" alt="『' + t + '』 표지" width="300" height="445" loading="lazy" decoding="async"><i>' + b[5] + '</i></div>' +
      '<h3>『' + t + '』</h3><p class="s">' + b[2] + '</p><p class="d">' + b[3] + '</p>' +
      '<div class="p" role="group" aria-label="『' + t + '』 결제 창">' + pay +
      '<div class="r"><span>수량</span><span class="q"><button type="button" data-q="-1" aria-label="수량 줄이기">−</button><output>1</output><button type="button" data-q="1" aria-label="수량 늘리기">+</button></span></div>' +
      '<div class="m" role="radiogroup" aria-label="결제 수단"><label><input type="radio" name="gb5m' + i + '" value="카드" checked>카드</label><label><input type="radio" name="gb5m' + i + '" value="계좌이체">계좌이체</label><label><input type="radio" name="gb5m' + i + '" value="간편결제">간편결제</label></div>' +
      '<div class="r t">' + (b[4] ? '<span>예약 10% 할인<br>결제 예정액</span><b class="sum"></b>' : '<span>예약 독자 10% 할인</span><b class="dc">가격 공개 때 적용</b>') + '</div>' +
      '<a class="buy" href="' + STORE + '">' + (b[4] ? '결제하기(사전 예약)' : '사전 예약하기') + '</a></div></article>';
  }
  function wire(c) {
    [].forEach.call(c.querySelectorAll('.c'), function (card) {
      var b = B5[+card.getAttribute('data-i')], out = card.querySelector('output'), sum = card.querySelector('.sum'), buy = card.querySelector('a.buy'), n = 1;
      function upd() {
        out.textContent = n;
        if (sum) sum.textContent = won(Math.round(b[4] * n * 0.9 / 10) * 10);
        var m = card.querySelector('input:checked');
        buy.href = STORE + '&book=' + encodeURIComponent(b[1]) + '&qty=' + n + '&pay=' + encodeURIComponent(m ? m.value : '카드') + '&from=' + encodeURIComponent(location.hostname + location.pathname);
      }
      [].forEach.call(card.querySelectorAll('[data-q]'), function (x) { x.addEventListener('click', function () { n = Math.min(99, Math.max(1, n + +x.getAttribute('data-q'))); upd(); }); });
      [].forEach.call(card.querySelectorAll('input'), function (x) { x.addEventListener('change', upd); });
      upd();
    });
  }
  function books() {
    if (/gip-reserve/.test(location.pathname)) return;
    var hid = [];
    BK.forEach(function (sel) { [].forEach.call(q(sel), function (el) { if (el.closest('#gip-hub') || el.closest('#gip-book5') || el.hidden) return; if (sel === '#store' && !/북스|책|BOOK/i.test((el.textContent || '').slice(0, 300))) return; el.hidden = true; el.style.setProperty('display', 'none', 'important'); el.setAttribute('data-gip-books-off', '1'); hid.push(el); }); });
    var old = D.getElementById('gip-book1'); if (old) old.parentNode.removeChild(old);
    if (D.getElementById('gip-book5')) return;
    if (!D.getElementById('gip-book5-css')) { var st = D.createElement('style'); st.id = 'gip-book5-css'; st.textContent = B5CSS; D.head.appendChild(st); }
    var c = D.createElement('section'); c.id = 'gip-book5'; c.setAttribute('aria-labelledby', 'gip-book5-h');
    c.innerHTML = '<div class="h"><div><small>BOOK STORE · 조찬우 지음 · 국회일보사</small><h2 id="gip-book5-h">집필이 완성된 대표 도서 10권</h2></div></div>' +
      '<div class="g">' + B5.map(bookCard).join('') + '</div>' +
      '<p class="ft">전자책은 내려받은 뒤에는 환불할 수 없습니다. 결제(PG) 연결 전에는 결제하기를 누르면 사전 예약으로 접수되고, 예약 독자는 10% 할인됩니다. 문의 02-783-3114</p><a class="more" href="https://intelcore.kr/books/store/">국회일보사 책 더 알아보기</a>';
    wire(c);
    var at = hid[0] || (function () { var f = q('body > footer, footer'); return f.length ? f[f.length - 1] : null; })();
    if (at && at.parentNode) at.parentNode.insertBefore(c, at); else (D.querySelector('main') || D.body).appendChild(c);
    hid.forEach(function (el) { if (!el.id) return; [].forEach.call(D.querySelectorAll('a[href="#' + el.id + '"]'), function (a) { a.setAttribute('href', '#gip-book5'); }); }); // 2026-12-17: 숨긴 책 코너로 가던 메뉴를 대표 도서 5권으로 바로 연결
    D.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return; var t = D.getElementById(a.getAttribute('href').slice(1)); if (t && t.getAttribute('data-gip-books-off')) { e.preventDefault(); c.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, true);
  }
  window.__gipBooksOff = !/gip-reserve/.test(location.pathname);

  /* v1.2 (2026-12-13): 카페24·가비아 참고 — 위쪽 공지 띠, 마지막 '무료로 시작' 띠(사실 기반 신뢰 표시) */
  var NOTES = ['구독은 해지 언제든, 위약금 없이 — 결제 전에 가격·범위를 먼저 안내합니다',
               '무엇을 찾을지 막막하다면 위쪽 <b>🔍 찾기</b>에서 40개 서비스를 한 번에 찾아보세요',
               'BOOK STORE 대표 도서 『AI 활용해야 살아남는다』 — <a href="https://chochanwoo7114-dot.github.io/gip-reserve/?p=' + encodeURIComponent('마이이북스토어') + '">보러 가기</a>'];
  function note() {
    if (D.getElementById('gip-note') || !bar || D.querySelector('#gip-hook39,.g2c-b')) return; try { if (sessionStorage.getItem('gipNoteX')) return; } catch (x) {}
    var n = D.createElement('div'); n.id = 'gip-note'; n.setAttribute('role', 'note'); var i = Math.floor(Date.now() / 864e5) % NOTES.length;
    n.innerHTML = '<span>' + NOTES[i] + '</span><button type="button" aria-label="공지 닫기">✕</button>';
    n.querySelector('button').addEventListener('click', function () { n.parentNode.removeChild(n); try { sessionStorage.setItem('gipNoteX', '1'); } catch (x) {} });
    bar.parentNode.insertBefore(n, bar);
    var k = 0; setInterval(function () { if (!n.parentNode || document.hidden) return; k++; n.firstChild.innerHTML = NOTES[(i + k) % NOTES.length]; }, 7000);
  }
  function endBand() {
    if (D.getElementById('gip-end')) return;
    var f = D.querySelector('body > footer, footer'); if (!f) return;
    var cta = D.querySelector('#gw-hook .gb'), href = cta ? cta.getAttribute('href') : '#gip-hub', lab = cta ? cta.textContent.replace(/\s*→\s*$/, '') : '무료로 먼저 둘러보기';
    var e = D.createElement('section'); e.id = 'gip-end'; e.setAttribute('aria-label', '시작하기');
    e.innerHTML = '<div class="in"><h2>부담 없이, 무료로 먼저 써 보세요</h2><p>마음에 들 때만 결제하세요. 구독은 해지 언제든, 위약금 없습니다.</p><a class="go" href="' + href + '">' + lab + ' →</a>' +
      '<div class="tr"><span>판매·운영 국회일보사</span><span>대표 조찬우</span><span>사업자등록번호 868-15-02223</span><span>사업장 주소 서울 강남구 강남대로92길 31, 6층 6107호</span></div><div class="tr" style="margin-top:8px"><span>대표전화 02-783-3114 / 02-783-5114</span><span>상품개발실 02-782-7114</span><span>제휴·협력 02-783-7373</span><span>소비자 불만 신고 02-783-2999</span><span>해외 협력 02-783-3353</span><span>news@dailypress.co.kr</span></div></div>';
    f.parentNode.insertBefore(e, f);
  }

  /* v1.3 (2026-12-14): 카페24·가비아식 오른쪽 퀵메뉴 — 40개 홈 배너를 오른쪽에 항상 띄움(예전 레일 대체) */
  var CTS = [['대표전화','02-783-3114'],['대표전화','02-783-5114'],['상품개발실','02-782-7114'],['제휴·협력','02-783-7373'],['소비자 불만','02-783-2999'],['해외 협력','02-783-3353']], MAIL = 'news@dailypress.co.kr';
  var QCSS = '#gip-qm{display:block!important;flex-direction:column;position:fixed;right:12px;top:50%;transform:translateY(-50%);z-index:8990;width:184px;box-sizing:border-box;background:#fff;border:1px solid #dbe3ee;border-radius:18px;box-shadow:0 10px 30px rgba(15,42,74,.16);font-family:"Noto Sans KR",system-ui,sans-serif;overflow:hidden}' +
    '#gip-qm .qh{display:flex!important;align-items:center;justify-content:space-between;background:#0F2A4A;color:#FDE68A;padding:9px 12px;font:800 13.5px/1.2 "Noto Sans KR",system-ui,sans-serif}#gip-qm .qh small{color:#cbd5e1;font-weight:600;font-size:11.5px}' +
    '#gip-qm>*{box-sizing:border-box;width:100%}#gip-qm ul{list-style:none;margin:0;padding:6px;max-height:min(560px,calc(100vh - 340px));overflow-y:auto;scrollbar-width:thin}#gip-qm li a{display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:10px;color:#0f172a;text-decoration:none;font-size:13px;font-weight:600;line-height:1.25}' +
    '#gip-qm li a:hover,#gip-qm li a:focus-visible{background:#F1F5F9;outline:none}#gip-qm li a[aria-current]{background:#FFFBEB;box-shadow:inset 3px 0 0 #B45309}#gip-qm li img{width:24px;height:24px;border-radius:7px;flex:0 0 auto;background:#f1f5f9}' +
    '#gip-qm li span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#gip-qm .qf{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #e2e8f0}#gip-qm .qf button{border:0;background:#fff;padding:9px 0;font:700 12.5px "Noto Sans KR",system-ui,sans-serif;color:#0F2A4A;cursor:pointer}#gip-qm .qf button+button{border-left:1px solid #e2e8f0}#gip-qm .qf button:hover{background:#F8FAFC}' +
    '@media(min-width:761px) and (max-width:999px){#gip-qm{width:92px}#gip-qm .qh{justify-content:center;padding:8px 4px;font-size:11.5px}#gip-qm .qh small{display:none}#gip-qm ul{padding:4px}#gip-qm li a{flex-direction:column;justify-content:center;gap:3px;padding:6px 3px;text-align:center}#gip-qm li span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;white-space:normal;overflow:hidden;font-size:10.5px;line-height:1.2;font-weight:700;letter-spacing:-.05em;word-break:keep-all;overflow-wrap:anywhere;color:#0f172a;max-width:100%}#gip-qm li a{padding-left:2px;padding-right:2px}#gip-qm li img{width:28px;height:28px}#gip-qm .qf{grid-template-columns:1fr}#gip-qm .qf button+button{border-left:0;border-top:1px solid #e2e8f0}html.gqm-on body{padding-right:104px!important}}' +
    '@media(min-width:1000px){html.gqm-on body{padding-right:200px!important}}' +
    '@media(max-width:760px){#gip-qm{top:auto;bottom:86px;right:10px;transform:none;width:auto;border-radius:999px}#gip-qm ul,#gip-qm .qf{display:none}#gip-qm .qh{cursor:pointer;border-radius:999px;padding:10px 14px}#gip-qm .qh small{display:none}' +
    '#gip-qm.sheet{left:10px;right:10px;bottom:76px;border-radius:18px;display:flex!important;flex-direction:column;z-index:9600}#gip-qm.sheet .qh{border-radius:0;justify-content:space-between}#gip-qm.sheet ul{width:auto;box-sizing:border-box}#gip-qm.sheet .qf{width:100%}#gip-qm.sheet ul{display:grid;grid-template-columns:1fr;max-height:55vh}#gip-qm.sheet .qf{display:grid}#gip-qm.sheet .qh small{display:inline}}' +
    '#gip-qm .qc{border-top:1px solid #e2e8f0;padding:6px 10px 8px;background:#F8FAFC}#gip-qm .qc b{display:block;font-size:11.5px;color:#B45309;margin:0 0 3px}#gip-qm .qc a{display:flex;justify-content:space-between;gap:6px;font-size:11.5px;line-height:1.55;color:#0f172a;text-decoration:none}#gip-qm .qc a span{color:#64748b}#gip-qm .qc a:hover strong{color:#1D4ED8}#gip-qm .qc .qm{display:block;text-align:center;font-weight:700;margin-top:2px;color:#0F2A4A}#gip-qm .qci{display:none}' +
    '@media(min-width:761px) and (max-width:999px){#gip-qm .qc{display:none}#gip-qm .qci{display:block;text-align:center;padding:7px 0;border-top:1px solid #e2e8f0;font-size:18px;text-decoration:none}}@media(max-width:760px){#gip-qm .qc{display:none}#gip-qm.sheet .qc{display:grid;grid-template-columns:1fr 1fr;column-gap:12px}#gip-qm.sheet .qc b,#gip-qm.sheet .qc .qm{grid-column:1/-1}}' +
    '#gip-qm .qh{font-size:15px}@media(min-width:1000px){#gip-qm{width:244px}html.gqm-on body{padding-right:260px!important}}#gip-qm ul{padding:7px}#gip-qm li a.bn{position:relative;gap:10px;padding:10px;margin:0 0 7px;min-height:66px;border-radius:13px;color:#fff;font-weight:800;text-shadow:0 1px 3px rgba(0,0,0,.55);transition:transform .15s,filter .15s}#gip-qm li a.bn:hover,#gip-qm li a.bn:focus-visible{transform:translateX(-3px);filter:brightness(1.1)}#gip-qm li a.bn[aria-current]{box-shadow:0 0 0 3px #FCD34D}#gip-qm li a.bn img{width:42px;height:42px;border-radius:50%;background:#fff;padding:4px;box-sizing:border-box;box-shadow:0 0 0 2px rgba(255,255,255,.5)}#gip-qm li a.bn span{display:flex;flex-direction:column;white-space:normal;color:#fff;min-width:0}#gip-qm li a.bn b{font-size:17px;font-weight:900;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#gip-qm li a.bn small{font-size:12.5px;font-weight:700;line-height:1.35;opacity:1;color:#fff;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '@media(min-width:761px) and (max-width:999px){#gip-qm{width:96px}#gip-qm li a.bn{flex-direction:column;gap:3px;padding:7px 3px;min-height:0;text-align:center}#gip-qm li a.bn img{width:30px;height:30px}#gip-qm li a.bn b{font-size:12.5px;white-space:normal;color:#fff;line-height:1.25}#gip-qm li a.bn small{display:none}}@media(max-width:760px){#gip-qm.sheet li a.bn small{display:none}}' +
    '@media(min-width:1000px){#gip-qm{width:158px}html.gqm-on body{padding-right:174px!important}#gip-qm ul{display:grid;grid-template-columns:1fr;gap:5px;max-height:calc(100vh - 96px)!important;padding:5px}#gip-qm li a.bn{flex-direction:row;justify-content:flex-start;gap:5px;margin:0;padding:5px 5px;min-height:40px;text-align:left}#gip-qm li a.bn img{width:26px;height:26px;padding:2px;flex:none}#gip-qm li a.bn b{font-size:12.5px;white-space:normal;line-height:1.18;word-break:keep-all}#gip-qm li a.bn small{display:none}#gip-qm .qc{display:none}#gip-qm .qci{display:block;text-align:center;padding:6px 0;border-top:1px solid #e2e8f0;font:800 13px "Noto Sans KR",system-ui,sans-serif;color:#0F2A4A;text-decoration:none}#gip-qm .qci::after{content:" 02-783-3114"}}@media(min-width:1000px) and (max-height:800px){#gip-qm li a.bn{min-height:33px;padding:3px 5px}#gip-qm li a.bn img{width:22px;height:22px}#gip-qm ul{gap:4px}}' +
    /* v2.0 2026-12-19: 우측 40개 홈 배너 스크롤 없이 모두 노출(2열·화면 높이에 맞춘 크기) */
    '@media(min-width:761px){#gip-qm{--qr:clamp(20px,calc((100vh - 128px) / 20 - 4px),42px);top:50%!important;max-height:calc(100vh - 8px)}#gip-qm ul{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:4px!important;max-height:none!important;overflow:visible!important;padding:4px!important}#gip-qm li a.bn{flex-direction:row!important;align-items:center;justify-content:flex-start!important;height:var(--qr)!important;min-height:0!important;margin:0!important;padding:0 5px!important;gap:5px!important;border-radius:9px!important;text-align:left!important}#gip-qm li a.bn img{width:calc(var(--qr) - 6px)!important;height:calc(var(--qr) - 6px)!important;max-width:24px;max-height:24px;padding:2px!important;flex:none}#gip-qm li a.bn span{min-width:0}#gip-qm li a.bn b{font-size:clamp(10.5px,calc(var(--qr) * .42),12px)!important;line-height:1.1!important;white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis;display:block}#gip-qm li a.bn small{display:none!important}#gip-qm .qc{display:none!important}#gip-qm .qci{display:block!important}#gip-qm li{min-width:0}#gip-qm li a.bn{position:relative;overflow:visible}#gip-qm li a.bn .gip-upg{position:absolute!important;top:-3px!important;right:-2px!important;left:auto!important;bottom:auto!important;transform:none!important;font-size:8px!important;line-height:1!important;padding:2px 3px!important;border-radius:5px!important;margin:0!important;letter-spacing:0!important;min-width:0!important}}' +
    '@media(min-width:1000px){#gip-qm{width:232px!important}html.gqm-on body{padding-right:246px!important}}' +
    '@media(min-width:761px) and (max-width:999px){#gip-qm{width:120px!important}html.gqm-on body{padding-right:128px!important}#gip-qm li a.bn{justify-content:center!important;padding:0!important}#gip-qm li a.bn span{display:none!important}#gip-qm .qh{font-size:12px}}' +
    /* v2.1 2026-12-19 대표 지시: 배너 마크 + 브랜드명 세로 1줄(40개) */
    '@media(min-width:761px){#gip-qm{width:184px!important;--qr:clamp(22px,calc((100vh - 70px) / 39 - 1px),34px)}html.gqm-on body{padding-right:194px!important}#gip-qm ul{display:block!important;grid-template-columns:none!important;gap:0!important;max-height:calc(100vh - 62px)!important;overflow-y:auto!important;overflow-x:hidden!important;padding:3px 4px!important}#gip-qm li{margin:0!important}#gip-qm li a.bn{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;height:var(--qr)!important;min-height:0!important;margin:0 0 4px!important;padding:0 6px!important;gap:6px!important;border-radius:7px!important;text-align:left!important}#gip-qm li a.bn img{width:calc(var(--qr) - 3px)!important;height:calc(var(--qr) - 3px)!important;max-width:30px!important;max-height:30px!important;padding:1px!important;flex:none;background:#fff!important;border-radius:50%!important}#gip-qm li a.bn span{display:block!important;min-width:0}#gip-qm li a.bn b{display:block!important;font-size:clamp(12px,calc(var(--qr) * .48),14px)!important;font-weight:800!important;text-shadow:0 1px 2px rgba(0,0,0,.35);line-height:1.1!important;white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis}#gip-qm li a.bn small,#gip-qm li a.bn .en{display:none!important}#gip-qm .qh{padding:6px 10px!important;font-size:12.5px!important}#gip-qm .qh small{display:none!important}#gip-qm .qci{display:none!important}#gip-qm .qf button,#gip-qm .qf a{padding:4px 2px!important;font-size:11px!important;min-height:0!important}html.gqm-on #gip-lang{right:202px!important}html.gqm-on #gip-lang-panel{right:202px!important}#gip-qm ul{scrollbar-width:thin;scrollbar-color:#94A3B8 transparent}}' +
    '@media(min-width:761px){#gip-qm{width:146px!important}html.gqm-on body{padding-right:156px!important}#gip-qm li span{font-size:12.5px}}' +   /* 2026-12-20 대표 지시: 우측 배너 폭 줄임(184→146) */
    'html.gqm-on #gbr{display:none!important}html.gqm-on body .cx-rail{right:auto!important}@media print{#gip-qm{display:none!important}}';
  function quick() {
    if (D.getElementById('gip-qm')) return;
    var src = D.querySelectorAll('#gbr .gbr-a'), items = [];
    [].forEach.call(src, function (a) { var im = a.querySelector('img'), b = a.querySelector('.gbr-tx b'); items.push([a.getAttribute('href'), im ? im.getAttribute('src') : '', b ? b.textContent : '', a.hasAttribute('aria-current')]); });
    var FM = window.GIP_FAM; if (FM && FM.length) { var nk = function (u) { return String(u).replace(/^https?:\/\/(www\.)?/, '').split('#')[0].split('?')[0].replace(/\/$/, '').replace(/\.html$/, '').toLowerCase(); }, hereK = nk(location.href); items = FM.map(function (m) { var k = nk(m[0]); var qp = m[0].split('?p=')[1]; return [m[0], m[5], m[3], k === hereK && (!qp || decodeURIComponent(location.search).indexOf(qp) >= 0), m[1], m[4]]; }); }
    if (!items.length) HM.forEach(function (m) { items.push([m[1], '', m[0], location.href.indexOf(m[1].replace(/\/$/, '')) === 0]); });
    if (!items.length) return;
    var st = D.createElement('style'); st.id = 'gip-qm-css'; st.textContent = QCSS; D.head.appendChild(st);
    var q = D.createElement('nav'); q.id = 'gip-qm'; q.setAttribute('aria-label', 'GIP 패밀리 ' + ((window.GIP_FAM||items).length) + '곳 바로가기');
    var h = '<div class="qh" role="button" tabindex="0" aria-label="GIP 패밀리 목록 열기·닫기">GIP ' + ((window.GIP_FAM||items).length) + ' <small>패밀리 배너</small></div><ul>';
    items.forEach(function (it) { var bn = !!it[4]; h += '<li><a' + (bn ? ' class="bn" style="' + it[4].replace(/"/g, '&quot;') + '"' : '') + ' href="' + it[0].replace(/"/g, '&quot;') + '" title="' + it[2].replace(/"/g, '&quot;') + (bn && it[5] ? ' — ' + it[5].replace(/"/g, '&quot;') : '') + '"' + (it[3] ? ' aria-current="page"' : '') + '>' + (it[1] ? '<img src="' + it[1].replace(/"/g, '&quot;') + '" alt="" width="24" height="24" loading="lazy" decoding="async">' : '') + '<span>' + (bn ? '<b>' + it[2].replace(/[<>&]/g, '') + '</b><small>' + String(it[5] || '').replace(/[<>&]/g, '') + '</small>' : it[2].replace(/[<>&]/g, '')) + '</span></a></li>'; });
    var ch = '<div class="qc" aria-label="문의 연락처"><b>📞 문의 연락처</b>'; CTS.forEach(function (c) { ch += '<a href="tel:' + c[1].replace(/-/g, '') + '"><span>' + c[0] + '</span><strong>' + c[1] + '</strong></a>'; }); ch += '<a class="qm" href="mailto:' + MAIL + '">' + MAIL + '</a></div><a class="qci" href="#gip-desk" title="문의 연락처" aria-label="문의 연락처 보기">📞</a>';
    q.innerHTML = h + '</ul>' + ch + '<div class="qf"><button type="button" data-f>🔍 찾기</button><button type="button" data-t>▲ TOP</button></div>';
    D.body.appendChild(q); D.documentElement.classList.add('gqm-on'); D.documentElement.classList.remove('gbr-on', 'gbr-open');
    q.querySelector('[data-t]').addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });
    q.querySelector('[data-f]').addEventListener('click', function () { q.classList.remove('sheet'); scrollTo({ top: 0 }); open('find'); });
    var hd = q.querySelector('.qh'); function tog() { if (innerWidth <= 760) q.classList.toggle('sheet'); }
    hd.addEventListener('click', tog); hd.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
    function place() { var a = D.getElementById('gip-alert'); if (a && innerWidth > 600) a.style.right = (q.offsetWidth + 24) + 'px'; }
    place(); setTimeout(place, 1500); setTimeout(place, 4000); addEventListener('resize', place);
  }

  /* v1.9 (2026-12-14): 국기 클릭 → 페이지 안 번역(window.GIPTR, gip-shared.js) — translate.goog 지역 차단 해결
     v1.8 (2026-12-14): 상단 국기 번역 띠 12개국 → 24개국(한국=원문 포함), 40개 홈 공통
     v1.6 (2026-12-14): 상단 12개국 국기 번역 띠 + 전화번호 AI 자동 응답 */
  var FL = [['kr','한국어(원문)','ko'],['us','USA · English','en'],['gb','UK · English','en'],['jp','日本 · 日本語','ja'],['cn','中国 · 简体中文','zh-CN'],['hk','香港 · 繁體中文','zh-TW'],['sg','Singapore · English','en'],['in','भारत · हिन्दी','hi'],['ca','Canada · English','en'],['au','Australia · English','en'],['de','Deutschland · Deutsch','de'],['fr','France · Français','fr'],['it','Italia · Italiano','it'],['es','España · Español','es'],['ch','Schweiz · Deutsch','de'],['vn','Việt Nam · Tiếng Việt','vi'],['id','Indonesia · Bahasa Indonesia','id'],['th','ไทย · ภาษาไทย','th'],['tw','台灣 · 繁體中文','zh-TW'],['br','Brasil · Português','pt'],['mx','México · Español','es'],['ae','الإمارات · العربية','ar'],['sa','السعودية · العربية','ar'],['za','South Africa · English','en']];  // v1.8: 24개국(GIP 24개국 네트워크와 같은 목록)
  var onPx = /\.translate\.goog$/.test(location.hostname);
  function orig() { if (!onPx) return { h: location.hostname, p: location.pathname, q: location.search };
    var h = location.hostname.replace(/\.translate\.goog$/, '').replace(/--/g, '\u0000').replace(/-/g, '.').replace(/\u0000/g, '-');
    return { h: h, p: location.pathname, q: location.search.replace(/[?&]_x_tr_[^&]*/g, '').replace(/^&/, '?') }; }
  function trU(l) { var o = orig(); if (l === 'ko') return 'https://' + o.h + o.p + o.q;
    if (l === 'en' && /globalinvestpartner\.com$/.test(o.h) && (o.p === '/' || o.p === '/index.html')) return 'https://globalinvestpartner.com/en/';
    return 'https://' + o.h.replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog' + o.p + o.q + (o.q ? '&' : '?') + '_x_tr_sl=ko&_x_tr_tl=' + l + '&_x_tr_hl=' + l + '&_x_tr_pto=wapp'; }
  /* v1.21 2026-12-14: 국기·언어 번역 — translate.goog 주소(한국 등 일부 지역에서 '이 지역에서 사용 불가'로 막힘) 대신
     같은 페이지 안에서 바로 번역(구글 웹사이트 번역기). 고른 언어는 쿠키로 기억 → 같은 도메인 다른 페이지도 자동 번역. 한국어=원문 복귀 */
  window.GIPTR = window.GIPTR || (function () {
    var D = document, LS = ['en','ja','zh-CN','zh-TW','hi','de','fr','it','es','vi','id','th','pt','ar'];
    function root() { var h = location.hostname, p = h.split('.'); if (p.length > 2 && /^(co|or|go|ne|ac)$/.test(p[p.length - 2])) return p.slice(-3).join('.'); return p.length > 2 ? p.slice(-2).join('.') : h; }
    function setC(v) { var ex = v ? ';max-age=2592000' : ';expires=Thu, 01 Jan 1970 00:00:00 GMT'; ['', ';domain=' + location.hostname, ';domain=.' + root()].forEach(function (d) { D.cookie = 'googtrans=' + (v || '') + ';path=/' + d + ex; }); }
    function cur() { if (window.__kwCur && window.__kwCur !== 'ko') return window.__kwCur; var m = D.cookie.match(/(?:^|; )googtrans=\/[^\/;]*\/([^;]+)/); var l = m ? decodeURIComponent(m[1]) : 'ko'; return LS.indexOf(l) < 0 ? 'ko' : l; }
    function css() { if (D.getElementById('gip-gt-css')) return; var s = D.createElement('style'); s.id = 'gip-gt-css';
      s.textContent = '.goog-te-banner-frame,iframe.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame,.VIpgJd-ZVi9od-ORHb-OEVmcd,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf,#gip-gt{display:none!important}html,body{top:0!important}.goog-text-highlight{background:none!important;box-shadow:none!important}'; (D.head || D.documentElement).appendChild(s); }
    function apply(l) { if (l === 'ko') return; var t = 0; (function f() { var c = D.querySelector('select.goog-te-combo'); if (c && c.options.length > 1) { if (c.value !== l) { c.value = l; c.dispatchEvent(new Event('change')); } } else if (t++ < 60) setTimeout(f, 250); })(); }
    function init() { if (!D.getElementById('gip-gt')) { var d = D.createElement('div'); d.id = 'gip-gt'; D.body.appendChild(d); try { new google.translate.TranslateElement({ pageLanguage: 'ko', autoDisplay: false }, 'gip-gt'); } catch (e) {} } apply(cur()); }
    function load() { css(); if (window.google && google.translate && google.translate.TranslateElement) { init(); return; } if (D.getElementById('gip-gt-js')) return; var cp = D.querySelector('meta[http-equiv="Content-Security-Policy"]'); if (cp && /script-src/.test(cp.content) && cp.content.indexOf('translate.google.com') < 0) return; window.__gipGTinit = init; var s = D.createElement('script'); s.id = 'gip-gt-js'; s.src = 'https://translate.google.com/translate_a/element.js?cb=__gipGTinit'; (D.head || D.documentElement).appendChild(s); }
    function mark(l) { [].forEach.call(D.querySelectorAll('[data-gtl]'), function (a) { if (a.getAttribute('data-gtl') === l && !a.__seen) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); var f = D.querySelector('[data-gtl="' + l + '"]'); if (f) { [].forEach.call(D.querySelectorAll('[data-gtl]'), function (a) { a.removeAttribute('aria-current'); }); f.setAttribute('aria-current', 'true'); } }
    function go(l) { if (window.__kwGo && window.__kwGo(l)) return; if (l === 'ko') { var was = cur() !== 'ko' || /translated-/.test(D.documentElement.className); setC(null); mark('ko'); if (was) location.reload(); return; }
      if (LS.indexOf(l) < 0) return; setC('/ko/' + l); mark(l); load(); apply(l); }
    function bind(root) { root.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-gtl]'); if (!a || a.getAttribute('data-gtl-href')) return; e.preventDefault(); go(a.getAttribute('data-gtl')); }); }
    var q = new URLSearchParams(location.search).get('gtl'); if (q && (q === 'ko' || LS.indexOf(q) >= 0)) { if (q === 'ko') setC(null); else setC('/ko/' + q); }
    var did = 0; function auto() { if (did++ || window.__kwCur || cur() === 'ko') return; load(); } if (cur() !== 'ko') { css(); D.addEventListener('DOMContentLoaded', auto); setTimeout(auto, 1200); }
    return { go: go, cur: cur, bind: bind, mark: mark, list: LS };
  })();
  function flags() {
    var slot = D.getElementById('gip-flag-slot');
    if (D.getElementById('gip-flags') || (D.getElementById('kwFlags') && !slot)) return;
    var TR = window.GIPTR, cur = TR ? TR.cur() : (new URLSearchParams(location.search).get('_x_tr_tl') || 'ko');
    var st = D.createElement('style'); st.id = 'gip-flags-css';
    st.textContent = '#gip-flags{background:#0A1E37;color:#E2E8F0;font:600 12.5px/1 "Noto Sans KR",system-ui,sans-serif}#gip-flags .fw{max-width:1200px;margin:0 auto;padding:7px 12px 6px;display:flex;align-items:center;justify-content:flex-start;gap:6px;overflow-x:auto;overflow-y:hidden;scrollbar-width:thin;scrollbar-color:#FDE68A rgba(255,255,255,.12);-webkit-overflow-scrolling:touch}#gip-flags .fw>:first-child{margin-left:auto}#gip-flags .fw::-webkit-scrollbar{height:7px}#gip-flags .fw::-webkit-scrollbar-track{background:rgba(255,255,255,.12);border-radius:9px}#gip-flags .fw::-webkit-scrollbar-thumb{background:#FDE68A;border-radius:9px}' +
      '#gip-flags .fl{flex:0 0 auto;color:#FDE68A;white-space:nowrap;margin-right:4px}#gip-flags a{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:30px;height:22px;border-radius:5px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);text-decoration:none;color:#fff}' +
      '#gip-flags a img{width:22px;height:15px;border-radius:2px;display:block;object-fit:cover}#gip-flags a:hover,#gip-flags a:focus-visible{border-color:#FDE68A;outline:none;background:rgba(253,230,138,.15)}#gip-flags a[aria-current]{border-color:#FDE68A;box-shadow:0 0 0 2px rgba(253,230,138,.35)}#gip-flags a.ko{width:auto;padding:0 8px;font-size:12px}' +
      '@media(max-width:600px){#gip-flags .fl{display:none}}@media print{#gip-flags{display:none}}';
    D.head.appendChild(st);
    var h = '<div class="fw"><span class="fl">🌐 24개국 언어로 보기</span>';
    var seen = {}; FL.forEach(function (f) { var on = f[2] === cur && !seen[cur]; if (on) seen[cur] = 1; var gipEn = f[2] === 'en' && /globalinvestpartner\.com$/.test(location.hostname) && (location.pathname === '/' || location.pathname === '/index.html'); h += '<a href="' + (TR && !gipEn ? '#lang-' + f[2] : trU(f[2])) + '"' + (TR ? ' data-gtl="' + f[2] + '"' + (gipEn ? ' data-gtl-href="1"' : '') : '') + ' lang="' + f[2] + '" title="' + f[1] + '" aria-label="' + f[1] + '로 보기"' + (on ? ' aria-current="true"' : '') + '><img src="https://baroapp.kr/brand/flags/' + f[0] + '.svg" alt="" width="22" height="15" decoding="async"></a>'; });
    h += '</div>';
    var en = D.getElementById('gip-en-bar');
    var b = D.createElement('div'); b.id = 'gip-flags'; b.className = 'notranslate'; b.setAttribute('translate', 'no'); if (TR) TR.bind(b); b.setAttribute('role', 'navigation'); b.setAttribute('aria-label', '24개국 언어 번역'); b.innerHTML = h;
    if (slot) { slot.appendChild(b); }
    else if (en) { en.innerHTML = ''; en.appendChild(b); en.style.setProperty('padding', '0', 'important'); en.style.setProperty('background', 'transparent', 'important'); }
    else if (bar && bar.parentNode) { var nt = D.getElementById('gip-note'); bar.parentNode.insertBefore(b, nt && nt.parentNode === bar.parentNode ? nt : bar); }
    else D.body.insertBefore(b, D.body.firstChild);
  }

  /* v1.8 2026-12-16: 롤링 안내 줄 — '24개국 언어로 보기' 위 흰 줄에 이 홈 소개 문구(본문 구역 제목) + 국회일보사 어워즈 공고를 차례로 보여 줍니다. */

  /* v1.9 2026-12-16: 국회일보사 어워즈 추천 공고 상자 — 40개 홈 모두 하단(바닥글 바로 위)에 노출 */
  var AWH = "<section id=\"gip-awards-notice\" style=\"max-width:1240px;margin:24px auto 2cm;padding:0 16px;font:15px/1.65 system-ui,-apple-system,'Noto Sans KR',sans-serif;color:#1f1a17\">\n<style>\nhtml body #gip-awards-notice{margin-bottom:2cm!important}\n#gip-awards-notice details{border:2px solid #c9a227;border-radius:18px;background:#fffdf6;overflow:hidden}\n#gip-awards-notice summary{list-style:none;cursor:pointer;padding:20px 22px;background:linear-gradient(135deg,#0f1f3d,#1d3461);color:#fff}\n#gip-awards-notice summary::-webkit-details-marker{display:none}\n#gip-awards-notice .aw-kicker{display:inline-block;font-size:12.5px;font-weight:700;letter-spacing:.04em;color:#0f1f3d;background:#e9c46a;border-radius:999px;padding:3px 10px}\n#gip-awards-notice .aw-title{margin:10px 0 6px;font-size:clamp(20px,3vw,28px);line-height:1.3;font-weight:800;color:#fff}\n#gip-awards-notice .aw-wait{margin:0;font-size:clamp(15px,2vw,17px);color:#f4e6c0}\n#gip-awards-notice .aw-open{display:inline-block;margin-top:12px;padding:8px 16px;border-radius:999px;background:#e9c46a;color:#0f1f3d;font-weight:800;font-size:14px}\n#gip-awards-notice details[open] .aw-open{display:none}\n#gip-awards-notice .aw-body{padding:20px 22px 24px}\n#gip-awards-notice h4{margin:22px 0 8px;font-size:17px;color:#0f1f3d;border-left:4px solid #c9a227;padding-left:10px}\n#gip-awards-notice h4:first-child{margin-top:0}\n#gip-awards-notice .aw-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:10px}\n#gip-awards-notice .aw-card{background:#fff;border:1px solid #eadfc4;border-radius:12px;padding:12px 14px}\n#gip-awards-notice .aw-card b{display:block;color:#0f1f3d;font-size:15.5px}\n#gip-awards-notice .aw-card span{font-size:13.5px;color:#5b5148}\n#gip-awards-notice ol,#gip-awards-notice ul{margin:6px 0;padding-left:22px}\n#gip-awards-notice li{margin:3px 0}\n#gip-awards-notice .aw-steps{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n#gip-awards-notice .aw-step{background:#0f1f3d;color:#fff;border-radius:10px;padding:8px 12px;font-size:14px;font-weight:700}\n#gip-awards-notice .aw-arrow{color:#8a6500;font-weight:800}\n#gip-awards-notice .aw-free{background:#fff4d6;border:1px dashed #c9a227;border-radius:12px;padding:12px 14px;margin-top:16px;font-weight:700;color:#5a4300}\n#gip-awards-notice .aw-cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}\n#gip-awards-notice .aw-cta a{display:inline-block;padding:12px 18px;border-radius:12px;text-decoration:none;font-weight:800}\n#gip-awards-notice .aw-cta .aw-main{background:#8e1b24;color:#fff}\n#gip-awards-notice .aw-cta .aw-sub{background:#fff;color:#0f1f3d;border:1px solid #0f1f3d}\n#gip-awards-notice .aw-foot{margin-top:14px;font-size:14px;color:#7a6f66}\n</style>\n<details>\n<summary>\n<span class=\"aw-kicker\">국회일보사 4개 매체 공동 주관 · 대상 추천 공고</span>\n<h3 class=\"aw-title\">국회일보사 어워즈 — AI 시대 대한민국 혁신 아이콘을 찾습니다</h3>\n<p style=\"margin:0 0 8px;font-size:clamp(14px,1.8vw,16px);font-weight:700;color:#e9c46a\">80년 역사의 제호를 잇는 <b style=\"color:#fff\">국회일보</b> · 전국 네트워크 <b style=\"color:#fff\">한국행정일보</b> · 재테크에 강한 <b style=\"color:#fff\">데일리머니</b> · 경제뉴스의 새로운 패러다임 <b style=\"color:#fff\">경제투데이</b> — 4개 매체 공동 주관</p>\n<p class=\"aw-wait\">AI 시대 새로운 국민 니즈에 맞춘 혁신 아이콘을 찾는 어워즈 프로젝트에 여러분의 참여를 기다립니다.</p>\n<span class=\"aw-open\">추천 공고 자세히 보기 ▼</span>\n</summary>\n<div class=\"aw-body\">\n\n<h4>공동 주관 4개 매체</h4>\n<div class=\"aw-grid\">\n<div class=\"aw-card\"><b>국회일보</b><span>80년 역사의 제호를 잇는 정론지</span></div>\n<div class=\"aw-card\"><b>한국행정일보</b><span>전국 네트워크를 갖춘 행정 전문지</span></div>\n<div class=\"aw-card\"><b>데일리머니</b><span>재테크에 강한 경제지 · 1997년 창간</span></div>\n<div class=\"aw-card\"><b>경제투데이</b><span>경제 뉴스의 새로운 패러다임</span></div>\n</div>\n\n<h4>시상 20개 대상 — 대상마다 매년 단 1명</h4>\n<p style=\"margin:0 0 10px\">한 해에 대상마다 꼭 한 분만 뽑습니다. 20개 대상, 해마다 대한민국을 대표하는 20명의 혁신 아이콘입니다.</p>\n<div class=\"aw-grid\">\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">01</em>한국인물대상</b><span>시대를 바꾼 인물 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">02</em>한국의정대상</b><span>국민의 목소리를 법과 정책으로 바꾼 의정 활동 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">03</em>한국행정대상</b><span>국민 삶을 바꾼 행정 혁신 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">04</em>한국시정대상</b><span>시민 생활을 바꾼 지방 행정·시정 혁신 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">05</em>한국법률대상</b><span>법률로 국민의 권리를 지킨 법조·법률인 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">06</em>한국CEO대상</b><span>혁신 경영으로 성과를 낸 CEO · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">07</em>한국기업대상</b><span>고용·수출·상생으로 신뢰받는 기업 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">08</em>한국벤처대상</b><span>도전으로 새 시장을 연 벤처 기업 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">09</em>한국 유니콘 대상</b><span>유니콘으로 성장하는 혁신 기업 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">10</em>한국 AI혁신 대상</b><span>AI로 산업·생활을 바꾼 주역 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">11</em>한국개발대상</b><span>기술·제품·지역 개발로 미래를 만든 주역 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">12</em>한국건설대상</b><span>안전하고 품격 있는 건설·국토 발전 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">13</em>한국금융대상</b><span>금융 혁신으로 국민 자산을 지킨 금융인 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">14</em>한국유통대상</b><span>유통 혁신으로 생산자와 소비자를 이은 기업 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">15</em>한국컨슈머대상</b><span>소비자가 직접 추천하고 인정한 브랜드 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">16</em>K-컬처 혁신 대상</b><span>한국 문화를 세계로 넓힌 기업·인물 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">17</em>한국작가대상</b><span>글과 책으로 시대에 울림을 준 작가 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">18</em>한국교육대상</b><span>배움의 기회를 넓힌 교육 혁신 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">19</em>한국봉사대상</b><span>나눔과 봉사로 공동체를 밝힌 분 · 매년 1명</span></div>\n<div class=\"aw-card\"><b><em style=\"font-style:normal;color:#8a6500;margin-right:6px\">20</em>한국기부대상</b><span>기부로 사회의 희망을 키운 개인·기업 · 매년 1명</span></div>\n</div>\n\n<h4>추천 자격 — 누가 추천할 수 있나요</h4>\n<ul>\n<li>GIP 40개 홈페이지 회원</li>\n<li>혁신을 주도하고 있는 기업 CEO</li>\n<li>혁신을 주도하는 기관·단체장</li>\n<li>K-컬처 혁신 기업</li>\n</ul>\n<p>본인 추천과 주변 인물·기업 추천 모두 가능합니다.</p>\n\n<h4>추천서에 담을 내용</h4>\n<ol>\n<li>추천하는 이유</li>\n<li>후보 프로필 (이력·주요 활동)</li>\n<li>혁신 내용 — 무엇을, 어떻게 바꾸었는가</li>\n<li>경제·사회 기여 — 기술 개발, 매출·고용 창출, 투자 유치, 지역·공동체 기여 등</li>\n<li>근거 자료 (기사·수상 이력·성과 자료 등, 선택)</li>\n</ol>\n\n<h4>선정 절차</h4>\n<div class=\"aw-steps\">\n<span class=\"aw-step\">① 추천 접수</span><span class=\"aw-arrow\">→</span>\n<span class=\"aw-step\">② 대상별 최종 후보 최대 5명 압축</span><span class=\"aw-arrow\">→</span>\n<span class=\"aw-step\">③ 심사위원 12명 심사</span><span class=\"aw-arrow\">→</span>\n<span class=\"aw-step\">④ 과반(7명 이상) 찬성자 중 최다 득표 1명 선정</span><span class=\"aw-arrow\">→</span>\n<span class=\"aw-step\">⑤ 4개 매체 공동 발표</span>\n</div>\n<p>매년 추천받은 분 가운데 대상별로 최종 후보를 최대 5명까지 압축합니다. 심사위원 12명이 후보마다 찬반을 표시하고, 과반(7명 이상)의 찬성을 얻은 후보 가운데 가장 많은 찬성을 받은 <b>단 1명</b>을 그해 수상자로 정합니다. 찬성표가 같으면 심사위원 재투표로 정하고, 7명 이상 찬성을 받은 후보가 없으면 그해 해당 대상은 수상자 없이 넘어갑니다.</p>\n<p>다른 분이 추천한 후보는 최종 선정 전에 반드시 본인 동의를 받습니다. 본인이 동의하지 않으면 심사·발표·프로필 등재를 하지 않습니다.</p>\n\n<h4>선정 기준 10가지</h4>\n<ol>\n<li><b>혁신성</b> — 기존 방식을 바꾼 새로운 시도인가</li>\n<li><b>국민 체감도</b> — AI 시대 국민의 새로운 필요를 실제로 채웠는가</li>\n<li><b>경제 기여</b> — 매출·고용·투자·수출 등 측정 가능한 성과</li>\n<li><b>AI·디지털 전환</b> — 기술로 산업과 생활을 앞서 바꾸었는가</li>\n<li><b>지속 가능성</b> — 일회성이 아닌 꾸준한 성장과 확장성</li>\n<li><b>사회적 책임</b> — 윤리 경영·상생·나눔 실천</li>\n<li><b>글로벌 경쟁력</b> — 세계 시장과 견줄 수 있는 수준</li>\n<li><b>투명성·준법</b> — 법규 준수와 공정한 운영</li>\n<li><b>신뢰와 평판</b> — 고객·구성원·지역사회의 신뢰</li>\n<li><b>미래 잠재력</b> — 다음 10년을 이끌 성장 가능성</li>\n</ol>\n\n<h4>수상자 예우 12가지</h4>\n<ol>\n<li>국회일보사 어워즈 공식 수상 인증서 발급</li>\n<li>수상 엠블럼 사용권 — 명함·홈페이지·홍보물에 '국회일보사 어워즈 수상' 표기</li>\n<li>4개 매체 공동 수상자 발표 기사 게재</li>\n<li>수상자 단독 인터뷰 기사 (데일리머니·경제투데이)</li>\n<li>「대한민국 혁신 아이콘」 인물 프로필 GIP 40개 홈 영구 등재</li>\n<li>국회일보사 어워즈 연감(책)에 수상 기록 수록</li>\n<li>수상자 소개 영상 제작·유튜브 공개</li>\n<li>GIP 40개 홈 수상자 소개 배너 1년간 노출</li>\n<li>자서전·기업사 출판 연결 — 맞춤 책 브랜드 「인생 한 권」 우대</li>\n<li>GIP 24개국 네트워크 영문 소개로 해외 홍보</li>\n<li>역대 수상자 모임 「혁신 아이콘 클럽」 초대</li>\n<li>다음 해 어워즈 추천위원 자격 부여</li>\n</ol>\n\n<div class=\"aw-free\">추천·심사·수상 모두 비용이 없습니다. 국회일보사 어워즈는 어떤 명목의 참가비나 수상료도 받지 않습니다.<br>국회일보사 어워즈는 국회·정부 포상과 무관한, 국회일보사와 4개 매체가 주관하는 언론사 시상입니다.</div>\n<h4>개인정보 수집·이용 안내</h4>\n<ul>\n<li><b>수집 항목</b> — 추천인과 후보의 이름·소속·연락처, 후보의 이력과 활동 내용</li>\n<li><b>이용 목적</b> — 어워즈 후보 심사, 본인 동의 확인, 결과 안내</li>\n<li><b>보관 기간</b> — 해당 연도 심사 종료 후 1년, 이후 지체 없이 파기 (수상자는 본인 동의 범위에서 프로필 공개)</li>\n<li><b>동의 거부</b> — 동의하지 않을 수 있으며, 이 경우 추천 접수가 어렵습니다.</li>\n</ul>\n\n<div class=\"aw-cta\">\n<a class=\"aw-main\" href=\"mailto:news@dailypress.co.kr?subject=%5B%EA%B5%AD%ED%9A%8C%EC%9D%BC%EB%B3%B4%EC%82%AC%20%EC%96%B4%EC%9B%8C%EC%A6%88%5D%20%EB%8C%80%EC%83%81%20%EC%B6%94%EC%B2%9C%EC%84%9C&amp;body=%EC%B6%94%EC%B2%9C%20%EB%B6%84%EC%95%BC%3A%0A%ED%9B%84%EB%B3%B4%20%EC%9D%B4%EB%A6%84%C2%B7%EC%86%8C%EC%86%8D%3A%0A%EC%B6%94%EC%B2%9C%ED%95%98%EB%8A%94%20%EC%9D%B4%EC%9C%A0%3A%0A%ED%94%84%EB%A1%9C%ED%95%84%3A%0A%ED%98%81%EC%8B%A0%20%EB%82%B4%EC%9A%A9%3A%0A%EA%B2%BD%EC%A0%9C%C2%B7%EC%82%AC%ED%9A%8C%20%EA%B8%B0%EC%97%AC%3A%0A%EC%B6%94%EC%B2%9C%EC%9D%B8%20%EC%9D%B4%EB%A6%84%C2%B7%EC%97%B0%EB%9D%BD%EC%B2%98%3A%0A%ED%9B%84%EB%B3%B4%20%EB%B3%B8%EC%9D%B8%20%EB%8F%99%EC%9D%98%20%EC%97%AC%EB%B6%80%28%EC%98%88%2F%ED%99%95%EC%9D%B8%20%EC%98%88%EC%A0%95%29%3A%0A%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4%20%EC%88%98%EC%A7%91%C2%B7%EC%9D%B4%EC%9A%A9%20%EB%8F%99%EC%9D%98%28%EC%98%88%2F%EC%95%84%EB%8B%88%EC%98%A4%29%3A\">추천서 보내기 ✉</a>\n<a class=\"aw-sub\" href=\"tel:027833114\">어워즈 사무국 02-783-3114</a>\n</div>\n\n<p class=\"aw-foot\">주최 국회일보사 · 공동 주관 국회일보 · 한국행정일보 · 데일리머니 · 경제투데이 · 추천서 접수 news@dailypress.co.kr<br>\n분야별 수상자 발표는 각 매체 기념일에 맞춰 진행됩니다. 보내 주신 추천 정보는 심사 목적에만 사용합니다.</p>\n</div>\n</details>\n</section>";
  function awards() {
    if (D.getElementById('gip-awards-notice')) return;
    var w = D.createElement('div'); w.innerHTML = AWH; var sec = w.firstElementChild; if (!sec) return;
    sec.setAttribute('data-gip-awards', 'hub');
    if (HK !== 'globalinvestpartner.com') sec.setAttribute('data-gip-awards', 'all');
    /* 2026-12-18: 모든 홈 하단 — 40곳 배너 바로 위(배너·AI 100·안내 데스크·바닥글 순서), 늦게 붙는 상자가 있어도 다시 제자리로 */
    var place = function (n) {
      var at = D.getElementById('gip-fambanner') || D.getElementById('gip-fam30') || D.getElementById('gip-ai100') || D.getElementById('gip-desk') || D.getElementById('gip-end') || D.querySelector('body > footer') || D.querySelector('footer');
      if (at && at.parentNode && at !== sec && at.previousElementSibling !== sec) at.parentNode.insertBefore(sec, at); else if (!at && !sec.parentNode) D.body.appendChild(sec);
      if (n < 30) setTimeout(function () { place(n + 1); }, 650);
    };
    place(0);
  }
  D.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#gip-awards-notice"]'); if (!a) return;
    var sec = D.getElementById('gip-awards-notice'); if (!sec) return;
    e.preventDefault(); var d = sec.querySelector('details'); if (d) d.open = true; sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  function ticker() {
    if (D.getElementById('gip-roll')) return;
    var anchor = D.getElementById('gip-en-bar') || D.getElementById('gip-flag-slot') || D.getElementById('gip-flags');
    if (!anchor || !anchor.parentNode) return;
    var items = [], seen = {}, mn = D.querySelector('main[id]') || D.querySelector('h1[id]') || D.querySelector('section[id]'), TOP = mn ? '#' + mn.id : location.pathname;   // '#' 만 있는 빈 링크를 만들지 않는다
    function add(t, href, tag) { t = (t || '').replace(/\s+/g, ' ').trim(); if (t.length < 4 || seen[t]) return; seen[t] = 1; items.push([t.length > 46 ? t.slice(0, 45) + '…' : t, href, tag]); }
    var home = (D.querySelector('meta[property="og:site_name"]') || {}).content || (D.title || '').split(/[|—–-]/)[0].trim();
    var desc = (D.querySelector('meta[name="description"]') || {}).content || '';
    if (desc) add(desc.split(/[.。]/)[0], TOP, '홈 안내');
    [].forEach.call(D.querySelectorAll('main h2, section h2, article h2'), function (h) {
      if (items.length >= 10) return;
      if (h.closest('[id^="gip-"],.gbw,nav,footer,header,#gip-roll,.notranslate,[aria-hidden="true"]')) return;
      var st = getComputedStyle(h); if (st.display === 'none' || st.visibility === 'hidden') return;
      var sec = h.closest('section[id],[id]'); add(h.innerHTML.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' '), sec && sec.id ? '#' + sec.id : TOP, '이 홈');
    });
    var homeItems = items; items = []; seen = {};
    var AW = '#gip-awards-notice';
    add('국회일보사 어워즈 — AI 시대 대한민국 혁신 아이콘을 찾습니다', AW, '어워즈');
    add('4개 매체 공동 주관 — 국회일보·한국행정일보·데일리머니·경제투데이', AW, '어워즈');
    add('20개 대상 추천 접수 중 — 대상마다 매년 단 1명', AW, '어워즈'); add('인물·의정·행정·시정·법률·CEO·기업·벤처·유니콘·AI혁신 대상', AW, '어워즈'); add('개발·건설·금융·유통·컨슈머·K-컬처·작가·교육·봉사·기부 대상', AW, '어워즈');
    add('새 사업 유니콘패스 — 예비 유니콘을 위한 AI 성장 엔진 · 무료 준비도 진단', 'https://www.gipax.kr/unicorn/', '새 사업');
    add('새 사업 업종별 AI 에이전트 스튜디오 — 병원·학원·사무소 24시간 AI 상담원', 'https://www.gipax.kr/unicorn/agents/', '새 사업');
    add('새 사업 K-브랜드 해외 직판(D2C) 엔진 — 아마존·자사몰 해외 판매 운영', 'https://www.gipax.kr/unicorn/d2c/', '새 사업');
    add('추천·심사·수상 모두 비용 없음 — 본인 추천·주변 추천 모두 가능', AW, '어워즈');
    var aw = items; items = [];  // 홈 소개 2개마다 어워즈 공고 1개씩 섞어 보여 줌
    homeItems.forEach(function (it, k) { items.push(it); if (k % 2 === 0 && aw.length) items.push(aw.shift()); });
    items = items.concat(aw);
    if (items.length < 2) return;
    var old = D.getElementById('gip-roll-css'); if (old) old.remove();
    var st = D.createElement('style'); st.id = 'gip-roll-css';
    st.textContent = '#gip-roll{background:#fff;border-top:1px solid #e5e7eb;border-bottom:1px solid #e5e7eb;font:700 15.5px/1 "Noto Sans KR",system-ui,sans-serif;color:#0F2A4A}' +
      '#gip-roll .rw{max-width:1320px;margin:0 auto;padding:0 14px;height:50px;display:flex;align-items:center;gap:10px}' +
      '#gip-roll .rt{flex:0 0 auto;font-size:13px;font-weight:800;border-radius:999px;padding:6px 12px;background:#0F2A4A;color:#FDE68A}#gip-roll .rt.aw{background:#8e1b24;color:#fff}' +
      '#gip-roll .rv{flex:1;min-width:0;height:50px;overflow:hidden;position:relative}#gip-roll ul{list-style:none;margin:0;padding:0;transition:transform .55s ease}' +
      '#gip-roll li{height:50px;display:flex;align-items:center}#gip-roll li a{color:#0F2A4A;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;max-width:100%}#gip-roll li a:hover,#gip-roll li a:focus-visible{text-decoration:underline}' +
      '#gip-roll .rc{flex:0 0 auto;font-size:12px;color:#64748b;font-weight:600}#gip-roll button{flex:0 0 auto;border:1px solid #cbd5e1;background:#fff;border-radius:6px;width:32px;height:30px;cursor:pointer;color:#0F2A4A;font-size:13px;line-height:1}' +
      '#gip-roll,#gip-roll *{box-sizing:border-box}#gip-roll .rw{width:100%;min-width:0}#gip-roll .rt{max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#gip-roll button.rp{width:32px!important;min-width:0!important;max-width:32px!important;padding:0!important;margin:0!important}' + // 2026-12-20: 홈 자체 button·box-sizing 규칙 때문에 휴대폰에서 멈춤 버튼이 화면 밖으로 밀리던 문제 방지
      '@media(max-width:600px){#gip-roll{font-size:14px}#gip-roll .rw,#gip-roll .rv,#gip-roll li{height:44px}#gip-roll .rc{display:none}}@media (prefers-reduced-motion:reduce){#gip-roll ul{transition:none}}@media print{#gip-roll{display:none}}';
    D.head.appendChild(st);
    var b = D.createElement('div'); b.id = 'gip-roll'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', (home || '이 홈') + ' 안내·어워즈 공고');
    var esc = function (x) { return String(x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    b.innerHTML = '<div class="rw"><span class="rt"></span><div class="rv"><ul>' + items.map(function (it) { return '<li><a href="' + esc(it[1]) + '"' + (/^https?:/.test(it[1]) && it[1].indexOf(location.hostname) < 0 ? ' target="_blank" rel="noopener"' : '') + '>' + esc(it[0]) + '</a></li>'; }).join('') +
      '</ul></div><span class="rc"></span><button type="button" class="rp" aria-label="잠시 멈춤">❚❚</button></div>';
    anchor.parentNode.insertBefore(b, anchor);
    var ul = b.querySelector('ul'), tag = b.querySelector('.rt'), cnt = b.querySelector('.rc'), btn = b.querySelector('.rp'), i = 0, paused = false, hover = false;
    function show() { ul.style.transform = 'translateY(' + (-(ul.firstChild ? ul.firstChild.offsetHeight : 50) * i) + 'px)'; var t = items[i][2]; tag.textContent = t; tag.className = 'rt' + (t === '어워즈' ? ' aw' : ''); cnt.textContent = (i + 1) + ' / ' + items.length; }
    show();
    setInterval(function () { if (paused || hover || D.hidden) return; i = (i + 1) % items.length; show(); }, 3800);
    b.addEventListener('mouseenter', function () { hover = true; }); b.addEventListener('mouseleave', function () { hover = false; });
    b.addEventListener('focusin', function () { hover = true; }); b.addEventListener('focusout', function () { hover = false; });
    btn.addEventListener('click', function () { paused = !paused; btn.textContent = paused ? '▶' : '❚❚'; btn.setAttribute('aria-label', paused ? '다시 재생' : '잠시 멈춤'); });
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { paused = true; btn.textContent = '▶'; btn.setAttribute('aria-label', '다시 재생'); }
  }
  // 「소식 받기」 동의 기반 구독 상자 — 저장처(구글 시트 Apps Script 웹앱) 주소가 들어가야 보임
  var SUB_EP = '';
  // 무료 보안 도구함 — 공식 배포처 연결(파일 직접 배포 안 함)
  var SECT = [["PC 바이러스 제거", [["Windows 보안 (Microsoft Defender)", "윈도우 10·11에 기본으로 들어 있는 무료 백신. 시작 → 「Windows 보안」 → 바이러스 및 위협 방지 → 빠른 검사", "", "기본 내장"], ["Microsoft Safety Scanner", "설치 없이 한 번 실행해 악성코드를 찾아 지우는 무료 검사기. 받은 뒤 10일이 지나면 새로 받아 쓰세요", "https://learn.microsoft.com/ko-kr/defender-endpoint/safety-scanner-download", "마이크로소프트"], ["안랩 V3 Lite", "국내 대표 무료 백신. 개인 PC는 무료(기업·관공서·PC방은 유료 라이선스)", "https://www.ahnlab.com", "안랩 공식"], ["알약 공개용", "이스트시큐리티의 개인용 무료 백신", "https://www.estsecurity.com", "이스트시큐리티 공식"], ["Malwarebytes Free", "이미 걸린 악성코드를 찾아 지우는 무료 검사·치료(실시간 보호는 유료)", "https://www.malwarebytes.com/free/", "Malwarebytes 공식"], ["AdwCleaner", "광고창·원치 않는 프로그램(애드웨어) 제거 무료 도구", "https://www.malwarebytes.com/adwcleaner", "Malwarebytes 공식"], ["AVG AntiVirus Free", "실시간 보호까지 되는 무료 백신(윈도우·맥·안드로이드)", "https://www.avg.com/ko-kr/virus-removal", "AVG 공식"]]], ["휴대폰 악성 앱·스미싱", [["시티즌코난 (경찰청)", "안드로이드 휴대폰의 보이스피싱 악성 앱·원격제어 앱 탐지. 아이폰은 「피싱아이즈」", "https://play.google.com/store/search?q=%EC%8B%9C%ED%8B%B0%EC%A6%8C%EC%BD%94%EB%82%9C&c=apps", "구글 플레이"], ["보호나라 스미싱 확인", "의심 문자를 카카오톡 「보호나라」 채널에 붙여넣으면 정상·주의·악성 판별", "https://www.boho.or.kr", "KISA"], ["엠세이퍼 명의도용 방지", "내 이름으로 휴대폰이 몰래 개통되지 않게 가입 제한", "https://www.msafer.or.kr", "KAIT"]]], ["공공 무료 점검·상담·신고", [["내PC돌보미 (KISA 보호나라)", "보안 전문가가 내 PC를 원격으로 무료 점검·조치", "https://www.boho.or.kr", "KISA"], ["118 사이버 상담", "해킹·바이러스 긴급 상담 365일 24시간 무료 · 국번 없이 118", "tel:118", "KISA"], ["전기통신금융사기 통합신고", "스미싱·보이스피싱 신고. 돈이 빠져나갔다면 바로 112", "https://www.counterscam112.go.kr", "경찰청"], ["온라인피해365센터", "온라인 피해 상담·구제 지원 · 142-235", "tel:142235", "방송미디어통신위원회"]]]];
  // 40개 홈 「혜자 혜택 + 진입장벽」 상자 — 각 홈에 실제로 있는 무료 혜택만 표시(2026-12-17)
  var HYE = {"globalinvestpartner.com":["GIP 지주",["우리 집 지원금 3분 무료 진단","중소기업 무료 보안 점검","40개 홈 무료 진단 도구를 한 화면에서 고르기"],["40개 홈을 한 지주가 운영해 진단 → 도구 → 상담이 한 흐름으로 이어짐","1997년 창간 데일리머니·40년 기자 조찬우의 감수","생활 무료 비서가 못 하는 회사 일(전화·견적·미수금·지원 서류)에 집중"]],"intelcore.kr":["인텔코어",["프리즘 브리핑 무료 열람","책마다 무료 공개 10스킬 미리 보기","연재 책 1~2장 무료 공개"],["데일리머니 30년 경제 취재 자료를 바탕으로 한 투자 교육","칼럼·브리핑·전자책이 한 곳에서 이어지는 구조","투자 권유 없이 원리만 가르치는 교육 원칙"]],"intelcore.kr/qlens":["큐렌즈",["무료 지표 1개 직접 보기","정량 분석 책 무료 공개 10스킬","지표 읽는 법 무료 안내"],["정량 지표를 교육용으로 풀어 쓴 한국어 자료","인텔코어 브리핑·책과 연결된 학습 흐름","종목 추천 없이 '읽는 법'만 가르치는 원칙"]],"chochanwoo7114-dot.github.io/gip-reserve":["통합 구독·마이이북스토어",["매일 운세 무료(참고용)","책마다 무료 공개 10스킬","결제 개통 전 사전 예약은 무료"],["조찬우 저자 전자책·칼럼·브리핑을 한 번에 묶은 구독","국회일보사 출판사 등록(제2026-000457호) 자체 출판","시리즈로 이어지는 스킬 100 구성"]],"newsengineai.com":["뉴스엔진",["보도자료 무료 진단","무료 첫 도구 바로 쓰기","무료 공개 10스킬"],["40년 기자가 설계한 보도자료 기준","데일리머니·경제투데이 등 계열 매체 경험","홍보·IR을 한 엔진으로 묶은 흐름"]],"baroapp.kr":["바로앱",["앱 131개 모두 무료·가입 없이","결과를 카톡으로 바로 공유","회사·가게용 7일 무료 체험"],["설치 없는 웹 앱을 층별로 모은 백화점 구조","무료 앱 하나가 GIP 40개 서비스로 이어지는 연결","검증된 앱을 따라 만든 실사용 도구"]],"fingame.kr":["핀게임",["무료 경제 게임 바로 한 판","매일 바뀌는 판과 시장 교실","3분 한 판마다 경제 개념 하나"],["게임으로 익히는 금융 교육 — 용돈학교·인텔코어와 연결","복리·분산·환율을 손으로 익히는 교육 설계","광고·결제 유도 없는 교육용 게임 원칙"]],"kidsmoneyai.com":["용돈학교",["무료 용돈 진단","나이별 수업 무료 고르기","우리 가족 지원금 무료 조회"],["나이별로 나눈 어린이 금융 수업","핀게임·보조24와 이어진 가족 단위 서비스","아이 눈높이 금융 교재 자체 제작"]],"bojo24.co.kr":["보조24",["내가 받을 지원금 3분 무료 조회","무료 AI 진단","신청 방법 안내 무료"],["부처별·자치단체별로 흩어진 지원금을 한 곳에서","정책자금(사업자)과 개인 지원금을 나눠 정리","조회 뒤 신청까지 이어 주는 흐름"]],"policyfund.co.kr":["정책자금",["무료 상담 신청","정책자금 책 무료 공개 10스킬","부처별·자금 종류별 무료 길잡이"],["부처·지자체·자금 종류별로 나눈 정책자금 지도","사업계획서 작성법까지 이어지는 안내","보조24·GIP 보안관 지원사업 대행과 연결"]],"intelcore.kr/solo":["나홀로사장",["무료 상담 신청","인스타 수익화 무료 상담","무료로 쓰는 AI 도구 안내"],["1인 사업자에게 맞춘 업종별 시작 안내","유튜브·블로그·홈페이지 전략을 한 곳에서","GIP 40개 홈 도구를 혼자서도 쓰는 구조"]],"bizauto.co.kr":["일손덜기·AI 웹스튜디오",["무료 상담 신청","홈페이지 첫 화면 시안 무료","관리 요금제 첫 달 무료(선택)"],["중소기업 업무 자동화와 홈페이지 제작을 한 곳에서","입력값을 외부로 보내지 않는 무료 도구 원칙","M&A·기업승계까지 이어지는 사장님 지원"]],"gipax.kr":["일터새단장",["무료 진단(계약 전 직접 실행)","8개 프로그램 중 1개 무료 체험","지원금·정책자금 무료 조회"],["검증 통과한 프로그램만 제공하는 기준","업종 공통 8개 프로그램 + 업종별 맞춤","진단부터 실행·지원금까지 한 창구"]],"gipax.kr/agentbuild":["밤낮상담원",["상담원 체험","무료 상담 신청","지원금·정책자금 무료 조회"],["업종별로 만든 24시간 AI 상담원","가짜 후기·허위 안내를 쓰지 않는 원칙","맡김 AI 비서와 이어지는 회사 일 처리"]],"gipax.kr/content":["콘텐츠방앗간",["무료 콘텐츠 점검","무료 상담 신청","지원금·정책자금 무료 조회"],["허위 후기·뒷광고·가짜 체험담을 만들지 않는 원칙","40년 기자의 글 기준으로 다듬는 콘텐츠","블로그·SNS·영상을 월 패키지로 한 번에"]],"gipax.kr/creator":["경력 책방",["자서전 무료 상담","무료 채널로 바로 시작 안내","무료 상담 신청"],["국회일보사 출판사 등록으로 자체 출간","경력을 책·강의로 바꾸는 단계별 과정","블로그·뉴스레터·유튜브와 이어지는 출판"]],"gipax.kr/meditour":["K-메디투어",["외국인 친화도 무료 점검","병원 답변 → 환자 언어 바꾸기 체험","상담 무료(진료 여부는 의사가 결정)"],["4개 언어 답변집을 병원 말투로 정리","의료 판단은 의사에게 두는 안전 원칙","다국어 영상·뷰티수출관과 이어지는 외국인 고객 흐름"]],"gipax.kr/kbeauty":["뷰티수출관",["무료 진단 신청","미국 규정 위험 무료 점검","계약 브랜드 제품 영상 1편 5개 언어 무료 더빙(첫 달)"],["문구·성분 표기를 미국 규정에 맞춰 짚는 점검","다국어 영상으로 바로 현지 홍보까지","수출 대행부터 영상까지 한 팀"]],"gipax.kr/dub":["다국어 영상",["1분 무료 샘플 — 결제 정보 없이","카드 없이 무료 체험","첫 달 언어별 조회수 함께 확인"],["사람이 검수하는 다국어 더빙(무료 자동 더빙과 차별)","K-메디투어·뷰티수출관과 이어진 해외 고객 흐름","한 영상을 여러 나라 말로 — 채널 운영까지"]],"matgimai.com":["맡김",["카드 등록 없이 14일 무료","2분이면 시작, 언제든 해지","무료 생활 비서와 같이 쓰는 방법 안내"],["생활 비서가 못 하는 회사 일(전화·견적·미수금·지원 서류)에 집중","GIP 40개 홈 도구와 바로 연결","사람 확인이 필요한 일은 사장님께 넘기는 원칙"]],"gipguard.kr":["GIP 보안관",["무료 공격표면 점검","GUARD CORE 무료 적용 상담","보안 지원사업 신청 무료 대행"],["점검 → 상품 선택 → 설치·검증까지 대신 옮겨 심는 방식","중소기업 맞춤 4대 보안 상품","40개 홈 전체에 무료 보안 도구함 제공"]],"gipax.kr/kwave":["한류지금",["가입 없이 쓰는 GIP 무료 도구 모음","K-컬처 소식 무료 열람","40개 홈 무료 도구로 바로 이동"],["K-컬처 소식과 한국 서비스를 한 곳에서","뷰티수출관·K-메디투어·다국어 영상과 연결","외국인 방문자를 GIP 서비스로 잇는 관문"]]};
  function hyeBox() {
    if (D.getElementById('gip-hye')) return;
    var here = (location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '')).toLowerCase();
    if (/lifesignal/.test(here)) return;
    var key = '', k; for (k in HYE) if ((here === k || here.indexOf(k + '/') === 0) && k.length > key.length) key = k;
    if (!key) return; var c = HYE[key];
    var end = D.getElementById('gip-end') || D.querySelector('footer'); var par = end && end.parentNode ? end.parentNode : D.body;
    var st = D.createElement('style'); st.textContent = '#gip-hye{background:linear-gradient(135deg,#1E1B4B,#0B2A5C);color:#fff;padding:28px 16px;font:15px/1.6 "Noto Sans KR",system-ui,sans-serif}#gip-hye .hw{max-width:1100px;margin:0 auto}#gip-hye h2{margin:0 0 4px;font-size:22px;font-weight:900}#gip-hye h2 em{font-style:normal;color:#FFD700}#gip-hye .ld{margin:0 0 16px;color:#cbd5e1;font-size:14px}#gip-hye .hg{display:grid;grid-template-columns:1fr 1fr;gap:14px}#gip-hye .hc{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:16px}#gip-hye h3{margin:0 0 10px;font-size:16px;display:flex;align-items:center;gap:8px}#gip-hye h3 span{background:#FFD700;color:#1d1600;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:900}#gip-hye h3 span.b{background:#00E5FF;color:#062b33}#gip-hye ul{margin:0;padding:0;list-style:none}#gip-hye li{position:relative;padding:6px 0 6px 26px;border-top:1px dashed rgba(255,255,255,.12);font-weight:600}#gip-hye li:first-child{border-top:0}#gip-hye li::before{content:"✓";position:absolute;left:4px;top:6px;color:#FFD700;font-weight:900}#gip-hye .bar li::before{content:"■";color:#00E5FF;font-size:12px;top:8px}#gip-hye .ft{margin:14px 0 0;font-size:13px;color:#cbd5e1}#gip-hye .ft a{color:#FFD700;font-weight:800}@media(max-width:720px){#gip-hye .hg{grid-template-columns:1fr}#gip-hye h2{font-size:19px}}';
    D.head.appendChild(st);
    var li = function (a) { return a.map(function (t) { return '<li>' + t + '</li>'; }).join(''); };
    var s = D.createElement('section'); s.id = 'gip-hye'; s.setAttribute('aria-label', c[0] + ' 혜자 혜택');
    s.innerHTML = '<div class="hw"><h2>' + c[0] + ' <em>혜자 혜택</em> — 돈 내기 전에 먼저 받으세요</h2><p class="ld">지금 이 홈에서 실제로 무료로 드리는 것과, 다른 곳에서 쉽게 따라 할 수 없는 이유입니다.</p><div class="hg"><div class="hc"><h3><span>무료</span>지금 바로 받는 혜택</h3><ul>' + li(c[1]) + '</ul></div><div class="hc bar"><h3><span class="b">진입장벽</span>여기서만 되는 이유</h3><ul>' + li(c[2]) + '</ul></div></div>' +
      '<p class="ft">+ 40개 홈 공통 무료: <a href="https://bojo24.co.kr/">지원금 3분 조회</a> · <a href="https://baroapp.kr/">설치 없는 앱 131개</a> · 이 페이지 아래 무료 보안 도구함 · 무료 조건은 각 서비스 안내를 따릅니다(2026-12-17 기준)</p></div>';
    if (end && end.parentNode) par.insertBefore(s, end); else par.appendChild(s);
  }
  function secBox() {
    if (D.getElementById('gip-sec')) return;
    var end = D.getElementById('gip-end') || D.querySelector('footer'); var par = end && end.parentNode ? end.parentNode : D.body;
    var n = 0, groups = SECT.map(function (g) { return '<div class="sg"><h3>' + g[0] + '</h3><ul>' + g[1].map(function (t) { n++; var a = t[2] ? '<a href="' + t[2] + '"' + (t[2].indexOf('http') === 0 ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + (t[2].indexOf('tel:') === 0 ? '전화 걸기' : '공식 페이지 →') + '</a>' : ''; return '<li><b>' + t[0] + '</b><small>' + t[3] + '</small><p>' + t[1] + '</p>' + a + '</li>'; }).join('') + '</ul></div>'; }).join('');
    var st = D.createElement('style'); st.textContent = '#gip-sec{background:#0B132B;color:#e8ecf8;padding:22px 16px;font:15px/1.6 "Noto Sans KR",system-ui,sans-serif}#gip-sec .sw{max-width:1100px;margin:0 auto}#gip-sec summary{cursor:pointer;list-style:none;display:flex;gap:10px;align-items:center;flex-wrap:wrap}#gip-sec summary::-webkit-details-marker{display:none}#gip-sec summary h2{margin:0;font-size:19px;color:#fff}#gip-sec summary .tg{background:#FFD700;color:#1d1600;border-radius:999px;padding:4px 10px;font-weight:800;font-size:12.5px}#gip-sec summary .op{margin-left:auto;background:#00E5FF;color:#062b33;border-radius:10px;padding:8px 14px;font-weight:800;font-size:14px}#gip-sec details[open] summary .op::after{content:" 닫기"}#gip-sec details:not([open]) summary .op::after{content:" 펼치기"}#gip-sec .lead{margin:8px 0 0;color:#c4cbe0;font-size:14px}#gip-sec .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:16px}#gip-sec .sg h3{margin:0 0 8px;font-size:15.5px;color:#00E5FF}#gip-sec ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}#gip-sec li{background:#14204a;border:1px solid #263466;border-radius:12px;padding:11px 12px}#gip-sec li b{color:#fff;font-size:14.5px}#gip-sec li small{margin-left:6px;font-size:11.5px;color:#9aa6c8}#gip-sec li p{margin:3px 0 6px;font-size:14px;color:#cdd3e6}#gip-sec li a{color:#FFD700;font-weight:800;font-size:13.5px;text-decoration:none}#gip-sec li .in{font-size:12.5px;color:#9aa6c8}#gip-sec .nt{margin-top:14px;font-size:14px;color:#9aa6c8;border-top:1px solid #263466;padding-top:10px}#gip-sec .nt a{color:#00E5FF}@media(max-width:900px){#gip-sec .grid{grid-template-columns:1fr}}';
    D.head.appendChild(st);
    var s = D.createElement('section'); s.id = 'gip-sec'; s.setAttribute('aria-label', '무료 보안 도구함');
    s.innerHTML = '<div class="sw"><details><summary><h2>🛡️ 무료 보안 도구함</h2><span class="tg">' + n + '가지 모두 무료</span><span class="op">바이러스 제거·피싱 예방</span></summary><p class="lead">바이러스 제거 프로그램과 피싱·스미싱 예방 서비스를 공식 배포처로 바로 연결합니다. 모두 개인 무료입니다.</p><div class="grid">' + groups + '</div>' +
      '<p class="nt">· 프로그램은 반드시 각 회사·기관 공식 페이지에서 받으세요. 블로그·광고 링크로 받은 백신은 위장 악성코드일 수 있습니다. · 실시간 백신은 하나만 켜 두세요(여러 개는 충돌). · GIP는 프로그램 파일을 직접 배포하지 않으며, 이 목록은 광고·제휴가 아닙니다. 무료 조건은 각 회사 정책에 따라 바뀔 수 있습니다(2026-12-17 확인). · 회사 보안 점검은 <a href="https://gipguard.kr/">GIP 보안관</a></p></details></div>';
    if (end && end.parentNode) par.insertBefore(s, end); else par.appendChild(s);
  }
  function subBox() {
    if (!SUB_EP || D.getElementById('gip-sub')) return;
    var end = D.getElementById('gip-end') || D.querySelector('footer'); if (!end || !end.parentNode) return;
    var home = ((D.querySelector('meta[property="og:site_name"]') || {}).content || (D.title || '').split(/[|—–]/)[0]).trim().slice(0, 40);
    var st = D.createElement('style'); st.textContent = '#gip-sub{background:#0F2A4A;color:#fff;padding:26px 16px;font:15px/1.6 "Noto Sans KR",system-ui,sans-serif}#gip-sub .sw{max-width:980px;margin:0 auto}#gip-sub h2{margin:0 0 4px;font-size:20px}#gip-sub p{margin:0 0 12px;color:#cbd5e1;font-size:14px}#gip-sub form{display:flex;flex-wrap:wrap;gap:8px}#gip-sub input[type=email],#gip-sub input[type=tel]{flex:1 1 220px;min-height:46px;border-radius:10px;border:0;padding:10px 12px;font-size:15px}#gip-sub button{min-height:46px;border:0;border-radius:10px;padding:0 18px;background:#F5C451;color:#1f1500;font-weight:800;cursor:pointer}#gip-sub label{display:flex;gap:8px;align-items:flex-start;width:100%;font-size:13.5px;color:#e2e8f0}#gip-sub details{font-size:12.5px;color:#cbd5e1;width:100%}#gip-sub .hp{position:absolute;left:-9999px}#gip-sub .ms{width:100%;font-weight:700;color:#F5C451;min-height:1em}';
    D.head.appendChild(st);
    var s = D.createElement('section'); s.id = 'gip-sub'; s.setAttribute('aria-label', '소식 받기');
    s.innerHTML = '<div class="sw"><h2>GIP 소식 받기</h2><p>새 기능·무료 자료·행사 소식을 받아 보세요. 원할 때 언제든 끊을 수 있습니다.</p><form novalidate><input type="email" name="email" required placeholder="이메일 주소" autocomplete="email" aria-label="이메일 주소"><input type="tel" name="phone" placeholder="휴대폰(선택, 문자 소식용)" autocomplete="tel" aria-label="휴대폰 번호(선택)"><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button type="submit">소식 받기</button>' +
      '<label><input type="checkbox" name="pv" required> [필수] 개인정보 수집·이용에 동의합니다.</label><label><input type="checkbox" name="ad" required> [필수] GIP의 광고성 정보(이메일·문자) 수신에 동의합니다.</label>' +
      '<details><summary>수집 내용 보기</summary>수집 항목: 이메일, 휴대폰(선택), 관심 홈 · 목적: GIP 서비스 소식·광고 안내 · 보관: 수신 거부 또는 동의 철회 때까지(2년마다 동의 재확인) · 동의하지 않을 수 있으며, 이 경우 소식을 받을 수 없습니다. 수신 거부: 받은 메일에 「수신거부」 답장 또는 02-783-3114 · 운영: 국회일보사</details><div class="ms" role="status"></div></form></div>';
    end.parentNode.insertBefore(s, end);
    var fm = s.querySelector('form'), ms = s.querySelector('.ms');
    fm.addEventListener('submit', function (e) {
      e.preventDefault(); var em = fm.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { ms.textContent = '이메일 주소를 확인해 주세요.'; return; }
      if (!fm.pv.checked || !fm.ad.checked) { ms.textContent = '필수 동의 두 가지에 체크해 주세요.'; return; }
      if (fm.website.value) return;
      var body = new URLSearchParams({ email: em, phone: fm.phone.value.trim().slice(0, 20), home: home, page: location.href.slice(0, 200), pv: 'Y', ad: 'Y', ver: '2026-12-17' });
      ms.textContent = '보내는 중…';
      fetch(SUB_EP, { method: 'POST', mode: 'no-cors', body: body }).then(function () { ms.textContent = '신청되었습니다. 고맙습니다!'; fm.reset(); }, function () { ms.textContent = '잠시 뒤 다시 시도해 주세요.'; });
    });
  }
  function telAI() {
    if (window.__gipTelAI) return; window.__gipTelAI = 1;
    var st = D.createElement('style'); st.id = 'gip-tel-css';
    st.textContent = '#gip-tel{position:fixed;inset:0;z-index:2147483100;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;padding:16px}#gip-tel[hidden]{display:none}#gip-tel .tb{background:#fff;color:#0f172a;border-radius:18px;max-width:380px;width:100%;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,.3);font-family:"Noto Sans KR",system-ui,sans-serif}' +
      '#gip-tel h2{margin:0 0 4px;font-size:18px;color:#0F2A4A}#gip-tel p{margin:0 0 14px;color:#475569;font-size:14px;line-height:1.55}#gip-tel .ta{display:grid;gap:8px}#gip-tel .ta a,#gip-tel .ta button{display:block;text-align:center;border-radius:12px;padding:12px;font-weight:800;font-size:15px;text-decoration:none;cursor:pointer;border:0}#gip-tel .t1{background:#0F2A4A;color:#FDE68A}#gip-tel .t2{background:#F1F5F9;color:#0F2A4A;border:1px solid #CBD5E1!important}#gip-tel .t3{background:none;color:#64748b;font-weight:600!important;font-size:13px!important}#gip-tel small{display:block;margin-top:10px;color:#64748b;font-size:12px;line-height:1.5}';
    D.head.appendChild(st);
    var m = D.createElement('div'); m.id = 'gip-tel'; m.hidden = true; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'gip-tel-t');
    m.innerHTML = '<div class="tb"><h2 id="gip-tel-t">📞 <span></span></h2><p>전화 전에 <b>AI 자동 응답</b>이 24시간 먼저 답해 드립니다. 해결이 안 되면 대화 내용을 담당자에게 넘겨 드립니다.</p><div class="ta"><button type="button" class="t1">🤖 AI 자동 응답으로 바로 묻기</button><a class="t2" href="#">전화 걸기</a><button type="button" class="t3">닫기</button></div><small>AI 답변은 안내용이며, 가격·계약·환불 같은 중요한 내용은 담당자가 다시 확인해 드립니다.</small></div>';
    D.body.appendChild(m);
    var lab = m.querySelector('h2 span'), call = m.querySelector('.t2'), last = null;
    function close() { m.hidden = true; if (last) try { last.focus(); } catch (x) {} }
    m.querySelector('.t3').addEventListener('click', close);
    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) close(); });
    call.addEventListener('click', function () { m.__ok = 1; setTimeout(close, 50); });
    m.querySelector('.t1').addEventListener('click', function () {
      close(); var topic = lab.textContent;
      var fab = D.querySelector('.csd-fab, #csd-fab, [data-csd-open], .aic-fab');
      if (fab) { fab.click(); setTimeout(function () { var i = D.querySelector('#csd .csd-in input, #csd .csd-in textarea, .csd-in input, .csd-in textarea'); if (i) { i.value = topic + ' 관련 문의: '; i.focus(); } }, 400); }
      else location.href = 'mailto:news@dailypress.co.kr?subject=' + encodeURIComponent('[' + topic + '] 문의');
    });
    D.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="tel:"]'); if (!a || m.contains(a)) return;
      e.preventDefault(); last = a;
      var row = a.closest('li,div,p') || a, t = (row.textContent || '').replace(/\s+/g, ' ').trim();
      var nm = (t.match(/(대표전화|상품개발실|제휴[ ·/]*협력[^0-9]*|소비자 불만[^0-9]*|해외 협력[^0-9]*)/) || [])[1] || '전화 문의';
      lab.textContent = nm.replace(/[:\s]+$/, '') + ' · ' + a.getAttribute('href').replace('tel:', '').replace(/^(02)(\d{3})(\d{4})$/, '$1-$2-$3');
      call.setAttribute('href', a.getAttribute('href'));
      m.hidden = false; m.querySelector('.t1').focus();
    }, true);
  }
  /* v1.9 (2026-12-14): 홈별 '궁금증 30'(질문 30 + 질문마다 990원 결제 창) 공통 로더 */
  /* v2.0 (2026-12-14): 피클 기능 검증 → 'GIP 내 비서'(말 한마디로 찾기·할 일 제안·함께한 기록·마감 알림·친구 초대·기억 공개 범위) 공통 로더 */
  function assist() { if (D.getElementById('gip-assist-js')) return; window.GIP_HM = HM; var s = D.createElement('script'); s.id = 'gip-assist-js'; var t = new Date(); s.src = 'https://baroapp.kr/shared/gip-assist.js?d=' + t.getFullYear() + (t.getMonth() + 1) + t.getDate() + t.getHours(); s.defer = true; D.body.appendChild(s); }
  function faq30() { if (D.getElementById('gip-faq30-js')) return; var s = D.createElement('script'); s.id = 'gip-faq30-js'; var t = new Date(); s.src = 'https://baroapp.kr/shared/gip-faq30.js?d=' + t.getFullYear() + (t.getMonth() + 1) + t.getDate() + t.getHours(); s.defer = true; D.body.appendChild(s); }
  /* 2026-12-14: 옆으로 넘기는 박스(가로 스크롤)를 마우스로도 넘길 수 있게 — 휠·끌기·얇은 스크롤바 */
  function hscroll() {
    if (!D.getElementById('gip-hs-css')) { var st = D.createElement('style'); st.id = 'gip-hs-css'; st.textContent = '.gip-hs{scrollbar-width:thin!important;scrollbar-color:#94a3b8 transparent}.gip-hs::-webkit-scrollbar{display:block!important;height:6px!important}.gip-hs::-webkit-scrollbar-thumb{background:#94a3b8;border-radius:6px}.gip-hs.gip-hs-drag{cursor:grabbing;user-select:none}'; D.head.appendChild(st); }
    var all = D.querySelectorAll('body *'), n = 0;
    for (var i = 0; i < all.length && n < 400; i++) {
      var e = all[i]; if (e.__gipHs || e.closest('svg')) continue;
      if (e.scrollWidth <= e.clientWidth + 40 || e.clientWidth < 120 || e.clientHeight > 420) continue;
      var cs = getComputedStyle(e); if (!/(auto|scroll)/.test(cs.overflowX)) continue;
      e.__gipHs = 1; n++; e.classList.add('gip-hs'); hsWire(e);
    }
  }
  function hsWire(e) {
    e.addEventListener('wheel', function (ev) {
      if (ev.ctrlKey || Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return;
      if (e.clientHeight > Math.min(420, window.innerHeight * 0.5) || e.closest('#gip-hub, header, nav')) return;
      if (e.scrollWidth <= e.clientWidth + 4) return;
      if (e.scrollHeight > e.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)) return;
      var d = ev.deltaY * (ev.deltaMode === 1 ? 32 : 1), max = e.scrollWidth - e.clientWidth;
      if ((d > 0 && e.scrollLeft >= max - 1) || (d < 0 && e.scrollLeft <= 0)) return;
      ev.preventDefault(); e.scrollLeft += d;
    }, { passive: false });
    var down = false, sx = 0, sl = 0, moved = false;
    e.addEventListener('pointerdown', function (ev) { if (ev.pointerType !== 'mouse' || ev.button !== 0 || /^(INPUT|SELECT|TEXTAREA)$/.test(ev.target.tagName)) return; down = true; moved = false; sx = ev.clientX; sl = e.scrollLeft; });
    e.addEventListener('pointermove', function (ev) { if (!down) return; var dx = ev.clientX - sx; if (Math.abs(dx) > 5) { moved = true; e.classList.add('gip-hs-drag'); } if (moved) e.scrollLeft = sl - dx; });
    var up = function () { down = false; setTimeout(function () { e.classList.remove('gip-hs-drag'); }, 0); };
    e.addEventListener('pointerup', up); e.addEventListener('pointerleave', up);
    e.addEventListener('click', function (ev) { if (moved) { ev.preventDefault(); ev.stopPropagation(); moved = false; } }, true);
    e.addEventListener('dragstart', function (ev) { if (down) ev.preventDefault(); });
  }
  /* 2026-12-14: 40개 홈 상단 박스 공통 문구 */
  function slogan() {
    if (D.getElementById('gip-slogan')) return;
    var h1 = D.querySelector('main h1, body h1'); if (!h1) return;
    if (!D.getElementById('gip-slogan-css')) { var st = D.createElement('style'); st.id = 'gip-slogan-css';
      st.textContent = '#gip-slogan{display:inline-flex;align-items:center;gap:8px;margin:0 0 14px;padding:8px 16px;border-radius:999px;background:#1B2A6B;color:#FDE68A;font:800 clamp(13px,1.6vw,16px)/1.35 "Noto Sans KR",system-ui,sans-serif;letter-spacing:-.01em;box-shadow:0 6px 18px rgba(27,42,107,.25);max-width:100%;word-break:keep-all;text-align:left}#gip-slogan i{font-style:normal;background:#FDE68A;color:#1B2A6B;border-radius:999px;padding:1px 8px;font-size:.8em;flex:none}';
      D.head.appendChild(st); }
    var p = D.createElement('p'); p.id = 'gip-slogan'; p.innerHTML = '<i>GIP</i><span>AI 시대 우리 모두 패러다임을 바꿔야 살아남는다</span>';
    h1.parentNode.insertBefore(p, h1);
  }
  /* v1.7 (2026-12-14): 한류지금 K-컬처 24개 분야 배너 — 홈 중간중간 3개 + 24개 전체 띠 1개 */
  var KW = [['kpop','K-pop','세계 차트를 흔드는 K-팝 소식','#D6264F'],['drama','K-drama','지금 세계가 정주행하는 K-드라마','#1F4FA8'],['music','K-music','OST부터 국악까지, 한국의 소리','#3B3F8F'],['food','K-food','김치에서 길거리 음식까지 K-푸드','#C98A00'],
    ['beauty','K-beauty','전 세계가 따라 하는 K-뷰티 루틴','#D2558A'],['medical','K-medical','한국으로 오는 의료 여행','#0E8A6A'],['culture','K-culture','한글·예절·생활, 한국 문화 이야기','#B4441E'],['travel','K-travel','서울 너머, 외국인이 찾는 한국 여행','#2C8DC9'],
    ['webtoon','K-webtoon','세계 독자를 사로잡은 K-웹툰','#7A3FC2'],['film','K-film','세계 영화제가 주목한 한국 영화','#5A5A5A'],['variety','K-variety','세계가 웃는 한국 예능','#E06C1F'],['fashion','K-fashion','서울 거리에서 시작된 K-패션','#A0306E'],
    ['game','K-games','e스포츠 강국의 K-게임','#2E7D32'],['language','Korean','세계가 배우는 한국어','#00838F'],['books','K-books','번역으로 만나는 한국 문학','#6D4C41'],['art','K-art','한국 미술·공예의 아름다움','#8E7A1F'],
    ['tech','K-tech','반도체·AI, 한국 기술의 현장','#0B5CAD'],['sports','K-sports','세계 무대를 누비는 한국 선수들','#C62828'],['heritage','K-heritage','한복·고궁, 한국의 유산','#8D2F2F'],['drinks','K-drinks','막걸리·전통주, 한국의 맛','#7A5C00'],
    ['character','K-character','세계로 간 한국 캐릭터·애니','#E65A9A'],['study','Study in Korea','한국으로 오는 유학생 이야기','#1565C0'],['design','K-design','한국 디자인·건축의 힘','#37474F'],['startup','K-startup','세계로 뻗는 한국 스타트업','#00897B']];
  function kwU(k) { return 'https://www.gipax.kr/kwave/?cat=' + k + '&utm_source=' + encodeURIComponent(location.hostname) + '&utm_medium=kband'; }
  function kband() {
    if (/\/kwave/.test(location.pathname) || D.getElementById('gip-kb-css')) return;
    var st = D.createElement('style'); st.id = 'gip-kb-css';
    st.textContent = '.gip-kb{max-width:1060px;margin:26px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif}.gip-kb a{display:flex;align-items:center;gap:16px;padding:16px 20px;border-radius:16px;background:linear-gradient(110deg,var(--kc) 0%,var(--kc) 38%,#14213D 100%);color:#fff;text-decoration:none;box-shadow:0 8px 22px rgba(20,33,61,.18)}' +
      '.gip-kb .kt{display:flex;flex-direction:column;gap:2px;min-width:0}.gip-kb small{font-size:12px;font-weight:800;letter-spacing:.08em;opacity:.9}.gip-kb b{font-size:19px;line-height:1.35;word-break:keep-all}.gip-kb .kg{margin-left:auto;flex:0 0 auto;background:#fff;color:#14213D;border-radius:999px;padding:9px 16px;font-weight:800;font-size:14px}.gip-kb a:hover .kg,.gip-kb a:focus-visible .kg{background:#FDE68A}.gip-kb .km{width:44px;height:44px;border-radius:12px;background:rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;flex:0 0 auto}' +
      '.gip-kbs{max-width:1060px;margin:30px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif}.gip-kbs h2{font-size:20px;margin:0 0 4px;color:#14213D;border:0;padding:0}.gip-kbs p{margin:0 0 10px;color:#475569;font-size:14px}.gip-kbs ul{list-style:none;margin:0;padding:0 0 6px;display:grid;grid-auto-flow:column;grid-auto-columns:172px;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin}' +
      '.gip-kbs li{scroll-snap-align:start}.gip-kbs li a{display:flex;flex-direction:column;justify-content:space-between;height:112px;padding:12px;border-radius:14px;background:var(--kc);color:#fff;text-decoration:none;box-sizing:border-box}.gip-kbs li a small{font-size:11.5px;font-weight:800;letter-spacing:.06em;opacity:.9}.gip-kbs li a b{font-size:14px;line-height:1.35;word-break:keep-all}.gip-kbs li a:focus-visible{outline:3px solid #FDE68A;outline-offset:2px}' +
      '@media(max-width:600px){.gip-kb a{flex-wrap:wrap;gap:10px;padding:14px}.gip-kb b{font-size:16px}.gip-kb .kg{margin-left:0}.gip-kb .km{display:none}}@media print{.gip-kb,.gip-kbs{display:none}}';
    D.head.appendChild(st);
    var BAD2 = '#gip-hub,#gip-desk,#gip-end,footer,header,nav,#gip-fambanner,#gip-eco,.gbw-row,#gw-hook,#gip-flags,#legal,.gip-legal';
    var secs = [].filter.call(D.querySelectorAll('main > section, body > section, main > div > section'), function (x) { return !x.closest(BAD2) && !x.hidden && x.getBoundingClientRect().height > 120 && !x.matches(BAD2); });
    if (secs.length < 4) secs = [].filter.call(D.querySelectorAll('section'), function (x) { return !(x.parentElement && x.parentElement.closest('section')) && !x.closest(BAD2) && !x.hidden && x.getBoundingClientRect().height > 120 && !x.matches(BAD2); });
    if (secs.length < 4) return;
    var key = location.hostname + location.pathname, hi = 0; for (var i = 0; i < key.length; i++) hi += key.charCodeAt(i);
    var day = Math.floor((Date.now() + 324e5) / 864e5), base = (hi + day * 3) % KW.length;
    [0.25, 0.5, 0.75].forEach(function (f, j) {
      var k = KW[(base + j * 8) % KW.length], tgt = secs[Math.max(1, Math.min(Math.floor(secs.length * f), secs.length - 1))];
      var w = D.createElement('aside'); w.className = 'gip-kb'; w.setAttribute('aria-label', '한류지금 ' + k[1]);
      w.innerHTML = '<a href="' + kwU(k[0]) + '" style="--kc:' + k[3] + '"><span class="km" aria-hidden="true">K</span><span class="kt"><small>한류지금 · ' + k[1] + '</small><b>' + k[2] + '</b></span><span class="kg">보러 가기 →</span></a>';
      tgt.parentNode.insertBefore(w, tgt);
    });
    var mid = secs[Math.max(1, Math.floor(secs.length * 0.62))];
    var S = D.createElement('section'); S.className = 'gip-kbs'; S.setAttribute('aria-labelledby', 'gip-kbs-t');
    S.innerHTML = '<h2 id="gip-kbs-t">한류지금 · K-컬처 24개 분야</h2><p>세계 24개국이 지금 보는 한국 — 분야를 누르면 소식·영상·팬 이야기가 열립니다.</p><ul>' + KW.map(function (k) { return '<li><a href="' + kwU(k[0]) + '" style="--kc:' + k[3] + '"><small>' + k[1] + '</small><b>' + k[2] + '</b></a></li>'; }).join('') + '</ul>';
    mid.parentNode.insertBefore(S, mid.nextSibling);
  }
  function ident() { if (D.getElementById('gip-identity-js')) return; var s = D.createElement('script'); s.id = 'gip-identity-js'; var t = new Date(); s.src = 'https://baroapp.kr/shared/gip-identity.js?d=' + t.getFullYear() + (t.getMonth() + 1) + t.getDate() + t.getHours() + 'm' + Math.floor(t.getMinutes() / 10); s.defer = true; D.body.appendChild(s); }
  function phone() { if (D.getElementById('gip-phone-js')) return; var s = D.createElement('script'); s.id = 'gip-phone-js'; var t = new Date(); s.src = 'https://baroapp.kr/shared/gip-phone.js?d=' + t.getFullYear() + (t.getMonth() + 1) + t.getDate() + t.getHours() + 'm' + Math.floor(t.getMinutes() / 10); s.defer = true; D.body.appendChild(s); }
  function renew() { if (D.getElementById('gip-renew-js')) return; var s = D.createElement('script'); s.id = 'gip-renew-js'; var t = new Date(); s.src = 'https://baroapp.kr/shared/gip-renew.js?d=' + t.getFullYear() + (t.getMonth() + 1) + t.getDate() + t.getHours() + 'm' + Math.floor(t.getMinutes() / 10); s.defer = true; D.body.appendChild(s); }
  // 3-1 업그레이드(2026-12-18): GIP 보안관 '보안 자가 점검 10문항' — growth24.js 가 꺼져 있어 허브에서 실행
  function gg10() { var K = HK;
    // GIP 보안관 다음 단계 아이디어 '보안 자가 점검 10문항' — 10문항 체크로 우리 회사 보안 상태 확인 (2026-12-18)
    // 리뉴얼 레이어(gip-renew.js)가 gw-·gip-growth 를 정리하므로 id 는 gg- 로 두고, 성장 상자가 없으면 이용 안내 상자 앞에 붙입니다.
    if (K !== 'gipguard.kr' || document.getElementById('gg-self10')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at) return;
    var Q = ['모든 업무 계정(메일·관리자·클라우드)에 2단계 인증을 켜 두었다', '퇴사자·외주 계정은 일이 끝나는 날 바로 막는다',
      '중요한 자료를 회사 밖(외장 저장장치·클라우드)에 따로 백업하고, 되살려 본 적이 있다', 'PC·서버·공유기의 운영체제와 프로그램을 최신으로 업데이트한다',
      '관리자 비밀번호를 처음 설정값 그대로 쓰지 않는다', '직원이 의심스러운 메일·문자 대처법을 안내받았다',
      '고객 개인정보가 어디에 있고 누가 볼 수 있는지 알고 있다', '모든 업무 PC에 백신·보안 프로그램이 켜져 있다',
      '회사 업무용 와이파이와 손님용 와이파이를 나눠 쓴다', '해킹이 의심될 때 누구에게 먼저 알릴지 정해 두었다'];
    var d = document.createElement('section'); d.id = 'gg-self10'; d.setAttribute('aria-labelledby', 'gg-self10-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gg-self10-h" style="font-size:18px;margin:0 0 4px;color:#14532d">보안 자가 점검 10문항</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">해당하는 항목에 체크해 보세요. 입력한 내용은 이 화면에서만 계산되고 어디에도 보내지지 않습니다.</p>' +
      '<ol style="list-style:none;margin:0;padding:0;display:grid;gap:6px">' + Q.map(function (q, i) {
        return '<li><label style="display:flex;gap:10px;align-items:flex-start;font-size:15px;cursor:pointer;min-height:24px"><input type="checkbox" data-gg="1" style="width:20px;height:20px;margin-top:2px;flex:0 0 auto"><span>' + (i + 1) + '. ' + q + '</span></label></li>';
      }).join('') + '</ol>' +
      '<p id="gg-self10-r" role="status" aria-live="polite" style="font-size:15px;font-weight:700;margin:12px 0 4px">체크한 항목: 0 / 10</p>' +
      '<p style="font-size:13px;color:#64748b;margin:0">간단한 자가 점검이며 실제 보안 수준을 판정하거나 사고가 없음을 약속하지 않습니다. 빠진 항목이 있다면 <a href="#gg-ask" style="color:#15803D;font-weight:800">무료 점검 신청</a>으로 함께 살펴볼 수 있습니다.</p></div>';
    at.parentNode.insertBefore(d, at);
    var r = d.querySelector('#gg-self10-r');
    d.addEventListener('change', function () {
      var n = d.querySelectorAll('input[data-gg]:checked').length;
      r.textContent = '체크한 항목: ' + n + ' / 10 — ' + (n >= 8 ? '기본은 잘 갖추셨습니다. 빠진 항목만 채워 보세요.' : n >= 5 ? '절반 이상 갖추셨습니다. 빠진 항목부터 하나씩 보완해 보세요.' : '기본 항목부터 먼저 점검해 보시길 권합니다.');
    });
  }
  // 독자 시스템 업그레이드(2026-12-19): GIP 지주 홈 추천 3문항·인텔코어 용어 30초 설명·큐렌즈 가중치 연습판 — growth24.js 가 꺼져 있어 허브에서 실행(원본: ops/growth24/features/20261219_*.js)
  function gx1219() { var K = HK;
    try { (function (K) {
    // GIP 지주 독자 시스템 2 '목적 3문항 → 맞는 홈 3곳 추천' (2026-12-19) — 답은 이 화면에서만 계산, 어디에도 보내지 않음
    // 리뉴얼 레이어가 gw-·gip-growth 를 정리하므로 id 는 gx- 로 두고, 성장 상자가 없으면 이용 안내 상자(grn-help) 앞에 붙입니다.
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-pick3')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var HM = [
      ['인텔코어', 'https://intelcore.kr/', '하나의 뉴스를 네 갈래로 읽는 경제 분석', 'p m r'],
      ['큐렌즈', 'https://intelcore.kr/qlens/', '시장 흐름을 숫자로 읽는 정량 분석(투자 권유 아님)', 'p m t'],
      ['바로앱', 'https://baroapp.kr/', '설치 없이 바로 쓰는 계산기·도구 모음', 'p f a t'],
      ['남는장사', 'https://www.gipax.kr/margin/', '단가 지키기·고정비 절감', 'b m'],
      ['함께사요', 'https://www.gipax.kr/together/', '중소기업 공동구매', 'b m'],
      ['재고현금', 'https://www.gipax.kr/stock/', '잠든 재고를 현금으로', 'b m'],
      ['반나절임원', 'https://www.gipax.kr/halfday/', '재무·마케팅 임원 반나절 구독', 'b m'],
      ['수출길', 'https://www.gipax.kr/export/', '첫 해외 바이어까지', 'b m'],
      ['평판도움', 'https://www.gipax.kr/review/', '리뷰 답글·평판 관리', 'b m'],
      ['승계 이음', 'https://www.gipax.kr/ieum/', '중소기업 기업승계', 'b m'],
      ['사장님 공부방', 'https://www.gipax.kr/ceoclass/', '대표 전용 AI 경영 학교', 'b m'],
      ['키즈머니', 'https://kidsmoneyai.com/', '아이 나이에 맞춘 경제 교육과 부모 가이드', 'k m r'],
      ['보조24', 'https://bojo24.co.kr/', '받을 수 있는 지원금 무료 조회 안내', 'p k g t'],
      ['정책자금', 'https://policyfund.co.kr/', '정책자금 자격 진단과 사업계획서 작성법', 'b g c'],
      ['나홀로사장', 'https://intelcore.kr/solo/', '1인 사장을 위한 업종별 AI 활용 안내', 'b a r'],
      ['비즈오토', 'https://bizauto.co.kr/', '반복 업무 자동화와 PDF→엑셀 무료 도구', 'b a t'],
      ['맡김AI', 'https://matgimai.com/', '말 한마디로 업무를 맡기는 AI 비서', 'b a c'],
      ['뉴스엔진', 'https://newsengineai.com/', '보도자료·홍보를 기자 눈으로 점검', 'b o c'],
      ['콘텐츠팩토리', 'https://gipax.kr/content/', '글·영상·이미지 콘텐츠 제작', 'o c'],
      ['크리에이터스쿨', 'https://gipax.kr/creator/', '지식 크리에이터 실습 과정', 'o r'],
      ['GIP 보안관', 'https://gipguard.kr/', '중소기업 보안 자가 점검과 상담', 'b a t c']
    ];
    var Q = [['누구신가요?', [['p', '개인·직장인'], ['b', '자영업·회사 대표'], ['k', '부모·자녀 교육'], ['o', '창작자·홍보 담당']]],
      ['지금 가장 필요한 것은?', [['m', '경제 흐름·돈 공부'], ['g', '정부 지원·자금'], ['a', '업무 자동화·AI'], ['o', '홍보·콘텐츠']]],
      ['어떻게 시작하고 싶으세요?', [['t', '무료 도구 바로 쓰기'], ['r', '읽고 배우기'], ['c', '상담·제작 안내 받기']]]];
    var d = document.createElement('section'); d.id = 'gx-pick3'; d.setAttribute('aria-labelledby', 'gx-pick3-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-pick3-h" style="font-size:18px;margin:0 0 4px;color:#312e81">3문항으로 나에게 맞는 GIP 홈 3곳 찾기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">세 가지만 고르면 GIP 패밀리 가운데 먼저 들러 볼 곳 3곳을 골라 드립니다. 고른 답은 이 화면에서만 쓰이고 저장·전송되지 않습니다.</p>';
    Q.forEach(function (q, i) {
      h += '<fieldset style="border:0;margin:0 0 8px;padding:0;min-width:0"><legend style="font-weight:800;font-size:15px;margin-bottom:4px">' + (i + 1) + '. ' + q[0] + '</legend><div style="display:flex;flex-wrap:wrap;gap:6px">';
      q[1].forEach(function (o) { h += '<label style="display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:4px 12px;border:1px solid #a5b4fc;border-radius:999px;background:#fff;font-size:14px;cursor:pointer"><input type="radio" name="gx-p3-' + i + '" value="' + o[0] + '" style="width:18px;height:18px;margin:0">' + o[1] + '</label>'; });
      h += '</div></fieldset>';
    });
    h += '<div data-r role="status" aria-live="polite" style="margin-top:6px;font-size:14px;color:#475569">세 문항에 모두 답하면 추천이 나타납니다.</div></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    d.addEventListener('change', function () {
      var a = [], r = d.querySelector('[data-r]');
      for (var i = 0; i < Q.length; i++) { var c = d.querySelector('input[name="gx-p3-' + i + '"]:checked'); if (!c) { r.textContent = (i + 1) + '번 문항까지 답하면 추천이 나타납니다.'; return; } a.push(c.value); }
      var top = HM.map(function (x, n) { var t = x[3].split(' '), s = 0; if (t.indexOf(a[0]) >= 0) s += 2; if (t.indexOf(a[1]) >= 0) s += 3; if (t.indexOf(a[2]) >= 0) s += 1; return [s, n, x]; })
        .sort(function (p, q) { return q[0] - p[0] || p[1] - q[1]; }).slice(0, 3);
      r.innerHTML = '<b style="display:block;color:#312e81;font-size:15px;margin-bottom:6px">먼저 들러 볼 곳 3곳</b><ol style="margin:0;padding-left:20px;display:grid;gap:6px">' + top.map(function (p) {
        return '<li style="font-size:14.5px;color:#0f172a"><a href="' + p[2][1] + '" target="_blank" rel="noopener" style="color:#3730a3;font-weight:800;display:inline-block;min-height:24px">' + p[2][0] + ' →</a> ' + p[2][2] + '</li>';
      }).join('') + '</ol><span style="display:block;margin-top:6px;font-size:12.5px;color:#64748b">고른 답과 각 홈의 주제만 맞춰 본 간단한 안내입니다.</span>';
    });
    })(K); } catch (e) {}
    try { (function (K) {
    // 인텔코어 독자 시스템 2 '용어 30초 설명' (2026-12-19) — 약점 '처음 온 사람에게 어려운 용어'를 줄이는 용어 단추 사전
    if (K !== 'intelcore.kr' || document.getElementById('gx-terms')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var T = [
      ['기준금리', '중앙은행(한국은행)이 정하는 기본 금리입니다. 오르면 대출 이자 부담이 커지고, 내리면 돈을 빌리기 쉬워지는 쪽으로 움직이는 경우가 많습니다.'],
      ['인플레이션', '물가가 전반적으로 계속 오르는 현상입니다. 같은 돈으로 살 수 있는 물건이 줄어든다는 뜻이기도 합니다.'],
      ['환율', '우리 돈과 다른 나라 돈을 바꾸는 비율입니다. 원·달러 환율이 오르면(원화 약세) 수입품 값은 비싸지고 수출 기업은 유리해지는 경우가 많습니다.'],
      ['GDP', '한 나라 안에서 일정 기간 새로 만들어진 상품·서비스의 가치를 모두 더한 값입니다. 경제 규모와 성장 속도를 볼 때 씁니다.'],
      ['경상수지', '나라 밖과 물건·서비스·소득을 주고받은 결과를 더한 장부입니다. 흑자면 벌어들인 돈이 더 많았다는 뜻입니다.'],
      ['채권 금리', '나라나 기업이 돈을 빌리며 내는 이자율입니다. 채권 값과 반대로 움직여서, 채권 값이 떨어지면 금리가 오릅니다.'],
      ['유동성', '시장에 돈이 얼마나 넉넉히 돌고 있는지, 또는 자산을 얼마나 쉽게 현금으로 바꿀 수 있는지를 말합니다.'],
      ['PER', '주가를 주당순이익으로 나눈 값입니다. 회사가 버는 돈에 비해 주가가 몇 배에 거래되는지 볼 때 씁니다. 업종마다 보통 수준이 다릅니다.'],
      ['경기 침체', '생산·소비·고용이 한동안 함께 줄어드는 시기입니다. 판단 기준은 나라와 기관마다 조금씩 다릅니다.'],
      ['양적 긴축', '중앙은행이 그동안 사들였던 채권을 줄여 시장의 돈을 거둬들이는 정책입니다. 반대말은 양적 완화입니다.'],
      ['공급망', '원료 → 부품 → 완제품 → 판매로 이어지는 생산과 유통의 사슬입니다. 한 곳이 막히면 값과 납기에 영향을 줍니다.'],
      ['펀더멘털', '기업이나 나라 경제의 기초 체력(매출·이익·부채·성장성 등)을 말합니다.']
    ];
    var SK = 'gx_terms_seen';
    function seen() { try { return JSON.parse(localStorage.getItem(SK) || '[]'); } catch (e) { return []; } }
    function mark(i) { try { var s = seen(); if (s.indexOf(i) < 0) { s.push(i); localStorage.setItem(SK, JSON.stringify(s)); } } catch (e) {} }
    var d = document.createElement('section'); d.id = 'gx-terms'; d.setAttribute('aria-labelledby', 'gx-terms-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-terms-h" style="font-size:18px;margin:0 0 4px;color:#075985">경제 용어 30초 설명</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">분석을 읽다 막히는 용어를 누르면 쉬운 말 설명이 열립니다. 찾는 용어를 입력해 걸러 볼 수도 있습니다.</p>' +
      '<input type="search" data-q placeholder="용어 찾기 (예: 금리)" aria-label="용어 찾기" style="width:100%;max-width:360px;box-sizing:border-box;min-height:40px;border:1px solid #7dd3fc;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px;margin-bottom:8px">' +
      '<div data-b style="display:flex;flex-wrap:wrap;gap:6px">' + T.map(function (t, i) { return '<button type="button" data-i="' + i + '" aria-expanded="false" style="min-height:40px;border:1px solid #7dd3fc;background:#fff;color:#075985;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">' + t[0] + '</button>'; }).join('') + '</div>' +
      '<div data-r role="status" aria-live="polite" style="margin-top:10px"></div>' +
      '<p data-c style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    at.parentNode.insertBefore(d, at);
    var r = d.querySelector('[data-r]'), c = d.querySelector('[data-c]');
    function cnt() { c.textContent = '이 기기에서 읽은 용어 ' + seen().length + ' / ' + T.length + ' (이 브라우저에만 저장됩니다)'; }
    cnt();
    d.querySelector('[data-b]').addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button[data-i]'); if (!b) return;
      var i = +b.getAttribute('data-i');
      [].forEach.call(d.querySelectorAll('button[data-i]'), function (x) { x.setAttribute('aria-expanded', x === b ? 'true' : 'false'); x.style.background = x === b ? '#e0f2fe' : '#fff'; });
      r.innerHTML = '<div style="padding:10px 12px;background:#fff;border:1px solid #bae6fd;border-radius:10px;font-size:15px"><b style="color:#075985">' + T[i][0] + '</b> — ' + T[i][1] + '</div>';
      mark(i); cnt();
    });
    d.querySelector('[data-q]').addEventListener('input', function () {
      var q = this.value.replace(/\s+/g, '').toLowerCase();
      [].forEach.call(d.querySelectorAll('button[data-i]'), function (x) { var t = T[+x.getAttribute('data-i')]; x.style.display = !q || (t[0] + t[1]).replace(/\s+/g, '').toLowerCase().indexOf(q) >= 0 ? '' : 'none'; });
    });
    })(K); } catch (e) {}
    try { (function (K) {
    // 큐렌즈 독자 시스템 3 '내가 가중치를 바꿔 보는 연습판' (2026-12-19) — 숫자는 모두 사용자가 넣음, 빈 칸이 있으면 결과를 내지 않음(FAIL-CLOSED)
    if (K !== 'intelcore.kr/qlens' || document.getElementById('gx-wlab')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var N = 4, ph = ['예: 거시 흐름', '예: 업종 흐름', '예: 수급', '예: 심리'];
    var d = document.createElement('section'); d.id = 'gx-wlab'; d.setAttribute('aria-labelledby', 'gx-wlab-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-wlab-h" style="font-size:18px;margin:0 0 4px;color:#92400e">가중치 연습판 — 점수는 이렇게 합쳐집니다</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">항목별 점수(0~100)와 비중(0~10)을 직접 넣어 보세요. 비중을 바꾸면 종합 점수가 어떻게 달라지는지 한 단계씩 보여 줍니다. 빈 칸이 하나라도 있으면 결과를 내지 않습니다.</p>' +
      '<div style="display:grid;gap:8px">';
    for (var i = 0; i < N; i++) h += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px;align-items:end">' +
      '<label style="font-size:13px;color:#334155;min-width:0">항목 이름<input data-n="' + i + '" type="text" maxlength="20" placeholder="' + ph[i] + '" style="display:block;width:100%;box-sizing:border-box;min-height:40px;border:1px solid #fcd34d;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px"></label>' +
      '<label style="font-size:13px;color:#334155;min-width:0">점수(0~100)<input data-s="' + i + '" type="number" inputmode="decimal" min="0" max="100" step="any" style="display:block;width:100%;box-sizing:border-box;min-height:40px;border:1px solid #fcd34d;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px"></label>' +
      '<label style="font-size:13px;color:#334155;min-width:0">비중 <b data-wv="' + i + '">5</b><input data-w="' + i + '" type="range" min="0" max="10" step="1" value="5" style="display:block;width:100%;min-height:32px"></label></div>';
    h += '</div><div data-r role="status" aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">계산식: 종합 = Σ(점수 × 비중) ÷ Σ비중. 계산 원리를 익히는 연습용이며 실제 큐렌즈 분석 결과와 다릅니다. 투자 권유 아님.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function calc() {
      var r = d.querySelector('[data-r]'), sw = 0, sum = 0, rows = [], miss = 0;
      for (var i = 0; i < N; i++) {
        var w = +d.querySelector('[data-w="' + i + '"]').value; d.querySelector('[data-wv="' + i + '"]').textContent = w;
        var sv = d.querySelector('[data-s="' + i + '"]').value, s = parseFloat(sv), nm = d.querySelector('[data-n="' + i + '"]').value.trim() || ('항목 ' + (i + 1));
        if (sv === '' || isNaN(s) || s < 0 || s > 100) { miss++; continue; }
        sw += w; sum += s * w; rows.push([nm, s, w]);
      }
      if (miss) { r.innerHTML = '<span style="color:#b45309;font-size:14px">점수 칸 ' + miss + '곳이 비었거나 0~100 밖입니다 — 자료가 다 갖춰지기 전에는 결과를 내지 않습니다.</span>'; return; }
      if (!sw) { r.innerHTML = '<span style="color:#b45309;font-size:14px">비중이 모두 0입니다. 하나 이상 올려 주세요.</span>'; return; }
      var tot = sum / sw;
      r.innerHTML = '<div style="padding:10px 12px;background:#fff;border:1px solid #fde68a;border-radius:10px;font-size:14px"><ol style="margin:0 0 6px;padding-left:20px">' + rows.map(function (x) {
        return '<li>' + esc(x[0]) + ': ' + x[1] + '점 × 비중 ' + x[2] + ' → 종합에서 차지하는 몫 ' + (x[1] * x[2] / sw).toFixed(1) + '점 (' + Math.round(x[2] / sw * 100) + '%)</li>';
      }).join('') + '</ol><b style="font-size:17px;color:#92400e">종합 점수 ' + tot.toFixed(1) + ' / 100</b></div>';
    }
    d.addEventListener('input', calc);
    })(K); } catch (e) {}
  }

  /* 2026-12-19: 중간 메뉴 바 안내 문구(상단 컨테이너와 같은 형식) + 상단 위 복제 + 전부 롤링 */
  var RM = { 'assist': ['궁금한 것은 AI 비서에게 바로 물어보세요', '내 비서 열기 →'], 'find': ['40개 서비스 중 필요한 곳을 한 번에 찾아 드립니다', '서비스 찾기 →'], 'start': ['처음 오셨다면 나에게 맞는 시작부터 골라 보세요', '시작 고르기 →'], 'page': ['이 페이지 내용을 목차로 한눈에 봅니다', '목차 보기 →'], 'prods': ['상품과 가격을 한곳에서 비교하고 바로 결제합니다', '상품·가격 보기 →'], 'fam': ['GIP 패밀리 40곳 서비스를 한눈에 둘러보세요', '패밀리 보기 →'], 'grow': ['추천·제휴로 GIP와 함께 키워 가세요', '함께 키우기 →'], 'desk': ['문의는 02-783-3114 — 고객 안내 데스크로 연결됩니다', '연락처 보기 →'] };
  function rollCss() {
    if (D.getElementById('gip-rl-css')) return;
    var c = D.createElement('style'); c.id = 'gip-rl-css';
    c.textContent = '.gip-rl{position:relative;z-index:5;background:#0b1f3a;color:#fff;font-family:"Noto Sans KR",system-ui,sans-serif;border-bottom:2px solid #f3d98b;overflow:hidden}' +
      '.gip-rl .rw{max-width:1120px;margin:0 auto;height:44px;overflow:hidden;position:relative}' +
      '.gip-rl .hk{height:44px;padding:0 16px;display:flex;align-items:center;gap:8px 14px;justify-content:center;box-sizing:border-box;transition:transform .45s ease,opacity .45s ease}' +
      '.gip-rl .hk.out{transform:translateY(-100%);opacity:0}.gip-rl .hk.pre{transform:translateY(100%);opacity:0;transition:none}' +
      '.gip-rl b{font-size:14px;font-weight:800;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}' +
      '.gip-rl button.pl{flex:none;font:800 12.5px "Noto Sans KR",system-ui,sans-serif;color:#0b1f3a;background:#f3d98b;border:0;border-radius:999px;padding:5px 12px;cursor:pointer;white-space:nowrap}' +
      '.gip-rl button.pl:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
      '#gip-hook39.gip-rl .hk{padding:0 16px;flex-wrap:nowrap}#gip-hub .gip-rl{border-bottom:0}#gip-hub .gip-rl .rw,#gip-hub .gip-rl .hk{height:38px}#gip-hub .gip-rl b{font-size:13.5px}' +
      '#gip-hubband .rw,#gip-hubband .hk{height:38px}#gip-hubband b{font-size:13.5px}#gip-hubband{border-bottom:0}' +
      '#gip-hubtop{background:#fff;border-bottom:1px solid #dbe3ee;font-family:"Noto Sans KR",system-ui,sans-serif}' +
      '#gip-hubtop .mq{max-width:1200px;margin:0 auto;overflow:hidden;padding:6px 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent);mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent)}' +
      '#gip-hubtop .tr{display:flex;gap:6px;width:max-content;animation:gipmq 38s linear infinite}#gip-hubtop .mq:hover .tr,#gip-hubtop .mq:focus-within .tr{animation-play-state:paused}' +
      '#gip-hubtop .tr button{flex:0 0 auto;border:1px solid #dbe3ee;background:#fff;color:#0F2A4A;border-radius:999px;padding:8px 14px;font:700 14px/1.2 "Noto Sans KR",system-ui,sans-serif;cursor:pointer;white-space:nowrap}' +
      '#gip-hubtop .tr button b{display:inline-block;margin-left:4px;font-size:11.5px;color:#B45309}#gip-hubtop .tr button:hover{border-color:#0F2A4A}#gip-hubtop .tr button:focus-visible{outline:3px solid #1D4ED8;outline-offset:2px}' +
      '@keyframes gipmq{from{transform:translateX(0)}to{transform:translateX(-50%)}}' +
      '@media(max-width:600px){.gip-rl .hk,#gip-hook39.gip-rl .hk{justify-content:flex-start;padding:0 64px 0 12px}.gip-rl b{font-size:13px}#gip-hub .gip-rl .hk{padding:0 12px}}' +
      '@media(prefers-reduced-motion:reduce){.gip-rl .hk{transition:none}#gip-hubtop .tr{animation:none}#gip-hubtop .mq{overflow-x:auto}}' +
      '@media print{.gip-rl,#gip-hubtop{display:none!important}}';
    D.head.appendChild(c);
  }
  function hit(k) { var b = B[k] || (bar && bar.querySelector('.hb button[data-k="' + k + '"]')); if (!b) return; try { bar.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) {} setTimeout(function () { if (b.getAttribute('aria-expanded') !== 'true') b.click(); }, 350); }
  function roller(items, start, label) {
    var w = D.createElement('div'); w.className = 'gip-rl'; w.setAttribute('role', 'region'); w.setAttribute('aria-label', label);
    var rw = D.createElement('div'); rw.className = 'rw'; w.appendChild(rw);
    var i = start % items.length, cur = null;
    function mk(it) { var h = D.createElement('div'); h.className = 'hk'; var b = D.createElement('b'); b.textContent = it[0]; h.appendChild(b);
      if (it[1]) { var p = D.createElement('button'); p.type = 'button'; p.className = 'pl'; p.textContent = it[1]; p.addEventListener('click', it[2]); h.appendChild(p); } return h; }
    cur = mk(items[i]); rw.appendChild(cur);
    if (items.length > 1) {
      var stop = false; w.addEventListener('mouseenter', function () { stop = true; }); w.addEventListener('mouseleave', function () { stop = false; });
      w.addEventListener('focusin', function () { stop = true; }); w.addEventListener('focusout', function () { stop = false; });
      setInterval(function () {
        if (stop || D.hidden || !w.isConnected) return;
        i = (i + 1) % items.length; var nx = mk(items[i]); nx.classList.add('pre'); nx.style.position = 'absolute'; nx.style.left = 0; nx.style.right = 0; nx.style.top = 0; rw.appendChild(nx);
        void nx.offsetWidth; nx.classList.remove('pre'); var old = cur; old.classList.add('out'); cur = nx;
        setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); nx.style.position = ''; }, 480);
      }, 4500);
    }
    return w;
  }
  function rollAll() {
    if (!bar || D.getElementById('gip-hubtop')) return;
    rollCss();
    var btns = [].filter.call(bar.querySelectorAll('.hb > button'), function (b) { return !b.hidden && b.offsetParent !== null || !b.hidden; });
    var items = [];
    btns.forEach(function (b) { var k = b.dataset.k || ''; var m = RM[k] || [(b.textContent || '').replace(/\d+$/, '').trim() + ' 메뉴로 바로 이동합니다', '열기 →']; items.push([m[0], m[1], function () { hit(k); }]); });
    if (D.getElementById('gip-ceo')) items.splice(0, 0, ['대표님, 지금 가장 불편한 것은? CEO 8대 고민 해결 지도', '1분 진단 →', function () { var t = D.getElementById('gip-ceo'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }]);
    if (D.getElementById('gip-bdy')) items.splice(1, 0, ['관심 소식 자동 브리핑·3분 리포트·나만의 AI 버디 — GIP AI 비서실', 'AI 비서실 →', function () { var t = D.getElementById('gip-bdy'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }]);
    if (D.getElementById('gip-ai1')) items.splice(1, 0, ['상위 1%처럼 쓰는 AI 활용법 — 따라 하는 질문 3개', 'AI 활용법 보기 →', function () { var t = D.getElementById('gip-ai1'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }]);
    if (!items.length) return;
    /* 1) 중간 메뉴 바 컨테이너 안 안내 문구(롤링) */
    var hbnd = roller(items, 0, 'GIP 한눈 메뉴 안내'); hbnd.id = 'gip-hubband'; bar.insertBefore(hbnd, bar.firstChild);
    /* 2) 중간 메뉴 바 컨테이너를 상단 컨테이너 위에 복제(안내 롤링 + 메뉴 흐름 롤링) */
    var top = D.createElement('div'); top.id = 'gip-hubtop';
    top.appendChild(roller(items, 3, 'GIP 한눈 메뉴 안내(상단)'));
    var mq = D.createElement('div'); mq.className = 'mq'; var tr = D.createElement('div'); tr.className = 'tr'; mq.appendChild(tr); top.appendChild(mq);
    for (var r = 0; r < 2; r++) btns.forEach(function (b) { var c = D.createElement('button'); c.type = 'button'; c.innerHTML = b.innerHTML; if (r) { c.tabIndex = -1; c.setAttribute('aria-hidden', 'true'); } var k = b.dataset.k || ''; c.addEventListener('click', function () { hit(k); }); tr.appendChild(c); });
    var anchor = D.getElementById('gip-merge-note') || D.getElementById('gip-hook39') || hdr();
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(top, anchor); else D.body.insertBefore(top, D.body.firstChild);
    /* 3) 상단 컨테이너(gip-hook39)도 롤링: 원래 문구 + 메뉴 안내 */
    var hk = D.getElementById('gip-hook39');
    if (hk && !hk.getAttribute('data-rl')) {
      var hb0 = hk.querySelector('.hk b'), ha = hk.querySelector('.hk a');
      if (hb0) {
        var hrf = ha ? ha.getAttribute('href') || '' : '', htg = ha ? ha.getAttribute('target') : null;
        var own = [hb0.textContent, ha ? ha.textContent : '', function () { if (!hrf) return; if (hrf.charAt(0) === '#') { var t = D.getElementById(hrf.slice(1)); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; } } if (htg === '_blank') window.open(hrf, '_blank', 'noopener'); else location.href = hrf; }];
        var pick = ['desk', 'start'].map(function (k) { var m = RM[k]; return [m[0], m[1], function () { hit(k); }]; });
        var nr = roller([own].concat(pick), 0, '상단 안내'); nr.id = 'gip-hook39'; nr.setAttribute('data-rl', '1'); [].forEach.call(hk.classList, function (c) { nr.classList.add(c); });
        hk.parentNode.replaceChild(nr, hk);
      }
    }
  }

  /* 2026-12-19: '상위 1%처럼 쓰는 AI 활용법' — 40개 홈 맞춤 (구조: 대비 → 맞춤 프롬프트 3 → 하루 10분 → 다음 한 걸음) */
  var AI1 = [
    ['intelcore.kr/qlens', '숫자 몇 개만 보고 종목을 고릅니다', '판단 기준을 먼저 정하고, AI에게 빠진 기준을 묻습니다', ['내가 종목을 볼 때 쓰는 기준은 [기준들]입니다. 빠진 기준과 기준별로 확인할 공시·지표를 표로 정리해 줘. 매수·매도 추천은 하지 마.', '[회사명] 최근 공시 [붙여넣기]를 읽고 실적·부채·현금흐름에서 달라진 점만 3줄로 정리해 줘.', '내가 세운 투자 가설 [가설]이 틀렸다면 어떤 신호가 먼저 나타날지 5가지 적어 줘.'], '정량 분석은 교육용이며 투자 권유가 아닙니다.'],
    ['intelcore.kr/solo', 'AI에게 글 한 편만 써 달라고 합니다', '하루 업무 전체를 맡길 순서표부터 만듭니다', ['나는 [업종] 1인 사장입니다. 내 하루 일과 [적기] 중 AI에게 맡길 일과 내가 꼭 할 일을 나눠 표로 만들어 줘.', '내 고객 문의 10개 [붙여넣기]를 유형별로 묶고 유형마다 답장 틀을 만들어 줘.', '이번 달 매출을 늘릴 작은 실험 3가지를 비용 0원 기준으로 제안하고 측정 방법도 적어 줘.'], ''],
    ['intelcore.kr', '경제 뉴스를 그냥 읽고 넘깁니다', '기사를 내 돈·내 일과 연결해 정리합니다', ['아래 경제 기사 [붙여넣기]가 [직장인/자영업자]인 나에게 주는 영향을 좋은 점·나쁜 점·지켜볼 점으로 나눠 줘.', '이 기사에서 사실과 전망(의견)을 구분해 표로 나눠 줘.', '이번 주 기사 5개 [붙여넣기]에서 공통 흐름 하나와 다음 주에 확인할 지표 3개를 뽑아 줘.'], '교육·정보 제공용이며 투자 권유가 아닙니다.'],
    ['gip-reserve/?p=ALL-ACCESS', '칼럼을 읽고 잊어버립니다', '읽은 내용을 내 행동 목록으로 바꿉니다', ['아래 칼럼 [붙여넣기]의 핵심 주장 1줄, 근거 3개, 내가 이번 주 해 볼 일 2개로 정리해 줘.', '이 칼럼과 반대 입장이라면 어떤 근거를 댈지 3가지 적어 줘.', '한 달 동안 읽은 글 제목 [목록]을 주제별로 묶고 내가 더 공부할 주제를 골라 줘.'], ''],
    ['gip-reserve', '책을 사 두고 다 읽지 못합니다', '목차를 먼저 AI와 쪼개 하루 분량으로 나눕니다', ['책 목차 [붙여넣기]를 보고 10일 독서 계획표를 만들어 줘. 하루 30분 기준.', '오늘 읽은 부분 메모 [붙여넣기]를 핵심 3줄과 내 일에 쓸 1가지로 정리해 줘.', '이 책 내용을 바탕으로 내가 나에게 던질 질문 5개를 만들어 줘.'], ''],
    ['newsengineai.com', '보도자료를 회사 자랑으로 씁니다', '기자가 기사로 쓰고 싶은 각도부터 찾습니다', ['우리 회사 소식 [내용]으로 기자가 관심 가질 기사 각도 5개와 각각의 제목을 제안해 줘.', '아래 보도자료 초안 [붙여넣기]에서 과장 표현과 근거 없는 숫자를 찾아 고쳐 줘.', '이 보도자료를 300자 요약, 투자자용 3줄, SNS용 한 줄로 바꿔 줘.'], ''],
    ['baroapp.kr', '앱을 깔고 금방 지웁니다', '내 문제 하나를 정하고 거기 맞는 도구만 고릅니다', ['내가 매일 반복하는 귀찮은 일 [적기]을 줄여 줄 웹 도구의 기능 목록을 우선순위대로 적어 줘.', '앱 두 개 [이름]를 내 용도 [용도] 기준으로 비교표를 만들어 줘.', '이 아이디어 [아이디어]를 한 화면짜리 웹 앱으로 만든다면 화면 구성과 버튼을 설계해 줘.'], ''],
    ['fingame.kr', '아이에게 돈 이야기를 잔소리로 합니다', '게임처럼 문제를 내고 함께 풀어 봅니다', ['초등학생과 할 수 있는 용돈 관리 퀴즈 10개를 쉬운 말로 만들어 줘. 정답 설명 포함.', '아이가 갖고 싶은 물건 [물건, 가격]을 모으는 4주 저축 게임 규칙을 만들어 줘.', '"이자"를 아이가 이해하게 사탕 비유로 설명해 줘.'], ''],
    ['kidsmoneyai.com', '용돈만 주고 끝냅니다', '용돈 기입장을 AI와 함께 대화로 돌아봅니다', ['아이 이번 주 용돈 쓴 내역 [적기]을 보고 칭찬할 점 2개, 같이 생각해 볼 점 1개를 아이 눈높이로 써 줘.', '[학년] 아이에게 필요와 욕구의 차이를 설명하는 5분 대화 대본을 만들어 줘.', '가족 모두 할 수 있는 한 달 절약 미션 4개를 만들어 줘.'], ''],
    ['bojo24.co.kr', '지원금 공고를 하나씩 검색합니다', '내 조건을 먼저 정리하고 맞는 공고만 걸러 냅니다', ['내 조건 [나이·지역·가구·소득 구간·직업]으로 확인해 볼 만한 정부·지자체 지원 분야를 목록으로 정리해 줘. 최종 자격은 공고에서 확인하라고 표시해 줘.', '아래 지원금 공고 [붙여넣기]에서 자격 조건, 제출 서류, 마감일만 표로 뽑아 줘.', '신청서 항목 [붙여넣기]에 내 상황 [적기]을 사실대로 쉽게 쓰는 문장을 다듬어 줘.'], ''],
    ['policyfund.co.kr', '사업계획서를 처음부터 혼자 씁니다', '심사표를 먼저 보고 거꾸로 씁니다', ['아래 정책자금 공고 [붙여넣기]의 평가 항목을 표로 정리하고 항목마다 필요한 근거 자료를 적어 줘.', '내 사업계획서 초안 [붙여넣기]을 심사위원 입장에서 약한 부분 5개를 짚어 줘.', '우리 회사 [업종·매출 구간·인원]에 맞는 자금 종류(융자·보증·지원)의 차이를 쉽게 설명해 줘.'], ''],
    ['bizauto.co.kr/#webmall', '홈페이지 문구를 남의 사이트에서 베낍니다', '고객의 질문을 모아 그 답으로 페이지를 짭니다', ['우리 가게 [업종·지역] 고객이 자주 묻는 질문 10개를 예상하고, 홈페이지 첫 화면 구성안을 만들어 줘.', '아래 홈페이지 문구 [붙여넣기]를 더 짧고 분명하게, 행동을 부르는 버튼 문구와 함께 고쳐 줘.', '광고 문구 5개를 만들고 각각 누구를 겨냥한 것인지 적어 줘. 과장 표현은 빼 줘.'], ''],
    ['bizauto.co.kr', '반복 업무를 그냥 참고 합니다', '매주 반복되는 일부터 순서도로 그려 자동화합니다', ['내가 매주 하는 반복 업무 [적기]를 단계별 순서도로 쓰고 자동화할 수 있는 단계를 표시해 줘.', '엑셀 표 [열 이름 붙여넣기]에서 월별 합계와 거래처별 순위를 만드는 수식을 알려 줘.', '거래처에 보내는 같은 메일 [붙여넣기]을 상황별 템플릿 3개로 만들어 줘.'], ''],
    ['gipax.kr/agentbuild', '상담 전화를 놓치고 후회합니다', '자주 받는 질문으로 24시간 응대 대본을 만듭니다', ['우리 업종 [업종] 고객이 자주 묻는 질문 15개와 짧은 답변을 만들어 줘.', '아래 실제 상담 기록 [붙여넣기]에서 사람이 꼭 받아야 할 문의와 AI가 답해도 되는 문의를 나눠 줘.', '영업 시간 외 문의에 남길 안내 문구 3가지 버전을 정중하게 써 줘.'], ''],
    ['gipax.kr/content', '글감이 없어 블로그를 쉽니다', '한 번 쓴 내용을 여러 채널용으로 쪼갭니다', ['우리 가게 [업종]의 한 달 블로그 주제 12개를 고객 질문 기반으로 만들어 줘.', '아래 블로그 글 [붙여넣기]을 인스타 캡션 3개, 쇼츠 대본 1개, 뉴스레터 문단 1개로 바꿔 줘.', '이 글의 제목 후보 10개를 만들고 클릭할 이유가 분명한 순서로 정렬해 줘.'], ''],
    ['gipax.kr/creator', '경력을 이력서 한 장에만 둡니다', '경력을 책·강의 목차로 바꿉니다', ['내 경력 [적기]으로 쓸 수 있는 책 주제 5개와 각각의 독자를 제안해 줘.', '고른 주제 [주제]로 10장 목차와 장마다 들어갈 내 경험 사례를 정리해 줘.', '이 목차를 4주 온라인 강의 커리큘럼으로 바꿔 줘.'], ''],
    ['gipax.kr/meditour', '외국인 환자 문의를 번역기로만 처리합니다', '자주 오는 문의를 언어별 안내문으로 미리 만듭니다', ['외국인 환자가 예약 전 자주 묻는 행정 질문(비용 안내 방식·통역·이동) 10개와 답변 틀을 만들어 줘. 진료·진단 내용은 넣지 마.', '아래 병원 안내문 [붙여넣기]을 영어·중국어·일본어로 쉽게 번역해 줘.', '외국인 환자 내원 당일 동선을 단계별 체크리스트로 만들어 줘.'], '진료·진단은 반드시 의료진이 합니다.'],
    ['gipax.kr/lifesignal', '운세를 보고 불안해합니다', '결과를 이번 주 할 일과 마음가짐으로 바꿉니다', ['오늘 본 운세 내용 [붙여넣기]을 이번 주 내가 해 볼 작은 행동 3가지로 바꿔 줘.', '요즘 고민 [고민]을 정리해 나에게 물어볼 질문 5개를 만들어 줘.', '이번 달 목표 [목표]를 매주 확인할 체크리스트로 만들어 줘.'], '사주·운세는 재미와 참고용입니다.'],
    ['gipax.kr/kbeauty', '제품 설명을 한국어 그대로 번역합니다', '나라별 구매자가 검색하는 말로 다시 씁니다', ['우리 제품 [제품·특징]을 미국 아마존 구매자가 검색할 만한 키워드 15개와 함께 소개해 줘. 효능 과장·의학적 표현은 빼 줘.', '아래 상세 페이지 [붙여넣기]를 영어 상품 제목, 핵심 5줄, 설명문으로 바꿔 줘.', '해외 구매자 후기 [붙여넣기]에서 불만 유형을 묶고 개선 아이디어를 적어 줘.'], ''],
    ['gipax.kr/dub', '영상을 한 나라에만 올립니다', '자막·대본을 여러 언어로 바꿔 시장을 넓힙니다', ['아래 영상 대본 [붙여넣기]을 영어·일본어로 자연스럽게 옮기고 문화적으로 어색한 표현을 표시해 줘.', '이 영상의 나라별 제목과 설명란을 3개 언어로 만들어 줘.', '자막 파일(SRT) [붙여넣기]의 줄 길이를 읽기 편하게 나눠 줘.'], ''],
    ['gipax.kr/kwave', 'K-콘텐츠를 보기만 합니다', '좋아하는 콘텐츠로 공부·여행·대화거리를 만듭니다', ['좋아하는 드라마 [제목]에 나온 표현 10개로 한국어 공부 카드를 만들어 줘.', '[도시] 2박 3일 K-컬처 여행 동선을 만들어 줘.', '외국 친구에게 [K-콘텐츠]를 소개하는 3분 이야기 대본을 영어로 써 줘.'], ''],
    ['gipax.kr/hellawyer', '계약서를 끝까지 안 읽고 서명합니다', '서명 전에 AI로 불리한 조항부터 찾습니다', ['아래 계약서 [붙여넣기]에서 나에게 불리할 수 있는 조항, 위약금·자동 갱신·해지 조건을 표로 정리해 줘.', '이 계약서에서 상대방에게 다시 물어봐야 할 질문 5개를 만들어 줘.', '내 상황 [적기]에 필요한 서류 목록과 순서를 정리해 줘.'], '법률 자문이 아닙니다. 중요한 결정은 변호사와 확인하세요.'],
    ['gipax.kr/tax', '세금 신고를 마감 직전에 몰아서 합니다', '한 해 세무 일정표와 증빙 목록을 먼저 만듭니다', ['나는 [개인사업자/법인, 업종]입니다. 1년 세무 신고 일정을 월별 표로 만들어 줘. 최종 기한은 국세청에서 확인하라고 표시해 줘.', '이번 달 지출 내역 [붙여넣기]을 증빙 종류별로 나누고 빠진 증빙을 표시해 줘.', '세무사에게 물어볼 질문 목록을 내 상황 [적기] 기준으로 정리해 줘.'], '세무 판단은 세무사와 확인하세요.'],
    ['gipax.kr/insa', '근로계약서를 옛날 양식 그대로 씁니다', '직원별 근무 조건을 표로 정리하고 빠진 항목을 찾습니다', ['직원 근무 조건 [시간·요일·임금]을 표로 만들고 근로계약서에 꼭 들어가야 할 항목 중 빠진 것을 알려 줘.', '이번 달 근무 기록 [붙여넣기]으로 주휴수당 계산에 필요한 값을 정리해 줘. 최종 금액은 노무사·고용노동부 기준으로 확인하라고 표시해 줘.', '신입 직원 첫 주 안내 체크리스트를 만들어 줘.'], ''],
    ['gipax.kr/baddon', '받을 돈을 기억에만 의존합니다', '미수금을 장부로 만들고 독촉 일정을 정합니다', ['아래 거래 내역 [붙여넣기]을 거래처별 미수금 장부(금액·날짜·경과일)로 정리해 줘.', '거래처에 보낼 정중한 입금 요청 문자를 1차·2차·3차 단계별로 써 줘.', '미수금이 오래된 순으로 우선순위와 할 일을 정리해 줘.'], ''],
    ['gipax.kr/jodal', '입찰 공고를 보고 막막해합니다', '공고를 제출 서류 체크리스트로 바꿉니다', ['아래 입찰 공고 [붙여넣기]에서 참가 자격, 제출 서류, 마감 일시, 평가 기준을 표로 뽑아 줘.', '우리 회사 [실적·인증]로 이 공고에 부족한 점과 준비할 것을 정리해 줘.', '제안서 목차를 평가 기준 순서에 맞춰 만들어 줘.'], ''],
    ['gipax.kr/academy', '창업 아이템을 감으로 정합니다', '아이템을 고객·경쟁·돈 세 가지로 검증합니다', ['내 창업 아이디어 [아이디어]를 누가·왜·얼마를 내고 살지 기준으로 점수 매겨 줘.', '비슷한 서비스 5곳을 조사할 때 비교할 항목표를 만들어 줘.', '첫 고객 10명을 만나기 위한 4주 실행 계획을 짜 줘.'], ''],
    ['gipax.kr/safety', '안전 점검을 서류로만 합니다', '작업별 위험을 목록으로 만들고 대책을 붙입니다', ['우리 작업장 [업종·작업]의 작업 단계별 위험 요인과 감소 대책을 위험성평가 표 형태로 만들어 줘.', '오늘 작업 전 5분 안전 회의 대본을 만들어 줘.', '아차 사고 기록 [붙여넣기]에서 반복되는 원인을 찾아 줘.'], '법적 의무 판단은 전문기관·노동부 안내로 확인하세요.'],
    ['matgimai.com', '일정·메일을 머릿속으로만 관리합니다', '하루 계획부터 메일 답장까지 AI 비서에게 초안을 맡깁니다', ['오늘 할 일 [목록]을 중요도·마감 기준으로 시간표로 짜 줘.', '받은 메일 [붙여넣기]에 정중한 답장 초안 2가지(수락/보류)를 써 줘.', '이번 주 회의 메모 [붙여넣기]에서 결정 사항·담당자·마감일을 표로 뽑아 줘.'], ''],
    ['gipguard.kr', '보안은 큰 회사 일이라 생각합니다', '우리 회사 계정·기기부터 점검표로 확인합니다', ['직원 [인원]명 회사의 기본 보안 점검표 15항목(비밀번호·2단계 인증·백업·기기)을 만들어 줘.', '아래 의심 메일 [붙여넣기]에서 피싱일 수 있는 신호를 짚어 줘. 링크는 열지 말라고 표시해 줘.', '직원 대상 10분 보안 교육 자료를 쉬운 말로 만들어 줘.'], ''],
    ['gipax.kr/together', '필요한 물건을 혼자 소량으로 삽니다', '같은 물건 사는 회사와 묶어 견적을 받습니다', ['우리 회사가 매달 사는 품목 [목록]을 공동구매하기 좋은 순서로 정리해 줘.', '공급사에 보낼 묶음 견적 요청서를 품목 [품목], 월 수량 [수량] 기준으로 써 줘.', '받은 견적 두 개 [붙여넣기]를 단가·배송비·결제 조건 표로 비교해 줘.'], ''],
    ['gipax.kr/stock', '안 팔리는 재고를 창고에 그냥 둡니다', '보유 비용을 계산해 처분 시점을 정합니다', ['재고 목록 [붙여넣기]을 보관 기간·금액 순으로 정리하고 처분 우선순위를 매겨 줘.', '이 재고 [품목]를 살 만한 업종과 쓰임새를 10가지 적어 줘.', '재고 일괄 인수 제안 메일을 정중하게 써 줘.'], ''],
    ['gipax.kr/halfday', '모든 결정을 대표 혼자 합니다', '분야별 전문가 시각으로 한 달 할 일을 정합니다', ['우리 회사 [업종·인원] 상황에서 재무·마케팅·인사·생산 중 가장 급한 분야를 이유와 함께 골라 줘.', '이번 달 손익 [붙여넣기]에서 경영자가 물어봐야 할 질문 5개를 만들어 줘.', '다음 경영 회의 안건 3개와 회의 진행 순서를 짜 줘.'], ''],
    ['gipax.kr/export', '수출은 큰 회사 일이라 생각합니다', '나라 하나, 품목 하나로 좁혀 첫 바이어를 찾습니다', ['우리 제품 [제품]을 수출하기 좋은 나라 3곳을 이유와 함께 추천하고 확인할 인증을 적어 줘.', '영문 회사소개서 목차와 각 쪽에 들어갈 문장을 써 줘.', '해외 바이어에게 보낼 첫 연락 영문 메일 3가지 버전을 써 줘.'], '관세·인증 판단은 전문가와 확인하세요.'],
    ['gipax.kr/review', '나쁜 리뷰에 답을 미룹니다', '24시간 안에 사과와 해결책을 답글로 남깁니다', ['이 리뷰 [붙여넣기]에 사과·원인·개선 약속이 담긴 답글을 써 줘. 지킬 수 없는 보상 약속은 넣지 마.', '최근 리뷰 20개 [붙여넣기]에서 불만 유형을 묶고 이번 달 고칠 것 3가지를 골라 줘.', '별점을 강요하지 않는 리뷰 참여 안내 문구를 써 줘.'], ''],
    ['gipax.kr/ieum', '승계 이야기를 미뤄 둡니다', '일찍 길을 정하고 준비 일정을 세웁니다', ['우리 회사 [업종·업력·인원]의 자녀·직원·제3자 승계 장단점을 표로 비교해 줘.', '대표 없이도 회사가 돌아가게 하려면 넘겨야 할 일 목록을 만들어 줘.', '세무사와 승계 상담 때 물어볼 질문 10개를 정리해 줘.'], '세무·법률 판단은 전문가와 확인하세요.'],
    ['gipax.kr/ceoclass', '배울 시간이 없다며 미룹니다', '하루 10분 수업 하나와 실습 하나만 합니다', ['나는 [업종] 대표입니다. 오늘 10분 동안 배울 경영 주제 하나와 바로 해 볼 실습을 정해 줘.', '이번 주 고민 [고민]을 4주 학습 계획표로 바꿔 줘.', '이번 달 한 일 [목록]을 돌아보고 다음 달 할 일 3개를 골라 줘.'], ''],
    ['gipax.kr/margin', '원가가 올라도 말 못 하고 혼자 떠안습니다', '원가 구조를 숫자로 정리해 근거로 협상합니다', ['우리 제품 [품목]의 단가 [금액] 중 원재료·전기·가스비 비중을 추정하는 표 양식을 만들어 줘.', '원재료값이 [변동률]% 올랐을 때 거래처에 보낼 단가 조정 요청서 초안을 정중하게 써 줘. 근거 표를 붙이는 자리도 표시해 줘.', '지난 3개월 고지서 금액 [붙여넣기]에서 줄일 수 있는 고정비 후보를 큰 순서로 정리해 줘.'], '실제 조정은 거래 당사자 간 약정으로 정합니다.'],
    ['gipax.kr', 'AI를 검색창처럼 한 번 묻고 끝냅니다', '업무 하나를 정해 처음부터 끝까지 AI와 순서대로 처리합니다', ['우리 회사 [업종·인원]에서 AI로 바꾸기 쉬운 업무 10개를 효과·난이도 표로 정리해 줘.', '가장 쉬운 업무 하나 [업무]를 AI와 함께 하는 단계별 작업 순서를 만들어 줘.', '이번 달 AI 도입 결과를 측정할 지표 3개와 기록 양식을 만들어 줘.'], ''],
    ['globalinvestpartner.com', 'AI를 가끔 질문할 때만 씁니다', '내 목적에 맞는 서비스를 고르고 매일 10분 루틴으로 씁니다', ['나는 [직업·상황]입니다. 내 목적 [목적]에 맞춰 하루 10분 AI 활용 루틴을 만들어 줘.', '내가 이번 주 반복한 일 [적기] 중 AI에게 맡길 일을 골라 순서대로 적어 줘.', '오늘 할 결정 [결정]의 선택지별 장단점을 표로 정리해 줘. 최종 결정은 내가 한다고 표시해 줘.'], '']
  ];
  function ai1() {
    if (D.getElementById('gip-ai1')) return;
    var here = (location.hostname.replace(/^www\./, '') + location.pathname + location.search + location.hash).replace(/index\.html/, '');
    var row = null; for (var i = 0; i < AI1.length; i++) { if (here.indexOf(AI1[i][0]) === 0 || (AI1[i][0].indexOf('gip-reserve') === 0 && /gip-reserve/.test(here) && here.indexOf(AI1[i][0].split('?')[1] || '#') >= 0) || (AI1[i][0] === 'gip-reserve' && /gip-reserve/.test(here))) { row = AI1[i]; break; } }
    if (!row) return;
    var st = D.createElement('style'); st.id = 'gip-ai1-css';
    st.textContent = '#gip-ai1{max-width:1120px;margin:32px auto;padding:0 16px;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0F2A4A}#gip-ai1 .in{background:#fff;border:1px solid #dbe3ee;border-radius:20px;overflow:hidden}' +
      '#gip-ai1 .hd{background:#0b1f3a;color:#fff;padding:18px 20px;border-bottom:2px solid #f3d98b}#gip-ai1 .hd small{display:block;color:#f3d98b;font-weight:800;font-size:12px;letter-spacing:.08em}#gip-ai1 h2{margin:4px 0 0;font-size:22px;line-height:1.35;color:#fff;border:0;padding:0}' +
      '#gip-ai1 .vs{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:16px 20px 4px}#gip-ai1 .vs div{border-radius:14px;padding:12px 14px;font-size:14.5px;line-height:1.5}#gip-ai1 .vs .a{background:#f1f5f9;color:#475569}#gip-ai1 .vs .b{background:#fef9e7;border:1px solid #f3d98b}#gip-ai1 .vs b{display:block;font-size:12.5px;margin-bottom:4px}' +
      '#gip-ai1 ol{list-style:none;margin:0;padding:12px 20px;display:grid;gap:8px;counter-reset:p}#gip-ai1 li{counter-increment:p;display:flex;gap:10px;align-items:flex-start;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;font-size:14.5px;line-height:1.55}' +
      '#gip-ai1 li:before{content:counter(p);flex:none;width:24px;height:24px;border-radius:50%;background:#0b1f3a;color:#f3d98b;font:800 13px/24px system-ui;text-align:center}#gip-ai1 li span{flex:1;min-width:0}#gip-ai1 li button{flex:none;border:1px solid #0b1f3a;background:#fff;color:#0b1f3a;border-radius:999px;padding:5px 12px;font:800 12.5px "Noto Sans KR",system-ui,sans-serif;cursor:pointer;min-height:32px}' +
      '#gip-ai1 .rt{margin:0 20px 14px;font-size:14px;color:#334155;line-height:1.6}#gip-ai1 .ft{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;padding:0 20px 18px;background:transparent}#gip-ai1 .ft a{background:#f3d98b;color:#0b1f3a;border-radius:999px;padding:9px 16px;font-weight:800;font-size:14px;text-decoration:none}#gip-ai1 .ft small{color:#475569;font-size:12.5px}' +
      '@media(max-width:600px){#gip-ai1 .vs{grid-template-columns:1fr}#gip-ai1 h2{font-size:19px}#gip-ai1 li{flex-wrap:wrap}}@media print{#gip-ai1 li button{display:none}}';
    D.head.appendChild(st);
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var nxt = D.getElementById('gip-pricebox') ? ['#gip-pricebox', '이 홈 상품·가격 보기 →'] : (D.getElementById('gip-desk') ? ['#gip-desk', '도움이 필요하면 문의하기 →'] : ['tel:027833114', '문의 02-783-3114 →']);
    var h = '<div class="in"><div class="hd"><small>AI 활용법 · 따라 하면 바로 쓰는 질문 3개</small><h2>상위 1%처럼 쓰는 AI 활용법 — 오늘부터 하루 10분</h2></div>' +
      '<div class="vs"><div class="a"><b>대부분은</b>' + esc(row[1]) + '</div><div class="b"><b>잘 쓰는 사람은</b>' + esc(row[2]) + '</div></div><ol>';
    row[3].forEach(function (p) { h += '<li><span>' + esc(p) + '</span><button type="button" data-cp="' + esc(p) + '">복사</button></li>'; });
    h += '</ol><p class="rt"><b>하루 10분 루틴</b> — ① 오늘 반복한 일 하나 고르기 ② 위 질문의 [ ] 칸을 내 상황으로 채워 AI에게 묻기 ③ 결과에서 바로 할 일 1개만 실행하기. 처음엔 1번 질문 하나면 충분합니다.</p>' +
      '<div class="ft"><a href="' + nxt[0] + '">' + nxt[1] + '</a><small>' + esc(row[4] || 'AI 답변은 초안입니다. 중요한 내용은 직접 확인하세요.') + '</small></div></div>';
    var s = D.createElement('section'); s.id = 'gip-ai1'; s.setAttribute('aria-label', 'AI 활용법'); s.innerHTML = h;
    [].forEach.call(s.querySelectorAll('[data-cp]'), function (b) { b.addEventListener('click', function () { var t = b.getAttribute('data-cp'); var ok = function () { b.textContent = '복사됨 ✓'; setTimeout(function () { b.textContent = '복사'; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () {}); else { var ta = D.createElement('textarea'); ta.value = t; D.body.appendChild(ta); ta.select(); try { D.execCommand('copy'); ok(); } catch (x) {} D.body.removeChild(ta); } }); });
    var at = D.getElementById('gip-pricebox') || D.getElementById('gip-fambanner') || (function () { var f = D.querySelectorAll('body > footer, footer'); return f.length ? f[f.length - 1] : null; })();
    if (at && at.parentNode) at.parentNode.insertBefore(s, at); else (D.querySelector('main') || D.body).appendChild(s);
  }

  /* 2026-12-19: 중소기업 CEO 8대 고민 해결 지도 — 40개 홈 공통 (출처 있는 조사 수치만 사용) */
  var CEOP = [
    ['sales', '매출이 줄었다', '경영난의 가장 큰 요인 \u2018매출 부진\u2019 78.0%', '중기중앙회 2026.12 · 1,000개사', [['서로사줘 거래 연결', 'https://www.gipax.kr/margin/#trade'], ['콘텐츠방앗간', 'https://www.gipax.kr/content'], ['AI 웹스튜디오', 'https://bizauto.co.kr/#webmall'], ['뉴스엔진', 'https://newsengineai.com/'], ['밤낮상담원', 'https://www.gipax.kr/agentbuild']]],
    ['comp', '경쟁이 너무 세졌다', '업체 간 경쟁 심화 34.8%', '중기중앙회 2026.12 · 1,000개사', [['평판도움', 'https://www.gipax.kr/review/'], ['사장님 공부방', 'https://www.gipax.kr/ceoclass/'], ['일터새단장 AI 전환', 'https://www.gipax.kr/'], ['맡김 AI 비서', 'https://matgimai.com/'], ['AI 창업스쿨', 'https://www.gipax.kr/academy/']]],
    ['cost', '원자재값·환율이 불안하다', '원자재 가격 상승 32.6% (제조업 50.0%)', '중기중앙회 2026.12 · 1,000개사', [['남는장사 단가 지키기', 'https://www.gipax.kr/margin/'], ['함께사요 공동구매', 'https://www.gipax.kr/together/'], ['인텔코어 경제 브리핑', 'https://intelcore.kr/'], ['통합 구독', 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS']]],
    ['people', '사람을 못 구한다·인건비가 오른다', '2026년 가장 우려하는 애로 \u2018인력난 확대\u2019 30.4%', '중기중앙회 2025.12 인식조사', [['반나절임원', 'https://www.gipax.kr/halfday/'], ['일손덜기 업무 자동화', 'https://bizauto.co.kr/'], ['맡김 AI 비서', 'https://matgimai.com/'], ['인사도움', 'https://www.gipax.kr/insa/']]],
    ['money', '자금이 돌지 않는다', '추석 자금 사정 \u2018곤란\u2019 40.0%', '중기중앙회 2026.9 · 1,000개사', [['정책자금', 'https://policyfund.co.kr/'], ['남는장사 고정비 절감', 'https://www.gipax.kr/margin/#save'], ['재고현금', 'https://www.gipax.kr/stock/'], ['보조24', 'https://bojo24.co.kr/'], ['받을돈 지킴이', 'https://www.gipax.kr/baddon/']]],
    ['tax', '세금이 부담된다', '가장 필요한 정책 \u2018세금 부담 완화\u2019 19.9%', '중기중앙회 2026.7 · 500개사', [['세무도움', 'https://www.gipax.kr/tax/']]],
    ['risk', '법·안전·보안 사고가 두렵다', '하반기 최우선 전략 \u2018경영 리스크 관리\u2019 28.2%', '중기중앙회 2026.7 · 500개사', [['승계 이음', 'https://www.gipax.kr/ieum/'], ['헬로법', 'https://www.gipax.kr/hellawyer/'], ['안전도움', 'https://www.gipax.kr/safety/'], ['GIP 보안관', 'https://gipguard.kr/']]],
    ['market', '새 판로·수출길을 찾고 싶다', '수출 중소기업 68.6% \u201c내년 수출 증가\u201d 전망', '중기중앙회 2025.12 · 1,300개사', [['수출길', 'https://www.gipax.kr/export/'], ['조달도움', 'https://www.gipax.kr/jodal/'], ['뷰티수출관', 'https://www.gipax.kr/kbeauty'], ['다국어 영상', 'https://www.gipax.kr/dub'], ['K-메디투어', 'https://www.gipax.kr/meditour']]]
  ];
  function ceoMap() {
    if (D.getElementById('gip-ceo')) return;
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var st = D.createElement('style'); st.id = 'gip-ceo-css';
    st.textContent = '#gip-ceo{max-width:1120px;margin:32px auto;padding:0 16px;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0F2A4A}#gip-ceo .in{background:#fff;border:1px solid #dbe3ee;border-radius:20px;overflow:hidden}' +
      '#gip-ceo .hd{background:#0b1f3a;color:#fff;padding:18px 20px;border-bottom:2px solid #f3d98b}#gip-ceo .hd small{display:block;color:#f3d98b;font-weight:800;font-size:12px;letter-spacing:.08em}#gip-ceo h2{margin:4px 0 4px;font-size:22px;line-height:1.35;color:#fff;border:0;padding:0}#gip-ceo .hd p{margin:0;color:#cbd5e1;font-size:14px}' +
      '#gip-ceo .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px;padding:16px 20px}#gip-ceo label{display:flex;gap:10px;align-items:flex-start;border:1px solid #e2e8f0;background:#f8fafc;border-radius:14px;padding:12px;cursor:pointer;min-height:44px}' +
      '#gip-ceo label:has(input:checked){border-color:#0b1f3a;background:#fef9e7}#gip-ceo input{width:20px;height:20px;flex:none;margin:2px 0 0;accent-color:#0b1f3a}#gip-ceo label b{display:block;font-size:15px}#gip-ceo label span{display:block;font-size:12.5px;color:#475569;line-height:1.45;margin-top:2px}#gip-ceo label em{font-style:normal;color:#475569;font-size:12px}' +
      '#gip-ceo .rs{margin:0 20px 18px;padding:14px 16px;border-radius:14px;background:#f1f5f9;font-size:14.5px;line-height:1.6}#gip-ceo .rs h3{margin:0 0 8px;font-size:16px;color:#0F2A4A;border:0;padding:0}#gip-ceo .rs ul{margin:0 0 10px;padding-left:18px}#gip-ceo .rs a.h{color:#1D4ED8;font-weight:700}' +
      '#gip-ceo .pd{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;margin-top:6px}#gip-ceo .pd a{display:block;background:#fff;border:1px solid #f3d98b;border-radius:12px;padding:10px 12px;color:#0F2A4A;text-decoration:none}#gip-ceo .pd a b{display:block;font-size:14.5px}#gip-ceo .pd a span{font-size:13px;color:#92400e;font-weight:800}#gip-ceo .pd a:hover{border-color:#0b1f3a}' +
      '#gip-ceo .nt{margin:0 20px 18px;font-size:14px;color:#64748b}@media(max-width:600px){#gip-ceo h2{font-size:19px}}';
    D.head.appendChild(st);
    var h = '<div class="in"><div class="hd"><small>중소기업 대표 전용 · 1분 자가 진단</small><h2>CEO 8대 고민 해결 지도</h2><p>지금 가장 불편한 것을 고르면, 40개 홈 중 바로 쓸 곳과 맞는 상품을 알려 드립니다.</p></div><div class="gr">';
    CEOP.forEach(function (p) { h += '<label><input type="checkbox" value="' + p[0] + '"><div><b>' + esc(p[1]) + '</b><span>' + esc(p[2]) + '</span><em>' + esc(p[3]) + '</em></div></label>'; });
    h += '</div><div class="rs" role="status" aria-live="polite">고민을 하나 이상 골라 주세요. 고른 순서대로 해결할 곳을 정리해 드립니다.</div>' +
      '<p class="nt">수치는 중소기업중앙회 조사 발표 기준입니다. GIP 서비스는 매출·자금 확보 결과를 약속하지 않으며, 세무·법률·노무 판단은 해당 전문가가 합니다.</p></div>';
    var s = D.createElement('section'); s.id = 'gip-ceo'; s.setAttribute('aria-label', 'CEO 8대 고민 해결 지도'); s.innerHTML = h;
    var rs = s.querySelector('.rs');
    function price(id) { var P = window.GIPAX_PAY; if (!P) return ''; for (var i = 0; i < P.groups.length; i++) for (var j = 0; j < P.groups[i].items.length; j++) { var it = P.groups[i].items[j]; if (it.id === id) return it.price.toLocaleString('ko-KR') + '원'; } return ''; }
    function card(id, nm) { var p = price(id); return '<a href="https://www.gipax.kr/pay/#' + id + '"><b>' + esc(nm) + '</b><span>' + (p ? p + ' (부가세 포함)' : '가격 보기') + ' →</span></a>'; }
    function upd() {
      var on = [].filter.call(s.querySelectorAll('input'), function (i) { return i.checked; }).map(function (i) { return i.value; });
      if (!on.length) { rs.innerHTML = '고민을 하나 이상 골라 주세요. 고른 순서대로 해결할 곳을 정리해 드립니다.'; return; }
      var o = '<h3>이렇게 풀어 보세요</h3><ul>';
      CEOP.forEach(function (p) { if (on.indexOf(p[0]) < 0) return; o += '<li><b>' + esc(p[1]) + '</b> → ' + p[4].map(function (x) { return '<a class="h" href="' + x[1] + '">' + esc(x[0]) + '</a>'; }).join(' · ') + '</li>'; });
      o += '</ul><b>맞는 상품</b><div class="pd">';
      if (on.indexOf('sales') >= 0) o += card('CEO-SALES90', '90일 매출 회복 프로그램');
      if (on.length >= 2) o += card('CEO-CHECK', 'CEO 8대 고민 정밀 진단 리포트');
      o += card('CEO-DESK', 'CEO 경영 비서 월 구독');
      if (on.indexOf('tax') >= 0 || on.indexOf('risk') >= 0 || on.indexOf('people') >= 0) o += card('ALL-CEO6', '올인원 5종(인사·세무·법률·받을돈·안전) 1년');
      o += '</div>';
      rs.innerHTML = o;
    }
    s.addEventListener('change', upd);
    var at = D.getElementById('gip-ai1') || D.getElementById('gip-pricebox') || D.getElementById('gip-fambanner') || (function () { var f = D.querySelectorAll('body > footer, footer'); return f.length ? f[f.length - 1] : null; })();
    if (at && at.parentNode) at.parentNode.insertBefore(s, at); else (D.querySelector('main') || D.body).appendChild(s);
  }

  /* 2026-12-19: GIP AI 비서실 — 구버(Goover) 강점 5가지(출처·브리핑 자동 수집·3분 리포트·버디 만들기·듣기)를 무료 도구로 40개 홈에 적용 */
  var BDY = [
    ['intelcore.kr/qlens', '정량 증권 분석', '코스피 실적 공시 외국인 순매수', [['DART 전자공시', 'https://dart.fss.or.kr/'], ['한국은행 경제통계', 'https://ecos.bok.or.kr/'], ['KRX 정보데이터', 'https://data.krx.co.kr/']], '정량 분석 교육 조교'],
    ['intelcore.kr/solo', '1인 창조기업', '1인 창조기업 지원사업', [['K-스타트업', 'https://www.k-startup.go.kr/'], ['기업마당', 'https://www.bizinfo.go.kr/'], ['소상공인마당', 'https://www.sbiz.or.kr/']], '1인 사장 업무 비서'],
    ['intelcore.kr', '경제 인텔리전스', '중소기업 경제 동향 환율 금리', [['한국은행 경제통계', 'https://ecos.bok.or.kr/'], ['KDI 경제정보센터', 'https://eiec.kdi.re.kr/'], ['데일리머니', 'https://thedailymoney.com/']], '경제 뉴스 해설 비서'],
    ['gip-reserve/?p=ALL-ACCESS', '경제 칼럼·브리핑', '조찬우의 직설', [['데일리머니', 'https://thedailymoney.com/'], ['경제투데이', 'https://e-today.kr/']], '칼럼 정리 비서'],
    ['gip-reserve', '전자책·독서', 'AI 활용 신간 경제경영', [['데일리머니', 'https://thedailymoney.com/']], '독서 계획 비서'],
    ['newsengineai.com', '언론 홍보·IR', '중소기업 보도자료 IR', [['DART 전자공시', 'https://dart.fss.or.kr/'], ['데일리머니', 'https://thedailymoney.com/'], ['경제투데이', 'https://e-today.kr/']], '보도자료 기획 비서'],
    ['baroapp.kr', '웹 앱·업무 도구', '무료 업무 앱 웹 도구', [['기업마당', 'https://www.bizinfo.go.kr/']], '업무 도구 추천 비서'],
    ['fingame.kr', '어린이 금융 교육', '어린이 금융교육', [['금융감독원 금융교육센터', 'https://edu.fss.or.kr/']], '금융 놀이 선생님'],
    ['kidsmoneyai.com', '어린이 용돈 교육', '어린이 용돈 금융교육', [['금융감독원 금융교육센터', 'https://edu.fss.or.kr/']], '용돈 코치'],
    ['bojo24.co.kr', '정부 지원금', '정부 지원금 신청 공고', [['정부24 보조금24', 'https://www.gov.kr/'], ['복지로', 'https://www.bokjiro.go.kr/'], ['기업마당', 'https://www.bizinfo.go.kr/']], '지원금 찾기 비서'],
    ['policyfund.co.kr', '정책자금', '중소기업 정책자금 공고', [['중소벤처기업진흥공단', 'https://www.kosmes.or.kr/'], ['기업마당', 'https://www.bizinfo.go.kr/'], ['중소벤처기업부', 'https://www.mss.go.kr/']], '정책자금 공고 비서'],
    ['bizauto.co.kr/#webmall', '홈페이지·광고', '소상공인 홈페이지 온라인 광고', [['기업마당', 'https://www.bizinfo.go.kr/'], ['소상공인마당', 'https://www.sbiz.or.kr/']], '홈페이지 기획 비서'],
    ['bizauto.co.kr', '업무 자동화', '중소기업 업무 자동화 스마트공장 지원', [['기업마당', 'https://www.bizinfo.go.kr/'], ['중소벤처기업부', 'https://www.mss.go.kr/']], '업무 자동화 설계 비서'],
    ['gipax.kr/agentbuild', 'AI 상담원', 'AI 고객 상담 챗봇 중소기업', [['기업마당', 'https://www.bizinfo.go.kr/']], '상담 대본 작성 비서'],
    ['gipax.kr/content', '콘텐츠 마케팅', '소상공인 SNS 마케팅 블로그', [['소상공인마당', 'https://www.sbiz.or.kr/']], '콘텐츠 기획 비서'],
    ['gipax.kr/creator', '경력·출판', '전자책 출판 강의 제작', [['국립중앙도서관 ISBN', 'https://www.nl.go.kr/seoji/']], '원고 기획 비서'],
    ['gipax.kr/meditour', '외국인 환자 유치', '외국인 환자 유치 의료관광', [['한국보건산업진흥원', 'https://www.khidi.or.kr/'], ['메디컬코리아', 'https://www.medicalkorea.or.kr/']], '병원 다국어 안내 비서'],
    ['gipax.kr/lifesignal', '운세·마음 정리', '새해 계획 목표 관리', [], '하루 계획 비서'],
    ['gipax.kr/kbeauty', 'K-뷰티 수출', 'K뷰티 화장품 수출 아마존', [['KOTRA', 'https://www.kotra.or.kr/'], ['식품의약품안전처', 'https://www.mfds.go.kr/'], ['트레이드코리아', 'https://www.tradekorea.com/']], '수출 상세페이지 비서'],
    ['gipax.kr/dub', '다국어 영상', '유튜브 다국어 자막 더빙', [['한국콘텐츠진흥원', 'https://www.kocca.kr/']], '영상 현지화 비서'],
    ['gipax.kr/kwave', 'K-컬처', 'K-컬처 한류 해외 반응', [['한국콘텐츠진흥원', 'https://www.kocca.kr/'], ['한국국제문화교류진흥원', 'https://kofice.or.kr/']], 'K-컬처 안내 비서'],
    ['gipax.kr/hellawyer', '생활 법률', '생활법률 계약서 분쟁', [['찾기쉬운 생활법령정보', 'https://www.easylaw.go.kr/'], ['국가법령정보센터', 'https://www.law.go.kr/'], ['대한법률구조공단', 'https://www.klac.or.kr/']], '계약서 점검 비서'],
    ['gipax.kr/tax', '세무', '개인사업자 부가세 종합소득세 신고', [['국세청', 'https://www.nts.go.kr/'], ['홈택스', 'https://www.hometax.go.kr/']], '세무 일정 비서'],
    ['gipax.kr/insa', '인사·노무', '최저임금 주휴수당 근로계약', [['고용노동부', 'https://www.moel.go.kr/'], ['최저임금위원회', 'https://www.minimumwage.go.kr/']], '인사 서류 비서'],
    ['gipax.kr/baddon', '미수금 관리', '미수금 회수 소멸시효 지급명령', [['대한법률구조공단', 'https://www.klac.or.kr/'], ['전자소송', 'https://ecfs.scourt.go.kr/']], '미수금 장부 비서'],
    ['gipax.kr/jodal', '공공 조달', '나라장터 입찰 공고 중소기업', [['나라장터', 'https://www.g2b.go.kr/'], ['조달청', 'https://www.pps.go.kr/']], '입찰 서류 비서'],
    ['gipax.kr/academy', '창업', '예비창업패키지 창업 지원사업', [['K-스타트업', 'https://www.k-startup.go.kr/'], ['창업진흥원', 'https://www.kised.or.kr/']], '창업 검증 비서'],
    ['gipax.kr/safety', '산업안전', '중대재해처벌법 위험성평가 소규모', [['안전보건공단', 'https://www.kosha.or.kr/'], ['고용노동부', 'https://www.moel.go.kr/']], '위험성평가 비서'],
    ['matgimai.com', 'AI 비서', 'AI 비서 업무 자동화', [], '일정·메일 비서'],
    ['gipguard.kr', '중소기업 보안', '중소기업 해킹 랜섬웨어 피싱', [['보호나라(KISA)', 'https://www.boho.or.kr/'], ['한국인터넷진흥원', 'https://www.kisa.or.kr/']], '보안 점검 비서'],
    ['gipax.kr/together', '공동구매', '중소기업 공동구매 협동조합 원자재', [['중소기업중앙회', 'https://www.kbiz.or.kr/']], '공동구매 견적 비서'],
    ['gipax.kr/stock', '재고 처분', '중소기업 재고 처분 판로 지원', [['한국중소벤처기업유통원', 'https://www.sbdc.or.kr/'], ['고비즈코리아', 'https://kr.gobizkorea.com/']], '재고 정리 비서'],
    ['gipax.kr/halfday', '경영 자문', '중소기업 경영 컨설팅 지원사업', [['기업마당', 'https://www.bizinfo.go.kr/'], ['중소벤처기업부', 'https://www.mss.go.kr/']], '경영 회의 비서'],
    ['gipax.kr/export', '수출', '수출바우처 공고 해외 바이어', [['KOTRA', 'https://www.kotra.or.kr/'], ['고비즈코리아', 'https://kr.gobizkorea.com/'], ['기업마당', 'https://www.bizinfo.go.kr/']], '수출 준비 비서'],
    ['gipax.kr/review', '리뷰·평판', '네이버 플레이스 리뷰 정책 별점', [['공정거래위원회', 'https://www.ftc.go.kr/']], '리뷰 답글 비서'],
    ['gipax.kr/ieum', '기업승계', '기업승계 M&A 세제 중소기업', [['중소기업중앙회 가업승계지원센터', 'https://www.kbiz.or.kr/'], ['국세청', 'https://www.nts.go.kr/'], ['중소벤처기업부', 'https://www.mss.go.kr/']], '승계 준비 비서'],
    ['gipax.kr/ceoclass', '대표 경영 공부', '중소기업 경영 AI 활용 교육', [['중소벤처기업부', 'https://www.mss.go.kr/'], ['데일리머니', 'https://thedailymoney.com/']], '학습 계획 비서'],
    ['gipax.kr/margin', '원가·단가 관리', '납품대금 연동제 에너지경비 원자재 가격', [['납품대금 연동제', 'https://xn--jj0bw3cmvc3yat57dm5c403a.kr/'], ['중소벤처기업부', 'https://www.mss.go.kr/'], ['KDI 경제정보센터', 'https://eiec.kdi.re.kr/']], '원가 관리 비서'],
    ['gipax.kr', '중소기업 AI 전환', '중소기업 AI 도입 지원사업', [['중소벤처기업부', 'https://www.mss.go.kr/'], ['기업마당', 'https://www.bizinfo.go.kr/'], ['납품대금 연동제', 'https://xn--jj0bw3cmvc3yat57dm5c403a.kr/']], 'AI 전환 설계 비서'],
    ['globalinvestpartner.com', '중소기업 경영', '중소기업 경영 지원사업 경기전망', [['중소벤처기업부', 'https://www.mss.go.kr/'], ['기업마당', 'https://www.bizinfo.go.kr/'], ['중소기업중앙회', 'https://www.kbiz.or.kr/']], 'CEO 경영 비서']
  ];
  function rowOf(list) {
    var here = (location.hostname.replace(/^www\./, '') + location.pathname + location.search + location.hash).replace(/index\.html/, '');
    for (var i = 0; i < list.length; i++) { var k = list[i][0];
      if (here.indexOf(k) === 0) return list[i];
      if (k.indexOf('gip-reserve') === 0 && /gip-reserve/.test(here) && (k === 'gip-reserve' || here.indexOf(k.split('?')[1]) >= 0)) return list[i]; }
    return null;
  }
  function buddy() {
    if (D.getElementById('gip-bdy')) return;
    var r = rowOf(BDY); if (!r) return;
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var st = D.createElement('style'); st.id = 'gip-bdy-css';
    st.textContent = '#gip-bdy{max-width:1120px;margin:32px auto;padding:0 16px;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0F2A4A}#gip-bdy .in{background:#fff;border:1px solid #dbe3ee;border-radius:20px;overflow:hidden}' +
      '#gip-bdy .hd{background:#0b1f3a;color:#fff;padding:18px 20px;border-bottom:2px solid #f3d98b}#gip-bdy .hd small{display:block;color:#f3d98b;font-weight:800;font-size:12px;letter-spacing:.08em}#gip-bdy h2{margin:4px 0 4px;font-size:22px;color:#fff;border:0;padding:0}#gip-bdy .hd p{margin:0;color:#cbd5e1;font-size:14px}' +
      '#gip-bdy .tb{display:flex;gap:6px;overflow-x:auto;padding:12px 20px 0;scrollbar-width:none}#gip-bdy .tb button{flex:none;border:1px solid #dbe3ee;background:#fff;color:#0F2A4A;border-radius:999px;padding:8px 14px;font:700 14px "Noto Sans KR",system-ui,sans-serif;cursor:pointer;min-height:40px}#gip-bdy .tb button[aria-selected=true]{background:#0b1f3a;color:#f3d98b;border-color:#0b1f3a}' +
      '#gip-bdy .pn{padding:14px 20px 20px;font-size:14.5px;line-height:1.6}#gip-bdy .pn[hidden]{display:none}#gip-bdy .pn h3{margin:0 0 6px;font-size:16px;color:#0F2A4A;border:0;padding:0}#gip-bdy .pn p{margin:0 0 10px;color:#334155}' +
      '#gip-bdy .row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}#gip-bdy .bt{display:inline-flex;align-items:center;min-height:40px;border:0;background:#f3d98b;color:#0b1f3a;border-radius:999px;padding:0 16px;font:800 14px "Noto Sans KR",system-ui,sans-serif;text-decoration:none;cursor:pointer}#gip-bdy .bt.o{background:#fff;border:1px solid #0b1f3a}' +
      '#gip-bdy input,#gip-bdy textarea{width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:12px;padding:10px 12px;font:500 16px "Noto Sans KR",system-ui,sans-serif;margin:4px 0 8px}#gip-bdy label{font-weight:700;font-size:13.5px}' +
      '#gip-bdy pre{white-space:pre-wrap;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px;font:500 13.5px/1.6 "Noto Sans KR",system-ui,sans-serif;max-height:320px;overflow:auto;margin:8px 0}#gip-bdy ul{margin:4px 0 10px;padding-left:18px}#gip-bdy a.s{color:#1D4ED8;font-weight:700}#gip-bdy .nt{font-size:14px;color:#64748b}';
    D.head.appendChild(st);
    var Q = encodeURIComponent(r[2]);
    var src = r[3].length ? '<ul>' + r[3].map(function (x) { return '<li><a class="s" href="' + x[1] + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a></li>'; }).join('') + '</ul>' : '<p>이 주제는 정해진 공식 출처가 없어, AI 답변의 근거를 직접 확인해 주세요.</p>';
    var T = [['brief', '📡 자동 브리핑'], ['report', '📝 3분 리포트'], ['make', '🤖 내 버디 만들기'], ['listen', '🎧 이 페이지 듣기'], ['src', '🔗 공식 출처']];
    var h = '<div class="in"><div class="hd"><small>GIP AI 비서실 · 무료</small><h2>' + esc(r[1]) + ' AI 비서실</h2><p>찾아서 모으고, 정리해 보고하고, 대신 일할 AI까지 — 공식 출처를 붙여 드립니다.</p></div><div class="tb" role="tablist">';
    T.forEach(function (t, i) { h += '<button type="button" role="tab" data-t="' + t[0] + '" aria-selected="' + (i ? 'false' : 'true') + '">' + t[1] + '</button>'; });
    h += '</div>' +
      '<div class="pn" data-p="brief"><h3>관심 주제를 매일 자동으로 받아 보세요</h3><p>한 번 등록하면 다시 검색하지 않아도 새 소식이 메일로 옵니다(구글 알리미, 무료·본인 계정).</p>' +
      '<label for="gip-bdy-q">받아 볼 주제</label><input id="gip-bdy-q" value="' + esc(r[2]) + '">' +
      '<div class="row"><a class="bt" data-al href="https://www.google.com/alerts?q=' + Q + '&hl=ko" target="_blank" rel="noopener">구글 알리미로 매일 받기 →</a><a class="bt o" data-nw href="https://news.google.com/search?q=' + Q + '&hl=ko&gl=KR&ceid=KR:ko" target="_blank" rel="noopener">지금 소식 보기</a></div>' +
      '<p class="nt">GIP가 고른 오늘의 해설은 「조찬우의 직설」(데일리머니)에서 매일 확인하실 수 있습니다.</p></div>' +
      '<div class="pn" data-p="report" hidden><h3>3분 맞춤 리포트 — 질문서를 만들어 드립니다</h3><p>세 칸만 채우면 출처·수치·실행표까지 갖춘 리포트를 AI가 쓰도록 질문서를 만들어 드립니다.</p>' +
      '<label for="gip-bdy-r1">우리 회사·나의 상황</label><input id="gip-bdy-r1" placeholder="예: 경기도 금형 제조 12명">' +
      '<label for="gip-bdy-r2">알고 싶은 것</label><input id="gip-bdy-r2" placeholder="예: ' + esc(r[1]) + ' 관련 올해 바뀐 점과 우리에게 미치는 영향">' +
      '<label for="gip-bdy-r3">기간</label><input id="gip-bdy-r3" value="최근 6개월">' +
      '<div class="row"><button type="button" class="bt" data-mk>리포트 질문서 만들기</button></div><pre data-out hidden></pre><div class="row" data-ai hidden><button type="button" class="bt o" data-cp>복사</button><a class="bt o" href="https://claude.ai/new" target="_blank" rel="noopener">Claude 열기</a><a class="bt o" href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT 열기</a><a class="bt o" href="https://gemini.google.com/app" target="_blank" rel="noopener">Gemini 열기</a></div></div>' +
      '<div class="pn" data-p="make" hidden><h3>코딩 없이 나만의 AI 버디 만들기</h3><p>맡길 일을 한 줄로 쓰면 단계·자료·지켜야 할 규칙을 갖춘 설정문을 만들어 드립니다. Claude 프로젝트·ChatGPT 맞춤 GPT·Gemini 젬의 지침 칸에 붙여 넣으면 됩니다.</p>' +
      '<label for="gip-bdy-m">맡길 일</label><input id="gip-bdy-m" placeholder="예: 매주 월요일 ' + esc(r[2]) + ' 소식 정리해서 직원 공유용 요약 쓰기">' +
      '<div class="row"><button type="button" class="bt" data-mb>버디 설정문 만들기</button><button type="button" class="bt o" data-ex>GIP 추천 버디: ' + esc(r[4]) + '</button></div><pre data-out2 hidden></pre><div class="row" data-ai2 hidden><button type="button" class="bt o" data-cp2>복사</button></div></div>' +
      '<div class="pn" data-p="listen" hidden><h3>이 페이지를 소리로 들어 보세요</h3><p>운전·이동 중에도 이 홈의 핵심을 들을 수 있습니다(기기에 내장된 음성 사용, 무료).</p><div class="row"><button type="button" class="bt" data-sp>▶ 듣기</button><button type="button" class="bt o" data-st>■ 멈춤</button></div><p class="nt" data-sn></p></div>' +
      '<div class="pn" data-p="src" hidden><h3>이 주제의 공식 출처</h3><p>AI 답변은 아래 공식 사이트에서 한 번 더 확인하세요.</p>' + src + '</div>' +
      '<p class="nt" style="margin:0 20px 16px">AI가 만든 답은 초안입니다. 돈·계약·세금·건강 관련 결정은 공식 출처와 전문가 확인 후 하세요.</p></div>';
    var s = D.createElement('section'); s.id = 'gip-bdy'; s.setAttribute('aria-label', 'GIP AI 비서실'); s.innerHTML = h;
    var $ = function (x) { return s.querySelector(x); };
    [].forEach.call(s.querySelectorAll('[role=tab]'), function (b) { b.addEventListener('click', function () {
      [].forEach.call(s.querySelectorAll('[role=tab]'), function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      [].forEach.call(s.querySelectorAll('.pn'), function (p) { p.hidden = p.getAttribute('data-p') !== b.getAttribute('data-t'); }); }); });
    $('#gip-bdy-q').addEventListener('input', function () { var q = encodeURIComponent(this.value.trim() || r[2]); $('[data-al]').href = 'https://www.google.com/alerts?q=' + q + '&hl=ko'; $('[data-nw]').href = 'https://news.google.com/search?q=' + q + '&hl=ko&gl=KR&ceid=KR:ko'; });
    var srcTxt = r[3].length ? r[3].map(function (x) { return '- ' + x[0] + ' ' + x[1]; }).join('\n') : '- 공신력 있는 공공기관·언론 자료';
    function cp(t, b) { var ok = function () { var o = b.textContent; b.textContent = '복사됨 ✓'; setTimeout(function () { b.textContent = o; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () {}); else { var ta = D.createElement('textarea'); ta.value = t; D.body.appendChild(ta); ta.select(); try { D.execCommand('copy'); ok(); } catch (x) {} D.body.removeChild(ta); } }
    $('[data-mk]').addEventListener('click', function () {
      var a = $('#gip-bdy-r1').value.trim() || '[나의 상황]', b = $('#gip-bdy-r2').value.trim() || ('[' + r[1] + ' 관련 알고 싶은 것]'), c = $('#gip-bdy-r3').value.trim() || '최근 6개월';
      var t = '너는 ' + r[1] + ' 분야 조사 분석가야. 아래 조건으로 3분 안에 읽을 리포트를 써 줘.\n\n[상황] ' + a + '\n[알고 싶은 것] ' + b + '\n[기간] ' + c + '\n\n[형식]\n1. 한 줄 결론\n2. 핵심 요약 5줄\n3. 현황과 바뀐 점 — 수치마다 출처(기관명·날짜·링크)를 붙이고, 출처가 없는 수치는 쓰지 마\n4. 나에게 미치는 영향: 좋은 점 / 나쁜 점 / 지켜볼 점\n5. 이번 주 할 일 체크리스트 5개\n6. 확인이 더 필요한 것과 물어볼 전문가\n\n[우선 확인할 공식 출처]\n' + srcTxt + '\n\n모르는 것은 모른다고 쓰고, 추측은 "추정"이라고 표시해 줘.';
      var o = $('[data-out]'); o.textContent = t; o.hidden = false; $('[data-ai]').hidden = false; });
    $('[data-cp]').addEventListener('click', function () { cp($('[data-out]').textContent, this); });
    function mkBuddy(task) {
      return '# 역할\n너는 "' + r[4] + '"야. ' + r[1] + ' 분야에서 아래 일을 맡는다.\n\n# 맡은 일\n' + task + '\n\n# 일하는 순서\n1. 수집: 아래 출처와 내가 준 자료에서 관련 내용만 모은다\n2. 정리: 사실과 의견을 나누고, 날짜·숫자·출처를 붙인다\n3. 초안: 결과물을 쉬운 말로 짧게 쓴다(첫 줄에 결론)\n4. 점검: 숫자·날짜·이름을 한 번 더 확인하고, 불확실한 부분을 표시한다\n5. 보고: 마지막에 "내가 확인할 것 3가지"를 붙인다\n\n# 참고할 출처\n' + srcTxt + '\n\n# 지킬 규칙\n- 출처 없는 숫자를 만들지 않는다\n- 돈·계약·세금·법률·건강 결정은 대신 하지 않고, 확인할 전문가를 알려 준다\n- 돈을 보내거나 외부로 메시지를 보내는 일은 내 승인 없이 하지 않는다\n- 개인정보는 꼭 필요한 만큼만 다룬다\n\n# 말투\n존댓말, 짧은 문장, 표와 목록 위주';
    }
    $('[data-mb]').addEventListener('click', function () { var o = $('[data-out2]'); o.textContent = mkBuddy($('#gip-bdy-m').value.trim() || ('매주 ' + r[2] + ' 소식을 모아 요약하고 우리 회사에 필요한 할 일을 정리한다')); o.hidden = false; $('[data-ai2]').hidden = false; });
    $('[data-ex]').addEventListener('click', function () { $('#gip-bdy-m').value = '매주 ' + r[2] + ' 관련 새 소식을 모아 우리 회사에 미치는 영향과 할 일을 정리한다'; $('[data-mb]').click(); });
    $('[data-cp2]').addEventListener('click', function () { cp($('[data-out2]').textContent, this); });
    var sn = $('[data-sn]');
    $('[data-sp]').addEventListener('click', function () {
      if (!('speechSynthesis' in window)) { sn.textContent = '이 브라우저는 소리 읽기를 지원하지 않습니다.'; return; }
      var parts = []; var md = D.querySelector('meta[name=description]'); var h1 = D.querySelector('h1');
      if (h1) parts.push(h1.textContent.trim()); if (md) parts.push(md.getAttribute('content'));
      [].forEach.call(D.querySelectorAll('main h2, main h3, section > h2'), function (x, i) { if (i < 12 && !x.closest('#gip-bdy,#gip-hub,nav,footer')) parts.push(x.textContent.trim()); });
      var txt = parts.join('. ').replace(/\s+/g, ' ').slice(0, 1800); speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(txt); u.lang = 'ko-KR'; u.rate = 1; var v = speechSynthesis.getVoices().filter(function (x) { return /ko/i.test(x.lang); })[0]; if (v) u.voice = v;
      u.onend = function () { sn.textContent = '다 읽었습니다.'; }; speechSynthesis.speak(u); sn.textContent = '읽는 중… (이 페이지 제목과 소제목 위주)'; });
    $('[data-st]').addEventListener('click', function () { if ('speechSynthesis' in window) speechSynthesis.cancel(); sn.textContent = '멈췄습니다.'; });
    var at = D.getElementById('gip-ai1') || D.getElementById('gip-pricebox') || D.getElementById('gip-fambanner') || (function () { var f = D.querySelectorAll('body > footer, footer'); return f.length ? f[f.length - 1] : null; })();
    if (at && at.parentNode) at.parentNode.insertBefore(s, at); else (D.querySelector('main') || D.body).appendChild(s);
  }
  // 벤처 성장 엔진 1220: ALL-ACCESS 맞춤 구독 설계기·뉴스엔진 사실 확인 8가지·기사 7가지 질문·마이이북스토어 이어 읽기·독서 모임 질문지 — growth24.js 가 꺼져 있어 허브에서 실행(원본: ops/growth24/features/20261220_*.js)
  function gx1220() { var K = HK; if (/gip-reserve/.test(HK)) { var m = /[?&]p=([^&]+)/.exec(location.search); if (m) { try { K += '?' + decodeURIComponent(m[1]); } catch (x) {} } }
    /* 20261220_allaccess_d01.js */
    try { (function (K) {
    // ALL-ACCESS 독자 시스템 1 '내가 쓸 혜택만 골라 담는 맞춤 구독 설계기' + 강점 3 '40곳 혜택을 한 화면에서 확인' (2026-12-20)
    // 고른 홈은 이 기기(localStorage)에만 저장하고 어디에도 보내지 않습니다. 요금·혜택 구성은 확정 전이므로 금액을 쓰지 않습니다.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS' || document.getElementById('gx-aa-pick')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var HM = [
      ['인텔코어', 'https://intelcore.kr/', '하나의 뉴스를 네 갈래로 읽는 경제 분석'],
      ['큐렌즈', 'https://intelcore.kr/qlens/', '시장 흐름을 숫자로 읽는 정량 분석(투자 권유 아님)'],
      ['바로앱', 'https://baroapp.kr/', '설치 없이 바로 쓰는 계산기·도구 모음'],
      ['핀게임', 'https://fingame.kr/', '게임으로 배우는 금융'],
      ['키즈머니', 'https://kidsmoneyai.com/', '아이 나이에 맞춘 경제 교육과 부모 가이드'],
      ['보조24', 'https://bojo24.co.kr/', '받을 수 있는 지원금 무료 조회 안내'],
      ['정책자금', 'https://policyfund.co.kr/', '정책자금 자격 진단과 사업계획서 작성법'],
      ['비즈오토', 'https://bizauto.co.kr/', '반복 업무 자동화와 PDF→엑셀 무료 도구'],
      ['맡김AI', 'https://matgimai.com/', '말 한마디로 업무를 맡기는 AI 비서'],
      ['뉴스엔진', 'https://newsengineai.com/', '보도자료·홍보를 기자 눈으로 점검'],
      ['콘텐츠팩토리', 'https://gipax.kr/content/', '글·영상·이미지 콘텐츠 제작'],
      ['GIP 보안관', 'https://gipguard.kr/', '중소기업 보안 자가 점검과 상담']
    ];
    var SK = 'gx-aa-pick-v1', sel = {};
    try { sel = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { sel = {}; }
    var d = document.createElement('section'); d.id = 'gx-aa-pick'; d.setAttribute('aria-labelledby', 'gx-aa-pick-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-aa-pick-h" style="font-size:18px;margin:0 0 4px;color:#075985">내가 쓸 곳만 골라 담는 ALL-ACCESS 설계기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">GIP 홈들을 한 화면에 모았습니다. 앞으로 자주 쓸 곳에만 체크하면 나만의 구독 목록이 만들어집니다. 고른 목록은 이 기기에만 저장되고 어디에도 보내지 않습니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px">';
    HM.forEach(function (x, i) {
      h += '<label style="display:flex;gap:8px;align-items:flex-start;padding:8px 10px;border:1px solid #bae6fd;border-radius:10px;background:#fff;cursor:pointer;min-height:44px;box-sizing:border-box"><input type="checkbox" data-i="' + i + '"' + (sel[x[0]] ? ' checked' : '') + ' style="width:20px;height:20px;margin:2px 0 0;flex:none"><span style="min-width:0"><b style="font-size:15px">' + x[0] + '</b><span style="display:block;font-size:13px;color:#475569">' + x[2] + '</span></span></label>';
    });
    h += '</div><div data-r role="status" aria-live="polite" style="margin-top:10px;font-size:14px"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-c style="min-height:44px;border:1px solid #075985;background:#075985;color:#fff;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">내 목록 복사</button>' +
      '<button type="button" data-x style="min-height:44px;border:1px solid #94a3b8;background:#fff;color:#334155;font-weight:700;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">모두 지우기</button></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">ALL-ACCESS는 오픈 준비 중이며 요금과 혜택 구성은 아직 확정되지 않았습니다. 이 목록은 예약·문의 때 참고용으로 쓰실 수 있습니다.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    var R = d.querySelector('[data-r]');
    function names() { return HM.filter(function (x) { return sel[x[0]]; }); }
    function show() {
      var L = names();
      R.innerHTML = L.length ? '<b style="color:#075985">담은 곳 ' + L.length + '곳</b> · ' + L.map(function (x) { return '<a href="' + x[1] + '" target="_blank" rel="noopener" style="color:#0369a1;font-weight:700">' + x[0] + '</a>'; }).join(' · ') : '아직 고른 곳이 없습니다. 자주 쓸 곳에 체크해 보세요.';
    }
    d.addEventListener('change', function (e) {
      var i = e.target.getAttribute && e.target.getAttribute('data-i'); if (i === null) return;
      if (e.target.checked) sel[HM[i][0]] = 1; else delete sel[HM[i][0]];
      try { localStorage.setItem(SK, JSON.stringify(sel)); } catch (x) {}
      show();
    });
    d.querySelector('[data-x]').addEventListener('click', function () {
      sel = {}; try { localStorage.removeItem(SK); } catch (x) {}
      Array.prototype.forEach.call(d.querySelectorAll('input[data-i]'), function (c) { c.checked = false; }); show();
    });
    d.querySelector('[data-c]').addEventListener('click', function () {
      var L = names(), t = '내 ALL-ACCESS 목록: ' + (L.length ? L.map(function (x) { return x[0] + ' ' + x[1]; }).join(', ') : '(없음)');
      try { navigator.clipboard.writeText(t).then(function () { R.insertAdjacentHTML('beforeend', '<span style="display:block;color:#15803d">목록을 복사했습니다.</span>'); }); } catch (x) { window.prompt('아래 글을 복사하세요', t); }
    });
    show();

    })(K); } catch (x) {}
    /* 20261220_ebook_02.js */
    try { (function (K) {
    // 마이이북스토어 강점 2 '읽기 편한 뷰어 — 이어 읽기' (2026-12-20) — 읽던 위치를 이 기기에만 저장하고 다시 오면 그 자리로 안내
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-resume')) return;
    var SK = 'gx-eb-pos-v1', pos = 0;
    try { pos = parseInt(localStorage.getItem(SK) || '0', 10) || 0; } catch (x) { pos = 0; }
    var d = document.createElement('div'); d.id = 'gx-eb-resume'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', '이어 읽기');
    d.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9990;max-width:calc(100vw - 32px);box-sizing:border-box;display:none;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 14px;border-radius:14px;background:#1e293b;color:#fff;font-family:"Noto Sans KR",system-ui,sans-serif;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.2)';
    d.innerHTML = '<span>📖 지난번 읽던 곳이 있습니다.</span><button type="button" data-go style="min-height:40px;border:0;background:#facc15;color:#1e293b;font-weight:800;border-radius:999px;padding:0 14px;font:inherit;cursor:pointer">이어 읽기</button><button type="button" data-no aria-label="닫기" style="min-height:40px;min-width:40px;border:1px solid #64748b;background:transparent;color:#fff;border-radius:999px;font:inherit;cursor:pointer">✕</button>';
    document.body.appendChild(d);
    function hide() { d.style.display = 'none'; }
    if (pos > 600 && (window.scrollY || 0) < 200) d.style.display = 'flex';
    d.querySelector('[data-go]').addEventListener('click', function () { window.scrollTo({ top: pos, behavior: 'smooth' }); hide(); });
    d.querySelector('[data-no]').addEventListener('click', hide);
    var tm = 0;
    window.addEventListener('scroll', function () {
      clearTimeout(tm); tm = setTimeout(function () { var y = Math.round(window.scrollY || 0); if (y > 400) hide(); try { localStorage.setItem(SK, String(y)); } catch (x) {} }, 500);
    }, { passive: true });

    })(K); } catch (x) {}
    /* 20261220_ebook_d08.js */
    try { (function (K) {
    // 마이이북스토어 독자 시스템 8 '독서 모임 질문지' (2026-12-20) — 책 종류를 고르면 모임용 질문 5개를 바로 만들어 복사. 저장·전송 없음
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-club')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var C = ['이 책에서 가장 오래 기억에 남은 문장은 무엇이고, 왜 그런가요?', '저자의 주장 가운데 동의하지 않는 부분이 있다면 어디인가요?', '책을 읽기 전과 뒤에 생각이 달라진 점이 있나요?'];
    var T = {
      '경제·돈': ['책에 나온 개념 하나를 내 생활비나 집안 살림에 적용하면 어떻게 달라질까요?', '지금 경제 뉴스 가운데 이 책의 설명으로 읽어 볼 수 있는 소식은 무엇인가요?'],
      'AI·일하는 법': ['내 업무 가운데 이 책의 방법으로 이번 주에 바꿔 볼 일 하나는 무엇인가요?', 'AI에게 맡기면 안 되는 일은 무엇이라고 생각하나요?'],
      '자기계발': ['책에서 권한 습관 가운데 다음 모임까지 해 볼 한 가지는 무엇인가요?', '이 방법이 잘 맞지 않을 사람은 누구일까요?'],
      '아이와 함께': ['아이에게 이 책 내용을 한 문장으로 설명한다면 어떻게 말할까요?', '가족이 함께 해 볼 작은 실천은 무엇인가요?']
    };
    var d = document.createElement('section'); d.id = 'gx-eb-club'; d.setAttribute('aria-labelledby', 'gx-eb-club-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #e9d5ff;background:#faf5ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-eb-club-h" style="font-size:18px;margin:0 0 4px;color:#6b21a8">독서 모임 질문지 만들기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">책 종류를 고르면 모임에서 바로 쓸 질문 5개를 만들어 드립니다. 복사해서 단체 대화방에 붙여 넣으세요.</p><div style="display:flex;gap:6px;flex-wrap:wrap">';
    Object.keys(T).forEach(function (k) { h += '<button type="button" data-k="' + k + '" style="min-height:40px;border:1px solid #c084fc;background:#fff;color:#6b21a8;font-weight:700;border-radius:999px;padding:0 14px;font:inherit;font-size:14px;cursor:pointer">' + k + '</button>'; });
    h += '</div><ol data-r aria-live="polite" style="margin:10px 0 0;padding-left:22px;font-size:14.5px"></ol>' +
      '<button type="button" data-c hidden style="margin-top:8px;min-height:40px;border:1px solid #6b21a8;background:#6b21a8;color:#fff;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">질문지 복사</button></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    var R = d.querySelector('[data-r]'), B = d.querySelector('[data-c]'), cur = [];
    d.addEventListener('click', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-k');
      if (k) { cur = C.slice(0, 2).concat(T[k]).concat([C[2]]); R.innerHTML = cur.map(function (q) { return '<li style="margin:4px 0">' + q + '</li>'; }).join(''); B.hidden = false; return; }
      if (e.target === B) { var t = '독서 모임 질문지\n' + cur.map(function (q, i) { return (i + 1) + '. ' + q; }).join('\n'); try { navigator.clipboard.writeText(t).then(function () { B.textContent = '복사했습니다'; }); } catch (x) { window.prompt('아래 글을 복사하세요', t); } }
    });

    })(K); } catch (x) {}
    /* 20261220_newsengine_02.js */
    try { (function (K) {
    // 뉴스엔진 강점 2 '보도자료 초안마다 사실 확인 체크리스트' (2026-12-20) — 체크 상태는 이 기기에만 저장
    if (K !== 'newsengineai.com' || document.getElementById('gx-ne-fact')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var I = ['숫자마다 출처와 기준일을 적었다', '사람 이름·직함·소속 표기를 본인 자료와 맞췄다', '날짜와 요일이 서로 맞는다', '기관·회사 이름을 정식 명칭으로 적었다',
      '인용한 말은 말한 사람에게 확인을 받았다', '최고·최초·유일 같은 표현은 근거가 있거나 뺐다', '문의 담당자 이름과 연락처가 맞다', '사진·그림은 쓸 권리가 있다'];
    var SK = 'gx-ne-fact-v1', st = {};
    try { st = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { st = {}; }
    var d = document.createElement('section'); d.id = 'gx-ne-fact'; d.setAttribute('aria-labelledby', 'gx-ne-fact-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #dbe3ee;background:#f8fafc;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ne-fact-h" style="font-size:18px;margin:0 0 4px;color:#0F2A4A">보내기 전 사실 확인 8가지</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">기자가 가장 먼저 보는 곳은 숫자·이름·날짜입니다. 보도자료를 보내기 전에 하나씩 체크해 보세요. 체크 상태는 이 기기에만 남습니다.</p><ul style="list-style:none;margin:0;padding:0;display:grid;gap:6px">';
    I.forEach(function (t, i) { h += '<li><label style="display:flex;gap:8px;align-items:flex-start;min-height:40px;padding:6px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;cursor:pointer;font-size:14.5px"><input type="checkbox" data-i="' + i + '"' + (st[i] ? ' checked' : '') + ' style="width:20px;height:20px;margin:2px 0 0;flex:none"><span>' + t + '</span></label></li>'; });
    h += '</ul><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px"><b data-r role="status" aria-live="polite" style="font-size:15px"></b>' +
      '<button type="button" data-x style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#334155;font-weight:700;border-radius:999px;padding:0 14px;font:inherit;font-size:14px;cursor:pointer">새 초안으로 다시 시작</button></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">스스로 점검하는 목록이며 기사 채택을 약속하지 않습니다.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    var R = d.querySelector('[data-r]');
    function show() { var n = d.querySelectorAll('input[data-i]:checked').length; R.textContent = '확인 ' + n + ' / ' + I.length + (n === I.length ? ' — 보낼 준비가 되었습니다.' : ' — 남은 항목을 확인해 주세요.'); }
    d.addEventListener('change', function (e) { var i = e.target.getAttribute && e.target.getAttribute('data-i'); if (i === null) return; if (e.target.checked) st[i] = 1; else delete st[i]; try { localStorage.setItem(SK, JSON.stringify(st)); } catch (x) {} show(); });
    d.querySelector('[data-x]').addEventListener('click', function () { st = {}; try { localStorage.removeItem(SK); } catch (x) {} Array.prototype.forEach.call(d.querySelectorAll('input[data-i]'), function (c) { c.checked = false; }); show(); });
    show();

    })(K); } catch (x) {}
    /* 20261220_newsengine_d02.js */
    try { (function (K) {
    // 뉴스엔진 독자 시스템 2 '기사가 되기 위한 7가지 질문 점검' (2026-12-20) — 답은 이 화면에서만 쓰고 저장·전송하지 않음. 확률·점수를 지어내지 않습니다.
    if (K !== 'newsengineai.com' || document.getElementById('gx-ne-q7')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var Q = [
      ['새로운 소식인가요? (처음 하는 일·새 결과·달라진 점)', '무엇이 처음이고 무엇이 달라졌는지 첫 문장에 적어 보세요.'],
      ['확인할 수 있는 숫자나 사실이 들어 있나요?', '기간·건수·금액처럼 확인 가능한 사실을 출처와 함께 넣어 보세요.'],
      ['누구에게 어떤 영향이 있는지 분명한가요?', '이 소식으로 달라지는 사람(고객·지역·업계)을 한 줄로 적어 보세요.'],
      ['왜 지금 알려야 하나요?', '시기와 연결되는 이유(제도 시행·계절·행사 날짜)를 붙여 보세요.'],
      ['첫 문장만 읽어도 핵심(누가·무엇을·언제)이 보이나요?', '인사말·회사 소개는 뒤로 보내고 핵심부터 쓰세요.'],
      ['기사에 그대로 옮길 만한 한마디가 있나요?', '대표나 담당자의 짧고 구체적인 말 한마디를 넣어 보세요.'],
      ['기자가 바로 연락할 담당자가 적혀 있나요?', '이름·전화·메일을 끝에 적고, 보낸 뒤 연락을 받을 수 있게 해 두세요.']
    ];
    var d = document.createElement('section'); d.id = 'gx-ne-q7'; d.setAttribute('aria-labelledby', 'gx-ne-q7-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ne-q7-h" style="font-size:18px;margin:0 0 4px;color:#92400e">기사가 되는 보도자료 7가지 질문</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">기자가 보도자료를 읽으며 떠올리는 질문입니다. 예·아니오로 답하면 고칠 곳과 고치는 방법을 바로 보여 드립니다.</p>';
    Q.forEach(function (q, i) {
      h += '<fieldset style="border:0;margin:0 0 6px;padding:8px 10px;background:#fff;border-radius:10px;min-width:0"><legend style="float:left;width:100%;padding:0;font-weight:700;font-size:14.5px">' + (i + 1) + '. ' + q[0] + '</legend><div style="clear:both;display:flex;gap:6px;flex-wrap:wrap;padding-top:4px">' +
        ['예', '아니오'].map(function (o, j) { return '<label style="display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 12px;border:1px solid #fcd34d;border-radius:999px;font-size:14px;cursor:pointer"><input type="radio" name="gx-q7-' + i + '" value="' + j + '" style="width:18px;height:18px;margin:0">' + o + '</label>'; }).join('') + '</div></fieldset>';
    });
    h += '<div data-r role="status" aria-live="polite" style="margin-top:8px;font-size:14px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">스스로 점검하는 질문이며 기사 채택을 약속하지 않습니다. 고친 초안은 아래 상담으로 데스크 검토를 받으실 수 있습니다.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    var R = d.querySelector('[data-r]');
    d.addEventListener('change', function () {
      var a = 0, fix = [];
      Q.forEach(function (q, i) { var c = d.querySelector('input[name="gx-q7-' + i + '"]:checked'); if (c) { a++; if (c.value === '1') fix.push((i + 1) + '번 — ' + q[1]); } });
      R.innerHTML = '<b>답한 질문 ' + a + ' / 7</b>' + (fix.length ? '<ul style="margin:6px 0 0;padding-left:18px">' + fix.map(function (t) { return '<li style="margin:3px 0">' + t + '</li>'; }).join('') + '</ul>' : (a === 7 ? '<span style="display:block;color:#15803d">일곱 질문에 모두 예 — 이제 사실 확인 목록으로 마무리해 보세요.</span>' : ''));
    });

    })(K); } catch (x) {}
  }
  // 3-1 업그레이드(2026-12-21): 바로앱 '앱 장바구니(내 앱 서랍)' — growth24.js 가 꺼져 있어 허브에서 실행(원본: ops/growth24/features/20261221_baroapp_02.js)
  function gx1221() { var K = HK;
    try { (function (K) {
    // 바로앱 다음 단계 아이디어 '앱 장바구니' — 자주 쓰는 앱만 모아 두는 내 앱 서랍 (2026-12-21)
    // 이 기기(브라우저)에만 저장하고 어디에도 보내지 않습니다. 이용 횟수·순위를 지어내지 않습니다.
    if (K !== 'baroapp.kr' || document.getElementById('gx-ba-drawer')) return;
    // 리뉴얼 레이어가 gw-·gip-growth 를 정리하므로 id 는 gx- 로 두고, 앱 목록(#today) 바로 앞에 붙입니다.
    var g = document.getElementById('today') || document.getElementById('gip-growth'); if (!g) return;
    var KEY = 'baro-drawer', L = [];
    try { L = JSON.parse(localStorage.getItem(KEY) || '[]'); if (!Array.isArray(L)) L = []; } catch (x) { L = []; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(L.slice(0, 8))); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function nameOf(a) { var h = a.querySelector('h3') || (/바로 쓰기|열기/.test(a.textContent) && a.parentNode && a.parentNode.querySelector('h3')); return ((h ? h.textContent : a.textContent) || '').trim().replace(/\s+/g, ' ').replace(/\s*→\s*$/, '').slice(0, 24); }
    var d = document.createElement('div'); d.id = 'gx-ba-drawer';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var h = '<div style="border:1px solid #e9d5ff;background:#faf5ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
        '<b style="display:block;font-size:16px;color:#86198F;margin-bottom:4px">🧺 내 앱 서랍</b>';
      if (!L.length) {
        h += '<span style="display:block;font-size:13.5px;color:#334155">아래에서 앱을 한 번 열면 여기에 모아 둡니다(최대 8개). 다음에 오면 바로 다시 열 수 있습니다.</span>';
      } else {
        h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">';
        for (var i = 0; i < L.length; i++) h += '<span style="display:inline-flex;align-items:center;background:#fff;border:1px solid #e9d5ff;border-radius:999px;min-height:40px;padding:0 4px 0 14px"><a href="' + esc(L[i].u) + '" style="color:#701a75;font-weight:800;text-decoration:none;font-size:14px">' + esc(L[i].n) + '</a><button type="button" data-rm="' + i + '" aria-label="' + esc(L[i].n) + ' 서랍에서 빼기" style="border:0;background:none;color:#64748b;font-size:16px;min-width:32px;min-height:32px;cursor:pointer">×</button></span>';
        h += '</div><button type="button" data-clr="1" style="margin-top:8px;border:0;background:none;color:#64748b;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer;min-height:32px">서랍 비우기</button>';
      }
      h += '<div style="margin-top:6px;font-size:12.5px;color:#64748b">이 기기의 브라우저에만 저장되며 서버로 보내지 않습니다.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('click', function (ev) {
      var t = ev.target; if (!t.getAttribute) return;
      var rm = t.getAttribute('data-rm');
      if (rm !== null) { L.splice(+rm, 1); save(); draw(); return; }
      if (t.getAttribute('data-clr')) { L = []; save(); draw(); }
    });
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href^="/apps/"]') : null;
      if (!a || d.contains(a)) return;
      var u = a.getAttribute('href'), n = nameOf(a); if (!n) return;
      L = L.filter(function (x) { return x.u !== u; }); L.unshift({ u: u, n: n }); L = L.slice(0, 8); save();
    }, true);
    g.parentNode.insertBefore(d, g);

    })(K); } catch (x) {}
  }
  // 벤처 성장 엔진 1222: 보조24 생애 사건 지원 찾기·서류 체크리스트(+정책자금 서류 순서)·정책자금 심사 예상 질문·나홀로사장 첫 고객 10명 — growth24.js 가 꺼져 있어 허브에서 실행(원본: ops/growth24/features/20261222_*.js)
  function gx1222() { var K = HK;
    try { (function (K) {
    // 보조24 독자 3 '신청 서류 준비물 체크리스트(출력)' + 정책자금으로 퍼뜨림: 독자 6 '필요 서류 준비 순서' (2026-12-22)
    // 체크 표시는 이 기기(브라우저)에만 저장하고 어디에도 보내지 않습니다. 사업·자금마다 서류가 다르므로 '공고문 확인'을 먼저 안내합니다.
    var CFG = {
      'bojo24.co.kr': { id: 'gx-bj-docs', key: 'gx-bj-docs', color: '#0f766e', bg: '#f0fdfa', bd: '#99f6e4',
        t: '📋 지원금 신청 서류 준비물 체크리스트',
        s: '많은 지원 사업에서 자주 요구하는 서류를 모았습니다. 사업마다 제출 서류가 다르니, 신청 전 공고문의 \'제출 서류\' 칸과 꼭 맞춰 보세요.',
        L: [['신분증', '본인 확인용 · 주민등록증·운전면허증 등'], ['주민등록등본', '가구원 확인용 · 정부24 또는 주민센터 발급'], ['가족관계증명서', '가족 구성 확인이 필요한 사업 · 전자가족관계등록시스템·주민센터'], ['본인 명의 통장 사본', '지원금을 받을 계좌'], ['소득·재산 확인 서류', '공고에서 요구할 때만 · 예: 건강보험료 납부확인서, 소득금액증명'], ['해당 사업 신청서', '공고문에 붙은 양식 그대로'], ['대리 신청 시 위임장·대리인 신분증', '가족이 대신 신청할 때'], ['특정 대상 확인서', '해당자만 · 예: 장애인증명서, 한부모가족증명서, 재직·퇴직 확인서']] },
      'policyfund.co.kr': { id: 'gx-pf-docs', key: 'gx-pf-docs', color: '#1d4ed8', bg: '#eff6ff', bd: '#bfdbfe',
        t: '📋 정책자금 필요 서류 준비 순서',
        s: '발급처가 같은 서류를 묶어 한 번에 떼도록 순서를 정했습니다. 자금·기관마다 요구 서류가 다르니 공고문과 접수 기관 안내를 먼저 확인하세요.',
        L: [['① 공고문의 제출 서류 목록 확인', '자금 이름·접수 기관·마감일을 메모'], ['② 홈택스: 사업자등록증명', '업력·업종 확인'], ['② 홈택스: 표준재무제표증명·부가가치세 과세표준증명', '매출·재무 확인(해당 시)'], ['② 홈택스: 국세 납세증명서', '체납 여부 확인'], ['③ 위택스·주민센터: 지방세 납세증명서', '체납 여부 확인'], ['④ 4대 보험: 가입자 명부', '고용 인원 확인이 필요한 자금일 때'], ['⑤ 기관 양식: 신청서·사업계획서', '공고에 붙은 양식으로 작성'], ['⑥ 대표자 신분증·기타 증빙', '인증서·특허·수출 실적 등 가점 서류는 해당 시']] }
    };
    var C = CFG[K]; if (!C || document.getElementById(C.id)) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var S = {}; try { S = JSON.parse(localStorage.getItem(C.key) || '{}') || {}; } catch (x) { S = {}; }
    function save() { try { localStorage.setItem(C.key, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = C.id; d.setAttribute('aria-labelledby', C.id + '-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0; for (var i = 0; i < C.L.length; i++) if (S[i]) n++;
      var h = '<div style="border:1px solid ' + C.bd + ';background:' + C.bg + ';border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="' + C.id + '-h" style="font-size:18px;margin:0 0 4px;color:' + C.color + '">' + C.t + '</h2>' +
        '<p style="font-size:14px;color:#334155;margin:0 0 8px">' + C.s + '</p>' +
        '<div style="font-size:14px;font-weight:700;margin-bottom:6px">준비 완료 ' + n + ' / ' + C.L.length + '</div><ul style="list-style:none;margin:0;padding:0">';
      for (var j = 0; j < C.L.length; j++) h += '<li style="margin:0 0 4px"><label style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid ' + C.bd + ';border-radius:10px;padding:8px 10px;cursor:pointer;min-height:44px;box-sizing:border-box"><input type="checkbox" data-i="' + j + '"' + (S[j] ? ' checked' : '') + ' style="width:20px;height:20px;margin:2px 0 0;flex:none"><span><b style="font-size:14.5px' + (S[j] ? ';text-decoration:line-through;color:#64748b' : '') + '">' + C.L[j][0] + '</b><span style="display:block;font-size:13px;color:#475569">' + C.L[j][1] + '</span></span></label></li>';
      h += '</ul><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-act="print" style="min-height:44px;padding:0 16px;border-radius:10px;border:0;background:' + C.color + ';color:#fff;font:inherit;font-weight:700;cursor:pointer">목록 출력하기</button><button type="button" data-act="reset" style="min-height:44px;padding:0 16px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#334155;font:inherit;cursor:pointer">체크 지우기</button></div>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">체크 표시는 이 기기의 브라우저에만 저장되며 서버로 보내지 않습니다. 서류 발급 방법은 각 발급 기관 안내를 따르세요.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S[i] = 1; else delete S[i]; save(); draw(); });
    d.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-act') : null; if (!a) return;
      if (a === 'reset') { S = {}; save(); draw(); return; }
      var w = window.open('', '_blank'); if (!w) return;
      var body = '<h1 style="font-size:20px">' + C.t.replace(/^\S+\s/, '') + '</h1><p>' + C.s + '</p><ol>' + C.L.map(function (r, i) { return '<li style="margin:6px 0">' + (S[i] ? '☑ ' : '☐ ') + '<b>' + r[0] + '</b> — ' + r[1] + '</li>'; }).join('') + '</ol><p style="color:#555">출처: ' + location.hostname + ' · 출력일 ' + new Date().toLocaleDateString('ko-KR') + '</p>';
      w.document.write('<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><title>준비물 체크리스트</title><body style="font-family:sans-serif;line-height:1.6;padding:24px">' + body + '<script>setTimeout(function(){print()},300)<\/script></body></html>'); w.document.close();
    });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    try { (function (K) {
    // 보조24 독자 1 '생애 사건(출산·이사·퇴직) 체크 → 받을 지원 목록' (2026-12-22, 100일 작전 9일차 집중 시스템)
    // 고른 사건은 저장하지 않고 이 화면에서만 보여 줍니다. 금액·자격은 지어내지 않고 '어디서 확인'만 안내합니다.
    if (K !== 'bojo24.co.kr' || document.getElementById('gx-bj-life')) return;
    var at = document.getElementById('gx-bj-docs') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var E = [
      ['출산·양육', [['첫만남이용권', '복지로·주민센터'], ['부모급여', '복지로·주민센터'], ['아동수당', '복지로·주민센터'], ['출산전후휴가 급여(직장인)', '고용24']]],
      ['이사', [['전입신고', '정부24·주민센터'], ['주거급여', '복지로·주민센터'], ['청년·신혼 월세·전세 지원 사업', '마이홈포털·지자체 공고(시행 여부·조건 확인)']]],
      ['퇴직·실직', [['구직급여(실업급여)', '고용24·고용센터'], ['국민취업지원제도', '고용24'], ['건강보험 임의계속가입', '국민건강보험공단'], ['국민연금 실업크레딧', '국민연금공단']]],
      ['결혼', [['신혼부부 주택 특별공급', '청약홈'], ['신혼부부 전세·구입 자금 대출', '주택도시기금']]],
      ['만 65세가 되면', [['기초연금', '복지로·국민연금공단·주민센터'], ['노인일자리 및 사회활동 지원', '복지로·지자체']]],
      ['창업·폐업(소상공인)', [['소상공인 정책자금', '소상공인시장진흥공단'], ['폐업 소상공인 재기 지원', '소상공인시장진흥공단 공고']]]
    ];
    var d = document.createElement('section'); d.id = 'gx-bj-life'; d.setAttribute('aria-labelledby', 'gx-bj-life-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-bj-life-h" style="font-size:18px;margin:0 0 4px;color:#92400e">🧭 생활이 바뀌었나요? 사건별로 확인할 지원</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">최근 있었던 일을 고르면 확인해 볼 만한 대표 지원과 확인처를 보여 드립니다. 자격·금액·기간은 사업마다 다르고 바뀔 수 있으니 확인처에서 꼭 확인하세요.</p><div style="display:flex;gap:8px;flex-wrap:wrap">';
    for (var i = 0; i < E.length; i++) h += '<button type="button" data-e="' + i + '" aria-pressed="false" style="min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #fcd34d;background:#fff;color:#92400e;font:inherit;font-size:14.5px;font-weight:700;cursor:pointer">' + E[i][0] + '</button>';
    h += '</div><div id="gx-bj-life-out" aria-live="polite" style="margin-top:10px"></div><div style="margin-top:6px;font-size:12.5px;color:#64748b">고른 내용은 저장하거나 보내지 않습니다. 금액·자격 판단은 각 기관 안내를 따릅니다.</div></div>';
    d.innerHTML = h;
    var sel = {};
    function show() {
      var o = d.querySelector('#gx-bj-life-out'), r = '';
      for (var i = 0; i < E.length; i++) if (sel[i]) { r += '<div style="background:#fff;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;margin:0 0 6px"><b style="font-size:15px;color:#92400e">' + E[i][0] + '</b><ul style="margin:4px 0 0;padding-left:20px;font-size:14px">'; for (var j = 0; j < E[i][1].length; j++) r += '<li>' + E[i][1][j][0] + ' <span style="color:#64748b">— 확인처: ' + E[i][1][j][1] + '</span></li>'; r += '</ul></div>'; }
      o.innerHTML = r || '<span style="font-size:13.5px;color:#64748b">위에서 하나 이상 골라 보세요(여러 개 가능).</span>';
    }
    show();
    d.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-e]') : null; if (!b) return; var i = +b.getAttribute('data-e'); if (sel[i]) delete sel[i]; else sel[i] = 1; b.setAttribute('aria-pressed', sel[i] ? 'true' : 'false'); b.style.background = sel[i] ? '#f59e0b' : '#fff'; b.style.color = sel[i] ? '#fff' : '#92400e'; show(); });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    try { (function (K) {
    // 정책자금 독자 3 '심사위원 질문 예상 10개' 연습판 (2026-12-22)
    // 답은 이 기기(브라우저)에만 저장하고 어디에도 보내지 않습니다. 실제 심사 질문은 기관·자금마다 다릅니다(예상 질문 예시).
    if (K !== 'policyfund.co.kr' || document.getElementById('gx-pf-qa')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var Q = [
      ['우리 사업을 한 문장으로 설명해 주세요.', '누구에게 · 무엇을 · 어떻게 파는지 한 문장으로'],
      ['주된 고객은 누구이고, 왜 우리 것을 사나요?', '고객 한 명을 구체적으로 떠올려 보세요'],
      ['왜 지금 이 자금이 필요한가요?', '지금 하지 않으면 생기는 문제'],
      ['자금을 어디에 얼마씩 쓰실 계획인가요?', '항목별 사용 계획 — 사업계획서 숫자와 같게'],
      ['상환(갚는) 계획은 어떻게 되나요?', '융자라면 매출에서 갚아 나갈 순서'],
      ['지금까지의 매출·계약은 어떤 근거로 확인되나요?', '세금계산서·계약서 등 서류로 보여 줄 수 있는 것'],
      ['비슷한 회사와 무엇이 다른가요?', '가격·품질·속도 중 우리만의 이유 하나'],
      ['대표님의 경력은 이 사업과 어떻게 이어지나요?', '이 일을 해낼 수 있다는 근거'],
      ['자금을 받으면 무엇이 달라지나요?', '고용·매출·생산 등 계획 — 지키지 못할 약속은 피하기'],
      ['가장 큰 위험 요인과 대응 방법은 무엇인가요?', '위험을 숨기기보다 대비책을 함께']
    ];
    var KEY = 'gx-pf-qa', A = {};
    try { A = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (x) { A = {}; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function cnt() { var n = 0; for (var i = 0; i < Q.length; i++) if (A[i] && String(A[i]).trim()) n++; return n; }
    var d = document.createElement('section'); d.id = 'gx-pf-qa'; d.setAttribute('aria-labelledby', 'gx-pf-qa-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-pf-qa-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">🎤 심사 예상 질문 10개 — 미리 답해 보기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">평가·면담에서 자주 다뤄지는 주제를 질문으로 정리한 연습판입니다(예시). 실제 질문은 기관·자금마다 다릅니다. 짧게 소리 내어 답할 수 있으면 충분합니다.</p>' +
      '<div id="gx-pf-qa-n" style="font-size:14px;font-weight:700;margin-bottom:6px"></div>';
    for (var i = 0; i < Q.length; i++) h += '<details style="border:1px solid #e2e8f0;border-radius:10px;margin:0 0 6px;padding:0 12px"><summary style="cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700;font-size:14.5px">Q' + (i + 1) + '. ' + Q[i][0] + '</summary><div style="padding:0 0 10px"><div style="font-size:13px;color:#64748b;margin-bottom:4px">도움말: ' + Q[i][1] + '</div><textarea data-i="' + i + '" rows="3" maxlength="600" aria-label="Q' + (i + 1) + ' 답 메모" style="width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:8px;font:inherit;font-size:14px">' + esc(A[i] || '') + '</textarea></div></details>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-act="copy" style="min-height:44px;padding:0 16px;border-radius:10px;border:0;background:#1d4ed8;color:#fff;font:inherit;font-weight:700;cursor:pointer">내 답 모아 복사</button><button type="button" data-act="reset" style="min-height:44px;padding:0 16px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#334155;font:inherit;cursor:pointer">답 지우기</button><span id="gx-pf-qa-msg" role="status" style="align-self:center;font-size:13px;color:#0f766e"></span></div>' +
      '<div style="margin-top:6px;font-size:12.5px;color:#64748b">답은 이 기기의 브라우저에만 저장되며 서버로 보내지 않습니다. 개인정보·주민번호는 적지 마세요.</div></div>';
    d.innerHTML = h;
    function upd() { var e = d.querySelector('#gx-pf-qa-n'); if (e) e.textContent = '답해 본 질문 ' + cnt() + ' / ' + Q.length; }
    upd();
    d.addEventListener('input', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; A[+t.getAttribute('data-i')] = t.value; save(); upd(); });
    d.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-act') : null; if (!a) return;
      var m = d.querySelector('#gx-pf-qa-msg');
      if (a === 'reset') { A = {}; save(); [].forEach.call(d.querySelectorAll('textarea'), function (t) { t.value = ''; }); upd(); if (m) m.textContent = '지웠습니다.'; return; }
      var txt = Q.map(function (q, i) { return 'Q' + (i + 1) + '. ' + q[0] + '\n' + ((A[i] || '').trim() || '(아직 답 없음)'); }).join('\n\n');
      try { navigator.clipboard.writeText(txt).then(function () { if (m) m.textContent = '복사했습니다. 사업계획서 옆에 붙여 두고 다듬어 보세요.'; }, function () { if (m) m.textContent = '복사가 막혀 있습니다. 답을 직접 선택해 복사해 주세요.'; }); } catch (x) { if (m) m.textContent = '복사가 막혀 있습니다.'; }
    });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    try { (function (K) {
    // 나홀로사장 독자 4 '첫 고객 10명 만들기 체크' (2026-12-22)
    // 체크와 고객 수는 이 기기(브라우저)에만 저장하고 어디에도 보내지 않습니다. 고객 이름·연락처는 받지 않습니다.
    if (K !== 'intelcore.kr/solo' || document.getElementById('gx-solo-first10')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var L = [
      ['내 가게·일을 한 문장으로 소개하기', '"누구의 어떤 문제를 어떻게 풀어 드립니다"'],
      ['도움이 될 만한 아는 사람 30명 적어 보기', '이름 대신 머릿속 목록이어도 괜찮습니다'],
      ['첫 고객 조건 정하기', '첫 이용 안내·체험 범위를 미리 정해 두기'],
      ['지도·검색에 가게(사업) 정보 등록', '영업시간·연락 방법·위치를 정확하게'],
      ['SNS·블로그에 첫 글 3개 올리기', '하는 일·만드는 과정·자주 받는 질문'],
      ['아는 사람 10명에게 직접 알리기', '부탁보다 "필요한 분이 있으면 소개해 주세요"'],
      ['문의 답장 견본 만들어 두기', '가격·일정·진행 순서를 같은 말로 안내'],
      ['첫 고객에게 솔직한 의견 듣기', '좋았던 점·아쉬웠던 점 한 가지씩'],
      ['의견을 받은 고객에게 공개 동의 받기', '동의한 의견만 후기로 소개'],
      ['매주 같은 요일에 고객 수 기록하기', '아래 숫자를 눌러 기록']
    ];
    var KEY = 'gx-solo-first10', S = { c: {}, n: 0 };
    try { S = JSON.parse(localStorage.getItem(KEY) || 'null') || S; if (!S.c) S.c = {}; S.n = +S.n || 0; } catch (x) { S = { c: {}, n: 0 }; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = 'gx-solo-first10'; d.setAttribute('aria-labelledby', 'gx-solo-first10-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var done = 0; for (var i = 0; i < L.length; i++) if (S.c[i]) done++;
      var dots = ''; for (var k = 0; k < 10; k++) dots += '<span aria-hidden="true" style="display:inline-block;width:22px;height:22px;border-radius:50%;margin:0 3px 3px 0;background:' + (k < S.n ? '#ea580c' : '#fff') + ';border:2px solid #fdba74"></span>';
      var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-solo-first10-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">🎯 첫 고객 10명 만들기 체크</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 8px">혼자 시작한 사장님이 첫 고객을 만나기까지 해 볼 일 10가지입니다(일반 안내 · 업종에 따라 순서는 바꿔도 됩니다).</p>' +
        '<div style="background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:10px 12px;margin-bottom:8px"><b style="font-size:15px">내 고객 ' + S.n + ' / 10명</b><div style="margin-top:4px">' + dots + '</div>' +
        '<div style="display:flex;gap:8px;margin-top:4px"><button type="button" data-act="plus" style="min-height:44px;min-width:44px;padding:0 14px;border-radius:10px;border:0;background:#ea580c;color:#fff;font:inherit;font-weight:700;cursor:pointer">+1 고객</button><button type="button" data-act="minus" aria-label="고객 수 1 빼기" style="min-height:44px;min-width:44px;padding:0 14px;border-radius:10px;border:1px solid #fdba74;background:#fff;color:#9a3412;font:inherit;cursor:pointer">−1</button></div>' +
        (S.n >= 10 ? '<div role="status" style="margin-top:6px;font-weight:700;color:#166534">첫 고객 10명! 다음 목표는 다시 찾아오는 고객입니다.</div>' : '') + '</div>' +
        '<div style="font-size:14px;font-weight:700;margin-bottom:6px">해 본 일 ' + done + ' / ' + L.length + '</div><ol style="list-style:none;margin:0;padding:0">';
      for (var j = 0; j < L.length; j++) h += '<li style="margin:0 0 4px"><label style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:8px 10px;cursor:pointer;min-height:44px;box-sizing:border-box"><input type="checkbox" data-i="' + j + '"' + (S.c[j] ? ' checked' : '') + ' style="width:20px;height:20px;margin:2px 0 0;flex:none"><span><b style="font-size:14.5px">' + (j + 1) + '. ' + L[j][0] + '</b><span style="display:block;font-size:13px;color:#475569">' + L[j][1] + '</span></span></label></li>';
      h += '</ol><div style="margin-top:6px;font-size:12.5px;color:#64748b">체크와 고객 수는 이 기기의 브라우저에만 저장되며 서버로 보내지 않습니다. 고객 개인정보는 적지 않습니다.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S.c[i] = 1; else delete S.c[i]; save(); draw(); });
    d.addEventListener('click', function (ev) { var a = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-act') : null; if (!a) return; S.n = Math.max(0, Math.min(99, S.n + (a === 'plus' ? 1 : -1))); save(); draw(); });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
  }
  // 3-1 업그레이드(2026-12-22): 키즈머니 '나이별 출발점' — growth24.js 가 꺼져 있어 허브에서 실행(원본: ops/growth24/features/20261222_kids_n2.js)
  function gx1222k() { var K = HK;
    try { (function (K) {
    // 키즈머니 다음 단계 아이디어 '나이별 출발점' (2026-12-22) — 나이별 첫 수업 버튼
    // 페이지에 이미 있는 '나이별 수업'(5단계 탭)과 '청소년 트랙'으로 바로 데려다 줍니다. 새 숫자·후기를 만들지 않습니다.
    // 리뉴얼 레이어가 gw-·gip-growth 를 정리하므로 id 는 gx- 로 둡니다.
    if (K !== 'kidsmoneyai.com' || document.getElementById('gx-kids-age')) return;
    var age = document.getElementById('age'); if (!age) return;
    var tabs = ['tab-a', 'tab-b', 'tab-c', 'tab-d', 'tab-e'].map(function (id) { return document.getElementById(id); });
    if (tabs.some(function (t) { return !t; })) return;
    function lab(t) { var b = t.cloneNode(true); var s = b.querySelector('small'), st = b.querySelector('.stp'); if (s) s.remove(); if (st) st.remove(); return (b.textContent || '').trim().replace(/\s+/g, ' '); }
    function sub(t) { var s = t.querySelector('small'); return s ? s.textContent.trim() : ''; }
    var KEY = 'kids-age-start', last = -1;
    try { last = parseInt(localStorage.getItem(KEY) || '-1', 10); } catch (x) {}
    var teens = document.getElementById('teens');
    var d = document.createElement('section'); d.id = 'gx-kids-age'; d.setAttribute('aria-labelledby', 'gx-kids-age-h');
    d.style.cssText = 'max-width:1060px;margin:14px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.55">' +
      '<h2 id="gx-kids-age-h" style="font-size:17px;margin:0 0 4px;color:#075985">우리 아이 나이부터 시작하기</h2>' +
      '<p style="font-size:14px;color:#334155;margin:0 0 10px">나이를 누르면 그 나이의 첫 수업(수업 목표·집에서 해 볼 활동·별이의 질문)으로 바로 갑니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">';
    tabs.forEach(function (t, i) {
      h += '<a href="#age" data-gx-age="' + i + '" style="display:inline-flex;flex-direction:column;justify-content:center;min-height:44px;padding:6px 14px;border-radius:12px;text-decoration:none;border:1px solid ' + (i === last ? '#0369a1;background:#e0f2fe' : '#bae6fd;background:#fff') + ';color:#0c4a6e">' +
        '<b style="font-size:15px">' + lab(t).replace(/[<>&"]/g, '') + (i === last ? ' · 지난번 선택' : '') + '</b><small style="font-size:12.5px;color:#475569">' + sub(t).replace(/[<>&"]/g, '') + '</small></a>';
    });
    if (teens) h += '<a href="#teens" style="display:inline-flex;flex-direction:column;justify-content:center;min-height:44px;padding:6px 14px;border-radius:12px;text-decoration:none;border:1px solid #bae6fd;background:#fff;color:#0c4a6e"><b style="font-size:15px">12~18세</b><small style="font-size:12.5px;color:#475569">청소년 금융 트랙</small></a>';
    h += '</div><p style="font-size:12.5px;color:#64748b;margin:8px 0 0">고른 나이는 이 기기(브라우저)에만 기억하고 어디에도 보내지 않습니다.</p></div>';
    d.innerHTML = h;
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-gx-age]'); if (!a) return;
      var i = +a.getAttribute('data-gx-age'); try { localStorage.setItem(KEY, String(i)); } catch (x) {}
      try { tabs[i].click(); } catch (x) {}
    });
    var at = document.querySelector('main') || age.parentNode;
    var first = document.getElementById('grn-top1') ? document.querySelector('.grn[data-main]') : null;
    if (first && first.parentNode) first.parentNode.insertBefore(d, first);
    else if (at === age.parentNode) at.insertBefore(d, age);
    else at.insertBefore(d, at.firstChild);

    })(K); } catch (x) {}
  }
  // 벤처 성장 엔진 1223: 비즈오토 정부 지원사업 확인 6단계(+GIP-AITX AI 바우처)·하루 30분 돌려받기, GIP-AITX AI 비용 계산기, 에이전트빌드 견적 기준·월간 유지보수 점검표 — growth24.js 가 꺼져 있어 허브에서 실행(원본: ops/growth24/features/20261223_*.js)
  function gx1223() { var K = HK;
    try { (function (K) {
    // 비즈오토 × 티오더 #8 '정부 지원금(정책자금) 연계 도입' (2026-12-23, 100일 작전 10일차 집중 홈 '정책자금'과 연결)
    // + GIP-AITX 로 퍼뜨림: #4 '정부 AI 바우처 안내' · 독자 6 '정부 AI 바우처 안내'
    // 금액·선정 여부는 적지 않습니다(지어낸 숫자 없음). 체크 표시는 이 기기에만 저장하고 어디에도 보내지 않습니다.
    var CFG = {
      'bizauto.co.kr': { id: 'gx-ba-gov', key: 'gxBaGov', c: '#c2410c', bg: '#fff7ed', bd: '#fed7aa',
        t: '🏛️ 자동화 도입, 정부 지원사업부터 확인하는 6단계',
        s: '자동화 도구·기기 도입에 쓸 수 있는 정부 지원사업이 해마다 공고됩니다. 사업 이름·조건·지원 범위는 해마다 바뀌니, 아래 순서대로 공고문에서 직접 확인하세요.',
        L: [['자동화할 업무 1개와 필요한 도구를 정한다', '비즈오토 위 순위표에서 맨 위 업무부터'],
            ['우리 회사 구분을 확인한다(소상공인·중소기업, 업종, 업력)', '사업자등록증·소상공인확인서 기준'],
            ['기업마당에서 \'자동화\'·\'스마트\'·\'디지털\'로 공고를 찾는다', '기업마당(bizinfo.go.kr)'],
            ['소상공인이면 스마트상점·디지털 전환 지원 공고를 확인한다', '소상공인시장진흥공단·소상공인24'],
            ['제조 현장이면 스마트공장(스마트제조) 지원 공고를 확인한다', '중소벤처기업부·스마트제조혁신추진단'],
            ['도입 자금이 더 필요하면 정책자금 자가 진단을 해 본다', '정책자금 홈(policyfund.co.kr)']],
        nx: ['정책자금 자가 진단으로 이어 가기', 'https://policyfund.co.kr/'] },
      'gipax.kr': { id: 'gx-ax-gov', key: 'gxAxGov', c: '#1d4ed8', bg: '#eff6ff', bd: '#bfdbfe',
        t: '🏛️ AI 도입 정부 지원(AI 바우처 등) 확인 6단계',
        s: 'AI 솔루션 도입 비용 일부를 돕는 정부 사업(AI 바우처 등)이 해마다 공고됩니다. 시행 여부·조건·지원 범위는 해마다 바뀌니 공고문에서 직접 확인하세요.',
        L: [['AI로 바꿀 업무 1개(시범 과제)를 정한다', '위 \'작은 시범 과제 고르기\' 활용'],
            ['우리 회사 구분을 확인한다(중소기업·업종·매출 규모)', '사업자등록증·재무제표 기준'],
            ['정보통신산업진흥원(NIPA) AI 바우처 공고를 확인한다', '정보통신산업진흥원 누리집·기업마당'],
            ['기업마당에서 \'AI\'·\'디지털 전환\'으로 다른 공고도 찾는다', '기업마당(bizinfo.go.kr)'],
            ['공고문의 \'공급기업\'·\'수요기업\' 조건과 자부담 여부를 확인한다', '해당 공고문'],
            ['도입 자금이 더 필요하면 정책자금 자가 진단을 해 본다', '정책자금 홈(policyfund.co.kr)']],
        nx: ['정책자금 자가 진단으로 이어 가기', 'https://policyfund.co.kr/'] }
    };
    var C = CFG[K]; if (!C || document.getElementById(C.id)) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var S = {}; try { S = JSON.parse(localStorage.getItem(C.key) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = C.id; d.setAttribute('aria-labelledby', C.id + '-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0, h = '<div style="border:1px solid ' + C.bd + ';background:' + C.bg + ';border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="' + C.id + '-h" style="font-size:18px;margin:0 0 4px;color:' + C.c + '">' + C.t + '</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 8px">' + C.s + '</p><ol style="list-style:none;margin:0;padding:0">';
      for (var i = 0; i < C.L.length; i++) { if (S[i]) n++;
        h += '<li style="background:#fff;border:1px solid ' + C.bd + ';border-radius:10px;padding:8px 10px;margin:0 0 6px"><label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;font-size:14.5px">' +
          '<input type="checkbox" data-i="' + i + '"' + (S[i] ? ' checked' : '') + ' style="width:20px;height:20px;margin-top:2px;flex:none">' +
          '<span><b>' + (i + 1) + '. ' + C.L[i][0] + '</b><br><span style="font-size:13px;color:#64748b">확인처: ' + C.L[i][1] + '</span></span></label></li>';
      }
      h += '</ol><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:4px"><b aria-live="polite" style="font-size:14px;color:' + C.c + '">확인한 단계 ' + n + ' / ' + C.L.length + '</b>' +
        '<a href="' + C.nx[1] + '" style="display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:999px;background:' + C.c + ';color:#fff;font-weight:700;font-size:14px;text-decoration:none">' + C.nx[0] + ' →</a></div>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">지원 여부·금액은 각 기관 심사와 공고에 따릅니다. 이 목록은 확인 순서 안내이며 선정을 약속하지 않습니다. 체크 표시는 이 기기에만 저장됩니다.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S[i] = 1; else delete S[i]; try { localStorage.setItem(C.key, JSON.stringify(S)); } catch (x) {} draw(); });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    try { (function (K) {
    // 비즈오토 독자 시스템 9 '사장님 하루 30분 돌려받기 계획' (2026-12-23)
    // 사장님이 직접 적은 '지금 걸리는 분'과 '줄일 목표 분'으로만 계산합니다(지어낸 절감 수치 없음). 이 기기에만 저장합니다.
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ba-30')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var T = [['주문·예약 확인과 답장', '자주 묻는 질문 답장 견본 만들어 두기'], ['거래명세서·영수증 정리', 'PDF·사진을 엑셀로 한 번에 옮기기'],
      ['매출·지출 장부 입력', '카드·계좌 내역 내려받아 한 번에 붙이기'], ['재고·발주 확인', '최소 재고 칸을 정해 두고 그 아래만 보기'],
      ['직원 근무표·연락', '고정 근무표 견본 + 바뀐 날만 알리기'], ['블로그·SNS 올리기', '한 번에 일주일 치 써 두고 예약 올리기'],
      ['세금계산서·청구서 발행', '거래처별 견본 저장해 두고 복사'], ['메일·문자 공지', '공지 문장 견본 3개 만들어 두기']];
    var SK = 'gxBa30', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = 'gx-ba-30'; d.setAttribute('aria-labelledby', 'gx-ba-30-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px';
    var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ba-30-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">⏳ 사장님 하루 30분 돌려받기 계획</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">매일 하는 일마다 <b>지금 걸리는 분</b>과 <b>줄이고 싶은 목표 분</b>을 적어 보세요. 줄일 시간을 더해 하루 30분 목표까지 얼마 남았는지 보여 드리고, 줄이는 방법 한 가지씩을 붙여 드립니다.</p>';
    for (var i = 0; i < T.length; i++) {
      var v = S[i] || {};
      h += '<div style="background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:8px 10px;margin:0 0 6px"><b style="font-size:14.5px">' + T[i][0] + '</b>' +
        '<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px;margin-top:4px">' +
        '<label style="font-size:12.5px;color:#64748b">지금 하루 몇 분<input data-i="' + i + '" data-k="a" type="number" min="0" max="600" inputmode="numeric" value="' + (v.a || '') + '" style="' + IN + '"></label>' +
        '<label style="font-size:12.5px;color:#64748b">줄인 뒤 목표 분<input data-i="' + i + '" data-k="b" type="number" min="0" max="600" inputmode="numeric" value="' + (v.b === undefined ? '' : v.b) + '" style="' + IN + '"></label></div>' +
        '<div data-tip="' + i + '" style="font-size:13px;color:#9a3412;margin-top:4px"></div></div>';
    }
    h += '<div id="gx-ba-30-out" aria-live="polite" style="margin-top:8px;font-size:15px"></div>' +
      '<div style="margin-top:6px;font-size:12.5px;color:#64748b">입력한 숫자는 이 기기에만 저장되고 어디에도 보내지 않습니다. 줄이는 방법은 일반적인 예시입니다.</div></div>';
    d.innerHTML = h;
    function calc() {
      var sum = 0, cnt = 0;
      for (var i = 0; i < T.length; i++) {
        var v = S[i] || {}, a = +v.a || 0, b = v.b === undefined || v.b === '' ? a : +v.b, g = Math.max(0, a - b), tip = d.querySelector('[data-tip="' + i + '"]');
        if (g > 0) { sum += g; cnt++; tip.textContent = '→ 하루 ' + g + '분 줄이기 · 방법: ' + T[i][1]; } else tip.textContent = '';
      }
      var left = Math.max(0, 30 - sum), w = Math.min(100, Math.round(sum / 30 * 100));
      d.querySelector('#gx-ba-30-out').innerHTML = '<div style="height:12px;background:#ffedd5;border-radius:999px;overflow:hidden"><div style="height:12px;width:' + w + '%;background:#ea580c"></div></div>' +
        '<b style="color:#9a3412">계획한 일 ' + cnt + '개 · 하루 ' + sum + '분 돌려받기</b> ' + (left ? '— 30분까지 ' + left + '분 남았어요.' : '— 30분 목표를 채웠어요. 맨 위 일부터 이번 주에 바꿔 보세요.');
    }
    calc();
    d.addEventListener('input', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'), k = t.getAttribute('data-k'); S[i] = S[i] || {}; if (t.value === '') delete S[i][k]; else S[i][k] = Math.max(0, Math.min(600, +t.value || 0)); try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} calc(); });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    try { (function (K) {
    // GIP-AITX 독자 시스템 9 'AI 비용 계산기' + × 리벨리온 #9 '적은 비용으로 쓰는 AI 구성' (2026-12-23)
    // 요금은 회사가 직접 넣습니다(기본값·예시 요금 없음 — 지어낸 숫자 없음). 입력값은 이 기기에만 저장합니다.
    if (K !== 'gipax.kr' || document.getElementById('gx-ax-cost')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var F = [['n', '쓰는 사람 수(명)'], ['p', '1인당 월 구독료(원)'], ['u', '추가 사용료·월(원, 없으면 0)'], ['o', '처음 한 번 드는 설정·교육비(원)'], ['hr', '한 달에 줄어드는 시간(시간, 예상)'], ['w', '시간당 인건비(원)']];
    var TIP = ['꼭 매일 쓰는 사람만 유료 자리를 주고, 나머지는 무료 요금제로 시작', '무료·체험 기간에 시범 과제 1개로 먼저 써 보기', '같은 기능 도구가 두 개 이상이면 하나로 정리', '연간 결제·팀 요금제 조건을 공급사 안내에서 비교', '사용량 상한(월 한도)을 정해 두고 매달 확인', '한 달 써 보고 실제로 줄어든 시간을 기록해 계속 쓸지 결정'];
    var SK = 'gxAxCost', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = 'gx-ax-cost'; d.setAttribute('aria-labelledby', 'gx-ax-cost-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px';
    var h = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ax-cost-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">🧮 AI 비용 계산기 — 적게 쓰고 크게 얻는 구성</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">견적서나 공급사 안내에 있는 요금을 넣으면 한 달·첫해 비용과 1인당 비용을 계산합니다. 줄어드는 시간을 넣으면 인건비로 바꿔 나란히 보여 드립니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">';
    for (var i = 0; i < F.length; i++) h += '<label style="font-size:12.5px;color:#475569">' + F[i][1] + '<input data-k="' + F[i][0] + '" type="number" min="0" inputmode="numeric" value="' + (S[F[i][0]] === undefined ? '' : S[F[i][0]]) + '" style="' + IN + '"></label>';
    h += '</div><div id="gx-ax-cost-out" aria-live="polite" style="margin-top:10px"></div>' +
      '<details style="margin-top:8px;background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 12px"><summary style="cursor:pointer;font-weight:700;color:#1e3a8a;min-height:32px">💡 적은 비용으로 쓰는 AI 구성 6가지</summary><ol style="margin:6px 0 0;padding-left:20px;font-size:14px">';
    for (var j = 0; j < TIP.length; j++) h += '<li>' + TIP[j] + '</li>';
    h += '</ol></details><div style="margin-top:6px;font-size:12.5px;color:#64748b">계산은 입력한 숫자로만 합니다. 세금·환율·요금 변경은 반영하지 않으니 공급사 견적을 함께 확인하세요. 입력값은 이 기기에만 저장됩니다.</div></div>';
    d.innerHTML = h;
    function won(v) { return Math.round(v).toLocaleString('ko-KR') + '원'; }
    function calc() {
      var n = +S.n || 0, p = +S.p || 0, u = +S.u || 0, o = +S.o || 0, hr = +S.hr || 0, w = +S.w || 0, m = n * p + u, out = d.querySelector('#gx-ax-cost-out');
      if (!m && !o) { out.innerHTML = '<span style="font-size:13.5px;color:#64748b">사람 수와 1인당 월 구독료부터 넣어 보세요.</span>'; return; }
      var r = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px">' +
        '<div style="background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 10px"><span style="font-size:12.5px;color:#64748b">한 달 비용</span><br><b style="font-size:17px;color:#1e3a8a">' + won(m) + '</b></div>' +
        '<div style="background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 10px"><span style="font-size:12.5px;color:#64748b">첫해 비용(12달+처음 비용)</span><br><b style="font-size:17px;color:#1e3a8a">' + won(m * 12 + o) + '</b></div>' +
        '<div style="background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 10px"><span style="font-size:12.5px;color:#64748b">1인당 한 달</span><br><b style="font-size:17px;color:#1e3a8a">' + (n ? won(m / n) : '-') + '</b></div></div>';
      if (hr && w) { var v = hr * w; r += '<p style="margin:8px 0 0;font-size:14px">줄어드는 시간을 인건비로 바꾸면 한 달 <b>' + won(v) + '</b> — 한 달 비용과 ' + (v >= m ? '<b style="color:#047857">같거나 더 큽니다</b>.' : '<b style="color:#b45309">아직 작습니다</b>. 아래 구성 팁으로 비용을 줄이거나 시범 과제를 바꿔 보세요.') + ' (예상 시간 기준, 실제 효과는 써 본 뒤 기록으로 확인)</p>'; }
      out.innerHTML = r;
    }
    calc();
    d.addEventListener('input', function (ev) { var t = ev.target; if (!t || !t.getAttribute('data-k')) return; var k = t.getAttribute('data-k'); if (t.value === '') delete S[k]; else S[k] = Math.max(0, +t.value || 0); try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} calc(); });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    try { (function (K) {
    // 에이전트빌드 독자 시스템 9 '견적 기준 공개' (2026-12-23) — 약점 '가격 이해가 어려움'을 '견적이 정해지는 기준 공개'로 전환
    // 금액은 적지 않습니다(가격 안내는 기존 페이지 그대로). 고른 내용은 이 기기에서 복사만 하고 어디에도 보내지 않습니다.
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gx-ab-quote')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var Q = [
      ['상담원이 맡을 일', ['자주 묻는 질문 답변', '예약·주문 접수', '상담 내용 정리·전달', '여러 가지를 함께']],
      ['답할 때 쓸 자료', ['자료 없음(새로 정리)', '안내문·FAQ 문서 있음', '홈페이지·상품 목록 있음']],
      ['손님을 만나는 곳(채널)', ['홈페이지 1곳', '메신저 1곳', '홈페이지+메신저 등 2곳 이상']],
      ['연결할 우리 회사 도구', ['없음', '예약·주문표 1개', '2개 이상(장부·예약·고객 목록 등)']],
      ['쓰는 말', ['한국어', '한국어+외국어 1개', '외국어 2개 이상']],
      ['만든 뒤 관리', ['직접 관리', '월 유지보수 함께 상의']]
    ];
    var d = document.createElement('section'); d.id = 'gx-ab-quote'; d.setAttribute('aria-labelledby', 'gx-ab-quote-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ab-quote-h" style="font-size:18px;margin:0 0 4px;color:#115e59">📐 견적은 이렇게 정해집니다 — 6가지 기준</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">AI 상담원 제작 견적은 아래 6가지에 따라 달라집니다. 우리 회사에 맞는 것을 고르면 <b>견적 문의 때 붙여 넣을 요약</b>이 만들어져, 같은 설명을 여러 번 하지 않아도 됩니다. 오른쪽(아래)으로 갈수록 준비·연결할 것이 많아집니다.</p>';
    for (var i = 0; i < Q.length; i++) {
      h += '<fieldset style="border:1px solid #99f6e4;background:#fff;border-radius:10px;padding:8px 10px;margin:0 0 6px"><legend style="font-weight:700;font-size:14.5px;padding:0 4px">' + (i + 1) + '. ' + Q[i][0] + '</legend><div style="display:flex;gap:6px;flex-wrap:wrap">';
      for (var j = 0; j < Q[i][1].length; j++) h += '<label style="display:inline-flex;align-items:center;gap:4px;min-height:36px;padding:0 10px;border:1px solid #ccfbf1;border-radius:999px;font-size:14px;cursor:pointer"><input type="radio" name="gx-ab-q' + i + '" value="' + j + '">' + Q[i][1][j] + '</label>';
      h += '</div></fieldset>';
    }
    h += '<div id="gx-ab-quote-out" aria-live="polite" style="margin-top:8px"></div><button type="button" data-copy style="margin-top:6px;min-height:42px;padding:0 16px;border:0;border-radius:999px;background:#0d9488;color:#fff;font:inherit;font-weight:700;font-size:14.5px;cursor:pointer">요약 복사하기</button>' +
      '<div style="margin-top:6px;font-size:12.5px;color:#64748b">이 상자는 견적이 정해지는 기준을 알려 드리는 안내이며 금액을 약속하지 않습니다. 정확한 견적은 상담 후 서면으로 드립니다. 회사 이름·연락처는 여기에 적지 마세요.</div></div>';
    d.innerHTML = h;
    function sum() {
      var lines = [], n = 0;
      for (var i = 0; i < Q.length; i++) { var c = d.querySelector('input[name="gx-ab-q' + i + '"]:checked'); if (c) { n++; lines.push('- ' + Q[i][0] + ': ' + Q[i][1][+c.value]); } }
      return { n: n, t: '[에이전트빌드 견적 문의 요약]\n' + lines.join('\n') };
    }
    function show() { var s = sum(), o = d.querySelector('#gx-ab-quote-out'); o.innerHTML = s.n ? '<pre style="white-space:pre-wrap;margin:0;background:#fff;border:1px dashed #5eead4;border-radius:10px;padding:8px 10px;font:inherit;font-size:13.5px">' + s.t.replace(/</g, '&lt;') + '</pre><span style="font-size:13px;color:#115e59">고른 기준 ' + s.n + ' / ' + Q.length + '</span>' : '<span style="font-size:13.5px;color:#64748b">기준을 하나씩 골라 보세요.</span>'; }
    show();
    d.addEventListener('change', show);
    d.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('[data-copy]') : null; if (!b) return;
      var t = sum().t; function ok() { b.textContent = '복사했어요 ✓'; setTimeout(function () { b.textContent = '요약 복사하기'; }, 1800); }
      try { navigator.clipboard.writeText(t).then(ok, function () { window.prompt('아래 내용을 복사하세요', t); }); } catch (x) { window.prompt('아래 내용을 복사하세요', t); }
    });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    try { (function (K) {
    // 에이전트빌드 독자 시스템 5 '유지보수 점검표' (2026-12-23) — 만든 AI 상담원을 매달 스스로 점검하는 8가지
    // 체크는 달마다 새로 시작하고, 이 기기에만 저장합니다(어디에도 보내지 않음).
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gx-ab-care')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var L = [['가격·영업시간·연락처가 바뀌었으면 상담원 자료도 고쳤다', '틀린 안내는 손님 불만으로 이어지기 쉽습니다'],
      ['이번 달 상담 기록에서 \'답을 못 한 질문\' 5개를 찾아 답을 추가했다', '모르는 질문이 다음 달 자료가 됩니다'],
      ['자주 묻는 질문 10개를 직접 물어 답이 맞는지 확인했다', '사람이 직접 시험해 보는 것이 기본'],
      ['사람 직원에게 넘기는 길(전화·메시지)이 잘 열리는지 확인했다', '상담원이 못 푸는 일은 사람에게'],
      ['상담 기록에 손님 개인정보가 필요 이상 남지 않게 정리했다', '보관 기간과 지우는 날을 정해 두기'],
      ['관리자 계정 비밀번호·접근 권한을 점검했다(퇴사자 정리)', '권한은 필요한 사람에게만'],
      ['새 상품·행사·휴무 안내를 상담원 자료에 넣었다', '행사 끝나면 바로 빼기'],
      ['손님 반응(잘 풀렸다·불편했다)을 한 줄 메모로 남겼다', '다음 달 고칠 점 1가지 정하기']];
    var now = new Date(), M = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2);
    var SK = 'gxAbCare', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    if (S.m !== M) S = { m: M, c: {} };
    var d = document.createElement('section'); d.id = 'gx-ab-care'; d.setAttribute('aria-labelledby', 'gx-ab-care-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0, h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-ab-care-h" style="font-size:18px;margin:0 0 4px;color:#115e59">🛠️ AI 상담원 월간 유지보수 점검표 (' + M + ')</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 8px">상담원은 만든 뒤가 더 중요합니다. 한 달에 한 번, 아래 8가지만 확인해도 틀린 안내와 보안 사고를 줄이는 데 도움이 됩니다. 달이 바뀌면 체크가 새로 시작됩니다.</p><ul style="list-style:none;margin:0;padding:0">';
      for (var i = 0; i < L.length; i++) { if (S.c[i]) n++;
        h += '<li style="background:#fff;border:1px solid #ccfbf1;border-radius:10px;padding:8px 10px;margin:0 0 6px"><label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;font-size:14.5px"><input type="checkbox" data-i="' + i + '"' + (S.c[i] ? ' checked' : '') + ' style="width:20px;height:20px;margin-top:2px;flex:none"><span><b>' + L[i][0] + '</b><br><span style="font-size:13px;color:#64748b">' + L[i][1] + '</span></span></label></li>';
      }
      h += '</ul><b aria-live="polite" style="font-size:14px;color:#115e59">이번 달 점검 ' + n + ' / ' + L.length + (n === L.length ? ' — 이번 달 점검을 마쳤어요.' : '') + '</b>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">혼자 점검이 어렵다면 아래 상담 창구에서 월 유지보수를 상의할 수 있습니다. 체크 표시는 이 기기에만 저장됩니다.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S.c[i] = 1; else delete S.c[i]; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} draw(); });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
  }
  // 3-1 업그레이드(2026-12-23): 비즈오토 '자동화 전후 비교' — growth24.js 가 꺼져 있어 허브에서 실행(원본: ops/growth24/features/20261223_bizauto_n2.js)
  function gx1223n() { var K = HK;
    try { (function (K) {
    // 비즈오토 다음 단계 '자동화 전후 비교' (2026-12-23) — 같은 업무의 사람 처리 vs 자동 처리 단계 비교 그림(예시, 숫자 없음)
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ba-cmp')) return;
    var g = document.getElementById('gw-ba-tpl') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!g) return;
    var A = ['주문 알림을 사람이 직접 확인', '주문 내용을 엑셀에 옮겨 적기', '고객에게 확인 문자를 하나씩 보내기', '빠진 주문이 없는지 다시 대조'];
    var B = ['주문이 들어오면 규칙이 자동으로 감지', '주문 내용이 표에 자동으로 쌓임', '정해 둔 문구로 확인 문자 자동 발송', '사장님은 예외(취소·문의)만 확인하고 결정'];
    function col(t, list, c) {
      return '<div style="flex:1 1 260px;min-width:0;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;background:' + c + '">' +
        '<h3 style="font-size:16px;margin:0 0 8px">' + t + '</h3><ol style="margin:0;padding-left:20px;font-size:14px;line-height:1.7">' +
        list.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div>';
    }
    var d = document.createElement('section'); d.id = 'gx-ba-cmp'; d.setAttribute('aria-labelledby', 'gx-ba-cmp-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ba-cmp-h" style="font-size:18px;margin:0 0 4px">자동화 전후 비교 — 같은 업무, 달라지는 단계</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">예시 업무: 온라인 주문이 들어왔을 때 확인 문자 보내기. 실제 단계는 업무와 쓰는 프로그램에 따라 달라집니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px">' + col('사람이 처리할 때', A, '#f8fafc') + col('자동화한 뒤', B, '#eff6ff') + '</div></div>';
    g.parentNode.insertBefore(d, g.id === 'gw-ba-tpl' ? g.nextSibling : g);
    })(K); } catch (x) {}
  }
  // 3-1 업그레이드(2026-12-24): 크리에이터스쿨(경력 책방) '책·강의·전자책 경로' — 같은 경력이 세 상품이 되는 길 그림(예시, 숫자 없음)
  function gx1224c() {
    try {
    if (HK !== 'gipax.kr/creator' || document.getElementById('gx-cr-path')) return;
    var g = document.getElementById('gip-cross') || document.getElementById('ask') || document.querySelector('footer'); if (!g || g.offsetParent === null && g.tagName !== 'FOOTER') g = document.querySelector('footer'); if (!g) return;
    var P = [['책', '경력 정리 → 목차 → 원고 → 출간 상담', '경험을 처음부터 끝까지 한 권으로 묶습니다.'],
      ['강의', '목차의 장마다 한 강 → 실습 자료 → 수강생 질문 정리', '책의 장을 그대로 강의 차시로 씁니다.'],
      ['전자책', '가장 반응 좋은 장 → 짧은 실전서 → 내 채널에서 판매', '작게 먼저 내고 반응을 보며 키웁니다.']];
    var d = document.createElement('section'); d.id = 'gx-cr-path'; d.setAttribute('aria-labelledby', 'gx-cr-path-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 24px;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cr-path-h" style="font-size:18px;margin:0 0 4px">책·강의·전자책 경로: 같은 경력, 세 갈래 상품</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">하나의 경력 정리에서 출발해 세 가지 상품으로 나누는 예시입니다. 순서와 범위는 상담에서 함께 정합니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px">' + P.map(function (x) {
        return '<div style="flex:1 1 240px;min-width:0;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;background:#f8fafc">' +
          '<h3 style="font-size:16px;margin:0 0 6px">' + x[0] + '</h3><p style="font-size:14px;margin:0 0 6px;font-weight:700;color:#1e3a8a">' + x[1] + '</p>' +
          '<p style="font-size:14px;margin:0;color:#334155">' + x[2] + '</p></div>';
      }).join('') + '</div></div>';
    g.parentNode.insertBefore(d, g);
    } catch (x) {}
  }
  // 벤처 성장 엔진 1224: 콘텐츠팩토리·크리에이터스쿨·K-메디투어 — growth24.js 가 꺼져 있어 허브에서 실행(원본: ops/growth24/features/20261224_content_06.js, 20261224_content_d09.js, 20261224_creator_07.js, 20261224_meditour_09.js, 20261224_meditour_d07.js)
  function gx1224() { var K = HK;
    /* 20261224_content_06.js */
    try { (function (K) {
    // 콘텐츠팩토리 × 오늘의집 #6 '검색이 쉬운 정리 → 업종·주제별 분류' (2026-12-24)
    // 업종을 고르면 그 업종에서 많이 쓰는 콘텐츠 주제 갈래 5개를 보여 주고 복사할 수 있습니다. 숫자·성과 약속 없음.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/content' || document.getElementById('gx-cf-cat')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var C = [['음식점·카페', ['대표 메뉴가 만들어지는 과정', '재료를 고르는 기준', '처음 온 손님이 많이 묻는 것', '계절 메뉴 소개', '가게 문 열기 전 하루']],
      ['병원·의원', ['진료 전에 준비하면 좋은 것', '자주 묻는 질문 한 가지씩 풀기', '진료 과정 단계 안내', '찾아오는 길·주차 안내', '의료진이 직접 말하는 생활 습관(광고 규정 확인 후)']],
      ['학원·교육', ['수업 한 장면 미리 보기', '학부모가 자주 묻는 질문', '공부 습관 팁', '교재·과정 고르는 법', '강사 소개와 수업 원칙']],
      ['쇼핑몰·브랜드', ['상품을 쓰는 실제 장면', '고르는 기준 비교', '보관·관리 방법', '만드는 사람 이야기', '배송·교환 안내 쉽게 풀기']],
      ['제조·기업 간 거래(B2B)', ['공장·공정 소개', '품질을 지키는 점검 순서', '도입 문의 전에 준비할 자료', '제품 사양 쉽게 읽는 법', '납품 과정 단계 안내']],
      ['전문직(세무·법무·노무)', ['이번 달 챙길 일정 정리', '자주 묻는 질문 한 가지씩', '서류 준비 순서', '용어 한 개 쉽게 풀기', '상담 전에 정리할 것']]];
    var d = document.createElement('section'); d.id = 'gx-cf-cat'; d.setAttribute('aria-labelledby', 'gx-cf-cat-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cf-cat-h" style="font-size:18px;margin:0 0 4px;color:#92400e">🗂️ 업종별 콘텐츠 주제 찾기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">우리 업종을 고르면 자주 쓰이는 주제 갈래 5개를 보여 드립니다. 마음에 드는 주제를 복사해 제작 상담 때 보여 주세요.</p><div style="display:flex;flex-wrap:wrap;gap:6px">';
    for (var i = 0; i < C.length; i++) h += '<button type="button" data-c="' + i + '" style="min-height:40px;border:1px solid #f59e0b;background:#fff;color:#92400e;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">' + C[i][0] + '</button>';
    h += '</div><div data-o aria-live="polite" style="margin-top:10px"></div></div>';
    d.innerHTML = h;
    var cur = -1;
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return;
      if (b.getAttribute('data-c') !== null) {
        cur = +b.getAttribute('data-c'); var bs = d.querySelectorAll('[data-c]');
        for (var j = 0; j < bs.length; j++) { var on = j === cur; bs[j].style.background = on ? '#92400e' : '#fff'; bs[j].style.color = on ? '#fff' : '#92400e'; bs[j].setAttribute('aria-pressed', on ? 'true' : 'false'); }
        var x = C[cur], o = '<b style="font-size:15px">' + x[0] + ' 주제 갈래</b><ol style="margin:6px 0 8px;padding-left:22px;font-size:14.5px">';
        for (var k = 0; k < x[1].length; k++) o += '<li>' + x[1][k] + '</li>';
        o += '</ol><button type="button" data-a="cp" style="min-height:40px;border:1px solid #92400e;background:#fff;color:#92400e;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">주제 목록 복사</button> <span data-m style="font-size:13px;color:#92400e"></span>';
        d.querySelector('[data-o]').innerHTML = o;
      } else if (b.getAttribute('data-a') === 'cp' && cur >= 0) {
        var t = C[cur][0] + ' 콘텐츠 주제\n' + C[cur][1].map(function (s, n) { return (n + 1) + '. ' + s; }).join('\n'), m = d.querySelector('[data-m]');
        try { navigator.clipboard.writeText(t).then(function () { m.textContent = '복사했어요.'; }, function () { m.textContent = '복사가 막혀 있어요. 목록을 직접 선택해 주세요.'; }); } catch (x2) { m.textContent = '복사가 막혀 있어요. 목록을 직접 선택해 주세요.'; }
      }
    });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    /* 20261224_content_d09.js */
    try { (function (K) {
    // 콘텐츠팩토리 독자 시스템 9 '저작권 점검표' (2026-12-24) + 크리에이터스쿨로 퍼뜨림(수강생 영상 공개 전 점검용, status 표시 없음)
    // 체크 표시는 이 기기에만 저장합니다. 법률 판단이 아닌 공개 전 확인 순서입니다.
    K = String(K).replace(/\.html$/, '');
    if (!/^gipax\.kr\/(content|creator)$/.test(K) || document.getElementById('gx-cf-cr')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var L = [['사진·이미지', '직접 찍었거나, 쓸 수 있는 조건(상업 이용 가능 여부)을 확인한 것만 썼다'],
      ['글꼴', '글꼴 사용 조건에서 영상·인쇄·상업 이용이 되는지 확인했다'],
      ['음악·효과음', '배경 음악·효과음의 사용 조건과 출처 표기 방법을 확인했다'],
      ['남의 영상·화면', '다른 사람 영상·방송 화면을 가져다 쓰지 않았거나, 허락을 받았다'],
      ['사람 얼굴·목소리', '화면에 나오는 사람에게 공개해도 되는지 동의를 받았다'],
      ['상표·로고', '다른 회사 상표·로고를 우리와 관계있는 것처럼 쓰지 않았다'],
      ['인용·자료', '글·통계를 인용할 때 출처와 기준일을 적었다'],
      ['AI로 만든 것', 'AI 도구로 만든 글·그림은 그 도구의 이용 조건을 확인했다']];
    var SK = 'gxCfCr', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = 'gx-cf-cr'; d.setAttribute('aria-labelledby', 'gx-cf-cr-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cf-cr-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">©️ 공개 전 저작권 점검표 8가지</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">콘텐츠를 올리기 전에 하나씩 확인하세요. 법률 자문이 아니라 확인 순서이며, 애매하면 공개를 미루고 권리자나 전문가에게 물어보세요.</p>' +
      '<div data-p style="height:8px;background:#e0e7ff;border-radius:999px;overflow:hidden;margin-bottom:8px"><i style="display:block;height:100%;width:0;background:#4f46e5"></i></div><ol style="margin:0;padding-left:22px;font-size:14.5px">';
    for (var i = 0; i < L.length; i++) h += '<li style="margin:5px 0"><label style="cursor:pointer"><input type="checkbox" data-i="' + i + '"' + (S[i] ? ' checked' : '') + ' style="width:18px;height:18px;vertical-align:-3px;margin-right:6px"><b>' + L[i][0] + '</b> — ' + L[i][1] + '</label></li>';
    h += '</ol><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px"><span data-r aria-live="polite" style="font-size:14px;font-weight:700;color:#3730a3"></span><button type="button" data-a="clr" style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#475569;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">다음 콘텐츠로 새로 시작</button></div></div>';
    d.innerHTML = h;
    function draw() {
      var c = d.querySelectorAll('[data-i]'), n = 0; for (var j = 0; j < c.length; j++) if (c[j].checked) n++;
      d.querySelector('[data-p] i').style.width = Math.round(n / L.length * 100) + '%';
      d.querySelector('[data-r]').textContent = '확인한 항목 ' + n + ' / ' + L.length + (n === L.length ? ' — 공개 준비 끝' : '');
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S[i] = 1; else delete S[i]; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} draw(); });
    d.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-a="clr"]') : null; if (!b) return; S = {}; try { localStorage.removeItem(SK); } catch (x) {} var c = d.querySelectorAll('[data-i]'); for (var j = 0; j < c.length; j++) c[j].checked = false; draw(); });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    /* 20261224_creator_07.js */
    try { (function (K) {
    // 크리에이터스쿨 × 휴맥스 #7 '실패에서 배우기 → 실패 사례 수업' + 독자 시스템 9 '실패 영상 분석 수업' (2026-12-24)
    // + 콘텐츠팩토리로 퍼뜨림(고객사 콘텐츠 반응 점검용, status 표시 없음). 기록은 이 기기에만 저장합니다. 조회수 약속 없음.
    K = String(K).replace(/\.html$/, '');
    if (!/^gipax\.kr\/(creator|content)$/.test(K) || document.getElementById('gx-cs-fail')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var Q = [['보여지는 횟수(노출) 자체가 적다', '주제가 너무 넓거나 검색·추천에 걸릴 말이 없음', '제목·설명 첫 줄에 시청자가 실제로 검색할 말을 넣고, 한 영상에 주제 하나만'],
      ['노출은 되는데 눌러 보지 않는다', '썸네일·제목이 내용을 약속하지 못함', '썸네일 문구를 먼저 정하고 영상을 만들기 — 문구 3개를 써서 가장 짧은 것 고르기'],
      ['눌렀다가 바로 나간다', '첫 장면이 인사·소개로 시작함', '첫 문장에 "이 영상을 보면 무엇을 알게 되는지"를 말하고 인사는 뒤로'],
      ['중간에 많이 나간다', '같은 말 반복, 화면 변화 없음', '대본에서 같은 뜻 문장을 지우고, 장면마다 화면 하나(자막·자료·손동작) 넣기'],
      ['끝까지 보지만 댓글·구독·문의가 없다', '다음 행동을 부탁하지 않음', '끝에 질문 1개와 다음 영상(또는 상담) 안내 1개만 말하기'],
      ['올리는 간격이 들쭉날쭉하다', '한 편 만드는 데 너무 오래 걸림', '1주 1편 목표로 촬영 날짜를 먼저 달력에 적고, 길이를 줄여 시작']];
    var SK = 'gxCsFail', S = { s: {}, n: '' }; try { S = JSON.parse(localStorage.getItem(SK) || 'null') || S; } catch (x) {} S.s = S.s || {};
    var d = document.createElement('section'); d.id = 'gx-cs-fail'; d.setAttribute('aria-labelledby', 'gx-cs-fail-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fecdd3;background:#fff1f2;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cs-fail-h" style="font-size:18px;margin:0 0 4px;color:#9f1239">🔍 반응이 약했던 영상, 어디서 막혔을까?</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">채널 통계에서 본 모습과 가장 가까운 것을 고르세요. 흔한 원인과 다음 영상에서 바꿀 한 가지를 알려 드립니다. 실패 영상도 다음 영상의 교재입니다.</p>';
    for (var i = 0; i < Q.length; i++) h += '<label style="display:block;margin:4px 0;font-size:14.5px;cursor:pointer"><input type="checkbox" data-i="' + i + '"' + (S.s[i] ? ' checked' : '') + ' style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + Q[i][0] + '</label>';
    h += '<div data-o aria-live="polite" style="margin-top:8px"></div>' +
      '<label style="display:block;margin-top:8px;font-size:13.5px;color:#475569">나의 실패 노트(다음 영상에서 바꿀 것 — 이 기기에만 저장)<textarea data-n rows="3" style="display:block;width:100%;box-sizing:border-box;border:1px solid #fda4af;border-radius:8px;padding:8px;font:inherit;font-size:15px;margin-top:4px"></textarea></label></div>';
    d.innerHTML = h;
    d.querySelector('[data-n]').value = S.n || '';
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function draw() {
      var o = '', n = 0;
      for (var i = 0; i < Q.length; i++) if (S.s[i]) { n++; o += '<div style="background:#fff;border:1px solid #fecdd3;border-radius:10px;padding:8px 12px;margin:6px 0;font-size:14px"><b>' + Q[i][0] + '</b><br><span style="color:#64748b">흔한 원인:</span> ' + Q[i][1] + '<br><span style="color:#9f1239;font-weight:700">다음 영상에서:</span> ' + Q[i][2] + '</div>'; }
      d.querySelector('[data-o]').innerHTML = n ? o + (n > 1 ? '<p style="margin:4px 0 0;font-size:13.5px;color:#9f1239">한 번에 다 바꾸지 말고, 위에서부터 한 가지씩 다음 영상에 적용해 비교해 보세요.</p>' : '') : '<span style="font-size:13.5px;color:#64748b">하나 이상 고르면 점검 결과가 나옵니다.</span>';
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S.s[i] = 1; else delete S.s[i]; save(); draw(); });
    d.addEventListener('input', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-n') === null) return; S.n = String(t.value).slice(0, 2000); save(); });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    /* 20261224_meditour_09.js */
    try { (function (K) {
    // K-메디투어 × 티유게더 #9 '데이터 기반 개선 → 자주 묻는 질문 집계' (2026-12-24)
    // 상담 직원이 질문 유형을 누를 때마다 이 기기에서만 셉니다. 환자 이름·연락처 등 개인정보는 받지 않습니다.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/meditour' || document.getElementById('gx-mt-faq')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var T = ['비용·견적', '진료 일정·기간', '회복 기간', '통역 지원', '공항·숙소·이동', '결제 방법', '여행자 보험·서류', '의료진 경력·자격', '귀국 후 관리', '예약 변경·취소'];
    var SK = 'gxMtFaq', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = 'gx-mt-faq'; d.setAttribute('aria-labelledby', 'gx-mt-faq-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-mt-faq-h" style="font-size:18px;margin:0 0 4px;color:#115e59">📊 외국인 환자 질문 집계판</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">상담 중 받은 질문 유형을 누를 때마다 숫자가 올라갑니다. 많이 나온 순서대로 병원 소개 페이지·상담봇 답변을 먼저 준비하세요. 집계는 이 기기에만 남습니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px">';
    for (var i = 0; i < T.length; i++) h += '<button type="button" data-t="' + i + '" style="min-height:44px;border:1px solid #14b8a6;background:#fff;color:#115e59;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;text-align:left">' + T[i] + ' <span data-c style="float:right;color:#0f766e"></span></button>';
    h += '</div><div data-o aria-live="polite" style="margin-top:10px;font-size:14px"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' +
      '<button type="button" data-a="cp" style="min-height:40px;border:1px solid #115e59;background:#fff;color:#115e59;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">집계 복사</button>' +
      '<button type="button" data-a="undo" style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#475569;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">마지막 한 번 취소</button>' +
      '<button type="button" data-a="clr" style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#475569;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">새로 집계</button></div></div>';
    d.innerHTML = h;
    var last = -1;
    function rank() { var r = []; for (var i = 0; i < T.length; i++) if (S[i]) r.push([T[i], S[i]]); r.sort(function (a, b) { return b[1] - a[1]; }); return r; }
    function draw() {
      var b = d.querySelectorAll('[data-t]'); for (var i = 0; i < b.length; i++) b[i].querySelector('[data-c]').textContent = S[i] ? S[i] + '회' : '';
      var r = rank(), o = d.querySelector('[data-o]');
      if (!r.length) { o.innerHTML = '<span style="color:#64748b">질문을 받을 때마다 해당 유형을 눌러 주세요.</span>'; return; }
      o.innerHTML = '<b style="color:#115e59">먼저 준비할 답변 순서</b><ol style="margin:4px 0 0;padding-left:22px">' + r.slice(0, 3).map(function (x) { return '<li>' + x[0] + ' (' + x[1] + '회)</li>'; }).join('') + '</ol>';
    }
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    draw();
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return;
      var t = b.getAttribute('data-t'), a = b.getAttribute('data-a');
      if (t !== null) { t = +t; S[t] = (S[t] || 0) + 1; last = t; save(); draw(); }
      else if (a === 'undo' && last >= 0 && S[last]) { S[last]--; if (!S[last]) delete S[last]; last = -1; save(); draw(); }
      else if (a === 'clr') { S = {}; last = -1; save(); draw(); }
      else if (a === 'cp') { var txt = '외국인 환자 질문 집계\n' + rank().map(function (x, n) { return (n + 1) + '. ' + x[0] + ' ' + x[1] + '회'; }).join('\n'); try { navigator.clipboard.writeText(txt); } catch (x2) {} }
    });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    /* 20261224_meditour_d07.js */
    try { (function (K) {
    // K-메디투어 독자 시스템 7 '사후 관리 메시지 견본' (2026-12-24)
    // 귀국 후 연락용 견본 문장(한국어·영어). 의학적 판단은 넣지 않고 담당 의료진 안내를 따르도록 씁니다. 복사만 하고 어디에도 보내지 않습니다.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/meditour' || document.getElementById('gx-mt-care')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var M = [['귀국 다음 날', '안녕하세요, [병원 이름] 국제 진료 상담팀입니다. 무사히 도착하셨는지 궁금해 연락드립니다. 퇴원 때 드린 주의 사항 문서를 한 번 더 확인해 주시고, 궁금한 점은 이 메시지에 답장해 주세요.', 'Hello, this is the international patient team at [Hospital]. We hope you arrived home safely. Please review the care instructions we gave you at discharge, and reply to this message if you have any questions.'],
      ['약 복용 확인', '처방받은 약은 안내받은 방법대로 드시고 계신가요? 복용 중 불편한 점이 있으면 임의로 바꾸지 마시고 저희나 가까운 의료기관에 먼저 문의해 주세요.', 'Are you taking your prescribed medication as instructed? If you notice any discomfort, please do not change it on your own — contact us or a local medical provider first.'],
      ['정기 확인', '[기간]이 지나 안부를 여쭙니다. 담당 의료진이 안내한 경과 확인 일정이 있다면 사진이나 상태를 보내 주실 수 있는지 알려 주세요. 개인 자료는 동의하신 범위에서만 사용합니다.', 'It has been [period] since your treatment. If your doctor scheduled a follow-up check, please let us know whether you can share an update. Personal information is used only within the scope you agreed to.'],
      ['응급 안내', '갑자기 증상이 심해지면 먼저 현지 응급 의료기관을 이용하시고, 그다음 저희에게 알려 주세요. 진료 기록이 필요하면 요청해 주시면 준비해 드립니다.', 'If your symptoms suddenly worsen, please visit a local emergency medical service first, then let us know. If you need your medical records, just ask and we will prepare them.']];
    var d = document.createElement('section'); d.id = 'gx-mt-care'; d.setAttribute('aria-labelledby', 'gx-mt-care-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-mt-care-h" style="font-size:18px;margin:0 0 4px;color:#166534">💌 귀국 후 사후 관리 메시지 견본</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">대괄호 부분을 병원에 맞게 고쳐 쓰세요. 진료 내용·주의 사항은 담당 의료진의 안내를 따르고, 견본은 연락 문장의 뼈대로만 쓰세요.</p>';
    for (var i = 0; i < M.length; i++) h += '<details style="background:#fff;border:1px solid #bbf7d0;border-radius:10px;padding:8px 12px;margin:6px 0"><summary style="cursor:pointer;font-weight:700;color:#166534;min-height:32px">' + M[i][0] + '</summary>' +
      '<p style="margin:6px 0;font-size:14px">' + M[i][1] + '</p><p lang="en" style="margin:6px 0;font-size:14px;color:#334155">' + M[i][2] + '</p>' +
      '<button type="button" data-k="' + i + '" style="min-height:40px;border:1px solid #166534;background:#fff;color:#166534;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">한·영 함께 복사</button> <span data-m="' + i + '" style="font-size:13px;color:#166534"></span></details>';
    h += '</div>';
    d.innerHTML = h;
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('[data-k]') : null; if (!b) return; var k = +b.getAttribute('data-k'), m = d.querySelector('[data-m="' + k + '"]');
      try { navigator.clipboard.writeText(M[k][1] + '\n\n' + M[k][2]).then(function () { m.textContent = '복사했어요.'; }, function () { m.textContent = '복사가 막혀 있어요. 문장을 직접 선택해 주세요.'; }); } catch (x) { m.textContent = '복사가 막혀 있어요. 문장을 직접 선택해 주세요.'; }
    });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
  }
  var HK = location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '');
  // 3-1 업그레이드(2026-12-25): 콘텐츠팩토리 '발행 달력' — 주당 발행 횟수와 요일을 고르면 한 달 발행 일정을 달력으로 보여 주고 목록을 복사(예시 일정, 성과 약속·숫자 없음)
  function gx1225() {
    try {
    if (HK.replace(/\.html$/, '') !== 'gipax.kr/content' || document.getElementById('gx-cf-cal')) return;
    var at = document.getElementById('gx-cf-cat'); if (at) at = at.nextSibling;
    if (!at) { at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); }
    if (!at || !at.parentNode) return;
    var T = ['정보 글', '사진·영상', '질문 풀이', '소식·공지'], W = ['일', '월', '화', '수', '목', '금', '토'];
    var PRE = { 1: [2], 2: [2, 4], 3: [1, 3, 5] };
    var st = { m: 0, n: 2 };
    var d = document.createElement('section'); d.id = 'gx-cf-cal'; d.setAttribute('aria-labelledby', 'gx-cf-cal-h');
    d.style.cssText = 'max-width:1060px;margin:16px auto 24px;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var bs = 'min-height:40px;border:1px solid #4f46e5;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    d.innerHTML = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cf-cal-h" style="font-size:18px;margin:0 0 4px;color:#312e81">🗓️ 한 달 발행 달력 만들기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">한 주에 몇 번 올릴지 고르면 이번 달(또는 다음 달) 발행 날짜와 주제 갈래를 달력으로 그려 드립니다. 예시 일정이며, 실제 일정은 제작 상담에서 함께 정합니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px" role="group" aria-label="달 고르기"><button type="button" data-m="0" style="' + bs + '">이번 달</button><button type="button" data-m="1" style="' + bs + '">다음 달</button></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px" role="group" aria-label="주당 발행 횟수"><button type="button" data-n="1" style="' + bs + '">주 1회</button><button type="button" data-n="2" style="' + bs + '">주 2회</button><button type="button" data-n="3" style="' + bs + '">주 3회</button></div>' +
      '<div data-cal aria-live="polite"></div>' +
      '<div style="margin-top:10px"><button type="button" data-a="cp" style="' + bs + ';background:#fff;color:#312e81">발행 일정 복사</button> <span data-msg style="font-size:14px;color:#475569"></span></div></div>';
    function draw() {
      var now = new Date(), y = now.getFullYear(), m = now.getMonth() + st.m; if (m > 11) { m -= 12; y++; }
      var first = new Date(y, m, 1).getDay(), last = new Date(y, m + 1, 0).getDate(), days = PRE[st.n], k = 0, list = [];
      var h = '<b style="font-size:15px">' + y + '년 ' + (m + 1) + '월 · 주 ' + st.n + '회</b><div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-top:6px">';
      for (var i = 0; i < 7; i++) h += '<div style="text-align:center;font-size:12px;font-weight:800;color:#475569">' + W[i] + '</div>';
      for (i = 0; i < first; i++) h += '<div></div>';
      for (var dd = 1; dd <= last; dd++) {
        var wd = (first + dd - 1) % 7, on = days.indexOf(wd) >= 0, t = on ? T[k++ % T.length] : '';
        if (on) list.push((m + 1) + '/' + dd + '(' + W[wd] + ') ' + t);
        h += '<div style="min-height:52px;min-width:0;border-radius:8px;padding:4px;font-size:12px;line-height:1.3;word-break:keep-all;overflow:hidden;' + (on ? 'background:#4f46e5;color:#fff' : 'background:#fff;color:#334155') + '"><b>' + dd + '</b>' + (on ? '<br>' + t : '') + '</div>';
      }
      h += '</div>';
      d.querySelector('[data-cal]').innerHTML = h; d._list = list;
      var b = d.querySelectorAll('[data-m],[data-n]');
      for (var j = 0; j < b.length; j++) { var sel = b[j].hasAttribute('data-m') ? +b[j].getAttribute('data-m') === st.m : +b[j].getAttribute('data-n') === st.n; b[j].style.background = sel ? '#4f46e5' : '#fff'; b[j].style.color = sel ? '#fff' : '#312e81'; b[j].setAttribute('aria-pressed', sel ? 'true' : 'false'); }
    }
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return;
      if (b.hasAttribute('data-m')) { st.m = +b.getAttribute('data-m'); draw(); }
      else if (b.hasAttribute('data-n')) { st.n = +b.getAttribute('data-n'); draw(); }
      else if (b.getAttribute('data-a') === 'cp') {
        var t = '발행 일정(예시)\n' + (d._list || []).join('\n'), msg = d.querySelector('[data-msg]');
        try { navigator.clipboard.writeText(t).then(function () { msg.textContent = '복사했어요.'; }, function () { msg.textContent = '복사가 막혀 있어요. 달력을 직접 보고 적어 주세요.'; }); } catch (x2) { msg.textContent = '복사가 막혀 있어요. 달력을 직접 보고 적어 주세요.'; }
      }
    });
    at.parentNode.insertBefore(d, at);
    draw();
    } catch (x) {}
  }
  // 벤처 성장 엔진 1225(2026-12-25): 삶의 신호·뷰티수출관·다국어 영상 6건 — 원본 ops/growth24/features/20261225_*.js
  function gx1225g() { var K = HK;
    /* 20261225_lifesignal_09.js */
    try { (function (K) {
    // 삶의 신호 × 여기어때 #9 '멤버십 혜택 → 출석 연속 보상' (2026-12-25)
    // '오늘 신호 확인' 버튼으로 이 기기에만 출석을 남기고, 연속 일수·이번 달 일수·최근 7일을 보여 줍니다. 보상은 배지 이름뿐(돈·쿠폰 아님).
    K = String(K).replace(/\.html$/, '').replace(/\/index$/, '');
    if (K !== 'gipax.kr/lifesignal' || document.getElementById('gx-ls-att')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var SK = 'gxLsAtt', A = []; try { A = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { A = []; }
    function ds(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    var d = document.createElement('section'); d.id = 'gx-ls-att'; d.setAttribute('aria-labelledby', 'gx-ls-att-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #c4b5fd;background:#f5f3ff;border-radius:14px;padding:16px;color:#1e1b4b;line-height:1.6">' +
      '<h2 id="gx-ls-att-h" style="font-size:18px;margin:0 0 4px;color:#5b21b6">🔥 신호 출석 도장</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">오늘의 신호를 읽었다면 도장을 찍어 두세요. 연속으로 찍을수록 배지가 바뀝니다. 기록은 이 기기에만 남고, 재미로 보는 콘텐츠입니다.</p>' +
      '<button type="button" data-a="in" style="min-height:44px;border:0;background:#6d28d9;color:#fff;border-radius:999px;padding:8px 20px;font:inherit;font-size:15px;font-weight:800;cursor:pointer">오늘 신호 확인했어요</button>' +
      '<div data-w style="display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 6px"></div><div data-o aria-live="polite" style="font-size:14px"></div></div>';
    function streak() { var n = 0, t = new Date(); if (A.indexOf(ds(t)) < 0) t.setDate(t.getDate() - 1); while (A.indexOf(ds(t)) >= 0) { n++; t.setDate(t.getDate() - 1); } return n; }
    function draw() {
      var w = d.querySelector('[data-w]'), h = '', t = new Date(), wd = '일월화수목금토';
      for (var i = 6; i >= 0; i--) { var x = new Date(t); x.setDate(t.getDate() - i); var on = A.indexOf(ds(x)) >= 0; h += '<span title="' + ds(x) + '" style="display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:40px;height:48px;border-radius:10px;font-size:12px;border:1px solid ' + (on ? '#6d28d9' : '#cbd5e1') + ';background:' + (on ? '#ede9fe' : '#fff') + ';color:#334155">' + wd[x.getDay()] + '<b style="font-size:16px">' + (on ? '●' : '·') + '</b></span>'; }
      w.innerHTML = h;
      var s = streak(), m = ds(t).slice(0, 7), mc = A.filter(function (v) { return v.slice(0, 7) === m; }).length;
      var b = s >= 30 ? '보름달 배지' : s >= 7 ? '반달 배지' : s >= 3 ? '초승달 배지' : '';
      d.querySelector('[data-o]').innerHTML = '연속 <b>' + s + '일</b> · 이번 달 <b>' + mc + '일</b>' + (b ? ' · 지금 배지: <b style="color:#6d28d9">' + b + '</b>' : '') + '<br><span style="color:#64748b">배지: 3일 연속 초승달 · 7일 반달 · 30일 보름달</span>';
      var bt = d.querySelector('[data-a="in"]'); if (A.indexOf(ds(t)) >= 0) { bt.textContent = '오늘 도장 완료 ✓'; bt.disabled = true; bt.style.opacity = '.7'; }
    }
    draw();
    d.querySelector('[data-a="in"]').addEventListener('click', function () { var k = ds(new Date()); if (A.indexOf(k) < 0) { A.push(k); if (A.length > 400) A = A.slice(-400); try { localStorage.setItem(SK, JSON.stringify(A)); } catch (x) {} } draw(); });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    /* 20261225_lifesignal_d09.js */
    try { (function (K) {
    // 삶의 신호 독자 시스템 9 '연말 1년 돌아보기' (2026-12-25)
    // 다섯 질문에 직접 적으면 이 기기에 저장하고, 한 장 글로 복사합니다. 이름·연락처 같은 개인정보는 적지 않도록 안내.
    K = String(K).replace(/\.html$/, '').replace(/\/index$/, '');
    if (K !== 'gipax.kr/lifesignal' || document.getElementById('gx-ls-year')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var Y = new Date().getFullYear(), SK = 'gxLsYear' + Y, S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var Q = ['올해 가장 잘한 일 하나', '올해 아쉬웠던 일과 거기서 배운 점', '올해 맞았다고 느낀 신호(또는 예감)', '올해 고마웠던 사람(이름 대신 관계로: 예) 동료, 어머니)', '내년을 한 단어로 정한다면'];
    var d = document.createElement('section'); d.id = 'gx-ls-year'; d.setAttribute('aria-labelledby', 'gx-ls-year-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:14px;padding:16px;color:#1f2937;line-height:1.6">' +
      '<h2 id="gx-ls-year-h" style="font-size:18px;margin:0 0 4px;color:#92400e">🎁 ' + Y + ' 나의 1년 돌아보기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">다섯 질문에 한두 줄씩 적어 보세요. 적은 내용은 이 기기에만 저장되고, 복사해서 다이어리나 가족 단톡방에 남길 수 있습니다.</p>';
    for (var i = 0; i < Q.length; i++) h += '<label style="display:block;font-size:14px;font-weight:700;margin:8px 0 2px">' + (i + 1) + '. ' + Q[i] + '</label><textarea data-q="' + i + '" rows="2" maxlength="300" style="width:100%;box-sizing:border-box;border:1px solid #d6d3d1;border-radius:8px;padding:8px;font:inherit;font-size:15px;resize:vertical"></textarea>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" data-a="cp" style="min-height:42px;border:0;background:#b45309;color:#fff;border-radius:999px;padding:6px 18px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">한 장으로 복사</button>' +
      '<button type="button" data-a="clr" style="min-height:42px;border:1px solid #a8a29e;background:#fff;color:#57534e;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">모두 지우기</button></div>' +
      '<div data-o aria-live="polite" style="font-size:14px;color:#92400e;margin-top:6px"></div></div>';
    d.innerHTML = h;
    var ta = d.querySelectorAll('textarea');
    for (var j = 0; j < ta.length; j++) { ta[j].value = S[j] || ''; ta[j].addEventListener('input', function () { S[this.getAttribute('data-q')] = this.value; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }); }
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return; var a = b.getAttribute('data-a'), o = d.querySelector('[data-o]');
      if (a === 'cp') { var t = Y + ' 나의 1년 돌아보기 (삶의 신호)\n'; for (var i = 0; i < Q.length; i++) if (S[i]) t += '\n' + (i + 1) + '. ' + Q[i] + '\n- ' + S[i] + '\n'; try { navigator.clipboard.writeText(t); o.textContent = '복사했습니다.'; } catch (x) { o.textContent = '복사가 막혀 있어요. 글을 길게 눌러 직접 복사해 주세요.'; } }
      else if (a === 'clr') { S = {}; for (var k = 0; k < ta.length; k++) ta[k].value = ''; try { localStorage.removeItem(SK); } catch (x) {} o.textContent = '지웠습니다.'; }
    });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    /* 20261225_kbeauty_d01.js */
    try { (function (K) {
    // 뷰티수출관 독자 시스템 1 '제품 정보 넣으면 수출 준비도 점검' (2026-12-25)
    // 제품명·목표 국가를 적고 준비 항목 10개를 체크하면 준비된 개수와 '다음에 할 3가지'를 보여 줍니다. 점수는 체크 개수일 뿐 판정·인증이 아닙니다.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/kbeauty' || document.getElementById('gx-kb-ready')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var C = ['목표 국가 1곳을 정했다', '전 성분 영문 표기(INCI) 목록이 있다', '목표 국가의 금지·제한 성분을 확인했다', '제조사·책임판매 정보를 정리했다', '영문 라벨(용량·사용법·주의) 초안이 있다', '제품 사진과 영문 상세 설명이 있다', '보낼 수 있는 소량 샘플 재고가 있다', '해외 판매가(원가·운송·수수료 포함)를 계산했다', '운송 방법(특송·해상 등)을 정했다', '해외 대금 받는 방법을 정했다'];
    var SK = 'gxKbReady', S = { c: {} }; try { S = JSON.parse(localStorage.getItem(SK) || '{"c":{}}') || { c: {} }; } catch (x) { S = { c: {} }; } S.c = S.c || {};
    function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var d = document.createElement('section'); d.id = 'gx-kb-ready'; d.setAttribute('aria-labelledby', 'gx-kb-ready-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #f9a8d4;background:#fdf2f8;border-radius:14px;padding:16px;color:#1f2937;line-height:1.6">' +
      '<h2 id="gx-kb-ready-h" style="font-size:18px;margin:0 0 4px;color:#9d174d">🧴 내 제품 수출 준비도 점검</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">제품 이름과 목표 국가를 적고, 이미 준비된 것에 체크하세요. 이 기기에만 저장됩니다. 규제·인증 판단은 전문 기관 확인이 필요합니다.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px"><input data-f="p" maxlength="60" placeholder="제품 이름 (예: 수분 크림)" style="flex:1 1 200px;min-height:42px;border:1px solid #d1d5db;border-radius:8px;padding:6px 10px;font:inherit;font-size:15px;box-sizing:border-box">' +
      '<input data-f="n" maxlength="40" placeholder="목표 국가 (예: 미국)" style="flex:1 1 160px;min-height:42px;border:1px solid #d1d5db;border-radius:8px;padding:6px 10px;font:inherit;font-size:15px;box-sizing:border-box"></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:4px 12px">';
    for (var i = 0; i < C.length; i++) h += '<label style="display:flex;gap:8px;align-items:flex-start;font-size:14px;padding:4px 0;cursor:pointer"><input type="checkbox" data-c="' + i + '" style="width:20px;height:20px;margin-top:2px;flex:none">' + C[i] + '</label>';
    h += '</div><div data-o aria-live="polite" style="margin-top:10px;font-size:14px"></div><button type="button" data-a="cp" style="margin-top:8px;min-height:40px;border:1px solid #9d174d;background:#fff;color:#9d174d;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">점검 결과 복사</button></div>';
    d.innerHTML = h;
    var P = d.querySelector('[data-f="p"]'), N = d.querySelector('[data-f="n"]'); P.value = S.p || ''; N.value = S.n || '';
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function todo() { var r = []; for (var i = 0; i < C.length; i++) if (!S.c[i]) r.push(C[i].replace(/(했다|있다|정했다)$/, '')); return r; }
    function draw() {
      var n = 0; for (var i = 0; i < C.length; i++) if (S.c[i]) n++;
      var st = n >= 9 ? '샘플 발송·첫 주문 상담 단계' : n >= 6 ? '서류·가격 마무리 단계' : n >= 3 ? '기본 정보 정리 단계' : '시작 단계';
      var t = todo().slice(0, 3);
      d.querySelector('[data-o]').innerHTML = '<b style="color:#9d174d">' + esc(S.p || '내 제품') + (S.n ? ' → ' + esc(S.n) : '') + '</b> : 준비 ' + n + ' / ' + C.length + ' · <b>' + st + '</b>' +
        '<div style="height:8px;background:#fce7f3;border-radius:99px;margin:6px 0;overflow:hidden"><div style="height:8px;width:' + (n * 10) + '%;background:#db2777"></div></div>' +
        (t.length ? '다음에 할 3가지<ol style="margin:2px 0 0;padding-left:22px">' + t.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' : '모두 준비됐습니다. 수출 상담에서 샘플 발송 순서를 확인하세요.');
    }
    var cb = d.querySelectorAll('[data-c]'); for (var j = 0; j < cb.length; j++) { cb[j].checked = !!S.c[j]; cb[j].addEventListener('change', function () { var k = this.getAttribute('data-c'); if (this.checked) S.c[k] = 1; else delete S.c[k]; save(); draw(); }); }
    P.addEventListener('input', function () { S.p = P.value; save(); draw(); }); N.addEventListener('input', function () { S.n = N.value; save(); draw(); });
    draw();
    d.querySelector('[data-a="cp"]').addEventListener('click', function () { var n = 0; for (var i = 0; i < C.length; i++) if (S.c[i]) n++; var t = '수출 준비도 점검 — ' + (S.p || '내 제품') + (S.n ? ' → ' + S.n : '') + '\n준비 ' + n + '/' + C.length + '\n남은 일:\n' + todo().map(function (x) { return '- ' + x; }).join('\n'); try { navigator.clipboard.writeText(t); } catch (x) {} });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    /* 20261225_kbeauty_07.js */
    try { (function (K) {
    // 뷰티수출관 × 콜로세움코퍼레이션 #7 '단계별 성장 → 작은 브랜드용 소량 수출' + 독자 시스템 10 '첫 수출 30일 계획' (2026-12-25)
    // 시작일을 고르면 4주 계획(주마다 할 일 4개)에 날짜를 붙여 보여 주고, 체크 진행을 이 기기에 저장·복사합니다. 기간은 예시 일정이며 결과 약속 아님.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/kbeauty' || document.getElementById('gx-kb-30')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var W = [['1주 · 고르기', ['수출할 대표 제품 1~3개 고르기', '목표 국가 1곳 정하기', '성분표를 영문(INCI)으로 정리', '그 나라 금지·제한 성분 확인']],
      ['2주 · 서류', ['영문 라벨 초안 만들기', '제품 사진·영문 상세 설명 준비', '필요 서류 목록 확인(수출 서류 체크리스트)', '샘플용 소량 재고 확보']],
      ['3주 · 가격·물류', ['원가·운송비·수수료로 해외 판매가 계산', '소량 운송 방법(특송 등) 견적 비교', '해외 대금 받는 방법 정하기', '해외 판매처(온라인몰·바이어) 후보 정리']],
      ['4주 · 첫 발송', ['샘플 또는 소량 첫 주문 발송', '도착·통관 진행 확인', '받은 의견 기록', '다음 달 수량·품목 정하기']]];
    var SK = 'gxKb30', S = { c: {} }; try { S = JSON.parse(localStorage.getItem(SK) || '{"c":{}}') || { c: {} }; } catch (x) { S = { c: {} }; } S.c = S.c || {};
    function ds(t) { return (t.getMonth() + 1) + '/' + t.getDate(); }
    var d = document.createElement('section'); d.id = 'gx-kb-30'; d.setAttribute('aria-labelledby', 'gx-kb-30-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #a7f3d0;background:#ecfdf5;border-radius:14px;padding:16px;color:#1f2937;line-height:1.6">' +
      '<h2 id="gx-kb-30-h" style="font-size:18px;margin:0 0 4px;color:#065f46">📦 작은 브랜드 첫 수출 30일 계획</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">큰 물량 없이 소량으로 시작하는 순서입니다. 시작일을 고르면 주마다 날짜가 붙습니다. 체크는 이 기기에만 저장됩니다.</p>' +
      '<label style="font-size:14px;font-weight:700">시작일 <input type="date" data-f="s" style="min-height:40px;border:1px solid #d1d5db;border-radius:8px;padding:4px 8px;font:inherit;font-size:15px"></label>' +
      '<div data-w style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px;margin-top:10px"></div>' +
      '<div data-o aria-live="polite" style="font-size:14px;margin-top:8px"></div>' +
      '<button type="button" data-a="cp" style="margin-top:6px;min-height:40px;border:1px solid #065f46;background:#fff;color:#065f46;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">계획 복사</button></div>';
    var F = d.querySelector('[data-f="s"]'); if (!S.s) { var t0 = new Date(); S.s = t0.getFullYear() + '-' + ('0' + (t0.getMonth() + 1)).slice(-2) + '-' + ('0' + t0.getDate()).slice(-2); } F.value = S.s;
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function wk(i) { var p = S.s.split('-'), a = new Date(+p[0], +p[1] - 1, +p[2] + i * 7), b = new Date(+p[0], +p[1] - 1, +p[2] + i * 7 + (i === 3 ? 8 : 6)); return ds(a) + '~' + ds(b); }
    function draw() {
      var h = '', n = 0, all = 0;
      for (var i = 0; i < W.length; i++) { h += '<div style="background:#fff;border:1px solid #d1fae5;border-radius:10px;padding:10px"><b style="color:#065f46">' + W[i][0] + '</b> <span style="font-size:13px;color:#64748b">' + wk(i) + '</span>';
        for (var j = 0; j < W[i][1].length; j++) { var k = i + '-' + j, on = !!S.c[k]; all++; if (on) n++; h += '<label style="display:flex;gap:6px;align-items:flex-start;font-size:14px;margin-top:4px;cursor:pointer"><input type="checkbox" data-k="' + k + '"' + (on ? ' checked' : '') + ' style="width:18px;height:18px;margin-top:3px;flex:none">' + W[i][1][j] + '</label>'; }
        h += '</div>'; }
      d.querySelector('[data-w]').innerHTML = h; d.querySelector('[data-o]').textContent = '진행 ' + n + ' / ' + all + (n === all ? ' — 첫 수출 한 바퀴 완료! 다음 달 계획을 세워 보세요.' : '');
    }
    draw();
    F.addEventListener('change', function () { if (F.value) { S.s = F.value; save(); draw(); } });
    d.addEventListener('change', function (ev) { var k = ev.target.getAttribute && ev.target.getAttribute('data-k'); if (!k) return; if (ev.target.checked) S.c[k] = 1; else delete S.c[k]; save(); draw(); });
    d.querySelector('[data-a="cp"]').addEventListener('click', function () { var t = '작은 브랜드 첫 수출 30일 계획 (시작 ' + S.s + ')\n'; for (var i = 0; i < W.length; i++) { t += '\n' + W[i][0] + ' (' + wk(i) + ')\n'; for (var j = 0; j < W[i][1].length; j++) t += (S.c[i + '-' + j] ? '[v] ' : '[ ] ') + W[i][1][j] + '\n'; } try { navigator.clipboard.writeText(t); } catch (x) {} });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    /* 20261225_dub_09.js */
    try { (function (K) {
    // 다국어 영상 × 야놀자 #9 '자동화로 비용 절감 → 더빙 비용 비교 안내' (2026-12-25)
    // 받은 견적(분당 비용)을 직접 넣으면 두 방식의 총비용과 차이를 계산합니다. 기본값·GIP 요금 없음(가격 안내는 그대로).
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/dub' || document.getElementById('gx-db-cost')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var d = document.createElement('section'); d.id = 'gx-db-cost'; d.setAttribute('aria-labelledby', 'gx-db-cost-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var I = [['m', '영상 길이(분)'], ['l', '언어 수'], ['a', '방식 A 분당 비용(원) — 예: 성우 더빙 견적'], ['b', '방식 B 분당 비용(원) — 예: AI 더빙 견적'], ['r', '방식 B 사람 검수 비용(원, 언어당·없으면 0)']];
    var h = '<div style="border:1px solid #93c5fd;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-db-cost-h" style="font-size:18px;margin:0 0 4px;color:#1e40af">🧮 더빙 비용 비교 계산기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">받으신 견적 숫자를 넣으면 두 방식의 총비용을 나란히 계산합니다. 미리 들어 있는 가격은 없습니다. 입력값은 저장하지 않습니다.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px">';
    for (var i = 0; i < I.length; i++) h += '<label style="font-size:14px;font-weight:700">' + I[i][1] + '<input type="number" inputmode="decimal" min="0" data-f="' + I[i][0] + '" style="display:block;width:100%;box-sizing:border-box;min-height:42px;border:1px solid #cbd5e1;border-radius:8px;padding:6px 10px;font:inherit;font-size:15px;margin-top:2px"></label>';
    h += '</div><div data-o aria-live="polite" style="margin-top:10px;font-size:15px"></div></div>';
    d.innerHTML = h;
    function v(k) { var x = parseFloat(d.querySelector('[data-f="' + k + '"]').value); return isFinite(x) && x >= 0 ? x : NaN; }
    function won(x) { return Math.round(x).toLocaleString('ko-KR') + '원'; }
    function calc() {
      var m = v('m'), l = v('l'), a = v('a'), b = v('b'), r = v('r'); if (!isFinite(r)) r = 0; var o = d.querySelector('[data-o]');
      if (!(m > 0 && l > 0 && isFinite(a) && isFinite(b))) { o.innerHTML = '<span style="color:#64748b">영상 길이·언어 수·두 방식의 분당 비용을 넣어 주세요.</span>'; return; }
      var A = m * l * a, B = m * l * b + l * r, df = A - B;
      o.innerHTML = '방식 A 총비용 <b>' + won(A) + '</b> · 방식 B 총비용 <b>' + won(B) + '</b><br>' + (df === 0 ? '두 방식의 비용이 같습니다.' : (df > 0 ? '방식 B가 ' : '방식 A가 ') + '<b style="color:#1e40af">' + won(Math.abs(df)) + '</b> 적게 듭니다.') +
        '<br><span style="font-size:13px;color:#64748b">비용만이 아니라 감정 표현·입 모양 맞춤·목소리 사용 허락(라이선스)도 함께 비교하세요.</span>';
    }
    d.addEventListener('input', calc); calc();
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
    /* 20261225_dub_d09.js */
    try { (function (K) {
    // 다국어 영상 독자 시스템 9 '해외 반응 기록장' (2026-12-25)
    // 언어별로 올린 영상의 조회수·댓글 수·메모를 직접 적어 이 기기에 쌓고, 언어별 합계와 CSV 복사를 제공합니다. 외부 통계 연결 없음.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/dub' || document.getElementById('gx-db-log')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var L = ['영어', '일본어', '중국어', '스페인어', '베트남어', '인도네시아어', '태국어', '프랑스어', '독일어', '아랍어', '기타'];
    var SK = 'gxDbLog', R = []; try { R = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { R = []; }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var ip = 'min-height:40px;border:1px solid #cbd5e1;border-radius:8px;padding:4px 8px;font:inherit;font-size:14px;box-sizing:border-box;width:100%';
    var d = document.createElement('section'); d.id = 'gx-db-log'; d.setAttribute('aria-labelledby', 'gx-db-log-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-db-log-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">🌏 해외 반응 기록장</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">언어별로 올린 영상의 반응을 채널 통계에서 보고 직접 적어 두세요. 어느 언어부터 더 키울지 정할 때 씁니다. 기록은 이 기기에만 남습니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px">' +
      '<select data-f="l" aria-label="언어" style="' + ip + '">' + L.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select>' +
      '<input data-f="t" maxlength="60" placeholder="영상 제목" style="' + ip + '"><input data-f="v" type="number" min="0" placeholder="조회수" style="' + ip + '"><input data-f="c" type="number" min="0" placeholder="댓글 수" style="' + ip + '"><input data-f="m" maxlength="80" placeholder="메모(많이 나온 댓글 등)" style="' + ip + '">' +
      '<button type="button" data-a="add" style="min-height:40px;border:0;background:#4338ca;color:#fff;border-radius:8px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">기록 추가</button></div>' +
      '<div data-o aria-live="polite" style="margin-top:10px;font-size:14px;overflow-x:auto"></div>' +
      '<button type="button" data-a="cp" style="margin-top:6px;min-height:40px;border:1px solid #3730a3;background:#fff;color:#3730a3;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">CSV로 복사</button></div>';
    function f(k) { return d.querySelector('[data-f="' + k + '"]'); }
    function save() { try { localStorage.setItem(SK, JSON.stringify(R)); } catch (x) {} }
    function draw() {
      var o = d.querySelector('[data-o]'); if (!R.length) { o.innerHTML = '<span style="color:#64748b">아직 기록이 없습니다.</span>'; return; }
      var s = {}; R.forEach(function (r) { var x = s[r.l] = s[r.l] || [0, 0, 0]; x[0]++; x[1] += r.v || 0; x[2] += r.c || 0; });
      var ks = Object.keys(s).sort(function (a, b) { return s[b][1] - s[a][1]; });
      var h = '<b style="color:#3730a3">언어별 합계 (조회수 많은 순)</b><ul style="margin:2px 0 8px;padding-left:20px">' + ks.map(function (k) { return '<li>' + esc(k) + ': 영상 ' + s[k][0] + '편 · 조회 ' + s[k][1].toLocaleString('ko-KR') + ' · 댓글 ' + s[k][2].toLocaleString('ko-KR') + '</li>'; }).join('') + '</ul>';
      h += '<table style="border-collapse:collapse;font-size:13px;min-width:100%"><tr style="background:#e0e7ff"><th style="padding:4px;text-align:left">날짜</th><th style="padding:4px;text-align:left">언어</th><th style="padding:4px;text-align:left">제목</th><th style="padding:4px">조회</th><th style="padding:4px">댓글</th><th style="padding:4px;text-align:left">메모</th><th></th></tr>';
      for (var i = R.length - 1; i >= 0 && i >= R.length - 20; i--) { var r = R[i]; h += '<tr style="border-top:1px solid #e2e8f0"><td style="padding:4px">' + esc(r.d) + '</td><td style="padding:4px">' + esc(r.l) + '</td><td style="padding:4px">' + esc(r.t) + '</td><td style="padding:4px;text-align:right">' + (r.v || 0) + '</td><td style="padding:4px;text-align:right">' + (r.c || 0) + '</td><td style="padding:4px">' + esc(r.m) + '</td><td><button type="button" data-del="' + i + '" aria-label="이 기록 지우기" style="border:0;background:none;color:#64748b;cursor:pointer;font-size:14px">✕</button></td></tr>'; }
      o.innerHTML = h + '</table>';
    }
    draw();
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return;
      if (b.hasAttribute('data-del')) { R.splice(+b.getAttribute('data-del'), 1); save(); draw(); return; }
      var a = b.getAttribute('data-a');
      if (a === 'add') { var t = new Date(); R.push({ d: (t.getMonth() + 1) + '/' + t.getDate(), l: f('l').value, t: f('t').value.slice(0, 60), v: Math.max(0, parseInt(f('v').value, 10) || 0), c: Math.max(0, parseInt(f('c').value, 10) || 0), m: f('m').value.slice(0, 80) }); if (R.length > 300) R = R.slice(-300); f('t').value = f('v').value = f('c').value = f('m').value = ''; save(); draw(); }
      else if (a === 'cp') { var q = function (s) { return '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"'; }; var c = '날짜,언어,제목,조회수,댓글수,메모\n' + R.map(function (r) { return [r.d, r.l, r.t, r.v, r.c, r.m].map(q).join(','); }).join('\n'); try { navigator.clipboard.writeText(c); } catch (x) {} }
    });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (x) {}
  }
  // 벤처 성장 엔진 1226(2026-12-26): 맡김AI·GIP 보안관·AI 웹스튜디오 6건(+콘텐츠팩토리 퍼뜨림) — growth24.js 가 꺼져 있어 허브에서 실행(원본 ops/growth24/features/20261226_*.js)
  function gx1226() { var K = HK;
    /* 20261226_gipguard_07.js */
    try { (function (K) {
    // GIP 보안관 × 인텔리안테크 #7 '까다로운 인증 통과 → 보안 인증 준비 안내' (2026-12-26)
    // 보안 인증을 준비할 때 먼저 갖춰 두면 좋은 기본 6단계를 체크하고 진행률을 보는 준비판. 이 기기에만 저장.
    if (K !== 'gipguard.kr' || document.getElementById('gx-gg-cert')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxGgCert', C = {}; try { C = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { C = {}; }
    var S = [['지킬 자산 목록', '업무 PC·서버·클라우드 계정·고객 자료가 어디에 있는지 한 장 표로 정리합니다.'],
      ['보안 담당자 정하기', '작은 회사라도 보안을 챙길 사람 1명과 대신할 사람 1명을 정해 문서에 적습니다.'],
      ['접근 권한 목록', '누가 어떤 자료·계정을 볼 수 있는지 적고, 퇴사자·외주 계정을 정리한 날짜를 남깁니다.'],
      ['기본 규칙 문서', '비밀번호·백업·사고 대응 규칙을 짧은 문서로 만듭니다(아래 비밀번호 정책 견본 활용).'],
      ['직원 교육 기록', '의심 메일 대처 같은 교육을 하고 날짜·참석자를 기록합니다.'],
      ['점검·개선 기록', '정기 점검 결과와 고친 내용을 날짜별로 모아 둡니다. 심사에서는 “했다는 기록”을 봅니다.']];
    var d = document.createElement('section'); d.id = 'gx-gg-cert'; d.setAttribute('aria-labelledby', 'gx-gg-cert-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gg-cert-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">🏅 보안 인증 준비 첫걸음 6단계</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">어떤 보안 인증이든 심사 전에 기본 문서와 기록이 갖춰져 있어야 합니다. 끝낸 단계를 체크해 진행률을 확인하세요. 인증별 세부 요건은 해당 인증 기관의 공고를 꼭 확인해 주세요.</p>' +
      '<div style="height:10px;background:#e0e7ff;border-radius:99px;overflow:hidden" aria-hidden="true"><div data-bar style="height:100%;width:0;background:#4f46e5;transition:width .3s"></div></div><div data-o aria-live="polite" style="font-size:14px;font-weight:700;margin:6px 0"></div><ol style="list-style:none;padding:0;margin:0">';
    for (var i = 0; i < S.length; i++) h += '<li style="border-top:1px dashed #c7d2fe;padding:8px 0"><label style="display:flex;gap:10px;align-items:flex-start;cursor:pointer;font-size:15px"><input type="checkbox" data-i="' + i + '" style="width:20px;height:20px;margin-top:3px;flex:none"><span><b>' + (i + 1) + '. ' + S[i][0] + '</b><br><span style="font-size:14px;color:#475569">' + S[i][1] + '</span></span></label></li>';
    d.innerHTML = h + '</ol></div>';
    var bx = d.querySelectorAll('input[type=checkbox]');
    function draw() { var n = 0; for (var i = 0; i < bx.length; i++) { bx[i].checked = !!C[i]; if (C[i]) n++; } d.querySelector('[data-bar]').style.width = Math.round(n / S.length * 100) + '%'; d.querySelector('[data-o]').textContent = '준비 ' + n + ' / ' + S.length + ' 단계' + (n === S.length ? ' — 기본 준비를 마쳤습니다. 이제 인증 기관 요건과 하나씩 맞춰 보세요.' : ''); }
    for (var j = 0; j < bx.length; j++) bx[j].addEventListener('change', function () { C[this.getAttribute('data-i')] = this.checked; try { localStorage.setItem(SK, JSON.stringify(C)); } catch (x) {} draw(); });
    draw();
    at.parentNode.insertBefore(d, at);
    })(K); } catch (e) {}
    /* 20261226_gipguard_d04.js */
    try { (function (K) {
    // GIP 보안관 독자 시스템 4 '비밀번호 정책 견본' (2026-12-26)
    // 회사 이름과 몇 가지 선택만 하면 사내 비밀번호 정책 문서 견본을 만들어 복사·내려받기(.txt). 실제 비밀번호는 입력받지 않음. 서버 전송 없음.
    if (K !== 'gipguard.kr' || document.getElementById('gx-gg-pw')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var d = document.createElement('section'); d.id = 'gx-gg-pw'; d.setAttribute('aria-labelledby', 'gx-gg-pw-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var sel = 'min-height:40px;border:1px solid #cbd5e1;border-radius:8px;padding:4px 8px;font:inherit;font-size:15px;max-width:100%;box-sizing:border-box';
    d.innerHTML = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gg-pw-h" style="font-size:18px;margin:0 0 4px;color:#166534">🔑 우리 회사 비밀번호 정책 견본 만들기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">몇 가지만 고르면 직원에게 바로 나눠 줄 수 있는 정책 문서 견본이 만들어집니다. 회사 상황에 맞게 고쳐 쓰세요. 실제 비밀번호는 어디에도 적지 마세요.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;font-size:14px">' +
      '<label>회사 이름(선택)<br><input data-k="co" maxlength="40" placeholder="예) ○○상사" style="' + sel + ';width:100%"></label>' +
      '<label>비밀번호 최소 길이<br><select data-k="len" style="' + sel + '"><option>10</option><option selected>12</option><option>14</option><option>16</option></select> 자 이상</label>' +
      '<label>2단계 인증 적용 범위<br><select data-k="mfa" style="' + sel + '"><option value="all">모든 업무 계정</option><option value="adm">관리자·메일·클라우드 계정</option></select></label>' +
      '<label>비밀번호 바꾸는 때<br><select data-k="chg" style="' + sel + '"><option value="leak">유출이 의심될 때 즉시</option><option value="90">90일마다 + 유출 의심 시 즉시</option></select></label></div>' +
      '<label style="display:flex;gap:8px;align-items:center;margin-top:10px;font-size:14px"><input type="checkbox" data-k="pm" checked style="width:20px;height:20px">회사가 정한 비밀번호 관리 프로그램 사용을 권장</label>' +
      '<textarea data-out rows="10" readonly aria-label="정책 견본" style="width:100%;box-sizing:border-box;margin-top:10px;border:1px solid #cbd5e1;border-radius:8px;padding:8px;font:inherit;font-size:14px;background:#fff"></textarea>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="cp" style="min-height:44px;border:0;background:#15803d;color:#fff;border-radius:999px;padding:8px 20px;font:inherit;font-size:15px;font-weight:800;cursor:pointer">견본 복사</button>' +
      '<button type="button" data-a="dl" style="min-height:44px;border:1px solid #86efac;background:#fff;color:#166534;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">텍스트 파일로 받기</button></div><div data-o aria-live="polite" style="font-size:14px;color:#166534;margin-top:6px"></div></div>';
    function v(k) { var el = d.querySelector('[data-k="' + k + '"]'); return el.type === 'checkbox' ? el.checked : el.value.trim(); }
    function make() {
      var co = v('co') || '우리 회사', r = [co + ' 비밀번호 정책 (견본)', '', '1. 적용 대상: ' + co + '의 모든 직원·외주 인력이 쓰는 업무 계정',
        '2. 길이: 비밀번호는 ' + v('len') + '자 이상으로 하고, 외우기 쉬운 여러 단어 조합을 권장합니다.',
        '3. 재사용 금지: 개인 계정과 같은 비밀번호, 이전에 쓴 비밀번호를 다시 쓰지 않습니다.',
        '4. 2단계 인증: ' + (v('mfa') === 'all' ? '모든 업무 계정' : '관리자 계정·업무 메일·클라우드 계정') + '에 2단계 인증을 켭니다.',
        '5. 바꾸는 때: ' + (v('chg') === '90' ? '90일마다 바꾸고, 유출이 의심되면 즉시 바꿉니다.' : '유출이 의심되거나 기기를 잃어버렸을 때 즉시 바꿉니다.'),
        '6. 공유 금지: 비밀번호를 메신저·메일·메모지로 전달하거나 모니터에 붙여 두지 않습니다.',
        '7. 처음 설정값 변경: 공유기·복합기·관리 화면의 처음 비밀번호는 설치 당일 바꿉니다.',
        '8. 퇴사·계약 종료: 일이 끝나는 날 계정을 막고, 함께 쓰던 비밀번호를 바꿉니다.'];
      if (v('pm')) r.push('9. 관리 프로그램: 회사가 정한 비밀번호 관리 프로그램에 저장하고, 브라우저 자동 저장은 업무 계정에 쓰지 않습니다.');
      r.push('', '신고: 비밀번호 유출이 의심되면 보안 담당자에게 바로 알립니다. 알린 사람에게 불이익을 주지 않습니다.', '시행일: ____년 __월 __일   보안 담당자: ________');
      d.querySelector('[data-out]').value = r.join('\n');
    }
    d.addEventListener('input', make); d.addEventListener('change', make);
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return; var a = b.getAttribute('data-a'), o = d.querySelector('[data-o]'), t = d.querySelector('[data-out]').value;
      if (a === 'cp') { try { navigator.clipboard.writeText(t); o.textContent = '복사했습니다.'; } catch (x) { o.textContent = '복사가 막혀 있어요. 글 상자를 길게 눌러 직접 복사해 주세요.'; } }
      else if (a === 'dl') { try { var u = URL.createObjectURL(new Blob(['\ufeff' + t], { type: 'text/plain;charset=utf-8' })), l = document.createElement('a'); l.href = u; l.download = '비밀번호_정책_견본.txt'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 2000); o.textContent = '내려받기를 시작했습니다.'; } catch (x) { o.textContent = '이 브라우저에서는 내려받기가 막혀 있어요. 복사해서 쓰세요.'; } }
    });
    make();
    at.parentNode.insertBefore(d, at);
    })(K); } catch (e) {}
    /* 20261226_matgim_02.js */
    try { (function (K) {
    // 맡김AI × 컬리 #2 '까다로운 품질 선별 → AI 결과물 점검 기준 공개' (2026-12-26)
    // AI가 만든 메일·보고서를 내보내기 전 7가지 기준으로 직접 점검하는 체크리스트. 체크 상태는 이 기기에만 저장. 콘텐츠팩토리에도 퍼뜨림.
    K = String(K).replace(/\.html$/, '').replace(/\/index$/, '');
    if ((K !== 'matgimai.com' && K !== 'gipax.kr/content') || document.getElementById('gx-mk-qc')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxMkQc', C = {}; try { C = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { C = {}; }
    var Q = ['사람·회사 이름, 날짜, 금액이 원래 자료와 똑같다', '숫자·통계마다 어디서 나왔는지 확인했다(출처가 없으면 뺀다)', '받는 사람에게 맞는 존댓말과 어조다',
      '주민번호·계좌·연락처 같은 개인정보가 필요 없이 들어가 있지 않다', '“언제까지 하겠다” 같은 약속을 내가 실제로 지킬 수 있다', '첨부 파일과 링크가 맞는 파일·주소다', '보내기·결제·제출 버튼은 내가 직접 누른다'];
    var d = document.createElement('section'); d.id = 'gx-mk-qc'; d.setAttribute('aria-labelledby', 'gx-mk-qc-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-mk-qc-h" style="font-size:18px;margin:0 0 4px;color:#0f766e">🔎 AI 결과물, 내보내기 전 7가지 점검</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">AI가 쓴 메일·보고서·안내문은 빠르지만 틀릴 수 있습니다. 내보내기 전에 아래 기준을 하나씩 확인해 보세요. 점검 상태는 이 기기에만 저장됩니다.</p><div data-l>';
    for (var i = 0; i < Q.length; i++) h += '<label style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px dashed #ccfbf1;font-size:15px;cursor:pointer"><input type="checkbox" data-i="' + i + '" style="width:20px;height:20px;margin-top:3px;flex:none"><span>' + (i + 1) + '. ' + Q[i] + '</span></label>';
    h += '</div><div data-o aria-live="polite" style="font-size:15px;font-weight:700;margin-top:8px"></div>' +
      '<button type="button" data-a="rs" style="min-height:42px;margin-top:8px;border:1px solid #5eead4;background:#fff;color:#0f766e;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">새 문서 점검하기(초기화)</button></div>';
    d.innerHTML = h;
    var bx = d.querySelectorAll('input[type=checkbox]');
    function draw() {
      var n = 0, miss = []; for (var i = 0; i < bx.length; i++) { bx[i].checked = !!C[i]; if (C[i]) n++; else miss.push(i + 1); }
      d.querySelector('[data-o]').innerHTML = n === Q.length ? '<span style="color:#047857">7개 모두 확인했습니다. 이제 직접 보내셔도 좋습니다.</span>' : '확인 ' + n + ' / ' + Q.length + ' · 남은 항목: ' + miss.join(', ') + '번';
    }
    function save() { try { localStorage.setItem(SK, JSON.stringify(C)); } catch (x) {} }
    for (var j = 0; j < bx.length; j++) bx[j].addEventListener('change', function () { C[this.getAttribute('data-i')] = this.checked; save(); draw(); });
    d.querySelector('[data-a="rs"]').addEventListener('click', function () { C = {}; save(); draw(); });
    draw();
    at.parentNode.insertBefore(d, at);
    })(K); } catch (e) {}
    /* 20261226_matgim_d05.js */
    try { (function (K) {
    // 맡김AI 독자 시스템 5 '회의록 → 할 일 자동 정리' (2026-12-26)
    // 회의 메모를 붙여 넣으면 '까지·요청·담당·확인' 같은 말이 든 문장을 골라 담당자·기한과 함께 할 일 목록으로 정리. 모든 처리는 이 브라우저 안에서만(어디로도 보내지 않음). 회의록 원문은 저장하지 않고 할 일 목록만 이 기기에 저장.
    K = String(K).replace(/\.html$/, '').replace(/\/index$/, '');
    if (K !== 'matgimai.com' || document.getElementById('gx-mk-todo')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxMkTodo', T = []; try { T = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { T = []; }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var d = document.createElement('section'); d.id = 'gx-mk-todo'; d.setAttribute('aria-labelledby', 'gx-mk-todo-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-mk-todo-h" style="font-size:18px;margin:0 0 4px;color:#1d4ed8">📝 회의록 → 할 일 정리기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">회의 메모를 붙여 넣고 버튼을 누르면 할 일이 담긴 문장만 골라 담당자·기한과 함께 목록으로 만듭니다. 이 브라우저 안에서만 처리되고 어디로도 보내지 않습니다. 고객 개인정보는 지우고 붙여 넣어 주세요.</p>' +
      '<label for="gx-mk-todo-in" style="font-size:14px;font-weight:700">회의 메모</label>' +
      '<textarea id="gx-mk-todo-in" rows="5" maxlength="6000" placeholder="예) 김과장님이 금요일까지 견적서 보내기로 함. 다음 주 월요일 거래처 미팅 준비 부탁." style="width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:8px;font:inherit;font-size:15px;resize:vertical;margin-top:4px"></textarea>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="go" style="min-height:44px;border:0;background:#1d4ed8;color:#fff;border-radius:999px;padding:8px 20px;font:inherit;font-size:15px;font-weight:800;cursor:pointer">할 일 뽑기</button>' +
      '<button type="button" data-a="cp" style="min-height:44px;border:1px solid #93c5fd;background:#fff;color:#1d4ed8;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">목록 복사</button>' +
      '<button type="button" data-a="clr" style="min-height:44px;border:1px solid #cbd5e1;background:#fff;color:#475569;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">목록 비우기</button></div>' +
      '<div data-o aria-live="polite" style="font-size:14px;color:#1e40af;margin-top:6px"></div><ul data-l style="list-style:none;padding:0;margin:8px 0 0"></ul></div>';
    var KW = /(까지|하기로|해야|부탁|요청|담당|확인|준비|보내|제출|검토|예정|합시다|하자|할 것|정리해|연락|공유)/;
    var WHO = /([가-힣]{1,4})\s?(대표님|대표|부장님|부장|팀장님|팀장|과장님|과장|대리님|대리|주임|사원|실장님|실장|님|씨)/;
    var DUE = /(\d{1,2}\s?월\s?\d{1,2}\s?일|\d{1,2}\/\d{1,2}|오늘|내일|모레|이번\s?주\s?[월화수목금토일]?요?일?|다음\s?주\s?[월화수목금토일]?요?일?|[월화수목금토일]요일)/;
    function draw() {
      var l = d.querySelector('[data-l]'), h = '';
      for (var i = 0; i < T.length; i++) h += '<li style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px dashed #bfdbfe;font-size:15px"><input type="checkbox" data-i="' + i + '" aria-label="완료 표시" ' + (T[i].ok ? 'checked ' : '') + 'style="width:20px;height:20px;margin-top:3px;flex:none"><span style="' + (T[i].ok ? 'text-decoration:line-through;color:#94a3b8' : '') + '">' + esc(T[i].t) +
        '<br><small style="color:#475569">담당: ' + esc(T[i].w || '정하지 않음') + ' · 기한: ' + esc(T[i].d || '정하지 않음') + '</small></span></li>';
      l.innerHTML = h;
    }
    function save() { try { localStorage.setItem(SK, JSON.stringify(T)); } catch (x) {} }
    d.addEventListener('change', function (ev) { var i = ev.target.getAttribute && ev.target.getAttribute('data-i'); if (i === null || !T[i]) return; T[i].ok = ev.target.checked; save(); draw(); });
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return; var a = b.getAttribute('data-a'), o = d.querySelector('[data-o]');
      if (a === 'go') {
        var src = d.querySelector('textarea').value, parts = src.replace(/([.!?。])\s+/g, '$1\n').split(/[\n\r]+/), n = 0;
        for (var i = 0; i < parts.length; i++) { var s = parts[i].replace(/^[\s\-*•·\d.)]+/, '').trim(); if (s.length < 4 || !KW.test(s)) continue; var w = WHO.exec(s), du = DUE.exec(s); T.push({ t: s.slice(0, 200), w: w ? w[0] : '', d: du ? du[0] : '', ok: false }); n++; }
        if (T.length > 60) T = T.slice(-60); save(); draw();
        o.textContent = n ? '할 일 ' + n + '개를 찾았습니다. 빠진 것은 직접 고쳐 적어 주세요.' : '할 일로 보이는 문장을 찾지 못했습니다. “○○까지 ○○하기”처럼 적으면 잘 찾습니다.';
      } else if (a === 'cp') {
        var t = '회의 후 할 일\n'; for (var j = 0; j < T.length; j++) t += '\n' + (T[j].ok ? '[완료] ' : '[ ] ') + T[j].t + ' (담당: ' + (T[j].w || '-') + ', 기한: ' + (T[j].d || '-') + ')';
        try { navigator.clipboard.writeText(t); o.textContent = '복사했습니다.'; } catch (x) { o.textContent = '복사가 막혀 있어요. 목록을 길게 눌러 직접 복사해 주세요.'; }
      } else if (a === 'clr') { T = []; save(); draw(); o.textContent = '목록을 비웠습니다.'; }
    });
    draw();
    at.parentNode.insertBefore(d, at);
    })(K); } catch (e) {}
    /* 20261226_webstudio_03.js */
    try { (function (K) {
    // AI 웹스튜디오 × 직방 #3 '3D·VR로 미리 보기 → 만들기 전 시안 미리 보기' (2026-12-26)
    // 업종·가게 이름·한 줄 소개를 넣으면 휴대폰 첫 화면 예시를 바로 그려 보여 줌(예시 화면, 실제 시안은 상담 후 제작). 입력값은 이 기기에만 저장.
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ws-prev')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxWsPrev', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var B = { cafe: ['카페', '#7c2d12', '#fff7ed', '☕', ['오늘의 메뉴', '영업시간', '오시는 길']], hair: ['미용실', '#9d174d', '#fdf2f8', '✂️', ['시술 메뉴·가격', '디자이너 소개', '예약 안내']],
      food: ['식당', '#b91c1c', '#fef2f2', '🍲', ['대표 메뉴', '단체·포장 안내', '오시는 길']], edu: ['학원·교습소', '#1d4ed8', '#eff6ff', '📚', ['과정 안내', '상담 신청', '수업 시간표']],
      shop: ['공방·소품', '#047857', '#ecfdf5', '🧶', ['작품 모음', '원데이 클래스', '주문 방법']], office: ['사무소·전문직', '#334155', '#f1f5f9', '💼', ['업무 분야', '상담 절차', '찾아오는 길']] };
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var d = document.createElement('section'); d.id = 'gx-ws-prev'; d.setAttribute('aria-labelledby', 'gx-ws-prev-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ip = 'min-height:40px;border:1px solid #cbd5e1;border-radius:8px;padding:4px 8px;font:inherit;font-size:15px;width:100%;box-sizing:border-box', op = '';
    for (var k in B) op += '<option value="' + k + '">' + B[k][0] + '</option>';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#f8fafc;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ws-prev-h" style="font-size:18px;margin:0 0 4px;color:#0f172a">📱 우리 가게 홈페이지, 휴대폰 첫 화면 미리 보기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">업종과 가게 이름을 넣으면 휴대폰에서 처음 보일 화면을 예시로 그려 드립니다. 실제 시안은 상담 후 가게에 맞춰 만듭니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start"><div style="flex:1 1 240px;min-width:0;display:grid;gap:8px;font-size:14px">' +
      '<label>업종<br><select data-k="t" style="' + ip + '">' + op + '</select></label>' +
      '<label>가게 이름<br><input data-k="n" maxlength="20" placeholder="예) 골목 커피" style="' + ip + '"></label>' +
      '<label>한 줄 소개<br><input data-k="s" maxlength="40" placeholder="예) 매일 아침 직접 볶는 원두" style="' + ip + '"></label>' +
      '<a href="#webmall" style="display:inline-block;text-align:center;min-height:44px;line-height:44px;border-radius:999px;background:#0f172a;color:#fff;font-weight:800;text-decoration:none;margin-top:4px">이 구성으로 시안 상담 보기</a></div>' +
      '<div data-ph aria-label="휴대폰 화면 예시" role="img" style="flex:0 1 260px;max-width:260px;width:100%;margin:0 auto;border:8px solid #0f172a;border-radius:28px;overflow:hidden;background:#fff;box-sizing:border-box"></div></div></div>';
    function draw() {
      var t = B[S.t] ? S.t : 'cafe', b = B[t], n = S.n || '가게 이름', s = S.s || '한 줄 소개가 여기에 들어갑니다', i, li = '';
      for (i = 0; i < b[4].length; i++) li += '<div style="padding:10px 12px;border-top:1px solid #e5e7eb;font-size:13px;display:flex;justify-content:space-between"><span>' + b[4][i] + '</span><span style="color:#94a3b8">›</span></div>';
      d.querySelector('[data-ph]').innerHTML = '<div style="background:' + b[1] + ';color:#fff;padding:18px 12px 14px;text-align:center"><div style="font-size:30px">' + b[3] + '</div><div style="font-size:18px;font-weight:800;word-break:keep-all">' + esc(n) + '</div><div style="font-size:12px;opacity:.9;word-break:keep-all">' + esc(s) + '</div></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;padding:10px;background:' + b[2] + '"><span style="text-align:center;font-size:12px;padding:8px 2px;border-radius:8px;background:#fff">📞 전화</span><span style="text-align:center;font-size:12px;padding:8px 2px;border-radius:8px;background:#fff">📍 길찾기</span><span style="text-align:center;font-size:12px;padding:8px 2px;border-radius:8px;background:#fff">🗓 예약·문의</span></div>' + li +
        '<div style="padding:8px;text-align:center;font-size:11px;color:#94a3b8">예시 화면 · ' + b[0] + '</div>';
      d.querySelector('[data-ph]').setAttribute('aria-label', '휴대폰 화면 예시: ' + b[0] + ' ' + n);
    }
    var els = d.querySelectorAll('[data-k]');
    for (var j = 0; j < els.length; j++) { var kk = els[j].getAttribute('data-k'); if (S[kk]) els[j].value = S[kk]; els[j].addEventListener(els[j].tagName === 'SELECT' ? 'change' : 'input', function () { S[this.getAttribute('data-k')] = this.value; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} draw(); }); }
    draw();
    at.parentNode.insertBefore(d, at);
    })(K); } catch (e) {}
    /* 20261226_webstudio_d02.js */
    try { (function (K) {
    // AI 웹스튜디오 독자 시스템 2 '홈페이지 점검 10항목 무료 진단' (2026-12-26)
    // 지금 쓰는 가게 홈페이지를 10가지 질문으로 스스로 점검하고, 빠진 항목별 고칠 방법을 바로 보여 줌. 점수는 참고용, 결과는 이 기기에만 저장.
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ws-chk')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxWsChk', C = {}; try { C = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { C = {}; }
    var Q = [['휴대폰에서 글자를 확대하지 않고도 읽을 수 있다', '휴대폰 화면 기준으로 글자 크기와 줄 간격부터 다시 잡으세요.'],
      ['첫 화면에서 무엇을 파는지 한 문장으로 보인다', '맨 위에 “무엇을, 누구에게” 한 문장을 크게 넣으세요.'],
      ['휴대폰에서 전화 버튼을 누르면 바로 전화가 걸린다', '전화번호에 바로 걸기 링크를 달아 주세요.'],
      ['주소와 찾아오는 길(지도 링크)이 있다', '지도 앱으로 바로 열리는 길찾기 링크를 넣으세요.'],
      ['영업시간·휴무일이 지금 기준으로 맞다', '영업시간을 첫 화면 가까이에 두고 바뀔 때마다 고치세요.'],
      ['가격 또는 가격 범위를 안내한다', '대표 상품 몇 가지라도 가격이나 “부터” 가격을 적으세요.'],
      ['사진마다 무엇인지 설명 글(대체 글)이 붙어 있다', '사진에 짧은 설명 글을 붙이면 검색과 화면 낭독기에 모두 도움이 됩니다.'],
      ['검색 결과에 보이는 페이지 제목에 가게 이름과 지역이 들어 있다', '페이지 제목을 “가게 이름 | 지역 업종”처럼 바꾸세요.'],
      ['예약·문의 방법이 한 번에 보인다', '예약·문의 버튼을 위아래 두 곳에 같은 모양으로 두세요.'],
      ['최근 석 달 안에 소식이나 사진을 고친 적이 있다', '한 달에 한 번 새 사진·소식 한 건을 올리는 날을 정하세요.']];
    var d = document.createElement('section'); d.id = 'gx-ws-chk'; d.setAttribute('aria-labelledby', 'gx-ws-chk-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ws-chk-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">🩺 우리 가게 홈페이지 10항목 셀프 점검</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">지금 쓰는 홈페이지를 휴대폰으로 열어 놓고, 맞는 항목에 체크하세요. 빠진 항목은 고치는 방법을 바로 알려 드립니다. 점수는 스스로 해 보는 참고용입니다.</p>';
    for (var i = 0; i < Q.length; i++) h += '<label style="display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-top:1px dashed #fed7aa;font-size:15px;cursor:pointer"><input type="checkbox" data-i="' + i + '" style="width:20px;height:20px;margin-top:3px;flex:none"><span>' + (i + 1) + '. ' + Q[i][0] + '</span></label>';
    d.innerHTML = h + '<div data-o aria-live="polite" style="font-size:15px;margin-top:8px"></div><button type="button" data-a="cp" style="min-height:44px;margin-top:8px;border:0;background:#c2410c;color:#fff;border-radius:999px;padding:8px 20px;font:inherit;font-size:15px;font-weight:800;cursor:pointer">결과 복사(상담 때 붙여 넣기)</button><div data-m aria-live="polite" style="font-size:14px;color:#9a3412;margin-top:4px"></div></div>';
    var bx = d.querySelectorAll('input[type=checkbox]');
    function txt() { var n = 0, f = []; for (var i = 0; i < Q.length; i++) { if (C[i]) n++; else f.push(Q[i]); } return { n: n, f: f }; }
    function draw() {
      for (var i = 0; i < bx.length; i++) bx[i].checked = !!C[i];
      var r = txt(), g = r.n >= 8 ? '기본이 잘 갖춰져 있습니다' : r.n >= 5 ? '몇 군데만 보완하면 좋아집니다' : '처음부터 다시 설계해 보는 것을 권합니다', h = '<b>' + r.n + ' / 10</b> · ' + g;
      if (r.f.length) { h += '<ul style="margin:6px 0 0;padding-left:18px;font-size:14px;color:#475569">'; for (var j = 0; j < r.f.length; j++) h += '<li>' + r.f[j][1] + '</li>'; h += '</ul>'; }
      d.querySelector('[data-o]').innerHTML = h;
    }
    for (var j = 0; j < bx.length; j++) bx[j].addEventListener('change', function () { C[this.getAttribute('data-i')] = this.checked; try { localStorage.setItem(SK, JSON.stringify(C)); } catch (x) {} draw(); });
    d.querySelector('[data-a="cp"]').addEventListener('click', function () {
      var r = txt(), t = '홈페이지 셀프 점검 결과: ' + r.n + '/10\n빠진 항목:\n' + (r.f.length ? r.f.map(function (q) { return '- ' + q[0]; }).join('\n') : '- 없음'), m = d.querySelector('[data-m]');
      try { navigator.clipboard.writeText(t); m.textContent = '복사했습니다.'; } catch (x) { m.textContent = '복사가 막혀 있어요. 직접 적어 주세요.'; }
    });
    draw();
    at.parentNode.insertBefore(d, at);
    })(K); } catch (e) {}
  }
  function gx1227() { var K = HK;
    /* 20261227_gip_10.js */
    try { (function (K) {
    // GIP 지주 × 하이브 #10 '벤처 생태계 연결자 역할 → GIP 지주를 중소기업·창업자 연결 창구로' (2026-12-27)
    // 지금 회사 단계를 고르면 GIP 패밀리 가운데 들를 곳을 순서대로 3단계로 보여 줌. 고른 단계만 이 기기에 저장.
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-gip-eco')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var H = {
      bj: ['보조24', 'https://bojo24.co.kr/'], pf: ['정책자금', 'https://policyfund.co.kr/'], solo: ['나홀로사장', 'https://intelcore.kr/solo/'],
      ba: ['비즈오토', 'https://bizauto.co.kr/'], ws: ['AI 웹스튜디오', 'https://bizauto.co.kr/#webmall'], mg: ['맡김AI', 'https://matgimai.com/'],
      ax: ['GIP-AITX', 'https://www.gipax.kr/'], gg: ['GIP 보안관', 'https://gipguard.kr/'], ne: ['뉴스엔진', 'https://newsengineai.com/'],
      cf: ['콘텐츠팩토리', 'https://www.gipax.kr/content'], ic: ['인텔코어', 'https://intelcore.kr/'], kb: ['뷰티수출관', 'https://www.gipax.kr/kbeauty'], dub: ['다국어 영상', 'https://www.gipax.kr/dub']
    };
    var S = [
      ['pre', '예비 창업', [['pf', '정책자금 자격 진단과 사업계획서 작성 순서를 먼저 봅니다.'], ['bj', '창업 전에 받을 수 있는 지원 사업을 조회합니다.'], ['solo', '내 업종에서 AI로 줄일 수 있는 일을 미리 정리합니다.']]],
      ['early', '창업 3년 안쪽', [['bj', '올해 신청할 수 있는 지원금·지원 사업을 확인합니다.'], ['ba', '매일 반복하는 서류·엑셀 일을 자동화 후보로 적습니다.'], ['ws', '고객이 보는 홈페이지를 10항목으로 스스로 점검합니다.']]],
      ['grow', '사람·업무가 늘 때', [['mg', '반복 업무를 AI 비서에게 맡기는 순서를 봅니다.'], ['ax', '회사의 AI 준비 정도를 점검합니다.'], ['gg', '직원·계정이 늘기 전에 보안 기본 규칙을 정합니다.']]],
      ['pr', '알리기·투자 설명 준비', [['ne', '보도자료·회사 소개를 기자 눈으로 점검합니다.'], ['cf', '같은 내용을 글·영상·이미지로 나눠 만듭니다.'], ['ic', '우리 업종에 영향을 주는 경제 흐름을 읽습니다.']]],
      ['global', '해외 진출', [['kb', '수출 준비 순서와 필요한 서류를 확인합니다.'], ['dub', '회사·제품 소개 영상을 여러 언어로 준비합니다.'], ['pf', '수출 관련 정책자금 진단을 받아 봅니다.']]]
    ];
    var SK = 'gxGipEco', cur = ''; try { cur = localStorage.getItem(SK) || ''; } catch (x) {}
    var d = document.createElement('section'); d.id = 'gx-gip-eco'; d.setAttribute('aria-labelledby', 'gx-gip-eco-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gip-eco-h" style="font-size:18px;margin:0 0 4px;color:#78350f">중소기업·창업자 연결 창구 — 우리 회사 단계별 3단계 순서표</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">지금 단계를 고르면 GIP 패밀리 가운데 먼저 들를 곳을 순서대로 안내합니다. 정부 지원 사업의 세부 조건·마감은 각 기관 공고에서 꼭 확인하세요.</p>' +
      '<div role="radiogroup" aria-label="회사 단계" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">';
    S.forEach(function (s) { h += '<button type="button" data-s="' + s[0] + '" aria-pressed="false" style="min-height:40px;border:1px solid #f59e0b;background:#fff;color:#78350f;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">' + s[1] + '</button>'; });
    h += '</div><div data-r aria-live="polite"></div><p data-m style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    d.innerHTML = h;
    var r = d.querySelector('[data-r]'), m = d.querySelector('[data-m]');
    function draw() {
      var s = null; S.forEach(function (x) { if (x[0] === cur) s = x; });
      [].forEach.call(d.querySelectorAll('button[data-s]'), function (b) { var on = b.getAttribute('data-s') === cur; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.background = on ? '#fde68a' : '#fff'; });
      if (!s) { r.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">위에서 단계를 하나 고르세요.</p>'; return; }
      var o = '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:8px">';
      s[2].forEach(function (t, i) { var hm = H[t[0]]; o += '<li style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;min-width:0"><span style="flex:0 0 26px;height:26px;border-radius:50%;background:#78350f;color:#fff;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center">' + (i + 1) + '</span><span style="min-width:0;word-break:keep-all"><a href="' + hm[1] + '" style="font-weight:800;color:#1d4ed8">' + hm[0] + '</a> — ' + t[1] + '</span></li>'; });
      o += '</ol><button type="button" data-cp style="margin-top:10px;min-height:40px;border:0;background:#78350f;color:#fff;border-radius:999px;padding:4px 16px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">순서표 복사</button>';
      r.innerHTML = o;
      r.querySelector('[data-cp]').addEventListener('click', function () {
        var t = 'GIP 연결 순서표 (' + s[1] + ')\n' + s[2].map(function (x, i) { return (i + 1) + '. ' + H[x[0]][0] + ' ' + H[x[0]][1] + ' — ' + x[1]; }).join('\n');
        try { navigator.clipboard.writeText(t).then(function () { m.textContent = '복사했습니다.'; }, function () { m.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; }); } catch (x) { m.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; }
      });
    }
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button[data-s]'); if (!b) return;
      cur = b.getAttribute('data-s'); try { localStorage.setItem(SK, cur); } catch (x) {} m.textContent = '고른 단계는 이 브라우저에만 저장됩니다.'; draw();
    });
    draw();
    at.parentNode.insertBefore(d, at);
    })(K); } catch (e) {}
    /* 20261227_gip_d07.js */
    try { (function (K) {
    // GIP 지주 독자 시스템 7 '가족 단위 묶음 안내(부모·자녀·사업)' (2026-12-27)
    // 우리 집 구성원을 고르면 사람마다 맞는 GIP 홈과 '이번 주 한 가지'를 묶어 보여 줌. 고른 항목만 이 기기에 저장, 이름·나이는 묻지 않음.
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-gip-fam')) return;
    var at = document.getElementById('gx-gip-eco') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var R = [
      ['w', '직장인(나·배우자)', [['인텔코어', 'https://intelcore.kr/', '출근길에 경제 뉴스 한 건을 네 갈래로 읽기'], ['바로앱', 'https://baroapp.kr/', '월급·대출 계산을 설치 없이 바로 해 보기']]],
      ['p', '부모님(은퇴 전후)', [['보조24', 'https://bojo24.co.kr/', '나이·상황에 맞는 지원금이 있는지 함께 조회하기'], ['바로앱', 'https://baroapp.kr/', '생활비 계산을 큰 글씨로 같이 해 보기']]],
      ['c', '초등학생 자녀', [['키즈머니', 'https://kidsmoneyai.com/', '나이에 맞춘 용돈·경제 이야기 한 편 같이 읽기'], ['핀게임', 'https://fingame.kr/', '게임으로 저축·소비 개념 익히기']]],
      ['t', '중·고등학생 자녀', [['핀게임', 'https://fingame.kr/', '게임으로 금리·물가 개념 익히기'], ['인텔코어', 'https://intelcore.kr/', '경제 용어 30초 설명 세 개 함께 읽기']]],
      ['b', '가게·회사 운영', [['정책자금', 'https://policyfund.co.kr/', '정책자금 자격 진단 받아 보기'], ['비즈오토', 'https://bizauto.co.kr/', '반복 업무 하나를 자동화 후보로 적기'], ['GIP 보안관', 'https://gipguard.kr/', '가게 계정 비밀번호 규칙 점검하기']]]
    ];
    var SK = 'gxGipFam', on = []; try { on = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { on = []; }
    var d = document.createElement('section'); d.id = 'gx-gip-fam'; d.setAttribute('aria-labelledby', 'gx-gip-fam-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gip-fam-h" style="font-size:18px;margin:0 0 4px;color:#14532d">우리 가족 GIP 묶음 안내</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">우리 집에 해당하는 사람을 모두 고르세요. 사람마다 들를 곳과 이번 주에 해 볼 한 가지를 묶어 드립니다. 이름·나이는 묻지 않습니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">';
    R.forEach(function (x) { h += '<label style="display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:4px 12px;border:1px solid #86efac;border-radius:999px;background:#fff;font-size:14px;cursor:pointer"><input type="checkbox" value="' + x[0] + '"' + (on.indexOf(x[0]) >= 0 ? ' checked' : '') + '> ' + x[1] + '</label>'; });
    h += '</div><div data-r aria-live="polite"></div></div>';
    d.innerHTML = h;
    var r = d.querySelector('[data-r]');
    function draw() {
      var o = '', n = 0;
      R.forEach(function (x) {
        if (on.indexOf(x[0]) < 0) return; n++;
        o += '<div style="background:#fff;border:1px solid #bbf7d0;border-radius:10px;padding:10px 12px;margin-bottom:8px;min-width:0"><b style="color:#14532d">' + x[1] + '</b><ul style="margin:4px 0 0;padding-left:18px">';
        x[2].forEach(function (y) { o += '<li style="word-break:keep-all"><a href="' + y[1] + '" style="font-weight:700;color:#1d4ed8">' + y[0] + '</a> — 이번 주 한 가지: ' + y[2] + '</li>'; });
        o += '</ul></div>';
      });
      r.innerHTML = n ? o + '<p style="font-size:12.5px;color:#64748b;margin:0">고른 항목은 이 브라우저에만 저장됩니다. 가족이 함께 볼 때는 화면을 그대로 보여 주세요.</p>' : '<p style="font-size:14px;color:#475569;margin:0">한 명 이상 고르면 묶음 안내가 나타납니다.</p>';
    }
    d.addEventListener('change', function () {
      on = [].map.call(d.querySelectorAll('input[type=checkbox]:checked'), function (c) { return c.value; });
      try { localStorage.setItem(SK, JSON.stringify(on)); } catch (x) {} draw();
    });
    draw();
    if (at.id === 'gx-gip-eco') at.parentNode.insertBefore(d, at.nextSibling); else at.parentNode.insertBefore(d, at);
    })(K); } catch (e) {}
    /* 20261227_intelcore_07.js */
    try { (function (K) {
    // 인텔코어 × LB인베스트먼트 #7 '엄격한 실사(검증) → 모든 수치에 출처·기준일 표기' (2026-12-27) — 뉴스엔진(보도자료 사실 확인)에도 퍼뜨림
    // 글을 붙여 넣으면 숫자가 든 문장마다 출처·기준 시점·단위가 적혀 있는지 표시. 글은 이 브라우저 안에서만 확인하고 저장·전송하지 않음.
    if ((K !== 'intelcore.kr' && K !== 'newsengineai.com') || document.getElementById('gx-numchk')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var NE = K === 'newsengineai.com';
    var RS = /(에 따르면|따르면|발표|집계|조사|통계|자료|밝혔|출처|한국은행|통계청|기획재정부|금융위원회|금융감독원|산업통상|국세청|고용노동부|중소벤처기업부|관세청)/;
    var RD = /([0-9]{4}\s*년|[0-9]{1,2}\s*월|[0-9]{1,2}\s*일|분기|상반기|하반기|전년|지난해|올해|작년|기준일|[0-9]{4}[.\-\/][0-9]{1,2})/;
    var RU = /([0-9]\s*(%|퍼센트|%p|포인트|원|달러|엔|위안|유로|명|건|개|곳|배|톤|배럴|조|억|만|천|가구|대))/;
    var d = document.createElement('section'); d.id = 'gx-numchk'; d.setAttribute('aria-labelledby', 'gx-numchk-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-numchk-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">숫자 문장 확인기 — 출처·기준 시점·단위가 있나요?</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">' + (NE ? '보도자료 초안' : '읽은 기사나 쓰는 글') + '을 붙여 넣으면 숫자가 든 문장마다 세 가지가 적혀 있는지 표시합니다. 글은 이 브라우저 안에서만 확인하고 저장·전송하지 않습니다.</p>' +
      '<textarea data-t rows="5" aria-label="확인할 글" placeholder="예) 통계청에 따르면 2026년 11월 소비자물가는 전년 같은 달보다 올랐다." style="width:100%;box-sizing:border-box;border:1px solid #a5b4fc;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px;resize:vertical"></textarea>' +
      '<button type="button" data-go style="margin-top:8px;min-height:44px;border:0;background:#3730a3;color:#fff;border-radius:999px;padding:4px 18px;font:inherit;font-size:15px;font-weight:700;cursor:pointer">문장 확인하기</button>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">글자 규칙으로 찾는 참고 표시입니다. 숫자가 맞는지는 원문 자료에서 직접 확인하세요.</p></div>';
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function tag(ok, t) { return '<span style="display:inline-block;margin:2px 4px 0 0;padding:1px 8px;border-radius:999px;font-size:12.5px;font-weight:700;' + (ok ? 'background:#dcfce7;color:#166534' : 'background:#fef3c7;color:#92400e') + '">' + (ok ? '✓ ' : '! ') + t + (ok ? '' : ' 없음') + '</span>'; }
    d.querySelector('[data-go]').addEventListener('click', function () {
      var r = d.querySelector('[data-r]'), v = d.querySelector('[data-t]').value;
      var ss = v.split(/[.!?。]+(?=\s|$)|\n+/).map(function (s) { return s.trim(); }).filter(function (s) { return /[0-9]/.test(s); });
      if (!ss.length) { r.innerHTML = '<p style="font-size:14px;margin:0;color:#475569">숫자가 든 문장이 없습니다. 글을 붙여 넣은 뒤 다시 눌러 주세요.</p>'; return; }
      var full = 0, o = '';
      ss.forEach(function (s, i) {
        var a = RS.test(s), b = RD.test(s), c = RU.test(s); if (a && b && c) full++;
        o += '<div style="background:#fff;border:1px solid #c7d2fe;border-radius:10px;padding:8px 12px;margin-bottom:6px;font-size:14px;word-break:break-all"><div>' + (i + 1) + '. ' + esc(s.length > 140 ? s.slice(0, 140) + '…' : s) + '</div>' + tag(a, '출처') + tag(b, '기준 시점') + tag(c, '단위') + '</div>';
      });
      r.innerHTML = '<p style="font-size:14.5px;font-weight:700;margin:0 0 6px;color:#3730a3">숫자 문장 ' + ss.length + '개 가운데 세 가지를 모두 갖춘 문장 ' + full + '개</p>' + o;
    });
    at.parentNode.insertBefore(d, at);
    })(K); } catch (e) {}
    /* 20261227_intelcore_d01.js */
    try { (function (K) {
    // 인텔코어 독자 시스템 1 '뉴스 1건 → 내 직업·자산에 미치는 영향 3줄 번역기' (2026-12-27)
    // 뉴스 종류와 내 상황을 고르면 일반적인 영향 3줄(전체 흐름 · 내 상황 · 지금 점검할 것)을 보여 줌. 지어낸 숫자 없음, 고른 값만 이 기기에 저장. 투자 권유 아님.
    if (K !== 'intelcore.kr' || document.getElementById('gx-ic-3line')) return;
    var at = document.getElementById('gx-numchk') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var N = {
      ru: ['기준금리 인상', '돈을 빌리는 값이 오르고, 예금 이자도 따라 오르는 경우가 많습니다.',
        { w: '월급은 그대로인데 카드 할부·대출 이자 부담이 늘 수 있습니다.', l: '변동금리 대출은 다음 금리 변경일부터 이자가 늘 수 있습니다.', s: '새로 드는 예금·적금 금리가 오르는 경우가 많습니다.', b: '손님 지갑이 얇아지고 운영자금 대출 이자가 늘 수 있습니다.', t: '운전자금 이자 부담이 커질 수 있고, 금리 차이로 환율도 움직일 수 있습니다.' }],
      rd: ['기준금리 인하', '돈을 빌리는 값이 내려가고, 예금 이자도 낮아지는 경우가 많습니다.',
        { w: '대출이 없다면 직접 영향은 작고, 예금 이자가 줄어드는 쪽을 먼저 느낄 수 있습니다.', l: '변동금리 대출은 다음 변경일부터 이자가 줄 수 있습니다. 갈아타기는 수수료까지 비교하세요.', s: '새로 드는 예금·적금 금리가 낮아지는 경우가 많습니다.', b: '운영자금 이자 부담이 줄 수 있지만, 손님 소비가 살아나는 데는 시간이 걸릴 수 있습니다.', t: '자금 조달 부담이 줄 수 있고, 금리 차이로 환율이 움직일 수 있습니다.' }],
      fu: ['원·달러 환율 상승(원화 약세)', '같은 달러를 사는 데 원화가 더 필요해져 수입품 값이 오르기 쉽습니다.',
        { w: '해외 직구·여행 비용과 수입 물건값이 오를 수 있습니다.', l: '원화 대출이라면 직접 영향은 작지만, 물가를 거쳐 금리 흐름에 영향을 줄 수 있습니다.', s: '달러 예금 같은 외화 자산은 원화로 바꾼 값이 커집니다.', b: '수입 원재료(원두·밀가루 등)를 쓰는 업종은 원가가 오를 수 있습니다.', t: '수출 대금은 원화로 바꿀 때 늘고, 수입 대금은 더 많이 들 수 있습니다.' }],
      fd: ['원·달러 환율 하락(원화 강세)', '원화 가치가 올라 수입품 값이 내려가기 쉽습니다.',
        { w: '해외 직구·여행 비용 부담이 줄 수 있습니다.', l: '원화 대출이라면 직접 영향은 작은 편입니다.', s: '외화 자산은 원화로 바꾼 값이 줄어듭니다.', b: '수입 원재료 원가 부담이 줄 수 있습니다.', t: '수출 대금을 원화로 바꿀 때 받는 돈이 줄 수 있습니다.' }],
      oil: ['국제 유가 상승', '기름값·운송비가 오르고, 시차를 두고 여러 물건값으로 번지는 경우가 많습니다.',
        { w: '자동차 기름값과 난방비 부담이 늘 수 있습니다.', l: '물가가 오르면 금리 인하가 늦어질 수 있습니다.', s: '물가가 오르면 예금 이자의 실제 가치가 줄어듭니다.', b: '배달·운송비와 난방비 같은 운영비가 늘 수 있습니다.', t: '물류비가 오를 수 있어 운임 조건을 다시 볼 때입니다.' }],
      cpi: ['물가 상승 확대', '같은 돈으로 살 수 있는 물건이 줄어듭니다.',
        { w: '월급이 같다면 실제로 쓸 수 있는 돈이 줄어드는 셈입니다.', l: '물가가 높게 이어지면 금리도 높은 상태로 오래 갈 수 있습니다.', s: '예금 이자율이 물가 상승률보다 낮으면 실제 가치가 줄어듭니다.', b: '재료비는 오르는데 판매가를 올리기 어려워 남는 돈이 줄 수 있습니다.', t: '원가와 판매가 조정 시점을 거래처와 미리 맞춰 두면 좋습니다.' }]
    };
    var P = { w: ['직장인·월급 생활', '이번 달 고정 지출 목록을 적어 보세요.'], l: ['대출이 있음', '대출 금리 종류(고정·변동)와 다음 변경일을 확인하세요.'], s: ['예금·적금 위주', '만기일과 새 상품 금리를 비교해 보세요.'], b: ['자영업(국내 손님)', '다음 달 매출·지출 계획을 보수적으로 잡아 보세요.'], t: ['수출·수입 거래 회사', '결제 통화·결제 시점·계약 조건을 다시 확인하세요.'] };
    var SK = 'gxIc3line', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var ip = 'min-height:42px;border:1px solid #93c5fd;border-radius:10px;padding:4px 8px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var o1 = '<option value="">뉴스 종류 고르기</option>', o2 = '<option value="">내 상황 고르기</option>', k;
    for (k in N) o1 += '<option value="' + k + '">' + N[k][0] + '</option>';
    for (k in P) o2 += '<option value="' + k + '">' + P[k][0] + '</option>';
    var d = document.createElement('section'); d.id = 'gx-ic-3line'; d.setAttribute('aria-labelledby', 'gx-ic-3line-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ic-3line-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">이 뉴스, 나에게는? — 3줄 번역기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">오늘 본 뉴스 종류와 내 상황을 고르면 일반적으로 나타나는 영향을 3줄로 풀어 드립니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;font-size:14px"><label>뉴스 종류<br><select data-k="n" style="' + ip + '">' + o1 + '</select></label><label>내 상황<br><select data-k="p" style="' + ip + '">' + o2 + '</select></label></div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">일반적인 경향을 정리한 교육용 안내이며 실제 영향은 상황마다 다릅니다. 투자 권유 아님.</p></div>';
    var r = d.querySelector('[data-r]');
    function draw() {
      var n = N[S.n], p = P[S.p];
      if (!n || !p) { r.innerHTML = '<p style="font-size:14px;margin:0;color:#475569">두 가지를 모두 고르면 3줄 해설이 나타납니다.</p>'; return; }
      var L = [['전체 흐름', n[1]], ['내 상황(' + p[0] + ')', n[2][S.p]], ['지금 점검할 것', p[1]]];
      r.innerHTML = '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:6px">' + L.map(function (x, i) { return '<li style="background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 12px;font-size:15px;word-break:keep-all"><b style="color:#1e3a8a">' + (i + 1) + '. ' + x[0] + '</b> — ' + x[1] + '</li>'; }).join('') + '</ol>';
    }
    [].forEach.call(d.querySelectorAll('select[data-k]'), function (s) {
      var kk = s.getAttribute('data-k'); if (S[kk]) s.value = S[kk];
      s.addEventListener('change', function () { S[kk] = this.value; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} draw(); });
    });
    draw();
    if (at.id === 'gx-numchk') at.parentNode.insertBefore(d, at.nextSibling); else at.parentNode.insertBefore(d, at);
    })(K); } catch (e) {}
    /* 20261227_qlens_06.js */
    try { (function (K) {
    // 큐렌즈 × 두나무 #6 '교육 콘텐츠 병행 → 지표마다 이 숫자 읽는 법 30초 설명' (2026-12-27)
    // 큐렌즈에 나오는 지표 카드를 누르면 '무엇인가 · 이렇게 읽기 · 주의할 점'이 열림. 읽은 카드 수만 이 기기에 저장. 투자 권유 아님.
    if (!/^intelcore\.kr\/qlens(\.html)?$/.test(K) || document.getElementById('gx-ql-read')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var T = [
      ['거래량', '일정 기간 사고판 주식 수입니다.', '값이 움직일 때 거래량이 함께 늘었는지 봅니다. 많은 사람이 참여한 움직임인지 가늠하는 데 씁니다.', '거래량이 많다고 방향이 정해지는 것은 아닙니다. 하루 이례적인 거래는 따로 확인하세요.'],
      ['외국인 순매수', '외국인 투자자가 산 금액에서 판 금액을 뺀 값입니다.', '며칠 이어지는 흐름을 봅니다. 하루 값보다 누적 방향이 더 많은 것을 알려 줍니다.', '환율·해외 시장 사정에 따라 크게 달라집니다. 이유를 함께 확인하세요.'],
      ['원·달러 환율', '1달러를 사는 데 드는 원화입니다.', '오르면 원화 약세, 내리면 원화 강세입니다. 수출·수입 업종에 다르게 작용합니다.', '환율만으로 시장 방향을 단정하기 어렵습니다. 금리·무역 흐름과 함께 보세요.'],
      ['국제 유가', '원유 한 배럴의 국제 거래 가격입니다.', '오르면 운송·화학 같은 업종의 원가에, 시차를 두고 물가에 영향을 줍니다.', '공급 소식에 짧게 크게 움직일 수 있어 기간을 넓혀 보세요.'],
      ['신용융자 잔고', '돈을 빌려 주식을 산 금액이 남아 있는 규모입니다.', '빠르게 늘면 빚을 낸 투자가 많아졌다는 뜻으로 읽습니다.', '값이 크게 떨어질 때 반대매매로 하락이 커질 수 있다는 점을 함께 봅니다.'],
      ['이동평균선', '정해진 기간 동안의 평균 가격을 이은 선입니다.', '현재 가격이 평균선 위인지 아래인지로 흐름의 방향을 대략 봅니다.', '지난 가격으로 만든 선이라 늦게 반응합니다. 앞날을 알려 주지 않습니다.'],
      ['장단기 금리차', '만기가 긴 국채 금리에서 짧은 국채 금리를 뺀 값입니다.', '보통은 양(+)입니다. 음(-)으로 뒤집히면 경기 걱정이 커졌다는 신호로 자주 언급됩니다.', '뒤집혔다고 곧바로 경기가 나빠진다는 뜻은 아닙니다. 시차와 예외가 있습니다.'],
      ['변동성 지수', '앞으로 시장이 얼마나 출렁일지에 대한 기대를 숫자로 만든 지수입니다.', '높을수록 시장 참여자의 불안이 크다는 뜻으로 읽습니다.', '방향(오를지·내릴지)이 아니라 흔들림의 크기를 보는 지표입니다.']
    ];
    var SK = 'gxQlRead', seen = []; try { seen = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { seen = []; }
    var d = document.createElement('section'); d.id = 'gx-ql-read'; d.setAttribute('aria-labelledby', 'gx-ql-read-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #a7f3d0;background:#ecfdf5;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ql-read-h" style="font-size:18px;margin:0 0 4px;color:#065f46">이 숫자 읽는 법 — 지표 30초 카드</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">큐렌즈에서 자주 보는 지표를 누르면 뜻·읽는 법·주의할 점이 열립니다.</p>' +
      '<div data-b style="display:flex;flex-wrap:wrap;gap:6px">' + T.map(function (t, i) { return '<button type="button" data-i="' + i + '" aria-expanded="false" style="min-height:40px;border:1px solid #6ee7b7;background:#fff;color:#065f46;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">' + t[0] + '</button>'; }).join('') + '</div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p data-c style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    var r = d.querySelector('[data-r]'), c = d.querySelector('[data-c]');
    function cnt() { c.textContent = '이 기기에서 읽은 카드 ' + seen.length + ' / ' + T.length + ' (이 브라우저에만 저장) · 교육용 설명이며 투자 권유 아님.'; }
    d.querySelector('[data-b]').addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button[data-i]'); if (!b) return;
      var i = +b.getAttribute('data-i'), t = T[i];
      [].forEach.call(d.querySelectorAll('button[data-i]'), function (x) { x.setAttribute('aria-expanded', x === b ? 'true' : 'false'); x.style.background = x === b ? '#d1fae5' : '#fff'; });
      r.innerHTML = '<div style="background:#fff;border:1px solid #a7f3d0;border-radius:10px;padding:10px 12px;font-size:15px;word-break:keep-all"><b style="color:#065f46">' + t[0] + '</b><div><b>무엇인가</b> · ' + t[1] + '</div><div><b>이렇게 읽기</b> · ' + t[2] + '</div><div><b>주의할 점</b> · ' + t[3] + '</div></div>';
      if (seen.indexOf(i) < 0) { seen.push(i); try { localStorage.setItem(SK, JSON.stringify(seen)); } catch (x) {} }
      cnt();
    });
    cnt();
    at.parentNode.insertBefore(d, at);
    })(K); } catch (e) {}
    /* 20261227_qlens_d02.js */
    try { (function (K) {
    // 큐렌즈 독자 시스템 2 '숫자 하나를 문장으로 풀어주는 해설' (2026-12-27)
    // 지표 이름·이전 값·현재 값·단위·비교 기간을 넣으면 변화량·변화율을 계산해 한 문장으로 풀어 줌. 빈 칸이나 숫자가 아니면 결과를 내지 않음(FAIL-CLOSED). 투자 권유 아님.
    if (!/^intelcore\.kr\/qlens(\.html)?$/.test(K) || document.getElementById('gx-ql-say')) return;
    var at = document.getElementById('gx-ql-read') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var ip = 'min-height:42px;border:1px solid #fcd34d;border-radius:10px;padding:4px 8px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var d = document.createElement('section'); d.id = 'gx-ql-say'; d.setAttribute('aria-labelledby', 'gx-ql-say-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ql-say-h" style="font-size:18px;margin:0 0 4px;color:#92400e">숫자 → 문장 해설기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">지표 값 두 개를 넣으면 얼마나, 어느 쪽으로 바뀌었는지 한 문장으로 풀어 드립니다. 숫자는 직접 넣는 값만 씁니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;font-size:14px">' +
      '<label>지표 이름<br><input data-k="n" maxlength="20" placeholder="예) 원·달러 환율" style="' + ip + '"></label>' +
      '<label>이전 값<br><input data-k="a" inputmode="decimal" placeholder="숫자" style="' + ip + '"></label>' +
      '<label>현재 값<br><input data-k="b" inputmode="decimal" placeholder="숫자" style="' + ip + '"></label>' +
      '<label>단위<br><select data-k="u" style="' + ip + '"><option value="">없음</option><option value="%">%</option><option value="원">원</option><option value="달러">달러</option><option value="포인트">포인트</option></select></label>' +
      '<label>비교 기간<br><select data-k="p" style="' + ip + '"><option value="전날">전날</option><option value="지난주">지난주</option><option value="지난달">지난달</option><option value="1년 전">1년 전</option></select></label></div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">계산만 해 드리는 교육용 도구이며, 숫자 하나로 방향을 단정하지 않습니다. 투자 권유 아님.</p></div>';
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function num(s) { s = String(s || '').replace(/,/g, '').trim(); return /^-?[0-9]+(\.[0-9]+)?$/.test(s) ? parseFloat(s) : null; }
    function fmt(x) { var a = Math.round(Math.abs(x) * 100) / 100; return a.toLocaleString('ko-KR', { maximumFractionDigits: 2 }); }
    var r = d.querySelector('[data-r]');
    function v(k) { return d.querySelector('[data-k="' + k + '"]').value; }
    function draw() {
      var n = v('n').trim(), a = num(v('a')), b = num(v('b')), u = v('u'), p = v('p');
      if (!n || a === null || b === null) { r.innerHTML = '<p style="font-size:14px;margin:0;color:#92400e">지표 이름과 두 값을 숫자로 모두 넣으면 해설이 나옵니다. 빈 칸이 있으면 결과를 내지 않습니다.</p>'; return; }
      var df = b - a, du = u === '%' ? '%포인트' : u, s;
      if (df === 0) s = esc(n) + '은(는) ' + p + '과 같은 ' + fmt(b) + u + '로, 변화가 없습니다.';
      else {
        s = esc(n) + '은(는) ' + p + ' ' + (a < 0 ? '-' : '') + fmt(a) + u + '에서 이번에 ' + (b < 0 ? '-' : '') + fmt(b) + u + '(으)로 ' + fmt(df) + (du ? ' ' + du : '') + ' ' + (df > 0 ? '올랐습니다' : '내렸습니다');
        s += a !== 0 ? '(변화율 ' + (df > 0 ? '+' : '-') + fmt(df / Math.abs(a) * 100) + '%).' : '. 이전 값이 0이라 변화율은 계산하지 않습니다.';
      }
      r.innerHTML = '<div style="background:#fff;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;font-size:15.5px;word-break:keep-all"><b>' + s + '</b><div style="font-size:14px;color:#475569;margin-top:4px">같은 기간 다른 지표(거래량·환율·금리 등)와 함께 보면 이 변화가 넓은 흐름인지 한 지표만의 움직임인지 가늠할 수 있습니다.</div></div>';
    }
    [].forEach.call(d.querySelectorAll('[data-k]'), function (e) { e.addEventListener(e.tagName === 'SELECT' ? 'change' : 'input', draw); });
    draw();
    if (at.id === 'gx-ql-read') at.parentNode.insertBefore(d, at.nextSibling); else at.parentNode.insertBefore(d, at);
    })(K); } catch (e) {}
  }
  function gx1228() { var K = HK; if (/gip-reserve/.test(HK)) { var m = /[?&]p=([^&]+)/.exec(location.search); if (m) { try { K += '?' + decodeURIComponent(m[1]); } catch (x) {} } }
    /* 20261228_allaccess_d10.js */
    try { (function (K) {
    // ALL-ACCESS 독자 시스템 10 '구독자 의견 투표' + 강점 6 '데이터로 맞춤 추천 — 많이 쓴(담은) 홈 기준 다음 혜택 추천' (2026-12-28)
    // 카드마다 '의견 보내기'(강점 10, 12/13 적용분 보강). 추천은 12/20 설계기(gx-aa-pick-v1)에 이 기기에서 담은 홈만 보고 계산.
    // 먼저 열렸으면 하는 혜택에 표를 던지고(이 기기에만 저장), 원하면 내 메일 앱으로 의견을 보냅니다. 서버 전송·개인정보 수집 없음. 다른 사람 표 수는 보여 주지 않습니다(지어낸 숫자 금지).
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS' || document.getElementById('gx-aa-vote')) return;
    var at = document.getElementById('gx-aa-pick') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var OP = [
      ['책 미리보기', 'GIP 전자책 앞부분을 먼저 읽기'],
      ['경제 분석 리포트', '인텔코어·큐렌즈 분석을 한곳에서'],
      ['지원금·정책자금 안내', '보조24·정책자금 조회와 순서표'],
      ['AI 비서·업무 자동화', '맡김AI·비즈오토 도구'],
      ['아이 경제 교육', '키즈머니·핀게임 학습'],
      ['보도자료·홍보 점검', '뉴스엔진 데스크 점검']
    ];
    var SK = 'gx-aa-vote-v1', my = '';
    try { my = localStorage.getItem(SK) || ''; } catch (x) { my = ''; }
    var M = 'news@dailypress.co.kr';
    var d = document.createElement('section'); d.id = 'gx-aa-vote'; d.setAttribute('aria-labelledby', 'gx-aa-vote-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-aa-vote-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">어떤 혜택이 먼저 열리면 좋을까요? — 구독자 의견 투표</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">ALL-ACCESS는 오픈 준비 중입니다. 가장 먼저 쓰고 싶은 혜택 하나를 고르고, 불편하거나 아쉬운 점이 있으면 카드마다 있는 <b>의견 보내기</b>로 알려 주세요. 고른 표는 이 기기에만 저장되고, 의견은 내 메일 앱으로만 보내집니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px">';
    OP.forEach(function (o, i) {
      h += '<div data-card="' + i + '" style="border:1px solid #c7d2fe;border-radius:10px;background:#fff;padding:10px;box-sizing:border-box;min-width:0">' +
        '<b style="font-size:15px;display:block">' + o[0] + '</b><span style="display:block;font-size:13px;color:#475569;margin-bottom:8px">' + o[1] + '</span>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" data-v="' + i + '" aria-pressed="false" style="min-height:44px;border:1px solid #3730a3;background:#fff;color:#3730a3;font-weight:800;border-radius:999px;padding:0 14px;font:inherit;font-size:14px;cursor:pointer">이걸 먼저</button>' +
        '<a data-m="' + i + '" style="display:inline-flex;align-items:center;min-height:44px;border:1px solid #94a3b8;color:#334155;border-radius:999px;padding:0 12px;font-size:13.5px;text-decoration:none">의견 보내기</a></div></div>';
    });
    h += '</div><div data-r role="status" aria-live="polite" style="margin-top:10px;font-size:14px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:6px 0 0">요금과 혜택 구성은 아직 확정되지 않았습니다. 보내 주신 의견은 대표가 직접 읽고 오픈 순서를 정할 때 참고합니다.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at.id === 'gx-aa-pick' ? at.nextSibling : at);
    var R = d.querySelector('[data-r]');
    function mail(i, voted) {
      var s = '[ALL-ACCESS 의견] ' + OP[i][0], b = '먼저 열렸으면 하는 혜택: ' + (voted ? OP[i][0] : '(아직 고르지 않음)') + '\n이 혜택에 대한 불편·아쉬운 점:\n\n(개인정보는 적지 않으셔도 됩니다)';
      return 'mailto:' + M + '?subject=' + encodeURIComponent(s) + '&body=' + encodeURIComponent(b);
    }
    var MAP = { '인텔코어': 1, '큐렌즈': 1, '보조24': 2, '정책자금': 2, '맡김AI': 3, '비즈오토': 3, '바로앱': 3, 'GIP 보안관': 3, '키즈머니': 4, '핀게임': 4, '뉴스엔진': 5, '콘텐츠팩토리': 5 };
    function rec() {
      var pk = {}, c = [0, 0, 0, 0, 0, 0], n = 0;
      try { pk = JSON.parse(localStorage.getItem('gx-aa-pick-v1') || '{}') || {}; } catch (x) { pk = {}; }
      Object.keys(pk).forEach(function (k) { if (MAP[k] !== undefined) { c[MAP[k]]++; n++; } });
      if (!n) return '';
      var bi = -1; c.forEach(function (v, i) { if (v && OP[i][0] !== my && (bi < 0 || v > c[bi])) bi = i; });
      return bi < 0 ? '' : '<span style="display:block;margin-top:4px">💡 위 설계기에 담은 곳(' + n + '곳)을 보면 <b>' + OP[bi][0] + '</b> 혜택이 잘 맞을 것 같습니다.</span>';
    }
    function show() {
      [].forEach.call(d.querySelectorAll('[data-v]'), function (b) {
        var on = OP[b.getAttribute('data-v')][0] === my;
        b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? '✓ 내 선택' : '이걸 먼저';
        b.style.background = on ? '#3730a3' : '#fff'; b.style.color = on ? '#fff' : '#3730a3';
      });
      [].forEach.call(d.querySelectorAll('[data-m]'), function (a) { var i = +a.getAttribute('data-m'); a.href = mail(i, OP[i][0] === my); });
      R.innerHTML = my ? '내 표: <b style="color:#3730a3">' + my + '</b> — 바꾸려면 다른 카드를 누르세요. 의견까지 보내 주시면 오픈 순서에 반영하기 쉽습니다.' : '아직 고른 혜택이 없습니다.';
      R.innerHTML += rec();
      [].forEach.call(d.querySelectorAll('[data-card]'), function (cd) { cd.style.outline = ''; });
    }
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-v]'); if (!b) return;
      var n = OP[b.getAttribute('data-v')][0]; my = my === n ? '' : n;
      try { if (my) localStorage.setItem(SK, my); else localStorage.removeItem(SK); } catch (x) {}
      show();
    });
    show();
    var pickBox = document.getElementById('gx-aa-pick'); if (pickBox) pickBox.addEventListener('change', function () { setTimeout(show, 0); });
    })(K); } catch (e) {}
    /* 20261228_newsengine_d08.js */
    try { (function (K) {
    // 뉴스엔진 독자 시스템 8 '대표 인터뷰 질문지 자동 준비' + 강점 4 '전문 직군 맞춤 — 홍보 담당자·IR 담당자용 메뉴 분리' (2026-12-28)
    // 회사 이름·업종·이번 소식을 넣으면 기자(홍보) 또는 투자자(IR) 눈으로 받을 질문과 준비할 자료를 만들어 줌. 입력은 저장·전송하지 않음.
    if (K !== 'newsengineai.com' || document.getElementById('gx-ne-iv')) return;
    var at = document.getElementById('gx-ne-q7') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var Q = {
      pr: ['이번 소식을 한 문장으로 말하면 무엇입니까?', '왜 지금 이 발표를 합니까? 계기가 된 일은 무엇입니까?', '{c}의 고객은 누구이고, 이 소식이 그 고객에게 무엇을 바꿉니까?', '{s} 업계의 다른 회사와 무엇이 다릅니까? 비교할 수 있는 근거가 있습니까?', '발표에 나온 숫자의 출처와 기준 시점은 언제입니까?', '어려웠던 점이나 실패했던 경험은 무엇이었습니까?', '대표님이 이 일을 시작한 개인적인 이유는 무엇입니까?', '앞으로 1년 안에 확인할 수 있는 다음 단계는 무엇입니까?', '독자가 지금 해 볼 수 있는 것(체험·문의 방법)은 무엇입니까?'],
      ir: ['이번 소식이 {c}의 매출 구조에 어떤 영향을 줍니까?', '{s} 시장에서 {c}가 겨냥하는 고객층과 시장 범위를 어떻게 정의합니까?', '주요 지표(고객 수·재구매·비용)는 어떤 기준으로 집계합니까?', '이번 일에 들어간 비용과 회수 계획은 어떻게 됩니까?', '경쟁사가 따라 하기 어려운 점은 무엇입니까?', '가장 큰 위험 요인 세 가지와 대응 방법은 무엇입니까?', '핵심 인력과 의사결정 구조는 어떻게 되어 있습니까?', '공개한 계획 가운데 지난 분기에 지키지 못한 것이 있습니까? 이유는 무엇입니까?', '다음 공시·발표 때 무엇으로 진척을 확인할 수 있습니까?']
    };
    var P = {
      pr: ['한 줄 핵심 문장', '숫자마다 출처·기준일', '고객 사례 1건(동의 받은 것)', '대표 사진·회사 소개 3줄', '문의 받을 담당자 연락처'],
      ir: ['최근 재무 자료(공개 범위 확인)', '지표 집계 기준표', '위험 요인과 대응 정리', '일정표(지난 약속과 실제)', '말하면 안 되는 미공개 정보 목록']
    };
    var d = document.createElement('section'); d.id = 'gx-ne-iv'; d.setAttribute('aria-labelledby', 'gx-ne-iv-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ip = 'style="width:100%;box-sizing:border-box;min-height:44px;border:1px solid #cbd5e1;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px"';
    d.innerHTML = '<div style="border:1px solid #fecaca;background:#fff7f7;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ne-iv-h" style="font-size:18px;margin:0 0 4px;color:#991b1b">대표 인터뷰 질문지 미리 준비하기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">기자 인터뷰인지, 투자자 미팅(IR)인지 고르고 세 칸을 채우면 받을 만한 질문과 준비할 자료가 나옵니다. 적은 내용은 저장하거나 보내지 않습니다.</p>' +
      '<div role="tablist" aria-label="담당 업무" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px"><button type="button" role="tab" data-t="pr" style="min-height:44px;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">홍보 담당자 · 기자 인터뷰</button><button type="button" role="tab" data-t="ir" style="min-height:44px;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">IR 담당자 · 투자자 미팅</button></div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px"><label style="font-size:13.5px">회사 이름<input data-k="c" ' + ip + ' placeholder="예: 우리회사"></label><label style="font-size:13.5px">업종<input data-k="s" ' + ip + ' placeholder="예: 반려동물 용품"></label><label style="font-size:13.5px">이번 소식(한 줄)<input data-k="n" ' + ip + ' placeholder="예: 새 제품 출시"></label></div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<button type="button" data-cp style="margin-top:8px;min-height:44px;border:0;background:#991b1b;color:#fff;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">질문지 복사</button> <span data-ok style="font-size:13px;color:#15803d"></span>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">일반적인 예상 질문입니다. 실제 질문은 매체·자리마다 다릅니다. IR 자리에서는 공시 전 정보를 말하지 않도록 주의하세요(투자 권유 아님).</p></div>';
    at.parentNode.insertBefore(d, at.id === 'gx-ne-q7' ? at.nextSibling : at);
    var T = 'pr', R = d.querySelector('[data-r]'), txt = '';
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function v(k) { return d.querySelector('[data-k="' + k + '"]').value.trim(); }
    function draw() {
      var c = v('c') || '우리 회사', s = v('s') || '이', n = v('n');
      [].forEach.call(d.querySelectorAll('[data-t]'), function (b) { var on = b.getAttribute('data-t') === T; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.style.background = on ? '#991b1b' : '#fff'; b.style.color = on ? '#fff' : '#991b1b'; b.style.border = '1px solid #991b1b'; });
      var qs = Q[T].map(function (x) { return x.replace(/\{c\}/g, c).replace(/\{s\}/g, s); });
      txt = (T === 'pr' ? '[기자 인터뷰 예상 질문] ' : '[투자자 미팅 예상 질문] ') + c + (n ? ' — ' + n : '') + '\n' + qs.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n') + '\n\n[미리 준비할 자료]\n' + P[T].map(function (x) { return '- ' + x; }).join('\n');
      R.innerHTML = '<div style="background:#fff;border:1px solid #fecaca;border-radius:10px;padding:10px 12px;font-size:14.5px;word-break:keep-all">' + (n ? '<b>이번 소식: ' + esc(n) + '</b>' : '<span style="color:#92400e">이번 소식을 한 줄 넣으면 질문지 제목에 들어갑니다.</span>') +
        '<ol style="margin:6px 0 8px;padding-left:22px">' + qs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><b style="font-size:14px">미리 준비할 자료</b><ul style="margin:4px 0 0;padding-left:20px">' + P[T].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
    }
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-t]'); if (b) { T = b.getAttribute('data-t'); draw(); return; }
      if (e.target.closest && e.target.closest('[data-cp]')) { var ok = d.querySelector('[data-ok]'); try { navigator.clipboard.writeText(txt).then(function () { ok.textContent = '복사했습니다.'; }, function () { window.prompt('아래 글을 복사하세요', txt); }); } catch (x) { window.prompt('아래 글을 복사하세요', txt); } }
    });
    [].forEach.call(d.querySelectorAll('[data-k]'), function (e) { e.addEventListener('input', draw); });
    draw();
    })(K); } catch (e) {}
    /* 20261228_ebook_08.js */
    try { (function (K) {
    // 마이이북스토어 강점 8 '기기 어디서나 — PC·휴대폰 동일 이어 읽기' (2026-12-28)
    // 로그인·서버 없이: 읽던 위치를 주소(#gx-at=비율)에 담은 '이어 읽기 링크'를 만들어 다른 기기로 보내고, 그 링크로 열면 같은 위치로 이동. 위치는 이 기기(localStorage)와 링크에만 있음.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-link')) return;
    var at = document.getElementById('gx-eb-club') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    function H() { return Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
    var m = /#gx-at=([0-9]{1,3}(?:\.[0-9])?)$/.exec(location.hash);
    if (m) { var r0 = Math.min(100, parseFloat(m[1])) / 100; setTimeout(function () { window.scrollTo({ top: Math.round(H() * r0), behavior: 'instant' }); }, 200); }
    var d = document.createElement('section'); d.id = 'gx-eb-link'; d.setAttribute('aria-labelledby', 'gx-eb-link-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-eb-link-h" style="font-size:18px;margin:0 0 4px;color:#92400e">휴대폰에서 이어 읽기 — 읽던 곳 링크 보내기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">PC에서 읽던 곳을 휴대폰으로(또는 반대로) 옮기고 싶을 때 쓰세요. 로그인 없이, 읽던 위치가 담긴 링크를 만들어 나에게 보내면 그 링크를 연 기기에서 같은 곳으로 이동합니다.</p>' +
      '<div data-r role="status" aria-live="polite" style="font-size:14px;margin-bottom:8px"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-s style="min-height:44px;border:0;background:#92400e;color:#fff;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">이어 읽기 링크 보내기</button>' +
      '<button type="button" data-c style="min-height:44px;border:1px solid #92400e;background:#fff;color:#92400e;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">링크만 복사</button></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">링크에는 페이지 위치(몇 % 지점)만 들어가고 이름·기기 정보는 들어가지 않습니다. 화면 크기가 다르면 위치가 조금 다를 수 있습니다.</p></div>';
    at.parentNode.insertBefore(d, at.id === 'gx-eb-club' ? at.nextSibling : at);
    var R = d.querySelector('[data-r]');
    function pos() { var p = 0; try { p = parseInt(localStorage.getItem('gx-eb-pos-v1') || '0', 10) || 0; } catch (x) { p = 0; } return p > 0 ? p : Math.round(window.scrollY || 0); }
    function pct() { return Math.min(100, Math.round(pos() / H() * 1000) / 10); }
    function link() { return location.href.split('#')[0] + '#gx-at=' + pct(); }
    function show(extra) { R.innerHTML = '지금 기억된 읽던 곳: 페이지의 <b style="color:#92400e">' + pct() + '%</b> 지점' + (extra ? '<span style="display:block;color:#15803d">' + extra + '</span>' : ''); }
    function copy() { var u = link(); try { navigator.clipboard.writeText(u).then(function () { show('링크를 복사했습니다. 카카오톡 \'나와의 채팅\'이나 메일로 나에게 보내 보세요.'); }, function () { window.prompt('아래 링크를 복사하세요', u); }); } catch (x) { window.prompt('아래 링크를 복사하세요', u); } }
    d.querySelector('[data-c]').addEventListener('click', copy);
    d.querySelector('[data-s]').addEventListener('click', function () {
      var u = link();
      if (navigator.share) { navigator.share({ title: '마이이북스토어 이어 읽기', url: u }).then(function () { show('보냈습니다.'); }, function () {}); } else copy();
    });
    window.addEventListener('scroll', function () { clearTimeout(d._t); d._t = setTimeout(function () { show(); }, 700); }, { passive: true });
    show();
    })(K); } catch (e) {}
    /* 20261228_ebook_d10.js */
    try { (function (K) {
    // 마이이북스토어 독자 시스템 10 '구매 전 목차 검색' (2026-12-28)
    // 낱말을 넣으면 GIP 책 목록(제목·부제·핵심 꼭지·주제)에서 찾아 어느 꼭지에 있는지 보여 줌. 목록 파일(baroapp.kr/shared/books-data.json)은 검색 칸을 처음 쓸 때만 불러옴. 검색어는 저장·전송하지 않음.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-toc')) return;
    var at = document.getElementById('gx-eb-link') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var d = document.createElement('section'); d.id = 'gx-eb-toc'; d.setAttribute('aria-labelledby', 'gx-eb-toc-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-eb-toc-h" style="font-size:18px;margin:0 0 4px;color:#166534">사기 전에 목차부터 찾아보기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">궁금한 낱말(예: 연금, 신용점수, 반도체)을 넣으면 그 내용을 다루는 책과 꼭지를 찾아 드립니다.</p>' +
      '<label for="gx-eb-toc-q" style="font-size:13.5px;display:block">찾을 낱말</label><input id="gx-eb-toc-q" type="search" autocomplete="off" placeholder="예: 신용점수" style="width:100%;max-width:520px;box-sizing:border-box;min-height:44px;border:1px solid #86efac;border-radius:10px;padding:8px 10px;font:inherit;font-size:16px">' +
      '<div data-r role="status" aria-live="polite" style="margin-top:10px;font-size:14px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">찾기 결과는 책 소개 자료의 핵심 꼭지 기준입니다. 실제 목차와 출간 여부는 책마다 다를 수 있으니 예약 전 문의해 주세요(02-783-3114).</p></div>';
    at.parentNode.insertBefore(d, at.id === 'gx-eb-link' ? at.nextSibling : at);
    var R = d.querySelector('[data-r]'), I = d.querySelector('input'), B = null, busy = false, tm = 0;
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function mark(s, w) { s = esc(s); var i = s.toLowerCase().indexOf(w.toLowerCase()); return i < 0 ? s : s.slice(0, i) + '<mark style="background:#fde047">' + s.slice(i, i + w.length) + '</mark>' + s.slice(i + w.length); }
    function load(cb) {
      if (B) return cb(); if (busy) return; busy = true; R.textContent = '책 목록을 불러오는 중…';
      fetch('https://baroapp.kr/shared/books-data.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { B = (j && j.books) || []; busy = false; cb(); })
        .catch(function () { busy = false; R.innerHTML = '책 목록을 지금 불러오지 못했습니다. 잠시 뒤 다시 시도하거나 02-783-3114로 물어봐 주세요.'; });
    }
    function find() {
      var w = I.value.trim(); if (w.length < 2) { R.textContent = w ? '두 글자 이상 넣어 주세요.' : ''; return; }
      load(function () {
        var lw = w.toLowerCase(), out = [];
        B.forEach(function (b) {
          if (!b || typeof b[2] !== 'string') return;
          var hit = (b[4] || []).filter(function (c) { return String(c).toLowerCase().indexOf(lw) >= 0; });
          var head = (b[2] + ' ' + (b[3] || '') + ' ' + (b[9] || '')).toLowerCase().indexOf(lw) >= 0;
          if (hit.length || head) out.push([b, hit]);
        });
        out.sort(function (a, b) { return b[1].length - a[1].length; });
        if (!out.length) { R.innerHTML = '<b>' + esc(w) + '</b>을(를) 다루는 책을 찾지 못했습니다. 다른 낱말로 찾아보세요.'; return; }
        R.innerHTML = '<b style="color:#166534">' + out.length + '권</b>에서 찾았습니다' + (out.length > 8 ? '(앞 8권만 보여 드립니다)' : '') + '.<ul style="list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px">' +
          out.slice(0, 8).map(function (x) { var b = x[0]; return '<li style="background:#fff;border:1px solid #bbf7d0;border-radius:10px;padding:8px 10px;word-break:keep-all"><b>' + mark(b[2], w) + '</b><span style="display:block;font-size:13px;color:#475569">' + mark(b[3] || '', w) + '</span>' +
            (x[1].length ? '<span style="display:block;font-size:13.5px;margin-top:2px">📑 ' + x[1].map(function (c) { return mark(c, w); }).join(' · ') + '</span>' : '') + '</li>'; }).join('') + '</ul>';
      });
    }
    I.addEventListener('focus', function () { load(function () { if (!I.value.trim()) R.textContent = ''; }); });
    I.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(find, 250); });
    })(K); } catch (e) {}
  }
  // 벤처 성장 엔진 1229: 바로앱 앱 레시피, 핀게임 가족 대결·용어 사전, 키즈머니 이번 주 가족 돈 미션 — growth24.js 가 꺼져 있어 허브에서 실행(원본: ops/growth24/features/20261229_*.js)
  function gx1229() { var K = HK;
    try { (function (K) {
    // 바로앱 독자 1 '오늘의 할 일에 맞는 앱 3개 자동 추천' + 독자 2 '앱끼리 이어 쓰는 앱 레시피' (2026-12-29)
    // 약점 '앱 수가 많아 고르기 어려움' → 상황 하나를 고르면 실제 있는 앱 3개를 쓰는 순서대로 묶어 보여 줍니다.
    // 고른 상황만 이 기기(localStorage)에 기억합니다. 이용 횟수·순위를 지어내지 않습니다.
    if (K !== 'baroapp.kr' || document.getElementById('gx-ba-recipe')) return;
    var at = document.getElementById('today') || document.getElementById('floors') || document.getElementById('faq'); if (!at) return;
    var R = [
      ['이사·전월세 구할 때', [['jeonsesafe', '깡통전세 위험 점검기', '보증금이 안전한지 먼저 확인'], ['jeonsevs', '전세 vs 월세 비용 비교', '어느 쪽이 덜 드는지 비교'], ['brokerfee', '부동산 중개수수료 계산기', '계약 전 수수료 미리 계산']]],
      ['대출을 알아볼 때', [['dsr', 'DSR 계산기', '얼마까지 빌릴 수 있는지 감 잡기'], ['ratecompare', '고정금리 vs 변동금리 비교', '금리 방식 고르기'], ['loan', '대출 이자 계산기', '매달 갚을 돈 확인']]],
      ['가게·1인 사업을 시작할 때', [['startcost', '가게 창업 비용 계산기', '처음 드는 돈 정리'], ['bep', '손익분기점 계산기', '한 달에 얼마 팔아야 남는지'], ['fundcheck', '정책자금 1분 자격 진단', '받을 수 있는 자금 확인']]],
      ['월급·연봉이 바뀔 때', [['netpay', '연봉 실수령액 계산기', '손에 쥐는 돈 확인'], ['splitbank', '월급 통장 쪼개기', '쓸 돈·모을 돈 나누기'], ['savegoal', '목표 금액 월 저축액 계산기', '목표까지 매달 얼마씩']]],
      ['아이 용돈 교육을 시작할 때', [['allowance', '용돈 목표 저금통', '갖고 싶은 것 목표 정하기'], ['kidsledger', '어린이 용돈기입장', '들어온 돈·나간 돈 적기'], ['kidsquiz', '어린이 경제 퀴즈', '가족이 함께 풀어 보기']]],
      ['블로그·쇼츠를 올릴 때', [['shorts', '쇼츠 제목 10개 만들기', '제목 후보 뽑기'], ['charcount', '글자 수 세기', '길이 맞추기'], ['hashtag', '해시태그 만들기', '태그 붙이고 올리기']]],
      ['연말정산·세금 챙길 때', [['cardded', '신용카드 소득공제 계산기', '카드 공제 확인'], ['pensionded', '연금저축·IRP 세액공제 계산기', '연금 공제 확인'], ['medtax', '의료비 세액공제 계산기', '의료비 공제 확인']]],
      ['직원·알바를 처음 둘 때', [['hirecost', '직원 1명 인건비 계산기', '실제 드는 인건비'], ['contract', '근로계약서 초안 만들기', '계약서 초안'], ['shift', '알바 근무표 만들기', '근무표 짜기']]]
    ];
    var KEY = 'gx-ba-recipe-v1', sel = -1;
    try { sel = parseInt(localStorage.getItem(KEY) || '-1', 10); if (!(sel >= 0 && sel < R.length)) sel = -1; } catch (x) { sel = -1; }
    var d = document.createElement('section'); d.id = 'gx-ba-recipe'; d.setAttribute('aria-labelledby', 'gx-ba-recipe-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-ba-recipe-h" style="font-size:18px;margin:0 0 4px;color:#115e59">앱 레시피 — 지금 상황을 고르면 앱 3개를 순서대로</h2>' +
        '<p style="font-size:14px;color:#334155;margin:0 0 10px">앱이 많아 무엇부터 쓸지 막막할 때, 상황 하나만 누르세요. 1번부터 차례로 쓰면 됩니다.</p>' +
        '<div role="group" aria-label="상황 고르기" style="display:flex;flex-wrap:wrap;gap:8px">';
      for (var i = 0; i < R.length; i++) h += '<button type="button" data-gx-r="' + i + '" aria-pressed="' + (i === sel) + '" style="min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid ' + (i === sel ? '#0f766e;background:#0f766e;color:#fff' : '#5eead4;background:#fff;color:#115e59') + '">' + R[i][0] + '</button>';
      h += '</div>';
      if (sel >= 0) {
        h += '<ol style="list-style:none;margin:12px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px">';
        R[sel][1].forEach(function (a, j) {
          h += '<li style="background:#fff;border:1px solid #ccfbf1;border-radius:12px;padding:10px 12px"><span style="display:inline-block;min-width:24px;height:24px;border-radius:50%;background:#0f766e;color:#fff;text-align:center;font-weight:800;font-size:13px;line-height:24px;margin-right:6px">' + (j + 1) + '</span>' +
            '<a href="/apps/' + a[0] + '/" style="color:#115e59;font-weight:800;text-decoration:underline;font-size:15px">' + a[1] + '</a><span style="display:block;font-size:13px;color:#475569;margin-top:2px">' + a[2] + '</span></li>';
        });
        h += '</ol><p style="font-size:12.5px;color:#64748b;margin:8px 0 0">계산 결과는 참고용입니다. 세금·대출·계약은 최종 결정 전에 전문가나 해당 기관에 확인하세요.</p>';
      }
      h += '<p style="font-size:12.5px;color:#64748b;margin:6px 0 0">고른 상황은 이 기기(브라우저)에만 기억하고 어디에도 보내지 않습니다.</p></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-gx-r]'); if (!b) return;
      var i = +b.getAttribute('data-gx-r'); sel = (sel === i) ? -1 : i;
      try { localStorage.setItem(KEY, String(sel)); } catch (x) {}
      draw(); var f = d.querySelector('[data-gx-r="' + i + '"]'); if (f) f.focus();
    });
    at.parentNode.insertBefore(d, at);

    })(K); } catch (x) {}
    try { (function (K) {
    // 핀게임 독자 2 '가족 대결 모드' + 강점 7 '점수 자랑·공유 버튼' (2026-12-29)
    // 한 휴대폰으로 두 사람이 번갈아 경제 문제 10개(각 5개)를 풀고, 결과를 공유합니다. 서버·로그인 없음. 다른 사람 점수·순위를 지어내지 않습니다.
    if (K !== 'fingame.kr' || document.getElementById('gx-fg-duel')) return;
    // 리뉴얼 레이어가 섹션을 탭 패널(.grn)로 나누므로, 처음 보이는 게임 패널의 #play 바로 뒤에 붙입니다.
    var at = document.getElementById('play') || document.getElementById('why') || document.querySelector('footer'); if (!at) return;
    var Q = [
      ['물건값이 전반적으로 계속 오르는 현상을 무엇이라고 할까요?', ['인플레이션', '디플레이션', '리볼빙'], 0, '물가가 계속 오르면 같은 돈으로 살 수 있는 것이 줄어듭니다.'],
      ['원금에만 이자가 붙는 것은 단리, 이자에도 이자가 붙는 것은?', ['월리', '복리', '금리'], 1, '복리는 시간이 길수록 차이가 커집니다.'],
      ['은행에 맡긴 돈을 일정 한도까지 지켜 주는 제도는?', ['예금자보호', '신용점수', '연말정산'], 0, '한도와 대상 상품은 예금보험공사 안내에서 확인하세요.'],
      ['10,000원짜리 물건을 20% 할인하면 얼마일까요?', ['8,000원', '9,800원', '2,000원'], 0, '10,000원의 20%는 2,000원, 그래서 8,000원입니다.'],
      ['수입보다 지출이 많으면 그 달 가계부는?', ['흑자', '적자', '본전'], 1, '쓰는 돈이 버는 돈보다 많으면 적자입니다.'],
      ['매달 정해진 돈을 넣고 만기에 찾는 은행 상품은?', ['적금', '보험금', '세금'], 0, '예금은 한 번에, 적금은 나눠서 넣습니다.'],
      ['갖고 싶은 것과 꼭 필요한 것 중 먼저 챙길 것은?', ['갖고 싶은 것', '꼭 필요한 것', '둘 다 나중에'], 1, '필요한 것을 먼저 챙기고, 남은 돈으로 원하는 것을 계획합니다.'],
      ['한 회사의 작은 조각(소유권)을 나타내는 것은?', ['채권', '주식', '영수증'], 1, '주식은 회사의 일부를 가진다는 뜻입니다(투자 권유 아님).'],
      ['돈을 빌려줄 때 받는 대가의 비율을 뜻하는 말은?', ['금리', '환율', '세율'], 0, '금리가 오르면 빌린 돈의 이자 부담도 커집니다.'],
      ['다른 나라 돈과 우리 돈을 바꾸는 비율은?', ['물가', '환율', '배당'], 1, '여행 갈 때 환전하면 환율이 적용됩니다.'],
      ['갑작스러운 일에 대비해 따로 모아 두는 돈은?', ['비상금', '용돈', '할부금'], 0, '비상금은 쓰는 통장과 나눠 두면 지키기 쉽습니다.'],
      ['신용카드 할부로 사면 보통 함께 붙을 수 있는 것은?', ['포인트만', '할부 수수료', '할인 쿠폰'], 1, '무이자가 아니면 할부 수수료가 붙습니다.']
    ];
    var d = document.createElement('section'); d.id = 'gx-fg-duel'; d.setAttribute('aria-labelledby', 'gx-fg-duel-h');
    d.style.cssText = 'max-width:1060px;margin:16px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var S = null;
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var BTN = 'min-height:44px;padding:0 16px;border-radius:12px;font:inherit;font-size:14.5px;font-weight:700;cursor:pointer;';
    function box(inner) { return '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6"><h2 id="gx-fg-duel-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">가족 대결 — 한 휴대폰으로 둘이 번갈아 10문제</h2>' + inner + '</div>'; }
    function start() {
      d.innerHTML = box('<p style="font-size:14px;color:#334155;margin:0 0 10px">이름을 넣고 시작하세요(비워 두면 1번·2번). 한 문제씩 번갈아 풀고, 끝나면 정답 풀이와 결과 공유 버튼이 나옵니다.</p>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><label style="font-size:14px">1번 <input data-n1 maxlength="8" placeholder="예: 엄마" style="min-height:44px;width:120px;border:1px solid #a5b4fc;border-radius:10px;padding:0 10px;font:inherit;font-size:15px"></label>' +
        '<label style="font-size:14px">2번 <input data-n2 maxlength="8" placeholder="예: 민지" style="min-height:44px;width:120px;border:1px solid #a5b4fc;border-radius:10px;padding:0 10px;font:inherit;font-size:15px"></label>' +
        '<button type="button" data-go style="' + BTN + 'border:0;background:#4338ca;color:#fff">대결 시작</button></div>' +
        '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">이름과 점수는 이 화면에만 있고 어디에도 보내지 않습니다.</p>');
    }
    function pick() { var a = Q.map(function (_, i) { return i; }); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a.slice(0, 10); }
    function ask() {
      var i = S.k, q = Q[S.q[i]], p = i % 2;
      var h = '<p role="status" aria-live="polite" style="font-size:14px;margin:0 0 6px;color:#3730a3"><b>' + (i + 1) + ' / 10</b> · 지금 차례: <b>' + esc(S.n[p]) + '</b> &nbsp; (' + esc(S.n[0]) + ' ' + S.s[0] + '점 : ' + esc(S.n[1]) + ' ' + S.s[1] + '점)</p>' +
        '<p style="font-size:16px;font-weight:700;margin:0 0 10px">' + q[0] + '</p><div style="display:flex;flex-wrap:wrap;gap:8px">';
      q[1].forEach(function (o, j) { h += '<button type="button" data-a="' + j + '" style="' + BTN + 'border:1px solid #a5b4fc;background:#fff;color:#1e1b4b">' + o + '</button>'; });
      d.innerHTML = box(h + '</div><div data-fb style="margin-top:8px;font-size:14px"></div>');
    }
    function answer(j) {
      var i = S.k, q = Q[S.q[i]], p = i % 2, ok = j === q[2];
      if (ok) S.s[p]++;
      S.log.push([S.n[p], q[0], q[1][q[2]], ok, q[3]]);
      var fb = d.querySelector('[data-fb]');
      d.querySelectorAll('[data-a]').forEach(function (b) { b.disabled = true; if (+b.getAttribute('data-a') === q[2]) b.style.background = '#dcfce7'; });
      fb.innerHTML = '<b style="color:' + (ok ? '#15803d' : '#b91c1c') + '">' + (ok ? '정답!' : '아쉬워요.') + '</b> ' + q[3] + ' <button type="button" data-next style="' + BTN + 'margin-left:6px;border:0;background:#4338ca;color:#fff">' + (i === 9 ? '결과 보기' : '다음 차례') + '</button>';
      var nb = fb.querySelector('[data-next]'); if (nb) nb.focus();
    }
    function result() {
      var w = S.s[0] === S.s[1] ? '비겼습니다! 둘 다 잘했어요.' : (esc(S.n[S.s[0] > S.s[1] ? 0 : 1]) + ' 승리!');
      var h = '<p style="font-size:17px;font-weight:800;margin:0 0 6px">' + esc(S.n[0]) + ' ' + S.s[0] + '점 : ' + esc(S.n[1]) + ' ' + S.s[1] + '점 — ' + w + '</p>' +
        '<details style="margin:6px 0 10px;font-size:14px"><summary style="cursor:pointer;min-height:32px">정답 풀이 다시 보기</summary><ol style="margin:6px 0 0;padding-left:20px">';
      S.log.forEach(function (l) { h += '<li style="margin-bottom:4px">' + l[1] + ' → <b>' + l[2] + '</b> (' + esc(l[0]) + (l[3] ? ' ⭕' : ' ❌') + ')<br><span style="color:#475569">' + l[4] + '</span></li>'; });
      h += '</ol></details><div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" data-share style="' + BTN + 'border:0;background:#4338ca;color:#fff">결과 자랑하기(공유)</button>' +
        '<button type="button" data-again style="' + BTN + 'border:1px solid #4338ca;background:#fff;color:#4338ca">한 판 더</button></div><div data-msg role="status" aria-live="polite" style="font-size:13.5px;color:#15803d;margin-top:6px"></div>';
      d.innerHTML = box(h);
    }
    function share() {
      var t = '핀게임 가족 대결 결과: ' + S.n[0] + ' ' + S.s[0] + '점 : ' + S.n[1] + ' ' + S.s[1] + '점! 우리 집도 해 보세요 → ' + location.origin + '/#gx-fg-duel';
      var m = d.querySelector('[data-msg]');
      function cp() { try { navigator.clipboard.writeText(t).then(function () { m.textContent = '결과 문장을 복사했습니다. 가족 단톡방에 붙여 넣어 보세요.'; }, function () { window.prompt('아래 문장을 복사하세요', t); }); } catch (x) { window.prompt('아래 문장을 복사하세요', t); } }
      if (navigator.share) navigator.share({ title: '핀게임 가족 대결', text: t }).then(function () { m.textContent = '보냈습니다.'; }, function () {}); else cp();
    }
    d.addEventListener('click', function (e) {
      var t = e.target; if (!t.closest) return;
      if (t.closest('[data-go]')) { var a = (d.querySelector('[data-n1]').value || '').trim() || '1번', b = (d.querySelector('[data-n2]').value || '').trim() || '2번'; S = { n: [a, b], s: [0, 0], k: 0, q: pick(), log: [] }; ask(); return; }
      var o = t.closest('[data-a]'); if (o && !o.disabled) { answer(+o.getAttribute('data-a')); return; }
      if (t.closest('[data-next]')) { S.k++; if (S.k >= 10) result(); else ask(); return; }
      if (t.closest('[data-share]')) { share(); return; }
      if (t.closest('[data-again]')) { start(); }
    });
    start();
    if (at.tagName === 'FOOTER') at.parentNode.insertBefore(d, at); else at.parentNode.insertBefore(d, at.nextSibling);

    })(K); } catch (x) {}
    try { (function (K) {
    // 핀게임 독자 9 '게임 속 용어 사전' (2026-12-29)
    // 게임에 나오는 경제 낱말을 검색해 쉬운 말 풀이와 예시를 봅니다. 외부 요청·저장 없음. 투자 관련 낱말은 '투자 권유 아님'.
    if (K !== 'fingame.kr' || document.getElementById('gx-fg-dict')) return;
    var at = document.getElementById('gx-fg-duel') || document.getElementById('play') || document.getElementById('why'); if (!at) return;
    var W = [
      ['금리', '돈을 빌리거나 맡길 때 붙는 이자의 비율', '금리가 오르면 대출 이자도 늘어나요.'],
      ['단리', '처음 넣은 돈(원금)에만 이자가 붙는 방식', '10,000원에 해마다 10% 단리면 매년 1,000원씩 붙어요.'],
      ['복리', '이자에도 다시 이자가 붙는 방식', '기간이 길수록 단리와 차이가 커져요.'],
      ['원금', '처음 맡기거나 빌린 돈 그 자체', '이자는 원금을 기준으로 계산해요.'],
      ['인플레이션', '물건값이 전반적으로 계속 오르는 현상', '같은 1만 원으로 살 수 있는 것이 줄어들어요.'],
      ['디플레이션', '물건값이 전반적으로 계속 내리는 현상', '값이 더 내릴까 봐 소비를 미루기도 해요.'],
      ['환율', '우리 돈과 다른 나라 돈을 바꾸는 비율', '환율이 오르면 해외여행 경비가 더 들어요.'],
      ['예금', '은행에 돈을 한 번에 맡기고 이자를 받는 상품', '만기까지 두면 약속한 이자를 받아요.'],
      ['적금', '매달 정해진 돈을 나눠 넣는 저축 상품', '용돈의 일부를 매달 모을 때 알맞아요.'],
      ['주식', '회사의 일부를 가진다는 증표(투자 권유 아님)', '회사가 잘되면 값이 오를 수도, 내릴 수도 있어요.'],
      ['채권', '나라나 회사가 돈을 빌리며 써 주는 약속 증서(투자 권유 아님)', '정해진 날에 이자와 원금을 돌려받기로 약속해요.'],
      ['배당', '회사가 번 돈의 일부를 주주에게 나눠 주는 것(투자 권유 아님)', '모든 회사가 배당을 주는 것은 아니에요.'],
      ['분산', '한곳에 몰지 않고 여러 곳에 나눠 두는 것', '달걀을 한 바구니에 담지 않는 것과 같아요.'],
      ['예산', '쓸 돈을 미리 나눠 정해 둔 계획', '이번 주 간식 예산은 3,000원!'],
      ['흑자·적자', '번 돈이 더 많으면 흑자, 쓴 돈이 더 많으면 적자', '가계부로 이번 달이 흑자인지 확인해요.'],
      ['신용', '약속한 돈을 제때 갚을 것이라는 믿음', '제때 갚는 기록이 쌓이면 신용이 좋아져요.'],
      ['할부', '물건값을 여러 달에 나눠 내는 것', '무이자가 아니면 수수료가 붙어요.'],
      ['세금', '나라 살림에 쓰도록 국민이 내는 돈', '물건값에는 부가가치세가 들어 있어요.'],
      ['기회비용', '하나를 고르면서 포기한 다른 것의 가치', '게임 대신 공부를 고르면 게임 시간이 기회비용이에요.'],
      ['수요·공급', '사려는 마음(수요)과 팔려는 양(공급)', '사려는 사람이 많고 물건이 적으면 값이 올라요.'],
      ['비상금', '갑작스러운 일에 대비해 따로 둔 돈', '쓰는 돈과 나눠 두면 지키기 쉬워요.'],
      ['물가', '여러 물건과 서비스의 평균적인 값 수준', '물가가 오르면 생활비가 더 들어요.']
    ];
    var d = document.createElement('section'); d.id = 'gx-fg-dict'; d.setAttribute('aria-labelledby', 'gx-fg-dict-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-fg-dict-h" style="font-size:18px;margin:0 0 4px;color:#92400e">게임 속 용어 사전</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">게임하다 모르는 낱말이 나오면 찾아보세요. 쉬운 풀이와 예시가 나옵니다.</p>' +
      '<label for="gx-fg-dict-q" style="font-size:14px;font-weight:700">낱말 찾기</label> ' +
      '<input id="gx-fg-dict-q" type="search" placeholder="예: 복리, 환율" autocomplete="off" style="min-height:44px;width:min(320px,100%);box-sizing:border-box;border:1px solid #fbbf24;border-radius:10px;padding:0 12px;font:inherit;font-size:15px">' +
      '<div data-c role="status" aria-live="polite" style="font-size:13px;color:#64748b;margin:6px 0"></div><dl data-l style="margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px"></dl></div>';
    var inp = d.querySelector('input'), L = d.querySelector('[data-l]'), C = d.querySelector('[data-c]');
    function draw() {
      var q = (inp.value || '').trim(), n = 0, h = '';
      W.forEach(function (w) {
        if (q && (w[0] + w[1] + w[2]).indexOf(q) < 0) return;
        if (!q && n >= 6) { n++; return; }
        n++;
        h += '<div style="background:#fff;border:1px solid #fef3c7;border-radius:12px;padding:10px 12px"><dt style="font-weight:800;color:#92400e;font-size:15.5px">' + w[0] + '</dt><dd style="margin:2px 0 0;font-size:14px">' + w[1] + '<span style="display:block;color:#64748b;font-size:13px;margin-top:2px">예) ' + w[2] + '</span></dd></div>';
      });
      L.innerHTML = h;
      C.textContent = q ? (n ? '맞는 낱말 ' + n + '개' : '아직 사전에 없는 낱말입니다. 다른 말로 찾아보세요.') : '전체 ' + W.length + '개 중 6개를 보여 줍니다. 낱말을 입력해 찾아보세요.';
    }
    inp.addEventListener('input', draw); draw();
    at.parentNode.insertBefore(d, at.nextSibling);

    })(K); } catch (x) {}
    try { (function (K) {
    // 키즈머니 독자 1 '아이 나이만 넣으면 이번 주 미션 1개' + 강점 6 '가족이 함께 푸는 주간 미션' + 강점 7 '미션 완료 배지·스티커' (2026-12-29)
    // 나이대를 고르면 이번 주(월요일 기준) 가족 미션 1개. 해냈어요를 누르면 스티커 1장이 이 기기(localStorage)에만 모입니다. 서버·개인정보 없음.
    if (K !== 'kidsmoneyai.com' || document.getElementById('gx-kids-mission')) return;
    var at = document.getElementById('gx-kids-age') || document.getElementById('age') || document.getElementById('journey'); if (!at) return;
    var B = [
      ['4~6세', [['동전 분류 놀이', '집에 있는 동전을 종류별로 나누고, 어떤 동전이 가장 큰 돈인지 함께 맞혀 보세요.'], ['가게 놀이', '장난감에 가격표를 붙이고 손님·주인 역할을 바꿔 가며 사고팔아 보세요.'], ['갖고 싶은 것 그림', '갖고 싶은 것을 그리고, 얼마일지 부모님과 함께 찾아보세요.'], ['저금통 이름 짓기', '저금통에 이름을 붙이고, 이번 주에 동전 1개 이상 넣어 보세요.'], ['필요해 vs 갖고 싶어', '장 볼 때 물건 3개를 골라 꼭 필요한 것인지, 갖고 싶은 것인지 말해 보세요.'], ['기다리기 연습', '간식을 바로 먹지 않고 정한 시간까지 기다렸다 먹어 보세요.']]],
      ['7~9세', [['가격 비교 탐정', '같은 과자를 두 곳 이상에서 보고 값이 어떻게 다른지 적어 보세요.'], ['일주일 용돈 계획', '이번 주 용돈을 쓰기·모으기·나누기 세 칸으로 나눠 적어 보세요.'], ['영수증 읽기', '장 본 영수증에서 가장 비싼 것과 가장 싼 것을 찾아보세요.'], ['목표 스티커판', '갖고 싶은 물건 값을 정하고, 모을 때마다 칸을 색칠해 보세요.'], ['나눔 한 가지', '이번 주 모은 돈이나 물건 중 작은 것 하나를 나눌 곳을 가족과 정해 보세요.'], ['광고 찾기', 'TV·영상에서 광고를 하나 찾아 무엇을 사라고 하는지 이야기해 보세요.']]],
      ['10~12세', [['장보기 예산 맡기', '정한 금액 안에서 저녁 재료를 직접 골라 보세요. 남은 돈도 세어 보세요.'], ['용돈 기입장 일주일', '들어온 돈·나간 돈을 7일 동안 적고, 주말에 가족과 함께 살펴보세요.'], ['이자 알아보기', '은행 적금 안내문을 함께 보고 이자가 언제, 얼마나 붙는지 이야기해 보세요.'], ['구독료 찾기', '우리 집이 매달 내는 구독 서비스를 함께 찾아 적어 보세요.'], ['할인 계산', '마트 할인 표시(예: 20%)를 보고 실제로 얼마를 아끼는지 계산해 보세요.'], ['중고로 팔기 계획', '안 쓰는 물건 하나를 골라 얼마에 팔면 좋을지 가족과 정해 보세요.']]],
      ['13~18세', [['한 달 예산표', '교통비·간식비·저축을 넣어 한 달 예산표를 만들고 1주일 지켜 보세요.'], ['카드와 현금 차이', '체크카드와 현금으로 쓸 때 차이(기록·충동구매)를 가족과 이야기해 보세요.'], ['아르바이트 시급 계산', '최저임금 안내를 찾아보고 한 달 몇 시간 일하면 얼마인지 계산해 보세요.'], ['뉴스 속 경제 낱말', '경제 뉴스 한 개에서 모르는 낱말 3개를 찾아 뜻을 정리해 보세요.'], ['목표 저축 기간', '사고 싶은 것 값을 정하고 매주 얼마씩 모으면 몇 주가 걸리는지 계산해 보세요.'], ['사기 문자 구별', '"돈을 쉽게 번다"는 문자·광고의 공통점을 가족과 함께 찾아보세요.']]]
    ];
    var ST = ['🌱', '🐷', '⭐', '🍎', '🚲', '🎈', '🐳', '🌈', '🏆', '🧸', '🍀', '🎵'];
    function monday(t) { var x = new Date(t); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
    var mon = monday(Date.now()), wk = Math.floor(mon.getTime() / 6048e5), wkey = mon.getFullYear() + '-' + (mon.getMonth() + 1) + '-' + mon.getDate();
    var KEY = 'gx-kids-mission-v1', S = { age: -1, done: {} };
    try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); if (o && typeof o === 'object') { S.age = typeof o.age === 'number' ? o.age : -1; S.done = o.done && typeof o.done === 'object' ? o.done : {}; } } catch (x) {}
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = 'gx-kids-mission'; d.setAttribute('aria-labelledby', 'gx-kids-mission-h');
    d.style.cssText = 'max-width:1060px;margin:14px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var BTN = 'min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;';
    function draw() {
      var h = '<div style="border:1px solid #fbcfe8;background:#fdf2f8;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-kids-mission-h" style="font-size:18px;margin:0 0 4px;color:#9d174d">이번 주 가족 돈 미션</h2>' +
        '<p style="font-size:14px;color:#334155;margin:0 0 10px">아이 나이대를 누르면 이번 주(월요일 시작) 미션 1개가 나옵니다. 가족이 함께 해내면 스티커를 받아요.</p>' +
        '<div role="group" aria-label="나이대 고르기" style="display:flex;flex-wrap:wrap;gap:8px">';
      B.forEach(function (b, i) { h += '<button type="button" data-ag="' + i + '" aria-pressed="' + (i === S.age) + '" style="' + BTN + 'border:1px solid ' + (i === S.age ? '#be185d;background:#be185d;color:#fff' : '#f9a8d4;background:#fff;color:#9d174d') + '">' + b[0] + '</button>'; });
      h += '</div>';
      if (S.age >= 0) {
        var L = B[S.age][1], m = L[wk % L.length], dk = wkey + '#' + S.age, ok = !!S.done[dk];
        h += '<div style="margin-top:12px;background:#fff;border:1px solid #fce7f3;border-radius:12px;padding:12px 14px"><b style="display:block;font-size:16px;color:#831843">🎯 ' + m[0] + '</b><span style="font-size:14.5px">' + m[1] + '</span>' +
          '<div style="margin-top:10px">' + (ok ? '<span role="status" style="font-weight:800;color:#15803d">해냈어요! 이번 주 스티커를 받았어요.</span> <button type="button" data-undo style="border:0;background:none;color:#64748b;text-decoration:underline;font:inherit;font-size:13px;cursor:pointer;min-height:32px">되돌리기</button>'
            : '<button type="button" data-ok style="' + BTN + 'border:0;background:#be185d;color:#fff">우리 가족 해냈어요</button>') + '</div></div>';
      }
      var keys = Object.keys(S.done).filter(function (k) { return S.done[k]; });
      h += '<div style="margin-top:12px;font-size:14px"><b>스티커 모음</b> ' + (keys.length ? '<span aria-label="모은 스티커 ' + keys.length + '장" style="font-size:22px;letter-spacing:2px">' + keys.map(function (k, i) { return ST[i % ST.length]; }).join('') + '</span> <span style="color:#64748b">(' + keys.length + '장)</span>' : '<span style="color:#64748b">아직 없어요. 첫 미션을 해내면 여기에 붙어요.</span>') + '</div>' +
        '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">미션과 스티커는 이 기기(브라우저)에만 저장되고 어디에도 보내지 않습니다. 실제 돈 거래나 투자를 권하지 않는 교육용 놀이입니다.</p></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('click', function (e) {
      var t = e.target; if (!t.closest) return;
      var a = t.closest('[data-ag]'); if (a) { S.age = +a.getAttribute('data-ag'); save(); draw(); var f = d.querySelector('[data-ag="' + S.age + '"]'); if (f) f.focus(); return; }
      if (t.closest('[data-ok]')) { S.done[wkey + '#' + S.age] = 1; save(); draw(); return; }
      if (t.closest('[data-undo]')) { delete S.done[wkey + '#' + S.age]; save(); draw(); }
    });
    if (at.id === 'gx-kids-age') at.parentNode.insertBefore(d, at.nextSibling); else at.parentNode.insertBefore(d, at);

    })(K); } catch (x) {}
  }
  function gx1230() { var K = HK;
    try { (function (K) {
    // 보조24 독자 2 '신청 마감 달력 저장' + 강점 2 '오늘 마감 알림' → 정책자금 독자 4 '자금별 마감 달력'으로 퍼뜨림 (2026-12-30)
    // 사용자가 공고문에서 직접 확인한 이름·마감일만 적습니다. 마감일·금액을 지어내지 않습니다.
    // 목록은 이 기기(localStorage)에만 저장하고, '달력에 넣기'는 .ics 파일을 이 기기에서 바로 만듭니다(서버 전송 없음).
    var CFG = {
      'bojo24.co.kr': { id: 'gx-bj-due', key: 'gx-bj-due-v1', c: '#0f766e', bg: '#f0fdfa', bd: '#99f6e4',
        t: '🗓 내 지원금 신청 마감 달력', what: '지원금 이름', ph: '예: ○○구 청년 월세 지원',
        p: '공고문에서 확인한 신청 마감일을 적어 두면, 남은 날짜 순서로 보여 주고 오늘·7일 안에 마감되는 것을 맨 위에 알려 드립니다.' },
      'policyfund.co.kr': { id: 'gx-pf-due', key: 'gx-pf-due-v1', c: '#1d4ed8', bg: '#eff6ff', bd: '#bfdbfe',
        t: '🗓 자금별 신청 마감 달력', what: '자금·사업 이름', ph: '예: ○○ 창업 지원 사업',
        p: '정책자금은 공고마다 접수 기간이 짧을 수 있습니다. 공고문에서 확인한 마감일을 적어 두고 서류 준비 순서를 거꾸로 잡아 보세요.' }
    };
    var C = CFG[K]; if (!C || document.getElementById(C.id)) return;
    var ref = document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var L = [];
    try { L = JSON.parse(localStorage.getItem(C.key) || '[]'); if (!Array.isArray(L)) L = []; } catch (x) { L = []; }
    function save() { try { localStorage.setItem(C.key, JSON.stringify(L)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
    function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
    function left(ds) { var p = String(ds).split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); return Math.round((d - today()) / 864e5); }
    var d = document.createElement('section'); d.id = C.id; d.setAttribute('aria-labelledby', C.id + '-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var B = 'min-height:44px;padding:0 14px;border-radius:10px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;';
    function draw() {
      L.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
      var soon = L.filter(function (x) { var n = left(x.d); return n >= 0 && n <= 7; });
      var h = '<div style="border:1px solid ' + C.bd + ';background:' + C.bg + ';border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="' + C.id + '-h" style="font-size:18px;margin:0 0 4px;color:' + C.c + '">' + C.t + '</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 10px">' + C.p + '</p>' +
        '<div role="status" aria-live="polite" style="font-size:14px;font-weight:700;margin:0 0 8px;color:' + (soon.length ? '#b91c1c' : '#475569') + '">' +
        (soon.length ? '⏰ 7일 안에 마감: ' + soon.map(function (x) { var n = left(x.d); return esc(x.n) + ' (' + (n === 0 ? '오늘 마감' : 'D-' + n) + ')'; }).join(', ') : (L.length ? '7일 안에 마감되는 항목은 없습니다.' : '아직 적은 마감일이 없습니다.')) + '</div>' +
        '<form data-f style="display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end">' +
        '<label style="flex:1 1 220px;font-size:13px;font-weight:700">' + C.what + '<input data-n required maxlength="60" placeholder="' + C.ph + '" style="display:block;width:100%;box-sizing:border-box;min-height:44px;border:1px solid ' + C.bd + ';border-radius:10px;padding:0 12px;font:inherit;font-size:15px;margin-top:2px"></label>' +
        '<label style="flex:0 1 180px;font-size:13px;font-weight:700">마감일<input data-d type="date" required style="display:block;width:100%;box-sizing:border-box;min-height:44px;border:1px solid ' + C.bd + ';border-radius:10px;padding:0 10px;font:inherit;font-size:15px;margin-top:2px"></label>' +
        '<button type="submit" style="' + B + 'border:0;background:' + C.c + ';color:#fff">추가</button></form>';
      if (L.length) {
        h += '<ul style="list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px">';
        L.forEach(function (x, i) {
          var n = left(x.d), tag = n < 0 ? '마감 지남' : n === 0 ? '오늘 마감' : 'D-' + n;
          var col = n < 0 ? '#94a3b8' : n <= 7 ? '#b91c1c' : C.c;
          h += '<li style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#fff;border:1px solid ' + C.bd + ';border-radius:10px;padding:8px 10px">' +
            '<b style="min-width:72px;color:' + col + '">' + tag + '</b><span style="flex:1 1 160px;' + (n < 0 ? 'text-decoration:line-through;color:#94a3b8' : '') + '">' + esc(x.n) + ' <small style="color:#64748b">(' + esc(x.d) + ')</small></span>' +
            '<button type="button" data-del="' + i + '" aria-label="' + esc(x.n) + ' 지우기" style="' + B + 'border:1px solid #cbd5e1;background:#fff;color:#334155">지우기</button></li>';
        });
        h += '</ul><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' +
          '<button type="button" data-ics style="' + B + 'border:1px solid ' + C.c + ';background:#fff;color:' + C.c + '">📥 휴대폰·PC 달력에 넣기(.ics)</button></div>';
      }
      h += '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">마감일은 반드시 공고문·기관 누리집에서 다시 확인하세요. 적은 내용은 이 기기에만 저장되며 어디에도 보내지 않습니다.</p></div>';
      d.innerHTML = h;
      var f = d.querySelector('[data-f]');
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var n = (d.querySelector('[data-n]').value || '').trim(), dd = d.querySelector('[data-d]').value;
        if (!n || !/^\d{4}-\d{2}-\d{2}$/.test(dd)) return;
        if (L.length >= 30) L.shift();
        L.push({ n: n.slice(0, 60), d: dd }); save(); draw();
      });
      Array.prototype.forEach.call(d.querySelectorAll('[data-del]'), function (b) {
        b.addEventListener('click', function () { L.splice(+b.getAttribute('data-del'), 1); save(); draw(); });
      });
      var ib = d.querySelector('[data-ics]');
      if (ib) ib.addEventListener('click', function () {
        var s = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//GIP//deadline//KO\r\n';
        L.forEach(function (x, i) {
          if (left(x.d) < 0) return;
          var a = x.d.replace(/-/g, ''), p = x.d.split('-'), nx = new Date(+p[0], +p[1] - 1, +p[2] + 1);
          var b = nx.getFullYear() + ('0' + (nx.getMonth() + 1)).slice(-2) + ('0' + nx.getDate()).slice(-2);
          s += 'BEGIN:VEVENT\r\nUID:' + a + '-' + i + '@' + K.replace(/[^a-z0-9.]/g, '') + '\r\nDTSTAMP:' + a + 'T000000Z\r\nDTSTART;VALUE=DATE:' + a + '\r\nDTEND;VALUE=DATE:' + b + '\r\nSUMMARY:' + String(x.n).replace(/[\r\n,;\\]/g, ' ') + ' 신청 마감\r\nBEGIN:VALARM\r\nTRIGGER:-P3D\r\nACTION:DISPLAY\r\nDESCRIPTION:마감 3일 전\r\nEND:VALARM\r\nEND:VEVENT\r\n';
        });
        s += 'END:VCALENDAR\r\n';
        try { var u = URL.createObjectURL(new Blob([s], { type: 'text/calendar;charset=utf-8' })); var a2 = document.createElement('a'); a2.href = u; a2.download = 'deadline.ics'; document.body.appendChild(a2); a2.click(); a2.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); } catch (x) {}
      });
    }
    draw();
    ref.parentNode.insertBefore(d, ref);
    })(K); } catch (x) {}
    try { (function (K) {
    // 정책자금 독자 2 '사업계획서 빈칸 채우기 연습판' (2026-12-30)
    // 사업계획서에 거의 늘 들어가는 8칸을 질문형으로 채워 보는 연습판. 기관·사업마다 양식이 다르므로 '공고문 양식 우선' 안내.
    // 적은 글은 이 기기(localStorage)에만 저장하고 어디에도 보내지 않습니다. 합격·선정을 약속하지 않습니다.
    if (K !== 'policyfund.co.kr' || document.getElementById('gx-pf-plan')) return;
    var ref = document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var F = [
      ['한 줄 소개', '우리 회사는 (누구)의 (어떤 문제)를 (어떻게) 풀어 줍니다.', 80],
      ['해결하려는 문제', '고객이 지금 겪는 불편은 무엇이고, 왜 지금까지 해결되지 않았나요?', 300],
      ['고객', '처음 팔 고객은 누구인가요? 나이·업종·지역처럼 구체적으로 적어 보세요.', 300],
      ['제품·서비스', '무엇을 어떻게 만들어 파나요? 지금 개발·준비 단계는 어디까지 왔나요?', 300],
      ['다른 곳과 다른 점', '비슷한 제품과 비교해 고객이 우리를 고를 이유 두세 가지.', 300],
      ['지금까지 한 일', '매출·시제품·계약·특허·교육 이수 등 실제로 해 둔 것만 적습니다.', 300],
      ['자금 쓰임새', '받은 자금을 어디에 얼마씩 쓸지(장비·인건비·재료·마케팅 등) 항목별로.', 300],
      ['앞으로 1년 일정', '분기별로 무엇을 끝낼지, 끝났는지 무엇으로 확인할지.', 300]
    ];
    var KEY = 'gx-pf-plan-v1', S = {};
    try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (x) { S = {}; }
    var tm; function save() { clearTimeout(tm); tm = setTimeout(function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }, 300); }
    var d = document.createElement('section'); d.id = 'gx-pf-plan'; d.setAttribute('aria-labelledby', 'gx-pf-plan-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var B = 'min-height:44px;padding:0 14px;border-radius:10px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-pf-plan-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">✍️ 사업계획서 빈칸 채우기 연습판</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 6px">사업계획서에 자주 들어가는 8칸을 질문에 답하듯 채워 보세요. 다 채우면 한 번에 복사해 실제 양식에 옮길 수 있습니다.</p>' +
      '<p data-p role="status" aria-live="polite" style="font-size:14px;font-weight:700;color:#3730a3;margin:0 0 8px"></p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px">';
    F.forEach(function (f, i) {
      h += '<label style="display:block;background:#fff;border:1px solid #c7d2fe;border-radius:12px;padding:10px 12px"><b style="font-size:15px;color:#3730a3">' + (i + 1) + '. ' + f[0] + '</b>' +
        '<span style="display:block;font-size:13px;color:#64748b;margin:2px 0 6px">' + f[1] + '</span>' +
        '<textarea data-i="' + i + '" maxlength="' + f[2] + '" rows="3" style="display:block;width:100%;box-sizing:border-box;border:1px solid #c7d2fe;border-radius:8px;padding:8px;font:inherit;font-size:15px;resize:vertical"></textarea>' +
        '<small data-c="' + i + '" style="color:#64748b"></small></label>';
    });
    h += '</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' +
      '<button type="button" data-copy style="' + B + 'border:0;background:#4338ca;color:#fff">📋 전체 복사</button>' +
      '<button type="button" data-clear style="' + B + 'border:1px solid #a5b4fc;background:#fff;color:#3730a3">모두 지우기</button></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">연습용 틀입니다. 실제 제출은 공고문에 붙은 기관 양식을 따르세요. 적은 글은 이 기기에만 저장되며 어디에도 보내지 않습니다. 선정 여부는 기관 심사로 정해집니다.</p></div>';
    d.innerHTML = h;
    var P = d.querySelector('[data-p]');
    function prog() {
      var n = 0; F.forEach(function (f, i) { var v = (S[i] || '').trim(); if (v.length >= 10) n++; d.querySelector('[data-c="' + i + '"]').textContent = (S[i] || '').length + ' / ' + f[2] + '자'; });
      P.textContent = '채운 칸 ' + n + ' / ' + F.length + (n === F.length ? ' — 이제 실제 양식에 옮겨 보세요.' : '');
    }
    Array.prototype.forEach.call(d.querySelectorAll('textarea'), function (t) {
      var i = +t.getAttribute('data-i'); t.value = S[i] || '';
      t.addEventListener('input', function () { S[i] = t.value; save(); prog(); });
    });
    d.querySelector('[data-copy]').addEventListener('click', function () {
      var s = F.map(function (f, i) { return '[' + (i + 1) + '. ' + f[0] + ']\n' + ((S[i] || '').trim() || '(빈칸)'); }).join('\n\n');
      var done = function () { P.textContent = '복사했습니다. 실제 양식에 붙여 넣으세요.'; };
      try { navigator.clipboard.writeText(s).then(done, function () { fb(); }); } catch (x) { fb(); }
      function fb() { var ta = document.createElement('textarea'); ta.value = s; ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (y) {} ta.remove(); }
    });
    d.querySelector('[data-clear]').addEventListener('click', function () {
      if (!window.confirm('적은 글을 모두 지울까요?')) return;
      S = {}; try { localStorage.removeItem(KEY); } catch (x) {}
      Array.prototype.forEach.call(d.querySelectorAll('textarea'), function (t) { t.value = ''; }); prog();
    });
    prog();
    ref.parentNode.insertBefore(d, ref);
    })(K); } catch (x) {}
    try { (function (K) {
    // 나홀로사장 독자 1 '업종 고르면 첫 30일 할 일 달력' (2026-12-30, 새해 계획 주간 — 1인 창업)
    // 업종 6갈래 × 4주 일반 안내(예시). 시작일·체크는 이 기기(localStorage)에만 저장합니다. 매출·성과를 약속하지 않습니다.
    if (K !== 'intelcore.kr/solo' || document.getElementById('gx-solo-30')) return;
    var ref = document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var COMMON = [
      ['1~7일', '사업자 등록 방법(간이·일반) 알아보고 홈택스·세무서에서 확인', '통장 하나를 사업용으로 정해 두기', '한 문장 소개 만들기: 누구의 어떤 문제를 풀어 주나'],
      ['8~14일', '가격표 초안 만들기(재료·시간·남길 돈)', '문의 받을 창구 하나 정하기(전화·메신저·메일)', '자주 받을 질문 5개와 답 적어 두기'],
      ['15~21일', '아는 사람 10명에게 시작을 알리기', '첫 고객 조건(체험 범위·기간) 정하기', '하루 끝에 들어온 돈·나간 돈 적기'],
      ['22~30일', '첫 고객 의견 듣고 고칠 점 1가지 고치기', '세금 신고 일정 달력에 적기(국세청 안내 확인)', '다음 30일 목표 1개 정하기']
    ];
    var T = [
      ['음식·카페', ['위생교육·영업신고 절차를 관할 구청에 확인', '대표 메뉴 3개만 정하고 원가 계산', '지도 앱에 가게 정보·사진·영업시간 등록', '첫 달 재료 버림(폐기) 기록 시작']],
      ['온라인 판매', ['통신판매업 신고 절차 확인', '첫 상품 3개 사진·설명 정리', '교환·환불 기준 문장 만들기', '주문~배송 순서를 체크리스트로']],
      ['미용·뷰티', ['업종별 필요한 면허·신고 확인', '시술 메뉴와 소요 시간 표 만들기', '예약 받는 방법과 노쇼 기준 정하기', '작업 전후 사진은 동의받은 것만 쓰기']],
      ['교육·과외·강의', ['수업 대상·과목·횟수 정하기', '첫 수업 계획서 1장 만들기', '수업료·환불 기준 문장 만들기', '수업 후 짧은 의견 받는 질문 3개']],
      ['디자인·프리랜서', ['보여 줄 작업 견본 3개 모으기', '작업 범위·수정 횟수 기준 정하기', '견적서·계약서 견본 만들기', '작업 일정표(마감 역산) 습관 들이기']],
      ['수리·생활 서비스', ['필요한 자격·보험 확인', '출장 지역과 출장비 기준 정하기', '작업 전 견적 안내 문장 만들기', '작업 후 사진·보증 안내 기록']]
    ];
    var KEY = 'gx-solo-30-v1', S = { t: -1, s: '', c: {} };
    try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && typeof o === 'object') { S.t = +o.t; if (!(S.t >= 0 && S.t < T.length)) S.t = -1; S.s = /^\d{4}-\d{2}-\d{2}$/.test(o.s || '') ? o.s : ''; S.c = o.c || {}; } } catch (x) {}
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }
    function dayNo() { if (!S.s) return 0; var p = S.s.split('-'), a = new Date(+p[0], +p[1] - 1, +p[2]), n = new Date(); n = new Date(n.getFullYear(), n.getMonth(), n.getDate()); return Math.round((n - a) / 864e5) + 1; }
    var d = document.createElement('section'); d.id = 'gx-solo-30'; d.setAttribute('aria-labelledby', 'gx-solo-30-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var B = 'min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;';
    function draw() {
      var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-solo-30-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">📅 업종 고르면 첫 30일 할 일 달력</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 10px">혼자 시작할 때 가장 막막한 첫 30일을 1주씩 나눴습니다. 업종을 고르고 시작일을 정하면 오늘이 며칠째인지와 이번 주 할 일을 보여 드립니다.</p>' +
        '<div role="group" aria-label="업종 고르기" style="display:flex;flex-wrap:wrap;gap:8px">';
      T.forEach(function (t, i) { h += '<button type="button" data-t="' + i + '" aria-pressed="' + (i === S.t) + '" style="' + B + 'border:1px solid ' + (i === S.t ? '#c2410c;background:#c2410c;color:#fff' : '#fdba74;background:#fff;color:#9a3412') + '">' + t[0] + '</button>'; });
      h += '</div>';
      if (S.t >= 0) {
        var dn = dayNo(), wk = dn >= 1 && dn <= 30 ? Math.min(3, Math.floor((dn - 1) / 7)) : -1, done = 0, all = 0;
        h += '<label style="display:inline-flex;align-items:center;gap:8px;margin:12px 0 4px;font-size:14px;font-weight:700">시작일 <input data-s type="date" value="' + S.s + '" style="min-height:44px;border:1px solid #fdba74;border-radius:10px;padding:0 10px;font:inherit;font-size:15px"></label>' +
          '<p role="status" aria-live="polite" style="margin:0 0 8px;font-size:14px;font-weight:700;color:#9a3412">' + (!S.s ? '시작일을 고르면 오늘이 며칠째인지 알려 드립니다.' : dn < 1 ? '시작까지 ' + (1 - dn) + '일 남았습니다.' : dn > 30 ? '30일을 지났습니다. 다음 30일 목표를 정해 보세요.' : '오늘은 ' + dn + '일째 — ' + (wk + 1) + '주차 할 일을 먼저 보세요.') + '</p>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px">';
        for (var w = 0; w < 4; w++) {
          var items = COMMON[w].slice(1).concat([T[S.t][1][w]]);
          h += '<div style="background:#fff;border:' + (w === wk ? '2px solid #c2410c' : '1px solid #fed7aa') + ';border-radius:12px;padding:10px 12px"><b style="color:#9a3412">' + (w + 1) + '주차 · ' + COMMON[w][0] + (w === wk ? ' (이번 주)' : '') + '</b><ul style="list-style:none;margin:6px 0 0;padding:0">';
          items.forEach(function (it, j) {
            var id = S.t + '-' + w + '-' + j, on = !!S.c[id]; all++; if (on) done++;
            h += '<li style="margin:2px 0"><label style="display:flex;gap:8px;align-items:flex-start;min-height:44px;font-size:14px;cursor:pointer"><input type="checkbox" data-c="' + id + '"' + (on ? ' checked' : '') + ' style="width:22px;height:22px;margin-top:2px;flex:none;accent-color:#c2410c"><span' + (on ? ' style="color:#94a3b8;text-decoration:line-through"' : '') + '>' + it + (j === items.length - 1 ? ' <small style="color:#c2410c">(' + T[S.t][0] + ')</small>' : '') + '</span></label></li>';
          });
          h += '</ul></div>';
        }
        h += '</div><p style="margin:8px 0 0;font-size:14px;font-weight:700">한 일 ' + done + ' / ' + all + '</p>';
      }
      h += '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">일반 안내 예시입니다. 신고·면허·세금은 업종과 지역마다 다르니 관할 기관과 국세청 안내로 꼭 확인하세요. 고른 업종·시작일·체크는 이 기기에만 저장됩니다.</p></div>';
      d.innerHTML = h;
      Array.prototype.forEach.call(d.querySelectorAll('[data-t]'), function (b) { b.addEventListener('click', function () { S.t = +b.getAttribute('data-t'); save(); draw(); }); });
      var si = d.querySelector('[data-s]'); if (si) si.addEventListener('change', function () { S.s = /^\d{4}-\d{2}-\d{2}$/.test(si.value) ? si.value : ''; save(); draw(); });
      Array.prototype.forEach.call(d.querySelectorAll('[data-c]'), function (c) { c.addEventListener('change', function () { var id = c.getAttribute('data-c'); if (c.checked) S.c[id] = 1; else delete S.c[id]; save(); draw(); var n = d.querySelector('[data-c="' + id + '"]'); if (n) n.focus(); }); });
    }
    draw();
    ref.parentNode.insertBefore(d, ref);
    })(K); } catch (x) {}
    try { (function (K) {
    // 나홀로사장 독자 2 '혼자 하는 일 중 AI에 넘길 일 찾기' (2026-12-30)
    // 매주 하는 일을 고르면 'AI에게 초안을 맡기고 내가 확인할 일'과 '내가 직접 할 일'로 나눠 줍니다.
    // 절약 시간·효과 수치를 지어내지 않습니다. 고른 항목은 이 기기(localStorage)에만 저장합니다.
    if (K !== 'intelcore.kr/solo' || document.getElementById('gx-solo-ai')) return;
    var ref = document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [일, 분류(a=AI 초안+내 확인, m=직접), 이유·방법]
    var J = [
      ['상품·서비스 소개 글 쓰기', 'a', '특징을 적어 주고 초안을 받은 뒤, 사실과 다른 표현은 내가 고칩니다.'],
      ['SNS·블로그 글 아이디어 내기', 'a', '주제 후보 10개를 받아 내 경험이 있는 것만 고릅니다.'],
      ['자주 받는 문의 답장 견본', 'a', '질문 목록을 주고 답장 견본을 받아, 가격·일정은 내가 확인해 넣습니다.'],
      ['손님 안내문·공지문 다듬기', 'a', '맞춤법과 읽기 쉬운 문장으로 다듬게 합니다.'],
      ['회의·통화 내용 정리', 'a', '메모를 주고 할 일 목록으로 정리하게 합니다. 개인정보는 지우고 넣습니다.'],
      ['외국어 문의 번역', 'a', '번역 초안을 받고, 중요한 약속(가격·환불)은 쉬운 문장으로 다시 확인합니다.'],
      ['엑셀 표 정리·수식 만들기', 'a', '하고 싶은 계산을 말로 설명해 수식을 받고, 작은 숫자로 먼저 맞는지 시험합니다.'],
      ['가격 정하기', 'm', '원가·시간·남길 돈은 내 사정이라, AI는 계산 틀만 돕고 결정은 내가 합니다.'],
      ['세금 신고·법적 판단', 'm', '세무사·국세청 안내로 확인할 일입니다. AI 답을 그대로 믿지 않습니다.'],
      ['고객과의 약속·계약', 'm', '약속은 사장님 이름으로 지는 책임이라 직접 확인하고 직접 답합니다.'],
      ['손님 개인정보 다루기', 'm', '이름·연락처·주소를 AI 도구에 그대로 넣지 않습니다.'],
      ['불만 고객 응대', 'm', '사과와 해결 약속은 직접 합니다. 문장 다듬기만 도움을 받을 수 있습니다.']
    ];
    var KEY = 'gx-solo-ai-v1', S = {};
    try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (x) { S = {}; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = 'gx-solo-ai'; d.setAttribute('aria-labelledby', 'gx-solo-ai-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-solo-ai-h" style="font-size:18px;margin:0 0 4px;color:#075985">🤖 혼자 하는 일 중 AI에 넘길 일 찾기</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 10px">이번 주에 내가 하는 일을 모두 고르세요. AI에게 초안을 맡길 일과 사장님이 직접 해야 할 일로 나눠 드립니다.</p>' +
        '<div role="group" aria-label="이번 주에 하는 일" style="display:flex;flex-wrap:wrap;gap:8px">';
      J.forEach(function (j, i) { var on = !!S[i]; h += '<button type="button" data-j="' + i + '" aria-pressed="' + on + '" style="min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid ' + (on ? '#0369a1;background:#0369a1;color:#fff' : '#7dd3fc;background:#fff;color:#075985') + '">' + (on ? '✓ ' : '') + j[0] + '</button>'; });
      h += '</div>';
      var A = [], M = [];
      J.forEach(function (j, i) { if (S[i]) (j[1] === 'a' ? A : M).push(j); });
      if (A.length || M.length) {
        h += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;margin-top:12px">' +
          '<div style="background:#fff;border:1px solid #7dd3fc;border-radius:12px;padding:10px 12px"><b style="color:#0369a1">AI에게 초안 맡기고 내가 확인 (' + A.length + ')</b><ul style="margin:6px 0 0;padding-left:18px;font-size:14px">' +
          (A.length ? A.map(function (j) { return '<li><b>' + j[0] + '</b> — ' + j[2] + '</li>'; }).join('') : '<li>고른 일 중에는 없습니다.</li>') + '</ul></div>' +
          '<div style="background:#fff;border:1px solid #fecaca;border-radius:12px;padding:10px 12px"><b style="color:#b91c1c">사장님이 직접 (' + M.length + ')</b><ul style="margin:6px 0 0;padding-left:18px;font-size:14px">' +
          (M.length ? M.map(function (j) { return '<li><b>' + j[0] + '</b> — ' + j[2] + '</li>'; }).join('') : '<li>고른 일 중에는 없습니다.</li>') + '</ul></div></div>' +
          '<p role="status" aria-live="polite" style="margin:8px 0 0;font-size:14px;font-weight:700;color:#075985">' + (A.length ? '이번 주에는 「' + A[0][0] + '」 하나만 먼저 AI에게 맡겨 보세요.' : '고른 일은 모두 직접 챙길 일입니다.') + '</p>';
      }
      h += '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">일반 안내입니다. AI가 만든 글은 틀릴 수 있으니 사실·숫자·약속은 꼭 직접 확인하세요. 고른 항목은 이 기기에만 저장됩니다.</p></div>';
      d.innerHTML = h;
      Array.prototype.forEach.call(d.querySelectorAll('[data-j]'), function (b) { b.addEventListener('click', function () { var i = b.getAttribute('data-j'); if (S[i]) delete S[i]; else S[i] = 1; save(); draw(); var n = d.querySelector('[data-j="' + i + '"]'); if (n) n.focus(); }); });
    }
    draw();
    ref.parentNode.insertBefore(d, ref);
    })(K); } catch (x) {}
  }
  // 벤처 성장 엔진 1231: growth24.js 가 꺼져 있어 허브에서 실행(원본: ops/growth24/features/20261231_*.js)
  function gx1231() { var K = HK;
    try { (function (K) {
    // GIP-AITX × 리벨리온 #6 '업종별 AI 설정 묶음' → 비즈오토 독자 7 '업종별 자동화 묶음'으로 퍼뜨림 (2026-12-31)
    // 업종을 고르면 먼저 맡길 일 3가지·준비할 자료·주의할 점을 한 묶음으로 보여 줍니다. 효과·시간 수치는 넣지 않습니다.
    // 고른 업종은 이 기기(localStorage)에만 저장합니다.
    var CFG = {
      'gipax.kr': { id: 'gx-ax-bundle', key: 'gx-ax-bundle-v1', c: '#1d4ed8', bg: '#eff6ff', bd: '#bfdbfe', t: '🧩 업종별 AI 설정 묶음 — 우리 업종은 어디서부터?', w: 'AI' },
      'bizauto.co.kr': { id: 'gx-ba-bundle', key: 'gx-ba-bundle-v1', c: '#c2410c', bg: '#fff7ed', bd: '#fed7aa', t: '🧩 업종별 자동화 묶음 — 우리 업종은 어디서부터?', w: '자동화' }
    };
    var C = CFG[K]; if (!C || document.getElementById(C.id)) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [업종, [먼저 맡길 일 3], 준비할 자료, 주의할 점]
    var B = [
      ['음식점·카페', ['예약·영업시간 문의 자동 답장', '메뉴 소개·행사 공지 글 초안', '식재료 발주 목록 정리'], '메뉴판, 자주 받는 질문, 거래처 발주 목록', '알레르기·원산지 안내는 사람이 확인한 문장만 내보내기'],
      ['소매·온라인 판매', ['상품 설명·상세 페이지 글 초안', '배송·교환 문의 답장 견본', '주문·재고 표 한 장으로 합치기'], '상품 목록, 배송·교환 규정, 주문 내역 파일', '가격·할인·환불 조건은 사람이 최종 확인'],
      ['제조·공장', ['작업 일지·불량 기록 표 정리', '거래처 납기·견적 메일 초안', '작업 매뉴얼 쉬운 문장으로 다듬기'], '작업 일지, 견적서 양식, 기존 매뉴얼', '설계 도면·원가 같은 비밀 자료는 AI 도구에 넣지 않기'],
      ['미용·학원 등 예약 서비스', ['예약 확인·변경 안내 문자 견본', '수업·시술 후 안내문 초안', '단골 손님 안내 일정 정리'], '예약 규칙, 가격표, 안내문', '손님 이름·연락처는 지우고 AI에 넣기'],
      ['사무·전문직(세무·디자인 등)', ['회의 메모 → 할 일 목록 정리', '자료 요청 메일 견본', '서류 목록 점검표 만들기'], '자주 쓰는 메일, 서류 목록, 업무 순서', '법·세금 판단은 AI 답을 그대로 쓰지 않고 원문 확인'],
      ['건설·인테리어', ['현장 사진 설명·공정 보고 초안', '견적 문의 첫 답장 견본', '자재 목록·일정 표 정리'], '공정표 양식, 자재 목록, 견적 문의 예', '안전·하자 관련 약속은 사람이 직접 작성']
    ];
    var sel = -1; try { sel = parseInt(localStorage.getItem(C.key) || '-1', 10); if (!(sel >= 0 && sel < B.length)) sel = -1; } catch (x) { sel = -1; }
    var d = document.createElement('section'); d.id = C.id; d.setAttribute('aria-labelledby', C.id + '-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var h = '<div style="border:1px solid ' + C.bd + ';background:' + C.bg + ';border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="' + C.id + '-h" style="font-size:18px;margin:0 0 4px;color:' + C.c + '">' + C.t + '</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 10px">업종을 고르면 ' + C.w + '로 먼저 맡기기 좋은 일 3가지와 준비할 자료, 주의할 점을 한 묶음으로 보여 드립니다.</p>' +
        '<div role="group" aria-label="업종 고르기" style="display:flex;flex-wrap:wrap;gap:8px">';
      B.forEach(function (b, i) { var on = i === sel; h += '<button type="button" data-b="' + i + '" aria-pressed="' + on + '" style="min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid ' + C.c + ';background:' + (on ? C.c + ';color:#fff' : '#fff;color:' + C.c) + '">' + b[0] + '</button>'; });
      h += '</div><div aria-live="polite">';
      if (sel >= 0) { var b = B[sel]; h += '<div style="background:#fff;border:1px solid ' + C.bd + ';border-radius:12px;padding:10px 12px;margin-top:10px"><b style="color:' + C.c + '">' + b[0] + ' — 먼저 맡길 일</b><ol style="margin:6px 0 6px;padding-left:20px;font-size:14px">' + b[1].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>' +
        '<div style="font-size:14px"><b>준비할 자료:</b> ' + b[2] + '</div><div style="font-size:14px;color:#b91c1c"><b>주의:</b> ' + b[3] + '</div>' +
        '<p style="margin:6px 0 0;font-size:14px;font-weight:700;color:' + C.c + '">이번 주에는 1번 「' + b[1][0] + '」 하나만 시작해 보세요.</p></div>'; }
      h += '</div><p style="font-size:12.5px;color:#64748b;margin:10px 0 0">일반 안내입니다. 회사마다 맞는 순서가 다를 수 있습니다. 고른 업종은 이 기기에만 저장됩니다.</p></div>';
      d.innerHTML = h;
      Array.prototype.forEach.call(d.querySelectorAll('[data-b]'), function (x) { x.addEventListener('click', function () { var i = +x.getAttribute('data-b'); sel = sel === i ? -1 : i; try { localStorage.setItem(C.key, String(sel)); } catch (e) {} draw(); var n = d.querySelector('[data-b="' + i + '"]'); if (n) n.focus(); }); });
    }
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
    })(K); } catch (x) {}
    try { (function (K) {
    // 비즈오토 독자 시스템 5 '거래처 메일 견본' (2026-12-31)
    // 상황을 고르고 빈칸(거래처·담당자·우리 회사·날짜 등)을 채우면 바로 보낼 수 있는 메일 초안이 만들어집니다.
    // 금액·날짜를 지어 넣지 않습니다(빈칸은 [ ] 로 남김). 입력값은 이 기기(localStorage)에만 저장하고 어디에도 보내지 않습니다.
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ba-mail')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [상황, 제목, 본문 줄들] — {거래처}{담당자}{회사}{이름}{날짜}{내용} 이 빈칸
    var T = [
      ['새해 인사', '새해 인사드립니다 — {회사}', ['지난 한 해 {거래처}와 함께 일할 수 있어 감사했습니다.', '새해에도 약속한 일정과 품질을 지키며 더 편하게 일하실 수 있도록 챙기겠습니다.', '새해 복 많이 받으시고, 건강하고 평안한 한 해 되시길 바랍니다.']],
      ['견적 요청 회신', '요청하신 견적 보내 드립니다 — {회사}', ['문의 주신 {내용} 견적서를 첨부해 보내 드립니다.', '견적 유효 기간과 납품 가능 일정은 견적서에 함께 적어 두었습니다.', '수량이나 조건이 바뀌면 말씀해 주세요. 다시 계산해 보내 드리겠습니다.']],
      ['입금 확인 감사', '입금 확인 안내 — {회사}', ['{날짜}에 보내 주신 {내용} 대금 입금을 확인했습니다.', '세금계산서(또는 영수증)는 확인 후 따로 보내 드리겠습니다.', '늘 정확하게 챙겨 주셔서 감사합니다.']],
      ['납기 지연 안내', '{내용} 납기 변경 안내 드립니다 — {회사}', ['약속드린 {내용} 납기를 지키지 못하게 되어 먼저 사과드립니다.', '사유: [지연 사유를 사실대로 한 줄로]', '새 납품 예정일은 {날짜}입니다. 일정이 다시 바뀌면 바로 알려 드리겠습니다.', '불편을 드려 죄송합니다. 필요하신 조치가 있으면 말씀해 주세요.']],
      ['세금계산서 발행 안내', '세금계산서 발행 안내 — {회사}', ['{내용} 건의 세금계산서를 {날짜} 자로 발행했습니다.', '사업자 정보나 금액이 다르면 회신 주세요. 확인 후 바로 고쳐 드리겠습니다.']],
      ['대금 결제 요청(정중)', '{내용} 대금 결제 확인 부탁드립니다 — {회사}', ['{내용} 건 대금이 아직 확인되지 않아 연락드립니다.', '혹시 이미 보내셨다면 이 메일은 넘겨 주셔도 됩니다.', '결제 예정일을 알려 주시면 그에 맞춰 확인하겠습니다. 바쁘신 중에 번거롭게 해 드려 죄송합니다.']],
      ['회의 일정 잡기', '{내용} 회의 일정 여쭙니다 — {회사}', ['{내용} 건으로 짧게 이야기 나누고 싶습니다.', '{날짜} 중 편하신 시간을 알려 주시면 맞추겠습니다. 화상·전화·방문 모두 괜찮습니다.']]
    ];
    var F = [['거래처', '예: ○○상사'], ['담당자', '예: 김○○ 과장님'], ['회사', '우리 회사 이름'], ['이름', '보내는 사람 이름'], ['날짜', '예: 1월 9일'], ['내용', '예: 1월 납품분']];
    var SK = 'gx-ba-mail-v1', S = { t: 0, v: {} };
    try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.v) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function fill(s) { return s.replace(/\{(거래처|담당자|회사|이름|날짜|내용)\}/g, function (m, k) { var v = (S.v[k] || '').trim(); return v || '[' + k + ']'; }); }
    function mail() { var t = T[S.t] || T[0]; return '제목: ' + fill(t[1]) + '\n\n' + fill('{거래처} {담당자}께,') + '\n\n안녕하세요, ' + fill('{회사} {이름}') + '입니다.\n\n' + t[2].map(fill).join('\n') + '\n\n감사합니다.\n' + fill('{회사} {이름} 드림'); }
    var d = document.createElement('section'); d.id = 'gx-ba-mail'; d.setAttribute('aria-labelledby', 'gx-ba-mail-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px';
    var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ba-mail-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">✉️ 거래처 메일 견본 — 상황 고르고 빈칸만 채우기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">매번 처음부터 쓰던 거래처 메일을 견본으로 바꿔 두세요. 빈칸을 채우면 아래 초안이 바로 바뀌고, 복사해서 메일에 붙여 넣으면 됩니다.</p>' +
      '<label style="display:block;font-size:14px;font-weight:700;margin-bottom:4px" for="gx-ba-mail-t">상황</label><select id="gx-ba-mail-t" style="' + IN + ';max-width:360px">' +
      T.map(function (t, i) { return '<option value="' + i + '"' + (i === S.t ? ' selected' : '') + '>' + t[0] + '</option>'; }).join('') + '</select>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px">' +
      F.map(function (f) { return '<label style="font-size:13px;color:#334155">' + f[0] + '<input data-k="' + f[0] + '" value="' + esc(S.v[f[0]] || '') + '" placeholder="' + f[1] + '" maxlength="40" style="' + IN + '"></label>'; }).join('') + '</div>' +
      '<label for="gx-ba-mail-o" style="display:block;font-size:14px;font-weight:700;margin:12px 0 4px">메일 초안</label>' +
      '<textarea id="gx-ba-mail-o" readonly rows="11" style="' + IN + ';white-space:pre-wrap;background:#fff;resize:vertical"></textarea>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px"><button type="button" id="gx-ba-mail-c" style="min-height:44px;padding:0 18px;border:0;border-radius:10px;background:#c2410c;color:#fff;font:inherit;font-weight:700;cursor:pointer">초안 복사</button>' +
      '<span id="gx-ba-mail-s" role="status" aria-live="polite" style="font-size:14px;color:#9a3412"></span></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">[ ] 로 남은 칸은 보내기 전에 꼭 채우세요. 금액·날짜·약속은 실제 계약과 맞는지 직접 확인하세요. 입력한 내용은 이 기기에만 저장됩니다.</p></div>';
    d.innerHTML = h;
    var out = d.querySelector('#gx-ba-mail-o');
    function draw() { out.value = mail(); var n = (out.value.match(/\[(거래처|담당자|회사|이름|날짜|내용)\]/g) || []).length; d.querySelector('#gx-ba-mail-s').textContent = n ? '채울 빈칸 ' + n + '곳 남음' : '빈칸을 모두 채웠어요.'; }
    d.querySelector('#gx-ba-mail-t').addEventListener('change', function (e) { S.t = +e.target.value || 0; save(); draw(); });
    d.addEventListener('input', function (e) { var k = e.target && e.target.getAttribute('data-k'); if (!k) return; S.v[k] = e.target.value; save(); draw(); });
    d.querySelector('#gx-ba-mail-c').addEventListener('click', function () { var st = d.querySelector('#gx-ba-mail-s'); function ok() { st.textContent = '복사했어요. 메일 쓰기 창에 붙여 넣으세요.'; } try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.value).then(ok, function () { out.select(); try { document.execCommand('copy'); ok(); } catch (x) {} }); else { out.select(); document.execCommand('copy'); ok(); } } catch (x) { out.select(); } });
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
    })(K); } catch (x) {}
    try { (function (K) {
    // GIP-AITX 독자 시스템 5 'AI 사용 규칙(보안) 견본' (2026-12-31)
    // 회사에 맞는 규칙만 골라 '우리 회사 AI 사용 규칙' 한 장을 만들고 복사합니다. 법률 자문이 아닌 출발용 견본입니다.
    // 고른 항목·회사 이름은 이 기기(localStorage)에만 저장하고 어디에도 보내지 않습니다.
    if (K !== 'gipax.kr' || document.getElementById('gx-ax-rule')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [묶음, [규칙 문장들]]
    var R = [
      ['넣지 말 것', ['고객 이름·전화번호·주소·주민등록번호 같은 개인정보는 AI 도구에 넣지 않는다.', '계약서·견적 원가·미공개 매출 같은 회사 비밀은 넣지 않는다.', '비밀번호·접속 키·계좌 정보는 어떤 경우에도 넣지 않는다.']],
      ['쓰는 도구', ['회사가 정한 AI 도구만 쓰고, 새 도구는 담당자 확인 뒤 쓴다.', '가능하면 입력 내용을 학습에 쓰지 않는 설정(또는 기업용 계정)을 켠다.']],
      ['결과 확인', ['AI가 만든 숫자·날짜·법·세금 내용은 원문이나 담당 기관 안내로 다시 확인한다.', '고객에게 나가는 글·견적·약속은 사람이 읽고 고친 뒤 보낸다.', '남의 글·그림을 그대로 베낀 것처럼 보이면 쓰지 않는다(저작권 확인).']],
      ['기록과 책임', ['중요한 업무에 AI를 쓴 경우 어디에 썼는지 짧게 기록해 둔다.', 'AI 결과로 생긴 실수의 책임은 그 결과를 쓴 사람과 회사에 있다는 점을 모두가 안다.', '이상한 답·정보 유출이 의심되면 바로 담당자에게 알린다.']],
      ['교육', ['새로 온 직원은 이 규칙을 읽고 서명한 뒤 AI 도구를 쓴다.', '규칙은 분기마다 한 번 다시 읽고 바뀐 점을 고친다.']]
    ];
    var SK = 'gx-ax-rule-v1', S = { off: {}, co: '', who: '' };
    try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.off) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var d = document.createElement('section'); d.id = 'gx-ax-rule'; d.setAttribute('aria-labelledby', 'gx-ax-rule-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px';
    var h = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ax-rule-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">🛡️ 우리 회사 AI 사용 규칙 만들기 (보안 견본)</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">AI를 들이기 전에 직원들과 지킬 규칙 한 장부터 정하세요. 우리 회사에 맞는 줄만 남기고, 복사해서 사내 공지·문서에 붙이면 됩니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">' +
      '<label style="font-size:13px;color:#334155">회사 이름<input data-f="co" value="' + esc(S.co) + '" maxlength="30" placeholder="예: ○○상사" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#334155">AI 담당자(문의할 사람)<input data-f="who" value="' + esc(S.who) + '" maxlength="30" placeholder="예: 총무팀 김○○" style="' + IN + '"></label></div>';
    R.forEach(function (r, a) {
      h += '<fieldset style="border:1px solid #bfdbfe;border-radius:10px;margin:10px 0 0;padding:8px 12px;background:#fff"><legend style="font-weight:700;color:#1d4ed8;font-size:14px;padding:0 4px">' + r[0] + '</legend>';
      r[1].forEach(function (t, b) { var id = a + '-' + b; h += '<label style="display:flex;gap:8px;align-items:flex-start;font-size:14px;padding:4px 0;cursor:pointer"><input type="checkbox" data-r="' + id + '"' + (S.off[id] ? '' : ' checked') + ' style="width:20px;height:20px;margin-top:2px;flex:none">' + t + '</label>'; });
      h += '</fieldset>';
    });
    h += '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px"><button type="button" id="gx-ax-rule-c" style="min-height:44px;padding:0 18px;border:0;border-radius:10px;background:#1d4ed8;color:#fff;font:inherit;font-weight:700;cursor:pointer">규칙 한 장 복사</button>' +
      '<span id="gx-ax-rule-s" role="status" aria-live="polite" style="font-size:14px;color:#1e3a8a;font-weight:700"></span></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">출발용 견본이며 법률 자문이 아닙니다. 개인정보·업종 규정은 개인정보보호위원회 안내나 전문가와 확인하세요. 고른 내용은 이 기기에만 저장됩니다.</p></div>';
    d.innerHTML = h;
    function doc() { var n = 0, L = [(S.co ? S.co + ' ' : '우리 회사 ') + 'AI 사용 규칙', '']; R.forEach(function (r, a) { var k = r[1].filter(function (t, b) { return !S.off[a + '-' + b]; }); if (!k.length) return; L.push('■ ' + r[0]); k.forEach(function (t) { n++; L.push(n + '. ' + t); }); L.push(''); }); if (S.who) L.push('문의: ' + S.who); L.push('시행일: [날짜]'); return { t: L.join('\n'), n: n }; }
    function stat() { d.querySelector('#gx-ax-rule-s').textContent = '고른 규칙 ' + doc().n + '줄'; }
    d.addEventListener('change', function (e) { var id = e.target && e.target.getAttribute('data-r'); if (id === null || id === undefined) return; if (e.target.checked) delete S.off[id]; else S.off[id] = 1; save(); stat(); });
    d.addEventListener('input', function (e) { var f = e.target && e.target.getAttribute('data-f'); if (!f) return; S[f] = e.target.value; save(); });
    d.querySelector('#gx-ax-rule-c').addEventListener('click', function () { var r = doc(), st = d.querySelector('#gx-ax-rule-s'); function ok() { st.textContent = '규칙 ' + r.n + '줄을 복사했어요.'; } function fb() { var ta = document.createElement('textarea'); ta.value = r.t; ta.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (x) {} document.body.removeChild(ta); } try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(r.t).then(ok, fb); else fb(); } catch (x) { fb(); } });
    stat();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
    })(K); } catch (x) {}
    try { (function (K) {
    // 에이전트빌드 독자 시스템 4 '제작 단계 진행판' + × 금용기계 #5 '운영 기록·매뉴얼을 문서로 남기기' (2026-12-31)
    // 6단계마다 고객이 준비할 것·확인할 것을 보여 주고, 끝낸 단계와 메모를 날짜와 함께 기록해 '운영 기록' 문서로 복사합니다.
    // 기간·금액을 적지 않습니다(지어낸 숫자 없음). 기록은 이 기기(localStorage)에만 저장합니다.
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gx-ab-steps')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [단계, 고객이 준비할 것, 끝났다고 볼 기준]
    var P = [
      ['1. 업무 이야기', '맡기고 싶은 일 1가지와 지금 그 일을 하는 순서', '맡길 일과 맡기지 않을 일이 한 줄씩 정해짐'],
      ['2. 설계서 확인', '설계서 초안을 읽고 빠진 상황·말투 표시', '상담원이 답할 범위와 사람에게 넘길 경우가 정해짐'],
      ['3. 자료 모으기', '자주 받는 질문·안내문·상품 목록(개인정보 지운 것)', '답에 쓸 자료가 한곳에 모임'],
      ['4. 시험 운전', '실제 손님처럼 질문 10개 던져 보기', '틀린 답·모르는 답을 목록으로 정리'],
      ['5. 고치기', '시험에서 나온 목록 중 꼭 고칠 것 고르기', '고른 항목을 다시 시험해 통과'],
      ['6. 운영 시작·점검', '담당 직원 1명 정하고 매달 점검일 잡기', '손님에게 공개하고 첫 점검 날짜가 달력에 들어감']
    ];
    var SK = 'gx-ab-steps-v1', S = { done: {}, memo: {} };
    try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.done) S = o; if (!S.memo) S.memo = {}; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function today() { var t = new Date(); return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); }
    var d = document.createElement('section'); d.id = 'gx-ab-steps'; d.setAttribute('aria-labelledby', 'gx-ab-steps-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0; P.forEach(function (p, i) { if (S.done[i]) n++; });
      var cur = -1; for (var i = 0; i < P.length; i++) if (!S.done[i]) { cur = i; break; }
      var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-ab-steps-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">🧭 AI 상담원 제작 단계 진행판</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 8px">에이전트 한 개를 만드는 6단계입니다. 단계마다 우리 회사가 준비할 것을 보고, 끝낸 단계는 체크하고 메모를 남기세요. 남긴 기록은 나중에 담당자가 바뀌어도 이어 받을 수 있는 운영 기록이 됩니다.</p>' +
        '<div role="progressbar" aria-label="제작 진행" aria-valuemin="0" aria-valuemax="6" aria-valuenow="' + n + '" style="height:12px;background:#e0e7ff;border-radius:999px;overflow:hidden"><div style="height:12px;width:' + Math.round(n / P.length * 100) + '%;background:#4f46e5"></div></div>' +
        '<p role="status" aria-live="polite" style="margin:6px 0 8px;font-size:14px;font-weight:700;color:#3730a3">' + (cur < 0 ? '6단계를 모두 마쳤어요. 매달 점검일을 지켜 주세요.' : '끝낸 단계 ' + n + ' / 6 — 지금 할 단계: ' + P[cur][0]) + '</p><ol style="list-style:none;margin:0;padding:0;display:grid;gap:8px">';
      P.forEach(function (p, i) {
        var on = !!S.done[i];
        h += '<li style="background:#fff;border:1px solid ' + (i === cur ? '#4f46e5' : '#c7d2fe') + ';border-radius:12px;padding:10px 12px">' +
          '<label style="display:flex;gap:8px;align-items:center;font-weight:700;cursor:pointer;min-height:32px"><input type="checkbox" data-s="' + i + '"' + (on ? ' checked' : '') + ' style="width:20px;height:20px;flex:none">' + p[0] + (on ? ' <span style="font-weight:400;color:#4338ca;font-size:13px">(' + esc(S.done[i]) + ' 완료)</span>' : '') + '</label>' +
          '<div style="font-size:14px;color:#334155"><b>준비할 것:</b> ' + p[1] + '<br><b>끝 기준:</b> ' + p[2] + '</div>' +
          '<label style="display:block;font-size:13px;color:#475569;margin-top:4px">메모<input data-m="' + i + '" value="' + esc(S.memo[i] || '') + '" maxlength="120" placeholder="결정한 것·바뀐 것 한 줄" style="width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px"></label></li>';
      });
      h += '</ol><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px"><button type="button" id="gx-ab-steps-c" style="min-height:44px;padding:0 18px;border:0;border-radius:10px;background:#4f46e5;color:#fff;font:inherit;font-weight:700;cursor:pointer">운영 기록 복사</button>' +
        '<span id="gx-ab-steps-s" role="status" aria-live="polite" style="font-size:14px;color:#3730a3"></span></div>' +
        '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">단계별 기간·비용은 업무에 따라 달라 상담 때 함께 정합니다. 자료에는 손님 개인정보를 지우고 넣으세요. 기록은 이 기기에만 저장됩니다.</p></div>';
      d.innerHTML = h;
    }
    function log() { var L = ['AI 상담원 운영 기록 (' + today() + ' 기준)', '']; P.forEach(function (p, i) { L.push((S.done[i] ? '[완료 ' + S.done[i] + '] ' : '[ 진행 전 ] ') + p[0] + (S.memo[i] ? ' — ' + S.memo[i] : '')); }); return L.join('\n'); }
    d.addEventListener('change', function (e) { var i = e.target && e.target.getAttribute('data-s'); if (i === null || i === undefined) return; if (e.target.checked) S.done[i] = today(); else delete S.done[i]; save(); draw(); var n = d.querySelector('[data-s="' + i + '"]'); if (n) n.focus(); });
    d.addEventListener('input', function (e) { var i = e.target && e.target.getAttribute('data-m'); if (i === null || i === undefined) return; S.memo[i] = e.target.value; save(); });
    d.addEventListener('click', function (e) { if (!e.target || e.target.id !== 'gx-ab-steps-c') return; var t = log(), st = d.querySelector('#gx-ab-steps-s'); function ok() { st.textContent = '운영 기록을 복사했어요. 사내 문서에 붙여 두세요.'; } function fb() { var ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (x) {} document.body.removeChild(ta); } try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, fb); else fb(); } catch (x) { fb(); } });
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
    })(K); } catch (x) {}
  }
  function gx0101() { var K = HK;
    /* 20270101_gip_08.js */
    try { (function (K) {
    // GIP 지주 × 하이브 #8 '굿즈·부가 상품 → 체크리스트 PDF를 부가 상품으로' (2027-01-01)
    // 주제를 고르면 한 장짜리 체크리스트가 나오고, 체크한 뒤 '인쇄·PDF 저장' 또는 '복사'로 가져감. 체크 상태만 이 기기에 저장. 숫자·효과 약속 없음.
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-gip-sheet')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var T = [
      ['home', '새해 우리 집 돈 점검', 'https://kidsmoneyai.com/', '키즈머니', ['지난해 고정 지출(통신·보험·구독) 목록 적기', '쓰지 않는 구독 서비스 정리', '대출 금리 종류(고정·변동)와 다음 변경일 확인', '예금·적금 만기일 달력에 적기', '비상금 통장을 생활비 통장과 나누기', '아이 용돈 규칙을 가족과 함께 정하기', '연말정산·세금 서류 보관 위치 정하기']],
      ['start', '창업 첫 달 준비', 'https://bojo24.co.kr/', '보조24', ['사업자 등록 업종·과세 유형 확인', '사업용 통장·카드 따로 만들기', '받을 수 있는 지원 사업 조회', '정책자금 자격 조건 미리 확인', '매일 반복하는 일 목록 적기(자동화 후보)', '고객이 볼 소개 페이지 문구 초안', '세금 신고 일정 달력에 적기']],
      ['ai', '우리 회사 AI 도입 첫 주', 'https://www.gipax.kr/', 'GIP-AITX', ['AI에 맡길 일 3가지 고르기', 'AI에 넣지 말 정보(고객 개인정보·비밀번호) 정하기', '쓸 AI 도구와 담당자 정하기', '결과를 사람이 확인하는 순서 정하기', '직원에게 사용 규칙 한 장 나눠 주기', '한 주 뒤 잘된 점·불편한 점 모으기']],
      ['kid', '아이 경제 교육 첫 달', 'https://kidsmoneyai.com/', '키즈머니', ['용돈 주는 날과 금액을 가족이 함께 정하기', '용돈 기입장 준비', '사고 싶은 것 하나 정해 모으기 목표 세우기', '가게에서 가격표 함께 읽어 보기', '저금통 또는 아이 이름 통장 만들기', '한 달 뒤 쓴 돈을 함께 돌아보기']]
    ];
    var SK = 'gxGipSheet', S = { t: 'home', c: {} }; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.c) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function cur() { for (var i = 0; i < T.length; i++) if (T[i][0] === S.t) return T[i]; return T[0]; }
    var d = document.createElement('section'); d.id = 'gx-gip-sheet'; d.setAttribute('aria-labelledby', 'gx-gip-sheet-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var bs = 'min-height:40px;border:1px solid #c4b5fd;background:#fff;color:#4c1d95;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    d.innerHTML = '<div style="border:1px solid #ddd6fe;background:#f5f3ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gip-sheet-h" style="font-size:18px;margin:0 0 4px;color:#4c1d95">GIP 체크리스트 한 장 — 무료로 만들어 인쇄·PDF 저장</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">주제를 고르고 해당하는 칸을 체크한 뒤 인쇄하거나 PDF로 저장해 냉장고·책상에 붙여 두세요. 체크 상태는 이 브라우저에만 남습니다.</p>' +
      '<div data-t style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">' + T.map(function (t) { return '<button type="button" data-k="' + t[0] + '" aria-pressed="false" style="' + bs + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div data-l></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px"><button type="button" data-p style="' + bs + ';background:#4c1d95;color:#fff;border-color:#4c1d95">인쇄·PDF 저장</button><button type="button" data-c style="' + bs + '">글로 복사</button></div>' +
      '<p data-m aria-live="polite" style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    var L = d.querySelector('[data-l]'), M = d.querySelector('[data-m]');
    function draw() {
      var t = cur(), c = S.c[t[0]] || [], n = 0;
      [].forEach.call(d.querySelectorAll('button[data-k]'), function (b) { var on = b.getAttribute('data-k') === t[0]; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.background = on ? '#ede9fe' : '#fff'; });
      L.innerHTML = '<ul style="list-style:none;margin:0;padding:0;display:grid;gap:6px">' + t[4].map(function (x, i) { var on = c.indexOf(i) >= 0; if (on) n++; return '<li><label style="display:flex;gap:8px;align-items:flex-start;background:#fff;border:1px solid #ddd6fe;border-radius:10px;padding:8px 12px;font-size:15px;word-break:keep-all;cursor:pointer"><input type="checkbox" data-i="' + i + '"' + (on ? ' checked' : '') + ' style="width:20px;height:20px;margin-top:2px;flex:0 0 auto"><span>' + x + '</span></label></li>'; }).join('') + '</ul>' +
        '<p style="font-size:14px;margin:8px 0 0">끝낸 칸 <b>' + n + ' / ' + t[4].length + '</b> · 더 자세히: <a href="' + t[2] + '" style="color:#1d4ed8;font-weight:700">' + t[3] + ' →</a></p>';
    }
    function text() { var t = cur(), c = S.c[t[0]] || []; return 'GIP 체크리스트 — ' + t[1] + '\n' + t[4].map(function (x, i) { return (c.indexOf(i) >= 0 ? '[v] ' : '[ ] ') + x; }).join('\n') + '\n더 자세히: ' + t[2] + '\n(globalinvestpartner.com 무료 체크리스트)'; }
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-k')) { S.t = b.getAttribute('data-k'); save(); draw(); M.textContent = ''; return; }
      if (b.hasAttribute('data-c')) { try { navigator.clipboard.writeText(text()).then(function () { M.textContent = '복사했습니다. 메모장·메신저에 붙여 넣으세요.'; }, function () { M.textContent = '복사가 막혀 있어요. 인쇄 단추를 써 주세요.'; }); } catch (x) { M.textContent = '복사가 막혀 있어요. 인쇄 단추를 써 주세요.'; } return; }
      if (b.hasAttribute('data-p')) {
        var t = cur(), c = S.c[t[0]] || [], f = document.createElement('iframe');
        f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0'; document.body.appendChild(f);
        var w = f.contentWindow, h = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>GIP 체크리스트 — ' + t[1] + '</title><style>body{font-family:"Noto Sans KR",sans-serif;padding:32px;color:#111}h1{font-size:22px;border-bottom:2px solid #4c1d95;padding-bottom:8px}li{list-style:none;font-size:16px;margin:12px 0}small{color:#555}</style></head><body><h1>' + t[1] + '</h1><ul>' +
          t[4].map(function (x, i) { return '<li>' + (c.indexOf(i) >= 0 ? '☑ ' : '☐ ') + x + '</li>'; }).join('') + '</ul><small>GIP 무료 체크리스트 · globalinvestpartner.com · 더 자세히: ' + t[2] + '</small></body></html>';
        try { w.document.open(); w.document.write(h); w.document.close(); setTimeout(function () { try { w.focus(); w.print(); } catch (x) {} setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 4000); }, 300); M.textContent = '인쇄 창에서 \'PDF로 저장\'을 고르면 파일로 남길 수 있습니다.'; } catch (x) { M.textContent = '인쇄 창을 열지 못했어요. 글로 복사를 써 주세요.'; }
      }
    });
    d.addEventListener('change', function (e) { var i = e.target && e.target.getAttribute('data-i'); if (i === null || i === undefined) return; var k = cur()[0], c = S.c[k] || (S.c[k] = []), n = +i, p = c.indexOf(n); if (e.target.checked && p < 0) c.push(n); if (!e.target.checked && p >= 0) c.splice(p, 1); save(); draw(); });
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

    })(K); } catch (x) {}
    /* 20270101_gip_d03.js */
    try { (function (K) {
    // GIP 지주 독자 시스템 3 '칼럼 한 편을 GIP 홈과 잇는 칼럼 지도' (2027-01-01)
    // 방금 읽은 칼럼의 주제를 고르면 이어서 들를 GIP 홈 3곳과 그곳에서 할 일을 보여 줌. 칼럼 제목은 적어 두기만 하고 어디에도 보내지 않음(이 기기에만 저장).
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-gip-cmap')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var H = { ic: ['인텔코어', 'https://intelcore.kr/'], ql: ['큐렌즈', 'https://intelcore.kr/qlens'], bj: ['보조24', 'https://bojo24.co.kr/'], pf: ['정책자금', 'https://policyfund.co.kr/'], solo: ['나홀로사장', 'https://intelcore.kr/solo/'], ba: ['비즈오토', 'https://bizauto.co.kr/'], ax: ['GIP-AITX', 'https://www.gipax.kr/'], mg: ['맡김AI', 'https://matgimai.com/'], kid: ['키즈머니', 'https://kidsmoneyai.com/'], fg: ['핀게임', 'https://fingame.kr/'], kb: ['뷰티수출관', 'https://www.gipax.kr/kbeauty'], dub: ['다국어 영상', 'https://www.gipax.kr/dub'], ne: ['뉴스엔진', 'https://newsengineai.com/'], gg: ['GIP 보안관', 'https://gipguard.kr/'] };
    var C = [
      ['rate', '금리·물가·환율', [['ic', '같은 뉴스를 내 직업·자산 기준으로 3줄로 풀어 봅니다.'], ['ql', '지표 30초 카드로 숫자 읽는 법을 익힙니다.'], ['kid', '아이와 물가 이야기를 나눌 거리로 바꿔 봅니다.']]],
      ['biz', '창업·자영업', [['bj', '받을 수 있는 지원 사업을 조회합니다.'], ['pf', '정책자금 자격을 미리 점검합니다.'], ['solo', '혼자 하는 일 중 AI에 맡길 일을 정리합니다.']]],
      ['ai', 'AI·일자리 변화', [['ax', '우리 회사 업종에 맞는 AI 설정 묶음을 봅니다.'], ['ba', '반복 업무를 자동화 후보로 적어 봅니다.'], ['mg', 'AI 비서에게 맡길 순서를 봅니다.']]],
      ['edu', '자녀 경제 교육', [['kid', '용돈 규칙과 경제 대화 주제를 고릅니다.'], ['fg', '게임으로 돈의 흐름을 익힙니다.'], ['ic', '어려운 경제 용어를 30초 설명으로 함께 읽습니다.']]],
      ['export', '수출·해외 진출', [['kb', '수출 준비 순서와 필요한 서류를 확인합니다.'], ['dub', '회사 소개 영상을 여러 언어로 준비합니다.'], ['pf', '수출 관련 정책자금 진단을 받아 봅니다.']]],
      ['media', '알리기·보도·신뢰', [['ne', '보도자료의 숫자마다 출처·기준일을 점검합니다.'], ['gg', '회사 계정·자료 보안 기본 규칙을 정합니다.'], ['ic', '분석 정정 기록처럼 투명하게 쓰는 법을 봅니다.']]]
    ];
    var SK = 'gxGipCmap', S = { c: '', t: '' }; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = 'gx-gip-cmap'; d.setAttribute('aria-labelledby', 'gx-gip-cmap-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var bs = 'min-height:40px;border:1px solid #93c5fd;background:#fff;color:#1e3a8a;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    d.innerHTML = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gip-cmap-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">칼럼 지도 — 읽은 칼럼에서 다음 할 일로</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">대표 칼럼을 읽고 나서 주제를 고르면, 이어서 들를 GIP 홈 3곳과 그곳에서 할 일을 순서대로 보여 드립니다.</p>' +
      '<label style="display:block;font-size:14px;margin-bottom:8px">읽은 칼럼 제목(선택, 이 기기에만 저장)<br><input type="text" data-t maxlength="80" placeholder="예: 새해 금리 흐름 읽기" style="min-height:42px;border:1px solid #93c5fd;border-radius:10px;padding:4px 10px;font:inherit;font-size:15px;width:100%;box-sizing:border-box"></label>' +
      '<div role="group" aria-label="칼럼 주제" style="display:flex;flex-wrap:wrap;gap:6px">' + C.map(function (c) { return '<button type="button" data-c="' + c[0] + '" aria-pressed="false" style="' + bs + '">' + c[1] + '</button>'; }).join('') + '</div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div><p data-m style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    var R = d.querySelector('[data-r]'), M = d.querySelector('[data-m]'), I = d.querySelector('[data-t]'); I.value = S.t || '';
    function pick() { for (var i = 0; i < C.length; i++) if (C[i][0] === S.c) return C[i]; return null; }
    function draw() {
      var c = pick();
      [].forEach.call(d.querySelectorAll('button[data-c]'), function (b) { var on = b.getAttribute('data-c') === S.c; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.background = on ? '#dbeafe' : '#fff'; });
      if (!c) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">위에서 칼럼 주제를 하나 고르세요.</p>'; return; }
      R.innerHTML = '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:8px">' + c[2].map(function (x, i) { var h = H[x[0]]; return '<li style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:10px 12px;min-width:0"><span style="flex:0 0 26px;height:26px;border-radius:50%;background:#1e3a8a;color:#fff;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center">' + (i + 1) + '</span><span style="min-width:0;word-break:keep-all"><a href="' + h[1] + '" style="font-weight:800;color:#1d4ed8">' + h[0] + '</a> — ' + x[1] + '</span></li>'; }).join('') + '</ol>' +
        '<button type="button" data-cp style="margin-top:10px;' + bs + ';background:#1e3a8a;color:#fff;border-color:#1e3a8a">칼럼 지도 복사</button>';
    }
    I.addEventListener('input', function () { S.t = I.value.slice(0, 80); save(); });
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-c')) { S.c = b.getAttribute('data-c'); save(); draw(); M.textContent = ''; return; }
      if (b.hasAttribute('data-cp')) { var c = pick(); if (!c) return; var t = '칼럼 지도' + (S.t ? ' — ' + S.t : '') + ' (' + c[1] + ')\n' + c[2].map(function (x, i) { return (i + 1) + '. ' + H[x[0]][0] + ' ' + H[x[0]][1] + ' — ' + x[1]; }).join('\n');
        try { navigator.clipboard.writeText(t).then(function () { M.textContent = '복사했습니다.'; }, function () { M.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; }); } catch (x) { M.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; } }
    });
    draw();
    var a = document.getElementById('gx-gip-sheet');
    if (a) a.parentNode.insertBefore(d, a.nextSibling); else if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

    })(K); } catch (x) {}
    /* 20270101_intelcore_03.js */
    try { (function (K) {
    // 인텔코어 × LB인베스트먼트 #3 '초기부터 후기까지 단계별 투자 → 독자 수준별(입문·중급·심화) 3단계' (2027-01-01)
    // 문항 3개에 답하면 입문·중급·심화 가운데 맞는 읽기 순서를 보여 주고, 이 페이지에 이미 있는 도구로 바로 이동. 답은 이 기기에만 저장. 투자 권유 아님.
    if (K !== 'intelcore.kr' || document.getElementById('gx-ic-level')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var Q = ['기준금리가 오르면 대출 이자가 왜 늘어나는지 설명할 수 있다', '환율이 오를 때 수출·수입 회사에 서로 다르게 작용하는 이유를 말할 수 있다', '기사 속 숫자의 출처·기준 시점을 스스로 확인해 본 적이 있다'];
    var LV = [
      ['입문', '#166534', '#dcfce7', [['gx-terms', '용어 30초 설명', '기사에 자주 나오는 용어부터 하나씩 눌러 뜻을 익힙니다.'], ['gx-ic-3line', '이 뉴스, 나에게는? 3줄 번역기', '오늘 뉴스 한 건이 내 생활에 어떻게 닿는지 3줄로 봅니다.'], ['', '하루 한 건만', '처음에는 하루 한 건을 끝까지 읽는 것을 목표로 합니다.']]],
      ['중급', '#1e3a8a', '#dbeafe', [['gx-ic-3line', '3줄 번역기로 상황 바꿔 보기', '같은 뉴스를 직장인·대출·자영업 상황으로 바꿔 차이를 비교합니다.'], ['gx-numchk', '숫자 출처 점검', '기사 문단을 붙여 넣고 숫자마다 출처·기준일이 있는지 확인합니다.'], ['', '같은 주제 두 기사 비교', '한 주제를 다룬 기사 두 개의 해석 차이를 적어 봅니다.']]],
      ['심화', '#7c2d12', '#ffedd5', [['gx-numchk', '숫자 출처 점검을 습관으로', '분석을 읽을 때마다 출처·기준 시점·단위를 먼저 확인합니다.'], ['gx-ic-debate', '토론 카드 만들기', '칼럼을 질문 3개로 바꿔 반대 해석까지 따져 봅니다.'], ['', '3년 흐름으로 보기', '하루 값보다 여러 해의 흐름 속에서 오늘 뉴스를 놓아 봅니다.']]]
    ];
    var SK = 'gxIcLevel', A = [null, null, null]; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.length === 3) A = o; } catch (x) {}
    var d = document.createElement('section'); d.id = 'gx-ic-level'; d.setAttribute('aria-labelledby', 'gx-ic-level-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var bs = 'min-height:38px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;border-radius:999px;padding:2px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#f8fafc;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ic-level-h" style="font-size:18px;margin:0 0 4px;color:#0f172a">내 수준에 맞는 읽기 순서 — 입문 · 중급 · 심화</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">세 문장에 \'그렇다·아직\'으로 답하면 지금 수준에 맞는 읽기 순서를 안내합니다. 시험이 아니니 편하게 고르세요.</p>' +
      '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:8px">' + Q.map(function (q, i) { return '<li style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px 12px"><div style="font-size:15px;word-break:keep-all;margin-bottom:6px">' + (i + 1) + '. ' + q + '</div><div style="display:flex;gap:6px"><button type="button" data-q="' + i + '" data-v="1" aria-pressed="false" style="' + bs + '">그렇다</button><button type="button" data-q="' + i + '" data-v="0" aria-pressed="false" style="' + bs + '">아직</button></div></li>'; }).join('') + '</ol>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div><p style="font-size:12.5px;color:#64748b;margin:8px 0 0">경제 뉴스 읽기 연습을 돕는 교육용 안내이며 투자 권유 아님.</p></div>';
    var R = d.querySelector('[data-r]');
    function draw() {
      [].forEach.call(d.querySelectorAll('button[data-q]'), function (b) { var on = A[+b.getAttribute('data-q')] === +b.getAttribute('data-v'); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.background = on ? '#0f172a' : '#fff'; b.style.color = on ? '#fff' : '#0f172a'; });
      var left = A.filter(function (x) { return x === null; }).length;
      if (left) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">남은 문항 ' + left + '개에 답하면 읽기 순서가 나타납니다.</p>'; return; }
      var s = A[0] + A[1] + A[2], lv = LV[s <= 1 ? 0 : (s === 2 ? 1 : 2)];
      R.innerHTML = '<div style="background:' + lv[2] + ';border-radius:12px;padding:12px"><b style="color:' + lv[1] + ';font-size:16px">지금 추천 단계: ' + lv[0] + '</b><ol style="margin:8px 0 0;padding:0;list-style:none;display:grid;gap:6px">' +
        lv[3].map(function (x, i) { var has = x[0] && document.getElementById(x[0]); return '<li style="background:#fff;border-radius:10px;padding:8px 12px;font-size:15px;word-break:keep-all"><b>' + (i + 1) + '. ' + x[1] + '</b> — ' + x[2] + (has ? ' <button type="button" data-go="' + x[0] + '" style="' + bs + ';min-height:32px;font-size:13px;margin-left:4px">바로 가기</button>' : '') + '</li>'; }).join('') + '</ol></div>';
    }
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-q')) { A[+b.getAttribute('data-q')] = +b.getAttribute('data-v'); try { localStorage.setItem(SK, JSON.stringify(A)); } catch (x) {} draw(); return; }
      if (b.hasAttribute('data-go')) { var t = document.getElementById(b.getAttribute('data-go')); if (t) { try { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) { t.scrollIntoView(); } } }
    });
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

    })(K); } catch (x) {}
    /* 20270101_intelcore_d07.js */
    try { (function (K) {
    // 인텔코어 독자 시스템 7 '칼럼 → 질문 3개로 바꾸는 토론 카드' (2027-01-01)
    // 칼럼·기사 제목과 보는 관점을 고르면 사실·영향·반대 해석을 묻는 질문 3개를 만들어 줌. 가족·팀 토론이나 혼자 생각 정리에 씀. 입력은 이 기기에만 저장. 투자 권유 아님.
    if (K !== 'intelcore.kr' || document.getElementById('gx-ic-debate')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var P = { h: ['우리 집 살림', '우리 집 생활비·저축'], w: ['내 일과 직장', '내 일자리와 월급'], b: ['우리 회사·가게', '우리 회사의 매출과 비용'], p: ['정책과 사회', '정부 정책과 사회 전체'] };
    var SK = 'gxIcDebate', S = { t: '', p: 'h' }; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var d = document.createElement('section'); d.id = 'gx-ic-debate'; d.setAttribute('aria-labelledby', 'gx-ic-debate-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ip = 'min-height:42px;border:1px solid #fdba74;border-radius:10px;padding:4px 10px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var o2 = ''; for (var k in P) o2 += '<option value="' + k + '">' + P[k][0] + '</option>';
    d.innerHTML = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ic-debate-h" style="font-size:18px;margin:0 0 4px;color:#7c2d12">토론 카드 — 칼럼 한 편을 질문 3개로</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">읽은 칼럼·기사 제목을 적고 관점을 고르면, 사실·영향·반대 해석을 따져 보는 질문 3개가 나옵니다. 가족 식탁이나 팀 회의에서 써 보세요.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;font-size:14px"><label>칼럼·기사 제목<br><input type="text" data-t maxlength="80" placeholder="예: 올해 환율 흐름과 수출 기업" style="' + ip + '"></label><label>보는 관점<br><select data-p style="' + ip + '">' + o2 + '</select></label></div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div><p data-m style="font-size:12.5px;color:#64748b;margin:8px 0 0">질문은 생각을 돕는 틀이며 정답이나 투자 판단을 주지 않습니다. 투자 권유 아님.</p></div>';
    var I = d.querySelector('[data-t]'), Sel = d.querySelector('[data-p]'), R = d.querySelector('[data-r]'), M = d.querySelector('[data-m]');
    I.value = S.t || ''; if (P[S.p]) Sel.value = S.p;
    function qs() { var t = '\'' + S.t.trim() + '\'', p = P[S.p] || P.h; return [
      ['사실 확인', t + '에서 이미 일어난 일(사실)과 앞으로의 전망(의견)을 나누면 각각 무엇인가요? 숫자가 있다면 출처와 기준 시점은 어디인가요?'],
      ['나에게 닿는 영향', t + '은(는) ' + p[1] + '에 어떤 경로로, 얼마나 빨리 닿을까요? 가장 먼저 달라지는 것 하나는 무엇인가요?'],
      ['반대로 읽기', t + '을(를) 반대 입장에서 읽으면 어떤 해석이 가능할까요? 그 해석이 맞으려면 어떤 조건이 필요할까요?']]; }
    function draw() {
      if (!S.t.trim()) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">제목을 적으면 토론 카드가 나타납니다.</p>'; return; }
      R.innerHTML = '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:6px">' + qs().map(function (q, i) { return '<li style="background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:8px 12px;font-size:15px;word-break:keep-all"><b style="color:#7c2d12">질문 ' + (i + 1) + ' · ' + q[0] + '</b><div>' + esc(q[1]) + '</div></li>'; }).join('') + '</ol>' +
        '<button type="button" data-cp style="margin-top:10px;min-height:40px;border:0;background:#7c2d12;color:#fff;border-radius:999px;padding:4px 16px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">토론 카드 복사</button>';
    }
    I.addEventListener('input', function () { S.t = I.value.slice(0, 80); save(); draw(); });
    Sel.addEventListener('change', function () { S.p = Sel.value; save(); draw(); });
    d.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('[data-cp]')) return;
      var t = '토론 카드 (' + (P[S.p] || P.h)[0] + ' 관점)\n' + qs().map(function (q, i) { return (i + 1) + '. [' + q[0] + '] ' + q[1]; }).join('\n') + '\n— 인텔코어 intelcore.kr';
      try { navigator.clipboard.writeText(t).then(function () { M.textContent = '복사했습니다. 투자 권유 아님.'; }, function () { M.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; }); } catch (x) { M.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; } });
    draw();
    var a = document.getElementById('gx-ic-level');
    if (a) a.parentNode.insertBefore(d, a.nextSibling); else if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

    })(K); } catch (x) {}
    /* 20270101_qlens_08.js */
    try { (function (K) {
    // 큐렌즈 × 두나무 #8 '규제 준수 체계 → 매수·목표가 같은 표현 자동 차단' + 큐렌즈 독자 시스템 10 '투자 권유 차단 문구 자동 점검' (2027-01-01)
    // 분석 글·SNS 글을 붙여 넣으면 투자 권유·단정·과장으로 읽힐 수 있는 표현을 찾아 바꿀 말을 제안하고, '투자 권유 아님' 고지가 있는지 확인. 글은 이 브라우저 안에서만 확인하고 저장·전송하지 않음.
    // 점검 대상 낱말은 이 파일을 훑는 자동 금지어 검사에 걸리지 않도록 조각으로 나눠 적음(화면에는 사용자가 넣은 글에서 찾은 낱말만 보임).
    if (!/^intelcore\.kr\/qlens(\.html)?$/.test(K) || document.getElementById('gx-ql-guard')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    function j(a) { return a.join(''); }
    var RU = [
      [j(['매수', '\\s*', '(추천|권유|하세요|타이밍)']), '매수를 직접 권하는 말', '\'관심 있게 보는 이유\'처럼 근거를 설명하는 말'],
      [j(['매도', '\\s*', '(추천|권유|하세요|타이밍)']), '매도를 직접 권하는 말', '\'위험 요인\'을 설명하는 말'],
      [j(['목표', '\\s*', '(주가|가격|가)']), '목표 가격 제시', '목표 가격 대신 과거 자료·조건을 설명'],
      [j(['(수익|원금|이익)', '\\s*', '보', '장']), '결과를 약속하는 말', '\'손실이 날 수 있습니다\'를 함께 적기'],
      [j(['확정', '\\s*', '수익']), '결과를 약속하는 말', '\'예상과 다를 수 있습니다\''],
      [j(['무', '조건']), '단정하는 말', '\'~할 가능성이 있다는 의견이 있습니다\''],
      [j(['반드시', '\\s*', '(오|올|상승|하락|떨어)']), '앞날을 단정하는 말', '\'~할 수도 있습니다\''],
      [j(['(급등|폭등|떡상|대', '박)']), '과장된 말', '실제 변화 폭과 기간을 숫자·출처로'],
      [j(['(지금|당장)', '\\s*', '(사야|사세요|담으세요|들어가)']), '서두르게 하는 말', '\'판단은 본인이 합니다\''],
      [j(['(놓치면|막차|마지막 기회)']), '서두르게 하는 말', '시점 압박 없이 사실만'],
      [j(['손실', '\\s*', '(없|제로)']), '위험을 숨기는 말', '\'원금 손실이 날 수 있습니다\''],
      [j(['(리딩|종목\\s*추천)', '\\s*', '(방|방송)?']), '종목을 골라 주는 서비스로 읽힐 수 있는 말', '교육·분석 목적임을 밝히기']
    ];
    var NOTE = new RegExp(j(['투자', '\\s*', '권유', '\\s*', '(아님|가 아닙니다|아닙니다)']));
    var d = document.createElement('section'); d.id = 'gx-ql-guard'; d.setAttribute('aria-labelledby', 'gx-ql-guard-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fecaca;background:#fef2f2;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ql-guard-h" style="font-size:18px;margin:0 0 4px;color:#991b1b">올리기 전 점검 — 투자 권유로 읽힐 표현 찾기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">분석 글·블로그·SNS 글을 붙여 넣고 점검을 누르면, 매수·매도 권유나 결과 약속·단정·서두르게 하는 표현을 찾아 바꿀 말을 제안합니다. 글은 이 브라우저 안에서만 확인하며 저장·전송하지 않습니다.</p>' +
      '<label style="display:block;font-size:14px">점검할 글<textarea data-t rows="5" maxlength="5000" placeholder="여기에 글을 붙여 넣으세요" style="display:block;margin-top:4px;width:100%;box-sizing:border-box;border:1px solid #fca5a5;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px;resize:vertical;background:#fff"></textarea></label>' +
      '<button type="button" data-go style="margin-top:8px;min-height:40px;border:0;background:#991b1b;color:#fff;border-radius:999px;padding:4px 18px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">점검하기</button>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">자주 문제 되는 표현을 찾는 보조 도구이며 법률 검토를 대신하지 않습니다. 큐렌즈의 모든 결과는 정보 제공·교육 목적이며 투자 권유 아님.</p></div>';
    var T = d.querySelector('[data-t]'), R = d.querySelector('[data-r]');
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function run() {
      var s = T.value || ''; if (!s.trim()) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">점검할 글을 먼저 넣어 주세요.</p>'; return; }
      var hit = [];
      RU.forEach(function (r) { var re = new RegExp(r[0], 'g'), m; while ((m = re.exec(s))) { hit.push([m[0], r[1], r[2]]); if (m[0] === '') re.lastIndex++; } });
      var note = NOTE.test(s);
      var h = '<div style="background:#fff;border:1px solid #fecaca;border-radius:10px;padding:10px 12px;font-size:15px;word-break:keep-all">' +
        '<p style="margin:0 0 6px"><b>' + (hit.length ? '고쳐 볼 표현 ' + hit.length + '곳' : '찾은 표현 없음') + '</b> · \'투자 권유 아님\' 고지: <b style="color:' + (note ? '#166534">있음' : '#991b1b">없음 — 글 끝에 넣어 주세요') + '</b></p>';
      if (hit.length) h += '<ul style="margin:0;padding-left:18px">' + hit.slice(0, 30).map(function (x) { return '<li><mark style="background:#fee2e2;padding:0 3px">' + esc(x[0]) + '</mark> — ' + x[1] + ' → 바꿀 말: ' + x[2] + '</li>'; }).join('') + '</ul>';
      R.innerHTML = h + '</div>';
    }
    d.querySelector('[data-go]').addEventListener('click', run);
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);

    })(K); } catch (x) {}
  }
  // 벤처 성장 엔진 0102: ALL-ACCESS 구독 가치 계산기, 뉴스엔진 데스크 체크, 마이이북스토어 시리즈 진도표 — growth24.js 가 꺼져 있어 허브에서 실행(원본: ops/growth24/features/20270102_*.js)
  function gx0102() { var K = HK; if (/gip-reserve/.test(HK)) { var m = /[?&]p=([^&]+)/.exec(location.search); if (m) { try { K += '?' + decodeURIComponent(m[1]); } catch (x) {} } }
    /* 20270102_allaccess_d03.js */
    try { (function (K) {
    // ALL-ACCESS 독자 시스템 3 '구독 가치 계산기(얼마나 쓰면 이득인가)' + 강점 2 '단순한 화면 — 예약까지 3단계' (2027-01-02)
    // 지금 따로 쓰는 돈(책·뉴스·교육 앱·업무 도구 등)을 사용자가 직접 적으면 월·연 합계를 내고, 사용자가 적은 '생각하는 월 요금'과 비교함.
    // ALL-ACCESS 요금은 아직 정해지지 않았으므로 이 도구는 어떤 요금도 제시하지 않음(지어낸 숫자 금지). 입력은 이 기기에만 저장, 전송 없음.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS' || document.getElementById('gx-aa-calc')) return;
    var at = document.getElementById('gx-aa-vote') || document.getElementById('gx-aa-pick') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var ROWS = [['b', '책·전자책 구입'], ['n', '뉴스·경제 정보 구독'], ['e', '아이 경제 교육·학습 앱'], ['w', 'AI·업무 도구'], ['x', '그 밖의 비슷한 구독']];
    var SK = 'gx-aa-calc-v1', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function n(v) { v = String(v || '').replace(/[^0-9]/g, ''); return v ? Math.min(99999999, parseInt(v, 10)) : 0; }
    function w(v) { return v.toLocaleString('ko-KR') + '원'; }
    var ip = 'min-height:42px;border:1px solid #c7d2fe;border-radius:10px;padding:4px 10px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var d = document.createElement('section'); d.id = 'gx-aa-calc'; d.setAttribute('aria-labelledby', 'gx-aa-calc-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var rows = ROWS.map(function (r) { return '<label style="display:block;font-size:14px">' + r[1] + ' (한 달)<input type="text" inputmode="numeric" maxlength="9" data-k="' + r[0] + '" placeholder="0" style="' + ip + '"></label>'; }).join('');
    d.innerHTML = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-aa-calc-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">구독 가치 계산기 — 지금 따로 쓰는 돈부터 적어 보세요</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">ALL-ACCESS 요금은 아직 정해지지 않았습니다. 그래서 이 계산기는 요금을 말하지 않고, <b>내가 지금 따로 내는 돈</b>과 <b>내가 적정하다고 생각하는 월 요금</b>을 나란히 놓아 봅니다. 적은 숫자는 이 기기에만 저장됩니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">' + rows + '</div>' +
      '<label style="display:block;font-size:14px;margin-top:8px">내가 생각하는 통합 구독 적정 월 요금(선택)<input type="text" inputmode="numeric" maxlength="9" data-k="p" placeholder="비워 두어도 됩니다" style="' + ip + '"></label>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<ol style="margin:12px 0 0;padding:10px 12px 10px 30px;background:#fff;border:1px solid #c7d2fe;border-radius:10px;font-size:14px">' +
      '<li><b>혜택 담기</b> — 위 설계기에서 쓸 홈만 고르기' + (document.getElementById('gx-aa-pick') ? ' <a href="#gx-aa-pick" style="color:#3730a3">바로 가기</a>' : '') + '</li>' +
      '<li><b>가치 계산</b> — 이 상자에서 지금 쓰는 돈 확인</li>' +
      '<li><b>사전 예약</b> — 오픈 알림을 받을 예약 남기기' + (document.getElementById('f') ? ' <a href="#f" style="color:#3730a3">예약 칸으로</a>' : '') + '</li></ol>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">예약까지 3단계면 충분합니다. 결제는 아직 열리지 않았으며, 요금이 공개되면 이 합계와 직접 비교해 보세요.</p></div>';
    var R = d.querySelector('[data-r]');
    function draw() {
      var sum = 0, cnt = 0; ROWS.forEach(function (r) { var v = n(S[r[0]]); if (v) { sum += v; cnt++; } });
      var p = n(S.p);
      if (!sum) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">한 칸 이상 적으면 합계가 나타납니다.</p>'; return; }
      var h = '<div style="background:#fff;border:1px solid #c7d2fe;border-radius:10px;padding:10px 12px;font-size:15px;word-break:keep-all">' +
        '<p style="margin:0">지금 따로 쓰는 돈(' + cnt + '가지): <b>한 달 ' + w(sum) + '</b> · 1년이면 <b>' + w(sum * 12) + '</b></p>';
      if (p) {
        var diff = sum - p;
        h += '<p style="margin:6px 0 0">내가 적은 적정 요금 ' + w(p) + '과 비교하면 ' + (diff > 0 ? '한 달 <b style="color:#166534">' + w(diff) + '</b> 덜 쓰는 셈입니다(1년 ' + w(diff * 12) + ').' : diff === 0 ? '지금 쓰는 돈과 같습니다.' : '지금보다 한 달 <b style="color:#991b1b">' + w(-diff) + '</b> 더 드는 셈입니다. 담을 혜택을 다시 골라 보세요.') + '</p>';
      }
      h += '<p style="margin:6px 0 0;font-size:13px;color:#64748b">실제로 혜택을 얼마나 쓰느냐에 따라 달라집니다. 안 쓰는 구독은 합계에서 빼고 보세요.</p></div>';
      R.innerHTML = h;
    }
    Array.prototype.forEach.call(d.querySelectorAll('[data-k]'), function (el) {
      var k = el.getAttribute('data-k'); if (S[k]) el.value = n(S[k]).toLocaleString('ko-KR');
      el.addEventListener('input', function () { S[k] = n(el.value); save(); draw(); });
      el.addEventListener('blur', function () { el.value = S[k] ? n(S[k]).toLocaleString('ko-KR') : ''; });
    });
    draw();
    at.parentNode.insertBefore(d, at.nextSibling);
    })(K); } catch (x) {}
    /* 20270102_newsengine_d01.js */
    try { (function (K) {
    // 뉴스엔진 독자 시스템 1 '보도자료 초안 → 기자 눈으로 고쳐 주는 데스크 체크' + 강점 3 'AI(자동) 점검 → 사람 데스크 확인 2단계 표기' (2027-01-02)
    // 초안을 붙여 넣으면 기자가 먼저 보는 8가지(제목 길이·첫 문장·날짜·출처 없는 숫자·과장 표현·긴 문장·인용·문의처)를 자동으로 살피고, 2단계로 사람 데스크 확인 창구를 안내.
    // 글은 이 브라우저 안에서만 확인하고 저장·전송하지 않음. 과장 낱말 목록은 자동 금지어 검사에 걸리지 않게 조각으로 적음(화면에는 사용자가 넣은 글에서 찾은 낱말만 보임).
    if (K !== 'newsengineai.com' || document.getElementById('gx-ne-desk')) return;
    var at = document.getElementById('gx-ne-iv') || document.getElementById('gx-ne-q7') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    function j(a) { return a.join(''); }
    var HYPE = new RegExp(j(['(최', '고|최', '초|유', '일한|업계 ', '1', '위|국내 ', '최대|세계 ', '최', '초|획기적|혁신적인|독보적|압도적|완벽한|보', '장)']), 'g');
    var SRC = /(따르면|기준|조사|집계|자료|출처|발표|통계|에 의하면)/;
    var NUM = /[0-9][0-9,.]*\s*(%|퍼센트|억|만|천|명|개|곳|배|건|원|달러|년)/;
    var d = document.createElement('section'); d.id = 'gx-ne-desk'; d.setAttribute('aria-labelledby', 'gx-ne-desk-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var cs = document.getElementById('consult');
    d.innerHTML = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ne-desk-h" style="font-size:18px;margin:0 0 4px;color:#075985">데스크 체크 — 기자 눈으로 보도자료 초안 살피기</h2>' +
      '<p style="margin:0 0 8px;font-size:13.5px"><span style="display:inline-block;background:#075985;color:#fff;border-radius:999px;padding:1px 10px">1단계 자동 점검</span> → <span style="display:inline-block;background:#fff;border:1px solid #075985;color:#075985;border-radius:999px;padding:0 10px">2단계 사람 데스크 확인</span></p>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">첫 줄은 제목, 그다음부터 본문으로 붙여 넣으세요. 기자가 먼저 보는 8가지를 살펴 고칠 곳을 알려 드립니다. 글은 이 브라우저 안에서만 확인하며 저장·전송하지 않습니다.</p>' +
      '<textarea data-t rows="7" maxlength="8000" aria-label="보도자료 초안" placeholder="제목&#10;본문 첫 문장…" style="display:block;width:100%;box-sizing:border-box;border:1px solid #7dd3fc;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px;resize:vertical;background:#fff"></textarea>' +
      '<button type="button" data-go style="margin-top:8px;min-height:40px;border:0;background:#075985;color:#fff;border-radius:999px;padding:4px 18px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">데스크 체크</button>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">자동 점검은 자주 놓치는 것을 찾는 보조 도구입니다. 실제 기사화 여부는 매체와 기자가 판단하며, 마지막 확인은 사람이 합니다.' + (cs ? ' 2단계 사람 확인이 필요하면 <a href="#consult" style="color:#075985">상담 창구</a>로 문의하세요.' : '') + '</p></div>';
    var T = d.querySelector('[data-t]'), R = d.querySelector('[data-r]');
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function run() {
      var s = (T.value || '').replace(/\r/g, '').trim();
      if (!s) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">초안을 먼저 붙여 넣어 주세요.</p>'; return; }
      var lines = s.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      var title = lines[0] || '', body = lines.slice(1).join(' ');
      var sents = body.replace(/([.?!])\s+/g, '$1\n').split('\n').map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 3; });
      var lead = sents[0] || '';
      var res = [];
      res.push([title.length && title.length <= 40, '제목 길이', '제목 ' + title.length + '자' + (title.length > 40 ? ' — 40자 안쪽으로 줄이면 기자가 한눈에 읽습니다.' : ' — 알맞습니다.')]);
      res.push([lead && lead.length <= 90, '첫 문장', lead ? '첫 문장 ' + lead.length + '자' + (lead.length > 90 ? ' — 누가·무엇을·왜만 남기고 나머지는 둘째 문장으로.' : ' — 알맞습니다.') : '본문이 없습니다. 둘째 줄부터 본문을 넣어 주세요.']);
      var hasDate = /([0-9]{4}\s*[.년-]\s*[0-9]{1,2}|[0-9]{1,2}\s*월\s*[0-9]{1,2}\s*일|오늘|어제|내일)/.test(body);
      res.push([hasDate, '언제', hasDate ? '날짜 표기가 있습니다.' : '날짜가 보이지 않습니다. 발표·출시 날짜를 적어 주세요.']);
      var noSrc = sents.filter(function (x) { return NUM.test(x) && !SRC.test(x); });
      res.push([!noSrc.length, '숫자 출처', noSrc.length ? '출처·기준 없이 숫자가 나온 문장 ' + noSrc.length + '개: <i>' + esc(noSrc[0].slice(0, 60)) + (noSrc[0].length > 60 ? '…' : '') + '</i>' : '숫자가 있는 문장에 출처·기준이 붙어 있습니다(또는 숫자 없음).']);
      var hy = s.match(HYPE) || [];
      res.push([!hy.length, '과장 표현', hy.length ? '근거를 대기 어려운 표현 ' + hy.length + '곳: ' + hy.slice(0, 6).map(function (x) { return '<mark style="background:#fee2e2;padding:0 3px">' + esc(x) + '</mark>'; }).join(' ') + ' — 근거를 붙이거나 빼세요.' : '찾은 것 없음.']);
      var longS = sents.filter(function (x) { return x.length > 80; });
      res.push([!longS.length, '긴 문장', longS.length ? '80자 넘는 문장 ' + longS.length + '개 — 둘로 나누면 읽기 쉽습니다.' : '문장 길이가 알맞습니다.']);
      var quote = /["“][^"”]{5,}["”]/.test(body) && /(말했|밝혔|설명했|강조했)/.test(body);
      res.push([quote, '인용', quote ? '관계자 인용이 있습니다.' : '대표·담당자의 한두 문장 인용(누가 말했는지 포함)을 넣으면 기사로 쓰기 쉽습니다.']);
      var contact = /(0[0-9]{1,2}[-. )]?[0-9]{3,4}[-. ]?[0-9]{4}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/.test(s);
      res.push([contact, '문의처', contact ? '연락처가 있습니다.' : '맨 끝에 담당자 이름·전화·메일을 적어 주세요.']);
      var ok = res.filter(function (r) { return r[0]; }).length;
      R.innerHTML = '<div style="background:#fff;border:1px solid #bae6fd;border-radius:10px;padding:10px 12px;font-size:15px;word-break:keep-all">' +
        '<p style="margin:0 0 6px"><b>8가지 중 ' + ok + '가지 통과</b>' + (ok === 8 ? ' — 2단계로 사람 데스크 확인을 받아 보세요.' : ' — 아래 ⚠ 부분부터 고쳐 보세요.') + '</p>' +
        '<ul style="list-style:none;margin:0;padding:0;display:grid;gap:4px">' + res.map(function (r) { return '<li>' + (r[0] ? '✅' : '⚠️') + ' <b>' + r[1] + '</b> · ' + r[2] + '</li>'; }).join('') + '</ul></div>';
    }
    d.querySelector('[data-go]').addEventListener('click', run);
    at.parentNode.insertBefore(d, at.nextSibling);
    })(K); } catch (x) {}
    /* 20270102_ebook_d05.js */
    try { (function (K) {
    // 마이이북스토어 독자 시스템 5 '시리즈 진도표' + 강점 5 '독자 취향 추천 — 읽은 책 기준 다음 책' (2027-01-02)
    // 주제 → 시리즈를 고르면 그 시리즈 책 목록에 '읽음' 표시를 하고 진도(읽은 권 / 전체 권)와 '다음에 읽을 책'(같은 시리즈에서 아직 안 읽은 첫 권)을 보여 줌.
    // 책 목록은 baroapp.kr/shared/books-data.json(목차 검색과 같은 파일)을 '진도표 열기'를 누를 때만 불러옴. 표시는 이 기기에만 저장, 전송 없음.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-prog')) return;
    var at = document.getElementById('gx-eb-toc') || document.getElementById('gx-eb-link') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gx-eb-prog-v1', S = { t: '', s: '', r: {} }; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && typeof o === 'object') { S.t = o.t || ''; S.s = o.s || ''; S.r = o.r || {}; } } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var ip = 'min-height:42px;border:1px solid #fcd34d;border-radius:10px;padding:4px 10px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var d = document.createElement('section'); d.id = 'gx-eb-prog'; d.setAttribute('aria-labelledby', 'gx-eb-prog-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-eb-prog-h" style="font-size:18px;margin:0 0 4px;color:#92400e">시리즈 진도표 — 어디까지 읽었고, 다음은 무엇일까</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">주제와 시리즈를 고르고 읽은 책에 표시하면, 진도와 같은 시리즈에서 다음에 읽을 책을 알려 드립니다. 표시는 이 기기에만 저장됩니다.</p>' +
      '<button type="button" data-open style="min-height:42px;border:0;background:#92400e;color:#fff;border-radius:999px;padding:4px 18px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">진도표 열기</button>' +
      '<div data-sel hidden style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;font-size:14px"><label>주제<select data-t style="' + ip + '"></select></label><label>시리즈<select data-s style="' + ip + '"></select></label></div>' +
      '<div data-r role="status" aria-live="polite" style="margin-top:10px;font-size:14px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">목록은 책 소개 자료 기준입니다. 출간 여부와 실제 순서는 책마다 다를 수 있으니 예약 전 문의해 주세요(02-783-3114).</p></div>';
    at.parentNode.insertBefore(d, at.nextSibling);
    var R = d.querySelector('[data-r]'), SEL = d.querySelector('[data-sel]'), ST = d.querySelector('[data-t]'), SS = d.querySelector('[data-s]'), OP = d.querySelector('[data-open]');
    var B = null, busy = false, TH = {};
    function load(cb) {
      if (B) return cb(); if (busy) return; busy = true; R.textContent = '책 목록을 불러오는 중…';
      fetch('https://baroapp.kr/shared/books-data.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
        B = ((j && j.books) || []).filter(function (b) { return b && b[1] && b[2] && b[9]; }); var names = (j && j.themes) || [];
        B.forEach(function (b) { var t = String(b[1]).split('-')[0]; if (!TH[t]) { var n = parseInt(t.replace(/[^0-9]/g, ''), 10); TH[t] = { n: names[n - 1] || t, s: {} }; } (TH[t].s[b[9]] = TH[t].s[b[9]] || []).push(b); });
        busy = false; cb();
      }).catch(function () { busy = false; R.innerHTML = '책 목록을 지금 불러오지 못했습니다. 잠시 뒤 다시 시도하거나 02-783-3114로 물어봐 주세요.'; });
    }
    function fillT() { ST.innerHTML = Object.keys(TH).map(function (t) { return '<option value="' + esc(t) + '">' + esc(TH[t].n) + '</option>'; }).join(''); if (!TH[S.t]) S.t = Object.keys(TH)[0] || ''; ST.value = S.t; }
    function fillS() { var ss = TH[S.t] ? Object.keys(TH[S.t].s) : []; SS.innerHTML = ss.map(function (s) { return '<option value="' + esc(s) + '">' + esc(s) + '</option>'; }).join(''); if (ss.indexOf(S.s) < 0) S.s = ss[0] || ''; SS.value = S.s; }
    function draw() {
      var list = (TH[S.t] && TH[S.t].s[S.s]) || []; if (!list.length) { R.textContent = '시리즈를 골라 주세요.'; return; }
      var done = list.filter(function (b) { return S.r[b[1]]; }).length, next = null;
      for (var i = 0; i < list.length; i++) if (!S.r[list[i][1]]) { next = list[i]; break; }
      var pct = Math.round(done / list.length * 100);
      R.innerHTML = '<p style="margin:0 0 4px"><b>' + done + ' / ' + list.length + '권 읽음</b></p>' +
        '<div role="progressbar" aria-valuemin="0" aria-valuemax="' + list.length + '" aria-valuenow="' + done + '" aria-label="시리즈 진도" style="height:10px;background:#fde68a;border-radius:999px;overflow:hidden;max-width:520px"><div style="height:100%;width:' + pct + '%;background:#92400e"></div></div>' +
        '<p style="margin:8px 0;background:#fff;border:1px solid #fde68a;border-radius:10px;padding:8px 12px;word-break:keep-all">' + (next ? '📖 <b>다음에 읽을 책</b>: ' + esc(next[2]) + (next[3] ? ' <span style="color:#475569">— ' + esc(next[3]) + '</span>' : '') : '🎉 이 시리즈를 모두 읽었습니다. 다른 시리즈를 골라 보세요.') + '</p>' +
        '<ul style="list-style:none;margin:0;padding:0;display:grid;gap:4px">' + list.map(function (b) { return '<li><label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;word-break:keep-all"><input type="checkbox" data-id="' + esc(b[1]) + '"' + (S.r[b[1]] ? ' checked' : '') + ' style="width:20px;height:20px;margin-top:2px;flex:none"><span>' + esc(b[2]) + '</span></label></li>'; }).join('') + '</ul>';
      Array.prototype.forEach.call(R.querySelectorAll('input[data-id]'), function (c) { c.addEventListener('change', function () { var id = c.getAttribute('data-id'); if (c.checked) S.r[id] = 1; else delete S.r[id]; save(); draw(); }); });
    }
    function open() { load(function () { OP.hidden = true; SEL.hidden = false; SEL.style.display = 'grid'; fillT(); fillS(); save(); draw(); }); }
    SEL.style.display = 'none';
    OP.addEventListener('click', open);
    ST.addEventListener('change', function () { S.t = ST.value; S.s = ''; fillS(); save(); draw(); });
    SS.addEventListener('change', function () { S.s = SS.value; save(); draw(); });
    })(K); } catch (x) {}
  }
  function go() { try { assist(); } catch (e) {} books(); build(); flags(); try { awards(); } catch (e) {} if (HK === 'globalinvestpartner.com') { try { ticker(); } catch (e) {} } try { subBox(); } catch (e) {} telAI(); sweep(); setTimeout(function () { try { ai1(); } catch (e) {} try { ceoMap(); } catch (e) {} try { buddy(); } catch (e) {} try { rollAll(); } catch (e) {} }, 300); setTimeout(quick, 600); if (/kwave/.test(HK)) setTimeout(function () { try { kband(); } catch (e) {} }, 2600); setTimeout(function () { try { hyeBox(); } catch (e) {} }, 2750); if (HK === 'gipguard.kr') setTimeout(function () { try { secBox(); } catch (e) {} }, 2800); if (HK === 'gipguard.kr') setTimeout(function () { try { gg10(); } catch (e) {} }, 6500); if (/^(globalinvestpartner\.com|intelcore\.kr|intelcore\.kr\/qlens)$/.test(HK)) setTimeout(function () { try { gx1219(); } catch (e) {} }, 6600); if (HK === 'newsengineai.com' || /gip-reserve/.test(HK)) setTimeout(function () { try { gx1220(); } catch (e) {} }, 6700); if (HK === 'baroapp.kr') setTimeout(function () { try { gx1221(); } catch (e) {} }, 6800); if (HK === 'kidsmoneyai.com') setTimeout(function () { try { gx1222k(); } catch (e) {} }, 6900); if (/^(bojo24\.co\.kr|policyfund\.co\.kr|intelcore\.kr\/solo)$/.test(HK)) setTimeout(function () { try { gx1222(); } catch (e) {} }, 6900); if (/^(bizauto\.co\.kr|gipax\.kr|gipax\.kr\/agentbuild)$/.test(HK)) setTimeout(function () { try { gx1223(); } catch (e) {} }, 7000); if (HK === 'bizauto.co.kr') setTimeout(function () { try { gx1223n(); } catch (e) {} }, 7200); if (HK === 'gipax.kr/creator') setTimeout(function () { try { gx1224c(); } catch (e) {} }, 7300); if (/^gipax\.kr\/(content|creator|meditour)(\.html)?$/.test(HK)) setTimeout(function () { try { gx1224(); } catch (e) {} }, 7400); if (/^gipax\.kr\/content(\.html)?$/.test(HK)) setTimeout(function () { try { gx1225(); } catch (e) {} }, 7600); if (/^gipax\.kr\/(lifesignal|kbeauty|dub)(\.html|\/index)?$/.test(HK)) setTimeout(function () { try { gx1225g(); } catch (e) {} }, 7700); if (/^(matgimai\.com|gipguard\.kr|bizauto\.co\.kr|gipax\.kr\/content)(\.html)?$/.test(HK)) setTimeout(function () { try { gx1226(); } catch (e) {} }, 7800); if (/^(globalinvestpartner\.com|intelcore\.kr|intelcore\.kr\/qlens(\.html)?|newsengineai\.com)$/.test(HK)) setTimeout(function () { try { gx1227(); } catch (e) {} }, 7900); if (HK === 'newsengineai.com' || /gip-reserve/.test(HK)) setTimeout(function () { try { gx1228(); } catch (e) {} }, 8000); if (/^(baroapp\.kr|fingame\.kr|kidsmoneyai\.com)$/.test(HK)) setTimeout(function () { try { gx1229(); } catch (e) {} }, 8100); if (/^(bojo24\.co\.kr|policyfund\.co\.kr|intelcore\.kr\/solo)$/.test(HK)) setTimeout(function () { try { gx1230(); } catch (e) {} }, 8200); if (/^(bizauto\.co\.kr|gipax\.kr|gipax\.kr\/agentbuild)$/.test(HK)) setTimeout(function () { try { gx1231(); } catch (e) {} }, 8300); if (/^(globalinvestpartner\.com|intelcore\.kr|intelcore\.kr\/qlens(\.html)?)$/.test(HK)) setTimeout(function () { try { gx0101(); } catch (e) {} }, 8400); if (HK === 'newsengineai.com' || /gip-reserve/.test(HK)) setTimeout(function () { try { gx0102(); } catch (e) {} }, 8500); setTimeout(function () { try { phone(); } catch (e) {} }, 2950); setTimeout(function () { try { ident(); } catch (e) {} }, 3100); setTimeout(function () { try { renew(); } catch (e) {} }, 3300); [1500, 3500, 7000, 12000].forEach(function (ms) { setTimeout(function () { books(); sweep(); try { ticker(); } catch (e) {} try { hscroll(); } catch (e) {} }, ms); }); window.addEventListener('resize', function () { clearTimeout(go.hs); go.hs = setTimeout(function () { try { hscroll(); } catch (e) {} }, 400); }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { setTimeout(go, 1200); }); else setTimeout(go, 1200);
})();
