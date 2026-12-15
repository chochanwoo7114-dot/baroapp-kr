    // 콘텐츠팩토리 × 오늘의집 #1 '콘텐츠가 곧 상점(콘텐츠마다 관련 상품·상담 연결)' + 독자 시스템 1 '한 주제 → 글·쇼츠·카드뉴스 3종 동시 설계' + 독자 4 '썸네일 문구 먼저 정하기' (2026-12-16)
    if (K !== 'gipax.kr/content' || document.getElementById('gw-cf-plan')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwCfPlan', S = {};
    try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    function es(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var IN = 'display:block;width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:15px;margin-top:2px;min-height:40px';
    var BT = 'min-height:40px;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;';
    var d = document.createElement('div'); d.id = 'gw-cf-plan';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#92400e;margin-bottom:4px">🧩 주제 하나 → 글·쇼츠·카드뉴스 3종 설계표</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">썸네일 문구를 먼저 정하고, 같은 주제로 세 가지 형식을 한 번에 설계합니다. 콘텐츠 끝에 연결할 상품·상담도 함께 적어 두세요. 입력값은 이 브라우저에만 저장됩니다.</span>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px">' +
      '<label style="font-size:13px;color:#475569">주제<input data-k="t" maxlength="60" placeholder="예: 작은 식당 단골 만드는 법" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">누구에게(독자)<input data-k="w" maxlength="40" placeholder="예: 동네 식당 사장님" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">썸네일 문구(먼저 정하기) <span data-n style="color:#92400e"></span><input data-k="h" maxlength="40" placeholder="예: 단골은 두 번째 방문에서 정해진다" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">끝에 연결할 상품·상담<input data-k="l" maxlength="40" placeholder="예: 제작 대행 상담, 관련 책" style="' + IN + '"></label></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="go" style="' + BT + 'border:0;background:#92400e;color:#fff">3종 설계표 만들기</button>' +
      '<button type="button" data-a="copy" style="' + BT + 'border:1px solid #92400e;background:#fff;color:#92400e">설계표 복사</button></div>' +
      '<div data-r style="margin-top:10px" aria-live="polite"></div></div>';
    var ks = ['t', 'w', 'h', 'l'];
    function q(k) { return d.querySelector('[data-k="' + k + '"]'); }
    for (var i = 0; i < ks.length; i++) if (S[ks[i]]) q(ks[i]).value = S[ks[i]];
    function cnt() { var n = q('h').value.trim().length; d.querySelector('[data-n]').textContent = n ? '(' + n + '자' + (n > 20 ? ' — 20자 안쪽 권장' : '') + ')' : ''; }
    cnt(); q('h').addEventListener('input', cnt);
    var last = '';
    function plan() {
      var t = q('t').value.trim(), w = q('w').value.trim() || '독자', h = q('h').value.trim(), l = q('l').value.trim() || '문의·상담 안내';
      if (!t) return null;
      if (!h) h = t;
      return [
        ['📝 글(블로그·기사형)', ['제목: ' + h, '도입: ' + w + ' 입장에서 겪는 문제 한 장면으로 시작', '본문: ' + t + ' — 핵심 3가지를 소제목으로', '마무리: 오늘 바로 해 볼 한 가지', '연결: 글 끝에 「' + l + '」 안내']],
        ['🎬 쇼츠(60초 안쪽)', ['첫 3초 문장: "' + h + '"', '장면 1: 문제 — ' + w + '의 흔한 상황', '장면 2: 해결 — ' + t + '의 핵심 1가지만', '장면 3: 오늘 해 볼 행동', '연결: 설명란·고정 댓글에 「' + l + '」']],
        ['🗂 카드뉴스(6장)', ['1장 표지: ' + h, '2장: ' + w + ' 입장에서 자주 묻는 질문', '3~5장: 핵심 3가지를 한 장에 하나씩', '6장: 정리 + 「' + l + '」 안내']]
      ];
    }
    function txt(p) { var s = '[3종 설계표] ' + q('t').value.trim() + '\n'; for (var i = 0; i < p.length; i++) { s += '\n' + p[i][0] + '\n'; for (var j = 0; j < p[i][1].length; j++) s += '- ' + p[i][1][j] + '\n'; } return s; }
    function go() {
      var p = plan(), r = d.querySelector('[data-r]');
      if (!p) { r.innerHTML = '<span style="color:#b45309;font-weight:700">주제를 먼저 적어 주세요.</span>'; return; }
      var o = {}; for (var i = 0; i < ks.length; i++) o[ks[i]] = q(ks[i]).value.trim();
      try { localStorage.setItem(SK, JSON.stringify(o)); } catch (x) {}
      last = txt(p);
      var h = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px">';
      for (var k = 0; k < p.length; k++) {
        h += '<div style="background:#fff;border:1px solid #fde68a;border-radius:10px;padding:10px 12px"><b style="color:#92400e">' + p[k][0] + '</b><ul style="margin:4px 0 0;padding-left:18px;font-size:14px">';
        for (var j = 0; j < p[k][1].length; j++) h += '<li style="overflow-wrap:anywhere">' + es(p[k][1][j]) + '</li>';
        h += '</ul></div>';
      }
      r.innerHTML = h + '</div><span style="display:block;margin-top:6px;font-size:12.5px;color:#64748b">설계 틀입니다. 사실 확인과 문장 다듬기는 직접 하시거나 제작 상담으로 맡기세요.</span>';
    }
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      if (a === 'go') go();
      else if (a === 'copy') { if (!last) go(); if (!last) return; try { navigator.clipboard.writeText(last); ev.target.textContent = '복사했습니다'; } catch (x) {} }
    });
    g.parentNode.insertBefore(d, g.nextSibling);
