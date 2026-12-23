    // 콘텐츠팩토리 × 오늘의집 #6 '검색이 쉬운 정리 → 업종·주제별 분류' (2026-12-24)
    // 업종을 고르면 그 업종에서 많이 쓰는 콘텐츠 주제 갈래 5개를 보여 주고 복사할 수 있습니다. 숫자·성과 약속 없음.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/content' || document.getElementById('gx-cf-cat')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var C = [['음식점·카페', ['대표 메뉴가 만들어지는 과정', '재료를 고르는 기준', '처음 온 손님이 많이 묻는 것', '계절 메뉴 소개', '가게 문 열기 전 하루']],
      ['병원·의원', ['진료 전에 준비하면 좋은 것', '자주 묻는 질문 한 가지씩 풀기', '진료 과정 단계 안내', '찾아오는 길·주차 안내', '의료진이 직접 말하는 생활 습관(광고 규정 확인 후)']],
      ['학원·교육', ['수업 한 장면 미리 보기', '학부모가 자주 묻는 질문', '공부 습관 팁', '교재·과정 고르는 법', '강사 소개와 수업 원칙']],
      ['쇼핑몰·브랜드', ['상품을 쓰는 실제 장면', '고르는 기준 비교', '보관·관리 방법', '만드는 사람 이야기', '배송·교환 안내 쉽게 풀기']],
      ['제조·기업 간 거래(B2B)', ['공장·공정 소개', '품질을 지키는 점검 순서', '도입 문의 전에 준비할 자료', '제품 사양 쉽게 읽는 법', '납품 과정 단계 안내']],
      ['전문직(세무·법무·노무)', ['이번 달 챙길 일정 정리', '자주 묻는 질문 한 가지씩', '서류 준비 순서', '용어 한 개 쉽게 풀기', '상담 전에 정리할 것']]];
    var d = document.createElement('section'); d.id = 'gx-cf-cat'; d.setAttribute('aria-labelledby', 'gx-cf-cat-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cf-cat-h" style="font-size:18px;margin:0 0 4px;color:#92400e">🗂️ 업종별 콘텐츠 주제 찾기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">우리 업종을 고르면 자주 쓰이는 주제 갈래 5개를 보여 드립니다. 마음에 드는 주제를 복사해 제작 상담 때 보여 주세요.</p><div style="display:flex;flex-wrap:wrap;gap:6px">';
    for (var i = 0; i < C.length; i++) h += '<button type="button" data-c="' + i + '" style="min-height:40px;border:1px solid #f59e0b;background:#fff;color:#92400e;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">' + C[i][0] + '</button>';
    h += '</div><div data-o aria-live="polite" style="margin-top:10px"></div></div>';
    d.innerHTML = h;
    var cur = -1;
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return;
      if (b.getAttribute('data-c') !== null) {
        cur = +b.getAttribute('data-c'); var bs = d.querySelectorAll('[data-c]');
        for (var j = 0; j < bs.length; j++) { var on = j === cur; bs[j].style.background = on ? '#92400e' : '#fff'; bs[j].style.color = on ? '#fff' : '#92400e'; bs[j].setAttribute('aria-pressed', on ? 'true' : 'false'); }
        var x = C[cur], o = '<b style="font-size:15px">' + x[0] + ' 주제 갈래</b><ol style="margin:6px 0 8px;padding-left:22px;font-size:14.5px">';
        for (var k = 0; k < x[1].length; k++) o += '<li>' + x[1][k] + '</li>';
        o += '</ol><button type="button" data-a="cp" style="min-height:40px;border:1px solid #92400e;background:#fff;color:#92400e;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">주제 목록 복사</button> <span data-m style="font-size:13px;color:#92400e"></span>';
        d.querySelector('[data-o]').innerHTML = o;
      } else if (b.getAttribute('data-a') === 'cp' && cur >= 0) {
        var t = C[cur][0] + ' 콘텐츠 주제\n' + C[cur][1].map(function (s, n) { return (n + 1) + '. ' + s; }).join('\n'), m = d.querySelector('[data-m]');
        try { navigator.clipboard.writeText(t).then(function () { m.textContent = '복사했어요.'; }, function () { m.textContent = '복사가 막혀 있어요. 목록을 직접 선택해 주세요.'; }); } catch (x2) { m.textContent = '복사가 막혀 있어요. 목록을 직접 선택해 주세요.'; }
      }
    });
    at.parentNode.insertBefore(d, at);
