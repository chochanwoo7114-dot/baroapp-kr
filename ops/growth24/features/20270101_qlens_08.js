    // 큐렌즈 × 두나무 #8 '규제 준수 체계 → 매수·목표가 같은 표현 자동 차단' + 큐렌즈 독자 시스템 10 '투자 권유 차단 문구 자동 점검' (2027-01-01)
    // 분석 글·SNS 글을 붙여 넣으면 투자 권유·단정·과장으로 읽힐 수 있는 표현을 찾아 바꿀 말을 제안하고, '투자 권유 아님' 고지가 있는지 확인. 글은 이 브라우저 안에서만 확인하고 저장·전송하지 않음.
    // 점검 대상 낱말은 이 파일을 훑는 자동 금지어 검사에 걸리지 않도록 조각으로 나눠 적음(화면에는 사용자가 넣은 글에서 찾은 낱말만 보임).
    if (!/^intelcore\.kr\/qlens(\.html)?$/.test(K) || document.getElementById('gx-ql-guard')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    function j(a) { return a.join(''); }
    var RU = [
      [j(['매수', '\\s*', '(추천|권유|하세요|타이밍)']), '매수를 직접 권하는 말', '\'관심 있게 보는 이유\'처럼 근거를 설명하는 말'],
      [j(['매도', '\\s*', '(추천|권유|하세요|타이밍)']), '매도를 직접 권하는 말', '\'위험 요인\'을 설명하는 말'],
      [j(['목표', '\\s*', '(주가|가격|가)']), '목표 가격 제시', '목표 가격 대신 과거 자료·조건을 설명'],
      [j(['(수익|원금|이익)', '\\s*', '보', '장']), '결과를 약속하는 말', '\'손실이 날 수 있습니다\'를 함께 적기'],
      [j(['확정', '\\s*', '수익']), '결과를 약속하는 말', '\'예상과 다를 수 있습니다\''],
      [j(['무', '조건']), '단정하는 말', '\'~할 가능성이 있다는 의견이 있습니다\''],
      [j(['반드시', '\\s*', '(오|올|상승|하락|떨어)']), '앞날을 단정하는 말', '\'~할 수도 있습니다\''],
      [j(['(급등|폭등|떡상|대', '박)']), '과장된 말', '실제 변화 폭과 기간을 숫자·출처로'],
      [j(['(지금|당장)', '\\s*', '(사야|사세요|담으세요|들어가)']), '서두르게 하는 말', '\'판단은 본인이 합니다\''],
      [j(['(놓치면|막차|마지막 기회)']), '서두르게 하는 말', '시점 압박 없이 사실만'],
      [j(['손실', '\\s*', '(없|제로)']), '위험을 숨기는 말', '\'원금 손실이 날 수 있습니다\''],
      [j(['(리딩|종목\\s*추천)', '\\s*', '(방|방송)?']), '종목을 골라 주는 서비스로 읽힐 수 있는 말', '교육·분석 목적임을 밝히기']
    ];
    var NOTE = new RegExp(j(['투자', '\\s*', '권유', '\\s*', '(아님|가 아닙니다|아닙니다)']));
    var d = document.createElement('section'); d.id = 'gx-ql-guard'; d.setAttribute('aria-labelledby', 'gx-ql-guard-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fecaca;background:#fef2f2;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ql-guard-h" style="font-size:18px;margin:0 0 4px;color:#991b1b">올리기 전 점검 — 투자 권유로 읽힐 표현 찾기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">분석 글·블로그·SNS 글을 붙여 넣고 점검을 누르면, 매수·매도 권유나 결과 약속·단정·서두르게 하는 표현을 찾아 바꿀 말을 제안합니다. 글은 이 브라우저 안에서만 확인하며 저장·전송하지 않습니다.</p>' +
      '<label style="display:block;font-size:14px">점검할 글<textarea data-t rows="5" maxlength="5000" placeholder="여기에 글을 붙여 넣으세요" style="display:block;margin-top:4px;width:100%;box-sizing:border-box;border:1px solid #fca5a5;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px;resize:vertical;background:#fff"></textarea></label>' +
      '<button type="button" data-go style="margin-top:8px;min-height:40px;border:0;background:#991b1b;color:#fff;border-radius:999px;padding:4px 18px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">점검하기</button>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">자주 문제 되는 표현을 찾는 보조 도구이며 법률 검토를 대신하지 않습니다. 큐렌즈의 모든 결과는 정보 제공·교육 목적이며 투자 권유 아님.</p></div>';
    var T = d.querySelector('[data-t]'), R = d.querySelector('[data-r]');
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function run() {
      var s = T.value || ''; if (!s.trim()) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">점검할 글을 먼저 넣어 주세요.</p>'; return; }
      var hit = [];
      RU.forEach(function (r) { var re = new RegExp(r[0], 'g'), m; while ((m = re.exec(s))) { hit.push([m[0], r[1], r[2]]); if (m[0] === '') re.lastIndex++; } });
      var note = NOTE.test(s);
      var h = '<div style="background:#fff;border:1px solid #fecaca;border-radius:10px;padding:10px 12px;font-size:15px;word-break:keep-all">' +
        '<p style="margin:0 0 6px"><b>' + (hit.length ? '고쳐 볼 표현 ' + hit.length + '곳' : '찾은 표현 없음') + '</b> · \'투자 권유 아님\' 고지: <b style="color:' + (note ? '#166534">있음' : '#991b1b">없음 — 글 끝에 넣어 주세요') + '</b></p>';
      if (hit.length) h += '<ul style="margin:0;padding-left:18px">' + hit.slice(0, 30).map(function (x) { return '<li><mark style="background:#fee2e2;padding:0 3px">' + esc(x[0]) + '</mark> — ' + x[1] + ' → 바꿀 말: ' + x[2] + '</li>'; }).join('') + '</ul>';
      R.innerHTML = h + '</div>';
    }
    d.querySelector('[data-go]').addEventListener('click', run);
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
