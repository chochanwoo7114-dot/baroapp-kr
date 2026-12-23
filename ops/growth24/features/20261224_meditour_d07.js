    // K-메디투어 독자 시스템 7 '사후 관리 메시지 견본' (2026-12-24)
    // 귀국 후 연락용 견본 문장(한국어·영어). 의학적 판단은 넣지 않고 담당 의료진 안내를 따르도록 씁니다. 복사만 하고 어디에도 보내지 않습니다.
    K = String(K).replace(/\.html$/, '');
    if (K !== 'gipax.kr/meditour' || document.getElementById('gx-mt-care')) return;
    var at = document.getElementById('gip-growth'); if (!at || at.offsetParent === null) at = document.getElementById('gip-cross'); if (!at || at.offsetParent === null) at = document.querySelector('footer'); if (!at) return;
    var M = [['귀국 다음 날', '안녕하세요, [병원 이름] 국제 진료 상담팀입니다. 무사히 도착하셨는지 궁금해 연락드립니다. 퇴원 때 드린 주의 사항 문서를 한 번 더 확인해 주시고, 궁금한 점은 이 메시지에 답장해 주세요.', 'Hello, this is the international patient team at [Hospital]. We hope you arrived home safely. Please review the care instructions we gave you at discharge, and reply to this message if you have any questions.'],
      ['약 복용 확인', '처방받은 약은 안내받은 방법대로 드시고 계신가요? 복용 중 불편한 점이 있으면 임의로 바꾸지 마시고 저희나 가까운 의료기관에 먼저 문의해 주세요.', 'Are you taking your prescribed medication as instructed? If you notice any discomfort, please do not change it on your own — contact us or a local medical provider first.'],
      ['정기 확인', '[기간]이 지나 안부를 여쭙니다. 담당 의료진이 안내한 경과 확인 일정이 있다면 사진이나 상태를 보내 주실 수 있는지 알려 주세요. 개인 자료는 동의하신 범위에서만 사용합니다.', 'It has been [period] since your treatment. If your doctor scheduled a follow-up check, please let us know whether you can share an update. Personal information is used only within the scope you agreed to.'],
      ['응급 안내', '갑자기 증상이 심해지면 먼저 현지 응급 의료기관을 이용하시고, 그다음 저희에게 알려 주세요. 진료 기록이 필요하면 요청해 주시면 준비해 드립니다.', 'If your symptoms suddenly worsen, please visit a local emergency medical service first, then let us know. If you need your medical records, just ask and we will prepare them.']];
    var d = document.createElement('section'); d.id = 'gx-mt-care'; d.setAttribute('aria-labelledby', 'gx-mt-care-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var h = '<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-mt-care-h" style="font-size:18px;margin:0 0 4px;color:#166534">💌 귀국 후 사후 관리 메시지 견본</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">대괄호 부분을 병원에 맞게 고쳐 쓰세요. 진료 내용·주의 사항은 담당 의료진의 안내를 따르고, 견본은 연락 문장의 뼈대로만 쓰세요.</p>';
    for (var i = 0; i < M.length; i++) h += '<details style="background:#fff;border:1px solid #bbf7d0;border-radius:10px;padding:8px 12px;margin:6px 0"><summary style="cursor:pointer;font-weight:700;color:#166534;min-height:32px">' + M[i][0] + '</summary>' +
      '<p style="margin:6px 0;font-size:14px">' + M[i][1] + '</p><p lang="en" style="margin:6px 0;font-size:14px;color:#334155">' + M[i][2] + '</p>' +
      '<button type="button" data-k="' + i + '" style="min-height:40px;border:1px solid #166534;background:#fff;color:#166534;border-radius:999px;padding:6px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">한·영 함께 복사</button> <span data-m="' + i + '" style="font-size:13px;color:#166534"></span></details>';
    h += '</div>';
    d.innerHTML = h;
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('[data-k]') : null; if (!b) return; var k = +b.getAttribute('data-k'), m = d.querySelector('[data-m="' + k + '"]');
      try { navigator.clipboard.writeText(M[k][1] + '\n\n' + M[k][2]).then(function () { m.textContent = '복사했어요.'; }, function () { m.textContent = '복사가 막혀 있어요. 문장을 직접 선택해 주세요.'; }); } catch (x) { m.textContent = '복사가 막혀 있어요. 문장을 직접 선택해 주세요.'; }
    });
    at.parentNode.insertBefore(d, at);
