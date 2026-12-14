    // GIP-AITX 독자 시스템 1 '회사 AI 준비도 10문항 진단' + 7 '작은 시범 과제 고르기' (2026-12-15) — 비즈오토 독자 8 '작은 회사 AI 도입 체크'로 퍼뜨림
    if ((K !== 'gipax.kr' && K !== 'bizauto.co.kr') || document.getElementById('gw-ax-ready')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var Q = [['반복해서 하는 업무가 무엇인지 적어 둔 목록이 있나요?', '반복 업무 목록부터 적기(하루 동안 한 일을 메모)'],
      ['업무 자료가 종이보다 파일(엑셀·한글·PDF)로 더 많이 있나요?', '자주 쓰는 종이 서류부터 파일로 바꾸기'],
      ['자료를 한곳(공유 폴더·클라우드)에 모아 두나요?', '공유 폴더 하나 정해 자료 모으기'],
      ['AI 도구를 한 번이라도 써 본 직원이 있나요?', '대표나 직원 1명이 무료 AI 도구로 일주일 써 보기'],
      ['고객 정보·영업 비밀을 AI에 넣지 않는 규칙이 있나요?', '\'AI에 넣지 않을 정보\' 목록 1장 만들기'],
      ['AI 결과를 사람이 확인하고 쓰는 단계가 정해져 있나요?', '결과를 누가 확인할지 정하기'],
      ['자동화하면 시간을 아낄 업무 1개를 꼽을 수 있나요?', '시간이 가장 많이 드는 업무 1개 고르기'],
      ['그 업무에 지금 얼마나 시간이 드는지 재 본 적이 있나요?', '도입 전 시간을 일주일 재 두기(전후 비교용)'],
      ['도입 비용(월 구독료 등)을 쓸 예산 한도를 정했나요?', '한 달 시험 예산 정하기'],
      ['정부 지원 사업(AI 바우처 등) 공고를 확인해 봤나요?', '중소벤처기업부·NIPA 등 공고 확인하기']];
    var P = [['문서', '회의록·보고서 초안 쓰기'], ['고객', '자주 묻는 질문 답변 초안 만들기'], ['숫자', 'PDF·엑셀 자료 정리와 표 만들기'], ['홍보', '상품 소개 글·SNS 문구 초안']];
    var d = document.createElement('div'); d.id = 'gw-ax-ready';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c4b5fd;background:#f5f3ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#5b21b6;margin-bottom:4px">🧭 우리 회사 AI 준비도 10문항</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">해당하면 체크하세요. 체크하지 않은 항목이 곧 \'먼저 할 일\'입니다. 답은 어디에도 보내지 않습니다.</span><ol style="margin:0;padding-left:20px">';
    for (var i = 0; i < Q.length; i++) h += '<li style="margin:5px 0"><label style="cursor:pointer"><input type="checkbox" data-q="' + i + '" style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + Q[i][0] + '</label></li>';
    h += '</ol><div style="margin-top:8px;font-size:13.5px;color:#334155">첫 시범 과제로 해 보고 싶은 분야:</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">';
    for (var j = 0; j < P.length; j++) h += '<label style="display:inline-flex;align-items:center;gap:4px;min-height:36px;border:1px solid #c4b5fd;background:#fff;border-radius:999px;padding:2px 12px;cursor:pointer"><input type="radio" name="gwaxp" value="' + j + '"' + (j === 0 ? ' checked' : '') + '>' + P[j][0] + '</label>';
    h += '</div><button type="button" data-a="go" style="margin-top:10px;min-height:40px;border:0;background:#5b21b6;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">진단 결과 보기</button><div data-r style="margin-top:10px" aria-live="polite"></div></div>';
    d.innerHTML = h;
    d.addEventListener('click', function (ev) {
      if (!ev.target.getAttribute || ev.target.getAttribute('data-a') !== 'go') return;
      var cs = d.querySelectorAll('[data-q]'), miss = [], n = 0;
      for (var i = 0; i < cs.length; i++) { if (cs[i].checked) n++; else miss.push(Q[i][1]); }
      var pi = d.querySelector('input[name="gwaxp"]:checked'), p = P[pi ? +pi.value : 0];
      var st = n >= 8 ? '시범 과제를 바로 시작해도 좋은 단계' : n >= 5 ? '기본 준비 중 — 빠진 항목을 채우며 작게 시작할 단계' : '준비부터 — 아래 항목을 먼저 정리할 단계';
      d.querySelector('[data-r]').innerHTML = '<b style="color:#5b21b6">체크 ' + n + '/10 · ' + st + '</b>' +
        (miss.length ? '<div style="margin-top:4px">먼저 할 일</div><ul style="margin:2px 0 0;padding-left:18px">' + miss.slice(0, 4).map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>' : '') +
        '<div style="margin-top:8px;padding:8px 10px;background:#fff;border:1px solid #ddd6fe;border-radius:10px"><b>추천 첫 시범 과제(' + p[0] + ')</b>: ' + p[1] + ' — 2주 동안 한 업무에만 써 보고, 도입 전후 시간을 비교한 뒤 넓히세요.</div>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">자가 점검용 일반 안내이며 실제 도입 결정은 회사 상황에 따라 다릅니다.</div>';
    });
    g.parentNode.insertBefore(d, g.nextSibling);
