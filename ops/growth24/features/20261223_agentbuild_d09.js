    // 에이전트빌드 독자 시스템 9 '견적 기준 공개' (2026-12-23) — 약점 '가격 이해가 어려움'을 '견적이 정해지는 기준 공개'로 전환
    // 금액은 적지 않습니다(가격 안내는 기존 페이지 그대로). 고른 내용은 이 기기에서 복사만 하고 어디에도 보내지 않습니다.
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gx-ab-quote')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var Q = [
      ['상담원이 맡을 일', ['자주 묻는 질문 답변', '예약·주문 접수', '상담 내용 정리·전달', '여러 가지를 함께']],
      ['답할 때 쓸 자료', ['자료 없음(새로 정리)', '안내문·FAQ 문서 있음', '홈페이지·상품 목록 있음']],
      ['손님을 만나는 곳(채널)', ['홈페이지 1곳', '메신저 1곳', '홈페이지+메신저 등 2곳 이상']],
      ['연결할 우리 회사 도구', ['없음', '예약·주문표 1개', '2개 이상(장부·예약·고객 목록 등)']],
      ['쓰는 말', ['한국어', '한국어+외국어 1개', '외국어 2개 이상']],
      ['만든 뒤 관리', ['직접 관리', '월 유지보수 함께 상의']]
    ];
    var d = document.createElement('section'); d.id = 'gx-ab-quote'; d.setAttribute('aria-labelledby', 'gx-ab-quote-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ab-quote-h" style="font-size:18px;margin:0 0 4px;color:#115e59">📐 견적은 이렇게 정해집니다 — 6가지 기준</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">AI 상담원 제작 견적은 아래 6가지에 따라 달라집니다. 우리 회사에 맞는 것을 고르면 <b>견적 문의 때 붙여 넣을 요약</b>이 만들어져, 같은 설명을 여러 번 하지 않아도 됩니다. 오른쪽(아래)으로 갈수록 준비·연결할 것이 많아집니다.</p>';
    for (var i = 0; i < Q.length; i++) {
      h += '<fieldset style="border:1px solid #99f6e4;background:#fff;border-radius:10px;padding:8px 10px;margin:0 0 6px"><legend style="font-weight:700;font-size:14.5px;padding:0 4px">' + (i + 1) + '. ' + Q[i][0] + '</legend><div style="display:flex;gap:6px;flex-wrap:wrap">';
      for (var j = 0; j < Q[i][1].length; j++) h += '<label style="display:inline-flex;align-items:center;gap:4px;min-height:36px;padding:0 10px;border:1px solid #ccfbf1;border-radius:999px;font-size:14px;cursor:pointer"><input type="radio" name="gx-ab-q' + i + '" value="' + j + '">' + Q[i][1][j] + '</label>';
      h += '</div></fieldset>';
    }
    h += '<div id="gx-ab-quote-out" aria-live="polite" style="margin-top:8px"></div><button type="button" data-copy style="margin-top:6px;min-height:42px;padding:0 16px;border:0;border-radius:999px;background:#0d9488;color:#fff;font:inherit;font-weight:700;font-size:14.5px;cursor:pointer">요약 복사하기</button>' +
      '<div style="margin-top:6px;font-size:12.5px;color:#64748b">이 상자는 견적이 정해지는 기준을 알려 드리는 안내이며 금액을 약속하지 않습니다. 정확한 견적은 상담 후 서면으로 드립니다. 회사 이름·연락처는 여기에 적지 마세요.</div></div>';
    d.innerHTML = h;
    function sum() {
      var lines = [], n = 0;
      for (var i = 0; i < Q.length; i++) { var c = d.querySelector('input[name="gx-ab-q' + i + '"]:checked'); if (c) { n++; lines.push('- ' + Q[i][0] + ': ' + Q[i][1][+c.value]); } }
      return { n: n, t: '[에이전트빌드 견적 문의 요약]\n' + lines.join('\n') };
    }
    function show() { var s = sum(), o = d.querySelector('#gx-ab-quote-out'); o.innerHTML = s.n ? '<pre style="white-space:pre-wrap;margin:0;background:#fff;border:1px dashed #5eead4;border-radius:10px;padding:8px 10px;font:inherit;font-size:13.5px">' + s.t.replace(/</g, '&lt;') + '</pre><span style="font-size:13px;color:#115e59">고른 기준 ' + s.n + ' / ' + Q.length + '</span>' : '<span style="font-size:13.5px;color:#64748b">기준을 하나씩 골라 보세요.</span>'; }
    show();
    d.addEventListener('change', show);
    d.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('[data-copy]') : null; if (!b) return;
      var t = sum().t; function ok() { b.textContent = '복사했어요 ✓'; setTimeout(function () { b.textContent = '요약 복사하기'; }, 1800); }
      try { navigator.clipboard.writeText(t).then(ok, function () { window.prompt('아래 내용을 복사하세요', t); }); } catch (x) { window.prompt('아래 내용을 복사하세요', t); }
    });
    at.parentNode.insertBefore(d, at);
