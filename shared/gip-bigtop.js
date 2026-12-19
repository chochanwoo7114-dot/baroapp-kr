/* GIP 39개 홈 — 큰 컨테이너 박스(바탕색 있는 첫 화면 큰 상자)를 맨 위에 (2026-12-20 대표 지시)
   사이트 머리글(로고·메뉴)과 GIP 지주의 「39개 사이트의 관문」 띠만 그 위에 두고,
   큰 상자 위에 끼어 있던 띠·줄(24개국 언어 줄, 한눈 메뉴 줄, 안내 띠 등)은 큰 상자 바로 아래로 옮긴다. 내용은 지우지 않는다. */
(function () {
  var D = document;
  if (window.__gipBigTop || window.top !== window.self) return; window.__gipBigTop = 1;
  var KEEP = /^(gip-qroll|gip-skip|rn-top)$/;            // 맨 위에 남길 것: 관문 띠, 본문 바로가기, 리뉴얼 메뉴 바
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
      if (KEEP.test(e.id) || (e.closest && e.closest('#gip-qroll,#rn-top,#gip-skip')) || (e.tagName === 'A' && /바로가기|skip/i.test(e.textContent + e.className)) || /^(SCRIPT|STYLE|LINK|HEADER|MAIN|FOOTER)$/.test(e.tagName) || e.matches('header,[role=banner]')) return;
      var r = e.getBoundingClientRect(), y = r.top + scrollY;
      if (y + r.height > by + 2 || r.height > 220) return;    // 큰 상자보다 위에 있는 얇은 띠만
      if (getComputedStyle(e).position === 'sticky' && e.tagName === 'NAV' && !/gip-/.test(e.id)) return;
      if (out.some(function (o) { return o.contains(e); })) return;
      out.push(e);
    });
    return out.sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; });
  }
  function run() {
    var big = bigBox(); if (!big) return;
    var list = strips(big); if (!list.length) return;
    var at = big;
    list.forEach(function (e) { if (at.parentNode) { at.parentNode.insertBefore(e, at.nextSibling); at = e; e.setAttribute('data-bigtop', 'below'); } });
    D.documentElement.setAttribute('data-bigtop', list.length);
  }
  function go() { setTimeout(run, 1200); setTimeout(run, 4500); setTimeout(run, 9000); }
  if (D.readyState === 'complete') go(); else addEventListener('load', go);
})();
