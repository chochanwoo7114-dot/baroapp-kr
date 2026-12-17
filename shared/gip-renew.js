/* GIP 25개 홈 리뉴얼 레이어 v1 — 2026-12-17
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
    [/24개 홈페이지에 모두 담았다|24개 홈페이지, 서로를 키우는|선순환 고리|함께 쓰면 좋은 GIP 상품/, []],
    [/좋았던 상품, 카카오톡으로 소개/, ['matgimai.com']],
    [/CEO를 위한 정부 지원 서포트/, ['policyfund.co.kr']],
    [/1,000권 서가|INTELCORE 북스 1차|12월 출간 도서/, ['intelcore.kr']],
    [/현장을 40년 지켜본 기자의 직설|데일리머니 · 경제투데이/, ['globalinvestpartner.com', 'intelcore.kr']],
    [/AI를 쓰는 고객이 돈을 버는 구조|개인 AI 에이전트의 강점 12가지/, ['matgimai.com']],
    [/무엇이 바뀌었나|전수 점검 결과|점검에서 찾은 보완점|시험 실행 결과|표기 기준|내부 개발 현황|개발 로드맵/, []]
  ];
  var DROP_IDS = ['gip-mk', 'gip-saju', 'gip-badge-appx', 'gip-next', 'gip-only30', 'gip-faq30', 'gip-growth', 'gip-prods', 'gip-slogan', 'gip-note', 'gip-end', 'gid5'];
  var BOTTOM = [['gip-hye', '받는 혜택'], ['gph-sec', '휴대폰 도구'], ['gip-intake', '상담 접수'], ['gip-sub', '소식 받기'], ['gip-sec', '보안 도구']];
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
    [].forEach.call(D.querySelectorAll('[id^=gw-],[id^=gip-s100],.gip-s100,section.gbw-row,div.gbw,#baroapp-widget'), function (e) { if (KEY !== 'baroapp.kr' || !/baroapp-widget/.test(e.id)) rm(e); });
    if (KEY !== 'bizauto.co.kr') rm(D.getElementById('gip-pdfx'));
    if (KEY !== 'gipguard.kr') rm(D.getElementById('gip-sec'));
    if (KEY !== 'matgimai.com') rm(D.getElementById('gip-ax-top'));
    if (KEY !== 'intelcore.kr') rm(D.getElementById('gip-book5'));
    if (KEY !== 'globalinvestpartner.com') { rm(D.getElementById('gip-awards-notice')); rm(D.getElementById('gip-roll')); }
    if (!/kwave/.test(KEY)) [].forEach.call(D.querySelectorAll('.gip-kband,[id^=gip-kb]'), function (e) { if (e.tagName !== 'STYLE') rm(e); });
    [].forEach.call(D.querySelectorAll('h2'), function (h) {
      if (!h.isConnected || (injected(h) && !h.closest('.grn-p'))) return;
      var t = txt(h);
      for (var i = 0; i < REPEAT.length; i++) if (REPEAT[i][0].test(t) && REPEAT[i][1].indexOf(KEY) < 0) { dropUnit(h); return; }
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
      '.grn{max-width:1180px;margin:94px auto;padding:0 16px;box-sizing:border-box;font-family:inherit}' +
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
      '#grn-top1{margin:0 0 10px;padding:12px 16px;border-radius:12px;background:#0F2A4A;text-align:center}#grn-top1 a{color:#fff!important;text-decoration:none;font-weight:900;font-size:clamp(16px,1.9vw,20px);line-height:1.4;word-break:keep-all}#grn-top1 b{color:#FCD34D}' +
      'html body .upg-lite-share>p{display:block;margin:0 0 12px;padding:16px 20px;border-radius:12px;background:' + BAR + '!important;color:#fff!important;font-weight:900!important;font-size:clamp(18px,2.2vw,22px)!important;line-height:1.45;text-align:center;word-break:keep-all}' +
      '.grn-p>*{margin-left:auto!important;margin-right:auto!important}' +
      '.grn-p>section,.grn-p>div{margin-top:0!important}' +
      '@media(max-width:700px){.grn-t{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch}.grn{margin:80px auto;padding:0 8px}.grn-t button{padding:10px 13px;font-size:14px}.grn-b{padding:4px 0 10px}}';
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
    if ((parseFloat(cs.borderTopWidth) > 0 && cs.borderTopColor.indexOf(', 0)') < 0) || (parseFloat(cs.borderBottomWidth) > 0 && cs.borderBottomColor.indexOf(', 0)') < 0)) return true;
    if (cs.backgroundImage !== 'none') return true;
    var bg = cs.backgroundColor; if (bg && bg !== 'transparent' && bg.indexOf(', 0)') < 0 && bg !== PG && bg !== 'rgb(255, 255, 255)') return true;
    if (cs.boxShadow !== 'none') return true;
    for (var c = n.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && c.textContent.trim()) return true;
    return false;
  }
  function inkEdge(box, top) {
    if (!PG) { PG = getComputedStyle(D.body).backgroundColor; if (!PG || PG.indexOf(', 0)') >= 0) PG = getComputedStyle(D.documentElement).backgroundColor; }
    var R = box.getBoundingClientRect(); if (paints(box, R)) return top ? R.top : R.bottom;
    var best = top ? Infinity : -Infinity, all = box.getElementsByTagName('*');
    for (var i = 0; i < all.length && i < 4000; i++) {
      var n = all[i], r = n.getBoundingClientRect(); if (r.height < 1 || r.width < 1) continue;
      if (top ? r.top >= best : r.bottom <= best) continue;
      if (getComputedStyle(n).position === 'fixed') continue;
      if (paints(n, r)) best = top ? r.top : r.bottom;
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
      if (gap >= 60 && gap <= 113) continue;
      if (gap < 60 && gap >= 0) continue; // 좁은 곳은 그대로(원래 디자인)
      var mt = parseFloat(getComputedStyle(el).marginTop) || 0;
      el.style.setProperty('margin-top', Math.round(mt + (94 - gap)) + 'px', 'important');
    }
    pn.setAttribute('data-sp', '1');
  }
  function spacing() { sp1(); sp1(); [].forEach.call(D.querySelectorAll('.grn-p:not([hidden])'), function (pn) { pn.removeAttribute('data-sp'); try { inner(pn); } catch (e) {} }); }
  function sp1() {
    var T = 94, MIN = 76, MAX = 113;
    var els = [].slice.call(D.querySelectorAll('.grn')); var bk = D.getElementById('gip-book5'); if (bk) els.push(bk);
    // 박스와 같은 줄(형제)에 있는 큰 컨테이너들도 모두 2~3cm
    var g1 = D.querySelector('.grn[data-main]') || els[0];
    if (g1) { var sib = [].filter.call(g1.parentNode.children, function (n) { return vis(n) && n.tagName !== 'FOOTER' && !/footer/i.test(n.className || '') && n.getBoundingClientRect().height > 60; }); sib.slice(1).forEach(function (n) { if (els.indexOf(n) < 0) els.push(n); }); }
    els.sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; });
    els.forEach(function (el) {
      var p = el.previousElementSibling; while (p && !vis(p)) p = p.previousElementSibling;
      if (!p) return;
      var gap = inkTop(el) - inkBot(p);
      if (gap >= MIN && gap <= MAX) return;
      if (gap > MAX && parseFloat(getComputedStyle(p).marginBottom) > 0) { p.style.marginBottom = '0px'; gap = inkTop(el) - inkBot(p); if (gap >= MIN && gap <= MAX) return; }
      var mt = parseFloat(getComputedStyle(el).marginTop) || 0;
      el.style.setProperty('margin-top', Math.round(mt + (T - gap)) + 'px', 'important');
    });
  }

  // ── ③ 아래쪽 공통 안내 통합 ────────────
  function bottom() {
    var have = BOTTOM.map(function (x) { return [x[1], D.getElementById(x[0])]; }).filter(function (x) { return x[1] && !x[1].closest('.grn'); });
    if (have.length < 2) return;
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

  function hash() {
    var id = decodeURIComponent((location.hash || '').slice(1)); if (!id) return;
    var t = D.getElementById(id); if (t && reveal(t)) setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 30);
  }
  D.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    var t = D.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    if (t && reveal(t)) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); setTimeout(function () { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30); }
  }, true);
  W.addEventListener('hashchange', hash);

  // 각 홈 첫 박스 맨 위 한 줄(대표 지시 2026-12-18)
  function topLine() {
    if (D.getElementById('grn-top1')) return; var b = D.querySelector('.grn[data-main]'); if (!b) return;
    var d = D.createElement('div'); d.id = 'grn-top1';
    d.innerHTML = '<a href="https://globalinvestpartner.com/">국내 최초로 중소기업 <b>TOTAL AI 지원 시스템</b>, 25개 사이트에 모두 모았다</a>';
    b.insertBefore(d, b.firstChild);
  }
  function run() { try { clean(); } catch (e) {} try { css(); group(); topLine(); } catch (e) {} try { bottom(); bookLast(); spacing(); } catch (e) {} }
  run(); setTimeout(hash, 50);
  setTimeout(function () { try { clean(); bottom(); bookLast(); spacing(); } catch (e) {} }, 3500);
  setTimeout(function () { try { clean(); bottom(); bookLast(); spacing(); } catch (e) {} }, 7000);
  setTimeout(function () { try { spacing(); } catch (e) {} }, 12000);
  var rt; W.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { try { spacing(); } catch (e) {} }, 500); });
  W.GIP_RENEW = { v: 1, key: KEY, run: run };
})();
