    // 나홀로사장 다음 단계 '하루 일과 예시' (2026-12-20) — AI와 나눠 일하는 1인 사장의 하루 시간표 '예시'(실제 고객 사례 아님)
    if (K !== 'intelcore.kr/solo' || document.getElementById('gw-solo-day')) return;
    var g = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!g) return;
    var D = [
      ['아침', '내가', '오늘 할 일 3개만 정하기 · 어제 들어온 문의 훑어보기'],
      ['아침', 'AI가', '밤사이 문의 정리 초안 · 오늘 올릴 글 초안 만들기'],
      ['낮', '내가', '고객 상담·영업처럼 사람이 꼭 해야 하는 일'],
      ['낮', 'AI가', '견적서·안내문 초안, 반복 답장 초안 만들기'],
      ['저녁', '내가', 'AI가 만든 초안 확인·고치기 · 보낼 것만 골라 보내기'],
      ['저녁', 'AI가', '내일 할 일 목록 정리 · 하루 기록 요약']
    ];
    var d = document.createElement('section'); d.id = 'gw-solo-day'; d.setAttribute('aria-labelledby', 'gw-solo-day-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gw-solo-day-h" style="font-size:18px;margin:0 0 4px">AI와 나눠 일하는 1인 사장의 하루 (예시)</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">이해를 돕기 위한 예시 시간표입니다. 업종과 일에 따라 나누는 방법은 달라집니다. 결정과 확인은 항상 사람이 합니다.</p>' +
      '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr><th scope="col" style="text-align:left;padding:6px 8px;border-bottom:2px solid #cbd5e1">때</th><th scope="col" style="text-align:left;padding:6px 8px;border-bottom:2px solid #cbd5e1">누가</th><th scope="col" style="text-align:left;padding:6px 8px;border-bottom:2px solid #cbd5e1">할 일</th></tr></thead><tbody>' +
      D.map(function (r) { return '<tr><td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;white-space:nowrap">' + r[0] + '</td><td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;white-space:nowrap;font-weight:700;color:' + (r[1] === 'AI가' ? '#1d4ed8' : '#0f172a') + '">' + r[1] + '</td><td style="padding:6px 8px;border-bottom:1px solid #e2e8f0">' + r[2] + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';
    g.parentNode.insertBefore(d, g);
