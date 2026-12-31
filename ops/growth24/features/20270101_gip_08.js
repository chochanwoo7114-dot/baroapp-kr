    // GIP 지주 × 하이브 #8 '굿즈·부가 상품 → 체크리스트 PDF를 부가 상품으로' (2027-01-01)
    // 주제를 고르면 한 장짜리 체크리스트가 나오고, 체크한 뒤 '인쇄·PDF 저장' 또는 '복사'로 가져감. 체크 상태만 이 기기에 저장. 숫자·효과 약속 없음.
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-gip-sheet')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var T = [
      ['home', '새해 우리 집 돈 점검', 'https://kidsmoneyai.com/', '키즈머니', ['지난해 고정 지출(통신·보험·구독) 목록 적기', '쓰지 않는 구독 서비스 정리', '대출 금리 종류(고정·변동)와 다음 변경일 확인', '예금·적금 만기일 달력에 적기', '비상금 통장을 생활비 통장과 나누기', '아이 용돈 규칙을 가족과 함께 정하기', '연말정산·세금 서류 보관 위치 정하기']],
      ['start', '창업 첫 달 준비', 'https://bojo24.co.kr/', '보조24', ['사업자 등록 업종·과세 유형 확인', '사업용 통장·카드 따로 만들기', '받을 수 있는 지원 사업 조회', '정책자금 자격 조건 미리 확인', '매일 반복하는 일 목록 적기(자동화 후보)', '고객이 볼 소개 페이지 문구 초안', '세금 신고 일정 달력에 적기']],
      ['ai', '우리 회사 AI 도입 첫 주', 'https://www.gipax.kr/', 'GIP-AITX', ['AI에 맡길 일 3가지 고르기', 'AI에 넣지 말 정보(고객 개인정보·비밀번호) 정하기', '쓸 AI 도구와 담당자 정하기', '결과를 사람이 확인하는 순서 정하기', '직원에게 사용 규칙 한 장 나눠 주기', '한 주 뒤 잘된 점·불편한 점 모으기']],
      ['kid', '아이 경제 교육 첫 달', 'https://kidsmoneyai.com/', '키즈머니', ['용돈 주는 날과 금액을 가족이 함께 정하기', '용돈 기입장 준비', '사고 싶은 것 하나 정해 모으기 목표 세우기', '가게에서 가격표 함께 읽어 보기', '저금통 또는 아이 이름 통장 만들기', '한 달 뒤 쓴 돈을 함께 돌아보기']]
    ];
    var SK = 'gxGipSheet', S = { t: 'home', c: {} }; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.c) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function cur() { for (var i = 0; i < T.length; i++) if (T[i][0] === S.t) return T[i]; return T[0]; }
    var d = document.createElement('section'); d.id = 'gx-gip-sheet'; d.setAttribute('aria-labelledby', 'gx-gip-sheet-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var bs = 'min-height:40px;border:1px solid #c4b5fd;background:#fff;color:#4c1d95;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    d.innerHTML = '<div style="border:1px solid #ddd6fe;background:#f5f3ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gip-sheet-h" style="font-size:18px;margin:0 0 4px;color:#4c1d95">GIP 체크리스트 한 장 — 무료로 만들어 인쇄·PDF 저장</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">주제를 고르고 해당하는 칸을 체크한 뒤 인쇄하거나 PDF로 저장해 냉장고·책상에 붙여 두세요. 체크 상태는 이 브라우저에만 남습니다.</p>' +
      '<div data-t style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">' + T.map(function (t) { return '<button type="button" data-k="' + t[0] + '" aria-pressed="false" style="' + bs + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div data-l></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px"><button type="button" data-p style="' + bs + ';background:#4c1d95;color:#fff;border-color:#4c1d95">인쇄·PDF 저장</button><button type="button" data-c style="' + bs + '">글로 복사</button></div>' +
      '<p data-m aria-live="polite" style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    var L = d.querySelector('[data-l]'), M = d.querySelector('[data-m]');
    function draw() {
      var t = cur(), c = S.c[t[0]] || [], n = 0;
      [].forEach.call(d.querySelectorAll('button[data-k]'), function (b) { var on = b.getAttribute('data-k') === t[0]; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.background = on ? '#ede9fe' : '#fff'; });
      L.innerHTML = '<ul style="list-style:none;margin:0;padding:0;display:grid;gap:6px">' + t[4].map(function (x, i) { var on = c.indexOf(i) >= 0; if (on) n++; return '<li><label style="display:flex;gap:8px;align-items:flex-start;background:#fff;border:1px solid #ddd6fe;border-radius:10px;padding:8px 12px;font-size:15px;word-break:keep-all;cursor:pointer"><input type="checkbox" data-i="' + i + '"' + (on ? ' checked' : '') + ' style="width:20px;height:20px;margin-top:2px;flex:0 0 auto"><span>' + x + '</span></label></li>'; }).join('') + '</ul>' +
        '<p style="font-size:14px;margin:8px 0 0">끝낸 칸 <b>' + n + ' / ' + t[4].length + '</b> · 더 자세히: <a href="' + t[2] + '" style="color:#1d4ed8;font-weight:700">' + t[3] + ' →</a></p>';
    }
    function text() { var t = cur(), c = S.c[t[0]] || []; return 'GIP 체크리스트 — ' + t[1] + '\n' + t[4].map(function (x, i) { return (c.indexOf(i) >= 0 ? '[v] ' : '[ ] ') + x; }).join('\n') + '\n더 자세히: ' + t[2] + '\n(globalinvestpartner.com 무료 체크리스트)'; }
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-k')) { S.t = b.getAttribute('data-k'); save(); draw(); M.textContent = ''; return; }
      if (b.hasAttribute('data-c')) { try { navigator.clipboard.writeText(text()).then(function () { M.textContent = '복사했습니다. 메모장·메신저에 붙여 넣으세요.'; }, function () { M.textContent = '복사가 막혀 있어요. 인쇄 단추를 써 주세요.'; }); } catch (x) { M.textContent = '복사가 막혀 있어요. 인쇄 단추를 써 주세요.'; } return; }
      if (b.hasAttribute('data-p')) {
        var t = cur(), c = S.c[t[0]] || [], f = document.createElement('iframe');
        f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0'; document.body.appendChild(f);
        var w = f.contentWindow, h = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>GIP 체크리스트 — ' + t[1] + '</title><style>body{font-family:"Noto Sans KR",sans-serif;padding:32px;color:#111}h1{font-size:22px;border-bottom:2px solid #4c1d95;padding-bottom:8px}li{list-style:none;font-size:16px;margin:12px 0}small{color:#555}</style></head><body><h1>' + t[1] + '</h1><ul>' +
          t[4].map(function (x, i) { return '<li>' + (c.indexOf(i) >= 0 ? '☑ ' : '☐ ') + x + '</li>'; }).join('') + '</ul><small>GIP 무료 체크리스트 · globalinvestpartner.com · 더 자세히: ' + t[2] + '</small></body></html>';
        try { w.document.open(); w.document.write(h); w.document.close(); setTimeout(function () { try { w.focus(); w.print(); } catch (x) {} setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 4000); }, 300); M.textContent = '인쇄 창에서 \'PDF로 저장\'을 고르면 파일로 남길 수 있습니다.'; } catch (x) { M.textContent = '인쇄 창을 열지 못했어요. 글로 복사를 써 주세요.'; }
      }
    });
    d.addEventListener('change', function (e) { var i = e.target && e.target.getAttribute('data-i'); if (i === null || i === undefined) return; var k = cur()[0], c = S.c[k] || (S.c[k] = []), n = +i, p = c.indexOf(n); if (e.target.checked && p < 0) c.push(n); if (!e.target.checked && p >= 0) c.splice(p, 1); save(); draw(); });
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
