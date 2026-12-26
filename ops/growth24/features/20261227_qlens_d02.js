    // 큐렌즈 독자 시스템 2 '숫자 하나를 문장으로 풀어주는 해설' (2026-12-27)
    // 지표 이름·이전 값·현재 값·단위·비교 기간을 넣으면 변화량·변화율을 계산해 한 문장으로 풀어 줌. 빈 칸이나 숫자가 아니면 결과를 내지 않음(FAIL-CLOSED). 투자 권유 아님.
    if (!/^intelcore\.kr\/qlens(\.html)?$/.test(K) || document.getElementById('gx-ql-say')) return;
    var at = document.getElementById('gx-ql-read') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var ip = 'min-height:42px;border:1px solid #fcd34d;border-radius:10px;padding:4px 8px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var d = document.createElement('section'); d.id = 'gx-ql-say'; d.setAttribute('aria-labelledby', 'gx-ql-say-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ql-say-h" style="font-size:18px;margin:0 0 4px;color:#92400e">숫자 → 문장 해설기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">지표 값 두 개를 넣으면 얼마나, 어느 쪽으로 바뀌었는지 한 문장으로 풀어 드립니다. 숫자는 직접 넣는 값만 씁니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;font-size:14px">' +
      '<label>지표 이름<br><input data-k="n" maxlength="20" placeholder="예) 원·달러 환율" style="' + ip + '"></label>' +
      '<label>이전 값<br><input data-k="a" inputmode="decimal" placeholder="숫자" style="' + ip + '"></label>' +
      '<label>현재 값<br><input data-k="b" inputmode="decimal" placeholder="숫자" style="' + ip + '"></label>' +
      '<label>단위<br><select data-k="u" style="' + ip + '"><option value="">없음</option><option value="%">%</option><option value="원">원</option><option value="달러">달러</option><option value="포인트">포인트</option></select></label>' +
      '<label>비교 기간<br><select data-k="p" style="' + ip + '"><option value="전날">전날</option><option value="지난주">지난주</option><option value="지난달">지난달</option><option value="1년 전">1년 전</option></select></label></div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">계산만 해 드리는 교육용 도구이며, 숫자 하나로 방향을 단정하지 않습니다. 투자 권유 아님.</p></div>';
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function num(s) { s = String(s || '').replace(/,/g, '').trim(); return /^-?[0-9]+(\.[0-9]+)?$/.test(s) ? parseFloat(s) : null; }
    function fmt(x) { var a = Math.round(Math.abs(x) * 100) / 100; return a.toLocaleString('ko-KR', { maximumFractionDigits: 2 }); }
    var r = d.querySelector('[data-r]');
    function v(k) { return d.querySelector('[data-k="' + k + '"]').value; }
    function draw() {
      var n = v('n').trim(), a = num(v('a')), b = num(v('b')), u = v('u'), p = v('p');
      if (!n || a === null || b === null) { r.innerHTML = '<p style="font-size:14px;margin:0;color:#92400e">지표 이름과 두 값을 숫자로 모두 넣으면 해설이 나옵니다. 빈 칸이 있으면 결과를 내지 않습니다.</p>'; return; }
      var df = b - a, du = u === '%' ? '%포인트' : u, s;
      if (df === 0) s = esc(n) + '은(는) ' + p + '과 같은 ' + fmt(b) + u + '로, 변화가 없습니다.';
      else {
        s = esc(n) + '은(는) ' + p + ' ' + (a < 0 ? '-' : '') + fmt(a) + u + '에서 이번에 ' + (b < 0 ? '-' : '') + fmt(b) + u + '(으)로 ' + fmt(df) + (du ? ' ' + du : '') + ' ' + (df > 0 ? '올랐습니다' : '내렸습니다');
        s += a !== 0 ? '(변화율 ' + (df > 0 ? '+' : '-') + fmt(df / Math.abs(a) * 100) + '%).' : '. 이전 값이 0이라 변화율은 계산하지 않습니다.';
      }
      r.innerHTML = '<div style="background:#fff;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;font-size:15.5px;word-break:keep-all"><b>' + s + '</b><div style="font-size:14px;color:#475569;margin-top:4px">같은 기간 다른 지표(거래량·환율·금리 등)와 함께 보면 이 변화가 넓은 흐름인지 한 지표만의 움직임인지 가늠할 수 있습니다.</div></div>';
    }
    [].forEach.call(d.querySelectorAll('[data-k]'), function (e) { e.addEventListener(e.tagName === 'SELECT' ? 'change' : 'input', draw); });
    draw();
    if (at.id === 'gx-ql-read') at.parentNode.insertBefore(d, at.nextSibling); else at.parentNode.insertBefore(d, at);
