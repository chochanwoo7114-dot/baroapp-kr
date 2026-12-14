    // 에이전트빌드 × 금용기계 #7 '출고 전 점검표 공개' + 독자 시스템 8 '보안 점검 항목' (2026-12-15)
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gw-ab-qc')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwAbQc', S = {};
    try { S = JSON.parse(localStorage.getItem(SK) || '{}'); } catch (x) { S = {}; }
    var C = [['품질', '실제 업무 자료로 시험 운전을 했고 틀린 답을 기록했다'], ['품질', '모르는 질문에는 \'모른다·담당자 연결\'로 답하게 했다'], ['품질', '답변 말투·금지 표현 규칙을 정해 넣었다'], ['품질', '사람이 확인할 단계(환불·가격·계약)를 정했다'],
      ['보안', '고객 개인정보를 꼭 필요한 것만 쓰도록 했다'], ['보안', '관리자 비밀번호·API 키를 설계서·화면에 적지 않았다'], ['보안', '사용하는 AI 서비스의 데이터 학습·보관 설정을 확인했다'], ['보안', '사용자 권한(누가 무엇을 볼 수 있는지)을 나눴다'],
      ['운영', '오류가 나면 누구에게 알릴지 정했다'], ['운영', '월 1회 점검 날짜를 달력에 넣었다']];
    var d = document.createElement('div'); d.id = 'gw-ab-qc';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #cbd5e1;background:#f8fafc;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#1e293b;margin-bottom:4px">✅ AI 직원 출고 전 점검표 (품질·보안·운영 10항목)</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">에이전트를 실제 업무에 쓰기 전에 확인할 항목을 공개합니다. 직접 만든 AI 직원에도 써 보세요. 체크는 이 브라우저에만 저장됩니다.</span><ul style="margin:0;padding:0;list-style:none">';
    for (var i = 0; i < C.length; i++) h += '<li style="margin:4px 0"><label style="cursor:pointer;display:flex;gap:8px;align-items:flex-start"><input type="checkbox" data-c="' + i + '"' + (S[i] ? ' checked' : '') + ' style="width:18px;height:18px;margin-top:3px;flex:none"><span><em style="font-style:normal;font-size:12.5px;font-weight:800;color:' + (C[i][0] === '보안' ? '#b91c1c' : C[i][0] === '운영' ? '#0369a1' : '#15803d') + '">[' + C[i][0] + ']</em> ' + C[i][1] + '</span></label></li>';
    h += '</ul><div data-r style="margin-top:8px;font-weight:700;color:#1e293b" aria-live="polite"></div></div>';
    d.innerHTML = h;
    function show() { var n = 0, cs = d.querySelectorAll('[data-c]'); for (var i = 0; i < cs.length; i++) if (cs[i].checked) n++; d.querySelector('[data-r]').textContent = n === C.length ? '10항목 모두 확인했습니다. 시험 운전 기록과 함께 보관하세요.' : '확인 ' + n + '/10 — 남은 항목을 채운 뒤 실제 업무에 쓰세요.'; }
    show();
    d.addEventListener('change', function (ev) { var i = ev.target.getAttribute && ev.target.getAttribute('data-c'); if (i == null) return; S[i] = ev.target.checked ? 1 : 0; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} show(); });
    g.parentNode.insertBefore(d, g.nextSibling);
