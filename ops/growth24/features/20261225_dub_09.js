    // 다국어 영상 × 야놀자 #9 '자동화로 비용 절감 → 더빙 비용 비교 안내' (2026-12-25)
    // 받은 견적(분당 비용)을 직접 넣으면 두 방식의 총비용과 차이를 계산합니다. 기본값·GIP 요금 없음(가격 안내는 그대로).
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/dub' || document.getElementById('gx-db-cost')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var d = document.createElement('section'); d.id = 'gx-db-cost'; d.setAttribute('aria-labelledby', 'gx-db-cost-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var I = [['m', '영상 길이(분)'], ['l', '언어 수'], ['a', '방식 A 분당 비용(원) — 예: 성우 더빙 견적'], ['b', '방식 B 분당 비용(원) — 예: AI 더빙 견적'], ['r', '방식 B 사람 검수 비용(원, 언어당·없으면 0)']];
    var h = '<div style="border:1px solid #93c5fd;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-db-cost-h" style="font-size:18px;margin:0 0 4px;color:#1e40af">🧮 더빙 비용 비교 계산기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">받으신 견적 숫자를 넣으면 두 방식의 총비용을 나란히 계산합니다. 미리 들어 있는 가격은 없습니다. 입력값은 저장하지 않습니다.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px">';
    for (var i = 0; i < I.length; i++) h += '<label style="font-size:14px;font-weight:700">' + I[i][1] + '<input type="number" inputmode="decimal" min="0" data-f="' + I[i][0] + '" style="display:block;width:100%;box-sizing:border-box;min-height:42px;border:1px solid #cbd5e1;border-radius:8px;padding:6px 10px;font:inherit;font-size:15px;margin-top:2px"></label>';
    h += '</div><div data-o aria-live="polite" style="margin-top:10px;font-size:15px"></div></div>';
    d.innerHTML = h;
    function v(k) { var x = parseFloat(d.querySelector('[data-f="' + k + '"]').value); return isFinite(x) && x >= 0 ? x : NaN; }
    function won(x) { return Math.round(x).toLocaleString('ko-KR') + '원'; }
    function calc() {
      var m = v('m'), l = v('l'), a = v('a'), b = v('b'), r = v('r'); if (!isFinite(r)) r = 0; var o = d.querySelector('[data-o]');
      if (!(m > 0 && l > 0 && isFinite(a) && isFinite(b))) { o.innerHTML = '<span style="color:#64748b">영상 길이·언어 수·두 방식의 분당 비용을 넣어 주세요.</span>'; return; }
      var A = m * l * a, B = m * l * b + l * r, df = A - B;
      o.innerHTML = '방식 A 총비용 <b>' + won(A) + '</b> · 방식 B 총비용 <b>' + won(B) + '</b><br>' + (df === 0 ? '두 방식의 비용이 같습니다.' : (df > 0 ? '방식 B가 ' : '방식 A가 ') + '<b style="color:#1e40af">' + won(Math.abs(df)) + '</b> 적게 듭니다.') +
        '<br><span style="font-size:13px;color:#64748b">비용만이 아니라 감정 표현·입 모양 맞춤·목소리 사용 허락(라이선스)도 함께 비교하세요.</span>';
    }
    d.addEventListener('input', calc); calc();
    at.parentNode.insertBefore(d, at);
