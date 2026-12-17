    // GIP 보안관 다음 단계 아이디어 '보안 자가 점검 10문항' — 10문항 체크로 우리 회사 보안 상태 확인 (2026-12-18)
    // 리뉴얼 레이어(gip-renew.js)가 gw-·gip-growth 를 정리하므로 id 는 gg- 로 두고, 성장 상자가 없으면 이용 안내 상자 앞에 붙입니다.
    if (K !== 'gipguard.kr' || document.getElementById('gg-self10')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at) return;
    var Q = ['모든 업무 계정(메일·관리자·클라우드)에 2단계 인증을 켜 두었다', '퇴사자·외주 계정은 일이 끝나는 날 바로 막는다',
      '중요한 자료를 회사 밖(외장 저장장치·클라우드)에 따로 백업하고, 되살려 본 적이 있다', 'PC·서버·공유기의 운영체제와 프로그램을 최신으로 업데이트한다',
      '관리자 비밀번호를 처음 설정값 그대로 쓰지 않는다', '직원이 의심스러운 메일·문자 대처법을 안내받았다',
      '고객 개인정보가 어디에 있고 누가 볼 수 있는지 알고 있다', '모든 업무 PC에 백신·보안 프로그램이 켜져 있다',
      '회사 업무용 와이파이와 손님용 와이파이를 나눠 쓴다', '해킹이 의심될 때 누구에게 먼저 알릴지 정해 두었다'];
    var d = document.createElement('section'); d.id = 'gg-self10'; d.setAttribute('aria-labelledby', 'gg-self10-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gg-self10-h" style="font-size:18px;margin:0 0 4px;color:#14532d">보안 자가 점검 10문항</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">해당하는 항목에 체크해 보세요. 입력한 내용은 이 화면에서만 계산되고 어디에도 보내지지 않습니다.</p>' +
      '<ol style="list-style:none;margin:0;padding:0;display:grid;gap:6px">' + Q.map(function (q, i) {
        return '<li><label style="display:flex;gap:10px;align-items:flex-start;font-size:15px;cursor:pointer;min-height:24px"><input type="checkbox" data-gg="1" style="width:20px;height:20px;margin-top:2px;flex:0 0 auto"><span>' + (i + 1) + '. ' + q + '</span></label></li>';
      }).join('') + '</ol>' +
      '<p id="gg-self10-r" role="status" aria-live="polite" style="font-size:15px;font-weight:700;margin:12px 0 4px">체크한 항목: 0 / 10</p>' +
      '<p style="font-size:13px;color:#64748b;margin:0">간단한 자가 점검이며 실제 보안 수준을 판정하거나 사고가 없음을 약속하지 않습니다. 빠진 항목이 있다면 <a href="#gg-ask" style="color:#15803D;font-weight:800">무료 점검 신청</a>으로 함께 살펴볼 수 있습니다.</p></div>';
    at.parentNode.insertBefore(d, at);
    var r = d.querySelector('#gg-self10-r');
    d.addEventListener('change', function () {
      var n = d.querySelectorAll('input[data-gg]:checked').length;
      r.textContent = '체크한 항목: ' + n + ' / 10 — ' + (n >= 8 ? '기본은 잘 갖추셨습니다. 빠진 항목만 채워 보세요.' : n >= 5 ? '절반 이상 갖추셨습니다. 빠진 항목부터 하나씩 보완해 보세요.' : '기본 항목부터 먼저 점검해 보시길 권합니다.');
    });
