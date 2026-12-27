    // 마이이북스토어 독자 시스템 10 '구매 전 목차 검색' (2026-12-28)
    // 낱말을 넣으면 GIP 책 목록(제목·부제·핵심 꼭지·주제)에서 찾아 어느 꼭지에 있는지 보여 줌. 목록 파일(baroapp.kr/shared/books-data.json)은 검색 칸을 처음 쓸 때만 불러옴. 검색어는 저장·전송하지 않음.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-toc')) return;
    var at = document.getElementById('gx-eb-link') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var d = document.createElement('section'); d.id = 'gx-eb-toc'; d.setAttribute('aria-labelledby', 'gx-eb-toc-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-eb-toc-h" style="font-size:18px;margin:0 0 4px;color:#166534">사기 전에 목차부터 찾아보기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">궁금한 낱말(예: 연금, 신용점수, 반도체)을 넣으면 그 내용을 다루는 책과 꼭지를 찾아 드립니다.</p>' +
      '<label for="gx-eb-toc-q" style="font-size:13.5px;display:block">찾을 낱말</label><input id="gx-eb-toc-q" type="search" autocomplete="off" placeholder="예: 신용점수" style="width:100%;max-width:520px;box-sizing:border-box;min-height:44px;border:1px solid #86efac;border-radius:10px;padding:8px 10px;font:inherit;font-size:16px">' +
      '<div data-r role="status" aria-live="polite" style="margin-top:10px;font-size:14px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">찾기 결과는 책 소개 자료의 핵심 꼭지 기준입니다. 실제 목차와 출간 여부는 책마다 다를 수 있으니 예약 전 문의해 주세요(02-783-3114).</p></div>';
    at.parentNode.insertBefore(d, at.id === 'gx-eb-link' ? at.nextSibling : at);
    var R = d.querySelector('[data-r]'), I = d.querySelector('input'), B = null, busy = false, tm = 0;
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    function mark(s, w) { s = esc(s); var i = s.toLowerCase().indexOf(w.toLowerCase()); return i < 0 ? s : s.slice(0, i) + '<mark style="background:#fde047">' + s.slice(i, i + w.length) + '</mark>' + s.slice(i + w.length); }
    function load(cb) {
      if (B) return cb(); if (busy) return; busy = true; R.textContent = '책 목록을 불러오는 중…';
      fetch('https://baroapp.kr/shared/books-data.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { B = (j && j.books) || []; busy = false; cb(); })
        .catch(function () { busy = false; R.innerHTML = '책 목록을 지금 불러오지 못했습니다. 잠시 뒤 다시 시도하거나 02-783-3114로 물어봐 주세요.'; });
    }
    function find() {
      var w = I.value.trim(); if (w.length < 2) { R.textContent = w ? '두 글자 이상 넣어 주세요.' : ''; return; }
      load(function () {
        var lw = w.toLowerCase(), out = [];
        B.forEach(function (b) {
          if (!b || typeof b[2] !== 'string') return;
          var hit = (b[4] || []).filter(function (c) { return String(c).toLowerCase().indexOf(lw) >= 0; });
          var head = (b[2] + ' ' + (b[3] || '') + ' ' + (b[9] || '')).toLowerCase().indexOf(lw) >= 0;
          if (hit.length || head) out.push([b, hit]);
        });
        out.sort(function (a, b) { return b[1].length - a[1].length; });
        if (!out.length) { R.innerHTML = '<b>' + esc(w) + '</b>을(를) 다루는 책을 찾지 못했습니다. 다른 낱말로 찾아보세요.'; return; }
        R.innerHTML = '<b style="color:#166534">' + out.length + '권</b>에서 찾았습니다' + (out.length > 8 ? '(앞 8권만 보여 드립니다)' : '') + '.<ul style="list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px">' +
          out.slice(0, 8).map(function (x) { var b = x[0]; return '<li style="background:#fff;border:1px solid #bbf7d0;border-radius:10px;padding:8px 10px;word-break:keep-all"><b>' + mark(b[2], w) + '</b><span style="display:block;font-size:13px;color:#475569">' + mark(b[3] || '', w) + '</span>' +
            (x[1].length ? '<span style="display:block;font-size:13.5px;margin-top:2px">📑 ' + x[1].map(function (c) { return mark(c, w); }).join(' · ') + '</span>' : '') + '</li>'; }).join('') + '</ul>';
      });
    }
    I.addEventListener('focus', function () { load(function () { if (!I.value.trim()) R.textContent = ''; }); });
    I.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(find, 250); });
