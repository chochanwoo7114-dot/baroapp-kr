    // K-메디투어 × 티유게더 #9 '데이터 기반 개선 → 자주 묻는 질문 집계' (2026-12-24)
    // 상담 직원이 질문 유형을 누를 때마다 이 기기에서만 셉니다. 환자 이름·연락처 등 개인정보는 받지 않습니다.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/meditour' || document.getElementById('gx-mt-faq')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var T = ['비용·견적', '진료 일정·기간', '회복 기간', '통역 지원', '공항·숙소·이동', '결제 방법', '여행자 보험·서류', '의료진 경력·자격', '귀국 후 관리', '예약 변경·취소'];
    var SK = 'gxMtFaq', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = 'gx-mt-faq'; d.setAttribute('aria-labelledby', 'gx-mt-faq-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-mt-faq-h" style="font-size:18px;margin:0 0 4px;color:#115e59">📊 외국인 환자 질문 집계판</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">상담 중 받은 질문 유형을 누를 때마다 숫자가 올라갑니다. 많이 나온 순서대로 병원 소개 페이지·상담봇 답변을 먼저 준비하세요. 집계는 이 기기에만 남습니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px">';
    for (var i = 0; i < T.length; i++) h += '<button type="button" data-t="' + i + '" style="min-height:44px;border:1px solid #14b8a6;background:#fff;color:#115e59;border-radius:10px;padding:6px 10px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;text-align:left">' + T[i] + ' <span data-c style="float:right;color:#0f766e"></span></button>';
    h += '</div><div data-o aria-live="polite" style="margin-top:10px;font-size:14px"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' +
      '<button type="button" data-a="cp" style="min-height:40px;border:1px solid #115e59;background:#fff;color:#115e59;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">집계 복사</button>' +
      '<button type="button" data-a="undo" style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#475569;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">마지막 한 번 취소</button>' +
      '<button type="button" data-a="clr" style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#475569;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">새로 집계</button></div></div>';
    d.innerHTML = h;
    var last = -1;
    function rank() { var r = []; for (var i = 0; i < T.length; i++) if (S[i]) r.push([T[i], S[i]]); r.sort(function (a, b) { return b[1] - a[1]; }); return r; }
    function draw() {
      var b = d.querySelectorAll('[data-t]'); for (var i = 0; i < b.length; i++) b[i].querySelector('[data-c]').textContent = S[i] ? S[i] + '회' : '';
      var r = rank(), o = d.querySelector('[data-o]');
      if (!r.length) { o.innerHTML = '<span style="color:#64748b">질문을 받을 때마다 해당 유형을 눌러 주세요.</span>'; return; }
      o.innerHTML = '<b style="color:#115e59">먼저 준비할 답변 순서</b><ol style="margin:4px 0 0;padding-left:22px">' + r.slice(0, 3).map(function (x) { return '<li>' + x[0] + ' (' + x[1] + '회)</li>'; }).join('') + '</ol>';
    }
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    draw();
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return;
      var t = b.getAttribute('data-t'), a = b.getAttribute('data-a');
      if (t !== null) { t = +t; S[t] = (S[t] || 0) + 1; last = t; save(); draw(); }
      else if (a === 'undo' && last >= 0 && S[last]) { S[last]--; if (!S[last]) delete S[last]; last = -1; save(); draw(); }
      else if (a === 'clr') { S = {}; last = -1; save(); draw(); }
      else if (a === 'cp') { var txt = '외국인 환자 질문 집계\n' + rank().map(function (x, n) { return (n + 1) + '. ' + x[0] + ' ' + x[1] + '회'; }).join('\n'); try { navigator.clipboard.writeText(txt); } catch (x2) {} }
    });
    at.parentNode.insertBefore(d, at);
