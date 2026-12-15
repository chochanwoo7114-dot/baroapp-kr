    // 뉴스엔진 다음 단계 아이디어 '제목 점검기' — 보도자료 제목을 넣으면 길이·핵심어를 바로 점검 (2026-12-16)
    // 입력한 글은 이 화면 안에서만 계산하고 어디에도 보내지 않습니다. 점수·통계를 지어내지 않습니다.
    if (K !== 'newsengineai.com' || document.getElementById('gw-ne-tc1')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var d = document.createElement('div'); d.id = 'gw-ne-tc1';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ip = 'width:100%;box-sizing:border-box;min-height:44px;border:1px solid #cbd5e1;border-radius:10px;padding:8px 12px;font:inherit;font-size:15px;margin-top:4px';
    d.innerHTML = '<div style="border:1px solid #dbe3ee;background:#f8fafc;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#0F2A4A;margin-bottom:4px">📰 보도자료 제목 점검기</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">제목과 꼭 들어가야 할 핵심어를 넣으면 길이·핵심어 위치·과장 표현을 바로 봅니다. 입력한 글은 이 화면 밖으로 보내지 않습니다.</span>' +
      '<label style="display:block;font-weight:700;font-size:14px">제목<input id="gw-ne-t" type="text" maxlength="200" placeholder="예: OO시, 소상공인 디지털 전환 교육 참가자 모집" style="' + ip + '"></label>' +
      '<label style="display:block;font-weight:700;font-size:14px;margin-top:8px">핵심어(쉼표로 구분)<input id="gw-ne-k" type="text" maxlength="100" placeholder="예: 소상공인, 디지털 전환" style="' + ip + '"></label>' +
      '<ul id="gw-ne-r" aria-live="polite" style="margin:10px 0 0;padding:0;list-style:none"></ul>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><a href="#consult" style="display:inline-flex;align-items:center;min-height:40px;border:1px solid #0F2A4A;color:#0F2A4A;font-weight:800;border-radius:999px;padding:0 16px;font-size:14px;text-decoration:none">제목·본문 상담 남기기</a></div>' +
      '<div style="margin-top:8px;font-size:12.5px;color:#64748b">글자 수와 단어 위치만 세는 간단한 점검입니다. 기사 채택이나 노출을 약속하지 않습니다.</div></div>';
    var T = d.querySelector('#gw-ne-t'), KW = d.querySelector('#gw-ne-k'), R = d.querySelector('#gw-ne-r');
    var BAN = /(최고|유일|1위|보장|최초|국내 최대|세계 최대)/g;
    function li(ok, s) { return '<li style="margin:4px 0;padding:6px 10px;background:#fff;border-radius:8px;border:1px solid ' + (ok ? '#bbf7d0' : '#fde68a') + '">' + (ok ? '✅ ' : '⚠️ ') + s + '</li>'; }
    function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function run() {
      var t = T.value.trim(); if (!t) { R.innerHTML = ''; return; }
      var n = t.length, ns = t.replace(/\s/g, '').length, h = '';
      h += li(n <= 40, '글자 수 ' + n + '자(공백 빼면 ' + ns + '자)' + (n > 40 ? ' — 검색 결과·휴대폰 화면에서 뒷부분이 잘릴 수 있으니 줄여 보세요.' : ''));
      var ks = KW.value.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      for (var i = 0; i < ks.length && i < 5; i++) {
        var p = t.indexOf(ks[i]);
        h += p < 0 ? li(false, "핵심어 '" + esc(ks[i]) + "' — 제목에 없습니다.") : li(p < 15, "핵심어 '" + esc(ks[i]) + "' " + (p + 1) + '번째 글자부터' + (p < 15 ? ' — 앞부분에 있어 눈에 잘 띕니다.' : ' — 앞쪽으로 옮기면 더 잘 보입니다.'));
      }
      var b = t.match(BAN);
      h += li(!b, b ? '확인이 필요한 표현: ' + esc(b.join(', ')) + ' — 근거 자료가 없으면 빼는 것이 안전합니다.' : '과장으로 읽힐 표현이 보이지 않습니다.');
      h += li(!/[!?]{2,}/.test(t), /[!?]{2,}/.test(t) ? '느낌표·물음표가 겹쳐 있습니다. 보도자료 제목에서는 빼는 편이 좋습니다.' : '문장 부호가 깔끔합니다.');
      R.innerHTML = h;
    }
    T.addEventListener('input', run); KW.addEventListener('input', run);
    g.parentNode.insertBefore(d, g.nextSibling);
