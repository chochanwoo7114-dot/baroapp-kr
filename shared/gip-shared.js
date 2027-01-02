/* 2026-12-21 대표 지시: 결제사(토스) 심사 기간 동안 삶의 신호(사주) 바로가기 숨김 — 다시 보이려면 HIDE_LS=false */
(function(){
  var HIDE_LS = true;
  if (!HIDE_LS || /\/lifesignal(\/|$)/.test(location.pathname)) return;
  var css = 'a[href*="/lifesignal"],li:has(> a[href*="/lifesignal"]),#gip-saju{display:none!important}';
  function addCss(){ if (document.getElementById('gip-hide-ls')) return; var st=document.createElement('style'); st.id='gip-hide-ls'; st.textContent=css; (document.head||document.documentElement).appendChild(st); }
  function sweep(){ addCss(); var as=document.querySelectorAll('a[href*="/lifesignal"]'); for (var i=0;i<as.length;i++){ var a=as[i], li=a.closest('li'); (li && li.querySelectorAll('a').length===1 ? li : a).style.setProperty('display','none','important'); } }
  addCss();
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', sweep); else sweep();
  try { new MutationObserver(function(){ sweep(); }).observe(document.documentElement,{childList:true,subtree:true}); } catch(e){}
})();
/* gip-bubble: 홈별 지원금 안내 말풍선 + 협찬 문의 (본문 삽입형, 2026-12-15) */
(function(){
  if (/(^|\.)claude\.ai$|claudeusercontent|anthropic/.test(location.hostname)) return;
  var H=location.hostname.replace(/^www\./,''),P=location.pathname,Q=decodeURIComponent(location.search||'');
  var PF='https://policyfund.co.kr/',BJ='https://bojo24.co.kr/';
  var T={
    biz:['AI·디지털 전환을 준비하는 회사라면','정부는 매년 중소기업 AI·클라우드·데이터 바우처 사업을 공고합니다. 우리 회사가 받을 수 있는 사업을 정책자금 길잡이에서 먼저 찾아보세요.',PF,'우리 회사 지원 사업 찾기'],
    sec:['보안 투자, 혼자 다 내지 마세요','KISA 등 공공기관의 중소기업 정보보호 지원 사업을 활용하면 진단·솔루션 비용 일부를 지원받을 수 있습니다. 대상·비율은 해마다 공고로 정해집니다.','https://gipguard.kr/#gg-pledge','보안 지원 사업 보기'],
    exp:['해외 고객을 만나는 회사라면','KOTRA 수출바우처처럼 통번역·해외 홍보·마케팅 비용을 지원하는 사업이 있습니다. 공고 시기와 조건을 정책자금 길잡이에서 확인하세요.',PF,'수출 지원 사업 찾기'],
    solo:['혼자 일하는 사장님이라면','소상공인시장진흥공단의 정책자금·교육·컨설팅 지원 사업이 매년 열립니다. 업종과 매출에 맞는 사업을 골라 보세요.',PF,'사장님 지원 사업 찾기'],
    fam:['우리 가족이 받을 수 있는 지원금','아동·청년·부모·어르신 지원금은 신청해야 받는 것이 많습니다. 보조24에서 우리 가족 조건으로 받을 수 있는 혜택부터 확인하세요.',BJ,'우리 가족 혜택 찾기'],
    cre:['창작·콘텐츠로 일한다면','한국콘텐츠진흥원 등에서 창작·제작·사업화 지원 사업을 공고합니다. 개인은 보조24, 회사는 정책자금 길잡이에서 조건을 확인하세요.',PF,'콘텐츠 지원 사업 찾기'],
    inv:['투자보다 먼저 챙길 공짜 돈','사업을 하신다면 갚지 않아도 되는 정부 지원 사업부터 확인하세요. 융자·보증·바우처를 한곳에서 찾을 수 있습니다.',PF,'정책자금 찾기'],
    pf:['놓치기 쉬운 개인 혜택도 함께','회사 지원 사업과 별도로, 대표님과 가족이 받을 수 있는 개인·가구 지원금이 있습니다. 보조24에서 함께 확인하세요.',BJ,'개인·가구 혜택 찾기'],
    bj:['사업을 하신다면 회사 지원 사업도','개인 혜택과 별도로, 사업자는 정책자금·바우처·보증 지원을 받을 수 있습니다. 정책자금 길잡이에서 업종별로 찾아보세요.',PF,'회사 지원 사업 찾기']
  };
  var k=null;
  if(/gipguard\.kr$/.test(H))k='sec';
  else if(/bojo24\.co\.kr$/.test(H))k='bj';
  else if(/policyfund\.co\.kr$/.test(H))k='pf';
  else if(/kidsmoneyai\.com$/.test(H))k='fam';
  else if(/bizauto\.co\.kr$|matgimai\.com$/.test(H))k='biz';
  else if(/intelcore\.kr$/.test(H))k=/\/solo\//.test(P)?'solo':'inv';
  else if(/newsengineai\.com$|globalinvestpartner\.com$/.test(H))k='inv';
  else if(/baroapp\.kr$/.test(H))k='fam';
  else if(/gipax\.kr$/.test(H)){ if(/meditour|kbeauty|dub/.test(P))k='exp'; else if(/content|creator|lifesignal/.test(P))k=/lifesignal/.test(P)?'fam':'cre'; else k='biz'; }
  else if(/github\.io$/.test(H)&&/gip-reserve/.test(P))k=/이북|ebook/i.test(Q)?'cre':'inv';
  if(!k)return;
  var t=T[k],SP='mailto:news@dailypress.co.kr?subject='+encodeURIComponent('[말풍선 협찬 문의] '+(document.title||H).slice(0,40))+'&body='+encodeURIComponent('회사명:\n담당자·연락처:\n협찬하고 싶은 홈페이지: '+H+P+'\n원하는 문구·기간:');
  function build(){
    if(document.getElementById('gip-bubble'))return;
    var st=document.createElement('style');st.id='gip-bubble-css';
    st.textContent='#gip-bubble{max-width:1100px;margin:22px auto;padding:0 16px;display:flex;gap:12px;align-items:flex-start;font:500 15px/1.6 "Noto Sans KR",system-ui,sans-serif;color:#0f1b33}#gip-bubble .gb-av{flex:none;width:48px;height:48px;border-radius:50%;background:#ffcf4a;display:flex;align-items:center;justify-content:center;font-size:26px;box-shadow:0 4px 10px rgba(0,0,0,.12)}#gip-bubble .gb-b{position:relative;flex:1;background:#fff;border:2px solid #0f2147;border-radius:18px;padding:14px 16px}#gip-bubble .gb-b:before{content:"";position:absolute;left:-11px;top:16px;border:10px solid transparent;border-right-color:#0f2147;border-left:0}#gip-bubble .gb-b:after{content:"";position:absolute;left:-7px;top:18px;border:8px solid transparent;border-right-color:#fff;border-left:0}#gip-bubble b{display:block;font-size:16.5px;margin-bottom:2px}#gip-bubble p{margin:0 0 8px;color:#334155}#gip-bubble .gb-r{display:flex;flex-wrap:wrap;gap:8px;align-items:center}#gip-bubble a.gb-go{display:inline-flex;align-items:center;min-height:44px;padding:8px 14px;border-radius:12px;background:#0f2147;color:#fff;font-weight:800;text-decoration:none}#gip-bubble a.gb-sp{display:inline-flex;align-items:center;min-height:44px;padding:8px 12px;border-radius:12px;border:1px dashed #94a3b8;color:#475569;font-size:13.5px;text-decoration:none}#gip-bubble small{display:block;margin-top:6px;font-size:12px;color:#64748b}';
    document.head.appendChild(st);
    var d=document.createElement('aside');d.id='gip-bubble';d.setAttribute('aria-label','지원금 안내 말풍선');
    d.innerHTML='<div class="gb-av" aria-hidden="true">💬</div><div class="gb-b"><b>'+t[0]+'</b><p>'+t[1]+'</p><div class="gb-r"><a class="gb-go" href="'+t[2]+'">'+t[3]+' →</a><a class="gb-sp" href="'+SP+'">이 말풍선 자리 협찬 문의 · 02-783-7373</a></div><small>지원 대상·금액·기간은 각 기관 공고가 기준입니다. GIP는 신청을 대신 약속하지 않습니다.</small></div>';
    var secs=document.querySelectorAll('main section, body > section, body > div > section'),anchor=null;
    for(var i=0;i<secs.length;i++){var r=secs[i].getBoundingClientRect();if(secs[i].offsetHeight>150&&r.top+window.scrollY>40){anchor=secs[i];break}}
    var ab=function(e){return e.getBoundingClientRect().top+window.scrollY};
    if(!anchor||ab(anchor)>3500){var h1=document.querySelector('h1');var hs=h1&&h1.closest('section,header,main>div,body>div');if(hs&&hs.offsetHeight>0&&ab(hs)<3500)anchor=hs}
    if(anchor&&anchor.parentNode&&anchor.tagName!=='MAIN'&&anchor!==document.body)anchor.parentNode.insertBefore(d,anchor.nextSibling);
    else{var f=document.querySelector('footer');(f&&f.parentNode)?f.parentNode.insertBefore(d,f):document.body.appendChild(d)}
  }
  if(document.readyState==='complete')setTimeout(build,600);else window.addEventListener('load',function(){setTimeout(build,600)});
})();

/* gip-saveas 2026-12-15: 모든 문서 내려받기에 '다른 이름으로 저장' — 파일 이름을 바꾸고, 지원 브라우저(PC 크롬·엣지)에서는 저장 위치까지 고르게 함 */
(function () {
  if (window.__gipSaveAs) return; window.__gipSaveAs = 1;
  try {
    var A = HTMLAnchorElement.prototype, origClick = A.click, bypass = false;
    var origRevoke = URL.revokeObjectURL && URL.revokeObjectURL.bind(URL);
    if (origRevoke) URL.revokeObjectURL = function (u) { setTimeout(function () { origRevoke(u); }, 180000); };
    var MIME = { pdf: 'application/pdf', txt: 'text/plain', csv: 'text/csv', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', ics: 'text/calendar', srt: 'text/plain', html: 'text/html', json: 'application/json', mp4: 'video/mp4', webm: 'video/webm', zip: 'application/zip', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', md: 'text/markdown', svg: 'image/svg+xml', wav: 'audio/wav', mp3: 'audio/mpeg' };
    function extOf(n) { var m = /\.([A-Za-z0-9]{1,5})$/.exec(n || ''); return m ? m[1].toLowerCase() : ''; }
    function clean(n, ext) {
      n = String(n || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);
      if (!n) n = '문서';
      if (ext && extOf(n) !== ext) n += '.' + ext;
      return n;
    }
    function plainDownload(href, name) {
      bypass = true;
      try { var b = document.createElement('a'); b.href = href; b.download = name; b.style.display = 'none'; (document.body || document.documentElement).appendChild(b); origClick.call(b); setTimeout(function () { b.remove(); }, 1000); }
      finally { bypass = false; }
    }
    function toast(t) {
      var d = document.createElement('div'); d.textContent = t;
      d.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1d2b44;color:#fff;padding:10px 16px;border-radius:10px;font:14px/1.4 sans-serif;z-index:2147483647;box-shadow:0 6px 20px rgba(0,0,0,.25);max-width:90vw';
      document.body.appendChild(d); setTimeout(function () { d.remove(); }, 3500);
    }
    function dialog(href, name) {
      var ext = extOf(name), blobP = null;
      try { blobP = fetch(href).then(function (r) { return r.blob(); }); blobP.catch(function () {}); } catch (e) {}
      var canPick = typeof window.showSaveFilePicker === 'function' && window.isSecureContext && window.top === window;
      var w = document.createElement('div'); w.id = 'gip-saveas';
      w.innerHTML = '<div style="background:#fff;color:#14213d;border-radius:14px;padding:20px;width:min(440px,92vw);box-shadow:0 12px 40px rgba(0,0,0,.3);font:15px/1.5 sans-serif">' +
        '<div style="font-weight:700;font-size:17px;margin-bottom:6px">다른 이름으로 저장</div>' +
        '<div style="font-size:13px;color:#555;margin-bottom:10px">파일 이름을 바꿀 수 있습니다.' + (canPick ? ' 저장을 누르면 저장할 폴더도 고를 수 있습니다.' : '') + '</div>' +
        '<input id="gip-saveas-name" type="text" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #b8c2d6;border-radius:8px;font-size:15px" />' +
        '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap">' +
        '<button type="button" data-k="cancel" style="padding:9px 14px;border:1px solid #b8c2d6;background:#fff;border-radius:8px;cursor:pointer;font-size:14px">취소</button>' +
        '<button type="button" data-k="quick" style="padding:9px 14px;border:1px solid #b8c2d6;background:#f3f6fb;border-radius:8px;cursor:pointer;font-size:14px">원래 이름으로 저장</button>' +
        '<button type="button" data-k="save" style="padding:9px 16px;border:0;background:#1d4ed8;color:#fff;border-radius:8px;cursor:pointer;font-weight:700;font-size:14px">' + (canPick ? '저장 위치 고르고 저장' : '이 이름으로 저장') + '</button></div></div>';
      w.style.cssText = 'position:fixed;inset:0;background:rgba(10,20,40,.45);display:flex;align-items:center;justify-content:center;z-index:2147483646';
      document.body.appendChild(w);
      var inp = w.querySelector('#gip-saveas-name'); inp.value = name;
      try { var dot = ext ? name.length - ext.length - 1 : name.length; inp.focus(); inp.setSelectionRange(0, dot); } catch (e) {}
      function close() { w.remove(); document.removeEventListener('keydown', onKey, true); }
      function onKey(e) { if (e.key === 'Escape') { close(); } else if (e.key === 'Enter' && document.activeElement === inp) { e.preventDefault(); go(); } }
      document.addEventListener('keydown', onKey, true);
      async function go() {
        var nn = clean(inp.value, ext); close();
        if (canPick) {
          try {
            var opt = { suggestedName: nn };
            if (ext && MIME[ext]) { var acc = {}; acc[MIME[ext]] = ['.' + ext]; opt.types = [{ description: ext.toUpperCase() + ' 파일', accept: acc }]; }
            var h = await window.showSaveFilePicker(opt);
            var blob = await (blobP || fetch(href).then(function (r) { return r.blob(); }));
            var ws = await h.createWritable(); await ws.write(blob); await ws.close();
            toast('저장했습니다: ' + h.name); return;
          } catch (e) { if (e && e.name === 'AbortError') return; }
        }
        plainDownload(href, nn); toast('내려받기를 시작했습니다: ' + nn);
      }
      w.addEventListener('click', function (e) {
        var k = e.target && e.target.getAttribute && e.target.getAttribute('data-k');
        if (e.target === w || k === 'cancel') close();
        else if (k === 'quick') { close(); plainDownload(href, name); }
        else if (k === 'save') go();
      });
    }
    function wants(a) {
      if (bypass || !a || !a.hasAttribute || !a.hasAttribute('download') || a.hasAttribute('data-no-saveas')) return false;
      var h = a.getAttribute('href') || ''; if (!h || h.charAt(0) === '#' || /^(javascript|mailto|tel):/i.test(h)) return false;
      return true;
    }
    function nameOf(a) { var n = a.getAttribute('download'); if (!n) { try { n = decodeURIComponent((new URL(a.href)).pathname.split('/').pop()); } catch (e) {} } return n || '문서'; }
    A.click = function () { if (wants(this) && document.body) { dialog(this.href, nameOf(this)); return; } return origClick.apply(this, arguments); };
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button > 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest && e.target.closest('a[download]');
      if (!wants(a)) return;
      e.preventDefault(); e.stopPropagation(); dialog(a.href, nameOf(a));
    }, true);
  } catch (e) {}
})();
/* gip-mk-card 2026-12-15: 40개 홈 마케팅 전용 에이전트(MK-01~24) 아침 회의 결과 — '오늘의 제안' 카드 */
(function () {
  try {
    if (/(^|\.)claude\.ai$|claudeusercontent/.test(location.hostname)) return;
    var d = new Date(Date.now() + 9 * 3600e3), stamp = '' + d.getUTCFullYear() + (d.getUTCMonth() + 1) + d.getUTCDate();
    function here() { return location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/$/, '').replace(/\.html$/, '').replace(/\/index$/, ''); }
    function keys() { var h = here(), L = []; if (/gip-reserve/.test(h)) { var p = ''; try { p = new URLSearchParams(location.search).get('p') || ''; } catch (e) {} L.push('gip-reserve?p=' + p); } else L.push(h); if (h === 'bizauto.co.kr') L.push('bizauto.co.kr#webmall'); return L; }
    function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function render() {
      var M = window.GIP_MK; if (!M || !M.items || document.getElementById('gip-mk')) return;
      var cards = keys().map(function (k) { return M.items[k]; }).filter(Boolean); if (!cards.length) return;
      var box = document.createElement('section'); box.id = 'gip-mk'; box.setAttribute('aria-label', '오늘의 제안');
      box.innerHTML = cards.map(function (c) { return '<div class="gmk-c"><span class="gmk-k">오늘의 제안 · ' + esc(M.date || '') + '</span><b>' + esc(c.head) + '</b><p>' + esc(c.body) + '</p><a href="' + esc(c.href) + '"' + (/^https?:/.test(c.href) && c.href.indexOf(location.hostname) < 0 ? ' target="_blank" rel="noopener"' : '') + '>' + esc(c.cta) + ' →</a></div>'; }).join('');
      var st = document.createElement('style'); st.id = 'gmk-css';
      st.textContent = '#gip-mk{max-width:1100px;margin:18px auto;padding:0 14px;display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));box-sizing:border-box}#gip-mk .gmk-c{border:2px solid #FCD34D;border-radius:16px;padding:14px 16px;background:#FFFBEB;color:#1F2937;font:15px/1.55 system-ui,"Noto Sans KR",sans-serif}#gip-mk .gmk-k{display:block;font-size:12px;font-weight:800;color:#92400E;letter-spacing:.02em}#gip-mk b{display:block;font-size:18px;margin:3px 0 2px;color:#111827}#gip-mk p{margin:0 0 8px}#gip-mk a{display:inline-block;min-height:40px;line-height:40px;padding:0 14px;border-radius:999px;background:#0F2A4A;color:#fff!important;font-weight:800;text-decoration:none}@media print{#gip-mk{display:none}}';
      document.head.appendChild(st);
      var Y = function (el) { return el.getBoundingClientRect().top + window.scrollY; };
      var tops = [].slice.call(document.querySelectorAll('section, main > *, body > div > *, .hero, [class*=hero]')).filter(function (el) { var r = el.getBoundingClientRect(), cs = getComputedStyle(el); if (r.height < 160 || r.height > window.innerHeight * 2.2 || r.width < 300 || cs.position === 'fixed' || cs.position === 'sticky') return false; if (/gbw|gip-|gmk/.test(String(el.className) + ' ' + el.id) || el.closest('#gip-desk,.gbw,#gip-mk,nav,footer,form,dialog')) return false; var t = Y(el); return t < 1400 && t + r.height > 200; });
      tops.sort(function (a, b) { return Y(a) - Y(b); });
      var at = tops.filter(function (el) { return !tops.some(function (o) { return o !== el && o.contains(el); }); })[0];
      if (at && at.parentNode) at.parentNode.insertBefore(box, at.nextSibling); else document.body.insertBefore(box, document.body.firstChild);
    }
    function go() { return; if (window.GIP_MK) return render(); var s = document.createElement('script'); s.src = 'https://baroapp.kr/shared/mk_today.js?d=' + stamp; s.async = true; s.onload = render; document.head.appendChild(s); }
    if (document.readyState === 'complete') setTimeout(go, 300); else window.addEventListener('load', function () { setTimeout(go, 300); });
  } catch (e) {}
})();
/* gip-artifact-fix 2026-12-15: 라이브 사이트에 남은 비공개 아티팩트 주소(claude.ai/artifact/…)를 공개 주소로 바꿈 — 방문자에게 '열리지 않는 링크' 차단 */
(function () {
  try {
    if (/(^|\.)claude\.ai$|claudeusercontent|anthropic/.test(location.hostname)) return;
    var GX = 'https://www.gipax.kr/', RS = 'https://chochanwoo7114-dot.github.io/gip-reserve/?p=';
    var MAP = {
      NBEZVY52RT71vLNz52GvbE: 'https://intelcore.kr/', SyqczcMPmX463t22anigJk: 'https://intelcore.kr/qlens', DCtFWyqe3bGytjfkjqtAfF: 'https://intelcore.kr/',
      Er8LbwBx1rW4Tz8nk9esYH: 'https://intelcore.kr/#megasector', Hn4ZKMk9NdzGkQcsekxUkg: 'https://intelcore.kr/solo/',
      EL8ejigBdkkhW5iPkJ7Wzi: GX + 'lens', JNM8QfZoCQX53LFcncN7Nz: GX + 'crew', DBAPS7nrXiUKLhEPkgBxxU: GX + 'vibe', '7V3zP4fBj2JuZNYR2fQw5X': GX + 'agentops',
      CT6nhTj9169WdYqw4rUdns: GX + 'd2c', QBigPzUV3pnPXKqtxHgEfF: GX + 'saas', '4gxmxYVyvyHAtTpMHmd9ey': GX + 'agentbuild', ESvd5eiE5ubgEsBmT2QZ4o: GX + 'creator',
      CL5hYTNGzbsk1db6M9SYhE: GX + 'content', '4RmyBQww7FPG7nJfAm8AfC': GX + 'niche', TgWnBLQfi6399LEz85yqrE: GX, VkHuq26A8qzm6vszshmUes: GX + 'lifesignal/',
      '3NRzjrmzp3uVRibjnZRqpx': 'https://policyfund.co.kr/', L38ugDAN1xZ1exoxHfHh9q: 'https://policyfund.co.kr/', GGWni5NLJDhY9iN34hRkLT: 'https://bizauto.co.kr/',
      BypPEgzBNZU6rdFTNUyiBo: 'https://kidsmoneyai.com/', TSKRkhbGAuaSmudGQLdWWs: 'https://globalinvestpartner.com/', '4VN7HrRw3gjBgKzox1kfQb': 'https://globalinvestpartner.com/',
      '7AdFCWWw9uUgFDaF1eFsCa': 'https://globalinvestpartner.com/', '3Q9YxT5xZ1QKiZoEEKVoDX': 'https://newsengineai.com/', XH4vV2QZuALR3wDYRag287: 'https://www.fingame.kr/',
      Biugd9fxJLiFse27uyTizg: RS + encodeURIComponent('마이이북스토어'), Cqc4brbmRMkj97FH5u68vx: RS + 'ALL-ACCESS', '2RxEoZTffwt3Xv5oRQw91p': 'https://www.thedailymoney.com/'
    };
    var HOME = 'https://globalinvestpartner.com/';
    function fix(a) {
      var h = a.getAttribute('href') || ''; var m = h.match(/^https?:\/\/claude\.ai\/artifact\/([A-Za-z0-9]+)/); if (!m) return;
      var id = m[1];
      if (id === 'ADW89bY5eziivSSdGZ3wYZ') { // 배너 보관함 → 그 자리 배너 이미지 내려받기
        var fig = a.closest('figure'), img = fig && fig.querySelector('img');
        if (img) { a.setAttribute('href', img.getAttribute('src')); a.setAttribute('download', ''); a.removeAttribute('target'); return; }
        var sec = a.closest('section,[id]'); a.setAttribute('href', sec && sec.id ? '#' + sec.id : '#'); a.removeAttribute('target'); a.textContent = a.textContent.replace(/\s*\(배너 보관함\)/, ''); return;
      }
      a.setAttribute('href', MAP[id] || HOME);
    }
    function run(root) { var L = (root || document).querySelectorAll ? (root || document).querySelectorAll('a[href*="claude.ai/artifact/"]') : []; for (var i = 0; i < L.length; i++) fix(L[i]); }
    function go() { run(document); try { new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) for (var j = 0; j < ms[i].addedNodes.length; j++) { var n = ms[i].addedNodes[j]; if (n.nodeType === 1) { if (n.matches && n.matches('a[href*="claude.ai/artifact/"]')) fix(n); run(n); } } }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {} }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href*="claude.ai/artifact/"]'); if (a) fix(a); }, true);
  } catch (e) {}
})();
/* GIP 공통 레이어 — 40개 홈페이지가 모두 이 파일 하나를 읽습니다.
   여기를 고치면 40곳이 동시에 바뀝니다.
   v1.43 2026-12-19: 터치 영역 24px 보강 — 보조24·보안관·뷰티수출관·다국어 영상·예약센터의 상품 목록 링크(23px) 최소 높이 24px
   v1.42 2026-12-18: 세무도움(gipax.kr/tax) 패밀리 30번째 추가 — 우측 배너·본문 5개 묶음·하단 목록 자동 반영 (호스팅: https://baroapp.kr/shared/gip-shared.js)
   v1.24 2026-12-16: 소비자 안내 데스크·지주 첫 화면 40곳 배너 글자 잘림 해결(1280px에서 칸 52px·10곳, 73px·2곳 잘림 → 8칸×3줄, 단어 단위 줄바꿈)
   v1.23 2026-12-16: 40개 홈 하단에 국회일보사 어워즈 추천 공고 상자 노출(gip-hub.js v1.9)
   v1.22 2026-12-16: '24개국 언어로 보기' 위 흰 줄에 롤링 안내(홈 소개 문구 + 국회일보사 어워즈 공고) 추가(gip-hub.js v1.8)
   v1.21 2026-12-14: 국기·언어 번역을 페이지 안 번역으로 교체(translate.goog 지역 차단 해결)
   v1.20 2026-12-14: 인텔코어 「도움이 됐다면」 상자 → INTELCORE·운칠기삼·오늘의 일진 문구
   v1.19 2026-12-14: 홈 안 책 소개를 대표 도서 5권(같은 크기 표지 5개 + 표지 폭 책 설명·결제 창)으로 확장(gip-hub.js v1.6)
   v1.14 2026-12-13: 홈 안 책 소개는 『AI 활용해야 살아남는다』 1권만, 나머지는 BOOK STORE 링크(gip-hub.js v1.1)
   v1.13 2026-12-13: 'GIP 한눈 메뉴'(shared/gip-hub.js) — 공통 상자(상품·패밀리·함께 키우기·안내 데스크)를 위쪽 메뉴 안으로 통합, 우측 레일 기본 접힘
   v1.12 2026-12-13: 소비자 안내 데스크에 '구독·환불 안심 약속' 6가지(해지·사전 안내·갱신 알림·청약철회·불만 접수·1372)
   v1.11 2026-12-13: 소비자 안내 데스크에 연락처 7개(대표전화 2·상품개발실·제휴·소비자 불만·해외 협력·이메일) 추가
   v1.10 2026-12-13: 소비자 안내 데스크 안 배너 30% 축소(높이 84→59px, 마크 36→25px, 줄 폭 70%)
   v1.9 2026-12-13: 큰 박스 맨 위(무료 진단 줄은 그 밑), 상하 빈 간격 3cm 이하, 하단 빨간 「삶의 신호 가서 내 사주 보기」, 바로앱 상자 데스크 위로
   v1.8 2026-12-13: 공통 하단 「GIP 패밀리 소비자 안내 데스크」(마크+로고·작은 배너 12×2·지팍스 판매·운영), 우측 흰 레일 접힘 상태도 40곳 모두 노출, GIP 지주 무료 도구 상자 밑 배너 12×2
   v1.7 2026-12-12: 25번째 패밀리 「한류지금 HALLYU NOW · KOREA ON.art」(gipax.kr/kwave) 추가 — 도메인 후보 koreaon.art(.net 등록 불가) — 띠·하단 안내 박스·우측 레일 모두
   v1 2026-12-08: 24개국 언어 선택(번역 연결) + 상단 패밀리 띠 40곳 동기화
   v1.1 2026-12-08: 우측 '긴급 보안 경보' 카드
   v1.2 2026-12-08: 우측 카드 → GIP GUARD CORE 자체 방화벽 홍보(gipax.kr/guard#gg-core)
   v1.3 2026-12-08: GIP GUARD 전용 도메인 이전 → 링크 https://gipguard.kr/#gg-core
   v1.4~1.6 2026-12-08: 바탕색 패밀리 배너 40곳 공통 목록(GIP 지주·Q-LENS·바로앱·핀게임 추가, 보안관 중복 제외) — 본문 배너 + 우측 레일 40곳 동일, 클릭 시 해당 홈페이지 이동 */
