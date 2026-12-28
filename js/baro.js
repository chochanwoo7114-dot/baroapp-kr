/* 바로앱 공통 엔진 — 머리글·바닥글·GIP 24개 상품 연동·UTM·사용 기록·공유 */
(function () {
  'use strict';
  var ROOT = (document.currentScript && document.currentScript.dataset.root) || '/';
  var BARO = window.BARO = {};
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('baro:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('baro:' + k, JSON.stringify(v)); } catch (e) {} }
  };
  BARO.store = store;

  BARO.won = function (n) { if (!isFinite(n)) return '-'; return Math.round(n).toLocaleString('ko-KR') + '원'; };
  BARO.num = function (v) { var n = parseFloat(String(v).replace(/[^0-9.\-]/g, '')); return isFinite(n) ? n : 0; };
  BARO.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  BARO.toast = function (msg) {
    var t = document.getElementById('baro-toast');
    if (!t) { t = document.createElement('div'); t.id = 'baro-toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.style.display = 'block';
    clearTimeout(t._h); t._h = setTimeout(function () { t.style.display = 'none'; }, 2200);
  };

  /* UTM: 바로앱 → GIP 상품으로 가는 모든 링크에 출처 표시 */
  BARO.utm = function (url, appId) {
    try {
      var u = new URL(url);
      u.searchParams.set('utm_source', 'baroapp');
      u.searchParams.set('utm_medium', 'webapp');
      u.searchParams.set('utm_campaign', appId || 'home');
      return u.toString();
    } catch (e) { return url; }
  };

  /* 사용 기록 (이 기기 안에만 저장, 서버 전송 없음) */
  BARO.track = function (type, id) {
    var s = store.get('stats', {});
    var key = type + ':' + id;
    s[key] = (s[key] || 0) + 1;
    store.set('stats', s);
    var recent = store.get('recent', []);
    if (type === 'use') { recent = [id].concat(recent.filter(function (x) { return x !== id; })).slice(0, 6); store.set('recent', recent); }
  };

  var cache = {};
  BARO.load = function (name) {
    if (cache[name]) return cache[name];
    cache[name] = fetch(ROOT + 'data/' + name + '.json', { cache: 'no-cache' }).then(function (r) { return r.json(); });
    return cache[name];
  };

  /* 앱 페이지 하단: 이 앱과 연결된 GIP 상품 카드 */
  BARO.renderNext = function (appId, el) {
    el = el || document.getElementById('next');
    if (!el) return;
    Promise.all([BARO.load('apps'), BARO.load('products')]).then(function (d) {
      var app = d[0].apps.filter(function (a) { return a.id === appId; })[0];
      if (!app) return;
      var map = {}; d[1].products.forEach(function (p) { map[p.id] = p; });
      var html = '<p class="eyebrow">다음 단계 · GIP 패밀리 연결</p><h2>이 결과로 더 깊이 가 보세요</h2><div class="pgrid">';
      app.links.forEach(function (pid) {
        var p = map[pid]; if (!p) return;
        html += '<a class="pcard" style="--c:' + p.color + '" href="' + BARO.esc(BARO.utm(p.url, appId)) + '" data-pid="' + p.id + '" rel="noopener" target="_blank">' +
          '<span class="en">' + BARO.esc(p.en) + '</span><b>' + BARO.esc(p.ko) + '</b><span>' + BARO.esc(p.desc) + '</span><em>무료로 둘러보기 →</em></a>';
      });
      el.innerHTML = html + '</div>';
      el.addEventListener('click', function (e) {
        var a = e.target.closest('a[data-pid]'); if (a) BARO.track('out', appId + '>' + a.dataset.pid);
      });
    }).catch(function () { el.innerHTML = ''; });
  };


  /* 앱 목록에 없는 페이지용: 상품 id를 직접 지정해 GIP 카드 표시 (UTM 캠페인 = campaign) */
  BARO.renderLinks = function (ids, campaign, el, title) {
    if (!el) return;
    BARO.load('products').then(function (d) {
      var map = {}; d.products.forEach(function (p) { map[p.id] = p; });
      var html = '<p class="eyebrow">다음 단계 · GIP 패밀리 연결</p><h2>' + BARO.esc(title || '음악으로 끝내지 말고, 사업으로 이어 가세요') + '</h2><div class="pgrid">';
      ids.forEach(function (pid) {
        var p = map[pid]; if (!p) return;
        html += '<a class="pcard" style="--c:' + p.color + '" href="' + BARO.esc(BARO.utm(p.url, campaign)) + '" data-pid="' + p.id + '" rel="noopener" target="_blank">' +
          '<span class="en">' + BARO.esc(p.en) + '</span><b>' + BARO.esc(p.ko) + '</b><span>' + BARO.esc(p.desc) + '</span><em>무료로 둘러보기 →</em></a>';
      });
      el.innerHTML = html + '</div>';
      el.addEventListener('click', function (e) { var a = e.target.closest('a[data-pid]'); if (a) BARO.track('out', campaign + '>' + a.dataset.pid); });
    }).catch(function () { el.innerHTML = ''; });
  };

  /* 공유: 결과 한 줄 + 주소(친구가 결과를 보고 들어오게). 휴대폰은 공유 창, PC는 복사 */
  BARO.share = function (title, result) {
    var m = location.pathname.match(/\/apps\/([^\/]+)\//), appId = m ? m[1] : (location.pathname.indexOf('/music/') === 0 ? 'music' : 'home');
    var base = location.href.split('#')[0].split('?')[0];
    var url = base + '?utm_source=share&utm_medium=friend&utm_campaign=' + encodeURIComponent(appId);
    var line = '';
    if (result) { line = String(result).split('\n').filter(function (x) { return x.trim(); })[0] || ''; if (line.length > 70) line = line.slice(0, 68) + '…'; }
    var text = line ? ('📌 ' + line + '\n나도 해 보기 👉 ') : (title + ' 👉 ');
    BARO.track('share', appId);
    if (navigator.share) { navigator.share({ title: title, text: text, url: url }).catch(function () {}); return; }
    var all = text + url;
    if (navigator.clipboard) { navigator.clipboard.writeText(all).then(function () { BARO.toast(line ? '결과와 주소를 복사했어요. 카톡에 붙여 넣으세요' : '주소를 복사했어요. 카톡에 붙여 넣으세요'); }, function () { window.prompt('아래 내용을 복사하세요', all); }); }
    else { prompt('이 내용을 복사하세요', all); }
  };


  /* 광고 자리 — 결과 아래 1칸만(사용을 방해하지 않게). ADS.client 에 애드센스 게시자 ID(ca-pub-...)를 넣으면 구글 광고로 바뀜 */
  var ADS = { client: '', slot: '' };
  BARO.ad = function () {
    var el = document.querySelector('[data-baro-ad]'); if (!el) return;
    if (ADS.client) {
      var sc = document.createElement('script'); sc.async = true; sc.crossOrigin = 'anonymous';
      sc.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ADS.client; document.head.appendChild(sc);
      el.innerHTML = '<small class="adl">광고</small><ins class="adsbygoogle" style="display:block" data-ad-client="' + ADS.client + '" data-ad-slot="' + ADS.slot + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      (window.adsbygoogle = window.adsbygoogle || []).push({}); return;
    }
    fetch(ROOT + 'data/products.json').then(function (r) { return r.json(); }).then(function (d) {
      var ps = (d.products || d).filter(function (p) { return p.url && p.url_checked !== false; });
      var p = ps[Math.floor(Math.random() * ps.length)]; if (!p) return;
      var m = location.pathname.match(/\/apps\/([^\/]+)\//);
      var u = BARO.utm(p.url, (m ? m[1] : 'page')).replace('utm_medium=webapp', 'utm_medium=house_ad');
      el.innerHTML = '<small class="adl">GIP 추천</small><a class="hb" href="' + BARO.esc(u) + '"><b>' + BARO.esc(p.ko) + '</b><span>' + BARO.esc(p.desc || '') + '</span><em>바로 가기 →</em></a>';
      el.querySelector('a').addEventListener('click', function () { BARO.track('house', p.id); });
    }).catch(function () {});
  };

  /* 결과 복사 */
  BARO.copy = function (text) {
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { BARO.toast('결과를 복사했어요'); });
    else prompt('복사하세요', text);
  };

  /* 홈 화면에 추가 (지원 브라우저) */
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; document.querySelectorAll('[data-install]').forEach(function (b) { b.hidden = false; }); });
  BARO.install = function () {
    if (deferred) { deferred.prompt(); deferred = null; return; }
    BARO.toast('브라우저 메뉴에서 "홈 화면에 추가"를 누르세요');
  };

  /* 공통 머리글·바닥글 */
  function header() {
    var h = document.querySelector('[data-baro-header]'); if (!h) return;
    h.outerHTML = '<a class="skip" href="#main">본문 바로가기</a><header class="bh"><div class="wrap">' +
      '<a class="brand" href="' + ROOT + '"><img src="' + ROOT + 'assets/icon-192.png" alt="" width="42" height="42"><span><span class="en">BARO APP</span><span class="ko">바로앱</span></span></a>' +
      '<nav aria-label="주 메뉴"><a href="' + ROOT + '#today">오늘의 신상</a><a href="' + ROOT + '#floors">층별 안내</a><a href="' + ROOT + 'music/">AI 음악</a><a href="' + ROOT + 'drama/">AI 드라마</a><a href="' + ROOT + 'booktube/">AI 북튜브</a><a href="' + ROOT + 'saas-playbook/">SaaS 창업</a><a href="' + ROOT + 'connect/">GIP 40 연결</a><a href="' + ROOT + 'pro/">PRO 구독</a><a href="' + ROOT + 'license/">앱 분양</a><a href="' + ROOT + 'brand/">브랜드</a></nav>' +
      '<a class="call" href="tel:027833114" aria-label="전화 문의 02-783-3114"><span class="cl-t">전화 문의 </span>02-783-3114</a></div></header>';
  }
  function footer() {
    var f = document.querySelector('[data-baro-footer]'); if (!f) return;
    f.outerHTML = '<footer class="bf"><div class="wrap">' +
      '<b>BARO APP 바로앱</b> · baroapp.kr — 설치 없이 바로 쓰는 검증된 앱 백화점<br>' +
      '운영 지팍스(GIPAX) · GIP Global Invest Partner · 대표 조광진 · 사업자등록번호 882-01-04477<br>' +
      '서울 강남구 봉은사로 317, 2층 2426호(논현동, 아모제논현빌딩) · 고객센터 <a href="tel:027833114">02-783-3114</a> · 이메일 news@dailypress.co.kr · 통신판매업 신고번호 제2026-서울강남-07366호<br>' +
      '<a href="' + ROOT + 'calc/loan/">대출 상환표</a> · <a href="' + ROOT + 'calc/saving/">적립식 모으기 표</a> · <a href="' + ROOT + 'calc/area/">면적 변환표</a> · <a href="' + ROOT + 'music/studio/">AI 뮤직 스튜디오</a> · <a href="' + ROOT + 'music/video/">뮤직비디오 편집기</a> · <a href="' + ROOT + 'license/">우리 회사 앱으로 분양받기</a> · <a href="' + ROOT + 'privacy/">개인정보처리방침</a> · <a href="https://www.gipax.kr/#terms" target="_blank" rel="noopener">이용약관</a> · <a href="https://www.gipax.kr/#refund" target="_blank" rel="noopener">환불 정책</a> · <a href="https://globalinvestpartner.com/?utm_source=baroapp&utm_medium=footer">GIP 지주 홈페이지</a> ·' +
      '<p class="legal">GIP와 바로앱은 금융투자업(투자자문·투자일임) 인가를 받은 회사가 아닙니다. 모든 계산기·도구는 교육·정보 제공용이며 특정 상품의 매수·매도 권유나 투자 자문이 아닙니다. 계산 결과는 입력값에 따른 예시이며 실제 수익·지원 여부는 기관 기준에 따라 다릅니다. 입력하신 내용은 이 기기 안에서만 처리되고 서버로 보내지 않습니다.</p>' +
      '</div></footer>';
  }
  document.addEventListener('DOMContentLoaded', function () {
    try { BARO.ad(); } catch (e) {}
    header(); footer();
    var app = document.body.dataset.app;
    if (app) { BARO.track('use', app); BARO.renderNext(app); }
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register(ROOT + 'sw.js').catch(function () {});
  });
})();

