import json, html, sys
import os
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from data import G

R = os.path.abspath(os.path.join(HERE, '..', '..'))
ST = json.load(open(os.path.join(HERE, 'status.json')))
D = {}
for keys, home, co, grp, why, src, items in G:
    for k in keys:
        D.setdefault(k.split('#')[0] if k.startswith('bizauto') else k, []).append(
            {"home": home, "co": co, "grp": grp, "why": why, "src": src, "it": items, "st": {k2: v for k2, v in ST.get(home, {}).items()}})

# 상품 한눈에 패널 데이터 (products.py · analyze.py 결과)
import re as _re
try:
    _PO = json.load(open(os.path.join(HERE, 'products_out.json')))
except Exception:
    _PO = {"rows": [], "best": []}
import analyze as _AN
_URL = {}
for keys, home, *_ in G:
    k = keys[0]
    _URL[home] = ('https://' + k.replace('?', '/?p=')) if 'gip-reserve' in k else 'https://' + ('www.' + k if k.startswith('gipax.kr') else k)
PD = {}
for keys, home, *_ in G:
    items = [{"n": r["product"], "l": _re.sub(r'\s*[—-]?\s*모델은[^)]*', '', r["label"]).replace('()', '').strip(), "b": 1 if r["best"] else 0,
              "s": 1 if r["kind"] in ("B2B고가", "B2B중가", "B2B구독") else 0, "u": 1 if r["bill"] == "sub" else 0, "q": 1 if r["price"] == 0 else 0}
             for r in _PO["rows"] if r["home"] == home]
    if not items: continue
    pt = _AN.PARTNER.get(home)
    for k in keys:
        kk = k.split('#')[0] if k.startswith('bizauto') else k
        PD.setdefault(kk, []).append({"home": home, "it": items, "pt": pt, "pu": _URL.get(pt, '')})

