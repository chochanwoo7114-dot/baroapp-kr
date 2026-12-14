/* GIP 궁금증 30 — 24개 홈 공통 (2026-12-14)
   홈마다 이용자가 꼭 궁금해하는 질문 30개와 답변. 답변 첫 문장은 무료로 보여 주고,
   전체 답변은 질문마다 990원 결제 창(부가세 별도)으로 엽니다.
   결제(PG) 연결 전에는 '결제하기'를 누르면 마이이북스토어 사전 예약으로 접수됩니다.
   데이터: https://baroapp.kr/shared/faq30/{홈 키}.json  →  [{"q":"질문","a":"답변"}, …] */
(function () {
  if (window.__gipFaq30) return; window.__gipFaq30 = '1.0';
  var D = document, BASE = 'https://baroapp.kr/shared/faq30/';
  var STORE = 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=' + encodeURIComponent('마이이북스토어');
  var PRICE = 990;
  var NAME = { hub: 'GIP 지주', intelcore: '인텔코어', qlens: '큐렌즈', allaccess: 'ALL-ACCESS', newsengine: '뉴스엔진', ebook: '마이이북스토어', baroapp: '바로앱', fingame: '핀게임', kidsmoney: '키즈머니(용돈학교)', bojo24: '보조24', policyfund: '정책자금', solo: '나홀로사장', bizauto: '비즈오토', webstudio: 'AI 웹스튜디오', aitx: 'GIP-AITX', agentbuild: '에이전트빌드', content: '콘텐츠팩토리', creator: '크리에이터스쿨', meditour: 'K-메디투어', lifesignal: '삶의 신호', kbeauty: '뷰티수출관', dub: '다국어 영상', matgimai: '맡김AI', guard: 'GIP 보안관' };

  function host() { // 번역 프록시(…translate.goog)에서도 원래 주소로 판단
    var h = location.hostname;
    if (/\.translate\.goog$/.test(h)) h = h.replace(/\.translate\.goog$/, '').replace(/--/g, '\u0000').replace(/-/g, '.').replace(/\u0000/g, '-');
    return h.replace(/^www\./, '');
  }
  function keys() {
    var h = host(), p = location.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, ''), q = '';
    try { q = new URLSearchParams(location.search).get('p') || ''; } catch (e) {}
    if (/gip-reserve/.test(p)) {
      if (/ALL-ACCESS/i.test(q)) return ['allaccess'];
      if (/이북|BOOK/i.test(q)) return ['ebook'];
      if (/삶의|lifesignal/i.test(q)) return ['lifesignal'];
      return [];
    }
    if (h === 'globalinvestpartner.com') return ['hub'];
    if (h === 'intelcore.kr') { if (/^\/qlens/.test(p)) return ['qlens']; if (/^\/solo/.test(p)) return ['solo']; return ['intelcore']; }
    if (h === 'newsengineai.com') return ['newsengine'];
    if (h === 'baroapp.kr') return /^\/($|index)/.test(p) || p === '' ? ['baroapp'] : [];
    if (h === 'fingame.kr') return ['fingame'];
    if (h === 'kidsmoneyai.com') return ['kidsmoney'];
    if (h === 'bojo24.co.kr') return ['bojo24'];
    if (h === 'policyfund.co.kr') return ['policyfund'];
    if (h === 'bizauto.co.kr') return ['bizauto', 'webstudio'];
    if (h === 'matgimai.com') return ['matgimai'];
    if (h === 'gipguard.kr') return ['guard'];
    if (h === 'gipax.kr') {
      var m = p.match(/^\/([a-z]+)/), s = m ? m[1] : '';
      var map = { agentbuild: 'agentbuild', content: 'content', creator: 'creator', meditour: 'meditour', lifesignal: 'lifesignal', kbeauty: 'kbeauty', dub: 'dub', guard: 'guard' };
      if (!s) return ['aitx'];
      return map[s] ? [map[s]] : [];
    }
    return [];
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
  function split(a) { // 첫 문장(무료) / 나머지(990원)
    var m = String(a).match(/^(.+?[.!?。])(\s+|$)([\s\S]*)$/);
    return m ? [m[1], m[3]] : [a, ''];
  }
  var CSS = '#gip-faq30{max-width:1240px;margin:28px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0f172a}#gip-faq30 *{box-sizing:border-box}' +
    '#gip-faq30 .fh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:6px 16px;margin-bottom:12px}#gip-faq30 .fh small{color:#B45309;font-weight:800;letter-spacing:.08em;font-size:12.5px}#gip-faq30 .fh h2{margin:4px 0 0;font-size:clamp(20px,2.6vw,26px);line-height:1.3;color:#0F2A4A}#gip-faq30 .fh p{margin:4px 0 0;color:#475569;font-size:14.5px;line-height:1.6}' +
    '#gip-faq30 .tb{display:flex;gap:6px;margin:0 0 10px;flex-wrap:wrap}#gip-faq30 .tb button{border:1px solid #0F2A4A;background:#fff;color:#0F2A4A;border-radius:999px;padding:7px 14px;font:800 14px "Noto Sans KR",sans-serif;cursor:pointer}#gip-faq30 .tb button[aria-pressed=true]{background:#0F2A4A;color:#FDE68A}' +
    '#gip-faq30 ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:start}#gip-faq30 li{border:1px solid #dbe3ee;border-radius:12px;background:#fff}#gip-faq30 li.more{display:none}#gip-faq30.all li.more{display:block}' +
    '#gip-faq30 .qb{all:unset;box-sizing:border-box;display:flex;gap:10px;align-items:flex-start;width:100%;padding:12px 14px;cursor:pointer;font-weight:700;font-size:15px;line-height:1.45;color:#0f172a}#gip-faq30 .qb:focus-visible{outline:3px solid #1D4ED8;outline-offset:2px;border-radius:12px}' +
    '#gip-faq30 .qn{flex:0 0 auto;min-width:30px;height:22px;border-radius:999px;background:#0F2A4A;color:#FDE68A;font:800 12px/22px monospace;text-align:center}#gip-faq30 .qb::after{content:"+";margin-left:auto;font-weight:900;color:#B45309}#gip-faq30 .qb[aria-expanded=true]::after{content:"−"}' +
    '#gip-faq30 .ab{padding:0 14px 14px 54px;font-size:14.5px;line-height:1.7;color:#334155}#gip-faq30 .ab[hidden]{display:none}#gip-faq30 .ab .fr{margin:0 0 8px}' +
    '#gip-faq30 .lk{position:relative;margin:0 0 10px;border-radius:10px;overflow:hidden}#gip-faq30 .lk p{margin:0;padding:8px 10px;filter:blur(5px);user-select:none;color:#64748b}#gip-faq30 .lk span{position:absolute;inset:0;display:grid;place-items:center;font-weight:800;color:#0F2A4A;background:rgba(248,250,252,.55)}' +
    '#gip-faq30 .pw{border:1px solid #0F2A4A;border-radius:10px;padding:10px;background:#f8fafc}#gip-faq30 .pw .r{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;font-size:13.5px}#gip-faq30 .pw .r b{font-size:17px;color:#0F2A4A}#gip-faq30 .pw .r small{color:#64748b}' +
    '#gip-faq30 .pw .m{display:flex;gap:4px;margin-bottom:8px}#gip-faq30 .pw .m label{flex:1;text-align:center;border:1px solid #cbd5e1;border-radius:7px;padding:6px 0;font-size:12.5px;cursor:pointer;background:#fff;color:#0F2A4A;position:relative}#gip-faq30 .pw .m input{position:absolute;opacity:0;pointer-events:none}#gip-faq30 .pw .m label:has(input:checked){background:#0F2A4A;color:#FDE68A;border-color:#0F2A4A;font-weight:800}' +
    '#gip-faq30 .pw a{display:block;text-align:center;background:#0F2A4A;color:#FDE68A;border-radius:8px;padding:10px 0;font-weight:800;text-decoration:none;font-size:14.5px}#gip-faq30 .pw a:hover{background:#163b66}#gip-faq30 .pw p{margin:6px 0 0;font-size:12px;color:#64748b;line-height:1.5}' +
    '#gip-faq30 .mo{display:block;margin:12px auto 0;border:1px solid #0F2A4A;background:#fff;color:#0F2A4A;border-radius:999px;padding:10px 22px;font:800 14.5px "Noto Sans KR",sans-serif;cursor:pointer}#gip-faq30.all .mo{display:none}' +
    '@media(max-width:760px){#gip-faq30 ol{grid-template-columns:1fr}#gip-faq30 .ab{padding-left:14px}}';

  var DATA = {}, cur = '';
  function render(sec, k) {
    cur = k; var list = DATA[k] || [], nm = NAME[k] || '';
    var h = '';
    list.slice(0, 30).forEach(function (it, i) {
      var id = 'gf-' + k + '-' + i;
      h += '<li' + (i >= 10 ? ' class="more"' : '') + '><button type="button" class="qb" aria-expanded="false" aria-controls="' + id + '"><span class="qn">Q' + (i + 1) + '</span><span>' + esc(it.q) + '</span></button><div class="ab" id="' + id + '" hidden data-i="' + i + '"></div></li>';
    });
    sec.querySelector('ol').innerHTML = h;
    sec.querySelector('.fh h2').textContent = nm + ' 이용자가 가장 궁금해하는 질문 30';
  }
  function answer(box, k, i) {
    var it = (DATA[k] || [])[i]; if (!it) return;
    var s = split(it.a), free = esc(s[0]), rest = s[1];
    var item = '[' + (NAME[k] || k) + '] Q' + (i + 1) + ' 전체 답변';
    var h = '<p class="fr">' + free + '</p>';
    if (rest) {
      h += '<div class="lk" aria-hidden="true"><p>' + esc(rest).slice(0, 140) + '…</p><span>🔒 전체 답변은 990원</span></div>' +
        '<div class="pw" role="group" aria-label="Q' + (i + 1) + ' 전체 답변 결제 창"><div class="r"><span>Q' + (i + 1) + ' 전체 답변 열기</span><b>990원 <small>부가세 별도</small></b></div>' +
        '<div class="m" role="radiogroup" aria-label="결제 수단"><label><input type="radio" name="gfm' + i + '" value="카드" checked>카드</label><label><input type="radio" name="gfm' + i + '" value="계좌이체">계좌이체</label><label><input type="radio" name="gfm' + i + '" value="간편결제">간편결제</label></div>' +
        '<a class="buy" href="#">990원 결제하기</a><p>결제(PG) 연결 전에는 사전 예약으로 접수되고, 결제가 열리면 전체 답변을 바로 보내 드립니다. 디지털 답변은 열람 후 환불되지 않습니다.</p></div>';
    }
    box.innerHTML = h;
    var buy = box.querySelector('a.buy');
    if (buy) {
      var upd = function () { var m = box.querySelector('input:checked'); buy.href = STORE + '&book=' + encodeURIComponent(item) + '&qty=1&pay=' + encodeURIComponent(m ? m.value : '카드') + '&price=' + PRICE + '&from=' + encodeURIComponent(host() + location.pathname); };
      [].forEach.call(box.querySelectorAll('input'), function (x) { x.addEventListener('change', upd); }); upd();
    }
  }
  function mount(ks) {
    if (D.getElementById('gip-faq30')) return;
    if (!D.getElementById('gip-faq30-css')) { var st = D.createElement('style'); st.id = 'gip-faq30-css'; st.textContent = CSS; D.head.appendChild(st); }
    var sec = D.createElement('section'); sec.id = 'gip-faq30'; sec.setAttribute('aria-labelledby', 'gip-faq30-h');
    sec.innerHTML = '<div class="fh"><div><small>GIP FAQ 30 · 꼭 필요한 정보</small><h2 id="gip-faq30-h"></h2><p>질문을 누르면 핵심 답이 바로 보입니다. 더 자세한 전체 답변은 질문마다 990원에 열 수 있습니다.</p></div></div>' +
      (ks.length > 1 ? '<div class="tb" role="group" aria-label="질문 묶음">' + ks.map(function (k, i) { return '<button type="button" data-k="' + k + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(NAME[k] || k) + '</button>'; }).join('') + '</div>' : '') +
      '<ol></ol><button type="button" class="mo">질문 30개 모두 보기</button>';
    var at = D.getElementById('gip-book5') || (function () { var f = D.querySelectorAll('body > footer, footer'); return f.length ? f[f.length - 1] : null; })();
    if (at && at.parentNode) at.parentNode.insertBefore(sec, at); else (D.querySelector('main') || D.body).appendChild(sec);
    render(sec, ks[0]);
    sec.addEventListener('click', function (e) {
      var b = e.target.closest('.qb');
      if (b) { var box = D.getElementById(b.getAttribute('aria-controls')), o = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!o)); box.hidden = o; if (!o && !box.innerHTML) answer(box, cur, +box.getAttribute('data-i')); return; }
      if (e.target.closest('.mo')) { sec.classList.add('all'); return; }
      var t = e.target.closest('.tb button');
      if (t) { [].forEach.call(sec.querySelectorAll('.tb button'), function (x) { x.setAttribute('aria-pressed', String(x === t)); }); sec.classList.remove('all'); render(sec, t.getAttribute('data-k')); }
    });
  }
  function go() {
    var ks = keys(); if (!ks.length) return;
    var left = ks.length;
    ks.forEach(function (k) {
      fetch(BASE + k + '.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : []; }).then(function (j) { DATA[k] = j; }).catch(function () { DATA[k] = []; }).then(function () {
        if (--left) return; var ok = ks.filter(function (k2) { return (DATA[k2] || []).length; }); if (ok.length) mount(ok);
      });
    });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { setTimeout(go, 1500); }); else setTimeout(go, 1500);
})();
