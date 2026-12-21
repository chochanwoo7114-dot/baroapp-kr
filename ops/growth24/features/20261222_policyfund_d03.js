    // 정책자금 독자 3 '심사위원 질문 예상 10개' 연습판 (2026-12-22)
    // 답은 이 기기(브라우저)에만 저장하고 어디에도 보내지 않습니다. 실제 심사 질문은 기관·자금마다 다릅니다(예상 질문 예시).
    if (K !== 'policyfund.co.kr' || document.getElementById('gx-pf-qa')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var Q = [
      ['우리 사업을 한 문장으로 설명해 주세요.', '누구에게 · 무엇을 · 어떻게 파는지 한 문장으로'],
      ['주된 고객은 누구이고, 왜 우리 것을 사나요?', '고객 한 명을 구체적으로 떠올려 보세요'],
      ['왜 지금 이 자금이 필요한가요?', '지금 하지 않으면 생기는 문제'],
      ['자금을 어디에 얼마씩 쓰실 계획인가요?', '항목별 사용 계획 — 사업계획서 숫자와 같게'],
      ['상환(갚는) 계획은 어떻게 되나요?', '융자라면 매출에서 갚아 나갈 순서'],
      ['지금까지의 매출·계약은 어떤 근거로 확인되나요?', '세금계산서·계약서 등 서류로 보여 줄 수 있는 것'],
      ['비슷한 회사와 무엇이 다른가요?', '가격·품질·속도 중 우리만의 이유 하나'],
      ['대표님의 경력은 이 사업과 어떻게 이어지나요?', '이 일을 해낼 수 있다는 근거'],
      ['자금을 받으면 무엇이 달라지나요?', '고용·매출·생산 등 계획 — 지키지 못할 약속은 피하기'],
      ['가장 큰 위험 요인과 대응 방법은 무엇인가요?', '위험을 숨기기보다 대비책을 함께']
    ];
    var KEY = 'gx-pf-qa', A = {};
    try { A = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (x) { A = {}; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function cnt() { var n = 0; for (var i = 0; i < Q.length; i++) if (A[i] && String(A[i]).trim()) n++; return n; }
    var d = document.createElement('section'); d.id = 'gx-pf-qa'; d.setAttribute('aria-labelledby', 'gx-pf-qa-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #e2e8f0;background:#fff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-pf-qa-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">🎤 심사 예상 질문 10개 — 미리 답해 보기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">평가·면담에서 자주 다뤄지는 주제를 질문으로 정리한 연습판입니다(예시). 실제 질문은 기관·자금마다 다릅니다. 짧게 소리 내어 답할 수 있으면 충분합니다.</p>' +
      '<div id="gx-pf-qa-n" style="font-size:14px;font-weight:700;margin-bottom:6px"></div>';
    for (var i = 0; i < Q.length; i++) h += '<details style="border:1px solid #e2e8f0;border-radius:10px;margin:0 0 6px;padding:0 12px"><summary style="cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700;font-size:14.5px">Q' + (i + 1) + '. ' + Q[i][0] + '</summary><div style="padding:0 0 10px"><div style="font-size:13px;color:#64748b;margin-bottom:4px">도움말: ' + Q[i][1] + '</div><textarea data-i="' + i + '" rows="3" maxlength="600" aria-label="Q' + (i + 1) + ' 답 메모" style="width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:8px;font:inherit;font-size:14px">' + esc(A[i] || '') + '</textarea></div></details>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-act="copy" style="min-height:44px;padding:0 16px;border-radius:10px;border:0;background:#1d4ed8;color:#fff;font:inherit;font-weight:700;cursor:pointer">내 답 모아 복사</button><button type="button" data-act="reset" style="min-height:44px;padding:0 16px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#334155;font:inherit;cursor:pointer">답 지우기</button><span id="gx-pf-qa-msg" role="status" style="align-self:center;font-size:13px;color:#0f766e"></span></div>' +
      '<div style="margin-top:6px;font-size:12.5px;color:#64748b">답은 이 기기의 브라우저에만 저장되며 서버로 보내지 않습니다. 개인정보·주민번호는 적지 마세요.</div></div>';
    d.innerHTML = h;
    function upd() { var e = d.querySelector('#gx-pf-qa-n'); if (e) e.textContent = '답해 본 질문 ' + cnt() + ' / ' + Q.length; }
    upd();
    d.addEventListener('input', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; A[+t.getAttribute('data-i')] = t.value; save(); upd(); });
    d.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-act') : null; if (!a) return;
      var m = d.querySelector('#gx-pf-qa-msg');
      if (a === 'reset') { A = {}; save(); [].forEach.call(d.querySelectorAll('textarea'), function (t) { t.value = ''; }); upd(); if (m) m.textContent = '지웠습니다.'; return; }
      var txt = Q.map(function (q, i) { return 'Q' + (i + 1) + '. ' + q[0] + '\n' + ((A[i] || '').trim() || '(아직 답 없음)'); }).join('\n\n');
      try { navigator.clipboard.writeText(txt).then(function () { if (m) m.textContent = '복사했습니다. 사업계획서 옆에 붙여 두고 다듬어 보세요.'; }, function () { if (m) m.textContent = '복사가 막혀 있습니다. 답을 직접 선택해 복사해 주세요.'; }); } catch (x) { if (m) m.textContent = '복사가 막혀 있습니다.'; }
    });
    at.parentNode.insertBefore(d, at);
