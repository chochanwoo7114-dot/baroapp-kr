    // 바로앱 다음 단계 아이디어 '앱 장바구니' — 자주 쓰는 앱만 모아 두는 내 앱 서랍 (2026-12-21)
    // 이 기기(브라우저)에만 저장하고 어디에도 보내지 않습니다. 이용 횟수·순위를 지어내지 않습니다.
    if (K !== 'baroapp.kr' || document.getElementById('gx-ba-drawer')) return;
    // 리뉴얼 레이어가 gw-·gip-growth 를 정리하므로 id 는 gx- 로 두고, 앱 목록(#today) 바로 앞에 붙입니다.
    var g = document.getElementById('today') || document.getElementById('gip-growth'); if (!g) return;
    var KEY = 'baro-drawer', L = [];
    try { L = JSON.parse(localStorage.getItem(KEY) || '[]'); if (!Array.isArray(L)) L = []; } catch (x) { L = []; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(L.slice(0, 8))); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function nameOf(a) { var h = a.querySelector('h3') || (/바로 쓰기|열기/.test(a.textContent) && a.parentNode && a.parentNode.querySelector('h3')); return ((h ? h.textContent : a.textContent) || '').trim().replace(/\s+/g, ' ').replace(/\s*→\s*$/, '').slice(0, 24); }
    var d = document.createElement('div'); d.id = 'gx-ba-drawer';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var h = '<div style="border:1px solid #e9d5ff;background:#faf5ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
        '<b style="display:block;font-size:16px;color:#86198F;margin-bottom:4px">🧺 내 앱 서랍</b>';
      if (!L.length) {
        h += '<span style="display:block;font-size:13.5px;color:#334155">아래에서 앱을 한 번 열면 여기에 모아 둡니다(최대 8개). 다음에 오면 바로 다시 열 수 있습니다.</span>';
      } else {
        h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">';
        for (var i = 0; i < L.length; i++) h += '<span style="display:inline-flex;align-items:center;background:#fff;border:1px solid #e9d5ff;border-radius:999px;min-height:40px;padding:0 4px 0 14px"><a href="' + esc(L[i].u) + '" style="color:#701a75;font-weight:800;text-decoration:none;font-size:14px">' + esc(L[i].n) + '</a><button type="button" data-rm="' + i + '" aria-label="' + esc(L[i].n) + ' 서랍에서 빼기" style="border:0;background:none;color:#64748b;font-size:16px;min-width:32px;min-height:32px;cursor:pointer">×</button></span>';
        h += '</div><button type="button" data-clr="1" style="margin-top:8px;border:0;background:none;color:#64748b;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer;min-height:32px">서랍 비우기</button>';
      }
      h += '<div style="margin-top:6px;font-size:12.5px;color:#64748b">이 기기의 브라우저에만 저장되며 서버로 보내지 않습니다.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('click', function (ev) {
      var t = ev.target; if (!t.getAttribute) return;
      var rm = t.getAttribute('data-rm');
      if (rm !== null) { L.splice(+rm, 1); save(); draw(); return; }
      if (t.getAttribute('data-clr')) { L = []; save(); draw(); }
    });
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href^="/apps/"]') : null;
      if (!a || d.contains(a)) return;
      var u = a.getAttribute('href'), n = nameOf(a); if (!n) return;
      L = L.filter(function (x) { return x.u !== u; }); L.unshift({ u: u, n: n }); L = L.slice(0, 8); save();
    }, true);
    g.parentNode.insertBefore(d, g);
