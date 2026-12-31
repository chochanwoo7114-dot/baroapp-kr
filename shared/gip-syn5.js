/* GIP 50개 홈 5단 시너지 연동 박스 (홈 앤 홈) — 2026-12-20
   gipax.kr/growth 의 「50개 홈 상품 5단 원형 시너지 로드맵」과 「GIPAX ORBIT 200 HOME」(50곳씩 4장, 2026-12-27 대표 지시)을 모든 홈 하단(소비자 안내 데스크 위)에 넣는다.
   박스는 화면에 가까워질 때만 로드맵을 불러오고(페이지를 가볍게), 지금 보는 홈의 칸을 먼저 열어 보여 준다. */
(function () {
  var D = document;
  if (window.__gipSyn5 || window.top !== window.self) return; window.__gipSyn5 = 1;
  if (/gipax\.kr$/.test(location.hostname) && /^\/(growth|halfday)\//.test(location.pathname)) return; // 반나절임원은 대표 지시(2026-12-20)로 제외 // 로드맵 원본 페이지에는 넣지 않음
  var SRC = 'https://www.gipax.kr/growth/road.html';
  function css() {
    if (D.getElementById('gip-syn5-css')) return;
    var s = D.createElement('style'); s.id = 'gip-syn5-css';
    s.textContent = '#gip-syn5{max-width:1320px;margin:56px auto 0;padding:0 16px;font-family:"Pretendard Variable",Pretendard,"Noto Sans KR",system-ui,sans-serif;box-sizing:border-box}' +
      '#gip-syn5 .s5{border:1px solid #e5e7eb;border-radius:22px;overflow:hidden;background:#fff;box-shadow:0 14px 40px rgba(11,25,44,.07)}' +
      '#gip-syn5 .s5h{background:#0B192C;color:#fff;padding:18px 22px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px}' +
      '#gip-syn5 .s5h h2{margin:0;font-size:clamp(21px,2.6vw,27px);font-weight:900;letter-spacing:-.02em;color:#fff;border:0;padding:0}' +
      '#gip-syn5 .s5h p{margin:0;font-size:16.5px;font-weight:600;color:#e2e8f0;flex:1 1 320px}' +
      '#gip-syn5 .s5h a{flex:0 0 auto;background:#D4AF37;color:#0B192C;font-weight:900;font-size:16px;border-radius:999px;padding:10px 18px;text-decoration:none}' +
      '#gip-syn5 .s5h a:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
      '#gip-syn5 .steps{display:flex;gap:6px;flex-wrap:wrap;padding:12px 18px;background:#F8F4E7;border-bottom:1px solid #eee3c4;font-size:16px;font-weight:800;color:#3f320a}' +
      '#gip-syn5 .steps span{background:#fff;border:1px solid #e8dcb5;border-radius:999px;padding:5px 11px}' +
      '#gip-syn5 .duo{display:grid;grid-template-columns:1fr 1fr;gap:0}#gip-syn5 .pane{min-width:0;border-right:1px solid #eef0f3}#gip-syn5 .pane:last-child{border-right:0}' +
      '#gip-syn5 .pt{margin:0;padding:19px 16px 0;font-size:19px;font-weight:900;color:#0B192C}' +
      '#gip-syn5 .cap{margin:0;padding:10px 16px 14px;font-size:16px;font-weight:600;line-height:1.6;color:#1f2937;border-top:1px dashed #e5e7eb;background:#FBFAF6}#gip-syn5 .cap b{color:#0B192C}' +
      '#gip-syn5 iframe{display:block;width:100%;height:900px;border:0;background:#fff}' +
      '@media(max-width:1100px){#gip-syn5 .duo{grid-template-columns:1fr}#gip-syn5 .pane{border-right:0;border-bottom:1px solid #eef0f3}}' +
      '#gip-syn5 .pane.wide{grid-column:1/-1;border-right:0;border-top:2px solid #0B192C}#gip-syn5 .cap a{color:#0B4A9A;font-weight:800}#gip-syn5 .pane.wide iframe{height:2500px}' +
      '#gip-syn5 .cap.top{border-top:0;border-bottom:1px solid #eee3c4;padding:10px 18px 12px}' +
      '#gip-syn5 .s5w{padding:28px;text-align:center;color:#6b7280;font-size:14px}' +
      '@media(max-width:600px){#gip-syn5{margin-top:52px;padding:0 10px}#gip-syn5 iframe{height:1100px}}' +
      '#gip-syn5 iframe{margin-top:0}@media(max-width:1100px){#gip-syn5 .pane+.pane .pt{padding-top:19px}}@media print{#gip-syn5{display:none}}';
    (D.head || D.documentElement).appendChild(s);
  }
  function build() {
    if (D.getElementById('gip-syn5')) return;
    css();
    var sec = D.createElement('section'); sec.id = 'gip-syn5'; sec.setAttribute('aria-labelledby', 'gip-syn5-t');
    var box = D.createElement('div'); box.className = 's5';
    var h = D.createElement('div'); h.className = 's5h';
    var t = D.createElement('h2'); t.id = 'gip-syn5-t'; t.textContent = '50개 홈 5단 시너지 로드맵 · 홈 앤 홈 연결 지도 · GIPAX ORBIT 200 HOME';
    var p = D.createElement('p'); p.textContent = '무료로 시작해 첫 구매 → 반복 이용 → 성장 구축 → 도약까지. 지금 보시는 홈의 칸이 먼저 열리고, 다음 단계에 맞는 다른 홈 상품으로 바로 이어집니다.';
    var a = D.createElement('a'); a.href = 'https://www.gipax.kr/growth/#road'; a.textContent = '전체 로드맵 크게 보기 →';
    h.appendChild(t); h.appendChild(p); h.appendChild(a);
    var st = D.createElement('div'); st.className = 'steps';
    ['1단 무료로 시작', '2단 첫 구매', '3단 반복 이용', '4단 성장 구축', '5단 도약'].forEach(function (x) { var s = D.createElement('span'); s.textContent = x; st.appendChild(s); });
    var duo = D.createElement('div'); duo.className = 'duo';
    var PANES = [
      { id: 'road', t: '① 50개 홈 상품 5단 원형 시너지 로드맵', src: 'https://www.gipax.kr/growth/road.html',
        cap: '<b>연동 표기 안내</b> · 칸 하나 = 홈 하나의 한 단계 · 칸 색이 진할수록 그 단계 상품이 많음 · <b>칸을 누르면 그 홈의 그 상품으로 바로 이동</b>, 홈 이름을 누르면 그 홈으로 이동' },
      { id: 'link', t: '② 홈 앤 홈 연결 화살표 지도', src: 'https://www.gipax.kr/growth/link.html',
        cap: '<b>연동 표기 안내</b> · 안쪽 1단 관문 → 2단 무료 상품 → 3단 전환 → 4단 확장 → 5단 도약 · <b>금색 선 = 이 홈에서 다음 홈으로</b>, <b>파란 선 = 다른 홈에서 이 홈으로</b> · 원이 클수록 받는 연결이 많음' },
      { id: 'h200', t: '③ GIPAX ORBIT 200 HOME — 50개 홈씩 4장, 200개 홈 5단 원형 시너지 로드맵', src: 'https://www.gipax.kr/growth/home200.html',
        cap: '<b>연동 표기 안내</b> · 원의 칸이나 이름을 누르면 <b>그 홈의 상품과 함께 쓰는 홈이 연결표로</b> 나옵니다 · 위의 1장~4장을 누르면 다른 50곳으로 바뀝니다 · <a href="https://www.gipax.kr/200/">지팍스 오르빗 200홈에서 찾기</a>' }];
    PANES.forEach(function (x) {
      var pn = D.createElement('div'); pn.className = 'pane' + (x.id === 'h200' ? ' wide' : '');
      var pt = D.createElement('h3'); pt.className = 'pt'; pt.textContent = x.t;
      var w = D.createElement('div'); w.className = 's5w'; w.textContent = '불러오는 중…'; w.setAttribute('data-src', x.src); w.setAttribute('data-k', x.id);
      var cp = D.createElement('p'); cp.className = 'cap'; cp.innerHTML = x.cap;
      pn.appendChild(pt); pn.appendChild(w); pn.appendChild(cp); duo.appendChild(pn);
    });
    // 2026-12-20 대표 지시: ① 로드맵의 '연동 표기 안내' 문구는 단계 줄(…5단 도약) 바로 밑에
    var c1 = duo.querySelector('.pane .cap'); if (c1) c1.classList.add('top');
    box.appendChild(h); box.appendChild(st); if (c1) box.appendChild(c1); box.appendChild(duo); sec.appendChild(box);
    // 자리: 소비자 안내 데스크 바로 위 → 없으면 바닥글 위
    var at = D.getElementById('gip-desk') || D.querySelector('body > footer, footer');
    if (at && at.parentNode) at.parentNode.insertBefore(sec, at); else D.body.appendChild(sec);
    function load() {
      [].forEach.call(sec.querySelectorAll('.s5w[data-src]'), function (w) {
        var f = D.createElement('iframe'); f.setAttribute('data-k', w.getAttribute('data-k'));
        f.src = w.getAttribute('data-src') + '?u=' + encodeURIComponent(location.href.replace(/#.*$/, ''));
        f.title = w.getAttribute('data-k') === 'road' ? '50개 홈 상품 5단 원형 시너지 로드맵' : w.getAttribute('data-k') === 'link' ? '홈 앤 홈 연결 화살표 지도' : 'GIPAX ORBIT 200 HOME 5단 원형 시너지 로드맵'; f.loading = 'lazy';
        w.replaceWith(f);
      });
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); load(); } }, { rootMargin: '600px' });
      io.observe(sec);
    } else load();
  }
  addEventListener('message', function (e) {
    if (!/^https:\/\/(www\.)?gipax\.kr$/.test(e.origin) || !e.data) return;
    var k = e.data.gipRoadH ? 'road' : e.data.gipLinkH ? 'link' : e.data.gipH200 ? 'h200' : null; if (!k) return;
    var f = D.querySelector('#gip-syn5 iframe[data-k="' + k + '"]'); if (f) f.style.height = Math.min(Math.max(+(e.data.gipRoadH || e.data.gipLinkH || e.data.gipH200), 400), k === 'h200' ? 6000 : 2600) + 'px';
  });
  function go() { try { build(); } catch (e) {} setTimeout(function () { try { var s = D.getElementById('gip-syn5'), d = D.getElementById('gip-desk'); if (s && d && s.nextElementSibling !== d) d.parentNode.insertBefore(s, d); } catch (e) {} }, 2500); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', go); else go();
})();
