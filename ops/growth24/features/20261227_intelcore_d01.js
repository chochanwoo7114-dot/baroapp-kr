    // 인텔코어 독자 시스템 1 '뉴스 1건 → 내 직업·자산에 미치는 영향 3줄 번역기' (2026-12-27)
    // 뉴스 종류와 내 상황을 고르면 일반적인 영향 3줄(전체 흐름 · 내 상황 · 지금 점검할 것)을 보여 줌. 지어낸 숫자 없음, 고른 값만 이 기기에 저장. 투자 권유 아님.
    if (K !== 'intelcore.kr' || document.getElementById('gx-ic-3line')) return;
    var at = document.getElementById('gx-numchk') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var N = {
      ru: ['기준금리 인상', '돈을 빌리는 값이 오르고, 예금 이자도 따라 오르는 경우가 많습니다.',
        { w: '월급은 그대로인데 카드 할부·대출 이자 부담이 늘 수 있습니다.', l: '변동금리 대출은 다음 금리 변경일부터 이자가 늘 수 있습니다.', s: '새로 드는 예금·적금 금리가 오르는 경우가 많습니다.', b: '손님 지갑이 얇아지고 운영자금 대출 이자가 늘 수 있습니다.', t: '운전자금 이자 부담이 커질 수 있고, 금리 차이로 환율도 움직일 수 있습니다.' }],
      rd: ['기준금리 인하', '돈을 빌리는 값이 내려가고, 예금 이자도 낮아지는 경우가 많습니다.',
        { w: '대출이 없다면 직접 영향은 작고, 예금 이자가 줄어드는 쪽을 먼저 느낄 수 있습니다.', l: '변동금리 대출은 다음 변경일부터 이자가 줄 수 있습니다. 갈아타기는 수수료까지 비교하세요.', s: '새로 드는 예금·적금 금리가 낮아지는 경우가 많습니다.', b: '운영자금 이자 부담이 줄 수 있지만, 손님 소비가 살아나는 데는 시간이 걸릴 수 있습니다.', t: '자금 조달 부담이 줄 수 있고, 금리 차이로 환율이 움직일 수 있습니다.' }],
      fu: ['원·달러 환율 상승(원화 약세)', '같은 달러를 사는 데 원화가 더 필요해져 수입품 값이 오르기 쉽습니다.',
        { w: '해외 직구·여행 비용과 수입 물건값이 오를 수 있습니다.', l: '원화 대출이라면 직접 영향은 작지만, 물가를 거쳐 금리 흐름에 영향을 줄 수 있습니다.', s: '달러 예금 같은 외화 자산은 원화로 바꾼 값이 커집니다.', b: '수입 원재료(원두·밀가루 등)를 쓰는 업종은 원가가 오를 수 있습니다.', t: '수출 대금은 원화로 바꿀 때 늘고, 수입 대금은 더 많이 들 수 있습니다.' }],
      fd: ['원·달러 환율 하락(원화 강세)', '원화 가치가 올라 수입품 값이 내려가기 쉽습니다.',
        { w: '해외 직구·여행 비용 부담이 줄 수 있습니다.', l: '원화 대출이라면 직접 영향은 작은 편입니다.', s: '외화 자산은 원화로 바꾼 값이 줄어듭니다.', b: '수입 원재료 원가 부담이 줄 수 있습니다.', t: '수출 대금을 원화로 바꿀 때 받는 돈이 줄 수 있습니다.' }],
      oil: ['국제 유가 상승', '기름값·운송비가 오르고, 시차를 두고 여러 물건값으로 번지는 경우가 많습니다.',
        { w: '자동차 기름값과 난방비 부담이 늘 수 있습니다.', l: '물가가 오르면 금리 인하가 늦어질 수 있습니다.', s: '물가가 오르면 예금 이자의 실제 가치가 줄어듭니다.', b: '배달·운송비와 난방비 같은 운영비가 늘 수 있습니다.', t: '물류비가 오를 수 있어 운임 조건을 다시 볼 때입니다.' }],
      cpi: ['물가 상승 확대', '같은 돈으로 살 수 있는 물건이 줄어듭니다.',
        { w: '월급이 같다면 실제로 쓸 수 있는 돈이 줄어드는 셈입니다.', l: '물가가 높게 이어지면 금리도 높은 상태로 오래 갈 수 있습니다.', s: '예금 이자율이 물가 상승률보다 낮으면 실제 가치가 줄어듭니다.', b: '재료비는 오르는데 판매가를 올리기 어려워 남는 돈이 줄 수 있습니다.', t: '원가와 판매가 조정 시점을 거래처와 미리 맞춰 두면 좋습니다.' }]
    };
    var P = { w: ['직장인·월급 생활', '이번 달 고정 지출 목록을 적어 보세요.'], l: ['대출이 있음', '대출 금리 종류(고정·변동)와 다음 변경일을 확인하세요.'], s: ['예금·적금 위주', '만기일과 새 상품 금리를 비교해 보세요.'], b: ['자영업(국내 손님)', '다음 달 매출·지출 계획을 보수적으로 잡아 보세요.'], t: ['수출·수입 거래 회사', '결제 통화·결제 시점·계약 조건을 다시 확인하세요.'] };
    var SK = 'gxIc3line', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var ip = 'min-height:42px;border:1px solid #93c5fd;border-radius:10px;padding:4px 8px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var o1 = '<option value="">뉴스 종류 고르기</option>', o2 = '<option value="">내 상황 고르기</option>', k;
    for (k in N) o1 += '<option value="' + k + '">' + N[k][0] + '</option>';
    for (k in P) o2 += '<option value="' + k + '">' + P[k][0] + '</option>';
    var d = document.createElement('section'); d.id = 'gx-ic-3line'; d.setAttribute('aria-labelledby', 'gx-ic-3line-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ic-3line-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">이 뉴스, 나에게는? — 3줄 번역기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">오늘 본 뉴스 종류와 내 상황을 고르면 일반적으로 나타나는 영향을 3줄로 풀어 드립니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;font-size:14px"><label>뉴스 종류<br><select data-k="n" style="' + ip + '">' + o1 + '</select></label><label>내 상황<br><select data-k="p" style="' + ip + '">' + o2 + '</select></label></div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">일반적인 경향을 정리한 교육용 안내이며 실제 영향은 상황마다 다릅니다. 투자 권유 아님.</p></div>';
    var r = d.querySelector('[data-r]');
    function draw() {
      var n = N[S.n], p = P[S.p];
      if (!n || !p) { r.innerHTML = '<p style="font-size:14px;margin:0;color:#475569">두 가지를 모두 고르면 3줄 해설이 나타납니다.</p>'; return; }
      var L = [['전체 흐름', n[1]], ['내 상황(' + p[0] + ')', n[2][S.p]], ['지금 점검할 것', p[1]]];
      r.innerHTML = '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:6px">' + L.map(function (x, i) { return '<li style="background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 12px;font-size:15px;word-break:keep-all"><b style="color:#1e3a8a">' + (i + 1) + '. ' + x[0] + '</b> — ' + x[1] + '</li>'; }).join('') + '</ol>';
    }
    [].forEach.call(d.querySelectorAll('select[data-k]'), function (s) {
      var kk = s.getAttribute('data-k'); if (S[kk]) s.value = S[kk];
      s.addEventListener('change', function () { S[kk] = this.value; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} draw(); });
    });
    draw();
    if (at.id === 'gx-numchk') at.parentNode.insertBefore(d, at.nextSibling); else at.parentNode.insertBefore(d, at);
