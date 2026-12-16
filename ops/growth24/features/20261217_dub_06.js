    // 다국어 영상 강점 #6 '현지화 운영 — 나라별 표현 점검' + 독자 시스템 2 '국가별 표현 점검' (2026-12-17)
    if (K !== 'gipax.kr/dub' || document.getElementById('gw-db-loc')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var CM = ['날짜·숫자·통화 표기를 그 나라 방식으로 바꿨나요?', '화면 속 한글 글자(자막·간판·자료 화면)를 번역하거나 설명을 달았나요?', '말장난·유행어·사자성어는 뜻이 통하는 표현으로 바꿨나요?',
      '번역 뒤 말 길이가 달라져 입 모양·화면 전환과 어긋나지 않는지 들어 봤나요?', '사람 이름·호칭(님, 선배 등)을 그 나라에서 자연스럽게 바꿨나요?', '손동작·색·숫자에 그 나라에서 다른 뜻이 없는지 확인했나요?',
      'AI 음성으로 더빙했다는 사실을 설명란에 표시했나요?', '배경 음악·이미지 사용 권한이 해외 공개에도 유효한가요?'];
    var LC = { en: ['영어권', ['미국은 월/일/연 순서와 마일·파운드·화씨 단위를 씀 — 필요하면 함께 표기', '영국·호주 시청자도 보는지에 따라 철자(color/colour) 통일']],
      ja: ['일본', ['경어 수준(です·ます체 등)을 영상 성격에 맞게 통일', '날짜는 年·月·日 순서, 존칭은 さん 등으로 자연스럽게']],
      zh: ['중국어권', ['중국 본토는 간체, 대만·홍콩은 번체 — 대상 지역에 맞게 선택', '지역별로 같은 사물을 다르게 부르는 낱말이 있는지 확인']],
      es: ['스페인어권', ['스페인과 중남미는 낱말·2인칭 표현이 달라 대상 지역을 먼저 정하기', '숫자 소수점·천 단위 구분 기호(쉼표·마침표)가 한국과 다를 수 있음']],
      vi: ['베트남', ['성조 기호가 빠지면 뜻이 바뀜 — 자막 글꼴이 성조 기호를 제대로 보여 주는지 확인', '나이에 따른 호칭(anh·chị·em 등) 선택']],
      ar: ['아랍어권', ['오른쪽에서 왼쪽으로 읽음 — 자막·화면 글자 배치 확인', '종교·음식·복장 관련 장면이 문화적으로 부담되지 않는지 확인']] };
    var SK = 'gw-db-loc', S = {};
    try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var cur = S._c || 'en';
    var d = document.createElement('div'); d.id = 'gw-db-loc';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0, h = '<div style="border:1px solid #7dd3fc;background:#f0f9ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
        '<b style="display:block;font-size:16px;color:#075985;margin-bottom:4px">🌏 나라별 표현 점검 — 더빙 올리기 전</b>' +
        '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">공개할 언어를 고르고 하나씩 체크하세요. 체크는 이 브라우저에만 저장됩니다.</span><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">';
      for (var k in LC) h += '<button type="button" data-c="' + k + '" style="min-height:36px;border:1px solid #38bdf8;background:' + (k === cur ? '#075985' : '#fff') + ';color:' + (k === cur ? '#fff' : '#075985') + ';border-radius:999px;padding:2px 14px;font:inherit;font-size:13.5px;cursor:pointer">' + LC[k][0] + '</button>';
      h += '</div><div style="font-size:13.5px;font-weight:800;color:#075985">공통 점검 8가지</div><ol style="margin:2px 0 0;padding-left:20px">';
      for (var i = 0; i < CM.length; i++) { var id = cur + ':' + i, on = !!S[id]; if (on) n++;
        h += '<li style="margin:4px 0;word-break:keep-all"><label style="cursor:pointer"><input type="checkbox" data-k="' + id + '"' + (on ? ' checked' : '') + ' style="width:18px;height:18px;vertical-align:-3px;margin-right:6px">' + CM[i] + '</label></li>'; }
      h += '</ol><div style="margin-top:8px;padding:8px 10px;background:#fff;border:1px solid #bae6fd;border-radius:10px"><b style="color:#075985">' + LC[cur][0] + '만의 확인 거리</b><ul style="margin:2px 0 0;padding-left:18px">';
      for (var j = 0; j < LC[cur][1].length; j++) h += '<li style="word-break:keep-all">' + LC[cur][1][j] + '</li>';
      h += '</ul></div><div style="margin-top:8px;font-size:13.5px"><b style="color:#075985">' + LC[cur][0] + ' ' + n + '/' + CM.length + ' 점검 완료</b>' + (n === CM.length ? ' — 이제 그 나라 시청자 한 명에게 먼저 보여 주고 의견을 받아 보세요.' : '') + '</div>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">일반 점검 목록입니다. 가능하면 그 언어를 쓰는 사람의 최종 확인을 받으세요.</div></div>';
      d.innerHTML = h;
    }
    function sv() { S._c = cur; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    d.addEventListener('click', function (ev) {
      var t = ev.target; if (!t.getAttribute) return;
      if (t.getAttribute('data-c')) { cur = t.getAttribute('data-c'); sv(); draw(); }
      else if (t.getAttribute('data-k')) { S[t.getAttribute('data-k')] = t.checked; sv(); draw(); }
    });
    draw();
    g.parentNode.insertBefore(d, g.nextSibling);
