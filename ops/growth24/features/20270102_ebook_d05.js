    // 마이이북스토어 독자 시스템 5 '시리즈 진도표' + 강점 5 '독자 취향 추천 — 읽은 책 기준 다음 책' (2027-01-02)
    // 주제 → 시리즈를 고르면 그 시리즈 책 목록에 '읽음' 표시를 하고 진도(읽은 권 / 전체 권)와 '다음에 읽을 책'(같은 시리즈에서 아직 안 읽은 첫 권)을 보여 줌.
    // 책 목록은 baroapp.kr/shared/books-data.json(목차 검색과 같은 파일)을 '진도표 열기'를 누를 때만 불러옴. 표시는 이 기기에만 저장, 전송 없음.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-prog')) return;
    var at = document.getElementById('gx-eb-toc') || document.getElementById('gx-eb-link') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gx-eb-prog-v1', S = { t: '', s: '', r: {} }; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && typeof o === 'object') { S.t = o.t || ''; S.s = o.s || ''; S.r = o.r || {}; } } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var ip = 'min-height:42px;border:1px solid #fcd34d;border-radius:10px;padding:4px 10px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var d = document.createElement('section'); d.id = 'gx-eb-prog'; d.setAttribute('aria-labelledby', 'gx-eb-prog-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-eb-prog-h" style="font-size:18px;margin:0 0 4px;color:#92400e">시리즈 진도표 — 어디까지 읽었고, 다음은 무엇일까</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">주제와 시리즈를 고르고 읽은 책에 표시하면, 진도와 같은 시리즈에서 다음에 읽을 책을 알려 드립니다. 표시는 이 기기에만 저장됩니다.</p>' +
      '<button type="button" data-open style="min-height:42px;border:0;background:#92400e;color:#fff;border-radius:999px;padding:4px 18px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">진도표 열기</button>' +
      '<div data-sel hidden style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;font-size:14px"><label>주제<select data-t style="' + ip + '"></select></label><label>시리즈<select data-s style="' + ip + '"></select></label></div>' +
      '<div data-r role="status" aria-live="polite" style="margin-top:10px;font-size:14px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">목록은 책 소개 자료 기준입니다. 출간 여부와 실제 순서는 책마다 다를 수 있으니 예약 전 문의해 주세요(02-783-3114).</p></div>';
    at.parentNode.insertBefore(d, at.nextSibling);
    var R = d.querySelector('[data-r]'), SEL = d.querySelector('[data-sel]'), ST = d.querySelector('[data-t]'), SS = d.querySelector('[data-s]'), OP = d.querySelector('[data-open]');
    var B = null, busy = false, TH = {};
    function load(cb) {
      if (B) return cb(); if (busy) return; busy = true; R.textContent = '책 목록을 불러오는 중…';
      fetch('https://baroapp.kr/shared/books-data.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
        B = ((j && j.books) || []).filter(function (b) { return b && b[1] && b[2] && b[9]; }); var names = (j && j.themes) || [];
        B.forEach(function (b) { var t = String(b[1]).split('-')[0]; if (!TH[t]) { var n = parseInt(t.replace(/[^0-9]/g, ''), 10); TH[t] = { n: names[n - 1] || t, s: {} }; } (TH[t].s[b[9]] = TH[t].s[b[9]] || []).push(b); });
        busy = false; cb();
      }).catch(function () { busy = false; R.innerHTML = '책 목록을 지금 불러오지 못했습니다. 잠시 뒤 다시 시도하거나 02-783-3114로 물어봐 주세요.'; });
    }
    function fillT() { ST.innerHTML = Object.keys(TH).map(function (t) { return '<option value="' + esc(t) + '">' + esc(TH[t].n) + '</option>'; }).join(''); if (!TH[S.t]) S.t = Object.keys(TH)[0] || ''; ST.value = S.t; }
    function fillS() { var ss = TH[S.t] ? Object.keys(TH[S.t].s) : []; SS.innerHTML = ss.map(function (s) { return '<option value="' + esc(s) + '">' + esc(s) + '</option>'; }).join(''); if (ss.indexOf(S.s) < 0) S.s = ss[0] || ''; SS.value = S.s; }
    function draw() {
      var list = (TH[S.t] && TH[S.t].s[S.s]) || []; if (!list.length) { R.textContent = '시리즈를 골라 주세요.'; return; }
      var done = list.filter(function (b) { return S.r[b[1]]; }).length, next = null;
      for (var i = 0; i < list.length; i++) if (!S.r[list[i][1]]) { next = list[i]; break; }
      var pct = Math.round(done / list.length * 100);
      R.innerHTML = '<p style="margin:0 0 4px"><b>' + done + ' / ' + list.length + '권 읽음</b></p>' +
        '<div role="progressbar" aria-valuemin="0" aria-valuemax="' + list.length + '" aria-valuenow="' + done + '" aria-label="시리즈 진도" style="height:10px;background:#fde68a;border-radius:999px;overflow:hidden;max-width:520px"><div style="height:100%;width:' + pct + '%;background:#92400e"></div></div>' +
        '<p style="margin:8px 0;background:#fff;border:1px solid #fde68a;border-radius:10px;padding:8px 12px;word-break:keep-all">' + (next ? '📖 <b>다음에 읽을 책</b>: ' + esc(next[2]) + (next[3] ? ' <span style="color:#475569">— ' + esc(next[3]) + '</span>' : '') : '🎉 이 시리즈를 모두 읽었습니다. 다른 시리즈를 골라 보세요.') + '</p>' +
        '<ul style="list-style:none;margin:0;padding:0;display:grid;gap:4px">' + list.map(function (b) { return '<li><label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;word-break:keep-all"><input type="checkbox" data-id="' + esc(b[1]) + '"' + (S.r[b[1]] ? ' checked' : '') + ' style="width:20px;height:20px;margin-top:2px;flex:none"><span>' + esc(b[2]) + '</span></label></li>'; }).join('') + '</ul>';
      Array.prototype.forEach.call(R.querySelectorAll('input[data-id]'), function (c) { c.addEventListener('change', function () { var id = c.getAttribute('data-id'); if (c.checked) S.r[id] = 1; else delete S.r[id]; save(); draw(); }); });
    }
    function open() { load(function () { OP.hidden = true; SEL.hidden = false; SEL.style.display = 'grid'; fillT(); fillS(); save(); draw(); }); }
    SEL.style.display = 'none';
    OP.addEventListener('click', open);
    ST.addEventListener('change', function () { S.t = ST.value; S.s = ''; fillS(); save(); draw(); });
    SS.addEventListener('change', function () { S.s = SS.value; save(); draw(); });
