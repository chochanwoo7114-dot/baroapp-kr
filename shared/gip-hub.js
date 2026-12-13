/* GIP 한눈 메뉴 v1.0 (2026-12-13)
   24개 홈 공통 상자(패밀리·배너·상품·성장·안내 데스크)를 지우지 않고 위쪽 메뉴 안으로 옮겨 정리합니다.
   - 본문 고유 내용은 그대로 두고, '이 페이지' 메뉴로 바로 갈 수 있게 목차를 만듭니다.
   - 메뉴를 누르면 해당 상자들이 펼쳐집니다. Esc·바깥 누름·닫기 버튼으로 닫힙니다.
   - 주소 #gip-desk 처럼 메뉴 안 상자를 가리키는 링크를 누르면 그 메뉴가 열리고 그 상자로 이동합니다. */
(function () {
  if (window.__gipHub) return; window.__gipHub = '1.0';
  var D = document;
  var G = [
    { k: 'prods', t: '상품·가격', s: ['#gip-prods', '#gip-cross', 'section.gst', '#gip-next'] },
    { k: 'fam', t: 'GIP 패밀리', s: ['#gip-fambanner', '#gip-eco', '#gip-syn39', '#gip-merged', 'section.gbw-row', '#baroapp-widget', '#gip-badge-appx', '#gip-saju'] },
    { k: 'grow', t: '함께 키우기', s: ['#gip-curator', '#gip-lead', '#gip-growth'] },
    { k: 'help', t: '고객 안내·연락처', s: ['#gip-desk'] }
  ];
  var CSS = '#gip-hub{position:sticky;top:0;z-index:9000;background:rgba(255,255,255,.97);border-bottom:1px solid #dbe3ee;box-shadow:0 2px 10px rgba(15,42,74,.06);font-family:"Noto Sans KR",system-ui,sans-serif}' +
    '#gip-hub .hb{max-width:1200px;margin:0 auto;padding:6px 12px;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}#gip-hub .hb::-webkit-scrollbar{display:none}' +
    '#gip-hub .hb button{flex:0 0 auto;border:1px solid #dbe3ee;background:#fff;color:#0F2A4A;border-radius:999px;padding:8px 14px;font:700 14px/1.2 "Noto Sans KR",system-ui,sans-serif;cursor:pointer;white-space:nowrap}' +
    '#gip-hub .hb button[aria-expanded=true]{background:#0F2A4A;color:#FDE68A;border-color:#0F2A4A}#gip-hub .hb button:focus-visible{outline:3px solid #1D4ED8;outline-offset:2px}' +
    '#gip-hub .hb button b{display:inline-block;margin-left:4px;font-size:11.5px;color:#B45309}#gip-hub .hb button[aria-expanded=true] b{color:#FDE68A}' +
    '#gip-hub-pn{position:absolute;left:0;right:0;top:100%;max-height:min(78vh,900px);overflow:auto;background:#f8fafc;border-bottom:2px solid #0F2A4A;box-shadow:0 18px 40px rgba(15,42,74,.22);overscroll-behavior:contain}' +
    '#gip-hub-pn[hidden]{display:none}#gip-hub-pn .ph{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;max-width:1200px;margin:0 auto;padding:10px 16px;background:#f8fafc;font:800 16px "Noto Sans KR",system-ui,sans-serif;color:#0F2A4A}' +
    '#gip-hub-pn .ph button{border:0;background:#0F2A4A;color:#fff;border-radius:999px;padding:7px 14px;font:700 13px "Noto Sans KR",system-ui,sans-serif;cursor:pointer}' +
    '#gip-hub-pn .gp{display:none;padding:0 0 18px}#gip-hub-pn .gp.on{display:block}#gip-hub-pn .gp>*{margin-left:auto!important;margin-right:auto!important;max-width:1200px}' +
    '#gip-hub-pn .toc{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;max-width:1200px;margin:0 auto;padding:4px 16px 8px}' +
    '#gip-hub-pn .toc a{display:block;background:#fff;border:1px solid #dbe3ee;border-radius:12px;padding:10px 12px;color:#0F2A4A;text-decoration:none;font:600 14px/1.45 "Noto Sans KR",system-ui,sans-serif}#gip-hub-pn .toc a:hover{border-color:#0F2A4A}' +
    '@media print{#gip-hub{display:none!important}}';
  function q(s, r) { return (r || D).querySelectorAll(s); }
  function hdr() { var h = D.querySelector('body > header, header.site-head, header'); return h && h.parentNode && !h.closest('section,article,#gip-hub') ? h : null; }
  var bar, pn, P = {}, B = {}, toc;
  function build() {
    if (D.getElementById('gip-hub')) return;
    var st = D.createElement('style'); st.id = 'gip-hub-css'; st.textContent = CSS; D.head.appendChild(st);
    bar = D.createElement('nav'); bar.id = 'gip-hub'; bar.setAttribute('aria-label', 'GIP 한눈 메뉴');
    var hb = D.createElement('div'); hb.className = 'hb'; bar.appendChild(hb);
    pn = D.createElement('div'); pn.id = 'gip-hub-pn'; pn.hidden = true; pn.setAttribute('role', 'region');
    pn.innerHTML = '<div class="ph"><span id="gip-hub-tt"></span><button type="button" data-x>닫기 ✕</button></div>';
    bar.appendChild(pn);
    var tabs = [{ k: 'page', t: '이 페이지 목차' }].concat(G);
    tabs.forEach(function (g) {
      var b = D.createElement('button'); b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'gip-hub-pn'); b.dataset.k = g.k; b.textContent = g.t;
      hb.appendChild(b); B[g.k] = b;
      var p = D.createElement('div'); p.className = 'gp'; p.dataset.k = g.k; pn.appendChild(p); P[g.k] = p;
      b.addEventListener('click', function () { if (b.getAttribute('aria-expanded') === 'true') close(); else open(g.k); });
    });
    toc = D.createElement('div'); toc.className = 'toc'; P.page.appendChild(toc);
    pn.querySelector('[data-x]').addEventListener('click', close);
    var h = hdr();
    if (h) { h.parentNode.insertBefore(bar, h.nextSibling); var cs = getComputedStyle(h); if (cs.position === 'sticky' || cs.position === 'fixed') bar.style.top = Math.round(h.getBoundingClientRect().height) + 'px'; }
    else D.body.insertBefore(bar, D.body.firstChild);
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pn.hidden) { close(); } });
    D.addEventListener('click', function (e) {
      if (!pn.hidden && !bar.contains(e.target)) close();
      var a = e.target.closest && e.target.closest('a[href*="#"]'); if (!a) return;
      var u = a.getAttribute('href'), id = u.slice(u.indexOf('#') + 1); if (!id || (u.charAt(0) !== '#' && a.pathname !== location.pathname)) return;
      var t = D.getElementById(id); if (t && pn.contains(t)) { e.preventDefault(); show(t); }
    }, true);
  }
  function open(k) {
    for (var x in P) { P[x].classList.toggle('on', x === k); B[x].setAttribute('aria-expanded', x === k ? 'true' : 'false'); }
    D.getElementById('gip-hub-tt').textContent = B[k].firstChild.textContent;
    pn.hidden = false; pn.scrollTop = 0;
    if (k === 'page') makeToc();
    try { window.dispatchEvent(new Event('resize')); } catch (x) {}
  }
  function close() { pn.hidden = true; for (var x in B) B[x].setAttribute('aria-expanded', 'false'); }
  function show(t) { var gp = t.closest('.gp'); if (!gp) return; open(gp.dataset.k); setTimeout(function () { pn.scrollTop = Math.max(0, t.offsetTop - 56); }, 30); }
  function makeToc() {
    var h = '', n = 0, ss = q('main h2, body > section h2, body > div section h2, article h2');
    for (var i = 0; i < ss.length && n < 40; i++) {
      var s = ss[i].closest('section,article') || ss[i]; if (bar.contains(s) || s.closest('footer,#gip-hub,[hidden]')) continue;
      var tx = (ss[i].textContent || '').replace(/\s+/g, ' ').trim().slice(0, 46); if (!tx) continue;
      if (!s.id) s.id = 'gh-s' + i;
      h += '<a href="#' + s.id + '" data-go>' + tx.replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }) + '</a>'; n++;
    }
    toc.innerHTML = h || '<p style="padding:8px 4px">목차로 만들 제목이 없습니다.</p>';
    [].forEach.call(q('a[data-go]', toc), function (a) { a.addEventListener('click', function (e) { var t = D.getElementById(a.getAttribute('href').slice(1)); if (!t) return; e.preventDefault(); e.stopPropagation(); close(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); });
  }
  function sweep() {
    if (!bar) return 0; var moved = 0;
    G.forEach(function (g) {
      g.s.forEach(function (sel) {
        [].forEach.call(q(sel), function (el) {
          if (pn.contains(el) || el.closest('#gip-hub') || el.parentElement && el.parentElement.closest('section:not(.gbw-row)') && !/^gip-|^baroapp-/.test(el.id || 'x')) return;
          var nx = el.nextElementSibling; if (nx && nx.getAttribute('aria-hidden') === 'true' && !nx.children.length && /height/.test(nx.getAttribute('style') || '')) nx.parentNode.removeChild(nx);
          P[g.k].appendChild(el); moved++;
        });
      });
    });
    var gd = D.getElementById('gw-guide'); if (gd) gd.parentNode.removeChild(gd);
    for (var k in B) { if (k === 'page') continue; var c = P[k].children.length; B[k].innerHTML = ''; B[k].appendChild(D.createTextNode(G.filter(function (g) { return g.k === k; })[0].t)); if (c) { var b = D.createElement('b'); b.textContent = c; B[k].appendChild(b); } B[k].hidden = !c; }
    if (location.hash) { var t = D.getElementById(location.hash.slice(1)); if (t && pn.contains(t) && !sweep.done) { sweep.done = 1; show(t); } }
    return moved;
  }
  function go() { build(); sweep(); [1500, 3500, 7000, 12000].forEach(function (ms) { setTimeout(sweep, ms); }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { setTimeout(go, 1200); }); else setTimeout(go, 1200);
})();
