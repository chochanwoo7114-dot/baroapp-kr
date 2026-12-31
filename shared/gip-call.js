/* GIP AI 전화 상담원 v1 (2026-12-20) — 40개 홈 공통
   '전화 상담·무료 상담' 버튼을 누르면 먼저 AI 상담원이 말로 응대합니다(피클 방식의 음성 대화를 홈페이지 안에서).
   - 40개 홈·상품 181개(call-kb.json)를 익혀, 손님 말에서 맞는 홈과 상품·가격을 찾아 목소리로 안내
   - 말하기(마이크)는 휴대폰·크롬 브라우저 안 음성 인식을 쓰고, 녹음이나 대화 내용을 서버로 보내지 않음
   - 언제든 '사람 상담원과 통화'(02-783-3114)·문자·원래 신청서로 넘어갈 수 있음 */
(function () {
  'use strict';
  var D = document, W = window;
  if (W.__gipCall || W.top !== W.self) return; W.__gipCall = 1;
  var KB = null, TEL = '02-783-3114', SMS = '010-4599-6114';
  var HERE = location.href.replace(/[?#].*$/, '');
  var RX = /(무료\s?상담|전화\s?상담|상담\s?신청|상담하기|상담\s?받기|1\s?:\s?1\s?상담|상담\s?예약|전화\s?문의)/;


  /* 2026-12-20 대표 지시: 40번째 홈 GIP CALL DESK 배너 — 홈 하단 가로 배너 + 우측 세로 배너(모든 홈) */
  (function banners() {
    if (/gipax\.kr\/calldesk/.test(location.href)) return;
    var CD = 'https://www.gipax.kr/calldesk/', MK = CD + 'mark-192.png';
    if (!D.getElementById('gcd-bn-css')) {
      var st = D.createElement('style'); st.id = 'gcd-bn-css';
      st.textContent =
        '#gcd-bottom{box-sizing:border-box;max-width:1180px;margin:56px auto 40px;padding:0 max(16px,3vw);font-family:"Noto Sans KR",system-ui,sans-serif}' +
        '#gcd-bottom a{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:18px;padding:22px 26px;border-radius:20px;text-decoration:none;color:#fff;background:linear-gradient(120deg,#1B365D 0%,#1E4A7A 55%,#00B4D8 130%);box-shadow:0 12px 32px rgba(27,54,93,.3)}' +
        '#gcd-bottom img{width:64px;height:64px;border-radius:16px;background:#fff;padding:4px;box-sizing:border-box}' +
        '#gcd-bottom .k{display:inline-block;background:#C2410C;color:#fff;font:900 12px/1 "Noto Sans KR",sans-serif;padding:5px 9px;border-radius:999px;margin-bottom:7px}' +
        '#gcd-bottom b{display:block;font-size:clamp(19px,2.3vw,26px);font-weight:900;line-height:1.3;word-break:keep-all}' +
        '#gcd-bottom p{margin:6px 0 0;font-size:15.5px;line-height:1.55;color:#DCEFF7;font-weight:600;word-break:keep-all}' +
        '#gcd-bottom .go{white-space:nowrap;background:#fff;color:#1B365D;font:900 15.5px "Noto Sans KR",sans-serif;padding:13px 20px;border-radius:12px}' +
        '#gcd-bottom a:hover .go{background:#CFF4FC}' +
        '@media(max-width:700px){#gcd-bottom{margin:44px auto 32px}#gcd-bottom a{grid-template-columns:auto 1fr;padding:18px;gap:12px}#gcd-bottom img{width:48px;height:48px}#gcd-bottom .go{grid-column:1/-1;text-align:center}#gcd-bottom p{font-size:14.5px}}' +
        '#gcd-side{display:block;margin:4px 4px 6px;padding:9px 8px;border-radius:12px;text-decoration:none;color:#fff;text-align:center;background:linear-gradient(160deg,#1B365D,#0E6F8A);font-family:"Noto Sans KR",system-ui,sans-serif;box-shadow:0 4px 12px rgba(27,54,93,.3)}' +
        '#gcd-side img{width:34px;height:34px;border-radius:10px;background:#fff;padding:3px;box-sizing:border-box;display:block;margin:0 auto 5px}' +
        '#gcd-side i{display:inline-block;font:900 10px/1 sans-serif;font-style:normal;background:#FF6B35;color:#fff;padding:3px 6px;border-radius:999px;margin-bottom:4px}' +
        '#gcd-side b{display:block;font-size:13.5px;font-weight:900;line-height:1.3;word-break:keep-all}' +
        '#gcd-side small{display:block;font-size:11.5px;font-weight:700;line-height:1.4;color:#DCEFF7;margin-top:3px;word-break:keep-all}' +
        '#gsa-side{display:block;margin:0 4px 6px;padding:8px;border-radius:12px;text-decoration:none;color:#111;text-align:center;background:#F5B700;font-family:"Noto Sans KR",system-ui,sans-serif}#gsa-side b{display:block;font-size:13.5px;font-weight:900}#gsa-side small{display:block;font-size:11px;font-weight:700;line-height:1.35}@media(max-width:760px){#gip-qm:not(.sheet) #gsa-side{display:none}}@media print{#gsa-side{display:none}}' +
        '#gcd-side:hover{filter:brightness(1.1)}@media(min-width:761px){#gip-qm #gcd-side~ul{max-height:calc(100vh - 190px)!important}}' +
        '@media(max-width:760px){#gip-qm:not(.sheet) #gcd-side{display:none}}@media print{#gcd-bottom,#gcd-side{display:none}}';
      D.head.appendChild(st);
    }
    function bottom() {
      if (D.getElementById('gcd-bottom')) return true;
      var f = D.querySelector('body > footer, footer#footer, footer.footer, footer, #gip-foot, .site-footer');
      var box = D.createElement('section'); box.id = 'gcd-bottom'; box.setAttribute('aria-label', 'GIP CALL DESK AI 전화상담원 안내');
      box.innerHTML = '<a href="' + CD + '"><img src="' + MK + '" alt="" width="64" height="64" loading="lazy"><span><span class="k">NEW · 40번째 홈</span><b>전화 상담 인력이 부족하다면, AI 전화상담원 GIP CALL DESK</b><p>손님 말을 알아듣고 우리 상품 설명까지 대신 해 주는 AI 상담원 · 24개국 말 · 무료로 먼저 만들어 보기</p></span><span class="go">무료로 만들어 보기 →</span></a>';
      if (f && f.parentNode) f.parentNode.insertBefore(box, f); else D.body.appendChild(box);
      return true;
    }
    function side() {
      var q = D.getElementById('gip-qm'); if (!q) return false;
      if (D.getElementById('gcd-side')) return true;
      var a = D.createElement('a'); a.id = 'gcd-side'; a.href = CD;
      a.innerHTML = '<img src="' + MK + '" alt="" width="34" height="34"><i>NEW</i><b>AI 전화상담원</b><small>GIP CALL DESK<br>무료로 만들어 보기</small>';
      var h = q.querySelector('.qh'); if (h && h.nextSibling) q.insertBefore(a, h.nextSibling); else q.insertBefore(a, q.firstChild);
      if (!D.getElementById('gsa-side') && HERE.indexOf('/app/') < 0) { var ap = D.createElement('a'); ap.id = 'gsa-side'; ap.href = 'https://www.gipax.kr/app/?from=side'; ap.innerHTML = '<b>📱 GIP 슈퍼앱</b><small>모든 홈을 한 앱에서 · 무료 설치</small>'; a.parentNode.insertBefore(ap, a.nextSibling); }
      return true;
    }
    var n = 0, t = setInterval(function () { n++; var ok = D.body && bottom() && side(); if (ok || n > 40) clearInterval(t); }, 750);
  })();

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function load(cb) {
    if (KB) return cb();
    fetch('https://baroapp.kr/shared/call-kb.json?v=56').then(function (r) { return r.json(); }).then(function (j) { KB = j; TEL = j.tel || TEL; SMS = j.sms || SMS; cb(); }).catch(function () { cb(); });
  }
  function homeHere() {
    if (!KB) return null; var best = null, bl = 0;
    KB.homes.forEach(function (h) { var u = h.u.replace(/[?#].*$/, '').replace(/\/$/, ''); var hh = HERE.replace(/\/$/, '').replace('://gipax.kr', '://www.gipax.kr');
      if (u && hh.indexOf(u) === 0 && u.length > bl) { best = h; bl = u.length; } });
    return best;
  }

  /* 2026-12-20 대표 지시: 1월 그랜드 오픈 사전 마케팅 띠(40개 홈) — 이 홈 무료 상품 먼저 써 보기 + 다른 홈 다음 단계 */
  function grandOpen() {
    if (D.getElementById('gip-go')) return true;
    var bt = D.getElementById('gcd-bottom') || D.getElementById('gip-syn5'); if (!bt || !KB) return false;
    var h = homeHere(); var fr = h && h.ps.filter(function (p) { return p.s === 1; })[0];
    var nx = h && h.ps.filter(function (p) { return p.s >= 2; })[0];
    var st = D.createElement('style'); st.textContent =
      '#gip-go{box-sizing:border-box;max-width:1180px;margin:56px auto 0;padding:0 max(16px,3vw);font-family:"Noto Sans KR",system-ui,sans-serif}' +
      '#gip-go .w{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;padding:18px 22px;border-radius:18px;background:#FFF7ED;border:2px solid #FF6B35}' +
      '#gip-go .t{flex:1 1 300px}#gip-go .k{display:inline-block;background:#C2410C;color:#fff;font:900 12.5px/1 sans-serif;padding:5px 10px;border-radius:999px;margin-bottom:6px}' +
      '#gip-go b{display:block;font-size:clamp(18px,2.1vw,23px);font-weight:900;color:#1B365D;line-height:1.35;word-break:keep-all}#gip-go p{margin:4px 0 0;font-size:15.5px;color:#475569;font-weight:600;word-break:keep-all}' +
      '#gip-go .a{display:flex;gap:8px;flex-wrap:wrap}#gip-go .a a{max-width:100%;box-sizing:border-box;word-break:keep-all;overflow-wrap:anywhere;text-decoration:none;font:800 15.5px "Noto Sans KR",sans-serif;padding:12px 16px;border-radius:12px;background:#1B365D;color:#fff}#gip-go .a a.s{background:#fff;color:#1B365D;border:2px solid #1B365D}' +
      '@media(max-width:700px){#gip-go{margin-top:44px}#gip-go .a,#gip-go .a a{width:100%;text-align:center;box-sizing:border-box}}@media print{#gip-go{display:none}}';
    D.head.appendChild(st);
    var box = D.createElement('section'); box.id = 'gip-go'; box.setAttribute('aria-label', '1월 그랜드 오픈 안내');
    var nm = h ? h.n : 'GIP';
    box.innerHTML = '<div class="w"><div class="t"><span class="k">2027년 1월 그랜드 오픈</span><b>' + esc(nm) + ' — 무료 상품부터 먼저 써 보세요</b><p>GIP 40개 홈이 1월에 결제를 열고 정식 오픈합니다. 지금은 가입 없이 무료 상품을 먼저 써 보고, 다음 단계는 다른 홈 상품으로 이어 갈 수 있습니다.</p></div><div class="a">' +
      (fr ? '<a href="' + esc(fr.u) + '">' + esc(fr.n) + ' (무료) →</a>' : '') +
      '<a class="s" href="https://www.gipax.kr/growth/#road">40개 홈 무료 상품 모두 보기</a>' +
      (nx ? '<a class="s" href="' + esc(nx.u) + '">다음 단계: ' + esc(nx.n) + '</a>' : '') + '</div></div>';
    bt.parentNode.insertBefore(box, bt);
    return true;
  }

  // 법적 고지 링크 — 페이지에 개인정보처리방침·이용약관 링크가 없으면 맨 아래에 한 줄 추가
  (function legal() {
    function run() {
      if (D.getElementById('gip-legal')) return;
      var has = function (re) { return [].some.call(D.querySelectorAll('a[href]'), function (a) { return re.test(a.textContent + ' ' + a.getAttribute('href')); }); };
      var p = has(/개인정보|privacy/i), t = has(/약관|terms/i);
      if (p && t) return;
      var d = D.createElement('div'); d.id = 'gip-legal';
      d.style.cssText = 'text-align:center;font:500 13px/1.6 "Noto Sans KR",system-ui,sans-serif;color:#475569;padding:14px 12px 18px';
      d.innerHTML = '<a href="https://www.gipax.kr/#privacy" style="color:inherit">개인정보처리방침</a> · <a href="https://www.gipax.kr/#terms" style="color:inherit">이용약관</a> · 판매·운영 지팍스(GIPAX), 대표 조광진 · 02-783-3114';
      var f = D.querySelector('footer'); (f || D.body).appendChild(d);
    }
    if (D.readyState === 'complete') setTimeout(run, 1500); else W.addEventListener('load', function () { setTimeout(run, 1500); });
  })();

  // 중소기업 지원 포털 바로가기 — 상단 한눈 메뉴 맨 앞 + 하단 띠
  (function portalLinks() {
    if (/\/portal\//.test(location.pathname) || /ceo100portal/.test(location.hostname)) return;
    var PU = 'https://ceo100portal.kr/?src=' + encodeURIComponent(location.hostname.replace(/^www\./, '')), MK = 'https://ceo100portal.kr/icon-192.png', n = 0;
    var t = setInterval(function () {
      n++; if (n > 40) return clearInterval(t);
      var hb = D.querySelector('#gip-hub .hb');
      if (hb && !D.getElementById('gip-portal-top')) {
        var a = D.createElement('a'); a.id = 'gip-portal-top'; a.href = PU; a.innerHTML = '<img src="' + MK + '" alt="" width="18" height="18" style="border-radius:50%;background:#fff;margin-right:6px">중소기업 지원 포털';
        a.style.cssText = 'display:inline-flex;align-items:center;flex:0 0 auto;background:#D99B26;color:#0F2B5B;font-weight:800;border-radius:999px;padding:5px 14px 5px 6px;text-decoration:none;white-space:nowrap;font-size:14px;margin-right:6px';
        hb.insertBefore(a, hb.firstChild);
      }
      if (!D.getElementById('gip-portal-bottom')) {
        var anchor = D.getElementById('gcd-bottom') || D.getElementById('gip-go') || D.querySelector('footer');
        if (anchor) {
          var d = D.createElement('div'); d.id = 'gip-portal-bottom';
          d.style.cssText = 'max-width:1180px;margin:19px auto;padding:0 14px;box-sizing:border-box';
          d.innerHTML = '<a href="' + PU + '" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#0F2B5B;color:#fff;border-radius:16px;padding:16px 20px;text-decoration:none;border-bottom:4px solid #D99B26;font:500 15px/1.5 \'Noto Sans KR\',system-ui,sans-serif">' +
            '<img src="' + MK + '" alt="ceo100portal.kr 심볼" width="52" height="52" style="background:#fff;border-radius:12px;padding:3px">' +
            '<span style="display:flex;flex-direction:column"><b style="font-size:19px;color:#fff;letter-spacing:-.01em">ceo100portal<span style="color:#D99B26">.kr</span></b><small style="color:#E2E8F0;font-size:13px">중소기업 지원 전문 포털</small></span>' +
            '<span style="flex:1;min-width:200px">돈·원가·사람·매출·위기·규제 — 사장님 고민 하나로 100개 지원 분야를 한 곳에서 찾습니다</span>' +
            '<span style="background:#D99B26;color:#0F2B5B;font-weight:800;border-radius:10px;padding:8px 14px">바로 가기 →</span></a>';
          anchor.parentNode.insertBefore(d, anchor);
        }
      }
      if (D.getElementById('gip-portal-top') && D.getElementById('gip-portal-bottom')) clearInterval(t);
    }, 700);
  })();
  /* 맨 아래 띠라서 손님이 화면을 내리기 시작할 때 자료를 받는다(첫 화면을 가볍게) */
  (function () { var on = 0; function goLoop() { if (on++) return; var n = 0, t = setInterval(function () { n++; if (n > 40) return clearInterval(t); if (!KB) { load(function () {}); return; } if (grandOpen()) clearInterval(t); }, 800); }
    if (window.scrollY > 0) goLoop(); else window.addEventListener('scroll', goLoop, { once: true, passive: true }); })();
  // ── 말 → 홈 찾기 ──
  function norm(t) { return (t || '').toLowerCase().replace(/[^0-9a-z가-힣\s]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function score(h, q) {
    var sc = 0, words = q.split(' ').filter(function (w) { return w.length > 1; });
    var name = norm(h.n), kw = norm(h.kw + ' ' + h.d + ' ' + h.en), pn = norm(h.ps.map(function (p) { return p.n; }).join(' '));
    if (q.indexOf(name.replace(/\s/g, '')) > -1 || q.indexOf(name) > -1) sc += 10;
    words.forEach(function (w) {
      if (kw.split(' ').some(function (k) { return k.length > 1 && (k === w || (w.length >= 2 && k.indexOf(w) === 0) || (k.length >= 2 && w.indexOf(k) === 0)); })) sc += 3;
      if (pn.indexOf(w) > -1) sc += 1;
    });
    return sc;
  }
  function wonOf(p) { var t = String(p.p).replace(/,/g, ''), m = t.match(/(\d+(?:\.\d+)?)\s*(만)?/); return m ? +m[1] * (m[2] ? 10000 : 1) : 0; }
  function answer(text) {
    var q = norm(text); if (!q) return null;
    var here = homeHere();
    if (/사람|상담원|직원|연결|통화/.test(q) && !/ai/.test(q)) return { say: '사람 상담원에게 연결해 드릴게요. 아래 전화 버튼을 누르시면 ' + TEL + ' 번호로 바로 걸립니다.', human: 1 };
    var ranked = KB.homes.map(function (h) { return [score(h, q), h]; }).filter(function (x) { return x[0] > 0; }).sort(function (a, b) { return b[0] - a[0]; });
    var h = ranked.length ? ranked[0][1] : here;
    if (!h) return { say: '말씀을 잘 알아듣지 못했어요. 예를 들어 "세금 신고", "지원금 받고 싶어요", "홈페이지 만들고 싶어요"처럼 하고 싶은 일을 말씀해 주세요.', none: 1 };
    var free = h.ps.filter(function (p) { return /무료/.test(p.p); }), paid = h.ps.filter(function (p) { return !/무료/.test(p.p); });
    var wantPrice = /가격|얼마|비용|요금|금액|유료/.test(q), wantFree = /무료|공짜|처음|시작/.test(q);
    var pick = wantPrice ? paid.concat(free) : free.concat(paid);
    // 말에 상품 이름이 들어 있으면 그 상품을 맨 앞으로
    pick.sort(function (a, b) { return (norm(b.n).split(' ').filter(function (w) { return w.length > 1 && q.indexOf(w) > -1; }).length) - (norm(a.n).split(' ').filter(function (w) { return w.length > 1 && q.indexOf(w) > -1; }).length); });
    var say = (ranked.length ? '말씀하신 일은 ' : '지금 보고 계신 ') + h.n + '에서 도와드립니다. ' + h.d + ' 홈이에요. ';
    if (free.length && !wantPrice) say += '먼저 무료로 ' + free[0].n + '부터 해 보세요. ';
    if (paid.length) { var lo = paid.slice().sort(function (a, b) { return wonOf(a) - wonOf(b); })[0]; say += (wantPrice ? '가격은 ' : '유료 상품은 ') + lo.n + ' ' + lo.p + (paid.length > 1 ? ' 등 ' + paid.length + '가지가 있습니다. ' : '입니다. '); }
    say += '아래 버튼으로 바로 가실 수 있어요. 더 궁금한 점을 말씀해 주세요.';
    var alt = ranked.slice(1, 3).map(function (x) { return x[1]; });
    return { say: say, h: h, ps: pick.slice(0, 3), alt: alt };
  }
  // ── 목소리 ──
  var VO = null;
  function voice() { if (VO || !W.speechSynthesis) return VO; var v = speechSynthesis.getVoices().filter(function (x) { return /^ko/i.test(x.lang); }); VO = v.filter(function (x) { return /female|여|Yuna|Sun|Google/i.test(x.name); })[0] || v[0] || null; return VO; }
  function speak(t) { try { if (!W.speechSynthesis || !P || P.hidden || mute) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'ko-KR'; u.rate = 1.05; var v = voice(); if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {} }
  function stopTalk() { try { W.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} }

  // ── 화면 ──
  var P = null, LOG = null, IN = null, MIC = null, mute = false, orig = null, rec = null;
  function css() {
    if (D.getElementById('gip-call-css')) return;
    var s = D.createElement('style'); s.id = 'gip-call-css';
    s.textContent = '#gip-call{position:fixed;z-index:2147483000;right:18px;bottom:18px;width:min(420px,calc(100vw - 24px));max-height:min(680px,calc(100vh - 36px));display:flex;flex-direction:column;background:#fff;border-radius:22px;box-shadow:0 24px 70px rgba(11,25,44,.35);border:1px solid #dbe3ee;font-family:"Pretendard Variable",Pretendard,"Noto Sans KR",system-ui,sans-serif;color:#0F172A;overflow:hidden}' +
      '#gip-call[hidden]{display:none}#gip-call .ch{display:flex;align-items:center;gap:10px;padding:14px 16px;background:#0F2A4A;color:#fff}#gip-call .ch b{font-size:17px;font-weight:900}#gip-call .ch small{display:block;font-size:12.5px;color:#cbd5e1;font-weight:600}' +
      '#gip-call .ch .av{width:40px;height:40px;border-radius:50%;background:#FDE68A;color:#0F2A4A;display:grid;place-items:center;font-size:21px;flex:0 0 auto}#gip-call .ch .sp{flex:1}#gip-call .ch button{background:none;border:0;color:#fff;font-size:20px;cursor:pointer;padding:6px;border-radius:8px}#gip-call .ch button:focus-visible{outline:2px solid #FDE68A}' +
      '#gip-call .cl{flex:1;overflow-y:auto;padding:14px;background:#F6F8FB;display:flex;flex-direction:column;gap:10px}#gip-call .m{max-width:88%;padding:10px 13px;border-radius:16px;font-size:15.5px;line-height:1.6;word-break:keep-all}#gip-call .m.a{background:#fff;border:1px solid #e2e8f0;align-self:flex-start;border-top-left-radius:4px}#gip-call .m.u{background:#1D4ED8;color:#fff;align-self:flex-end;border-top-right-radius:4px}' +
      '#gip-call .cards{display:grid;gap:6px;margin-top:8px}#gip-call .cards a{display:flex;justify-content:space-between;gap:8px;padding:9px 11px;border-radius:12px;background:#F8FAFC;border:1px solid #e2e8f0;color:#0F172A;text-decoration:none;font-weight:700;font-size:14.5px}#gip-call .cards a span{color:#B45309;white-space:nowrap;font-weight:800}#gip-call .cards a.go{background:#0F2A4A;color:#fff;border-color:#0F2A4A;justify-content:center}' +
      '#gip-call .chips{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px 0}#gip-call .chips button{border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:6px 11px;font:700 13.5px inherit;font-family:inherit;color:#0F172A;cursor:pointer}' +
      '#gip-call form{display:flex;gap:6px;padding:10px 12px}#gip-call input{flex:1;min-width:0;border:1px solid #cbd5e1;border-radius:12px;padding:11px 12px;font:600 15.5px inherit;font-family:inherit}#gip-call form button{border:0;border-radius:12px;padding:0 14px;font:800 15px inherit;font-family:inherit;cursor:pointer;background:#0F2A4A;color:#fff}#gip-call form button.mic{background:#FDE68A;color:#0F2A4A;font-size:19px}#gip-call form button.mic.on{background:#DC2626;color:#fff;animation:gcpulse 1s infinite}' +
      '@keyframes gcpulse{50%{opacity:.6}}#gip-call .cf{display:grid;grid-template-columns:1fr 1fr 1fr;border-top:1px solid #e2e8f0}#gip-call .cf a,#gip-call .cf button{display:block;text-align:center;padding:11px 4px;font:800 13.5px inherit;font-family:inherit;color:#0F2A4A;text-decoration:none;background:#fff;border:0;border-right:1px solid #e2e8f0;cursor:pointer}#gip-call .cf>*:last-child{border-right:0}#gip-call .cf a.tel{background:#FFFBEB;color:#B45309}' +
      '#gip-call .nt{margin:0;padding:6px 14px 10px;font-size:14px;color:#64748B;line-height:1.5}' +
      '@media(max-width:760px){#gip-call{right:10px;left:10px;bottom:74px;width:auto;max-height:calc(100vh - 90px)}}@media print{#gip-call{display:none}}';
    (D.head || D.documentElement).appendChild(s);
  }
  function add(who, html) { var d = D.createElement('div'); d.className = 'm ' + who; d.innerHTML = html; LOG.appendChild(d); LOG.scrollTop = LOG.scrollHeight; return d; }
  function reply(text) {
    add('u', esc(text));
    var r = answer(text); if (!r) return;
    var html = esc(r.say);
    if (r.h) {
      html += '<div class="cards">' + r.ps.map(function (p) { return '<a href="' + esc(p.u) + '">' + esc(p.n) + '<span>' + esc(p.p) + '</span></a>'; }).join('') +
        '<a class="go" href="' + esc(r.h.u) + '">' + esc(r.h.n) + ' 홈으로 가기 →</a></div>';
      if (r.alt && r.alt.length) html += '<div style="margin-top:6px;font-size:13.5px;color:#475569">이런 곳도 맞을 수 있어요: ' + r.alt.map(function (a) { return '<a href="' + esc(a.u) + '" style="color:#1D4ED8;font-weight:700">' + esc(a.n) + '</a>'; }).join(' · ') + '</div>';
    }
    if (r.human) html += '<div class="cards"><a class="go" href="tel:' + TEL.replace(/-/g, '') + '">📞 ' + TEL + ' 사람 상담원과 통화</a></div>';
    add('a', html); speak(r.say);
  }
  function build() {
    if (P) return; css();
    P = D.createElement('section'); P.id = 'gip-call'; P.hidden = true; P.setAttribute('role', 'dialog'); P.setAttribute('aria-label', 'GIP AI 전화 상담원');
    P.innerHTML = '<div class="ch"><div class="av" aria-hidden="true">📞</div><div class="sp"><b>GIP AI 전화 상담원</b><small>40개 홈·상품을 익힌 자동 응답 상담원입니다</small></div><button type="button" class="mu" aria-label="목소리 끄기">🔊</button><button type="button" class="x" aria-label="닫기">✕</button></div>' +
      '<div class="cl" aria-live="polite"></div>' +
      '<div class="chips"><button type="button">무료로 시작할 수 있는 것</button><button type="button">가격이 궁금해요</button><button type="button">지원금 받고 싶어요</button><button type="button">세금 신고</button><button type="button">사람 상담원 연결</button></div>' +
      '<form><input type="text" placeholder="말하거나 적어 주세요 (예: 홈페이지 만들고 싶어요)" aria-label="상담 내용"><button type="button" class="mic" aria-label="말로 하기">🎤</button><button type="submit">보내기</button></form>' +
      '<div class="cf"><a class="tel" href="tel:' + TEL.replace(/-/g, '') + '">📞 사람 상담원</a><a href="sms:' + SMS.replace(/-/g, '') + '">💬 문자 상담</a><button type="button" class="og">✉ 신청서로</button></div>' +
      '<p class="nt">AI가 자동으로 답하는 상담이라 틀릴 수 있어요. 결제·계약은 각 홈의 안내와 사람 상담원 확인 뒤 진행됩니다. 말한 내용은 이 기기 밖으로 보내지 않습니다. <a href="https://www.gipax.kr/calldesk/" style="color:#047857;font-weight:800">우리 회사에도 AI 전화상담원 달기 →</a></p>';
    D.body.appendChild(P);
    LOG = P.querySelector('.cl'); IN = P.querySelector('input'); MIC = P.querySelector('.mic');
    P.querySelector('.x').onclick = close;
    P.querySelector('.mu').onclick = function () { mute = !mute; this.textContent = mute ? '🔇' : '🔊'; this.setAttribute('aria-label', mute ? '목소리 켜기' : '목소리 끄기'); if (mute) stopTalk(); };
    P.querySelector('form').onsubmit = function (e) { e.preventDefault(); var t = IN.value.trim(); if (!t) return; IN.value = ''; reply(t); };
    [].forEach.call(P.querySelectorAll('.chips button'), function (b) { b.onclick = function () { reply(b.textContent); }; });
    P.querySelector('.og').onclick = function () { var o = orig; close(); if (o) { if (o.href) location.href = o.href; else { o.__gcPass = 1; o.click(); } } else { var ik = D.getElementById('gip-intake'); if (ik) ik.scrollIntoView({ behavior: 'smooth' }); } };
    var SR = W.SpeechRecognition || W.webkitSpeechRecognition;
    if (!SR) MIC.hidden = true;
    else MIC.onclick = function () {
      if (rec) { try { rec.stop(); } catch (e) {} return; }
      stopTalk(); rec = new SR(); rec.lang = 'ko-KR'; rec.interimResults = false; rec.maxAlternatives = 1;
      rec.onresult = function (e) { var t = e.results[0][0].transcript; if (t) reply(t); };
      rec.onend = function () { rec = null; MIC.classList.remove('on'); };
      rec.onerror = function () { rec = null; MIC.classList.remove('on'); };
      MIC.classList.add('on'); try { rec.start(); } catch (e) { rec = null; MIC.classList.remove('on'); }
    };
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && P && !P.hidden) close(); });
  }
  function open(fromEl) {
    orig = fromEl || null; build(); P.hidden = false;
    load(function () {
      if (!LOG.children.length) {
        var h = homeHere(), g = '안녕하세요, GIP AI 전화 상담원입니다. ' + (h ? '지금 ' + h.n + ' 홈을 보고 계시네요. ' : '') + '40개 홈의 상품을 모두 안내해 드릴 수 있어요. 무엇이 필요한지 말씀해 주세요.';
        if (!KB) g = '안녕하세요, GIP AI 전화 상담원입니다. 지금 상담 자료를 불러오지 못했어요. 아래 사람 상담원 버튼으로 연결해 드릴게요.';
        add('a', esc(g)); speak(g);
      }
      setTimeout(function () { try { IN.focus(); } catch (e) {} }, 50);
    });
  }
  function close() { stopTalk(); if (rec) try { rec.stop(); } catch (e) {} if (P) P.hidden = true; var o = orig; orig = null; if (o && o.focus) try { o.focus(); } catch (e) {} }
  W.gipCallOpen = function () { open(null); };

  // ── '전화·무료 상담' 버튼을 AI 상담원으로 ──
  D.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var el = e.target.closest && e.target.closest('a,button'); if (!el || el.__gcPass) { if (el) el.__gcPass = 0; return; }
    if (el.closest('#gip-call,#gip-desk,footer,#gip-qm,[data-gc-skip]')) return;
    var href = el.getAttribute('href') || '', txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    var isTel = /^tel:/i.test(href), isAsk = txt.length <= 40 && RX.test(txt);
    if (!isTel && !isAsk) return;
    if (isTel && /사람|직원/.test(txt)) return;
    e.preventDefault(); e.stopPropagation(); open(el);
  }, true);
})();
