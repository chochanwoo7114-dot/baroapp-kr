    // 핀게임 독자 9 '게임 속 용어 사전' (2026-12-29)
    // 게임에 나오는 경제 낱말을 검색해 쉬운 말 풀이와 예시를 봅니다. 외부 요청·저장 없음. 투자 관련 낱말은 '투자 권유 아님'.
    if (K !== 'fingame.kr' || document.getElementById('gx-fg-dict')) return;
    var at = document.getElementById('gx-fg-duel') || document.getElementById('play') || document.getElementById('why'); if (!at) return;
    var W = [
      ['금리', '돈을 빌리거나 맡길 때 붙는 이자의 비율', '금리가 오르면 대출 이자도 늘어나요.'],
      ['단리', '처음 넣은 돈(원금)에만 이자가 붙는 방식', '10,000원에 해마다 10% 단리면 매년 1,000원씩 붙어요.'],
      ['복리', '이자에도 다시 이자가 붙는 방식', '기간이 길수록 단리와 차이가 커져요.'],
      ['원금', '처음 맡기거나 빌린 돈 그 자체', '이자는 원금을 기준으로 계산해요.'],
      ['인플레이션', '물건값이 전반적으로 계속 오르는 현상', '같은 1만 원으로 살 수 있는 것이 줄어들어요.'],
      ['디플레이션', '물건값이 전반적으로 계속 내리는 현상', '값이 더 내릴까 봐 소비를 미루기도 해요.'],
      ['환율', '우리 돈과 다른 나라 돈을 바꾸는 비율', '환율이 오르면 해외여행 경비가 더 들어요.'],
      ['예금', '은행에 돈을 한 번에 맡기고 이자를 받는 상품', '만기까지 두면 약속한 이자를 받아요.'],
      ['적금', '매달 정해진 돈을 나눠 넣는 저축 상품', '용돈의 일부를 매달 모을 때 알맞아요.'],
      ['주식', '회사의 일부를 가진다는 증표(투자 권유 아님)', '회사가 잘되면 값이 오를 수도, 내릴 수도 있어요.'],
      ['채권', '나라나 회사가 돈을 빌리며 써 주는 약속 증서(투자 권유 아님)', '정해진 날에 이자와 원금을 돌려받기로 약속해요.'],
      ['배당', '회사가 번 돈의 일부를 주주에게 나눠 주는 것(투자 권유 아님)', '모든 회사가 배당을 주는 것은 아니에요.'],
      ['분산', '한곳에 몰지 않고 여러 곳에 나눠 두는 것', '달걀을 한 바구니에 담지 않는 것과 같아요.'],
      ['예산', '쓸 돈을 미리 나눠 정해 둔 계획', '이번 주 간식 예산은 3,000원!'],
      ['흑자·적자', '번 돈이 더 많으면 흑자, 쓴 돈이 더 많으면 적자', '가계부로 이번 달이 흑자인지 확인해요.'],
      ['신용', '약속한 돈을 제때 갚을 것이라는 믿음', '제때 갚는 기록이 쌓이면 신용이 좋아져요.'],
      ['할부', '물건값을 여러 달에 나눠 내는 것', '무이자가 아니면 수수료가 붙어요.'],
      ['세금', '나라 살림에 쓰도록 국민이 내는 돈', '물건값에는 부가가치세가 들어 있어요.'],
      ['기회비용', '하나를 고르면서 포기한 다른 것의 가치', '게임 대신 공부를 고르면 게임 시간이 기회비용이에요.'],
      ['수요·공급', '사려는 마음(수요)과 팔려는 양(공급)', '사려는 사람이 많고 물건이 적으면 값이 올라요.'],
      ['비상금', '갑작스러운 일에 대비해 따로 둔 돈', '쓰는 돈과 나눠 두면 지키기 쉬워요.'],
      ['물가', '여러 물건과 서비스의 평균적인 값 수준', '물가가 오르면 생활비가 더 들어요.']
    ];
    var d = document.createElement('section'); d.id = 'gx-fg-dict'; d.setAttribute('aria-labelledby', 'gx-fg-dict-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-fg-dict-h" style="font-size:18px;margin:0 0 4px;color:#92400e">게임 속 용어 사전</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">게임하다 모르는 낱말이 나오면 찾아보세요. 쉬운 풀이와 예시가 나옵니다.</p>' +
      '<label for="gx-fg-dict-q" style="font-size:14px;font-weight:700">낱말 찾기</label> ' +
      '<input id="gx-fg-dict-q" type="search" placeholder="예: 복리, 환율" autocomplete="off" style="min-height:44px;width:min(320px,100%);box-sizing:border-box;border:1px solid #fbbf24;border-radius:10px;padding:0 12px;font:inherit;font-size:15px">' +
      '<div data-c role="status" aria-live="polite" style="font-size:13px;color:#64748b;margin:6px 0"></div><dl data-l style="margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px"></dl></div>';
    var inp = d.querySelector('input'), L = d.querySelector('[data-l]'), C = d.querySelector('[data-c]');
    function draw() {
      var q = (inp.value || '').trim(), n = 0, h = '';
      W.forEach(function (w) {
        if (q && (w[0] + w[1] + w[2]).indexOf(q) < 0) return;
        if (!q && n >= 6) { n++; return; }
        n++;
        h += '<div style="background:#fff;border:1px solid #fef3c7;border-radius:12px;padding:10px 12px"><dt style="font-weight:800;color:#92400e;font-size:15.5px">' + w[0] + '</dt><dd style="margin:2px 0 0;font-size:14px">' + w[1] + '<span style="display:block;color:#64748b;font-size:13px;margin-top:2px">예) ' + w[2] + '</span></dd></div>';
      });
      L.innerHTML = h;
      C.textContent = q ? (n ? '맞는 낱말 ' + n + '개' : '아직 사전에 없는 낱말입니다. 다른 말로 찾아보세요.') : '전체 ' + W.length + '개 중 6개를 보여 줍니다. 낱말을 입력해 찾아보세요.';
    }
    inp.addEventListener('input', draw); draw();
    at.parentNode.insertBefore(d, at.nextSibling);
