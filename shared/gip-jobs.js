/* GIP 「2027~2032 세계 일자리 전망 — 뜨는 직업·지는 직업 10」 v1.0 (2026-12-19)
   출처: 세계경제포럼(WEF) 「The Future of Jobs Report 2027」(2026-12-03 발표, 55개 경제권 고용주 1,500여 곳 조사).
   순위는 2027~2032년 현재 인원 대비 증감률 기준. 증감률은 원문에 있는 값만 표기하고, 없는 칸은 비워 둡니다.
   직업과 관련 있는 홈에만 노출하고, 그 홈과 연결된 줄을 강조합니다. */
(function () {
  if (window.__gipJobs) return; window.__gipJobs = '1.0';
  var D = document;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // [직업, 증감률(없으면 ''), 연결 홈 이름들, 이 홈이 돕는 일]
  var UP = [
    ['보안 관리 전문가', '+44%', ['GIP 보안관'], '중소기업 보안 진단·관리 체계를 바로 갖추게 돕습니다'],
    ['공정 자동화 전문가', '+43%', ['일손덜기', '일터새단장'], '반복 업무를 자동화로 바꾸는 일을 함께 설계합니다'],
    ['AI·머신러닝 전문가', '+38%', ['AI 창업스쿨', '사장님 공부방', '나홀로사장'], 'AI를 다루는 법을 배워 일과 창업에 씁니다'],
    ['사물인터넷(IoT) 전문가', '+35%', ['일터새단장', '안전도움'], '현장 기기·센서를 업무와 안전 관리에 연결합니다'],
    ['데이터 웨어하우징 전문가', '+35%', ['인텔코어', '큐렌즈'], '흩어진 데이터를 모아 판단 재료로 쓰는 법을 익힙니다'],
    ['정보보안 분석가', '+34%', ['GIP 보안관'], '위협을 찾아 막는 점검·대응을 대신 맡습니다'],
    ['수학자·계리사·통계학자', '+33%', ['큐렌즈'], '숫자로 시장을 읽는 정량 분석을 배웁니다'],
    ['간호사', '+33%', ['K-메디투어'], '병원이 외국인 환자를 맞이하도록 상담·안내를 돕습니다'],
    ['풀스택 엔지니어', '+32%', ['AI 웹스튜디오', '바로앱'], '홈페이지·웹 앱을 AI로 빠르게 만들어 드립니다'],
    ['빅데이터 전문가', '+31%', ['인텔코어', '큐렌즈', '남는장사'], '데이터로 원가·시장 흐름을 판단합니다']
  ];
  var DOWN = [
    ['우편 업무 종사자', '-30%', ['AI 창업스쿨', '나홀로사장'], '줄어드는 일자리에서 1인 창업·새 직무로 옮겨 가도록 돕습니다'],
    ['데이터 입력 사무원', '-26%', ['일손덜기'], '입력·정리 업무를 자동화로 넘깁니다'],
    ['자재 기록·재고 관리 사무원', '-25%', ['재고현금'], '재고 기록과 처분을 데이터로 관리합니다'],
    ['웹 개발자', '-22%', ['AI 웹스튜디오'], 'AI 도구로 같은 일을 더 빠르고 싸게 합니다'],
    ['행정 보조원', '', ['맡김'], '일정·문서·연락 같은 잡무를 AI 비서가 맡습니다'],
    ['회계·경리·급여 사무원', '', ['세무도움', '인사도움'], '세금·급여 계산을 자동으로 처리합니다'],
    ['은행 창구 직원', '', ['AI 창업스쿨', '인텔코어'], '금융 지식을 살려 새 직무·창업으로 옮겨 가도록 돕습니다'],
    ['법률 비서', '', ['헬로법'], '생활 법률 서식을 스스로 찾아 쓰게 합니다'],
    ['소프트웨어 테스터', '-16%', ['일터새단장'], '점검을 AI 자동화로 바꾸는 전환을 돕습니다'],
    ['고객 서비스 직원', '', ['밤낮상담원', '평판도움'], '24시간 AI 상담원과 리뷰 답글로 응대를 맡깁니다']
  ];
  var ALL = ['GIP 지주', '사장님 공부방', 'AI 창업스쿨', '나홀로사장']; // 전체 지도를 보여 줄 홈

  function famMap() { var m = {}; (window.GIP_FAM || []).forEach(function (f) { m[f[3]] = { url: f[0], c: ((/--b1:(#[0-9A-Fa-f]{6})/.exec(f[1]) || [])[1]) || '#1E3A8A' }; }); return m; }
  function here(M) {
    var k = function (u) { return String(u).replace(/^https?:\/\/(www\.)?/, '').split('#')[0].replace(/\/$/, '').replace(/\.html$/, '').toLowerCase(); };
    var h = k(decodeURIComponent(location.href)), best = '', bl = 0;
    Object.keys(M).forEach(function (n) { var u = k(decodeURIComponent(M[n].url)); if (u && h.indexOf(u) === 0 && u.length > bl) { best = n; bl = u.length; } });
    return best;
  }

  var CSS = '#gip-jobs{max-width:1200px;margin:48px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0f172a}#gip-jobs *{box-sizing:border-box}' +
    '#gip-jobs h2:before,#gip-jobs h2:after,#gip-jobs h3:before,#gip-jobs h3:after{display:none!important;content:none!important}#gip-jobs h2,#gip-jobs h3{border:0!important;padding:0!important;background:none!important;text-transform:none!important}' +
    '#gip-jobs .j-in{border:1px solid #dbe3ee;border-radius:22px;background:#fff;padding:24px}' +
    '#gip-jobs .j-k{margin:0 0 8px;font-size:14px;font-weight:700;color:#1E3A8A}#gip-jobs h2{margin:0 0 8px;font-size:clamp(21px,3vw,29px);line-height:1.3;word-break:keep-all}' +
    '#gip-jobs .j-s{margin:0 0 18px;max-width:780px;font-size:15px;line-height:1.7;color:#334155;word-break:keep-all}' +
    '#gip-jobs .j-g{display:grid;grid-template-columns:1fr 1fr;gap:16px}#gip-jobs h3{margin:0 0 8px;font-size:17px}' +
    '#gip-jobs h3.up{color:#047857}#gip-jobs h3.dn{color:#B91C1C}' +
    '#gip-jobs ol{list-style:none;margin:0;padding:0;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden}' +
    '#gip-jobs li{display:grid;grid-template-columns:30px 1fr auto;gap:2px 8px;align-items:center;padding:9px 12px;border-top:1px solid #eef2f7;font-size:14.5px}#gip-jobs li:first-child{border-top:0}' +
    '#gip-jobs li .n{font-weight:800;color:#64748b;font-variant-numeric:tabular-nums}#gip-jobs li .p{font-weight:800;font-variant-numeric:tabular-nums}#gip-jobs .up+ol .p{color:#047857}#gip-jobs .dn+ol .p{color:#B91C1C}' +
    '#gip-jobs li .h{grid-column:2/4;font-size:12.5px;color:#475569;line-height:1.5}#gip-jobs li .h a,#gip-jobs li .h b{font-family:\'Noto Sans KR\',\'Apple SD Gothic Neo\',\'Malgun Gothic\',\'맑은 고딕\',sans-serif;font-size:16.5px;font-weight:900;letter-spacing:-.01em;line-height:1.45}#gip-jobs li .h a{color:#1E3A8A;text-decoration:none}#gip-jobs li .h b{color:#7C2D12}#gip-jobs li .h a:hover{text-decoration:underline}' +
    '#gip-jobs li.me{background:#FFF8E1;box-shadow:inset 4px 0 0 #D97706}#gip-jobs li.me .h{color:#7C2D12;font-weight:600}' +
    '#gip-jobs .j-src{margin:14px 0 0;font-size:12px;line-height:1.6;color:#64748b;word-break:keep-all}' +
    '@media(max-width:760px){#gip-jobs .j-g{grid-template-columns:1fr}#gip-jobs .j-in{padding:18px 14px}}';

  function list(arr, M, me) {
    return '<ol>' + arr.map(function (r, i) {
      var mine = r[2].indexOf(me) > -1;
      var links = r[2].filter(function (n) { return M[n]; }).map(function (n) { return n === me ? '<b>이 홈</b>' : '<a href="' + esc(M[n].url) + '">' + esc(n) + '</a>'; }).join(' · ');
      return '<li' + (mine ? ' class="me"' : '') + '><span class="n">' + (i + 1) + '</span><span class="t">' + esc(r[0]) + '</span><span class="p">' + esc(r[1]) + '</span>' +
        '<span class="h">' + (mine ? esc(r[3]) + ' — ' : '') + links + '</span></li>';
    }).join('') + '</ol>';
  }

  function build() {
    if (D.getElementById('gip-jobs')) return;
    var M = famMap(); if (!Object.keys(M).length) return;
    var me = here(M);
    var related = ALL.indexOf(me) > -1 || UP.concat(DOWN).some(function (r) { return r[2].indexOf(me) > -1; });
    if (!related) return; // 관련 있는 홈에만 노출
    var st = D.createElement('style'); st.id = 'gip-jobs-css'; st.textContent = CSS; D.head.appendChild(st);
    var sec = D.createElement('section'); sec.id = 'gip-jobs'; sec.setAttribute('aria-labelledby', 'gip-jobs-t');
    sec.innerHTML = '<div class="j-in"><p class="j-k">세계경제포럼 2027~2032 고용 전망</p><h2 id="gip-jobs-t">뜨는 직업 10 · 지는 직업 10</h2>' +
      '<p class="j-s">세계 고용주 1,500여 곳은 2032년까지 일자리 2억 1,700만 개가 새로 생기고 1억 2,800만 개가 사라져, 8,900만 개가 늘어날 것으로 봤습니다. 보안·자동화·AI·데이터 직무는 빠르게 늘고, 사무·행정 직무는 줄어듭니다. 이 홈과 관련된 줄은 노란색으로 표시했습니다.</p>' +
      '<div class="j-g"><div><h3 class="up">뜨는 직업 (증가율)</h3>' + list(UP, M, me) + '</div><div><h3 class="dn">지는 직업 (감소율)</h3>' + list(DOWN, M, me) + '</div></div>' +
      '<p class="j-src">출처: 세계경제포럼(WEF) 「The Future of Jobs Report 2027」(2026년 12월 3일 발표, 55개 경제권 고용주 1,500여 곳 조사). 순위는 현재 인원 대비 2027~2032년 증감률 기준이며, 보고서 본문에 수치가 나온 직업만 증감률을 적었습니다. 지는 직업은 일자리가 모두 사라진다는 뜻이 아니라 수요가 줄어든다는 전망입니다.</p></div>';
    var at = D.getElementById('gip-solo') || D.getElementById('gip-ai100') || D.getElementById('gip-desk') || D.querySelector('body > footer') || [].slice.call(D.querySelectorAll('footer')).pop();
    if (at && at.parentNode) at.parentNode.insertBefore(sec, at); else D.body.appendChild(sec);
  }
  var n = 0; (function t() { if ((window.GIP_FAM && (D.getElementById('gip-solo') || n > 14)) || n > 28) return build(); n++; setTimeout(t, 400); })();
})();
