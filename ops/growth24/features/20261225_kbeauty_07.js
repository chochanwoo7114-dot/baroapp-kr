    // 뷰티수출관 × 콜로세움코퍼레이션 #7 '단계별 성장 → 작은 브랜드용 소량 수출' + 독자 시스템 10 '첫 수출 30일 계획' (2026-12-25)
    // 시작일을 고르면 4주 계획(주마다 할 일 4개)에 날짜를 붙여 보여 주고, 체크 진행을 이 기기에 저장·복사합니다. 기간은 예시 일정이며 결과 약속 아님.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/kbeauty' || document.getElementById('gx-kb-30')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var W = [['1주 · 고르기', ['수출할 대표 제품 1~3개 고르기', '목표 국가 1곳 정하기', '성분표를 영문(INCI)으로 정리', '그 나라 금지·제한 성분 확인']],
      ['2주 · 서류', ['영문 라벨 초안 만들기', '제품 사진·영문 상세 설명 준비', '필요 서류 목록 확인(수출 서류 체크리스트)', '샘플용 소량 재고 확보']],
      ['3주 · 가격·물류', ['원가·운송비·수수료로 해외 판매가 계산', '소량 운송 방법(특송 등) 견적 비교', '해외 대금 받는 방법 정하기', '해외 판매처(온라인몰·바이어) 후보 정리']],
      ['4주 · 첫 발송', ['샘플 또는 소량 첫 주문 발송', '도착·통관 진행 확인', '받은 의견 기록', '다음 달 수량·품목 정하기']]];
    var SK = 'gxKb30', S = { c: {} }; try { S = JSON.parse(localStorage.getItem(SK) || '{"c":{}}') || { c: {} }; } catch (x) { S = { c: {} }; } S.c = S.c || {};
    function ds(t) { return (t.getMonth() + 1) + '/' + t.getDate(); }
    var d = document.createElement('section'); d.id = 'gx-kb-30'; d.setAttribute('aria-labelledby', 'gx-kb-30-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #a7f3d0;background:#ecfdf5;border-radius:14px;padding:16px;color:#1f2937;line-height:1.6">' +
      '<h2 id="gx-kb-30-h" style="font-size:18px;margin:0 0 4px;color:#065f46">📦 작은 브랜드 첫 수출 30일 계획</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">큰 물량 없이 소량으로 시작하는 순서입니다. 시작일을 고르면 주마다 날짜가 붙습니다. 체크는 이 기기에만 저장됩니다.</p>' +
      '<label style="font-size:14px;font-weight:700">시작일 <input type="date" data-f="s" style="min-height:40px;border:1px solid #d1d5db;border-radius:8px;padding:4px 8px;font:inherit;font-size:15px"></label>' +
      '<div data-w style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px;margin-top:10px"></div>' +
      '<div data-o aria-live="polite" style="font-size:14px;margin-top:8px"></div>' +
      '<button type="button" data-a="cp" style="margin-top:6px;min-height:40px;border:1px solid #065f46;background:#fff;color:#065f46;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">계획 복사</button></div>';
    var F = d.querySelector('[data-f="s"]'); if (!S.s) { var t0 = new Date(); S.s = t0.getFullYear() + '-' + ('0' + (t0.getMonth() + 1)).slice(-2) + '-' + ('0' + t0.getDate()).slice(-2); } F.value = S.s;
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function wk(i) { var p = S.s.split('-'), a = new Date(+p[0], +p[1] - 1, +p[2] + i * 7), b = new Date(+p[0], +p[1] - 1, +p[2] + i * 7 + (i === 3 ? 8 : 6)); return ds(a) + '~' + ds(b); }
    function draw() {
      var h = '', n = 0, all = 0;
      for (var i = 0; i < W.length; i++) { h += '<div style="background:#fff;border:1px solid #d1fae5;border-radius:10px;padding:10px"><b style="color:#065f46">' + W[i][0] + '</b> <span style="font-size:13px;color:#64748b">' + wk(i) + '</span>';
        for (var j = 0; j < W[i][1].length; j++) { var k = i + '-' + j, on = !!S.c[k]; all++; if (on) n++; h += '<label style="display:flex;gap:6px;align-items:flex-start;font-size:14px;margin-top:4px;cursor:pointer"><input type="checkbox" data-k="' + k + '"' + (on ? ' checked' : '') + ' style="width:18px;height:18px;margin-top:3px;flex:none">' + W[i][1][j] + '</label>'; }
        h += '</div>'; }
      d.querySelector('[data-w]').innerHTML = h; d.querySelector('[data-o]').textContent = '진행 ' + n + ' / ' + all + (n === all ? ' — 첫 수출 한 바퀴 완료! 다음 달 계획을 세워 보세요.' : '');
    }
    draw();
    F.addEventListener('change', function () { if (F.value) { S.s = F.value; save(); draw(); } });
    d.addEventListener('change', function (ev) { var k = ev.target.getAttribute && ev.target.getAttribute('data-k'); if (!k) return; if (ev.target.checked) S.c[k] = 1; else delete S.c[k]; save(); draw(); });
    d.querySelector('[data-a="cp"]').addEventListener('click', function () { var t = '작은 브랜드 첫 수출 30일 계획 (시작 ' + S.s + ')\n'; for (var i = 0; i < W.length; i++) { t += '\n' + W[i][0] + ' (' + wk(i) + ')\n'; for (var j = 0; j < W[i][1].length; j++) t += (S.c[i + '-' + j] ? '[v] ' : '[ ] ') + W[i][1][j] + '\n'; } try { navigator.clipboard.writeText(t); } catch (x) {} });
    at.parentNode.insertBefore(d, at);
