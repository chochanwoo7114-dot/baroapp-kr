    // 키즈머니 다음 단계 아이디어 '나이별 출발점' (2026-12-22) — 나이별 첫 수업 버튼
    // 페이지에 이미 있는 '나이별 수업'(5단계 탭)과 '청소년 트랙'으로 바로 데려다 줍니다. 새 숫자·후기를 만들지 않습니다.
    // 리뉴얼 레이어가 gw-·gip-growth 를 정리하므로 id 는 gx- 로 둡니다.
    if (K !== 'kidsmoneyai.com' || document.getElementById('gx-kids-age')) return;
    var age = document.getElementById('age'); if (!age) return;
    var tabs = ['tab-a', 'tab-b', 'tab-c', 'tab-d', 'tab-e'].map(function (id) { return document.getElementById(id); });
    if (tabs.some(function (t) { return !t; })) return;
    function lab(t) { var b = t.cloneNode(true); var s = b.querySelector('small'), st = b.querySelector('.stp'); if (s) s.remove(); if (st) st.remove(); return (b.textContent || '').trim().replace(/\s+/g, ' '); }
    function sub(t) { var s = t.querySelector('small'); return s ? s.textContent.trim() : ''; }
    var KEY = 'kids-age-start', last = -1;
    try { last = parseInt(localStorage.getItem(KEY) || '-1', 10); } catch (x) {}
    var teens = document.getElementById('teens');
    var d = document.createElement('section'); d.id = 'gx-kids-age'; d.setAttribute('aria-labelledby', 'gx-kids-age-h');
    d.style.cssText = 'max-width:1060px;margin:14px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.55">' +
      '<h2 id="gx-kids-age-h" style="font-size:17px;margin:0 0 4px;color:#075985">우리 아이 나이부터 시작하기</h2>' +
      '<p style="font-size:14px;color:#334155;margin:0 0 10px">나이를 누르면 그 나이의 첫 수업(수업 목표·집에서 해 볼 활동·별이의 질문)으로 바로 갑니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">';
    tabs.forEach(function (t, i) {
      h += '<a href="#age" data-gx-age="' + i + '" style="display:inline-flex;flex-direction:column;justify-content:center;min-height:44px;padding:6px 14px;border-radius:12px;text-decoration:none;border:1px solid ' + (i === last ? '#0369a1;background:#e0f2fe' : '#bae6fd;background:#fff') + ';color:#0c4a6e">' +
        '<b style="font-size:15px">' + lab(t).replace(/[<>&"]/g, '') + (i === last ? ' · 지난번 선택' : '') + '</b><small style="font-size:12.5px;color:#475569">' + sub(t).replace(/[<>&"]/g, '') + '</small></a>';
    });
    if (teens) h += '<a href="#teens" style="display:inline-flex;flex-direction:column;justify-content:center;min-height:44px;padding:6px 14px;border-radius:12px;text-decoration:none;border:1px solid #bae6fd;background:#fff;color:#0c4a6e"><b style="font-size:15px">12~18세</b><small style="font-size:12.5px;color:#475569">청소년 금융 트랙</small></a>';
    h += '</div><p style="font-size:12.5px;color:#64748b;margin:8px 0 0">고른 나이는 이 기기(브라우저)에만 기억하고 어디에도 보내지 않습니다.</p></div>';
    d.innerHTML = h;
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-gx-age]'); if (!a) return;
      var i = +a.getAttribute('data-gx-age'); try { localStorage.setItem(KEY, String(i)); } catch (x) {}
      try { tabs[i].click(); } catch (x) {}
    });
    var at = document.querySelector('main') || age.parentNode;
    var first = document.getElementById('grn-top1') ? document.querySelector('.grn[data-main]') : null;
    if (first && first.parentNode) first.parentNode.insertBefore(d, first);
    else if (at === age.parentNode) at.insertBefore(d, age);
    else at.insertBefore(d, at.firstChild);