(function () {
  /* v1.21 2026-12-14: 국기·언어 번역 — translate.goog 주소(한국 등 일부 지역에서 '이 지역에서 사용 불가'로 막힘) 대신
     같은 페이지 안에서 바로 번역(구글 웹사이트 번역기). 고른 언어는 쿠키로 기억 → 같은 도메인 다른 페이지도 자동 번역. 한국어=원문 복귀 */
  window.GIPTR = window.GIPTR || (function () {
    var D = document, LS = ['en','ja','zh-CN','zh-TW','hi','de','fr','it','es','vi','id','th','pt','ar'];
    function root() { var h = location.hostname, p = h.split('.'); if (p.length > 2 && /^(co|or|go|ne|ac)$/.test(p[p.length - 2])) return p.slice(-3).join('.'); return p.length > 2 ? p.slice(-2).join('.') : h; }
    function setC(v) { var ex = v ? ';max-age=2592000' : ';expires=Thu, 01 Jan 1970 00:00:00 GMT'; ['', ';domain=' + location.hostname, ';domain=.' + root()].forEach(function (d) { D.cookie = 'googtrans=' + (v || '') + ';path=/' + d + ex; }); }
    function cur() { if (window.__kwCur && window.__kwCur !== 'ko') return window.__kwCur; var m = D.cookie.match(/(?:^|; )googtrans=\/[^\/;]*\/([^;]+)/); var l = m ? decodeURIComponent(m[1]) : 'ko'; return LS.indexOf(l) < 0 ? 'ko' : l; }
    function css() { if (D.getElementById('gip-gt-css')) return; var s = D.createElement('style'); s.id = 'gip-gt-css';
      s.textContent = '.goog-te-banner-frame,iframe.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame,.VIpgJd-ZVi9od-ORHb-OEVmcd,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf,#gip-gt{display:none!important}html,body{top:0!important}.goog-text-highlight{background:none!important;box-shadow:none!important}'; (D.head || D.documentElement).appendChild(s); }
    function apply(l) { if (l === 'ko') return; var t = 0; (function f() { var c = D.querySelector('select.goog-te-combo'); if (c && c.options.length > 1) { if (c.value !== l) { c.value = l; c.dispatchEvent(new Event('change')); } } else if (t++ < 60) setTimeout(f, 250); })(); }
    function init() { if (!D.getElementById('gip-gt')) { var d = D.createElement('div'); d.id = 'gip-gt'; D.body.appendChild(d); try { new google.translate.TranslateElement({ pageLanguage: 'ko', autoDisplay: false }, 'gip-gt'); } catch (e) {} } apply(cur()); }
    function load() { css(); if (window.google && google.translate && google.translate.TranslateElement) { init(); return; } if (D.getElementById('gip-gt-js')) return; var cp = D.querySelector('meta[http-equiv="Content-Security-Policy"]'); if (cp && /script-src/.test(cp.content) && cp.content.indexOf('translate.google.com') < 0) return; window.__gipGTinit = init; var s = D.createElement('script'); s.id = 'gip-gt-js'; s.src = 'https://translate.google.com/translate_a/element.js?cb=__gipGTinit'; (D.head || D.documentElement).appendChild(s); }
    function mark(l) { [].forEach.call(D.querySelectorAll('[data-gtl]'), function (a) { if (a.getAttribute('data-gtl') === l && !a.__seen) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); var f = D.querySelector('[data-gtl="' + l + '"]'); if (f) { [].forEach.call(D.querySelectorAll('[data-gtl]'), function (a) { a.removeAttribute('aria-current'); }); f.setAttribute('aria-current', 'true'); } }
    function go(l) { if (window.__kwGo && window.__kwGo(l)) return; if (l === 'ko') { var was = cur() !== 'ko' || /translated-/.test(D.documentElement.className); setC(null); mark('ko'); if (was) location.reload(); return; }
      if (LS.indexOf(l) < 0) return; setC('/ko/' + l); mark(l); load(); apply(l); }
    function bind(root) { root.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-gtl]'); if (!a || a.getAttribute('data-gtl-href')) return; e.preventDefault(); go(a.getAttribute('data-gtl')); }); }
    var q = new URLSearchParams(location.search).get('gtl'); if (q && (q === 'ko' || LS.indexOf(q) >= 0)) { if (q === 'ko') setC(null); else setC('/ko/' + q); }
    var did = 0; function auto() { if (did++ || window.__kwCur || cur() === 'ko') return; load(); } if (cur() !== 'ko') { css(); D.addEventListener('DOMContentLoaded', auto); setTimeout(auto, 1200); }
    return { go: go, cur: cur, bind: bind, mark: mark, list: LS };
  })();
  if (window.__gipShared) return; window.__gipShared = 'v1.19'; window.__gipBooksOff = !/gip-reserve/.test(location.pathname);  // v1.14: 홈 안 책 목록 대신 대표 도서 1권 + BOOK STORE 링크
  var SITES = [
    ["GIP 지주", "https://globalinvestpartner.com/"],
    ["인텔코어", "https://intelcore.kr/"],
    ["큐렌즈", "https://intelcore.kr/qlens"],
    ["ALL-ACCESS", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS"],
    ["뉴스엔진", "https://newsengineai.com/"],
    ["마이이북스토어", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=마이이북스토어"],
    ["바로앱", "https://baroapp.kr/"],
    ["남는장사", "https://www.gipax.kr/margin/"], ["함께사요", "https://www.gipax.kr/together/"], ["재고현금", "https://www.gipax.kr/stock/"], ["반나절임원", "https://www.gipax.kr/halfday/"], ["수출길", "https://www.gipax.kr/export/"], ["평판도움", "https://www.gipax.kr/review/"], ["승계 이음", "https://www.gipax.kr/ieum/"], ["사장님 공부방", "https://www.gipax.kr/ceoclass/"],
    ["키즈머니", "https://kidsmoneyai.com/"],
    ["보조24", "https://bojo24.co.kr/"],
    ["정책자금", "https://policyfund.co.kr/"],
    ["나홀로사장", "https://intelcore.kr/solo/"],
    ["비즈오토", "https://bizauto.co.kr/"],
    ["GIP-AITX", "https://www.gipax.kr/"],
    ["에이전트빌드", "https://www.gipax.kr/agentbuild"],
    ["콘텐츠팩토리", "https://www.gipax.kr/content"],
    ["크리에이터스쿨", "https://www.gipax.kr/creator"],
    ["K-메디투어", "https://www.gipax.kr/meditour"],
    ["삶의 신호", "https://www.gipax.kr/lifesignal/"],
    ["뷰티수출관", "https://www.gipax.kr/kbeauty"],
    ["다국어 영상", "https://www.gipax.kr/dub"],
    ["맡김AI", "https://matgimai.com/"],
    ["GIP 보안관", "https://gipguard.kr/"],
    ["AI 웹스튜디오", "https://bizauto.co.kr/#webmall"],
    ["한류지금", "https://www.gipax.kr/kwave/"],
    ["GIP 콜데스크", "https://www.gipax.kr/calldesk/"]
  ];
  window.GIP_SITES = SITES;
  // 24개국 → 번역 언어
  var COUNTRIES = [
    ['🇰🇷','한국','ko'],['🇺🇸','USA','en'],['🇬🇧','UK','en'],['🇯🇵','日本','ja'],['🇨🇳','中国','zh-CN'],['🇭🇰','香港','zh-TW'],
    ['🇸🇬','Singapore','en'],['🇮🇳','भारत','hi'],['🇨🇦','Canada','en'],['🇦🇺','Australia','en'],['🇩🇪','Deutschland','de'],['🇫🇷','France','fr'],
    ['🇮🇹','Italia','it'],['🇪🇸','España','es'],['🇨🇭','Schweiz','de'],['🇻🇳','Việt Nam','vi'],['🇮🇩','Indonesia','id'],['🇹🇭','ไทย','th'],
    ['🇹🇼','台灣','zh-TW'],['🇧🇷','Brasil','pt'],['🇲🇽','México','es'],['🇦🇪','الإمارات','ar'],['🇸🇦','السعودية','ar'],['🇿🇦','South Africa','en']
  ];
  var onProxy = /\.translate\.goog$/.test(location.hostname);
  function origin() {
    if (!onProxy) return { host: location.hostname, path: location.pathname, search: location.search };
    var h = location.hostname.replace(/\.translate\.goog$/, '').replace(/--/g, '\u0000').replace(/-/g, '.').replace(/\u0000/g, '-');
    var q = location.search.replace(/[?&]_x_tr_[^&]*/g, '').replace(/^&/, '?');
    return { host: h, path: location.pathname, search: q };
  }
  function tr(lang) {
    var o = origin();
    if (lang === 'ko') return 'https://' + o.host + o.path + o.search;
    var h = o.host.replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog';
    var sep = o.search ? '&' : '?';
    return 'https://' + h + o.path + o.search + sep + '_x_tr_sl=ko&_x_tr_tl=' + lang + '&_x_tr_hl=' + lang + '&_x_tr_pto=wapp';
  }
  function css() {
    if (document.getElementById('gip-shared-css')) return;
    var st = document.createElement('style'); st.id = 'gip-shared-css';
    st.textContent = '#gip-lang{position:fixed;top:10px;right:12px;z-index:2147483000;font:600 13px/1.3 "Noto Sans KR",system-ui,sans-serif}' +
      '#gip-lang>button{min-height:36px;padding:0 12px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:#0A1E37;color:#fff;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.18)}' +
      '#gip-lang>button:focus-visible,#gip-lang a:focus-visible{outline:3px solid #F3D98B;outline-offset:2px}' +
      '#gip-lang-panel{position:fixed;left:50%;top:72px;transform:translateX(-50%);white-space:normal;text-align:left;width:min(560px,92vw);max-height:70vh;overflow:auto;background:#fff;color:#111827;border:1px solid #e5e7eb;border-radius:14px;padding:14px;box-shadow:0 18px 40px rgba(0,0,0,.18)}' +
      '#gip-lang-panel[hidden]{display:none}#gip-lang-panel h2{margin:0 0 4px;font-size:15px;color:#0A1E37}#gip-lang-panel p{margin:0 0 10px;font-size:14px;color:#4b5563}' +
      '#gip-lang-panel ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}' +
      '#gip-lang-panel a{display:flex;gap:8px;align-items:center;min-height:40px;padding:0 10px;border:1px solid #e5e7eb;border-radius:10px;color:#111827;text-decoration:none}' +
      '#gip-lang-panel a:hover{border-color:#0A1E37;background:#f8fafc}#gip-lang-panel a[aria-current]{border-color:#B8902F;background:#fffaf0}' +
      '#gip-lang.in-nav{position:relative;top:auto;right:auto;display:inline-flex;margin-left:8px}#gip-lang.in-nav>button{min-height:28px;padding:0 10px;font-size:12px;background:#B8902F;color:#0A1E37;border:0;box-shadow:none;font-weight:800}' +
      '@media(max-width:600px){#gip-lang:not(.in-nav){top:auto;bottom:84px;right:auto;left:10px}#gip-lang-panel{top:60px}}' +
      '@media print{#gip-lang{display:none}}';
    document.head.appendChild(st);
  }
  function langBar() {
    if (document.getElementById('gip-lang') || document.getElementById('kwFlags')) return; // 한류지금은 자체 13개국 국기 번역 사용
    css();
    var cur = window.GIPTR.cur();
    var box = document.createElement('div'); box.id = 'gip-lang'; box.className = 'notranslate'; box.setAttribute('translate', 'no'); window.GIPTR.bind(box);
    var btn = document.createElement('button'); btn.type = 'button'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'gip-lang-panel');
    btn.textContent = '🌐 24개국 언어';
    var pan = document.createElement('div'); pan.id = 'gip-lang-panel'; pan.hidden = true; pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-label', '24개국 언어 선택');
    var html = '<h2>24개국 언어로 보기</h2><p>나라를 고르면 이 페이지를 그 나라 언어로 바로 번역해 보여 드립니다(자동 번역).</p><ul>';
    COUNTRIES.forEach(function (c) {
      html += '<li><a href="#lang-' + c[2] + '" data-gtl="' + c[2] + '" lang="' + c[2] + '"' + (c[2] === cur ? ' aria-current="true"' : '') + '><span aria-hidden="true">' + c[0] + '</span><span>' + c[1] + '</span></a></li>';
    });
    pan.innerHTML = html + '</ul>'; pan.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-gtl]')) { pan.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
    btn.addEventListener('click', function () { var o = pan.hidden; pan.hidden = !o; btn.setAttribute('aria-expanded', String(o)); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pan.hidden) { pan.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); } });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) { pan.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
    box.appendChild(btn); box.appendChild(pan); var nav = document.querySelector('nav.gip-family'); if (nav) { box.className = 'in-nav notranslate'; nav.appendChild(box); } else document.body.appendChild(box);
  }
  function syncStrip() {
    var nav = document.querySelector('nav.gip-family'); if (!nav) return;
    var o = origin(), here = ('https://' + o.host + o.path).replace(/\/$/, '').replace(/\.html$/, '');
    var html = '<strong>GIP FAMILY ' + SITES.length + '</strong>';
    SITES.forEach(function (s) {
      var u = s[1].replace(/\/$/, ''), curr = (u === here || u === here.replace('://gipax.kr', '://www.gipax.kr'));
      html += '<a href="' + s[1] + '"' + (curr ? ' aria-current="page"' : '') + '>' + s[0] + '</a>';
    });
    nav.innerHTML = html;
    try { var ft = document.querySelector('body > footer, footer'); if (ft && ft.parentNode) { if (nav.nextElementSibling !== ft) ft.parentNode.insertBefore(nav, ft); } else if (nav.parentNode !== document.body || document.body.lastElementChild !== nav) document.body.appendChild(nav); nav.setAttribute('data-pos','bottom'); } catch (e) {}
    if (!document.getElementById('gip-family39-css')) { var fs = document.createElement('style'); fs.id = 'gip-family39-css'; fs.textContent = 'html body nav.gip-family{position:static!important;top:auto!important;margin-top:24px!important;display:flex!important;flex-wrap:wrap!important;white-space:normal!important;overflow:visible!important;height:auto!important;max-height:none!important;justify-content:center!important;align-items:center;gap:4px 6px!important;padding:6px 8px!important;scroll-snap-type:none!important}html body nav.gip-family>*{flex:0 0 auto}html body nav.gip-family a{min-height:26px!important;padding:0 6px!important}html body nav.gip-family strong{position:static!important;box-shadow:none!important;width:100%;max-width:100%;box-sizing:border-box!important;justify-content:center}html body nav.gip-family::after{display:none!important}'; document.head.appendChild(fs); }
  }

  // 우측 긴급 보안 경보 카드 (닫으면 이 탭에서는 작은 버튼으로 접힘)
  function alertCard() {
    if (document.getElementById('gip-alert')) return;
    var onGuard = /(^|\.)gipguard\.kr$/.test(location.hostname) || /guard\.html$/.test(location.pathname);
    var href = onGuard ? '#gg-core' : 'https://gipguard.kr/#gg-core';
    var st = document.createElement('style'); st.id = 'gip-alert-css';
    st.textContent =
      '#gip-alert,#gip-alert *{box-sizing:border-box}#gip-alert{position:fixed;right:16px;bottom:104px;z-index:2147482990;width:236px;font:500 14px/1.45 "Noto Sans KR",system-ui,sans-serif;color:#FEE2E2;background:#1A0B12;border:1px solid #DC2626;border-radius:16px;box-shadow:0 14px 34px rgba(0,0,0,.35);padding:14px 14px 12px}' +
      '#gip-alert a.ga-go{display:block;color:#FEE2E2;text-decoration:none}' +
      '#gip-alert .ga-t{display:flex;align-items:center;gap:7px;font:800 12px/1.2 system-ui,sans-serif;letter-spacing:.06em;color:#FCA5A5;margin:0 0 6px}' +
      '#gip-alert .ga-t i{width:9px;height:9px;border-radius:50%;background:#EF4444;box-shadow:0 0 0 0 rgba(239,68,68,.7);animation:gaP 1.6s infinite}' +
      '@keyframes gaP{70%{box-shadow:0 0 0 9px rgba(239,68,68,0)}100%{box-shadow:0 0 0 0 rgba(239,68,68,0)}}' +
      '@media(prefers-reduced-motion:reduce){#gip-alert .ga-t i{animation:none}}' +
      '#gip-alert b{display:block;color:#fff;font-size:15.5px;line-height:1.35;margin-bottom:4px;word-break:keep-all}' +
      '#gip-alert .ga-s{display:block;font-size:13px;color:#FECACA;word-break:keep-all}' +
      '#gip-alert .ga-c{display:inline-flex;align-items:center;min-height:36px;margin-top:10px;padding:0 14px;border-radius:999px;background:#B91C1C;color:#fff;font-weight:800;font-size:13.5px}' +
      '#gip-alert button.ga-x{position:absolute;top:6px;right:6px;width:28px;height:28px;border:0;border-radius:50%;background:transparent;color:#FCA5A5;font-size:18px;line-height:1;cursor:pointer}' +
      '#gip-alert button.ga-x:hover,#gip-alert button.ga-x:focus-visible{background:#3B1219;color:#fff}' +
      '#gip-alert.mini{width:auto;padding:0;border-radius:999px}#gip-alert.mini .ga-full,#gip-alert.mini .ga-x{display:none}' +
      '#gip-alert .ga-pill{display:none;align-items:center;gap:7px;min-height:40px;padding:0 14px;font:800 13px/1 system-ui,sans-serif;color:#fff}' +
      '#gip-alert.mini .ga-pill{display:inline-flex}' +
      '@media(max-width:600px){#gip-alert{right:10px;bottom:150px;width:auto;padding:0;border-radius:999px}#gip-alert .ga-full,#gip-alert .ga-x{display:none}#gip-alert .ga-pill{display:inline-flex}}' +
      '@media print{#gip-alert{display:none}}';
    document.head.appendChild(st);
    var box = document.createElement('aside');
    box.id = 'gip-alert'; box.setAttribute('aria-label', '긴급 보안 경보');
    box.innerHTML =
      '<a class="ga-go" href="' + href + '"><span class="ga-full"><span class="ga-t"><i aria-hidden="true"></i>긴급 보안 경보</span>' +
      '<b>해킹으로 대기업 공장 15곳이 멈췄습니다</b>' +
      '<span class="ga-s">LG에너지솔루션 전 세계 생산 중단(12/6). 우리 회사는 GIP 자체 개발 방화벽 <b style="display:inline;font-size:inherit;color:#5EEAD4">GIP GUARD CORE</b>로 먼저 막으세요. 월 6.9만 원부터.</span>' +
      '<span class="ga-c">GUARD CORE 보기 →</span></span>' +
      '<span class="ga-pill"><span class="ga-t" style="margin:0"><i aria-hidden="true"></i></span>보안관 방화벽</span></a>' +
      '<button type="button" class="ga-x" aria-label="경보 카드 접기">×</button>';
    document.body.appendChild(box);
    var mini = false; try { mini = sessionStorage.getItem('gipAlertMini') === '1'; } catch (e) {}
    if (mini) box.classList.add('mini');
    // 오른쪽 가장자리에 고정된 다른 요소(패밀리 레일 등)가 있으면 그 왼쪽으로 비켜 섭니다
    function place() {
      if (innerWidth <= 600) { box.style.right = ''; return; }
      var r = document.getElementById('gbr'), w = 0;
      if (r && r.offsetWidth && getComputedStyle(r).position === 'fixed') { var cw = document.documentElement.clientWidth || innerWidth, b = r.getBoundingClientRect(); if (b.right > cw - 24) w = cw - b.left; }
      box.style.right = (w ? w + 10 : 16) + 'px';
    }
    place(); setTimeout(place, 1200); setTimeout(place, 3000); addEventListener('resize', place);
    box.querySelector('.ga-x').addEventListener('click', function () {
      box.classList.add('mini'); try { sessionStorage.setItem('gipAlertMini', '1'); } catch (e) {}
    });
  }

  // 바탕색 패밀리 배너 40곳 (v1.6) — 본문 배너 + 우측 레일 공통 목록. 여기 한 곳만 고치면 40개 홈페이지가 함께 바뀝니다.
  var GBW_CSS = ".gbw{max-width:2400px;margin:64px auto;padding:0 12px;font-family:inherit}.gbw h2{margin:0 0 6px;font-size:30px;font-weight:900;line-height:1.3}.gbw>p{margin:0 0 18px;color:#5b6472;font-size:14px}.gbw ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}.gbw li{margin:0}.gbw a{position:relative;display:flex;flex-direction:column;justify-content:space-between;min-height:auto;aspect-ratio:5/3;padding:11px 14px 10px;border-radius:16px;background-color:var(--b1);color:#fff;text-decoration:none;overflow:visible;text-shadow:0 1px 2px rgba(0,0,0,.25);box-shadow:0 2px 8px rgba(0,0,0,.12);transition:transform .15s,box-shadow .15s}.gbw a:hover,.gbw a:focus-visible{transform:translateY(-3px);box-shadow:0 8px 20px rgba(0,0,0,.22)}.gbw a:focus-visible{outline:3px solid var(--b2);outline-offset:2px}.gbw .en{display:block;font-size:17px;font-weight:900;letter-spacing:.06em;color:var(--b2);line-height:1.2}.gbw .ko{display:block;margin-top:2px;font-size:30px;font-weight:900;line-height:1.25;word-break:keep-all}.gbw .ds{display:block;font-size:15px;line-height:1.35;opacity:.95;margin-top:4px;font-weight:600;word-break:keep-all}.gbw .go{font-size:14px;font-weight:800;margin-top:6px;color:var(--b2)}.gbw .now{position:absolute;right:10px;bottom:10px;font-size:11px;font-weight:800;background:var(--b2);color:var(--b1);padding:2px 7px;border-radius:999px}@media (max-width:1000px){.gbw ul{grid-template-columns:repeat(4,minmax(0,1fr))}}@media (max-width:760px){.gbw ul{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width:540px){.gbw ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.gbw a{min-height:128px;aspect-ratio:auto;padding:12px 11px 10px}.gbw .ds{font-size:12.5px}.gbw .go{font-size:12px}.gbw .en{font-size:12.5px}.gbw .ko{font-size:20px}}@media (prefers-reduced-motion:reduce){.gbw a{transition:none}.gbw a:hover{transform:none}}html body .gbw.gbw-row{display:block!important;max-width:2400px!important;width:auto!important;margin:44px auto!important;padding:0 12px!important;box-sizing:border-box!important;border:0!important;background:none!important;min-height:0!important}.gbw .gbw-k{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-size:20px;font-weight:900;color:inherit}.gbw .gbw-k small{font-size:13px;font-weight:700;opacity:.6}@media (min-width:1200px){html body .gbw.gbw-row{padding:0 44px!important}}@media (max-width:540px){html body .gbw.gbw-row{margin:30px auto!important;padding:0 14px!important}.gbw .gbw-k{font-size:17px}}.gbw a{align-items:center;text-align:center}.gbw a>span:first-child{display:flex;flex-direction:column;align-items:center}.gbw .mk{display:flex;align-items:center;justify-content:center;width:78px;height:78px;margin:0 auto 6px;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.35),0 3px 10px rgba(0,0,0,.3);flex:none;opacity:1}.gbw .mk img{width:62px;height:62px;object-fit:contain;display:block;filter:contrast(1.1) saturate(1.2);image-rendering:auto}.gbw .mk b{font:900 18px/1 inherit;color:var(--b1);letter-spacing:.02em;text-shadow:none}.gbw .go{margin-top:6px}html body .gbw .now{top:10px;right:10px;bottom:auto}@media (max-width:1500px){.gbw .ko{font-size:26px}.gbw .ds{font-size:14px}}@media (max-width:540px){.gbw .mk{width:56px;height:56px;margin-bottom:6px}.gbw .mk img{width:44px;height:44px}.gbw .mk b{font-size:13px}.gbw .ko{font-size:20px}.gbw .ds{font-size:12.5px}}";
  var GBR_CSS = "html body .gbr{position:fixed!important;right:6px;top:50%;transform:translateY(-50%);z-index:70;display:flex;flex-direction:column;gap:6px;width:54px;max-height:calc(100vh - 200px);margin:0;padding:6px;box-sizing:border-box;background:rgba(255,255,255,.95);border:1px solid rgba(15,23,42,.12);border-radius:16px;box-shadow:0 8px 24px rgba(15,23,42,.18);font-family:inherit;color:#0F172A;text-align:left}html body .gbr.open{width:244px}.gbr *{box-sizing:border-box}html body .gbr button{font-family:inherit;cursor:pointer;margin:0;line-height:1.1}.gbr-hd{display:flex;flex-direction:column;gap:4px;flex:none}.gbr.open .gbr-hd{flex-direction:row}html body .gbr-tg{width:100%;padding:6px 0;border:0;border-radius:10px;background:#1E1B4B;color:#fff;font-size:11px;font-weight:900}.gbr.open .gbr-tg{flex:1;font-size:13px;padding:8px}html body .gbr-all{display:none;border:0;border-radius:10px;background:#F59E0B;color:#1E1B4B;font-size:12px;font-weight:900;padding:8px 10px;white-space:nowrap}.gbr.open .gbr-all{display:block}html body .gbr-ls{list-style:none!important;margin:0!important;padding:0 2px 0 0!important;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:5px;scrollbar-width:thin;min-height:0}html body .gbr-ls li{margin:0!important;padding:0!important;display:flex;align-items:center;gap:4px;list-style:none!important}html body .gbr-ls li::before{display:none!important}html body .gbr-a{display:flex;align-items:center;gap:8px;flex:1;min-width:0;text-decoration:none!important;border-radius:999px;color:#fff!important;padding:0}.gbr.open .gbr-a{background:var(--bg,var(--c));padding:4px 8px 4px 4px;border-radius:12px}.gbr-mk{flex:none;width:38px;height:38px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 0 0 2px var(--c);transition:transform .15s}.gbr-mk img{width:30px;height:30px;object-fit:contain;display:block}.gbr-mk b{font-size:12px;font-weight:900;color:var(--c)}html body .gbr:not(.open) .gbr-a{background:var(--bg,var(--c));border-radius:12px;padding:3px;justify-content:center}.gbr:not(.open) .gbr-mk{width:34px;height:34px;box-shadow:0 0 0 2px rgba(255,255,255,.9)}.gbr:not(.open) .gbr-mk img{width:27px;height:27px}.gbr:not(.open) .gbr-a[aria-current] .gbr-mk{box-shadow:0 0 0 3px #F59E0B}.gbr-tx{display:none;min-width:0;line-height:1.15}.gbr.open .gbr-tx{display:flex;flex-direction:column}.gbr-tx b{font-size:14px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gbr-tx small{font-size:11px;font-weight:700;opacity:.88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html body .gbr-sv{display:none;flex:none;width:36px;height:36px;border:1px solid rgba(15,23,42,.15);border-radius:10px;background:#fff;color:#1E1B4B;font-size:11px;font-weight:900;padding:0}.gbr.open .gbr-sv{display:block}.gbr-sv:hover{background:#EEF2FF}.gbr-a:hover .gbr-mk,.gbr-a:focus-visible .gbr-mk{transform:scale(1.08)}.gbr-a[aria-current] .gbr-mk{box-shadow:0 0 0 3px #F59E0B}html body .gbr a:focus-visible,html body .gbr button:focus-visible{outline:3px solid #6366F1!important;outline-offset:2px}html.gbr-on body .cx-rail{right:68px!important}html.gbr-open body .cx-rail{right:318px!important}.gbr-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483000;background:#1E1B4B;color:#fff;padding:10px 16px;border-radius:999px;font-size:14px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.25);max-width:90vw;pointer-events:none}@media (min-width:761px){html.gbr-on body{padding-right:66px!important}html.gbr-open body{padding-right:316px!important}}@media (max-width:760px){html body .gbr{right:4px;top:auto;bottom:84px;transform:none;max-height:calc(100vh - 170px)}html body .gbr:not(.open){width:auto;padding:4px}html body .gbr:not(.open) .gbr-ls{display:none}html body .gbr:not(.open) .gbr-tg{padding:8px 10px}html body .gbr.open{width:min(244px,calc(100vw - 16px))}html.gbr-on body .cx-rail{display:none!important}}@media (prefers-reduced-motion:reduce){.gbr-mk{transition:none}}@media print{html body .gbr{display:none!important}}";
  var FAM = [["https://globalinvestpartner.com/", "--b1:#0F2A4A;--b2:#FCD34D;background:repeating-linear-gradient(45deg,rgba(252,211,77,.16) 0 10px,transparent 10px 22px),#0F2A4A", "GIP", "GIP 지주", "40개 패밀리 관문", "https://baroapp.kr/brand/family/gip.webp"], ["https://www.gipax.kr/app/", "--b1:#0B2545;--b2:#F5B700;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#0B2545", "GIP SUPER APP", "GIP 슈퍼앱", "전체 홈을 한 앱에서", "https://www.gipax.kr/app/mark-192.png"], ["https://intelcore.kr/", "--b1:#1E40AF;--b2:#BFDBFE;background:linear-gradient(160deg,rgba(255,255,255,.22) 0 30%,transparent 30%),linear-gradient(160deg,transparent 0 55%,rgba(255,255,255,.12) 55% 70%,transparent 70%),#1E40AF", "INTELCORE", "인텔코어", "경제 인텔리전스·투자 교육", "https://baroapp.kr/brand/rail/intelcore.webp"], ["https://intelcore.kr/qlens", "--b1:#0E6B58;--b2:#D1FAE5;background:radial-gradient(circle at 88% 12%,rgba(255,255,255,.18) 0 26%,transparent 27%),radial-gradient(circle at 8% 108%,rgba(255,255,255,.12) 0 30%,transparent 31%),#0E6B58", "Q-LENS", "큐렌즈", "정량 증권 분석 교육", "https://baroapp.kr/brand/family/qlens.webp?v=2"], ["https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS", "--b1:#7C2D12;--b2:#FDE68A;background:repeating-linear-gradient(45deg,rgba(255,255,255,.10) 0 10px,transparent 10px 22px),#7C2D12", "ALL-ACCESS", "통합 구독", "칼럼·브리핑·책 한 번에", "https://baroapp.kr/brand/rail/all-access.svg"], ["https://newsengineai.com/", "--b1:#6D28D9;--b2:#EDE9FE;background:linear-gradient(90deg,transparent 0 60%,rgba(255,255,255,.14) 60% 62%,transparent 62% 70%,rgba(255,255,255,.14) 70% 72%,transparent 72%),#6D28D9", "NEWSENGINE AI", "뉴스엔진", "언론 홍보·IR 엔진", "https://baroapp.kr/brand/rail/newsengine-ai.webp"], ["https://chochanwoo7114-dot.github.io/gip-reserve/?p=마이이북스토어", "--b1:#4F46E5;--b2:#FDE68A;background:repeating-linear-gradient(45deg,rgba(255,255,255,.10) 0 10px,transparent 10px 22px),#4F46E5", "MY EBOOK STORE", "마이이북스토어", "조찬우 전자책 서점", "https://baroapp.kr/brand/rail/gip-book-store.webp"], ["https://baroapp.kr/", "--b1:#86198F;--b2:#FAE8FF;background:radial-gradient(rgba(255,255,255,.25) 2px,transparent 2.5px) 0 0/12px 12px,#86198F", "BARO APP", "바로앱", "설치 없는 앱 백화점", "https://baroapp.kr/brand/family/baroapp.webp"], ["https://www.gipax.kr/margin/", "--b1:#14213D;--b2:#F3C4CB;background:linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px) 0 0/18px 100%,linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px) 0 0/100% 18px,#14213D", "MARGIN", "남는장사", "단가 지키기·고정비 절감·서로사줘", "https://www.gipax.kr/margin/mark-240.webp"], ["https://kidsmoneyai.com/", "--b1:#E11D48;--b2:#FFE4E6;background:radial-gradient(rgba(255,255,255,.25) 1.5px,transparent 2px) 0 0/10px 10px,#E11D48", "KIDSMONEY", "용돈학교", "어린이 금융 아카데미", "https://baroapp.kr/brand/rail/kidsmoney.svg"], ["https://bojo24.co.kr/", "--b1:#1D4ED8;--b2:#CCFBF1;background:radial-gradient(circle at 90% 10%,rgba(45,212,191,.22) 0 30%,transparent 31%),#1D4ED8", "BOJO24", "보조24", "지원금·정책자금 무료 조회", "https://baroapp.kr/brand/rail/bojo24.png"], ["https://policyfund.co.kr/", "--b1:#15803D;--b2:#DCFCE7;background:repeating-conic-gradient(from 0deg at 100% 0,rgba(255,255,255,.12) 0 6deg,transparent 6deg 14deg),#15803D", "POLICY FUND", "정책자금", "정부 지원금 길잡이", "https://baroapp.kr/brand/rail/policy-fund.svg"], ["https://intelcore.kr/solo/", "--b1:#3730A3;--b2:#FDE68A;background:radial-gradient(ellipse at 50% 120%,rgba(255,255,255,.22) 0 45%,transparent 46%),#3730A3", "SOLO AI", "나홀로사장", "AI 1인 창조기업", "https://baroapp.kr/brand/rail/solo-ai.webp"], ["https://bizauto.co.kr/", "--b1:#C2410C;--b2:#FFEDD5;background:repeating-radial-gradient(circle at 0 0,rgba(255,255,255,.12) 0 3px,transparent 3px 14px),#C2410C", "BIZAUTO", "일손덜기", "중소기업 업무 자동화", "https://baroapp.kr/brand/rail/bizauto.svg"], ["https://www.gipax.kr/", "--b1:#1D4ED8;--b2:#FDE68A;background:repeating-linear-gradient(45deg,rgba(255,255,255,.10) 0 10px,transparent 10px 22px),#1D4ED8", "GIP-AITX", "일터새단장", "중소기업 AI 전환 본부", "https://baroapp.kr/brand/rail/gip-aitx.webp"], ["https://www.gipax.kr/agentbuild", "--b1:#0D9488;--b2:#CCFBF1;background:linear-gradient(135deg,rgba(255,255,255,.12) 25%,transparent 25%) -12px 0/24px 24px,linear-gradient(225deg,rgba(255,255,255,.12) 25%,transparent 25%) -12px 0/24px 24px,#0D9488", "AGENT BUILD", "밤낮상담원", "업종별 24시간 AI 상담원", "https://baroapp.kr/brand/rail/agent-build.webp"], ["https://www.gipax.kr/content", "--b1:#DC2626;--b2:#FEE2E2;background:repeating-linear-gradient(60deg,rgba(255,255,255,.10) 0 1px,transparent 1px 12px),repeating-linear-gradient(-60deg,rgba(255,255,255,.10) 0 1px,transparent 1px 12px),#DC2626", "CONTENT FACTORY", "콘텐츠방앗간", "블로그·SNS·영상 월 패키지", "https://baroapp.kr/brand/rail/content-factory.webp"], ["https://www.gipax.kr/creator", "--b1:#D97706;--b2:#FEF3C7;background:repeating-linear-gradient(0deg,rgba(255,255,255,.10) 0 2px,transparent 2px 14px),#D97706", "CREATOR SCHOOL", "경력 책방", "경력을 책·강의로", "https://baroapp.kr/brand/rail/creator-school.webp"], ["https://www.gipax.kr/meditour", "--b1:#0F766E;--b2:#CCFBF1;background:repeating-linear-gradient(90deg,rgba(255,255,255,.08) 0 2px,transparent 2px 18px),#0F766E", "K-MEDITOUR", "K-메디투어", "외국인 환자 맞이 병원 파트너", "https://baroapp.kr/brand/rail/meditour.svg"], ["https://www.gipax.kr/lifesignal/", "--b1:#6B21A8;--b2:#FDE68A;background:repeating-linear-gradient(45deg,rgba(255,255,255,.10) 0 10px,transparent 10px 22px),#6B21A8", "LIFE SIGNAL", "삶의 신호", "AI 사주·운세·타로", "https://baroapp.kr/brand/family/lifesignal.webp?v=1"], ["https://www.gipax.kr/kbeauty", "--b1:#BE185D;--b2:#FCE7F3;background:radial-gradient(circle at 90% 10%,rgba(255,255,255,.25) 0 34px,transparent 35px),linear-gradient(135deg,#BE185D,#9D174D)", "K-BEAUTY EXPORT", "뷰티수출관", "K-beauty 아마존·월마트 수출 대행", "https://baroapp.kr/brand/rail/kbeauty.svg"], ["https://www.gipax.kr/dub", "--b1:#4338CA;--b2:#E0E7FF;background:radial-gradient(ellipse at 0 100%,rgba(255,255,255,.18) 0 40%,transparent 41%),#4338CA", "GIPAX DUB", "다국어 영상", "영상 하나를 여러 나라 말로", "https://baroapp.kr/brand/rail/dub.svg"], ["https://matgimai.com/", "--b1:#0E7490;--b2:#CFFAFE;background:linear-gradient(45deg,rgba(255,255,255,.10) 25%,transparent 25% 75%,rgba(255,255,255,.10) 75%) 0 0/28px 28px,linear-gradient(45deg,rgba(255,255,255,.10) 25%,transparent 25% 75%,rgba(255,255,255,.10) 75%) 14px 14px/28px 28px,#0E7490", "MATGIM AI", "맡김", "믿고 맡기는 AI 비서", "https://baroapp.kr/brand/rail/matgim-ai.webp"], ["https://gipguard.kr/", "--b1:#0B2A5C;--b2:#FDE68A;background:repeating-linear-gradient(45deg,rgba(255,255,255,.10) 0 10px,transparent 10px 22px),#0B2A5C", "GIP GUARD", "GIP 보안관", "중소기업 보안 지킴이", "https://baroapp.kr/brand/family/guard-128.webp"], ["https://bizauto.co.kr/#webmall", "--b1:#065F46;--b2:#FDE68A;background:repeating-linear-gradient(45deg,rgba(255,255,255,.10) 0 10px,transparent 10px 22px),#065F46", "AI WEB STUDIO", "AI 웹스튜디오", "홈페이지·광고 제작", "https://baroapp.kr/brand/rail/ai-web.svg"], ["https://www.gipax.kr/kwave/", "--b1:#0047A0;--b2:#F5B301;background:repeating-linear-gradient(45deg,rgba(205,46,58,.22) 0 10px,transparent 10px 22px),#0047A0", "HALLYU NOW", "한류지금", "KOREA ON.art · K-culture", "https://baroapp.kr/brand/family/hallyu-now.webp"], ["https://www.gipax.kr/hellawyer/", "--b1:#1B2A4A;--b2:#E8C46A;background:linear-gradient(180deg,rgba(232,196,106,.18) 0 4px,transparent 4px),repeating-linear-gradient(90deg,rgba(255,255,255,.08) 0 6px,transparent 6px 18px),#1B2A4A", "HELLO LAW", "헬로법", "무료 생활법률·서식", "https://baroapp.kr/brand/family/hellolaw.webp"], ["https://www.gipax.kr/tax/", "--b1:#0B192C;--b2:#D4AF37;background:linear-gradient(180deg,rgba(212,175,55,.25) 0 4px,transparent 4px),repeating-linear-gradient(135deg,rgba(255,255,255,.07) 0 8px,transparent 8px 20px),#0B192C", "TAXAUTO", "세무도움", "1인·중소기업 세무 자동화", "https://baroapp.kr/brand/family/taxauto.webp?v=2"], ["https://www.gipax.kr/insa/", "--b1:#1B2430;--b2:#9BE3D6;background:radial-gradient(circle,rgba(233,238,242,.22) 3px,transparent 3.5px) 6px 0/14px 22px repeat-y,#1B2430", "INSA", "인사도움", "임금명세서·주휴·연차·퇴직금", "https://baroapp.kr/brand/family/insa.webp?v=2"], ["https://www.gipax.kr/baddon/", "--b1:#1E2522;--b2:#FFB088;background:linear-gradient(90deg,rgba(140,233,154,.18),rgba(232,163,61,.18) 60%,rgba(217,72,15,.25)) 0 100%/100% 8px no-repeat,#1E2522", "BADDON", "받을돈 지킴이", "외상값 시효·미수금 장부", "https://baroapp.kr/brand/family/baddon.webp?v=2"], ["https://www.gipax.kr/jodal/", "--b1:#0F2747;--b2:#FFD1D1;background:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px) 0 0/100% 16px,linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px) 0 0/16px 100%,#0F2747", "JODAL", "조달도움", "나라장터 입찰 준비", "https://baroapp.kr/brand/family/jodal.webp?v=2"], ["https://www.gipax.kr/academy/", "--b1:#0B192C;--b2:#D4AF37;background:radial-gradient(circle at 85% 15%,rgba(212,175,55,.28) 0 24%,transparent 25%),repeating-linear-gradient(45deg,rgba(255,255,255,.06) 0 8px,transparent 8px 20px),#0B192C", "AI STARTUP", "AI 창업스쿨", "창업 준비·아이템·정부 지원", "https://baroapp.kr/brand/family/academy.webp?v=1"], ["https://www.gipax.kr/challenge/", "--b1:#4338CA;--b2:#F59E0B;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#4338CA", "CHALLENGE LAB", "창업 도전실", "정부 창업 오디션 준비", "https://www.gipax.kr/challenge/mark-192.png"], ["https://www.gipax.kr/brand100/", "--b1:#7A1E2C;--b2:#A8844B;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#7A1E2C", "BRAND100", "100년 브랜드 공방", "중소기업 브랜드 만들기", "https://www.gipax.kr/brand100/mark-192.png"], ["https://www.gipax.kr/landpension/", "--b1:#2F5D3A;--b2:#E9C46A;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#2F5D3A", "LAND PENSION", "잠든 땅 연금", "놀리는 땅 연금·보상 길", "https://www.gipax.kr/landpension/mark-192.png"], ["https://www.gipax.kr/npl/", "--b1:#13294B;--b2:#D97706;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#13294B", "NPL WATCH", "부실채권 바로 알기", "NPL 공식 경로·사기 점검", "https://www.gipax.kr/npl/mark-192.png"], ["https://www.gipax.kr/auction/", "--b1:#0E3B43;--b2:#EA580C;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#0E3B43", "AUCTION NAVI", "경공매 최저가 내비", "경매·공매 최저가 찾기", "https://www.gipax.kr/auction/mark-192.png"], ["https://www.gipax.kr/landplan/", "--b1:#5B4A2E;--b2:#C98A12;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#5B4A2E", "LAND PLAN WATCH", "땅 개발 소식 확인소", "개발 발표 단계 확인", "https://www.gipax.kr/landplan/mark-192.png"], ["https://www.gipax.kr/safety/", "--b1:#0B192C;--b2:#E25D19;background:linear-gradient(180deg,rgba(226,93,25,.35) 0 5px,transparent 5px),repeating-linear-gradient(-45deg,rgba(226,93,25,.12) 0 10px,transparent 10px 22px),#0B192C", "SAFETY", "안전도움", "중대재해·위험성평가 대비", "https://baroapp.kr/brand/family/safety.webp?v=2"], ["https://www.gipax.kr/together/", "--b1:#1B365D;--b2:#F86808;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#1B365D", "TOGETHER", "함께사요", "중소기업 공동구매", "https://www.gipax.kr/together/mark-240.webp?v=3"], ["https://www.gipax.kr/stock/", "--b1:#14213D;--b2:#F2B01E;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#14213D", "STOCK CASH", "재고현금", "잠든 재고를 현금으로", "https://www.gipax.kr/stock/mark-240.webp?v=3"], ["https://www.gipax.kr/halfday/", "--b1:#2541A8;--b2:#D9790E;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#2541A8", "HALF-DAY EXEC", "반나절임원", "재무·마케팅 임원 반나절 구독", "https://www.gipax.kr/halfday/mark-240.webp?v=3"], ["https://www.gipax.kr/export/", "--b1:#12395E;--b2:#0AA3C9;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#12395E", "EXPORT ROUTE", "수출길", "첫 해외 바이어까지", "https://www.gipax.kr/export/mark-240.webp?v=3"], ["https://www.gipax.kr/review/", "--b1:#138F7F;--b2:#F86868;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#138F7F", "REVIEW CARE", "평판도움", "리뷰 답글·평판 관리", "https://www.gipax.kr/review/mark-240.webp?v=3"], ["https://www.gipax.kr/ieum/", "--b1:#1B2B5E;--b2:#B87838;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#1B2B5E", "IEUM", "승계 이음", "중소기업 기업승계", "https://www.gipax.kr/ieum/mark-240.webp?v=3"], ["https://www.gipax.kr/ceoclass/", "--b1:#111A2E;--b2:#F2A516;background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),#111A2E", "CEO CLASS", "사장님 공부방", "대표 전용 AI 경영 학교", "https://www.gipax.kr/ceoclass/mark-240.webp?v=3"], ["https://www.gipax.kr/calldesk/", "--b1:#0B1F33;--b2:#34D399;background:radial-gradient(circle at 88% 15%,rgba(52,211,153,.28) 0 26%,transparent 27%),repeating-linear-gradient(90deg,rgba(255,255,255,.07) 0 3px,transparent 3px 14px),#0B1F33", "GIP CALL DESK", "GIP 콜데스크", "AI 전화상담원·24개국", "https://www.gipax.kr/calldesk/mark-192.png"]];
  var GM = ["https://www.gipax.kr/growth/", "--b1:#0B192C;--b2:#E8C547;background:linear-gradient(135deg,#0B192C,#1E3A5F);box-shadow:inset 0 0 0 2px #C9A227", "GIP MOMENTUM", "GIP 모멘텀", "중소기업 지원 백화점·5단 성장·투자 준비", "https://www.gipax.kr/growth/mark-192.png"]; // 2026-12-18 모든 배너 맨 앞(홈 수 32에는 넣지 않음)
  function famKey(u) { return String(u).replace(/^https?:\/\/(www\.)?/, '').split('#')[0].split('?')[0].replace(/\/$/, '').replace(/\.html$/, ''); }
  function famHere() { return location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/$/, '').replace(/\.html$/, '').replace(/\/index$/, ''); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
  function addCss(id, txt) { if (document.getElementById(id)) return; var st = document.createElement('style'); st.id = id; st.textContent = txt; document.head.appendChild(st); }
  // GIP 패밀리 색 배너 40곳 — 5개씩 6줄로 나눠 본문 곳곳에 고르게 배치
  var EN_DS = {"TAXAUTO": "Tax automation for solo & small business", "GIP": "Gateway to 30 family sites", "INTELCORE": "Economic intelligence & investing education", "Q-LENS": "Quant stock analysis education", "ALL-ACCESS": "Columns, briefings & books in one pass", "NEWSENGINE AI": "PR & IR engine for media", "MY EBOOK STORE": "E-books by Cho Chan Woo", "BARO APP": "No-install web app mall", "FINGAME": "Learn finance through games", "KIDSMONEY": "Money academy for kids", "BOJO24": "Free check for government benefits", "POLICY FUND": "Guide to policy funds", "SOLO AI": "AI for one-person businesses", "BIZAUTO": "Office automation for SMEs", "GIP-AITX": "AI transformation for SMEs", "AGENT BUILD": "24-hour AI agents by industry", "CONTENT FACTORY": "Monthly blog, social & video packages", "CREATOR SCHOOL": "Turn your career into books & courses", "K-MEDITOUR": "Clinic partner for international patients", "LIFE SIGNAL": "AI saju, horoscope & tarot", "K-BEAUTY EXPORT": "K-beauty export to Amazon & Walmart", "GIPAX DUB": "One video, many languages", "MATGIM AI": "AI assistant you can trust", "GIP GUARD": "Cyber security for small businesses", "AI WEB STUDIO": "Websites & ad creatives", "HALLYU NOW": "KOREA ON.art · K-culture"};
  function isEn() { return /\/kwave(\/|$)/.test(location.pathname) || document.documentElement.getAttribute('data-gbw-lang') === 'en'; }
  function moreBanners() {
    // 2026-12-18: 본문 중간 「가로 5개씩」 패밀리 배너 줄은 모든 홈에서 쓰지 않음 — 남아 있는 줄도 지움
    var kill = function (n) { [].forEach.call(document.querySelectorAll('section.gbw-row.gbw-sp, section.gbw-mob, #gbw-spacer, section[id^="gip-banners-"]'), function (x) { if (x.parentNode) x.parentNode.removeChild(x); }); if (n < 25) setTimeout(function () { kill(n + 1); }, 600); };
    kill(0); addCss('gip-mark-css', 'img[src*="guard-mark-240"]{object-fit:contain!important}'); addCss('gbw-off-css', 'html body section.gbw-row.gbw-sp,html body section.gbw-mob,html body section[id^="gip-banners-"]{display:none!important}');
    return;
    var R = document.documentElement; if (R.getAttribute('data-gbw-spread')) return; R.setAttribute('data-gbw-spread', '1');
    if (!document.getElementById('gbw-css')) addCss('gbw-css-shared', GBW_CSS);
    if (!document.getElementById('gip-gap-style')) addCss('gip-gap-style', '.gbw .mk{margin-bottom:40px!important}.gbw a{height:auto!important;min-height:280px!important;aspect-ratio:auto!important;overflow:visible!important}@media (max-width:540px){.gbw .mk{margin-bottom:38px!important}.gbw a{min-height:236px!important}}');
    addCss('gbw-nav-css', 'html body .gbw nav.gbw-nav{display:block!important;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;width:auto!important;max-width:none!important;position:static!important}html body .gbw nav.gbw-nav a{margin:0!important;font-size:inherit!important;color:#fff!important;text-decoration:none!important;border:0!important}html body .gbw nav.gbw-nav li{margin:0!important;padding:0!important}');
    addCss('gbw-spread-css', 'html body section.gbw-row.gbw-sp{margin:40px auto!important}html body section.gbw-row.gbw-sp .gbw-k small{margin-left:6px;opacity:.7}');
    // 기존에 따로 들어가 있던 배너 줄은 모두 걷어 내고 같은 모양으로 다시 배치
    [].forEach.call(document.querySelectorAll('section.gbw-row, section.gbw-mob, #gbw-spacer'), function (x) { x.parentNode.removeChild(x); });
    var EN = isEn(), here = famHere(), CUR0 = famCur(), OTH = FAM.filter(function (m) { return CUR0 ? m !== CUR0 : famKey(m[0]) !== here; }), N = OTH.length, PER = 5, groups = []; // 2026-12-18: 지금 홈을 뺀 40곳을 5곳씩 본문 중간중간에
    for (var g = 0; g < N; g += PER) { var gp = OTH.slice(g, g + PER); if (gp.length < PER && N >= PER) gp = gp.concat(OTH.slice(0, PER - gp.length)); groups.push(gp); } // 마지막 묶음도 5칸 채움
    function row(list, gi) {
      var li = list.map(function (m) {
        var cur = famKey(m[0]) === here;
        return '<li><a href="' + esc(m[0]) + '" style="' + esc(m[1]) + '"' + (cur ? ' aria-current="page"' : '') + '>' +
          '<span><span class="mk"><img src="' + esc(m[5]) + '" alt="" width="62" height="62" loading="lazy" decoding="async"></span>' +
          (EN ? '<b class="ko">' + esc(m[2]) + '</b><span class="ds">' + esc(EN_DS[m[2]] || '') + '</span></span>' : '<span class="en">' + esc(m[2]) + '</span><b class="ko">' + esc(m[3]) + '</b><span class="ds">' + esc(m[4]) + '</span></span>') +
          '<span class="go">' + (cur ? (EN ? 'You are here' : '지금 보고 계신 곳') : (EN ? 'Visit →' : '바로가기 →')) + '</span>' + (cur ? '<span class="now">HERE</span>' : '') + '</a></li>';
      }).join('');
      var sec = document.createElement('section'), from = gi * PER + 1, to = Math.min(N, gi * PER + list.length);
      var lab = EN ? 'GIP FAMILY ' + from + '–' + to + ' of ' + N : 'GIP 패밀리 ' + N + '곳 중 ' + from + '–' + to;
      sec.className = 'gbw gbw-row gbw-sp'; sec.id = 'gip-banners-' + (gi + 1); sec.setAttribute('aria-label', lab);
      sec.innerHTML = '<p class="gbw-k">' + (EN ? 'GIP FAMILY' : 'GIP 패밀리') + ' <small>' + from + '–' + to + ' / ' + N + (EN ? '' : '곳') + '</small></p><nav class="gbw-nav" aria-label="' + lab + '"><ul>' + li + '</ul></nav>';
      return sec;
    }
    // 끼워 넣을 자리: 바깥쪽 섹션(다른 섹션 안이 아닌 것) 중 블록 흐름에 있는 것
    var top0 = function (e) { return e.getBoundingClientRect().top + window.scrollY; };
    var ft = document.querySelector('footer');
    // 2026-12-18: 섹션이 모자란 홈에서 마지막 묶음들이 한곳에 몰리지 않도록 후보를 넓히고(본문 큰 블록 포함) 고르게 나눠 배치
    var cand = [].filter.call(document.querySelectorAll('section, main > div, main > article, body > div, .grn, [id^="grn-"]'), function (e) {
      if (/^gip-banners|^gbw/.test(e.id || '') || /gbw/.test(e.className || '')) return false;
      if (e.parentElement && e.parentElement.closest('section, .grn')) return false;
      if (e.closest('header,footer,nav,aside,#gbr,#gip-qm,#gip-hub,dialog,[role=dialog],form')) return false;
      if (e.id === 'gip-axhq' || e.id === 'gip-fambanner' || e.id === 'gip-ai100' || e.id === 'gip-awards-notice') return false;
      var r = e.getBoundingClientRect(); if (r.height < 120 || r.width < 300) return false;
      var pd = getComputedStyle(e.parentElement).display; if (pd !== 'block' && pd !== 'flow-root' && pd !== 'contents') return false;
      return !e.closest('[hidden]') && getComputedStyle(e).position !== 'fixed';
    }).sort(function (x, y) { return top0(x) - top0(y); });
    var ft = document.querySelector('footer');
    var start = cand.length > 2 ? 2 : (cand.length ? 1 : 0); // 첫 화면(상단 박스·히어로) 다음부터
    var avail = cand.length - start, placed = [], last = -1;
    groups.forEach(function (list, gi) {
      var sec = row(list, gi), pick = null;
      if (avail > 0) {
        var want = start + Math.floor(avail * gi / groups.length);
        pick = Math.max(want, last + 1); if (pick >= cand.length) pick = null;
      }
      if (pick !== null) { cand[pick].parentNode.insertBefore(sec, cand[pick]); last = pick; }
      else if (ft) ft.parentNode.insertBefore(sec, ft); else document.body.appendChild(sec);
      placed.push(sec);
    });
    // 휴대폰: 한 묶음에 4개씩(2×2), 지금 사이트를 뺀 곳을 나눠 배치
    addCss('gbw-mob-css', 'html body section.gbw-mob{display:none}@media (max-width:640px){html body section.gbw-row.gbw-sp{display:none!important}html body section.gbw-mob{display:block!important;margin:32px auto!important;padding:0 12px!important;max-width:640px}html body section.gbw-mob .gbw-k{margin:0 0 10px;font:800 13px/1.2 system-ui,sans-serif;letter-spacing:.06em;color:#0F2A4A}html body section.gbw-mob ul{list-style:none!important;margin:0!important;padding:0!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}html body section.gbw-mob li:last-child:nth-child(odd){grid-column:1/-1}html body section.gbw-mob li{margin:0!important;padding:0!important;min-width:0}html body section.gbw-mob a{display:flex!important;flex-direction:column;align-items:center;gap:5px;min-height:112px;padding:12px 6px 10px!important;border-radius:14px;color:#fff!important;text-decoration:none!important;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.12)}html body section.gbw-mob img{width:42px!important;height:42px!important;border-radius:12px;background:#fff;object-fit:contain;padding:3px}html body section.gbw-mob b{font-size:14px;line-height:1.2;font-weight:800;word-break:keep-all}html body section.gbw-mob span{font-size:11px;opacity:.85;letter-spacing:.04em;line-height:1.15;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}');
    var mobList = FAM.filter(function (m) { return famKey(m[0]) !== here; });
    // 휴대폰: 40곳을 4곳(2개×2줄)씩 6묶음으로 나눠 본문 중간중간에 배치
    var MP = 5; // 2026-12-18: 휴대폰도 한 묶음에 5곳씩
    for (var mg = 0; mg * MP < mobList.length; mg++) {
      var part = mobList.slice(mg * MP, mg * MP + MP), mf = mg * MP + 1, mt = mg * MP + part.length; if (part.length < MP && mobList.length >= MP) part = part.concat(mobList.slice(0, MP - part.length)); // 마지막 묶음도 4칸 채움
      var mob = document.createElement('section'); mob.className = 'gbw-mob'; mob.id = 'gip-banners-mobile' + (mg ? '-' + (mg + 1) : ''); mob.setAttribute('aria-label', 'GIP 패밀리 ' + mf + '–' + mt);
      mob.innerHTML = '<p class="gbw-k">' + (EN ? 'GIP FAMILY · ' + mf + '–' + mt + ' / ' + mobList.length : 'GIP 패밀리 ' + mf + '–' + mt + ' / ' + mobList.length + '곳') + '</p><ul>' + part.map(function (m) {
        return '<li><a href="' + esc(m[0]) + '" style="' + esc(m[1]) + '"><img src="' + esc(m[5]) + '" alt="" width="42" height="42" loading="lazy" decoding="async">' + (EN ? '<b>' + esc(m[2]) + '</b><span>' + esc(EN_DS[m[2]] || '') + '</span>' : '<b>' + esc(m[3]) + '</b><span>' + esc(m[2]) + '</span>') + '</a></li>';
      }).join('') + '</ul>';
      var at = placed[Math.min(mg, placed.length - 1)];
      if (at) { if (mg >= placed.length) at.parentNode.insertBefore(mob, at.nextSibling); else at.parentNode.insertBefore(mob, at); }
    }
    // 마지막 줄이 페이지 끝에 붙으면 우측 아래 알림 카드에 가리지 않도록 여백 확보
    var last = placed[placed.length - 1];
    setTimeout(function () {
      var al = document.getElementById('gip-alert'); if (!al || !al.getBoundingClientRect().height) return;
      var need = window.innerHeight - al.getBoundingClientRect().top + 24;
      placed.forEach(function (sec) {
        var r = sec.getBoundingClientRect(), d = document.documentElement.scrollHeight - (r.bottom + window.scrollY);
        if (d < need && !document.getElementById('gbw-spacer')) { var sp = document.createElement('div'); sp.id = 'gbw-spacer'; sp.setAttribute('aria-hidden', 'true'); sp.style.cssText = 'display:block;height:' + Math.ceil(need - d) + 'px'; sec.parentNode.insertBefore(sp, sec.nextSibling); }
      });
    }, 900);
  }
  // 2026-12-18: 상단 패밀리 띠(nav.gip-family, 페이지에 박힌 40곳)에 빠진 홈을 채워 40곳 모두 보이게
  function famStripSync(n) {
    var nv = document.querySelector('nav.gip-family');
    if (!nv) { if ((n || 0) < 20) setTimeout(function () { famStripSync((n || 0) + 1); }, 500); return; }
    var have = {}; [].forEach.call(nv.querySelectorAll('a[href]'), function (a) { have[famKey(a.getAttribute('href'))] = 1; });
    var fl = [].filter.call(nv.querySelectorAll('a[href]'), function (a) { return /^https?:/.test(a.getAttribute('href')); }), last = fl[fl.length - 1];
    FAM.forEach(function (m) {
      if (have[famKey(m[0])]) return; have[famKey(m[0])] = 1;
      var a = document.createElement('a'); a.href = m[0]; a.textContent = m[3]; if (last && last.className) a.className = last.className.replace(/\b(on|active|cur)\b/g, '').trim();
      if (last && last.parentNode) { last.parentNode.insertBefore(a, last.nextSibling); last = a; } else nv.appendChild(a);
    });
    if (!nv.querySelector('[data-gm]')) { var f0 = [].filter.call(nv.querySelectorAll('a[href]'), function (a) { return /^https?:/.test(a.getAttribute('href')); })[0]; var ga = document.createElement('a'); ga.href = GM[0]; ga.textContent = '★ ' + GM[3]; ga.setAttribute('data-gm', '1'); ga.style.fontWeight = '800'; if (f0 && f0.className) ga.className = f0.className.replace(/\b(on|active|cur)\b/g, '').trim(); if (f0 && f0.parentNode) f0.parentNode.insertBefore(ga, f0); else nv.appendChild(ga); }
    var st = nv.querySelector('strong'); if (st && /FAMILY/.test(st.textContent)) st.textContent = 'GIP FAMILY ' + FAM.length;
  }
  // 2026-12-18: 페이지마다 박혀 있는 하단 「GIP 패밀리 홈페이지」 배너 목록에 빠진 홈을 채워 전체가 보이게
  function famBannerSync(n) {
    var g = document.getElementById('gfb-grid');
    if (!g || !g.children.length) { if ((n || 0) < 20) setTimeout(function () { famBannerSync((n || 0) + 1); }, 500); return; }
    var have = {}; [].forEach.call(g.querySelectorAll('a[href]'), function (a) { have[famKey(a.getAttribute('href'))] = 1; });
    var esc2 = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    FAM.forEach(function (m) {
      if (have[famKey(m[0])]) return; have[famKey(m[0])] = 1;
      var li = document.createElement('li');
      li.innerHTML = '<a href="' + esc2(m[0]) + '" aria-label="' + esc2(m[2] + ' ' + m[3] + ' — ' + m[4]) + '"><img src="' + esc2(m[5]) + '" alt="" width="60" height="60" loading="lazy" decoding="async"><span class="gfb-t"><span class="gfb-ko">' + esc2(m[3]) + '</span><b class="gfb-en">' + esc2(m[2]) + '</b><span class="gfb-ti">' + esc2(m[4]) + '</span></span></a>';
      g.appendChild(li);
    });
    if (!g.querySelector('[data-gm]')) { var gl = document.createElement('li'); gl.setAttribute('data-gm', '1'); gl.innerHTML = '<a href="' + esc2(GM[0]) + '" aria-label="' + esc2(GM[3] + ' — ' + GM[4]) + '" style="outline:2px solid #C9A227;outline-offset:-2px"><img src="' + esc2(GM[5]) + '" alt="" width="60" height="60" loading="lazy" decoding="async"><span class="gfb-t"><span class="gfb-ko">' + esc2(GM[3]) + '</span><b class="gfb-en">' + esc2(GM[2]) + '</b><span class="gfb-tid">' + esc2(GM[4]) + '</span></span></a>'; g.insertBefore(gl, g.firstChild); }
    // 2026-12-19: 패밀리에서 빠진 홈(예: 핀게임) 배너는 지우고, 모든 배너를 패밀리 목록 순서로 다시 정렬 — GIP 모멘텀이 맨 앞
    try {
      var fk = function (u) { u = String(u || ''); var q = ''; try { q = decodeURIComponent((u.split('?p=')[1] || '').split('#')[0].split('&')[0]); } catch (x) {} return famKey(u) + '|' + q + '|' + (u.split('#')[1] || ''); };
      var want = {}; FAM.forEach(function (m, i) { want[fk(m[0])] = i + 1; });
      var lis = [].slice.call(g.children), order = [];
      lis.forEach(function (li) { if (li.hasAttribute('data-gm')) { order.push([0, li]); return; } var a2 = li.querySelector('a[href]'); var k = a2 ? want[fk(a2.getAttribute('href'))] : 0; if (!k) { li.parentNode.removeChild(li); return; } order.push([k, li]); });
      var seen = {}; order.sort(function (x, y) { return x[0] - y[0]; }).forEach(function (o) { if (seen[o[0]] && o[0]) { o[1].parentNode && o[1].parentNode.removeChild(o[1]); return; } seen[o[0]] = 1; g.appendChild(o[1]); });
    } catch (e) {}
    var t = document.getElementById('gfb-title'); if (t) t.textContent = 'GIP 패밀리 ' + FAM.length + '곳 바로가기';
  }
  // 우측 레일: 40곳 배너 모두 노출, 누르면 해당 홈페이지로 이동
  function rightRail() {
    var old = document.getElementById('gbr');
    if (old && old.getAttribute('data-shared') === '1') return;
    if (old) old.parentNode.removeChild(old);
    if (!document.getElementById('gbr-css')) addCss('gbr-css-shared', GBR_CSS);
    addCss('gbr-css-fix', 'html body .gbr.open{max-height:calc(100vh - 24px)!important;padding:5px!important}html body .gbr.open{width:304px!important}html body .gbr.open .gbr-ls{display:grid!important;grid-template-columns:1fr 1fr;gap:4px!important;overflow-y:auto}html body .gbr.open .gbr-ls>li{min-width:0}html body .gbr.open .gbr-tx{min-width:0}html body .gbr.open .gbr-tx b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html body .gbr.open .gbr-mk{width:26px!important;height:26px!important}html body .gbr.open .gbr-mk img{width:20px!important;height:20px!important}html body .gbr.open .gbr-tx small{display:none!important}html body .gbr.open .gbr-tx b{font-size:12px!important;line-height:1.1!important}html body .gbr.open .gbr-tg{padding:4px 0!important}html body .gbr .gbr-sv,html body .gbr .gbr-all{display:none!important}@media(min-width:761px){html body .gbr:not(.open){--gm:clamp(18px,calc((100vh - 210px)/12 - 11px),34px);width:96px!important;max-height:calc(100vh - 100px)!important}html body .gbr:not(.open) .gbr-ls{display:grid!important;grid-template-columns:1fr 1fr;gap:4px!important;overflow:visible!important}html body .gbr:not(.open) .gbr-ls>li{min-width:0}html body .gbr:not(.open) .gbr-a{padding:3px!important}html body .gbr:not(.open) .gbr-mk{width:var(--gm)!important;height:var(--gm)!important}html body .gbr:not(.open) .gbr-mk img{width:calc(var(--gm) - 7px)!important;height:calc(var(--gm) - 7px)!important}html.gbr-on:not(.gbr-open) body{padding-right:108px!important}html.gbr-on:not(.gbr-open) body .cx-rail{right:110px!important}}@media(max-width:760px){html.gbr-open body #gip-alert{display:none!important}}');
    var EN = isEn(), here = famHere(), el = document.createElement('aside'), CUR = famCur(), LIST = FAM.filter(function (m) { return CUR ? m !== CUR : famKey(m[0]) !== here; });
    el.className = 'gbr'; el.id = 'gbr'; el.setAttribute('data-shared', '1'); el.setAttribute('aria-label', EN ? 'GIP FAMILY · ' + FAM.length + ' sites' : 'GIP 패밀리 ' + FAM.length + '곳 바로가기');
    var h = '<div class="gbr-hd"><button type="button" class="gbr-tg" aria-controls="gbr-ls"></button></div><ul class="gbr-ls" id="gbr-ls">';
    [GM].concat(LIST).forEach(function (m) {
      var bg = (m[1].match(/background\s*:\s*([^;]+)/) || [])[1] || '', c1 = (m[1].match(/--b1\s*:\s*(#[0-9A-Fa-f]{3,8})/) || [])[1] || '#334155';
      var cur = famKey(m[0]) === here;
      h += '<li style="--c:' + c1 + (bg ? ';--bg:' + esc(bg) : '') + '"><a class="gbr-a" href="' + esc(m[0]) + '"' + (cur ? ' aria-current="page"' : '') + ' title="' + esc(EN ? m[2] + ' — ' + (EN_DS[m[2]] || '') : m[3] + ' · ' + m[2] + ' — ' + m[4]) + '">' +
        '<span class="gbr-mk"><img loading="lazy" decoding="async" src="' + esc(m[5]) + '" alt="" width="30" height="30"></span>' +
        '<span class="gbr-tx"><b>' + esc(EN ? m[2] : m[3]) + '</b><small>' + esc(EN ? (EN_DS[m[2]] || '') : m[2]) + '</small></span></a></li>';
    });
    el.innerHTML = h + '</ul>'; document.body.appendChild(el);
    var R = document.documentElement, tg = el.querySelector('.gbr-tg'), op;
    try { op = localStorage.getItem('gbr-open2'); } catch (e) {}
    function set(o, keep) {
      el.classList.toggle('open', o); R.classList.toggle('gbr-open', o); tg.setAttribute('aria-expanded', o ? 'true' : 'false');
      tg.innerHTML = o ? (EN ? 'GIP ' + FAM.length + ' · Close' : 'GIP ' + FAM.length + '곳 · 접기') : 'GIP<br>' + FAM.length; tg.title = o ? (EN ? 'Close list' : '목록 접기') : (EN ? 'Open GIP FAMILY ' + LIST.length : 'GIP 패밀리 ' + LIST.length + '곳 펼치기');
      if (keep) { try { localStorage.setItem('gbr-open2', o ? '1' : '0'); } catch (e) {} }
      setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) {} }, 30);
    }
    R.classList.add('gbr-on'); set(op ? op === '1' : false);  // v1.13: 기본은 접힘(한눈 메뉴로 통합)
    tg.addEventListener('click', function () { set(!el.classList.contains('open'), 1); });
  }

  // 공통 품질 보강 10가지(2026-12-12): 모든 패밀리 사이트에 같은 기준 적용
  function polish() {
    var D = document, R = D.documentElement;
    try {
      // 1) 본문 바로가기(키보드·화면낭독기)
      if (!D.getElementById('gip-skip')) {
        var main = D.querySelector('main,[role=main],#main') || D.querySelector('section');
        if (main) { if (!main.id) main.id = 'gip-main'; var a = D.createElement('a'); a.id = 'gip-skip'; a.href = '#' + main.id; a.textContent = '본문 바로가기'; D.body.insertBefore(a, D.body.firstChild); }
      }
      // 2·3) 이미지 지연 로딩·비동기 해석(첫 화면 2장은 제외)
      [].forEach.call(D.querySelectorAll('img'), function (im, i) {
        if (i > 1 && !im.hasAttribute('loading')) im.setAttribute('loading', 'lazy');
        if (!im.hasAttribute('decoding')) im.setAttribute('decoding', 'async');
        // 5) 설명 없는 이미지는 장식용으로 표시
        if (!im.hasAttribute('alt')) im.setAttribute('alt', '');
      });
      // 4) 새 창 링크 보안
      [].forEach.call(D.querySelectorAll('a[target=_blank]'), function (a) { if (!/noopener/.test(a.rel)) a.rel = (a.rel + ' noopener').trim(); });
      // 6) 이름표 없는 입력칸에 이름 붙이기
      [].forEach.call(D.querySelectorAll('input:not([type=hidden]),select,textarea'), function (el) {
        if ((el.labels && el.labels.length) || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')) return;
        var t = el.getAttribute('placeholder') || el.getAttribute('title') || (el.type === 'file' ? '파일 선택' : '') || el.getAttribute('name') || el.id || '입력';
        el.setAttribute('aria-label', String(t).slice(0, 60));
      });
      // 버튼·링크 이름 보강(글자·이미지 설명이 모두 없을 때)
      [].forEach.call(D.querySelectorAll('a[href],button'), function (el) {
        if ((el.textContent || '').trim() || el.getAttribute('aria-label') || el.getAttribute('title') || el.querySelector('img[alt]:not([alt=""]),[aria-label]')) return;
        var h = el.getAttribute('href') || ''; el.setAttribute('aria-label', h ? '바로가기: ' + h.replace(/^https?:\/\//, '').slice(0, 40) : '버튼');
      });
      // 7) 휴대폰 주소창 색
      if (!D.querySelector('meta[name=theme-color]')) { var m = D.createElement('meta'); m.name = 'theme-color'; m.content = '#0F2A4A'; D.head.appendChild(m); }
      // 8) 키보드 포커스 표시 · 9) 움직임 줄이기 설정 존중 · 10) 인쇄 때 배너 숨김
      addCss('gip-polish-css', '#gip-skip{position:absolute;left:8px;top:-60px;z-index:2147483647;background:#0F2A4A;color:#fff;padding:10px 14px;border-radius:10px;font:700 14px/1.2 system-ui,sans-serif;text-decoration:none}#gip-skip:focus{top:8px}:focus-visible{outline:3px solid #1D4ED8;outline-offset:2px}@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}@media print{section.gbw-row,section.gbw-mob,#gbr,#gip-alert,#gip-fambanner,#upg-bar,#upg-top,.gip-strip{display:none!important}}#gip-offline{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2147483646;background:#111827;color:#fff;padding:10px 16px;border-radius:999px;font:600 14px/1.3 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25)}');
      // 10-1) 터치 영역 24px(2026-12-19): 상품 12칸·더빙 24칸·패밀리 묶음 목록의 '신청·상담 →' 링크 높이 23px → 24px (삶의 신호 페이지 제외)
      if (!/\/lifesignal/.test(location.pathname)) addCss('gip-tap24-css', 'section.g2c-b ol>li>a,section[id$="-biz12"] ol>li>a,#dub-24 ol>li>a,.sy-box details ol>li>a{min-height:24px}');
      // 11) 인터넷 끊김 안내
      if (!R.getAttribute('data-gip-off')) { R.setAttribute('data-gip-off', '1');
        window.addEventListener('offline', function () { if (D.getElementById('gip-offline')) return; var t = D.createElement('div'); t.id = 'gip-offline'; t.setAttribute('role', 'status'); t.textContent = '인터넷 연결이 끊겼어요. 다시 연결되면 자동으로 이어집니다.'; D.body.appendChild(t); });
        window.addEventListener('online', function () { var t = D.getElementById('gip-offline'); if (t) t.remove(); });
      }
    } catch (e) {}
  }

  // v1.8 2026-12-13: 공통 하단 「GIP 패밀리 소비자 안내 데스크」 — 지금 홈 마크+로고, 작은 배너 40곳(12개×2줄), 운영·판매자 표기
  //                   GIP 지주 첫 화면: 무료 도구 22가지 상자 바로 밑에 작은 배너 40곳(12개×2줄)
  function famCur() {
    var full = (location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/$/, '').replace(/\.html$/, '').replace(/\/index$/, '') + location.search).replace(/\/$/, '');
    var hit = null;
    FAM.forEach(function (m) { var u = String(m[0]).replace(/^https?:\/\/(www\.)?/, '').split('#')[0].replace(/\/(\?|$)/, '$1'); try { u = decodeURIComponent(u); full = decodeURIComponent(full); } catch (e) {} if (!hit && u === full) hit = m; });
    if (!hit) { var hk = famHere(); FAM.forEach(function (m) { if (!hit && famKey(m[0]) === hk && String(m[0]).indexOf('?') < 0 && String(m[0]).indexOf('#') < 0) hit = m; }); }
    return hit;
  }
  var GD_CSS = '#gip-desk,#gip-famtop{box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0F172A}#gip-desk *,#gip-famtop *{box-sizing:border-box}' +
    '#gip-desk{max-width:1240px;margin:40px auto 24px;padding:0 12px}#gip-desk .gd-in{background:#fff;border:1px solid #E2E8F0;border-radius:22px;box-shadow:0 10px 30px rgba(15,23,42,.08);padding:22px clamp(14px,2.4vw,28px) 0;overflow:hidden}' +
    '#gip-desk .gd-top{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;margin-bottom:16px}#gip-desk .gd-tt{flex:1 1 300px;min-width:0}#gip-desk .gd-tt small{display:block;font-size:12px;font-weight:800;letter-spacing:.14em;color:#B45309}#gip-desk h2{margin:2px 0 4px;font-size:clamp(21px,2.4vw,28px);line-height:1.25;font-weight:900;color:#0F2A4A;word-break:keep-all}#gip-desk .gd-tt p{margin:0;font-size:14px;line-height:1.55;color:#475569;word-break:keep-all}' +
    '#gip-desk .gd-here{flex:0 1 auto;display:flex;align-items:center;gap:12px;padding:10px 16px 10px 10px;border-radius:16px;color:#fff;text-decoration:none;min-width:0;max-width:100%}#gip-desk .gd-here .mk{flex:none;width:58px;height:58px;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px rgba(255,255,255,.85)}#gip-desk .gd-here .mk img{width:48px;height:48px;object-fit:contain}#gip-desk .gd-here .lg{min-width:0;line-height:1.2}#gip-desk .gd-here .lg em{display:block;font-style:normal;font-size:12px;font-weight:900;letter-spacing:.08em;color:var(--b2,#fff)}#gip-desk .gd-here .lg b{display:block;font-size:22px;font-weight:900;word-break:keep-all}#gip-desk .gd-here .lg span{display:block;font-size:12.5px;opacity:.92;margin-top:2px;word-break:keep-all}' +
    '.gd-grid{list-style:none!important;margin:0!important;padding:0!important;display:grid!important;grid-template-columns:repeat(12,minmax(0,1fr));gap:8px}.gd-grid li{margin:0!important;padding:0!important;min-width:0;list-style:none!important}.gd-grid li::before{display:none!important}' +
    '.gd-grid a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;height:84px;padding:8px 4px;border-radius:12px;color:#fff!important;text-decoration:none!important;text-align:center;box-shadow:0 2px 6px rgba(15,23,42,.14);transition:transform .15s,box-shadow .15s}.gd-grid a:hover,.gd-grid a:focus-visible{transform:translateY(-2px);box-shadow:0 8px 18px rgba(15,23,42,.22)}.gd-grid a:focus-visible{outline:3px solid #F59E0B;outline-offset:2px}' +
    '.gd-grid .mk{width:36px;height:36px;border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center;flex:none}.gd-grid .mk img{width:30px;height:30px;object-fit:contain}.gd-grid b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;max-width:100%;font-size:11.5px;line-height:1.15;font-weight:800;word-break:break-all;overflow:hidden;text-shadow:0 1px 2px rgba(0,0,0,.25)}' +
    '#gip-desk .gd-op{display:flex;flex-wrap:wrap;gap:8px 28px;justify-content:center;margin:20px calc(-1 * clamp(14px,2.4vw,28px)) 0;padding:14px 18px;background:#0F2A4A;color:#E2E8F0;font-size:13.5px;line-height:1.55;text-align:center}#gip-desk .gd-op b{color:#FCD34D;margin-right:6px}#gip-desk .gd-op a{color:#fff;text-decoration:underline}' +
    '#gip-desk .gd-grid{max-width:70%;margin:0 auto!important;gap:6px}#gip-desk .gd-grid a{height:59px;gap:4px;padding:5px 3px;border-radius:9px}#gip-desk .gd-grid .mk{width:25px;height:25px;border-radius:7px}#gip-desk .gd-grid .mk img{width:21px;height:21px}#gip-desk .gd-grid b{font-size:11px}@media (max-width:720px){#gip-desk .gd-grid{max-width:100%}#gip-desk .gd-grid a{height:56px}}' + /* 2026-12-13 데스크 안 배너 30% 축소 */
    '#gip-desk .gd-ct{margin:0 calc(-1 * clamp(14px,2.4vw,28px));padding:12px 18px 16px;background:#0B2140;color:#E2E8F0;text-align:center}#gip-desk .gd-ct-h{display:block;font-size:12px;letter-spacing:.12em;color:#FCD34D;margin-bottom:8px}#gip-desk .gd-ct ul{list-style:none!important;margin:0 auto!important;padding:0!important;display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:6px 10px;max-width:1100px}#gip-desk .gd-ct li{margin:0!important;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,.07);font-size:13px;line-height:1.4;min-width:0;word-break:break-all}#gip-desk .gd-ct li::before{display:none!important}#gip-desk .gd-ct li span{display:block;font-size:11.5px;color:#CBD5E1}#gip-desk .gd-ct a{color:#fff;font-weight:800;text-decoration:none}#gip-desk .gd-ct a:hover{text-decoration:underline}@media (max-width:480px){#gip-desk .gd-ct ul{grid-template-columns:repeat(2,minmax(0,1fr))}#gip-desk .gd-ct li:last-child{grid-column:1/-1}}' + /* 2026-12-13 데스크 연락처 */
    '#gip-desk .gd-sf{margin:0 calc(-1 * clamp(14px,2.4vw,28px));padding:14px 18px 18px;background:#F8FAFC;border-top:1px solid #E2E8F0;color:#0F2A4A}#gip-desk .gd-sf-h{display:block;text-align:center;font-size:14px;margin-bottom:10px}#gip-desk .gd-sf ol{list-style:none!important;margin:0 auto!important;padding:0!important;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:1100px}#gip-desk .gd-sf li{margin:0!important;padding:9px 11px;border:1px solid #E2E8F0;border-radius:10px;background:#fff;min-width:0}#gip-desk .gd-sf li::before{display:none!important}#gip-desk .gd-sf li b{display:block;font-size:13.5px;color:#0F2A4A}#gip-desk .gd-sf li span{display:block;font-size:12.5px;line-height:1.55;color:#475569;margin-top:2px;word-break:keep-all}#gip-desk .gd-sf a{color:#1D4ED8;font-weight:800}@media (max-width:900px){#gip-desk .gd-sf ol{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:480px){#gip-desk .gd-sf ol{grid-template-columns:1fr}}' + /* 2026-12-13 구독·환불 안심 약속 */
    '#gip-famtop{max-width:960px;margin:12px auto 18px;padding:0}#gip-famtop .ft-k{display:flex;align-items:center;justify-content:space-between;margin:0 2px 8px;font-size:13px;font-weight:900;color:#0F2A4A}#gip-famtop .ft-k a{font-size:12.5px;color:#1D4ED8}#gip-famtop .gd-grid a{height:76px}' +
    'html body nav.gip-family{display:none!important}' +
    '@media (max-width:1000px){.gd-grid{grid-template-columns:repeat(8,minmax(0,1fr))}}@media (max-width:720px){.gd-grid{grid-template-columns:repeat(6,minmax(0,1fr))}#gip-famtop{margin:10px 12px 16px}}@media (max-width:480px){.gd-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.gd-grid a{height:78px}#gip-desk .gd-here .lg b{font-size:19px}}' +
    '.gd-grid b{word-break:keep-all!important;overflow-wrap:anywhere}#gip-desk .gd-grid,#gip-famtop .gd-grid{max-width:100%;grid-template-columns:repeat(8,minmax(0,1fr))}#gip-desk .gd-grid a{height:auto;min-height:59px}#gip-desk .gd-grid b{font-size:11.5px;line-height:1.2}' +
    '@media (max-width:720px){#gip-desk .gd-grid,#gip-famtop .gd-grid{grid-template-columns:repeat(6,minmax(0,1fr))}#gip-desk .gd-grid a{min-height:56px}}@media (max-width:480px){#gip-desk .gd-grid,#gip-famtop .gd-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}' + /* 2026-12-16 v1.24 데스크 배너 글자 잘림 해결: 12칸×70%(칸 52px) → 8칸×3줄 전체 폭 */
    '#gip-more{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0}#gip-more a{flex:1 1 260px;display:flex!important;align-items:center;justify-content:center;min-height:56px;padding:12px 18px;border-radius:12px;font-size:17px;font-weight:800;line-height:1.35;text-align:center;text-decoration:none!important;word-break:keep-all}#gip-more .n{background:#fff!important;color:#0F2A4A!important;border:2px solid #0F2A4A}#gip-more .g{background:#0F2A4A!important;color:#fff!important;border:2px solid #0F2A4A}#gip-more a:focus-visible{outline:3px solid #F0B429;outline-offset:2px}' +
    '@media (prefers-reduced-motion:reduce){.gd-grid a{transition:none}}@media print{#gip-desk,#gip-famtop{display:none}}';
  function gdGrid(list, label) {
    return '<ul class="gd-grid" aria-label="' + esc(label) + '">' + [GM].concat(list).map(function (m) {
      return '<li><a href="' + esc(m[0]) + '" style="' + esc(m[1]) + '" title="' + esc(m[3] + ' · ' + m[2] + ' — ' + m[4]) + '"><span class="mk"><img src="' + esc(m[5]) + '" alt="" width="30" height="30" loading="lazy" decoding="async"></span><b>' + esc(m[3]) + '</b></a></li>';
    }).join('') + '</ul>';
  }
  function deskBox() {
    if (document.getElementById('gip-desk')) return;
    addCss('gip-desk-css', GD_CSS);
    var cur = famCur(), me = cur || FAM[0];
    var others = FAM.filter(function (m) { return m !== me; });
    var st = String(me[1]);
    var sec = document.createElement('section'); sec.id = 'gip-desk'; sec.setAttribute('aria-labelledby', 'gip-desk-h');
    sec.innerHTML = '<div class="gd-in"><div class="gd-top"><div class="gd-tt"><small>GIP FAMILY CUSTOMER DESK</small><h2 id="gip-desk-h">GIP 패밀리 소비자 안내 데스크</h2><p>' + FAM.length + '개 홈 어디에서든 같은 창구로 안내해 드립니다. 아래에서 필요한 홈을 바로 고르세요.</p></div>' +
      '<a class="gd-here" href="' + esc(me[0]) + '" style="' + esc(st) + '" aria-label="' + esc((cur ? '지금 보고 계신 곳: ' : '') + me[3] + ' ' + me[2]) + '"><span class="mk"><img src="' + esc(me[5]) + '" alt="" width="48" height="48" decoding="async"></span><span class="lg"><em>' + esc(me[2]) + '</em><b>' + esc(me[3]) + '</b><span>' + esc(me[4]) + '</span></span></a></div>' +
      gdGrid(others, 'GIP 패밀리 ' + FAM.length + '곳') +
      '<div id="gip-more"><a class="n" href="https://www.thedailymoney.com/" target="_blank" rel="noopener">더 자세한 기사는 데일리머니에서 확인</a><a class="g" href="https://www.gipax.kr/">더 자세한 내용은 지팍스 오르빗으로 이동 →</a></div>' +
      '<div class="gd-op"><span><b>GIP 운영</b>국회일보사 · 대표 조찬우 · 서울 강남구 강남대로92길 31, 6층 6107호 · 대표전화 <a href="tel:027833114">02-783-3114</a> / <a href="tel:027835114">02-783-5114</a></span><span><b>각 홈 상품 판매자</b>국회일보사</span></div><div class="gd-ct" role="region" aria-label="GIP 패밀리 연락처"><b class="gd-ct-h">문의 연락처</b><ul><li><span>대표전화</span><a href="tel:027833114">02-783-3114</a></li><li><span>대표전화</span><a href="tel:027835114">02-783-5114</a></li><li><span>상품개발실</span><a href="tel:027827114">02-782-7114</a></li><li><span>제휴 / 협력 문의</span><a href="tel:027837373">02-783-7373</a></li><li><span>소비자 불만 신고</span><a href="tel:027832999">02-783-2999</a></li><li><span>해외 협력 문의</span><a href="tel:027833353">02-783-3353</a></li><li><span>이메일</span><a href="mailto:news@dailypress.co.kr">news@dailypress.co.kr</a></li></ul></div><div class="gd-sf" id="gip-safe" role="region" aria-label="구독·환불 안심 약속"><b class="gd-sf-h">구독·환불 안심 약속</b><ol><li><b>해지는 언제든, 위약금 없이</b><span>해지하면 다음 결제일부터 청구하지 않습니다.</span></li><li><b>결제 전에 먼저 안내</b><span>가격(부가세 포함 여부)·포함 범위·결제 주기를 결제 전에 알려 드립니다.</span></li><li><b>갱신 7일 전 알림</b><span>정기 결제는 다음 결제 7일 전에 미리 알려 드립니다.</span></li><li><b>7일 안 청약철회</b><span>전자상거래법에 따라 구매 후 7일 안에 철회할 수 있습니다. 디지털 콘텐츠는 내려받거나 이용을 시작한 뒤에는 제한될 수 있으며, 결제 전에 알려 드립니다.</span></li><li><b>불만은 바로 접수</b><span>소비자 불만 신고 <a href="tel:027832999">02-783-2999</a> · <a href="mailto:news@dailypress.co.kr?subject=%5B%EC%86%8C%EB%B9%84%EC%9E%90%20%EB%B6%88%EB%A7%8C%5D">news@dailypress.co.kr</a> — 영업일 1일 안에 1차 답변</span></li><li><b>그래도 해결이 안 되면</b><span>한국소비자원 1372 소비자상담센터에 도움을 요청하실 수 있습니다.</span></li></ol></div></div>';
    var ft = document.querySelector('body > footer') || document.querySelector('footer'), nv = document.querySelector('nav.gip-family');
    if (ft && ft.parentNode) ft.parentNode.insertBefore(sec, ft); else if (nv && nv.parentNode) nv.parentNode.insertBefore(sec, nv.nextSibling); else document.body.appendChild(sec);
    deskBottom(0);
    // 2026-12-27 대표 지시: 배너를 줄여 가로 10 × 세로 20, 홈 200곳 모두 노출
    if (!document.getElementById('gip-desk200-js')) { var d2 = document.createElement('script'); d2.id = 'gip-desk200-js'; d2.src = 'https://baroapp.kr/shared/gip-desk200.js?v=1'; d2.async = true; document.head.appendChild(d2); }
  }
  // 2026-12-18: 안내 데스크 안 — 감사 물풍선·유니콘 성장 지원 띠(40개 홈 공통)
  function deskBalloon(n) {
    n = n || 0;
    var d = document.getElementById('gip-desk'), inn = d && (d.querySelector('.gd-in') || d);
    if (!inn) { if (n < 20) setTimeout(function () { deskBalloon(n + 1); }, 600); return; }
    if (document.getElementById('gip-balloon')) return;
    addCss('gip-balloon-css', '#gip-balloon{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;margin:18px 0 0;padding:14px 16px;border-radius:14px;background:linear-gradient(90deg,#E0F2FE,#F0F9FF);border:1px solid #BAE6FD}#gip-balloon .gb-t{flex:1 1 320px;min-width:0}#gip-balloon b{display:block;font-size:16px;color:#0C4A6E;word-break:keep-all}#gip-balloon span{display:block;font-size:13px;color:#334155;line-height:1.55;word-break:keep-all}#gip-balloon .gb-a{display:flex;flex-wrap:wrap;gap:8px}#gip-balloon a{display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;font-size:14px;font-weight:800;text-decoration:none;white-space:nowrap}#gip-balloon a.w{background:#0284C7;color:#fff}#gip-balloon a.u{background:#0F2A4A;color:#FCD34D}#gip-balloon .gb-tip{margin:8px 0 0;padding:8px 10px;border-radius:10px;background:#fff;font-size:14px;line-height:1.55;color:#0F172A;word-break:keep-all}#gip-balloon .gb-tip b{color:#0369A1;margin-right:4px}#gip-balloon a:focus-visible{outline:3px solid #F59E0B;outline-offset:2px}');
    var host = location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/$/, '');
    var el = document.createElement('div'); el.id = 'gip-balloon';
    el.innerHTML = '<div class="gb-t"><b>중소기업 지원 백화점 GIP — 40개 홈이 함께 키웁니다</b><span>무료로 시작 → 첫 구매 → 반복 이용 → 성장 구축 → 도약, 회사 크기에 맞는 다음 단계를 한곳에서. 도움이 됐다면 물풍선으로 응원해 주세요. 물풍선마다 감사 선물(1년 달력·IR 템플릿·CEO 점검표 등)을 드립니다(기부금이 아닌 응원 결제, 영수증 발행).</span><p class="gb-tip" hidden></p></div><div class="gb-a"><a class="u" href="https://www.gipax.kr/growth/#road">5단 성장 로드맵</a><a class="u" href="https://www.gipax.kr/growth/#invest">투자 준비 진단</a><a class="w" href="https://www.gipax.kr/growth/?from=' + encodeURIComponent(host) + '#balloon">💧 물풍선 보내기</a></div>';
    try { var kd = new Date(Date.now() + 9 * 3600e3), ks = '' + kd.getUTCFullYear() + (kd.getUTCMonth() + 1) + kd.getUTCDate(), hk = location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/$/, '').replace(/\.html$/, '').replace(/\/index$/, ''), qp = ''; try { qp = new URLSearchParams(location.search).get('p') || ''; } catch (e) {}
      if (/gip-reserve/.test(hk)) hk = 'gip-reserve?p=' + qp;
      fetch('https://baroapp.kr/shared/council.json?d=' + ks).then(function (r) { return r.ok ? r.json() : null; }).then(function (c) { var it = c && c.items && c.items[hk]; var tp = el.querySelector('.gb-tip'); if (it && it.tip && tp) { tp.innerHTML = '<b>오늘의 꿀팁</b> '; tp.appendChild(document.createTextNode(it.tip)); tp.hidden = false; } }).catch(function () {}); } catch (e) {}
    var op = inn.querySelector('.gd-op'); if (op) inn.insertBefore(el, op); else inn.appendChild(el);
  }
  // 2026-12-18: 소비자 안내 데스크는 모든 홈에서 본문 맨 아래(바닥글 바로 위) — 다른 상자가 늦게 붙어도 다시 맨 아래로
  function deskBottom(n) {
    var d = document.getElementById('gip-desk'); if (!d) return;
    var fts = [].slice.call(document.querySelectorAll('footer')).filter(function (f) { return !d.contains(f) && !f.closest('#gip-desk,#gip-ai100,nav'); });
    var ft = document.querySelector('body > footer') || fts.pop();
    if (ft && ft.parentNode) { var p = ft.previousElementSibling; while (p && (p.tagName === 'SCRIPT' || p.tagName === 'STYLE' || p.id === 'gbw-spacer')) p = p.previousElementSibling; if (p !== d) ft.parentNode.insertBefore(d, ft); }
    else { var last = document.body.lastElementChild; while (last && (last.tagName === 'SCRIPT' || last.tagName === 'STYLE')) last = last.previousElementSibling; if (last !== d) document.body.appendChild(d); }
    if (n < 30) setTimeout(function () { deskBottom(n + 1); }, 600);
  }
  // 2026-12-18: 40곳 패밀리 배너는 모든 홈에서 사이트 하단(AI 100 상자·안내 데스크 바로 위)에 — 페이지에 없으면 새로 만듦
  // 2026-12-19 대표 지시: 마크(로고) 위 군청색 띠 2개(#gip-hubtop·#gip-hook39)와 24개국 언어 줄 밑 띠(#gip-hubband)를 첫 큰 상자(상단 박스) 바로 밑으로 옮김 — 무료 진단 줄(#gip-hero)이 붙어 있으면 그 밑
  function bandsBelowTop() {
    var big = null, S = ['#gip-gbb', '#gip-top5', '#gip-axhq', '.hero-masthead', '.h3-hero', '.gg-hero', 'main .hero', 'section.hero', '.hero', 'main > section'];
    for (var i = 0; i < S.length && !big; i++) { var c = document.querySelector(S[i]); if (c && c.offsetHeight > 200 && !c.closest('#gip-hub,#gip-hubtop,header,nav,footer')) big = c; }
    if (!big || !big.parentNode) return;
    var at = big, nx = big.nextElementSibling;
    while (nx && /^(STYLE|SCRIPT|LINK)$/.test(nx.tagName)) nx = nx.nextElementSibling;
    if (nx && nx.id === 'gip-hero') at = nx;
    ['gip-hubtop', 'gip-hook39', 'gip-hubband'].forEach(function (id) {
      var e = document.getElementById(id); if (!e || e === big || e.contains(big) || e.getAttribute('data-spread')) return; /* 2026-12-20: 홈별로 중간 배치한 띠는 건드리지 않음 */
      if (at.nextElementSibling !== e) at.parentNode.insertBefore(e, at.nextSibling);
      var st = document.getElementById('gip-hook39-style'); if (id === 'gip-hook39' && st && st.nextElementSibling !== e && st.parentNode === e.parentNode) {}
      at = e;
    });
  }
  function famBottom(n) {
    n = n || 0;
    // 2026-12-19: 대표 지시로 하단 'GIP 패밀리 40곳 바로가기' 상자 삭제(모든 홈) — 오른쪽 세로 배너는 유지
    addCss('gip-fam-off-css', '#gip-fambanner,#gip-fam30{display:none!important}');
    try { bandsBelowTop(); } catch (e) {}
    ['gip-fambanner','gip-fam30'].forEach(function (id) { var e = document.getElementById(id); if (e && e.parentNode) e.parentNode.removeChild(e); });
    if (n < 30) setTimeout(function () { famBottom(n + 1); }, 600);
    return;
    var b = document.getElementById('gip-fambanner') || document.getElementById('gip-fam30');
    if (!b && n >= 6) {
      addCss('gip-desk-css', GD_CSS);
      addCss('gip-fam30-css', '#gip-fam30{box-sizing:border-box;max-width:960px;margin:16px auto;padding:0 12px;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0F172A}#gip-fam30 .ft-k{display:flex;align-items:center;justify-content:space-between;margin:0 2px 8px;font-size:15px;font-weight:800}@media print{#gip-fam30{display:none}}');
      b = document.createElement('section'); b.id = 'gip-fam30'; b.setAttribute('aria-label', 'GIP 패밀리 ' + FAM.length + '곳 바로가기');
      b.innerHTML = '<p class="ft-k"><span>GIP 패밀리 ' + FAM.length + '곳 바로가기</span></p>' + gdGrid(FAM, 'GIP 패밀리 ' + FAM.length + '곳');
    }
    if (b) {
      var anc = document.getElementById('gip-ai100') || document.getElementById('gip-desk');
      if (!anc) { var fts = [].slice.call(document.querySelectorAll('footer')).filter(function (f) { return !f.closest('#gip-desk,#gip-ai100,#gip-fambanner,nav'); }); anc = document.querySelector('body > footer') || fts.pop(); }
      if (anc && anc.parentNode && anc !== b && anc.previousElementSibling !== b) anc.parentNode.insertBefore(b, anc);
      else if (!anc && !b.parentNode) document.body.appendChild(b);
      var t = document.getElementById('gfb-title'); if (t && !/바로가기/.test(t.textContent)) t.textContent = 'GIP 패밀리 ' + FAM.length + '곳 바로가기';
    }
    if (n < 30) setTimeout(function () { famBottom(n + 1); }, 600);
  }
  function hubTop(n) { return; /* 2026-12-18: 40곳 배너는 famBottom 이 모든 홈 하단에 둠 */
    if (location.hostname.replace(/^www\./, '') !== 'globalinvestpartner.com' || !/^\/(index\.html)?$/.test(location.pathname)) return;
    if (document.getElementById('gip-famtop')) return;
    var hero = document.getElementById('gip-hero');
    if (!hero) { if ((n || 0) < 40) setTimeout(function () { hubTop((n || 0) + 1); }, 150); return; }
    addCss('gip-desk-css', GD_CSS);
    var box = document.createElement('section'); box.id = 'gip-famtop'; box.setAttribute('aria-label', 'GIP 패밀리 바로가기');
    var FT = FAM.filter(function (m) { return famKey(m[0]) !== 'globalinvestpartner.com'; });
    box.innerHTML = '<p class="ft-k"><span>GIP 패밀리 ' + FT.length + '곳 바로가기</span><a href="#sites">전체 안내 ↓</a></p>' + gdGrid(FT, 'GIP 패밀리');
    hero.parentNode.insertBefore(box, hero.nextSibling);
  }
  window.GIP_FAM = FAM;

  // v1.9 2026-12-13: ① 큰 박스 맨 위 — 무료 진단 줄(#gip-hero)은 첫 큰 박스 밑으로 ② 상하 빈 간격 3cm(113px) 이하 — 안팎 여백 48px 상한(같은 출처 iframe 포함)
  //                   ③ 하단 「도움이 됐다면 → 삶의 신호 가서 내 사주 보기」 빨간 박스 ④ 바로앱 상자는 소비자 안내 데스크 위로
  function placeTop(n) {
    var hero = document.getElementById('gip-hero');
    if (!hero) { if ((n || 0) < 40) setTimeout(function () { placeTop((n || 0) + 1); }, 150); else hubTop(); return; }
    if (!hero.getAttribute('data-moved')) {
      var big = null, hy = hero.getBoundingClientRect().top;
      ['#gip-top5', '#gip-axhq', '.hero-masthead', '.h3-hero', '.gg-hero'].forEach(function (s) { var c = document.querySelector(s); if (c && c.offsetHeight > 250 && (!big || (big.compareDocumentPosition(c) & 2))) big = c; });
      if (!big) { var nx = hero.nextElementSibling; while (nx && (/^(STYLE|SCRIPT|LINK|TEMPLATE|NOSCRIPT)$/.test(nx.tagName) || !nx.offsetHeight)) nx = nx.nextElementSibling; if (nx && nx.offsetHeight > 250 && nx.id !== 'gip-famtop') big = nx; }
      if (big && big.getBoundingClientRect().top < hy + 3000) big.parentNode.insertBefore(hero, big.nextSibling);
      hero.setAttribute('data-moved', '1');
    }
    hubTop();
  }
  var GAPMAX = 24;
  function gapFix(doc) {
    doc = doc || document; var W = doc.defaultView; if (!W || !doc.body) return;
    var props = [['paddingTop', 'padding-top'], ['paddingBottom', 'padding-bottom'], ['marginTop', 'margin-top'], ['marginBottom', 'margin-bottom']];
    var all = doc.body.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) {
      var e = all[i]; if (/^(SCRIPT|STYLE|LINK|META|BR|svg|path|OPTION)$/i.test(e.tagName)) continue;
      if (e.closest && e.closest('#gbr,#gip-lang,#gip-lang-panel,.gsn,.aic,dialog,#gip-hub')) continue;
      var cs = W.getComputedStyle(e); if (cs.display === 'none' || cs.position === 'fixed' || cs.position === 'absolute') continue;
      var g15 = e.hasAttribute && e.hasAttribute('data-g15'); for (var k = 0; k < 4; k++) { if (g15 && k >= 2) continue; var v = parseFloat(cs[props[k][0]]); if (v > GAPMAX) e.style.setProperty(props[k][1], GAPMAX + 'px', 'important'); }
      if ((cs.display.indexOf('grid') > -1 || cs.display.indexOf('flex') > -1) && parseFloat(cs.rowGap) > GAPMAX) e.style.setProperty('row-gap', GAPMAX + 'px', 'important');
      var pe = e.parentElement; if (pe && parseFloat(cs.marginBottom) > 0) { var pcs = W.getComputedStyle(pe); if (pcs.display.indexOf('grid') > -1 && parseFloat(pcs.rowGap) >= 12) e.style.setProperty('margin-bottom', '0px', 'important'); }
      if (cs.minHeight && parseFloat(cs.minHeight) > 0 && cs.minHeight.indexOf('px') > 0 && e.scrollHeight < parseFloat(cs.minHeight) - GAPMAX * 2 && !e.querySelector('canvas,iframe,video,img')) e.style.setProperty('min-height', '0', 'important');
    }
  }
  function gapAll() {
    try { gapFix(document); } catch (e) {}
    [].forEach.call(document.querySelectorAll('iframe'), function (f) {
      try { var d = f.contentDocument; if (!d || !d.body) return; gapFix(d); var h = d.body.scrollHeight + 8; if (h > 200 && f.style.height && Math.abs(parseFloat(f.style.height) - h) > 4) f.style.height = h + 'px'; } catch (e) {}
    });
  }
  function sajuBox() { return; /* 2026-12-17 대표 지시: 「도움이 됐다면 → 사주 보러 가기」 바 40개 홈 삭제 */
    if (document.getElementById('gip-saju') || /\/lifesignal(\/|$)/.test(location.pathname)) return;
    addCss('gip-saju-css', '#gip-saju{max-width:1240px;margin:28px auto 0;padding:0 12px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif}#gip-saju a{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 16px;padding:18px 22px;border-radius:18px;background:#C8102E;color:#fff!important;text-decoration:none!important;box-shadow:0 8px 22px rgba(200,16,46,.28);box-sizing:border-box}#gip-saju b{font-size:20px;font-weight:900;color:#fff}#gip-saju small{display:block;font-size:13px;font-weight:600;color:#fff;opacity:.92;margin-top:2px}#gip-saju .go{background:#fff;color:#C8102E;border-radius:999px;padding:9px 18px;font-weight:900;font-size:16px;white-space:nowrap}#gip-saju a:hover .go,#gip-saju a:focus-visible .go{background:#FFE4E6}#gip-saju a:focus-visible{outline:3px solid #111;outline-offset:3px}');
    var d = document.createElement('div'); d.id = 'gip-saju';
    var ic = /(^|\.)intelcore\.kr$/.test(location.hostname) && !/^\/(qlens|solo)/.test(location.pathname);  // v1.20: 인텔코어 전용 문구(운칠기삼·오늘의 일진)
    d.innerHTML = ic ? '<a href="https://www.gipax.kr/lifesignal/"><span><b>INTELCORE 도움이 됐다면</b><small>운칠기삼(運七技三) — 오늘의 일진이 궁금하다면 GIP 패밀리 「삶의 신호」로</small></span><span class="go">오늘의 일진 보기 →</span></a>'
      : '<a href="https://www.gipax.kr/lifesignal/"><span><b>도움이 됐다면</b><small>GIP 패밀리 「삶의 신호」 — 무료 오늘의 운세·띠별 운세·AI 사주</small></span><span class="go">삶의 신호 가서 내 사주 보기 →</span></a>';
    var desk = document.getElementById('gip-desk'); if (desk && desk.parentNode) desk.parentNode.insertBefore(d, desk);
  }
  var BARO_ID = { 'globalinvestpartner.com': 'hub', 'intelcore.kr': 'intelcore', 'intelcore.kr/qlens': 'qlens', 'intelcore.kr/solo': 'solo', 'newsengineai.com': 'newsengine', 'fingame.kr': 'fingame', 'kidsmoneyai.com': 'kidsmoney', 'bojo24.co.kr': 'bojo24', 'policyfund.co.kr': 'policyfund', 'bizauto.co.kr': 'bizauto', 'gipax.kr': 'aitx', 'gipax.kr/agentbuild': 'agentbuild', 'gipax.kr/content': 'content', 'gipax.kr/creator': 'creator', 'matgimai.com': 'matgimai' };
  function baroBox() {
    var desk = document.getElementById('gip-desk'); if (!desk || location.hostname.replace(/^www\./, '') === 'baroapp.kr') return;
    var box = document.getElementById('baroapp-widget');
    if (!box) { box = document.createElement('div'); box.id = 'baroapp-widget'; }
    var saju = document.getElementById('gip-saju'), ref = saju || desk;
    if (box.nextElementSibling !== ref) ref.parentNode.insertBefore(box, ref);
    if (!document.querySelector('script[src*="baroapp.kr/embed/widget.js"]')) {
      var s = document.createElement('script'); s.src = 'https://baroapp.kr/embed/widget.js'; s.defer = true; s.setAttribute('data-site', BARO_ID[famHere()] || ''); document.body.appendChild(s);
    }
  }
  /* 상자 색이 나중에 바뀌는 화면이 있어, 글자와 바탕의 구분을 몇 번 더 본다 */
  function again100() {
    var C = [].slice.call(document.querySelectorAll('[data-b100c]')).map(function (x) { var s = x.style, t = [x, s.getPropertyValue('transition'), s.getPropertyPriority('transition')]; s.setProperty('transition', 'none', 'important'); s.removeProperty('color'); if (x.dataset.b100c) s.setProperty('color', x.dataset.b100c); delete x.dataset.b100c; return t; });   // 앞에서 고친 글자색은 원래대로 돌려놓고 다시 본다
    document.querySelectorAll('[data-b100]').forEach(function (x) { delete x.dataset.b100; }); base100();
    if (C.length) { void document.body.offsetWidth; C.forEach(function (t) { getComputedStyle(t[0]).color; if (t[1]) t[0].style.setProperty('transition', t[1], t[2]); else t[0].style.removeProperty('transition'); }); }
  }
  /* 100가지 검증 공통 기준: 작은 글자·입력칸·대비·줄 길이, 멈춘 홈으로 가는 길 */
  function base100() {
    if (!document.getElementById('gip-base100')) { var st = document.createElement('style'); st.id = 'gip-base100'; st.textContent = 'html body .gcart-p{display:inline-block!important;min-height:24px!important;line-height:24px!important}.gip-upg.up{font-size:12px!important}[class*="gip-"] li>a>b,li>details.a-bal>small,[class*="gd-"] li>a>b,[id^="gip-"] li>a>b{font-size:12px!important}#gip-in-form input,#gip-in-form textarea,#gip-in-form select{font-size:16px!important}img[src*="/brand/rail/"]{object-fit:contain!important}#gip-jobs .j-src,.s-src{max-width:60em!important}.gbr-hd button,.gbr-tg{min-height:24px!important}input.a-q,input.a-nm,input.a-tn{font-size:16px!important}details.a-bal>summary{padding-top:5px!important;padding-bottom:5px!important}@media(max-width:720px){summary{min-height:32px;align-content:center}button.gcart-p,button.nx2{min-height:32px!important}}details.a-bal>a,#gip-balloon .gb-a>a.w{background-color:#075985!important;color:#fff!important}'; document.head.appendChild(st); }
    document.querySelectorAll('input,textarea,select').forEach(function (i) { if (!/^(checkbox|radio|range|file|color|hidden)$/.test(i.type) && parseFloat(getComputedStyle(i).fontSize) < 16) i.style.setProperty('font-size', '16px', 'important'); });
    var Z = [], W = [], L = function (c) { c = c.map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }, P = function (t) { var m = (t.match(/[\d.]+(?:e-?\d+)?/g) || []).map(Number); return /^rgb/.test(t) ? m : /^color\(srgb /.test(t) ? m.map(function (v, i) { return i < 3 ? v * 255 : v; }) : null; };
    var back = function (e) { for (; e; e = e.parentElement) { var s = getComputedStyle(e), c = P(s.backgroundColor); if (!c || s.backgroundImage !== 'none' || e.tagName === 'VIDEO') return null; if (c.length < 4 || c[3] > .95) return c.slice(0, 3); if (c[3] > .02 || s.position === 'absolute') return null; } return [255, 255, 255]; };
    var sharp = function (x) { var s = getComputedStyle(x), c = P(s.color), b = back(x); if (!b || !c || (c.length > 3 && c[3] < .9)) return; var f = parseFloat(s.fontSize), need = f >= 24 || (f >= 18.6 && +s.fontWeight >= 700) ? 3 : 4.5, lb = L(b), R = function (k) { var l = L(k); return (Math.max(l, lb) + .05) / (Math.min(l, lb) + .05); }; c = c.slice(0, 3); if (R(c) >= need) return; var to = lb > .18 ? 0 : 255, k = c; for (var i = 1; i <= 20 && R(k) < need + .5; i++) k = c.map(function (v) { return Math.round(v + (to - v) * i / 20); }); W.push([x, 'color', 'rgb(' + k.join(',') + ')']); };
    document.querySelectorAll('p:not([data-b100]),li:not([data-b100])').forEach(function (x) { if (x.children.length < 4 && x.textContent.length > 150) { W.push([x, 'max-width', '72em']); } });
    document.querySelectorAll('body *:not([data-b100])').forEach(function (x) { if (!x.dataset || x.tagName === 'SCRIPT' || x.tagName === 'STYLE') return; Z.push(x); for (var n = x.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.data.trim()) { var fs = parseFloat(getComputedStyle(x).fontSize); if (fs < 12 && !x.closest('.d2')) W.push([x, 'font-size', '12px']); else if (fs >= 13 && fs < 15 && n.data.trim().length > 18 && !x.closest('footer,nav,header,aside,button,table,svg,[id^=gip-],[id^=gbr],[class*=gip-],[class*=gd-]')) W.push([x, 'font-size', '15px']); sharp(x); break; } });
    Z.forEach(function (x) { x.dataset.b100 = 1; }); W.forEach(function (w) { if (w[1] === 'color' && w[0].dataset.b100c === undefined) w[0].dataset.b100c = w[0].style.getPropertyValue('color'); w[0].style.setProperty(w[1], w[2], 'important'); });
    if (location.pathname.indexOf('/lifesignal') !== 0) document.querySelectorAll('a[href*="gipax.kr/lifesignal"]').forEach(function (x) { var li = x.parentElement; if (li && li.tagName === 'LI' && li.children.length === 1) li.remove(); else x.remove(); });
  }
  function run() { try { syncStrip(); } catch (e) {} try { base100(); new MutationObserver(function () { if (window.__b100 || (window.__b100n = (window.__b100n || 0) + 1) > 60) return; window.__b100 = setTimeout(function () { window.__b100 = 0; base100(); }, window.__b100n < 8 ? 150 : 1500); }).observe(document.body, { childList: true, subtree: true }); [900, 3000, 9000].forEach(function (t) { setTimeout(function () { try { again100(); } catch (e) {} }, t); }); } catch (e) {} try { langBar(); } catch (e) {} try { var oa = document.getElementById("gip-alert"); if (oa) oa.parentNode.removeChild(oa); } catch (e) {} try { rightRail(); } catch (e) {} try { deskBox(); setTimeout(deskBalloon, 300); } catch (e) {} try { famBannerSync(0); setTimeout(function () { famBannerSync(0); }, 3000); } catch (e) {} try { famBottom(0); } catch (e) {} try { famStripSync(0); } catch (e) {} try { if (!document.getElementById('gip-ai100-js')) { var ai = document.createElement('script'); ai.id = 'gip-ai100-js'; ai.src = 'https://baroapp.kr/shared/gip-ai100.js?v=9'; ai.async = true; document.head.appendChild(ai); } } catch (e) {} try { var mb2 = function () { setTimeout(moreBanners, 400); setTimeout(function () { document.documentElement.removeAttribute('data-gbw-spread'); moreBanners(); }, 8200); /* 리뉴얼이 본문을 다시 묶은 뒤 한 번 더 고르게 배치 */ }; if (document.readyState === 'complete') mb2(); else addEventListener('load', mb2); } catch (e) {} try { if (!document.getElementById('gip-bigtop-js')) { var bt = document.createElement('script'); bt.id = 'gip-bigtop-js'; bt.src = 'https://baroapp.kr/shared/gip-bigtop.js?v=12'; bt.async = true; document.head.appendChild(bt); } } catch (e) {} try { if (!document.getElementById('gip-call-js')) { var gc = document.createElement('script'); gc.id = 'gip-call-js'; gc.src = 'https://baroapp.kr/shared/gip-call.js?v=63'; gc.async = true; document.head.appendChild(gc); } } catch (e) {} try { if (!document.getElementById('gip-syn5-js')) { var s5 = document.createElement('script'); s5.id = 'gip-syn5-js'; s5.src = 'https://baroapp.kr/shared/gip-syn5.js?v=6'; s5.async = true; document.head.appendChild(s5); } } catch (e) {} try { if (!document.getElementById('gip-watch-js')) { var wt = document.createElement('script'); wt.id = 'gip-watch-js'; wt.src = 'https://baroapp.kr/shared/gip-watch.js?v=1'; wt.async = true; document.head.appendChild(wt); } } catch (e) {} try { if (!document.getElementById('gip-jobs-js')) { var jb = document.createElement('script'); jb.id = 'gip-jobs-js'; jb.src = 'https://baroapp.kr/shared/gip-jobs.js?v=2'; jb.async = true; document.head.appendChild(jb); } } catch (e) {} try { if (!document.getElementById('gip-solo-js')) { var so = document.createElement('script'); so.id = 'gip-solo-js'; so.src = 'https://baroapp.kr/shared/gip-solo.js?v=1'; so.async = true; document.head.appendChild(so); } } catch (e) {} /* 2026-12-19 대표 지시: 가비아형 배너(gip-gbb.js) 전 홈 해제 — 예전 상단 상자로 복원 */ try { placeTop(); } catch (e) {} try { gapAll(); setTimeout(gapAll, 1500); setTimeout(gapAll, 4000); addEventListener('load', function () { setTimeout(gapAll, 300); }); } catch (e) {} try { polish(); setTimeout(polish, 2500); setTimeout(polish, 6000); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

/* GIP 패밀리 공통 부록: AI 배지 아카데미 링크 (2026-12-10) */
(function () {
  function add() {
    return; if (document.getElementById('gip-badge-appx') || /\/academy\/ai-badges/.test(location.pathname)) return;
    var st = document.createElement('style'); st.id = 'gip-badge-appx-css';
    st.textContent = '#gip-badge-appx{max-width:1060px;margin:32px auto;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif}#gip-badge-appx a{display:flex;gap:16px;align-items:center;flex-wrap:wrap;text-decoration:none;color:#fff;background:linear-gradient(135deg,#0f2a4a,#7c2d12);border-radius:18px;padding:20px 22px;box-sizing:border-box;max-width:100%}#gip-badge-appx b{font-size:20px;display:block}#gip-badge-appx small{opacity:.88;font-size:14px;display:block;word-break:keep-all}#gip-badge-appx .go{margin-left:auto;background:#fde68a;color:#111;border-radius:999px;padding:8px 16px;font-weight:800;font-size:14px;white-space:nowrap}';
    document.head.appendChild(st);
    var d = document.createElement('div'); d.id = 'gip-badge-appx';
    d.innerHTML = '<a href="https://globalinvestpartner.com/academy/ai-badges.html" target="_blank" rel="noopener"><span><small>GIP 패밀리 부록</small><b>AI 배지 아카데미 — 공식 배지 6곳, 5단계</b><small>Anthropic · Google · Microsoft · IBM · AWS · HubSpot 배지와 자격증 따는 법</small></span><span class="go">무료로 시작 →</span></a>';
    var nav = document.querySelector('nav.gip-family') || document.getElementById('gip-top39') || document.querySelector('footer');
    if (nav && nav.parentNode) nav.parentNode.insertBefore(d, nav); else document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(add, 50); }); else setTimeout(add, 50);
})();

/* 클로드 미팅스 채택안: 다음 단계 카드 (2026-12-10) */
(function () {
  var NX = {"globalinvestpartner.com": ["GIP 지주", "목적 3초 진단", "맞춤 상품 1개", "ALL-ACCESS 통합 구독", "ALL-ACCESS", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS", "맡김AI", "https://matgimai.com/", "Anthropic AI Fluency"], "intelcore.kr": ["인텔코어", "오늘의 경제 한 줄", "심층 리포트 1편", "인텔코어 정기 구독", "큐렌즈", "https://intelcore.kr/qlens", "핀게임", "https://www.fingame.kr/", "IBM AI Fundamentals"], "intelcore.kr/qlens": ["큐렌즈", "무료 지표 1개 보기", "정량 분석 교육 1강", "큐렌즈 교육 구독", "인텔코어", "https://intelcore.kr/", "키즈머니", "https://kidsmoneyai.com/", "IBM AI Fundamentals"], "newsengineai.com": ["뉴스엔진", "보도자료 진단", "보도자료 1건 작성", "언론 홍보 월 관리", "콘텐츠팩토리", "https://www.gipax.kr/content", "다국어 영상", "https://www.gipax.kr/dub", "HubSpot AEO Fundamentals"], "baroapp.kr": ["바로앱", "무료 앱 바로 쓰기", "PRO 기능", "바로앱 PRO 구독", "AI 웹스튜디오", "https://bizauto.co.kr/#webmall", "나홀로사장", "https://intelcore.kr/solo/", "AI Fluency for Small Businesses"], "fingame.kr": ["핀게임", "무료 게임 한 판", "교육 패키지", "학교·가족 이용권", "키즈머니", "https://kidsmoneyai.com/", "큐렌즈", "https://intelcore.kr/qlens", "IBM AI Fundamentals"], "kidsmoneyai.com": ["키즈머니", "무료 용돈 진단", "어린이 금융 교재", "가족 금융 교육 구독", "핀게임", "https://www.fingame.kr/", "보조24", "https://bojo24.co.kr/", "IBM AI Fundamentals"], "bojo24.co.kr": ["보조24", "3분 무료 조회", "신청 서류 안내", "가구 지원금 알림 구독", "정책자금", "https://policyfund.co.kr/", "삶의 신호", "https://www.gipax.kr/lifesignal/", "Anthropic AI Fluency"], "policyfund.co.kr": ["정책자금", "정책자금 자가 진단", "사업계획서 점검", "정책자금 정기 관리", "보조24", "https://bojo24.co.kr/", "GIP-AITX", "https://www.gipax.kr/", "Anthropic AI Fluency"], "intelcore.kr/solo": ["나홀로사장", "1인 창업 자격 진단", "창업 패키지 1종", "SOLO 정기 코칭", "AI 웹스튜디오", "https://bizauto.co.kr/#webmall", "비즈오토", "https://bizauto.co.kr/", "AI Fluency for Small Businesses"], "bizauto.co.kr": ["비즈오토", "업무 자동화 진단", "자동화 1건 구축", "자동화 월 관리", "에이전트빌드", "https://www.gipax.kr/agentbuild", "GIP 보안관", "https://gipguard.kr/", "Claude Code 101"], "gipax.kr": ["GIP-AITX", "업종별 AI 진단", "AI 전환 설계", "AITX 정기 운영", "에이전트빌드", "https://www.gipax.kr/agentbuild", "맡김AI", "https://matgimai.com/", "Claude Code 101"], "gipax.kr/agentbuild": ["에이전트빌드", "상담원 체험", "상담원 1개 구축", "상담원 월 운영", "K-메디투어", "https://www.gipax.kr/meditour", "비즈오토", "https://bizauto.co.kr/", "Claude Code 101"], "gipax.kr/content": ["콘텐츠팩토리", "무료 콘텐츠 점검", "콘텐츠 1개월", "콘텐츠 정기 패키지", "뉴스엔진", "https://newsengineai.com/", "다국어 영상", "https://www.gipax.kr/dub", "HubSpot AEO Fundamentals"], "gipax.kr/creator": ["크리에이터스쿨", "크리에이터 진단", "입문 과정", "정규 과정", "마이이북스토어", "https://chochanwoo7114-dot.github.io/gip-reserve/?p=마이이북스토어", "콘텐츠팩토리", "https://www.gipax.kr/content", "HubSpot AEO Fundamentals"], "gipax.kr/meditour": ["K-메디투어", "상담봇 체험", "병원 상담봇 구축", "다국어 상담 월 운영", "다국어 영상", "https://www.gipax.kr/dub", "뷰티수출관", "https://www.gipax.kr/kbeauty", "IBM AI-Enabled Applications for Customer Service"], "gipax.kr/kbeauty": ["뷰티수출관", "수출 부적합 무료 점검", "수출 이익 역산·성분 영문 표기", "수출 대행 월 운영", "다국어 영상", "https://www.gipax.kr/dub", "K-메디투어", "https://www.gipax.kr/meditour", "IBM AI-Enabled Applications for Customer Service"], "gipax.kr/dub": ["다국어 영상", "30초 무료 더빙 샘플", "영상 1편 다국어 더빙", "월 정기 현지화 패키지", "뷰티수출관", "https://www.gipax.kr/kbeauty", "콘텐츠팩토리", "https://www.gipax.kr/content", "HubSpot AEO Fundamentals"], "matgimai.com": ["맡김AI", "CEO 업무 무료 진단", "AI 비서 1개월 체험", "AI 비서 월 구독", "비즈오토", "https://bizauto.co.kr/", "GIP 보안관", "https://gipguard.kr/", "Claude Code 101"], "gipguard.kr": ["GIP 보안관", "무료 보안 자가 진단", "보안 점검·방화벽 설치", "월 보안 관리 구독", "비즈오토", "https://bizauto.co.kr/", "GIP-AITX", "https://www.gipax.kr/", "AI Capabilities and Limitations"]};
  function k() { return location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/$/, '').replace(/\.html$/, '').replace(/\/index$/, ''); }
  function e(t) { return String(t).replace(/[&<>"]/g, function (z) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]; }); }
  function add() {
    return; var d = NX[k()]; if (!d || document.getElementById('gip-next')) return;
    var st = document.createElement('style'); st.id = 'gip-next-css';
    st.textContent = '#gip-next{max-width:1060px;margin:32px auto 8px;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0f172a}#gip-next .nx{border:1px solid #e2e8f0;border-radius:18px;background:#fff;padding:20px;box-sizing:border-box}#gip-next h3{margin:0 0 12px;font-size:20px}#gip-next ol{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;list-style:none;margin:0 0 14px;padding:0}#gip-next li{background:#f8fafc;border-radius:12px;padding:12px;word-break:keep-all}#gip-next li b{display:block;font-size:12px;color:#b45309}#gip-next .pt{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:14px}#gip-next .pt a{background:#0f2a4a;color:#fff;border-radius:999px;padding:6px 14px;text-decoration:none;font-weight:700}#gip-next .pt a.bd{background:#fde68a;color:#111}';
    document.head.appendChild(st);
    var w = document.createElement('div'); w.id = 'gip-next';
    w.innerHTML = '<div class="nx"><h3>' + e(d[0]) + ' 다음 단계</h3><ol><li><b>1 · 무료로 시작</b>' + e(d[1]) + '</li><li><b>2 · 첫 이용</b>' + e(d[2]) + '</li><li><b>3 · 정기 이용</b>' + e(d[3]) + '</li></ol><div class="pt"><span>함께 쓰면 좋은 GIP</span><a href="' + e(d[5]) + '" target="_blank" rel="noopener">' + e(d[4]) + '</a><a href="' + e(d[7]) + '" target="_blank" rel="noopener">' + e(d[6]) + '</a><a class="bd" href="https://globalinvestpartner.com/academy/ai-badges.html" target="_blank" rel="noopener">추천 배지: ' + e(d[8]) + '</a></div></div>';
    var ref = document.getElementById('gip-badge-appx') || document.querySelector('nav.gip-family') || document.querySelector('footer');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(w, ref); else document.body.appendChild(w);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(add, 80); }); else setTimeout(add, 80);
})();

/* 비즈오토 PDF→엑셀 정리기 안내 (2026-12-10, 해외 1인 창업 사례 검증 후 적용) */
(function () {
  var ON = { 'bizauto.co.kr': 1 };
  function k() { return location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/$/, '').replace(/\.html$/, '').replace(/\/index$/, ''); }
  function add() {
    if (!ON[k()] || document.getElementById('gip-pdfx')) return;
    var w = document.createElement('div'); w.id = 'gip-pdfx';
    w.innerHTML = '<a href="https://bizauto.co.kr/pdf-excel.html" target="_blank" rel="noopener" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;max-width:1060px;margin:24px auto 0;box-sizing:border-box;padding:16px 20px;border-radius:16px;background:#f0fdf4;border:1px solid #86efac;color:#14532d;text-decoration:none;font-family:\'Noto Sans KR\',system-ui,sans-serif"><b style="font-size:18px">PDF → 엑셀 정리기 (무료)</b><span style="font-size:14px">통장 거래내역·견적서 PDF를 엑셀로. 파일은 서버에 올라가지 않습니다.</span><span style="margin-left:auto;background:#14532d;color:#fff;border-radius:999px;padding:6px 14px;font-weight:800;font-size:14px">바로 쓰기 →</span></a>';
    var ref = document.getElementById('gip-next') || document.getElementById('gip-badge-appx') || document.querySelector('footer');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(w, ref); else document.body.appendChild(w);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(add, 120); }); else setTimeout(add, 120);
})();

/* 벤처 성장 엔진 10 — 24개 벤처기업 강점 → 40개 홈 1:1 적용 (2026-12-13) */
(function () {
  return; if (document.getElementById('gip-growth-js')) return;
  var s = document.createElement('script'); s.id = 'gip-growth-js'; var t = new Date(); s.src = 'https://baroapp.kr/shared/growth24.js?d=' + t.getFullYear() + (t.getMonth() + 1) + t.getDate() + t.getHours(); s.defer = true;
  (document.head || document.documentElement).appendChild(s);
})();

/* GIP 한눈 메뉴 — 공통 상자를 위쪽 메뉴로 통합 (2026-12-13) */
(function () {
  if (document.getElementById('gip-hub-js')) return;
  var s = document.createElement('script'); s.id = 'gip-hub-js'; var t = new Date(); s.src = 'https://baroapp.kr/shared/gip-hub.js?d=' + t.getFullYear() + (t.getMonth() + 1) + t.getDate() + t.getHours() + 'm' + Math.floor(t.getMinutes() / 10); s.defer = true;
  (document.head || document.documentElement).appendChild(s);
})();

/* GIP ONLY 30 — AI 에이전트 비서 시대, GIP만 할 수 있는 서비스 30 (2026-12-15) */
(function () {
  return; if (document.getElementById('gip-only30-js')) return;
  var s = document.createElement('script'); s.id = 'gip-only30-js'; var t = new Date(); s.src = 'https://baroapp.kr/shared/gip-only30.js?d=' + t.getFullYear() + (t.getMonth() + 1) + t.getDate() + t.getHours(); s.defer = true;
  (document.head || document.documentElement).appendChild(s);
})();

/* GIP SERVICE 100 — 홈별 서비스 띠 + 에이전트 단톡방 룰 (2026-12-15) */
(function () {
  return; if (document.getElementById('gip-svc100-js') || window.GIP100) return;
  var s = document.createElement('script'); s.id = 'gip-svc100-js'; var t = new Date(); s.src = 'https://baroapp.kr/shared/gip-svc100.js?d=' + t.getFullYear() + (t.getMonth() + 1) + t.getDate() + t.getHours(); s.defer = true;
  (document.head || document.documentElement).appendChild(s);
})();

/* GIP 통합 상담 접수 — 40개 홈 한 창구, 담당 홈 자동 배정 (2026-12-15) */
(function () {
  if (document.getElementById('gip-intake-js')) return;
  var s = document.createElement('script'); s.id = 'gip-intake-js'; var t = new Date(); s.src = 'https://baroapp.kr/shared/gip-intake.js?d=' + t.getFullYear() + (t.getMonth() + 1) + t.getDate() + t.getHours(); s.defer = true;
  (document.head || document.documentElement).appendChild(s);
})();

/* 업그레이드 표시 (2026-12-18): 새로 열었거나 크게 바뀐 홈은 우측 배너·본문 배너·안내 데스크에 NEW/UP 표시. 기간이 지나면 자동으로 사라짐 */
(function () {
  var UPG = window.GIP_UPG || [
    ['gipax.kr/safety', 'NEW', '안전도움 새로 열림', '2027-01-18'],
    ['gipax.kr/academy', 'NEW', 'AI 창업스쿨 새로 열림', '2027-01-18'],
    ['gipax.kr/insa', 'NEW', '인사도움 새로 열림', '2027-01-18'],
    ['gipax.kr/baddon', 'NEW', '받을돈 지킴이 새로 열림', '2027-01-18'],
    ['gipax.kr/jodal', 'NEW', '조달도움 새로 열림', '2027-01-18'],
    ['gipax.kr/tax', 'NEW', '세무도움 새 단장', '2027-01-08'],
    ['globalinvestpartner.com', 'UP', 'AI 비서 100가지', '2027-01-08']
  ];
  var today = new Date().toISOString().slice(0, 10);
  function key(u) { return String(u).replace(/^https?:\/\/(www\.)?/, '').replace(/[?#].*$/, '').replace(/\/$/, ''); }
  function mark() {
    if (!document.getElementById('gip-upg-css')) { var st = document.createElement('style'); st.id = 'gip-upg-css'; st.textContent = '.gip-upg{position:absolute;top:4px;right:4px;z-index:3;background:#DC2626;color:#fff;font:900 10px/1 system-ui,sans-serif;letter-spacing:.04em;padding:3px 5px;border-radius:6px;box-shadow:0 1px 4px rgba(0,0,0,.3);pointer-events:none}.gip-upg.up{background:#F59E0B;color:#111}'; document.head.appendChild(st); }
    UPG.forEach(function (u) {
      if (u[3] && today > u[3]) return;
      [].forEach.call(document.querySelectorAll('#gip-qm a, #gbr a, section.gbw-sp a, section.gbw-mob a, #gip-desk .gd-grid a, #gip-famtop a'), function (a) {
        if (a.querySelector('.gip-upg') || key(a.href) !== key('https://' + u[0])) return;
        if (getComputedStyle(a).position === 'static') a.style.position = 'relative';
        var b = document.createElement('span'); b.className = 'gip-upg' + (u[1] === 'UP' ? ' up' : ''); b.textContent = u[1]; b.title = u[2]; a.appendChild(b);
      });
    });
  }
  var n = 0; (function t() { try { mark(); } catch (e) {} if (++n < 12) setTimeout(t, 1000); })();
})();

/* 검색 창 강조 (2026-12-18): 40개 홈의 모든 검색 입력창에 붉은 굵은 테두리 */
(function () {
  if (document.getElementById('gip-search-red')) return;
  var st = document.createElement('style'); st.id = 'gip-search-red';
  st.textContent = 'html body input[type=search],html body input[placeholder*="검색"],html body input[placeholder*="찾기"],html body input[placeholder*="Search" i],html body input[aria-label*="검색"],html body input[aria-label*="찾기"],html body input[name=q],html body input[id*="search" i],html body input[class*="search" i],html body input[id$="-q"],html body #gip-ai100 .a-q,html body [role=search] input,html body form[role=search] input[type=text]{border:3px solid #DC2626!important;border-radius:12px!important;box-shadow:none!important;outline:none}html body input[type=search]:focus,html body input[placeholder*="검색"]:focus,html body input[placeholder*="찾기"]:focus,html body #gip-ai100 .a-q:focus,html body [role=search] input:focus{border-color:#B91C1C!important;box-shadow:0 0 0 4px rgba(220,38,38,.18)!important}';
  (document.head || document.documentElement).appendChild(st);
})();

/* fix-1219: 마크 가림·이름표 겹침 보정 — 위아래 이동 버튼을 왼쪽 아래로, 머리글 한글 이름표는 이름 아래 줄로 */
(function(){
  if (/(^|\.)claude\.ai$|claudeusercontent|anthropic/.test(location.hostname)) return;
  function add(){ if (document.getElementById('gip-fix-1219')) return;
    var st=document.createElement('style'); st.id='gip-fix-1219';
    st.textContent='html body .gsn{top:auto!important;bottom:120px!important;transform:none!important}html body .gcart-fab{top:auto!important;bottom:176px!important;transform:none!important}'+
      'html body .brand-wrap .brand b .gip-kname{display:table!important;margin:3px 0 0!important}';
    (document.head||document.documentElement).appendChild(st); }
  if (document.head) add(); else document.addEventListener('DOMContentLoaded', add);
})();

/* gip-price-1219: 홈별 가격표 — 지팍스 결제 센터 상품표(www.gipax.kr/pay/products.js)를 그대로 읽어 표시 */
(function(){
  if (/(^|\.)claude\.ai$|claudeusercontent|anthropic/.test(location.hostname)) return;
  var H=location.hostname.replace(/^www\./,''), P=location.pathname, S=location.search, HS=location.hash;
  var K=null, PICK=null, FREE=false;
  function at(p){ return P.indexOf(p)===0; }
  if (H==='bizauto.co.kr') K = (HS==='#webmall'||/[?&]studio\b/.test(S)) ? 'webstudio' : 'bizauto';
  else if (H==='newsengineai.com') K='news';
  else if (H==='policyfund.co.kr') K='policy';
  else if (H==='intelcore.kr') { if (at('/solo')) K='solo'; else if (at('/qlens')) K='qlens'; else PICK=['AA-MONTH','QL-MONTH']; }
  else if (H==='chochanwoo7114-dot.github.io' && at('/gip-reserve') && /p=ALL-ACCESS/.test(S)) K='allaccess';
  else if (H==='gipax.kr') {
    if (at('/agentbuild')) K='agentbuild'; else if (at('/margin')) K='margin'; else if (at('/halfday')) K='halfday'; else if (at('/export')) K='export'; else if (at('/review')) K='review'; else if (at('/ieum')) K='ieum'; else if (at('/ceoclass')) K='ceoclass'; else if (at('/together')) K='together'; else if (at('/stock')) K='stock'; else if (at('/content')) K='content'; else if (at('/dub')) K='dub';
    else if (at('/kbeauty')) K='kbeauty'; else if (at('/meditour')) K='meditour'; else if (at('/creator')) K='creator';
    else if (P==='/'||P==='/index.html') PICK=['AITX-DIAG','CEO-CHECK','CEO-DESK','CEO-SALES90','AITX-TENK','BIZ-AUTO1'];
    else if (at('/kwave')) PICK=['DUB-1','KB-START'];
    else if (at('/lifesignal')||at('/academy')) FREE=true;
  }
  else if (H==='globalinvestpartner.com') PICK=['CEO-DESK','CEO-SALES90','ALL-CEO6','AA-MONTH','GRD-10F'];
  else if (H==='baroapp.kr' && (P==='/'||P==='/index.html')) PICK=['WEB-LAND','BIZ-AUTO1'];
  else if (H==='bojo24.co.kr') PICK=['PF-KIT','TAX-SEASON-VAT'];
  else if (H==='fingame.kr'||H==='kidsmoneyai.com') FREE=true;
  if (!K && !PICK && !FREE) return;
  var PAY='https://www.gipax.kr/pay/';
  function css(){ if (document.getElementById('gpr-css')) return; var s=document.createElement('style'); s.id='gpr-css';
    s.textContent='#gip-pricebox{max-width:1120px;margin:28px auto;padding:22px 18px;border:1px solid #dfe5ee;border-radius:16px;background:#fff;color:#13233f;font-family:inherit;box-sizing:border-box}#gip-pricebox h2{margin:0 0 4px;font-size:22px;color:#0b192c}#gip-pricebox .gpr-s{margin:0 0 14px;font-size:14px;color:#4a5b73}#gip-pricebox .gpr-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}#gip-pricebox .gpr-c{display:flex;flex-direction:column;border:1px solid #e3e8f0;border-radius:12px;padding:14px;background:#f8fafc}#gip-pricebox .gpr-c b{font-size:16px}#gip-pricebox .gpr-p{font-size:20px;font-weight:800;color:#0b192c;margin:6px 0 2px}#gip-pricebox .gpr-v{font-size:12px;color:#4a5b73}#gip-pricebox .gpr-d{font-size:13px;color:#4a5b73;margin:6px 0 10px;flex:1;line-height:1.5}#gip-pricebox .gpr-b{display:inline-block;text-align:center;padding:10px 12px;border-radius:10px;background:#0b192c;color:#fff!important;font-weight:700;text-decoration:none}#gip-pricebox .gpr-c.gpr-f{background:#f1faf5;border-color:#bfe3cf}#gip-pricebox .gpr-c.gpr-f .gpr-p{color:#0f7a43}#gip-pricebox .gpr-c.gpr-f .gpr-b{background:#0f7a43}#gip-pricebox .gpr-n{margin:12px 0 0;font-size:14px;color:#4a5b73;line-height:1.6}@media(max-width:600px){#gip-pricebox{margin:20px 10px;padding:16px 12px}}';
    document.head.appendChild(s); }
  function won(n){ return n.toLocaleString('ko-KR')+'원'; }
  function place(sec){ var f=document.getElementById('gip-fambanner')||document.querySelector('footer'); if (f&&f.parentNode) f.parentNode.insertBefore(sec,f); else document.body.appendChild(sec); }
  function card(i){ var c=document.createElement('div'); c.className='gpr-c'; var d=(i.desc||'').split(' · 공급가'); 
    c.innerHTML='<b></b><div class="gpr-p"></div><div class="gpr-v"></div><div class="gpr-d"></div><a class="gpr-b" rel="noopener">결제하기</a>';
    c.querySelector('b').textContent=i.name; c.querySelector('.gpr-p').textContent=won(i.price);
    c.querySelector('.gpr-v').textContent='부가세 포함'+(d[1]?' · 공급가'+d[1].replace(/\s*\+\s*부가세$/,''):'');
    c.querySelector('.gpr-d').textContent=d[0]; var a=c.querySelector('a'); a.href=PAY+'#'+encodeURIComponent(i.id); return c; }
  function render(){
    if (document.getElementById('gip-pricebox')) return; css();
    var sec=document.createElement('section'); sec.id='gip-pricebox'; sec.setAttribute('aria-label','가격표');
    if (FREE){ sec.innerHTML='<h2>가격 안내</h2><p class="gpr-s">이 홈의 기본 기능은 모두 무료입니다. 유료 상품이 생기면 이곳에 가격을 먼저 알려 드립니다.</p>'; place(sec); return; }
    var G=(window.GIPAX_PAY&&window.GIPAX_PAY.groups)||[], items=[], note='';
    var frees=[];
    if (K){ var g=G.filter(function(x){return x.id===K;})[0]; if(!g) return; items=g.items; frees=g.free||[]; note=g.note+' '+g.deliver; }
    else { G.forEach(function(g){ g.items.forEach(function(i){ if (PICK.indexOf(i.id)>-1) items.push(i); }); }); items.sort(function(a,b){return PICK.indexOf(a.id)-PICK.indexOf(b.id);}); }
    if (!items.length) return;
    sec.innerHTML='<h2></h2><p class="gpr-s"></p><div class="gpr-g"></div><p class="gpr-n"></p>';
    sec.querySelector('h2').textContent= K ? (frees.length?'상품과 가격 · 무료 '+frees.length+'종 · 유료 '+items.length+'종':'가격표') : '기본 이용은 무료 · 함께 쓰면 좋은 유료 상품';
    sec.querySelector('.gpr-s').textContent='결제는 판매자 국회일보사의 결제 센터에서 진행합니다. 결제 창구가 열리기 전에는 결제 센터에서 "결제 준비 중"으로 보입니다.';
    var gr=sec.querySelector('.gpr-g'); if (PICK&&items.length===6) gr.style.gridTemplateColumns='repeat(auto-fill,minmax(min(100%,280px),1fr))';
    frees.forEach(function(f){ var c=document.createElement('div'); c.className='gpr-c gpr-f';
      c.innerHTML='<b></b><div class="gpr-p">무료</div><div class="gpr-v">무료 상품 · 가입·결제 없이 바로</div><div class="gpr-d"></div><a class="gpr-b">무료로 쓰기</a>';
      c.querySelector('b').textContent=f.name; c.querySelector('.gpr-d').textContent=f.desc; var a=c.querySelector('a'); var h=f.link||'#'; a.href=(h.indexOf(location.origin+location.pathname)===0)?h.slice((location.origin+location.pathname).length):h; gr.appendChild(c); });
    items.forEach(function(i){ gr.appendChild(card(i)); });
    sec.querySelector('.gpr-n').textContent=note||'각 상품의 자세한 안내와 환불 기준은 결제 센터에서 확인하실 수 있습니다.';
    place(sec);
  }
  function go(){ if (FREE || window.GIPAX_PAY) return render(); var s=document.createElement('script'); s.src=PAY+'products.js?v=1227r'; s.onload=render; document.head.appendChild(s); }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(go,300); }); else setTimeout(go,300);
})();

/* GA4 방문 분석 (GIP 40개 홈 공통, 2026-12-19) */
(function(){
  var ID='G-CY7PNZ2CKK';
  try{
    var h=location.hostname;
    if(!h||/claude\.ai|claudeusercontent|localhost|127\.0\.0\.1/.test(h)) return;
    try{ if((navigator.webdriver||localStorage.getItem('gip-noga')==='1')) return; }catch(e){}
    if(window.__gipGA) return; window.__gipGA=1;
    if(document.querySelector('script[src*="googletagmanager.com/gtag/js?id='+ID+'"]')) return;
    window.dataLayer=window.dataLayer||[];
    if(typeof window.gtag!=='function'){ window.gtag=function(){ window.dataLayer.push(arguments); }; }
    window.gtag('js', new Date());
    window.gtag('config', ID, { anonymize_ip:true, allow_google_signals:false, allow_ad_personalization_signals:false });
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    (document.head||document.documentElement).appendChild(s);
  }catch(e){}
})();


/* GA4 이벤트 — 홈별 무료 사용·결제 클릭 기록 (2026-12-20). 입력한 내용은 보내지 않고 '사용했다'는 사실만 보냄 */
(function(){
  try{
    if(window.__gipEv) return; window.__gipEv=1;
    var home=location.hostname.replace(/^www\./,'')+location.pathname.replace(/index\.html$/,'').replace(/^(\/[^\/]+\/).*$/,'$1');
    var ev=function(n,p){ try{ if(typeof window.gtag==='function'){ p=p||{}; p.gip_home=home; window.gtag('event',n,p); } }catch(e){} };
    var used=false;
    var mark=function(e){ if(used) return; var t=e.target; if(!t||!t.closest) return;
      if(t.closest('#gip-qm,#gip-hub,#gip-lang,#gip-lang-panel,#gph-bar,#gip-call-box,#gcd-bottom,#gip-go,#gip-portal-bottom')) return;
      if(t.matches('input,select,textarea')){ used=true; ev('gip_free_use'); } };
    document.addEventListener('input',mark,true); document.addEventListener('change',mark,true);
    document.addEventListener('click',function(e){ var a=e.target&&e.target.closest&&e.target.closest('a[href]'); if(!a) return;
      var h=a.getAttribute('href')||''; var m=h.match(/gipax\.kr\/pay\/?(?:[#?](?:id=)?([A-Za-z0-9-]+))?/);
      if(m) ev('gip_pay_click',{item_id:m[1]||''});
      else if(/gipax\.kr\/portal\//.test(h)) ev('gip_portal_link'); },true);
  }catch(e){}
})();
/* 2026-12-19: 핀게임 — 수익성 점검 결과 40개 홈에서 빠지고 용돈학교로 통합(게임은 계속 무료 이용) */
(function(){
  try{
    if(!/(^|\.)fingame\.kr$/.test(location.hostname)||document.getElementById('gip-merge-fg'))return;
    var d=document.createElement('div');d.id='gip-merge-fg';d.setAttribute('role','note');
    d.style.cssText='background:#fef3c7;border-bottom:2px solid #c9a24b;color:#0b1f3a;font:600 15px/1.5 "Noto Sans KR",system-ui,sans-serif;position:relative;z-index:6';
    d.innerHTML='<div style="max-width:1120px;margin:0 auto;padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center"><span><b>핀게임</b>은 2026년 12월 19일 어린이 금융 아카데미 <b>용돈학교</b>로 통합되었습니다. 게임은 이곳에서 계속 무료로 즐기실 수 있습니다.</span><a href="https://kidsmoneyai.com/" style="display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;background:#0b1f3a;color:#fff;font-weight:800;text-decoration:none">용돈학교로 가기</a></div>';
    var go=function(){if(!document.body)return setTimeout(go,50);document.body.insertBefore(d,document.body.firstChild)};go();
  }catch(e){}
})();

/* gip-ref: 파트너 추천 링크(?ref=코드) 90일 기록 — 결제 때 추천 파트너 집계용 (2026-12-21) */
(function(){try{var m=/[?&]ref=([A-Za-z0-9_-]{2,24})/.exec(location.search);if(m){localStorage.setItem('gip-ref',JSON.stringify({c:m[1],t:Date.now(),p:location.pathname}))}
var r=JSON.parse(localStorage.getItem('gip-ref')||'null');if(r&&Date.now()-r.t>7776000000)localStorage.removeItem('gip-ref');}catch(e){}})();

/* gip-bug 불러오기 (2026-12-22) — 버그 퇴치 프로그램: 모든 홈 화면 지킴 + 상품 목록 한 칸. 내용은 shared/gip-bug.js */
(function(){try{if(window.__gipBug||document.querySelector('script[data-gip-bug]'))return;var s=document.createElement('script');s.src='https://baroapp.kr/shared/gip-bug.js?v=5';s.async=true;s.setAttribute('data-gip-bug','1');(document.head||document.documentElement).appendChild(s)}catch(e){}})();

/* gip-f20: 손님이 온 홈 20곳은 공통 안내를 단추 하나로 접음. 지우지 않고 누르면 모두 펼침 (2026-12-25 승인 P1225-1) */
(function(){try{
  if(!/^(gipax\.kr\/(calldesk\/|hellawyer\/|ceoclass\/|export\/|kbeauty(\.html)?|kwave\/|dub(\.html)?|meditour(\.html)?|academy\/|ieum\/|growth\/|stock\/|margin\/)?|(bojo24\.co\.kr|matgimai\.com|bizauto\.co\.kr|kidsmoneyai\.com|gipguard\.kr|intelcore\.kr)\/)$/.test(location.hostname.replace(/^www\./,'')+location.pathname.replace(/index\.html$/,'')))return;
  var D=document,R=D.documentElement,ID=['gip-watch','gip-solo','gip-book5','gip-ceo','gip-bdy','gip-ai1','gip-awards-notice','gip-ai100','gip-syn5','gip-jobs'];
  var st=D.createElement('style');st.id='gip-f20-css';st.textContent=ID.map(function(i){return 'html:not(.f20-all) body #'+i}).join(',')+'{display:none!important}#gip-f20{max-width:760px;margin:0 auto;padding:28px 20px;text-align:center}#gip-f20 button{font:600 17px/1.5 inherit;font-family:inherit;min-height:52px;padding:12px 26px;border:1.5px solid #16213a;border-radius:4px;background:#fff;color:#16213a;cursor:pointer}#gip-f20 button:focus-visible{outline:3px solid #0b4fa8;outline-offset:3px}.f20-all #gip-f20{display:none}';
  (D.head||R).appendChild(st);
  var open=function(){R.classList.add('f20-all')},n=0,put=function(){
    var f=null;ID.forEach(function(i){var x=D.getElementById(i);if(x&&(!f||x.compareDocumentPosition(f)&4))f=x});if(!f)return;
    var b=D.getElementById('gip-f20');if(!b){b=D.createElement('div');b.id='gip-f20';b.innerHTML='<button type="button">GIP의 다른 안내 더 보기</button>';b.firstChild.onclick=function(){var y=b.getBoundingClientRect().top+scrollY;open();var t=ID.map(function(i){return D.getElementById(i)}).filter(Boolean).sort(function(p,q){return p.compareDocumentPosition(q)&4?-1:1})[0];scrollTo(0,y-20);if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}}
    if(b.nextElementSibling!==f)f.parentNode.insertBefore(b,f)};
  var hash=function(h){var x=h&&h.length>1&&D.getElementById(decodeURIComponent(h.slice(1)));if(x&&x.closest(ID.map(function(i){return '#'+i}).join(','))){open();x.scrollIntoView()}};
  D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(a)hash(a.getAttribute('href'))});
  var t=setInterval(function(){put();if(++n>24)clearInterval(t)},500);setTimeout(function(){hash(location.hash)},3000);
}catch(e){}})();
