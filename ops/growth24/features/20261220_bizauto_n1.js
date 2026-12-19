    // 비즈오토 다음 단계 '업무 목록 템플릿' (2026-12-20) — 반복 업무를 적어 보내는 빈 양식(CSV) 내려받기
    if (K !== 'bizauto.co.kr' || document.getElementById('gw-ba-tpl')) return;
    var g = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!g) return;
    var csv = '\ufeff업무 이름,누가 하나요,얼마나 자주(매일·매주·매달),한 번에 걸리는 시간(분),쓰는 프로그램,메모\n예) 주문 내역 엑셀 정리,,매일,,엑셀,\n,,,,,\n,,,,,\n,,,,,\n';
    var d = document.createElement('section'); d.id = 'gw-ba-tpl'; d.setAttribute('aria-labelledby', 'gw-ba-tpl-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gw-ba-tpl-h" style="font-size:18px;margin:0 0 4px">반복 업무 목록 빈 양식</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">엑셀에서 열리는 빈 양식입니다. 반복하는 업무를 한 줄씩 적어 상담 때 보내 주시면 자동화할 수 있는지 함께 봅니다. 개인정보(고객 이름·연락처)는 적지 마세요.</p>' +
      '<a data-dl download="반복업무_목록_양식.csv" style="display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:10px;background:#1d4ed8;color:#fff;font-weight:700;text-decoration:none">빈 양식 내려받기 (CSV)</a></div>';
    g.parentNode.insertBefore(d, g);
    d.querySelector('[data-dl]').href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
