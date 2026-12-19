    // 뉴스엔진 강점 2 '보도자료 초안마다 사실 확인 체크리스트' (2026-12-20) — 체크 상태는 이 기기에만 저장
    if (K !== 'newsengineai.com' || document.getElementById('gx-ne-fact')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var I = ['숫자마다 출처와 기준일을 적었다', '사람 이름·직함·소속 표기를 본인 자료와 맞췄다', '날짜와 요일이 서로 맞는다', '기관·회사 이름을 정식 명칭으로 적었다',
      '인용한 말은 말한 사람에게 확인을 받았다', '최고·최초·유일 같은 표현은 근거가 있거나 뺐다', '문의 담당자 이름과 연락처가 맞다', '사진·그림은 쓸 권리가 있다'];
    var SK = 'gx-ne-fact-v1', st = {};
    try { st = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { st = {}; }
    var d = document.createElement('section'); d.id = 'gx-ne-fact'; d.setAttribute('aria-labelledby', 'gx-ne-fact-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #dbe3ee;background:#f8fafc;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ne-fact-h" style="font-size:18px;margin:0 0 4px;color:#0F2A4A">보내기 전 사실 확인 8가지</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">기자가 가장 먼저 보는 곳은 숫자·이름·날짜입니다. 보도자료를 보내기 전에 하나씩 체크해 보세요. 체크 상태는 이 기기에만 남습니다.</p><ul style="list-style:none;margin:0;padding:0;display:grid;gap:6px">';
    I.forEach(function (t, i) { h += '<li><label style="display:flex;gap:8px;align-items:flex-start;min-height:40px;padding:6px 10px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;cursor:pointer;font-size:14.5px"><input type="checkbox" data-i="' + i + '"' + (st[i] ? ' checked' : '') + ' style="width:20px;height:20px;margin:2px 0 0;flex:none"><span>' + t + '</span></label></li>'; });
    h += '</ul><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px"><b data-r role="status" aria-live="polite" style="font-size:15px"></b>' +
      '<button type="button" data-x style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#334155;font-weight:700;border-radius:999px;padding:0 14px;font:inherit;font-size:14px;cursor:pointer">새 초안으로 다시 시작</button></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">스스로 점검하는 목록이며 기사 채택을 약속하지 않습니다.</p></div>';
    d.innerHTML = h;
    at.parentNode.insertBefore(d, at);
    var R = d.querySelector('[data-r]');
    function show() { var n = d.querySelectorAll('input[data-i]:checked').length; R.textContent = '확인 ' + n + ' / ' + I.length + (n === I.length ? ' — 보낼 준비가 되었습니다.' : ' — 남은 항목을 확인해 주세요.'); }
    d.addEventListener('change', function (e) { var i = e.target.getAttribute && e.target.getAttribute('data-i'); if (i === null) return; if (e.target.checked) st[i] = 1; else delete st[i]; try { localStorage.setItem(SK, JSON.stringify(st)); } catch (x) {} show(); });
    d.querySelector('[data-x]').addEventListener('click', function () { st = {}; try { localStorage.removeItem(SK); } catch (x) {} Array.prototype.forEach.call(d.querySelectorAll('input[data-i]'), function (c) { c.checked = false; }); show(); });
    show();
