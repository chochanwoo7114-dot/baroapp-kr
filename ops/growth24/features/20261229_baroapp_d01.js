    // 바로앱 독자 1 '오늘의 할 일에 맞는 앱 3개 자동 추천' + 독자 2 '앱끼리 이어 쓰는 앱 레시피' (2026-12-29)
    // 약점 '앱 수가 많아 고르기 어려움' → 상황 하나를 고르면 실제 있는 앱 3개를 쓰는 순서대로 묶어 보여 줍니다.
    // 고른 상황만 이 기기(localStorage)에 기억합니다. 이용 횟수·순위를 지어내지 않습니다.
    if (K !== 'baroapp.kr' || document.getElementById('gx-ba-recipe')) return;
    var at = document.getElementById('today') || document.getElementById('floors') || document.getElementById('faq'); if (!at) return;
    var R = [
      ['이사·전월세 구할 때', [['jeonsesafe', '깡통전세 위험 점검기', '보증금이 안전한지 먼저 확인'], ['jeonsevs', '전세 vs 월세 비용 비교', '어느 쪽이 덜 드는지 비교'], ['brokerfee', '부동산 중개수수료 계산기', '계약 전 수수료 미리 계산']]],
      ['대출을 알아볼 때', [['dsr', 'DSR 계산기', '얼마까지 빌릴 수 있는지 감 잡기'], ['ratecompare', '고정금리 vs 변동금리 비교', '금리 방식 고르기'], ['loan', '대출 이자 계산기', '매달 갚을 돈 확인']]],
      ['가게·1인 사업을 시작할 때', [['startcost', '가게 창업 비용 계산기', '처음 드는 돈 정리'], ['bep', '손익분기점 계산기', '한 달에 얼마 팔아야 남는지'], ['fundcheck', '정책자금 1분 자격 진단', '받을 수 있는 자금 확인']]],
      ['월급·연봉이 바뀔 때', [['netpay', '연봉 실수령액 계산기', '손에 쥐는 돈 확인'], ['splitbank', '월급 통장 쪼개기', '쓸 돈·모을 돈 나누기'], ['savegoal', '목표 금액 월 저축액 계산기', '목표까지 매달 얼마씩']]],
      ['아이 용돈 교육을 시작할 때', [['allowance', '용돈 목표 저금통', '갖고 싶은 것 목표 정하기'], ['kidsledger', '어린이 용돈기입장', '들어온 돈·나간 돈 적기'], ['kidsquiz', '어린이 경제 퀴즈', '가족이 함께 풀어 보기']]],
      ['블로그·쇼츠를 올릴 때', [['shorts', '쇼츠 제목 10개 만들기', '제목 후보 뽑기'], ['charcount', '글자 수 세기', '길이 맞추기'], ['hashtag', '해시태그 만들기', '태그 붙이고 올리기']]],
      ['연말정산·세금 챙길 때', [['cardded', '신용카드 소득공제 계산기', '카드 공제 확인'], ['pensionded', '연금저축·IRP 세액공제 계산기', '연금 공제 확인'], ['medtax', '의료비 세액공제 계산기', '의료비 공제 확인']]],
      ['직원·알바를 처음 둘 때', [['hirecost', '직원 1명 인건비 계산기', '실제 드는 인건비'], ['contract', '근로계약서 초안 만들기', '계약서 초안'], ['shift', '알바 근무표 만들기', '근무표 짜기']]]
    ];
    var KEY = 'gx-ba-recipe-v1', sel = -1;
    try { sel = parseInt(localStorage.getItem(KEY) || '-1', 10); if (!(sel >= 0 && sel < R.length)) sel = -1; } catch (x) { sel = -1; }
    var d = document.createElement('section'); d.id = 'gx-ba-recipe'; d.setAttribute('aria-labelledby', 'gx-ba-recipe-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-ba-recipe-h" style="font-size:18px;margin:0 0 4px;color:#115e59">앱 레시피 — 지금 상황을 고르면 앱 3개를 순서대로</h2>' +
        '<p style="font-size:14px;color:#334155;margin:0 0 10px">앱이 많아 무엇부터 쓸지 막막할 때, 상황 하나만 누르세요. 1번부터 차례로 쓰면 됩니다.</p>' +
        '<div role="group" aria-label="상황 고르기" style="display:flex;flex-wrap:wrap;gap:8px">';
      for (var i = 0; i < R.length; i++) h += '<button type="button" data-gx-r="' + i + '" aria-pressed="' + (i === sel) + '" style="min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid ' + (i === sel ? '#0f766e;background:#0f766e;color:#fff' : '#5eead4;background:#fff;color:#115e59') + '">' + R[i][0] + '</button>';
      h += '</div>';
      if (sel >= 0) {
        h += '<ol style="list-style:none;margin:12px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px">';
        R[sel][1].forEach(function (a, j) {
          h += '<li style="background:#fff;border:1px solid #ccfbf1;border-radius:12px;padding:10px 12px"><span style="display:inline-block;min-width:24px;height:24px;border-radius:50%;background:#0f766e;color:#fff;text-align:center;font-weight:800;font-size:13px;line-height:24px;margin-right:6px">' + (j + 1) + '</span>' +
            '<a href="/apps/' + a[0] + '/" style="color:#115e59;font-weight:800;text-decoration:underline;font-size:15px">' + a[1] + '</a><span style="display:block;font-size:13px;color:#475569;margin-top:2px">' + a[2] + '</span></li>';
        });
        h += '</ol><p style="font-size:12.5px;color:#64748b;margin:8px 0 0">계산 결과는 참고용입니다. 세금·대출·계약은 최종 결정 전에 전문가나 해당 기관에 확인하세요.</p>';
      }
      h += '<p style="font-size:12.5px;color:#64748b;margin:6px 0 0">고른 상황은 이 기기(브라우저)에만 기억하고 어디에도 보내지 않습니다.</p></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-gx-r]'); if (!b) return;
      var i = +b.getAttribute('data-gx-r'); sel = (sel === i) ? -1 : i;
      try { localStorage.setItem(KEY, String(sel)); } catch (x) {}
      draw(); var f = d.querySelector('[data-gx-r="' + i + '"]'); if (f) f.focus();
    });
    at.parentNode.insertBefore(d, at);
