/* 가벼운 화면용 방문 통계 (2026-12-25 승인 P1225-3). 본 화면 주소와 도구를 썼는지만 셉니다. 적은 내용, 주소 뒤에 붙은 값은 보내지 않습니다.
   세지 않는 곳: 민감한 주제, 남의 누리집 안에 붙은 화면, 통계를 거부한 분, 내려받아 쓰는 파일 */
/* 소개 파트너 주소(?ref=코드)로 온 손님을 90일 동안 이 기기에만 적어 둡니다. 접수할 때 함께 보냅니다 */
(function(){try{var m=/[?&]ref=([A-Za-z0-9_-]{2,24})/.exec(location.search);if(m&&window.top===window.self)localStorage.setItem('gip-ref',JSON.stringify({c:m[1],t:Date.now(),p:location.pathname}));var r=JSON.parse(localStorage.getItem('gip-ref')||'null');if(r&&Date.now()-r.t>7776000000)localStorage.removeItem('gip-ref')}catch(e){}})();
(function(){try{
  var D=document,L=location,ID='G-CY7PNZ2CKK';
  if(window.__gipGA||L.protocol!=='https:'||window.top!==window.self||/claude|localhost|^127\./.test(L.hostname))return;
  if(/폭력|성범죄|성희롱|성폭|학대(?!학|회)|자살|자해|스토킹|불법 ?촬영|디지털 ?성|마약|도박|실종|violence|abuse|suicide/i.test(D.title+' '+((D.querySelector('h1')||{}).textContent||'')))return;
  try{if((navigator.webdriver||localStorage.getItem('gip-noga')==='1'))return}catch(e){}
  window.__gipGA=1;var U=L.origin+L.pathname,w=window,r='';try{r=D.referrer?new URL(D.referrer).origin+new URL(D.referrer).pathname:''}catch(e){}
  w.dataLayer=w.dataLayer||[];if(typeof w.gtag!=='function')w.gtag=function(){w.dataLayer.push(arguments)};
  w.gtag('js',new Date());w.gtag('config',ID,{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:U,page_referrer:r});
  var s=D.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;(D.head||D.documentElement).appendChild(s);
  if(w.__gipEv)return;w.__gipEv=1;var used=0;
  var f=function(e){if(used||!e.target.matches||!e.target.matches('input,select,textarea'))return;used=1;w.gtag('event','gip_free_use',{gip_home:L.hostname.replace(/^www\./,'')+L.pathname.replace(/index\.html$/,'')})};
  D.addEventListener('input',f,true);D.addEventListener('change',f,true);
}catch(e){}})();
