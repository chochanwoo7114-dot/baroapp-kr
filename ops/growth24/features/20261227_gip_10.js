    // GIP 지주 × 하이브 #10 '벤처 생태계 연결자 역할 → GIP 지주를 중소기업·창업자 연결 창구로' (2026-12-27)
    // 지금 회사 단계를 고르면 GIP 패밀리 가운데 들를 곳을 순서대로 3단계로 보여 줌. 고른 단계만 이 기기에 저장.
    if (K !== 'globalinvestpartner.com' || document.getElementById('gx-gip-eco')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var H = {
      bj: ['보조24', 'https://bojo24.co.kr/'], pf: ['정책자금', 'https://policyfund.co.kr/'], solo: ['나홀로사장', 'https://intelcore.kr/solo/'],
      ba: ['비즈오토', 'https://bizauto.co.kr/'], ws: ['AI 웹스튜디오', 'https://bizauto.co.kr/#webmall'], mg: ['맡김AI', 'https://matgimai.com/'],
      ax: ['GIP-AITX', 'https://www.gipax.kr/'], gg: ['GIP 보안관', 'https://gipguard.kr/'], ne: ['뉴스엔진', 'https://newsengineai.com/'],
      cf: ['콘텐츠팩토리', 'https://www.gipax.kr/content'], ic: ['인텔코어', 'https://intelcore.kr/'], kb: ['뷰티수출관', 'https://www.gipax.kr/kbeauty'], dub: ['다국어 영상', 'https://www.gipax.kr/dub']
    };
    var S = [
      ['pre', '예비 창업', [['pf', '정책자금 자격 진단과 사업계획서 작성 순서를 먼저 봅니다.'], ['bj', '창업 전에 받을 수 있는 지원 사업을 조회합니다.'], ['solo', '내 업종에서 AI로 줄일 수 있는 일을 미리 정리합니다.']]],
      ['early', '창업 3년 안쪽', [['bj', '올해 신청할 수 있는 지원금·지원 사업을 확인합니다.'], ['ba', '매일 반복하는 서류·엑셀 일을 자동화 후보로 적습니다.'], ['ws', '고객이 보는 홈페이지를 10항목으로 스스로 점검합니다.']]],
      ['grow', '사람·업무가 늘 때', [['mg', '반복 업무를 AI 비서에게 맡기는 순서를 봅니다.'], ['ax', '회사의 AI 준비 정도를 점검합니다.'], ['gg', '직원·계정이 늘기 전에 보안 기본 규칙을 정합니다.']]],
      ['pr', '알리기·투자 설명 준비', [['ne', '보도자료·회사 소개를 기자 눈으로 점검합니다.'], ['cf', '같은 내용을 글·영상·이미지로 나눠 만듭니다.'], ['ic', '우리 업종에 영향을 주는 경제 흐름을 읽습니다.']]],
      ['global', '해외 진출', [['kb', '수출 준비 순서와 필요한 서류를 확인합니다.'], ['dub', '회사·제품 소개 영상을 여러 언어로 준비합니다.'], ['pf', '수출 관련 정책자금 진단을 받아 봅니다.']]]
    ];
    var SK = 'gxGipEco', cur = ''; try { cur = localStorage.getItem(SK) || ''; } catch (x) {}
    var d = document.createElement('section'); d.id = 'gx-gip-eco'; d.setAttribute('aria-labelledby', 'gx-gip-eco-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-gip-eco-h" style="font-size:18px;margin:0 0 4px;color:#78350f">중소기업·창업자 연결 창구 — 우리 회사 단계별 3단계 순서표</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">지금 단계를 고르면 GIP 패밀리 가운데 먼저 들를 곳을 순서대로 안내합니다. 정부 지원 사업의 세부 조건·마감은 각 기관 공고에서 꼭 확인하세요.</p>' +
      '<div role="radiogroup" aria-label="회사 단계" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">';
    S.forEach(function (s) { h += '<button type="button" data-s="' + s[0] + '" aria-pressed="false" style="min-height:40px;border:1px solid #f59e0b;background:#fff;color:#78350f;border-radius:999px;padding:4px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">' + s[1] + '</button>'; });
    h += '</div><div data-r aria-live="polite"></div><p data-m style="font-size:12.5px;color:#64748b;margin:8px 0 0"></p></div>';
    d.innerHTML = h;
    var r = d.querySelector('[data-r]'), m = d.querySelector('[data-m]');
    function draw() {
      var s = null; S.forEach(function (x) { if (x[0] === cur) s = x; });
      [].forEach.call(d.querySelectorAll('button[data-s]'), function (b) { var on = b.getAttribute('data-s') === cur; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.background = on ? '#fde68a' : '#fff'; });
      if (!s) { r.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">위에서 단계를 하나 고르세요.</p>'; return; }
      var o = '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:8px">';
      s[2].forEach(function (t, i) { var hm = H[t[0]]; o += '<li style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;min-width:0"><span style="flex:0 0 26px;height:26px;border-radius:50%;background:#78350f;color:#fff;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center">' + (i + 1) + '</span><span style="min-width:0;word-break:keep-all"><a href="' + hm[1] + '" style="font-weight:800;color:#1d4ed8">' + hm[0] + '</a> — ' + t[1] + '</span></li>'; });
      o += '</ol><button type="button" data-cp style="margin-top:10px;min-height:40px;border:0;background:#78350f;color:#fff;border-radius:999px;padding:4px 16px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">순서표 복사</button>';
      r.innerHTML = o;
      r.querySelector('[data-cp]').addEventListener('click', function () {
        var t = 'GIP 연결 순서표 (' + s[1] + ')\n' + s[2].map(function (x, i) { return (i + 1) + '. ' + H[x[0]][0] + ' ' + H[x[0]][1] + ' — ' + x[1]; }).join('\n');
        try { navigator.clipboard.writeText(t).then(function () { m.textContent = '복사했습니다.'; }, function () { m.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; }); } catch (x) { m.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; }
      });
    }
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button[data-s]'); if (!b) return;
      cur = b.getAttribute('data-s'); try { localStorage.setItem(SK, cur); } catch (x) {} m.textContent = '고른 단계는 이 브라우저에만 저장됩니다.'; draw();
    });
    draw();
    at.parentNode.insertBefore(d, at);
