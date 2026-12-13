    // 나홀로사장 독자 시스템 9 '월말 결산 한 장' (2026-12-14)
    if (K !== 'intelcore.kr/solo' || document.getElementById('gw-solo-month')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwSoloMonth', S = {};
    try { S = JSON.parse(localStorage.getItem(SK) || '{}'); } catch (x) { S = {}; }
    var F = [['s', '이번 달 매출'], ['c', '재료·상품 원가'], ['r', '임대료·관리비'], ['a', '광고·홍보비'], ['e', '기타 비용(통신·수수료 등)']];
    var now = new Date(), ym = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2);
    var d = document.createElement('div'); d.id = 'gw-solo-month';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#3730a3;margin-bottom:4px">🧾 월말 결산 한 장</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">숫자(원)만 넣으면 이번 달 남은 돈과 비용 비중을 바로 보여 줍니다. 이 브라우저에만 저장됩니다.</span>' +
      '<label style="display:block;margin-bottom:6px">결산 월 <input type="month" data-m value="' + ym + '" style="border:1px solid #cbd5e1;border-radius:8px;padding:5px 8px;font:inherit"></label>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px">';
    for (var i = 0; i < F.length; i++) h += '<label style="display:block;font-size:13px;color:#475569">' + F[i][1] + '<input type="number" min="0" step="1000" inputmode="numeric" data-f="' + F[i][0] + '" style="display:block;width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:15px;margin-top:2px"></label>';
    h += '</div><div data-out style="margin-top:10px;font-size:15px" aria-live="polite"></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px"><button type="button" data-a="s" style="border:0;background:#3730a3;color:#fff;font-weight:800;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer">이 달 저장</button>' +
      '<button type="button" data-a="c" style="border:1px solid #c7d2fe;background:#fff;color:#3730a3;font-weight:800;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer">한 장 복사</button></div>' +
      '<div data-h style="margin-top:8px;font-size:13.5px;color:#334155"></div>' +
      '<span style="display:block;margin-top:6px;font-size:12.5px;color:#64748b">세금·인건비 등은 빠진 간이 계산입니다. 신고·세무 판단은 세무 전문가와 확인하세요.</span></div>';
    d.innerHTML = h;
    function n(v) { v = parseFloat(v); return isFinite(v) && v > 0 ? Math.round(v) : 0; }
    function w(v) { return v.toLocaleString('ko-KR') + '원'; }
    function val() { var o = {}; for (var j = 0; j < F.length; j++) o[F[j][0]] = n(d.querySelector('[data-f="' + F[j][0] + '"]').value); return o; }
    function text() { var o = val(), cost = o.c + o.r + o.a + o.e, left = o.s - cost; return { o: o, cost: cost, left: left }; }
    function show() {
      var t = text(), out = d.querySelector('[data-out]');
      if (!t.o.s && !t.cost) { out.innerHTML = ''; return; }
      var pct = t.o.s ? Math.round(t.cost / t.o.s * 100) : 0;
      out.innerHTML = '비용 합계 <b>' + w(t.cost) + '</b> · 남은 돈 <b style="color:' + (t.left < 0 ? '#b91c1c' : '#15803d') + '">' + w(t.left) + '</b>' + (t.o.s ? ' · 매출 대비 비용 ' + pct + '%' : '');
    }
    function hist() {
      var ks = Object.keys(S).sort().reverse().slice(0, 3), el = d.querySelector('[data-h]');
      el.innerHTML = ks.length ? '<b>저장한 달</b> ' + ks.map(function (k) { var o = S[k], c = o.c + o.r + o.a + o.e; return k + ': 남은 돈 ' + w(o.s - c); }).join(' · ') : '';
    }
    function load(m) { var o = S[m] || {}; for (var j = 0; j < F.length; j++) d.querySelector('[data-f="' + F[j][0] + '"]').value = o[F[j][0]] || ''; show(); }
    d.addEventListener('input', function (ev) { if (ev.target.getAttribute('data-f') !== null) show(); });
    d.querySelector('[data-m]').addEventListener('change', function () { load(this.value); });
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      var m = d.querySelector('[data-m]').value || ym, t = text();
      if (a === 's') { S[m] = t.o; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} hist(); ev.target.textContent = '저장됨'; setTimeout(function () { ev.target.textContent = '이 달 저장'; }, 1500); return; }
      var s = '[' + m + ' 월말 결산]\n'; for (var j = 0; j < F.length; j++) s += F[j][1] + ': ' + w(t.o[F[j][0]]) + '\n'; s += '비용 합계: ' + w(t.cost) + '\n남은 돈: ' + w(t.left);
      try { navigator.clipboard.writeText(s).then(function () { ev.target.textContent = '복사됨'; setTimeout(function () { ev.target.textContent = '한 장 복사'; }, 1500); }, function () {}); } catch (x) {}
    });
    load(ym); hist();
    g.parentNode.insertBefore(d, g.nextSibling);
