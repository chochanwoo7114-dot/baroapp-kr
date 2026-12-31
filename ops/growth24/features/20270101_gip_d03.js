    // GIP 지주 독자 시스템 3 '칼럼 한 편을 GIP 홈과 잇는 칼럼 지도' (2027-01-01)
    // 방금 읽은 칼럼의 주제를 고르면 이어서 들를 GIP 홈 3곳과 그곳에서 할 일을 보여 줌. 칼럼 제목은 적어 두기만 하고 어디에도 보내지 않음(이 기기에만 저장).
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-gip-cmap')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var H = { ic: ['인텔코어', 'https://intelcore.kr/'], ql: ['큐렌즈', 'https://intelcore.kr/qlens'], bj: ['보조24', 'https://bojo24.co.kr/'], pf: ['정책자금', 'https://policyfund.co.kr/'], solo: ['나홀로사장', 'https://intelcore.kr/solo/'], ba: ['비즈오토', 'https://bizauto.co.kr/'], ax: ['GIP-AITX', 'https://www.gipax.kr/'], mg: ['맡김AI', 'https://matgimai.com/'], kid: ['키즈머니', 'https://kidsmoneyai.com/'], fg: ['핀게임', 'https://fingame.kr/'], kb: ['뷰티수출관', 'https://www.gipax.kr/kbeauty'], dub: ['다국어 영상', 'https://www.gipax.kr/dub'], ne: ['뉴스엔진', 'https://newsengineai.com/'], gg: ['GIP 보안관', 'https://gipguard.kr/'] };
    var C = [
      ['rate', '금리·물가·환율', [['ic', '같은 뉴스를 내 직업·자산 기준으로 3줄로 풀어 봅니다.'], ['ql', '지표 30초 카드로 숫자 읽는 법을 익힙니다.'], ['kid', '아이와 물가 이야기를 나눌 거리로 바꿔 봅니다.']]],
      ['biz', '창업·자영업', [['bj', '받을 수 있는 지원 사업을 조회합니다.'], ['pf', '정책자금 자격을 미리 점검합니다.'], ['solo', '혼자 하는 일 중 AI에 맡길 일을 정리합니다.']]],
      ['ai', 'AI·일자리 변화', [['ax', '우리 회사 업종에 맞는 AI 설정 묶음을 봅니다.'], ['ba', '반복 업무를 자동화 후보로 적어 봅니다.'], ['mg', 'AI 비서에게 맡길 순서를 봅니다.']]],
      ['edu', '자녀 경제 교육', [['kid', '용돈 규칙과 경제 대화 주제를 고릅니다.'], ['fg', '게임으로 돈의 흐름을 익힙니다.'], ['ic', '어려운 경제 용어를 30초 설명으로 함께 읽습니다.']]],
      ['export', '수출·해외 진출', [['kb', '수출 준비 순서와 필요한 서류를 확인합니다.'], ['dub', '회사 소개 영상을 여러 언어로 준비합니다.'], ['pf', '수출 관련 정책자금 진단을 받아 봅니다.']]],
      ['media', '알리기·보도·신뢰', [['ne', '보도자료의 숫자마다 출처·기준일을 점검합니다.'], ['gg', '회사 계정·자료 보안 기본 규칙을 정합니다.'], ['ic', '분석 정정 기록처럼 투명하게 쓰는 법을 봅니다.']]]
    ];
    var SK = 'gxGipCmap', S = { c: '', t: '' }; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = 'gx-gip-cmap'; d.setAttribute('aria-labelledby', 'gx-gip-cmap-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var bs = 'min-height:40px;border:1px solid #93c5fd;background:#fff;color:#1e3a8a;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer';
    d.innerHTML = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gip-cmap-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">칼럼 지도 — 읽은 칼럼에서 다음 할 일로</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">대표 칼럼을 읽고 나서 주제를 고르면, 이어서 들를 GIP 홈 3곳과 그곳에서 할 일을 순서대로 보여 드립니다.</p>' +
      '<label style="display:block;font-size:14px;margin-bottom:8px">읽은 칼럼 제목(선택, 이 기기에만 저장)<br><input type="text" data-t maxlength="80" placeholder="예: 새해 금리 흐름 읽기" style="min-height:42px;border:1px solid #93c5fd;border-radius:10px;padding:4px 10px;font:inherit;font-size:15px;width:100%;box-sizing:border-box"></label>' +
      '<div role="group" aria-label="칼럼 주제" style="display:flex;flex-wrap:wrap;gap:6px">' + C.map(function (c) { return '<button type="button" data-c="' + c[0] + '" aria-pressed="false" style="' + bs + '">' + c[1] + '</button>'; }).join('') + '</div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div><p data-m style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    var R = d.querySelector('[data-r]'), M = d.querySelector('[data-m]'), I = d.querySelector('[data-t]'); I.value = S.t || '';
    function pick() { for (var i = 0; i < C.length; i++) if (C[i][0] === S.c) return C[i]; return null; }
    function draw() {
      var c = pick();
      [].forEach.call(d.querySelectorAll('button[data-c]'), function (b) { var on = b.getAttribute('data-c') === S.c; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.background = on ? '#dbeafe' : '#fff'; });
      if (!c) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">위에서 칼럼 주제를 하나 고르세요.</p>'; return; }
      R.innerHTML = '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:8px">' + c[2].map(function (x, i) { var h = H[x[0]]; return '<li style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:10px 12px;min-width:0"><span style="flex:0 0 26px;height:26px;border-radius:50%;background:#1e3a8a;color:#fff;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center">' + (i + 1) + '</span><span style="min-width:0;word-break:keep-all"><a href="' + h[1] + '" style="font-weight:800;color:#1d4ed8">' + h[0] + '</a> — ' + x[1] + '</span></li>'; }).join('') + '</ol>' +
        '<button type="button" data-cp style="margin-top:10px;' + bs + ';background:#1e3a8a;color:#fff;border-color:#1e3a8a">칼럼 지도 복사</button>';
    }
    I.addEventListener('input', function () { S.t = I.value.slice(0, 80); save(); });
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-c')) { S.c = b.getAttribute('data-c'); save(); draw(); M.textContent = ''; return; }
      if (b.hasAttribute('data-cp')) { var c = pick(); if (!c) return; var t = '칼럼 지도' + (S.t ? ' — ' + S.t : '') + ' (' + c[1] + ')\n' + c[2].map(function (x, i) { return (i + 1) + '. ' + H[x[0]][0] + ' ' + H[x[0]][1] + ' — ' + x[1]; }).join('\n');
        try { navigator.clipboard.writeText(t).then(function () { M.textContent = '복사했습니다.'; }, function () { M.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; }); } catch (x) { M.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; } }
    });
    draw();
    var a = document.getElementById('gx-gip-sheet');
    if (a) a.parentNode.insertBefore(d, a.nextSibling); else if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
