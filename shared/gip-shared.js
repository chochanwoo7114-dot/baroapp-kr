/* GIP 공통 레이어 — 39개 홈페이지가 모두 이 파일 하나를 읽습니다.
   여기를 고치면 24곳이 동시에 바뀝니다. (호스팅: https://baroapp.kr/shared/gip-shared.js)
   v1 2026-12-08: 24개국 언어 선택(번역 연결) + 상단 패밀리 띠 24곳 동기화
   v1.1 2026-12-08: 우측 '긴급 보안 경보' 카드
   v1.2 2026-12-08: 우측 카드 → GIP GUARD CORE 자체 방화벽 홍보(gipax.kr/guard#gg-core)
   v1.3 2026-12-08: GIP GUARD 전용 도메인 이전 → 링크 https://gipguard.kr/#gg-core
   v1.4~1.6 2026-12-08: 바탕색 패밀리 배너 26곳 공통 목록(GIP 지주·Q-LENS·바로앱·핀게임 추가, 보안관 중복 제외) — 본문 배너 + 우측 레일 24곳 동일, 클릭 시 해당 홈페이지 이동 */
(function () {
  if (window.__gipShared) return; window.__gipShared = 'v1.1';
  var SITES = [
    ["GIP 지주", "https://globalinvestpartner.com/"],
    ["인텔코어", "https://intelcore.kr/"],
    ["큐렌즈", "https://intelcore.kr/qlens"],
    ["상한가 레이더", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=상한가 레이더"],
    ["주식도장", "https://stockdojo.kr/"],
    ["메가섹터", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=메가섹터"],
    ["GIP 터미널", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=GIP TERMINAL"],
    ["오분경제", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=오분경제"],
    ["GIP 모닝", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=GIP MORNING"],
    ["직설 PLUS", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=직설 PLUS"],
    ["ALL-ACCESS", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS"],
    ["CLUB 1997", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=CLUB 1997"],
    ["뉴스엔진", "https://newsengineai.com/"],
    ["미디어·IR", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=Media IR"],
    ["GIP 프레스", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=GIP PRESS"],
    ["GIP 북스", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=GIP BOOKS"],
    ["마이이북스토어", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=마이이북스토어"],
    ["전자책 공장", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=전자책 공장"],
    ["바로앱", "https://baroapp.kr/"],
    ["핀게임", "https://www.fingame.kr/"],
    ["키즈머니", "https://kidsmoneyai.com/"],
    ["보조24", "https://bojo24.co.kr/"],
    ["정책자금", "https://policyfund.co.kr/"],
    ["나홀로사장", "https://intelcore.kr/solo/"],
    ["비즈오토", "https://bizauto.co.kr/"],
    ["GIP-AITX", "https://www.gipax.kr/"],
    ["에이전트빌드", "https://www.gipax.kr/agentbuild"],
    ["에이전트옵스", "https://www.gipax.kr/agentops"],
    ["바이브빌드", "https://www.gipax.kr/vibe"],
    ["마이크로사스", "https://www.gipax.kr/saas"],
    ["브랜드랩", "https://www.gipax.kr/d2c"],
    ["콘텐츠팩토리", "https://www.gipax.kr/content"],
    ["먼슬리크루", "https://www.gipax.kr/crew"],
    ["렌즈 AI", "https://www.gipax.kr/lens"],
    ["크리에이터스쿨", "https://www.gipax.kr/creator"],
    ["니치랩", "https://www.gipax.kr/niche"],
    ["GIP PROVEN", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=GIP PROVEN"],
    ["K-메디투어", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=K-메디투어"],
    ["삶의 신호", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=삶의 신호"]
  ];
  window.GIP_SITES = SITES;
  // 24개국 → 번역 언어
  var COUNTRIES = [
    ['🇰🇷','한국','ko'],['🇺🇸','USA','en'],['🇬🇧','UK','en'],['🇯🇵','日本','ja'],['🇨🇳','中国','zh-CN'],['🇭🇰','香港','zh-TW'],
    ['🇸🇬','Singapore','en'],['🇮🇳','भारत','hi'],['🇨🇦','Canada','en'],['🇦🇺','Australia','en'],['🇩🇪','Deutschland','de'],['🇫🇷','France','fr'],
    ['🇮🇹','Italia','it'],['🇪🇸','España','es'],['🇨🇭','Schweiz','de'],['🇻🇳','Việt Nam','vi'],['🇮🇩','Indonesia','id'],['🇹🇭','ไทย','th'],
    ['🇹🇼','台灣','zh-TW'],['🇧🇷','Brasil','pt'],['🇲🇽','México','es'],['🇦🇪','الإمارات','ar'],['🇸🇦','السعودية','ar'],['🇿🇦','South Africa','en']
  ];
  var onProxy = /\.translate\.goog$/.test(location.hostname);
  function origin() {
    if (!onProxy) return { host: location.hostname, path: location.pathname, search: location.search };
    var h = location.hostname.replace(/\.translate\.goog$/, '').replace(/--/g, '\u0000').replace(/-/g, '.').replace(/\u0000/g, '-');
    var q = location.search.replace(/[?&]_x_tr_[^&]*/g, '').replace(/^&/, '?');
    return { host: h, path: location.pathname, search: q };
  }
  function tr(lang) {
    var o = origin();
    if (lang === 'ko') return 'https://' + o.host + o.path + o.search;
    var h = o.host.replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog';
    var sep = o.search ? '&' : '?';
    return 'https://' + h + o.path + o.search + sep + '_x_tr_sl=ko&_x_tr_tl=' + lang + '&_x_tr_hl=' + lang + '&_x_tr_pto=wapp';
  }
  function css() {
    if (document.getElementById('gip-shared-css')) return;
    var st = document.createElement('style'); st.id = 'gip-shared-css';
    st.textContent = '#gip-lang{position:fixed;top:10px;right:12px;z-index:2147483000;font:600 13px/1.3 "Noto Sans KR",system-ui,sans-serif}' +
      '#gip-lang>button{min-height:36px;padding:0 12px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:#0A1E37;color:#fff;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.18)}' +
      '#gip-lang>button:focus-visible,#gip-lang a:focus-visible{outline:3px solid #F3D98B;outline-offset:2px}' +
      '#gip-lang-panel{position:fixed;left:50%;top:72px;transform:translateX(-50%);white-space:normal;text-align:left;width:min(560px,92vw);max-height:70vh;overflow:auto;background:#fff;color:#111827;border:1px solid #e5e7eb;border-radius:14px;padding:14px;box-shadow:0 18px 40px rgba(0,0,0,.18)}' +
      '#gip-lang-panel[hidden]{display:none}#gip-lang-panel h2{margin:0 0 4px;font-size:15px;color:#0A1E37}#gip-lang-panel p{margin:0 0 10px;font-size:12px;color:#4b5563}' +
      '#gip-lang-panel ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}' +
      '#gip-lang-panel a{display:flex;gap:8px;align-items:center;min-height:40px;padding:0 10px;border:1px solid #e5e7eb;border-radius:10px;color:#111827;text-decoration:none}' +
      '#gip-lang-panel a:hover{border-color:#0A1E37;background:#f8fafc}#gip-lang-panel a[aria-current]{border-color:#B8902F;background:#fffaf0}' +
      '#gip-lang.in-nav{position:relative;top:auto;right:auto;display:inline-flex;margin-left:8px}#gip-lang.in-nav>button{min-height:28px;padding:0 10px;font-size:12px;background:#B8902F;color:#0A1E37;border:0;box-shadow:none;font-weight:800}' +
      '@media(max-width:600px){#gip-lang:not(.in-nav){top:auto;bottom:84px;right:10px}#gip-lang-panel{top:60px}}' +
      '@media print{#gip-lang{display:none}}';
    document.head.appendChild(st);
  }
  function langBar() {
    if (document.getElementById('gip-lang')) return;
    css();
    var cur = (new URLSearchParams(location.search).get('_x_tr_tl')) || 'ko';
    var box = document.createElement('div'); box.id = 'gip-lang';
    var btn = document.createElement('button'); btn.type = 'button'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'gip-lang-panel');
    btn.textContent = '🌐 24개국 언어';
    var pan = document.createElement('div'); pan.id = 'gip-lang-panel'; pan.hidden = true; pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-label', '24개국 언어 선택');
    var html = '<h2>24개국 언어로 보기</h2><p>나라를 고르면 이 페이지를 그 나라 언어로 바로 번역해 보여 드립니다(자동 번역).</p><ul>';
    COUNTRIES.forEach(function (c) {
      html += '<li><a href="' + tr(c[2]) + '" lang="' + c[2] + '"' + (c[2] === cur ? ' aria-current="true"' : '') + '><span aria-hidden="true">' + c[0] + '</span><span>' + c[1] + '</span></a></li>';
    });
    pan.innerHTML = html + '</ul>';
    btn.addEventListener('click', function () { var o = pan.hidden; pan.hidden = !o; btn.setAttribute('aria-expanded', String(o)); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pan.hidden) { pan.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); } });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) { pan.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
    box.appendChild(btn); box.appendChild(pan); var nav = document.querySelector('nav.gip-family'); if (nav) { box.className = 'in-nav'; nav.appendChild(box); } else document.body.appendChild(box);
  }
  function syncStrip() {
    var nav = document.querySelector('nav.gip-family'); if (!nav) return;
    var o = origin(), here = ('https://' + o.host + o.path).replace(/\/$/, '').replace(/\.html$/, '');
    var html = '<strong>GIP FAMILY 39</strong>';
    SITES.forEach(function (s) {
      var u = s[1].replace(/\/$/, ''), curr = (u === here || u === here.replace('://gipax.kr', '://www.gipax.kr'));
      html += '<a href="' + s[1] + '"' + (curr ? ' aria-current="page"' : '') + '>' + s[0] + '</a>';
    });
    nav.innerHTML = html;
    try { var ft = document.querySelector('body > footer, footer'); if (ft && ft.parentNode) { if (nav.nextElementSibling !== ft) ft.parentNode.insertBefore(nav, ft); } else if (nav.parentNode !== document.body || document.body.lastElementChild !== nav) document.body.appendChild(nav); nav.setAttribute('data-pos','bottom'); } catch (e) {}
    if (!document.getElementById('gip-family39-css')) { var fs = document.createElement('style'); fs.id = 'gip-family39-css'; fs.textContent = 'html body nav.gip-family{position:static!important;top:auto!important;margin-top:24px!important;display:flex!important;flex-wrap:wrap!important;white-space:normal!important;overflow:visible!important;height:auto!important;max-height:none!important;justify-content:center!important;align-items:center;gap:4px 6px!important;padding:6px 8px!important;scroll-snap-type:none!important}html body nav.gip-family>*{flex:0 0 auto}html body nav.gip-family a{min-height:26px!important;padding:0 6px!important}html body nav.gip-family strong{position:static!important;box-shadow:none!important;width:100%;justify-content:center}html body nav.gip-family::after{display:none!important}'; document.head.appendChild(fs); }
  }

  // 우측 긴급 보안 경보 카드 (닫으면 이 탭에서는 작은 버튼으로 접힘)
  function alertCard() {
    if (document.getElementById('gip-alert')) return;
    var onGuard = /(^|\.)gipguard\.kr$/.test(location.hostname) || /guard\.html$/.test(location.pathname);
    var href = onGuard ? '#gg-core' : 'https://gipguard.kr/#gg-core';
    var st = document.createElement('style'); st.id = 'gip-alert-css';
    st.textContent =
      '#gip-alert,#gip-alert *{box-sizing:border-box}#gip-alert{position:fixed;right:16px;bottom:104px;z-index:2147482990;width:236px;font:500 14px/1.45 "Noto Sans KR",system-ui,sans-serif;color:#FEE2E2;background:#1A0B12;border:1px solid #DC2626;border-radius:16px;box-shadow:0 14px 34px rgba(0,0,0,.35);padding:14px 14px 12px}' +
      '#gip-alert a.ga-go{display:block;color:#FEE2E2;text-decoration:none}' +
      '#gip-alert .ga-t{display:flex;align-items:center;gap:7px;font:800 12px/1.2 system-ui,sans-serif;letter-spacing:.06em;color:#FCA5A5;margin:0 0 6px}' +
      '#gip-alert .ga-t i{width:9px;height:9px;border-radius:50%;background:#EF4444;box-shadow:0 0 0 0 rgba(239,68,68,.7);animation:gaP 1.6s infinite}' +
      '@keyframes gaP{70%{box-shadow:0 0 0 9px rgba(239,68,68,0)}100%{box-shadow:0 0 0 0 rgba(239,68,68,0)}}' +
      '@media(prefers-reduced-motion:reduce){#gip-alert .ga-t i{animation:none}}' +
      '#gip-alert b{display:block;color:#fff;font-size:15.5px;line-height:1.35;margin-bottom:4px;word-break:keep-all}' +
      '#gip-alert .ga-s{display:block;font-size:13px;color:#FECACA;word-break:keep-all}' +
      '#gip-alert .ga-c{display:inline-flex;align-items:center;min-height:36px;margin-top:10px;padding:0 14px;border-radius:999px;background:#B91C1C;color:#fff;font-weight:800;font-size:13.5px}' +
      '#gip-alert button.ga-x{position:absolute;top:6px;right:6px;width:28px;height:28px;border:0;border-radius:50%;background:transparent;color:#FCA5A5;font-size:18px;line-height:1;cursor:pointer}' +
      '#gip-alert button.ga-x:hover,#gip-alert button.ga-x:focus-visible{background:#3B1219;color:#fff}' +
      '#gip-alert.mini{width:auto;padding:0;border-radius:999px}#gip-alert.mini .ga-full,#gip-alert.mini .ga-x{display:none}' +
      '#gip-alert .ga-pill{display:none;align-items:center;gap:7px;min-height:40px;padding:0 14px;font:800 13px/1 system-ui,sans-serif;color:#fff}' +
      '#gip-alert.mini .ga-pill{display:inline-flex}' +
      '@media(max-width:600px){#gip-alert{right:10px;bottom:150px;width:auto;padding:0;border-radius:999px}#gip-alert .ga-full,#gip-alert .ga-x{display:none}#gip-alert .ga-pill{display:inline-flex}}' +
      '@media print{#gip-alert{display:none}}';
    document.head.appendChild(st);
    var box = document.createElement('aside');
    box.id = 'gip-alert'; box.setAttribute('aria-label', '긴급 보안 경보');
    box.innerHTML =
      '<a class="ga-go" href="' + href + '"><span class="ga-full"><span class="ga-t"><i aria-hidden="true"></i>긴급 보안 경보</span>' +
      '<b>해킹으로 대기업 공장 15곳이 멈췄습니다</b>' +
      '<span class="ga-s">LG에너지솔루션 전 세계 생산 중단(12/6). 우리 회사는 GIP 자체 개발 방화벽 <b style="display:inline;font-size:inherit;color:#5EEAD4">GIP GUARD CORE</b>로 먼저 막으세요. 월 6.9만 원부터.</span>' +
      '<span class="ga-c">GUARD CORE 보기 →</span></span>' +
      '<span class="ga-pill"><span class="ga-t" style="margin:0"><i aria-hidden="true"></i></span>보안관 방화벽</span></a>' +
      '<button type="button" class="ga-x" aria-label="경보 카드 접기">×</button>';
    document.body.appendChild(box);
    var mini = false; try { mini = sessionStorage.getItem('gipAlertMini') === '1'; } catch (e) {}
    if (mini) box.classList.add('mini');
    // 오른쪽 가장자리에 고정된 다른 요소(패밀리 레일 등)가 있으면 그 왼쪽으로 비켜 섭니다
    function place() {
      if (innerWidth <= 600) { box.style.right = ''; return; }
      var r = document.getElementById('gbr'), w = 0;
      if (r && r.offsetWidth && getComputedStyle(r).position === 'fixed') { var cw = document.documentElement.clientWidth || innerWidth, b = r.getBoundingClientRect(); if (b.right > cw - 24) w = cw - b.left; }
      box.style.right = (w ? w + 10 : 16) + 'px';
    }
    place(); setTimeout(place, 1200); setTimeout(place, 3000); addEventListener('resize', place);
    box.querySelector('.ga-x').addEventListener('click', function () {
      box.classList.add('mini'); try { sessionStorage.setItem('gipAlertMini', '1'); } catch (e) {}
    });
  }

  // 바탕색 패밀리 배너 26곳 (v1.6) — 본문 배너 + 우측 레일 공통 목록. 여기 한 곳만 고치면 24개 홈페이지가 함께 바뀝니다.
  var GBW_CSS = ".gbw{max-width:2400px;margin:64px auto;padding:0 12px;font-family:inherit}.gbw h2{margin:0 0 6px;font-size:30px;font-weight:900;line-height:1.3}.gbw>p{margin:0 0 18px;color:#5b6472;font-size:14px}.gbw ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}.gbw li{margin:0}.gbw a{position:relative;display:flex;flex-direction:column;justify-content:space-between;min-height:auto;aspect-ratio:5/3;padding:11px 14px 10px;border-radius:16px;background-color:var(--b1);color:#fff;text-decoration:none;overflow:visible;text-shadow:0 1px 2px rgba(0,0,0,.25);box-shadow:0 2px 8px rgba(0,0,0,.12);transition:transform .15s,box-shadow .15s}.gbw a:hover,.gbw a:focus-visible{transform:translateY(-3px);box-shadow:0 8px 20px rgba(0,0,0,.22)}.gbw a:focus-visible{outline:3px solid var(--b2);outline-offset:2px}.gbw .en{display:block;font-size:17px;font-weight:900;letter-spacing:.06em;color:var(--b2);line-height:1.2}.gbw .ko{display:block;margin-top:2px;font-size:30px;font-weight:900;line-height:1.25;word-break:keep-all}.gbw .ds{display:block;font-size:15px;line-height:1.35;opacity:.95;margin-top:4px;font-weight:600;word-break:keep-all}.gbw .go{font-size:14px;font-weight:800;margin-top:6px;color:var(--b2)}.gbw .now{position:absolute;right:10px;bottom:10px;font-size:10px;font-weight:800;background:var(--b2);color:var(--b1);padding:2px 7px;border-radius:999px}@media (max-width:1000px){.gbw ul{grid-template-columns:repeat(4,minmax(0,1fr))}}@media (max-width:760px){.gbw ul{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width:540px){.gbw ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.gbw a{min-height:128px;aspect-ratio:auto;padding:12px 11px 10px}.gbw .ds{font-size:12.5px}.gbw .go{font-size:12px}.gbw .en{font-size:12.5px}.gbw .ko{font-size:20px}}@media (prefers-reduced-motion:reduce){.gbw a{transition:none}.gbw a:hover{transform:none}}html body .gbw.gbw-row{display:block!important;max-width:2400px!important;width:auto!important;margin:44px auto!important;padding:0 12px!important;box-sizing:border-box!important;border:0!important;background:none!important;min-height:0!important}.gbw .gbw-k{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-size:20px;font-weight:900;color:inherit}.gbw .gbw-k small{font-size:13px;font-weight:700;opacity:.6}@media (min-width:1200px){html body .gbw.gbw-row{padding:0 44px!important}}@media (max-width:540px){html body .gbw.gbw-row{margin:30px auto!important;padding:0 14px!important}.gbw .gbw-k{font-size:17px}}.gbw a{align-items:center;text-align:center}.gbw a>span:first-child{display:flex;flex-direction:column;align-items:center}.gbw .mk{display:flex;align-items:center;justify-content:center;width:78px;height:78px;margin:0 auto 6px;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.35),0 3px 10px rgba(0,0,0,.3);flex:none;opacity:1}.gbw .mk img{width:62px;height:62px;object-fit:contain;display:block;filter:contrast(1.1) saturate(1.2);image-rendering:auto}.gbw .mk b{font:900 18px/1 inherit;color:var(--b1);letter-spacing:.02em;text-shadow:none}.gbw .go{margin-top:6px}html body .gbw .now{top:10px;right:10px;bottom:auto}@media (max-width:1500px){.gbw .ko{font-size:26px}.gbw .ds{font-size:14px}}@media (max-width:540px){.gbw .mk{width:56px;height:56px;margin-bottom:6px}.gbw .mk img{width:44px;height:44px}.gbw .mk b{font-size:13px}.gbw .ko{font-size:20px}.gbw .ds{font-size:12.5px}}";
  var GBR_CSS = "html body .gbr{position:fixed!important;right:6px;top:50%;transform:translateY(-50%);z-index:70;display:flex;flex-direction:column;gap:6px;width:54px;max-height:calc(100vh - 200px);margin:0;padding:6px;box-sizing:border-box;background:rgba(255,255,255,.95);border:1px solid rgba(15,23,42,.12);border-radius:16px;box-shadow:0 8px 24px rgba(15,23,42,.18);font-family:inherit;color:#0F172A;text-align:left}html body .gbr.open{width:244px}.gbr *{box-sizing:border-box}html body .gbr button{font-family:inherit;cursor:pointer;margin:0;line-height:1.1}.gbr-hd{display:flex;flex-direction:column;gap:4px;flex:none}.gbr.open .gbr-hd{flex-direction:row}html body .gbr-tg{width:100%;padding:6px 0;border:0;border-radius:10px;background:#1E1B4B;color:#fff;font-size:11px;font-weight:900}.gbr.open .gbr-tg{flex:1;font-size:13px;padding:8px}html body .gbr-all{display:none;border:0;border-radius:10px;background:#F59E0B;color:#1E1B4B;font-size:12px;font-weight:900;padding:8px 10px;white-space:nowrap}.gbr.open .gbr-all{display:block}html body .gbr-ls{list-style:none!important;margin:0!important;padding:0 2px 0 0!important;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:5px;scrollbar-width:thin;min-height:0}html body .gbr-ls li{margin:0!important;padding:0!important;display:flex;align-items:center;gap:4px;list-style:none!important}html body .gbr-ls li::before{display:none!important}html body .gbr-a{display:flex;align-items:center;gap:8px;flex:1;min-width:0;text-decoration:none!important;border-radius:999px;color:#fff!important;padding:0}.gbr.open .gbr-a{background:var(--bg,var(--c));padding:4px 8px 4px 4px;border-radius:12px}.gbr-mk{flex:none;width:38px;height:38px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 0 0 2px var(--c);transition:transform .15s}.gbr-mk img{width:30px;height:30px;object-fit:contain;display:block}.gbr-mk b{font-size:12px;font-weight:900;color:var(--c)}html body .gbr:not(.open) .gbr-a{background:var(--bg,var(--c));border-radius:12px;padding:3px;justify-content:center}.gbr:not(.open) .gbr-mk{width:34px;height:34px;box-shadow:0 0 0 2px rgba(255,255,255,.9)}.gbr:not(.open) .gbr-mk img{width:27px;height:27px}.gbr:not(.open) .gbr-a[aria-current] .gbr-mk{box-shadow:0 0 0 3px #F59E0B}.gbr-tx{display:none;min-width:0;line-height:1.15}.gbr.open .gbr-tx{display:flex;flex-direction:column}.gbr-tx b{font-size:14px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gbr-tx small{font-size:10.5px;font-weight:700;opacity:.88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html body .gbr-sv{display:none;flex:none;width:36px;height:36px;border:1px solid rgba(15,23,42,.15);border-radius:10px;background:#fff;color:#1E1B4B;font-size:10.5px;font-weight:900;padding:0}.gbr.open .gbr-sv{display:block}.gbr-sv:hover{background:#EEF2FF}.gbr-a:hover .gbr-mk,.gbr-a:focus-visible .gbr-mk{transform:scale(1.08)}.gbr-a[aria-current] .gbr-mk{box-shadow:0 0 0 3px #F59E0B}html body .gbr a:focus-visible,html body .gbr button:focus-visible{outline:3px solid #6366F1!important;outline-offset:2px}html.gbr-on body .cx-rail{right:68px!important}html.gbr-open body .cx-rail{right:258px!important}.gbr-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483000;background:#1E1B4B;color:#fff;padding:10px 16px;border-radius:999px;font-size:14px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.25);max-width:90vw;pointer-events:none}@media (min-width:761px){html.gbr-on body{padding-right:66px!important}html.gbr-open body{padding-right:256px!important}}@media (max-width:760px){html body .gbr{right:4px;top:auto;bottom:84px;transform:none;max-height:calc(100vh - 170px)}html body .gbr:not(.open){width:auto;padding:4px}html body .gbr:not(.open) .gbr-ls{display:none}html body .gbr:not(.open) .gbr-tg{padding:8px 10px}html body .gbr.open{width:min(244px,calc(100vw - 16px))}html.gbr-on body .cx-rail{display:none!important}}@media (prefers-reduced-motion:reduce){.gbr-mk{transition:none}}@media print{html body .gbr{display:none!important}}";
  var FAM = [["https://globalinvestpartner.com/", "--b1:#0F2A4A;--b2:#FCD34D;background:repeating-linear-gradient(45deg,rgba(252,211,77,.16) 0 10px,transparent 10px 22px),#0F2A4A", "GIP", "GIP 지주", "24개 패밀리 관문", "https://baroapp.kr/brand/family/gip.webp"], ["https://www.gipax.kr/", "--b1:#1D4ED8;--b2:#FDE68A;background:repeating-linear-gradient(45deg,rgba(255,255,255,.10) 0 10px,transparent 10px 22px),#1D4ED8", "GIP-AITX", "일터새단장", "중소기업 AI 전환 본부", "https://baroapp.kr/brand/rail/gip-aitx.webp"], ["https://www.gipax.kr/crew", "--b1:#EA580C;--b2:#FFF7ED;background:radial-gradient(rgba(255,255,255,.20) 2px,transparent 2.5px) 0 0/16px 16px,#EA580C", "MONTHLY CREW", "단골제작소", "월 정액 디자인·영상·카피", "https://baroapp.kr/brand/rail/monthly-crew.webp"], ["https://www.gipax.kr/vibe", "--b1:#7C3AED;--b2:#EDE9FE;background:repeating-linear-gradient(90deg,rgba(255,255,255,.10) 0 2px,transparent 2px 18px),#7C3AED", "VIBE BUILD", "말로뚝딱", "코딩 없이 말로 앱 만들기", "https://baroapp.kr/brand/rail/vibe-build.webp"], ["https://www.gipax.kr/agentops", "--b1:#059669;--b2:#D1FAE5;background:linear-gradient(rgba(255,255,255,.10) 1px,transparent 1px) 0 0/20px 20px,linear-gradient(90deg,rgba(255,255,255,.10) 1px,transparent 1px) 0 0/20px 20px,#059669", "AGENT OPS", "척척일꾼", "AI가 일하고 사람은 승인", "https://baroapp.kr/brand/rail/agent-ops.webp"], ["https://www.gipax.kr/d2c", "--b1:#DB2777;--b2:#FCE7F3;background:repeating-radial-gradient(circle at 100% 100%,rgba(255,255,255,.12) 0 6px,transparent 6px 18px),#DB2777", "D2C LAB", "내상표가게", "AI로 운영하는 내 브랜드", "https://baroapp.kr/brand/rail/d2c-lab.webp"], ["https://www.gipax.kr/saas", "--b1:#2563EB;--b2:#DBEAFE;background:repeating-linear-gradient(-45deg,rgba(255,255,255,.10) 0 4px,transparent 4px 12px),#2563EB", "MICRO SAAS", "알짜앱가게", "작은 문제 하나 푸는 구독 앱", "https://baroapp.kr/brand/rail/micro-saas.webp"], ["https://www.gipax.kr/agentbuild", "--b1:#0D9488;--b2:#CCFBF1;background:linear-gradient(135deg,rgba(255,255,255,.12) 25%,transparent 25%) -12px 0/24px 24px,linear-gradient(225deg,rgba(255,255,255,.12) 25%,transparent 25%) -12px 0/24px 24px,#0D9488", "AGENT BUILD", "밤낮상담원", "업종별 24시간 AI 상담원", "https://baroapp.kr/brand/rail/agent-build.webp"], ["https://www.gipax.kr/creator", "--b1:#D97706;--b2:#FEF3C7;background:repeating-linear-gradient(0deg,rgba(255,255,255,.10) 0 2px,transparent 2px 14px),#D97706", "CREATOR SCHOOL", "경력 책방", "경력을 책·강의로", "https://baroapp.kr/brand/rail/creator-school.webp"], ["https://www.gipax.kr/niche", "--b1:#475569;--b2:#F1F5F9;background:conic-gradient(rgba(255,255,255,.12) 25%,transparent 0 50%,rgba(255,255,255,.12) 0 75%,transparent 0) 0 0/24px 24px,#475569", "NICHE LAB", "한우물기술소", "한 업종 전문 AI 도입", "https://baroapp.kr/brand/rail/niche-lab.webp"], ["https://www.gipax.kr/lens", "--b1:#0284C7;--b2:#E0F2FE;background:radial-gradient(circle at 85% 20%,rgba(255,255,255,.28) 0 28px,transparent 29px),radial-gradient(circle at 70% 80%,rgba(255,255,255,.14) 0 18px,transparent 19px),#0284C7", "LENS AI", "찰칵사진관", "AI 프로필·제품 사진", "https://baroapp.kr/brand/rail/lens-ai.webp"], ["https://www.gipax.kr/content", "--b1:#DC2626;--b2:#FEE2E2;background:repeating-linear-gradient(60deg,rgba(255,255,255,.10) 0 1px,transparent 1px 12px),repeating-linear-gradient(-60deg,rgba(255,255,255,.10) 0 1px,transparent 1px 12px),#DC2626", "CONTENT FACTORY", "콘텐츠방앗간", "블로그·SNS·영상 월 패키지", "https://baroapp.kr/brand/rail/content-factory.webp"], ["https://chochanwoo7114-dot.github.io/gip-reserve/", "--b1:#4F46E5;--b2:#E0E7FF;background:radial-gradient(circle,transparent 9px,rgba(255,255,255,.14) 10px,transparent 11px) 0 0/26px 26px,#4F46E5", "GIP BOOK STORE", "첫손님창구", "책·구독 사전 예약 센터", "https://baroapp.kr/brand/rail/gip-book-store.webp"], ["https://matgimai.com", "--b1:#0E7490;--b2:#CFFAFE;background:linear-gradient(45deg,rgba(255,255,255,.10) 25%,transparent 25% 75%,rgba(255,255,255,.10) 75%) 0 0/28px 28px,linear-gradient(45deg,rgba(255,255,255,.10) 25%,transparent 25% 75%,rgba(255,255,255,.10) 75%) 14px 14px/28px 28px,#0E7490", "MATGIM AI", "맡김", "믿고 맡기는 AI 비서", "https://baroapp.kr/brand/rail/matgim-ai.webp"], ["https://bizauto.co.kr", "--b1:#C2410C;--b2:#FFEDD5;background:repeating-radial-gradient(circle at 0 0,rgba(255,255,255,.12) 0 3px,transparent 3px 14px),#C2410C", "BIZAUTO", "일손덜기", "중소기업 업무 자동화", "https://baroapp.kr/brand/rail/bizauto.svg"], ["https://intelcore.kr", "--b1:#1E40AF;--b2:#BFDBFE;background:linear-gradient(160deg,rgba(255,255,255,.22) 0 30%,transparent 30%),linear-gradient(160deg,transparent 0 55%,rgba(255,255,255,.12) 55% 70%,transparent 70%),#1E40AF", "INTELCORE", "인텔코어", "경제 인텔리전스·투자 교육", "https://baroapp.kr/brand/rail/intelcore.webp"], ["https://intelcore.kr/solo", "--b1:#3730A3;--b2:#FDE68A;background:radial-gradient(ellipse at 50% 120%,rgba(255,255,255,.22) 0 45%,transparent 46%),#3730A3", "SOLO AI", "나홀로사장", "AI 1인 창조기업", "https://baroapp.kr/brand/rail/solo-ai.webp"], ["https://kidsmoneyai.com", "--b1:#E11D48;--b2:#FFE4E6;background:radial-gradient(rgba(255,255,255,.25) 1.5px,transparent 2px) 0 0/10px 10px,#E11D48", "KIDSMONEY", "용돈학교", "어린이 금융 아카데미", "https://baroapp.kr/brand/rail/kidsmoney.svg"], ["https://policyfund.co.kr", "--b1:#15803D;--b2:#DCFCE7;background:repeating-conic-gradient(from 0deg at 100% 0,rgba(255,255,255,.12) 0 6deg,transparent 6deg 14deg),#15803D", "POLICY FUND", "정책자금", "정부 지원금 길잡이", "https://baroapp.kr/brand/rail/policy-fund.svg"], ["https://newsengineai.com", "--b1:#6D28D9;--b2:#EDE9FE;background:linear-gradient(90deg,transparent 0 60%,rgba(255,255,255,.14) 60% 62%,transparent 62% 70%,rgba(255,255,255,.14) 70% 72%,transparent 72%),#6D28D9", "NEWSENGINE AI", "뉴스엔진", "언론 홍보·IR 엔진", "https://baroapp.kr/brand/rail/newsengine-ai.webp"], ["https://gipguard.kr/#gg-core", "--b1:#0B2A5C;--b2:#5EEAD4;background:repeating-linear-gradient(45deg,rgba(94,234,212,.10) 0 6px,transparent 6px 18px),#0B2A5C", "GIP GUARD CORE", "보안관 방화벽", "자체 개발 방화벽 · 월 6.9만~", "https://gipguard.kr/guard-mark-240.webp"], ["https://bojo24.co.kr/", "--b1:#1D4ED8;--b2:#CCFBF1;background:radial-gradient(circle at 90% 10%,rgba(45,212,191,.22) 0 30%,transparent 31%),#1D4ED8", "BOJO24", "보조24", "지원금·정책자금 무료 조회", "https://baroapp.kr/brand/rail/bojo24.png"], ["https://stockdojo.kr/", "--b1:#0F172A;--b2:#FDE4EA;background:repeating-linear-gradient(0deg,rgba(225,29,72,.10) 0 2px,transparent 2px 14px),#0F172A", "STOCKDOJO", "주식도장", "나만의 증권 리서치 · 투자 권유 아님", "https://baroapp.kr/brand/rail/stockdojo.svg"], ["https://intelcore.kr/qlens", "--b1:#0E6B58;--b2:#D1FAE5;background:radial-gradient(circle at 88% 12%,rgba(255,255,255,.18) 0 26%,transparent 27%),radial-gradient(circle at 8% 108%,rgba(255,255,255,.12) 0 30%,transparent 31%),#0E6B58", "Q-LENS", "큐렌즈", "정량 증권 분석 교육", "https://baroapp.kr/brand/family/qlens.webp"], ["https://baroapp.kr/", "--b1:#86198F;--b2:#FAE8FF;background:radial-gradient(rgba(255,255,255,.25) 2px,transparent 2.5px) 0 0/12px 12px,#86198F", "BARO APP", "바로앱", "설치 없는 앱 백화점", "https://baroapp.kr/brand/family/baroapp.webp"], ["https://www.fingame.kr/", "--b1:#9F1239;--b2:#FFE4E6;background:repeating-linear-gradient(90deg,rgba(255,255,255,.12) 0 10px,transparent 10px 22px),#9F1239", "FINGAME", "핀게임", "게임으로 금융 교육", "https://baroapp.kr/brand/family/fingame-mk.webp"], ["https://bizauto.co.kr/web", "--b1:#065F46;--b2:#D1FAE5;background:linear-gradient(135deg,rgba(255,255,255,.14) 0 22%,transparent 22% 50%,rgba(255,255,255,.08) 50% 72%,transparent 72%) 0 0/34px 34px,#065F46", "AI WEB STUDIO", "홈페이지·광고 제작", "39만 원부터 · 사진 1장 광고", "https://baroapp.kr/brand/rail/ai-web.svg"],
    ['https://www.gipax.kr/kbeauty', '--b1:#BE185D;--b2:#FCE7F3;background:radial-gradient(circle at 90% 10%,rgba(255,255,255,.25) 0 34px,transparent 35px),linear-gradient(135deg,#BE185D,#9D174D)', 'K-BEAUTY EXPORT', '뷰티수출관', 'K-뷰티 아마존·월마트 수출 대행', 'https://baroapp.kr/brand/rail/kbeauty.svg'],
    ['https://www.gipax.kr/meditour', '--b1:#0F766E;--b2:#CCFBF1;background:repeating-linear-gradient(90deg,rgba(255,255,255,.08) 0 2px,transparent 2px 18px),#0F766E', 'K-MEDITOUR', 'K-메디투어', '외국인 환자 맞이 병원 파트너', 'https://baroapp.kr/brand/rail/meditour.svg'],
    ['https://www.gipax.kr/dub', '--b1:#4338CA;--b2:#E0E7FF;background:radial-gradient(ellipse at 0 100%,rgba(255,255,255,.18) 0 40%,transparent 41%),#4338CA', 'GIPAX DUB', '다국어 영상', '영상 하나를 여러 나라 말로', 'https://baroapp.kr/brand/rail/dub.svg']];
  function famKey(u) { return String(u).replace(/^https?:\/\/(www\.)?/, '').split('#')[0].split('?')[0].replace(/\/$/, '').replace(/\.html$/, ''); }
  function famHere() { return location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/$/, '').replace(/\.html$/, '').replace(/\/index$/, ''); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
  function addCss(id, txt) { if (document.getElementById(id)) return; var st = document.createElement('style'); st.id = id; st.textContent = txt; document.head.appendChild(st); }
  // GIP 패밀리 색 배너 30곳 — 5개씩 6줄로 나눠 본문 곳곳에 고르게 배치
  function moreBanners() {
    var R = document.documentElement; if (R.getAttribute('data-gbw-spread')) return; R.setAttribute('data-gbw-spread', '1');
    if (!document.getElementById('gbw-css')) addCss('gbw-css-shared', GBW_CSS);
    if (!document.getElementById('gip-gap-style')) addCss('gip-gap-style', '.gbw .mk{margin-bottom:40px!important}.gbw a{height:auto!important;min-height:280px!important;aspect-ratio:auto!important;overflow:visible!important}@media (max-width:540px){.gbw .mk{margin-bottom:38px!important}.gbw a{min-height:236px!important}}');
    addCss('gbw-nav-css', 'html body .gbw nav.gbw-nav{display:block!important;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;width:auto!important;max-width:none!important;position:static!important}html body .gbw nav.gbw-nav a{margin:0!important;font-size:inherit!important;color:#fff!important;text-decoration:none!important;border:0!important}html body .gbw nav.gbw-nav li{margin:0!important;padding:0!important}');
    addCss('gbw-spread-css', 'html body section.gbw-row.gbw-sp{margin:40px auto!important}html body section.gbw-row.gbw-sp .gbw-k small{margin-left:6px;opacity:.7}');
    // 기존에 따로 들어가 있던 배너 줄은 모두 걷어 내고 같은 모양으로 다시 배치
    [].forEach.call(document.querySelectorAll('section.gbw-row'), function (x) { x.parentNode.removeChild(x); });
    var here = famHere(), N = FAM.length, PER = 5, groups = [];
    for (var g = 0; g < N; g += PER) groups.push(FAM.slice(g, g + PER));
    function row(list, gi) {
      var li = list.map(function (m) {
        var cur = famKey(m[0]) === here;
        return '<li><a href="' + esc(m[0]) + '" style="' + esc(m[1]) + '"' + (cur ? ' aria-current="page"' : '') + '>' +
          '<span><span class="mk"><img src="' + esc(m[5]) + '" alt="" width="62" height="62" loading="lazy" decoding="async"></span>' +
          '<span class="en">' + esc(m[2]) + '</span><b class="ko">' + esc(m[3]) + '</b><span class="ds">' + esc(m[4]) + '</span></span>' +
          '<span class="go">' + (cur ? '지금 보고 계신 곳' : '바로가기 →') + '</span>' + (cur ? '<span class="now">HERE</span>' : '') + '</a></li>';
      }).join('');
      var sec = document.createElement('section'), from = gi * PER + 1, to = gi * PER + list.length;
      var lab = 'GIP 패밀리 ' + N + '곳 중 ' + from + '–' + to;
      sec.className = 'gbw gbw-row gbw-sp'; sec.id = 'gip-banners-' + (gi + 1); sec.setAttribute('aria-label', lab);
      sec.innerHTML = '<p class="gbw-k">GIP 패밀리 <small>' + from + '–' + to + ' / ' + N + '곳</small></p><nav class="gbw-nav" aria-label="' + lab + '"><ul>' + li + '</ul></nav>';
      return sec;
    }
    // 끼워 넣을 자리: 바깥쪽 섹션(다른 섹션 안이 아닌 것) 중 블록 흐름에 있는 것
    var top0 = function (e) { return e.getBoundingClientRect().top + window.scrollY; };
    var ft = document.querySelector('footer');
    var cand = [].filter.call(document.querySelectorAll('section'), function (e) {
      if (e.parentElement && e.parentElement.closest('section')) return false;
      if (e.closest('header,footer,nav,aside,#gbr,dialog,[role=dialog],form')) return false;
      if (e.id === 'gip-axhq' || e.id === 'gip-fambanner') return false;
      var r = e.getBoundingClientRect(); if (r.height < 120 || r.width < 300) return false;
      var pd = getComputedStyle(e.parentElement).display; if (pd !== 'block' && pd !== 'flow-root' && pd !== 'contents') return false;
      return !e.closest('[hidden]') && getComputedStyle(e).position !== 'fixed';
    }).sort(function (x, y) { return top0(x) - top0(y); });
    var start = cand.length > 2 ? 2 : (cand.length ? 1 : 0); // 첫 화면(상단 박스·히어로) 다음부터
    var top = cand[start] ? top0(cand[start]) : 0, end = ft ? top0(ft) : document.documentElement.scrollHeight;
    var used = -1, placed = [];
    groups.forEach(function (list, gi) {
      var target = top + (end - top) * gi / groups.length, pick = null;
      for (var i = Math.max(start, used + 1); i < cand.length; i++) { if (top0(cand[i]) >= target - 40) { pick = i; break; } }
      var sec = row(list, gi);
      if (pick !== null) { cand[pick].parentNode.insertBefore(sec, cand[pick]); used = pick; }
      else if (ft) ft.parentNode.insertBefore(sec, ft); else document.body.appendChild(sec);
      placed.push(sec);
    });
    // 마지막 줄이 페이지 끝에 붙으면 우측 아래 알림 카드에 가리지 않도록 여백 확보
    var last = placed[placed.length - 1];
    setTimeout(function () {
      var al = document.getElementById('gip-alert'); if (!al || !al.getBoundingClientRect().height) return;
      var need = window.innerHeight - al.getBoundingClientRect().top + 24;
      placed.forEach(function (sec) {
        var r = sec.getBoundingClientRect(), d = document.documentElement.scrollHeight - (r.bottom + window.scrollY);
        if (d < need && !document.getElementById('gbw-spacer')) { var sp = document.createElement('div'); sp.id = 'gbw-spacer'; sp.setAttribute('aria-hidden', 'true'); sp.style.cssText = 'display:block;height:' + Math.ceil(need - d) + 'px'; sec.parentNode.insertBefore(sp, sec.nextSibling); }
      });
    }, 900);
  }
  // 우측 레일: 30곳 배너 모두 노출, 누르면 해당 홈페이지로 이동
  function rightRail() {
    var old = document.getElementById('gbr');
    if (old && old.getAttribute('data-shared') === '1') return;
    if (old) old.parentNode.removeChild(old);
    if (!document.getElementById('gbr-css')) addCss('gbr-css-shared', GBR_CSS);
    addCss('gbr-css-fix', 'html body .gbr .gbr-sv,html body .gbr .gbr-all{display:none!important}@media(max-width:760px){html.gbr-open body #gip-alert{display:none!important}}');
    var here = famHere(), el = document.createElement('aside');
    el.className = 'gbr'; el.id = 'gbr'; el.setAttribute('data-shared', '1'); el.setAttribute('aria-label', 'GIP 패밀리 ' + FAM.length + '곳 바로가기');
    var h = '<div class="gbr-hd"><button type="button" class="gbr-tg" aria-controls="gbr-ls"></button></div><ul class="gbr-ls" id="gbr-ls">';
    FAM.forEach(function (m) {
      var bg = (m[1].match(/background\s*:\s*([^;]+)/) || [])[1] || '', c1 = (m[1].match(/--b1\s*:\s*(#[0-9A-Fa-f]{3,8})/) || [])[1] || '#334155';
      var cur = famKey(m[0]) === here;
      h += '<li style="--c:' + c1 + (bg ? ';--bg:' + esc(bg) : '') + '"><a class="gbr-a" href="' + esc(m[0]) + '"' + (cur ? ' aria-current="page"' : '') + ' title="' + esc(m[3] + ' · ' + m[2] + ' — ' + m[4]) + '">' +
        '<span class="gbr-mk"><img loading="lazy" decoding="async" src="' + esc(m[5]) + '" alt="" width="30" height="30"></span>' +
        '<span class="gbr-tx"><b>' + esc(m[3]) + '</b><small>' + esc(m[2]) + '</small></span></a></li>';
    });
    el.innerHTML = h + '</ul>'; document.body.appendChild(el);
    var R = document.documentElement, tg = el.querySelector('.gbr-tg'), op;
    try { op = localStorage.getItem('gbr-open'); } catch (e) {}
    function set(o, keep) {
      el.classList.toggle('open', o); R.classList.toggle('gbr-open', o); tg.setAttribute('aria-expanded', o ? 'true' : 'false');
      tg.innerHTML = o ? 'GIP ' + FAM.length + '곳 · 접기' : 'GIP<br>' + FAM.length; tg.title = o ? '목록 접기' : 'GIP 패밀리 ' + FAM.length + '곳 펼치기';
      if (keep) { try { localStorage.setItem('gbr-open', o ? '1' : '0'); } catch (e) {} }
      setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) {} }, 30);
    }
    R.classList.add('gbr-on'); set(op ? op === '1' : innerWidth >= 1600);
    tg.addEventListener('click', function () { set(!el.classList.contains('open'), 1); });
  }
  function run() { try { syncStrip(); } catch (e) {} try { langBar(); } catch (e) {} try { alertCard(); } catch (e) {} try { moreBanners(); } catch (e) {} try { rightRail(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
