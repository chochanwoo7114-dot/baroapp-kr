/* GIP 39개 홈 — 큰 컨테이너 박스(바탕색 있는 첫 화면 큰 상자)를 맨 위에 (2026-12-20 대표 지시)
   사이트 머리글(로고·메뉴)과 GIP 지주의 「39개 사이트의 관문」 띠만 그 위에 두고,
   큰 상자 위에 끼어 있던 띠·줄(24개국 언어 줄, 한눈 메뉴 줄, 안내 띠 등)은 큰 상자 바로 아래로 옮긴다. 내용은 지우지 않는다. */
(function () {
  var D = document;
  if (window.__gipBigTop || window.top !== window.self) return; window.__gipBigTop = 1;
  var KEEP = /^(gip-qroll|gip-skip|rn-top|gip-en-bar|gip-flags|gip-roll|gip-hook39|gip-hubband)$/;   // 큰 상자 아래로 옮기지 않을 것
  // 2026-12-20 대표 지시: 「39개 사이트의 관문」 띠(지주) → 24개국 언어 띠 → GIP 중소기업 TOTAL AI 롤링 띠를 마크(머리글) 위 맨 꼭대기에
  var TOPS = ['gip-qroll', 'gip-roll', 'gip-en-bar', 'gip-flags'];
  // 홈별 추가 설정 (2026-12-20 대표 지시) — 비즈오토: 찾기 띠(한눈 메뉴)도 마크 위로, 1줄 띠 2개는 본문 중간중간에
  var HOST = location.hostname.replace(/^www\./, '');
  var PER = { 'bizauto.co.kr': { top: ['gip-hub'], spread: ['gip-hook39', 'gip-hubband'] } };
  var CFG = PER[HOST] || { top: ['gip-hub'], spread: ['gip-hook39', 'gip-hubband'] };   // 2026-12-20 대표 지시: 39개 홈 모두 같게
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
      at.parentNode.insertBefore(e, at.nextSibling); e.setAttribute('data-spread', '1'); e.style.margin = '19px auto';   /* 2026-12-20 대표 지시: 띠 간격 5mm */
    });
  }
  function under() {                                           // 마크(사이트 머리글) 바로 밑에 둘 띠
    if (!CFG.under) return;
    var hd = D.querySelector('body > header, header.site-head, header'); if (!hd) return;
    while (hd.parentNode !== D.body && hd.parentNode.parentNode && hd.parentNode.offsetHeight < 260) hd = hd.parentNode;
    CFG.under.forEach(function (id) { var e = D.getElementById(id); if (!e) return; if (hd.nextElementSibling !== e) hd.parentNode.insertBefore(e, hd.nextSibling);
      e.setAttribute('data-bigtop', 'under'); e.style.setProperty('position', 'relative', 'important'); e.style.setProperty('top', '0', 'important'); e.style.setProperty('margin', '0', 'important'); });
  }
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
    setTimeout(run, 1200); setTimeout(run, 4500); setTimeout(run, 9000); setTimeout(run, 13000); }
  if (D.readyState === 'complete') go(); else addEventListener('load', go);
})();
