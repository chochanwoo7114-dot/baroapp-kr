    // 정책자금 × 로앤컴퍼니 #9 '신뢰 우선 운영(대행 수수료 오해 방지)' + 독자 시스템 5 '거절 사유 자가 점검' (2026-12-14)
    if (K !== 'policyfund.co.kr' || document.getElementById('gw-pf-check')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var Q = [['국세·지방세 체납이 없나요?', '체납이 있으면 대부분의 정책자금 신청이 어렵습니다. 먼저 납부·분납 상담을 하세요.'],
      ['금융기관 연체가 없나요?', '연체 기록은 심사에 불리합니다. 연체부터 정리하세요.'],
      ['사업장이 휴업·폐업 상태가 아닌가요?', '정상 영업 중인 사업장만 신청할 수 있는 자금이 많습니다.'],
      ['우리 업종이 지원 제외 업종이 아닌지 공고문에서 확인했나요?', '공고문의 지원 제외 업종 목록을 먼저 확인하세요.'],
      ['자금을 어디에 쓸지(시설·운전 등) 구체적으로 정했나요?', '자금 용도가 흐릿하면 사업계획서에서 감점되기 쉽습니다. 쓸 곳과 금액 근거를 적어 보세요.'],
      ['같은 용도로 이미 다른 정책자금을 받고 있지 않나요?', '중복 지원 제한이 있는지 공고문에서 확인하세요.']];
    var d = document.createElement('div'); d.id = 'gw-pf-check';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#92400e;margin-bottom:4px">🔎 신청 전 거절 사유 자가 점검 (6문항)</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">그렇다면 \'예\', 아니면 \'아니오\'를 고르세요. 입력한 내용은 저장하거나 보내지 않습니다.</span><ol style="margin:0;padding-left:20px">';
    for (var i = 0; i < Q.length; i++) h += '<li style="margin:6px 0">' + Q[i][0] + '<span style="display:inline-flex;gap:6px;margin-left:8px"><label><input type="radio" name="gwpf' + i + '" value="1"> 예</label><label><input type="radio" name="gwpf' + i + '" value="0"> 아니오</label></span></li>';
    h += '</ol><button type="button" data-a="go" style="margin-top:8px;border:0;background:#92400e;color:#fff;font-weight:800;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">점검 결과 보기</button><div data-r style="margin-top:10px" aria-live="polite"></div>' +
      '<div style="margin-top:10px;border-top:1px dashed #fcd34d;padding-top:8px;font-size:13.5px;color:#7c2d12"><b>수수료 안내</b> — 정책자금은 기업이 해당 기관(중소벤처기업진흥공단·소상공인시장진흥공단·지자체 등)에 직접 신청할 수 있습니다. 승인을 약속하며 성공 보수를 먼저 요구하는 제3자는 주의하세요. 정책자금 사이트는 서류 작성 방법 안내까지만 돕습니다.</div></div>';
    d.innerHTML = h;
    d.addEventListener('click', function (ev) {
      if (!ev.target.getAttribute || ev.target.getAttribute('data-a') !== 'go') return;
      var miss = [], blank = 0;
      for (var j = 0; j < Q.length; j++) { var c = d.querySelector('input[name="gwpf' + j + '"]:checked'); if (!c) blank++; else if (c.value === '0') miss.push(Q[j][1]); }
      var r = d.querySelector('[data-r]');
      if (blank) { r.innerHTML = '<span style="color:#b45309;font-weight:700">아직 답하지 않은 문항이 ' + blank + '개 있습니다.</span>'; return; }
      r.innerHTML = miss.length ? '<b style="color:#b91c1c">먼저 정리할 것 ' + miss.length + '가지</b><ul style="margin:4px 0 0;padding-left:18px">' + miss.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>'
        : '<b style="color:#15803d">자주 걸리는 기본 사유는 없어 보입니다.</b> 다음은 공고문 자격 조건과 필요 서류 확인입니다. (승인 여부는 기관 심사로 정해집니다)';
    });
    g.parentNode.insertBefore(d, g.nextSibling);
