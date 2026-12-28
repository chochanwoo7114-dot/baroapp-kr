    // 키즈머니 독자 1 '아이 나이만 넣으면 이번 주 미션 1개' + 강점 6 '가족이 함께 푸는 주간 미션' + 강점 7 '미션 완료 배지·스티커' (2026-12-29)
    // 나이대를 고르면 이번 주(월요일 기준) 가족 미션 1개. 해냈어요를 누르면 스티커 1장이 이 기기(localStorage)에만 모입니다. 서버·개인정보 없음.
    if (K !== 'kidsmoneyai.com' || document.getElementById('gx-kids-mission')) return;
    var at = document.getElementById('gx-kids-age') || document.getElementById('age') || document.getElementById('journey'); if (!at) return;
    var B = [
      ['4~6세', [['동전 분류 놀이', '집에 있는 동전을 종류별로 나누고, 어떤 동전이 가장 큰 돈인지 함께 맞혀 보세요.'], ['가게 놀이', '장난감에 가격표를 붙이고 손님·주인 역할을 바꿔 가며 사고팔아 보세요.'], ['갖고 싶은 것 그림', '갖고 싶은 것을 그리고, 얼마일지 부모님과 함께 찾아보세요.'], ['저금통 이름 짓기', '저금통에 이름을 붙이고, 이번 주에 동전 1개 이상 넣어 보세요.'], ['필요해 vs 갖고 싶어', '장 볼 때 물건 3개를 골라 꼭 필요한 것인지, 갖고 싶은 것인지 말해 보세요.'], ['기다리기 연습', '간식을 바로 먹지 않고 정한 시간까지 기다렸다 먹어 보세요.']]],
      ['7~9세', [['가격 비교 탐정', '같은 과자를 두 곳 이상에서 보고 값이 어떻게 다른지 적어 보세요.'], ['일주일 용돈 계획', '이번 주 용돈을 쓰기·모으기·나누기 세 칸으로 나눠 적어 보세요.'], ['영수증 읽기', '장 본 영수증에서 가장 비싼 것과 가장 싼 것을 찾아보세요.'], ['목표 스티커판', '갖고 싶은 물건 값을 정하고, 모을 때마다 칸을 색칠해 보세요.'], ['나눔 한 가지', '이번 주 모은 돈이나 물건 중 작은 것 하나를 나눌 곳을 가족과 정해 보세요.'], ['광고 찾기', 'TV·영상에서 광고를 하나 찾아 무엇을 사라고 하는지 이야기해 보세요.']]],
      ['10~12세', [['장보기 예산 맡기', '정한 금액 안에서 저녁 재료를 직접 골라 보세요. 남은 돈도 세어 보세요.'], ['용돈 기입장 일주일', '들어온 돈·나간 돈을 7일 동안 적고, 주말에 가족과 함께 살펴보세요.'], ['이자 알아보기', '은행 적금 안내문을 함께 보고 이자가 언제, 얼마나 붙는지 이야기해 보세요.'], ['구독료 찾기', '우리 집이 매달 내는 구독 서비스를 함께 찾아 적어 보세요.'], ['할인 계산', '마트 할인 표시(예: 20%)를 보고 실제로 얼마를 아끼는지 계산해 보세요.'], ['중고로 팔기 계획', '안 쓰는 물건 하나를 골라 얼마에 팔면 좋을지 가족과 정해 보세요.']]],
      ['13~18세', [['한 달 예산표', '교통비·간식비·저축을 넣어 한 달 예산표를 만들고 1주일 지켜 보세요.'], ['카드와 현금 차이', '체크카드와 현금으로 쓸 때 차이(기록·충동구매)를 가족과 이야기해 보세요.'], ['아르바이트 시급 계산', '최저임금 안내를 찾아보고 한 달 몇 시간 일하면 얼마인지 계산해 보세요.'], ['뉴스 속 경제 낱말', '경제 뉴스 한 개에서 모르는 낱말 3개를 찾아 뜻을 정리해 보세요.'], ['목표 저축 기간', '사고 싶은 것 값을 정하고 매주 얼마씩 모으면 몇 주가 걸리는지 계산해 보세요.'], ['사기 문자 구별', '"돈을 쉽게 번다"는 문자·광고의 공통점을 가족과 함께 찾아보세요.']]]
    ];
    var ST = ['🌱', '🐷', '⭐', '🍎', '🚲', '🎈', '🐳', '🌈', '🏆', '🧸', '🍀', '🎵'];
    function monday(t) { var x = new Date(t); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
    var mon = monday(Date.now()), wk = Math.floor(mon.getTime() / 6048e5), wkey = mon.getFullYear() + '-' + (mon.getMonth() + 1) + '-' + mon.getDate();
    var KEY = 'gx-kids-mission-v1', S = { age: -1, done: {} };
    try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); if (o && typeof o === 'object') { S.age = typeof o.age === 'number' ? o.age : -1; S.done = o.done && typeof o.done === 'object' ? o.done : {}; } } catch (x) {}
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = 'gx-kids-mission'; d.setAttribute('aria-labelledby', 'gx-kids-mission-h');
    d.style.cssText = 'max-width:1060px;margin:14px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var BTN = 'min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;';
    function draw() {
      var h = '<div style="border:1px solid #fbcfe8;background:#fdf2f8;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-kids-mission-h" style="font-size:18px;margin:0 0 4px;color:#9d174d">이번 주 가족 돈 미션</h2>' +
        '<p style="font-size:14px;color:#334155;margin:0 0 10px">아이 나이대를 누르면 이번 주(월요일 시작) 미션 1개가 나옵니다. 가족이 함께 해내면 스티커를 받아요.</p>' +
        '<div role="group" aria-label="나이대 고르기" style="display:flex;flex-wrap:wrap;gap:8px">';
      B.forEach(function (b, i) { h += '<button type="button" data-ag="' + i + '" aria-pressed="' + (i === S.age) + '" style="' + BTN + 'border:1px solid ' + (i === S.age ? '#be185d;background:#be185d;color:#fff' : '#f9a8d4;background:#fff;color:#9d174d') + '">' + b[0] + '</button>'; });
      h += '</div>';
      if (S.age >= 0) {
        var L = B[S.age][1], m = L[wk % L.length], dk = wkey + '#' + S.age, ok = !!S.done[dk];
        h += '<div style="margin-top:12px;background:#fff;border:1px solid #fce7f3;border-radius:12px;padding:12px 14px"><b style="display:block;font-size:16px;color:#831843">🎯 ' + m[0] + '</b><span style="font-size:14.5px">' + m[1] + '</span>' +
          '<div style="margin-top:10px">' + (ok ? '<span role="status" style="font-weight:800;color:#15803d">해냈어요! 이번 주 스티커를 받았어요.</span> <button type="button" data-undo style="border:0;background:none;color:#64748b;text-decoration:underline;font:inherit;font-size:13px;cursor:pointer;min-height:32px">되돌리기</button>'
            : '<button type="button" data-ok style="' + BTN + 'border:0;background:#be185d;color:#fff">우리 가족 해냈어요</button>') + '</div></div>';
      }
      var keys = Object.keys(S.done).filter(function (k) { return S.done[k]; });
      h += '<div style="margin-top:12px;font-size:14px"><b>스티커 모음</b> ' + (keys.length ? '<span aria-label="모은 스티커 ' + keys.length + '장" style="font-size:22px;letter-spacing:2px">' + keys.map(function (k, i) { return ST[i % ST.length]; }).join('') + '</span> <span style="color:#64748b">(' + keys.length + '장)</span>' : '<span style="color:#64748b">아직 없어요. 첫 미션을 해내면 여기에 붙어요.</span>') + '</div>' +
        '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">미션과 스티커는 이 기기(브라우저)에만 저장되고 어디에도 보내지 않습니다. 실제 돈 거래나 투자를 권하지 않는 교육용 놀이입니다.</p></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('click', function (e) {
      var t = e.target; if (!t.closest) return;
      var a = t.closest('[data-ag]'); if (a) { S.age = +a.getAttribute('data-ag'); save(); draw(); var f = d.querySelector('[data-ag="' + S.age + '"]'); if (f) f.focus(); return; }
      if (t.closest('[data-ok]')) { S.done[wkey + '#' + S.age] = 1; save(); draw(); return; }
      if (t.closest('[data-undo]')) { delete S.done[wkey + '#' + S.age]; save(); draw(); }
    });
    if (at.id === 'gx-kids-age') at.parentNode.insertBefore(d, at.nextSibling); else at.parentNode.insertBefore(d, at);
