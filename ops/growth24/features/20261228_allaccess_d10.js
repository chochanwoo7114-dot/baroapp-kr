    // ALL-ACCESS 독자 시스템 10 '구독자 의견 투표' + 강점 6 '데이터로 맞춤 추천 — 많이 쓴(담은) 홈 기준 다음 혜택 추천' (2026-12-28)
    // 카드마다 '의견 보내기'(강점 10, 12/13 적용분 보강). 추천은 12/20 설계기(gx-aa-pick-v1)에 이 기기에서 담은 홈만 보고 계산.
    // 먼저 열렸으면 하는 혜택에 표를 던지고(이 기기에만 저장), 원하면 내 메일 앱으로 의견을 보냅니다. 서버 전송·개인정보 수집 없음. 다른 사람 표 수는 보여 주지 않습니다(지어낸 숫자 금지).
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS' || document.getElementById('gx-aa-vote')) return;
    var at = document.getElementById('gx-aa-pick') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var OP = [
      ['책 미리보기', 'GIP 전자책 앞부분을 먼저 읽기'],
      ['경제 분석 리포트', '인텔코어·큐렌즈 분석을 한곳에서'],
      ['지원금·정책자금 안내', '보조24·정책자금 조회와 순서표'],
      ['AI 비서·업무 자동화', '맡김AI·비즈오토 도구'],
      ['아이 경제 교육', '키즈머니·핀게임 학습'],
      ['보도자료·홍보 점검', '뉴스엔진 데스크 점검']
    ];
    var SK = 'gx-aa-vote-v1', my = '';
    try { my = localStorage.getItem(SK) || ''; } catch (x) { my = ''; }
    var M = 'news@dailypress.co.kr';
    var d = document.createElement('section'); d.id = 'gx-aa-vote'; d.setAttribute('aria-labelledby', 'gx-aa-vote-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-aa-vote-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">어떤 혜택이 먼저 열리면 좋을까요? — 구독자 의견 투표</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">ALL-ACCESS는 오픈 준비 중입니다. 가장 먼저 쓰고 싶은 혜택 하나를 고르고, 불편하거나 아쉬운 점이 있으면 카드마다 있는 <b>의견 보내기</b>로 알려 주세요. 고른 표는 이 기기에만 저장되고, 의견은 내 메일 앱으로만 보내집니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px">';
    OP.forEach(function (o, i) {
      h += '<div data-card="' + i + '" style="border:1px solid #c7d2fe;border-radius:10px;background:#fff;padding:10px;box-sizing:border-box;min-width:0">' +
        '<b style="font-size:15px;display:block">' + o[0] + '</b><span style="display:block;font-size:13px;color:#475569;margin-bottom:8px">' + o[1] + '</span>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" data-v="' + i + '" aria-pressed="false" style="min-height:44px;border:1px solid #3730a3;background:#fff;color:#3730a3;font-weight:800;border-radius:999px;padding:0 14px;font:inherit;font-size:14px;cursor:pointer">이걸 먼저</button>' +
        '<a data-m="' + i + '" style="display:inline-flex;align-items:center;min-height:44px;border:1px solid #94a3b8;color:#334155;border-radius:999px;padding:0 12px;font-size:13.5px;text-decoration:none">의견 보내기</a></div></div>';
    });
    h += '</div><div data-r role="status" aria-live="polite" style="margin-top:10px;font-size:14px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:6px 0 0">요금과 혜택 구성은 아직 확정되지 않았습니다. 보내 주신 의견은 대표가 직접 읽고 오픈 순서를 정할 때 참고합니다.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at.id === 'gx-aa-pick' ? at.nextSibling : at);
    var R = d.querySelector('[data-r]');
    function mail(i, voted) {
      var s = '[ALL-ACCESS 의견] ' + OP[i][0], b = '먼저 열렸으면 하는 혜택: ' + (voted ? OP[i][0] : '(아직 고르지 않음)') + '\n이 혜택에 대한 불편·아쉬운 점:\n\n(개인정보는 적지 않으셔도 됩니다)';
      return 'mailto:' + M + '?subject=' + encodeURIComponent(s) + '&body=' + encodeURIComponent(b);
    }
    var MAP = { '인텔코어': 1, '큐렌즈': 1, '보조24': 2, '정책자금': 2, '맡김AI': 3, '비즈오토': 3, '바로앱': 3, 'GIP 보안관': 3, '키즈머니': 4, '핀게임': 4, '뉴스엔진': 5, '콘텐츠팩토리': 5 };
    function rec() {
      var pk = {}, c = [0, 0, 0, 0, 0, 0], n = 0;
      try { pk = JSON.parse(localStorage.getItem('gx-aa-pick-v1') || '{}') || {}; } catch (x) { pk = {}; }
      Object.keys(pk).forEach(function (k) { if (MAP[k] !== undefined) { c[MAP[k]]++; n++; } });
      if (!n) return '';
      var bi = -1; c.forEach(function (v, i) { if (v && OP[i][0] !== my && (bi < 0 || v > c[bi])) bi = i; });
      return bi < 0 ? '' : '<span style="display:block;margin-top:4px">💡 위 설계기에 담은 곳(' + n + '곳)을 보면 <b>' + OP[bi][0] + '</b> 혜택이 잘 맞을 것 같습니다.</span>';
    }
    function show() {
      [].forEach.call(d.querySelectorAll('[data-v]'), function (b) {
        var on = OP[b.getAttribute('data-v')][0] === my;
        b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? '✓ 내 선택' : '이걸 먼저';
        b.style.background = on ? '#3730a3' : '#fff'; b.style.color = on ? '#fff' : '#3730a3';
      });
      [].forEach.call(d.querySelectorAll('[data-m]'), function (a) { var i = +a.getAttribute('data-m'); a.href = mail(i, OP[i][0] === my); });
      R.innerHTML = my ? '내 표: <b style="color:#3730a3">' + my + '</b> — 바꾸려면 다른 카드를 누르세요. 의견까지 보내 주시면 오픈 순서에 반영하기 쉽습니다.' : '아직 고른 혜택이 없습니다.';
      R.innerHTML += rec();
      [].forEach.call(d.querySelectorAll('[data-card]'), function (cd) { cd.style.outline = ''; });
    }
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-v]'); if (!b) return;
      var n = OP[b.getAttribute('data-v')][0]; my = my === n ? '' : n;
      try { if (my) localStorage.setItem(SK, my); else localStorage.removeItem(SK); } catch (x) {}
      show();
    });
    show();
    var pickBox = document.getElementById('gx-aa-pick'); if (pickBox) pickBox.addEventListener('change', function () { setTimeout(show, 0); });
