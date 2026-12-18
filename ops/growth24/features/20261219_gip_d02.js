    // GIP 지주 독자 시스템 2 '목적 3문항 → 맞는 홈 3곳 추천' (2026-12-19) — 답은 이 화면에서만 계산, 어디에도 보내지 않음
    // 리뉴얼 레이어가 gw-·gip-growth 를 정리하므로 id 는 gx- 로 두고, 성장 상자가 없으면 이용 안내 상자(grn-help) 앞에 붙입니다.
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-pick3')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var HM = [
      ['인텔코어', 'https://intelcore.kr/', '하나의 뉴스를 네 갈래로 읽는 경제 분석', 'p m r'],
      ['큐렌즈', 'https://intelcore.kr/qlens/', '시장 흐름을 숫자로 읽는 정량 분석(투자 권유 아님)', 'p m t'],
      ['바로앱', 'https://baroapp.kr/', '설치 없이 바로 쓰는 계산기·도구 모음', 'p f a t'],
      ['핀게임', 'https://fingame.kr/', '게임으로 배우는 금융', 'k m t'],
      ['키즈머니', 'https://kidsmoneyai.com/', '아이 나이에 맞춘 경제 교육과 부모 가이드', 'k m r'],
      ['보조24', 'https://bojo24.co.kr/', '받을 수 있는 지원금 무료 조회 안내', 'p k g t'],
      ['정책자금', 'https://policyfund.co.kr/', '정책자금 자격 진단과 사업계획서 작성법', 'b g c'],
      ['나홀로사장', 'https://intelcore.kr/solo/', '1인 사장을 위한 업종별 AI 활용 안내', 'b a r'],
      ['비즈오토', 'https://bizauto.co.kr/', '반복 업무 자동화와 PDF→엑셀 무료 도구', 'b a t'],
      ['맡김AI', 'https://matgimai.com/', '말 한마디로 업무를 맡기는 AI 비서', 'b a c'],
      ['뉴스엔진', 'https://newsengineai.com/', '보도자료·홍보를 기자 눈으로 점검', 'b o c'],
      ['콘텐츠팩토리', 'https://gipax.kr/content/', '글·영상·이미지 콘텐츠 제작', 'o c'],
      ['크리에이터스쿨', 'https://gipax.kr/creator/', '지식 크리에이터 실습 과정', 'o r'],
      ['GIP 보안관', 'https://gipguard.kr/', '중소기업 보안 자가 점검과 상담', 'b a t c']
    ];
    var Q = [['누구신가요?', [['p', '개인·직장인'], ['b', '자영업·회사 대표'], ['k', '부모·자녀 교육'], ['o', '창작자·홍보 담당']]],
      ['지금 가장 필요한 것은?', [['m', '경제 흐름·돈 공부'], ['g', '정부 지원·자금'], ['a', '업무 자동화·AI'], ['o', '홍보·콘텐츠']]],
      ['어떻게 시작하고 싶으세요?', [['t', '무료 도구 바로 쓰기'], ['r', '읽고 배우기'], ['c', '상담·제작 안내 받기']]]];
    var d = document.createElement('section'); d.id = 'gx-pick3'; d.setAttribute('aria-labelledby', 'gx-pick3-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-pick3-h" style="font-size:18px;margin:0 0 4px;color:#312e81">3문항으로 나에게 맞는 GIP 홈 3곳 찾기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">세 가지만 고르면 GIP 패밀리 가운데 먼저 들러 볼 곳 3곳을 골라 드립니다. 고른 답은 이 화면에서만 쓰이고 저장·전송되지 않습니다.</p>';
    Q.forEach(function (q, i) {
      h += '<fieldset style="border:0;margin:0 0 8px;padding:0;min-width:0"><legend style="font-weight:800;font-size:15px;margin-bottom:4px">' + (i + 1) + '. ' + q[0] + '</legend><div style="display:flex;flex-wrap:wrap;gap:6px">';
      q[1].forEach(function (o) { h += '<label style="display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:4px 12px;border:1px solid #a5b4fc;border-radius:999px;background:#fff;font-size:14px;cursor:pointer"><input type="radio" name="gx-p3-' + i + '" value="' + o[0] + '" style="width:18px;height:18px;margin:0">' + o[1] + '</label>'; });
      h += '</div></fieldset>';
    });
    h += '<div data-r role="status" aria-live="polite" style="margin-top:6px;font-size:14px;color:#475569">세 문항에 모두 답하면 추천이 나타납니다.</div></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    d.addEventListener('change', function () {
      var a = [], r = d.querySelector('[data-r]');
      for (var i = 0; i < Q.length; i++) { var c = d.querySelector('input[name="gx-p3-' + i + '"]:checked'); if (!c) { r.textContent = (i + 1) + '번 문항까지 답하면 추천이 나타납니다.'; return; } a.push(c.value); }
      var top = HM.map(function (x, n) { var t = x[3].split(' '), s = 0; if (t.indexOf(a[0]) >= 0) s += 2; if (t.indexOf(a[1]) >= 0) s += 3; if (t.indexOf(a[2]) >= 0) s += 1; return [s, n, x]; })
        .sort(function (p, q) { return q[0] - p[0] || p[1] - q[1]; }).slice(0, 3);
      r.innerHTML = '<b style="display:block;color:#312e81;font-size:15px;margin-bottom:6px">먼저 들러 볼 곳 3곳</b><ol style="margin:0;padding-left:20px;display:grid;gap:6px">' + top.map(function (p) {
        return '<li style="font-size:14.5px;color:#0f172a"><a href="' + p[2][1] + '" target="_blank" rel="noopener" style="color:#3730a3;font-weight:800;display:inline-block;min-height:24px">' + p[2][0] + ' →</a> ' + p[2][2] + '</li>';
      }).join('') + '</ol><span style="display:block;margin-top:6px;font-size:12.5px;color:#64748b">고른 답과 각 홈의 주제만 맞춰 본 간단한 안내입니다.</span>';
    });
