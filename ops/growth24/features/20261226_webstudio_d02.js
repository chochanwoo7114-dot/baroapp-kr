    // AI 웹스튜디오 독자 시스템 2 '홈페이지 점검 10항목 무료 진단' (2026-12-26)
    // 지금 쓰는 가게 홈페이지를 10가지 질문으로 스스로 점검하고, 빠진 항목별 고칠 방법을 바로 보여 줌. 점수는 참고용, 결과는 이 기기에만 저장.
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ws-chk')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxWsChk', C = {}; try { C = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { C = {}; }
    var Q = [['휴대폰에서 글자를 확대하지 않고도 읽을 수 있다', '휴대폰 화면 기준으로 글자 크기와 줄 간격부터 다시 잡으세요.'],
      ['첫 화면에서 무엇을 파는지 한 문장으로 보인다', '맨 위에 “무엇을, 누구에게” 한 문장을 크게 넣으세요.'],
      ['휴대폰에서 전화 버튼을 누르면 바로 전화가 걸린다', '전화번호에 바로 걸기 링크를 달아 주세요.'],
      ['주소와 찾아오는 길(지도 링크)이 있다', '지도 앱으로 바로 열리는 길찾기 링크를 넣으세요.'],
      ['영업시간·휴무일이 지금 기준으로 맞다', '영업시간을 첫 화면 가까이에 두고 바뀔 때마다 고치세요.'],
      ['가격 또는 가격 범위를 안내한다', '대표 상품 몇 가지라도 가격이나 “부터” 가격을 적으세요.'],
      ['사진마다 무엇인지 설명 글(대체 글)이 붙어 있다', '사진에 짧은 설명 글을 붙이면 검색과 화면 낭독기에 모두 도움이 됩니다.'],
      ['검색 결과에 보이는 페이지 제목에 가게 이름과 지역이 들어 있다', '페이지 제목을 “가게 이름 | 지역 업종”처럼 바꾸세요.'],
      ['예약·문의 방법이 한 번에 보인다', '예약·문의 버튼을 위아래 두 곳에 같은 모양으로 두세요.'],
      ['최근 석 달 안에 소식이나 사진을 고친 적이 있다', '한 달에 한 번 새 사진·소식 한 건을 올리는 날을 정하세요.']];
    var d = document.createElement('section'); d.id = 'gx-ws-chk'; d.setAttribute('aria-labelledby', 'gx-ws-chk-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ws-chk-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">🩺 우리 가게 홈페이지 10항목 셀프 점검</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">지금 쓰는 홈페이지를 휴대폰으로 열어 놓고, 맞는 항목에 체크하세요. 빠진 항목은 고치는 방법을 바로 알려 드립니다. 점수는 스스로 해 보는 참고용입니다.</p>';
    for (var i = 0; i < Q.length; i++) h += '<label style="display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-top:1px dashed #fed7aa;font-size:15px;cursor:pointer"><input type="checkbox" data-i="' + i + '" style="width:20px;height:20px;margin-top:3px;flex:none"><span>' + (i + 1) + '. ' + Q[i][0] + '</span></label>';
    d.innerHTML = h + '<div data-o aria-live="polite" style="font-size:15px;margin-top:8px"></div><button type="button" data-a="cp" style="min-height:44px;margin-top:8px;border:0;background:#c2410c;color:#fff;border-radius:999px;padding:8px 20px;font:inherit;font-size:15px;font-weight:800;cursor:pointer">결과 복사(상담 때 붙여 넣기)</button><div data-m aria-live="polite" style="font-size:14px;color:#9a3412;margin-top:4px"></div></div>';
    var bx = d.querySelectorAll('input[type=checkbox]');
    function txt() { var n = 0, f = []; for (var i = 0; i < Q.length; i++) { if (C[i]) n++; else f.push(Q[i]); } return { n: n, f: f }; }
    function draw() {
      for (var i = 0; i < bx.length; i++) bx[i].checked = !!C[i];
      var r = txt(), g = r.n >= 8 ? '기본이 잘 갖춰져 있습니다' : r.n >= 5 ? '몇 군데만 보완하면 좋아집니다' : '처음부터 다시 설계해 보는 것을 권합니다', h = '<b>' + r.n + ' / 10</b> · ' + g;
      if (r.f.length) { h += '<ul style="margin:6px 0 0;padding-left:18px;font-size:14px;color:#475569">'; for (var j = 0; j < r.f.length; j++) h += '<li>' + r.f[j][1] + '</li>'; h += '</ul>'; }
      d.querySelector('[data-o]').innerHTML = h;
    }
    for (var j = 0; j < bx.length; j++) bx[j].addEventListener('change', function () { C[this.getAttribute('data-i')] = this.checked; try { localStorage.setItem(SK, JSON.stringify(C)); } catch (x) {} draw(); });
    d.querySelector('[data-a="cp"]').addEventListener('click', function () {
      var r = txt(), t = '홈페이지 셀프 점검 결과: ' + r.n + '/10\n빠진 항목:\n' + (r.f.length ? r.f.map(function (q) { return '- ' + q[0]; }).join('\n') : '- 없음'), m = d.querySelector('[data-m]');
      try { navigator.clipboard.writeText(t); m.textContent = '복사했습니다.'; } catch (x) { m.textContent = '복사가 막혀 있어요. 직접 적어 주세요.'; }
    });
    draw();
    at.parentNode.insertBefore(d, at);
