    // ALL-ACCESS 독자 시스템 1 '내가 쓸 혜택만 골라 담는 맞춤 구독 설계기' + 강점 3 '32곳 혜택을 한 화면에서 확인' (2026-12-20)
    // 고른 홈은 이 기기(localStorage)에만 저장하고 어디에도 보내지 않습니다. 요금·혜택 구성은 확정 전이므로 금액을 쓰지 않습니다.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?ALL-ACCESS' || document.getElementById('gx-aa-pick')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var HM = [
      ['인텔코어', 'https://intelcore.kr/', '하나의 뉴스를 네 갈래로 읽는 경제 분석'],
      ['큐렌즈', 'https://intelcore.kr/qlens/', '시장 흐름을 숫자로 읽는 정량 분석(투자 권유 아님)'],
      ['바로앱', 'https://baroapp.kr/', '설치 없이 바로 쓰는 계산기·도구 모음'],
      ['핀게임', 'https://fingame.kr/', '게임으로 배우는 금융'],
      ['키즈머니', 'https://kidsmoneyai.com/', '아이 나이에 맞춘 경제 교육과 부모 가이드'],
      ['보조24', 'https://bojo24.co.kr/', '받을 수 있는 지원금 무료 조회 안내'],
      ['정책자금', 'https://policyfund.co.kr/', '정책자금 자격 진단과 사업계획서 작성법'],
      ['비즈오토', 'https://bizauto.co.kr/', '반복 업무 자동화와 PDF→엑셀 무료 도구'],
      ['맡김AI', 'https://matgimai.com/', '말 한마디로 업무를 맡기는 AI 비서'],
      ['뉴스엔진', 'https://newsengineai.com/', '보도자료·홍보를 기자 눈으로 점검'],
      ['콘텐츠팩토리', 'https://gipax.kr/content/', '글·영상·이미지 콘텐츠 제작'],
      ['GIP 보안관', 'https://gipguard.kr/', '중소기업 보안 자가 점검과 상담']
    ];
    var SK = 'gx-aa-pick-v1', sel = {};
    try { sel = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { sel = {}; }
    var d = document.createElement('section'); d.id = 'gx-aa-pick'; d.setAttribute('aria-labelledby', 'gx-aa-pick-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-aa-pick-h" style="font-size:18px;margin:0 0 4px;color:#075985">내가 쓸 곳만 골라 담는 ALL-ACCESS 설계기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">GIP 홈들을 한 화면에 모았습니다. 앞으로 자주 쓸 곳에만 체크하면 나만의 구독 목록이 만들어집니다. 고른 목록은 이 기기에만 저장되고 어디에도 보내지 않습니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px">';
    HM.forEach(function (x, i) {
      h += '<label style="display:flex;gap:8px;align-items:flex-start;padding:8px 10px;border:1px solid #bae6fd;border-radius:10px;background:#fff;cursor:pointer;min-height:44px;box-sizing:border-box"><input type="checkbox" data-i="' + i + '"' + (sel[x[0]] ? ' checked' : '') + ' style="width:20px;height:20px;margin:2px 0 0;flex:none"><span style="min-width:0"><b style="font-size:15px">' + x[0] + '</b><span style="display:block;font-size:13px;color:#475569">' + x[2] + '</span></span></label>';
    });
    h += '</div><div data-r role="status" aria-live="polite" style="margin-top:10px;font-size:14px"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-c style="min-height:44px;border:1px solid #075985;background:#075985;color:#fff;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">내 목록 복사</button>' +
      '<button type="button" data-x style="min-height:44px;border:1px solid #94a3b8;background:#fff;color:#334155;font-weight:700;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">모두 지우기</button></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">ALL-ACCESS는 오픈 준비 중이며 요금과 혜택 구성은 아직 확정되지 않았습니다. 이 목록은 예약·문의 때 참고용으로 쓰실 수 있습니다.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    var R = d.querySelector('[data-r]');
    function names() { return HM.filter(function (x) { return sel[x[0]]; }); }
    function show() {
      var L = names();
      R.innerHTML = L.length ? '<b style="color:#075985">담은 곳 ' + L.length + '곳</b> · ' + L.map(function (x) { return '<a href="' + x[1] + '" target="_blank" rel="noopener" style="color:#0369a1;font-weight:700">' + x[0] + '</a>'; }).join(' · ') : '아직 고른 곳이 없습니다. 자주 쓸 곳에 체크해 보세요.';
    }
    d.addEventListener('change', function (e) {
      var i = e.target.getAttribute && e.target.getAttribute('data-i'); if (i === null) return;
      if (e.target.checked) sel[HM[i][0]] = 1; else delete sel[HM[i][0]];
      try { localStorage.setItem(SK, JSON.stringify(sel)); } catch (x) {}
      show();
    });
    d.querySelector('[data-x]').addEventListener('click', function () {
      sel = {}; try { localStorage.removeItem(SK); } catch (x) {}
      Array.prototype.forEach.call(d.querySelectorAll('input[data-i]'), function (c) { c.checked = false; }); show();
    });
    d.querySelector('[data-c]').addEventListener('click', function () {
      var L = names(), t = '내 ALL-ACCESS 목록: ' + (L.length ? L.map(function (x) { return x[0] + ' ' + x[1]; }).join(', ') : '(없음)');
      try { navigator.clipboard.writeText(t).then(function () { R.insertAdjacentHTML('beforeend', '<span style="display:block;color:#15803d">목록을 복사했습니다.</span>'); }); } catch (x) { window.prompt('아래 글을 복사하세요', t); }
    });
    show();
