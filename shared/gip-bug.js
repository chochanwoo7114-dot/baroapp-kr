/* gip-bug 2026-12-22: 버그 퇴치 프로그램 — gip-shared.js 를 쓰는 모든 홈에 자동 적용
   ① 화면 지킴: 그림이 안 뜨면 한 번 다시 불러오고, 그래도 안 되면 설명 글로 바꿈
   ② 오류 알림: 스크립트 오류·안 뜬 그림의 '파일 이름과 줄 번호'만 GA4(gip_bug)로 셈 — 손님이 쓴 내용은 보내지 않음
   ③ 상품 목록: 홈의 상품 목록에 무료 상품 「버그 퇴치 프로그램」 한 칸
   ④ 해킹 지킴  ⑤ 빠진 필수 안내 채우기  (가벼운 화면은 data-gip-bug="lite" 로 부름)
   화면마다 고르기(data-gip-set): guard=지킴이만 켜고 안내 줄·알림창·방문 통계는 넣지 않음, frame=남의 누리집 안에 붙여 쓰게 둠, embed=주소에 ?embed=1 이 있을 때만 붙여 쓰게 둠, nopop=모집 알림창만 띄우지 않음
   끄기: window.GIP_BUG_OFF=1 또는 아래 OFF 에 경로 추가 */
