    // GIP-AITX × 리벨리온 #2 '도입 전후 시간 절감을 기록' + 독자 시스템 3 '도입 전후 비교 기록장' (2026-12-15) — 비즈오토 독자 2 '자동화 전후 시간 계산기'로 퍼뜨림
    if ((K !== 'gipax.kr' && K !== 'bizauto.co.kr') || document.getElementById('gw-ax-log')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwAxLog', L = [];
    try { L = JSON.parse(localStorage.getItem(SK) || '[]'); } catch (x) { L = []; }
    function es(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var IN = 'display:block;width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:15px;margin-top:2px;min-height:40px';
    var d = document.createElement('div'); d.id = 'gw-ax-log';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #a7f3d0;background:#ecfdf5;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#065f46;margin-bottom:4px">📒 도입 전후 비교 기록장</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">AI·자동화를 쓰기 전과 후에 같은 업무 한 번이 몇 분 걸렸는지 적으세요. 한 달 기준으로 아낀 시간을 계산해 쌓아 둡니다. 이 브라우저에만 저장됩니다.</span>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">' +
      '<label style="font-size:13px;color:#475569">업무 이름<input data-k="n" placeholder="예: 견적서 작성" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">도입 전(분/회)<input data-k="b" type="number" min="0" inputmode="numeric" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">도입 후(분/회)<input data-k="a" type="number" min="0" inputmode="numeric" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#475569">한 달 횟수<input data-k="c" type="number" min="0" inputmode="numeric" style="' + IN + '"></label></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-a="add" style="min-height:40px;border:0;background:#065f46;color:#fff;font-weight:800;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">기록 추가</button>' +
      '<button type="button" data-a="copy" style="min-height:40px;border:1px solid #065f46;background:#fff;color:#065f46;font-weight:800;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">기록 복사</button>' +
      '<button type="button" data-a="clr" style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#475569;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">모두 지우기</button></div>' +
      '<div data-r style="margin-top:10px" aria-live="polite"></div></div>';
    function txt() { var t = 0, s = ''; for (var i = 0; i < L.length; i++) { var m = (L[i].b - L[i].a) * L[i].c / 60; t += m; s += L[i].d + ' ' + L[i].n + ': ' + L[i].b + '분→' + L[i].a + '분 × 월 ' + L[i].c + '회 = 월 ' + m.toFixed(1) + '시간\n'; } return { s: s, t: t }; }
    function show() {
      var r = d.querySelector('[data-r]'); if (!L.length) { r.innerHTML = '<span style="color:#64748b;font-size:13.5px">아직 기록이 없습니다.</span>'; return; }
      var o = txt(); r.innerHTML = '<ul style="margin:0;padding-left:18px">' + o.s.trim().split('\n').map(function (l) { return '<li>' + es(l) + '</li>'; }).join('') + '</ul><b style="display:block;margin-top:6px;color:#065f46">한 달에 아낀 시간 합계: 약 ' + o.t.toFixed(1) + '시간</b><span style="font-size:12.5px;color:#64748b">직접 적은 숫자로 계산한 값입니다.</span>';
    }
    show();
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      if (a === 'add') {
        var q = function (k) { return d.querySelector('[data-k="' + k + '"]').value; };
        var n = q('n').trim(), b = parseFloat(q('b')), af = parseFloat(q('a')), c = parseFloat(q('c'));
        if (!n || !(b >= 0) || !(af >= 0) || !(c > 0)) { d.querySelector('[data-r]').innerHTML = '<span style="color:#b45309;font-weight:700">업무 이름·전후 시간·한 달 횟수를 모두 적어 주세요.</span>'; return; }
        var t = new Date(); L.push({ d: (t.getMonth() + 1) + '/' + t.getDate(), n: n.slice(0, 40), b: b, a: af, c: c }); if (L.length > 20) L.shift();
      } else if (a === 'clr') { L = []; }
      else if (a === 'copy') { var s = '[도입 전후 비교 기록]\n' + txt().s + '합계: 월 약 ' + txt().t.toFixed(1) + '시간'; try { navigator.clipboard.writeText(s); ev.target.textContent = '복사했습니다'; } catch (x) {} return; }
      try { localStorage.setItem(SK, JSON.stringify(L)); } catch (x) {}
      show();
    });
    g.parentNode.insertBefore(d, g.nextSibling);
