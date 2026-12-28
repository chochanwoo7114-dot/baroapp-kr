    // 핀게임 독자 2 '가족 대결 모드' + 강점 7 '점수 자랑·공유 버튼' (2026-12-29)
    // 한 휴대폰으로 두 사람이 번갈아 경제 문제 10개(각 5개)를 풀고, 결과를 공유합니다. 서버·로그인 없음. 다른 사람 점수·순위를 지어내지 않습니다.
    if (K !== 'fingame.kr' || document.getElementById('gx-fg-duel')) return;
    // 리뉴얼 레이어가 섹션을 탭 패널(.grn)로 나누므로, 처음 보이는 게임 패널의 #play 바로 뒤에 붙입니다.
    var at = document.getElementById('play') || document.getElementById('why') || document.querySelector('footer'); if (!at) return;
    var Q = [
      ['물건값이 전반적으로 계속 오르는 현상을 무엇이라고 할까요?', ['인플레이션', '디플레이션', '리볼빙'], 0, '물가가 계속 오르면 같은 돈으로 살 수 있는 것이 줄어듭니다.'],
      ['원금에만 이자가 붙는 것은 단리, 이자에도 이자가 붙는 것은?', ['월리', '복리', '금리'], 1, '복리는 시간이 길수록 차이가 커집니다.'],
      ['은행에 맡긴 돈을 일정 한도까지 지켜 주는 제도는?', ['예금자보호', '신용점수', '연말정산'], 0, '한도와 대상 상품은 예금보험공사 안내에서 확인하세요.'],
      ['10,000원짜리 물건을 20% 할인하면 얼마일까요?', ['8,000원', '9,800원', '2,000원'], 0, '10,000원의 20%는 2,000원, 그래서 8,000원입니다.'],
      ['수입보다 지출이 많으면 그 달 가계부는?', ['흑자', '적자', '본전'], 1, '쓰는 돈이 버는 돈보다 많으면 적자입니다.'],
      ['매달 정해진 돈을 넣고 만기에 찾는 은행 상품은?', ['적금', '보험금', '세금'], 0, '예금은 한 번에, 적금은 나눠서 넣습니다.'],
      ['갖고 싶은 것과 꼭 필요한 것 중 먼저 챙길 것은?', ['갖고 싶은 것', '꼭 필요한 것', '둘 다 나중에'], 1, '필요한 것을 먼저 챙기고, 남은 돈으로 원하는 것을 계획합니다.'],
      ['한 회사의 작은 조각(소유권)을 나타내는 것은?', ['채권', '주식', '영수증'], 1, '주식은 회사의 일부를 가진다는 뜻입니다(투자 권유 아님).'],
      ['돈을 빌려줄 때 받는 대가의 비율을 뜻하는 말은?', ['금리', '환율', '세율'], 0, '금리가 오르면 빌린 돈의 이자 부담도 커집니다.'],
      ['다른 나라 돈과 우리 돈을 바꾸는 비율은?', ['물가', '환율', '배당'], 1, '여행 갈 때 환전하면 환율이 적용됩니다.'],
      ['갑작스러운 일에 대비해 따로 모아 두는 돈은?', ['비상금', '용돈', '할부금'], 0, '비상금은 쓰는 통장과 나눠 두면 지키기 쉽습니다.'],
      ['신용카드 할부로 사면 보통 함께 붙을 수 있는 것은?', ['포인트만', '할부 수수료', '할인 쿠폰'], 1, '무이자가 아니면 할부 수수료가 붙습니다.']
    ];
    var d = document.createElement('section'); d.id = 'gx-fg-duel'; d.setAttribute('aria-labelledby', 'gx-fg-duel-h');
    d.style.cssText = 'max-width:1060px;margin:16px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var S = null;
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var BTN = 'min-height:44px;padding:0 16px;border-radius:12px;font:inherit;font-size:14.5px;font-weight:700;cursor:pointer;';
    function box(inner) { return '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6"><h2 id="gx-fg-duel-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">가족 대결 — 한 휴대폰으로 둘이 번갈아 10문제</h2>' + inner + '</div>'; }
    function start() {
      d.innerHTML = box('<p style="font-size:14px;color:#334155;margin:0 0 10px">이름을 넣고 시작하세요(비워 두면 1번·2번). 한 문제씩 번갈아 풀고, 끝나면 정답 풀이와 결과 공유 버튼이 나옵니다.</p>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><label style="font-size:14px">1번 <input data-n1 maxlength="8" placeholder="예: 엄마" style="min-height:44px;width:120px;border:1px solid #a5b4fc;border-radius:10px;padding:0 10px;font:inherit;font-size:15px"></label>' +
        '<label style="font-size:14px">2번 <input data-n2 maxlength="8" placeholder="예: 민지" style="min-height:44px;width:120px;border:1px solid #a5b4fc;border-radius:10px;padding:0 10px;font:inherit;font-size:15px"></label>' +
        '<button type="button" data-go style="' + BTN + 'border:0;background:#4338ca;color:#fff">대결 시작</button></div>' +
        '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">이름과 점수는 이 화면에만 있고 어디에도 보내지 않습니다.</p>');
    }
    function pick() { var a = Q.map(function (_, i) { return i; }); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a.slice(0, 10); }
    function ask() {
      var i = S.k, q = Q[S.q[i]], p = i % 2;
      var h = '<p role="status" aria-live="polite" style="font-size:14px;margin:0 0 6px;color:#3730a3"><b>' + (i + 1) + ' / 10</b> · 지금 차례: <b>' + esc(S.n[p]) + '</b> &nbsp; (' + esc(S.n[0]) + ' ' + S.s[0] + '점 : ' + esc(S.n[1]) + ' ' + S.s[1] + '점)</p>' +
        '<p style="font-size:16px;font-weight:700;margin:0 0 10px">' + q[0] + '</p><div style="display:flex;flex-wrap:wrap;gap:8px">';
      q[1].forEach(function (o, j) { h += '<button type="button" data-a="' + j + '" style="' + BTN + 'border:1px solid #a5b4fc;background:#fff;color:#1e1b4b">' + o + '</button>'; });
      d.innerHTML = box(h + '</div><div data-fb style="margin-top:8px;font-size:14px"></div>');
    }
    function answer(j) {
      var i = S.k, q = Q[S.q[i]], p = i % 2, ok = j === q[2];
      if (ok) S.s[p]++;
      S.log.push([S.n[p], q[0], q[1][q[2]], ok, q[3]]);
      var fb = d.querySelector('[data-fb]');
      d.querySelectorAll('[data-a]').forEach(function (b) { b.disabled = true; if (+b.getAttribute('data-a') === q[2]) b.style.background = '#dcfce7'; });
      fb.innerHTML = '<b style="color:' + (ok ? '#15803d' : '#b91c1c') + '">' + (ok ? '정답!' : '아쉬워요.') + '</b> ' + q[3] + ' <button type="button" data-next style="' + BTN + 'margin-left:6px;border:0;background:#4338ca;color:#fff">' + (i === 9 ? '결과 보기' : '다음 차례') + '</button>';
      var nb = fb.querySelector('[data-next]'); if (nb) nb.focus();
    }
    function result() {
      var w = S.s[0] === S.s[1] ? '비겼습니다! 둘 다 잘했어요.' : (esc(S.n[S.s[0] > S.s[1] ? 0 : 1]) + ' 승리!');
      var h = '<p style="font-size:17px;font-weight:800;margin:0 0 6px">' + esc(S.n[0]) + ' ' + S.s[0] + '점 : ' + esc(S.n[1]) + ' ' + S.s[1] + '점 — ' + w + '</p>' +
        '<details style="margin:6px 0 10px;font-size:14px"><summary style="cursor:pointer;min-height:32px">정답 풀이 다시 보기</summary><ol style="margin:6px 0 0;padding-left:20px">';
      S.log.forEach(function (l) { h += '<li style="margin-bottom:4px">' + l[1] + ' → <b>' + l[2] + '</b> (' + esc(l[0]) + (l[3] ? ' ⭕' : ' ❌') + ')<br><span style="color:#475569">' + l[4] + '</span></li>'; });
      h += '</ol></details><div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" data-share style="' + BTN + 'border:0;background:#4338ca;color:#fff">결과 자랑하기(공유)</button>' +
        '<button type="button" data-again style="' + BTN + 'border:1px solid #4338ca;background:#fff;color:#4338ca">한 판 더</button></div><div data-msg role="status" aria-live="polite" style="font-size:13.5px;color:#15803d;margin-top:6px"></div>';
      d.innerHTML = box(h);
    }
    function share() {
      var t = '핀게임 가족 대결 결과: ' + S.n[0] + ' ' + S.s[0] + '점 : ' + S.n[1] + ' ' + S.s[1] + '점! 우리 집도 해 보세요 → ' + location.origin + '/#gx-fg-duel';
      var m = d.querySelector('[data-msg]');
      function cp() { try { navigator.clipboard.writeText(t).then(function () { m.textContent = '결과 문장을 복사했습니다. 가족 단톡방에 붙여 넣어 보세요.'; }, function () { window.prompt('아래 문장을 복사하세요', t); }); } catch (x) { window.prompt('아래 문장을 복사하세요', t); } }
      if (navigator.share) navigator.share({ title: '핀게임 가족 대결', text: t }).then(function () { m.textContent = '보냈습니다.'; }, function () {}); else cp();
    }
    d.addEventListener('click', function (e) {
      var t = e.target; if (!t.closest) return;
      if (t.closest('[data-go]')) { var a = (d.querySelector('[data-n1]').value || '').trim() || '1번', b = (d.querySelector('[data-n2]').value || '').trim() || '2번'; S = { n: [a, b], s: [0, 0], k: 0, q: pick(), log: [] }; ask(); return; }
      var o = t.closest('[data-a]'); if (o && !o.disabled) { answer(+o.getAttribute('data-a')); return; }
      if (t.closest('[data-next]')) { S.k++; if (S.k >= 10) result(); else ask(); return; }
      if (t.closest('[data-share]')) { share(); return; }
      if (t.closest('[data-again]')) { start(); }
    });
    start();
    if (at.tagName === 'FOOTER') at.parentNode.insertBefore(d, at); else at.parentNode.insertBefore(d, at.nextSibling);
