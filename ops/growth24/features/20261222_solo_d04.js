    // 나홀로사장 독자 4 '첫 고객 10명 만들기 체크' (2026-12-22)
    // 체크와 고객 수는 이 기기(브라우저)에만 저장하고 어디에도 보내지 않습니다. 고객 이름·연락처는 받지 않습니다.
    if (K !== 'intelcore.kr/solo' || document.getElementById('gx-solo-first10')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var L = [
      ['내 가게·일을 한 문장으로 소개하기', '"누구의 어떤 문제를 어떻게 풀어 드립니다"'],
      ['도움이 될 만한 아는 사람 30명 적어 보기', '이름 대신 머릿속 목록이어도 괜찮습니다'],
      ['첫 고객 조건 정하기', '첫 이용 안내·체험 범위를 미리 정해 두기'],
      ['지도·검색에 가게(사업) 정보 등록', '영업시간·연락 방법·위치를 정확하게'],
      ['SNS·블로그에 첫 글 3개 올리기', '하는 일·만드는 과정·자주 받는 질문'],
      ['아는 사람 10명에게 직접 알리기', '부탁보다 "필요한 분이 있으면 소개해 주세요"'],
      ['문의 답장 견본 만들어 두기', '가격·일정·진행 순서를 같은 말로 안내'],
      ['첫 고객에게 솔직한 의견 듣기', '좋았던 점·아쉬웠던 점 한 가지씩'],
      ['의견을 받은 고객에게 공개 동의 받기', '동의한 의견만 후기로 소개'],
      ['매주 같은 요일에 고객 수 기록하기', '아래 숫자를 눌러 기록']
    ];
    var KEY = 'gx-solo-first10', S = { c: {}, n: 0 };
    try { S = JSON.parse(localStorage.getItem(KEY) || 'null') || S; if (!S.c) S.c = {}; S.n = +S.n || 0; } catch (x) { S = { c: {}, n: 0 }; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = 'gx-solo-first10'; d.setAttribute('aria-labelledby', 'gx-solo-first10-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var done = 0; for (var i = 0; i < L.length; i++) if (S.c[i]) done++;
      var dots = ''; for (var k = 0; k < 10; k++) dots += '<span aria-hidden="true" style="display:inline-block;width:22px;height:22px;border-radius:50%;margin:0 3px 3px 0;background:' + (k < S.n ? '#ea580c' : '#fff') + ';border:2px solid #fdba74"></span>';
      var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-solo-first10-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">🎯 첫 고객 10명 만들기 체크</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 8px">혼자 시작한 사장님이 첫 고객을 만나기까지 해 볼 일 10가지입니다(일반 안내 · 업종에 따라 순서는 바꿔도 됩니다).</p>' +
        '<div style="background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:10px 12px;margin-bottom:8px"><b style="font-size:15px">내 고객 ' + S.n + ' / 10명</b><div style="margin-top:4px">' + dots + '</div>' +
        '<div style="display:flex;gap:8px;margin-top:4px"><button type="button" data-act="plus" style="min-height:44px;min-width:44px;padding:0 14px;border-radius:10px;border:0;background:#ea580c;color:#fff;font:inherit;font-weight:700;cursor:pointer">+1 고객</button><button type="button" data-act="minus" aria-label="고객 수 1 빼기" style="min-height:44px;min-width:44px;padding:0 14px;border-radius:10px;border:1px solid #fdba74;background:#fff;color:#9a3412;font:inherit;cursor:pointer">−1</button></div>' +
        (S.n >= 10 ? '<div role="status" style="margin-top:6px;font-weight:700;color:#166534">첫 고객 10명! 다음 목표는 다시 찾아오는 고객입니다.</div>' : '') + '</div>' +
        '<div style="font-size:14px;font-weight:700;margin-bottom:6px">해 본 일 ' + done + ' / ' + L.length + '</div><ol style="list-style:none;margin:0;padding:0">';
      for (var j = 0; j < L.length; j++) h += '<li style="margin:0 0 4px"><label style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:8px 10px;cursor:pointer;min-height:44px;box-sizing:border-box"><input type="checkbox" data-i="' + j + '"' + (S.c[j] ? ' checked' : '') + ' style="width:20px;height:20px;margin:2px 0 0;flex:none"><span><b style="font-size:14.5px">' + (j + 1) + '. ' + L[j][0] + '</b><span style="display:block;font-size:13px;color:#475569">' + L[j][1] + '</span></span></label></li>';
      h += '</ol><div style="margin-top:6px;font-size:12.5px;color:#64748b">체크와 고객 수는 이 기기의 브라우저에만 저장되며 서버로 보내지 않습니다. 고객 개인정보는 적지 않습니다.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S.c[i] = 1; else delete S.c[i]; save(); draw(); });
    d.addEventListener('click', function (ev) { var a = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-act') : null; if (!a) return; S.n = Math.max(0, Math.min(99, S.n + (a === 'plus' ? 1 : -1))); save(); draw(); });
    at.parentNode.insertBefore(d, at);
