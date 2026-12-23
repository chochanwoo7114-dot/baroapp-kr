    // 크리에이터스쿨 × 휴맥스 #7 '실패에서 배우기 → 실패 사례 수업' + 독자 시스템 9 '실패 영상 분석 수업' (2026-12-24)
    // + 콘텐츠팩토리로 퍼뜨림(고객사 콘텐츠 반응 점검용, status 표시 없음). 기록은 이 기기에만 저장합니다. 조회수 약속 없음.
    K = String(K).replace(/\.html$/, '');
    if (!/^gipax\.kr\/(creator|content)$/.test(K) || document.getElementById('gx-cs-fail')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var Q = [['보여지는 횟수(노출) 자체가 적다', '주제가 너무 넓거나 검색·추천에 걸릴 말이 없음', '제목·설명 첫 줄에 시청자가 실제로 검색할 말을 넣고, 한 영상에 주제 하나만'],
      ['노출은 되는데 눌러 보지 않는다', '썸네일·제목이 내용을 약속하지 못함', '썸네일 문구를 먼저 정하고 영상을 만들기 — 문구 3개를 써서 가장 짧은 것 고르기'],
      ['눌렀다가 바로 나간다', '첫 장면이 인사·소개로 시작함', '첫 문장에 "이 영상을 보면 무엇을 알게 되는지"를 말하고 인사는 뒤로'],
      ['중간에 많이 나간다', '같은 말 반복, 화면 변화 없음', '대본에서 같은 뜻 문장을 지우고, 장면마다 화면 하나(자막·자료·손동작) 넣기'],
      ['끝까지 보지만 댓글·구독·문의가 없다', '다음 행동을 부탁하지 않음', '끝에 질문 1개와 다음 영상(또는 상담) 안내 1개만 말하기'],
      ['올리는 간격이 들쭉날쭉하다', '한 편 만드는 데 너무 오래 걸림', '1주 1편 목표로 촬영 날짜를 먼저 달력에 적고, 길이를 줄여 시작']];
    var SK = 'gxCsFail', S = { s: {}, n: '' }; try { S = JSON.parse(localStorage.getItem(SK) || 'null') || S; } catch (x) {} S.s = S.s || {};
    var d = document.createElement('section'); d.id = 'gx-cs-fail'; d.setAttribute('aria-labelledby', 'gx-cs-fail-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fecdd3;background:#fff1f2;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cs-fail-h" style="font-size:18px;margin:0 0 4px;color:#9f1239">🔍 반응이 약했던 영상, 어디서 막혔을까?</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">채널 통계에서 본 모습과 가장 가까운 것을 고르세요. 흔한 원인과 다음 영상에서 바꿀 한 가지를 알려 드립니다. 실패 영상도 다음 영상의 교재입니다.</p>';
    for (var i = 0; i < Q.length; i++) h += '<label style="display:block;margin:4px 0;font-size:14.5px;cursor:pointer"><input type="checkbox" data-i="' + i + '"' + (S.s[i] ? ' checked' : '') + ' style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + Q[i][0] + '</label>';
    h += '<div data-o aria-live="polite" style="margin-top:8px"></div>' +
      '<label style="display:block;margin-top:8px;font-size:13.5px;color:#475569">나의 실패 노트(다음 영상에서 바꿀 것 — 이 기기에만 저장)<textarea data-n rows="3" style="display:block;width:100%;box-sizing:border-box;border:1px solid #fda4af;border-radius:8px;padding:8px;font:inherit;font-size:15px;margin-top:4px"></textarea></label></div>';
    d.innerHTML = h;
    d.querySelector('[data-n]').value = S.n || '';
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function draw() {
      var o = '', n = 0;
      for (var i = 0; i < Q.length; i++) if (S.s[i]) { n++; o += '<div style="background:#fff;border:1px solid #fecdd3;border-radius:10px;padding:8px 12px;margin:6px 0;font-size:14px"><b>' + Q[i][0] + '</b><br><span style="color:#64748b">흔한 원인:</span> ' + Q[i][1] + '<br><span style="color:#9f1239;font-weight:700">다음 영상에서:</span> ' + Q[i][2] + '</div>'; }
      d.querySelector('[data-o]').innerHTML = n ? o + (n > 1 ? '<p style="margin:4px 0 0;font-size:13.5px;color:#9f1239">한 번에 다 바꾸지 말고, 위에서부터 한 가지씩 다음 영상에 적용해 비교해 보세요.</p>' : '') : '<span style="font-size:13.5px;color:#64748b">하나 이상 고르면 점검 결과가 나옵니다.</span>';
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S.s[i] = 1; else delete S.s[i]; save(); draw(); });
    d.addEventListener('input', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-n') === null) return; S.n = String(t.value).slice(0, 2000); save(); });
    at.parentNode.insertBefore(d, at);
