    // 전 홈 공통: 첫 화면 '오늘의 한 줄' 훅 + 무료 미끼 → 재방문 → 유료 안내 고리 (2026-12-13, 훅 100 라이브러리)
    var HK = __HK__, HC = __HC__, ST = __ST__;
    var kk = K.replace(/\/index$/, ''); if (/^gipax\.kr\/lifesignal/.test(kk)) kk = 'gipax.kr/lifesignal';
    var h = HK[kk]; if (!h || document.getElementById('gw-hook')) return;
    var n = 0; try { n = streak(kk); } catch (x) {}
    var F = {}; try { F = JSON.parse(localStorage.getItem('gwFree') || '{}'); } catch (x) {}
    var used = F[kk] || 0, day = Math.floor((Date.now() + 324e5) / 864e5);
    var hook = h[2][day % h[2].length], sub = n >= 2 ? HC[1] : HC[0];
    var BAD = '#gip-desk,#gip-fambanner,#gbr,.gbw,#gip-eco,nav,footer,header,#gip-growth,#gip-prods,.gip-growth';
    var tgt = null, as = document.querySelectorAll('main a[href],section a[href]');
    for (var i = 0; i < as.length; i++) { var a = as[i]; if (a.closest(BAD)) continue; if (/무료/.test(a.textContent || '') && (a.textContent || '').length < 40) { tgt = a; break; } }
    var href = tgt ? tgt.getAttribute('href') : (document.getElementById('gip-next') ? '#gip-next' : (document.getElementById('gip-prods') ? '#gip-prods' : '#'));
    var up = '';
    var pd = (typeof PD !== 'undefined' && PD[kk] && PD[kk][0]) || null;
    if (pd && pd.it && pd.it[0] && (used >= 3 || n >= 3)) {
      up = '<p class="gh-up">' + (used >= 3 ? '무료로 ' + used + '번 써 보셨네요. ' : n + '일째 찾아 주셨네요. ') + '더 깊게 쓰시려면 <b>' + e(pd.it[0].n) + '</b> · ' + e(pd.it[0].l) +
        ' <a href="' + e(pd.pu || '#gip-prods') + '">자세히 보기</a><small>결제 전에 가격·범위를 먼저 안내하고, 구독은 해지 언제든 위약금 없습니다.</small></p>';
    }
    if (!document.getElementById('gw-hook-css')) { var st = document.createElement('style'); st.id = 'gw-hook-css';
      st.textContent = '#gw-hook{max-width:1060px;margin:18px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif}#gw-hook .gh{border:1px solid #dbe3ee;border-left:6px solid #0F2A4A;border-radius:16px;background:#fff;padding:16px 18px;color:#0f172a;box-shadow:0 6px 18px rgba(15,42,74,.08)}#gw-hook small.gl{display:block;color:#B45309;font-weight:800;font-size:12.5px;letter-spacing:.04em}#gw-hook .gq{margin:6px 0 4px;font-size:19px;line-height:1.5;font-weight:800;word-break:keep-all}#gw-hook .gs{margin:0 0 10px;color:#475569;font-size:14px}#gw-hook .gb{display:inline-block;background:#0F2A4A;color:#FDE68A;border-radius:999px;padding:10px 18px;font-weight:800;font-size:15px;text-decoration:none}#gw-hook .gb:focus-visible{outline:3px solid #1D4ED8;outline-offset:2px}#gw-hook .gh-up{margin:12px 0 0;padding-top:10px;border-top:1px dashed #dbe3ee;font-size:14px;line-height:1.6}#gw-hook .gh-up small{display:block;color:#64748b;font-size:12.5px}#gw-hook .gh-up a{color:#1D4ED8;font-weight:700}#gw-hook .g3{display:flex;flex-wrap:wrap;gap:6px 18px;margin:12px 0 0;padding:0;list-style:none;counter-reset:g3}#gw-hook .g3 li{counter-increment:g3;font-size:13.5px;color:#334155}#gw-hook .g3 li:before{content:counter(g3);display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;background:#FDE68A;color:#0F2A4A;font-weight:800;font-size:12px;margin-right:6px}@media(max-width:480px){#gw-hook .gq{font-size:17px}#gw-hook .gb{display:block;text-align:center}}@media print{#gw-hook{display:none}}';
      document.head.appendChild(st); }
    var w = document.createElement('aside'); w.id = 'gw-hook'; w.setAttribute('aria-label', '오늘의 한 줄');
    w.innerHTML = '<div class="gh"><small class="gl">오늘의 한 줄' + (n >= 2 ? ' · ' + n + '일째 방문' : '') + '</small><p class="gq">' + e(hook) + '</p><p class="gs">' + e(sub) + '</p>' +
      '<a class="gb" href="' + e(href) + '">' + e(h[1]) + ' →</a>' + (ST[kk] ? '<ol class="g3" aria-label="3단계로 시작">' + ST[kk].map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ol>' : '') + up + '</div>';
    w.querySelector('.gb').addEventListener('click', function () { try { F[kk] = (F[kk] || 0) + 1; localStorage.setItem('gwFree', JSON.stringify(F)); } catch (x) {} });
    var secs = document.querySelectorAll('section'), host = null;
    for (var j = 0; j < secs.length; j++) { var s = secs[j]; if (s.closest(BAD) || s.closest('section') !== s || (s.parentElement && s.parentElement.closest('section'))) continue; var r = s.getBoundingClientRect(); if (r.height >= 160) { host = s; break; } }
    if (host && host.parentNode) host.parentNode.insertBefore(w, host.nextSibling); else { var m = document.querySelector('main') || document.body; m.insertBefore(w, m.firstChild); }
