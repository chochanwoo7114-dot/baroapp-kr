    // 나홀로사장 독자 2 '혼자 하는 일 중 AI에 넘길 일 찾기' (2026-12-30)
    // 매주 하는 일을 고르면 'AI에게 초안을 맡기고 내가 확인할 일'과 '내가 직접 할 일'로 나눠 줍니다.
    // 절약 시간·효과 수치를 지어내지 않습니다. 고른 항목은 이 기기(localStorage)에만 저장합니다.
    if (K !== 'intelcore.kr/solo' || document.getElementById('gx-solo-ai')) return;
    var ref = document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [일, 분류(a=AI 초안+내 확인, m=직접), 이유·방법]
    var J = [
      ['상품·서비스 소개 글 쓰기', 'a', '특징을 적어 주고 초안을 받은 뒤, 사실과 다른 표현은 내가 고칩니다.'],
      ['SNS·블로그 글 아이디어 내기', 'a', '주제 후보 10개를 받아 내 경험이 있는 것만 고릅니다.'],
      ['자주 받는 문의 답장 견본', 'a', '질문 목록을 주고 답장 견본을 받아, 가격·일정은 내가 확인해 넣습니다.'],
      ['손님 안내문·공지문 다듬기', 'a', '맞춤법과 읽기 쉬운 문장으로 다듬게 합니다.'],
      ['회의·통화 내용 정리', 'a', '메모를 주고 할 일 목록으로 정리하게 합니다. 개인정보는 지우고 넣습니다.'],
      ['외국어 문의 번역', 'a', '번역 초안을 받고, 중요한 약속(가격·환불)은 쉬운 문장으로 다시 확인합니다.'],
      ['엑셀 표 정리·수식 만들기', 'a', '하고 싶은 계산을 말로 설명해 수식을 받고, 작은 숫자로 먼저 맞는지 시험합니다.'],
      ['가격 정하기', 'm', '원가·시간·남길 돈은 내 사정이라, AI는 계산 틀만 돕고 결정은 내가 합니다.'],
      ['세금 신고·법적 판단', 'm', '세무사·국세청 안내로 확인할 일입니다. AI 답을 그대로 믿지 않습니다.'],
      ['고객과의 약속·계약', 'm', '약속은 사장님 이름으로 지는 책임이라 직접 확인하고 직접 답합니다.'],
      ['손님 개인정보 다루기', 'm', '이름·연락처·주소를 AI 도구에 그대로 넣지 않습니다.'],
      ['불만 고객 응대', 'm', '사과와 해결 약속은 직접 합니다. 문장 다듬기만 도움을 받을 수 있습니다.']
    ];
    var KEY = 'gx-solo-ai-v1', S = {};
    try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (x) { S = {}; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = 'gx-solo-ai'; d.setAttribute('aria-labelledby', 'gx-solo-ai-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-solo-ai-h" style="font-size:18px;margin:0 0 4px;color:#075985">🤖 혼자 하는 일 중 AI에 넘길 일 찾기</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 10px">이번 주에 내가 하는 일을 모두 고르세요. AI에게 초안을 맡길 일과 사장님이 직접 해야 할 일로 나눠 드립니다.</p>' +
        '<div role="group" aria-label="이번 주에 하는 일" style="display:flex;flex-wrap:wrap;gap:8px">';
      J.forEach(function (j, i) { var on = !!S[i]; h += '<button type="button" data-j="' + i + '" aria-pressed="' + on + '" style="min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;border:1px solid ' + (on ? '#0369a1;background:#0369a1;color:#fff' : '#7dd3fc;background:#fff;color:#075985') + '">' + (on ? '✓ ' : '') + j[0] + '</button>'; });
      h += '</div>';
      var A = [], M = [];
      J.forEach(function (j, i) { if (S[i]) (j[1] === 'a' ? A : M).push(j); });
      if (A.length || M.length) {
        h += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;margin-top:12px">' +
          '<div style="background:#fff;border:1px solid #7dd3fc;border-radius:12px;padding:10px 12px"><b style="color:#0369a1">AI에게 초안 맡기고 내가 확인 (' + A.length + ')</b><ul style="margin:6px 0 0;padding-left:18px;font-size:14px">' +
          (A.length ? A.map(function (j) { return '<li><b>' + j[0] + '</b> — ' + j[2] + '</li>'; }).join('') : '<li>고른 일 중에는 없습니다.</li>') + '</ul></div>' +
          '<div style="background:#fff;border:1px solid #fecaca;border-radius:12px;padding:10px 12px"><b style="color:#b91c1c">사장님이 직접 (' + M.length + ')</b><ul style="margin:6px 0 0;padding-left:18px;font-size:14px">' +
          (M.length ? M.map(function (j) { return '<li><b>' + j[0] + '</b> — ' + j[2] + '</li>'; }).join('') : '<li>고른 일 중에는 없습니다.</li>') + '</ul></div></div>' +
          '<p role="status" aria-live="polite" style="margin:8px 0 0;font-size:14px;font-weight:700;color:#075985">' + (A.length ? '이번 주에는 「' + A[0][0] + '」 하나만 먼저 AI에게 맡겨 보세요.' : '고른 일은 모두 직접 챙길 일입니다.') + '</p>';
      }
      h += '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">일반 안내입니다. AI가 만든 글은 틀릴 수 있으니 사실·숫자·약속은 꼭 직접 확인하세요. 고른 항목은 이 기기에만 저장됩니다.</p></div>';
      d.innerHTML = h;
      Array.prototype.forEach.call(d.querySelectorAll('[data-j]'), function (b) { b.addEventListener('click', function () { var i = b.getAttribute('data-j'); if (S[i]) delete S[i]; else S[i] = 1; save(); draw(); var n = d.querySelector('[data-j="' + i + '"]'); if (n) n.focus(); }); });
    }
    draw();
    ref.parentNode.insertBefore(d, ref);
