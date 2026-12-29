    // 보조24 독자 2 '신청 마감 달력 저장' + 강점 2 '오늘 마감 알림' → 정책자금 독자 4 '자금별 마감 달력'으로 퍼뜨림 (2026-12-30)
    // 사용자가 공고문에서 직접 확인한 이름·마감일만 적습니다. 마감일·금액을 지어내지 않습니다.
    // 목록은 이 기기(localStorage)에만 저장하고, '달력에 넣기'는 .ics 파일을 이 기기에서 바로 만듭니다(서버 전송 없음).
    var CFG = {
      'bojo24.co.kr': { id: 'gx-bj-due', key: 'gx-bj-due-v1', c: '#0f766e', bg: '#f0fdfa', bd: '#99f6e4',
        t: '🗓 내 지원금 신청 마감 달력', what: '지원금 이름', ph: '예: ○○구 청년 월세 지원',
        p: '공고문에서 확인한 신청 마감일을 적어 두면, 남은 날짜 순서로 보여 주고 오늘·7일 안에 마감되는 것을 맨 위에 알려 드립니다.' },
      'policyfund.co.kr': { id: 'gx-pf-due', key: 'gx-pf-due-v1', c: '#1d4ed8', bg: '#eff6ff', bd: '#bfdbfe',
        t: '🗓 자금별 신청 마감 달력', what: '자금·사업 이름', ph: '예: ○○ 창업 지원 사업',
        p: '정책자금은 공고마다 접수 기간이 짧을 수 있습니다. 공고문에서 확인한 마감일을 적어 두고 서류 준비 순서를 거꾸로 잡아 보세요.' }
    };
    var C = CFG[K]; if (!C || document.getElementById(C.id)) return;
    var ref = document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var L = [];
    try { L = JSON.parse(localStorage.getItem(C.key) || '[]'); if (!Array.isArray(L)) L = []; } catch (x) { L = []; }
    function save() { try { localStorage.setItem(C.key, JSON.stringify(L)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
    function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
    function left(ds) { var p = String(ds).split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); return Math.round((d - today()) / 864e5); }
    var d = document.createElement('section'); d.id = C.id; d.setAttribute('aria-labelledby', C.id + '-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var B = 'min-height:44px;padding:0 14px;border-radius:10px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;';
    function draw() {
      L.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
      var soon = L.filter(function (x) { var n = left(x.d); return n >= 0 && n <= 7; });
      var h = '<div style="border:1px solid ' + C.bd + ';background:' + C.bg + ';border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="' + C.id + '-h" style="font-size:18px;margin:0 0 4px;color:' + C.c + '">' + C.t + '</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 10px">' + C.p + '</p>' +
        '<div role="status" aria-live="polite" style="font-size:14px;font-weight:700;margin:0 0 8px;color:' + (soon.length ? '#b91c1c' : '#475569') + '">' +
        (soon.length ? '⏰ 7일 안에 마감: ' + soon.map(function (x) { var n = left(x.d); return esc(x.n) + ' (' + (n === 0 ? '오늘 마감' : 'D-' + n) + ')'; }).join(', ') : (L.length ? '7일 안에 마감되는 항목은 없습니다.' : '아직 적은 마감일이 없습니다.')) + '</div>' +
        '<form data-f style="display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end">' +
        '<label style="flex:1 1 220px;font-size:13px;font-weight:700">' + C.what + '<input data-n required maxlength="60" placeholder="' + C.ph + '" style="display:block;width:100%;box-sizing:border-box;min-height:44px;border:1px solid ' + C.bd + ';border-radius:10px;padding:0 12px;font:inherit;font-size:15px;margin-top:2px"></label>' +
        '<label style="flex:0 1 180px;font-size:13px;font-weight:700">마감일<input data-d type="date" required style="display:block;width:100%;box-sizing:border-box;min-height:44px;border:1px solid ' + C.bd + ';border-radius:10px;padding:0 10px;font:inherit;font-size:15px;margin-top:2px"></label>' +
        '<button type="submit" style="' + B + 'border:0;background:' + C.c + ';color:#fff">추가</button></form>';
      if (L.length) {
        h += '<ul style="list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px">';
        L.forEach(function (x, i) {
          var n = left(x.d), tag = n < 0 ? '마감 지남' : n === 0 ? '오늘 마감' : 'D-' + n;
          var col = n < 0 ? '#94a3b8' : n <= 7 ? '#b91c1c' : C.c;
          h += '<li style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#fff;border:1px solid ' + C.bd + ';border-radius:10px;padding:8px 10px">' +
            '<b style="min-width:72px;color:' + col + '">' + tag + '</b><span style="flex:1 1 160px;' + (n < 0 ? 'text-decoration:line-through;color:#94a3b8' : '') + '">' + esc(x.n) + ' <small style="color:#64748b">(' + esc(x.d) + ')</small></span>' +
            '<button type="button" data-del="' + i + '" aria-label="' + esc(x.n) + ' 지우기" style="' + B + 'border:1px solid #cbd5e1;background:#fff;color:#334155">지우기</button></li>';
        });
        h += '</ul><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' +
          '<button type="button" data-ics style="' + B + 'border:1px solid ' + C.c + ';background:#fff;color:' + C.c + '">📥 휴대폰·PC 달력에 넣기(.ics)</button></div>';
      }
      h += '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">마감일은 반드시 공고문·기관 누리집에서 다시 확인하세요. 적은 내용은 이 기기에만 저장되며 어디에도 보내지 않습니다.</p></div>';
      d.innerHTML = h;
      var f = d.querySelector('[data-f]');
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var n = (d.querySelector('[data-n]').value || '').trim(), dd = d.querySelector('[data-d]').value;
        if (!n || !/^\d{4}-\d{2}-\d{2}$/.test(dd)) return;
        if (L.length >= 30) L.shift();
        L.push({ n: n.slice(0, 60), d: dd }); save(); draw();
      });
      Array.prototype.forEach.call(d.querySelectorAll('[data-del]'), function (b) {
        b.addEventListener('click', function () { L.splice(+b.getAttribute('data-del'), 1); save(); draw(); });
      });
      var ib = d.querySelector('[data-ics]');
      if (ib) ib.addEventListener('click', function () {
        var s = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//GIP//deadline//KO\r\n';
        L.forEach(function (x, i) {
          if (left(x.d) < 0) return;
          var a = x.d.replace(/-/g, ''), p = x.d.split('-'), nx = new Date(+p[0], +p[1] - 1, +p[2] + 1);
          var b = nx.getFullYear() + ('0' + (nx.getMonth() + 1)).slice(-2) + ('0' + nx.getDate()).slice(-2);
          s += 'BEGIN:VEVENT\r\nUID:' + a + '-' + i + '@' + K.replace(/[^a-z0-9.]/g, '') + '\r\nDTSTAMP:' + a + 'T000000Z\r\nDTSTART;VALUE=DATE:' + a + '\r\nDTEND;VALUE=DATE:' + b + '\r\nSUMMARY:' + String(x.n).replace(/[\r\n,;\\]/g, ' ') + ' 신청 마감\r\nBEGIN:VALARM\r\nTRIGGER:-P3D\r\nACTION:DISPLAY\r\nDESCRIPTION:마감 3일 전\r\nEND:VALARM\r\nEND:VEVENT\r\n';
        });
        s += 'END:VCALENDAR\r\n';
        try { var u = URL.createObjectURL(new Blob([s], { type: 'text/calendar;charset=utf-8' })); var a2 = document.createElement('a'); a2.href = u; a2.download = 'deadline.ics'; document.body.appendChild(a2); a2.click(); a2.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); } catch (x) {}
      });
    }
    draw();
    ref.parentNode.insertBefore(d, ref);
