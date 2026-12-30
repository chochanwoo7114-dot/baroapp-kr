    // GIP-AITX × 리벨리온 #6 '업종별 AI 설정 묶음' → 비즈오토 독자 7 '업종별 자동화 묶음'으로 퍼뜨림 (2026-12-31)
    // 업종을 고르면 먼저 맡길 일 3가지·준비할 자료·주의할 점을 한 묶음으로 보여 줍니다. 효과·시간 수치는 넣지 않습니다.
    // 고른 업종은 이 기기(localStorage)에만 저장합니다.
    var CFG = {
      'gipax.kr': { id: 'gx-ax-bundle', key: 'gx-ax-bundle-v1', c: '#1d4ed8', bg: '#eff6ff', bd: '#bfdbfe', t: '🧩 업종별 AI 설정 묶음 — 우리 업종은 어디서부터?', w: 'AI' },
      'bizauto.co.kr': { id: 'gx-ba-bundle', key: 'gx-ba-bundle-v1', c: '#c2410c', bg: '#fff7ed', bd: '#fed7aa', t: '🧩 업종별 자동화 묶음 — 우리 업종은 어디서부터?', w: '자동화' }
    };
    var C = CFG[K]; if (!C || document.getElementById(C.id)) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [업종, [먼저 맡길 일 3], 준비할 자료, 주의할 점]
    var B = [
      ['음식점·카페', ['예약·영업시간 문의 자동 답장', '메뉴 소개·행사 공지 글 초안', '식재료 발주 목록 정리'], '메뉴판, 자주 받는 질문, 거래처 발주 목록', '알레르기·원산지 안내는 사람이 확인한 문장만 내보내기'],
      ['소매·온라인 판매', ['상품 설명·상세 페이지 글 초안', '배송·교환 문의 답장 견본', '주문·재고 표 한 장으로 합치기'], '상품 목록, 배송·교환 규정, 주문 내역 파일', '가격·할인·환불 조건은 사람이 최종 확인'],
      ['제조·공장', ['작업 일지·불량 기록 표 정리', '거래처 납기·견적 메일 초안', '작업 매뉴얼 쉬운 문장으로 다듬기'], '작업 일지, 견적서 양식, 기존 매뉴얼', '설계 도면·원가 같은 비밀 자료는 AI 도구에 넣지 않기'],
      ['미용·학원 등 예약 서비스', ['예약 확인·변경 안내 문자 견본', '수업·시술 후 안내문 초안', '단골 손님 안내 일정 정리'], '예약 규칙, 가격표, 안내문', '손님 이름·연락처는 지우고 AI에 넣기'],
      ['사무·전문직(세무·디자인 등)', ['회의 메모 → 할 일 목록 정리', '자료 요청 메일 견본', '서류 목록 점검표 만들기'], '자주 쓰는 메일, 서류 목록, 업무 순서', '법·세금 판단은 AI 답을 그대로 쓰지 않고 원문 확인'],
      ['건설·인테리어', ['현장 사진 설명·공정 보고 초안', '견적 문의 첫 답장 견본', '자재 목록·일정 표 정리'], '공정표 양식, 자재 목록, 견적 문의 예', '안전·하자 관련 약속은 사람이 직접 작성']
    ];
    var sel = -1; try { sel = parseInt(localStorage.getItem(C.key) || '-1', 10); if (!(sel >= 0 && sel < B.length)) sel = -1; } catch (x) { sel = -1; }
    var d = document.createElement('section'); d.id = C.id; d.setAttribute('aria-labelledby', C.id + '-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var h = '<div style="border:1px solid ' + C.bd + ';background:' + C.bg + ';border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="' + C.id + '-h" style="font-size:18px;margin:0 0 4px;color:' + C.c + '">' + C.t + '</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 10px">업종을 고르면 ' + C.w + '로 먼저 맡기기 좋은 일 3가지와 준비할 자료, 주의할 점을 한 묶음으로 보여 드립니다.</p>' +
        '<div role="group" aria-label="업종 고르기" style="display:flex;flex-wrap:wrap;gap:8px">';
      B.forEach(function (b, i) { var on = i === sel; h += '<button type="button" data-b="' + i + '" aria-pressed="' + on + '" style="min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid ' + C.c + ';background:' + (on ? C.c + ';color:#fff' : '#fff;color:' + C.c) + '">' + b[0] + '</button>'; });
      h += '</div><div aria-live="polite">';
      if (sel >= 0) { var b = B[sel]; h += '<div style="background:#fff;border:1px solid ' + C.bd + ';border-radius:12px;padding:10px 12px;margin-top:10px"><b style="color:' + C.c + '">' + b[0] + ' — 먼저 맡길 일</b><ol style="margin:6px 0 6px;padding-left:20px;font-size:14px">' + b[1].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>' +
        '<div style="font-size:14px"><b>준비할 자료:</b> ' + b[2] + '</div><div style="font-size:14px;color:#b91c1c"><b>주의:</b> ' + b[3] + '</div>' +
        '<p style="margin:6px 0 0;font-size:14px;font-weight:700;color:' + C.c + '">이번 주에는 1번 「' + b[1][0] + '」 하나만 시작해 보세요.</p></div>'; }
      h += '</div><p style="font-size:12.5px;color:#64748b;margin:10px 0 0">일반 안내입니다. 회사마다 맞는 순서가 다를 수 있습니다. 고른 업종은 이 기기에만 저장됩니다.</p></div>';
      d.innerHTML = h;
      Array.prototype.forEach.call(d.querySelectorAll('[data-b]'), function (x) { x.addEventListener('click', function () { var i = +x.getAttribute('data-b'); sel = sel === i ? -1 : i; try { localStorage.setItem(C.key, String(sel)); } catch (e) {} draw(); var n = d.querySelector('[data-b="' + i + '"]'); if (n) n.focus(); }); });
    }
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
