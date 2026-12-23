    // 콘텐츠팩토리 독자 시스템 9 '저작권 점검표' (2026-12-24) + 크리에이터스쿨로 퍼뜨림(수강생 영상 공개 전 점검용, status 표시 없음)
    // 체크 표시는 이 기기에만 저장합니다. 법률 판단이 아닌 공개 전 확인 순서입니다.
    K = String(K).replace(/\.html$/, '');
    if (!/^gipax\.kr\/(content|creator)$/.test(K) || document.getElementById('gx-cf-cr')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var L = [['사진·이미지', '직접 찍었거나, 쓸 수 있는 조건(상업 이용 가능 여부)을 확인한 것만 썼다'],
      ['글꼴', '글꼴 사용 조건에서 영상·인쇄·상업 이용이 되는지 확인했다'],
      ['음악·효과음', '배경 음악·효과음의 사용 조건과 출처 표기 방법을 확인했다'],
      ['남의 영상·화면', '다른 사람 영상·방송 화면을 가져다 쓰지 않았거나, 허락을 받았다'],
      ['사람 얼굴·목소리', '화면에 나오는 사람에게 공개해도 되는지 동의를 받았다'],
      ['상표·로고', '다른 회사 상표·로고를 우리와 관계있는 것처럼 쓰지 않았다'],
      ['인용·자료', '글·통계를 인용할 때 출처와 기준일을 적었다'],
      ['AI로 만든 것', 'AI 도구로 만든 글·그림은 그 도구의 이용 조건을 확인했다']];
    var SK = 'gxCfCr', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = 'gx-cf-cr'; d.setAttribute('aria-labelledby', 'gx-cf-cr-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-cf-cr-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">©️ 공개 전 저작권 점검표 8가지</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">콘텐츠를 올리기 전에 하나씩 확인하세요. 법률 자문이 아니라 확인 순서이며, 애매하면 공개를 미루고 권리자나 전문가에게 물어보세요.</p>' +
      '<div data-p style="height:8px;background:#e0e7ff;border-radius:999px;overflow:hidden;margin-bottom:8px"><i style="display:block;height:100%;width:0;background:#4f46e5"></i></div><ol style="margin:0;padding-left:22px;font-size:14.5px">';
    for (var i = 0; i < L.length; i++) h += '<li style="margin:5px 0"><label style="cursor:pointer"><input type="checkbox" data-i="' + i + '"' + (S[i] ? ' checked' : '') + ' style="width:18px;height:18px;vertical-align:-3px;margin-right:6px"><b>' + L[i][0] + '</b> — ' + L[i][1] + '</label></li>';
    h += '</ol><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px"><span data-r aria-live="polite" style="font-size:14px;font-weight:700;color:#3730a3"></span><button type="button" data-a="clr" style="min-height:40px;border:1px solid #94a3b8;background:#fff;color:#475569;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer">다음 콘텐츠로 새로 시작</button></div></div>';
    d.innerHTML = h;
    function draw() {
      var c = d.querySelectorAll('[data-i]'), n = 0; for (var j = 0; j < c.length; j++) if (c[j].checked) n++;
      d.querySelector('[data-p] i').style.width = Math.round(n / L.length * 100) + '%';
      d.querySelector('[data-r]').textContent = '확인한 항목 ' + n + ' / ' + L.length + (n === L.length ? ' — 공개 준비 끝' : '');
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S[i] = 1; else delete S[i]; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} draw(); });
    d.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-a="clr"]') : null; if (!b) return; S = {}; try { localStorage.removeItem(SK); } catch (x) {} var c = d.querySelectorAll('[data-i]'); for (var j = 0; j < c.length; j++) c[j].checked = false; draw(); });
    at.parentNode.insertBefore(d, at);
