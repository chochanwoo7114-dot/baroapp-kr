/* gip-bug 2026-12-22: 버그 퇴치 프로그램 — gip-shared.js 를 쓰는 모든 홈에 자동 적용
   ① 화면 지킴: 그림이 안 뜨면 한 번 다시 불러오고, 그래도 안 되면 설명 글로 바꿈
   ② 오류 알림: 스크립트 오류·안 뜬 그림의 '파일 이름과 줄 번호'만 GA4(gip_bug)로 셈 — 손님이 쓴 내용은 보내지 않음
   ③ 상품 목록: 홈의 상품 목록에 무료 상품 「버그 퇴치 프로그램」 한 칸
   끄기: window.GIP_BUG_OFF=1 또는 아래 OFF 에 경로 추가 */
(function () {
  if (window.__gipBug || window.GIP_BUG_OFF) return; window.__gipBug = 1;
  if (/claude\.ai$|claudeusercontent|anthropic/.test(location.hostname)) return;
  var D = document, U = 'https://www.gipax.kr/bugcatch/', P = location.pathname, H = location.hostname.replace(/^www\./, '');
  var sent = 0;
  function ev(kind, src, line) { if (sent++ > 4) return; try { if (typeof window.gtag === 'function') window.gtag('event', 'gip_bug', { kind: kind, src: String(src || '').split(/[?#]/)[0].slice(-80), line: line || 0, gip_home: H + P.replace(/^(\/[^\/]+\/).*$/, '$1') }); } catch (e) {} }
  window.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG') {
      if (/google|doubleclick|coupang/.test(t.src)) return;
      if (!t.__gb) { t.__gb = 1; var s = t.getAttribute('src'); if (!s || /^(data|blob):/.test(s)) return; setTimeout(function () { if (t.getAttribute('src') === s && !t.naturalWidth) { t.removeAttribute('src'); t.setAttribute('src', s); } }, 1500); }
      else { t.setAttribute('data-gipbug', 'img'); if (!(t.getAttribute('alt') || '').trim()) t.style.visibility = 'hidden'; ev('img', t.src); }
    } else if (e.filename) ev('js', e.filename, e.lineno);
  }, true);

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
      var z = D.createElement('div'); z.className = 'gpr-c gpr-f'; z.id = 'gip-bugzero'; z.innerHTML = '<b>버그 파멸</b><div class="gpr-p">무료</div><div class="gpr-v">무료 상품 · 가입·결제 없이 바로</div><div class="gpr-d">' + ztxt + '</div><a class="gpr-b" href="' + Z + '">무료로 해결하기</a>'; g.insertBefore(z, c.nextSibling); return;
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
