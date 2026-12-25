    // AI 웹스튜디오 × 직방 #3 '3D·VR로 미리 보기 → 만들기 전 시안 미리 보기' (2026-12-26)
    // 업종·가게 이름·한 줄 소개를 넣으면 휴대폰 첫 화면 예시를 바로 그려 보여 줌(예시 화면, 실제 시안은 상담 후 제작). 입력값은 이 기기에만 저장.
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ws-prev')) return;
    var at = document.getElementById('grn-help') || document.getElementById('gip-growth') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    var SK = 'gxWsPrev', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var B = { cafe: ['카페', '#7c2d12', '#fff7ed', '☕', ['오늘의 메뉴', '영업시간', '오시는 길']], hair: ['미용실', '#9d174d', '#fdf2f8', '✂️', ['시술 메뉴·가격', '디자이너 소개', '예약 안내']],
      food: ['식당', '#b91c1c', '#fef2f2', '🍲', ['대표 메뉴', '단체·포장 안내', '오시는 길']], edu: ['학원·교습소', '#1d4ed8', '#eff6ff', '📚', ['과정 안내', '상담 신청', '수업 시간표']],
      shop: ['공방·소품', '#047857', '#ecfdf5', '🧶', ['작품 모음', '원데이 클래스', '주문 방법']], office: ['사무소·전문직', '#334155', '#f1f5f9', '💼', ['업무 분야', '상담 절차', '찾아오는 길']] };
    function esc(s) { return String(s).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
    var d = document.createElement('section'); d.id = 'gx-ws-prev'; d.setAttribute('aria-labelledby', 'gx-ws-prev-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var ip = 'min-height:40px;border:1px solid #cbd5e1;border-radius:8px;padding:4px 8px;font:inherit;font-size:15px;width:100%;box-sizing:border-box', op = '';
    for (var k in B) op += '<option value="' + k + '">' + B[k][0] + '</option>';
    d.innerHTML = '<div style="border:1px solid #e2e8f0;background:#f8fafc;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ws-prev-h" style="font-size:18px;margin:0 0 4px;color:#0f172a">📱 우리 가게 홈페이지, 휴대폰 첫 화면 미리 보기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">업종과 가게 이름을 넣으면 휴대폰에서 처음 보일 화면을 예시로 그려 드립니다. 실제 시안은 상담 후 가게에 맞춰 만듭니다.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start"><div style="flex:1 1 240px;min-width:0;display:grid;gap:8px;font-size:14px">' +
      '<label>업종<br><select data-k="t" style="' + ip + '">' + op + '</select></label>' +
      '<label>가게 이름<br><input data-k="n" maxlength="20" placeholder="예) 골목 커피" style="' + ip + '"></label>' +
      '<label>한 줄 소개<br><input data-k="s" maxlength="40" placeholder="예) 매일 아침 직접 볶는 원두" style="' + ip + '"></label>' +
      '<a href="#webmall" style="display:inline-block;text-align:center;min-height:44px;line-height:44px;border-radius:999px;background:#0f172a;color:#fff;font-weight:800;text-decoration:none;margin-top:4px">이 구성으로 시안 상담 보기</a></div>' +
      '<div data-ph aria-label="휴대폰 화면 예시" role="img" style="flex:0 1 260px;max-width:260px;width:100%;margin:0 auto;border:8px solid #0f172a;border-radius:28px;overflow:hidden;background:#fff;box-sizing:border-box"></div></div></div>';
    function draw() {
      var t = B[S.t] ? S.t : 'cafe', b = B[t], n = S.n || '가게 이름', s = S.s || '한 줄 소개가 여기에 들어갑니다', i, li = '';
      for (i = 0; i < b[4].length; i++) li += '<div style="padding:10px 12px;border-top:1px solid #e5e7eb;font-size:13px;display:flex;justify-content:space-between"><span>' + b[4][i] + '</span><span style="color:#94a3b8">›</span></div>';
      d.querySelector('[data-ph]').innerHTML = '<div style="background:' + b[1] + ';color:#fff;padding:18px 12px 14px;text-align:center"><div style="font-size:30px">' + b[3] + '</div><div style="font-size:18px;font-weight:800;word-break:keep-all">' + esc(n) + '</div><div style="font-size:12px;opacity:.9;word-break:keep-all">' + esc(s) + '</div></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;padding:10px;background:' + b[2] + '"><span style="text-align:center;font-size:12px;padding:8px 2px;border-radius:8px;background:#fff">📞 전화</span><span style="text-align:center;font-size:12px;padding:8px 2px;border-radius:8px;background:#fff">📍 길찾기</span><span style="text-align:center;font-size:12px;padding:8px 2px;border-radius:8px;background:#fff">🗓 예약·문의</span></div>' + li +
        '<div style="padding:8px;text-align:center;font-size:11px;color:#94a3b8">예시 화면 · ' + b[0] + '</div>';
      d.querySelector('[data-ph]').setAttribute('aria-label', '휴대폰 화면 예시: ' + b[0] + ' ' + n);
    }
    var els = d.querySelectorAll('[data-k]');
    for (var j = 0; j < els.length; j++) { var kk = els[j].getAttribute('data-k'); if (S[kk]) els[j].value = S[kk]; els[j].addEventListener(els[j].tagName === 'SELECT' ? 'change' : 'input', function () { S[this.getAttribute('data-k')] = this.value; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} draw(); }); }
    draw();
    at.parentNode.insertBefore(d, at);
