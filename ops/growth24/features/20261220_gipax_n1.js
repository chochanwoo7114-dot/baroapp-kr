    // GIP-AITX 다음 단계 '도입 로드맵' (2026-12-20) — 1주·1달·3달 단계별 AI 도입 길(일반 안내, 성과 약속 아님)
    if (K !== 'gipax.kr' || document.getElementById('gw-ax-road')) return;
    var g = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!g) return;
    var S = [
      ['1주', '바꿀 업무 고르기', '반복이 많고 실수해도 되돌리기 쉬운 업무 1~2개를 고릅니다. 지금 걸리는 시간을 적어 둡니다.'],
      ['1달', '작게 시범 운영', '고른 업무에만 AI 도구를 써 보고, 사람이 결과를 확인합니다. 잘 된 점·안 된 점을 기록합니다.'],
      ['3달', '넓힐지 결정', '시범 기록을 보고 계속 쓸지, 다른 업무로 넓힐지 정합니다. 보안·개인정보 규칙도 이때 정리합니다.']
    ];
    var d = document.createElement('section'); d.id = 'gw-ax-road'; d.setAttribute('aria-labelledby', 'gw-ax-road-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gw-ax-road-h" style="font-size:18px;margin:0 0 4px">AI 도입 로드맵 — 1주 · 1달 · 3달</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">처음 도입하는 회사를 위한 일반적인 단계 안내입니다. 회사마다 속도와 결과는 다릅니다.</p>' +
      '<ol style="list-style:none;margin:0;padding:0;display:grid;gap:8px">' + S.map(function (s) { return '<li style="display:flex;gap:12px;align-items:flex-start;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px"><b style="flex:0 0 auto;min-width:44px;text-align:center;background:#0f2a4a;color:#fff;border-radius:8px;padding:2px 6px">' + s[0] + '</b><span><b>' + s[1] + '</b><br><span style="font-size:14px;color:#334155">' + s[2] + '</span></span></li>'; }).join('') + '</ol></div>';
    g.parentNode.insertBefore(d, g);
