    // 뷰티수출관 독자 시스템 1 '제품 정보 넣으면 수출 준비도 점검' (2026-12-25)
    // 제품명·목표 국가를 적고 준비 항목 10개를 체크하면 준비된 개수와 '다음에 할 3가지'를 보여 줍니다. 점수는 체크 개수일 뿐 판정·인증이 아닙니다.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/kbeauty' || document.getElementById('gx-kb-ready')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var C = ['목표 국가 1곳을 정했다', '전 성분 영문 표기(INCI) 목록이 있다', '목표 국가의 금지·제한 성분을 확인했다', '제조사·책임판매 정보를 정리했다', '영문 라벨(용량·사용법·주의) 초안이 있다', '제품 사진과 영문 상세 설명이 있다', '보낼 수 있는 소량 샘플 재고가 있다', '해외 판매가(원가·운송·수수료 포함)를 계산했다', '운송 방법(특송·해상 등)을 정했다', '해외 대금 받는 방법을 정했다'];
    var SK = 'gxKbReady', S = { c: {} }; try { S = JSON.parse(localStorage.getItem(SK) || '{"c":{}}') || { c: {} }; } catch (x) { S = { c: {} }; } S.c = S.c || {};
    function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var d = document.createElement('section'); d.id = 'gx-kb-ready'; d.setAttribute('aria-labelledby', 'gx-kb-ready-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #f9a8d4;background:#fdf2f8;border-radius:14px;padding:16px;color:#1f2937;line-height:1.6">' +
      '<h2 id="gx-kb-ready-h" style="font-size:18px;margin:0 0 4px;color:#9d174d">🧴 내 제품 수출 준비도 점검</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">제품 이름과 목표 국가를 적고, 이미 준비된 것에 체크하세요. 이 기기에만 저장됩니다. 규제·인증 판단은 전문 기관 확인이 필요합니다.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px"><input data-f="p" maxlength="60" placeholder="제품 이름 (예: 수분 크림)" style="flex:1 1 200px;min-height:42px;border:1px solid #d1d5db;border-radius:8px;padding:6px 10px;font:inherit;font-size:15px;box-sizing:border-box">' +
      '<input data-f="n" maxlength="40" placeholder="목표 국가 (예: 미국)" style="flex:1 1 160px;min-height:42px;border:1px solid #d1d5db;border-radius:8px;padding:6px 10px;font:inherit;font-size:15px;box-sizing:border-box"></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:4px 12px">';
    for (var i = 0; i < C.length; i++) h += '<label style="display:flex;gap:8px;align-items:flex-start;font-size:14px;padding:4px 0;cursor:pointer"><input type="checkbox" data-c="' + i + '" style="width:20px;height:20px;margin-top:2px;flex:none">' + C[i] + '</label>';
    h += '</div><div data-o aria-live="polite" style="margin-top:10px;font-size:14px"></div><button type="button" data-a="cp" style="margin-top:8px;min-height:40px;border:1px solid #9d174d;background:#fff;color:#9d174d;border-radius:999px;padding:6px 16px;font:inherit;font-size:14px;font-weight:800;cursor:pointer">점검 결과 복사</button></div>';
    d.innerHTML = h;
    var P = d.querySelector('[data-f="p"]'), N = d.querySelector('[data-f="n"]'); P.value = S.p || ''; N.value = S.n || '';
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function todo() { var r = []; for (var i = 0; i < C.length; i++) if (!S.c[i]) r.push(C[i].replace(/(했다|있다|정했다)$/, '')); return r; }
    function draw() {
      var n = 0; for (var i = 0; i < C.length; i++) if (S.c[i]) n++;
      var st = n >= 9 ? '샘플 발송·첫 주문 상담 단계' : n >= 6 ? '서류·가격 마무리 단계' : n >= 3 ? '기본 정보 정리 단계' : '시작 단계';
      var t = todo().slice(0, 3);
      d.querySelector('[data-o]').innerHTML = '<b style="color:#9d174d">' + esc(S.p || '내 제품') + (S.n ? ' → ' + esc(S.n) : '') + '</b> : 준비 ' + n + ' / ' + C.length + ' · <b>' + st + '</b>' +
        '<div style="height:8px;background:#fce7f3;border-radius:99px;margin:6px 0;overflow:hidden"><div style="height:8px;width:' + (n * 10) + '%;background:#db2777"></div></div>' +
        (t.length ? '다음에 할 3가지<ol style="margin:2px 0 0;padding-left:22px">' + t.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' : '모두 준비됐습니다. 수출 상담에서 샘플 발송 순서를 확인하세요.');
    }
    var cb = d.querySelectorAll('[data-c]'); for (var j = 0; j < cb.length; j++) { cb[j].checked = !!S.c[j]; cb[j].addEventListener('change', function () { var k = this.getAttribute('data-c'); if (this.checked) S.c[k] = 1; else delete S.c[k]; save(); draw(); }); }
    P.addEventListener('input', function () { S.p = P.value; save(); draw(); }); N.addEventListener('input', function () { S.n = N.value; save(); draw(); });
    draw();
    d.querySelector('[data-a="cp"]').addEventListener('click', function () { var n = 0; for (var i = 0; i < C.length; i++) if (S.c[i]) n++; var t = '수출 준비도 점검 — ' + (S.p || '내 제품') + (S.n ? ' → ' + S.n : '') + '\n준비 ' + n + '/' + C.length + '\n남은 일:\n' + todo().map(function (x) { return '- ' + x; }).join('\n'); try { navigator.clipboard.writeText(t); } catch (x) {} });
    at.parentNode.insertBefore(d, at);
