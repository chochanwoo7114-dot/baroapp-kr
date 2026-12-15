    // 크리에이터스쿨 × 휴맥스 #8 '품질 표준 — 졸업 작품 평가 기준 공개' (2026-12-16) — 콘텐츠팩토리에도 '올리기 전 점검'으로 퍼뜨림(해당 강점 항목 없음 → status 표시 안 함)
    if ((K !== 'gipax.kr/creator' && K !== 'gipax.kr/content') || document.getElementById('gw-cs-rubric')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var Q = ['첫 10초 안에 이 영상이 무엇을 알려 주는지 말한다', '제목·썸네일 문구와 실제 내용이 같다', '한 편에 하나의 메시지만 담았다', '자막(또는 화면 글자)으로 소리 없이도 이해된다', '숫자·사실에는 출처를 밝혔다', '음악·이미지·영상 자료의 사용 권한을 확인했다', '효과·수익을 부풀리는 표현이 없다', '끝에서 시청자가 할 다음 행동 하나를 안내한다', '소리 크기가 고르고 잡음이 거슬리지 않는다', '군더더기 장면을 덜어 내 길이가 알맞다'];
    var BT = 'min-height:40px;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;';
    var cs = K === 'gipax.kr/creator';
    var d = document.createElement('div'); d.id = 'gw-cs-rubric';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #a5b4fc;background:#eef2ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#3730a3;margin-bottom:4px">✅ ' + (cs ? '작품 평가 기준 10가지(공개)' : '올리기 전 품질 점검 10가지') + '</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">' + (cs ? '수강생 작품을 볼 때 쓰는 기준을 미리 공개합니다. 영상을 올리기 전에 스스로 점검해 보세요.' : '글·영상·카드뉴스를 올리기 전에 같은 기준으로 점검해 보세요.') + ' 체크 내용은 어디에도 보내지 않습니다.</span><ol style="margin:0;padding-left:22px">';
    for (var i = 0; i < Q.length; i++) h += '<li style="margin:5px 0"><label style="cursor:pointer"><input type="checkbox" data-q="' + i + '" style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + Q[i] + '</label></li>';
    h += '</ol><button type="button" data-a="go" style="' + BT + 'margin-top:8px;border:0;background:#3730a3;color:#fff">점검 결과 보기</button><div data-r style="margin-top:10px" aria-live="polite"></div></div>';
    d.innerHTML = h;
    d.addEventListener('click', function (ev) {
      if (!ev.target.getAttribute || ev.target.getAttribute('data-a') !== 'go') return;
      var c = d.querySelectorAll('[data-q]'), n = 0, m = [];
      for (var i = 0; i < c.length; i++) { if (c[i].checked) n++; else m.push(Q[i]); }
      d.querySelector('[data-r]').innerHTML = '<b style="color:#3730a3">' + n + '/10 충족</b>' + (m.length ? ' — 올리기 전에 이것부터 고쳐 보세요:<ul style="margin:4px 0 0;padding-left:18px">' + m.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : ' — 기준을 모두 채웠습니다. 올린 뒤 반응을 기록해 다음 편에 반영하세요.');
    });
    g.parentNode.insertBefore(d, g.nextSibling);
