    // 인텔코어 독자 시스템 2 '용어 30초 설명' (2026-12-19) — 약점 '처음 온 사람에게 어려운 용어'를 줄이는 용어 단추 사전
    if (K !== 'intelcore.kr' || document.getElementById('gx-terms')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var T = [
      ['기준금리', '중앙은행(한국은행)이 정하는 기본 금리입니다. 오르면 대출 이자 부담이 커지고, 내리면 돈을 빌리기 쉬워지는 쪽으로 움직이는 경우가 많습니다.'],
      ['인플레이션', '물가가 전반적으로 계속 오르는 현상입니다. 같은 돈으로 살 수 있는 물건이 줄어든다는 뜻이기도 합니다.'],
      ['환율', '우리 돈과 다른 나라 돈을 바꾸는 비율입니다. 원·달러 환율이 오르면(원화 약세) 수입품 값은 비싸지고 수출 기업은 유리해지는 경우가 많습니다.'],
      ['GDP', '한 나라 안에서 일정 기간 새로 만들어진 상품·서비스의 가치를 모두 더한 값입니다. 경제 규모와 성장 속도를 볼 때 씁니다.'],
      ['경상수지', '나라 밖과 물건·서비스·소득을 주고받은 결과를 더한 장부입니다. 흑자면 벌어들인 돈이 더 많았다는 뜻입니다.'],
      ['채권 금리', '나라나 기업이 돈을 빌리며 내는 이자율입니다. 채권 값과 반대로 움직여서, 채권 값이 떨어지면 금리가 오릅니다.'],
      ['유동성', '시장에 돈이 얼마나 넉넉히 돌고 있는지, 또는 자산을 얼마나 쉽게 현금으로 바꿀 수 있는지를 말합니다.'],
      ['PER', '주가를 주당순이익으로 나눈 값입니다. 회사가 버는 돈에 비해 주가가 몇 배에 거래되는지 볼 때 씁니다. 업종마다 보통 수준이 다릅니다.'],
      ['경기 침체', '생산·소비·고용이 한동안 함께 줄어드는 시기입니다. 판단 기준은 나라와 기관마다 조금씩 다릅니다.'],
      ['양적 긴축', '중앙은행이 그동안 사들였던 채권을 줄여 시장의 돈을 거둬들이는 정책입니다. 반대말은 양적 완화입니다.'],
      ['공급망', '원료 → 부품 → 완제품 → 판매로 이어지는 생산과 유통의 사슬입니다. 한 곳이 막히면 값과 납기에 영향을 줍니다.'],
      ['펀더멘털', '기업이나 나라 경제의 기초 체력(매출·이익·부채·성장성 등)을 말합니다.']
    ];
    var SK = 'gx_terms_seen';
    function seen() { try { return JSON.parse(localStorage.getItem(SK) || '[]'); } catch (e) { return []; } }
    function mark(i) { try { var s = seen(); if (s.indexOf(i) < 0) { s.push(i); localStorage.setItem(SK, JSON.stringify(s)); } } catch (e) {} }
    var d = document.createElement('section'); d.id = 'gx-terms'; d.setAttribute('aria-labelledby', 'gx-terms-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-terms-h" style="font-size:18px;margin:0 0 4px;color:#075985">경제 용어 30초 설명</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">분석을 읽다 막히는 용어를 누르면 쉬운 말 설명이 열립니다. 찾는 용어를 입력해 걸러 볼 수도 있습니다.</p>' +
      '<input type="search" data-q placeholder="용어 찾기 (예: 금리)" aria-label="용어 찾기" style="width:100%;max-width:360px;box-sizing:border-box;min-height:40px;border:1px solid #7dd3fc;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px;margin-bottom:8px">' +
      '<div data-b style="display:flex;flex-wrap:wrap;gap:6px">' + T.map(function (t, i) { return '<button type="button" data-i="' + i + '" aria-expanded="false" style="min-height:40px;border:1px solid #7dd3fc;background:#fff;color:#075985;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">' + t[0] + '</button>'; }).join('') + '</div>' +
      '<div data-r role="status" aria-live="polite" style="margin-top:10px"></div>' +
      '<p data-c style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    at.parentNode.insertBefore(d, at);
    var r = d.querySelector('[data-r]'), c = d.querySelector('[data-c]');
    function cnt() { c.textContent = '이 기기에서 읽은 용어 ' + seen().length + ' / ' + T.length + ' (이 브라우저에만 저장됩니다)'; }
    cnt();
    d.querySelector('[data-b]').addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button[data-i]'); if (!b) return;
      var i = +b.getAttribute('data-i');
      [].forEach.call(d.querySelectorAll('button[data-i]'), function (x) { x.setAttribute('aria-expanded', x === b ? 'true' : 'false'); x.style.background = x === b ? '#e0f2fe' : '#fff'; });
      r.innerHTML = '<div style="padding:10px 12px;background:#fff;border:1px solid #bae6fd;border-radius:10px;font-size:15px"><b style="color:#075985">' + T[i][0] + '</b> — ' + T[i][1] + '</div>';
      mark(i); cnt();
    });
    d.querySelector('[data-q]').addEventListener('input', function () {
      var q = this.value.replace(/\s+/g, '').toLowerCase();
      [].forEach.call(d.querySelectorAll('button[data-i]'), function (x) { var t = T[+x.getAttribute('data-i')]; x.style.display = !q || (t[0] + t[1]).replace(/\s+/g, '').toLowerCase().indexOf(q) >= 0 ? '' : 'none'; });
    });
