    // 에이전트빌드 독자 시스템 4 '제작 단계 진행판' + × 금용기계 #5 '운영 기록·매뉴얼을 문서로 남기기' (2026-12-31)
    // 6단계마다 고객이 준비할 것·확인할 것을 보여 주고, 끝낸 단계와 메모를 날짜와 함께 기록해 '운영 기록' 문서로 복사합니다.
    // 기간·금액을 적지 않습니다(지어낸 숫자 없음). 기록은 이 기기(localStorage)에만 저장합니다.
    if (K !== 'gipax.kr/agentbuild' || document.getElementById('gx-ab-steps')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [단계, 고객이 준비할 것, 끝났다고 볼 기준]
    var P = [
      ['1. 업무 이야기', '맡기고 싶은 일 1가지와 지금 그 일을 하는 순서', '맡길 일과 맡기지 않을 일이 한 줄씩 정해짐'],
      ['2. 설계서 확인', '설계서 초안을 읽고 빠진 상황·말투 표시', '상담원이 답할 범위와 사람에게 넘길 경우가 정해짐'],
      ['3. 자료 모으기', '자주 받는 질문·안내문·상품 목록(개인정보 지운 것)', '답에 쓸 자료가 한곳에 모임'],
      ['4. 시험 운전', '실제 손님처럼 질문 10개 던져 보기', '틀린 답·모르는 답을 목록으로 정리'],
      ['5. 고치기', '시험에서 나온 목록 중 꼭 고칠 것 고르기', '고른 항목을 다시 시험해 통과'],
      ['6. 운영 시작·점검', '담당 직원 1명 정하고 매달 점검일 잡기', '손님에게 공개하고 첫 점검 날짜가 달력에 들어감']
    ];
    var SK = 'gx-ab-steps-v1', S = { done: {}, memo: {} };
    try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.done) S = o; if (!S.memo) S.memo = {}; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function today() { var t = new Date(); return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); }
    var d = document.createElement('section'); d.id = 'gx-ab-steps'; d.setAttribute('aria-labelledby', 'gx-ab-steps-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0; P.forEach(function (p, i) { if (S.done[i]) n++; });
      var cur = -1; for (var i = 0; i < P.length; i++) if (!S.done[i]) { cur = i; break; }
      var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="gx-ab-steps-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">🧭 AI 상담원 제작 단계 진행판</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 8px">에이전트 한 개를 만드는 6단계입니다. 단계마다 우리 회사가 준비할 것을 보고, 끝낸 단계는 체크하고 메모를 남기세요. 남긴 기록은 나중에 담당자가 바뀌어도 이어 받을 수 있는 운영 기록이 됩니다.</p>' +
        '<div role="progressbar" aria-label="제작 진행" aria-valuemin="0" aria-valuemax="6" aria-valuenow="' + n + '" style="height:12px;background:#e0e7ff;border-radius:999px;overflow:hidden"><div style="height:12px;width:' + Math.round(n / P.length * 100) + '%;background:#4f46e5"></div></div>' +
        '<p role="status" aria-live="polite" style="margin:6px 0 8px;font-size:14px;font-weight:700;color:#3730a3">' + (cur < 0 ? '6단계를 모두 마쳤어요. 매달 점검일을 지켜 주세요.' : '끝낸 단계 ' + n + ' / 6 — 지금 할 단계: ' + P[cur][0]) + '</p><ol style="list-style:none;margin:0;padding:0;display:grid;gap:8px">';
      P.forEach(function (p, i) {
        var on = !!S.done[i];
        h += '<li style="background:#fff;border:1px solid ' + (i === cur ? '#4f46e5' : '#c7d2fe') + ';border-radius:12px;padding:10px 12px">' +
          '<label style="display:flex;gap:8px;align-items:center;font-weight:700;cursor:pointer;min-height:32px"><input type="checkbox" data-s="' + i + '"' + (on ? ' checked' : '') + ' style="width:20px;height:20px;flex:none">' + p[0] + (on ? ' <span style="font-weight:400;color:#4338ca;font-size:13px">(' + esc(S.done[i]) + ' 완료)</span>' : '') + '</label>' +
          '<div style="font-size:14px;color:#334155"><b>준비할 것:</b> ' + p[1] + '<br><b>끝 기준:</b> ' + p[2] + '</div>' +
          '<label style="display:block;font-size:13px;color:#475569;margin-top:4px">메모<input data-m="' + i + '" value="' + esc(S.memo[i] || '') + '" maxlength="120" placeholder="결정한 것·바뀐 것 한 줄" style="width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px"></label></li>';
      });
      h += '</ol><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px"><button type="button" id="gx-ab-steps-c" style="min-height:44px;padding:0 18px;border:0;border-radius:10px;background:#4f46e5;color:#fff;font:inherit;font-weight:700;cursor:pointer">운영 기록 복사</button>' +
        '<span id="gx-ab-steps-s" role="status" aria-live="polite" style="font-size:14px;color:#3730a3"></span></div>' +
        '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">단계별 기간·비용은 업무에 따라 달라 상담 때 함께 정합니다. 자료에는 손님 개인정보를 지우고 넣으세요. 기록은 이 기기에만 저장됩니다.</p></div>';
      d.innerHTML = h;
    }
    function log() { var L = ['AI 상담원 운영 기록 (' + today() + ' 기준)', '']; P.forEach(function (p, i) { L.push((S.done[i] ? '[완료 ' + S.done[i] + '] ' : '[ 진행 전 ] ') + p[0] + (S.memo[i] ? ' — ' + S.memo[i] : '')); }); return L.join('\n'); }
    d.addEventListener('change', function (e) { var i = e.target && e.target.getAttribute('data-s'); if (i === null || i === undefined) return; if (e.target.checked) S.done[i] = today(); else delete S.done[i]; save(); draw(); var n = d.querySelector('[data-s="' + i + '"]'); if (n) n.focus(); });
    d.addEventListener('input', function (e) { var i = e.target && e.target.getAttribute('data-m'); if (i === null || i === undefined) return; S.memo[i] = e.target.value; save(); });
    d.addEventListener('click', function (e) { if (!e.target || e.target.id !== 'gx-ab-steps-c') return; var t = log(), st = d.querySelector('#gx-ab-steps-s'); function ok() { st.textContent = '운영 기록을 복사했어요. 사내 문서에 붙여 두세요.'; } function fb() { var ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (x) {} document.body.removeChild(ta); } try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, fb); else fb(); } catch (x) { fb(); } });
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
