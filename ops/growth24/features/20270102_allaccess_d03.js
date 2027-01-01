    // ALL-ACCESS 독자 시스템 3 '구독 가치 계산기(얼마나 쓰면 이득인가)' + 강점 2 '단순한 화면 — 예약까지 3단계' (2027-01-02)
    // 지금 따로 쓰는 돈(책·뉴스·교육 앱·업무 도구 등)을 사용자가 직접 적으면 월·연 합계를 내고, 사용자가 적은 '생각하는 월 요금'과 비교함.
    // ALL-ACCESS 요금은 아직 정해지지 않았으므로 이 도구는 어떤 요금도 제시하지 않음(지어낸 숫자 금지). 입력은 이 기기에만 저장, 전송 없음.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS' || document.getElementById('gx-aa-calc')) return;
    var at = document.getElementById('gx-aa-vote') || document.getElementById('gx-aa-pick') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var ROWS = [['b', '책·전자책 구입'], ['n', '뉴스·경제 정보 구독'], ['e', '아이 경제 교육·학습 앱'], ['w', 'AI·업무 도구'], ['x', '그 밖의 비슷한 구독']];
    var SK = 'gx-aa-calc-v1', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function n(v) { v = String(v || '').replace(/[^0-9]/g, ''); return v ? Math.min(99999999, parseInt(v, 10)) : 0; }
    function w(v) { return v.toLocaleString('ko-KR') + '원'; }
    var ip = 'min-height:42px;border:1px solid #c7d2fe;border-radius:10px;padding:4px 10px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var d = document.createElement('section'); d.id = 'gx-aa-calc'; d.setAttribute('aria-labelledby', 'gx-aa-calc-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var rows = ROWS.map(function (r) { return '<label style="display:block;font-size:14px">' + r[1] + ' (한 달)<input type="text" inputmode="numeric" maxlength="9" data-k="' + r[0] + '" placeholder="0" style="' + ip + '"></label>'; }).join('');
    d.innerHTML = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-aa-calc-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">구독 가치 계산기 — 지금 따로 쓰는 돈부터 적어 보세요</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">ALL-ACCESS 요금은 아직 정해지지 않았습니다. 그래서 이 계산기는 요금을 말하지 않고, <b>내가 지금 따로 내는 돈</b>과 <b>내가 적정하다고 생각하는 월 요금</b>을 나란히 놓아 봅니다. 적은 숫자는 이 기기에만 저장됩니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">' + rows + '</div>' +
      '<label style="display:block;font-size:14px;margin-top:8px">내가 생각하는 통합 구독 적정 월 요금(선택)<input type="text" inputmode="numeric" maxlength="9" data-k="p" placeholder="비워 두어도 됩니다" style="' + ip + '"></label>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<ol style="margin:12px 0 0;padding:10px 12px 10px 30px;background:#fff;border:1px solid #c7d2fe;border-radius:10px;font-size:14px">' +
      '<li><b>혜택 담기</b> — 위 설계기에서 쓸 홈만 고르기' + (document.getElementById('gx-aa-pick') ? ' <a href="#gx-aa-pick" style="color:#3730a3">바로 가기</a>' : '') + '</li>' +
      '<li><b>가치 계산</b> — 이 상자에서 지금 쓰는 돈 확인</li>' +
      '<li><b>사전 예약</b> — 오픈 알림을 받을 예약 남기기' + (document.getElementById('f') ? ' <a href="#f" style="color:#3730a3">예약 칸으로</a>' : '') + '</li></ol>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">예약까지 3단계면 충분합니다. 결제는 아직 열리지 않았으며, 요금이 공개되면 이 합계와 직접 비교해 보세요.</p></div>';
    var R = d.querySelector('[data-r]');
    function draw() {
      var sum = 0, cnt = 0; ROWS.forEach(function (r) { var v = n(S[r[0]]); if (v) { sum += v; cnt++; } });
      var p = n(S.p);
      if (!sum) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">한 칸 이상 적으면 합계가 나타납니다.</p>'; return; }
      var h = '<div style="background:#fff;border:1px solid #c7d2fe;border-radius:10px;padding:10px 12px;font-size:15px;word-break:keep-all">' +
        '<p style="margin:0">지금 따로 쓰는 돈(' + cnt + '가지): <b>한 달 ' + w(sum) + '</b> · 1년이면 <b>' + w(sum * 12) + '</b></p>';
      if (p) {
        var diff = sum - p;
        h += '<p style="margin:6px 0 0">내가 적은 적정 요금 ' + w(p) + '과 비교하면 ' + (diff > 0 ? '한 달 <b style="color:#166534">' + w(diff) + '</b> 덜 쓰는 셈입니다(1년 ' + w(diff * 12) + ').' : diff === 0 ? '지금 쓰는 돈과 같습니다.' : '지금보다 한 달 <b style="color:#991b1b">' + w(-diff) + '</b> 더 드는 셈입니다. 담을 혜택을 다시 골라 보세요.') + '</p>';
      }
      h += '<p style="margin:6px 0 0;font-size:13px;color:#64748b">실제로 혜택을 얼마나 쓰느냐에 따라 달라집니다. 안 쓰는 구독은 합계에서 빼고 보세요.</p></div>';
      R.innerHTML = h;
    }
    Array.prototype.forEach.call(d.querySelectorAll('[data-k]'), function (el) {
      var k = el.getAttribute('data-k'); if (S[k]) el.value = n(S[k]).toLocaleString('ko-KR');
      el.addEventListener('input', function () { S[k] = n(el.value); save(); draw(); });
      el.addEventListener('blur', function () { el.value = S[k] ? n(S[k]).toLocaleString('ko-KR') : ''; });
    });
    draw();
    at.parentNode.insertBefore(d, at.nextSibling);
