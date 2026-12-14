    // 비즈오토 × 티오더 #1 '가장 반복이 많은 업무 1개부터 자동화' + 독자 시스템 1 '업무 시간 기록 → 자동화 순위표' (2026-12-15)
    if (K !== 'bizauto.co.kr' || document.getElementById('gw-ba-rank')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwBaRank', R = [];
    try { R = JSON.parse(localStorage.getItem(SK) || '[]'); } catch (x) { R = []; }
    if (!R.length) R = [{ n: '', m: '', f: '5' }, { n: '', m: '', f: '5' }, { n: '', m: '', f: '1' }];
    function es(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var FQ = [['5', '매일(주 5회)'], ['3', '주 3회'], ['1', '주 1회'], ['0.25', '월 1회']];
    var IN = 'border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:15px;box-sizing:border-box;min-height:40px';
    var d = document.createElement('div'); d.id = 'gw-ba-rank';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function row(r, i) {
      var o = ''; for (var j = 0; j < FQ.length; j++) o += '<option value="' + FQ[j][0] + '"' + (String(r.f) === FQ[j][0] ? ' selected' : '') + '>' + FQ[j][1] + '</option>';
      return '<div data-row style="display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr) minmax(0,1.2fr);gap:6px;margin-bottom:6px">' +
        '<input aria-label="업무 ' + (i + 1) + ' 이름" data-k="n" placeholder="예: 거래명세서 엑셀 입력" value="' + es(r.n) + '" style="' + IN + ';width:100%">' +
        '<input aria-label="업무 ' + (i + 1) + ' 한 번에 걸리는 분" data-k="m" type="number" min="0" inputmode="numeric" placeholder="한 번에 분" value="' + es(r.m) + '" style="' + IN + ';width:100%">' +
        '<select aria-label="업무 ' + (i + 1) + ' 빈도" data-k="f" style="' + IN + ';width:100%">' + o + '</select></div>';
    }
    function draw() {
      var h = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
        '<b style="display:block;font-size:16px;color:#075985;margin-bottom:4px">⏱️ 자동화 순위표 — 무엇부터 맡길까요?</b>' +
        '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">반복하는 업무와 한 번에 걸리는 시간(분), 빈도를 적으면 한 달에 드는 시간 순으로 줄을 세웁니다. 맨 위 업무 하나부터 자동화해 보세요. 이 브라우저에만 저장됩니다.</span><div data-rows>';
      for (var i = 0; i < R.length; i++) h += row(R[i], i);
      h += '</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">' +
        '<button type="button" data-a="add" style="min-height:40px;border:1px solid #075985;background:#fff;color:#075985;font-weight:800;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">+ 업무 추가</button>' +
        '<button type="button" data-a="go" style="min-height:40px;border:0;background:#075985;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">순위 보기·저장</button></div>' +
        '<div data-r style="margin-top:10px" aria-live="polite"></div></div>';
      d.innerHTML = h;
    }
    function read() {
      var rs = d.querySelectorAll('[data-row]'), out = [];
      for (var i = 0; i < rs.length; i++) out.push({ n: rs[i].querySelector('[data-k="n"]').value.trim(), m: rs[i].querySelector('[data-k="m"]').value, f: rs[i].querySelector('[data-k="f"]').value });
      return out;
    }
    draw();
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      R = read();
      if (a === 'add') { if (R.length < 8) R.push({ n: '', m: '', f: '5' }); draw(); return; }
      try { localStorage.setItem(SK, JSON.stringify(R)); } catch (x) {}
      var L = []; for (var i = 0; i < R.length; i++) { var m = parseFloat(R[i].m), f = parseFloat(R[i].f); if (R[i].n && m > 0) L.push({ n: R[i].n, h: m * f * 4.3 / 60 }); }
      L.sort(function (x, y) { return y.h - x.h; });
      var r = d.querySelector('[data-r]');
      if (!L.length) { r.innerHTML = '<span style="color:#b45309;font-weight:700">업무 이름과 걸리는 시간(분)을 하나 이상 적어 주세요.</span>'; return; }
      var t = 0, li = ''; for (var k = 0; k < L.length; k++) { t += L[k].h; li += '<li style="margin:3px 0">' + (k === 0 ? '<b style="color:#075985">' : '') + es(L[k].n) + ' — 한 달 약 ' + L[k].h.toFixed(1) + '시간' + (k === 0 ? ' ← 먼저 자동화' : '') + (k === 0 ? '</b>' : '') + '</li>'; }
      r.innerHTML = '<ol style="margin:0;padding-left:20px">' + li + '</ol><div style="margin-top:6px;font-size:13.5px;color:#334155">적은 업무 합계: 한 달 약 ' + t.toFixed(1) + '시간 (한 달 4.3주로 계산한 추정치)</div>';
    });
    g.parentNode.insertBefore(d, g.nextSibling);