js = r'''/* GIP 벤처 성장 엔진 10 — 24개 벤처기업 강점 → GIP 홈 1:1 적용 (2026-12-13)
   gip-shared.js 가 읽어 들입니다. 데이터 수정은 이 파일 한 곳. */
(function () {
  if (window.__gipGrowth) return; window.__gipGrowth = 1;
  var D = __DATA__;
  function key() {
    var h = location.hostname.replace(/^www\./, '').replace(/\.translate\.goog$/, '');
    var p = location.pathname.replace(/\/$/, '').replace(/\.html$/, '').replace(/\/index$/, '');
    var k = h + p;
    if (/gip-reserve/.test(p)) { var m = /[?&]p=([^&]+)/.exec(location.search); if (m) k += '?' + decodeURIComponent(m[1]); }
    return k;
  }
  function e(t) { return String(t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
  function css() {
    if (document.getElementById('gip-growth-css')) return;
    var st = document.createElement('style'); st.id = 'gip-growth-css';
    st.textContent = '.gip-growth{max-width:1060px;margin:32px auto 8px;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0f172a}' +
      '.gip-growth .gw{border:1px solid #dbe3ee;border-radius:18px;background:#fff;overflow:hidden;box-shadow:0 6px 24px rgba(15,42,74,.06)}' +
      '.gip-growth .gh{background:#0F2A4A;color:#fff;padding:18px 22px}' +
      '.gip-growth .gh small{display:block;color:#E8C76A;font-weight:800;letter-spacing:.12em;font-size:12px;margin-bottom:6px}' +
      '.gip-growth .gh h3{margin:0;font-size:21px;line-height:1.4;color:#fff}' +
      '.gip-growth .gh p{margin:8px 0 0;font-size:14.5px;line-height:1.6;color:#d7e1ef}' +
      '.gip-growth .gh .tag{display:inline-block;margin-top:10px;font-size:12.5px;background:rgba(232,199,106,.16);color:#F3DA97;border:1px solid rgba(232,199,106,.4);border-radius:999px;padding:3px 10px}' +
      '.gip-growth ol{list-style:none;margin:0;padding:16px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}' +
      '.gip-growth li{border:1px solid #e6ebf2;border-radius:12px;padding:12px 14px;background:#fafcff;display:flex;gap:10px;align-items:flex-start;min-width:0}' +
      '.gip-growth li .n{flex:0 0 26px;height:26px;border-radius:50%;background:#0F2A4A;color:#E8C76A;font-weight:900;font-size:13px;display:flex;align-items:center;justify-content:center}' +
      '.gip-growth li b{display:block;font-size:15px;line-height:1.45;color:#0F2A4A}' +
      '.gip-growth li span{display:block;font-size:14px;line-height:1.55;color:#334155;margin-top:3px;word-break:keep-all}' +
      '.gip-growth li span:before{content:"우리 적용 → ";color:#B45309;font-weight:800}' +
      '.gip-growth.cl li:nth-child(n+5){display:none}' +
      '.gip-growth .ft{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;padding:0 16px 16px}' +
      '.gip-growth .ft button{border:0;background:#E8C76A;color:#0F2A4A;font-weight:900;border-radius:999px;padding:9px 18px;font-size:14px;cursor:pointer;font-family:inherit}' +
      '.gip-growth .ft a{color:#1d4ed8;font-size:13.5px;font-weight:700}' +
      '.gip-growth .ft p{flex:1 1 100%;margin:0;font-size:12.5px;line-height:1.6;color:#64748b}' +
      '.gip-growth li.ok{border-color:#86efac;background:#f0fdf4}.gip-growth li em{display:inline-block;margin-top:5px;font-style:normal;font-size:12px;font-weight:800;border-radius:999px;padding:2px 8px;background:#e2e8f0;color:#475569}.gip-growth li.ok em{background:#16a34a;color:#fff}' +
      '.gip-growth .pg{display:flex;align-items:center;gap:10px;margin-top:12px;font-size:13px;color:#d7e1ef}.gip-growth .pg i{flex:1;height:8px;border-radius:99px;background:rgba(255,255,255,.18);overflow:hidden}.gip-growth .pg i b{display:block;height:100%;background:#E8C76A}' +
      '.gip-growth .mo{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 14px}.gip-growth .mo button,.gip-growth .mo a,.gip-growth .mo span{font:inherit;font-size:13.5px;font-weight:800;border-radius:999px;padding:8px 14px;border:1px solid #cbd5e1;background:#fff;color:#0F2A4A;cursor:pointer;text-decoration:none}.gip-growth .mo span{cursor:default;background:#fff7e6;border-color:#f3d48a;color:#92400e}' +
      '@media(max-width:640px){.gip-growth ol{grid-template-columns:1fr;padding:12px}.gip-growth .gh h3{font-size:18px}.gip-growth .gh{padding:16px}}';
    document.head.appendChild(st);
  }
  function streak(k) {
    try { var S = JSON.parse(localStorage.getItem('gipStreak') || '{}'), t = new Date(), td = t.getFullYear() + '-' + (t.getMonth() + 1) + '-' + t.getDate();
      var y = new Date(t - 864e5), yd = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate(), r = S[k] || { d: '', n: 0 };
      if (r.d !== td) { r.n = r.d === yd ? r.n + 1 : 1; r.d = td; S[k] = r; localStorage.setItem('gipStreak', JSON.stringify(S)); }
      return r.n; } catch (x) { return 0; }
  }
  function fixAlt() {  // 약점 전환: 빈 대체 글 채우기
    try { var im = document.querySelectorAll('img:not([alt]),img[alt=""]'); for (var i = 0; i < im.length; i++) { var a = im[i].closest('a'), t = (a && (a.getAttribute('aria-label') || a.title || a.innerText)) || im[i].title || ''; t = String(t).replace(/\s+/g, ' ').trim().slice(0, 60); if (t) im[i].setAttribute('alt', t); } } catch (x) {}
  }
  function guide() {  // 약점 전환: 첫 방문 길잡이
    if (document.getElementById('gw-guide') || !document.getElementById('gip-next')) return;
    var b = document.createElement('button'); b.id = 'gw-guide'; b.type = 'button'; b.textContent = '처음 오셨나요? 3단계 길잡이';
    b.style.cssText = 'position:fixed;left:12px;bottom:84px;z-index:9990;border:0;border-radius:999px;padding:9px 14px;background:#0F2A4A;color:#E8C76A;font:800 13px "Noto Sans KR",system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.2);cursor:pointer';
    b.addEventListener('click', function () { var n = document.getElementById('gip-next'); if (n) n.scrollIntoView({ behavior: 'smooth', block: 'center' }); b.remove(); try { localStorage.setItem('gwGuide', '1'); } catch (x) {} });
    try { if (localStorage.getItem('gwGuide')) return; } catch (x) {}
    document.body.appendChild(b); setTimeout(function () { if (b.parentNode) b.remove(); }, 20000);
  }
  function mo(d) {
    var n = streak(key());
    return '<div class="mo">' + (n > 1 ? '<span>🔥 ' + n + '일 연속 방문 중</span>' : '<span>오늘 첫 방문을 기록했어요</span>') +
      '<button type="button" data-gw="share">친구에게 ' + e(d.home) + ' 소개하기</button>' +
      '<a href="mailto:chochanwoo7114@gmail.com?subject=' + encodeURIComponent('[' + d.home + '] 바라는 점') + '">이 홈에 바라는 점 보내기</a>' +
      '<a href="https://chochanwoo7114-dot.github.io/gip-reserve/?p=' + encodeURIComponent(d.home.split(/[ (]/)[0]) + '" target="_blank" rel="noopener">사전 예약 우선권 받기</a>' +
      '<a href="mailto:chochanwoo7114@gmail.com?subject=' + encodeURIComponent('[' + d.home + '] 첫 후기') + '&body=' + encodeURIComponent('써 보신 솔직한 후기를 적어 주세요. 게시는 동의를 받은 뒤에만 합니다.') + '">첫 후기 주인공 되기</a></div>';
  }
  function bindShare(w, d) {
    var b = w.querySelector('[data-gw=share]'); if (!b) return;
    b.addEventListener('click', function () {
      var u = location.origin + location.pathname + (location.search ? location.search + '&' : '?') + 'ref=friend';
      var t = d.home + ' — GIP 패밀리 홈';
      if (navigator.share) { navigator.share({ title: t, url: u }).catch(function () {}); return; }
      try { navigator.clipboard.writeText(u).then(function () { b.textContent = '주소를 복사했어요. 친구에게 붙여 넣어 보내세요'; }); } catch (x) { prompt('이 주소를 복사해 보내세요', u); }
    });
  }
  function card(d, i) {
    var w = document.createElement('section'); w.className = 'gip-growth cl'; w.id = 'gip-growth' + (i ? '-' + i : '');
    var li = '';
    var st = d.st || {}, done = 0;
    for (var j = 0; j < d.it.length; j++) { var dt = st[String(j + 1)]; if (dt) done++;
      li += '<li class="' + (dt ? 'ok' : '') + '"><i class="n">' + (j + 1) + '</i><div><b>' + e(d.it[j][0]) + '</b><span>' + e(d.it[j][1]) + '</span><em>' + (dt ? '적용 완료 ' + e(dt.slice(5).replace('-', '/')) : '적용 예정 · 에이전트 협의 중') + '</em></div></li>'; }
    w.innerHTML = '<div class="gw"><div class="gh"><small>VENTURE GROWTH ENGINE 10</small><h3>' + e(d.co) + '의 성장 동력 10가지 → ' + e(d.home) + '에 이렇게 적용합니다</h3><p>' + e(d.why) + '</p><span class="tag">' + e(d.grp) + '</span>' + '<div class="pg"><span>적용 진행 ' + done + ' / 10</span><i><b style="width:' + (done * 10) + '%"></b></i></div></div>' +
      '<ol>' + li + '</ol>' + (i ? '' : mo(d)) + '<div class="ft"><button type="button" aria-expanded="false">10가지 모두 보기</button><a href="https://baroapp.kr/growth24/" target="_blank" rel="noopener">24개 벤처기업 × 30개 홈 전체 보기 →</a>' +
      '<p>공개된 보도·기업 자료를 바탕으로 GIP가 정리한 벤치마킹입니다. 해당 기업과 제휴·후원 관계가 아니며, 투자 권유가 아닙니다.' + (d.src ? ' <a href="' + e(d.src) + '" target="_blank" rel="noopener nofollow">근거 기사</a>' : '') + '</p></div></div>';
    bindShare(w, d);
    var b = w.querySelector('.ft button');
    b.addEventListener('click', function () { var c = w.classList.toggle('cl'); b.textContent = c ? '10가지 모두 보기' : '접기'; b.setAttribute('aria-expanded', c ? 'false' : 'true'); });
    return w;
  }
  function add() {
    var list = D[key()]; if (!list || document.getElementById('gip-growth')) return;
    css();
    var ref = document.getElementById('gip-next') || document.getElementById('gip-pdfx') || document.getElementById('gip-desk') || document.querySelector('nav.gip-family') || document.querySelector('footer');
    for (var i = 0; i < list.length; i++) { var c = card(list[i], i); if (ref && ref.parentNode) ref.parentNode.insertBefore(c, ref); else document.body.appendChild(c); }
    fixAlt(); guide(); prods();
    feats();
  }
  function prods() {  // 상품 한눈에 — 결제 개통 전 사전 예약·문의·견본 요청 창구 (2026-12-13)
    var L = PD[key()]; if (!L || document.getElementById('gip-prods')) return;
    var st = document.createElement('style'); st.textContent = '#gip-prods{max-width:1060px;margin:14px auto 8px;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif}#gip-prods .pw{border:1px solid #dbe3ee;border-radius:18px;background:#fff;padding:18px 18px 14px}#gip-prods h3{margin:0 0 4px;font-size:19px;color:#0F2A4A}#gip-prods .sb{margin:0 0 12px;font-size:13.5px;line-height:1.6;color:#475569}#gip-prods h4{margin:14px 0 8px;font-size:15px;color:#0F2A4A}#gip-prods ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#gip-prods li{border:1px solid #e6ebf2;border-radius:12px;padding:10px 12px;background:#fafcff;min-width:0}#gip-prods li b{display:block;font-size:14.5px;color:#0F2A4A;line-height:1.45}#gip-prods li i{font-style:normal;display:inline-block;margin-left:6px;font-size:11.5px;font-weight:800;background:#E8C76A;color:#0F2A4A;border-radius:999px;padding:1px 8px;vertical-align:1px}#gip-prods li small.sf{display:block;margin:-3px 0 7px;font-size:12px;font-weight:700;color:#166534}#gip-prods li span{display:block;font-size:13.5px;color:#334155;margin:3px 0 7px;word-break:keep-all}#gip-prods li a{display:inline-block;margin:0 6px 4px 0;font-size:12.5px;font-weight:800;border-radius:999px;padding:5px 11px;border:1px solid #cbd5e1;color:#0F2A4A;text-decoration:none;background:#fff}#gip-prods li a.r{background:#0F2A4A;color:#E8C76A;border-color:#0F2A4A}#gip-prods .pt{margin:12px 0 0;font-size:13.5px}#gip-prods .pt a{color:#1d4ed8;font-weight:800}#gip-prods .nt{margin:8px 0 0;font-size:12px;color:#64748b;line-height:1.6}#gip-prods.cl li.x{display:none}#gip-prods .tg{margin-top:10px;border:0;background:#E8C76A;color:#0F2A4A;font:900 14px inherit;font-family:inherit;border-radius:999px;padding:8px 16px;cursor:pointer}@media(max-width:640px){#gip-prods ul{grid-template-columns:1fr}}';
    document.head.appendChild(st);
    var R = 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=', M = 'mailto:news@dailypress.co.kr?subject=';
    var h = '', n = 0;
    for (var g = 0; g < L.length; g++) { var d = L[g]; h += (L.length > 1 ? '<h4>' + e(d.home) + '</h4>' : '') + '<ul>';
      var its = d.it.slice().sort(function (a, b) { return b.b - a.b; });
      for (var j = 0; j < its.length; j++) { var p = its[j]; n++;
        h += '<li' + (n > 4 ? ' class="x"' : '') + '><b>' + e(p.n) + (p.b ? '<i>추천</i>' : '') + '</b><span>' + e(p.q ? p.l + ' — 상담 때 가격·범위 안내' : p.l) + '</span>' + (p.u ? '<small class="sf">해지 언제든 · 위약금 없음 · 갱신 7일 전 알림</small>' : '') +
          '<a class="r" href="' + R + encodeURIComponent(p.n.split(/[(]/)[0].trim()) + '" target="_blank" rel="noopener">사전 예약(우선권)</a>' +
          '<a href="' + M + encodeURIComponent('[' + d.home + '] ' + p.n + ' 문의') + '">이 상품 문의</a>' +
          (p.s ? '<a href="' + M + encodeURIComponent('[' + d.home + '] ' + p.n + ' 견본 요청') + '&body=' + encodeURIComponent('업종과 원하는 결과물을 적어 주시면 견본을 먼저 보내 드립니다.') + '">견본 먼저 받기</a>' : '') + '</li>'; }
      h += '</ul>' + (d.pt && d.pu ? '<p class="pt">이 상품과 함께 많이 찾는 곳: <a href="' + e(d.pu) + '" target="_blank" rel="noopener">' + e(d.pt) + ' →</a></p>' : ''); }
    var w = document.createElement('section'); w.id = 'gip-prods'; if (n > 4) w.className = 'cl'; w.setAttribute('aria-label', '이 홈의 상품 한눈에');
    w.innerHTML = '<div class="pw"><h3>이 홈의 상품 한눈에 · ' + n + '개</h3><p class="sb">카드 결제는 개통 준비 중입니다. 지금 사전 예약하시면 개통 때 먼저 안내해 드리며, 확정 가격·포함 범위는 상담 때 문서로 안내합니다.</p>' + h +
      (n > 4 ? '<button type="button" class="tg" aria-expanded="false">상품 ' + n + '개 모두 보기</button>' : '') + '<p class="nt">가격은 이 홈페이지에 공개된 가격 그대로이며 표기된 부가세 기준을 따릅니다. 해지·환불 기준은 아래 \'구독·환불 안심 약속\'을 따릅니다. 문의: 02-783-3114 · news@dailypress.co.kr · 투자 관련 상품은 정보 제공·교육 목적이며 투자 권유가 아닙니다.</p></div>';
    var last = document.querySelectorAll('section.gip-growth'); last = last[last.length - 1];
    if (last && last.parentNode) last.parentNode.insertBefore(w, last.nextSibling);
    var tg = w.querySelector('.tg'); if (tg) tg.addEventListener('click', function () { var c = w.classList.toggle('cl'); tg.textContent = c ? '상품 ' + n + '개 모두 보기' : '접기'; tg.setAttribute('aria-expanded', c ? 'false' : 'true'); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(add, 160); }); else setTimeout(add, 160);
  /*__FEATURES__*/
})();
'''.replace('__DATA__', json.dumps(D, ensure_ascii=False)).replace('var D = ', 'var PD = ' + json.dumps(PD, ensure_ascii=False) + ';\n  var D = ', 1)
import glob
feat = ''
for f in sorted(glob.glob(os.path.join(HERE, 'features', '*.js'))):
    feat += '\n  /* ' + os.path.basename(f) + ' */\n  try { (function (K) {\n' + open(f).read() + '\n  })(key()); } catch (x) {}\n'
