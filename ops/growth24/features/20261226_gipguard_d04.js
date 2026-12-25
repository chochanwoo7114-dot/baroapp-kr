    // GIP 보안관 독자 시스템 4 '비밀번호 정책 견본' (2026-12-26)
    // 회사 이름과 몇 가지 선택만 하면 사내 비밀번호 정책 문서 견본을 만들어 복사·내려받기(.txt). 실제 비밀번호는 입력받지 않음. 서버 전송 없음.
    if (K !== 'gipguard.kr' || document.getElementById('gx-gg-pw')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var d = document.createElement('section'); d.id = 'gx-gg-pw'; d.setAttribute('aria-labelledby', 'gx-gg-pw-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var sel = 'min-height:40px;border:1px solid #cbd5e1;border-radius:8px;padding:4px 8px;font:inherit;font-size:15px;max-width:100%;box-sizing:border-box';
    d.innerHTML = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gg-pw-h" style="font-size:18px;margin:0 0 4px;color:#166534">🔑 우리 회사 비밀번호 정책 견본 만들기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">몇 가지만 고르면 직원에게 바로 나눠 줄 수 있는 정책 문서 견본이 만들어집니다. 회사 상황에 맞게 고쳐 쓰세요. 실제 비밀번호는 어디에도 적지 마세요.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;font-size:14px">' +
      '<label>회사 이름(선택)<br><input data-k="co" maxlength="40" placeholder="예) ○○상사" style="' + sel + ';width:100%"></label>' +
      '<label>비밀번호 최소 길이<br><select data-k="len" style="' + sel + '"><option>10</option><option selected>12</option><option>14</option><option>16</option></select> 자 이상</label>' +
      '<label>2단계 인증 적용 범위<br><select data-k="mfa" style="' + sel + '"><option value="all">모든 업무 계정</option><option value="adm">관리자·메일·클라우드 계정</option></select></label>' +
      '<label>비밀번호 바꾸는 때<br><select data-k="chg" style="' + sel + '"><option value="leak">유출이 의심될 때 즉시</option><option value="90">90일마다 + 유출 의심 시 즉시</option></select></label></div>' +
      '<label style="display:flex;gap:8px;align-items:center;margin-top:10px;font-size:14px"><input type="checkbox" data-k="pm" checked style="width:20px;height:20px">회사가 정한 비밀번호 관리 프로그램 사용을 권장</label>' +
      '<textarea data-out rows="10" readonly aria-label="정책 견본" style="width:100%;box-sizing:border-box;margin-top:10px;border:1px solid #cbd5e1;border-radius:8px;padding:8px;font:inherit;font-size:14px;background:#fff"></textarea>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="cp" style="min-height:44px;border:0;background:#15803d;color:#fff;border-radius:999px;padding:8px 20px;font:inherit;font-size:15px;font-weight:800;cursor:pointer">견본 복사</button>' +
      '<button type="button" data-a="dl" style="min-height:44px;border:1px solid #86efac;background:#fff;color:#166534;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer">텍스트 파일로 받기</button></div><div data-o aria-live="polite" style="font-size:14px;color:#166534;margin-top:6px"></div></div>';
    function v(k) { var el = d.querySelector('[data-k="' + k + '"]'); return el.type === 'checkbox' ? el.checked : el.value.trim(); }
    function make() {
      var co = v('co') || '우리 회사', r = [co + ' 비밀번호 정책 (견본)', '', '1. 적용 대상: ' + co + '의 모든 직원·외주 인력이 쓰는 업무 계정',
        '2. 길이: 비밀번호는 ' + v('len') + '자 이상으로 하고, 외우기 쉬운 여러 단어 조합을 권장합니다.',
        '3. 재사용 금지: 개인 계정과 같은 비밀번호, 이전에 쓴 비밀번호를 다시 쓰지 않습니다.',
        '4. 2단계 인증: ' + (v('mfa') === 'all' ? '모든 업무 계정' : '관리자 계정·업무 메일·클라우드 계정') + '에 2단계 인증을 켭니다.',
        '5. 바꾸는 때: ' + (v('chg') === '90' ? '90일마다 바꾸고, 유출이 의심되면 즉시 바꿉니다.' : '유출이 의심되거나 기기를 잃어버렸을 때 즉시 바꿉니다.'),
        '6. 공유 금지: 비밀번호를 메신저·메일·메모지로 전달하거나 모니터에 붙여 두지 않습니다.',
        '7. 처음 설정값 변경: 공유기·복합기·관리 화면의 처음 비밀번호는 설치 당일 바꿉니다.',
        '8. 퇴사·계약 종료: 일이 끝나는 날 계정을 막고, 함께 쓰던 비밀번호를 바꿉니다.'];
      if (v('pm')) r.push('9. 관리 프로그램: 회사가 정한 비밀번호 관리 프로그램에 저장하고, 브라우저 자동 저장은 업무 계정에 쓰지 않습니다.');
      r.push('', '신고: 비밀번호 유출이 의심되면 보안 담당자에게 바로 알립니다. 알린 사람에게 불이익을 주지 않습니다.', '시행일: ____년 __월 __일   보안 담당자: ________');
      d.querySelector('[data-out]').value = r.join('\n');
    }
    d.addEventListener('input', make); d.addEventListener('change', make);
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return; var a = b.getAttribute('data-a'), o = d.querySelector('[data-o]'), t = d.querySelector('[data-out]').value;
      if (a === 'cp') { try { navigator.clipboard.writeText(t); o.textContent = '복사했습니다.'; } catch (x) { o.textContent = '복사가 막혀 있어요. 글 상자를 길게 눌러 직접 복사해 주세요.'; } }
      else if (a === 'dl') { try { var u = URL.createObjectURL(new Blob(['\ufeff' + t], { type: 'text/plain;charset=utf-8' })), l = document.createElement('a'); l.href = u; l.download = '비밀번호_정책_견본.txt'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 2000); o.textContent = '내려받기를 시작했습니다.'; } catch (x) { o.textContent = '이 브라우저에서는 내려받기가 막혀 있어요. 복사해서 쓰세요.'; } }
    });
    make();
    at.parentNode.insertBefore(d, at);
