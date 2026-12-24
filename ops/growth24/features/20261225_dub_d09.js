    // 다국어 영상 독자 시스템 9 '해외 반응 기록장' (2026-12-25)
    // 언어별로 올린 영상의 조회수·댓글 수·메모를 직접 적어 이 기기에 쌓고, 언어별 합계와 CSV 복사를 제공합니다. 외부 통계 연결 없음.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/dub' || document.getElementById('gx-db-log')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var L = ['영어', '일본어', '중국어', '스페인어', '베트남어', '인도네시아어', '태국어', '프랑스어', '독일어', '아랍어', '기타'];
    var SK = 'gxDbLog', R = []; try { R = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (x) { R = []; }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var ip = 'min-height:40px;border:1px solid #cbd5e1;border-radius:8px;padding:4px 8px;font:inherit;font-size:14px;box-sizing:border-box;width:100%';
    var d = document.createElement('section'); d.id = 'gx-db-log'; d.setAttribute('aria-labelledby', 'gx-db-log-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-db-log-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">🌏 해외 반응 기록장</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">언어별로 올린 영상의 반응을 채널 통계에서 보고 직접 적어 두세요. 어느 언어부터 더 키울지 정할 때 씁니다. 기록은 이 기기에만 남습니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px">' +
      '<select data-f="l" aria-label="언어" style="' + ip + '">' + L.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select>' +
      '<input data-f="t" maxlength="60" placeholder="영상 제목" style="' + ip + '"><input data-f="v" type="number" min="0" placeholder="조회수" style="' + ip + '"><input data-f="c" type="number" min="0" placeholder="댓글 수" style="' + ip + '"><input data-f="m" maxlength="80" placeholder="메모(많이 나온 댓글 등)" style="' + ip + '">' +
      '<button type="button" data-a="add" style="min-height:40px;border:0;background:#4338ca;color:#fff;border-radius:8px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">기록 추가</button></div>' +
      '<div data-o aria-live="polite" style="margin-top:10px;font-size:14px;overflow-x:auto"></div>' +
      '<button type="button" data-a="cp" style="margin-top:6px;min-height:40px;border:1px solid #3730a3;background:#fff;color:#3730a3;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">CSV로 복사</button></div>';
    function f(k) { return d.querySelector('[data-f="' + k + '"]'); }
    function save() { try { localStorage.setItem(SK, JSON.stringify(R)); } catch (x) {} }
    function draw() {
      var o = d.querySelector('[data-o]'); if (!R.length) { o.innerHTML = '<span style="color:#64748b">아직 기록이 없습니다.</span>'; return; }
      var s = {}; R.forEach(function (r) { var x = s[r.l] = s[r.l] || [0, 0, 0]; x[0]++; x[1] += r.v || 0; x[2] += r.c || 0; });
      var ks = Object.keys(s).sort(function (a, b) { return s[b][1] - s[a][1]; });
      var h = '<b style="color:#3730a3">언어별 합계 (조회수 많은 순)</b><ul style="margin:2px 0 8px;padding-left:20px">' + ks.map(function (k) { return '<li>' + esc(k) + ': 영상 ' + s[k][0] + '편 · 조회 ' + s[k][1].toLocaleString('ko-KR') + ' · 댓글 ' + s[k][2].toLocaleString('ko-KR') + '</li>'; }).join('') + '</ul>';
      h += '<table style="border-collapse:collapse;font-size:13px;min-width:100%"><tr style="background:#e0e7ff"><th style="padding:4px;text-align:left">날짜</th><th style="padding:4px;text-align:left">언어</th><th style="padding:4px;text-align:left">제목</th><th style="padding:4px">조회</th><th style="padding:4px">댓글</th><th style="padding:4px;text-align:left">메모</th><th></th></tr>';
      for (var i = R.length - 1; i >= 0 && i >= R.length - 20; i--) { var r = R[i]; h += '<tr style="border-top:1px solid #e2e8f0"><td style="padding:4px">' + esc(r.d) + '</td><td style="padding:4px">' + esc(r.l) + '</td><td style="padding:4px">' + esc(r.t) + '</td><td style="padding:4px;text-align:right">' + (r.v || 0) + '</td><td style="padding:4px;text-align:right">' + (r.c || 0) + '</td><td style="padding:4px">' + esc(r.m) + '</td><td><button type="button" data-del="' + i + '" aria-label="이 기록 지우기" style="border:0;background:none;color:#64748b;cursor:pointer;font-size:14px">✕</button></td></tr>'; }
      o.innerHTML = h + '</table>';
    }
    draw();
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return;
      if (b.hasAttribute('data-del')) { R.splice(+b.getAttribute('data-del'), 1); save(); draw(); return; }
      var a = b.getAttribute('data-a');
      if (a === 'add') { var t = new Date(); R.push({ d: (t.getMonth() + 1) + '/' + t.getDate(), l: f('l').value, t: f('t').value.slice(0, 60), v: Math.max(0, parseInt(f('v').value, 10) || 0), c: Math.max(0, parseInt(f('c').value, 10) || 0), m: f('m').value.slice(0, 80) }); if (R.length > 300) R = R.slice(-300); f('t').value = f('v').value = f('c').value = f('m').value = ''; save(); draw(); }
      else if (a === 'cp') { var q = function (s) { return '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"'; }; var c = '날짜,언어,제목,조회수,댓글수,메모\n' + R.map(function (r) { return [r.d, r.l, r.t, r.v, r.c, r.m].map(q).join(','); }).join('\n'); try { navigator.clipboard.writeText(c); } catch (x) {} }
    });
    at.parentNode.insertBefore(d, at);
