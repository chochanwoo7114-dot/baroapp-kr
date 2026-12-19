/* GIP ONLY 30 — AI 에이전트 비서 시대, GIP만 할 수 있는 서비스 30 (2026-12-15)
   32개 홈 공통: 하단 바로 위에 섹션 삽입, 현재 홈의 서비스는 강조 표시 */
(function () {
  'use strict';
  var D = document;
  if (window.__gipOnly30) return; window.__gipOnly30 = '1.0';
  var G = [
    ['매체 30년 편집국만 할 수 있는 일', 'Since 1997 · 데일리머니 · 경제투데이', [
      ['「조찬우의 직설」 매일 경제 브리핑', '40년 경제기자의 3줄 평으로 하루 경제 흐름을 정리합니다.', '인텔코어', 'https://intelcore.kr'],
      ['보도자료 → 실제 매체 기사 송출', '보도자료를 기사로 다듬어 인터넷 매체로 내보냅니다.', '뉴스엔진', 'https://newsengineai.com'],
      ['기업 IR 스토리·대표 인터뷰', '투자자와 고객에게 회사를 설명하는 이야기를 함께 만듭니다.', '뉴스엔진', 'https://newsengineai.com'],
      ['오늘의 경제 카드 뉴스', '매체 기사를 카드 뉴스로 만들어 매일 인스타·스레드에 올립니다.', '바로앱', 'https://baroapp.kr/cardnews/'],
      ['상한가 종목 이유 분석', '오른 이유를 기사로 정리합니다. 투자 권유가 아닙니다.', '인텔코어', 'https://intelcore.kr']
    ]],
    ['출판사가 직접 하는 일', '국회일보사 출판사 신고 제2026-000457호', [
      ['자서전 대필·출간', '인생 이야기를 인터뷰해 책으로 쓰고 출간까지 맡습니다.', '경력 책방', 'https://www.gipax.kr/creator'],
      ['회사 역사·창업기 책', '회사의 시작과 고비를 한 권으로 남깁니다.', '경력 책방', 'https://www.gipax.kr/creator'],
      ['전자책 출간·판매 연결', '원고를 전자책으로 만들고 판매처까지 연결합니다.', '경력 책방', 'https://www.gipax.kr/creator'],
      ['칼럼·강의를 책으로', '흩어진 글과 강의를 한 권으로 엮습니다.', '경력 책방', 'https://www.gipax.kr/creator'],
      ['책 소개 영상·낭독', '책을 짧은 소개 영상과 낭독으로 알립니다.', '다국어 영상', 'https://www.gipax.kr/dub']
    ]],
    ['사장님 회사 일', 'AI 비서가 비워 둔 자리', [
      ['고객 전화·문의 응대', '받은 전화와 문의를 정리하고 답장 초안을 만듭니다.', '맡김 AI', 'https://matgimai.com'],
      ['견적·미수금 관리', '견적서와 받을 돈을 한 화면에서 챙깁니다.', '맡김 AI', 'https://matgimai.com'],
      ['정책자금 진단·사업계획서', '받을 수 있는 자금을 찾고 사업계획서 작성을 돕습니다.', '정책자금', 'https://policyfund.co.kr'],
      ['업무 자동화·기업승계 연결', '반복 업무 자동화와 M&A·기업승계 상담을 연결합니다.', '비즈오토', 'https://bizauto.co.kr'],
      ['중소기업 보안 점검', 'AI 해킹 시대, 외부에서 보이는 약한 곳부터 무료로 점검합니다.', 'GIP 보안관', 'https://gipguard.kr']
    ]],
    ['우리 집·우리 아이', '생활 속 돈 공부와 혜택', [
      ['우리 집 지원금 3분 진단', '받을 수 있는 정부 지원금과 신청 마감을 챙깁니다.', '보조24', 'https://bojo24.co.kr'],
      ['어린이 금융 아카데미', '4~18세 용돈·저축·나눔을 이야기로 배웁니다.', '키즈머니', 'https://kidsmoneyai.com'],
      ['오른 원가, 납품단가에 반영', '원재료·전기·가스비 오른 만큼 단가 조정 근거를 계산합니다.', '남는장사', 'https://www.gipax.kr/margin/'],
      ['오늘의 쿠팡 세일 큐레이션', '매일 세일·베스트 상품을 골라 보여 드립니다.', '바로앱', 'https://baroapp.kr/deals/coupang/'],
      ['재미로 보는 사주·도사 상담', '도사 30인의 말하는 영상 상담. 재미로 즐겨 주세요.', '삶의 신호', 'https://www.gipax.kr/lifesignal/']
    ]],
    ['세계로 나가는 일', '24개국 네트워크', [
      ['K-뷰티 아마존·월마트 수출', '팔기 전에 거르고 계산하고, 수출을 대행합니다.', '뷰티수출관', 'https://www.gipax.kr/kbeauty'],
      ['병원 외국인 환자 다국어 상담', '외국인 환자가 찾아오도록 상담을 여러 언어로 엽니다.', 'K-메디투어', 'https://www.gipax.kr/meditour'],
      ['영상 하나, 24개국 더빙', 'AI 더빙과 소셜 송출을 한 번에 맡깁니다.', '다국어 영상', 'https://www.gipax.kr/dub'],
      ['한류 콘텐츠 허브', '전 세계 팬에게 한국의 오늘을 12개 언어로 전합니다.', '한류지금', 'https://www.gipax.kr/kwave/'],
      ['업종별 AI 전환 프로그램', '업종에 맞춘 AI 전환을 업무 시간 실측부터 돕습니다.', 'GIP-AITX', 'https://www.gipax.kr']
    ]],
    ['믿고 맡기는 이유', 'AI가 하고, 사람이 확인합니다', [
      ['사람 편집자 최종 확인', 'AI 결과물은 편집국 기준으로 사람이 한 번 더 봅니다.', 'GIP 지주', 'https://globalinvestpartner.com'],
      ['돈·제출은 매번 승인', '결제·송금·서류 제출 직전 반드시 본인 확인을 거칩니다.', '맡김 AI', 'https://matgimai.com'],
      ['전화 한 통으로 32개 홈 상담', '어느 홈이든 02-783-3114 하나로 연결됩니다.', 'GIP 지주', 'tel:0227833114'],
      ['판매·환불 한 창구', '32개 홈의 판매·결제·환불은 지팍스가 책임집니다.', '지팍스', 'https://globalinvestpartner.com'],
      ['AI 비서가 읽는 홈', '모든 홈에 AI 안내 파일(llms.txt)을 두어 AI 비서가 우리를 정확히 소개합니다.', '32개 홈 공통', '']
    ]]
  ];
  var host = location.hostname.replace(/^www\./, ''), path = location.pathname;
  function mine(u) {
    if (!u || u.indexOf('http') !== 0) return false;
    try { var x = new URL(u); var h = x.hostname.replace(/^www\./, ''); if (h !== host) return false; var p = x.pathname.replace(/\/$/, ''); return p === '' ? !/\/(creator|meditour|kbeauty|dub|kwave|lifesignal|cardnews|deals)/.test(path) : path.indexOf(p) === 0; } catch (e) { return false; }
  }
  function css() {
    if (D.getElementById('gip-o30-css')) return;
    var st = D.createElement('style'); st.id = 'gip-o30-css';
    st.textContent = '#gip-only30{max-width:1200px;margin:32px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif}#gip-only30 *{box-sizing:border-box}#gip-only30 .o-in{background:#0B1440;border-radius:20px;padding:28px 22px;color:#E6ECFF}#gip-only30 .o-k{display:inline-block;background:#FDE68A;color:#0B1440;font-weight:900;font-size:13px;border-radius:999px;padding:4px 12px}#gip-only30 h2{margin:10px 0 8px;font-size:clamp(22px,3.2vw,32px);line-height:1.3;color:#fff;word-break:keep-all}#gip-only30 .o-ld{margin:0 0 18px;font-size:15px;line-height:1.75;color:#C7D2FE;word-break:keep-all;max-width:80ch}#gip-only30 .o-ld b{color:#FDE68A}#gip-only30 .o-gs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}#gip-only30 .o-g{background:#111E57;border:1px solid #24357F;border-radius:14px;padding:14px}#gip-only30 .o-g h3{margin:0;font-size:16px;color:#FDE68A;word-break:keep-all}#gip-only30 .o-g small{display:block;font-size:12px;color:#93A3E6;margin:2px 0 8px}#gip-only30 ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}#gip-only30 li a,#gip-only30 li span.o-a{display:block;text-decoration:none;background:#16246A;border:1px solid transparent;border-radius:10px;padding:9px 10px;color:#E6ECFF}#gip-only30 li a:hover{border-color:#FDE68A}#gip-only30 li b{display:block;font-size:14.5px;line-height:1.35;word-break:keep-all}#gip-only30 li b i{font-style:normal;color:#FDBA74;font-size:12px;margin-right:6px}#gip-only30 li p{margin:2px 0 0;font-size:12.5px;line-height:1.55;color:#B4C0F0;word-break:keep-all}#gip-only30 li em{display:inline-block;margin-top:4px;font-style:normal;font-size:12px;font-weight:800;color:#7DD3FC}#gip-only30 li.me a{background:#FDE68A;color:#0B1440}#gip-only30 li.me p{color:#334155}#gip-only30 li.me em{color:#1F4FD1}#gip-only30 li.me b:after{content:" · 지금 이 홈";font-size:11px;font-weight:900;color:#C2410C}#gip-only30 .o-nt{margin:14px 0 0;font-size:12px;color:#93A3E6;line-height:1.6}@media(max-width:980px){#gip-only30 .o-gs{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){#gip-only30 .o-gs{grid-template-columns:1fr}}';
    D.head.appendChild(st);
  }
  function build() {
    if (D.getElementById('gip-only30')) return;
    var n = 0, gs = G.map(function (g) {
      var li = g[2].map(function (it) {
        n++; var me = mine(it[3]);
        var inner = '<b><i>' + (n < 10 ? '0' : '') + n + '</i>' + it[0] + '</b><p>' + it[1] + '</p><em>' + it[2] + (it[3] ? ' →' : '') + '</em>';
        return '<li' + (me ? ' class="me"' : '') + '>' + (it[3] ? '<a href="' + it[3] + '">' + inner + '</a>' : '<span class="o-a">' + inner + '</span>') + '</li>';
      }).join('');
      return '<div class="o-g"><h3>' + g[0] + '</h3><small>' + g[1] + '</small><ol>' + li + '</ol></div>';
    }).join('');
    var sec = D.createElement('section'); sec.id = 'gip-only30'; sec.setAttribute('aria-labelledby', 'gip-only30-h');
    sec.innerHTML = '<div class="o-in"><span class="o-k">AI 에이전트 비서 시대 · GIP ONLY 30</span><h2 id="gip-only30-h">AI 비서는 대신 눌러 줍니다. GIP는 <span style="color:#FDE68A">끝까지 책임집니다</span></h2><p class="o-ld">피클·뮤즈·모두의 AI 같은 무료 비서가 예약·쇼핑을 대신하는 시대입니다. GIP 32개 홈은 그 비서들이 할 수 없는 일 — <b>1997년부터 이어 온 매체 편집국, 직접 등록한 출판사, 사장님 회사의 돈과 서류, 세계로 나가는 길</b> — 을 맡습니다. 필요한 서비스를 누르면 해당 홈으로 바로 갑니다.</p><div class="o-gs">' + gs + '</div><p class="o-nt">일부 서비스는 베타·준비 중이며, 가격이 없는 상품은 상담 후 견적(부가세 별도)입니다. 투자 권유·수익 보장을 하지 않습니다. 다른 회사 서비스 이름은 비교를 위한 것으로 제휴 관계가 아닙니다.</p></div>';
    var fs = D.querySelectorAll('body > footer, footer'), f = fs.length ? fs[fs.length - 1] : null;
    if (f && f.parentNode) f.parentNode.insertBefore(sec, f); else D.body.appendChild(sec);
  }
  function go() { try { css(); build(); } catch (e) {} }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', go); else go();
})();
