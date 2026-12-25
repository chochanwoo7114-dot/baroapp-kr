    // 맡김AI × 컬리 #2 '까다로운 품질 선별 → AI 결과물 점검 기준 공개' (2026-12-26)
    // AI가 만든 메일·보고서를 내보내기 전 7가지 기준으로 직접 점검하는 체크리스트. 체크 상태는 이 기기에만 저장. 콘텐츠팩토리에도 퍼뜨림.
    K = String(K).replace(/\.html$/, '').replace(/\/index$/, '');
    if ((K !== 'matgimai.com' && K !== 'gipax.kr/content') || document.getElementById('gx-mk-qc')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxMkQc', C = {}; try { C = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { C = {}; }
    var Q = ['사람·회사 이름, 날짜, 금액이 원래 자료와 똑같다', '숫자·통계마다 어디서 나왔는지 확인했다(출처가 없으면 뺀다)', '받는 사람에게 맞는 존댓말과 어조다',
      '주민번호·계좌·연락처 같은 개인정보가 필요 없이 들어가 있지 않다', '“언제까지 하겠다” 같은 약속을 내가 실제로 지킬 수 있다', '첨부 파일과 링크가 맞는 파일·주소다', '보내기·결제·제출 버튼은 내가 직접 누른다'];
    var d = document.createElement('section'); d.id = 'gx-mk-qc'; d.setAttribute('aria-labelledby', 'gx-mk-qc-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #99f6e4;background:#f0fdfa;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-mk-qc-h" style="font-size:18px;margin:0 0 4px;color:#0f766e">🔎 AI 결과물, 내보내기 전 7가지 점검</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">AI가 쓴 메일·보고서·안내문은 빠르지만 틀릴 수 있습니다. 내보내기 전에 아래 기준을 하나씩 확인해 보세요. 점검 상태는 이 기기에만 저장됩니다.</p><div data-l>';
    for (var i = 0; i < Q.length; i++) h += '<label style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px dashed #ccfbf1;font-size:15px;cursor:pointer"><input type="checkbox" data-i="' + i + '" style="width:20px;height:20px;margin-top:3px;flex:none"><span>' + (i + 1) + '. ' + Q[i] + '</span></label>';
    h += '</div><div data-o aria-live="polite" style="font-size:15px;font-weight:700;margin-top:8px"></div>' +
      '<button type="button" data-a="rs" style="min-height:42px;margin-top:8px;border:1px solid #5eead4;background:#fff;color:#0f766e;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">새 문서 점검하기(초기화)</button></div>';
    d.innerHTML = h;
    var bx = d.querySelectorAll('input[type=checkbox]');
    function draw() {
      var n = 0, miss = []; for (var i = 0; i < bx.length; i++) { bx[i].checked = !!C[i]; if (C[i]) n++; else miss.push(i + 1); }
      d.querySelector('[data-o]').innerHTML = n === Q.length ? '<span style="color:#047857">7개 모두 확인했습니다. 이제 직접 보내셔도 좋습니다.</span>' : '확인 ' + n + ' / ' + Q.length + ' · 남은 항목: ' + miss.join(', ') + '번';
    }
    function save() { try { localStorage.setItem(SK, JSON.stringify(C)); } catch (x) {} }
    for (var j = 0; j < bx.length; j++) bx[j].addEventListener('change', function () { C[this.getAttribute('data-i')] = this.checked; save(); draw(); });
    d.querySelector('[data-a="rs"]').addEventListener('click', function () { C = {}; save(); draw(); });
    draw();
    at.parentNode.insertBefore(d, at);
