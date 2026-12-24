// 원본 보관용 — 실제 실행은 shared/gip-hub.js gx1225()
  // 3-1 업그레이드(2026-12-25): 콘텐츠팩토리 '발행 달력' — 주당 발행 횟수와 요일을 고르면 한 달 발행 일정을 달력으로 보여 주고 목록을 복사(예시 일정, 성과 약속·숫자 없음)
  function gx1225() {
    try {
    if (HK.replace(/\.html$/, '') !== 'gipax.kr/content' || document.getElementById('gx-cf-cal')) return;
    var at = document.getElementById('gx-cf-cat'); if (at) at = at.nextSibling;
    if (!at) { at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); }
    if (!at || !at.parentNode) return;
    var T = ['정보 글', '사진·영상', '질문 풀이', '소식·공지'], W = ['일', '월', '화', '수', '목', '금', '토'];
    var PRE = { 1: [2], 2: [2, 4], 3: [1, 3, 5] };
    var st = { m: 0, n: 2 };
    var d = document.createElement('section'); d.id = 'gx-cf-cal'; d.setAttribute('aria-labelledby', 'gx-cf-cal-h');
    d.style.cssText = 'max-width:1060px;margin:16px auto 24px;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var bs = 'min-height:40px;border:1px solid #4f46e5;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    d.innerHTML = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cf-cal-h" style="font-size:18px;margin:0 0 4px;color:#312e81">🗓️ 한 달 발행 달력 만들기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">한 주에 몇 번 올릴지 고르면 이번 달(또는 다음 달) 발행 날짜와 주제 갈래를 달력으로 그려 드립니다. 예시 일정이며, 실제 일정은 제작 상담에서 함께 정합니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px" role="group" aria-label="달 고르기"><button type="button" data-m="0" style="' + bs + '">이번 달</button><button type="button" data-m="1" style="' + bs + '">다음 달</button></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px" role="group" aria-label="주당 발행 횟수"><button type="button" data-n="1" style="' + bs + '">주 1회</button><button type="button" data-n="2" style="' + bs + '">주 2회</button><button type="button" data-n="3" style="' + bs + '">주 3회</button></div>' +
      '<div data-cal aria-live="polite"></div>' +
      '<div style="margin-top:10px"><button type="button" data-a="cp" style="' + bs + ';background:#fff;color:#312e81">발행 일정 복사</button> <span data-msg style="font-size:14px;color:#475569"></span></div></div>';
    function draw() {
      var now = new Date(), y = now.getFullYear(), m = now.getMonth() + st.m; if (m > 11) { m -= 12; y++; }
      var first = new Date(y, m, 1).getDay(), last = new Date(y, m + 1, 0).getDate(), days = PRE[st.n], k = 0, list = [];
      var h = '<b style="font-size:15px">' + y + '년 ' + (m + 1) + '월 · 주 ' + st.n + '회</b><div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-top:6px">';
      for (var i = 0; i < 7; i++) h += '<div style="text-align:center;font-size:12px;font-weight:800;color:#475569">' + W[i] + '</div>';
      for (i = 0; i < first; i++) h += '<div></div>';
      for (var dd = 1; dd <= last; dd++) {
        var wd = (first + dd - 1) % 7, on = days.indexOf(wd) >= 0, t = on ? T[k++ % T.length] : '';
        if (on) list.push((m + 1) + '/' + dd + '(' + W[wd] + ') ' + t);
        h += '<div style="min-height:52px;min-width:0;border-radius:8px;padding:4px;font-size:12px;line-height:1.3;word-break:keep-all;overflow:hidden;' + (on ? 'background:#4f46e5;color:#fff' : 'background:#fff;color:#334155') + '"><b>' + dd + '</b>' + (on ? '<br>' + t : '') + '</div>';
      }
      h += '</div>';
      d.querySelector('[data-cal]').innerHTML = h; d._list = list;
      var b = d.querySelectorAll('[data-m],[data-n]');
      for (var j = 0; j < b.length; j++) { var sel = b[j].hasAttribute('data-m') ? +b[j].getAttribute('data-m') === st.m : +b[j].getAttribute('data-n') === st.n; b[j].style.background = sel ? '#4f46e5' : '#fff'; b[j].style.color = sel ? '#fff' : '#312e81'; b[j].setAttribute('aria-pressed', sel ? 'true' : 'false'); }
    }
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return;
      if (b.hasAttribute('data-m')) { st.m = +b.getAttribute('data-m'); draw(); }
      else if (b.hasAttribute('data-n')) { st.n = +b.getAttribute('data-n'); draw(); }
      else if (b.getAttribute('data-a') === 'cp') {
        var t = '발행 일정(예시)\n' + (d._list || []).join('\n'), msg = d.querySelector('[data-msg]');
        try { navigator.clipboard.writeText(t).then(function () { msg.textContent = '복사했어요.'; }, function () { msg.textContent = '복사가 막혀 있어요. 달력을 직접 보고 적어 주세요.'; }); } catch (x2) { msg.textContent = '복사가 막혀 있어요. 달력을 직접 보고 적어 주세요.'; }
      }
    });
    at.parentNode.insertBefore(d, at);
    draw();
    } catch (x) {}
  }
