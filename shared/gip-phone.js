/* GIP 폰 키트 v1 (2026-12-17) — 39개 홈 스마트폰 기반 기능
   공통 5: 홈 화면 추가 · 카톡/문자 공유 · 카메라·음성 공용 부품 · 일정 알림(캘린더) · 한 손 하단 메뉴(휴대폰 화면만)
   홈별 대표 도구: 아래 SITE 표. 사진·음성은 휴대폰 브라우저 안에서만 처리하고 서버로 보내지 않습니다.
   알림: 서버 푸시 대신 휴대폰 캘린더 반복 알림(.ics) — 받는 사람이 직접 추가·삭제. */
(function () {
  if (window.__gipPhone) return; window.__gipPhone = '1';
  var D = document, W = window, L = location;
  var here = (window.__GPH_HERE || (L.hostname.replace(/^www\./, '') + L.pathname.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '')).toLowerCase());
  if (/lifesignal/.test(here)) return; // 삶의 신호는 전담 에이전트 관할
  var TEL = '02-783-3114';
  // 홈 키 → [홈 이름, 대표 도구, 도구 제목, 한 줄 설명, (알림 제목), (알림 주기 D/W/M)]
  var SITE = {
    'globalinvestpartner.com': ['GIP 지주', 'key', '내 폰 GIP 키', '홈 화면에 아이콘 하나로 39개 홈과 최근 본 홈을 모읍니다.'],
    'intelcore.kr': ['인텔코어', 'read', '아침 3분 귀로 듣기', '이 페이지 글을 휴대폰이 읽어 줍니다. 출근길에 이어폰으로 들으세요.', '인텔코어 아침 브리핑 듣기', 'D'],
    'intelcore.kr/qlens': ['큐렌즈', 'remind', '지표 공부 알림', '정한 요일에 지표 공부할 때가 됐다고 휴대폰 캘린더가 알려 줍니다(매매 신호 아님).', '큐렌즈 지표 공부 시간', 'W'],
    'chochanwoo7114-dot.github.io/gip-reserve': ['통합 구독', 'read', '한 손 듣기 모드', '칼럼·책 미리 보기를 휴대폰이 읽어 줍니다.', '조찬우 칼럼 읽는 시간', 'D'],
    'newsengineai.com': ['뉴스엔진', 'press', '현장 보도자료 촬영기', '행사 사진을 찍고 몇 칸만 채우면 보도자료 초안 틀이 만들어집니다.'],
    'baroapp.kr': ['바로앱', 'share', '카톡으로 앱 보내기', '지금 보는 앱을 친구에게 바로 보냅니다. 받은 사람도 설치 없이 실행합니다.'],
    'fingame.kr': ['핀게임', 'remind', '매일 한 판 알림', '정한 시간에 오늘의 판을 휴대폰 캘린더가 알려 줍니다.', '핀게임 오늘의 한 판', 'D'],
    'kidsmoneyai.com': ['용돈학교', 'ledger', '용돈 사진 저금통', '받은 용돈·영수증을 찍고 금액을 적으면 아이 용돈 기록장에 쌓입니다(이 휴대폰에만 저장).'],
    'bojo24.co.kr': ['보조24', 'region', '내 동네 지원금', '사는 시·도를 고르면 지역 지원금 찾는 곳을 바로 열고, 매달 확인 알림을 넣어 드립니다.', '보조24 우리 동네 지원금 확인', 'M'],
    'policyfund.co.kr': ['정책자금', 'ocrbiz', '사업자등록증 찍어 진단', '사업자등록증을 찍으면 업종·소재지를 읽어 맞는 정책자금 길을 추립니다.'],
    'intelcore.kr/solo': ['나홀로사장', 'ledger', '말로 쓰는 장부', '"오늘 매출 32만 원"처럼 말하면 장부에 기록됩니다(이 휴대폰에만 저장).'],
    'bizauto.co.kr': ['일손덜기·AI 웹스튜디오', 'quote', '현장 견적 즉석 작성', '현장 사진과 항목을 넣으면 견적서를 만들어 PDF 저장·카톡 공유합니다. 홈페이지 시안 미리 보기도 함께.'],
    'gipax.kr': ['일터새단장', 'work', '업무 사진 진단', '매장·사무실 사진을 보며 AI로 바꿀 업무를 체크하면 우선순위를 보여 줍니다.'],
    'gipax.kr/agentbuild': ['밤낮상담원', 'handoff', '사장님 폰으로 넘겨받기', 'AI가 못 푸는 손님만 사장님 휴대폰으로 넘기는 방식입니다. 연결 방법을 상담으로 설정해 드립니다.'],
    'gipax.kr/content': ['콘텐츠방앗간', 'vcheck', '세로 영상 점검', '휴대폰으로 찍은 영상의 세로 비율·길이를 바로 확인하고 쇼츠·릴스 기준을 알려 줍니다.'],
    'gipax.kr/creator': ['경력 책방', 'memoir', '말로 쓰는 자서전', '질문에 말로 답하면 글로 정리돼 원고가 쌓입니다(이 휴대폰에만 저장).'],
    'gipax.kr/meditour': ['K-메디투어', 'medcard', '진료실 통역 카드', '환자에게 보여 주는 다국어 안내 카드입니다. 화면을 함께 보며 손가락으로 고릅니다.'],
    'gipax.kr/kbeauty': ['뷰티수출관', 'ocrinci', '성분표 찍어 규정 점검', '화장품 뒷면 영문 성분·문구를 찍으면 미국 표기에서 짚어 볼 부분을 표시합니다.'],
    'gipax.kr/dub': ['다국어 영상', 'vcheck', '내 영상 바로 확인', '갤러리에서 영상을 고르면 길이·비율을 확인하고 1분 샘플 신청으로 이어집니다.'],
    'matgimai.com': ['맡김', 'todo', '음성 지시 할 일', '"내일 거래처에 견적 다시 보내"처럼 말하면 할 일로 등록됩니다(이 휴대폰에만 저장).'],
    'gipguard.kr': ['GIP 보안관', 'smish', '폰 보안 1분 점검', '의심 문자를 붙여 넣으면 스미싱 위험 신호를 짚고 신고처로 연결합니다.'],
    'gipax.kr/kwave': ['한류지금', 'kmap', 'K-장소 찾기', '지금 있는 곳 근처의 K-컬처 장소를 지도에서 찾습니다(위치 허용 시).']
  };
  var key = '', k; for (k in SITE) if ((here === k || here.indexOf(k + '/') === 0) && k.length > key.length) key = k;
  var S = key ? SITE[key] : null;
  var mob = function () { return W.matchMedia('(max-width:760px)').matches; };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var store = { get: function (n, d) { try { return JSON.parse(localStorage.getItem('gph_' + n)) || d; } catch (e) { return d; } }, set: function (n, v) { try { localStorage.setItem('gph_' + n, JSON.stringify(v)); } catch (e) {} } };

  // ── 스타일
  var css = '#gph-bar{display:none}@media(max-width:760px){#gph-bar{position:fixed;left:0;right:0;bottom:0;z-index:2147482990;display:grid;grid-template-columns:repeat(4,1fr);background:#fff;border-top:1px solid #e2e8f0;box-shadow:0 -4px 16px rgba(15,23,42,.12);padding:4px 4px calc(4px + env(safe-area-inset-bottom))}#gph-bar button,#gph-bar a{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:48px;font:800 11.5px/1.2 "Noto Sans KR",system-ui,sans-serif;color:#1E1B4B;text-align:center;border-radius:10px}#gph-bar i{font-style:normal;font-size:20px;line-height:1}#gph-bar .on{background:#EEF2FF}html.gph-on body{padding-bottom:64px!important}}' +
    '#gph-m{position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.55);display:flex;align-items:flex-end;justify-content:center}#gph-m .bx{background:#fff;color:#0f172a;width:min(560px,100%);max-height:88vh;overflow:auto;border-radius:20px 20px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));font:15px/1.6 "Noto Sans KR",system-ui,sans-serif;box-sizing:border-box}@media(min-width:761px){#gph-m{align-items:center}#gph-m .bx{border-radius:20px}}#gph-m h3{margin:0 0 4px;font-size:19px}#gph-m .sb{margin:0 0 12px;color:#475569;font-size:13.5px}#gph-m .x{float:right;all:unset;cursor:pointer;font-size:22px;padding:0 6px;float:right}#gph-m label{display:block;font-weight:700;font-size:14px;margin:10px 0 4px}#gph-m input,#gph-m select,#gph-m textarea{width:100%;box-sizing:border-box;min-height:44px;border:1px solid #cbd5e1;border-radius:10px;padding:8px 10px;font:15px "Noto Sans KR",system-ui,sans-serif}#gph-m textarea{min-height:90px}#gph-m .bt{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:0 14px;margin:8px 6px 0 0;border:0;border-radius:10px;background:#1E1B4B;color:#fff;font:800 14px "Noto Sans KR",system-ui,sans-serif;cursor:pointer;text-decoration:none}#gph-m .bt.y{background:#FCD34D;color:#1d1600}#gph-m .bt.g{background:#e2e8f0;color:#0f172a}#gph-m .out{margin-top:12px;padding:12px;border-radius:12px;background:#f1f5f9;white-space:pre-wrap;font-size:14px}#gph-m .pv{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}#gph-m .pv img{width:88px;height:88px;object-fit:cover;border-radius:10px}#gph-m ul.ls{margin:8px 0 0;padding:0;list-style:none}#gph-m ul.ls li{display:flex;justify-content:space-between;gap:8px;padding:8px 0;border-top:1px dashed #cbd5e1;font-size:14px}#gph-m .nt{font-size:12.5px;color:#64748b;margin-top:10px}#gph-m .card{font-size:26px;font-weight:900;text-align:center;padding:26px 10px;border-radius:16px;background:#0F766E;color:#fff;margin-top:10px;line-height:1.4}#gph-m .ck label{display:flex;gap:8px;font-weight:600}#gph-m .ck input{width:20px;min-height:20px;flex:none}' +
    '#gph-sec{background:#0F172A;color:#e2e8f0;padding:24px 16px;font:15px/1.6 "Noto Sans KR",system-ui,sans-serif}#gph-sec .w{max-width:1100px;margin:0 auto}#gph-sec h2{margin:0 0 4px;font-size:20px;color:#fff}#gph-sec p{margin:0 0 12px;color:#94a3b8;font-size:14px}#gph-sec .g{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:10px}#gph-sec button{all:unset;cursor:pointer;box-sizing:border-box;background:#1E293B;border:1px solid #334155;border-radius:14px;padding:14px;min-height:76px;font-weight:800;color:#fff;font-size:15px}#gph-sec button small{display:block;font-weight:500;color:#94a3b8;font-size:12.5px;margin-top:3px}#gph-sec button.m{background:linear-gradient(135deg,#4F46E5,#7C3AED);border:0}@media(max-width:760px){#gph-sec .g{grid-template-columns:1fr 1fr}#gph-sec button.m{grid-column:1/-1}}';
  var st = D.createElement('style'); st.id = 'gph-css'; st.textContent = css; D.head.appendChild(st);

  // ── 모달
  function modal(title, sub, html, after) {
    close(); var m = D.createElement('div'); m.id = 'gph-m'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', title);
    m.innerHTML = '<div class="bx"><button class="x" aria-label="닫기">×</button><h3>' + esc(title) + '</h3><p class="sb">' + esc(sub) + '</p>' + html + '</div>';
    m.addEventListener('click', function (e) { if (e.target === m || e.target.classList.contains('x')) close(); });
    D.body.appendChild(m); var b = m.querySelector('.bx'); if (after) after(b); var f = b.querySelector('input,textarea,select,button.bt'); if (f && !mob()) f.focus(); return b;
  }
  function close() { var m = D.getElementById('gph-m'); if (m) m.remove(); }
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  // ── 공용 부품
  function share(title, text, url) {
    url = url || L.href.split('#')[0]; title = title || D.title;
    if (navigator.share) { navigator.share({ title: title, text: text || '', url: url }).catch(function () {}); return; }
    var t = (text ? text + '\n' : '') + url; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('링크를 복사했습니다. 카톡 대화창에 붙여 넣으세요.'); }, function () { modal('링크 보내기', '아래 링크를 길게 눌러 복사한 뒤 카톡·문자에 붙여 넣으세요.', '<input readonly value="' + esc(url) + '" onclick="this.select()"><a class="bt y" href="sms:?body=' + encodeURIComponent(url) + '">문자로 보내기</a>'); });
  }
  function toast(t) { var e = D.createElement('div'); e.textContent = t; e.setAttribute('role', 'status'); e.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:2147483001;background:#1E1B4B;color:#fff;padding:10px 16px;border-radius:999px;font:700 14px "Noto Sans KR",system-ui,sans-serif;max-width:90vw;text-align:center'; D.body.appendChild(e); setTimeout(function () { e.remove(); }, 2600); }
  var BIP = null; W.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); BIP = e; });
  function a2hs() {
    if (BIP) { BIP.prompt(); BIP.userChoice.then(function () { BIP = null; }); return; }
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    modal('홈 화면에 추가', '앱처럼 아이콘을 눌러 바로 엽니다. 설치비·용량 부담이 없습니다.', ios ?
      '<ol><li>사파리 아래쪽 <b>공유(□↑)</b> 버튼을 누릅니다.</li><li><b>홈 화면에 추가</b>를 누릅니다.</li><li>오른쪽 위 <b>추가</b>를 누르면 끝.</li></ol>' :
      '<ol><li>크롬·삼성 인터넷 오른쪽 위(또는 아래) <b>⋮ / ≡ 메뉴</b>를 누릅니다.</li><li><b>홈 화면에 추가</b> 또는 <b>앱 설치</b>를 누릅니다.</li><li><b>추가</b>를 누르면 끝.</li></ol>');
  }
  function ics(title, freq, url) {
    var d = new Date(); d.setDate(d.getDate() + 1); var p = function (n) { return (n < 10 ? '0' : '') + n; };
    var ds = d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()), rule = { D: 'DAILY', W: 'WEEKLY', M: 'MONTHLY' }[freq || 'D'];
    var body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GIP//phone kit//KO', 'BEGIN:VEVENT', 'UID:gip-' + Date.now() + '@baroapp.kr', 'DTSTAMP:' + ds + 'T000000Z', 'DTSTART;TZID=Asia/Seoul:' + ds + 'T080000', 'DURATION:PT10M', 'RRULE:FREQ=' + rule, 'SUMMARY:' + title, 'DESCRIPTION:' + (url || L.href.split('#')[0]), 'URL:' + (url || L.href.split('#')[0]), 'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:' + title, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = D.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' })); a.download = 'GIP_알림.ics'; D.body.appendChild(a); a.click(); a.remove();
    toast('캘린더 파일을 받았습니다. 열어서 「추가」를 누르면 알림이 등록됩니다.');
  }
  function remindUI(title, freq) {
    modal('휴대폰 캘린더 알림', '서버 알림 대신 내 휴대폰 캘린더에 반복 알림을 넣습니다. 지우고 싶으면 캘린더에서 삭제하면 끝.', '<label>알림 이름</label><input id="gph-rt" value="' + esc(title) + '"><label>주기</label><select id="gph-rf"><option value="D">매일 오전 8시</option><option value="W">매주 이 요일 오전 8시</option><option value="M">매달 이 날짜 오전 8시</option></select><button class="bt y" id="gph-rg">캘린더에 넣기</button>', function (b) { b.querySelector('#gph-rf').value = freq || 'D'; b.querySelector('#gph-rg').onclick = function () { ics(b.querySelector('#gph-rt').value, b.querySelector('#gph-rf').value); }; });
  }
  var SR = W.SpeechRecognition || W.webkitSpeechRecognition;
  function mic(btn, target, onText) {
    if (!SR) { btn.disabled = true; btn.textContent = '이 브라우저는 음성 입력 미지원 — 글자로 입력'; return; }
    btn.onclick = function () { var r = new SR(); r.lang = 'ko-KR'; r.interimResults = false; btn.textContent = '듣는 중… 말씀하세요'; r.onresult = function (e) { var t = e.results[0][0].transcript; if (target) target.value = (target.value ? target.value + ' ' : '') + t; if (onText) onText(t); }; r.onend = function () { btn.textContent = '🎤 말로 입력'; }; r.onerror = function () { btn.textContent = '🎤 다시 시도'; }; r.start(); };
  }
  function photos(inp, pv, cb) { inp.addEventListener('change', function () { pv.innerHTML = ''; var urls = []; [].slice.call(inp.files || []).slice(0, 6).forEach(function (f) { var u = URL.createObjectURL(f); urls.push(u); var i = D.createElement('img'); i.src = u; i.alt = '찍은 사진'; pv.appendChild(i); }); if (cb) cb(urls, inp.files); }); }
  var CAM = function (id, multi) { return '<label>📷 사진 찍기 / 고르기</label><input type="file" id="' + id + '" accept="image/*" capture="environment"' + (multi ? ' multiple' : '') + '><div class="pv" id="' + id + '-pv"></div>'; };
  function ocr(file, lang, out, done) {
    out.textContent = '글자 읽기 준비 중… (처음 한 번은 글자 사전을 내려받아 수십 초 걸릴 수 있습니다)';
    var run = function () { W.Tesseract.recognize(file, lang, { logger: function (m) { if (m.status === 'recognizing text') out.textContent = '글자 읽는 중… ' + Math.round(m.progress * 100) + '%'; } }).then(function (r) { done(r.data.text || ''); }, function () { out.textContent = '글자를 읽지 못했습니다. 밝은 곳에서 정면으로 다시 찍어 주세요.'; }); };
    if (W.Tesseract) return run(); var s = D.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js'; s.onload = run; s.onerror = function () { out.textContent = '글자 읽기 도구를 불러오지 못했습니다. 아래 칸에 직접 적어 주세요.'; }; D.head.appendChild(s);
  }
  function mainText() { var m = D.querySelector('main') || D.body; var t = [].slice.call(m.querySelectorAll('h1,h2,h3,p,li')).filter(function (e) { return e.offsetParent && !e.closest('#gph-sec,#gip-sec,#gip-hye,nav,footer,.gbw,.gbr,#gip-hub'); }).map(function (e) { return e.innerText.trim(); }).filter(function (x) { return x.length > 8; }); return t.join('\n').slice(0, 6000); }
  function dl(name, text, type) { var a = D.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain;charset=utf-8' })); a.download = name; D.body.appendChild(a); a.click(); a.remove(); }

  // ── 홈별 대표 도구
  var T = {
    key: function () { var rec = store.get('recent', []); modal('내 폰 GIP 키', '아이콘 하나로 39개 홈을 엽니다. 최근 본 홈은 이 휴대폰에만 기록됩니다.', '<button class="bt y" id="k1">홈 화면에 추가</button><a class="bt g" href="https://globalinvestpartner.com/">39개 홈 관문</a><ul class="ls">' + (rec.length ? rec.map(function (r) { return '<li><a href="' + esc(r[1]) + '">' + esc(r[0]) + '</a><small>' + esc(r[2]) + '</small></li>'; }).join('') : '<li>아직 기록이 없습니다. 다른 GIP 홈을 둘러보면 여기에 쌓입니다.</li>') + '</ul>', function (b) { b.querySelector('#k1').onclick = a2hs; }); },
    read: function () {
      if (!W.speechSynthesis) { toast('이 브라우저는 읽어 주기를 지원하지 않습니다.'); return; }
      modal('귀로 듣기', '휴대폰에 들어 있는 음성으로 이 페이지 글을 읽어 줍니다(데이터 거의 안 씀).', '<button class="bt y" id="r1">▶ 읽기 시작</button><button class="bt g" id="r2">■ 멈춤</button><label>빠르기</label><select id="r3"><option value="0.9">천천히</option><option value="1" selected>보통</option><option value="1.2">빠르게</option></select><button class="bt g" id="r4">⏰ 매일 듣기 알림</button>', function (b) {
        b.querySelector('#r1').onclick = function () { speechSynthesis.cancel(); mainText().split(/\n/).forEach(function (line) { var u = new SpeechSynthesisUtterance(line); u.lang = 'ko-KR'; u.rate = +b.querySelector('#r3').value; speechSynthesis.speak(u); }); };
        b.querySelector('#r2').onclick = function () { speechSynthesis.cancel(); };
        b.querySelector('#r4').onclick = function () { remindUI(S[4] || '듣기 시간', S[5] || 'D'); };
      });
    },
    remind: function () { remindUI(S[4], S[5]); },
    share: function () { share(D.title, S[0] + ' — 설치 없이 바로 써 보세요'); },
    press: function () {
      modal('현장 보도자료 촬영기', '사진은 이 휴대폰 안에서만 보입니다. 초안은 사실 확인 뒤 보내세요.', CAM('p0', true) + '<label>행사·발표 이름</label><input id="p1" placeholder="예: ○○ 신제품 출시 설명회"><label>누가 · 언제 · 어디서</label><input id="p2" placeholder="예: ○○주식회사, 12월 17일, 서울 강남"><label>핵심 내용(한두 문장)</label><textarea id="p3"></textarea><label>담당자 연락처</label><input id="p4"><button class="bt y" id="p5">초안 만들기</button><div class="out" id="p6" hidden></div>', function (b) {
        photos(b.querySelector('#p0'), b.querySelector('#p0-pv'));
        b.querySelector('#p5').onclick = function () { var v = function (i) { return b.querySelector(i).value.trim() || '[입력 필요]'; }, n = (b.querySelector('#p0').files || []).length;
          var t = '[보도자료] ' + v('#p1') + '\n\n' + v('#p2') + ' — ' + v('#p3') + '\n\n(둘째 단락: 배경·의미를 사실 중심으로 적습니다.)\n(셋째 단락: 대표·담당자 발언을 따옴표로 넣습니다.)\n\n※ 사진 ' + n + '장 첨부(사진 설명: 누가·무엇을·어디서)\n문의: ' + v('#p4') + '\n\n— 뉴스엔진 보도자료 틀 · 숫자·주장은 출처와 기준일을 확인한 뒤 송출';
          var o = b.querySelector('#p6'); o.hidden = false; o.textContent = t; var c = D.createElement('button'); c.className = 'bt'; c.textContent = '복사·공유'; c.onclick = function () { share('보도자료 초안', t, ' '); }; o.after(c); var s = D.createElement('a'); s.className = 'bt g'; s.href = '#consult'; s.textContent = '뉴스엔진에 송출 맡기기'; s.onclick = close; c.after(s); };
      });
    },
    ledger: function () {
      var kids = /kidsmoney/.test(key), nm = kids ? 'kid' : 'biz', rows = store.get('led_' + nm, []);
      var draw = function (b) { var sum = 0; b.querySelector('#l9').innerHTML = rows.slice().reverse().map(function (r, i) { sum += r[2]; return '<li><span>' + esc(r[0]) + ' · ' + esc(r[1]) + '</span><b>' + (r[2] >= 0 ? '+' : '') + r[2].toLocaleString() + '원</b></li>'; }).join('') || '<li>아직 기록이 없습니다.</li>'; b.querySelector('#l8').textContent = '합계 ' + sum.toLocaleString() + '원 · ' + rows.length + '건'; };
      modal(S[2], S[3], (kids ? CAM('l0') : '') + '<button class="bt y" id="l1">🎤 말로 입력</button><label>내용</label><input id="l2" placeholder="' + (kids ? '예: 할머니 용돈' : '예: 오늘 매출') + '"><label>금액(원) — 쓴 돈은 앞에 -</label><input id="l3" inputmode="numeric" placeholder="예: 320000"><button class="bt" id="l4">기록하기</button><button class="bt g" id="l5">엑셀용 파일 저장</button><p class="out" id="l8"></p><ul class="ls" id="l9"></ul><p class="nt">기록은 이 휴대폰 브라우저에만 저장되며 GIP 서버로 보내지 않습니다. 브라우저 기록을 지우면 함께 지워지니 가끔 파일로 저장하세요.</p>', function (b) {
        if (kids) photos(b.querySelector('#l0'), b.querySelector('#l0-pv'));
        mic(b.querySelector('#l1'), null, function (t) { var m = t.replace(/,/g, '').match(/(-?\d+(?:\.\d+)?)\s*(만|천)?\s*원?/); var amt = 0; if (m) { amt = parseFloat(m[1]) * (m[2] === '만' ? 10000 : m[2] === '천' ? 1000 : 1); if (/지출|썼|샀|냈|비용/.test(t)) amt = -Math.abs(amt); } b.querySelector('#l2').value = t.replace(m ? m[0] : '', '').trim() || t; if (amt) b.querySelector('#l3').value = Math.round(amt); });
        b.querySelector('#l4').onclick = function () { var a = parseInt(String(b.querySelector('#l3').value).replace(/[^\d-]/g, ''), 10); if (!a) { toast('금액을 숫자로 적어 주세요'); return; } var d = new Date(); rows.push([(d.getMonth() + 1) + '/' + d.getDate(), b.querySelector('#l2').value.trim() || '기록', a]); store.set('led_' + nm, rows); b.querySelector('#l2').value = ''; b.querySelector('#l3').value = ''; draw(b); };
        b.querySelector('#l5').onclick = function () { dl((kids ? '용돈기록' : '장부') + '.csv', '\ufeff날짜,내용,금액\n' + rows.map(function (r) { return r[0] + ',"' + r[1].replace(/"/g, '""') + '",' + r[2]; }).join('\n'), 'text/csv;charset=utf-8'); };
        draw(b);
      });
    },
    region: function () {
      var R = ['서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'], cur = store.get('region', '');
      modal('내 동네 지원금', '사는 곳을 고르면 이 휴대폰에 기억해 두고, 지역 지원금 찾는 공식 창구로 바로 연결합니다.', '<label>시·도</label><select id="g1"><option value="">선택</option>' + R.map(function (r) { return '<option' + (r === cur ? ' selected' : '') + '>' + r + '</option>'; }).join('') + '</select><button class="bt y" id="g2">보조24에서 3분 조회</button><a class="bt g" href="https://www.bokjiro.go.kr/" target="_blank" rel="noopener">복지로(정부 공식)</a><a class="bt g" href="https://www.gov.kr/" target="_blank" rel="noopener">정부24(정부 공식)</a><button class="bt" id="g3">⏰ 매달 확인 알림</button><p class="nt">신청 자격·금액은 각 기관 공고가 기준입니다.</p>', function (b) {
        b.querySelector('#g1').onchange = function () { store.set('region', this.value); };
        b.querySelector('#g2').onclick = function () { close(); var t = D.querySelector('#diagnosis,#check,#quiz,[id*="diag"],[id*="check"]'); if (t) t.scrollIntoView({ behavior: 'smooth' }); else L.href = 'https://bojo24.co.kr/'; };
        b.querySelector('#g3').onclick = function () { ics('보조24 ' + (b.querySelector('#g1').value || '우리 동네') + ' 지원금 확인', 'M', 'https://bojo24.co.kr/'); };
      });
    },
    ocrbiz: function () {
      modal('사업자등록증 찍어 진단', '사진은 이 휴대폰 안에서만 글자로 읽고, 서버로 보내지 않습니다. 등록번호 등은 화면에 보여 주지 않습니다.', CAM('o0') + '<div class="out" id="o1">사업자등록증을 밝은 곳에서 정면으로 찍어 주세요.</div><label>업종(읽은 결과 고치기)</label><input id="o2"><label>사업장 소재지(시·도)</label><input id="o3"><button class="bt y" id="o4">맞는 정책자금 길 보기</button><div class="out" id="o5" hidden></div>', function (b) {
        b.querySelector('#o0').addEventListener('change', function () { var f = this.files[0]; if (!f) return; var pv = b.querySelector('#o0-pv'); pv.innerHTML = '<img src="' + URL.createObjectURL(f) + '" alt="찍은 사업자등록증">'; ocr(f, 'kor', b.querySelector('#o1'), function (t) { var s = t.replace(/\s+/g, ' '); var up = (s.match(/업\s*태\s*[:：]?\s*([^종]{2,30})/) || [])[1] || '', jm = (s.match(/종\s*목\s*[:：]?\s*(.{2,30}?)(?:발급|사업|$)/) || [])[1] || ''; var ad = (s.match(/(서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충청?북|충청?남|전라?북|전북|전라?남|경상?북|경상?남|제주)/) || [])[1] || ''; b.querySelector('#o2').value = (up + ' ' + jm).trim(); b.querySelector('#o3').value = ad; b.querySelector('#o1').textContent = '읽기 완료 — 아래 칸이 맞는지 확인하고 고쳐 주세요.'; }); });
        b.querySelector('#o4').onclick = function () { var u = b.querySelector('#o2').value, a = b.querySelector('#o3').value || '소재지'; var tips = []; if (/제조|공장|생산/.test(u)) tips.push('제조업: 중소벤처기업진흥공단 정책자금(시설·운전), 스마트공장 지원'); if (/도소매|소매|음식|숙박|서비스|미용|카페/.test(u)) tips.push('소상공인: 소상공인시장진흥공단 정책자금, 지역 신용보증재단 보증'); if (/정보|소프트|IT|통신|출판|연구|개발/.test(u)) tips.push('기술·지식서비스: 기술보증기금 보증, 창업·벤처 지원사업(K-Startup)'); if (!tips.length) tips.push('업종 공통: 중소벤처기업진흥공단·지역 신용보증재단 상담부터'); tips.push(a + ' 지자체 중소기업 육성자금(시·도청 공고)'); var o = b.querySelector('#o5'); o.hidden = false; o.textContent = '추천 확인 순서\n· ' + tips.join('\n· ') + '\n\n자격·한도는 각 기관 공고가 기준이며, 정책자금 홈 상담으로 함께 확인해 드립니다.'; };
      });
    },
    quote: function () {
      modal('현장 견적 즉석 작성', '사진과 항목은 이 휴대폰 안에서만 쓰입니다. 만든 견적서는 PDF로 저장하거나 카톡으로 보냅니다.', CAM('q0', true) + '<label>받는 곳</label><input id="q1" placeholder="예: ○○상회"><label>항목 (한 줄에 하나: 이름, 수량, 단가)</label><textarea id="q2" placeholder="예:\n홈페이지 첫 화면, 1, 300000\n상품 사진 정리, 10, 5000"></textarea><button class="bt y" id="q3">견적서 만들기</button><button class="bt g" id="q4">📱 홈페이지 시안 미리 보기</button>', function (b) {
        var urls = []; photos(b.querySelector('#q0'), b.querySelector('#q0-pv'), function (u) { urls = u; });
        b.querySelector('#q3').onclick = function () { var tot = 0; var rows = b.querySelector('#q2').value.split('\n').map(function (l) { var p = l.split(',').map(function (x) { return x.trim(); }); if (!p[0]) return ''; var q = parseFloat(p[1]) || 1, u = parseFloat((p[2] || '0').replace(/[^\d.]/g, '')) || 0; tot += q * u; return '<tr><td>' + esc(p[0]) + '</td><td>' + q + '</td><td>' + u.toLocaleString() + '</td><td>' + (q * u).toLocaleString() + '</td></tr>'; }).join('');
          var w = W.open('', '_blank'); if (!w) { toast('팝업이 막혔습니다. 허용 후 다시 눌러 주세요.'); return; }
          w.document.write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>견적서</title><style>body{font-family:"Noto Sans KR",sans-serif;padding:24px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #999;padding:6px;font-size:14px}img{width:31%;margin:1%;border-radius:6px}</style><h1>견적서</h1><p>받는 곳: ' + esc(b.querySelector('#q1').value) + ' · 작성일: ' + new Date().toLocaleDateString('ko-KR') + '</p><table><tr><th>항목</th><th>수량</th><th>단가(원)</th><th>금액(원)</th></tr>' + rows + '<tr><th colspan="3">합계(VAT 별도)</th><th>' + tot.toLocaleString() + '</th></tr></table><div>' + urls.map(function (u) { return '<img src="' + u + '">'; }).join('') + '</div><p style="font-size:12px;color:#666">현장 확인용 견적입니다. 최종 금액은 계약서로 확정합니다.</p><p><button onclick="print()">PDF로 저장(인쇄)</button></p>'); w.document.close(); };
        b.querySelector('#q4').onclick = function () { T.mockup(urls); };
      });
    },
    mockup: function (pre) {
      modal('휴대폰 홈페이지 시안 미리 보기', '가게 사진과 이름으로 휴대폰 첫 화면이 어떻게 보일지 바로 봅니다(이 휴대폰 안에서만).', CAM('m0', true) + '<label>가게·회사 이름</label><input id="m1" placeholder="예: 강남 꽃집 봄날"><label>한 줄 소개</label><input id="m2" placeholder="예: 오늘 받은 꽃을 오늘 배달합니다"><button class="bt y" id="m3">시안 보기</button><div id="m4"></div>', function (b) {
        var urls = pre && pre.length ? pre : []; photos(b.querySelector('#m0'), b.querySelector('#m0-pv'), function (u) { urls = u; });
        b.querySelector('#m3').onclick = function () { var bg = urls[0] ? 'url(' + urls[0] + ') center/cover' : 'linear-gradient(135deg,#065F46,#0F766E)'; b.querySelector('#m4').innerHTML = '<div style="margin:12px auto 0;width:240px;border:10px solid #111;border-radius:30px;overflow:hidden;background:#fff;font-family:inherit"><div style="height:190px;background:' + bg + ';display:flex;align-items:flex-end"><div style="background:linear-gradient(transparent,rgba(0,0,0,.7));color:#fff;width:100%;padding:10px"><b style="font-size:18px">' + esc(b.querySelector('#m1').value || '가게 이름') + '</b><br><small>' + esc(b.querySelector('#m2').value || '한 줄 소개') + '</small></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px">' + urls.slice(1, 5).map(function (u) { return '<div style="height:70px;border-radius:8px;background:url(' + u + ') center/cover"></div>'; }).join('') + '</div><div style="margin:8px;padding:10px;border-radius:10px;background:#065F46;color:#fff;text-align:center;font-weight:800">전화·예약하기</div></div><p class="nt">마음에 들면 AI 웹스튜디오 「첫 화면 시안 무료」로 진짜 시안을 받아 보세요.</p>'; };
      });
    },
    work: function () {
      var J = ['전화·문의 응대', '견적·주문서 작성', '예약·일정 관리', '재고·발주 확인', '세금계산서·장부 정리', '고객 후기·SNS 관리', '직원 근무표', '미수금 확인'];
      modal('업무 사진 진단', '매장·사무실 사진을 보며, 하루에 반복되는 일을 체크하세요. AI로 먼저 바꿀 순서를 보여 드립니다.', CAM('w0', true) + '<div class="ck">' + J.map(function (j, i) { return '<label><input type="checkbox" value="' + i + '">' + j + '</label>'; }).join('') + '</div><button class="bt y" id="w1">우선순위 보기</button><div class="out" id="w2" hidden></div>', function (b) {
        photos(b.querySelector('#w0'), b.querySelector('#w0-pv'));
        b.querySelector('#w1').onclick = function () { var c = [].slice.call(b.querySelectorAll('.ck input:checked')).map(function (x) { return J[+x.value]; }); var o = b.querySelector('#w2'); o.hidden = false; o.textContent = c.length ? '먼저 바꿀 일 (반복이 잦은 순)\n' + c.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n') + '\n\n일터새단장 「무료 진단」에서 이 목록으로 맞는 프로그램 1개를 무료로 체험하실 수 있습니다.' : '체크한 일이 없습니다.'; };
      });
    },
    handoff: function () { modal('사장님 폰으로 넘겨받기', S[3], '<ol><li>AI 상담원이 답할 수 있는 질문은 바로 답합니다.</li><li>가격 협의·불만·예약 변경처럼 사람이 필요한 상담만 사장님 휴대폰(문자·카톡 채널)으로 알림이 갑니다.</li><li>사장님은 알림을 눌러 대화를 이어받습니다.</li></ol><a class="bt y" href="tel:' + TEL + '">📞 설정 상담 ' + TEL + '</a><button class="bt g" id="h1">상담 신청서로</button>', function (b) { b.querySelector('#h1').onclick = function () { close(); var t = D.querySelector('#consult,#contact,form'); if (t) t.scrollIntoView({ behavior: 'smooth' }); }; }); },
    vcheck: function () {
      var dub = /dub/.test(key);
      modal(S[2], '영상은 이 휴대폰 안에서만 확인하고 업로드하지 않습니다.', '<label>🎬 영상 고르기 / 찍기</label><input type="file" id="v0" accept="video/*" capture="environment"><div class="out" id="v1">영상을 고르면 길이와 비율을 확인합니다.</div><video id="v2" playsinline muted style="width:100%;max-height:260px;margin-top:8px;display:none"></video>' + (dub ? '<a class="bt y" href="mailto:news@dailypress.co.kr?subject=%5B%EB%8B%A4%EA%B5%AD%EC%96%B4%20%EC%98%81%EC%83%81%5D%201%EB%B6%84%20%EB%AC%B4%EB%A3%8C%20%EC%83%98%ED%94%8C%20%EC%8B%A0%EC%B2%AD">1분 무료 샘플 신청(메일)</a>' : '<a class="bt y" href="#consult">콘텐츠방앗간 상담</a>'), function (b) {
        b.querySelector('#v0').addEventListener('change', function () { var f = this.files[0]; if (!f) return; var v = b.querySelector('#v2'); v.src = URL.createObjectURL(f); v.style.display = 'block'; v.onloadedmetadata = function () { var d = v.duration, w = v.videoWidth, h = v.videoHeight, tips = []; tips.push('길이 ' + Math.round(d) + '초 · 화면 ' + w + '×' + h + (h > w ? ' (세로)' : ' (가로)')); if (h <= w) tips.push('쇼츠·릴스·틱톡은 세로(9:16)가 기본입니다. 가로 영상은 잘리거나 위아래가 빕니다.'); if (d > 180) tips.push('유튜브 쇼츠는 3분까지입니다. 핵심 부분만 잘라 쓰세요.'); if (d <= 60 && h > w) tips.push('세로·1분 이내 — 쇼츠·릴스·틱톡 모두 바로 쓰기 좋은 길이입니다.'); if (dub) tips.push('더빙 샘플은 1분 분량이면 충분합니다.'); b.querySelector('#v1').textContent = tips.join('\n'); }; });
      });
    },
    memoir: function () {
      var Q = ['어디서 태어나 어떻게 자랐나요?', '처음 일을 시작한 곳과 그때 배운 것은?', '가장 힘들었던 순간과 버틴 방법은?', '일하며 가장 자랑스러운 장면은?', '후배에게 꼭 남기고 싶은 한 가지는?'], ans = store.get('memoir', {});
      modal('말로 쓰는 자서전', S[3], '<label>질문</label><select id="e1">' + Q.map(function (q, i) { return '<option value="' + i + '">' + (i + 1) + '. ' + q + '</option>'; }).join('') + '</select><button class="bt y" id="e2">🎤 말로 입력</button><textarea id="e3" placeholder="말로 답하거나 직접 적으세요"></textarea><button class="bt" id="e4">이 답 저장</button><button class="bt g" id="e5">원고 파일로 받기</button><p class="nt">답은 이 휴대폰에만 저장됩니다. 원고가 쌓이면 경력 책방 「자서전 무료 상담」으로 책을 만듭니다.</p>', function (b) {
        var sel = b.querySelector('#e1'), ta = b.querySelector('#e3'); var load = function () { ta.value = ans[sel.value] || ''; }; sel.onchange = load; load(); mic(b.querySelector('#e2'), ta);
        b.querySelector('#e4').onclick = function () { ans[sel.value] = ta.value; store.set('memoir', ans); toast('저장했습니다'); };
        b.querySelector('#e5').onclick = function () { dl('나의_자서전_원고.txt', Q.map(function (q, i) { return '■ ' + q + '\n' + (ans[i] || '(아직 답하지 않음)'); }).join('\n\n')); };
      });
    },
    medcard: function () {
      var C = [['어디가 아프세요? 손가락으로 가리켜 주세요.', 'Where does it hurt? Please point to it.', 'どこが痛みますか?指でさしてください。', '哪里不舒服?请用手指指一下。'], ['알레르기나 복용 중인 약이 있나요?', 'Do you have any allergies or take any medicine?', 'アレルギーや服用中の薬はありますか?', '您有过敏或正在服用的药吗?'], ['잠시 기다려 주세요. 곧 의사가 옵니다.', 'Please wait a moment. The doctor will be with you soon.', '少々お待ちください。まもなく医師が来ます。', '请稍等,医生马上就来。'], ['진료비는 접수처에서 결제합니다.', 'Please pay at the reception desk.', 'お会計は受付でお願いします。', '请在前台付款。'], ['통역이 필요하면 이 버튼을 눌러 주세요.', 'Press this button if you need an interpreter.', '通訳が必要な場合はこのボタンを押してください。', '如需翻译,请按此按钮。']], LG = ['한국어', 'English', '日本語', '中文'];
      modal('진료실 통역 카드', '환자에게 화면을 보여 주는 안내 카드입니다. 진료 판단은 의사가 합니다. 인터넷 없이도 열려 있는 동안 씁니다.', '<label>언어</label><select id="c1">' + LG.map(function (l, i) { return '<option value="' + i + '"' + (i === 1 ? ' selected' : '') + '>' + l + '</option>'; }).join('') + '</select><label>문장</label><select id="c2">' + C.map(function (c, i) { return '<option value="' + i + '">' + c[0] + '</option>'; }).join('') + '</select><div class="card" id="c3"></div><p class="nt" id="c4"></p>', function (b) { var u = function () { var c = C[b.querySelector('#c2').value]; b.querySelector('#c3').textContent = c[b.querySelector('#c1').value]; b.querySelector('#c4').textContent = '한국어: ' + c[0]; }; b.querySelector('#c1').onchange = u; b.querySelector('#c2').onchange = u; u(); });
    },
    ocrinci: function () {
      var F = [[/\bcures?\b|\btreats?\b|\bheals?\b|\bprevents? (disease|acne)/i, '질병 치료·예방 표현(cure·treat·heal) — 미국에서는 화장품이 아니라 의약품 주장으로 볼 수 있음'], [/anti-?aging.*(cell|dna)|repairs? dna|stem cell/i, '세포·DNA 회복 같은 생리 작용 주장 — 의약품 주장 위험'], [/\bspf\b|sunscreen|uva|uvb/i, '자외선 차단(SPF) 표기 — 미국에서는 OTC 의약품 규정 대상'], [/whiten|bleach/i, '미백(whitening) 표현 — 표현 방식 점검 필요'], [/hydroquinone|mercury|mercurous/i, '사용 제한·금지 성분 의심 — 즉시 확인'], [/fda approved|fda certified/i, '"FDA 승인" 표기 — 화장품은 FDA 승인 제도가 없어 오해 소지'], [/fragrance|parfum/i, '향료(fragrance) — 알레르기 유발 성분 표기 요구가 강화되는 추세, 점검 권장'], [/talc/i, '탤크(talc) — 석면 검사 관련 규정 확인 권장']];
      modal('성분표 찍어 규정 점검', '영문 성분·문구를 휴대폰 안에서만 읽어, 미국 표기에서 짚어 볼 부분을 표시합니다. 최종 판단은 전문가 검토로.', CAM('i0') + '<div class="out" id="i1">제품 뒷면 영문 표기를 정면으로 찍어 주세요.</div><label>읽은 글(고치거나 직접 붙여 넣기)</label><textarea id="i2"></textarea><button class="bt y" id="i3">점검하기</button><div class="out" id="i4" hidden></div>', function (b) {
        b.querySelector('#i0').addEventListener('change', function () { var f = this.files[0]; if (!f) return; b.querySelector('#i0-pv').innerHTML = '<img src="' + URL.createObjectURL(f) + '" alt="찍은 성분표">'; ocr(f, 'eng', b.querySelector('#i1'), function (t) { b.querySelector('#i2').value = t; b.querySelector('#i1').textContent = '읽기 완료 — 아래 글을 확인하고 「점검하기」를 누르세요.'; }); });
        b.querySelector('#i3').onclick = function () { var t = b.querySelector('#i2').value, hit = F.filter(function (f) { return f[0].test(t); }).map(function (f) { return '⚠ ' + f[1]; }); var o = b.querySelector('#i4'); o.hidden = false; o.textContent = (hit.length ? hit.join('\n') : '자동 점검 항목에서는 걸린 표현이 없습니다.') + '\n\n※ 자동 점검은 일부 표현만 찾습니다. 뷰티수출관 「규정 위험 무료 점검」으로 전문가 확인을 받으세요.'; };
      });
    },
    todo: function () {
      var rows = store.get('todo', []), draw = function (b) { b.querySelector('#t9').innerHTML = rows.map(function (r, i) { return '<li><span>' + (r[1] ? '✅ ' : '⬜ ') + esc(r[0]) + '</span><button class="bt g" data-i="' + i + '" style="min-height:32px;margin:0">' + (r[1] ? '지우기' : '완료') + '</button></li>'; }).join('') || '<li>할 일이 없습니다.</li>'; [].forEach.call(b.querySelectorAll('#t9 button'), function (x) { x.onclick = function () { var i = +x.dataset.i; if (rows[i][1]) rows.splice(i, 1); else rows[i][1] = 1; store.set('todo', rows); draw(b); }; }); };
      modal('음성 지시 할 일', S[3], '<button class="bt y" id="t1">🎤 말로 지시</button><input id="t2" placeholder="예: 내일 거래처에 견적 다시 보내"><button class="bt" id="t3">등록</button><ul class="ls" id="t9"></ul><p class="nt">이 휴대폰에만 저장됩니다. 실제로 전화·견적을 대신 처리하는 일은 맡김 14일 무료 체험에서 연결합니다.</p>', function (b) { mic(b.querySelector('#t1'), b.querySelector('#t2')); b.querySelector('#t3').onclick = function () { var v = b.querySelector('#t2').value.trim(); if (!v) return; rows.unshift([v, 0]); store.set('todo', rows); b.querySelector('#t2').value = ''; draw(b); }; draw(b); });
    },
    smish: function () {
      modal('폰 보안 1분 점검', '문자는 이 휴대폰 안에서만 살펴보고 어디에도 보내지 않습니다. 의심되면 링크를 누르지 마세요.', '<label>의심 문자 붙여 넣기</label><textarea id="s1" placeholder="받은 문자를 길게 눌러 복사한 뒤 붙여 넣으세요"></textarea><button class="bt y" id="s2">점검하기</button><div class="out" id="s3" hidden></div><a class="bt" href="tel:118">📞 118 (KISA 상담·신고)</a><a class="bt g" href="tel:112">📞 112 (금전 피해 시)</a>', function (b) {
        b.querySelector('#s2').onclick = function () { var t = b.querySelector('#s1').value, f = [], sc = 0, add = function (c, m, w) { if (c) { f.push(m); sc += w; } };
          var urls = t.match(/(https?:\/\/|www\.)[^\s]+|[a-z0-9-]+\.(xyz|top|shop|click|link|site|online|info|me|ly|kr)\/[^\s]*/gi) || [];
          add(urls.length, '인터넷 주소(링크)가 들어 있음: ' + urls.slice(0, 2).join(', '), 3);
          add(/bit\.ly|han\.gl|me2\.kr|vo\.la|t\.ly|url\.kr|buly\.kr|tinyurl/i.test(t), '단축 주소 — 진짜 주소를 숨기는 데 자주 쓰임', 3);
          add(/택배|배송|주소\s*불일치|반송|운송장/.test(t), '택배·배송 사칭 문구', 2);
          add(/결제|승인|해외\s*결제|카드/.test(t) && /문의|취소|확인/.test(t), '결제 승인 사칭(“본인 아니면 문의”) 문구', 2);
          add(/대출|저금리|한도|정부\s*지원/.test(t), '대출·정부 지원 미끼 문구', 2);
          add(/부고|청첩|모바일\s*초대|돌잔치/.test(t), '부고·청첩장 사칭 문구', 2);
          add(/엄마|아빠|폰\s*고장|액정|문화상품권|기프트/.test(t), '가족 사칭·상품권 요구', 3);
          add(/\.apk|앱\s*설치|원격|팀뷰어|애니데스크/i.test(t), '앱 설치·원격 제어 요구 — 매우 위험', 4);
          add(/검찰|경찰|금감원|수사|계좌\s*동결/.test(t), '수사기관 사칭 문구', 3);
          var o = b.querySelector('#s3'); o.hidden = false; o.textContent = (sc >= 5 ? '🔴 위험 신호가 많습니다. 링크를 누르지 말고 지우세요.' : sc >= 2 ? '🟠 의심 신호가 있습니다. 보낸 곳 공식 번호로 직접 확인하세요.' : '🟢 자동 점검에서 큰 신호는 없습니다. 그래도 모르는 링크는 누르지 마세요.') + (f.length ? '\n\n· ' + f.join('\n· ') : '') + '\n\n이미 링크를 눌렀다면: 비행기 모드 → 설치된 모르는 앱 삭제 → 118 상담. 돈이 나갔다면 112와 은행에 바로 지급정지 요청.'; };
      });
    },
    kmap: function () {
      modal('K-장소 찾기', '위치를 허용하면 지도 앱에서 지금 있는 곳 근처를 바로 찾습니다. 위치는 GIP로 보내지 않습니다.', '<label>찾을 곳</label><select id="km1"><option>K-pop 굿즈 매장</option><option>한식당</option><option>올리브영</option><option>한복 대여</option><option>전통시장</option><option>박물관·미술관</option></select><button class="bt y" id="km2">📍 내 근처 지도 열기</button><p class="nt">Google 지도(외국인)·네이버 지도(한국)로 엽니다.</p>', function (b) {
        b.querySelector('#km2').onclick = function () { var q = b.querySelector('#km1').value, en = { 'K-pop 굿즈 매장': 'K-pop store', '한식당': 'Korean restaurant', '올리브영': 'Olive Young', '한복 대여': 'Hanbok rental', '전통시장': 'traditional market', '박물관·미술관': 'museum' }[q]; var go = function (p) { W.open(p ? 'https://www.google.com/maps/search/' + encodeURIComponent(en) + '/@' + p.coords.latitude.toFixed(3) + ',' + p.coords.longitude.toFixed(3) + ',15z' : 'https://www.google.com/maps/search/' + encodeURIComponent(en + ' Seoul'), '_blank', 'noopener'); }; if (navigator.geolocation) navigator.geolocation.getCurrentPosition(go, function () { go(null); }, { timeout: 8000 }); else go(null); };
      });
    }
  };

  // ── 최근 본 홈 기록(GIP 키용, 이 기기에만)
  if (S) { var rec = store.get('recent', []).filter(function (r) { return r[1] !== L.origin + L.pathname; }); var d = new Date(); rec.unshift([S[0], L.origin + L.pathname, (d.getMonth() + 1) + '/' + d.getDate()]); store.set('recent', rec.slice(0, 8)); }

  function main() { if (S) T[S[1]](); else T.key(); }

  // ── 하단 한 손 메뉴(휴대폰 화면만) + 아래 고정 버튼 들어 올리기
  function bar() {
    if (D.getElementById('gph-bar')) return; var b = D.createElement('nav'); b.id = 'gph-bar'; b.setAttribute('aria-label', '한 손 메뉴');
    b.innerHTML = '<button type="button" data-a="home"><i>📲</i>홈 화면 추가</button><button type="button" data-a="share"><i>💬</i>카톡 공유</button><button type="button" data-a="tool" class="on"><i>🧰</i>' + esc(S ? S[2].slice(0, 8) : '폰 도구') + '</button><a href="tel:' + TEL + '"><i>📞</i>전화 상담</a>';
    b.addEventListener('click', function (e) { var t = e.target.closest('[data-a]'); if (!t) return; var a = t.dataset.a; if (a === 'home') a2hs(); else if (a === 'share') share(); else main(); });
    D.body.appendChild(b); D.documentElement.classList.add('gph-on'); lift();
  }
  var lifted = []; function lift() {
    if (!mob()) return; var h = (D.getElementById('gph-bar') || {}).offsetHeight || 60;
    [].forEach.call(D.querySelectorAll('body *'), function (e) { if (e.id === 'gph-bar' || e.closest('#gph-bar,#gph-m') || e.dataset.gphLift) return; var cs = getComputedStyle(e); if (cs.position !== 'fixed' || cs.display === 'none') return; var bt = parseFloat(cs.bottom); if (isNaN(bt) || bt > 120 || e.getBoundingClientRect().height > innerHeight * 0.6) return; e.style.setProperty('bottom', (bt + h) + 'px', 'important'); e.dataset.gphLift = '1'; lifted.push(e); });
  }
  // ── 홈 안의 「폰 도구함」 구역
  function sec() {
    if (D.getElementById('gph-sec')) return; var end = D.getElementById('gip-hye') || D.getElementById('gip-sec') || D.getElementById('gip-end') || D.querySelector('footer'); if (!end || !end.parentNode) return;
    var s = D.createElement('section'); s.id = 'gph-sec'; s.setAttribute('aria-label', '폰 도구함');
    s.innerHTML = '<div class="w"><h2>📱 폰으로 바로 쓰는 ' + esc(S ? S[0] : 'GIP') + '</h2><p>앱 설치 없이 휴대폰 카메라·음성·캘린더로 바로 씁니다. 사진·음성은 휴대폰 안에서만 처리합니다.</p><div class="g"><button class="m" data-a="tool">' + esc(S ? S[2] : '내 폰 GIP 키') + '<small>' + esc(S ? S[3] : '39개 홈을 아이콘 하나로') + '</small></button><button data-a="home">📲 홈 화면 추가<small>앱처럼 아이콘으로</small></button><button data-a="share">💬 카톡 공유<small>링크 바로 보내기</small></button><button data-a="read">🔊 귀로 듣기<small>이 페이지 읽어 주기</small></button></div></div>';
    s.addEventListener('click', function (e) { var t = e.target.closest('[data-a]'); if (!t) return; var a = t.dataset.a; if (a === 'home') a2hs(); else if (a === 'share') share(); else if (a === 'read') T.read(); else main(); });
    end.parentNode.insertBefore(s, end);
  }
  window.GIP_PHONE = { open: main, tools: T, share: share, a2hs: a2hs, ics: ics };
  function init() { try { sec(); } catch (e) {} try { bar(); } catch (e) {} [2500, 6000, 10000].forEach(function (ms) { setTimeout(lift, ms); }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})();
