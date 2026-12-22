    // 비즈오토 × 티오더 #8 '정부 지원금(정책자금) 연계 도입' (2026-12-23, 100일 작전 10일차 집중 홈 '정책자금'과 연결)
    // + GIP-AITX 로 퍼뜨림: #4 '정부 AI 바우처 안내' · 독자 6 '정부 AI 바우처 안내'
    // 금액·선정 여부는 적지 않습니다(지어낸 숫자 없음). 체크 표시는 이 기기에만 저장하고 어디에도 보내지 않습니다.
    var CFG = {
      'bizauto.co.kr': { id: 'gx-ba-gov', key: 'gxBaGov', c: '#c2410c', bg: '#fff7ed', bd: '#fed7aa',
        t: '🏛️ 자동화 도입, 정부 지원사업부터 확인하는 6단계',
        s: '자동화 도구·기기 도입에 쓸 수 있는 정부 지원사업이 해마다 공고됩니다. 사업 이름·조건·지원 범위는 해마다 바뀌니, 아래 순서대로 공고문에서 직접 확인하세요.',
        L: [['자동화할 업무 1개와 필요한 도구를 정한다', '비즈오토 위 순위표에서 맨 위 업무부터'],
            ['우리 회사 구분을 확인한다(소상공인·중소기업, 업종, 업력)', '사업자등록증·소상공인확인서 기준'],
            ['기업마당에서 \'자동화\'·\'스마트\'·\'디지털\'로 공고를 찾는다', '기업마당(bizinfo.go.kr)'],
            ['소상공인이면 스마트상점·디지털 전환 지원 공고를 확인한다', '소상공인시장진흥공단·소상공인24'],
            ['제조 현장이면 스마트공장(스마트제조) 지원 공고를 확인한다', '중소벤처기업부·스마트제조혁신추진단'],
            ['도입 자금이 더 필요하면 정책자금 자가 진단을 해 본다', '정책자금 홈(policyfund.co.kr)']],
        nx: ['정책자금 자가 진단으로 이어 가기', 'https://policyfund.co.kr/'] },
      'gipax.kr': { id: 'gx-ax-gov', key: 'gxAxGov', c: '#1d4ed8', bg: '#eff6ff', bd: '#bfdbfe',
        t: '🏛️ AI 도입 정부 지원(AI 바우처 등) 확인 6단계',
        s: 'AI 솔루션 도입 비용 일부를 돕는 정부 사업(AI 바우처 등)이 해마다 공고됩니다. 시행 여부·조건·지원 범위는 해마다 바뀌니 공고문에서 직접 확인하세요.',
        L: [['AI로 바꿀 업무 1개(시범 과제)를 정한다', '위 \'작은 시범 과제 고르기\' 활용'],
            ['우리 회사 구분을 확인한다(중소기업·업종·매출 규모)', '사업자등록증·재무제표 기준'],
            ['정보통신산업진흥원(NIPA) AI 바우처 공고를 확인한다', '정보통신산업진흥원 누리집·기업마당'],
            ['기업마당에서 \'AI\'·\'디지털 전환\'으로 다른 공고도 찾는다', '기업마당(bizinfo.go.kr)'],
            ['공고문의 \'공급기업\'·\'수요기업\' 조건과 자부담 여부를 확인한다', '해당 공고문'],
            ['도입 자금이 더 필요하면 정책자금 자가 진단을 해 본다', '정책자금 홈(policyfund.co.kr)']],
        nx: ['정책자금 자가 진단으로 이어 가기', 'https://policyfund.co.kr/'] }
    };
    var C = CFG[K]; if (!C || document.getElementById(C.id)) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var S = {}; try { S = JSON.parse(localStorage.getItem(C.key) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = C.id; d.setAttribute('aria-labelledby', C.id + '-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0, h = '<div style="border:1px solid ' + C.bd + ';background:' + C.bg + ';border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="' + C.id + '-h" style="font-size:18px;margin:0 0 4px;color:' + C.c + '">' + C.t + '</h2>' +
        '<p style="font-size:14px;color:#475569;margin:0 0 8px">' + C.s + '</p><ol style="list-style:none;margin:0;padding:0">';
      for (var i = 0; i < C.L.length; i++) { if (S[i]) n++;
        h += '<li style="background:#fff;border:1px solid ' + C.bd + ';border-radius:10px;padding:8px 10px;margin:0 0 6px"><label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;font-size:14.5px">' +
          '<input type="checkbox" data-i="' + i + '"' + (S[i] ? ' checked' : '') + ' style="width:20px;height:20px;margin-top:2px;flex:none">' +
          '<span><b>' + (i + 1) + '. ' + C.L[i][0] + '</b><br><span style="font-size:13px;color:#64748b">확인처: ' + C.L[i][1] + '</span></span></label></li>';
      }
      h += '</ol><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:4px"><b aria-live="polite" style="font-size:14px;color:' + C.c + '">확인한 단계 ' + n + ' / ' + C.L.length + '</b>' +
        '<a href="' + C.nx[1] + '" style="display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:999px;background:' + C.c + ';color:#fff;font-weight:700;font-size:14px;text-decoration:none">' + C.nx[0] + ' →</a></div>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">지원 여부·금액은 각 기관 심사와 공고에 따릅니다. 이 목록은 확인 순서 안내이며 선정을 약속하지 않습니다. 체크 표시는 이 기기에만 저장됩니다.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S[i] = 1; else delete S[i]; try { localStorage.setItem(C.key, JSON.stringify(S)); } catch (x) {} draw(); });
    at.parentNode.insertBefore(d, at);
