    // 키즈머니 다음 단계 '저녁 식탁 퀴즈' (2026-12-20) — 부모가 읽어 주는 하루 한 문제(요일마다 바뀜)
    if (K !== 'kidsmoneyai.com' || document.getElementById('gw-kids-quiz')) return;
    var g = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!g) return;
    var Q = [
      ['같은 과자가 한 곳은 1,000원, 다른 곳은 800원이에요. 어디서 사면 얼마가 남을까요?', '800원에 사면 200원이 남아요. 사기 전에 값을 비교하는 습관이 첫 번째 돈 공부예요.'],
      ['용돈을 받자마자 다 쓰면 어떤 일이 생길까요?', '정말 갖고 싶은 것이 생겼을 때 살 돈이 없어요. 일부를 먼저 떼어 두는 것이 저축이에요.'],
      ['갖고 싶은 것과 꼭 필요한 것은 어떻게 다를까요?', '꼭 필요한 것은 없으면 생활이 불편한 것(예: 학용품), 갖고 싶은 것은 없어도 생활할 수 있는 것이에요.'],
      ['은행에 돈을 맡기면 왜 이자를 줄까요?', '은행은 맡긴 돈을 다른 사람에게 빌려주고 이자를 받아요. 그중 일부를 맡긴 사람에게 나눠 주는 거예요.'],
      ['친구에게 돈을 빌렸다면 무엇을 꼭 해야 할까요?', '언제까지 갚을지 약속하고, 약속한 날에 갚아요. 약속을 지키는 것이 신용이에요.'],
      ['광고에서 \'지금만 할인\'이라고 하면 바로 사야 할까요?', '정말 필요한지 하루 생각해 봐요. 필요하지 않다면 할인이어도 돈을 쓰는 거예요.'],
      ['일주일 용돈으로 장난감을 사려면 몇 주를 모아야 할지 어떻게 알 수 있을까요?', '장난감 값을 한 주에 모을 수 있는 돈으로 나눠 보면 돼요. 목표와 기간을 정하면 모으기가 쉬워요.']
    ];
    var q = Q[new Date().getDay()];
    var d = document.createElement('section'); d.id = 'gw-kids-quiz'; d.setAttribute('aria-labelledby', 'gw-kids-quiz-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gw-kids-quiz-h" style="font-size:18px;margin:0 0 4px;color:#92400e">오늘의 저녁 식탁 퀴즈</h2>' +
      '<p style="font-size:14px;color:#78350f;margin:0 0 10px">부모님이 읽어 주세요. 요일마다 문제가 바뀝니다.</p>' +
      '<p style="font-size:16px;font-weight:700;margin:0 0 10px">Q. ' + q[0] + '</p>' +
      '<details><summary style="cursor:pointer;min-height:40px;display:inline-flex;align-items:center;font-weight:700;color:#92400e">답과 이야깃거리 보기</summary><p style="font-size:15px;margin:8px 0 0">' + q[1] + '</p></details></div>';
    g.parentNode.insertBefore(d, g);
