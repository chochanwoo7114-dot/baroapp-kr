    // 나홀로사장 독자 1 '업종 고르면 첫 30일 할 일 달력' (2026-12-30, 새해 계획 주간 — 1인 창업)
    // 업종 6갈래 × 4주 일반 안내(예시). 시작일·체크는 이 기기(localStorage)에만 저장합니다. 매출·성과를 약속하지 않습니다.
    if (K !== 'intelcore.kr/solo' || document.getElementById('gx-solo-30')) return;
    var ref = document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var COMMON = [
      ['1~7일', '사업자 등록 방법(간이·일반) 알아보고 홈택스·세무서에서 확인', '통장 하나를 사업용으로 정해 두기', '한 문장 소개 만들기: 누구의 어떤 문제를 풀어 주나'],
      ['8~14일', '가격표 초안 만들기(재료·시간·남길 돈)', '문의 받을 창구 하나 정하기(전화·메신저·메일)', '자주 받을 질문 5개와 답 적어 두기'],
      ['15~21일', '아는 사람 10명에게 시작을 알리기', '첫 고객 조건(체험 범위·기간) 정하기', '하루 끝에 들어온 돈·나간 돈 적기'],
      ['22~30일', '첫 고객 의견 듣고 고칠 점 1가지 고치기', '세금 신고 일정 달력에 적기(국세청 안내 확인)', '다음 30일 목표 1개 정하기']
    ];
    var T = [
      ['음식·카페', ['위생교육·영업신고 절차를 관할 구청에 확인', '대표 메뉴 3개만 정하고 원가 계산', '지도 앱에 가게 정보·사진·영업시간 등록', '첫 달 재료 버림(폐기) 기록 시작']],
      ['온라인 판매', ['통신판매업 신고 절차 확인', '첫 상품 3개 사진·설명 정리', '교환·환불 기준 문장 만들기', '주문~배송 순서를 체크리스트로']],
      ['미용·뷰티', ['업종별 필요한 면허·신고 확인', '시술 메뉴와 소요 시간 표 만들기', '예약 받는 방법과 노쇼 기준 정하기', '작업 전후 사진은 동의받은 것만 쓰기']],
      ['교육·과외·강의', ['수업 대상·과목·횟수 정하기', '첫 수업 계획서 1장 만들기', '수업료·환불 기준 문장 만들기', '수업 후 짧은 의견 받는 질문 3개']],
      ['디자인·프리랜서', ['보여 줄 작업 견본 3개 모으기', '작업 범위·수정 횟수 기준 정하기', '견적서·계약서 견본 만들기', '작업 일정표(마감 역산) 습관 들이기']],
      ['수리·생활 서비스', ['필요한 자격·보험 확인', '출장 지역과 출장비 기준 정하기', '작업 전 견적 안내 문장 만들기', '작업 후 사진·보증 안내 기록']]
    ];
    var KEY = 'gx-solo-30-v1', S = { t: -1, s: '', c: {} };
    try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && typeof o === 'object') { S.t = +o.t; if (!(S.t >= 0 && S.t < T.length)) S.t = -1; S.s = /^\d{4}-\d{2}-\d{2}$/.test(o.s || '') ? o.s : ''; S.c = o.c || {}; } } catch (x) {}
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }
    function dayNo() { if (!S.s) return 0; var p = S.s.split('-'), a = new Date(+p[0], +p[1] - 1, +p[2]), n = new Date(); n = new Date(n.getFullYear(), n.getMonth(), n.getDate()); return Math.round((n - a) / 864e5) + 1; }
    var d = document.createElement('section'); d.id = 'gx-solo-30'; d.setAttribute('aria-labelledby', 'gx-solo-30-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var B = 'min-height:44px;padding:0 14px;border-radius:999px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;';
    function draw() {
      var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-solo-30-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">📅 업종 고르면 첫 30일 할 일 달력</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 10px">혼자 시작할 때 가장 막막한 첫 30일을 1주씩 나눴습니다. 업종을 고르고 시작일을 정하면 오늘이 며칠째인지와 이번 주 할 일을 보여 드립니다.</p>' +
        '<div role="group" aria-label="업종 고르기" style="display:flex;flex-wrap:wrap;gap:8px">';
      T.forEach(function (t, i) { h += '<button type="button" data-t="' + i + '" aria-pressed="' + (i === S.t) + '" style="' + B + 'border:1px solid ' + (i === S.t ? '#c2410c;background:#c2410c;color:#fff' : '#fdba74;background:#fff;color:#9a3412') + '">' + t[0] + '</button>'; });
      h += '</div>';
      if (S.t >= 0) {
        var dn = dayNo(), wk = dn >= 1 && dn <= 30 ? Math.min(3, Math.floor((dn - 1) / 7)) : -1, done = 0, all = 0;
        h += '<label style="display:inline-flex;align-items:center;gap:8px;margin:12px 0 4px;font-size:14px;font-weight:700">시작일 <input data-s type="date" value="' + S.s + '" style="min-height:44px;border:1px solid #fdba74;border-radius:10px;padding:0 10px;font:inherit;font-size:15px"></label>' +
          '<p role="status" aria-live="polite" style="margin:0 0 8px;font-size:14px;font-weight:700;color:#9a3412">' + (!S.s ? '시작일을 고르면 오늘이 며칠째인지 알려 드립니다.' : dn < 1 ? '시작까지 ' + (1 - dn) + '일 남았습니다.' : dn > 30 ? '30일을 지났습니다. 다음 30일 목표를 정해 보세요.' : '오늘은 ' + dn + '일째 — ' + (wk + 1) + '주차 할 일을 먼저 보세요.') + '</p>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px">';
        for (var w = 0; w < 4; w++) {
          var items = COMMON[w].slice(1).concat([T[S.t][1][w]]);
          h += '<div style="background:#fff;border:' + (w === wk ? '2px solid #c2410c' : '1px solid #fed7aa') + ';border-radius:12px;padding:10px 12px"><b style="color:#9a3412">' + (w + 1) + '주차 · ' + COMMON[w][0] + (w === wk ? ' (이번 주)' : '') + '</b><ul style="list-style:none;margin:6px 0 0;padding:0">';
          items.forEach(function (it, j) {
            var id = S.t + '-' + w + '-' + j, on = !!S.c[id]; all++; if (on) done++;
            h += '<li style="margin:2px 0"><label style="display:flex;gap:8px;align-items:flex-start;min-height:44px;font-size:14px;cursor:pointer"><input type="checkbox" data-c="' + id + '"' + (on ? ' checked' : '') + ' style="width:22px;height:22px;margin-top:2px;flex:none;accent-color:#c2410c"><span' + (on ? ' style="color:#94a3b8;text-decoration:line-through"' : '') + '>' + it + (j === items.length - 1 ? ' <small style="color:#c2410c">(' + T[S.t][0] + ')</small>' : '') + '</span></label></li>';
          });
          h += '</ul></div>';
        }
        h += '</div><p style="margin:8px 0 0;font-size:14px;font-weight:700">한 일 ' + done + ' / ' + all + '</p>';
      }
      h += '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">일반 안내 예시입니다. 신고·면허·세금은 업종과 지역마다 다르니 관할 기관과 국세청 안내로 꼭 확인하세요. 고른 업종·시작일·체크는 이 기기에만 저장됩니다.</p></div>';
      d.innerHTML = h;
      Array.prototype.forEach.call(d.querySelectorAll('[data-t]'), function (b) { b.addEventListener('click', function () { S.t = +b.getAttribute('data-t'); save(); draw(); }); });
      var si = d.querySelector('[data-s]'); if (si) si.addEventListener('change', function () { S.s = /^\d{4}-\d{2}-\d{2}$/.test(si.value) ? si.value : ''; save(); draw(); });
      Array.prototype.forEach.call(d.querySelectorAll('[data-c]'), function (c) { c.addEventListener('change', function () { var id = c.getAttribute('data-c'); if (c.checked) S.c[id] = 1; else delete S.c[id]; save(); draw(); var n = d.querySelector('[data-c="' + id + '"]'); if (n) n.focus(); }); });
    }
    draw();
    ref.parentNode.insertBefore(d, ref);
