/* GIP 공통 레이어 — 24개 홈페이지가 모두 이 파일 하나를 읽습니다.
   여기를 고치면 24곳이 동시에 바뀝니다. (호스팅: https://baroapp.kr/shared/gip-shared.js)
   v1 2026-12-08: 24개국 언어 선택(번역 연결) + 상단 패밀리 띠 24곳 동기화
   v1.1 2026-12-08: 우측 '긴급 보안 경보' 카드
   v1.2 2026-12-08: 우측 카드 → GIP GUARD CORE 자체 방화벽 홍보(gipax.kr/guard#gg-core)
   v1.3 2026-12-08: GIP GUARD 전용 도메인 이전 → 링크 https://gipguard.kr/#gg-core
   v1.4 2026-12-08: 바탕색 패밀리 배너 5개 추가(GIP 지주·Q-LENS·바로앱·핀게임·보안관 무료 점검) — 24곳 공통 */
(function () {
  if (window.__gipShared) return; window.__gipShared = 'v1.1';
  var SITES = [
    ['GIP 지주','https://globalinvestpartner.com/'],['INTELCORE','https://intelcore.kr/'],['Q-LENS','https://intelcore.kr/qlens'],
    ['BIZAUTO','https://bizauto.co.kr/'],['POLICY FUND','https://policyfund.co.kr/'],['BOJO24','https://bojo24.co.kr/'],
    ['KIDSMONEY','https://kidsmoneyai.com/'],['NEWS ENGINE','https://newsengineai.com/'],['SOLO AI','https://intelcore.kr/solo/'],
    ['MATGIM AI','https://matgimai.com/'],['BARO APP','https://baroapp.kr/'],['FINGAME','https://www.fingame.kr/'],
    ['GIP-AITX','https://www.gipax.kr/'],['AGENT BUILD','https://www.gipax.kr/agentbuild'],['AGENT OPS','https://www.gipax.kr/agentops'],
    ['VIBE BUILD','https://www.gipax.kr/vibe'],['MICRO SAAS','https://www.gipax.kr/saas'],['D2C LAB','https://www.gipax.kr/d2c'],
    ['MONTHLY CREW','https://www.gipax.kr/crew'],['LENS AI','https://www.gipax.kr/lens'],['CONTENT FACTORY','https://www.gipax.kr/content'],
    ['CREATOR SCHOOL','https://www.gipax.kr/creator'],['NICHE LAB','https://www.gipax.kr/niche'],['GIP RESERVE','https://www.gipax.kr/reserve']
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
    var html = '<strong>GIP FAMILY 24</strong>';
    SITES.forEach(function (s) {
      var u = s[1].replace(/\/$/, ''), curr = (u === here || u === here.replace('://gipax.kr', '://www.gipax.kr'));
      html += '<a href="' + s[1] + '"' + (curr ? ' aria-current="page"' : '') + '>' + s[0] + '</a>';
    });
    nav.innerHTML = html;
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
      if (r && r.offsetWidth && getComputedStyle(r).position === 'fixed') { var b = r.getBoundingClientRect(); if (b.right > innerWidth - 8) w = innerWidth - b.left; }
      box.style.right = (w ? w + 10 : 16) + 'px';
    }
    place(); setTimeout(place, 1200); setTimeout(place, 3000); addEventListener('resize', place);
    box.querySelector('.ga-x').addEventListener('click', function () {
      box.classList.add('mini'); try { sessionStorage.setItem('gipAlertMini', '1'); } catch (e) {}
    });
  }

  // 바탕색 패밀리 배너 추가 5개 (v1.4) — 24개 홈페이지 공통
  var GBW_CSS = ".gbw{max-width:2400px;margin:64px auto;padding:0 12px;font-family:inherit}.gbw h2{margin:0 0 6px;font-size:30px;font-weight:900;line-height:1.3}.gbw>p{margin:0 0 18px;color:#5b6472;font-size:14px}.gbw ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}.gbw li{margin:0}.gbw a{position:relative;display:flex;flex-direction:column;justify-content:space-between;min-height:auto;aspect-ratio:5/3;padding:11px 14px 10px;border-radius:16px;background-color:var(--b1);color:#fff;text-decoration:none;overflow:visible;text-shadow:0 1px 2px rgba(0,0,0,.25);box-shadow:0 2px 8px rgba(0,0,0,.12);transition:transform .15s,box-shadow .15s}.gbw a:hover,.gbw a:focus-visible{transform:translateY(-3px);box-shadow:0 8px 20px rgba(0,0,0,.22)}.gbw a:focus-visible{outline:3px solid var(--b2);outline-offset:2px}.gbw .en{display:block;font-size:17px;font-weight:900;letter-spacing:.06em;color:var(--b2);line-height:1.2}.gbw .ko{display:block;margin-top:2px;font-size:30px;font-weight:900;line-height:1.25;word-break:keep-all}.gbw .ds{display:block;font-size:15px;line-height:1.35;opacity:.95;margin-top:4px;font-weight:600;word-break:keep-all}.gbw .go{font-size:14px;font-weight:800;margin-top:6px;color:var(--b2)}.gbw .now{position:absolute;right:10px;bottom:10px;font-size:10px;font-weight:800;background:var(--b2);color:var(--b1);padding:2px 7px;border-radius:999px}@media (max-width:1000px){.gbw ul{grid-template-columns:repeat(4,minmax(0,1fr))}}@media (max-width:760px){.gbw ul{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width:540px){.gbw ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.gbw a{min-height:128px;aspect-ratio:auto;padding:12px 11px 10px}.gbw .ds{font-size:12.5px}.gbw .go{font-size:12px}.gbw .en{font-size:12.5px}.gbw .ko{font-size:20px}}@media (prefers-reduced-motion:reduce){.gbw a{transition:none}.gbw a:hover{transform:none}}html body .gbw.gbw-row{display:block!important;max-width:2400px!important;width:auto!important;margin:44px auto!important;padding:0 12px!important;box-sizing:border-box!important;border:0!important;background:none!important;min-height:0!important}.gbw .gbw-k{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-size:20px;font-weight:900;color:inherit}.gbw .gbw-k small{font-size:13px;font-weight:700;opacity:.6}@media (min-width:1200px){html body .gbw.gbw-row{padding:0 44px!important}}@media (max-width:540px){html body .gbw.gbw-row{margin:30px auto!important;padding:0 14px!important}.gbw .gbw-k{font-size:17px}}.gbw a{align-items:center;text-align:center}.gbw a>span:first-child{display:flex;flex-direction:column;align-items:center}.gbw .mk{display:flex;align-items:center;justify-content:center;width:78px;height:78px;margin:0 auto 6px;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.35),0 3px 10px rgba(0,0,0,.3);flex:none;opacity:1}.gbw .mk img{width:62px;height:62px;object-fit:contain;display:block;filter:contrast(1.1) saturate(1.2);image-rendering:auto}.gbw .mk b{font:900 18px/1 inherit;color:var(--b1);letter-spacing:.02em;text-shadow:none}.gbw .go{margin-top:6px}html body .gbw .now{top:10px;right:10px;bottom:auto}@media (max-width:1500px){.gbw .ko{font-size:26px}.gbw .ds{font-size:14px}}@media (max-width:540px){.gbw .mk{width:56px;height:56px;margin-bottom:6px}.gbw .mk img{width:44px;height:44px}.gbw .mk b{font-size:13px}.gbw .ko{font-size:20px}.gbw .ds{font-size:12.5px}}";
  var MORE5 = [
    ['https://globalinvestpartner.com/','gip','GIP','GIP 지주','24개 패밀리 사이트의 관문','#0F2A4A','#FCD34D','repeating-linear-gradient(135deg,rgba(252,211,77,.12) 0 2px,transparent 2px 16px)'],
    ['https://intelcore.kr/qlens','qlens','Q-LENS','큐렌즈','숫자로 읽는 정량 증권 분석 · 투자 권유 아님','#0E6B58','#D1FAE5','radial-gradient(circle at 85% 20%,rgba(209,250,229,.22) 0 22%,transparent 23%)'],
    ['https://baroapp.kr/','baroapp','BARO APP','바로앱','설치 없이 바로 쓰는 앱 백화점','#86198F','#FAE8FF','radial-gradient(rgba(255,255,255,.22) 2px,transparent 2.5px) 0 0/14px 14px'],
    ['https://www.fingame.kr/','fingame','FINGAME','핀게임','게임으로 배우는 무료 금융 교육','#9F1239','#FFE4E6','repeating-linear-gradient(90deg,rgba(255,255,255,.10) 0 12px,transparent 12px 24px)'],
    ['https://gipguard.kr/#gg-diag','','GIP GUARD','보안관 무료 점검','3분 보안 자가 진단 · 정부 지원 최대 80%','#7F1D1D','#FECACA','linear-gradient(160deg,rgba(254,202,202,.16) 0 40%,transparent 41%)']
  ];
  function moreBanners() {
    if (document.getElementById('gip-banners-6')) return;
    if (!document.getElementById('gbw-css') && !document.getElementById('gbw-css-shared')) {
      var st = document.createElement('style'); st.id = 'gbw-css-shared'; st.textContent = GBW_CSS; document.head.appendChild(st);
    }
    var here = location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/$/, '');
    var li = MORE5.map(function (m) {
      var u = m[0].split('#')[0], key = u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
      var cur = key === here;
      var icon = m[1] ? 'https://baroapp.kr/brand/family/' + m[1] + '.webp' : 'https://gipguard.kr/guard-mark-240.webp';
      return '<li><a href="' + m[0] + '" style="--b1:' + m[5] + ';--b2:' + m[6] + ';background:' + m[7] + ',' + m[5] + '"' + (cur ? ' aria-current="page"' : '') + '>' +
        '<span><span class="mk"><img src="' + icon + '" alt="" width="62" height="62" loading="lazy" decoding="async"></span>' +
        '<span class="en">' + m[2] + '</span><b class="ko">' + m[3] + '</b><span class="ds">' + m[4] + '</span></span>' +
        '<span class="go">' + (cur ? '지금 보고 계신 곳' : '바로가기 →') + '</span>' + (cur ? '<span class="now">HERE</span>' : '') + '</a></li>';
    }).join('');
    var sec = document.createElement('section');
    sec.className = 'gbw gbw-row'; sec.id = 'gip-banners-6'; sec.setAttribute('aria-label', 'GIP 패밀리 서비스 더 보기');
    sec.innerHTML = '<p class="gbw-k">GIP 패밀리 <small>더 보기</small></p><nav aria-label="GIP 패밀리 서비스 더 보기"><ul>' + li + '</ul></nav>';
    var rows = document.querySelectorAll('section.gbw-row');
    if (rows.length) { var last = rows[rows.length - 1]; last.parentNode.insertBefore(sec, last.nextSibling); return; }
    var fb = document.getElementById('gip-fambanner');
    if (fb) { fb.parentNode.insertBefore(sec, fb); return; }
    var ft = document.querySelector('footer');
    if (ft) ft.parentNode.insertBefore(sec, ft); else document.body.appendChild(sec);
  }
  function run() { try { syncStrip(); } catch (e) {} try { langBar(); } catch (e) {} try { alertCard(); } catch (e) {} try { moreBanners(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
