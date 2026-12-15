    // K-메디투어 × 티유게더 #10 '의료 광고 규정 준수 — 과장 표현 금지 점검표' + 독자 시스템 5 '의료 광고 규정 점검표' (2026-12-16)
    // 아래 D 의 낱말은 '피해야 할 표현' 사전입니다(페이지 주장 아님). 화면에는 사용자가 붙여 넣은 문장에서 찾았을 때만 보입니다.
    if (K !== 'gipax.kr/meditour' || document.getElementById('gw-mt-ad')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    function es(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var R1 = '치료 효과를 장담하거나 단정하는 표현', R2 = '다른 병원과 비교하거나 우월하다고 하는 표현', R3 = '부작용·위험을 빠뜨리거나 없다고 하는 표현', R4 = '근거를 확인하기 어려운 과장 표현', R5 = '환자를 꾀는 할인·혜택 표현(국내 광고는 특히 주의)', R6 = '환자 후기·전후 사진(오인 우려 — 게시 기준 확인)';
    var D = [['\uc644\uce58', R1], ['100\u0025', R1], ['\ud6a8\uacfc \ubcf4\uc7a5', R1], ['\ud655\uc2e4\ud55c \ud6a8\uacfc', R1], ['\ucd5c\uace0', R2], ['\ucd5c\ucd08', R2], ['\uc720\uc77c', R2], ['1\uc704', R2], ['\uad6d\ub0b4 \ucd5c\ub300', R2], ['\ubd80\uc791\uc6a9 \uc5c6', R3], ['\ud1b5\uc99d \uc5c6', R3], ['\ubb34\ud1b5', R3], ['\uae30\uc801', R4], ['\ud2b9\ud6a8', R4], ['\uc601\uad6c\uc801', R4], ['\uc989\uc2dc \ud6a8\uacfc', R4], ['\ud560\uc778', R5], ['\ubb34\ub8cc \uc2dc\uc220', R5], ['\uc774\ubca4\ud2b8', R5], ['\ud6c4\uae30', R6], ['\uc804\ud6c4 \uc0ac\uc9c4', R6], ['\ube44\ud3ec\uc560\ud504\ud130', R6]];
    var BT = 'min-height:40px;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;';
    var d = document.createElement('div'); d.id = 'gw-mt-ad';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#115e59;margin-bottom:4px">🩺 병원 홍보 문구 1차 점검기</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">다국어 소개문·상담봇 답변에 쓰기 전, 한국어 문구를 붙여 넣으면 의료법상 조심해야 할 표현(효과 단정·비교·부작용 누락·과장·유인)을 찾아 표시합니다. 문구는 이 화면에서만 검사하고 어디에도 보내지 않습니다.</span>' +
      '<textarea data-k="t" rows="5" maxlength="3000" placeholder="예: 저희 병원은 숙련된 의료진이 상담부터 사후 관리까지 함께합니다." style="display:block;width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;font:inherit;font-size:15px;resize:vertical"></textarea>' +
      '<button type="button" data-a="go" style="' + BT + 'margin-top:8px;border:0;background:#115e59;color:#fff">문구 점검하기</button>' +
      '<div data-r style="margin-top:10px" aria-live="polite"></div></div>';
    d.addEventListener('click', function (ev) {
      if (!ev.target.getAttribute || ev.target.getAttribute('data-a') !== 'go') return;
      var t = d.querySelector('[data-k="t"]').value, r = d.querySelector('[data-r]');
      if (!t.trim()) { r.innerHTML = '<span style="color:#b45309;font-weight:700">점검할 문구를 붙여 넣어 주세요.</span>'; return; }
      var hit = [], sp = t.replace(/\s+/g, '');
      for (var i = 0; i < D.length; i++) if (sp.indexOf(D[i][0].replace(/\s+/g, '')) >= 0) hit.push(D[i]);
      var foot = '<span style="display:block;margin-top:6px;font-size:12.5px;color:#64748b">낱말을 찾아 주는 1차 자가 점검이며 법률 자문이 아닙니다. 의료법 제56조와 의료광고 사전 심의 대상 여부는 심의 기관·전문가에게 확인하세요.</span>';
      if (!hit.length) { r.innerHTML = '<b style="color:#115e59">사전에 등록된 조심 표현은 찾지 못했습니다.</b><div style="font-size:13.5px;margin-top:2px">그래도 효과·기간·가격을 단정하는 문장이 없는지 한 번 더 읽어 보세요.</div>' + foot; return; }
      var h = '<b style="color:#b91c1c">조심할 표현 ' + hit.length + '개를 찾았습니다</b><ul style="margin:4px 0 0;padding-left:18px">';
      for (var j = 0; j < hit.length; j++) h += '<li style="overflow-wrap:anywhere">「' + es(hit[j][0]) + '」 — ' + hit[j][1] + '</li>';
      r.innerHTML = h + '</ul><div style="font-size:13.5px;margin-top:4px">사실만 담은 표현으로 바꿔 보세요. 예: 효과 단정 대신 「개인에 따라 결과가 다를 수 있습니다」, 비교 대신 우리 병원이 실제로 하는 일 설명.</div>' + foot;
    });
    g.parentNode.insertBefore(d, g.nextSibling);
