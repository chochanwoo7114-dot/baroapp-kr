/* GIP 가비아형 상단 배너 (gip-gbb.js v1)
   39개 홈 중 상단 10곳: 여러 장이 넘어가는 배너(1/6 표시·화살표) + 움직이는 빛 무늬 + 깔끔한 고딕(Pretendard).
   문구는 각 홈의 기존 문구(첫 상자 제목·설명·버튼, 본문 섹션 제목·첫 문단)를 그대로 가져와 씁니다. */
(function () {
  'use strict'; return; /* 2026-12-19 대표 지시: 전 홈 해제 — 예전 상단 상자 유지 */
  var D = document, L = location;
  if (window.__gipGBB) return; window.__gipGBB = 1;

  var host = L.hostname.replace(/^www\./, ''), path = L.pathname, q = L.search;
  function on() {
    if (host === 'globalinvestpartner.com' && path === '/') return 1;
    if (host === 'intelcore.kr' && /^\/qlens\/?$/.test(path)) return 1; /* 2026-12-19 대표 지시: 인텔코어 첫 화면은 예전 상단 상자로 되돌림 */
    if (host === 'newsengineai.com' && path === '/') return 1;
    if (host === 'baroapp.kr' && path === '/') return 1;
    if (host === 'gipax.kr' && /^\/margin\/?$/.test(path)) return 1;
    if (host === 'kidsmoneyai.com' && path === '/') return 1;
    if (host === 'bojo24.co.kr' && path === '/') return 1;
    if (host === 'chochanwoo7114-dot.github.io' && /^\/gip-reserve\/?$/.test(path) && /[?&]p=(ALL-ACCESS|%EB%A7%88%EC%9D%B4%EC%9D%B4%EB%B6%81%EC%8A%A4%ED%86%A0%EC%96%B4|마이이북스토어)/.test(q)) return 1;
    if (/^(localhost|127\.0\.0\.1)$/.test(L.hostname) && /[?&]gbb=1/.test(q)) return 1;
    return 0;
  }
  if (!on()) return;

  /* 홈 색: 패밀리 목록(GIP_FAM)의 --b1/--b2 */
  function colors() {
    var c1 = '#1D4ED8', c2 = '#FDE68A', F = window.GIP_FAM || [], here = L.href;
    for (var i = 0; i < F.length; i++) {
      var u = F[i][0]; try { var U = new URL(u); } catch (e) { continue; }
      var same = U.hostname.replace(/^www\./, '') === host && U.pathname.replace(/\/$/, '') === path.replace(/\/$/, '');
      if (same && (!U.search || decodeURIComponent(here).indexOf(decodeURIComponent(U.search)) > -1)) {
        var m1 = /--b1:(#[0-9A-Fa-f]{6})/.exec(F[i][1]), m2 = /--b2:(#[0-9A-Fa-f]{6})/.exec(F[i][1]);
        if (m1) c1 = m1[1]; if (m2) c2 = m2[1]; break;
      }
    }
    return [c1, c2];
  }

  function txt(e) { return e ? (e.innerText || e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function cut(s, n) { return s.length > n ? s.slice(0, n - 1).replace(/[\s,·]+$/, '') + '…' : s; }

  function findHero() {
    var S = '#gip-top5,#gip-ax-top,#gip-axhq,.hero-masthead,.h3-hero,section.hero,main .hero,.hero';
    var all = [].slice.call(D.querySelectorAll(S)).filter(function (c) { return c.offsetHeight > 150 && !c.closest('header,nav,footer,#gip-hub,#gip-hubtop,#gip-gbb') && !c.parentElement.closest(S); });
    return all[0] || null; /* 문서 순서상 가장 위의 큰 상자 */
  }

  var USED = [];
  function slides(hero) {
    var out = [], h1 = hero.querySelector('h1') || hero.querySelector('h2');
    var lines = [];
    if (h1) { var tmp = h1.cloneNode(true); tmp.querySelectorAll('br').forEach(function (b) { b.replaceWith('\u00B6'); }); tmp.querySelectorAll('.g10-ln').forEach(function (b) { b.append('\u00B6'); }); lines = (tmp.textContent || '').replace(/\s+/g, ' ').split('\u00B6').map(function (s) { return s.trim(); }).filter(Boolean); }
    var pe = [].slice.call(hero.querySelectorAll('p')).filter(function (e) { return txt(e).length > 14; })[0], p = txt(pe);
    var ae = [].slice.call(hero.querySelectorAll('a[href]')).filter(function (a) { var t = txt(a); return t && t.length < 26 && !a.closest('nav,header'); }).slice(0, 2);
    var btns = ae.map(function (a) { return [txt(a), a.getAttribute('href')]; });
    USED = [h1, pe].concat(ae).filter(Boolean);
    if (lines.length) out.push({ t: lines, d: cut(p, 120), b: btns });
    var secs = [].slice.call(D.querySelectorAll('main section[id], body > section[id], section[id]'));
    var seen = {};
    for (var i = 0; i < secs.length && out.length < 6; i++) {
      var s = secs[i]; if (s === hero || hero.contains(s) || s.contains(hero) || s.closest('#gip-gbb,#gip-hub,#gip-hubtop,footer,header,nav,[id^="gip-"],[id^="grn-"]')) continue;
      if (/^gip-|^grn-|^g2c|^gbr/.test(s.id)) continue;
      var h = s.querySelector('h2') || s.querySelector('h3'); var ht = txt(h); if (!ht || ht.length > 40 || seen[ht]) continue;
      var pp = [].slice.call(s.querySelectorAll('p')).map(txt).filter(function (x) { return x.length > 14; })[0] || '';
      seen[ht] = 1;
      out.push({ t: splitTitle(ht), d: cut(pp, 110), b: [['자세히 보기', '#' + s.id]] });
    }
    return out;
  }
  function txt2(e) { return (e.textContent || '').replace(/[ \t]+/g, ' '); }
  function splitTitle(s) {
    if (s.length <= 16) return [s];
    var m = /^(.{6,22}?[,·—:]|.{8,20}\s)(.+)$/.exec(s);
    return m ? [m[1].replace(/[,:]\s*$/, ',').trim(), m[2].trim()] : [s];
  }

  function css(c1, c2) {
    if (D.getElementById('gip-gbb-css')) return;
    if (!D.getElementById('gip-gbb-font')) { var l = D.createElement('link'); l.id = 'gip-gbb-font'; l.rel = 'stylesheet'; l.href = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css'; D.head.appendChild(l); }
    var s = D.createElement('style'); s.id = 'gip-gbb-css';
    s.textContent =
      '#gip-gbb{--c1:' + c1 + ';--c2:' + c2 + ';position:relative;box-sizing:border-box;width:min(1240px,calc(100% - 32px));margin:18px auto 22px;border-radius:28px;overflow:hidden;isolation:isolate;' +
      'background:linear-gradient(120deg,#F7F9FF 0%,#FFFFFF 46%,color-mix(in srgb,var(--c2) 22%,#fff) 100%);color:#0F172A;font-family:"Pretendard Variable",Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;box-shadow:0 1px 0 rgba(15,23,42,.06),0 18px 40px -24px color-mix(in srgb,var(--c1) 55%,transparent)}' +
      '#gip-gbb *{box-sizing:border-box;font-family:inherit!important;text-transform:none!important;text-shadow:none!important}#gip-gbb h2,#gip-gbb p{border:0!important;padding:0!important;background:none!important;text-align:left!important;float:none!important}#gip-gbb h2:before,#gip-gbb h2:after{display:none!important}' +
      /* 움직이는 빛 무늬 */
      '#gip-gbb .gbb-fx{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden}' +
      '#gip-gbb .gbb-fx i{position:absolute;border-radius:50%;filter:blur(42px);opacity:.5;will-change:transform}' +
      '#gip-gbb .gbb-fx i:nth-child(1){width:420px;height:420px;right:-60px;top:-120px;background:color-mix(in srgb,var(--c1) 40%,#fff);animation:gbbA 14s ease-in-out infinite alternate}' +
      '#gip-gbb .gbb-fx i:nth-child(2){width:360px;height:360px;right:220px;bottom:-170px;background:color-mix(in srgb,var(--c2) 75%,#fff);animation:gbbB 17s ease-in-out infinite alternate}' +
      '#gip-gbb .gbb-fx i:nth-child(3){width:260px;height:260px;right:80px;top:40%;background:color-mix(in srgb,var(--c1) 22%,#E0F2FE);animation:gbbC 11s ease-in-out infinite alternate}' +
      '#gip-gbb .gbb-fx b{position:absolute;right:6%;top:50%;width:min(46vw,520px);aspect-ratio:1;margin-top:calc(min(46vw,520px) / -2);border-radius:50%;' +
      'background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--c1) 9%,transparent) 0 1.5deg,transparent 2deg 12deg);-webkit-mask:radial-gradient(circle,transparent 30%,#000 31%,#000 69%,transparent 70%);mask:radial-gradient(circle,transparent 30%,#000 31%,#000 69%,transparent 70%);animation:gbbR 40s linear infinite}' +
      '#gip-gbb .gbb-fx u{position:absolute;inset:-40% -10%;background:linear-gradient(105deg,transparent 42%,rgba(255,255,255,.75) 50%,transparent 58%);animation:gbbS 7s ease-in-out infinite;text-decoration:none}' +
      '#gip-gbb .gbb-fx s{position:absolute;right:16%;top:50%;width:min(24vw,250px);aspect-ratio:1;margin-top:calc(min(24vw,250px) / -2);border-radius:50%;border:1.5px solid color-mix(in srgb,var(--c1) 30%,transparent);text-decoration:none;animation:gbbP 5s ease-out infinite}' +
      '@keyframes gbbA{to{transform:translate(-120px,80px) scale(1.12)}}@keyframes gbbB{to{transform:translate(140px,-60px) scale(.9)}}@keyframes gbbC{to{transform:translate(-80px,-50px) scale(1.2)}}' +
      '@keyframes gbbR{to{transform:rotate(360deg)}}@keyframes gbbS{0%,30%{transform:translateX(-60%)}70%,100%{transform:translateX(60%)}}@keyframes gbbP{0%{transform:scale(.7);opacity:.9}100%{transform:scale(1.6);opacity:0}}' +
      /* 슬라이드 */
      '#gip-gbb .gbb-vp{position:relative;min-height:420px}' +
      '#gip-gbb .gbb-sl{position:absolute;inset:0;padding:60px 64px 108px!important;margin:0!important;display:flex;flex-direction:column;justify-content:center;opacity:0;visibility:hidden;transition:opacity .6s ease,visibility .6s}' +
      '#gip-gbb .gbb-sl.on{position:relative;opacity:1;visibility:visible}' +
      '#gip-gbb .gbb-ey{display:inline-flex!important;align-items:center;gap:8px;margin:0 0 16px!important;font-size:15px!important;font-weight:600!important;color:var(--c1)!important;letter-spacing:-.01em!important}' +
      '#gip-gbb .gbb-ey:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--c1);box-shadow:0 0 0 4px color-mix(in srgb,var(--c1) 18%,transparent)}' +
      '#gip-gbb h2.gbb-h{margin:0 0 18px!important;max-width:640px;font-size:clamp(30px,4.2vw,52px)!important;line-height:1.22!important;font-weight:700!important;letter-spacing:-.035em!important;color:#0F172A!important;word-break:keep-all}' +
      '#gip-gbb h2.gbb-h span{display:block;transform:translateY(18px);opacity:0;transition:transform .7s cubic-bezier(.2,.7,.2,1),opacity .7s}' +
      '#gip-gbb .on h2.gbb-h span{transform:none;opacity:1}#gip-gbb .on h2.gbb-h span:nth-child(2){transition-delay:.12s}#gip-gbb .on h2.gbb-h span:nth-child(3){transition-delay:.24s}' +
      '#gip-gbb .gbb-d{margin:0 0 28px!important;max-width:560px;font-size:17px!important;line-height:1.65!important;letter-spacing:-.01em!important;color:#475569!important;word-break:keep-all;transform:translateY(12px);opacity:0;transition:all .7s .2s}' +
      '#gip-gbb .on .gbb-d{transform:none;opacity:1}' +
      '#gip-gbb .gbb-b{display:flex;flex-wrap:wrap;gap:10px}' +
      '#gip-gbb .gbb-b a{display:inline-flex;align-items:center;height:50px;padding:0 24px!important;margin:0!important;border:0!important;border-radius:12px!important;font-size:16px!important;font-weight:600!important;letter-spacing:-.01em!important;text-decoration:none!important;background:var(--c1)!important;color:#fff!important;transition:transform .2s,box-shadow .2s}' +
      '#gip-gbb .gbb-b a+a{background:#fff!important;color:#0F172A!important;box-shadow:inset 0 0 0 1px #CBD5E1}' +
      '#gip-gbb .gbb-b a:hover{transform:translateY(-2px);box-shadow:0 10px 20px -10px var(--c1)}#gip-gbb .gbb-b a+a:hover{box-shadow:inset 0 0 0 1px var(--c1)}' +
      '#gip-gbb .gbb-b a:focus-visible,#gip-gbb .gbb-ct button:focus-visible{outline:3px solid color-mix(in srgb,var(--c1) 55%,#fff);outline-offset:2px}' +
      /* 1/6 표시·화살표 */
      '#gip-gbb .gbb-ct{position:absolute;left:64px;bottom:34px;z-index:3;display:flex;align-items:center;gap:4px;height:40px;padding:0 6px;border-radius:999px;background:rgba(15,23,42,.72);color:#fff;backdrop-filter:blur(6px)}' +
      '#gip-gbb .gbb-ct button{width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:16px;line-height:1;cursor:pointer;display:grid;place-items:center}' +
      '#gip-gbb .gbb-ct button:hover{background:rgba(255,255,255,.16)}#gip-gbb .gbb-ps:before{content:"";width:8px;height:10px;border-left:3px solid #fff;border-right:3px solid #fff;box-sizing:border-box}#gip-gbb .gbb-ps.play:before{width:0;height:0;border:0;border-left:9px solid #fff;border-top:6px solid transparent;border-bottom:6px solid transparent;margin-left:3px}' +
      '#gip-gbb .gbb-n{min-width:52px;text-align:center;font-size:14px;font-weight:600;letter-spacing:.02em;font-variant-numeric:tabular-nums}#gip-gbb .gbb-n em{font-style:normal;opacity:.6}' +
      '#gip-gbb .gbb-bar{position:absolute;left:0;bottom:0;height:3px;width:100%;background:color-mix(in srgb,var(--c1) 12%,transparent)}#gip-gbb .gbb-bar i{display:block;height:100%;width:0;background:var(--c1)}' +
      '#gip-gbb.run .gbb-bar i{animation:gbbT var(--dur) linear forwards}@keyframes gbbT{to{width:100%}}' +
      '@media (max-width:760px){#gip-gbb{border-radius:20px;width:calc(100% - 20px);margin:10px auto 16px}#gip-gbb .gbb-vp{min-height:0}#gip-gbb .gbb-sl{padding:34px 22px 20px!important}#gip-gbb .gbb-ct{position:relative;left:auto;bottom:auto;width:max-content;margin:4px 22px 22px}#gip-gbb .gbb-d{font-size:15px}#gip-gbb .gbb-b a{height:46px;padding:0 18px;font-size:15px}#gip-gbb .gbb-fx b{right:-30%;width:90vw;margin-top:-45vw;opacity:.6}#gip-gbb .gbb-fx s{display:none}}' +
      '@media (prefers-reduced-motion:reduce){#gip-gbb .gbb-fx *{animation:none!important}#gip-gbb .gbb-sl,#gip-gbb h2.gbb-h span,#gip-gbb .gbb-d{transition:none!important}}' +
      '.gip-gbb-hide{display:none!important}';
    D.head.appendChild(s);
  }

  function build() {
    if (D.getElementById('gip-gbb')) return true;
    var hero = findHero(); if (!hero) return false;
    var S = slides(hero); if (!S.length) return false;
    var cc = colors(); css(cc[0], cc[1]);
    var brand = (D.title.split(/\s[—|\-·]\s/)[0] || '').trim();
    var box = D.createElement('section'); box.id = 'gip-gbb'; box.setAttribute('aria-roledescription', 'carousel'); box.setAttribute('aria-label', brand + ' 소개');
    var h = '<div class="gbb-fx" aria-hidden="true"><i></i><i></i><i></i><b></b><s></s><u></u></div><div class="gbb-vp">';
    S.forEach(function (sl, i) {
      h += '<div class="gbb-sl' + (i ? '' : ' on') + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' / ' + S.length + '"' + (i ? ' aria-hidden="true"' : '') + '>' +
        '<p class="gbb-ey">' + esc(brand) + '</p><h2 class="gbb-h">' + sl.t.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</h2>' +
        (sl.d ? '<p class="gbb-d">' + esc(sl.d) + '</p>' : '') +
        (sl.b.length ? '<div class="gbb-b">' + sl.b.map(function (b) { return '<a href="' + esc(b[1]) + '"' + (i ? ' tabindex="-1"' : '') + '>' + esc(b[0]) + '</a>'; }).join('') + '</div>' : '') + '</div>';
    });
    h += '</div>' + (S.length > 1 ? '<div class="gbb-ct"><button type="button" class="gbb-pv" aria-label="이전 배너">‹</button><span class="gbb-n" aria-live="polite"><b>1</b> <em>/ ' + S.length + '</em></span><button type="button" class="gbb-nx" aria-label="다음 배너">›</button><button type="button" class="gbb-ps" aria-label="자동 넘김 멈춤"></button></div><div class="gbb-bar"><i></i></div>' : '');
    box.innerHTML = h;
    hero.parentNode.insertBefore(box, hero);
    /* 계산기·입력 도구가 있는 상자는 배너 아래에 그대로 두고, 그 외에는 숨김 */
    if (!hero.querySelector('input,select,textarea,canvas')) hero.classList.add('gip-gbb-hide');
    else USED.forEach(function (e) { e.classList.add('gip-gbb-hide'); var w = e.parentElement; if (w && w !== hero && ![].some.call(w.children, function (k) { return !k.classList.contains('gip-gbb-hide'); })) w.classList.add('gip-gbb-hide'); });
    if (S.length > 1) carousel(box, S.length);
    return true;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function carousel(box, n) {
    var cur = 0, dur = 6500, timer = null, paused = false, sl = box.querySelectorAll('.gbb-sl'), num = box.querySelector('.gbb-n b'), ps = box.querySelector('.gbb-ps');
    box.style.setProperty('--dur', dur + 'ms');
    function show(k) {
      cur = (k + n) % n;
      sl.forEach(function (e, i) { var on = i === cur; e.classList.toggle('on', on); e.setAttribute('aria-hidden', on ? 'false' : 'true'); e.querySelectorAll('a').forEach(function (a) { a.tabIndex = on ? 0 : -1; }); });
      num.textContent = cur + 1; restart();
    }
    function restart() { clearTimeout(timer); box.classList.remove('run'); void box.offsetWidth; if (!paused) { box.classList.add('run'); timer = setTimeout(function () { show(cur + 1); }, dur); } }
    box.querySelector('.gbb-pv').onclick = function () { show(cur - 1); };
    box.querySelector('.gbb-nx').onclick = function () { show(cur + 1); };
    ps.onclick = function () { paused = !paused; ps.classList.toggle('play', paused); ps.setAttribute('aria-label', paused ? '자동 넘김 시작' : '자동 넘김 멈춤'); restart(); };
    box.addEventListener('mouseenter', function () { clearTimeout(timer); box.classList.remove('run'); });
    box.addEventListener('mouseleave', restart);
    box.addEventListener('focusin', function () { clearTimeout(timer); box.classList.remove('run'); });
    var x0 = null; box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) paused = true, ps.classList.add('play');
    restart();
  }

  var tries = 0;
  (function go() { if (build() || ++tries > 20) return; setTimeout(go, 300); })();
})();
