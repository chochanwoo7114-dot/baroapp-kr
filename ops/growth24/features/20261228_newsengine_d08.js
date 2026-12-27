    // 뉴스엔진 독자 시스템 8 '대표 인터뷰 질문지 자동 준비' + 강점 4 '전문 직군 맞춤 — 홍보 담당자·IR 담당자용 메뉴 분리' (2026-12-28)
    // 회사 이름·업종·이번 소식을 넣으면 기자(홍보) 또는 투자자(IR) 눈으로 받을 질문과 준비할 자료를 만들어 줌. 입력은 저장·전송하지 않음.
    if (K !== 'newsengineai.com' || document.getElementById('gx-ne-iv')) return;
    var at = document.getElementById('gx-ne-q7') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var Q = {
      pr: ['이번 소식을 한 문장으로 말하면 무엇입니까?', '왜 지금 이 발표를 합니까? 계기가 된 일은 무엇입니까?', '{c}의 고객은 누구이고, 이 소식이 그 고객에게 무엇을 바꿉니까?', '{s} 업계의 다른 회사와 무엇이 다릅니까? 비교할 수 있는 근거가 있습니까?', '발표에 나온 숫자의 출처와 기준 시점은 언제입니까?', '어려웠던 점이나 실패했던 경험은 무엇이었습니까?', '대표님이 이 일을 시작한 개인적인 이유는 무엇입니까?', '앞으로 1년 안에 확인할 수 있는 다음 단계는 무엇입니까?', '독자가 지금 해 볼 수 있는 것(체험·문의 방법)은 무엇입니까?'],
      ir: ['이번 소식이 {c}의 매출 구조에 어떤 영향을 줍니까?', '{s} 시장에서 {c}가 겨냥하는 고객층과 시장 범위를 어떻게 정의합니까?', '주요 지표(고객 수·재구매·비용)는 어떤 기준으로 집계합니까?', '이번 일에 들어간 비용과 회수 계획은 어떻게 됩니까?', '경쟁사가 따라 하기 어려운 점은 무엇입니까?', '가장 큰 위험 요인 세 가지와 대응 방법은 무엇입니까?', '핵심 인력과 의사결정 구조는 어떻게 되어 있습니까?', '공개한 계획 가운데 지난 분기에 지키지 못한 것이 있습니까? 이유는 무엇입니까?', '다음 공시·발표 때 무엇으로 진척을 확인할 수 있습니까?']
    };
    var P = {
      pr: ['한 줄 핵심 문장', '숫자마다 출처·기준일', '고객 사례 1건(동의 받은 것)', '대표 사진·회사 소개 3줄', '문의 받을 담당자 연락처'],
      ir: ['최근 재무 자료(공개 범위 확인)', '지표 집계 기준표', '위험 요인과 대응 정리', '일정표(지난 약속과 실제)', '말하면 안 되는 미공개 정보 목록']
    };
    var d = document.createElement('section'); d.id = 'gx-ne-iv'; d.setAttribute('aria-labelledby', 'gx-ne-iv-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ip = 'style="width:100%;box-sizing:border-box;min-height:44px;border:1px solid #cbd5e1;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px"';
    d.innerHTML = '<div style="border:1px solid #fecaca;background:#fff7f7;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ne-iv-h" style="font-size:18px;margin:0 0 4px;color:#991b1b">대표 인터뷰 질문지 미리 준비하기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">기자 인터뷰인지, 투자자 미팅(IR)인지 고르고 세 칸을 채우면 받을 만한 질문과 준비할 자료가 나옵니다. 적은 내용은 저장하거나 보내지 않습니다.</p>' +
      '<div role="tablist" aria-label="담당 업무" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px"><button type="button" role="tab" data-t="pr" style="min-height:44px;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">홍보 담당자 · 기자 인터뷰</button><button type="button" role="tab" data-t="ir" style="min-height:44px;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">IR 담당자 · 투자자 미팅</button></div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px"><label style="font-size:13.5px">회사 이름<input data-k="c" ' + ip + ' placeholder="예: 우리회사"></label><label style="font-size:13.5px">업종<input data-k="s" ' + ip + ' placeholder="예: 반려동물 용품"></label><label style="font-size:13.5px">이번 소식(한 줄)<input data-k="n" ' + ip + ' placeholder="예: 새 제품 출시"></label></div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<button type="button" data-cp style="margin-top:8px;min-height:44px;border:0;background:#991b1b;color:#fff;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">질문지 복사</button> <span data-ok style="font-size:13px;color:#15803d"></span>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">일반적인 예상 질문입니다. 실제 질문은 매체·자리마다 다릅니다. IR 자리에서는 공시 전 정보를 말하지 않도록 주의하세요(투자 권유 아님).</p></div>';
    at.parentNode.insertBefore(d, at.id === 'gx-ne-q7' ? at.nextSibling : at);
    var T = 'pr', R = d.querySelector('[data-r]'), txt = '';
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function v(k) { return d.querySelector('[data-k="' + k + '"]').value.trim(); }
    function draw() {
      var c = v('c') || '우리 회사', s = v('s') || '이', n = v('n');
      [].forEach.call(d.querySelectorAll('[data-t]'), function (b) { var on = b.getAttribute('data-t') === T; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.style.background = on ? '#991b1b' : '#fff'; b.style.color = on ? '#fff' : '#991b1b'; b.style.border = '1px solid #991b1b'; });
      var qs = Q[T].map(function (x) { return x.replace(/\{c\}/g, c).replace(/\{s\}/g, s); });
      txt = (T === 'pr' ? '[기자 인터뷰 예상 질문] ' : '[투자자 미팅 예상 질문] ') + c + (n ? ' — ' + n : '') + '\n' + qs.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n') + '\n\n[미리 준비할 자료]\n' + P[T].map(function (x) { return '- ' + x; }).join('\n');
      R.innerHTML = '<div style="background:#fff;border:1px solid #fecaca;border-radius:10px;padding:10px 12px;font-size:14.5px;word-break:keep-all">' + (n ? '<b>이번 소식: ' + esc(n) + '</b>' : '<span style="color:#92400e">이번 소식을 한 줄 넣으면 질문지 제목에 들어갑니다.</span>') +
        '<ol style="margin:6px 0 8px;padding-left:22px">' + qs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><b style="font-size:14px">미리 준비할 자료</b><ul style="margin:4px 0 0;padding-left:20px">' + P[T].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
    }
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-t]'); if (b) { T = b.getAttribute('data-t'); draw(); return; }
      if (e.target.closest && e.target.closest('[data-cp]')) { var ok = d.querySelector('[data-ok]'); try { navigator.clipboard.writeText(txt).then(function () { ok.textContent = '복사했습니다.'; }, function () { window.prompt('아래 글을 복사하세요', txt); }); } catch (x) { window.prompt('아래 글을 복사하세요', txt); } }
    });
    [].forEach.call(d.querySelectorAll('[data-k]'), function (e) { e.addEventListener('input', draw); });
    draw();
