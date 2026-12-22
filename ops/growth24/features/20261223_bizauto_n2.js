    // 비즈오토 다음 단계 '자동화 전후 비교' (2026-12-23) — 같은 업무의 사람 처리 vs 자동 처리 단계 비교 그림(예시, 숫자 없음)
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ba-cmp')) return;
    var g = document.getElementById('gw-ba-tpl') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!g) return;
    var A = ['주문 알림을 사람이 직접 확인', '주문 내용을 엑셀에 옮겨 적기', '고객에게 확인 문자를 하나씩 보내기', '빠진 주문이 없는지 다시 대조'];
    var B = ['주문이 들어오면 규칙이 자동으로 감지', '주문 내용이 표에 자동으로 쌓임', '정해 둔 문구로 확인 문자 자동 발송', '사장님은 예외(취소·문의)만 확인하고 결정'];
    function col(t, list, c) {
      return '<div style="flex:1 1 260px;min-width:0;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;background:' + c + '">' +
        '<h3 style="font-size:16px;margin:0 0 8px">' + t + '</h3><ol style="margin:0;padding-left:20px;font-size:14px;line-height:1.7">' +
        list.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div>';
    }
    var d = document.createElement('section'); d.id = 'gx-ba-cmp'; d.setAttribute('aria-labelledby', 'gx-ba-cmp-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ba-cmp-h" style="font-size:18px;margin:0 0 4px">자동화 전후 비교 — 같은 업무, 달라지는 단계</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">예시 업무: 온라인 주문이 들어왔을 때 확인 문자 보내기. 실제 단계는 업무와 쓰는 프로그램에 따라 달라집니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px">' + col('사람이 처리할 때', A, '#f8fafc') + col('자동화한 뒤', B, '#eff6ff') + '</div></div>';
    g.parentNode.insertBefore(d, g.id === 'gw-ba-tpl' ? g.nextSibling : g);
