    // 뷰티수출관 독자 시스템 7 '해외 판매가 계산기' (2026-12-17) — 숫자는 모두 사용자가 넣음(기본값 없음)
    if (K !== 'gipax.kr/kbeauty' || document.getElementById('gw-kb-price')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var F = [['c', '제품 원가(개당, 원)'], ['l', '개당 물류·포장비(원)'], ['x', '환율(외화 1단위 = 몇 원)'], ['t', '관세·수입 세금(%)'], ['f', '판매 수수료(%)'], ['a', '광고·할인 예산(%)'], ['m', '목표 이익률(%)']];
    var d = document.createElement('div'); d.id = 'gw-kb-price';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #a5b4fc;background:#eef2ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#3730a3;margin-bottom:4px">💱 해외 판매가 계산기</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">내 숫자를 넣으면 목표 이익을 남기기 위한 해외 판매가를 계산합니다. 수수료·세율은 판매처와 나라마다 다르니 실제 값을 확인해 넣으세요.</span>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">';
    for (var i = 0; i < F.length; i++) h += '<label style="font-size:13px;color:#334155;min-width:0">' + F[i][1] + '<input data-f="' + F[i][0] + '" type="number" inputmode="decimal" min="0" step="any" style="display:block;width:100%;box-sizing:border-box;min-height:40px;margin-top:2px;border:1px solid #a5b4fc;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px"></label>';
    h += '</div><button type="button" data-a="go" style="margin-top:10px;min-height:40px;border:0;background:#3730a3;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">판매가 계산</button><div data-r style="margin-top:10px" aria-live="polite"></div>' +
      '<div style="margin-top:8px;font-size:12.5px;color:#64748b">계산식: (원가+물류비)×(1+관세%) ÷ (1−수수료%−광고%−이익률%) ÷ 환율. 부가세·환율 변동·반품 비용은 따로 고려하세요. 참고용 계산이며 세무·관세 자문이 아닙니다.</div></div>';
    d.innerHTML = h;
    function n(k) { var v = parseFloat(d.querySelector('[data-f="' + k + '"]').value); return isNaN(v) ? null : v; }
    function f(v, p) { return v.toLocaleString('ko-KR', { maximumFractionDigits: p }); }
    d.addEventListener('click', function (ev) {
      if (!ev.target.getAttribute || ev.target.getAttribute('data-a') !== 'go') return;
      var r = d.querySelector('[data-r]'), c = n('c'), l = n('l') || 0, x = n('x'), t = n('t') || 0, fe = n('f') || 0, a = n('a') || 0, m = n('m') || 0;
      if (c === null || !x || x <= 0) { r.innerHTML = '<span style="color:#b91c1c">제품 원가와 환율을 넣어 주세요.</span>'; return; }
      var den = 1 - (fe + a + m) / 100;
      if (den <= 0.05) { r.innerHTML = '<span style="color:#b91c1c">수수료·광고·이익률 합이 너무 큽니다(95% 미만으로 조정).</span>'; return; }
      var base = (c + l) * (1 + t / 100), won = base / den, fx = won / x;
      r.innerHTML = '<div style="padding:10px 12px;background:#fff;border:1px solid #c7d2fe;border-radius:10px">' +
        '<b style="font-size:17px;color:#3730a3">권장 판매가 약 ' + f(fx, 2) + ' (외화) · ' + f(Math.round(won), 0) + '원</b>' +
        '<div style="margin-top:4px;font-size:13.5px">들어가는 비용(관세 포함) ' + f(Math.round(base), 0) + '원 · 수수료 ' + f(Math.round(won * fe / 100), 0) + '원 · 광고 ' + f(Math.round(won * a / 100), 0) + '원 · 남는 이익 ' + f(Math.round(won * m / 100), 0) + '원</div></div>';
    });
    g.parentNode.insertBefore(d, g.nextSibling);