/* gip-scrollnav: 위아래 이동 버튼 */
(function(){function init(){if(document.getElementById('gsn'))return;var st=document.createElement('style');st.id='gsn-css';st.textContent="html body .to-top,html body #upg-top{display:none!important}html body .gsn{position:fixed;left:8px;top:50%;transform:translateY(-50%);z-index:2147482000;display:flex;flex-direction:column;gap:6px;opacity:0;pointer-events:none;transition:opacity .2s}html body .gsn.on{opacity:1;pointer-events:auto}html body .gsn button{width:40px;height:40px;margin:0;padding:0;border:0;border-radius:50%;background:rgba(15,23,42,.78);color:#fff;font:900 16px/40px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.25);touch-action:manipulation}html body .gsn button:hover{background:#0F172A}html body .gsn button:focus-visible{outline:3px solid #F59E0B;outline-offset:2px}html body .gsn button[hidden]{display:none}@media print{html body .gsn{display:none!important}}";document.head.appendChild(st);var w=document.createElement('div');w.innerHTML="<div class=\"gsn\" id=\"gsn\" role=\"group\" aria-label=\"\ud398\uc774\uc9c0 \uc704\uc544\ub798 \uc774\ub3d9\"><button type=\"button\" data-gsn=\"top\" aria-label=\"\ub9e8 \uc704\ub85c \uc774\ub3d9\" title=\"\ub9e8 \uc704\ub85c\">\u25b2</button><button type=\"button\" data-gsn=\"bot\" aria-label=\"\ub9e8 \uc544\ub798\ub85c \uc774\ub3d9\" title=\"\ub9e8 \uc544\ub798\ub85c\">\u25bc</button></div>";document.body.appendChild(w.firstChild);(function(){var n=document.getElementById('gsn');if(!n||n.dataset.ok)return;n.dataset.ok=1;var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;function go(y){var far=Math.abs(y-scrollY)>5000;window.scrollTo({top:y,behavior:(rm||far)?'auto':'smooth'})}n.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.gsn==='top'){go(0);return}var k=0;(function f(){var H=document.documentElement.scrollHeight;go(H);if(++k<6)setTimeout(function(){if(document.documentElement.scrollHeight>scrollY+innerHeight+5)f()},450)})()});var t=n.querySelector('[data-gsn=top]'),d=n.querySelector('[data-gsn=bot]');function u(){var H=document.documentElement.scrollHeight,v=innerHeight,y=scrollY;n.classList.toggle('on',H>v*2);t.hidden=y<300;d.hidden=y+v>H-300}addEventListener('scroll',u,{passive:true});addEventListener('resize',u);setTimeout(u,500);u()})();}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
/* gip-cart 로더 */
(function(){var s=document.createElement('script');var R=(document.currentScript&&document.currentScript.dataset.root||'/');s.src=R+'js/gcart.js';s.defer=true;document.head.appendChild(s);var c=document.createElement('script');c.src=R+'js/csd.js';c.defer=true;document.head.appendChild(c);})();

/* GIP 무료 상품 리드 블록 — 계산기 페이지에만 */
(function(){var P=location.pathname,isC=P.indexOf('/calc/')===0,isA=P.indexOf('/apps/')===0&&P.length>6;if(!(isC||isA)||!document.getElementById('next'))return;window.GIP_LEAD=isC?{before:'#next',site:'baroapp-calc',title:'계산 결과가 도움이 됐다면, 필요한 분께 보내 주세요',share:'대출 이자·적금·평수 계산, 설치 없이 바로 쓰는 무료 계산기예요.',next:{label:'다른 계산기 보기',href:'/calc/'},more:{label:'앱 백화점 둘러보기',href:'/'}}:{before:'#next',site:'baroapp-apps',title:'쓸 만했다면, 필요한 분께 이 무료 앱을 보내 주세요',share:'설치 없이 바로 쓰는 무료 웹앱이에요. 가입도 필요 없어요.',next:{label:'다른 무료 앱 보기',href:'/#floors'},more:{label:'GIP 패밀리 40곳 보기',href:'https://globalinvestpartner.com/'}};var s=document.createElement('script');s.src='/gip-lead.js';s.defer=true;document.head.appendChild(s);})();
