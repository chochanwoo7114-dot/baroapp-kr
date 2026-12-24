    // 삶의 신호 × 여기어때 #9 '멤버십 혜택 → 출석 연속 보상' (2026-12-25)
    // '오늘 신호 확인' 버튼으로 이 기기에만 출석을 남기고, 연속 일수·이번 달 일수·최근 7일을 보여 줍니다. 보상은 배지 이름뿐(돈·쿠폰 아님).
    K = String(K).replace(/\.html$/, '').replace(/\/index$/, '');
    if (K !== 'gipax.kr/lifesignal' || document.getElementById('gx-ls-att')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var SK = 'gxLsAtt', A = []; try { A = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { A = []; }
    function ds(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    var d = document.createElement('section'); d.id = 'gx-ls-att'; d.setAttribute('aria-labelledby', 'gx-ls-att-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #c4b5fd;background:#f5f3ff;border-radius:14px;padding:16px;color:#1e1b4b;line-height:1.6">' +
      '<h2 id="gx-ls-att-h" style="font-size:18px;margin:0 0 4px;color:#5b21b6">🔥 신호 출석 도장</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">오늘의 신호를 읽었다면 도장을 찍어 두세요. 연속으로 찍을수록 배지가 바뀝니다. 기록은 이 기기에만 남고, 재미로 보는 콘텐츠입니다.</p>' +
      '<button type="button" data-a="in" style="min-height:44px;border:0;background:#6d28d9;color:#fff;border-radius:999px;padding:8px 20px;font:inherit;font-size:15px;font-weight:800;cursor:pointer">오늘 신호 확인했어요</button>' +
      '<div data-w style="display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 6px"></div><div data-o aria-live="polite" style="font-size:14px"></div></div>';
    function streak() { var n = 0, t = new Date(); if (A.indexOf(ds(t)) < 0) t.setDate(t.getDate() - 1); while (A.indexOf(ds(t)) >= 0) { n++; t.setDate(t.getDate() - 1); } return n; }
    function draw() {
      var w = d.querySelector('[data-w]'), h = '', t = new Date(), wd = '일월화수목금토';
      for (var i = 6; i >= 0; i--) { var x = new Date(t); x.setDate(t.getDate() - i); var on = A.indexOf(ds(x)) >= 0; h += '<span title="' + ds(x) + '" style="display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:40px;height:48px;border-radius:10px;font-size:12px;border:1px solid ' + (on ? '#6d28d9' : '#cbd5e1') + ';background:' + (on ? '#ede9fe' : '#fff') + ';color:#334155">' + wd[x.getDay()] + '<b style="font-size:16px">' + (on ? '●' : '·') + '</b></span>'; }
      w.innerHTML = h;
      var s = streak(), m = ds(t).slice(0, 7), mc = A.filter(function (v) { return v.slice(0, 7) === m; }).length;
      var b = s >= 30 ? '보름달 배지' : s >= 7 ? '반달 배지' : s >= 3 ? '초승달 배지' : '';
      d.querySelector('[data-o]').innerHTML = '연속 <b>' + s + '일</b> · 이번 달 <b>' + mc + '일</b>' + (b ? ' · 지금 배지: <b style="color:#6d28d9">' + b + '</b>' : '') + '<br><span style="color:#64748b">배지: 3일 연속 초승달 · 7일 반달 · 30일 보름달</span>';
      var bt = d.querySelector('[data-a="in"]'); if (A.indexOf(ds(t)) >= 0) { bt.textContent = '오늘 도장 완료 ✓'; bt.disabled = true; bt.style.opacity = '.7'; }
    }
    draw();
    d.querySelector('[data-a="in"]').addEventListener('click', function () { var k = ds(new Date()); if (A.indexOf(k) < 0) { A.push(k); if (A.length > 400) A = A.slice(-400); try { localStorage.setItem(SK, JSON.stringify(A)); } catch (x) {} } draw(); });
    at.parentNode.insertBefore(d, at);
