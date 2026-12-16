    // 뷰티수출관 강점 #5 'K-뷰티 특화 — 화장품 수출 서류 체크리스트' + 독자 시스템 3 '수출 서류 체크리스트' (2026-12-17)
    if (K !== 'gipax.kr/kbeauty' || document.getElementById('gw-kb-docs')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var C = [['제품 전성분 목록(INCI 영문 성분명)', '모든 나라 공통'], ['제조판매업자·제조사 정보와 제품 사양서', '모든 나라 공통'], ['HS 코드(품목 분류 번호) 확인', '관세사·관세청 품목 분류 안내로 확인'],
      ['상업 송장(Commercial Invoice)', '선적·통관 공통'], ['포장 명세서(Packing List)', '선적·통관 공통'], ['원산지 증명(필요한 경우)', 'FTA 관세 혜택을 받을 때'],
      ['자유판매증명서(CFS) 등 수출 증명서', '수입국이 요구할 때 — 발급 절차는 식약처 안내 확인'], ['수입국 언어 라벨 시안(전성분·용량·주의 문구)', '나라마다 표시 규정이 다름'],
      ['위험물 여부 확인(에어로졸·알코올 함량 등)과 안전 자료(SDS)', '항공·특송 운송 전'], ['상표 등록 여부 확인', '수출 국가에서 상표가 먼저 등록돼 있지 않은지']];
    var N = { us: ['미국', [['FDA 화장품 규정(MoCRA) — 시설 등록·제품 목록 등록 대상인지 확인', '미국 FDA 안내'], ['미국 내 책임자(Responsible Person) 정보와 이상 사례 연락처 라벨 표시', '라벨 시안에 반영']]],
      eu: ['유럽연합', [['EU 역내 책임자(RP) 지정', 'EU 화장품 규정'], ['CPNP 제품 신고와 제품 정보 파일(PIF)·안전성 평가 보고서(CPSR)', '판매 전 준비']]],
      cn: ['중국', [['NMPA 등록·신고 대상(일반/특수 화장품) 구분', '중국 당국 안내 확인'], ['중국 내 책임자(경내 책임자) 지정', '판매 전 준비']]],
      etc: ['그 밖의 나라', [['수입국 화장품 규정·등록 절차 확인', 'KOTRA·대한화장품협회 등 공개 자료로 확인']]] };
    var SK = 'gw-kb-docs', S = {};
    try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var cur = S._c || 'us';
    var d = document.createElement('div'); d.id = 'gw-kb-docs';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function rows() { return C.concat(N[cur][1]); }
    function draw() {
      var R = rows(), done = 0, h = '<div style="border:1px solid #f9a8d4;background:#fdf2f8;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
        '<b style="display:block;font-size:16px;color:#9d174d;margin-bottom:4px">🧾 화장품 수출 서류 체크리스트</b>' +
        '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">수출할 나라를 고르고, 준비된 서류를 체크하세요. 진행 상황은 이 브라우저에만 저장됩니다.</span><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">';
      for (var k in N) h += '<button type="button" data-c="' + k + '" style="min-height:36px;border:1px solid #f472b6;background:' + (k === cur ? '#9d174d' : '#fff') + ';color:' + (k === cur ? '#fff' : '#9d174d') + ';border-radius:999px;padding:2px 14px;font:inherit;font-size:13.5px;cursor:pointer">' + N[k][0] + '</button>';
      h += '</div><ol style="margin:0;padding-left:20px">';
      for (var i = 0; i < R.length; i++) { var id = (i < C.length ? 'c' : cur) + i, on = !!S[id]; if (on) done++;
        h += '<li style="margin:5px 0;word-break:keep-all"><label style="cursor:pointer"><input type="checkbox" data-k="' + id + '"' + (on ? ' checked' : '') + ' style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + R[i][0] + '</label> <small style="color:#64748b">— ' + R[i][1] + '</small></li>'; }
      var p = Math.round(done / R.length * 100);
      h += '</ol><div style="margin-top:8px;height:10px;background:#fce7f3;border-radius:999px;overflow:hidden"><div style="height:100%;width:' + p + '%;background:#db2777"></div></div>' +
        '<div style="margin-top:4px;font-size:13.5px"><b style="color:#9d174d">' + N[cur][0] + ' 기준 ' + done + '/' + R.length + ' 준비</b></div>' +
        '<button type="button" data-a="copy" style="margin-top:8px;min-height:40px;border:0;background:#9d174d;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">남은 서류 목록 복사</button> <span data-m style="font-size:13px;color:#15803d"></span>' +
        '<div style="margin-top:8px;font-size:12.5px;color:#64748b">일반 안내용 점검표입니다. 규정은 자주 바뀌므로 실제 수출 전에는 수입국 기관·관세사·전문 인증 대행사에 최신 요건을 확인하세요.</div></div>';
      d.innerHTML = h;
    }
    function sv() { S._c = cur; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    d.addEventListener('click', function (ev) {
      var t = ev.target; if (!t.getAttribute) return;
      if (t.getAttribute('data-c')) { cur = t.getAttribute('data-c'); sv(); draw(); }
      else if (t.getAttribute('data-k')) { S[t.getAttribute('data-k')] = t.checked; sv(); draw(); }
      else if (t.getAttribute('data-a') === 'copy') {
        var R = rows(), out = [];
        for (var i = 0; i < R.length; i++) if (!S[(i < C.length ? 'c' : cur) + i]) out.push('- ' + R[i][0]);
        var txt = '[' + N[cur][0] + ' 수출 — 남은 서류]\n' + (out.join('\n') || '- 모두 준비됨');
        var m = d.querySelector('[data-m]');
        try { navigator.clipboard.writeText(txt).then(function () { m.textContent = '복사했습니다'; }, function () { m.textContent = '복사가 막혀 있어요. 직접 선택해 복사하세요.'; }); } catch (x) { m.textContent = '복사가 막혀 있어요.'; }
      }
    });
    draw();
    g.parentNode.insertBefore(d, g.nextSibling);
