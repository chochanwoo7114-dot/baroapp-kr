    // 정책자금 다음 단계 아이디어 '자금 종류 한 장 표' — 융자·보증·출연금 차이를 한 표로 (2026-12-17)
    if (K !== 'policyfund.co.kr' || document.getElementById('gw-pf-kinds')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var R = [['융자(직접·대리대출)', '정부·공공기관 자금을 빌림', '갚아야 함(이자 있음)', '시설·운전 자금이 당장 필요할 때'],
      ['보증', '보증기관 보증서로 은행에서 대출', '갚아야 함(보증료 별도)', '담보가 부족해 은행 대출이 어려울 때'],
      ['출연금·보조금', '사업 목적에 맞게 지원금을 받음', '원칙적으로 갚지 않음(정산·의무 사항 있음)', '연구개발·사업화 등 정해진 과제를 할 때']];
    var d = document.createElement('div'); d.id = 'gw-pf-kinds';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<section aria-labelledby="gw-pf-kinds-h" style="border:1px solid #dbe3ef;border-radius:14px;padding:16px;background:#fff">'
      + '<h2 id="gw-pf-kinds-h" style="font-size:18px;margin:0 0 4px">자금 종류 한 장 표</h2>'
      + '<p style="font-size:14px;color:#475569;margin:0 0 10px">융자·보증·출연금은 갚는 방식이 다릅니다. 세부 조건은 해당 공고문에서 꼭 확인하세요.</p>'
      + '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px;min-width:520px"><thead><tr>'
      + ['종류', '받는 방식', '갚나요?', '이럴 때 살펴보기'].map(function (t) { return '<th scope="col" style="text-align:left;padding:8px;border-bottom:2px solid #cbd5e1;background:#f8fafc">' + t + '</th>'; }).join('')
      + '</tr></thead><tbody>'
      + R.map(function (r) { return '<tr>' + r.map(function (c, i) { return (i ? '<td' : '<th scope="row"') + ' style="text-align:left;padding:8px;border-bottom:1px solid #e2e8f0;vertical-align:top">' + c + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('')
      + '</tbody></table></div><p style="font-size:13px;color:#64748b;margin:8px 0 0">일반 안내이며 개별 자금의 승인·한도를 약속하지 않습니다.</p></section>';
    d.innerHTML = h; g.parentNode.insertBefore(d, g.nextSibling);
