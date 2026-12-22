    // GIP-AITX 독자 시스템 9 'AI 비용 계산기' + × 리벨리온 #9 '적은 비용으로 쓰는 AI 구성' (2026-12-23)
    // 요금은 회사가 직접 넣습니다(기본값·예시 요금 없음 — 지어낸 숫자 없음). 입력값은 이 기기에만 저장합니다.
    if (K !== 'gipax.kr' || document.getElementById('gx-ax-cost')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var F = [['n', '쓰는 사람 수(명)'], ['p', '1인당 월 구독료(원)'], ['u', '추가 사용료·월(원, 없으면 0)'], ['o', '처음 한 번 드는 설정·교육비(원)'], ['hr', '한 달에 줄어드는 시간(시간, 예상)'], ['w', '시간당 인건비(원)']];
    var TIP = ['꼭 매일 쓰는 사람만 유료 자리를 주고, 나머지는 무료 요금제로 시작', '무료·체험 기간에 시범 과제 1개로 먼저 써 보기', '같은 기능 도구가 두 개 이상이면 하나로 정리', '연간 결제·팀 요금제 조건을 공급사 안내에서 비교', '사용량 상한(월 한도)을 정해 두고 매달 확인', '한 달 써 보고 실제로 줄어든 시간을 기록해 계속 쓸지 결정'];
    var SK = 'gxAxCost', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = 'gx-ax-cost'; d.setAttribute('aria-labelledby', 'gx-ax-cost-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px';
    var h = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ax-cost-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">🧮 AI 비용 계산기 — 적게 쓰고 크게 얻는 구성</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">견적서나 공급사 안내에 있는 요금을 넣으면 한 달·첫해 비용과 1인당 비용을 계산합니다. 줄어드는 시간을 넣으면 인건비로 바꿔 나란히 보여 드립니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">';
    for (var i = 0; i < F.length; i++) h += '<label style="font-size:12.5px;color:#475569">' + F[i][1] + '<input data-k="' + F[i][0] + '" type="number" min="0" inputmode="numeric" value="' + (S[F[i][0]] === undefined ? '' : S[F[i][0]]) + '" style="' + IN + '"></label>';
    h += '</div><div id="gx-ax-cost-out" aria-live="polite" style="margin-top:10px"></div>' +
      '<details style="margin-top:8px;background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 12px"><summary style="cursor:pointer;font-weight:700;color:#1e3a8a;min-height:32px">💡 적은 비용으로 쓰는 AI 구성 6가지</summary><ol style="margin:6px 0 0;padding-left:20px;font-size:14px">';
    for (var j = 0; j < TIP.length; j++) h += '<li>' + TIP[j] + '</li>';
    h += '</ol></details><div style="margin-top:6px;font-size:12.5px;color:#64748b">계산은 입력한 숫자로만 합니다. 세금·환율·요금 변경은 반영하지 않으니 공급사 견적을 함께 확인하세요. 입력값은 이 기기에만 저장됩니다.</div></div>';
    d.innerHTML = h;
    function won(v) { return Math.round(v).toLocaleString('ko-KR') + '원'; }
    function calc() {
      var n = +S.n || 0, p = +S.p || 0, u = +S.u || 0, o = +S.o || 0, hr = +S.hr || 0, w = +S.w || 0, m = n * p + u, out = d.querySelector('#gx-ax-cost-out');
      if (!m && !o) { out.innerHTML = '<span style="font-size:13.5px;color:#64748b">사람 수와 1인당 월 구독료부터 넣어 보세요.</span>'; return; }
      var r = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px">' +
        '<div style="background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 10px"><span style="font-size:12.5px;color:#64748b">한 달 비용</span><br><b style="font-size:17px;color:#1e3a8a">' + won(m) + '</b></div>' +
        '<div style="background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 10px"><span style="font-size:12.5px;color:#64748b">첫해 비용(12달+처음 비용)</span><br><b style="font-size:17px;color:#1e3a8a">' + won(m * 12 + o) + '</b></div>' +
        '<div style="background:#fff;border:1px solid #bfdbfe;border-radius:10px;padding:8px 10px"><span style="font-size:12.5px;color:#64748b">1인당 한 달</span><br><b style="font-size:17px;color:#1e3a8a">' + (n ? won(m / n) : '-') + '</b></div></div>';
      if (hr && w) { var v = hr * w; r += '<p style="margin:8px 0 0;font-size:14px">줄어드는 시간을 인건비로 바꾸면 한 달 <b>' + won(v) + '</b> — 한 달 비용과 ' + (v >= m ? '<b style="color:#047857">같거나 더 큽니다</b>.' : '<b style="color:#b45309">아직 작습니다</b>. 아래 구성 팁으로 비용을 줄이거나 시범 과제를 바꿔 보세요.') + ' (예상 시간 기준, 실제 효과는 써 본 뒤 기록으로 확인)</p>'; }
      out.innerHTML = r;
    }
    calc();
    d.addEventListener('input', function (ev) { var t = ev.target; if (!t || !t.getAttribute('data-k')) return; var k = t.getAttribute('data-k'); if (t.value === '') delete S[k]; else S[k] = Math.max(0, +t.value || 0); try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} calc(); });
    at.parentNode.insertBefore(d, at);
