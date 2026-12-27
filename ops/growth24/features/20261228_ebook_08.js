    // 마이이북스토어 강점 8 '기기 어디서나 — PC·휴대폰 동일 이어 읽기' (2026-12-28)
    // 로그인·서버 없이: 읽던 위치를 주소(#gx-at=비율)에 담은 '이어 읽기 링크'를 만들어 다른 기기로 보내고, 그 링크로 열면 같은 위치로 이동. 위치는 이 기기(localStorage)와 링크에만 있음.
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-link')) return;
    var at = document.getElementById('gx-eb-club') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    function H() { return Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
    var m = /#gx-at=([0-9]{1,3}(?:\.[0-9])?)$/.exec(location.hash);
    if (m) { var r0 = Math.min(100, parseFloat(m[1])) / 100; setTimeout(function () { window.scrollTo({ top: Math.round(H() * r0), behavior: 'instant' }); }, 200); }
    var d = document.createElement('section'); d.id = 'gx-eb-link'; d.setAttribute('aria-labelledby', 'gx-eb-link-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    d.innerHTML = '<div style="border:1px solid #fde68a;background:#fffbeb;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-eb-link-h" style="font-size:18px;margin:0 0 4px;color:#92400e">휴대폰에서 이어 읽기 — 읽던 곳 링크 보내기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">PC에서 읽던 곳을 휴대폰으로(또는 반대로) 옮기고 싶을 때 쓰세요. 로그인 없이, 읽던 위치가 담긴 링크를 만들어 나에게 보내면 그 링크를 연 기기에서 같은 곳으로 이동합니다.</p>' +
      '<div data-r role="status" aria-live="polite" style="font-size:14px;margin-bottom:8px"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-s style="min-height:44px;border:0;background:#92400e;color:#fff;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">이어 읽기 링크 보내기</button>' +
      '<button type="button" data-c style="min-height:44px;border:1px solid #92400e;background:#fff;color:#92400e;font-weight:800;border-radius:999px;padding:0 16px;font:inherit;font-size:14px;cursor:pointer">링크만 복사</button></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">링크에는 페이지 위치(몇 % 지점)만 들어가고 이름·기기 정보는 들어가지 않습니다. 화면 크기가 다르면 위치가 조금 다를 수 있습니다.</p></div>';
    at.parentNode.insertBefore(d, at.id === 'gx-eb-club' ? at.nextSibling : at);
    var R = d.querySelector('[data-r]');
    function pos() { var p = 0; try { p = parseInt(localStorage.getItem('gx-eb-pos-v1') || '0', 10) || 0; } catch (x) { p = 0; } return p > 0 ? p : Math.round(window.scrollY || 0); }
    function pct() { return Math.min(100, Math.round(pos() / H() * 1000) / 10); }
    function link() { return location.href.split('#')[0] + '#gx-at=' + pct(); }
    function show(extra) { R.innerHTML = '지금 기억된 읽던 곳: 페이지의 <b style="color:#92400e">' + pct() + '%</b> 지점' + (extra ? '<span style="display:block;color:#15803d">' + extra + '</span>' : ''); }
    function copy() { var u = link(); try { navigator.clipboard.writeText(u).then(function () { show('링크를 복사했습니다. 카카오톡 \'나와의 채팅\'이나 메일로 나에게 보내 보세요.'); }, function () { window.prompt('아래 링크를 복사하세요', u); }); } catch (x) { window.prompt('아래 링크를 복사하세요', u); } }
    d.querySelector('[data-c]').addEventListener('click', copy);
    d.querySelector('[data-s]').addEventListener('click', function () {
      var u = link();
      if (navigator.share) { navigator.share({ title: '마이이북스토어 이어 읽기', url: u }).then(function () { show('보냈습니다.'); }, function () {}); } else copy();
    });
    window.addEventListener('scroll', function () { clearTimeout(d._t); d._t = setTimeout(function () { show(); }, 700); }, { passive: true });
    show();
