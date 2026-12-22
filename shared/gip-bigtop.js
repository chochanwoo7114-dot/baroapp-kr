/* GIP 40개 홈 — 큰 컨테이너 박스(바탕색 있는 첫 화면 큰 상자)를 맨 위에 (2026-12-20 대표 지시)
   사이트 머리글(로고·메뉴)과 GIP 지주의 「40개 사이트의 관문」 띠만 그 위에 두고,
   큰 상자 위에 끼어 있던 띠·줄(24개국 언어 줄, 한눈 메뉴 줄, 안내 띠 등)은 큰 상자 바로 아래로 옮긴다. 내용은 지우지 않는다. */
(function () {
  var D = document;
  if (window.__gipBigTop || window.top !== window.self) return; window.__gipBigTop = 1;
  var KEEP = /^(gip-qroll|gip-skip|rn-top|gip-en-bar|gip-flags|gip-roll|gip-hook39|gip-hubband)$/;   // 큰 상자 아래로 옮기지 않을 것
  // 2026-12-20 대표 지시: 「40개 사이트의 관문」 띠(지주) → 24개국 언어 띠 → GIP 중소기업 TOTAL AI 롤링 띠를 마크(머리글) 위 맨 꼭대기에
  var TOPS = ['gip-qroll', 'gip-roll', 'gip-en-bar', 'gip-flags'];
  // 홈별 추가 설정 (2026-12-20 대표 지시) — 비즈오토: 찾기 띠(한눈 메뉴)도 마크 위로, 1줄 띠 2개는 본문 중간중간에
  var HOST = location.hostname.replace(/^www\./, '');
  var PER = { 'bizauto.co.kr': { top: ['gip-hub'], spread: ['gip-hook39', 'gip-hubband'] } };
  var CFG = PER[HOST] || { top: ['gip-hub'], spread: ['gip-hook39', 'gip-hubband'] };   // 2026-12-20 대표 지시: 40개 홈 모두 같게
  if (HOST === 'gipax.kr' && /^\/stock(\/|$)/.test(location.pathname)) CFG = { under: ['gip-hub'], spread: ['gip-hook39', 'gip-hubband'] };   // 2026-12-20 대표 지시: 재고현금은 찾기 메뉴 바를 마크 밑에
  if (CFG.top) TOPS = TOPS.concat(CFG.top);
  function vis(e) { var cs = getComputedStyle(e); return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.position !== 'fixed' && e.offsetHeight > 0; }
  function painted(e) {
    var cs = getComputedStyle(e), bg = cs.backgroundColor;
    if (cs.backgroundImage !== 'none') return true;
    var m = bg.match(/rgba?\(([^)]+)\)/); if (!m) return false;
    var v = m[1].split(',').map(parseFloat); if (v.length > 3 && v[3] < 0.5) return false;
    return !(v[0] > 250 && v[1] > 250 && v[2] > 250);        // 흰색이 아닌 바탕(연회색 포함)
  }
  function bigBox() {
    var vw = innerWidth, best = null, first = null;
    var cands = [].slice.call(D.querySelectorAll('main section, main > div, body > section, body > div, main > header, #rn-hero, [class*="hero"]'));
    for (var i = 0; i < cands.length; i++) {
      var e = cands[i]; if (!vis(e) || e.closest('#gip-hub,#gip-lang,nav,footer,#gbr,#gip-syn5,#rn-top')) continue;
      var r = e.getBoundingClientRect(); if (r.height < 260 || r.width < vw * 0.55) continue;
      var y = r.top + scrollY; if (y > 2600) continue;
      var p = painted(e) || [].slice.call(e.querySelectorAll(':scope > *, :scope > * > *, :scope > * > * > *')).some(function (c) { var cr = c.getBoundingClientRect(); return cr.height > 200 && cr.width > vw * 0.5 && painted(c); });
      if (p && (!best || y < best.y - 1)) best = { el: e, y: y };
      if (!first || y < first.y - 1) first = { el: e, y: y };
    }
    if (!best) best = first;                                 // 바탕색 상자가 없으면 첫 큰 상자
    if (!best) return null;
    var b = best.el;                                           // 같은 자리 바깥쪽 상자로 올라가 섹션 단위로 옮김
    while (b.parentElement && b.parentElement !== D.body && b.parentElement.tagName !== 'MAIN' && Math.abs(b.parentElement.getBoundingClientRect().top - b.getBoundingClientRect().top) < 4 && b.parentElement.offsetHeight < b.offsetHeight + 40) b = b.parentElement;
    return b;
  }
  function strips(big) {
    var by = big.getBoundingClientRect().top + scrollY, out = [];
    [].slice.call(D.querySelectorAll('body > *, main > *, body > div > *, header ~ *')).forEach(function (e) {
      if (e === big || e.contains(big) || big.contains(e) || !vis(e)) return;
      if (KEEP.test(e.id) || e.getAttribute('data-bigtop') === 'top' || (e.closest && e.closest('#gip-qroll,#rn-top,#gip-skip,#gip-en-bar,#gip-flags,[data-bigtop=top]')) || (e.tagName === 'A' && /바로가기|skip/i.test(e.textContent + e.className)) || /^(SCRIPT|STYLE|LINK|HEADER|MAIN|FOOTER)$/.test(e.tagName) || e.matches('header,[role=banner]')) return;
      var r = e.getBoundingClientRect(), y = r.top + scrollY;
      if (y + r.height > by + 2 || r.height > 220) return;    // 큰 상자보다 위에 있는 얇은 띠만
      if (getComputedStyle(e).position === 'sticky' && e.tagName === 'NAV' && !/gip-/.test(e.id)) return;
      if (out.some(function (o) { return o.contains(e); })) return;
      out.push(e);
    });
    return out.sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; });
  }
  function topStrips() {
    var list = [];
    TOPS.forEach(function (id) {
      var e = D.getElementById(id); if (!e || e.offsetHeight > 130) return;   // 띠(얇은 줄)만 — 큰 상자는 옮기지 않음
      if (list.some(function (o) { return o.contains(e); })) return;           // 다른 띠 안에 든 것은 바깥 띠와 함께
      list.push(e);
    });
    var anchor = null;
    [].some.call(D.body.children, function (c) {
      if (list.indexOf(c) > -1 || c.id === 'gip-skip' || /^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE)$/.test(c.tagName) || (c.tagName === 'A' && /바로가기|skip/i.test(c.textContent + c.className))) return false;
      anchor = c; return true;
    });
    list.forEach(function (e) { if (e.nextElementSibling !== anchor || e.parentNode !== D.body) D.body.insertBefore(e, anchor); e.setAttribute('data-bigtop', 'top'); if (e.id === 'gip-hub') { e.style.setProperty('position', 'relative', 'important'); e.style.setProperty('top', '0', 'important'); e.style.setProperty('margin-top', '0', 'important'); e.style.setProperty('margin-bottom', '0', 'important'); } });
  }
  function spread() {                                           // 1줄 띠를 본문 큰 구역 사이사이에 고르게
    if (!CFG.spread) return;
    var main = D.querySelector('main') || D.body;
    var secs = [].filter.call(main.children, function (c) { return c.offsetHeight > 300 && !/^gip-/.test(c.id) && !/SCRIPT|STYLE/.test(c.tagName); });
    if (secs.length < 3) return;
    CFG.spread.forEach(function (id, i) {
      var e = D.getElementById(id); if (!e || e.getAttribute('data-spread')) return;
      var at = secs[Math.min(secs.length - 1, Math.round((i + 1) * secs.length / (CFG.spread.length + 1)))];
      at.parentNode.insertBefore(e, at.nextSibling); e.setAttribute('data-spread', '1'); e.style.margin = '56px auto';   /* 2026-12-20 대표 지시: 띠·상자 간격 1.5cm */
    });
  }
  function under() {                                           // 마크(사이트 머리글) 바로 밑에 둘 띠
    if (!CFG.under) return;
    var hd = D.querySelector('body > header, header.site-head, header'); if (!hd) return;
    while (hd.parentNode !== D.body && hd.parentNode.parentNode && hd.parentNode.offsetHeight < 260) hd = hd.parentNode;
    CFG.under.forEach(function (id) { var e = D.getElementById(id); if (!e) return; if (hd.nextElementSibling !== e) hd.parentNode.insertBefore(e, hd.nextSibling);
      e.setAttribute('data-bigtop', 'under'); e.style.setProperty('position', 'relative', 'important'); e.style.setProperty('top', '0', 'important'); e.style.setProperty('margin', '0', 'important'); });
  }
  // 2026-12-20 대표 지시: 각 컨테이너 상자와 띠 줄 사이 간격을 모두 1.5cm(56px)로
  var G15 = 56, TOPBAR = /^(gip-skip|gip-qroll|gip-roll|gip-en-bar|gip-flags|gip-hub|rn-top|gip-hubtop)$/;
  function vis(e) { var r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.height > 30 && r.width > 280 && c.display !== 'none' && c.visibility !== 'hidden' && c.position !== 'fixed' && c.position !== 'absolute' && c.position !== 'sticky'; }
  function unp(e) { var c = getComputedStyle(e); return (c.backgroundColor === 'rgba(0, 0, 0, 0)' || c.backgroundColor === 'transparent') && c.backgroundImage === 'none' && !(parseFloat(c.borderTopWidth) > 0) && !(parseFloat(c.borderBottomWidth) > 0) && c.boxShadow === 'none'; }
  function isTop(e) { return TOPBAR.test(e.id || '') || e.tagName === 'HEADER' || /site-head|gnb|navbar/.test(e.className || ''); }
  function g15(parent, depth) {
    var kids = [].filter.call(parent.children, function (c) { return !/^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE)$/.test(c.tagName) && vis(c); });
    var big = kids.filter(function (c) { return c.getBoundingClientRect().height > 120; }).length;
    if (parent !== D.body && (kids.length < 3 || big < 2)) return;
    for (var i = 1; i < kids.length; i++) {
      var a = kids[i - 1], b = kids[i];
      if (isTop(a) || isTop(b) || a.contains(D.activeElement) && 0) continue;
      if (b.getBoundingClientRect().height < 30 || b.id === 'grn-help') continue;   // 이용 안내 · 고객 지원 상자 위는 5mm(대표 지시)
      var g = b.getBoundingClientRect().top - a.getBoundingClientRect().bottom;
      // 2026-12-23: 바탕 없는 구역의 안쪽 여백(위·아래)도 눈에는 빈칸 → 목표 간격에서 빼서 '보이는 빈칸'이 3cm(113px)를 넘지 않게
      var T = Math.max(16, G15 - (unp(a) ? parseFloat(getComputedStyle(a).paddingBottom) || 0 : 0) - (unp(b) ? parseFloat(getComputedStyle(b).paddingTop) || 0 : 0));
      if (Math.abs(g - T) <= 2 || g < -2) continue;
      var mb = parseFloat(getComputedStyle(a).marginBottom) || 0;
      if (mb) { a.style.setProperty('margin-bottom', '0px', 'important'); a.setAttribute('data-g15', '1'); g = b.getBoundingClientRect().top - a.getBoundingClientRect().bottom; }
      var mt = parseFloat(getComputedStyle(b).marginTop) || 0, nm = Math.round(mt + (T - g));
      if (nm < -40) continue;
      b.style.setProperty('margin-top', nm + 'px', 'important'); b.setAttribute('data-g15', '1');
    }
    if (depth < 3) kids.forEach(function (c) { if (c.getBoundingClientRect().height > 1500 && !/^(gip-hub|gip-qm|gip-call)$/.test(c.id)) g15(c, depth + 1); });
  }
  // 2026-12-20 대표 지시: 맨 위 띠들은 서로 붙이고, 상단 메뉴 바(머리글) 밑 첫 상자까지는 5mm(19px)만
  function topGap() {
    if (D.getElementById('rn-top')) return;   // 리뉴얼판은 renew.js 가 맞춤
    ['gip-qroll', 'gip-roll', 'gip-en-bar', 'gip-flags', 'gip-hub'].forEach(function (id) { var e = D.getElementById(id); if (e && e.parentNode === D.body) { e.style.setProperty('margin-top', '0px', 'important'); e.style.setProperty('margin-bottom', '0px', 'important'); e.setAttribute('data-g15', '1'); } });
    var hd = [].filter.call(D.querySelectorAll('body > header, body > div > header, header.site-head'), function (h) { return h.offsetHeight > 30 && getComputedStyle(h).position !== 'fixed'; })[0];
    if (!hd) return;
    hd.style.setProperty('margin-top', '0px', 'important'); hd.style.setProperty('margin-bottom', '0px', 'important'); hd.setAttribute('data-g15', '1');
    var hb = hd.getBoundingClientRect().bottom;
    // 머리글 다음에 보이는 첫 상자
    var n = hd; while (n && n !== D.body) { var sb = n.nextElementSibling; while (sb && (!vis(sb) || /^(SCRIPT|STYLE)$/.test(sb.tagName))) sb = sb.nextElementSibling; if (sb) { n = sb; break; } n = n.parentElement; }
    if (!n || n === D.body) return;
    function painted(e) { var c = getComputedStyle(e); return c.backgroundColor !== 'rgba(0, 0, 0, 0)' || c.backgroundImage !== 'none' || parseFloat(c.borderTopWidth) > 0 || c.boxShadow !== 'none'; }
    var pt = n; for (var d = 0; d < 6 && !painted(pt); d++) { var fc = [].filter.call(pt.children, vis)[0]; if (!fc) break; pt = fc; }
    // 2026-12-23: 두 칸 상자에서 첫 칸이 가운데 정렬이면 옆 칸이 머리글·국기 띠 위로 끌려 올라가던 문제 → 가장 높이 있는 내용을 기준으로 맞춤
    var hi = pt.getBoundingClientRect().top; [].forEach.call(n.querySelectorAll('*'), function (x) { var c = getComputedStyle(x), r = x.getBoundingClientRect(); if (r.height < 8 || r.width < 40 || r.bottom < 0 || c.position === 'fixed' || c.position === 'absolute' || c.display === 'none' || c.visibility === 'hidden' || +c.opacity === 0 || x.closest('[aria-hidden=true],[hidden]')) return; if (painted(x) || /^(IMG|SVG|VIDEO|CANVAS|H1|H2|P|INPUT|BUTTON)$/i.test(x.tagName)) hi = Math.min(hi, r.top); });
    var g = hi - hb, mt = parseFloat(getComputedStyle(n).marginTop) || 0;
    var TG = /globalinvestpartner\.com$/.test(HOST) ? 38 : 19;   // 2026-12-22 대표 지시: 마크 띠 밑 큰 상자까지 1cm 이하(퀀텀 1cm, 나머지 5mm)
    var nmt = Math.round(mt + TG - g); if (Math.abs(g - TG) > 2 && nmt <= 300) { n.style.setProperty('margin-top', nmt + 'px', 'important'); n.setAttribute('data-g15', '1'); }
    if (/globalinvestpartner\.com$/.test(HOST)) { var eb = D.getElementById('gip-en-bar'); if (eb && eb.parentNode === D.body) eb.style.setProperty('margin-top', '19px', 'important'); }   // 24개국 언어 띠 위 문구와 5mm
  }

  // 2026-12-22 대표 지시: GIP 마크 띠와 밑 큰 상자 사이 간격은 모든 홈에서 1cm(38px) 이하
  var CAP = 38, CAPT = 19;
  function vtop(e, depth) {   // 눈에 보이는 첫 내용(바탕·테두리·글자·그림)의 위치
    var c = getComputedStyle(e), r = e.getBoundingClientRect();
    if (c.backgroundColor !== 'rgba(0, 0, 0, 0)' || c.backgroundImage !== 'none' || parseFloat(c.borderTopWidth) > 0 || c.boxShadow !== 'none' || /^(IMG|SVG|VIDEO|CANVAS|INPUT|BUTTON|SELECT|TEXTAREA)$/i.test(e.tagName)) return r.top;
    var t = Infinity;
    for (var i = 0; i < e.childNodes.length; i++) { var n = e.childNodes[i];
      if (n.nodeType === 3 && n.textContent.trim()) { var rg = D.createRange(); rg.selectNodeContents(n); var rr = rg.getBoundingClientRect(); if (rr.height) t = Math.min(t, rr.top); }
      else if (n.nodeType === 1 && depth < 8) { var cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed' || cs.position === 'absolute') continue; t = Math.min(t, vtop(n, depth + 1)); }
      if (t < r.top + 2) break; }
    return t;
  }
  function shrink(e, need, depth) {   // 빈 여백(바깥 여백 → 안쪽 여백 → 첫 자식)에서 need 만큼 줄임
    if (need <= 0 || !e || depth > 5) return need;
    var c = getComputedStyle(e), mt = parseFloat(c.marginTop) || 0;
    if (mt > 0) { var k = Math.min(mt, need); e.style.setProperty('margin-top', (mt - k) + 'px', 'important'); e.setAttribute('data-cap1cm', '1'); need -= k; }
    var painted = c.backgroundColor !== 'rgba(0, 0, 0, 0)' || c.backgroundImage !== 'none' || parseFloat(c.borderTopWidth) > 0;
    if (need > 0 && !painted) { var pt = parseFloat(c.paddingTop) || 0; if (pt > 0) { var k2 = Math.min(pt, need); e.style.setProperty('padding-top', (pt - k2) + 'px', 'important'); e.setAttribute('data-cap1cm', '1'); need -= k2; }
      if (need > 0) { var fc = [].filter.call(e.children, function (x) { var s = getComputedStyle(x); return s.display !== 'none' && s.position !== 'absolute' && s.position !== 'fixed' && x.offsetHeight > 0; })[0]; need = shrink(fc, need, depth + 1); } }
    return need;
  }
  function nextBlock(a) { var n = a; while (n && n !== D.body) { var sb = n.nextElementSibling; while (sb && (/^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE)$/.test(sb.tagName) || !sb.offsetHeight || getComputedStyle(sb).position === 'fixed' || getComputedStyle(sb).position === 'absolute')) sb = sb.nextElementSibling; if (sb) return sb; n = n.parentElement; } return null; }
  function prevBlock(b) { var n = b; while (n && n !== D.body) { var sb = n.previousElementSibling; while (sb && (/^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE)$/.test(sb.tagName) || !sb.offsetHeight || getComputedStyle(sb).position === 'fixed' || getComputedStyle(sb).position === 'absolute' || sb.id === 'gip-skip')) sb = sb.previousElementSibling; if (sb) return sb; n = n.parentElement; } return null; }
  function capPair(a, b) {
    if (!a || !b || a.contains(b) || b.contains(a)) return;
    var g = vtop(b, 0) - a.getBoundingClientRect().bottom;
    if (!isFinite(g) || g <= CAP) return;
    var mb = parseFloat(getComputedStyle(a).marginBottom) || 0, need = g - CAPT;
    if (mb > 0) { var k = Math.min(mb, need); a.style.setProperty('margin-bottom', (mb - k) + 'px', 'important'); need -= k; }
    shrink(b, need, 0);
  }
  function cap1cm() {
    if (/(^|\.)gipax\.kr$/.test(HOST) && /^\/growth\//.test(location.pathname)) return;
    var hd = [].filter.call(D.querySelectorAll('body > header, body > div > header, header.site-head, header'), function (h) { var p = getComputedStyle(h).position; return h.offsetHeight > 30 && p !== 'fixed' && p !== 'absolute' && h.getBoundingClientRect().top + scrollY < 900 && !h.closest('section,article'); })[0];
    if (hd) capPair(hd, nextBlock(hd));
    var big = bigBox(); if (big && big.getBoundingClientRect().top + scrollY < 1000) { var pb = prevBlock(big); if (pb) capPair(pb, big); }
  }
  // 2026-12-23 버그 수정: 스크롤된 상태에서 topGap·cap1cm 을 돌리면 고정(sticky) 머리글 기준 좌표가 어긋나 본문 위에 수천 px 빈 여백이 생김(정밀검증 S44·S49).
  // → 맨 위(scrollY≈0)일 때만 계산하고, 스크롤 중이면 맨 위로 돌아왔을 때 한 번 다시 계산. 위쪽 여백은 300px 를 넘게 늘리지 않음.
  var topPending = false;
  function atTop() { return (window.scrollY || D.documentElement.scrollTop || 0) < 3; }
  function topFix() { try { g15(D.body, 0); } catch (e) {} try { topGap(); } catch (e) {} try { cap1cm(); } catch (e) {} }
  function onTopScroll() { if (atTop()) { removeEventListener('scroll', onTopScroll); topPending = false; topFix(); } }
  // 2026-12-23: 상자 간격 맞춤(g15)도 맨 위에서만 — 읽는 도중 본문이 밀려 화면이 튀거나 빈칸이 생기지 않게
  function gaps() { if (/(^|\.)gipax\.kr$/.test(HOST) && /^\/growth\//.test(location.pathname)) return;
    if (atTop()) topFix(); else if (!topPending) { topPending = true; addEventListener('scroll', onTopScroll, { passive: true }); } }
  function run() {
    try { topStrips(); } catch (e) {}
    try { under(); } catch (e) {}
    try { spread(); } catch (e) {}
    var big = bigBox(); if (!big) return;
    var list = strips(big); if (!list.length) return;
    var at = big;
    list.forEach(function (e) { if (at.parentNode) { at.parentNode.insertBefore(e, at.nextSibling); at = e; e.setAttribute('data-bigtop', 'below'); } });
    D.documentElement.setAttribute('data-bigtop', list.length);
  }
  function go() { if (CFG.under) { var k = 0, iv = setInterval(function () { try { under(); } catch (e) {} if (++k > 30) clearInterval(iv); }, 1000); }
    [2500, 5000, 10000, 15000, 21000, 30000].forEach(function (t) { setTimeout(gaps, t); });
    setTimeout(run, 1200); setTimeout(run, 4500); setTimeout(run, 9000); setTimeout(run, 13000); }
  if (D.readyState === 'complete') go(); else addEventListener('load', go);
})();
