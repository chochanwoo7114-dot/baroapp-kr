    // 인텔코어 독자 시스템 7 '칼럼 → 질문 3개로 바꾸는 토론 카드' (2027-01-01)
    // 칼럼·기사 제목과 보는 관점을 고르면 사실·영향·반대 해석을 묻는 질문 3개를 만들어 줌. 가족·팀 토론이나 혼자 생각 정리에 씀. 입력은 이 기기에만 저장. 투자 권유 아님.
    if (K !== 'intelcore.kr' || document.getElementById('gx-ic-debate')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var P = { h: ['우리 집 살림', '우리 집 생활비·저축'], w: ['내 일과 직장', '내 일자리와 월급'], b: ['우리 회사·가게', '우리 회사의 매출과 비용'], p: ['정책과 사회', '정부 정책과 사회 전체'] };
    var SK = 'gxIcDebate', S = { t: '', p: 'h' }; try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var d = document.createElement('section'); d.id = 'gx-ic-debate'; d.setAttribute('aria-labelledby', 'gx-ic-debate-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ip = 'min-height:42px;border:1px solid #fdba74;border-radius:10px;padding:4px 10px;font:inherit;font-size:15px;width:100%;box-sizing:border-box;background:#fff';
    var o2 = ''; for (var k in P) o2 += '<option value="' + k + '">' + P[k][0] + '</option>';
    d.innerHTML = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ic-debate-h" style="font-size:18px;margin:0 0 4px;color:#7c2d12">토론 카드 — 칼럼 한 편을 질문 3개로</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">읽은 칼럼·기사 제목을 적고 관점을 고르면, 사실·영향·반대 해석을 따져 보는 질문 3개가 나옵니다. 가족 식탁이나 팀 회의에서 써 보세요.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;font-size:14px"><label>칼럼·기사 제목<br><input type="text" data-t maxlength="80" placeholder="예: 올해 환율 흐름과 수출 기업" style="' + ip + '"></label><label>보는 관점<br><select data-p style="' + ip + '">' + o2 + '</select></label></div>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div><p data-m style="font-size:12.5px;color:#64748b;margin:8px 0 0">질문은 생각을 돕는 틀이며 정답이나 투자 판단을 주지 않습니다. 투자 권유 아님.</p></div>';
    var I = d.querySelector('[data-t]'), Sel = d.querySelector('[data-p]'), R = d.querySelector('[data-r]'), M = d.querySelector('[data-m]');
    I.value = S.t || ''; if (P[S.p]) Sel.value = S.p;
    function qs() { var t = '\'' + S.t.trim() + '\'', p = P[S.p] || P.h; return [
      ['사실 확인', t + '에서 이미 일어난 일(사실)과 앞으로의 전망(의견)을 나누면 각각 무엇인가요? 숫자가 있다면 출처와 기준 시점은 어디인가요?'],
      ['나에게 닿는 영향', t + '은(는) ' + p[1] + '에 어떤 경로로, 얼마나 빨리 닿을까요? 가장 먼저 달라지는 것 하나는 무엇인가요?'],
      ['반대로 읽기', t + '을(를) 반대 입장에서 읽으면 어떤 해석이 가능할까요? 그 해석이 맞으려면 어떤 조건이 필요할까요?']]; }
    function draw() {
      if (!S.t.trim()) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">제목을 적으면 토론 카드가 나타납니다.</p>'; return; }
      R.innerHTML = '<ol style="margin:0;padding:0;list-style:none;display:grid;gap:6px">' + qs().map(function (q, i) { return '<li style="background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:8px 12px;font-size:15px;word-break:keep-all"><b style="color:#7c2d12">질문 ' + (i + 1) + ' · ' + q[0] + '</b><div>' + esc(q[1]) + '</div></li>'; }).join('') + '</ol>' +
        '<button type="button" data-cp style="margin-top:10px;min-height:40px;border:0;background:#7c2d12;color:#fff;border-radius:999px;padding:4px 16px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">토론 카드 복사</button>';
    }
    I.addEventListener('input', function () { S.t = I.value.slice(0, 80); save(); draw(); });
    Sel.addEventListener('change', function () { S.p = Sel.value; save(); draw(); });
    d.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('[data-cp]')) return;
      var t = '토론 카드 (' + (P[S.p] || P.h)[0] + ' 관점)\n' + qs().map(function (q, i) { return (i + 1) + '. [' + q[0] + '] ' + q[1]; }).join('\n') + '\n— 인텔코어 intelcore.kr';
      try { navigator.clipboard.writeText(t).then(function () { M.textContent = '복사했습니다. 투자 권유 아님.'; }, function () { M.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; }); } catch (x) { M.textContent = '복사가 막혀 있어요. 화면을 보고 적어 주세요.'; } });
    draw();
    var a = document.getElementById('gx-ic-level');
    if (a) a.parentNode.insertBefore(d, a.nextSibling); else if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
