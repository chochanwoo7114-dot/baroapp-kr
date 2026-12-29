    // 정책자금 독자 2 '사업계획서 빈칸 채우기 연습판' (2026-12-30)
    // 사업계획서에 거의 늘 들어가는 8칸을 질문형으로 채워 보는 연습판. 기관·사업마다 양식이 다르므로 '공고문 양식 우선' 안내.
    // 적은 글은 이 기기(localStorage)에만 저장하고 어디에도 보내지 않습니다. 합격·선정을 약속하지 않습니다.
    if (K !== 'policyfund.co.kr' || document.getElementById('gx-pf-plan')) return;
    var ref = document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    var F = [
      ['한 줄 소개', '우리 회사는 (누구)의 (어떤 문제)를 (어떻게) 풀어 줍니다.', 80],
      ['해결하려는 문제', '고객이 지금 겪는 불편은 무엇이고, 왜 지금까지 해결되지 않았나요?', 300],
      ['고객', '처음 팔 고객은 누구인가요? 나이·업종·지역처럼 구체적으로 적어 보세요.', 300],
      ['제품·서비스', '무엇을 어떻게 만들어 파나요? 지금 개발·준비 단계는 어디까지 왔나요?', 300],
      ['다른 곳과 다른 점', '비슷한 제품과 비교해 고객이 우리를 고를 이유 두세 가지.', 300],
      ['지금까지 한 일', '매출·시제품·계약·특허·교육 이수 등 실제로 해 둔 것만 적습니다.', 300],
      ['자금 쓰임새', '받은 자금을 어디에 얼마씩 쓸지(장비·인건비·재료·마케팅 등) 항목별로.', 300],
      ['앞으로 1년 일정', '분기별로 무엇을 끝낼지, 끝났는지 무엇으로 확인할지.', 300]
    ];
    var KEY = 'gx-pf-plan-v1', S = {};
    try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (x) { S = {}; }
    var tm; function save() { clearTimeout(tm); tm = setTimeout(function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) {} }, 300); }
    var d = document.createElement('section'); d.id = 'gx-pf-plan'; d.setAttribute('aria-labelledby', 'gx-pf-plan-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var B = 'min-height:44px;padding:0 14px;border-radius:10px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;';
    var h = '<div style="border:1px solid #c7d2fe;background:#eef2ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-pf-plan-h" style="font-size:18px;margin:0 0 4px;color:#3730a3">✍️ 사업계획서 빈칸 채우기 연습판</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 6px">사업계획서에 자주 들어가는 8칸을 질문에 답하듯 채워 보세요. 다 채우면 한 번에 복사해 실제 양식에 옮길 수 있습니다.</p>' +
      '<p data-p role="status" aria-live="polite" style="font-size:14px;font-weight:700;color:#3730a3;margin:0 0 8px"></p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px">';
    F.forEach(function (f, i) {
      h += '<label style="display:block;background:#fff;border:1px solid #c7d2fe;border-radius:12px;padding:10px 12px"><b style="font-size:15px;color:#3730a3">' + (i + 1) + '. ' + f[0] + '</b>' +
        '<span style="display:block;font-size:13px;color:#64748b;margin:2px 0 6px">' + f[1] + '</span>' +
        '<textarea data-i="' + i + '" maxlength="' + f[2] + '" rows="3" style="display:block;width:100%;box-sizing:border-box;border:1px solid #c7d2fe;border-radius:8px;padding:8px;font:inherit;font-size:15px;resize:vertical"></textarea>' +
        '<small data-c="' + i + '" style="color:#64748b"></small></label>';
    });
    h += '</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' +
      '<button type="button" data-copy style="' + B + 'border:0;background:#4338ca;color:#fff">📋 전체 복사</button>' +
      '<button type="button" data-clear style="' + B + 'border:1px solid #a5b4fc;background:#fff;color:#3730a3">모두 지우기</button></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">연습용 틀입니다. 실제 제출은 공고문에 붙은 기관 양식을 따르세요. 적은 글은 이 기기에만 저장되며 어디에도 보내지 않습니다. 선정 여부는 기관 심사로 정해집니다.</p></div>';
    d.innerHTML = h;
    var P = d.querySelector('[data-p]');
    function prog() {
      var n = 0; F.forEach(function (f, i) { var v = (S[i] || '').trim(); if (v.length >= 10) n++; d.querySelector('[data-c="' + i + '"]').textContent = (S[i] || '').length + ' / ' + f[2] + '자'; });
      P.textContent = '채운 칸 ' + n + ' / ' + F.length + (n === F.length ? ' — 이제 실제 양식에 옮겨 보세요.' : '');
    }
    Array.prototype.forEach.call(d.querySelectorAll('textarea'), function (t) {
      var i = +t.getAttribute('data-i'); t.value = S[i] || '';
      t.addEventListener('input', function () { S[i] = t.value; save(); prog(); });
    });
    d.querySelector('[data-copy]').addEventListener('click', function () {
      var s = F.map(function (f, i) { return '[' + (i + 1) + '. ' + f[0] + ']\n' + ((S[i] || '').trim() || '(빈칸)'); }).join('\n\n');
      var done = function () { P.textContent = '복사했습니다. 실제 양식에 붙여 넣으세요.'; };
      try { navigator.clipboard.writeText(s).then(done, function () { fb(); }); } catch (x) { fb(); }
      function fb() { var ta = document.createElement('textarea'); ta.value = s; ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (y) {} ta.remove(); }
    });
    d.querySelector('[data-clear]').addEventListener('click', function () {
      if (!window.confirm('적은 글을 모두 지울까요?')) return;
      S = {}; try { localStorage.removeItem(KEY); } catch (x) {}
      Array.prototype.forEach.call(d.querySelectorAll('textarea'), function (t) { t.value = ''; }); prog();
    });
    prog();
    ref.parentNode.insertBefore(d, ref);
