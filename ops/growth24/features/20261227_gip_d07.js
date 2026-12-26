    // GIP 지주 독자 시스템 7 '가족 단위 묶음 안내(부모·자녀·사업)' (2026-12-27)
    // 우리 집 구성원을 고르면 사람마다 맞는 GIP 홈과 '이번 주 한 가지'를 묶어 보여 줌. 고른 항목만 이 기기에 저장, 이름·나이는 묻지 않음.
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-gip-fam')) return;
    var at = document.getElementById('gx-gip-eco') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var R = [
      ['w', '직장인(나·배우자)', [['인텔코어', 'https://intelcore.kr/', '출근길에 경제 뉴스 한 건을 네 갈래로 읽기'], ['바로앱', 'https://baroapp.kr/', '월급·대출 계산을 설치 없이 바로 해 보기']]],
      ['p', '부모님(은퇴 전후)', [['보조24', 'https://bojo24.co.kr/', '나이·상황에 맞는 지원금이 있는지 함께 조회하기'], ['바로앱', 'https://baroapp.kr/', '생활비 계산을 큰 글씨로 같이 해 보기']]],
      ['c', '초등학생 자녀', [['키즈머니', 'https://kidsmoneyai.com/', '나이에 맞춘 용돈·경제 이야기 한 편 같이 읽기'], ['핀게임', 'https://fingame.kr/', '게임으로 저축·소비 개념 익히기']]],
      ['t', '중·고등학생 자녀', [['핀게임', 'https://fingame.kr/', '게임으로 금리·물가 개념 익히기'], ['인텔코어', 'https://intelcore.kr/', '경제 용어 30초 설명 세 개 함께 읽기']]],
      ['b', '가게·회사 운영', [['정책자금', 'https://policyfund.co.kr/', '정책자금 자격 진단 받아 보기'], ['비즈오토', 'https://bizauto.co.kr/', '반복 업무 하나를 자동화 후보로 적기'], ['GIP 보안관', 'https://gipguard.kr/', '가게 계정 비밀번호 규칙 점검하기']]]
    ];
    var SK = 'gxGipFam', on = []; try { on = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { on = []; }
    var d = document.createElement('section'); d.id = 'gx-gip-fam'; d.setAttribute('aria-labelledby', 'gx-gip-fam-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gip-fam-h" style="font-size:18px;margin:0 0 4px;color:#14532d">우리 가족 GIP 묶음 안내</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">우리 집에 해당하는 사람을 모두 고르세요. 사람마다 들를 곳과 이번 주에 해 볼 한 가지를 묶어 드립니다. 이름·나이는 묻지 않습니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">';
    R.forEach(function (x) { h += '<label style="display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:4px 12px;border:1px solid #86efac;border-radius:999px;background:#fff;font-size:14px;cursor:pointer"><input type="checkbox" value="' + x[0] + '"' + (on.indexOf(x[0]) >= 0 ? ' checked' : '') + '> ' + x[1] + '</label>'; });
    h += '</div><div data-r aria-live="polite"></div></div>';
    d.innerHTML = h;
    var r = d.querySelector('[data-r]');
    function draw() {
      var o = '', n = 0;
      R.forEach(function (x) {
        if (on.indexOf(x[0]) < 0) return; n++;
        o += '<div style="background:#fff;border:1px solid #bbf7d0;border-radius:10px;padding:10px 12px;margin-bottom:8px;min-width:0"><b style="color:#14532d">' + x[1] + '</b><ul style="margin:4px 0 0;padding-left:18px">';
        x[2].forEach(function (y) { o += '<li style="word-break:keep-all"><a href="' + y[1] + '" style="font-weight:700;color:#1d4ed8">' + y[0] + '</a> — 이번 주 한 가지: ' + y[2] + '</li>'; });
        o += '</ul></div>';
      });
      r.innerHTML = n ? o + '<p style="font-size:12.5px;color:#64748b;margin:0">고른 항목은 이 브라우저에만 저장됩니다. 가족이 함께 볼 때는 화면을 그대로 보여 주세요.</p>' : '<p style="font-size:14px;color:#475569;margin:0">한 명 이상 고르면 묶음 안내가 나타납니다.</p>';
    }
    d.addEventListener('change', function () {
      on = [].map.call(d.querySelectorAll('input[type=checkbox]:checked'), function (c) { return c.value; });
      try { localStorage.setItem(SK, JSON.stringify(on)); } catch (x) {} draw();
    });
    draw();
    if (at.id === 'gx-gip-eco') at.parentNode.insertBefore(d, at.nextSibling); else at.parentNode.insertBefore(d, at);
