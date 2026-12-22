    // 에이전트빌드 독자 시스템 5 '유지보수 점검표' (2026-12-23) — 만든 AI 상담원을 매달 스스로 점검하는 8가지
    // 체크는 달마다 새로 시작하고, 이 기기에만 저장합니다(어디에도 보내지 않음).
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gx-ab-care')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var L = [['가격·영업시간·연락처가 바뀌었으면 상담원 자료도 고쳤다', '틀린 안내는 손님 불만으로 이어지기 쉽습니다'],
      ['이번 달 상담 기록에서 \'답을 못 한 질문\' 5개를 찾아 답을 추가했다', '모르는 질문이 다음 달 자료가 됩니다'],
      ['자주 묻는 질문 10개를 직접 물어 답이 맞는지 확인했다', '사람이 직접 시험해 보는 것이 기본'],
      ['사람 직원에게 넘기는 길(전화·메시지)이 잘 열리는지 확인했다', '상담원이 못 푸는 일은 사람에게'],
      ['상담 기록에 손님 개인정보가 필요 이상 남지 않게 정리했다', '보관 기간과 지우는 날을 정해 두기'],
      ['관리자 계정 비밀번호·접근 권한을 점검했다(퇴사자 정리)', '권한은 필요한 사람에게만'],
      ['새 상품·행사·휴무 안내를 상담원 자료에 넣었다', '행사 끝나면 바로 빼기'],
      ['손님 반응(잘 풀렸다·불편했다)을 한 줄 메모로 남겼다', '다음 달 고칠 점 1가지 정하기']];
    var now = new Date(), M = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2);
    var SK = 'gxAbCare', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    if (S.m !== M) S = { m: M, c: {} };
    var d = document.createElement('section'); d.id = 'gx-ab-care'; d.setAttribute('aria-labelledby', 'gx-ab-care-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0, h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-ab-care-h" style="font-size:18px;margin:0 0 4px;color:#115e59">🛠️ AI 상담원 월간 유지보수 점검표 (' + M + ')</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 8px">상담원은 만든 뒤가 더 중요합니다. 한 달에 한 번, 아래 8가지만 확인해도 틀린 안내와 보안 사고를 줄이는 데 도움이 됩니다. 달이 바뀌면 체크가 새로 시작됩니다.</p><ul style="list-style:none;margin:0;padding:0">';
      for (var i = 0; i < L.length; i++) { if (S.c[i]) n++;
        h += '<li style="background:#fff;border:1px solid #ccfbf1;border-radius:10px;padding:8px 10px;margin:0 0 6px"><label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;font-size:14.5px"><input type="checkbox" data-i="' + i + '"' + (S.c[i] ? ' checked' : '') + ' style="width:20px;height:20px;margin-top:2px;flex:none"><span><b>' + L[i][0] + '</b><br><span style="font-size:13px;color:#64748b">' + L[i][1] + '</span></span></label></li>';
      }
      h += '</ul><b aria-live="polite" style="font-size:14px;color:#115e59">이번 달 점검 ' + n + ' / ' + L.length + (n === L.length ? ' — 이번 달 점검을 마쳤어요.' : '') + '</b>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">혼자 점검이 어렵다면 아래 상담 창구에서 월 유지보수를 상의할 수 있습니다. 체크 표시는 이 기기에만 저장됩니다.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S.c[i] = 1; else delete S.c[i]; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} draw(); });
    at.parentNode.insertBefore(d, at);
