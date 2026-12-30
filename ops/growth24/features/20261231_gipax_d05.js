    // GIP-AITX 독자 시스템 5 'AI 사용 규칙(보안) 견본' (2026-12-31)
    // 회사에 맞는 규칙만 골라 '우리 회사 AI 사용 규칙' 한 장을 만들고 복사합니다. 법률 자문이 아닌 출발용 견본입니다.
    // 고른 항목·회사 이름은 이 기기(localStorage)에만 저장하고 어디에도 보내지 않습니다.
    if (K !== 'gipax.kr' || document.getElementById('gx-ax-rule')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [묶음, [규칙 문장들]]
    var R = [
      ['넣지 말 것', ['고객 이름·전화번호·주소·주민등록번호 같은 개인정보는 AI 도구에 넣지 않는다.', '계약서·견적 원가·미공개 매출 같은 회사 비밀은 넣지 않는다.', '비밀번호·접속 키·계좌 정보는 어떤 경우에도 넣지 않는다.']],
      ['쓰는 도구', ['회사가 정한 AI 도구만 쓰고, 새 도구는 담당자 확인 뒤 쓴다.', '가능하면 입력 내용을 학습에 쓰지 않는 설정(또는 기업용 계정)을 켠다.']],
      ['결과 확인', ['AI가 만든 숫자·날짜·법·세금 내용은 원문이나 담당 기관 안내로 다시 확인한다.', '고객에게 나가는 글·견적·약속은 사람이 읽고 고친 뒤 보낸다.', '남의 글·그림을 그대로 베낀 것처럼 보이면 쓰지 않는다(저작권 확인).']],
      ['기록과 책임', ['중요한 업무에 AI를 쓴 경우 어디에 썼는지 짧게 기록해 둔다.', 'AI 결과로 생긴 실수의 책임은 그 결과를 쓴 사람과 회사에 있다는 점을 모두가 안다.', '이상한 답·정보 유출이 의심되면 바로 담당자에게 알린다.']],
      ['교육', ['새로 온 직원은 이 규칙을 읽고 서명한 뒤 AI 도구를 쓴다.', '규칙은 분기마다 한 번 다시 읽고 바뀐 점을 고친다.']]
    ];
    var SK = 'gx-ax-rule-v1', S = { off: {}, co: '', who: '' };
    try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.off) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var d = document.createElement('section'); d.id = 'gx-ax-rule'; d.setAttribute('aria-labelledby', 'gx-ax-rule-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px';
    var h = '<div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ax-rule-h" style="font-size:18px;margin:0 0 4px;color:#1e3a8a">🛡️ 우리 회사 AI 사용 규칙 만들기 (보안 견본)</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">AI를 들이기 전에 직원들과 지킬 규칙 한 장부터 정하세요. 우리 회사에 맞는 줄만 남기고, 복사해서 사내 공지·문서에 붙이면 됩니다.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">' +
      '<label style="font-size:13px;color:#334155">회사 이름<input data-f="co" value="' + esc(S.co) + '" maxlength="30" placeholder="예: ○○상사" style="' + IN + '"></label>' +
      '<label style="font-size:13px;color:#334155">AI 담당자(문의할 사람)<input data-f="who" value="' + esc(S.who) + '" maxlength="30" placeholder="예: 총무팀 김○○" style="' + IN + '"></label></div>';
    R.forEach(function (r, a) {
      h += '<fieldset style="border:1px solid #bfdbfe;border-radius:10px;margin:10px 0 0;padding:8px 12px;background:#fff"><legend style="font-weight:700;color:#1d4ed8;font-size:14px;padding:0 4px">' + r[0] + '</legend>';
      r[1].forEach(function (t, b) { var id = a + '-' + b; h += '<label style="display:flex;gap:8px;align-items:flex-start;font-size:14px;padding:4px 0;cursor:pointer"><input type="checkbox" data-r="' + id + '"' + (S.off[id] ? '' : ' checked') + ' style="width:20px;height:20px;margin-top:2px;flex:none">' + t + '</label>'; });
      h += '</fieldset>';
    });
    h += '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px"><button type="button" id="gx-ax-rule-c" style="min-height:44px;padding:0 18px;border:0;border-radius:10px;background:#1d4ed8;color:#fff;font:inherit;font-weight:700;cursor:pointer">규칙 한 장 복사</button>' +
      '<span id="gx-ax-rule-s" role="status" aria-live="polite" style="font-size:14px;color:#1e3a8a;font-weight:700"></span></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">출발용 견본이며 법률 자문이 아닙니다. 개인정보·업종 규정은 개인정보보호위원회 안내나 전문가와 확인하세요. 고른 내용은 이 기기에만 저장됩니다.</p></div>';
    d.innerHTML = h;
    function doc() { var n = 0, L = [(S.co ? S.co + ' ' : '우리 회사 ') + 'AI 사용 규칙', '']; R.forEach(function (r, a) { var k = r[1].filter(function (t, b) { return !S.off[a + '-' + b]; }); if (!k.length) return; L.push('■ ' + r[0]); k.forEach(function (t) { n++; L.push(n + '. ' + t); }); L.push(''); }); if (S.who) L.push('문의: ' + S.who); L.push('시행일: [날짜]'); return { t: L.join('\n'), n: n }; }
    function stat() { d.querySelector('#gx-ax-rule-s').textContent = '고른 규칙 ' + doc().n + '줄'; }
    d.addEventListener('change', function (e) { var id = e.target && e.target.getAttribute('data-r'); if (id === null || id === undefined) return; if (e.target.checked) delete S.off[id]; else S.off[id] = 1; save(); stat(); });
    d.addEventListener('input', function (e) { var f = e.target && e.target.getAttribute('data-f'); if (!f) return; S[f] = e.target.value; save(); });
    d.querySelector('#gx-ax-rule-c').addEventListener('click', function () { var r = doc(), st = d.querySelector('#gx-ax-rule-s'); function ok() { st.textContent = '규칙 ' + r.n + '줄을 복사했어요.'; } function fb() { var ta = document.createElement('textarea'); ta.value = r.t; ta.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (x) {} document.body.removeChild(ta); } try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(r.t).then(ok, fb); else fb(); } catch (x) { fb(); } });
    stat();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