(function () {
  if (window.__gipBug || window.GIP_BUG_OFF) return; window.__gipBug = 1;
  if (/claude\.ai$|claudeusercontent|anthropic/.test(location.hostname)) return;
  var D = document, U = 'https://www.gipax.kr/bugcatch/', P = location.pathname, H = location.hostname.replace(/^www\./, '');
  /* ⑦ 베낀 가짜 홈 알리기 (2027-01-03): 우리 화면을 통째로 베껴 다른 주소에 올리면 맨 위에 빨간 줄로 알리고 진짜 주소를 보여 준다 */
  var REAL = /^(?:[\w-]+\.)*(?:baroapp\.kr|bizauto\.co\.kr|bizschool\.ai\.kr|bojo24\.co\.kr|ceo100portal\.com|ceo100portal\.kr|ceoclass\.kr|doneclass\.com|exporttrouts\.kr|fingame\.kr|gipcalldesk\.com|gipguard\.kr|gipsuperhome\.com|globalinvestpartner\.com|hellolaw\.kr|intelcore\.kr|kbeautyexport\.kr|kdubbing\.com|kidsmoneyai\.com|kmedichat\.com|koreaon\.art|matgimai\.com|newsengineai\.com|policyfund\.co\.kr|stockdojo\.kr|xn--989az0av46be1c\.xn--3e0b707e|gipax\.kr|thedailymoney\.com|e-today\.kr|chochanwoo7114-dot\.github\.io)$/, FINE = /^$|^localhost$|^[\d.]+$|^\[|\.(?:local|test|internal|goog|googleusercontent\.com|archive\.org)$|^archive\./;
  if (/^https?:$/.test(location.protocol) && !REAL.test(H) && !FINE.test(H)) {
    var fake = function () { if (D.getElementById('gip-fake')) return; var b = D.createElement('div'); b.id = 'gip-fake'; b.setAttribute('role', 'alert'); b.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:2147483647;padding:16px 20px;background:#b00020;color:#fff;font:700 18px/1.5 "Noto Sans KR",sans-serif;text-align:center;word-break:keep-all'; b.textContent = '이 주소는 국회일보사의 공식 홈이 아닙니다. 결제하거나 정보를 적지 마세요. '; var a = D.createElement('a'); a.href = 'https://www.gipax.kr/holding/'; a.textContent = '공식 홈 열기'; a.style.cssText = 'color:#fff;text-decoration:underline'; b.appendChild(a); D.body.insertBefore(b, D.body.firstChild); };
    D.body ? fake() : D.addEventListener('DOMContentLoaded', fake); setInterval(fake, 3000);
  }
  var sent = 0;
  function ev(kind, src, line) { if (sent++ > 4) return; try { if (typeof window.gtag === 'function') window.gtag('event', 'gip_bug', { kind: kind, src: String(src || '').split(/[?#]/)[0].slice(-80), line: line || 0, gip_home: H + P.replace(/^(\/[^\/]+\/).*$/, '$1') }); } catch (e) {} }
  window.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG') {
      if (/google|doubleclick|coupang/.test(t.src)) return;
      if (!t.__gb) { t.__gb = 1; var s = t.getAttribute('src'); if (!s || /^(data|blob):/.test(s)) return; setTimeout(function () { if (t.getAttribute('src') === s && !t.naturalWidth) { t.removeAttribute('src'); t.setAttribute('src', s); } }, 1500); }
      else { t.setAttribute('data-gipbug', 'img'); if (!(t.getAttribute('alt') || '').trim()) t.style.visibility = 'hidden'; ev('img', t.src); }
    } else if (e.filename && !/ResizeObserver loop/.test(e.message || '')) ev('js', e.filename, e.lineno); /* ResizeObserver 알림은 화면에 탈이 없는 신호라 세지 않음(2027-01-02) */
  }, true);

  /* ④ 해킹 지킴 (2026-12-23): 낯선 프로그램이 끼어들면 알리고, 다른 사이트가 우리 화면을 몰래 덮어씌우면 가린다 */
  var ME = D.currentScript || D.querySelector('script[data-gip-bug]'), LITE = ME && ME.getAttribute('data-gip-bug') === 'lite', SET = LITE && ME.getAttribute('data-gip-set') || '';
  var EMB = window.top !== window.self && (/\bframe\b/.test(SET) || /\bembed\b/.test(SET) && /[?&]embed=1(&|$)/.test(location.search)), GUARD = /\bguard\b/.test(SET) || EMB;
  if (GUARD) window.__gipBr = window.__gipCr = 1;
  if (/\bnopop\b/.test(SET)) window.__gipBr = 1;
  /* ⑥ 런칭 기념 무료와 계좌이체 표시 (2027-01-01) */
  if (!EMB) (function () { var s = D.createElement('script'); s.src = 'https://www.gipax.kr/pay/launch.js?v=1'; s.async = true; (D.head || D.documentElement).appendChild(s); })();
  var OURS = /^(?:[\w-]+\.)*(?:gipax\.kr|baroapp\.kr|matgimai\.com|intelcore\.kr|globalinvestpartner\.com|bizauto\.co\.kr|policyfund\.co\.kr|bojo24\.co\.kr|newsengineai\.com|kidsmoneyai\.com|gipguard\.kr|fingame\.kr|ceo100portal\.(?:com|kr)|hellolaw\.kr|chochanwoo7114-dot\.github\.io|claude\.ai|claudeusercontent\.com|localhost)$/;
  var KNOWN = /^(?:[\w-]+\.)*(?:googletagmanager\.com|google-analytics\.com|googleapis\.com|gstatic\.com|google\.com|google\.co\.kr|googlesyndication\.com|doubleclick\.net|jsdelivr\.net|cloudflare\.com|unpkg\.com|tosspayments\.com|youtube(?:-nocookie)?\.com|ytimg\.com|coupang\.com|coupangcdn\.com|kakaocdn\.net|kakao\.com|daumcdn\.net|elevenlabs\.io)$/;
  function odd(n) { if (!n || n.tagName !== 'SCRIPT' && n.tagName !== 'IFRAME' || !n.src) return; try { var u = new URL(n.src, location.href); if (/^https?:$/.test(u.protocol) && !OURS.test(u.hostname) && !KNOWN.test(u.hostname)) ev('foreign', u.hostname, 0); } catch (e) {} }
  try { new MutationObserver(function (L) { L.forEach(function (m) { [].forEach.call(m.addedNodes, odd); }); }).observe(D.documentElement, { childList: true, subtree: true }); } catch (e) {}
  try {
    if (window.top !== window.self && !EMB) {
      var o = location.ancestorOrigins && location.ancestorOrigins[0] || D.referrer, h = o ? new URL(o).hostname : '';
      if (h && !OURS.test(h) && !KNOWN.test(h)) {
        ev('framed', h, 0);
        var hide = function () { D.body.innerHTML = ''; var q = D.createElement('a'); q.href = location.href; q.target = '_blank'; q.rel = 'noopener'; q.textContent = 'GIP 홈페이지는 새 창에서 열어 주세요'; q.style.cssText = 'display:block;padding:24px;font:700 18px/1.5 sans-serif;color:#0b1f3a'; D.body.appendChild(q); };
        D.body ? hide() : D.addEventListener('DOMContentLoaded', hide);
      }
    }
  } catch (e) {}

  /* ⑤ 꼭 있어야 할 안내: 빠진 홈에만 한 줄을 채운다 */
  function legal() {
    if (!D.body || D.getElementById('gip-legal')) return;
    var t = D.body.textContent || '', L = [].slice.call(D.querySelectorAll('a[href]')), has = function (re) { return D.getElementById('privacy') && /privacy/.test(re.source) || L.some(function (a) { return re.test(a.href + ' ' + a.textContent); }); };
    var biz = /868-15-02223|868-15-02223/.test(t), pv = has(/privacy|개인정보 ?처리방침/), tm = has(/#terms|\/terms|이용약관/), rf = has(/#refund/), tel = /02-783-3114/.test(t);
    if (biz && pv && tm && rf && tel) return;
    var b = D.createElement('div'); b.id = 'gip-legal'; b.setAttribute('role', 'note');
    b.style.cssText = 'box-sizing:border-box;max-width:1120px;margin:14px auto;padding:12px 16px;font:400 14px/1.7 "Noto Sans KR",system-ui,sans-serif;color:#334155;background:#fff;text-align:left;word-break:keep-all;overflow-wrap:anywhere';
    var A = function (u, x) { return '<a href="' + u + '" style="color:#0b3b8c;text-decoration:underline;display:inline-block;min-height:24px;margin-right:12px">' + x + '</a>'; };
    b.innerHTML = (biz ? '' : '운영 국회일보사, 대표 조찬우, 사업자등록번호 868-15-02223. 상품 판매 국회일보사, 대표 조찬우, 사업자등록번호 868-15-02223, 서울 강남구 강남대로92길 31, 6층 6107호. ') + '대표전화 ' + A('tel:02-783-3114', '02-783-3114') + '<br>' + (pv ? '' : A('https://www.gipax.kr/#privacy', '개인정보처리방침')) + (tm ? '' : A('https://www.gipax.kr/#terms', '이용약관')) + (rf ? '' : A('https://www.gipax.kr/pay/#refund', '환불 안내')) + A('https://www.gipax.kr/', '지팍스 오르빗 첫 화면');
    var f = D.querySelectorAll('body > footer, footer'); f = f.length ? f[f.length - 1] : null;
    if (f && f.parentNode) f.parentNode.insertBefore(b, f.nextSibling); else D.body.appendChild(b);
  }
  /* 공용 묶음이 없는 가벼운 화면: 방문 통계도 여기서 켠다(거부한 사람과 민감한 화면은 제외) */
  if (LITE && !GUARD && !window.__gipGA && !/localhost|127\.0\.0\.1/.test(H)) try {
    if (!navigator.webdriver&&localStorage.getItem('gip-noga') !== '1') { window.__gipGA = 1; window.dataLayer = window.dataLayer || []; window.gtag = window.gtag || function () { window.dataLayer.push(arguments); }; window.gtag('js', new Date()); window.gtag('config', 'G-CY7PNZ2CKK', { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
      var gs = D.createElement('script'); gs.async = true; gs.src = 'https://www.googletagmanager.com/gtag/js?id=G-CY7PNZ2CKK'; D.head.appendChild(gs); }
  } catch (e) {}
  if (GUARD) return;
  var lt = function () { setTimeout(legal, LITE ? 60 : 200); }; D.readyState === 'loading' ? D.addEventListener('DOMContentLoaded', lt) : lt();
  /* ⑥ 맨 위 한 줄 (대표 지시 2026-12-23): 첫 박스가 이미 있는 홈은 gip-renew.js 가 넣는다. 긴급 신고 화면, 심사·결제 화면, 설치한 앱에는 넣지 않는다 */
  function top1(n) {
    if (!D.body || D.getElementById('grn-top1') || D.getElementById('gip-top1')) return;
    if (H === 'gipax.kr' && /^\/(lifesignal|pay|tower|total)(\/|$)/.test(P) || /[?&]from=(play|app|pwa)/.test(location.search) || window.matchMedia && matchMedia('(display-mode: standalone)').matches) return;
    if (!/^\/(teum|relief|agency)\/$/.test(P) && D.querySelector('#bye,[data-safe],.ex,a[href="tel:112"],a[href="tel:109"],a[href="tel:1366"]')) return;
    if (n && D.querySelector('.grn[data-main]')) return setTimeout(function () { top1(n - 1); }, 1000);
    var a = D.createElement('a'); a.id = 'gip-top1'; a.href = 'https://www.gipax.kr/';
    a.style.cssText = 'display:block;box-sizing:border-box;width:100%;padding:10px 16px;background:#0b1f3a;color:#fff;font:500 15px/1.5 "Noto Sans KR",system-ui,sans-serif;text-align:center;text-decoration:none;word-break:keep-all;position:relative;z-index:1;margin:0 !important';
    a.innerHTML = '중소기업 지원부터 일상생활에 필요한 <b style="color:#ffd23f">서식 + 양식 + 비법 + 민원 해결책</b>, <img src="https://www.gipax.kr/brand/orbit/mark-small-white.svg" alt="" width="26" height="26" style="display:inline-block;width:26px;height:26px;margin:-5px 5px -5px 1px;vertical-align:middle">GIPAX ORBIT에 모두 모았다';
    var up = function () { if (D.body.firstChild !== a) D.body.insertBefore(a, D.body.firstChild); }; up(); [1200, 3000, 6000].forEach(function (t) { setTimeout(up, t); });
  }
  var tp = function () { setTimeout(function () { top1(3); }, LITE ? 80 : 1600); }; D.readyState === 'loading' ? D.addEventListener('DOMContentLoaded', tp) : tp();
  if (LITE) return;

  var OFF = H === 'gipax.kr' && /^\/(lifesignal|pay|bugcatch|bugzero|app)(\/|$)/.test(P); // 결제 심사 중인 화면·결제 센터·자기 자신·슈퍼앱(자체 목록) 제외
  if (OFF) return;
  var txt = '홈페이지에서 안 나오는 그림, 갈 곳 없는 링크, 휴대폰 화면 밀림 같은 33가지를 찾아 고치는 법을 알려 드립니다. 파일은 밖으로 보내지 않습니다.';
  var Z = 'https://www.gipax.kr/bugzero/', ztxt = '느려진 PC, 안 되는 인터넷, 멈춘 프린터, 빨리 닳는 휴대폰 배터리까지 증상 40가지를 찾아 해결합니다. 윈도 PC 프로그램도 무료로 내려받습니다.';
  function strip() {
    var a = D.createElement('aside'); a.id = 'gip-bug'; a.setAttribute('aria-label', '무료 상품 버그 퇴치 프로그램');
    a.style.cssText = 'box-sizing:border-box;max-width:1120px;margin:18px auto;padding:16px 18px;border:1px solid #c6d0d9;border-left:6px solid #ffd23f;background:#fff;color:#1b2430;display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;font-size:15px;line-height:1.6;text-align:left';
    a.innerHTML = '<div style="flex:1 1 300px"><b style="font-size:17px;color:#1b2430">버그 퇴치 프로그램 <span style="color:#0f7a43">무료</span></b><br><span style="color:#4a5767">' + txt + '</span></div><a href="' + U + '" style="display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:6px;background:#1b2430;color:#fff;font-weight:700;text-decoration:none">무료로 점검하기</a><div style="flex:1 1 300px"><b style="font-size:17px;color:#1b2430">버그 파멸 <span style="color:#0f7a43">무료</span></b><br><span style="color:#4a5767">' + ztxt + '</span></div><a href="' + Z + '" style="display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:6px;background:#c8102e;color:#fff;font-weight:700;text-decoration:none">무료로 해결하기</a>';
    return a;
  }
  function put(n) {
    if (D.getElementById('gip-bug')) return;
    var g = D.querySelector('#gip-pricebox .gpr-g');
    if (g) {
      var c = D.createElement('div'); c.id = 'gip-bug'; c.className = 'gpr-c gpr-f';
      c.innerHTML = '<b>버그 퇴치 프로그램</b><div class="gpr-p">무료</div><div class="gpr-v">무료 상품 · 가입·결제 없이 바로</div><div class="gpr-d">' + txt + '</div><a class="gpr-b" href="' + U + '">무료로 점검하기</a>';
      var f = g.querySelectorAll('.gpr-f'); g.insertBefore(c, f.length ? f[f.length - 1].nextSibling : g.firstChild);
      if (g.querySelectorAll('.gpr-f').length === 1) c.style.gridColumn = '1/-1'; return;
    }
    if (n < 4) return setTimeout(function () { put(n + 1); }, 1000); // 가격표가 늦게 그려지는 홈을 기다림
    var b = D.getElementById('gip-pricebox'), s = D.getElementById('shop'); 
    if (b) return b.appendChild(strip());
    if (s && s.offsetHeight > 0 && !/^(ul|ol|tr|table|tbody|input|button|a)$/i.test(s.tagName)) return s.parentNode.insertBefore(strip(), s.nextSibling);
    var ft = D.getElementById('gip-fambanner') || D.querySelector('body > footer') || D.querySelector('footer');
    if (ft && ft.parentNode) ft.parentNode.insertBefore(strip(), ft); else D.body.appendChild(strip());
  }
  if (D.readyState === 'complete') setTimeout(function () { put(0); }, 900); else window.addEventListener('load', function () { setTimeout(function () { put(0); }, 900); });
})();

/* 지역 본부장 관심 등록 알림창 (주요 홈 첫 화면만, 2026-12-23) */
(function () { try { if (window.__gipBr || document.querySelector('script[data-gip-br]')) return; if (/^\/(pay|branch)\//.test(location.pathname)) return; var s = document.createElement('script'); s.src = 'https://baroapp.kr/shared/gip-branch.js?v=15'; s.async = true; s.setAttribute('data-gip-br', '1'); document.head.appendChild(s); } catch (e) {} })();

/* 양식·서식 저작권 표기 (모든 양식 홈 하단, 2026-12-23). 빼는 화면: 결제, 로그인, 지역 본부장. 손님이 인쇄하는 문서에는 찍히지 않음 */
(function () { try {
  if (window.__gipCr || !/^(www\.)?(gipax\.kr|baroapp\.kr|bojo24\.co\.kr|hellolaw\.kr|bizauto\.co\.kr|policyfund\.co\.kr|matgimai\.com|kidsmoneyai\.com|gipguard\.kr)$/.test(location.hostname) || /^\/(pay|tower|branch|story)\//.test(location.pathname)) return; window.__gipCr = 1;
  var D = document;
  function put() {
    if (D.getElementById('gip-cr')) return;
    var s = D.createElement('style'); s.textContent = '#gip-cr{box-sizing:border-box;display:block;width:100%;max-width:none;margin:32px 0 0;padding:16px 20px;background:#eceff3;color:#26303d;font:400 15px/1.6 "Noto Sans KR",system-ui,sans-serif;text-align:center;word-break:keep-all;grid-column:1/-1;clear:both}#gip-cr b{font-weight:800;color:#26303d}#gip-cr span{display:block;color:#26303d}@media print{#gip-cr{display:none!important}}'; D.head.appendChild(s);
    var p = D.createElement('div'); p.id = 'gip-cr'; p.setAttribute('role', 'note');
    p.innerHTML = '<b>위 양식과 서식의 저작권은 국회일보사에 있습니다. 허락 없이 베껴 팔거나 퍼뜨리면 저작권법 위반으로 처벌받을 수 있습니다.</b><span>내 일에 쓰려고 적고 인쇄하는 것은 괜찮습니다. 법령이 정한 서식은 제외합니다.</span>';
    var a = D.querySelectorAll('footer'), f = null; for (var i = a.length - 1; i >= 0; i--) if (a[i].offsetHeight > 0 && !a[i].closest('dialog,article,[hidden]')) { f = a[i]; break; }
    if (f) f.parentNode.insertBefore(p, f); else { p.style.paddingBottom = '96px'; D.body.appendChild(p); }
  }
  function go() { setTimeout(put, 1200); }
  if (D.readyState === 'complete') go(); else window.addEventListener('load', go);
} catch (e) {} })();

/* AI 비서가 바로 찾아 쓰는 길: 그 기능이 있는 브라우저에서만 부른다 (2027-01-02) */
(function () { try { if (!document.modelContext || window.__gipAgL || /^\/(pay|tower)\//.test(location.pathname)) return; window.__gipAgL = 1; var s = document.createElement('script'); s.async = true; s.src = 'https://baroapp.kr/shared/gip-agent.js?v=1'; document.head.appendChild(s); } catch (e) {} })();

/* 맡김에 넣기 (2027-01-02 대표 지시): 어느 홈에서든 이 화면을 맡김 비서에 넣어 날짜에 다시 본다. 화면 이름과 주소만 넘기고 적은 내용은 넘기지 않는다.
   빼는 화면: 결제, 급한 신고, 맡김 자신, 부품 수가 꽉 찬 화면. 받는 곳은 gipax-kr/ops/matgim */
(function () { try {
  if (window.__gipMg || window.top !== window.self || !/^(www\.)?(gipax\.kr|baroapp\.kr|intelcore\.kr|bizauto\.co\.kr|policyfund\.co\.kr|bojo24\.co\.kr|newsengineai\.com|kidsmoneyai\.com|gipguard\.kr|fingame\.kr|ceo100portal\.kr|stockdojo\.kr|globalinvestpartner\.com)$/.test(location.hostname) || /^\/(pay|tower|lifesignal|total|matgimai|branch|story|jangrye|ending)(\/|$)/.test(location.pathname)) return; window.__gipMg = 1;
  var D = document;
  function put() {
    if (D.getElementById('gip-mg') || D.querySelector('#bye,[data-safe],.ex,a[href="tel:112"],a[href="tel:109"],a[href="tel:1366"]')) return;
    var f = D.getElementById('gip-cr'), a = D.querySelectorAll('footer'); for (var i = a.length - 1; !f && i >= 0; i--) if (a[i].offsetHeight > 0 && !a[i].closest('dialog,article,[hidden]')) f = a[i];
    if (!f) return;
    var n = (D.title || '').split(/ \| | — |: /)[0].trim().slice(0, 60), j = JSON.stringify({ t: n + ' 다시 보기', url: location.origin.replace('http:', 'https:') + location.pathname });
    var p = D.createElement('div'), l = D.createElement('a'); p.id = 'gip-mg'; p.style.cssText = 'box-sizing:border-box;width:100%;padding:18px 20px;background:#fff;color:#12263f;font:400 16px/1.6 "Noto Sans KR",system-ui,sans-serif;text-align:center;word-break:keep-all;grid-column:1/-1;clear:both';
    p.textContent = '나중에 다시 보셔야 하나요? '; l.textContent = '맡김 비서에 넣어 두기'; l.style.cssText = 'display:inline-flex;align-items:center;min-height:44px;color:#0b5f68;font-weight:700;text-decoration:underline;text-underline-offset:4px';
    l.href = 'https://www.gipax.kr/matgimai/do/#add=' + btoa(unescape(encodeURIComponent(j))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    l.onclick = function () { try { if (typeof window.gtag === 'function') window.gtag('event', 'matgim_add', { mg_page: location.hostname + location.pathname }); } catch (e) {} };
    p.appendChild(l); f.parentNode.insertBefore(p, f);
  }
  var go = function () { setTimeout(put, 1500); }; D.readyState === 'complete' ? go() : window.addEventListener('load', go);
} catch (e) {} })();
