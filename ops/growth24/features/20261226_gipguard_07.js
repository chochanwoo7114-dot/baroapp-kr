    // GIP 보안관 × 인텔리안테크 #7 '까다로운 인증 통과 → 보안 인증 준비 안내' (2026-12-26)
    // 보안 인증을 준비할 때 먼저 갖춰 두면 좋은 기본 6단계를 체크하고 진행률을 보는 준비판. 이 기기에만 저장.
    if (K !== 'gipguard.kr' || document.getElementById('gx-gg-cert')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxGgCert', C = {}; try { C = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { C = {}; }
    var S = [['지킬 자산 목록', '업무 PC·서버·클라우드 계정·고객 자료가 어디에 있는지 한 장 표로 정리합니다.'],
      ['보안 담당자 정하기', '작은 회사라도 보안을 챙길 사람 1명과 대신할 사람 1명을 정해 문서에 적습니다.'],
      ['접근 권한 목록', '누가 어떤 자료·계정을 볼 수 있는지 적고, 퇴사자·외주 계정을 정리한 날짜를 남깁니다.'],
      ['기본 규칙 문서', '비밀번호·백업·사고 대응 규칙을 짧은 문서로 만듭니다(아래 비밀번호 정책 견본 활용).'],
      ['직원 교육 기록', '의심 메일 대처 같은 교육을 하고 날짜·참석자를 기록합니다.'],
      ['점검·개선 기록', '정기 점검 결과와 고친 내용을 날짜별로 모아 둡니다. 심사에서는 “했다는 기록”을 봅니다.']];
    var d = document.createElement('section'); d.id = 'gx-gg-cert'; d.setAttribute('aria-labelledby', 'gx-gg-cert-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gg-cert-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">🏅 보안 인증 준비 첫걸음 6단계</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">어떤 보안 인증이든 심사 전에 기본 문서와 기록이 갖춰져 있어야 합니다. 끝낸 단계를 체크해 진행률을 확인하세요. 인증별 세부 요건은 해당 인증 기관의 공고를 꼭 확인해 주세요.</p>' +
      '<div style="height:10px;background:#e0e7ff;border-radius:99px;overflow:hidden" aria-hidden="true"><div data-bar style="height:100%;width:0;background:#4f46e5;transition:width .3s"></div></div><div data-o aria-live="polite" style="font-size:14px;font-weight:700;margin:6px 0"></div><ol style="list-style:none;padding:0;margin:0">';
    for (var i = 0; i < S.length; i++) h += '<li style="border-top:1px dashed #c7d2fe;padding:8px 0"><label style="display:flex;gap:10px;align-items:flex-start;cursor:pointer;font-size:15px"><input type="checkbox" data-i="' + i + '" style="width:20px;height:20px;margin-top:3px;flex:none"><span><b>' + (i + 1) + '. ' + S[i][0] + '</b><br><span style="font-size:14px;color:#475569">' + S[i][1] + '</span></span></label></li>';
    d.innerHTML = h + '</ol></div>';
    var bx = d.querySelectorAll('input[type=checkbox]');
    function draw() { var n = 0; for (var i = 0; i < bx.length; i++) { bx[i].checked = !!C[i]; if (C[i]) n++; } d.querySelector('[data-bar]').style.width = Math.round(n / S.length * 100) + '%'; d.querySelector('[data-o]').textContent = '준비 ' + n + ' / ' + S.length + ' 단계' + (n === S.length ? ' — 기본 준비를 마쳤습니다. 이제 인증 기관 요건과 하나씩 맞춰 보세요.' : ''); }
    for (var j = 0; j < bx.length; j++) bx[j].addEventListener('change', function () { C[this.getAttribute('data-i')] = this.checked; try { localStorage.setItem(SK, JSON.stringify(C)); } catch (x) {} draw(); });
    draw();
    at.parentNode.insertBefore(d, at);
