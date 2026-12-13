/* GIP 한눈 메뉴 v1.0 (2026-12-13)
   24개 홈 공통 상자(패밀리·배너·상품·성장·안내 데스크)를 지우지 않고 위쪽 메뉴 안으로 옮겨 정리합니다.
   - 본문 고유 내용은 그대로 두고, '이 페이지' 메뉴로 바로 갈 수 있게 목차를 만듭니다.
   - 메뉴를 누르면 해당 상자들이 펼쳐집니다. Esc·바깥 누름·닫기 버튼으로 닫힙니다.
   - 주소 #gip-desk 처럼 메뉴 안 상자를 가리키는 링크를 누르면 그 메뉴가 열리고 그 상자로 이동합니다. */
(function () {
  if (window.__gipHub) return; window.__gipHub = '1.5';
  var D = document;
  var HM = [
    ['GIP-QUANTUM 지주','https://globalinvestpartner.com','GIP 지주 24곳 관문 경제 칼럼 회사 소개 퀀텀'],
    ['인텔코어','https://intelcore.kr','경제 브리핑 칼럼 투자 공부 뉴스'],
    ['큐렌즈','https://intelcore.kr/qlens','기업 분석 재무제표 숫자 주식 공부'],
    ['ALL-ACCESS 통합 구독','https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS','구독 칼럼 브리핑 책 한 번에'],
    ['뉴스엔진','https://newsengineai.com','보도자료 홍보 IR 언론 기사'],
    ['마이이북스토어','https://chochanwoo7114-dot.github.io/gip-reserve/?p='+encodeURIComponent('마이이북스토어'),'책 전자책 BOOK STORE 서점'],
    ['바로앱','https://baroapp.kr','계산기 웹 앱 도구 무료'],
    ['핀게임','https://www.fingame.kr','금융 게임 복리 퀴즈'],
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
    { k: 'fam', t: 'GIP 패밀리', s: ['#gip-fambanner', '#gip-eco', '#gip-syn39', '#gip-merged', 'section.gbw-row', '#baroapp-widget', '#gip-badge-appx', '#gip-saju'] },
    { k: 'grow', t: '함께 키우기', s: ['#gip-curator', '#gip-lead', '#gip-growth'] }
  ];
  var CSS = '#gip-hub{position:sticky;top:0;z-index:9000;background:rgba(255,255,255,.97);border-bottom:1px solid #dbe3ee;box-shadow:0 2px 10px rgba(15,42,74,.06);font-family:"Noto Sans KR",system-ui,sans-serif}' +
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
    D.getElementById('gip-hub-tt').textContent = B[k].firstChild.textContent;
    pn.hidden = false; pn.scrollTop = 0;
    if (k === 'page') makeToc();
    if (k === 'find') setTimeout(function () { var i = D.getElementById('gip-hub-q'); if (i) i.focus(); }, 30);
    try { window.dispatchEvent(new Event('resize')); } catch (x) {}
  }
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

  /* v1.1 (2026-12-13): 홈 안의 책 소개는 『AI 활용해야 살아남는다』 한 권만 보여 주고, 나머지는 BOOK STORE 링크로 */
  var STORE = 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=' + encodeURIComponent('마이이북스토어');
  var BK = ['#books', '#books-new', '#bookstore', '#gip-bookshelf', '#gip-launch-books', '#gip-enbooks', '#store', '.gbx'];
  function books() {
    if (/gip-reserve/.test(location.pathname)) return;
    var hid = [];
    BK.forEach(function (sel) { [].forEach.call(q(sel), function (el) { if (el.closest('#gip-hub') || el.hidden) return; if (sel === '#store' && !/북스|책|BOOK/i.test((el.textContent || '').slice(0, 300))) return; el.hidden = true; el.style.setProperty('display', 'none', 'important'); el.setAttribute('data-gip-books-off', '1'); hid.push(el); }); });
    if (!hid.length || D.getElementById('gip-book1')) return;
    if (!D.getElementById('gip-book1-css')) { var st = D.createElement('style'); st.id = 'gip-book1-css';
      st.textContent = '#gip-book1{max-width:1060px;margin:28px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif}#gip-book1 .bk{display:flex;gap:22px;align-items:center;border:1px solid #dbe3ee;border-radius:18px;background:#fff;padding:20px;box-shadow:0 8px 24px rgba(15,42,74,.08);color:#0f172a}#gip-book1 img{width:150px;height:auto;border-radius:8px;box-shadow:0 6px 16px rgba(0,0,0,.18);flex:0 0 auto}#gip-book1 small{color:#B45309;font-weight:800;letter-spacing:.06em}#gip-book1 h2{margin:6px 0 6px;font-size:24px;line-height:1.35}#gip-book1 p{margin:0 0 12px;color:#475569;line-height:1.65}#gip-book1 .bt{display:flex;flex-wrap:wrap;gap:8px}#gip-book1 .bt a{display:inline-block;border-radius:999px;padding:10px 18px;font-weight:800;text-decoration:none;font-size:15px}#gip-book1 .b1{background:#0F2A4A;color:#FDE68A}#gip-book1 .b2{border:1px solid #0F2A4A;color:#0F2A4A}@media(max-width:560px){#gip-book1 .bk{flex-direction:column;text-align:center}#gip-book1 .bt{justify-content:center}#gip-book1 h2{font-size:20px}}';
      D.head.appendChild(st); }
    var c = D.createElement('section'); c.id = 'gip-book1'; c.setAttribute('aria-label', '대표 도서');
    c.innerHTML = '<div class="bk"><img src="https://baroapp.kr/brand/books/ai-survival-300.webp" alt="『AI 활용해야 살아남는다』 표지" width="150" height="222" loading="lazy" decoding="async">' +
      '<div><small>BOOK STORE · 대표 도서</small><h2>『AI 활용해야 살아남는다』</h2><p>단순 질문자에서 AI 지휘자로 올라서는 생존 설계도<br>조찬우 지음 · 국회일보사</p>' +
      '<div class="bt"><a class="b1" href="' + STORE + '">BOOK STORE에서 보기 →</a><a class="b2" href="' + STORE + '">다른 책 모두 보기</a></div></div></div>';
    hid[0].parentNode.insertBefore(c, hid[0]);
    D.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return; var t = D.getElementById(a.getAttribute('href').slice(1)); if (t && t.getAttribute('data-gip-books-off')) { e.preventDefault(); c.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, true);
  }
  window.__gipBooksOff = !/gip-reserve/.test(location.pathname);

  /* v1.2 (2026-12-13): 카페24·가비아 참고 — 위쪽 공지 띠, 마지막 '무료로 시작' 띠(사실 기반 신뢰 표시) */
  var NOTES = ['구독은 해지 언제든, 위약금 없이 — 결제 전에 가격·범위를 먼저 안내합니다',
               '무엇을 찾을지 막막하다면 위쪽 <b>🔍 찾기</b>에서 24개 서비스를 한 번에 찾아보세요',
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
      '<div class="tr"><span>운영 국회일보사</span><span>사업자등록번호 868-15-02223</span><span>출판사 신고 제2026-000457호</span><span>대표 조찬우 · 1997년 데일리머니 창간 발행인</span></div><div class="tr" style="margin-top:8px"><span>대표전화 02-783-3114 / 02-783-5114</span><span>상품개발실 02-782-7114</span><span>제휴·협력 02-783-7373</span><span>소비자 불만 신고 02-783-2999</span><span>해외 협력 02-783-3353</span><span>news@dailypress.co.kr</span></div></div>';
    f.parentNode.insertBefore(e, f);
  }

  /* v1.3 (2026-12-14): 카페24·가비아식 오른쪽 퀵메뉴 — 24개 홈 배너를 오른쪽에 항상 띄움(예전 레일 대체) */
  var CTS = [['대표전화','02-783-3114'],['대표전화','02-783-5114'],['상품개발실','02-782-7114'],['제휴·협력','02-783-7373'],['소비자 불만','02-783-2999'],['해외 협력','02-783-3353']], MAIL = 'news@dailypress.co.kr';
  var QCSS = '#gip-qm{display:block!important;flex-direction:column;position:fixed;right:12px;top:50%;transform:translateY(-50%);z-index:8990;width:184px;box-sizing:border-box;background:#fff;border:1px solid #dbe3ee;border-radius:18px;box-shadow:0 10px 30px rgba(15,42,74,.16);font-family:"Noto Sans KR",system-ui,sans-serif;overflow:hidden}' +
    '#gip-qm .qh{display:flex!important;align-items:center;justify-content:space-between;background:#0F2A4A;color:#FDE68A;padding:9px 12px;font:800 13.5px/1.2 "Noto Sans KR",system-ui,sans-serif}#gip-qm .qh small{color:#cbd5e1;font-weight:600;font-size:11.5px}' +
    '#gip-qm>*{box-sizing:border-box;width:100%}#gip-qm ul{list-style:none;margin:0;padding:6px;max-height:min(560px,calc(100vh - 340px));overflow-y:auto;scrollbar-width:thin}#gip-qm li a{display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:10px;color:#0f172a;text-decoration:none;font-size:13px;font-weight:600;line-height:1.25}' +
    '#gip-qm li a:hover,#gip-qm li a:focus-visible{background:#F1F5F9;outline:none}#gip-qm li a[aria-current]{background:#FFFBEB;box-shadow:inset 3px 0 0 #B45309}#gip-qm li img{width:24px;height:24px;border-radius:7px;flex:0 0 auto;background:#f1f5f9}' +
    '#gip-qm li span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#gip-qm .qf{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #e2e8f0}#gip-qm .qf button{border:0;background:#fff;padding:9px 0;font:700 12.5px "Noto Sans KR",system-ui,sans-serif;color:#0F2A4A;cursor:pointer}#gip-qm .qf button+button{border-left:1px solid #e2e8f0}#gip-qm .qf button:hover{background:#F8FAFC}' +
    '@media(min-width:761px) and (max-width:1279px){#gip-qm{width:62px}#gip-qm .qh{justify-content:center;padding:8px 4px;font-size:11.5px}#gip-qm .qh small,#gip-qm li span{display:none}#gip-qm li a{justify-content:center;padding:5px}#gip-qm li img{width:28px;height:28px}#gip-qm .qf{grid-template-columns:1fr}#gip-qm .qf button+button{border-left:0;border-top:1px solid #e2e8f0}html.gqm-on body{padding-right:74px!important}}' +
    '@media(min-width:1280px){html.gqm-on body{padding-right:200px!important}}' +
    '@media(max-width:760px){#gip-qm{top:auto;bottom:86px;right:10px;transform:none;width:auto;border-radius:999px}#gip-qm ul,#gip-qm .qf{display:none}#gip-qm .qh{cursor:pointer;border-radius:999px;padding:10px 14px}#gip-qm .qh small{display:none}' +
    '#gip-qm.sheet{left:10px;right:10px;bottom:76px;border-radius:18px;display:flex!important;flex-direction:column;z-index:9600}#gip-qm.sheet .qh{border-radius:0;justify-content:space-between}#gip-qm.sheet ul{width:auto;box-sizing:border-box}#gip-qm.sheet .qf{width:100%}#gip-qm.sheet ul{display:grid;grid-template-columns:1fr 1fr;max-height:55vh}#gip-qm.sheet .qf{display:grid}#gip-qm.sheet .qh small{display:inline}}' +
    '#gip-qm .qc{border-top:1px solid #e2e8f0;padding:6px 10px 8px;background:#F8FAFC}#gip-qm .qc b{display:block;font-size:11.5px;color:#B45309;margin:0 0 3px}#gip-qm .qc a{display:flex;justify-content:space-between;gap:6px;font-size:11.5px;line-height:1.55;color:#0f172a;text-decoration:none}#gip-qm .qc a span{color:#64748b}#gip-qm .qc a:hover strong{color:#1D4ED8}#gip-qm .qc .qm{display:block;text-align:center;font-weight:700;margin-top:2px;color:#0F2A4A}#gip-qm .qci{display:none}' +
    '@media(min-width:761px) and (max-width:1279px){#gip-qm .qc{display:none}#gip-qm .qci{display:block;text-align:center;padding:7px 0;border-top:1px solid #e2e8f0;font-size:18px;text-decoration:none}}@media(max-width:760px){#gip-qm .qc{display:none}#gip-qm.sheet .qc{display:grid;grid-template-columns:1fr 1fr;column-gap:12px}#gip-qm.sheet .qc b,#gip-qm.sheet .qc .qm{grid-column:1/-1}}' +
    'html.gqm-on #gbr{display:none!important}html.gqm-on body .cx-rail{right:auto!important}@media print{#gip-qm{display:none!important}}';
  function quick() {
    if (D.getElementById('gip-qm')) return;
    var src = D.querySelectorAll('#gbr .gbr-a'), items = [];
    [].forEach.call(src, function (a) { var im = a.querySelector('img'), b = a.querySelector('.gbr-tx b'); items.push([a.getAttribute('href'), im ? im.getAttribute('src') : '', b ? b.textContent : '', a.hasAttribute('aria-current')]); });
    if (!items.length) HM.forEach(function (m) { items.push([m[1], '', m[0], location.href.indexOf(m[1].replace(/\/$/, '')) === 0]); });
    if (!items.length) return;
    var st = D.createElement('style'); st.id = 'gip-qm-css'; st.textContent = QCSS; D.head.appendChild(st);
    var q = D.createElement('nav'); q.id = 'gip-qm'; q.setAttribute('aria-label', 'GIP 패밀리 ' + items.length + '곳 바로가기');
    var h = '<div class="qh" role="button" tabindex="0" aria-label="GIP 패밀리 목록 열기·닫기">GIP 24 <small>패밀리 바로가기</small></div><ul>';
    items.forEach(function (it) { h += '<li><a href="' + it[0].replace(/"/g, '&quot;') + '" title="' + it[2].replace(/"/g, '&quot;') + '"' + (it[3] ? ' aria-current="page"' : '') + '>' + (it[1] ? '<img src="' + it[1].replace(/"/g, '&quot;') + '" alt="" width="24" height="24" loading="lazy" decoding="async">' : '') + '<span>' + it[2].replace(/[<>&]/g, '') + '</span></a></li>'; });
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
  function go() { books(); build(); note(); sweep(); setTimeout(quick, 600); setTimeout(endBand, 2500); [1500, 3500, 7000, 12000].forEach(function (ms) { setTimeout(function () { books(); sweep(); }, ms); }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { setTimeout(go, 1200); }); else setTimeout(go, 1200);
})();
