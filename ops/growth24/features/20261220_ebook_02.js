    // 마이이북스토어 강점 2 '읽기 편한 뷰어 — 이어 읽기' (2026-12-20) — 읽던 위치를 이 기기에만 저장하고 다시 오면 그 자리로 안내
    if (K !== 'chochanwoo7114-dot.github.io/gip-reserve?마이이북스토어' || document.getElementById('gx-eb-resume')) return;
    var SK = 'gx-eb-pos-v1', pos = 0;
    try { pos = parseInt(localStorage.getItem(SK) || '0', 10) || 0; } catch (x) { pos = 0; }
    var d = document.createElement('div'); d.id = 'gx-eb-resume'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', '이어 읽기');
    d.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9990;max-width:calc(100vw - 32px);box-sizing:border-box;display:none;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 14px;border-radius:14px;background:#1e293b;color:#fff;font-family:"Noto Sans KR",system-ui,sans-serif;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.2)';
    d.innerHTML = '<span>📖 지난번 읽던 곳이 있습니다.</span><button type="button" data-go style="min-height:40px;border:0;background:#facc15;color:#1e293b;font-weight:800;border-radius:999px;padding:0 14px;font:inherit;cursor:pointer">이어 읽기</button><button type="button" data-no aria-label="닫기" style="min-height:40px;min-width:40px;border:1px solid #64748b;background:transparent;color:#fff;border-radius:999px;font:inherit;cursor:pointer">✕</button>';
    document.body.appendChild(d);
    function hide() { d.style.display = 'none'; }
    if (pos > 600 && (window.scrollY || 0) < 200) d.style.display = 'flex';
    d.querySelector('[data-go]').addEventListener('click', function () { window.scrollTo({ top: pos, behavior: 'smooth' }); hide(); });
    d.querySelector('[data-no]').addEventListener('click', hide);
    var tm = 0;
    window.addEventListener('scroll', function () {
      clearTimeout(tm); tm = setTimeout(function () { var y = Math.round(window.scrollY || 0); if (y > 400) hide(); try { localStorage.setItem(SK, String(y)); } catch (x) {} }, 500);
    }, { passive: true });
