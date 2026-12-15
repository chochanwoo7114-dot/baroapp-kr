    // 크리에이터스쿨 독자 시스템 1 '내 전문 분야 → 채널 주제 10개 뽑기' (2026-12-16)
    if (K !== 'gipax.kr/creator' || document.getElementById('gw-cs-topics')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    function es(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var IN = 'display:block;width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:15px;margin-top:2px;min-height:40px';
    var BT = 'min-height:40px;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;';
    var T = ['{f} 일을 하며 알게 된 것 5가지', '{f} 처음 시작할 때 첫 달 체크리스트({w} 눈높이)', '{f} 하루 일과 따라가기', '{f}에 대해 사람들이 자주 오해하는 것', '{f}, 가장 많이 받는 질문에 답하기({w} 편)', '{f} 현장에서 쓰는 도구·자료 소개', '{f} 일을 하며 했던 실수와 배운 점', '{f} 용어, 쉬운 말로 풀어 드립니다', '요즘 {f} 분야에서 바뀌고 있는 것', '{f}을(를) 꿈꾸는 사람에게 해 주고 싶은 말'];
    var d = document.createElement('div'); d.id = 'gw-cs-topics';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #93c5fd;background:#eff6ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#1e3a8a;margin-bottom:4px">🎯 내 전문 분야 → 채널 주제 10개</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">직업이나 오래 해 온 일을 적으면, 바로 찍을 수 있는 영상 주제 10개를 뽑아 드립니다. 마음에 드는 주제를 골라 복사하세요. 입력값은 어디에도 보내지 않습니다.</span>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px">' +
      '<label style="font-size:13px;color:#475569">내 전문 분야·직업<input data-k="f" maxlength="30" placeholder="예: 세무 상담, 제과, 초등 교사" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">보는 사람<select data-k="w" style="' + IN + '"><option>입문자</option><option>같은 일을 하는 동료</option><option>학생·취업 준비생</option><option>고객</option></select></label></div>' +
      '<button type="button" data-a="go" style="' + BT + 'margin-top:8px;border:0;background:#1e3a8a;color:#fff">주제 10개 뽑기</button>' +
      '<div data-r style="margin-top:10px" aria-live="polite"></div></div>';
    function q(k) { return d.querySelector('[data-k="' + k + '"]'); }
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      var r = d.querySelector('[data-r]');
      if (a === 'go') {
        var f = q('f').value.trim(), w = q('w').value;
        if (!f) { r.innerHTML = '<span style="color:#b45309;font-weight:700">전문 분야를 먼저 적어 주세요.</span>'; return; }
        var h = '<ol style="margin:0;padding-left:22px">';
        for (var i = 0; i < T.length; i++) { var s = T[i].replace(/\{f\}/g, f).replace(/\{w\}/g, w); h += '<li style="margin:4px 0;overflow-wrap:anywhere"><label style="cursor:pointer"><input type="checkbox" data-t="' + es(s) + '" style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + es(s) + '</label></li>'; }
        h += '</ol><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="copy" style="' + BT + 'border:1px solid #1e3a8a;background:#fff;color:#1e3a8a">고른 주제 복사</button></div>' +
          '<span style="display:block;margin-top:6px;font-size:12.5px;color:#64748b">팁: 한 분야를 좁게 잡을수록 시청자가 채널을 기억하기 쉽습니다. 첫 영상은 가장 자주 받는 질문 주제로 시작해 보세요.</span>';
        r.innerHTML = h;
      } else if (a === 'copy') {
        var cs = d.querySelectorAll('[data-t]'), o = [];
        for (var j = 0; j < cs.length; j++) if (cs[j].checked) o.push('- ' + cs[j].getAttribute('data-t'));
        if (!o.length) for (var k = 0; k < cs.length; k++) o.push('- ' + cs[k].getAttribute('data-t'));
        try { navigator.clipboard.writeText('[내 채널 주제]\n' + o.join('\n')); ev.target.textContent = '복사했습니다'; } catch (x) {}
      }
    });
    g.parentNode.insertBefore(d, g.nextSibling);
