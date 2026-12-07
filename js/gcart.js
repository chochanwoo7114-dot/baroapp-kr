(function(){if(!document.getElementById("gcart-css")){var st=document.createElement("style");st.id="gcart-css";st.textContent="\nhtml body .gcart-p{all:unset;display:inline;cursor:pointer;border-bottom:2px dotted currentColor;font:inherit;color:inherit;white-space:nowrap;border-radius:4px;transition:background .15s}\nhtml body .gcart-p::after{content:\" \ud83d\uded2\";font-size:.8em}\nhtml body .gcart-p:hover,html body .gcart-p:focus-visible{background:rgba(245,158,11,.22);outline:2px solid #F59E0B;outline-offset:1px}\nhtml body .gcart-fab{position:fixed;left:8px;top:calc(50% - 104px);z-index:2147482001;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;background:#F59E0B;color:#1E1B4B;font:900 19px/44px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.28)}\nhtml body .gcart-fab b{position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#DC2626;color:#fff;font:800 12px/20px system-ui,sans-serif;text-align:center}\nhtml body .gcart-fab b:empty{display:none}\nhtml body .gcart-fab:focus-visible{outline:3px solid #1E1B4B;outline-offset:2px}\nhtml body .gcart-bg{position:fixed;inset:0;z-index:2147482002;background:rgba(15,23,42,.45);display:none}\nhtml body .gcart{position:fixed;left:0;top:0;bottom:0;z-index:2147482003;width:min(440px,100vw);background:#fff;color:#0F172A;display:none;flex-direction:column;box-shadow:12px 0 40px rgba(0,0,0,.25);font-family:inherit;text-align:left}\nhtml body .gcart.on,html body .gcart-bg.on{display:flex}\n.gcart *{box-sizing:border-box}\n.gcart-h{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:#1E1B4B;color:#fff}\n.gcart-h b{font-size:17px}.gcart-h small{display:block;font-size:12px;opacity:.8}\nhtml body .gcart-x{border:0;background:rgba(255,255,255,.15);color:#fff;border-radius:10px;width:36px;height:36px;font-size:18px;cursor:pointer}\n.gcart-b{flex:1;overflow-y:auto;padding:14px 16px 20px}\n.gcart-ul{list-style:none;margin:0 0 10px;padding:0;display:grid;gap:8px}\n.gcart-ul li{display:grid;grid-template-columns:1fr auto;gap:4px 10px;align-items:center;border:1px solid #E2E8F0;border-radius:12px;padding:10px 12px;margin:0}\n.gcart-ul li::before{display:none!important}\n.gcart-ul .nm{font-weight:800;font-size:15px;word-break:keep-all}.gcart-ul .pr{font-size:13px;color:#475569}\n.gcart-q{display:flex;align-items:center;gap:6px}\nhtml body .gcart-q button{width:30px;height:30px;border:1px solid #CBD5E1;border-radius:8px;background:#fff;color:#0F172A;font:800 15px/1 system-ui;cursor:pointer;padding:0}\n.gcart-q span{min-width:22px;text-align:center;font-weight:800}\nhtml body .gcart-q .del{border:0;color:#DC2626;width:auto;padding:0 4px;font-size:13px}\n.gcart-empty{padding:22px 10px;text-align:center;color:#64748B;font-size:14.5px;line-height:1.6}\n.gcart-sum{border-top:2px solid #0F172A;padding-top:10px;margin-bottom:14px;font-size:15px}\n.gcart-sum div{display:flex;justify-content:space-between;margin:3px 0}.gcart-sum b{font-size:18px}\n.gcart-box{border:1px solid #E2E8F0;border-radius:14px;padding:14px;background:#F8FAFC}\n.gcart-box h3{margin:0 0 10px;font-size:16px}\n.gcart-box label{display:block;font-size:13px;font-weight:800;margin:8px 0 4px}\nhtml body .gcart-box input[type=text],html body .gcart-box input[type=tel],html body .gcart-box input[type=email],html body .gcart-box textarea{width:100%;border:1px solid #CBD5E1;border-radius:10px;padding:10px;font:inherit;font-size:15px;background:#fff;color:#0F172A}\n.gcart-box textarea{min-height:64px;resize:vertical}\n.gcart-pay{display:grid;gap:6px;margin-top:4px}\nhtml body .gcart-pay label{display:flex;gap:8px;align-items:flex-start;font-weight:600;font-size:14px;margin:0;padding:9px 10px;border:1px solid #CBD5E1;border-radius:10px;background:#fff;cursor:pointer}\nhtml body .gcart-pay label.off{opacity:.55;cursor:not-allowed}\n.gcart-pay small{display:block;font-weight:500;color:#64748B;font-size:12.5px}\nhtml body .gcart-ag{display:flex!important;gap:8px;font-weight:500!important;font-size:12.5px!important;line-height:1.5;color:#334155}\nhtml body .gcart-go{width:100%;margin-top:12px;min-height:48px;border:0;border-radius:12px;background:#F59E0B;color:#1E1B4B;font:900 16px inherit;font-family:inherit;cursor:pointer}\nhtml body .gcart-cp{width:100%;margin-top:6px;min-height:40px;border:1px solid #1E1B4B;border-radius:12px;background:#fff;color:#1E1B4B;font:800 14px inherit;font-family:inherit;cursor:pointer}\n.gcart-msg{margin-top:10px;font-size:14px;line-height:1.6;color:#0F172A;white-space:pre-wrap}\n.gcart-msg.ok{background:#ECFDF5;border:1px solid #A7F3D0;border-radius:10px;padding:10px}\n.gcart-msg.err{color:#B91C1C}\n.gcart-note{margin-top:10px;font-size:12px;line-height:1.55;color:#64748B}\n.gcart-toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:2147483000;background:#1E1B4B;color:#fff;padding:10px 16px;border-radius:999px;font-size:14px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.25);pointer-events:none}\n@media print{html body .gcart-fab,html body .gcart{display:none!important}}\n";document.head.appendChild(st);}})();
(function(){
if(window.__gcart)return;window.__gcart=1;
var C=window.GIP_SHOP||{},D={};
var MAIL='news@dailypress.co.kr',TEL='02-783-3114';function cfg(){C=window.GIP_SHOP||C;D=window.__CSD__||{};MAIL=C.mail||D.mail||MAIL;TEL=C.tel||D.tel||TEL}
var RES=C.reserve||'https://chochanwoo7114-dot.github.io/gip-reserve/',PAY=C.payUrl||'';
var SITE=(C.name||document.title.split(/[|—–-]/)[0]).trim();
var KEY='gip-cart-v1',items=[];
try{items=JSON.parse(localStorage.getItem(KEY)||'[]')||[]}catch(e){items=[]}
function save(){try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(z){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[z]})}
function won(n){return n.toLocaleString('ko-KR')+'원'}
function norm(s){return(s||'').replace(/\s+/g,' ').trim()}
var CTX=/(요금|가격|플랜|상품|구독|이용권|판매|서점|북스|도서|책|패키지|과정|강좌|멤버십|회원|구매|결제|이용료|pricing|price|plan|tier|store|shop|book|product|membership)/i;
var NEG=/(최대|최소|평균|연간?|총|합계|절감|매출|수익|지원|한도|예산|운영비|비용|원금|이자|소득|월급|급여|연봉|자산|부채|손실|보조|상한|하한|기준|시세|평가|만큼|이상|이하|미만|초과)\s*$/;
var SKIP='script,style,noscript,textarea,select,option,button,a,input,nav,footer,header,form,[aria-hidden="true"],[hidden],.gcart,.gcart-p,.csd,.aic,.gsn,.gaxt,.gax,.gbr,.gbw,.gip-legal,#legal,[id*="estim"],[id^="est"],[class*="calc"],[id*="calc"],output';
function hasP(t){return /\d{1,3}(,\d{3})+\s*원/.test(t)}
function nameFor(el,txt){
 var nm='',unit='';
 var td=el.closest('td');
 if(td){var tr=td.parentElement,tb=td.closest('table'),cells=[].slice.call(tr.children),ix=cells.indexOf(td);
  var hr=tb&&tb.querySelector('tr');var hc=hr?[].slice.call(hr.children):[];var col=hc[ix]?norm(hc[ix].textContent):'';
  var best='';cells.slice(0,4).forEach(function(c){var t=norm(c.textContent);if(t&&!hasP(t)&&t.length>best.length&&!/^[A-Z0-9-]+$/.test(t)&&!/^(기본|표준|고급|프리미엄)$/.test(t))best=t});
  nm=best||col;if(col&&col!==nm)nm+=' · '+col;if(/월/.test(col))unit='월';
  return{n:nm.slice(0,70),u:unit};}
 var titled=el.closest('[data-title]');if(titled&&!/^(SECTION|MAIN|BODY|DIV)$/.test(titled.tagName))nm=titled.dataset.title;
 if(!nm){var g=el.closest('.gs,.gs-stage,.bk,.store-card,.pick');if(g){var h=g.querySelector('.gs-info h4')||g.querySelector('h4')||g.querySelector('h3')||g.querySelector('.title');if(h)nm=norm(h.textContent)}}
 if(!nm){var bf=norm((txt.split(/(월\s*)?\d{1,3}(?:,\d{3})+\s*원/)[0]||'')).replace(/[:：·(]\s*$/,'');if(bf.replace(/(월|전자책|소장판|종이책)/g,'').replace(/\s/g,'').length>=5&&bf.length<=40)nm=bf}
 if(!nm){var card=el.closest('article,li,.card,[class*="card"],[class*="tier"],[class*="plan"],[class*="item"],[class*="product"]');
  if(card){var hs=card.querySelectorAll('h2,h3,h4,h5,strong,b,dt,th');for(var i=0;i<hs.length;i++){var t=norm(hs[i].textContent);if(t&&!hasP(t)&&t.length<=40){nm=t;break}}}}
 if(!nm){var e=el;for(var k=0;k<3&&e&&!nm;k++){var pv=e.previousElementSibling;while(pv&&!nm){var t2=norm(pv.textContent);if(t2&&!hasP(t2)&&t2.length<=30)nm=t2;pv=pv.previousElementSibling}e=e.parentElement}}
 if(!nm){var sec=el.closest('section');var h2=sec&&sec.querySelector('h2,h3');nm=h2?norm(h2.textContent).slice(0,40):SITE}
 var lbt=el.closest('label');var vt=lbt?lbt.textContent:(el.textContent+' '+((el.parentElement&&el.parentElement.textContent.length<24)?el.parentElement.textContent:''));var v=(vt.match(/(전자책|소장판|종이책|정기구독|연간|월간|1년|6개월|3개월)/)||[])[1];
 if(v&&nm.indexOf(v)<0)nm+=' · '+v;
 var ms=(C.monthly||[]);for(var mi=0;mi<ms.length;mi++){if(el.closest(ms[mi]))unit='월'}
 var nx=el.nextElementSibling;if(nx&&/^\s*\/?\s*(월|매월|month)/.test(norm(nx.textContent)))unit='월';
 return{n:nm.slice(0,70),u:unit};
}
function wrap(){
 var root=document.querySelector('main')||document.body,n,list=[];
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);
 while(n=w.nextNode()){if(/\d{1,3}(,\d{3})+\s*원/.test(n.nodeValue))list.push(n)}
 var made=0;
 list.forEach(function(node){
  var el=node.parentElement;if(!el||el.closest(SKIP))return;
  var sec=el.closest('section,[id]');var ctx=(sec?(sec.id+' '+sec.className+' '+((sec.querySelector('h2,h3')||{}).textContent||'')):'')+' '+((el.closest('[data-title],article,li,.card,[class*="card"],[class*="tier"],[class*="plan"]')||{}).className||'');
  if(!CTX.test(ctx))return;
  var t=node.nodeValue,re=/(월\s*)?(\d{1,3}(?:,\d{3})+)\s*원(\s*\/\s*월)?/g,m,last=0,frag=document.createDocumentFragment(),hit=0;
  while(m=re.exec(t)){
   var before=t.slice(0,m.index),after=t.slice(m.index+m[0].length);
   if(/[~～\-–]\s*$/.test(before)||/^\s*[~～\-–]/.test(after)||NEG.test(before))continue;
   var price=parseInt(m[2].replace(/,/g,''),10);if(!(price>=1000&&price<=100000000))continue;
   frag.appendChild(document.createTextNode(t.slice(last,m.index)));
   var inl=!!el.closest('label');var b=document.createElement(inl?'span':'button');if(inl){b.setAttribute('role','button');b.tabIndex=0}else b.type='button';b.className='gcart-p';b.textContent=m[0];
   var NF=nameFor(el,t);b.dataset.price=price;b.dataset.unit=(m[1]||m[3]||NF.u)?'월':'';b.dataset.name=NF.n;
   b.setAttribute('aria-label',b.dataset.name+' '+m[0]+' 장바구니에 담기');b.title='눌러서 장바구니에 담기';
   frag.appendChild(b);last=m.index+m[0].length;hit++;
  }
  if(!hit)return;frag.appendChild(document.createTextNode(t.slice(last)));node.parentNode.replaceChild(frag,node);made+=hit;
 });
 return made;
}
var fab,box,bg,toastT;
function count(){var c=0;items.forEach(function(i){c+=i.q});return c}
function toast(s){var o=document.querySelector('.gcart-toast');if(!o){o=document.createElement('div');o.className='gcart-toast';o.setAttribute('role','status');document.body.appendChild(o)}o.textContent=s;o.style.display='block';clearTimeout(toastT);toastT=setTimeout(function(){o.style.display='none'},2200)}
function add(name,price,unit){var id=name+'|'+price+'|'+unit,f=null;items.forEach(function(i){if(i.id===id)f=i});if(f)f.q=Math.min(99,f.q+1);else items.push({id:id,n:name,p:price,u:unit,q:1,s:SITE});save();draw();toast('🛒 「'+name+'」을(를) 장바구니에 담았어요');fab.animate&&fab.animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:350})}
function totals(){var one=0,mon=0;items.forEach(function(i){if(i.u==='월')mon+=i.p*i.q;else one+=i.p*i.q});return{one:one,mon:mon}}
function draw(){
 fab.querySelector('b').textContent=count()||'';
 var ul=box.querySelector('.gcart-ul'),T=totals();
 ul.innerHTML=items.length?items.map(function(i,k){return'<li><div><div class="nm">'+esc(i.n)+'</div><div class="pr">'+(i.u?'월 ':'')+won(i.p)+(i.s&&i.s!==SITE?' · '+esc(i.s):'')+'</div></div><div class="gcart-q"><button type="button" data-k="'+k+'" data-d="-1" aria-label="수량 줄이기">−</button><span>'+i.q+'</span><button type="button" data-k="'+k+'" data-d="1" aria-label="수량 늘리기">+</button><button type="button" class="del" data-k="'+k+'" data-d="x" aria-label="'+esc(i.n)+' 빼기">삭제</button></div></li>'}).join(''):'';
 box.querySelector('.gcart-empty').hidden=!!items.length;
 box.querySelector('.gcart-sum').innerHTML=(T.one?'<div><span>일시 결제 합계</span><b>'+won(T.one)+'</b></div>':'')+(T.mon?'<div><span>월 구독 합계</span><b>월 '+won(T.mon)+'</b></div>':'')+(items.length?'':'<div><span>합계</span><b>0원</b></div>');
 box.querySelector('.gcart-box').hidden=!items.length;
}
function order(){
 var f=box.querySelector('form'),v=function(n){return norm(f.elements[n].value)},msg=box.querySelector('.gcart-msg');
 msg.className='gcart-msg';
 if(!items.length){msg.className='gcart-msg err';msg.textContent='장바구니가 비어 있습니다.';return null}
 if(!v('n')||!v('t')||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('e'))){msg.className='gcart-msg err';msg.textContent='이름·연락처·이메일을 정확히 적어 주세요.';return null}
 if(!f.elements.ok.checked){msg.className='gcart-msg err';msg.textContent='개인정보 수집·이용에 동의해 주세요.';return null}
 var d=new Date(),p=function(x){return('0'+x).slice(-2)},no='GIP-'+String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
 var T=totals(),pay=(f.querySelector('input[name=pm]:checked')||{}).value||'예약';
 var lines=items.map(function(i){return'· '+i.n+' — '+(i.u?'월 ':'')+won(i.p)+' × '+i.q})
 var body='[주문 접수] '+no+'\n사이트: '+SITE+' ('+location.href.split('#')[0]+')\n\n'+lines.join('\n')+'\n\n'+(T.one?'일시 결제 합계: '+won(T.one)+'\n':'')+(T.mon?'월 구독 합계: 월 '+won(T.mon)+'\n':'')+'결제 방법: '+(pay==='card'?'신용카드':'사전 예약 접수(결제 없음)')+'\n\n이름: '+v('n')+'\n연락처: '+v('t')+'\n이메일: '+v('e')+'\n요청 사항: '+(v('m')||'-')+'\n\n※ 표시 가격은 기준가이며 범위·일정 확정 후 최종 금액을 안내받습니다.';
 return{no:no,body:body,pay:pay};
}
function build(){
 var w=document.createElement('div');
 w.innerHTML='<button type="button" class="gcart-fab" aria-label="장바구니 열기" aria-controls="gcart" aria-expanded="false" title="장바구니">🛒<b></b></button><div class="gcart-bg"></div>'+
 '<div class="gcart" id="gcart" role="dialog" aria-modal="true" aria-label="장바구니와 주문"><div class="gcart-h"><div><b>🛒 장바구니 · 주문</b><small>'+esc(SITE)+' · 가격을 누르면 담겨요</small></div><button type="button" class="gcart-x" aria-label="닫기">×</button></div>'+
 '<div class="gcart-b"><ul class="gcart-ul"></ul><div class="gcart-empty">아직 담은 상품이 없습니다.<br>페이지의 <b style="border-bottom:2px dotted">가격 🛒</b>을 누르면 여기에 담깁니다.</div><div class="gcart-sum"></div>'+
 '<form class="gcart-box" novalidate><h3>주문서 · 결제</h3><label for="gc-n">이름 *</label><input type="text" id="gc-n" name="n" autocomplete="name"><label for="gc-t">연락처 *</label><input type="tel" id="gc-t" name="t" autocomplete="tel" placeholder="010-0000-0000"><label for="gc-e">이메일 *</label><input type="email" id="gc-e" name="e" autocomplete="email"><label for="gc-m">요청 사항</label><textarea id="gc-m" name="m" placeholder="원하는 시작일, 수량, 세금계산서 발행 여부 등"></textarea>'+
 '<label>결제 방법</label><div class="gcart-pay"><label><input type="radio" name="pm" value="예약" checked><span>사전 예약으로 주문 접수<small>지금은 결제 없이 주문을 접수하고, 확정 금액과 결제 방법을 이메일로 안내해 드립니다.</small></span></label>'+
 '<label class="'+(PAY?'':'off')+'"><input type="radio" name="pm" value="card"'+(PAY?'':' disabled')+'><span>신용카드·간편결제'+(PAY?'':'<small>결제 창구 개통 준비 중입니다.</small>')+'</span></label><label class="off"><input type="radio" name="pm" value="bank" disabled><span>계좌이체<small>결제 창구 개통 후 안내합니다.</small></span></label></div>'+
 '<label class="gcart-ag"><input type="checkbox" name="ok">주문 안내를 위해 이름·연락처·이메일을 수집·이용하며, 안내 후 1년 뒤 파기하는 데 동의합니다.</label>'+
 '<button type="submit" class="gcart-go">주문 접수하기</button><button type="button" class="gcart-cp">주문서 복사</button><div class="gcart-msg" role="status" aria-live="polite"></div>'+
 '<div class="gcart-note">표시 가격은 기준가입니다. 주문 접수 단계에서는 결제되지 않으며, 범위·일정을 확정한 뒤 최종 금액을 안내해 드립니다. 문의 '+esc(TEL)+' · '+esc(MAIL)+'</div></form></div></div>';
 while(w.firstChild)document.body.appendChild(w.firstChild);
 fab=document.querySelector('.gcart-fab');box=document.getElementById('gcart');bg=document.querySelector('.gcart-bg');
 function open(on){box.classList.toggle('on',on);bg.classList.toggle('on',on);fab.setAttribute('aria-expanded',on?'true':'false');if(on){draw();box.querySelector('.gcart-x').focus()}else fab.focus()}
 fab.onclick=function(){open(!box.classList.contains('on'))};bg.onclick=function(){open(false)};box.querySelector('.gcart-x').onclick=function(){open(false)};
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('on'))open(false)});
 box.querySelector('.gcart-ul').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var k=+b.dataset.k,d=b.dataset.d;if(d==='x')items.splice(k,1);else{items[k].q=Math.max(1,Math.min(99,items[k].q+(+d)))}save();draw()});
 var f=box.querySelector('form'),msg=box.querySelector('.gcart-msg');
 f.addEventListener('submit',function(e){e.preventDefault();var o=order();if(!o)return;
  if(o.pay==='card'&&PAY){location.href=PAY+(PAY.indexOf('?')<0?'?':'&')+'order='+encodeURIComponent(o.no)+'&amount='+totals().one;return}
  try{var h=JSON.parse(localStorage.getItem('gip-orders')||'[]');h.push({no:o.no,at:Date.now(),items:items});localStorage.setItem('gip-orders',JSON.stringify(h.slice(-20)))}catch(x){}
  location.href='mailto:'+MAIL+'?subject='+encodeURIComponent('[주문 접수] '+o.no+' · '+SITE)+'&body='+encodeURIComponent(o.body);
  msg.className='gcart-msg ok';msg.innerHTML='주문 번호 <b>'+o.no+'</b>\n메일 창이 열리면 [보내기]를 눌러 주세요. 접수 순서대로 확정 금액과 결제 방법을 안내해 드립니다.\n메일 창이 안 열리면 [주문서 복사]로 '+esc(MAIL)+'에 보내 주시거나 <a href="'+RES+'" target="_blank" rel="noopener">사전 예약 센터</a>를 이용해 주세요.';
 });
 box.querySelector('.gcart-cp').onclick=function(){var o=order();if(!o)return;var done=function(){msg.className='gcart-msg ok';msg.textContent='주문서를 복사했어요. '+MAIL+'로 붙여 넣어 보내 주세요.'};if(navigator.clipboard)navigator.clipboard.writeText(o.body).then(done,function(){window.prompt('복사해서 보내 주세요',o.body)});else window.prompt('복사해서 보내 주세요',o.body)};
 document.addEventListener('click',function(e){var p=e.target.closest('.gcart-p');if(p){if(!p.closest('label'))e.preventDefault();add(p.dataset.name,+p.dataset.price,p.dataset.unit);return}
  var ab=e.target.closest('button');if(!ab||ab.closest('.gcart,.csd,.aic'))return;var tx=norm(ab.textContent);if(!/(장바구니|^(책\s*)?담기$)/.test(tx)||/(열기|보기)/.test(tx))return;
  var c=ab.closest('[data-title],article,form,.gs,.gs-stage,.bk,.store-card,.pick');if(!c)return;var pt='';
  var sel=c.querySelector('select');if(sel&&sel.selectedIndex>=0&&hasP(sel.options[sel.selectedIndex].text))pt=sel.options[sel.selectedIndex].text;
  if(!pt){var r=c.querySelector('input[type=radio]:checked');var lb=r&&r.closest('label');if(lb&&hasP(lb.textContent))pt=norm(lb.textContent)}
  if(!pt){var any=c.querySelector('.gcart-p');if(any){add(any.dataset.name,+any.dataset.price,any.dataset.unit);return}}
  var mm=pt.match(/(\d{1,3}(?:,\d{3})+)\s*원/);if(!mm)return;var q=c.querySelector('input[type=number]');var qn=q?Math.max(1,Math.min(99,parseInt(q.value,10)||1)):1;
  var NF=nameFor(sel||ab,pt);for(var z=0;z<qn;z++)add(NF.n,parseInt(mm[1].replace(/,/g,''),10),'')});
 document.addEventListener('keydown',function(e){var p=e.target.closest&&e.target.closest('span.gcart-p');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();add(p.dataset.name,+p.dataset.price,p.dataset.unit)}});
 window.GIPCART={add:add,open:function(){open(true)},items:function(){return items.slice()}};
 draw();
}
function init(){cfg();var made=0;try{made=wrap()}catch(e){}var adders=[].some.call(document.querySelectorAll('button'),function(b){return /(장바구니|^(책\s*)?담기$)/.test(norm(b.textContent))});if(!made&&!adders&&!items.length&&!C.always)return;build();document.documentElement.setAttribute('data-gcart',made)}
if(document.readyState==='complete')setTimeout(init,600);else addEventListener('load',function(){setTimeout(init,600)});
})();