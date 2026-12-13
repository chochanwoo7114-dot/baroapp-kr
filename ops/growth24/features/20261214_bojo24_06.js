    // 보조24 × 당근 #6 '지역 가게 연결' + 독자 시스템 6 '주민센터 방문 전 질문지' (2026-12-14)
    if (K !== 'bojo24.co.kr' || document.getElementById('gw-bojo-visit')) return;
    var g = document.getElementById('gip-growth'); if (!g) return;
    var SK = 'gwBojoVisit', S = {};
    try { S = JSON.parse(localStorage.getItem(SK) || '{}'); } catch (x) { S = {}; }
    var IT = ['신분증(본인)', '대리 신청이면 위임장과 대리인 신분증', '지원금 받을 본인 명의 통장 사본', '가족 관계를 확인하는 지원이면 관련 서류 여부 문의', '소득·재산 기준이 있는 지원이면 증빙 서류 여부 문의', '공고문 이름(사업명)과 신청 기간 메모'];
    var Q = ['우리 가구가 이 지원 대상인지 확인 방법', '온라인 신청이 되는지, 방문만 되는지', '결과는 언제 어떻게 알려 주는지'];
    var d = document.createElement('div'); d.id = 'gw-bojo-visit';
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:14px 16px;color:#0f172a;line-height:1.6;font-size:14.5px">' +
      '<b style="display:block;font-size:16px;color:#1e3a8a;margin-bottom:4px">🏢 주민센터 가기 전 질문지</b>' +
      '<span style="display:block;font-size:13.5px;color:#334155;margin-bottom:8px">준비물을 체크하고 물어볼 것을 적어 두세요. 이 휴대폰(브라우저)에만 저장되고 어디에도 보내지 않습니다.</span>';
    for (var i = 0; i < IT.length; i++) h += '<label style="display:flex;gap:8px;align-items:flex-start;margin:4px 0;cursor:pointer"><input type="checkbox" data-i="' + i + '"' + (S['c' + i] ? ' checked' : '') + ' style="margin-top:4px"><span>' + IT[i] + '</span></label>';
    h += '<b style="display:block;margin:10px 0 4px;color:#1e3a8a">물어볼 것</b>';
    for (var j = 0; j < Q.length; j++) h += '<label style="display:block;margin:4px 0"><span style="display:block;font-size:13px;color:#475569">' + (j + 1) + '. ' + Q[j] + '</span><input type="text" data-q="' + j + '" aria-label="' + Q[j] + ' 메모" placeholder="메모(선택)" style="width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:7px 9px;font:inherit;font-size:14px"></label>';
    h += '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px"><button type="button" data-a="p" style="border:0;background:#1e3a8a;color:#fff;font-weight:800;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer">질문지 인쇄</button>' +
      '<button type="button" data-a="r" style="border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:800;border-radius:999px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer">지우기</button>' +
      '<a href="tel:110" style="border:1px solid #93c5fd;background:#fff;color:#1d4ed8;font-weight:800;border-radius:999px;padding:8px 14px;text-decoration:none;font-size:14px">정부민원안내 110</a>' +
      '<a href="tel:129" style="border:1px solid #93c5fd;background:#fff;color:#1d4ed8;font-weight:800;border-radius:999px;padding:8px 14px;text-decoration:none;font-size:14px">보건복지상담 129</a>' +
      '<a href="https://www.bokjiro.go.kr" target="_blank" rel="noopener" style="border:1px solid #93c5fd;background:#fff;color:#1d4ed8;font-weight:800;border-radius:999px;padding:8px 14px;text-decoration:none;font-size:14px">복지로</a>' +
      '<a href="https://www.gov.kr" target="_blank" rel="noopener" style="border:1px solid #93c5fd;background:#fff;color:#1d4ed8;font-weight:800;border-radius:999px;padding:8px 14px;text-decoration:none;font-size:14px">정부24</a></div>' +
      '<span style="display:block;margin-top:8px;font-size:12.5px;color:#64748b">필요 서류는 지원 사업마다 다릅니다. 최종 확인은 공고문과 담당 기관에서 하세요.</span></div>';
    d.innerHTML = h;
    var qs = d.querySelectorAll('input[data-q]'); for (var k = 0; k < qs.length; k++) qs[k].value = S['q' + qs[k].getAttribute('data-q')] || '';
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    d.addEventListener('change', function (ev) { var t = ev.target; if (t.getAttribute('data-i') !== null) { S['c' + t.getAttribute('data-i')] = t.checked ? 1 : 0; save(); } });
    d.addEventListener('input', function (ev) { var t = ev.target; if (t.getAttribute('data-q') !== null) { S['q' + t.getAttribute('data-q')] = String(t.value).slice(0, 200); save(); } });
    d.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
      if (a === 'r') { S = {}; save(); var cs = d.querySelectorAll('input'); for (var m = 0; m < cs.length; m++) { if (cs[m].type === 'checkbox') cs[m].checked = false; else cs[m].value = ''; } return; }
      var t = '주민센터 방문 전 질문지 (보조24)\n\n[준비물]\n'; for (var n = 0; n < IT.length; n++) t += (S['c' + n] ? '[v] ' : '[ ] ') + IT[n] + '\n';
      t += '\n[물어볼 것]\n'; for (var p = 0; p < Q.length; p++) t += (p + 1) + '. ' + Q[p] + (S['q' + p] ? ' — ' + S['q' + p] : '') + '\n';
      var w = window.open('', '_blank'); if (!w) return; var pre = w.document.createElement('pre'); pre.style.cssText = 'font:16px/1.7 sans-serif;white-space:pre-wrap;padding:24px'; pre.textContent = t; w.document.body.appendChild(pre); w.focus(); w.print();
    });
    g.parentNode.insertBefore(d, g.nextSibling);
