    // 큐렌즈 × 두나무 #6 '교육 콘텐츠 병행 → 지표마다 이 숫자 읽는 법 30초 설명' (2026-12-27)
    // 큐렌즈에 나오는 지표 카드를 누르면 '무엇인가 · 이렇게 읽기 · 주의할 점'이 열림. 읽은 카드 수만 이 기기에 저장. 투자 권유 아님.
    if (!/^intelcore\.kr\/qlens(\.html)?$/.test(K) || document.getElementById('gx-ql-read')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var T = [
      ['거래량', '일정 기간 사고판 주식 수입니다.', '값이 움직일 때 거래량이 함께 늘었는지 봅니다. 많은 사람이 참여한 움직임인지 가늠하는 데 씁니다.', '거래량이 많다고 방향이 정해지는 것은 아닙니다. 하루 이례적인 거래는 따로 확인하세요.'],
      ['외국인 순매수', '외국인 투자자가 산 금액에서 판 금액을 뺀 값입니다.', '며칠 이어지는 흐름을 봅니다. 하루 값보다 누적 방향이 더 많은 것을 알려 줍니다.', '환율·해외 시장 사정에 따라 크게 달라집니다. 이유를 함께 확인하세요.'],
      ['원·달러 환율', '1달러를 사는 데 드는 원화입니다.', '오르면 원화 약세, 내리면 원화 강세입니다. 수출·수입 업종에 다르게 작용합니다.', '환율만으로 시장 방향을 단정하기 어렵습니다. 금리·무역 흐름과 함께 보세요.'],
      ['국제 유가', '원유 한 배럴의 국제 거래 가격입니다.', '오르면 운송·화학 같은 업종의 원가에, 시차를 두고 물가에 영향을 줍니다.', '공급 소식에 짧게 크게 움직일 수 있어 기간을 넓혀 보세요.'],
      ['신용융자 잔고', '돈을 빌려 주식을 산 금액이 남아 있는 규모입니다.', '빠르게 늘면 빚을 낸 투자가 많아졌다는 뜻으로 읽습니다.', '값이 크게 떨어질 때 반대매매로 하락이 커질 수 있다는 점을 함께 봅니다.'],
      ['이동평균선', '정해진 기간 동안의 평균 가격을 이은 선입니다.', '현재 가격이 평균선 위인지 아래인지로 흐름의 방향을 대략 봅니다.', '지난 가격으로 만든 선이라 늦게 반응합니다. 앞날을 알려 주지 않습니다.'],
      ['장단기 금리차', '만기가 긴 국채 금리에서 짧은 국채 금리를 뺀 값입니다.', '보통은 양(+)입니다. 음(-)으로 뒤집히면 경기 걱정이 커졌다는 신호로 자주 언급됩니다.', '뒤집혔다고 곧바로 경기가 나빠진다는 뜻은 아닙니다. 시차와 예외가 있습니다.'],
      ['변동성 지수', '앞으로 시장이 얼마나 출렁일지에 대한 기대를 숫자로 만든 지수입니다.', '높을수록 시장 참여자의 불안이 크다는 뜻으로 읽습니다.', '방향(오를지·내릴지)이 아니라 흔들림의 크기를 보는 지표입니다.']
    ];
    var SK = 'gxQlRead', seen = []; try { seen = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { seen = []; }
    var d = document.createElement('section'); d.id = 'gx-ql-read'; d.setAttribute('aria-labelledby', 'gx-ql-read-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #a7f3d0;background:#ecfdf5;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ql-read-h" style="font-size:18px;margin:0 0 4px;color:#065f46">이 숫자 읽는 법 — 지표 30초 카드</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">큐렌즈에서 자주 보는 지표를 누르면 뜻·읽는 법·주의할 점이 열립니다.</p>' +
      '<div data-b style="display:flex;flex-wrap:wrap;gap:6px">' + T.map(function (t, i) { return '<button type="button" data-i="' + i + '" aria-expanded="false" style="min-height:40px;border:1px solid #6ee7b7;background:#fff;color:#065f46;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">' + t[0] + '</button>'; }).join('') + '</div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p data-c style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    var r = d.querySelector('[data-r]'), c = d.querySelector('[data-c]');
    function cnt() { c.textContent = '이 기기에서 읽은 카드 ' + seen.length + ' / ' + T.length + ' (이 브라우저에만 저장) · 교육용 설명이며 투자 권유 아님.'; }
    d.querySelector('[data-b]').addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button[data-i]'); if (!b) return;
      var i = +b.getAttribute('data-i'), t = T[i];
      [].forEach.call(d.querySelectorAll('button[data-i]'), function (x) { x.setAttribute('aria-expanded', x === b ? 'true' : 'false'); x.style.background = x === b ? '#d1fae5' : '#fff'; });
      r.innerHTML = '<div style="background:#fff;border:1px solid #a7f3d0;border-radius:10px;padding:10px 12px;font-size:15px;word-break:keep-all"><b style="color:#065f46">' + t[0] + '</b><div><b>무엇인가</b> · ' + t[1] + '</div><div><b>이렇게 읽기</b> · ' + t[2] + '</div><div><b>주의할 점</b> · ' + t[3] + '</div></div>';
      if (seen.indexOf(i) < 0) { seen.push(i); try { localStorage.setItem(SK, JSON.stringify(seen)); } catch (x) {} }
      cnt();
    });
    cnt();
    at.parentNode.insertBefore(d, at);
