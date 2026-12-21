    // 보조24 독자 1 '생애 사건(출산·이사·퇴직) 체크 → 받을 지원 목록' (2026-12-22, 100일 작전 9일차 집중 시스템)
    // 고른 사건은 저장하지 않고 이 화면에서만 보여 줍니다. 금액·자격은 지어내지 않고 '어디서 확인'만 안내합니다.
    if (K !== 'bojo24.co.kr' || document.getElementById('gx-bj-life')) return;
    var at = document.getElementById('gx-bj-docs') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var E = [
      ['출산·양육', [['첫만남이용권', '복지로·주민센터'], ['부모급여', '복지로·주민센터'], ['아동수당', '복지로·주민센터'], ['출산전후휴가 급여(직장인)', '고용24']]],
      ['이사', [['전입신고', '정부24·주민센터'], ['주거급여', '복지로·주민센터'], ['청년·신혼 월세·전세 지원 사업', '마이홈포털·지자체 공고(시행 여부·조건 확인)']]],
      ['퇴직·실직', [['구직급여(실업급여)', '고용24·고용센터'], ['국민취업지원제도', '고용24'], ['건강보험 임의계속가입', '국민건강보험공단'], ['국민연금 실업크레딧', '국민연금공단']]],
      ['결혼', [['신혼부부 주택 특별공급', '청약홈'], ['신혼부부 전세·구입 자금 대출', '주택도시기금']]],
      ['만 65세가 되면', [['기초연금', '복지로·국민연금공단·주민센터'], ['노인일자리 및 사회활동 지원', '복지로·지자체']]],
      ['창업·폐업(소상공인)', [['소상공인 정책자금', '소상공인시장진흥공단'], ['폐업 소상공인 재기 지원', '소상공인시장진흥공단 공고']]]
    ];
    var d = document.createElement('section'); d.id = 'gx-bj-life'; d.setAttribute('aria-labelledby', 'gx-bj-life-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-bj-life-h" style="font-size:18px;margin:0 0 4px;color:#92400e">🧭 생활이 바뀌었나요? 사건별로 확인할 지원</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">최근 있었던 일을 고르면 확인해 볼 만한 대표 지원과 확인처를 보여 드립니다. 자격·금액·기간은 사업마다 다르고 바뀔 수 있으니 확인처에서 꼭 확인하세요.</p><div style="display:flex;gap:8px;flex-wrap:wrap">';
    for (var i = 0; i < E.length; i++) h += '<button type="button" data-e="' + i + '" aria-pressed="false" style="min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #fcd34d;background:#fff;color:#92400e;font:inherit;font-size:14.5px;font-weight:700;cursor:pointer">' + E[i][0] + '</button>';
    h += '</div><div id="gx-bj-life-out" aria-live="polite" style="margin-top:10px"></div><div style="margin-top:6px;font-size:12.5px;color:#64748b">고른 내용은 저장하거나 보내지 않습니다. 금액·자격 판단은 각 기관 안내를 따릅니다.</div></div>';
    d.innerHTML = h;
    var sel = {};
    function show() {
      var o = d.querySelector('#gx-bj-life-out'), r = '';
      for (var i = 0; i < E.length; i++) if (sel[i]) { r += '<div style="background:#fff;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;margin:0 0 6px"><b style="font-size:15px;color:#92400e">' + E[i][0] + '</b><ul style="margin:4px 0 0;padding-left:20px;font-size:14px">'; for (var j = 0; j < E[i][1].length; j++) r += '<li>' + E[i][1][j][0] + ' <span style="color:#64748b">— 확인처: ' + E[i][1][j][1] + '</span></li>'; r += '</ul></div>'; }
      o.innerHTML = r || '<span style="font-size:13.5px;color:#64748b">위에서 하나 이상 골라 보세요(여러 개 가능).</span>';
    }
    show();
    d.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('[data-e]') : null; if (!b) return; var i = +b.getAttribute('data-e'); if (sel[i]) delete sel[i]; else sel[i] = 1; b.setAttribute('aria-pressed', sel[i] ? 'true' : 'false'); b.style.background = sel[i] ? '#f59e0b' : '#fff'; b.style.color = sel[i] ? '#fff' : '#92400e'; show(); });
    at.parentNode.insertBefore(d, at);
