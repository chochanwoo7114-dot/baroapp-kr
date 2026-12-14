    // 에이전트빌드 × 금용기계 #2 '고객 업무에 맞춘 에이전트 설계서' + 독자 시스템 1 '내 업무 말하면 에이전트 설계서 초안' (2026-12-15)
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gw-ab-spec')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var F = [['biz', '업종', '예: 동네 꽃집'], ['job', 'AI 직원에게 맡길 일', '예: 카카오톡 주문 문의에 답하고 주문표 정리'], ['in', '받는 자료(입력)', '예: 손님 문의 글, 상품 가격표'], ['out', '만들어 낼 결과(출력)', '예: 답변 초안, 주문 목록 엑셀'], ['chk', '사람이 꼭 확인할 단계', '예: 환불·가격 할인 답변은 사장님 확인 후 발송'], ['no', '하면 안 되는 일', '예: 손님 전화번호를 다른 곳에 쓰기']];
    var IN = 'display:block;width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:15px;margin-top:2px;min-height:40px';
    var d = document.createElement('div'); d.id = 'gw-ab-spec';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#9a3412;margin-bottom:4px">📐 우리 가게 AI 직원 설계서 초안</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">빈칸 6개를 채우면 제작 상담에 바로 쓰는 설계서 초안이 만들어집니다. 개인정보는 적지 마세요. 입력한 내용은 보내지 않습니다.</span>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px">';
    for (var i = 0; i < F.length; i++) h += '<label style="font-size:13px;color:#475569">' + F[i][1] + '<input data-k="' + F[i][0] + '" placeholder="' + F[i][2] + '" maxlength="120" style="' + IN + '"></label>';
    h += '</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="go" style="min-height:40px;border:0;background:#9a3412;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">설계서 초안 만들기</button>' +
      '<button type="button" data-a="copy" style="min-height:40px;border:1px solid #9a3412;background:#fff;color:#9a3412;font-weight:800;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">초안 복사</button></div>' +
      '<pre data-r style="margin:10px 0 0;white-space:pre-wrap;word-break:break-word;background:#fff;border:1px dashed #fdba74;border-radius:10px;padding:10px 12px;font:inherit;font-size:14px;display:none"></pre></div>';
    d.innerHTML = h;
    function build() {
      var v = {}; for (var i = 0; i < F.length; i++) v[F[i][0]] = d.querySelector('[data-k="' + F[i][0] + '"]').value.trim() || '(미정 — 상담 때 함께 정하기)';
      return '[AI 직원 설계서 초안]\n1. 업종: ' + v.biz + '\n2. 맡길 일(목표): ' + v.job + '\n3. 입력 자료: ' + v.in + '\n4. 결과물: ' + v.out +
        '\n5. 처리 순서: 자료 받기 → 정해진 규칙으로 초안 만들기 → 사람 확인 → 보내기·저장\n6. 사람 확인 단계: ' + v.chk + '\n7. 금지 사항: ' + v.no +
        '\n8. 시험 운전: 실제 자료 10건으로 1주일 시험 후 맞은 것·틀린 것 기록\n9. 성공 기준: 도입 전후 한 건 처리 시간 비교(직접 측정)\n10. 유지보수: 월 1회 규칙·답변 예시 점검';
    }
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      var r = d.querySelector('[data-r]'), s = build(); r.textContent = s; r.style.display = 'block';
      if (a === 'copy') { try { navigator.clipboard.writeText(s); ev.target.textContent = '복사했습니다'; } catch (x) {} }
    });
    g.parentNode.insertBefore(d, g.nextSibling);
