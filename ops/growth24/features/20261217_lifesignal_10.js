    // 삶의 신호 강점 #10 '재미로 보는 콘텐츠라는 고지' + 독자 시스템 5 '신호 기록장(맞았나 적어 보기)' + 독자 10 '고지 고정' (2026-12-17)
    if (K.replace(/\/index$/, '') !== 'gipax.kr/lifesignal' || document.getElementById('gw-ls-log')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gw-ls-log', L = [];
    try { L = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { L = []; }
    function sv() { try { localStorage.setItem(SK, JSON.stringify(L.slice(0, 60))); } catch (x) {} }
    function es(t) { return String(t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function td() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    var M = { y: ['맞았어요', '#15803d'], s: ['조금', '#b45309'], n: ['아니었어요', '#64748b'] };
    var d = document.createElement('div'); d.id = 'gw-ls-log';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:14px;padding:14px 16px;color:#1f2937;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#92400e;margin-bottom:4px">📒 나의 신호 기록장 — 맞았나 적어 보기</b>' +
      '<div style="font-size:13px;background:#fff;border:1px dashed #f59e0b;border-radius:10px;padding:6px 10px;margin:4px 0 10px;color:#78350f"><b>재미로 보는 참고용 콘텐츠입니다.</b> 사주·타로·꿈풀이는 앞날을 정해 주지 않습니다. 건강·돈·법률 같은 중요한 결정은 꼭 전문가와 상의하세요.</div>' +
      '<label style="display:block;font-size:13.5px;color:#334155">오늘 받은 신호 한 줄을 적어 두세요</label>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px"><input data-t type="text" maxlength="80" placeholder="예: 오늘은 말을 아끼라는 신호" style="flex:1 1 220px;min-width:0;min-height:40px;border:1px solid #fcd34d;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px;box-sizing:border-box">' +
      '<button type="button" data-a="add" style="min-height:40px;border:0;background:#b45309;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">기록하기</button></div>' +
      '<div data-st style="margin-top:10px;font-size:13.5px;color:#334155"></div><ul data-l style="list-style:none;margin:6px 0 0;padding:0"></ul>' +
      '<div style="margin-top:6px;font-size:12.5px;color:#64748b">기록은 이 브라우저에만 저장되고 어디에도 보내지 않습니다. 하루가 지난 뒤 \'맞았나\'를 눌러 보세요.</div></div>';
    function draw() {
      var c = { y: 0, s: 0, n: 0 }, h = '';
      for (var i = 0; i < L.length; i++) if (L[i].r) c[L[i].r]++;
      var tot = c.y + c.s + c.n;
      d.querySelector('[data-st]').innerHTML = L.length ? ('기록 ' + L.length + '개 · 돌아본 것 ' + tot + '개' + (tot ? ' (맞았어요 ' + c.y + ' · 조금 ' + c.s + ' · 아니었어요 ' + c.n + ')' : '')) : '아직 기록이 없습니다. 첫 신호를 적어 보세요.';
      for (var j = 0; j < Math.min(L.length, 14); j++) {
        var it = L[j], b = '';
        for (var k in M) b += '<button type="button" data-r="' + k + '" data-i="' + j + '" style="min-height:32px;margin:2px 4px 0 0;border:1px solid ' + M[k][1] + ';background:' + (it.r === k ? M[k][1] : '#fff') + ';color:' + (it.r === k ? '#fff' : M[k][1]) + ';border-radius:999px;padding:2px 10px;font:inherit;font-size:12.5px;cursor:pointer">' + M[k][0] + '</button>';
        h += '<li style="border-top:1px solid #fde68a;padding:7px 0;word-break:keep-all"><span style="font-size:12.5px;color:#92400e">' + es(it.d) + '</span> ' + es(it.t) +
          '<button type="button" data-x="' + j + '" aria-label="이 기록 지우기" style="float:right;border:0;background:none;color:#94a3b8;cursor:pointer;font-size:13px;min-height:28px">지우기</button><div>' + b + '</div></li>';
      }
      d.querySelector('[data-l]').innerHTML = h;
    }
    d.addEventListener('click', function (ev) {
      var t = ev.target; if (!t.getAttribute) return;
      if (t.getAttribute('data-a') === 'add') { var v = d.querySelector('[data-t]').value.trim(); if (!v) return; L.unshift({ d: td(), t: v, r: '' }); d.querySelector('[data-t]').value = ''; sv(); draw(); }
      else if (t.getAttribute('data-r')) { var i = +t.getAttribute('data-i'), r = t.getAttribute('data-r'); if (L[i]) { L[i].r = L[i].r === r ? '' : r; sv(); draw(); } }
      else if (t.getAttribute('data-x')) { L.splice(+t.getAttribute('data-x'), 1); sv(); draw(); }
    });
    draw();
    g.parentNode.insertBefore(d, g.nextSibling);
