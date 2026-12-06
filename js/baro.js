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

  /* 공유: 결과 한 줄 + 주소(친구가 결과를 보고 들어오게). 휴대폰은 공유 창, PC는 복사 */
  BARO.share = function (title, result) {
    var m = location.pathname.match(/\/apps\/([^\/]+)\//), appId = m ? m[1] : 'home';
    var base = location.href.split('#')[0].split('?')[0];
    var url = base + '?utm_source=share&utm_medium=friend&utm_campaign=' + encodeURIComponent(appId);
    var line = '';
    if (result) { line = String(result).split('\n').filter(function (x) { return x.trim(); })[0] || ''; if (line.length > 70) line = line.slice(0, 68) + '…'; }
    var text = line ? ('📌 ' + line + '\n나도 해 보기 👉 ') : (title + ' 👉 ');
    BARO.track('share', appId);
    if (navigator.share) { navigator.share({ title: title, text: text, url: url }).catch(function () {}); return; }
    var all = text + url;
    if (navigator.clipboard) { navigator.clipboard.writeText(all).then(function () { BARO.toast(line ? '결과와 주소를 복사했어요. 카톡에 붙여 넣으세요' : '주소를 복사했어요. 카톡에 붙여 넣으세요'); }); }
    else { prompt('이 내용을 복사하세요', all); }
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
      '<nav aria-label="주 메뉴"><a href="' + ROOT + '#today">오늘의 신상</a><a href="' + ROOT + '#floors">층별 안내</a><a href="' + ROOT + 'connect/">GIP 24 연결</a><a href="' + ROOT + 'license/">앱 분양</a><a href="' + ROOT + 'brand/">브랜드</a></nav>' +
      '<a class="call" href="tel:027833114">전화 문의 02-783-3114</a></div></header>';
  }
  function footer() {
    var f = document.querySelector('[data-baro-footer]'); if (!f) return;
    f.outerHTML = '<footer class="bf"><div class="wrap">' +
      '<b>BARO APP 바로앱</b> · baroapp.kr — 설치 없이 바로 쓰는 검증된 앱 백화점<br>' +
      '운영 국회일보사 · GIP Global Invest Partner · 대표 조찬우 · 사업자등록번호 868-15-02223<br>' +
      '서울특별시 강남구 강남대로92길 31, 6층 107호 · 고객센터 <a href="tel:027833114">02-783-3114</a> · 통신판매업 신고 준비 중<br>' +
      '<a href="' + ROOT + 'calc/loan/">대출 상환표</a> · <a href="' + ROOT + 'calc/saving/">적립식 모으기 표</a> · <a href="' + ROOT + 'license/">우리 회사 앱으로 분양받기</a> · <a href="https://globalinvestpartner.com/?utm_source=baroapp&utm_medium=footer">GIP 지주 홈페이지</a> · 더 자세한 기사는 <a href="https://thedailymoney.com/?utm_source=baroapp&utm_medium=footer">thedailymoney.com</a>에서 확인' +
      '<p class="legal">GIP와 바로앱은 금융투자업(투자자문·투자일임) 인가를 받은 회사가 아닙니다. 모든 계산기·도구는 교육·정보 제공용이며 특정 상품의 매수·매도 권유나 투자 자문이 아닙니다. 계산 결과는 입력값에 따른 예시이며 실제 수익·지원 여부는 기관 기준에 따라 다릅니다. 입력하신 내용은 이 기기 안에서만 처리되고 서버로 보내지 않습니다.</p>' +
      '</div></footer>';
  }
  document.addEventListener('DOMContentLoaded', function () {
    header(); footer();
    var app = document.body.dataset.app;
    if (app) { BARO.track('use', app); BARO.renderNext(app); }
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register(ROOT + 'sw.js').catch(function () {});
  });
})();
