// 원본 보관용 — 실제 실행은 shared/gip-hub.js gx1224c()
  // 3-1 업그레이드(2026-12-24): 크리에이터스쿨(경력 책방) '책·강의·전자책 경로' — 같은 경력이 세 상품이 되는 길 그림(예시, 숫자 없음)
  function gx1224c() {
    try {
    if (HK !== 'gipax.kr/creator' || document.getElementById('gx-cr-path')) return;
    var g = document.getElementById('gip-cross') || document.getElementById('ask') || document.querySelector('footer'); if (!g || g.offsetParent === null && g.tagName !== 'FOOTER') g = document.querySelector('footer'); if (!g) return;
    var P = [['책', '경력 정리 → 목차 → 원고 → 출간 상담', '경험을 처음부터 끝까지 한 권으로 묶습니다.'],
      ['강의', '목차의 장마다 한 강 → 실습 자료 → 수강생 질문 정리', '책의 장을 그대로 강의 차시로 씁니다.'],
      ['전자책', '가장 반응 좋은 장 → 짧은 실전서 → 내 채널에서 판매', '작게 먼저 내고 반응을 보며 키웁니다.']];
    var d = document.createElement('section'); d.id = 'gx-cr-path'; d.setAttribute('aria-labelledby', 'gx-cr-path-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 24px;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cr-path-h" style="font-size:18px;margin:0 0 4px">책·강의·전자책 경로: 같은 경력, 세 갈래 상품</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">하나의 경력 정리에서 출발해 세 가지 상품으로 나누는 예시입니다. 순서와 범위는 상담에서 함께 정합니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px">' + P.map(function (x) {
        return '<div style="flex:1 1 240px;min-width:0;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;background:#f8fafc">' +
          '<h3 style="font-size:16px;margin:0 0 6px">' + x[0] + '</h3><p style="font-size:14px;margin:0 0 6px;font-weight:700;color:#1e3a8a">' + x[1] + '</p>' +
          '<p style="font-size:14px;margin:0;color:#334155">' + x[2] + '</p></div>';
      }).join('') + '</div></div>';
    g.parentNode.insertBefore(d, g);
    } catch (x) {}
  }