js = js.replace('  /*__FEATURES__*/\n})();\n', '  function feats() {\n' + feat + '  }\n})();\n')
open(R + '/shared/growth24.js', 'w').write(js)

# 전체 보기 페이지
rows = ''
for n, (keys, home, co, grp, why, src, items) in enumerate(G, 1):
    stt = ST.get(home, {})
    lis = ''.join('<li%s><b>%s</b><span>%s</span><em>%s</em></li>' % (' class="ok"' if stt.get(str(i)) else '', html.escape(a), html.escape(b), ('적용 완료 ' + stt[str(i)][5:].replace('-', '/')) if stt.get(str(i)) else '적용 예정') for i, (a, b) in enumerate(items, 1))
    done = len(stt)
    s = (' · <a href="%s" target="_blank" rel="noopener nofollow">근거 기사</a>' % html.escape(src)) if src else ''
    rows += ('<article class="c" id="g%d"><header><em>%02d</em><div><h2>%s <i>→</i> %s</h2><p class="g">%s%s · 적용 %d/10</p></div></header>'
             '<p class="w">%s</p><ol>%s</ol></article>') % (n, n, html.escape(co), html.escape(home), html.escape(grp), s, done, html.escape(why), lis)
toc = ''.join('<a href="#g%d"><b>%s</b><span>%s</span></a>' % (n, html.escape(g[2]), html.escape(g[1])) for n, g in enumerate(G, 1))
page = '''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>벤처 성장 엔진 10 · 24개 벤처기업 × GIP 30개 홈 | 바로앱</title>
<meta name="description" content="벤처기업협회 회장단·대표 유니콘 11곳·아정당 등 24개 벤처기업의 성장 동력 10가지를 GIP 30개 홈 중 30곳에 1:1로 적용한 벤치마킹 정리">
<link rel="canonical" href="https://baroapp.kr/growth24/">
<style>
*{box-sizing:border-box}body{margin:0;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0f172a;background:#f5f7fb;word-break:keep-all}
.hero{background:#0F2A4A;color:#fff;padding:48px 20px 40px}.hero .in,.wrap{max-width:1080px;margin:0 auto}
.hero small{color:#E8C76A;font-weight:900;letter-spacing:.14em}.hero h1{margin:10px 0 12px;font-size:32px;line-height:1.35}.hero p{margin:0;color:#d7e1ef;line-height:1.7;font-size:16px;max-width:760px}
.toc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:24px auto 8px;padding:0 16px;max-width:1080px}
.toc a{background:#fff;border:1px solid #dbe3ee;border-radius:12px;padding:10px 12px;text-decoration:none;color:#0F2A4A;min-width:0}.toc b{display:block;font-size:14px}.toc span{display:block;font-size:12.5px;color:#B45309;margin-top:2px}
.wrap{padding:8px 16px 48px}.c{background:#fff;border:1px solid #dbe3ee;border-radius:18px;padding:20px;margin:16px 0}
.c header{display:flex;gap:14px;align-items:flex-start}.c em{font-style:normal;font-weight:900;color:#E8C76A;background:#0F2A4A;border-radius:12px;padding:8px 10px;font-size:15px}
.c h2{margin:0;font-size:20px;line-height:1.4}.c h2 i{color:#B45309;font-style:normal}.c .g{margin:4px 0 0;font-size:13px;color:#64748b}.c .g a{color:#1d4ed8}
.c .w{margin:12px 0;line-height:1.7;color:#334155}.c ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;counter-reset:n}
.c li{counter-increment:n;border:1px solid #e6ebf2;background:#fafcff;border-radius:12px;padding:10px 12px}.c li b{display:block;font-size:14.5px;color:#0F2A4A}.c li b:before{content:counter(n) ". ";color:#B45309}
.c li span{display:block;font-size:13.5px;color:#334155;margin-top:3px;line-height:1.55}.c li em{display:inline-block;margin-top:5px;font-style:normal;font-size:12px;font-weight:800;border-radius:999px;padding:2px 8px;background:#e2e8f0;color:#475569}.c li.ok{background:#f0fdf4;border-color:#86efac}.c li.ok em{background:#16a34a;color:#fff}
.sys{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0}.sys div{background:#fff;border:1px solid #dbe3ee;border-radius:14px;padding:14px}.sys b{display:block;color:#0F2A4A;margin-bottom:4px}.sys p{margin:0;font-size:13.5px;line-height:1.6;color:#334155}
@media(max-width:760px){.sys{grid-template-columns:1fr}}
.c li span:before{content:"우리 적용 → ";color:#B45309;font-weight:800}
.note{font-size:13px;color:#64748b;line-height:1.7;background:#fff;border:1px dashed #cbd5e1;border-radius:12px;padding:14px 16px}
@media(max-width:760px){.toc{grid-template-columns:repeat(2,minmax(0,1fr))}.c ol{grid-template-columns:1fr}.hero h1{font-size:25px}}
</style></head><body>
<section class="hero"><div class="in"><small>VENTURE GROWTH ENGINE 10 · 2026-12-13</small>
<h1>24개 벤처기업의 성장 동력 240가지를<br>GIP 30개 홈 중 30곳에 1:1로 옮겼습니다</h1>
<p>벤처기업협회 회장단(회장사 컴투스·직전 회장사 인텔리안테크·부회장사 6곳), 신임 이사사 2곳, 한국 대표 유니콘 11곳, 생활서비스 중개 플랫폼 아정당, 벤처천억 성장 기업 콜로세움, 벤처 1세대 휴맥스에서 회사마다 강점 10가지를 뽑아 성격이 가장 닮은 우리 홈에 맞게 다시 가공했습니다. <a href="/growth24/100days/" style="color:#E8C76A;font-weight:800">→ 30개 홈 초격차 전략·100일 마케팅 작전 보기</a></p></div></section>
<nav class="toc">''' + toc + '''</nav>
<main class="wrap"><h2 style="margin:18px 0 0;font-size:22px">유니콘 생태계로 가는 GIP 성장 시스템</h2><div class="sys">
<div><b>① 홈별 1:1 성장 엔진</b><p>홈마다 닮은 벤처기업 1곳의 강점 10가지를 우리 방식으로 바꿔 적용합니다. 지금까지 적용 완료 ''' + str(sum(len(v) for k,v in ST.items() if not k.startswith('_') and not k.startswith('독자:'))) + ''' / 240.</p></div>
<div><b>② 매일 에이전트 협의체</b><p>홈마다 전담 에이전트가 있고, 매일 3개 홈 에이전트가 모여 다음 항목을 정해 실제 기능으로 올립니다. 8일이면 짝을 이룬 홈 전체가 한 바퀴 돕니다.</p></div>
<div><b>③ 공통 모멘텀 도구</b><p>30개 홈 모두에 연속 방문 기록·친구에게 소개하기·바라는 점 보내기를 넣었습니다. 좋은 기능은 다른 홈에도 퍼뜨립니다.</p></div></div>''' + rows + '''
<p class="note">공개된 보도·기업 자료를 바탕으로 GIP가 정리한 벤치마킹이며, 각 기업과 제휴·후원 관계가 아닙니다. 수치는 근거 기사에 나온 것만 적었고, 투자 권유가 아닙니다. 벤처기업협회 부회장사 전체 명단은 협회가 공개한 보도자료로 확인된 곳만 넣었습니다.</p>
</main><script src="https://baroapp.kr/shared/gip-shared.js?v=26" defer></script></body></html>'''
import os
os.makedirs(R + '/growth24', exist_ok=True)
open(R + '/growth24/index.html', 'w').write(page)

md = ['# 벤처 성장 엔진 10 — 24개 벤처기업 × GIP 30개 홈 (2026-12-13)\n']
for n, (keys, home, co, grp, why, src, items) in enumerate(G, 1):
    md.append('## %02d. %s → %s\n- 구분: %s\n- 짝을 지은 이유: %s\n- 근거: %s\n' % (n, co, home, grp, why, src or '공개 기업 정보(일반 알려진 사업 모델)'))
    for i, (a, b) in enumerate(items, 1): md.append('%d. **%s** → %s' % (i, a, b))
    md.append('')
open(os.path.join(HERE, 'GIP_벤처성장엔진10_24x24.md'), 'w').write('\n'.join(md))
print(len(D), 'keys', os.path.getsize(R + '/shared/growth24.js'))
