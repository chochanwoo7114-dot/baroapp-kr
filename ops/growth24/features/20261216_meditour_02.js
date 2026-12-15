    // K-메디투어 × 티유게더 #2 '외국인 환자 첫 상담부터 귀국까지 흐름표' + 독자 시스템 3 '입국부터 귀국까지 흐름표' (2026-12-16)
    if (K !== 'gipax.kr/meditour' || document.getElementById('gw-mt-flow')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwMtFlow', S = [];
    try { S = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { S = []; }
    var F = [['첫 문의', '환자가 편한 언어와 연락 수단(메일·메신저)을 확인했다'],
      ['자료 받기', '진료 기록·사진을 받기 전에 개인정보 수집·이용 동의를 받았다'],
      ['원격 상담', '예상 진료 과정과 일정 범위를 환자 언어로 설명했다(결과 단정 없이)'],
      ['비용 안내', '예상 비용 범위와 추가될 수 있는 항목, 결제 방법을 미리 알렸다'],
      ['입국 준비', '비자 등 입국 서류는 해당 기관 안내를 확인하도록 안내했다'],
      ['도착·이동', '공항·숙소·병원 이동 방법과 첫 방문 시간을 정했다'],
      ['내원·통역', '통역이 필요한 시점(상담·동의서·퇴원 설명)을 정해 두었다'],
      ['진료·동의', '시술·진료 동의서를 환자가 이해하는 언어로 설명했다'],
      ['귀국 전', '귀국 후 주의 사항·복용 약·응급 연락처를 문서로 드렸다'],
      ['사후 관리', '귀국 후 연락 일정(예: 1주·1개월)과 담당자를 정했다']];
    var BT = 'min-height:40px;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;';
    var d = document.createElement('div'); d.id = 'gw-mt-flow';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#075985;margin-bottom:4px">🧳 외국인 환자 흐름표 — 첫 문의부터 귀국 후까지 10단계</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">상담 직원이 환자 한 분을 맡을 때 단계별로 체크하세요. 진행 상황은 이 브라우저에만 저장되며, 환자 이름 같은 개인정보는 적지 않습니다.</span>' +
      '<div data-p style="height:8px;background:#e0f2fe;border-radius:999px;overflow:hidden;margin-bottom:8px"><i style="display:block;height:100%;width:0;background:#0284c7"></i></div><ol style="margin:0;padding-left:22px">';
    for (var i = 0; i < F.length; i++) h += '<li style="margin:5px 0"><label style="cursor:pointer"><input type="checkbox" data-s="' + i + '"' + (S[i] ? ' checked' : '') + ' style="width:18px;height:18px;vertical-align:-3px;margin-right:6px"><b>' + F[i][0] + '</b> — ' + F[i][1] + '</label></li>';
    h += '</ol><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="copy" style="' + BT + 'border:1px solid #075985;background:#fff;color:#075985">남은 단계 복사</button><button type="button" data-a="clr" style="' + BT + 'border:1px solid #94a3b8;background:#fff;color:#475569;font-weight:600">새 환자로 초기화</button></div><div data-r style="margin-top:8px;font-size:13.5px;color:#075985;font-weight:700" aria-live="polite"></div></div>';
    d.innerHTML = h;
    function upd() {
      var c = d.querySelectorAll('[data-s]'), n = 0; S = [];
      for (var i = 0; i < c.length; i++) { S[i] = c[i].checked ? 1 : 0; n += S[i]; }
      d.querySelector('[data-p] i').style.width = (n * 10) + '%';
      var nx = -1; for (var j = 0; j < c.length; j++) if (!c[j].checked) { nx = j; break; }
      d.querySelector('[data-r]').textContent = n + '/10 단계 완료' + (nx >= 0 ? ' · 다음: ' + F[nx][0] : ' · 모든 단계를 마쳤습니다');
      try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {}
    }
    d.addEventListener('change', upd);
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      var c = d.querySelectorAll('[data-s]');
      if (a === 'clr') { for (var i = 0; i < c.length; i++) c[i].checked = false; upd(); }
      else if (a === 'copy') { var o = []; for (var j = 0; j < c.length; j++) if (!c[j].checked) o.push('- ' + F[j][0] + ': ' + F[j][1]); try { navigator.clipboard.writeText('[외국인 환자 남은 단계]\n' + (o.join('\n') || '- 모두 완료')); ev.target.textContent = '복사했습니다'; } catch (x) {} }
    });
    upd();
    g.parentNode.insertBefore(d, g.nextSibling);
