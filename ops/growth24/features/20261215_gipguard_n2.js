    // GIP 보안관 다음 단계 아이디어 '사고 대응 1장' — 해킹 의심 때 할 일 1장 안내 (2026-12-15)
    if (K !== 'gipguard.kr' || document.getElementById('gw-gg-ir1')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var S = [['1. 떼어 놓기', '이상한 PC·서버는 전원을 끄지 말고 랜선·와이파이부터 끊습니다. 끄면 기록이 사라질 수 있습니다.'],
      ['2. 기록 남기기', '이상을 처음 본 시각, 화면(사진), 협박 메일·메시지를 그대로 보관합니다. 지우거나 답장하지 않습니다.'],
      ['3. 비밀번호 바꾸기', '깨끗한 다른 기기에서 메일·관리자·은행 계정 비밀번호를 바꾸고 2단계 인증을 켭니다.'],
      ['4. 알리고 신고하기', '대표·담당자에게 바로 알리고, 한국인터넷진흥원(KISA) 118 상담 또는 경찰청 사이버범죄 신고로 도움을 받습니다. 개인정보가 새어 나갔다면 법에 따른 신고·통지 의무가 있는지 확인합니다.'],
      ['5. 돈 요구에 바로 응하지 않기', '랜섬웨어 몸값을 내도 복구된다는 보장이 없습니다. 백업으로 되살릴 수 있는지부터 확인합니다.']];
    var d = document.createElement('div'); d.id = 'gw-gg-ir1';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fecaca;background:#fef2f2;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#991b1b;margin-bottom:4px">🚨 해킹이 의심될 때 — 사고 대응 1장</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">당황하면 순서를 놓칩니다. 이 5단계만 먼저 하세요. 인쇄해 두면 좋습니다.</span><ol style="margin:0;padding-left:0;list-style:none">';
    for (var i = 0; i < S.length; i++) h += '<li style="margin:6px 0;padding:8px 10px;background:#fff;border-radius:10px;border:1px solid #fee2e2"><b style="color:#7f1d1d">' + S[i][0] + '</b><br>' + S[i][1] + '</li>';
    h += '</ol><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' +
      '<button type="button" data-a="print" style="min-height:40px;border:0;background:#991b1b;color:#fff;font-weight:800;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">이 1장 인쇄하기</button>' +
      '<a href="#gg-ask" style="display:inline-flex;align-items:center;min-height:40px;border:1px solid #991b1b;color:#991b1b;font-weight:800;border-radius:999px;padding:0 16px;font-size:14px;text-decoration:none">GIP 보안관에 상담 남기기</a></div>' +
      '<div style="margin-top:8px;font-size:12.5px;color:#64748b">일반 안내입니다. 실제 사고는 상황마다 다르니 전문 기관·담당자와 함께 판단하세요.</div></div>';
    d.innerHTML = h;
    d.addEventListener('click', function (ev) {
      if (!ev.target.getAttribute || ev.target.getAttribute('data-a') !== 'print') return;
      var w = window.open('', '_blank'); if (!w) { window.print(); return; }
      w.document.write('<!doctype html><meta charset="utf-8"><title>사고 대응 1장</title><body style="font-family:sans-serif;line-height:1.7;padding:24px">' + d.firstChild.innerHTML.replace(/<button[\s\S]*?<\/button>/g, '') + '</body>');
      w.document.close(); w.focus(); w.print();
    });
    g.parentNode.insertBefore(d, g.nextSibling);
