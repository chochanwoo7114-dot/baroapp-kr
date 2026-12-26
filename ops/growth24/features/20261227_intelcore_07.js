    // 인텔코어 × LB인베스트먼트 #7 '엄격한 실사(검증) → 모든 수치에 출처·기준일 표기' (2026-12-27) — 뉴스엔진(보도자료 사실 확인)에도 퍼뜨림
    // 글을 붙여 넣으면 숫자가 든 문장마다 출처·기준 시점·단위가 적혀 있는지 표시. 글은 이 브라우저 안에서만 확인하고 저장·전송하지 않음.
    if ((K !== 'intelcore.kr' && K !== 'newsengineai.com') || document.getElementById('gx-numchk')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var NE = K === 'newsengineai.com';
    var RS = /(에 따르면|따르면|발표|집계|조사|통계|자료|밝혔|출처|한국은행|통계청|기획재정부|금융위원회|금융감독원|산업통상|국세청|고용노동부|중소벤처기업부|관세청)/;
    var RD = /([0-9]{4}\s*년|[0-9]{1,2}\s*월|[0-9]{1,2}\s*일|분기|상반기|하반기|전년|지난해|올해|작년|기준일|[0-9]{4}[.\-\/][0-9]{1,2})/;
    var RU = /([0-9]\s*(%|퍼센트|%p|포인트|원|달러|엔|위안|유로|명|건|개|곳|배|톤|배럴|조|억|만|천|가구|대))/;
    var d = document.createElement('section'); d.id = 'gx-numchk'; d.setAttribute('aria-labelledby', 'gx-numchk-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-numchk-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">숫자 문장 확인기 — 출처·기준 시점·단위가 있나요?</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">' + (NE ? '보도자료 초안' : '읽은 기사나 쓰는 글') + '을 붙여 넣으면 숫자가 든 문장마다 세 가지가 적혀 있는지 표시합니다. 글은 이 브라우저 안에서만 확인하고 저장·전송하지 않습니다.</p>' +
      '<textarea data-t rows="5" aria-label="확인할 글" placeholder="예) 통계청에 따르면 2026년 11월 소비자물가는 전년 같은 달보다 올랐다." style="width:100%;box-sizing:border-box;border:1px solid #a5b4fc;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px;resize:vertical"></textarea>' +
      '<button type="button" data-go style="margin-top:8px;min-height:44px;border:0;background:#3730a3;color:#fff;border-radius:999px;padding:4px 18px;font:inherit;font-size:15px;font-weight:700;cursor:pointer">문장 확인하기</button>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">글자 규칙으로 찾는 참고 표시입니다. 숫자가 맞는지는 원문 자료에서 직접 확인하세요.</p></div>';
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function tag(ok, t) { return '<span style="display:inline-block;margin:2px 4px 0 0;padding:1px 8px;border-radius:999px;font-size:12.5px;font-weight:700;' + (ok ? 'background:#dcfce7;color:#166534' : 'background:#fef3c7;color:#92400e') + '">' + (ok ? '✓ ' : '! ') + t + (ok ? '' : ' 없음') + '</span>'; }
    d.querySelector('[data-go]').addEventListener('click', function () {
      var r = d.querySelector('[data-r]'), v = d.querySelector('[data-t]').value;
      var ss = v.split(/[.!?。]+(?=\s|$)|\n+/).map(function (s) { return s.trim(); }).filter(function (s) { return /[0-9]/.test(s); });
      if (!ss.length) { r.innerHTML = '<p style="font-size:14px;margin:0;color:#475569">숫자가 든 문장이 없습니다. 글을 붙여 넣은 뒤 다시 눌러 주세요.</p>'; return; }
      var full = 0, o = '';
      ss.forEach(function (s, i) {
        var a = RS.test(s), b = RD.test(s), c = RU.test(s); if (a && b && c) full++;
        o += '<div style="background:#fff;border:1px solid #c7d2fe;border-radius:10px;padding:8px 12px;margin-bottom:6px;font-size:14px;word-break:break-all"><div>' + (i + 1) + '. ' + esc(s.length > 140 ? s.slice(0, 140) + '…' : s) + '</div>' + tag(a, '출처') + tag(b, '기준 시점') + tag(c, '단위') + '</div>';
      });
      r.innerHTML = '<p style="font-size:14.5px;font-weight:700;margin:0 0 6px;color:#3730a3">숫자 문장 ' + ss.length + '개 가운데 세 가지를 모두 갖춘 문장 ' + full + '개</p>' + o;
    });
    at.parentNode.insertBefore(d, at);
