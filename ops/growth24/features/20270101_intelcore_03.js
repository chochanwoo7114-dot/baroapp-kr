    // 인텔코어 × LB인베스트먼트 #3 '초기부터 후기까지 단계별 투자 → 독자 수준별(입문·중급·심화) 3단계' (2027-01-01)
    // 문항 3개에 답하면 입문·중급·심화 가운데 맞는 읽기 순서를 보여 주고, 이 페이지에 이미 있는 도구로 바로 이동. 답은 이 기기에만 저장. 투자 권유 아님.
    if (K !== 'intelcore.kr' || document.getElementById('gx-ic-level')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var Q = ['기준금리가 오르면 대출 이자가 왜 늘어나는지 설명할 수 있다', '환율이 오를 때 수출·수입 회사에 서로 다르게 작용하는 이유를 말할 수 있다', '기사 속 숫자의 출처·기준 시점을 스스로 확인해 본 적이 있다'];
    var LV = [
      ['입문', '#166534', '#dcfce7', [['gx-terms', '용어 30초 설명', '기사에 자주 나오는 용어부터 하나씩 눌러 뜻을 익힙니다.'], ['gx-ic-3line', '이 뉴스, 나에게는? 3줄 번역기', '오늘 뉴스 한 건이 내 생활에 어떻게 닿는지 3줄로 봅니다.'], ['', '하루 한 건만', '처음에는 하루 한 건을 끝까지 읽는 것을 목표로 합니다.']]],
      ['중급', '#1e3a8a', '#dbeafe', [['gx-ic-3line', '3줄 번역기로 상황 바꿔 보기', '같은 뉴스를 직장인·대출·자영업 상황으로 바꿔 차이를 비교합니다.'], ['gx-numchk', '숫자 출처 점검', '기사 문단을 붙여 넣고 숫자마다 출처·기준일이 있는지 확인합니다.'], ['', '같은 주제 두 기사 비교', '한 주제를 다룬 기사 두 개의 해석 차이를 적어 봅니다.']]],
      ['심화', '#7c2d12', '#ffedd5', [['gx-numchk', '숫자 출처 점검을 습관으로', '분석을 읽을 때마다 출처·기준 시점·단위를 먼저 확인합니다.'], ['gx-ic-debate', '토론 카드 만들기', '칼럼을 질문 3개로 바꿔 반대 해석까지 따져 봅니다.'], ['', '3년 흐름으로 보기', '하루 값보다 여러 해의 흐름 속에서 오늘 뉴스를 놓아 봅니다.']]]
    ];
    var SK = 'gxIcLevel', A = [null, null, null]; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.length === 3) A = o; } catch (x) {}
    var d = document.createElement('section'); d.id = 'gx-ic-level'; d.setAttribute('aria-labelledby', 'gx-ic-level-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var bs = 'min-height:38px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;border-radius:999px;padding:2px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#f8fafc;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ic-level-h" style="font-size:18px;margin:0 0 4px;color:#0f172a">내 수준에 맞는 읽기 순서 — 입문 · 중급 · 심화</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">세 문장에 \'그렇다·아직\'으로 답하면 지금 수준에 맞는 읽기 순서를 안내합니다. 시험이 아니니 편하게 고르세요.</p>' +
      '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:8px">' + Q.map(function (q, i) { return '<li style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px 12px"><div style="font-size:15px;word-break:keep-all;margin-bottom:6px">' + (i + 1) + '. ' + q + '</div><div style="display:flex;gap:6px"><button type="button" data-q="' + i + '" data-v="1" aria-pressed="false" style="' + bs + '">그렇다</button><button type="button" data-q="' + i + '" data-v="0" aria-pressed="false" style="' + bs + '">아직</button></div></li>'; }).join('') + '</ol>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div><p style="font-size:12.5px;color:#64748b;margin:8px 0 0">경제 뉴스 읽기 연습을 돕는 교육용 안내이며 투자 권유 아님.</p></div>';
    var R = d.querySelector('[data-r]');
    function draw() {
      [].forEach.call(d.querySelectorAll('button[data-q]'), function (b) { var on = A[+b.getAttribute('data-q')] === +b.getAttribute('data-v'); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.background = on ? '#0f172a' : '#fff'; b.style.color = on ? '#fff' : '#0f172a'; });
      var left = A.filter(function (x) { return x === null; }).length;
      if (left) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">남은 문항 ' + left + '개에 답하면 읽기 순서가 나타납니다.</p>'; return; }
      var s = A[0] + A[1] + A[2], lv = LV[s <= 1 ? 0 : (s === 2 ? 1 : 2)];
      R.innerHTML = '<div style="background:' + lv[2] + ';border-radius:12px;padding:12px"><b style="color:' + lv[1] + ';font-size:16px">지금 추천 단계: ' + lv[0] + '</b><ol style="margin:8px 0 0;padding:0;list-style:none;display:grid;gap:6px">' +
        lv[3].map(function (x, i) { var has = x[0] && document.getElementById(x[0]); return '<li style="background:#fff;border-radius:10px;padding:8px 12px;font-size:15px;word-break:keep-all"><b>' + (i + 1) + '. ' + x[1] + '</b> — ' + x[2] + (has ? ' <button type="button" data-go="' + x[0] + '" style="' + bs + ';min-height:32px;font-size:13px;margin-left:4px">바로 가기</button>' : '') + '</li>'; }).join('') + '</ol></div>';
    }
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-q')) { A[+b.getAttribute('data-q')] = +b.getAttribute('data-v'); try { localStorage.setItem(SK, JSON.stringify(A)); } catch (x) {} draw(); return; }
      if (b.hasAttribute('data-go')) { var t = document.getElementById(b.getAttribute('data-go')); if (t) { try { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) { t.scrollIntoView(); } } }
    });
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
