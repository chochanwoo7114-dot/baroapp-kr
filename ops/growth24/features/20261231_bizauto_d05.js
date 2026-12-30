    // 비즈오토 독자 시스템 5 '거래처 메일 견본' (2026-12-31)
    // 상황을 고르고 빈칸(거래처·담당자·우리 회사·날짜 등)을 채우면 바로 보낼 수 있는 메일 초안이 만들어집니다.
    // 금액·날짜를 지어 넣지 않습니다(빈칸은 [ ] 로 남김). 입력값은 이 기기(localStorage)에만 저장하고 어디에도 보내지 않습니다.
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ba-mail')) return;
    var g = document.getElementById('gip-growth'), ref = g || document.getElementById('grn-help') || document.querySelector('footer'); if (!ref || !ref.parentNode) return;
    // [상황, 제목, 본문 줄들] — {거래처}{담당자}{회사}{이름}{날짜}{내용} 이 빈칸
    var T = [
      ['새해 인사', '새해 인사드립니다 — {회사}', ['지난 한 해 {거래처}와 함께 일할 수 있어 감사했습니다.', '새해에도 약속한 일정과 품질을 지키며 더 편하게 일하실 수 있도록 챙기겠습니다.', '새해 복 많이 받으시고, 건강하고 평안한 한 해 되시길 바랍니다.']],
      ['견적 요청 회신', '요청하신 견적 보내 드립니다 — {회사}', ['문의 주신 {내용} 견적서를 첨부해 보내 드립니다.', '견적 유효 기간과 납품 가능 일정은 견적서에 함께 적어 두었습니다.', '수량이나 조건이 바뀌면 말씀해 주세요. 다시 계산해 보내 드리겠습니다.']],
      ['입금 확인 감사', '입금 확인 안내 — {회사}', ['{날짜}에 보내 주신 {내용} 대금 입금을 확인했습니다.', '세금계산서(또는 영수증)는 확인 후 따로 보내 드리겠습니다.', '늘 정확하게 챙겨 주셔서 감사합니다.']],
      ['납기 지연 안내', '{내용} 납기 변경 안내 드립니다 — {회사}', ['약속드린 {내용} 납기를 지키지 못하게 되어 먼저 사과드립니다.', '사유: [지연 사유를 사실대로 한 줄로]', '새 납품 예정일은 {날짜}입니다. 일정이 다시 바뀌면 바로 알려 드리겠습니다.', '불편을 드려 죄송합니다. 필요하신 조치가 있으면 말씀해 주세요.']],
      ['세금계산서 발행 안내', '세금계산서 발행 안내 — {회사}', ['{내용} 건의 세금계산서를 {날짜} 자로 발행했습니다.', '사업자 정보나 금액이 다르면 회신 주세요. 확인 후 바로 고쳐 드리겠습니다.']],
      ['대금 결제 요청(정중)', '{내용} 대금 결제 확인 부탁드립니다 — {회사}', ['{내용} 건 대금이 아직 확인되지 않아 연락드립니다.', '혹시 이미 보내셨다면 이 메일은 넘겨 주셔도 됩니다.', '결제 예정일을 알려 주시면 그에 맞춰 확인하겠습니다. 바쁘신 중에 번거롭게 해 드려 죄송합니다.']],
      ['회의 일정 잡기', '{내용} 회의 일정 여쭙니다 — {회사}', ['{내용} 건으로 짧게 이야기 나누고 싶습니다.', '{날짜} 중 편하신 시간을 알려 주시면 맞추겠습니다. 화상·전화·방문 모두 괜찮습니다.']]
    ];
    var F = [['거래처', '예: ○○상사'], ['담당자', '예: 김○○ 과장님'], ['회사', '우리 회사 이름'], ['이름', '보내는 사람 이름'], ['날짜', '예: 1월 9일'], ['내용', '예: 1월 납품분']];
    var SK = 'gx-ba-mail-v1', S = { t: 0, v: {} };
    try { var o = JSON.parse(localStorage.getItem(SK) || 'null'); if (o && o.v) S = o; } catch (x) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function fill(s) { return s.replace(/\{(거래처|담당자|회사|이름|날짜|내용)\}/g, function (m, k) { var v = (S.v[k] || '').trim(); return v || '[' + k + ']'; }); }
    function mail() { var t = T[S.t] || T[0]; return '제목: ' + fill(t[1]) + '\n\n' + fill('{거래처} {담당자}께,') + '\n\n안녕하세요, ' + fill('{회사} {이름}') + '입니다.\n\n' + t[2].map(fill).join('\n') + '\n\n감사합니다.\n' + fill('{회사} {이름} 드림'); }
    var d = document.createElement('section'); d.id = 'gx-ba-mail'; d.setAttribute('aria-labelledby', 'gx-ba-mail-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px';
    var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ba-mail-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">✉️ 거래처 메일 견본 — 상황 고르고 빈칸만 채우기</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">매번 처음부터 쓰던 거래처 메일을 견본으로 바꿔 두세요. 빈칸을 채우면 아래 초안이 바로 바뀌고, 복사해서 메일에 붙여 넣으면 됩니다.</p>' +
      '<label style="display:block;font-size:14px;font-weight:700;margin-bottom:4px" for="gx-ba-mail-t">상황</label><select id="gx-ba-mail-t" style="' + IN + ';max-width:360px">' +
      T.map(function (t, i) { return '<option value="' + i + '"' + (i === S.t ? ' selected' : '') + '>' + t[0] + '</option>'; }).join('') + '</select>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px">' +
      F.map(function (f) { return '<label style="font-size:13px;color:#334155">' + f[0] + '<input data-k="' + f[0] + '" value="' + esc(S.v[f[0]] || '') + '" placeholder="' + f[1] + '" maxlength="40" style="' + IN + '"></label>'; }).join('') + '</div>' +
      '<label for="gx-ba-mail-o" style="display:block;font-size:14px;font-weight:700;margin:12px 0 4px">메일 초안</label>' +
      '<textarea id="gx-ba-mail-o" readonly rows="11" style="' + IN + ';white-space:pre-wrap;background:#fff;resize:vertical"></textarea>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px"><button type="button" id="gx-ba-mail-c" style="min-height:44px;padding:0 18px;border:0;border-radius:10px;background:#c2410c;color:#fff;font:inherit;font-weight:700;cursor:pointer">초안 복사</button>' +
      '<span id="gx-ba-mail-s" role="status" aria-live="polite" style="font-size:14px;color:#9a3412"></span></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:10px 0 0">[ ] 로 남은 칸은 보내기 전에 꼭 채우세요. 금액·날짜·약속은 실제 계약과 맞는지 직접 확인하세요. 입력한 내용은 이 기기에만 저장됩니다.</p></div>';
    d.innerHTML = h;
    var out = d.querySelector('#gx-ba-mail-o');
    function draw() { out.value = mail(); var n = (out.value.match(/\[(거래처|담당자|회사|이름|날짜|내용)\]/g) || []).length; d.querySelector('#gx-ba-mail-s').textContent = n ? '채울 빈칸 ' + n + '곳 남음' : '빈칸을 모두 채웠어요.'; }
    d.querySelector('#gx-ba-mail-t').addEventListener('change', function (e) { S.t = +e.target.value || 0; save(); draw(); });
    d.addEventListener('input', function (e) { var k = e.target && e.target.getAttribute('data-k'); if (!k) return; S.v[k] = e.target.value; save(); draw(); });
    d.querySelector('#gx-ba-mail-c').addEventListener('click', function () { var st = d.querySelector('#gx-ba-mail-s'); function ok() { st.textContent = '복사했어요. 메일 쓰기 창에 붙여 넣으세요.'; } try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.value).then(ok, function () { out.select(); try { document.execCommand('copy'); ok(); } catch (x) {} }); else { out.select(); document.execCommand('copy'); ok(); } } catch (x) { out.select(); } });
    draw();
    if (g) g.parentNode.insertBefore(d, g.nextSibling); else ref.parentNode.insertBefore(d, ref);
