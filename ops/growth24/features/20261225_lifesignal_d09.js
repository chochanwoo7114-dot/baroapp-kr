    // 삶의 신호 독자 시스템 9 '연말 1년 돌아보기' (2026-12-25)
    // 다섯 질문에 직접 적으면 이 기기에 저장하고, 한 장 글로 복사합니다. 이름·연락처 같은 개인정보는 적지 않도록 안내.
    K = String(K).replace(/\.html$/, '').replace(/\/index$/, '');
    if (K !== 'gipax.kr/lifesignal' || document.getElementById('gx-ls-year')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var Y = new Date().getFullYear(), SK = 'gxLsYear' + Y, S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var Q = ['올해 가장 잘한 일 하나', '올해 아쉬웠던 일과 거기서 배운 점', '올해 맞았다고 느낀 신호(또는 예감)', '올해 고마웠던 사람(이름 대신 관계로: 예) 동료, 어머니)', '내년을 한 단어로 정한다면'];
    var d = document.createElement('section'); d.id = 'gx-ls-year'; d.setAttribute('aria-labelledby', 'gx-ls-year-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:14px;padding:16px;color:#1f2937;line-height:1.6">' +
      '<h2 id="gx-ls-year-h" style="font-size:18px;margin:0 0 4px;color:#92400e">🎁 ' + Y + ' 나의 1년 돌아보기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">다섯 질문에 한두 줄씩 적어 보세요. 적은 내용은 이 기기에만 저장되고, 복사해서 다이어리나 가족 단톡방에 남길 수 있습니다.</p>';
    for (var i = 0; i < Q.length; i++) h += '<label style="display:block;font-size:14px;font-weight:700;margin:8px 0 2px">' + (i + 1) + '. ' + Q[i] + '</label><textarea data-q="' + i + '" rows="2" maxlength="300" style="width:100%;box-sizing:border-box;border:1px solid #d6d3d1;border-radius:8px;padding:8px;font:inherit;font-size:15px;resize:vertical"></textarea>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" data-a="cp" style="min-height:42px;border:0;background:#b45309;color:#fff;border-radius:999px;padding:6px 18px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">한 장으로 복사</button>' +
      '<button type="button" data-a="clr" style="min-height:42px;border:1px solid #a8a29e;background:#fff;color:#57534e;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;cursor:pointer">모두 지우기</button></div>' +
      '<div data-o aria-live="polite" style="font-size:14px;color:#92400e;margin-top:6px"></div></div>';
    d.innerHTML = h;
    var ta = d.querySelectorAll('textarea');
    for (var j = 0; j < ta.length; j++) { ta[j].value = S[j] || ''; ta[j].addEventListener('input', function () { S[this.getAttribute('data-q')] = this.value; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }); }
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null; if (!b) return; var a = b.getAttribute('data-a'), o = d.querySelector('[data-o]');
      if (a === 'cp') { var t = Y + ' 나의 1년 돌아보기 (삶의 신호)\n'; for (var i = 0; i < Q.length; i++) if (S[i]) t += '\n' + (i + 1) + '. ' + Q[i] + '\n- ' + S[i] + '\n'; try { navigator.clipboard.writeText(t); o.textContent = '복사했습니다.'; } catch (x) { o.textContent = '복사가 막혀 있어요. 글을 길게 눌러 직접 복사해 주세요.'; } }
      else if (a === 'clr') { S = {}; for (var k = 0; k < ta.length; k++) ta[k].value = ''; try { localStorage.removeItem(SK); } catch (x) {} o.textContent = '지웠습니다.'; }
    });
    at.parentNode.insertBefore(d, at);
