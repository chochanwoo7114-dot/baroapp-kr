    // 보조24 독자 3 '신청 서류 준비물 체크리스트(출력)' + 정책자금으로 퍼뜨림: 독자 6 '필요 서류 준비 순서' (2026-12-22)
    // 체크 표시는 이 기기(브라우저)에만 저장하고 어디에도 보내지 않습니다. 사업·자금마다 서류가 다르므로 '공고문 확인'을 먼저 안내합니다.
    var CFG = {
      'bojo24.co.kr': { id: 'gx-bj-docs', key: 'gx-bj-docs', color: '#0f766e', bg: '#f0fdfa', bd: '#99f6e4',
        t: '📋 지원금 신청 서류 준비물 체크리스트',
        s: '많은 지원 사업에서 자주 요구하는 서류를 모았습니다. 사업마다 제출 서류가 다르니, 신청 전 공고문의 \'제출 서류\' 칸과 꼭 맞춰 보세요.',
        L: [['신분증', '본인 확인용 · 주민등록증·운전면허증 등'], ['주민등록등본', '가구원 확인용 · 정부24 또는 주민센터 발급'], ['가족관계증명서', '가족 구성 확인이 필요한 사업 · 전자가족관계등록시스템·주민센터'], ['본인 명의 통장 사본', '지원금을 받을 계좌'], ['소득·재산 확인 서류', '공고에서 요구할 때만 · 예: 건강보험료 납부확인서, 소득금액증명'], ['해당 사업 신청서', '공고문에 붙은 양식 그대로'], ['대리 신청 시 위임장·대리인 신분증', '가족이 대신 신청할 때'], ['특정 대상 확인서', '해당자만 · 예: 장애인증명서, 한부모가족증명서, 재직·퇴직 확인서']] },
      'policyfund.co.kr': { id: 'gx-pf-docs', key: 'gx-pf-docs', color: '#1d4ed8', bg: '#eff6ff', bd: '#bfdbfe',
        t: '📋 정책자금 필요 서류 준비 순서',
        s: '발급처가 같은 서류를 묶어 한 번에 떼도록 순서를 정했습니다. 자금·기관마다 요구 서류가 다르니 공고문과 접수 기관 안내를 먼저 확인하세요.',
        L: [['① 공고문의 제출 서류 목록 확인', '자금 이름·접수 기관·마감일을 메모'], ['② 홈택스: 사업자등록증명', '업력·업종 확인'], ['② 홈택스: 표준재무제표증명·부가가치세 과세표준증명', '매출·재무 확인(해당 시)'], ['② 홈택스: 국세 납세증명서', '체납 여부 확인'], ['③ 위택스·주민센터: 지방세 납세증명서', '체납 여부 확인'], ['④ 4대 보험: 가입자 명부', '고용 인원 확인이 필요한 자금일 때'], ['⑤ 기관 양식: 신청서·사업계획서', '공고에 붙은 양식으로 작성'], ['⑥ 대표자 신분증·기타 증빙', '인증서·특허·수출 실적 등 가점 서류는 해당 시']] }
    };
    var C = CFG[K]; if (!C || document.getElementById(C.id)) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var S = {}; try { S = JSON.parse(localStorage.getItem(C.key) || '{}') || {}; } catch (x) { S = {}; }
    function save() { try { localStorage.setItem(C.key, JSON.stringify(S)); } catch (x) {} }
    var d = document.createElement('section'); d.id = C.id; d.setAttribute('aria-labelledby', C.id + '-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    function draw() {
      var n = 0; for (var i = 0; i < C.L.length; i++) if (S[i]) n++;
      var h = '<div style="border:1px solid ' + C.bd + ';background:' + C.bg + ';border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
        '<h2 id="' + C.id + '-h" style="font-size:18px;margin:0 0 4px;color:' + C.color + '">' + C.t + '</h2>' +
        '<p style="font-size:14px;color:#334155;margin:0 0 8px">' + C.s + '</p>' +
        '<div style="font-size:14px;font-weight:700;margin-bottom:6px">준비 완료 ' + n + ' / ' + C.L.length + '</div><ul style="list-style:none;margin:0;padding:0">';
      for (var j = 0; j < C.L.length; j++) h += '<li style="margin:0 0 4px"><label style="display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid ' + C.bd + ';border-radius:10px;padding:8px 10px;cursor:pointer;min-height:44px;box-sizing:border-box"><input type="checkbox" data-i="' + j + '"' + (S[j] ? ' checked' : '') + ' style="width:20px;height:20px;margin:2px 0 0;flex:none"><span><b style="font-size:14.5px' + (S[j] ? ';text-decoration:line-through;color:#64748b' : '') + '">' + C.L[j][0] + '</b><span style="display:block;font-size:13px;color:#475569">' + C.L[j][1] + '</span></span></label></li>';
      h += '</ul><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" data-act="print" style="min-height:44px;padding:0 16px;border-radius:10px;border:0;background:' + C.color + ';color:#fff;font:inherit;font-weight:700;cursor:pointer">목록 출력하기</button><button type="button" data-act="reset" style="min-height:44px;padding:0 16px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#334155;font:inherit;cursor:pointer">체크 지우기</button></div>' +
        '<div style="margin-top:6px;font-size:12.5px;color:#64748b">체크 표시는 이 기기의 브라우저에만 저장되며 서버로 보내지 않습니다. 서류 발급 방법은 각 발급 기관 안내를 따르세요.</div></div>';
      d.innerHTML = h;
    }
    draw();
    d.addEventListener('change', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'); if (t.checked) S[i] = 1; else delete S[i]; save(); draw(); });
    d.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-act') : null; if (!a) return;
      if (a === 'reset') { S = {}; save(); draw(); return; }
      var w = window.open('', '_blank'); if (!w) return;
      var body = '<h1 style="font-size:20px">' + C.t.replace(/^\S+\s/, '') + '</h1><p>' + C.s + '</p><ol>' + C.L.map(function (r, i) { return '<li style="margin:6px 0">' + (S[i] ? '☑ ' : '☐ ') + '<b>' + r[0] + '</b> — ' + r[1] + '</li>'; }).join('') + '</ol><p style="color:#555">출처: ' + location.hostname + ' · 출력일 ' + new Date().toLocaleDateString('ko-KR') + '</p>';
      w.document.write('<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><title>준비물 체크리스트</title><body style="font-family:sans-serif;line-height:1.6;padding:24px">' + body + '<script>setTimeout(function(){print()},300)<\/script></body></html>'); w.document.close();
    });
    at.parentNode.insertBefore(d, at);
