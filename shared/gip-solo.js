/* GIP 「혼자서도 팀처럼 — AI 1인 기업 5원칙」 v1.0 (2026-12-19) — 40개 홈 공통
   근거: 마크 큐번 인터뷰 보도(Fortune·Entrepreneur 2025~2026), Carta 솔로 창업자 보고서 2025,
   중소벤처기업부 2025년 1인 창조기업 실태조사(2023년 기준). 숫자는 모두 출처가 있는 것만 씁니다. */
(function () {
  if (window.__gipSolo) return; window.__gipSolo = '1.0';
  var D = document;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var P = [
    ['문제를 먼저 정합니다', 'AI는 책으로는 똑똑하지만 현장은 모릅니다. 업종 경험으로 “무엇을 풀지”를 사람이 정해야 AI가 제 몫을 합니다.'],
    ['AI를 도구가 아니라 팀으로 씁니다', '운영·마케팅·고객 응대·해외·분석·법무·감시·배움을 역할별로 나눠 맡기면, 직원 없이도 작은 팀처럼 일할 수 있습니다.'],
    ['지켜보는 일은 에이전트에게', '가격 변동, 입찰 공고, 계약·리뷰 변화처럼 매일 봐야 하는 일은 에이전트가 대신 살피고 알려 주게 합니다.'],
    ['마지막 확인은 사람이 합니다', 'AI는 실수하고 책임지지 않습니다. 근거를 보여 달라고 묻고, 쓸모없는 결과는 걸러 내는 기준을 정해 둡니다.'],
    ['느린 큰 회사보다 먼저 움직입니다', '많은 회사가 아직 AI를 늦게 받아들이고 있습니다. 지금 먼저 쓰는 작은 회사에게 그 빈틈이 기회입니다.']
  ];
  var T = [
    ['운영 담당', '반복 업무·사람·세금·안전', ['일손덜기', '맡김', '일터새단장', '바로앱', '인사도움', '세무도움', '안전도움']],
    ['마케팅 담당', '알리고 평판 쌓기', ['콘텐츠방앗간', '뉴스엔진', 'AI 웹스튜디오', '평판도움']],
    ['고객 응대 담당', '전화·문의에 밤낮없이 답하기', ['GIP 콜데스크', '밤낮상담원', '다국어 영상']],
    ['해외 진출 담당', '바다 건너 손님 찾기', ['수출길', '뷰티수출관', 'K-메디투어', '한류지금']],
    ['분석 담당', '숫자로 판단하기', ['남는장사', '재고현금', '반나절임원', '인텔코어', '큐렌즈', '통합 구독']],
    ['법무·관리 담당', '돈과 권리 지키기', ['헬로법', '받을돈 지킴이', '승계 이음', 'GIP 보안관']],
    ['감시·기회 담당', '놓치면 손해인 것 알림', ['조달도움', '보조24', '정책자금', '함께사요']],
    ['배움 담당', '대표가 먼저 배우기', ['사장님 공부방', 'AI 창업스쿨', '나홀로사장', '경력 책방', '마이이북스토어', '용돈학교', 'GIP 지주']]
  ];

  function famMap() {
    var F = window.GIP_FAM || [], m = {};
    F.forEach(function (f) { m[f[3]] = { url: f[0], mark: f[5], c: ((/--b1:(#[0-9A-Fa-f]{6})/.exec(f[1]) || [])[1]) || '#1E3A8A', d: f[4] }; });
    return m;
  }
  function here(M) {
    var k = function (u) { return String(u).replace(/^https?:\/\/(www\.)?/, '').split('#')[0].replace(/\/$/, '').replace(/\.html$/, '').toLowerCase(); };
    var h = k(decodeURIComponent(location.href)), best = '', bl = 0;
    Object.keys(M).forEach(function (n) { var u = k(decodeURIComponent(M[n].url)); if (u && h.indexOf(u) === 0 && u.length > bl) { best = n; bl = u.length; } });
    return best;
  }

  var CSS = '#gip-solo{max-width:1200px;margin:48px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0f172a}' +
    '#gip-solo *{box-sizing:border-box}#gip-solo h2:before,#gip-solo h2:after,#gip-solo h3:before,#gip-solo h3:after{display:none!important;content:none!important}#gip-solo h2,#gip-solo h3{border:0!important;padding:0!important;background:none!important;text-transform:none!important}#gip-solo .s-hd{background:#F4F7FD;border:1px solid #dbe3ee;border-radius:22px 22px 0 0;padding:26px 24px 20px}' +
    '#gip-solo .s-k{margin:0 0 8px;font-size:14px;font-weight:700;color:#1E3A8A}#gip-solo h2{margin:0 0 10px;font-size:clamp(22px,3vw,30px);line-height:1.3;word-break:keep-all;color:#0f172a}' +
    '#gip-solo .s-s{margin:0;max-width:760px;font-size:15.5px;line-height:1.7;color:#334155;word-break:keep-all}' +
    '#gip-solo .s-num{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 0}#gip-solo .s-num div{background:#fff;border:1px solid #dbe3ee;border-radius:14px;padding:10px 14px;font-size:13.5px;line-height:1.5;color:#334155;max-width:360px}' +
    '#gip-solo .s-num b{display:block;font-size:20px;color:#0f172a}' +
    '#gip-solo .s-bd{border:1px solid #dbe3ee;border-top:0;border-radius:0 0 22px 22px;background:#fff;padding:20px}' +
    '#gip-solo ol.s-p{list-style:none;margin:0 0 22px;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;counter-reset:sp}@media(min-width:1100px){#gip-solo ol.s-p{grid-template-columns:repeat(5,1fr)}}@media(min-width:601px) and (max-width:1099px){#gip-solo ol.s-p{grid-template-columns:repeat(2,1fr)}#gip-solo ol.s-p li:last-child{grid-column:1/-1}}' +
    '#gip-solo ol.s-p li{counter-increment:sp;border:1px solid #e2e8f0;border-radius:14px;padding:14px;font-size:14px;line-height:1.6;color:#334155;word-break:keep-all}' +
    '#gip-solo ol.s-p li b{display:block;margin:0 0 4px;font-size:15.5px;color:#0f172a}#gip-solo ol.s-p li b:before{content:counter(sp) ". ";color:#1E3A8A}' +
    '#gip-solo h3{margin:4px 0 4px;font-size:18px}#gip-solo .s-t{margin:0 0 12px;font-size:14px;color:#475569}' +
    '#gip-solo .s-tm{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px}@media(min-width:1100px){#gip-solo .s-tm{grid-template-columns:repeat(4,1fr)}}' +
    '#gip-solo .s-r{border:1px solid #e2e8f0;border-radius:14px;padding:12px 14px}#gip-solo .s-r strong{font-size:15px}#gip-solo .s-r span.s-rd{display:block;font-size:12.5px;color:#64748b;margin:2px 0 8px}' +
    '#gip-solo .s-r ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}' +
    '#gip-solo .s-r a{display:inline-flex;align-items:center;gap:5px;padding:5px 9px 5px 5px;border-radius:999px;background:#F1F5F9;color:#0f172a;text-decoration:none;font-size:13px;font-weight:600;border:1px solid transparent}' +
    '#gip-solo .s-r a img{width:20px;height:20px;border-radius:50%;background:#fff}#gip-solo .s-r a:hover,#gip-solo .s-r a:focus-visible{border-color:var(--c);outline:none}' +
    '#gip-solo .s-r a[aria-current]{background:var(--c);color:#fff}#gip-solo .s-r a[aria-current]:after{content:"지금 여기";font-size:11px;font-weight:700;margin-left:2px;opacity:.9}' +
    '#gip-solo .s-r.on{border-color:#1E3A8A;box-shadow:0 0 0 2px #1E3A8A22}' +
    '#gip-solo .s-src{margin:16px 0 0;font-size:12px;line-height:1.6;color:#64748b;word-break:keep-all}' +
    '@media(max-width:600px){#gip-solo .s-hd,#gip-solo .s-bd{padding:18px 14px}#gip-solo .s-num div{max-width:none;flex:1 1 100%}}';

  function build() {
    if (D.getElementById('gip-solo')) return;
    var M = famMap(); if (!Object.keys(M).length) return;
    var me = here(M);
    var st = D.createElement('style'); st.id = 'gip-solo-css'; st.textContent = CSS; D.head.appendChild(st);
    var sec = D.createElement('section'); sec.id = 'gip-solo'; sec.setAttribute('aria-labelledby', 'gip-solo-t');
    var h = '<div class="s-hd"><p class="s-k">AI 1인 기업 시대</p><h2 id="gip-solo-t">혼자서도 팀처럼 일하는 법</h2>' +
      '<p class="s-s">AI가 기획·영업·분석을 거들면서 직원 없이 시작하는 회사가 빠르게 늘고 있습니다. 투자자 마크 큐번은 다음 큰 부자가 큰 회사가 아니라 AI를 잘 부리는 한 사람에게서 나올 수 있다고 말합니다. 다만 AI는 사람이 이끌어야 한다는 조건을 붙였습니다.</p>' +
      '<div class="s-num"><div><b>23.7% → 36.3%</b>미국 신규 스타트업 중 창업자가 1명인 비율 (2019년 → 2025년 상반기, Carta)</div>' +
      '<div><b>116만 개</b>국내 1인 창조기업 수, 1년 새 15.4% 증가 (2023년 기준, 중소벤처기업부 실태조사)</div></div></div><div class="s-bd">' +
      '<ol class="s-p">' + P.map(function (p) { return '<li><b>' + esc(p[0]) + '</b>' + esc(p[1]) + '</li>'; }).join('') + '</ol>' +
      '<h3>GIP 40개 홈으로 꾸리는 AI 가상 팀</h3><p class="s-t">역할마다 맡길 곳을 골라 쓰세요. 이름을 누르면 해당 홈으로 갑니다.</p><div class="s-tm">';
    T.forEach(function (t) {
      var on = t[2].indexOf(me) > -1;
      h += '<div class="s-r' + (on ? ' on' : '') + '"><strong>' + esc(t[0]) + '</strong><span class="s-rd">' + esc(t[1]) + '</span><ul>';
      t[2].forEach(function (n) { var f = M[n]; if (!f) return; h += '<li><a href="' + esc(f.url) + '" style="--c:' + f.c + '" title="' + esc(n + ' — ' + f.d) + '"' + (n === me ? ' aria-current="page"' : '') + '>' + (f.mark ? '<img src="' + esc(f.mark) + '" alt="" width="20" height="20" loading="lazy">' : '') + esc(n) + '</a></li>'; });
      h += '</ul></div>';
    });
    h += '</div><p class="s-src">참고: 마크 큐번 인터뷰 보도(Fortune 2025.7·2026.12, Entrepreneur 2026.10), Carta 「Solo Founders Report 2025」, 중소벤처기업부 「2025년 1인 창조기업 실태조사」. 마크 큐번은 GIP와 관계가 없습니다.</p></div>';
    sec.innerHTML = h;
    var ai = D.getElementById('gip-ai100'), ft = D.getElementById('gip-desk') || D.querySelector('body > footer') || [].slice.call(D.querySelectorAll('footer')).pop();
    var at = ai || ft; if (at && at.parentNode) at.parentNode.insertBefore(sec, at); else D.body.appendChild(sec);
  }
  var n = 0; (function t() { if ((window.GIP_FAM && (D.getElementById('gip-ai100') || n > 12)) || n > 25) return build(); n++; setTimeout(t, 400); })();
})();
