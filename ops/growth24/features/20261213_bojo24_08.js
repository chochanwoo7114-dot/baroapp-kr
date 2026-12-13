    // 보조24 × 당근 #8 '안전한 거래 문화' → 지원금 사칭·보이스피싱 주의 안내
    if (K !== 'bojo24.co.kr' || document.getElementById('gw-bojo-safe')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var d = document.createElement('div'); d.id = 'gw-bojo-safe';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fca5a5;background:#fef2f2;border-radius:14px;padding:14px 16px;color:#7f1d1d;line-height:1.65;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;margin-bottom:4px">⚠ 지원금 사칭 문자·전화 주의</b>' +
      '정부 지원금은 문자 속 링크로 신청받지 않으며, 신청 전에 수수료·계좌 비밀번호·카드 번호를 요구하지 않습니다. 의심되면 통화를 끊고 <b>경찰청 112</b> 또는 <b>금융감독원 1332</b>에 확인하세요. 실제 신청은 정부24·복지로·해당 기관 누리집에서만 하세요.</div>';
    g.parentNode.insertBefore(d, g.nextSibling);
