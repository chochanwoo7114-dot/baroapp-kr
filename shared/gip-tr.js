/* 24개국 말 자동 번역 부품(window.GIPTR). gip-shared.js 에 든 것과 같은 코드라 고칠 때 둘을 함께 고친다. gip-shared.js 가 없는 홈에서 gip-desk200.js 가, 슈퍼 앱에서 화면이 직접 부른다. 고른 언어는 googtrans 쿠키로 gipax.kr 안의 모든 홈이 같이 쓴다. */
(function () {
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
  /* 국기 띠가 없는 홈에서는 한국어로 돌아가는 단추를 놓는다 */
  function back() {
    var D = document; if (window.GIPTR.cur() === 'ko' || D.getElementById('gip-back-ko') || D.querySelector('[data-gtl],.fb [data-l],script[src*="gip-shared.js"]')) return;
    var b = D.createElement('button'); b.id = 'gip-back-ko'; b.type = 'button'; b.className = 'notranslate'; b.setAttribute('translate', 'no'); b.lang = 'ko'; b.textContent = '한국어로 보기';
    b.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99990;min-height:44px;padding:8px 16px;border:2px solid #fff;border-radius:6px;background:#142330;color:#fff;font:700 16px/1.2 "Noto Sans KR",sans-serif;cursor:pointer';
    b.onclick = function () { window.GIPTR.go('ko'); }; D.body.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', back); else back();
})();
