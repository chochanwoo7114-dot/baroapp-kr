    // 큐렌즈 독자 시스템 3 '내가 가중치를 바꿔 보는 연습판' (2026-12-19) — 숫자는 모두 사용자가 넣음, 빈 칸이 있으면 결과를 내지 않음(FAIL-CLOSED)
    if (K !== 'intelcore.kr/qlens' || document.getElementById('gx-wlab')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var N = 4, ph = ['예: 거시 흐름', '예: 업종 흐름', '예: 수급', '예: 심리'];
    var d = document.createElement('section'); d.id = 'gx-wlab'; d.setAttribute('aria-labelledby', 'gx-wlab-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-wlab-h" style="font-size:18px;margin:0 0 4px;color:#92400e">가중치 연습판 — 점수는 이렇게 합쳐집니다</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">항목별 점수(0~100)와 비중(0~10)을 직접 넣어 보세요. 비중을 바꾸면 종합 점수가 어떻게 달라지는지 한 단계씩 보여 줍니다. 빈 칸이 하나라도 있으면 결과를 내지 않습니다.</p>' +
      '<div style="display:grid;gap:8px">';
    for (var i = 0; i < N; i++) h += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px;align-items:end">' +
      '<label style="font-size:13px;color:#334155;min-width:0">항목 이름<input data-n="' + i + '" type="text" maxlength="20" placeholder="' + ph[i] + '" style="display:block;width:100%;box-sizing:border-box;min-height:40px;border:1px solid #fcd34d;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px"></label>' +
      '<label style="font-size:13px;color:#334155;min-width:0">점수(0~100)<input data-s="' + i + '" type="number" inputmode="decimal" min="0" max="100" step="any" style="display:block;width:100%;box-sizing:border-box;min-height:40px;border:1px solid #fcd34d;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px"></label>' +
      '<label style="font-size:13px;color:#334155;min-width:0">비중 <b data-wv="' + i + '">5</b><input data-w="' + i + '" type="range" min="0" max="10" step="1" value="5" style="display:block;width:100%;min-height:32px"></label></div>';
    h += '</div><div data-r role="status" aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">계산식: 종합 = Σ(점수 × 비중) ÷ Σ비중. 계산 원리를 익히는 연습용이며 실제 큐렌즈 분석 결과와 다릅니다. 투자 권유 아님.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function calc() {
      var r = d.querySelector('[data-r]'), sw = 0, sum = 0, rows = [], miss = 0;
      for (var i = 0; i < N; i++) {
        var w = +d.querySelector('[data-w="' + i + '"]').value; d.querySelector('[data-wv="' + i + '"]').textContent = w;
        var sv = d.querySelector('[data-s="' + i + '"]').value, s = parseFloat(sv), nm = d.querySelector('[data-n="' + i + '"]').value.trim() || ('항목 ' + (i + 1));
        if (sv === '' || isNaN(s) || s < 0 || s > 100) { miss++; continue; }
        sw += w; sum += s * w; rows.push([nm, s, w]);
      }
      if (miss) { r.innerHTML = '<span style="color:#b45309;font-size:14px">점수 칸 ' + miss + '곳이 비었거나 0~100 밖입니다 — 자료가 다 갖춰지기 전에는 결과를 내지 않습니다.</span>'; return; }
      if (!sw) { r.innerHTML = '<span style="color:#b45309;font-size:14px">비중이 모두 0입니다. 하나 이상 올려 주세요.</span>'; return; }
      var tot = sum / sw;
      r.innerHTML = '<div style="padding:10px 12px;background:#fff;border:1px solid #fde68a;border-radius:10px;font-size:14px"><ol style="margin:0 0 6px;padding-left:20px">' + rows.map(function (x) {
        return '<li>' + esc(x[0]) + ': ' + x[1] + '점 × 비중 ' + x[2] + ' → 종합에서 차지하는 몫 ' + (x[1] * x[2] / sw).toFixed(1) + '점 (' + Math.round(x[2] / sw * 100) + '%)</li>';
      }).join('') + '</ol><b style="font-size:17px;color:#92400e">종합 점수 ' + tot.toFixed(1) + ' / 100</b></div>';
    }
    d.addEventListener('input', calc);
