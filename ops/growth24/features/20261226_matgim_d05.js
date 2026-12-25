    // 맡김AI 독자 시스템 5 '회의록 → 할 일 자동 정리' (2026-12-26)
    // 회의 메모를 붙여 넣으면 '까지·요청·담당·확인' 같은 말이 든 문장을 골라 담당자·기한과 함께 할 일 목록으로 정리. 모든 처리는 이 브라우저 안에서만(어디로도 보내지 않음). 회의록 원문은 저장하지 않고 할 일 목록만 이 기기에 저장.
    K = String(K).replace(/\.html$/, '').replace(/\/index$/, '');
    if (K !== 'matgimai.com' || document.getElementById('gx-mk-todo')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxMkTodo', T = []; try { T = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { T = []; }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var d = document.createElement('section'); d.id = 'gx-mk-todo'; d.setAttribute('aria-labelledby', 'gx-mk-todo-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-mk-todo-h" style="font-size:18px;margin:0 0 4px;color:#1d4ed8">📝 회의록 → 할 일 정리기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">회의 메모를 붙여 넣고 버튼을 누르면 할 일이 담긴 문장만 골라 담당자·기한과 함께 목록으로 만듭니다. 이 브라우저 안에서만 처리되고 어디로도 보내지 않습니다. 고객 개인정보는 지우고 붙여 넣어 주세요.</p>' +
      '<label for="gx-mk-todo-in" style="font-size:14px;font-weight:700">회의 메모</label>' +
      '<textarea id="gx-mk-todo-in" rows="5" maxlength="6000" placeholder="예) 김과장님이 금요일까지 견적서 보내기로 함. 다음 주 월요일 거래처 미팅 준비 부탁." style="width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:8px;font:inherit;font-size:15px;resize:vertical;margin-top:4px"></textarea>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="go" style="min-height:44px;border:0;background:#1d4ed8;color:#fff;border-radius:999px;padding:8px 20px;font:inherit;font-size:15px;font-weight:800;cursor:pointer">할 일 뽑기</button>' +
      '<button type="button" data-a="cp" style="min-height:44px;border:1px solid #93c5fd;background:#fff;color:#1d4ed8;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">목록 복사</button>' +
      '<button type="button" data-a="clr" style="min-height:44px;border:1px solid #cbd5e1;background:#fff;color:#475569;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">목록 비우기</button></div>' +
      '<div data-o aria-live="polite" style="font-size:14px;color:#1e40af;margin-top:6px"></div><ul data-l style="list-style:none;padding:0;margin:8px 0 0"></ul></div>';
    var KW = /(까지|하기로|해야|부탁|요청|담당|확인|준비|보내|제출|검토|예정|합시다|하자|할 것|정리해|연락|공유)/;
    var WHO = /([가-힣]{1,4})\s?(대표님|대표|부장님|부장|팀장님|팀장|과장님|과장|대리님|대리|주임|사원|실장님|실장|님|씨)/;
    var DUE = /(\d{1,2}\s?월\s?\d{1,2}\s?일|\d{1,2}\/\d{1,2}|오늘|내일|모레|이번\s?주\s?[월화수목금토일]?요?일?|다음\s?주\s?[월화수목금토일]?요?일?|[월화수목금토일]요일)/;
    function draw() {
      var l = d.querySelector('[data-l]'), h = '';
      for (var i = 0; i < T.length; i++) h += '<li style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px dashed #bfdbfe;font-size:15px"><input type="checkbox" data-i="' + i + '" aria-label="완료 표시" ' + (T[i].ok ? 'checked ' : '') + 'style="width:20px;height:20px;margin-top:3px;flex:none"><span style="' + (T[i].ok ? 'text-decoration:line-through;color:#94a3b8' : '') + '">' + esc(T[i].t) +
        '<br><small style="color:#475569">담당: ' + esc(T[i].w || '정하지 않음') + ' · 기한: ' + esc(T[i].d || '정하지 않음') + '</small></span></li>';
      l.innerHTML = h;
    }
    function save() { try { localStorage.setItem(SK, JSON.stringify(T)); } catch (x) {} }
    d.addEventListener('change', function (ev) { var i = ev.target.getAttribute && ev.target.getAttribute('data-i'); if (i === null || !T[i]) return; T[i].ok = ev.target.checked; save(); draw(); });
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return; var a = b.getAttribute('data-a'), o = d.querySelector('[data-o]');
      if (a === 'go') {
        var src = d.querySelector('textarea').value, parts = src.replace(/([.!?。])\s+/g, '$1\n').split(/[\n\r]+/), n = 0;
        for (var i = 0; i < parts.length; i++) { var s = parts[i].replace(/^[\s\-*•·\d.)]+/, '').trim(); if (s.length < 4 || !KW.test(s)) continue; var w = WHO.exec(s), du = DUE.exec(s); T.push({ t: s.slice(0, 200), w: w ? w[0] : '', d: du ? du[0] : '', ok: false }); n++; }
        if (T.length > 60) T = T.slice(-60); save(); draw();
        o.textContent = n ? '할 일 ' + n + '개를 찾았습니다. 빠진 것은 직접 고쳐 적어 주세요.' : '할 일로 보이는 문장을 찾지 못했습니다. “○○까지 ○○하기”처럼 적으면 잘 찾습니다.';
      } else if (a === 'cp') {
        var t = '회의 후 할 일\n'; for (var j = 0; j < T.length; j++) t += '\n' + (T[j].ok ? '[완료] ' : '[ ] ') + T[j].t + ' (담당: ' + (T[j].w || '-') + ', 기한: ' + (T[j].d || '-') + ')';
        try { navigator.clipboard.writeText(t); o.textContent = '복사했습니다.'; } catch (x) { o.textContent = '복사가 막혀 있어요. 목록을 길게 눌러 직접 복사해 주세요.'; }
      } else if (a === 'clr') { T = []; save(); draw(); o.textContent = '목록을 비웠습니다.'; }
    });
    draw();
    at.parentNode.insertBefore(d, at);
