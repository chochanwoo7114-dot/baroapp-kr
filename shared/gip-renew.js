/* GIP 40개 홈 리뉴얼 레이어 v1 — 2026-12-17
   ① 여러 홈에 반복되던 섹션은 '주인 홈'에만 남기고 정리
   ② 남은 본문 섹션을 메뉴 상자(최대 3개, 상자당 메뉴 7개 이하)로 묶어, 메뉴를 누르면 같은 상자 안에서 내용이 바뀜
   ③ 페이지 아래쪽 공통 안내(혜택·폰 도구·상담 접수·안내 데스크·소식 받기)를 「이용 안내」 상자 하나로 통합
   생명신호(lifesignal)는 전담 에이전트 관리 — 제외 */
(function () {
  'use strict';
  var D = document, W = window;
  var KEY = (location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '')).toLowerCase();
  if (/lifesignal|\/pay(\/|$)/.test(KEY) || W.__GIP_RENEW) return;
  W.__GIP_RENEW = 1;

  var REPEAT = [
    [/GIP 패밀리 홈페이지 24/, ['globalinvestpartner.com']],
    [/40개 홈페이지에 모두 담았다|40개 홈페이지, 서로를 키우는|선순환 고리|함께 쓰면 좋은 GIP 상품/, []],
    [/좋았던 상품, 카카오톡으로 소개/, ['matgimai.com']],
    [/CEO를 위한 정부 지원 서포트/, ['policyfund.co.kr']],
    [/1,000권 서가|INTELCORE 북스 1차|12월 출간 도서/, ['intelcore.kr']],
    [/현장을 40년 지켜본 기자의 직설|데일리머니 · 경제투데이/, ['globalinvestpartner.com', 'intelcore.kr']],
    [/AI를 쓰는 고객이 돈을 버는 구조|개인 AI 에이전트의 강점 12가지/, ['matgimai.com']],
    [/무엇이 바뀌었나|전수 점검 결과|점검에서 찾은 보완점|시험 실행 결과|표기 기준|내부 개발 현황|개발 로드맵/, []]
  ];
  var DROP_IDS = ['gip-mk', 'gip-saju', 'gip-badge-appx', 'gip-next', 'gip-only30', 'gip-faq30', 'gip-growth', 'gip-prods', 'gip-slogan', 'gip-note', 'gip-end', 'gid5'];
  // 2026-12-21 대표 지시: [상담 접수]는 모든 홈에서 항상 노출, 이용 안내 · 고객 지원 메뉴 바 첫 번째
  var BOTTOM = [['gip-intake', '상담 접수'], ['gip-solo12', '1인 유니콘 12조건'], ['gip-hye', '받는 혜택'], ['gph-sec', '휴대폰 도구'], ['gip-sub', '소식 받기'], ['gip-sec', '보안 도구']];
  var BOXNAME = ['주요 서비스', '', ''];

  function txt(e) { return (e.textContent || '').replace(/\s+/g, ' ').trim(); }
  function injected(e) { return e.closest && e.closest('[id^=gip-],[id^=gph],[id^=gid],[id^=gw-],[id^=grn],.gbw,.gbw-row,dialog,body>header,body>nav,footer'); }
  function rm(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }

  // ── ① 정리 ─────────────────────────────
  function unitOf(h) {
    var u = h;
    while (u.parentElement && u.parentElement !== D.body && u.parentElement.tagName !== 'MAIN' && u.parentElement.querySelectorAll('h2').length === 1) u = u.parentElement;
    return u;
  }
  function dropUnit(h) {
    var u = unitOf(h);
    if (u === h) { // 제목이 형제 요소로 이어진 구조: 다음 h2 전까지 함께 삭제
      var n = h.nextElementSibling; rm(h);
      while (n && n.tagName !== 'H2' && !n.querySelector('h2')) { var x = n.nextElementSibling; rm(n); n = x; }
    } else rm(u);
  }
  function clean() {
    DROP_IDS.forEach(function (id) { rm(D.getElementById(id)); });
    [].forEach.call(D.querySelectorAll('[id^=gw-],[id^=gip-s100],.gip-s100,section.gbw-row:not(.gbw-sp),div.gbw,#baroapp-widget'), function (e) { if (KEY !== 'baroapp.kr' || !/baroapp-widget/.test(e.id)) rm(e); });
    if (KEY !== 'bizauto.co.kr') rm(D.getElementById('gip-pdfx'));
    if (KEY !== 'gipguard.kr') rm(D.getElementById('gip-sec'));
    if (KEY !== 'matgimai.com') rm(D.getElementById('gip-ax-top'));
    if (KEY !== 'intelcore.kr') { rm(D.getElementById('gip-book5')); [].forEach.call(D.querySelectorAll('a[href="#gip-book5"]'), function (a) { a.setAttribute('href', 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=' + encodeURIComponent('마이이북스토어')); }); } // 책 코너가 없는 홈: 책 링크는 BOOK STORE 로
    if (KEY !== 'globalinvestpartner.com') { rm(D.getElementById('gip-roll')); }
    if (!/kwave/.test(KEY)) [].forEach.call(D.querySelectorAll('.gip-kband,[id^=gip-kb]'), function (e) { if (e.tagName !== 'STYLE') rm(e); });
    [].forEach.call(D.querySelectorAll('h2'), function (h) {
      if (!h.isConnected || (injected(h) && !h.closest('.grn-p'))) return;
      var t = txt(h);
      for (var i = 0; i < REPEAT.length; i++) if (REPEAT[i][0].test(t) && REPEAT[i][1].indexOf(KEY) < 0) { dropUnit(h); return; }
    });
    navPrune();
  }
  // 정리로 대상 섹션이 없어진 메뉴 링크는 메뉴에서 숨김(2026-12-18 정밀 검증 C50: '대상 없음')
  function navPrune() {
    [].forEach.call(D.querySelectorAll('header a[href^="#"], nav a[href^="#"], [role=navigation] a[href^="#"], .nav a[href^="#"], .menu a[href^="#"]'), function (a) {
      if (a.closest('[id^=gip-],#gbr,.gbw,footer')) return;
      var id = decodeURIComponent((a.getAttribute('href') || '').slice(1)); if (!id || id === 'top') return;
      var tg = D.getElementById(id) || D.querySelector('[name="' + id.replace(/"/g, '') + '"]');
      if (tg && !(tg.closest && tg.closest('#gip-hub-pn'))) return; // 2026-12-22: 상단 허브 펼침 메뉴 안으로 옮겨진 대상은 본문에서 이동할 수 없으므로 메뉴에서 숨김
      var li = a.parentElement && a.parentElement.tagName === 'LI' && a.parentElement.children.length === 1 ? a.parentElement : null;
      rm(li || a);
    });
  }

  // ── 공통 CSS ───────────────────────────
  function css() {
    if (D.getElementById('grn-css')) return;
    var A = getComputedStyle(D.documentElement).getPropertyValue('--gid-a').trim() || '#1E3A5F';
    var RED = '#B91C1C', NAVY = '#1E3A8A';
    var REDS = ['gipax.kr', 'fingame.kr', 'gipguard.kr', 'kidsmoneyai.com', 'baroapp.kr', 'bizauto.co.kr', 'matgimai.com', 'gipax.kr/content', 'gipax.kr/kbeauty', 'gipax.kr/dub', 'gipax.kr/kwave', 'gipax.kr/story', 'gipax.kr/unicorn'];
    var BAR = W.GIP_BAR || (REDS.indexOf(KEY) >= 0 ? RED : NAVY);
    var st = D.createElement('style'); st.id = 'grn-css';
    st.textContent =
      '.grn{max-width:1180px;margin:56px auto;padding:0 16px;box-sizing:border-box;font-family:inherit}' +
      '.grn *{box-sizing:border-box}' +
      '.grn-h{display:flex;align-items:baseline;gap:10px;margin:0 0 12px;font-size:13px;letter-spacing:.08em;font-weight:800;color:' + A + ';text-transform:uppercase}' +
      '.grn-h b{font-size:22px;letter-spacing:-.01em;text-transform:none;color:#0F172A}' +
      '.grn-t{display:flex;flex-wrap:wrap;gap:4px;padding:6px;background:' + BAR + ';border-radius:12px 12px 0 0}' +
      '.grn-t button{flex:0 0 auto;font-weight:700;font-size:15px;line-height:1.25;font-family:inherit;padding:11px 18px;min-height:44px;border:0;border-radius:8px;background:transparent;color:#fff;cursor:pointer;word-break:keep-all;max-width:240px}' +
      '.grn-t button:hover{background:rgba(255,255,255,.16)}' +
      '.grn-t button[aria-selected=true]{background:#fff;color:' + BAR + ';box-shadow:0 2px 6px rgba(0,0,0,.18)}' +
      '.grn-t button:focus-visible{outline:3px solid #FACC15;outline-offset:1px}' +
      '.t5-bar{background:' + BAR + '!important;border-bottom:0!important;border-radius:0}' +
      '.t5-tab{color:#fff!important;background:transparent!important}' +
      '.t5-tab:hover{background:rgba(255,255,255,.16)!important}' +
      '.t5-tab[aria-selected=true]{background:#fff!important;color:' + BAR + '!important;box-shadow:0 2px 6px rgba(0,0,0,.18)}' +
      '.t5-tab .t5-prog{background:' + BAR + '!important;opacity:.55}' +
      '.t5-ctl button{color:#fff!important;border-color:rgba(255,255,255,.55)!important}' +
      '.grn-b{background:#fff;border:1px solid #E2E8F0;border-top:0;border-radius:0 0 16px 16px;padding:8px 6px 14px;box-shadow:0 14px 30px -24px rgba(15,23,42,.45)}' +
      '.grn-p[hidden]{display:none!important}' +
      '#gip-solo12{max-width:1180px;margin:0 auto;padding:18px 18px 8px;box-sizing:border-box;color:#0F172A}#gip-solo12 h2{margin:0 0 6px;font-size:clamp(19px,2.2vw,24px);line-height:1.35;word-break:keep-all}#gip-solo12 h3{margin:14px 0 8px;font-size:16px;color:' + BAR + '}#gip-solo12 .s12-l{margin:0 0 6px;color:#334155}#gip-solo12 ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}#gip-solo12 li{background:#fff;border:1px solid #dbe3ee;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:4px}#gip-solo12 li i{font-style:normal;font-weight:900;color:' + BAR + ';font-size:13px}#gip-solo12 li b{font-size:15px;word-break:keep-all}#gip-solo12 li span{font-size:13.5px;line-height:1.55;color:#475569;word-break:keep-all}#gip-solo12 .s12-n{margin:12px 0 0;font-size:13px;color:#64748b}#gip-solo12 .s12-n a{color:' + BAR + ';font-weight:800}@media(max-width:900px){#gip-solo12 ol{grid-template-columns:1fr 1fr}}@media(max-width:480px){#gip-solo12 ol{grid-template-columns:1fr}}' +
      '#grn-top1{margin:0 0 10px;padding:12px 16px;border-radius:12px;background:#0F2A4A;text-align:center}#grn-top1 a{color:#fff!important;text-decoration:none;font-weight:900;font-size:clamp(16px,1.9vw,20px);line-height:1.4;word-break:keep-all}#grn-top1 b{color:#FCD34D}' +
      'html body .upg-lite-share>p{display:block;margin:0 0 12px;padding:16px 20px;border-radius:12px;background:' + BAR + '!important;color:#fff!important;font-weight:900!important;font-size:clamp(18px,2.2vw,22px)!important;line-height:1.45;text-align:center;word-break:keep-all}' +
      '.grn-p>*{margin-left:auto!important;margin-right:auto!important}' +
      '.grn-p>section,.grn-p>div{margin-top:0!important}' +
      '@media(max-width:700px){.grn-t{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch}.grn{margin:44px auto;padding:0 8px}.grn-t button{padding:10px 13px;font-size:14px}.grn-b{padding:4px 0 10px}}';
    D.head.appendChild(st);
  }

  // ── 메뉴 상자 만들기 ────────────────────
  var BOXN = 0;
  function short(t) {
    var s = t.split(/ — | – | · |[:：|?!,，]/)[0].replace(/^[0-9]+[.)]\s*/, '').replace(/[「」『』"“”]/g, '').trim();
    if (s.length <= 13) return s || '메뉴';
    var w = s.split(/\s+/), out = [];
    for (var i = 0; i < w.length; i++) { if ((out.join(' ') + ' ' + w[i]).trim().length > 13) break; out.push(w[i]); }
    if (!out.length) return s.slice(0, 12);
    var last = out[out.length - 1];
    if (/(은|는|던|할|한|된|인|운|울|칠|될|있는|없는|하는|되는)$/.test(last) && out.length > 1 && !/(은|는)$/.test(last.replace(/(은|는)$/, '')) && /[다-힣]{2,}(은|는|던|할|한|된|운|울)$/.test(last) && !/(정부|기업|서비스)$/.test(last)) {
      var base = last.replace(/(은|는)$/, '');
      if (/(정부|은행|기업|금융|보안|투자|창업|시장|고객|가족|아이)$/.test(base)) out[out.length - 1] = base; else out.pop();
    } else out[out.length - 1] = last.replace(/(에서|으로|보다|까지|부터|은|는|이|가|을|를|의|에|로|과|와|도|만)$/, '') || last;
    return out.join(' ');
  }
  function makeBox(title, groups) { // groups: [[label, [nodes]]]
    var id = 'grn' + (++BOXN);
    var box = D.createElement('section'); box.className = 'grn'; box.id = id; box.setAttribute('aria-label', title || '추가 안내');
    var h = (title ? '<div class="grn-h"><b>' + title.replace(/</g, '&lt;') + '</b></div>' : '') + '<div class="grn-t" role="tablist">';
    groups.forEach(function (g, i) { h += '<button type="button" role="tab" title="' + String(g[2] || g[0]).replace(/"/g, '&quot;').replace(/</g, '&lt;') + '" id="' + id + 't' + i + '" aria-controls="' + id + 'p' + i + '" aria-selected="' + (i ? 'false' : 'true') + '" tabindex="' + (i ? -1 : 0) + '">' + g[0].replace(/</g, '&lt;') + '</button>'; });
    h += '</div><div class="grn-b"></div>';
    box.innerHTML = h;
    var body = box.querySelector('.grn-b');
    groups.forEach(function (g, i) {
      var p = D.createElement('div'); p.className = 'grn-p'; p.id = id + 'p' + i; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', id + 't' + i);
      if (i) p.hidden = true;
      g[1].forEach(function (n) { p.appendChild(n); });
      body.appendChild(p);
    });
    var tl = box.querySelector('.grn-t');
    tl.addEventListener('click', function (e) { var b = e.target.closest('[role=tab]'); if (b) sel(box, +b.id.split('t').pop()); });
    tl.addEventListener('keydown', function (e) {
      var b = e.target.closest('[role=tab]'); if (!b || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      var n = groups.length, i = (+b.id.split('t').pop() + (e.key === 'ArrowRight' ? 1 : n - 1)) % n; sel(box, i); D.getElementById(id + 't' + i).focus(); e.preventDefault();
    });
    return box;
  }
  function sel(box, i) {
    [].forEach.call(box.querySelectorAll('.grn-t [role=tab]'), function (b, j) { b.setAttribute('aria-selected', j === i ? 'true' : 'false'); b.tabIndex = j === i ? 0 : -1; });
    [].forEach.call(box.querySelectorAll('.grn-b > .grn-p'), function (p, j) { p.hidden = j !== i; });
    setTimeout(function () { try { inner(box.querySelector('.grn-b > .grn-p:not([hidden])')); } catch (e) {} }, 60);
    try { W.dispatchEvent(new Event('resize')); } catch (e) {}
  }
  function reveal(el) { // 숨은 메뉴 안의 대상이면 그 메뉴를 열기
    var p = el && el.closest && el.closest('.grn-p'); if (!p) return false;
    var box = p.closest('.grn'), ps = [].slice.call(box.querySelectorAll('.grn-b > .grn-p'));
    sel(box, ps.indexOf(p)); return true;
  }

  // ── ② 본문 섹션 묶기 ───────────────────
  function blocks() {
    var hs = [].filter.call(D.querySelectorAll('h2'), function (h) { return !injected(h) && h.offsetParent !== null && !h.closest('.grn'); });
    if (hs.length < 6) return null;
    // 본문 뿌리: h2 를 70% 이상 담은 가장 깊은 요소
    var root = D.body, need = Math.ceil(hs.length * 0.7), moved = true;
    while (moved) {
      moved = false;
      for (var c = root.firstElementChild; c; c = c.nextElementSibling) {
        var k = 0; hs.forEach(function (h) { if (c.contains(h)) k++; });
        if (k >= need && c.tagName !== 'H2') { root = c; moved = true; break; }
      }
    }
    var out = [], cur = null;
    for (var n = root.firstElementChild; n; n = n.nextElementSibling) {
      if (/^(SCRIPT|STYLE|LINK|TEMPLATE|DIALOG)$/.test(n.tagName)) continue;
      if (injected(n) || /^(gip|gph|gid|grn)/.test(n.id || '')) { cur = null; continue; }
      var has = n.tagName === 'H2' ? n : n.querySelector('h2');
      if (n.tagName === 'H2') { cur = { head: n, nodes: [n] }; out.push(cur); continue; }
      if (has && hs.indexOf(has) >= 0) { cur = { head: has, nodes: [n] }; out.push(cur); continue; }
      if (cur && !has) cur.nodes.push(n); // 제목 뒤에 이어진 내용
    }
    return out.length >= 6 ? out : null;
  }
  function group() {
    if (D.querySelector('.grn[data-main]')) return;
    var bl = blocks(); if (!bl) return;
    // 첫 화면(히어로)은 그대로 둠
    var h1 = D.querySelector('h1');
    while (bl.length && (bl[0].nodes[0].getBoundingClientRect().top + scrollY < 520 || (h1 && bl[0].nodes.some(function (x) { return x.contains(h1); })))) bl.shift();
    if (bl.length < 5) return;
    var nb = Math.min(3, Math.ceil(bl.length / 7)); if (bl.length >= 10 && nb < 2) nb = 2;
    var per = Math.ceil(bl.length / nb);
    for (var b = 0; b < nb; b++) {
      var part = bl.slice(b * per, (b + 1) * per); if (!part.length) continue;
      var tabs = Math.min(7, part.length), each = Math.ceil(part.length / tabs), groups = [];
      for (var t = 0; t < part.length; t += each) {
        var chunk = part.slice(t, t + each), nodes = [];
        chunk.forEach(function (c) { nodes = nodes.concat(c.nodes); });
        groups.push([short(txt(chunk[0].head)), nodes, txt(chunk[0].head)]);
      }
      // 홈별로 맨 앞에 둘 탭(대표 지시)
      var fr = FIRST[KEY]; if (fr) for (var q = 1; q < groups.length; q++) if (fr.test(groups[q][2])) { groups.unshift(groups.splice(q, 1)[0]); break; }
      var anchor = part[0].nodes[0], parent = anchor.parentNode, mark = D.createComment('grn');
      parent.insertBefore(mark, anchor);
      var box = makeBox(BOXNAME[nb === 1 ? 0 : (b === nb - 1 ? 2 : b)], groups);
      box.setAttribute('data-main', '1');
      parent.insertBefore(box, mark); rm(mark);
    }
  }

  var FIRST = { 'intelcore.kr': /하나의 뉴스를 네 갈래로 읽는/ };
  // 대표 도서 5권 상자는 박스들 맨 아래로(인텔코어)
  function bookLast() {
    var bk = D.getElementById('gip-book5'), all = D.querySelectorAll('.grn');
    if (!bk || !all.length) return; var last = all[all.length - 1];
    if (last.nextElementSibling !== bk) last.parentNode.insertBefore(bk, last.nextSibling);
  }

  // 컨테이너 사이 간격 2~3cm(약 94px) 유지 — 대표 지시 2026-12-17
  function vis(n) { if (!n || n.nodeType !== 1 || /^(SCRIPT|STYLE|LINK|META|TEMPLATE)$/.test(n.tagName)) return false; var r = n.getBoundingClientRect(), cs = getComputedStyle(n); return r.height > 2 && cs.display !== 'none' && cs.position !== 'fixed' && cs.position !== 'absolute'; }
  // 눈에 보이는 내용(글자·그림·테두리·색 배경) 기준으로 간격을 잼 — 빈 여백까지 포함해 실제 보이는 공백이 2~3cm
  var PG = null;
  function paints(n, r) {
    if (/^(IMG|SVG|svg|VIDEO|CANVAS|IFRAME|BUTTON|INPUT|SELECT|TEXTAREA|PICTURE)$/.test(n.tagName)) return true;
    var cs = getComputedStyle(n);
    if (cs.visibility === 'hidden' || cs.opacity === '0') return false;
    if ((parseFloat(cs.borderTopWidth) > 0 && cs.borderTopColor.indexOf(', 0)') < 0 && !nearPG(cs.borderTopColor)) || (parseFloat(cs.borderBottomWidth) > 0 && cs.borderBottomColor.indexOf(', 0)') < 0 && !nearPG(cs.borderBottomColor))) return true;
    if (cs.backgroundImage !== 'none') return true;
    var bg = cs.backgroundColor; if (bg && bg !== 'transparent' && bg.indexOf(', 0)') < 0 && bg !== PG && bg !== 'rgb(255, 255, 255)' && !nearPG(bg)) return true;
    // 옅은 그림자는 화면에서 공백으로 보임 — 간격 계산에서 제외(2026-12-20)
    for (var c = n.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && c.textContent.trim()) return 2;
    return false;
  }
  // 글자만 있는 상자는 상자 테두리가 아니라 실제 글자 줄 위치로(빈 줄·줄 간격 때문에 생기는 숨은 공백 반영, 2026-12-20)
  function textRect(n, r) { try { var g = D.createRange(), t = null, b = null; for (var c = n.firstChild; c; c = c.nextSibling) { if (c.nodeType === 3 && !c.textContent.trim()) continue; if (c.nodeType !== 3 && c.nodeType !== 1) continue; if (!t) t = c; b = c; } if (!t) return r; g.setStartBefore(t); g.setEndAfter(b); var q = g.getBoundingClientRect(); return q.height > 0 ? q : r; } catch (e) { return r; } }
  // 2026-12-20: 바탕색과 거의 같은 옅은 배경(밝기 차 6 이하)은 눈에 안 보이는 공백 — 라이브 검사(화면 픽셀)와 같은 기준으로 맞춤(빈 간격 113px 초과 오탐·실제 공백 정리)
  function lum(c) { var m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/.exec(c || ''); return m ? (m[1] * 299 + m[2] * 587 + m[3] * 114) / 1000 : -99; }
  function nearPG(bg) { var a = lum(bg), b = lum(PG && PG.indexOf(', 0)') < 0 ? PG : 'rgb(255, 255, 255)'); return a >= 0 && b >= 0 && Math.abs(a - b) <= 6; }
  function inkEdge(box, top) {
    if (!PG) { PG = getComputedStyle(D.body).backgroundColor; if (!PG || PG.indexOf(', 0)') >= 0) PG = getComputedStyle(D.documentElement).backgroundColor; }
    var R = box.getBoundingClientRect(), p0 = paints(box, R); if (p0 && p0 !== 2) return top ? R.top : R.bottom;
    var best = top ? Infinity : -Infinity, all = box.getElementsByTagName('*'), d3 = [];
    if (p0 === 2) { var tr = textRect(box, R); best = top ? tr.top : tr.bottom; }
    // 3D 기울임 장식(바닥면 등)은 상자 밖으로 테두리만 길게 잡히고 실제로는 거의 안 보임 — 간격 계산에서 제외(2026-12-18)
    for (var j = 0; j < all.length && j < 4000; j++) if (/matrix3d/.test(getComputedStyle(all[j]).transform)) d3.push(all[j]);
    for (var i = 0; i < all.length && i < 4000; i++) {
      var n = all[i], r = n.getBoundingClientRect(); if (r.height < 1 || r.width < 1) continue;
      if (d3.length && d3.some(function (z) { return z.contains(n); })) continue;
      if (top ? r.top >= best : r.bottom <= best) continue;
      if (getComputedStyle(n).position === 'fixed') continue;
      if (n.closest && n.closest('details:not([open])') && !n.closest('summary')) { var dt = n.closest('details:not([open])'); if (dt !== n) continue; } // 접힌 details 속 내용은 화면에 안 보임(2026-12-20)
      var pp = paints(n, r); if (pp === 2) r = textRect(n, r);
      if (pp) { var t0 = r.top, b0 = r.bottom; for (var a = n.parentElement; a && a !== box.parentElement; a = a.parentElement) { var ac = getComputedStyle(a); if (ac.overflow !== 'visible' || ac.overflowY !== 'visible') { var ar = a.getBoundingClientRect(); t0 = Math.max(t0, ar.top); b0 = Math.min(b0, ar.bottom); } } // 잘려 안 보이는 부분(overflow 숨김)은 제외(2026-12-20)
        if (b0 > t0) best = top ? Math.min(best, t0) : Math.max(best, b0); }
    }
    return isFinite(best) ? best : (top ? R.top : R.bottom);
  }
  function inkTop(n) { return inkEdge(n, true); }
  function inkBot(n) { return inkEdge(n, false); }
  // 박스 안 탭 화면에서도 내용 덩어리 사이 보이는 공백을 2~3cm로
  function inner(pn) {
    if (!pn || pn.hidden || pn.getAttribute('data-sp')) return;
    var kids = [].filter.call(pn.children, function (n) { return vis(n) && n.getBoundingClientRect().height > 60; });
    for (var i = 1; i < kids.length; i++) {
      var el = kids[i], gap = inkTop(el) - inkBot(kids[i - 1]);
      if (gap >= 38 && gap <= 75) continue;
      if (gap < 38 && gap >= 0) continue; // 좁은 곳은 그대로(원래 디자인)
      var mt = parseFloat(getComputedStyle(el).marginTop) || 0;
      el.style.setProperty('margin-top', Math.round(mt + (56 - gap)) + 'px', 'important');
    }
    pn.setAttribute('data-sp', '1');
  }
  function spacing() { sp1(); sp1(); [].forEach.call(D.querySelectorAll('.grn-p:not([hidden])'), function (pn) { pn.removeAttribute('data-sp'); try { inner(pn); } catch (e) {} }); }
  function sp1() {
    var T = 56, MIN = 54, MAX = 58; // 2026-12-20 대표 지시: 넓은 빈 공간은 모두 1~2cm 이하(목표 1.5cm)
    // 2026-12-20: 목표 94→85px(약 2.25cm) — 같은 색 안쪽 여백이 더해져도 3cm(113px)를 넘지 않게 여유
    var els = [].slice.call(D.querySelectorAll('.grn')); var bk = D.getElementById('gip-book5'); if (bk) els.push(bk); var dk = D.getElementById('gip-desk'); if (dk) els.push(dk); var gw = D.getElementById('gip-watch'); if (gw) els.push(gw); // 본문 밖 관심 상자도 2~3cm(2026-12-20) // 본문 밖 안내 데스크도 2~3cm(2026-12-18)
    // 박스와 같은 줄(형제)에 있는 큰 컨테이너들도 모두 2~3cm
    var g1 = D.querySelector('.grn[data-main]') || els[0];
    if (g1) { var sib = [].filter.call(g1.parentNode.children, function (n) { return vis(n) && n.tagName !== 'FOOTER' && !/footer/i.test(n.className || '') && n.getBoundingClientRect().height > 60; }); sib.slice(1).forEach(function (n) { if (els.indexOf(n) < 0) els.push(n); }); }
    els.sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; });
    els.forEach(function (el) {
      var p = el.previousElementSibling; while (p && !vis(p)) p = p.previousElementSibling;
      if (!p) return;
      var gap = inkTop(el) - inkBot(p);
      var help = el.id === 'grn-help', mn = help ? 15 : MIN, mx = help ? 24 : MAX, tg = help ? 19 : T; // 이용 안내 · 고객 지원 상자 위는 5mm
      if (gap >= mn && gap <= mx) return;
      if (gap > mx) { var q = p, z = 0; for (var d = 0; q && d < 4; d++) { if (parseFloat(getComputedStyle(q).marginBottom) > 0) { q.style.setProperty('margin-bottom', '0px', 'important'); z = 1; } var qc = getComputedStyle(q); if (parseFloat(qc.paddingBottom) > 0 || parseFloat(qc.borderBottomWidth) > 0) break; q = q.lastElementChild; while (q && !vis(q)) q = q.previousElementSibling; } // 안쪽 마지막 상자의 아래 여백이 겹쳐(collapse) 벌어지는 경우까지 정리(2026-12-20)
        if (z) { gap = inkTop(el) - inkBot(p); if (gap >= mn && gap <= mx) return; } }
      var mt = parseFloat(getComputedStyle(el).marginTop) || 0, nm = Math.round(mt + (tg - gap));
      if (p.id === 'gip-awards-notice') nm = 0; // 어워즈 박스 아래는 박스 쪽 2cm로 고정(2026-12-18, 12-19 3→2cm)
      el.style.setProperty('margin-top', Math.max(0, Math.min(nm, 120)) + 'px', 'important'); // 계산이 어긋나도 3cm 넘게 벌어지지 않게
    });
    var aw = D.getElementById('gip-awards-notice'); if (aw) aw.style.setProperty('margin-bottom', '1.5cm', 'important'); // 3cm(113.4px)는 테두리·안쪽 여백과 합쳐 검사 기준 113px을 넘어 빈 간격 실패 → 2cm(약 76px, 2026-12-19)
  }

  // 40개 사이트 공통 운영 원칙 — 1인 유니콘 12조건(대표 지시 2026-12-18)
  function solo12() {
    if (/^\/safety(\/|$)/.test(location.pathname)) return; // 안전도움에는 넣지 않음(대표 지시 2026-12-18)
    if (/^\/(together|stock|halfday|export|review|ieum|ceoclass)(\/|$)/.test(location.pathname)) return; // 추가 7개 홈은 상담 지원만(2026-12-19)
    if (D.getElementById('gip-solo12') || D.getElementById('solo12') || (!D.getElementById('grn-help') && !D.getElementById('gip-hye'))) return;
    var s = D.createElement('section'); s.id = 'gip-solo12'; s.setAttribute('aria-labelledby', 'gip-solo12-h');
    s.innerHTML = '<h2 id="gip-solo12-h">창업자 1명 + AI 에이전트 군단 — 마케팅 없이 유니콘으로 키우는 12가지 조건</h2><p class="s12-l">GIP 40개 사이트는 이 12가지 조건을 공통 운영 원칙으로 씁니다. 상품은 결국 <b>신뢰</b>입니다.</p><h3>신뢰를 상품으로</h3><ol class="s12-g" start="1"><li><i>01</i><b>결과를 먼저 보여 주기</b><span>결제 전에 고객이 직접 써 보게 합니다. 무료 체험이 곧 영업사원입니다.</span></li><li><i>02</i><b>숫자는 공개, 모르면 모른다고</b><span>지어낸 숫자 없이 출처와 한계를 함께 밝힙니다.</span></li><li><i>03</i><b>창업자의 이력이 보증서</b><span>확인할 수 있는 경력·성과·저서를 앞에 둡니다.</span></li><li><i>04</i><b>AI가 만들고 사람이 책임</b><span>위험한 일은 안내와 판단을 나누고 최종 확인은 사람이 합니다.</span></li></ol><h3>1명이 군단을 지휘</h3><ol class="s12-g" start="5"><li><i>05</i><b>업무를 에이전트 단위로</b><span>개발·응대·콘텐츠·정산을 전담 에이전트에 맡기고 창업자는 방향·승인·품질만 잡습니다.</span></li><li><i>06</i><b>자동 검증이 사람을 대신</b><span>같은 기준표로 기계가 먼저 걸러 1명이 수백 개 결과물을 감당합니다.</span></li><li><i>07</i><b>두 번 나오면 시스템으로</b><span>반복되는 일은 바로 프로그램·템플릿으로 만듭니다.</span></li><li><i>08</i><b>고정비는 0에 가깝게</b><span>사무실·인건비·유료 도구를 최소화해 손익분기점을 낮춥니다.</span></li></ol><h3>광고 없이 성장</h3><ol class="s12-g" start="9"><li><i>09</i><b>고객이 고객을 데려오게</b><span>결과물 자체가 공유되게 만들고 추천 보상은 투명하게 운영합니다.</span></li><li><i>10</i><b>콘텐츠가 영업을 대신</b><span>매일의 글·분석·영상이 쌓여 검색과 신뢰가 됩니다.</span></li><li><i>11</i><b>좁게 1등, 옆으로 복제</b><span>한 업종의 한 문제를 끝까지 해결한 뒤 이웃 업종으로 옮겨 갑니다.</span></li><li><i>12</i><b>처음부터 세계 시장</b><span>다국어·해외 결제·해외 계약서를 초기에 넣어 둡니다.</span></li></ol><p class="s12-n">유니콘은 기업가치 1조 원 이상의 비상장 기업을 말합니다. 위 조건은 가능성을 높이는 설계도이며 유니콘 달성을 보장하지 않습니다. <a href="https://www.gipax.kr/unicorn/#solo12">유니콘패스에서 자세히 보기 →</a></p>';
    var at = D.getElementById('gip-hye') || D.getElementById('grn-help'); at.parentNode.insertBefore(s, at);
  }

  // ── ③ 아래쪽 공통 안내 통합 ────────────
  function bottom() {
    try { solo12(); } catch (e) {}
    var have = BOTTOM.map(function (x) { return [x[1], D.getElementById(x[0])]; }).filter(function (x) { return x[1] && !x[1].closest('.grn'); });
    // 2026-12-19 대표 지시: 추가 7개 홈은 '이용 안내 · 고객 지원' 메뉴에 '상담 지원'만 노출
    var ONLY = /^\/(together|stock|halfday|export|review|ieum|ceoclass)(\/|$)/.test(location.pathname) && location.hostname.replace(/^www\./, '') === 'gipax.kr';
    if (ONLY) {
      if (!D.getElementById('grn-only-css')) { var oc = D.createElement('style'); oc.id = 'grn-only-css'; oc.textContent = '#gip-solo12,#gip-hye,#gph-sec,#gip-sub,#gip-sec{display:none!important}'; D.head.appendChild(oc); }
      BOTTOM.forEach(function (x) { if (x[0] !== 'gip-intake') { var e = D.getElementById(x[0]); if (e && !e.closest('#grn-help')) rm(e); } });
      var old1 = D.getElementById('grn-help');
      if (old1) { [].forEach.call(old1.querySelectorAll('.grn-p > *'), function (n) { if (n.id === 'gip-intake') old1.parentNode.insertBefore(n, old1); }); rm(old1); }
      var ik = D.getElementById('gip-intake'); if (!ik) return;
      var mk1 = D.createComment('grn'); ik.parentNode.insertBefore(mk1, ik);
      var b1 = makeBox('이용 안내 · 고객 지원', [['상담 접수', [ik], '상담 접수']]); b1.id = 'grn-help';
      mk1.parentNode.insertBefore(b1, mk1); rm(mk1); return;
    }
    if (!have.length) return;
    var first = have[0][1], parent = first.parentNode, mark = D.createComment('grn');
    parent.insertBefore(mark, first);
    var old = D.getElementById('grn-help'); if (old) { // 이미 있으면 새 항목만 추가하지 않고 다시 구성
      [].forEach.call(old.querySelectorAll('.grn-p > *'), function (n) { parent.insertBefore(n, mark); }); rm(old);
      have = BOTTOM.map(function (x) { return [x[1], D.getElementById(x[0])]; }).filter(function (x) { return x[1]; });
    }
    var box = makeBox('이용 안내 · 고객 지원', have.map(function (x) { return [x[0], [x[1]], x[0]]; }));
    box.id = 'grn-help';
    parent.insertBefore(box, mark); rm(mark);
  }

  // 탭 전환 뒤 위치 이동: 멀면 바로 이동(부드러운 이동이 길어지면 엉뚱한 곳에 멈춤), 자리 잡은 뒤 한 번 더 맞춤
  function go(t) {
    var far = Math.abs(t.getBoundingClientRect().top) > 1500 || matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollIntoView({ behavior: far ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function () { var r = t.getBoundingClientRect(); if (r.top < -5 || r.top > innerHeight * 0.5) t.scrollIntoView({ block: 'start' }); }, far ? 250 : 700);
  }
  function hash() {
    var id = decodeURIComponent((location.hash || '').slice(1)); if (!id) return;
    var t = D.getElementById(id); if (t && reveal(t)) setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 30);
  }
  D.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    var t = D.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    if (t && reveal(t)) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); setTimeout(function () { go(t); }, 30); }
  }, true);
  W.addEventListener('hashchange', hash);
  // 2026-12-22 정밀 검증 C50: 메뉴를 누른 직후 공통 레이어가 간격·섹션을 늦게 정리하면 대상이 화면 밖으로 밀림 → 3초 동안 위치를 지켜 다시 맞춤
  var watchT = null, watchUntil = 0, watchAt = 0, userMoved = false;
  function keep(me) {
    if (!watchT || watchT !== me) return;
    if (userMoved || Date.now() > watchUntil) { watchT = null; return; }
    if (watchT.isConnected && watchT.offsetParent !== null) { var r = watchT.getBoundingClientRect(); if (r.top < -5 || r.top > innerHeight * 0.5) watchT.scrollIntoView({ block: 'start' }); }
    setTimeout(function () { keep(me); }, 150);
  }
  function nudge() { // 다른 스크립트가 도착 직후 화면을 옮기거나 위쪽 내용이 늘어나면 바로 다시 맞춤
    var me = watchT; if (!me || userMoved || Date.now() > watchUntil || Date.now() - watchAt < 900) return;
    if (me.isConnected && me.offsetParent !== null) { var r = me.getBoundingClientRect(); if (r.top < -5 || r.top > innerHeight * 0.5) me.scrollIntoView({ block: 'start' }); }
  }
  var rafK = 0; W.addEventListener('scroll', function () { if (!watchT || rafK) return; rafK = requestAnimationFrame(function () { rafK = 0; nudge(); }); }, { passive: true });
  try { new ResizeObserver(function () { if (watchT) nudge(); }).observe(D.body || D.documentElement); } catch (x) {}
  W.addEventListener('click', function () { watchT = null; }, true); // 다른 곳을 누르면 이전 대상 지키기 중단(상담 창 등 다른 동작과 겹치지 않게)
  ['wheel', 'touchmove'].forEach(function (ev) { W.addEventListener(ev, function () { userMoved = true; }, { passive: true }); });
  W.addEventListener('keydown', function (e) { if (/^(PageUp|PageDown|ArrowUp|ArrowDown|Home|End| )$/.test(e.key)) userMoved = true; });
  D.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href').length < 2) return;
    var t; try { t = D.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))); } catch (x) { return; } if (!t) return;
    watchT = t; watchAt = Date.now(); watchUntil = watchAt + 3000; userMoved = false; var me = t; setTimeout(function () { keep(me); }, 300);
  }, true);

  // 각 홈 첫 박스 맨 위 한 줄(대표 지시 2026-12-18)
  function topLine() {
    if (D.getElementById('grn-top1')) return; var b = D.querySelector('.grn[data-main]'); if (!b) return;
    var d = D.createElement('div'); d.id = 'grn-top1';
    d.innerHTML = '<a href="https://www.gipax.kr/">중소기업 지원부터 일상생활에 필요한 <b>서식 + 양식 + 비법 + 민원 해결책</b>, GIPAX ORBIT에 모두 모았다</a>';
    b.insertBefore(d, b.firstChild);
  }
  function run() { try { clean(); } catch (e) {} try { css(); group(); topLine(); } catch (e) {} try { bottom(); bookLast(); spacing(); } catch (e) {} }
  run(); setTimeout(hash, 50);
  setTimeout(function () { try { clean(); bottom(); bookLast(); spacing(); } catch (e) {} }, 3500);
  setTimeout(function () { try { clean(); bottom(); bookLast(); spacing(); } catch (e) {} }, 7000);
  setTimeout(function () { try { spacing(); } catch (e) {} }, 11000);
  setTimeout(function () { try { spacing(); } catch (e) {} }, 12000);
  var rt; W.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { try { spacing(); } catch (e) {} }, 500); });
  W.GIP_RENEW = { v: 1, key: KEY, run: run };
})();
