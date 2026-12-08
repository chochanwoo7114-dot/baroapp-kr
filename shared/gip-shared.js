/* GIP 공통 레이어 — 24개 홈페이지가 모두 이 파일 하나를 읽습니다.
   여기를 고치면 24곳이 동시에 바뀝니다. (호스팅: https://baroapp.kr/shared/gip-shared.js)
   v1 2026-12-08: 24개국 언어 선택(번역 연결) + 상단 패밀리 띠 24곳 동기화
   v1.1 2026-12-08: 우측 '긴급 보안 경보' 카드
   v1.2 2026-12-08: 우측 카드 → GIP GUARD CORE 자체 방화벽 홍보(gipax.kr/guard#gg-core)
   v1.3 2026-12-08: GIP GUARD 전용 도메인 이전 → 링크 https://gipguard.kr/#gg-core */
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
  function run() { try { syncStrip(); } catch (e) {} try { langBar(); } catch (e) {} try { alertCard(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
