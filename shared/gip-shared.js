/* GIP 공통 레이어 — 24개 홈페이지가 모두 이 파일 하나를 읽습니다.
   여기를 고치면 24곳이 동시에 바뀝니다. (호스팅: https://baroapp.kr/shared/gip-shared.js)
   v1 2026-12-08: 24개국 언어 선택(번역 연결) + 상단 패밀리 띠 24곳 동기화 */
(function () {
  if (window.__gipShared) return; window.__gipShared = 'v1';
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
  function run() { try { syncStrip(); } catch (e) {} try { langBar(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
