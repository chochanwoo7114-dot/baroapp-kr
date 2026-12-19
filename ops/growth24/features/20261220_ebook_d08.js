    // 마이이북스토어 독자 시스템 8 '독서 모임 질문지' (2026-12-20) — 책 종류를 고르면 모임용 질문 5개를 바로 만들어 복사. 저장·전송 없음
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-club')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var C = ['이 책에서 가장 오래 기억에 남은 문장은 무엇이고, 왜 그런가요?', '저자의 주장 가운데 동의하지 않는 부분이 있다면 어디인가요?', '책을 읽기 전과 뒤에 생각이 달라진 점이 있나요?'];
    var T = {
      '경제·돈': ['책에 나온 개념 하나를 내 생활비나 집안 살림에 적용하면 어떻게 달라질까요?', '지금 경제 뉴스 가운데 이 책의 설명으로 읽어 볼 수 있는 소식은 무엇인가요?'],
      'AI·일하는 법': ['내 업무 가운데 이 책의 방법으로 이번 주에 바꿔 볼 일 하나는 무엇인가요?', 'AI에게 맡기면 안 되는 일은 무엇이라고 생각하나요?'],
      '자기계발': ['책에서 권한 습관 가운데 다음 모임까지 해 볼 한 가지는 무엇인가요?', '이 방법이 잘 맞지 않을 사람은 누구일까요?'],
      '아이와 함께': ['아이에게 이 책 내용을 한 문장으로 설명한다면 어떻게 말할까요?', '가족이 함께 해 볼 작은 실천은 무엇인가요?']
    };
    var d = document.createElement('section'); d.id = 'gx-eb-club'; d.setAttribute('aria-labelledby', 'gx-eb-club-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #e9d5ff;background:#faf5ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-eb-club-h" style="font-size:18px;margin:0 0 4px;color:#6b21a8">독서 모임 질문지 만들기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">책 종류를 고르면 모임에서 바로 쓸 질문 5개를 만들어 드립니다. 복사해서 단체 대화방에 붙여 넣으세요.</p><div style="display:flex;gap:6px;flex-wrap:wrap">';
    Object.keys(T).forEach(function (k) { h += '<button type="button" data-k="' + k + '" style="min-height:40px;border:1px solid #c084fc;background:#fff;color:#6b21a8;font-weight:700;border-radius:999px;padding:0 14px;font:inherit;font-size:14px;cursor:pointer">' + k + '</button>'; });
    h += '</div><ol data-r aria-live="polite" style="margin:10px 0 0;padding-left:22px;font-size:14.5px"></ol>' +
      '<button type="button" data-c hidden style="margin-top:8px;min-height:40px;border:1px solid #6b21a8;background:#6b21a8;color:#fff;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">질문지 복사</button></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    var R = d.querySelector('[data-r]'), B = d.querySelector('[data-c]'), cur = [];
    d.addEventListener('click', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-k');
      if (k) { cur = C.slice(0, 2).concat(T[k]).concat([C[2]]); R.innerHTML = cur.map(function (q) { return '<li style="margin:4px 0">' + q + '</li>'; }).join(''); B.hidden = false; return; }
      if (e.target === B) { var t = '독서 모임 질문지\n' + cur.map(function (q, i) { return (i + 1) + '. ' + q; }).join('\n'); try { navigator.clipboard.writeText(t).then(function () { B.textContent = '복사했습니다'; }); } catch (x) { window.prompt('아래 글을 복사하세요', t); } }
    });
