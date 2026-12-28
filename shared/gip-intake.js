/* GIP 통합 상담 접수 (2026-12-15)
   40개 홈 어디서 접수해도 한곳(대표 메일함)으로 모으고, 내용으로 담당 홈을 자동 배정한다.
   전송: 우리 접수기(구글 표와 메일), 제목에 [GIP 접수][담당 홈] 표기 */
(function () {
  'use strict';
  var D = document;
  if (window.__gipIntake) return; window.__gipIntake = '1.0';
  var INBOX = 'https://script.google.com/macros/s/AKfycbxnUP6X57M3JTer8jl56So7u6NucBsU-rota2gJB8LC4-Cr-9x_79cWO_TGRRC6S2Kstg/exec';
  // [담당 홈, 주소, 키워드]
  var K = [
    ['GIP 패키지 사업부', 'https://www.gipax.kr/biz/', '단체구매 단체이용권 협회 상인회 대학교 제휴공급 회원사 협력사 임직원'],
    ['함께사요', 'https://www.gipax.kr/together/', '공동구매 같이 사기 묶음 견적 소모품 포장재 박스'],
    ['재고현금', 'https://www.gipax.kr/stock/', '재고 처분 악성재고 남은 재고 창고 떨이'],
    ['반나절임원', 'https://www.gipax.kr/halfday/', '임원 CFO CMO 재무 담당 마케팅 담당 경영 자문 컨설팅'],
    ['수출길', 'https://www.gipax.kr/export/', '수출 해외 바이어 수출바우처 KOTRA 영문 소개서 무역'],
    ['평판도움', 'https://www.gipax.kr/review/', '리뷰 별점 악플 답글 평판 후기 배달앱'],
    ['승계 이음', 'https://www.gipax.kr/ieum/', '승계 가업승계 후계자 매각 은퇴 물려주기 인수'],
    ['사장님 공부방', 'https://www.gipax.kr/ceoclass/', '대표 교육 공부 강의 경영 수업 CEO 과정'],
    ['남는장사', 'https://www.gipax.kr/margin/', '납품단가 단가 인상 연동제 연동 원자재 원가 에너지경비 전기료 가스비 고정비 절감 통신비 카드수수료 서로사줘 공동구매 판로 거래처'],
    ['공공 쇼츠 광고 대행', 'https://www.gipax.kr/adshorts/', '자치단체 지자체 군청 시청 구청 도청 공공기관 공기업 기관 홍보영상 광고영상 쇼츠광고 15초 30초 1분 릴스 틱톡광고'],
    ['정책자금', 'https://policyfund.co.kr', '정책자금 정책 자금 대출 융자 사업계획서 창업지원 벤처 중기부 소상공인 보증 지원사업'],
    ['보조24', 'https://bojo24.co.kr', '지원금 보조금 수당 혜택 가구 육아 출산 장학 주거 에너지바우처 연금 건강보험 주민센터 복지'],
    ['맡김 AI', 'https://matgimai.com', 'AI 비서 비서 전화 응대 견적 미수금 일정 답장 문자 메일 고객 문의 대신'],
    ['GIP 보안관', 'https://gipguard.kr', '보안 해킹 랜섬 바이러스 개인정보 유출 방화벽 암호 피싱 점검 침해'],
    ['일손덜기 비즈오토', 'https://bizauto.co.kr', '자동화 반복 업무 엑셀 ERP M&A 인수 매각 기업승계 가업'],
    ['AI 웹스튜디오', 'https://bizauto.co.kr/#webmall', '홈페이지 제작 웹사이트 쇼핑몰 상세페이지 배너 디자인 광고'],
    ['일터새단장 GIP-AITX', 'https://www.gipax.kr', 'AI 전환 AX 도입 직원 교육 업종 프로그램 디지털 전환'],
    ['밤낮상담원', 'https://www.gipax.kr/agentbuild', '챗봇 상담원 24시간 자동 응대 카톡 상담 FAQ'],
    ['콘텐츠방앗간', 'https://www.gipax.kr/content', '블로그 SNS 인스타 콘텐츠 글감 마케팅 글쓰기 쇼츠 대본'],
    ['경력 책방', 'https://www.gipax.kr/creator', '자서전 책 출간 출판 전자책 원고 대필 회고록 사사 강의'],
    ['다국어 영상', 'https://www.gipax.kr/dub', '더빙 번역 자막 외국어 영상 유튜브 다국어'],
    ['뷰티수출관', 'https://www.gipax.kr/kbeauty', '화장품 뷰티 수출 아마존 월마트 해외 판매 선적'],
    ['K-메디투어', 'https://www.gipax.kr/meditour', '병원 의원 외국인 환자 의료관광 진료 클리닉 성형'],
    ['삶의 신호', 'https://www.gipax.kr/lifesignal/', '사주 운세 타로 궁합 별자리 신년운세 이름'],
    ['뉴스엔진', 'https://newsengineai.com', '보도자료 기사 언론 홍보 IR 인터뷰 매체 PR'],
    ['인텔코어', 'https://intelcore.kr', '경제 뉴스 칼럼 브리핑 주식 투자 공부 시장 증시'],
    ['큐렌즈', 'https://intelcore.kr/qlens', '재무제표 기업 분석 공시 종목 분석 숫자'],
    ['나홀로사장', 'https://intelcore.kr/solo/', '1인 창업 1인기업 혼자 부업 프리랜서 창업 준비'],
    ['용돈학교 키즈머니', 'https://kidsmoneyai.com', '아이 자녀 어린이 청소년 용돈 경제교육 학교 교사'],
    ['바로앱', 'https://baroapp.kr', '계산기 앱 도구 쿠팡 세일 할인 웹앱'],
    ['마이이북스토어', 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=' + encodeURIComponent('마이이북스토어'), '전자책 구매 서점 책 구입 신간'],
    ['ALL-ACCESS 통합 구독', 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS', '구독 멤버십 정기 결제 회원'],
    ['GIP 지주', 'https://globalinvestpartner.com', '제휴 협력 투자 회사 소개 채용 입점 파트너']
  ];
  function score(t) {
    t = (t || '').toLowerCase(); var best = null, bs = 0;
    K.forEach(function (k) { var s = 0; k[2].split(' ').forEach(function (w) { if (w && t.indexOf(w.toLowerCase()) >= 0) s += w.length > 2 ? 2 : 1; }); if (s > bs) { bs = s; best = k; } });
    return best;
  }
  function here() {
    var h = location.hostname.replace(/^www\./, ''), p = location.pathname, b = null, bl = -1;
    K.forEach(function (k) { try { var u = new URL(k[1]); if (u.hostname.replace(/^www\./, '') !== h || u.hash || u.search) return; var q = u.pathname.replace(/\/$/, ''); if (p.indexOf(q) === 0 && q.length > bl) { b = k; bl = q.length; } } catch (e) {} });
    return b ? b[0] : h;
  }
  function rid() { var d = new Date(), z = function (n) { return (n < 10 ? '0' : '') + n; }; return 'G' + String(d.getFullYear()).slice(2) + z(d.getMonth() + 1) + z(d.getDate()) + '-' + z(d.getHours()) + z(d.getMinutes()) + '-' + Math.random().toString(36).slice(2, 5).toUpperCase(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function css() {
    if (D.getElementById('gip-in-css')) return;
    var st = D.createElement('style'); st.id = 'gip-in-css';
    st.textContent = '#gip-intake{max-width:1200px;margin:24px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif}#gip-intake *{box-sizing:border-box}#gip-intake .i-in{background:#1B2A6B;border-radius:18px;padding:22px 20px;color:#fff;display:grid;grid-template-columns:1fr 1.25fr;gap:20px}#gip-intake .i-k{display:inline-block;background:#FDE68A;color:#1B2A6B;font-weight:900;font-size:12.5px;border-radius:999px;padding:3px 11px}#gip-intake h2{margin:8px 0 8px;font-size:clamp(20px,2.8vw,26px);line-height:1.3;color:#fff;word-break:keep-all}#gip-intake .i-ld{margin:0 0 10px;color:#C7D2FE;font-size:14.5px;line-height:1.7;word-break:keep-all}#gip-intake .i-st{list-style:none;margin:0;padding:0;font-size:13.5px;line-height:1.7;color:#E0E7FF}#gip-intake .i-st b{color:#FDE68A}#gip-intake form{background:#fff;border-radius:14px;padding:16px;color:#0F172A;display:grid;grid-template-columns:1fr 1fr;gap:10px}#gip-intake label{font-size:12.5px;font-weight:800;color:#334155;display:block;margin:0 0 4px}#gip-intake input,#gip-intake textarea{width:100%;font:inherit;font-size:15px;border:1px solid #CBD5E1;border-radius:9px;padding:9px 10px;color:#0F172A;background:#fff}#gip-intake textarea{min-height:84px;resize:vertical}#gip-intake .f2{grid-column:1/-1}#gip-intake .i-route{grid-column:1/-1;background:#FFF7ED;border:1px dashed #C2410C;border-radius:10px;padding:9px 12px;font-size:13.5px;color:#7C2D12;min-height:20px}#gip-intake .i-route b{color:#C2410C}#gip-intake .i-ok{grid-column:1/-1;display:flex;gap:8px;align-items:flex-start;font-size:12.5px;line-height:1.55;color:#475569}#gip-intake .i-ok input{width:18px;height:18px;flex:none;margin-top:2px}#gip-intake button{grid-column:1/-1;background:#C2410C;color:#fff;border:0;border-radius:11px;padding:12px;font:inherit;font-weight:900;font-size:16px;cursor:pointer}#gip-intake button[disabled]{opacity:.6;cursor:wait}#gip-intake .i-msg{grid-column:1/-1;font-size:13.5px;line-height:1.6;margin:0;color:#0F172A}#gip-intake .i-msg.ok{background:#ECFDF5;border:1px solid #10B981;border-radius:10px;padding:10px 12px}#gip-intake .i-msg.err{background:#FEF2F2;border:1px solid #EF4444;border-radius:10px;padding:10px 12px}@media(max-width:860px){#gip-intake .i-in{grid-template-columns:1fr}#gip-intake form{grid-template-columns:1fr}}';
    D.head.appendChild(st);
  }
  function build() {
    if (D.getElementById('gip-intake')) return;
    var from = here();
    var sec = D.createElement('section'); sec.id = 'gip-intake'; sec.setAttribute('aria-labelledby', 'gip-intake-h');
    sec.innerHTML = '<div class="i-in"><div><span class="i-k">GIP 통합 상담 접수 · 40개 홈 한 창구</span><h2 id="gip-intake-h">무엇이 필요한지 적어 주시면 해결책을 제시해 드립니다</h2><p class="i-ld">40개 홈 어디서 남기셔도 한곳으로 모이고, 내용에 맞는 담당 홈이 자동으로 정해집니다. 담당 에이전트가 정리한 뒤 사람이 확인하고 연락드립니다.</p><ul class="i-st"><li><b>①</b> 적으면 바로 담당 홈이 표시됩니다</li><li><b>②</b> 접수번호가 나오면 접수 완료</li><li><b>③</b> 담당 홈이 영업일 기준으로 연락드립니다</li><li><b>급하시면</b> 02-783-3114</li></ul></div>' +
      '<form id="gip-in-form" novalidate><div class="f2"><label for="gip-in-q">필요한 일 (필수)</label><textarea id="gip-in-q" required placeholder="예) 직원 10명 제조업인데 정책자금 받을 수 있는지 알고 싶어요"></textarea></div><div class="i-route" id="gip-in-route" aria-live="polite">내용을 적으시면 담당 홈이 여기에 표시됩니다.</div><div><label for="gip-in-n">이름 (필수)</label><input id="gip-in-n" autocomplete="name" required></div><div><label for="gip-in-c">연락처 — 전화 또는 이메일 (필수)</label><input id="gip-in-c" autocomplete="email" required></div><label class="i-ok"><input type="checkbox" id="gip-in-agree" required><span>[필수] 상담 답변을 위해 이름·연락처·문의 내용을 수집·이용하고, 상담 완료 후 1년 보관 뒤 파기합니다. 접수 내용은 GIP 구글 계정의 비공개 접수함과 메일함(국외 서버)에 바로 저장됩니다.</span></label><button type="submit">상담 접수하기</button><p class="i-msg" id="gip-in-msg" role="status"></p></form></div>';
    var s100 = D.getElementById('gip-s100'), o30 = D.getElementById('gip-only30'), fs = D.querySelectorAll('body > footer, footer'), f = fs.length ? fs[fs.length - 1] : null, at = s100 || o30 || f;
    if (at && at.parentNode) at.parentNode.insertBefore(sec, at); else D.body.appendChild(sec);
    var q = D.getElementById('gip-in-q'), rt = D.getElementById('gip-in-route'), cur = null;
    q.addEventListener('input', function () { cur = score(q.value); rt.innerHTML = cur ? '담당 홈: <b>' + esc(cur[0]) + '</b> — 접수하시면 이 홈 에이전트가 맡습니다.' : (q.value.trim() ? '담당 홈: <b>GIP 지주 안내 데스크</b> — 내용을 보고 가장 맞는 홈으로 연결합니다.' : '내용을 적으시면 담당 홈이 여기에 표시됩니다.'); });
    D.getElementById('gip-in-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var m = D.getElementById('gip-in-msg'), n = D.getElementById('gip-in-n').value.trim(), c = D.getElementById('gip-in-c').value.trim(), t = q.value.trim(), ag = D.getElementById('gip-in-agree').checked;
      if (!t || !n || !c) { m.className = 'i-msg err'; m.textContent = '필요한 일, 이름, 연락처를 모두 적어 주세요.'; return; }
      if (!ag) { m.className = 'i-msg err'; m.textContent = '개인정보 수집·이용에 동의해 주셔야 접수됩니다.'; return; }
      var to = cur || score(t), owner = to ? to[0] : 'GIP 지주 안내 데스크', id = rid(), b = this.querySelector('button');
      b.disabled = true; b.textContent = '접수 중…';
      var data = { _subject: '[GIP 접수 ' + id + '][담당: ' + owner + '] ' + n, _template: 'table', _captcha: 'false', '접수번호': id, '담당 홈': owner, '담당 홈 주소': to ? to[1] : 'https://globalinvestpartner.com', '접수한 홈': from + ' (' + location.href.split('#')[0] + ')', '이름': n, '연락처': c, '필요한 일': t, '접수 시각': new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' }) };
      if (/@/.test(c)) data._replyto = c;
      try { var rf = JSON.parse(localStorage.getItem('gip-ref') || '{}').c; if (rf) data['소개한 파트너'] = rf; } catch (e) {}
      var ac = window.AbortController ? new AbortController() : null; if (ac) setTimeout(function () { ac.abort(); }, 12000);
      fetch(INBOX, { method: 'POST', signal: ac ? ac.signal : undefined, headers: { 'Content-Type': 'text/plain;charset=utf-8', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || String(j.success) === 'false') throw new Error(j.message || r.status); }); })
        .then(function () { m.className = 'i-msg ok'; m.innerHTML = '접수되었습니다. 접수번호 <b>' + id + '</b> · 담당 <b>' + esc(owner) + '</b>' + (to ? ' — <a href="' + to[1] + '">담당 홈 둘러보기 →</a>' : '') + '<br>영업일 기준으로 연락드립니다. 급하시면 02-783-3114 로 접수번호를 말씀해 주세요.'; D.getElementById('gip-in-form').reset(); rt.textContent = '내용을 적으시면 담당 홈이 여기에 표시됩니다.'; try { localStorage.setItem('gip_last_intake', id); } catch (e) {} })
        .catch(function () { var mu = 'mailto:chochanwoo7114@gmail.com?subject=' + encodeURIComponent('[GIP 접수 ' + id + '][담당: ' + owner + '] ' + n) + '&body=' + encodeURIComponent('접수번호: ' + id + '\n담당 홈: ' + owner + '\n필요한 일: ' + t + '\n이름: ' + n + '\n연락처: ' + c + '\n접수한 홈: ' + from); m.className = 'i-msg err'; m.innerHTML = '접수 서버 응답이 늦어 <b>메일 창</b>으로 대신 보냅니다. 열린 메일에서 <b>보내기</b>만 누르세요. (접수번호 ' + id + ' · 담당 ' + esc(owner) + ') 메일이 안 열리면 <a href="' + mu + '">여기</a>를 누르거나 02-783-3114 로 연락 주세요.'; try { location.href = mu; } catch (e) {} })
        .then(function () { b.disabled = false; b.textContent = '상담 접수하기'; });
    });
  }
  function go() { try { css(); build(); } catch (e) {} }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { setTimeout(go, 120); }); else setTimeout(go, 120);
})();
