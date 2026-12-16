    // 다국어 영상 독자 시스템 8 '다국어 설명란 생성' (2026-12-17) — 언어별 설명란 틀 + AI 더빙 표시 문장(번역 API 없이 브라우저 안에서만)
    if (K !== 'gipax.kr/dub' || document.getElementById('gw-db-desc')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var LG = { en: ['영어', 'This video is dubbed with an AI voice.', 'Original language: Korean', 'Chapters', 'Channel'],
      ja: ['일본어', 'この動画はAI音声で吹き替えています。', '元の言語：韓国語', 'チャプター', 'チャンネル'],
      zh: ['중국어(간체)', '本视频使用AI语音配音。', '原始语言：韩语', '章节', '频道'],
      es: ['스페인어', 'Este video está doblado con una voz de IA.', 'Idioma original: coreano', 'Capítulos', 'Canal'],
      vi: ['베트남어', 'Video này được lồng tiếng bằng giọng nói AI.', 'Ngôn ngữ gốc: tiếng Hàn', 'Chương', 'Kênh'],
      id: ['인도네시아어', 'Video ini disulihsuarakan dengan suara AI.', 'Bahasa asli: Korea', 'Bab', 'Kanal'],
      fr: ['프랑스어', 'Cette vidéo est doublée avec une voix d\'IA.', 'Langue originale : coréen', 'Chapitres', 'Chaîne'],
      de: ['독일어', 'Dieses Video wurde mit einer KI-Stimme synchronisiert.', 'Originalsprache: Koreanisch', 'Kapitel', 'Kanal'] };
    function es(t) { return String(t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var d = document.createElement('div'); d.id = 'gw-db-desc';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ist = 'display:block;width:100%;box-sizing:border-box;min-height:40px;margin-top:2px;border:1px solid #99f6e4;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px';
    var h = '<div style="border:1px solid #5eead4;background:#f0fdfa;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#115e59;margin-bottom:4px">📝 다국어 설명란 틀 만들기</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">한국어로 적으면 언어별 설명란 틀을 만들어 드립니다. 제목·요약은 [ ] 자리에 번역해 넣고, AI 더빙 표시 문장과 목차 머리말은 그 언어로 미리 넣어 둡니다. 입력한 내용은 어디에도 보내지 않습니다.</span>' +
      '<label style="display:block;font-size:13px;color:#334155">영상 제목(한국어)<input data-i="t" type="text" maxlength="100" style="' + ist + '"></label>' +
      '<label style="display:block;font-size:13px;color:#334155;margin-top:6px">한 줄 요약(한국어)<input data-i="s" type="text" maxlength="200" style="' + ist + '"></label>' +
      '<label style="display:block;font-size:13px;color:#334155;margin-top:6px">목차(한 줄에 하나, 예: 0:00 인사)<textarea data-i="c" rows="3" style="' + ist + ';resize:vertical"></textarea></label>' +
      '<label style="display:block;font-size:13px;color:#334155;margin-top:6px">채널 주소(선택)<input data-i="u" type="url" maxlength="200" style="' + ist + '"></label>' +
      '<div style="margin-top:8px;font-size:13px;color:#334155">언어 고르기</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">';
    for (var k in LG) h += '<label style="display:inline-flex;align-items:center;gap:4px;min-height:36px;border:1px solid #5eead4;background:#fff;border-radius:999px;padding:2px 12px;cursor:pointer;font-size:13.5px"><input type="checkbox" data-l="' + k + '"' + (k === 'en' || k === 'ja' ? ' checked' : '') + '>' + LG[k][0] + '</label>';
    h += '</div><button type="button" data-a="go" style="margin-top:10px;min-height:40px;border:0;background:#115e59;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">설명란 틀 만들기</button><div data-r style="margin-top:10px" aria-live="polite"></div>' +
      '<div style="margin-top:8px;font-size:12.5px;color:#64748b">미리 넣은 외국어 문장은 기본 안내 문장입니다. 올리기 전 그 언어 사용자에게 한 번 확인받으세요.</div></div>';
    d.innerHTML = h;
    function v(k) { return d.querySelector('[data-i="' + k + '"]').value.trim(); }
    var OUT = {};
    d.addEventListener('click', function (ev) {
      var t = ev.target; if (!t.getAttribute) return;
      if (t.getAttribute('data-a') === 'go') {
        var ti = v('t'), su = v('s'), ch = v('c'), u = v('u'), r = d.querySelector('[data-r]'), html = '', ls = d.querySelectorAll('[data-l]:checked');
        if (!ti) { r.innerHTML = '<span style="color:#b91c1c">영상 제목을 적어 주세요.</span>'; return; }
        if (!ls.length) { r.innerHTML = '<span style="color:#b91c1c">언어를 하나 이상 고르세요.</span>'; return; }
        OUT = {};
        for (var i = 0; i < ls.length; i++) {
          var c = ls[i].getAttribute('data-l'), L = LG[c];
          var tx = '[' + ti + ' → ' + L[0] + '로 번역]\n\n' + (su ? '[' + su + ' → ' + L[0] + '로 번역]\n\n' : '') + (ch ? L[3] + '\n' + ch + '\n\n' : '') + L[1] + '\n' + L[2] + (u ? '\n' + L[4] + ': ' + u : '');
          OUT[c] = tx;
          html += '<div style="margin-top:8px;padding:8px 10px;background:#fff;border:1px solid #99f6e4;border-radius:10px"><b style="color:#115e59">' + L[0] + '</b> <button type="button" data-cp="' + c + '" style="min-height:32px;margin-left:6px;border:1px solid #115e59;background:#fff;color:#115e59;border-radius:999px;padding:2px 12px;font:inherit;font-size:12.5px;cursor:pointer">복사</button> <span data-m="' + c + '" style="font-size:12.5px;color:#15803d"></span>' +
            '<pre style="white-space:pre-wrap;word-break:break-word;margin:6px 0 0;font:inherit;font-size:13px;color:#334155">' + es(tx) + '</pre></div>';
        }
        r.innerHTML = html;
      } else if (t.getAttribute('data-cp')) {
        var cc = t.getAttribute('data-cp'), m = d.querySelector('[data-m="' + cc + '"]');
        try { navigator.clipboard.writeText(OUT[cc] || '').then(function () { m.textContent = '복사했습니다'; }, function () { m.textContent = '직접 선택해 복사하세요'; }); } catch (x) { m.textContent = '직접 선택해 복사하세요'; }
      }
    });
    g.parentNode.insertBefore(d, g.nextSibling);
