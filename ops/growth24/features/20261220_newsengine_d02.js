    // 뉴스엔진 독자 시스템 2 '기사가 되기 위한 7가지 질문 점검' (2026-12-20) — 답은 이 화면에서만 쓰고 저장·전송하지 않음. 확률·점수를 지어내지 않습니다.
    if (K !== 'newsengineai.com' || document.getElementById('gx-ne-q7')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var Q = [
      ['새로운 소식인가요? (처음 하는 일·새 결과·달라진 점)', '무엇이 처음이고 무엇이 달라졌는지 첫 문장에 적어 보세요.'],
      ['확인할 수 있는 숫자나 사실이 들어 있나요?', '기간·건수·금액처럼 확인 가능한 사실을 출처와 함께 넣어 보세요.'],
      ['누구에게 어떤 영향이 있는지 분명한가요?', '이 소식으로 달라지는 사람(고객·지역·업계)을 한 줄로 적어 보세요.'],
      ['왜 지금 알려야 하나요?', '시기와 연결되는 이유(제도 시행·계절·행사 날짜)를 붙여 보세요.'],
      ['첫 문장만 읽어도 핵심(누가·무엇을·언제)이 보이나요?', '인사말·회사 소개는 뒤로 보내고 핵심부터 쓰세요.'],
      ['기사에 그대로 옮길 만한 한마디가 있나요?', '대표나 담당자의 짧고 구체적인 말 한마디를 넣어 보세요.'],
      ['기자가 바로 연락할 담당자가 적혀 있나요?', '이름·전화·메일을 끝에 적고, 보낸 뒤 연락을 받을 수 있게 해 두세요.']
    ];
    var d = document.createElement('section'); d.id = 'gx-ne-q7'; d.setAttribute('aria-labelledby', 'gx-ne-q7-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ne-q7-h" style="font-size:18px;margin:0 0 4px;color:#92400e">기사가 되는 보도자료 7가지 질문</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">기자가 보도자료를 읽으며 떠올리는 질문입니다. 예·아니오로 답하면 고칠 곳과 고치는 방법을 바로 보여 드립니다.</p>';
    Q.forEach(function (q, i) {
      h += '<fieldset style="border:0;margin:0 0 6px;padding:8px 10px;background:#fff;border-radius:10px;min-width:0"><legend style="float:left;width:100%;padding:0;font-weight:700;font-size:14.5px">' + (i + 1) + '. ' + q[0] + '</legend><div style="clear:both;display:flex;gap:6px;flex-wrap:wrap;padding-top:4px">' +
        ['예', '아니오'].map(function (o, j) { return '<label style="display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 12px;border:1px solid #fcd34d;border-radius:999px;font-size:14px;cursor:pointer"><input type="radio" name="gx-q7-' + i + '" value="' + j + '" style="width:18px;height:18px;margin:0">' + o + '</label>'; }).join('') + '</div></fieldset>';
    });
    h += '<div data-r role="status" aria-live="polite" style="margin-top:8px;font-size:14px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">스스로 점검하는 질문이며 기사 채택을 약속하지 않습니다. 고친 초안은 아래 상담으로 데스크 검토를 받으실 수 있습니다.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    var R = d.querySelector('[data-r]');
    d.addEventListener('change', function () {
      var a = 0, fix = [];
      Q.forEach(function (q, i) { var c = d.querySelector('input[name="gx-q7-' + i + '"]:checked'); if (c) { a++; if (c.value === '1') fix.push((i + 1) + '번 — ' + q[1]); } });
      R.innerHTML = '<b>답한 질문 ' + a + ' / 7</b>' + (fix.length ? '<ul style="margin:6px 0 0;padding-left:18px">' + fix.map(function (t) { return '<li style="margin:3px 0">' + t + '</li>'; }).join('') + '</ul>' : (a === 7 ? '<span style="display:block;color:#15803d">일곱 질문에 모두 예 — 이제 사실 확인 목록으로 마무리해 보세요.</span>' : ''));
    });
