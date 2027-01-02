APPS = {}

APPS["compound"] = dict(title="복리 계산기", desc="처음 넣는 돈과 매달 모으는 돈, 연 수익률, 기간을 넣으면 몇 년 뒤 금액과 이자를 바로 계산합니다.", body="""
<div class="row2"><div class="field"><label for="p">처음 넣는 돈(원)</label><input id="p" inputmode="numeric" value="1,000,000"></div>
<div class="field"><label for="m">매달 모으는 돈(원)</label><input id="m" inputmode="numeric" value="300,000"></div></div>
<div class="row2"><div class="field"><label for="r">연 수익률(%)</label><input id="r" inputmode="decimal" value="4"></div>
<div class="field"><label for="n">기간(년)</label><input id="n" inputmode="numeric" value="10"></div></div>
<div class="field"><label><input type="checkbox" id="tax" style="width:auto"> 이자소득세 15.4% 빼고 보기</label></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
function calc(){var P=BARO.num(p.value),M=BARO.num(m.value),r=BARO.num(r_.value)/100,n=Math.min(60,Math.max(1,Math.round(BARO.num(n_.value)))),i=r/12,rows='',bal=P;
for(var y=1;y<=n;y++){for(var k=0;k<12;k++){bal=bal*(1+i)+M;}var pr=P+M*12*y;rows+='<tr><td>'+y+'년</td><td>'+BARO.won(pr)+'</td><td>'+BARO.won(bal)+'</td></tr>';}
var prin=P+M*12*n,int=bal-prin;if(tax.checked){int=int*(1-0.154);bal=prin+int;}
out.innerHTML='<div>'+n+'년 뒤 예상 금액</div><div class="big">'+BARO.won(bal)+'</div><div>낸 돈 '+BARO.won(prin)+' · 늘어난 돈 '+BARO.won(int)+(tax.checked?' (세후)':'')+'</div><table><tr><th>기간</th><th>낸 돈</th><th>예상 금액(세전)</th></tr>'+rows+'</table>';
window._r=n+'년 뒤 예상 '+BARO.won(bal)+' (낸 돈 '+BARO.won(prin)+')';}
var p=$('p'),m=$('m'),r_=$('r'),n_=$('n'),tax=$('tax'),out=$('out');[p,m,r_,n_,tax].forEach(function(e){e.addEventListener('input',calc)});calc();""", note="매달 말에 넣고 매달 이자가 붙는 방식(월 복리)으로 계산한 예시입니다. 실제 상품의 이자 계산 방식·세금·수수료에 따라 달라집니다.")

APPS["allowance"] = dict(title="용돈 목표 저금통", desc="갖고 싶은 것의 가격과 지금 모은 돈, 일주일에 모을 수 있는 돈을 넣으면 몇 주 뒤에 살 수 있는지 알려 줍니다.", body="""
<div class="field"><label for="what">무엇을 사고 싶나요?</label><input id="what" value="자전거"></div>
<div class="chips" id="ideas" style="margin-bottom:14px"></div>
<div class="row2"><div class="field"><label for="g">가격(원)</label><input id="g" inputmode="numeric" value="150,000"></div>
<div class="field"><label for="s">지금 모은 돈(원)</label><input id="s" inputmode="numeric" value="20,000"></div></div>
<div class="field"><label for="w">일주일에 모을 돈(원)</label><input id="w" inputmode="numeric" value="10,000"><small>용돈의 일부를 정해 두면 목표가 빨리 와요.</small></div>
<div class="result" id="out" aria-live="polite"></div>
<div class="tools-row" id="kidAct"><button type="button" class="btn ghost" id="icsBtn">저금하는 날 달력에 넣기(.ics)</button><button type="button" class="btn ghost" id="prtBtn">결과 인쇄·PDF 저장</button></div>
<p style="margin:10px 0 0;font-size:14px;line-height:1.7"><b>이 계산의 기준</b> · 남은 돈 ÷ 일주일에 모을 돈을 올림한 주 수입니다. 이자·물가 변화는 넣지 않았습니다(기준일 2026-12-28). 달력 파일은 받은 분의 기기 달력에만 들어가며, 이 앱은 알림을 따로 보내지 않습니다.</p>
<p style="margin:8px 0 0;font-size:14px;line-height:1.7"><b>다음 단계</b> · 모으는 동안 <a href="/apps/kidsledger/">어린이 용돈기입장</a>에 들어온 돈·쓴 돈을 적고, 돈 공부는 <a href="https://kidsmoneyai.com/" target="_blank" rel="noopener">용돈학교</a>에서 이어 가세요. 배운 것은 <a href="https://www.fingame.kr/" target="_blank" rel="noopener">핀게임</a>의 짧은 경제 게임으로 아이와 함께 복습할 수 있어요.</p>""", js="""
var ideas=[['게임기',350000],['자전거',150000],['운동화',90000],['책 5권',75000],['레고',60000]];
$('ideas').innerHTML=ideas.map(function(x){return '<button type="button" class="chip" data-v="'+x[1]+'">'+x[0]+'</button>'}).join('');
$('ideas').onclick=function(e){var b=e.target.closest('button');if(!b)return;$('what').value=b.textContent;$('g').value=Number(b.dataset.v).toLocaleString('ko-KR');calc();};
function calc(){var G=BARO.num($('g').value),S=BARO.num($('s').value),W=BARO.num($('w').value),left=Math.max(0,G-S),o=$('out');
if(left===0){o.innerHTML='<div class="big">🎉 지금 바로 살 수 있어요!</div>';window._r='목표 달성!';return;}
if(W<=0){o.innerHTML='일주일에 모을 돈을 넣어 주세요.';return;}
var wk=Math.ceil(left/W),d=new Date();d.setDate(d.getDate()+wk*7);var pct=Math.round(S/G*100);
o.innerHTML='<div>'+BARO.esc($('what').value)+'까지 남은 돈 '+BARO.won(left)+'</div><div class="big">'+wk+'주 뒤 ('+(d.getMonth()+1)+'월 '+d.getDate()+'일쯤)</div>'+
'<div style="background:#fff;border-radius:999px;height:16px;margin:10px 0;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:#E5B324"></div></div><div>지금 '+pct+'% 모았어요. 일주일에 '+BARO.won(W*1.5)+'씩 모으면 '+Math.ceil(left/(W*1.5))+'주로 줄어요.</div>';
window._r=BARO.esc($('what').value)+' 목표: '+wk+'주 뒤 달성';}
['what','g','s','w'].forEach(function(i){$(i).addEventListener('input',calc)});calc();
$('prtBtn').onclick=function(){window.print();};
$('icsBtn').onclick=function(){var G=BARO.num($('g').value),S=BARO.num($('s').value),W=BARO.num($('w').value),left=Math.max(0,G-S);
if(left===0||W<=0){alert('남은 돈과 일주일에 모을 돈이 있어야 달력 일정을 만들 수 있어요.');return;}
var wk=Math.min(Math.ceil(left/W),104),d=new Date();d.setDate(d.getDate()+7);function z(n){return(n<10?'0':'')+n}
var ds=d.getFullYear()+z(d.getMonth()+1)+z(d.getDate()),nm=String($('what').value||'목표').replace(/[\\r\\n,;\\\\]/g,' ').slice(0,30),now=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//BaroApp//allowance//KO','BEGIN:VEVENT','UID:allowance-'+Date.now()+'@baroapp.kr','DTSTAMP:'+now,'DTSTART;VALUE=DATE:'+ds,'RRULE:FREQ=WEEKLY;COUNT='+wk,'SUMMARY:저금하는 날 — '+nm+' ('+W.toLocaleString('ko-KR')+'원)','DESCRIPTION:바로앱 용돈 목표 저금통에서 만든 일정입니다.','BEGIN:VALARM','TRIGGER:-PT0M','ACTION:DISPLAY','DESCRIPTION:저금하는 날','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\\r\\n');
var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='allowance-goal.ics';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);};""", note="어린이 금융 교육용 도구입니다. 보호자와 함께 목표와 저축 계획을 세워 보세요.")

APPS["avgprice"] = dict(title="물타기 평단 계산기", desc="여러 번 나눠 산 가격과 수량을 넣으면 평균 매수 단가와 현재가 기준 수익률을 계산합니다.", body="""
<table style="width:100%;border-collapse:collapse" id="tbl"><thead><tr><th style="text-align:left">회차</th><th style="text-align:left">산 가격(원)</th><th style="text-align:left">수량(주)</th></tr></thead><tbody></tbody></table>
<div class="tools-row"><button type="button" class="btn ghost" id="add">+ 매수 추가</button></div>
<div class="field" style="margin-top:14px"><label for="cur">지금 가격(원)</label><input id="cur" inputmode="numeric" value="48,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
var tb=document.querySelector('#tbl tbody');
function row(p,q){var i=tb.children.length+1;var tr=document.createElement('tr');tr.innerHTML='<td>'+i+'차</td><td><input inputmode="numeric" aria-label="'+i+'차 가격" value="'+p+'"></td><td><input inputmode="numeric" aria-label="'+i+'차 수량" value="'+q+'"></td>';tb.appendChild(tr);tr.querySelectorAll('input').forEach(function(e){e.addEventListener('input',calc)});}
row('60,000','10');row('50,000','10');$('add').onclick=function(){if(tb.children.length<10){row('','');}};
function calc(){var sp=0,sq=0;tb.querySelectorAll('tr').forEach(function(tr){var v=tr.querySelectorAll('input');var p=BARO.num(v[0].value),q=BARO.num(v[1].value);sp+=p*q;sq+=q;});
var o=$('out');if(!sq){o.innerHTML='가격과 수량을 넣어 주세요.';return;}var avg=sp/sq,c=BARO.num($('cur').value),pl=(c-avg)*sq,rt=avg?(c/avg-1)*100:0;
o.innerHTML='<div>평균 매수 단가</div><div class="big">'+BARO.won(avg)+'</div><div>총 '+sq.toLocaleString('ko-KR')+'주 · 들어간 돈 '+BARO.won(sp)+'</div><div>지금 가격 기준 '+(pl>=0?'+':'')+BARO.won(pl)+' ('+(rt>=0?'+':'')+rt.toFixed(2)+'%)</div><div style="margin-top:6px">본전 가격: '+BARO.won(avg)+' (수수료·세금 제외)</div>';
window._r='평균 단가 '+BARO.won(avg)+', 수익률 '+rt.toFixed(2)+'%';}
$('cur').addEventListener('input',calc);calc();""", note="교육·정보 제공용 계산기이며 매수·매도 권유가 아닙니다. 거래 수수료와 세금은 빠져 있습니다.")

APPS["prompt"] = dict(title="업무 프롬프트 만들기", desc="AI에게 일을 맡길 때 필요한 역할·목적·대상·형식을 고르면, 바로 붙여 넣을 수 있는 업무 지시문을 완성합니다.", body="""
<div class="row2"><div class="field"><label for="role">AI의 역할</label><select id="role"><option>20년 경력 마케팅 팀장</option><option>꼼꼼한 회계 담당자</option><option>중소기업 인사 담당자</option><option>경제 전문 기자</option><option>고객 상담 매니저</option><option>정부 지원사업 컨설턴트</option></select></div>
<div class="field"><label for="fmt">결과 형식</label><select id="fmt"><option>표</option><option>번호 목록</option><option>이메일 초안</option><option>보고서(제목·요약·본문)</option><option>카톡으로 보낼 짧은 글</option></select></div></div>
<div class="field"><label for="task">맡길 일</label><textarea id="task" style="min-height:90px">다음 달 신제품 출시 홍보 계획을 세워 줘</textarea></div>
<div class="row2"><div class="field"><label for="aud">누구를 위한 결과인가요?</label><input id="aud" value="40~50대 중소기업 대표"></div>
<div class="field"><label for="tone">말투</label><select id="tone"><option>쉽고 친절하게</option><option>짧고 단호하게</option><option>격식 있게</option></select></div></div>
<div class="field"><label for="lim">꼭 지킬 조건(선택)</label><input id="lim" value="예산 300만 원 이내, 2주 안에 실행 가능"></div>
<div class="result"><pre id="out" style="white-space:pre-wrap;font:inherit;margin:0" aria-live="polite"></pre></div>""", js="""
function gen(){var t='너는 '+$('role').value+'이야.\\n\\n[할 일]\\n'+$('task').value.trim()+'\\n\\n[대상]\\n'+$('aud').value.trim()+'\\n\\n[조건]\\n- '+($('lim').value.trim()||'없음')+'\\n- 모르는 사실은 지어내지 말고 \"확인 필요\"라고 표시해\\n- 말투: '+$('tone').value+'\\n\\n[결과 형식]\\n'+$('fmt').value+'로 정리하고, 마지막에 바로 실행할 첫 단계 3가지를 적어 줘.\\n\\n시작하기 전에 꼭 필요한 정보가 빠졌다면 먼저 질문해 줘.';$('out').textContent=t;window._r=t;}
['role','fmt','task','aud','tone','lim'].forEach(function(i){$(i).addEventListener('input',gen)});gen();""", note="만든 지시문은 Claude·ChatGPT·Gemini 등 어떤 AI에도 그대로 붙여 넣을 수 있습니다. 회사 기밀이나 개인정보는 넣지 마세요.")

APPS["minutes"] = dict(title="회의 할 일 뽑기", desc="회의 메모를 붙여 넣으면 '해야 할 일' 문장만 골라 담당자·기한과 함께 표로 정리합니다.", body="""
<div class="field"><label for="txt">회의 메모 붙여 넣기</label><textarea id="txt">- 신제품 가격은 다음 회의에서 확정
- @김과장 12/10까지 홍보 문안 초안 작성
- 이대리님 거래처 견적서 금요일까지 보내기
- 매출 보고는 월말에 정리해서 공유 요청
- 점심 메뉴 의견 나눔</textarea></div>
<div class="tools-row"><button type="button" class="btn" id="go">할 일 뽑기</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
var KW=/(해야|하기|까지|작성|보내|제출|확인|검토|준비|정리|공유|요청|연락|전달|확정|올리|만들|예약|결제|처리)/;
var DUE=/(\\d{1,2}\\s*[\\/.월]\\s*\\d{1,2}\\s*일?|오늘|내일|모레|이번\\s*주|다음\\s*주|[월화수목금토일]요일|월말|월초|주말|금주|차주|\\d+일\\s*(안|내))/;
var WHO=/@([가-힣A-Za-z]{2,6})|([가-힣]{2,4})\\s*(님|씨|과장|대리|팀장|부장|차장|사원|대표|실장)/;
function go(){var lines=$('txt').value.split(/\\n|(?<=[.!?])\\s/).map(function(s){return s.replace(/^[\\s\\-•*·\\d.)]+/,'').trim()}).filter(Boolean);var rows=[],txt='';
lines.forEach(function(l){if(!KW.test(l))return;var w=l.match(WHO),d=l.match(DUE);var who=w?(w[1]||(w[2]+(w[3]==='님'||w[3]==='씨'?'':' '+w[3]))):'미정';var due=d?d[0]:'미정';rows.push([l,who,due]);txt+='☐ '+l+' / 담당: '+who+' / 기한: '+due+'\\n';});
if(!rows.length){$('out').innerHTML='할 일로 보이는 문장을 찾지 못했어요. "~까지 ~하기"처럼 적어 보세요.';return;}
$('out').innerHTML='<div><b>할 일 '+rows.length+'건</b></div><table><tr><th>할 일</th><th>담당</th><th>기한</th></tr>'+rows.map(function(r){return '<tr><td>'+BARO.esc(r[0])+'</td><td>'+BARO.esc(r[1])+'</td><td>'+BARO.esc(r[2])+'</td></tr>'}).join('')+'</table>';window._r=txt;}
$('go').onclick=go;go();""", note="문장 속 표현(\"~까지\", \"작성\", \"@이름\" 등)으로 할 일을 고르는 간이 도구입니다. 메모는 이 기기 밖으로 나가지 않습니다.")

APPS["margin"] = dict(title="1인 사업 마진 계산기", desc="판매가·원가·배송비·수수료·광고비·월 고정비를 넣으면 한 개 팔 때 남는 돈과 손익분기 판매량을 계산합니다.", body="""
<div class="row2"><div class="field"><label for="pr">판매가(원)</label><input id="pr" inputmode="numeric" value="29,900"></div>
<div class="field"><label for="co">원가(원)</label><input id="co" inputmode="numeric" value="11,000"></div></div>
<div class="row2"><div class="field"><label for="sh">배송·포장비(원)</label><input id="sh" inputmode="numeric" value="3,500"></div>
<div class="field"><label for="fee">판매 수수료(%)</label><input id="fee" inputmode="decimal" value="6"><small>오픈마켓·결제 수수료 합계</small></div></div>
<div class="row2"><div class="field"><label for="ad">1개 팔 때 광고비(원)</label><input id="ad" inputmode="numeric" value="2,500"></div>
<div class="field"><label for="fx">월 고정비(원)</label><input id="fx" inputmode="numeric" value="800,000"><small>임대료·구독료·인건비 등</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
function calc(){var P=BARO.num($('pr').value),C=BARO.num($('co').value),S=BARO.num($('sh').value),F=BARO.num($('fee').value)/100,A=BARO.num($('ad').value),X=BARO.num($('fx').value);
var unit=P-C-S-P*F-A,mr=P?unit/P*100:0,be=unit>0?Math.ceil(X/unit):Infinity,o=$('out');
o.innerHTML='<div>1개 팔 때 남는 돈</div><div class="big">'+BARO.won(unit)+' ('+mr.toFixed(1)+'%)</div>'+(unit>0?'<div>월 고정비를 넘으려면 한 달에 <b>'+be.toLocaleString('ko-KR')+'개</b> 이상 팔아야 해요 (하루 약 '+Math.ceil(be/30)+'개).</div>':'<div style="color:#B91C1C"><b>팔수록 손해입니다.</b> 판매가를 올리거나 원가·광고비를 줄여야 해요.</div>')+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>판매가</td><td>'+BARO.won(P)+'</td></tr><tr><td>원가</td><td>-'+BARO.won(C)+'</td></tr><tr><td>배송·포장</td><td>-'+BARO.won(S)+'</td></tr><tr><td>수수료</td><td>-'+BARO.won(P*F)+'</td></tr><tr><td>광고비</td><td>-'+BARO.won(A)+'</td></tr></table>';
window._r='1개당 '+BARO.won(unit)+' 남음, 손익분기 월 '+(isFinite(be)?be+'개':'불가');}
['pr','co','sh','fee','ad','fx'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="부가가치세·소득세는 빠진 단순 계산입니다. 세금은 세무 전문가와 확인하세요.")

APPS["headline"] = dict(title="보도자료 제목 점검기", desc="보도자료·기사 제목을 넣으면 길이, 숫자, 회사·제품명, 상투어 여부를 따져 100점 만점으로 진단하고 고칠 점을 알려 줍니다.", body="""
<div class="field"><label for="h">제목</label><input id="h" value="GIP, 설치 없이 바로 쓰는 앱 백화점 '바로앱' 열어…첫날 앱 10종 공개"></div>
<div class="field"><label for="k">꼭 들어가야 할 이름(회사·제품)</label><input id="k" value="바로앱"></div>
<div class="result" id="out" aria-live="polite"></div>
<details style="margin-top:12px"><summary><b>처음이세요? 어려운 말 3개 풀이</b></summary><ul style="font-size:14px"><li><b>리드</b> — 제목 바로 아래 첫 문장. 누가·무엇을·언제 했는지 한 줄로 씁니다.</li><li><b>상투어</b> — 근거 없이 자주 쓰여 믿음을 떨어뜨리는 꾸밈말입니다. 점검기가 찾아 알려 드립니다.</li><li><b>엠바고</b> — 정해진 시각 전에는 보도하지 말아 달라는 약속입니다.</li></ul></details>""", js="""
var CL=['최고','혁신적','획기적','국내 최초','세계 최초','업계 최초','차별화된','최상의','완벽','대박','충격'];
function chk(){var h=$('h').value.trim(),k=$('k').value.trim(),s=0,t=[],len=h.replace(/\\s/g,'').length;
if(len>=18&&len<=38){s+=25;}else t.push(len<18?'제목이 짧아요('+len+'자). 무엇이 달라졌는지 한 마디 더 넣으세요.':'제목이 길어요('+len+'자). 포털에서 잘릴 수 있어 38자 안쪽을 권해요.');
if(/\\d/.test(h)){s+=20;}else t.push('숫자(규모·기간·순위)를 넣으면 눈에 잘 띄어요.');
if(k&&h.indexOf(k)>-1){s+=20;}else t.push('회사·제품 이름이 제목에 없어요.');
var cl=CL.filter(function(w){return h.indexOf(w)>-1});if(!cl.length){s+=15;}else t.push('근거 없는 상투어('+cl.join(', ')+')는 빼고 사실로 보여 주세요.');
if(/(열어|출시|공개|선정|돌파|확대|체결|도입|개발|선보|시작)/.test(h)){s+=10;}else t.push('무슨 일이 있었는지 보여 주는 동사(출시·공개·체결 등)를 넣으세요.');
if(!/[!?]{2,}|!/.test(h)){s+=10;}else t.push('느낌표는 기사 제목에서 신뢰를 떨어뜨려요.');
var g=s>=90?'아주 좋아요':s>=70?'좋아요':s>=50?'보통':'고쳐 볼까요';
$('out').innerHTML='<div>제목 점수</div><div class="big">'+s+'점 · '+g+'</div>'+(t.length?'<ul>'+t.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>':'<div>고칠 점이 없어요. 바로 송출해도 좋습니다.</div>')+
'<p style="font-size:14px;margin-top:10px">점검 기준: 글자 수(띄어쓰기 빼고 18~38자)·숫자·회사 이름·상투어·동사·느낌표 6가지 · 기준일 2026-12-23. 매체마다 제목 기준이 달라 최종 판단은 담당 기자·편집자와 확인하세요.</p>'+
'<p style="font-size:14px"><b>다음 단계</b> — 제목이 정해지면 <a href="/apps/pressrelease/">보도자료 초안 만들기</a>로 본문을 이어 쓰고, 배포 방법은 <a href="https://newsengineai.com/">뉴스엔진</a>에서 확인하세요. 같은 기사 소재를 짧은 영상·카드뉴스로도 알리려면 짝꿍 홈 <a href="https://www.gipax.kr/content">콘텐츠방앗간</a>으로 이어 가세요(광고·GIP 자사 안내).</p>'+
'<p><button type="button" class="btn ghost" onclick="window.print()">결과 인쇄·PDF 저장</button></p>';window._r='제목 점수 '+s+'점: '+h;}
['h','k'].forEach(function(i){$(i).addEventListener('input',chk)});chk();""", note="40년 편집국 경험을 바탕으로 만든 기본 점검표입니다. 매체마다 제목 기준이 다를 수 있습니다.")

APPS["shorts"] = dict(title="쇼츠 제목 10개 만들기", desc="주제와 시청자를 넣으면 클릭을 부르는 검증된 제목 틀 10가지로 유튜브 쇼츠 제목을 한 번에 만들어 줍니다.", body="""
<div class="row2"><div class="field"><label for="tp">주제</label><input id="tp" value="정부 지원금"></div>
<div class="field"><label for="au">누가 볼까요?</label><input id="au" value="자영업자"></div></div>
<div class="field"><label for="nm">숫자 하나(선택)</label><input id="nm" inputmode="numeric" value="3"></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
function gen(){var t=$('tp').value.trim()||'주제',a=$('au').value.trim()||'여러분',n=$('nm').value.trim()||'3';
var L=[a+'라면 '+t+' 이것 모르면 손해',t+', '+n+'가지만 기억하세요',n+'분 만에 끝내는 '+t+' 정리','아무도 안 알려 준 '+t+'의 진실',a+'가 '+t+'에서 가장 많이 하는 실수',t+' 전에 꼭 확인할 '+n+'가지','지금 안 보면 늦는 '+t+' 소식',t+' 한 번에 이해하기 (1분 요약)','40년 경제 기자가 본 '+t,'"'+t+'" 이렇게 하면 됩니다'];
$('out').innerHTML='<ol>'+L.map(function(x){return '<li>'+BARO.esc(x)+'</li>'}).join('')+'</ol>';window._r=L.map(function(x,i){return (i+1)+'. '+x}).join('\\n');}
['tp','au','nm'].forEach(function(i){$(i).addEventListener('input',gen)});gen();""", note="제목은 영상 내용과 맞아야 합니다. 과장된 제목은 시청 유지율과 채널 신뢰를 떨어뜨립니다.")

APPS["fundcheck"] = dict(title="정책자금 1분 자격 진단", desc="업력·업종·자금 용도·매출을 고르면 먼저 살펴볼 정책자금·보증 유형과 담당 기관을 알려 줍니다.", body="""
<div class="field"><label>업력</label><div class="chips" data-q="age"><button type="button" class="chip" data-v="pre">예비 창업</button><button type="button" class="chip" data-v="early">3년 미만</button><button type="button" class="chip" data-v="mid">3~7년</button><button type="button" class="chip" data-v="old">7년 이상</button></div></div>
<div class="field"><label>업종</label><div class="chips" data-q="ind"><button type="button" class="chip" data-v="mfg">제조</button><button type="button" class="chip" data-v="it">IT·지식서비스</button><button type="button" class="chip" data-v="small">도소매·음식·생활서비스(소상공인)</button><button type="button" class="chip" data-v="etc">기타 서비스</button></div></div>
<div class="field"><label>자금 용도</label><div class="chips" data-q="use"><button type="button" class="chip" data-v="run">운영비(운전자금)</button><button type="button" class="chip" data-v="fac">설비·공장(시설자금)</button><button type="button" class="chip" data-v="rnd">기술개발(R&amp;D)</button><button type="button" class="chip" data-v="exp">수출</button></div></div>
<div class="field"><label>연 매출</label><div class="chips" data-q="rev"><button type="button" class="chip" data-v="0">없음</button><button type="button" class="chip" data-v="s">10억 원 미만</button><button type="button" class="chip" data-v="m">10억~100억 원</button><button type="button" class="chip" data-v="l">100억 원 이상</button></div></div>
<div class="result" id="out" aria-live="polite">위 질문에 답하면 결과가 나옵니다.</div>""", js="""
var A={};document.querySelectorAll('[data-q]').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');A[g.dataset.q]=b.dataset.v;res();});g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed','false')});});
function res(){if(Object.keys(A).length<4){$('out').textContent='질문 '+(4-Object.keys(A).length)+'개가 남았어요.';return;}var r=[];
if(A.age==='pre')r.push(['예비·초기 창업 지원사업','창업진흥원(K-Startup) 예비창업패키지 등 — 사업화 자금(보조금) 성격']);
if(A.age==='pre'||A.age==='early')r.push(['창업기업 정책자금','중소벤처기업진흥공단 혁신창업사업화자금 등 — 업력 7년 미만 대상 융자']);
if(A.ind==='small')r.push(['소상공인 정책자금','소상공인시장진흥공단 — 소상공인 운영·성장 자금 융자']);
if(A.ind==='small'||A.rev==='0'||A.rev==='s')r.push(['지역 신용보증','지역신용보증재단 — 담보가 부족할 때 보증서로 은행 대출']);
if(A.ind==='mfg'||A.ind==='it'||A.use==='rnd')r.push(['기술보증','기술보증기금 — 기술력을 평가해 보증']);
if(A.ind!=='small'&&A.rev!=='0')r.push(['신용보증','신용보증기금 — 일반 중소기업 운전·시설 자금 보증']);
if(A.use==='fac')r.push(['시설자금','중진공 신시장진출·신성장기반자금 등 — 설비 도입 융자']);
if(A.use==='rnd')r.push(['R&D 지원사업','중소기업기술정보진흥원(TIPA) 등 — 기술개발 과제(출연금)']);
if(A.use==='exp')r.push(['수출 지원','KOTRA·한국무역보험공사 — 수출바우처·수출 신용보증']);
if(A.age==='mid'||A.age==='old')r.push(['성장·재도약 자금','중진공 신성장기반자금·재도약지원자금 등 — 업력 기준은 공고 확인']);
$('out').innerHTML='<div><b>먼저 살펴볼 자금 '+r.length+'가지</b></div><table><tr><th>유형</th><th>담당 기관·내용</th></tr>'+r.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td></tr>'}).join('')+'</table>';window._r=r.map(function(x){return '· '+x[0]+': '+x[1]}).join('\\n');}""", note="자금 이름·자격·한도는 해마다 바뀝니다. 신청 전에 각 기관의 올해 공고문을 꼭 확인하세요. 이 결과는 상담·안내용이며 선정을 보장하지 않습니다.")

APPS["benefit"] = dict(title="우리 집 지원금 찾기", desc="가구 상황을 고르면 확인해 볼 만한 정부 지원·복지 제도 목록과 신청 창구를 정리해 줍니다.", body="""
<div class="field"><label>우리 집에 해당하는 것을 모두 고르세요</label><div class="chips" id="c"></div></div>
<div class="result" id="out" aria-live="polite">해당하는 항목을 눌러 보세요.</div>""", js="""
var C=[['preg','임신·출산 예정'],['baby','0~7세 자녀'],['kid','초·중·고 자녀'],['univ','대학생 자녀'],['youth','19~34세 청년'],['senior','65세 이상'],['dis','장애가 있는 가족'],['low','소득이 적은 가구'],['job','일자리를 찾는 중'],['rent','무주택·전월세'],['solo','1인 가구'],['work','근로·사업소득 있음']];
var B={preg:['첫만남이용권','임신·출산 진료비 지원(국민행복카드)'],baby:['부모급여(0~1세)','아동수당','보육료·양육수당'],kid:['교육급여·교육비 지원(소득 기준)','아동수당 연령 확인'],univ:['국가장학금','학자금 대출'],youth:['청년도약계좌','청년 월세 지원','국민취업지원제도'],senior:['기초연금','노인 일자리','에너지바우처'],dis:['장애인연금','장애수당','활동지원서비스'],low:['생계·의료·주거급여','에너지바우처','긴급복지 지원'],job:['국민취업지원제도','실업급여(고용보험 가입 이력)','내일배움카드'],rent:['주거급여','청년·신혼 전월세 대출','청년 월세 지원'],solo:['1인 가구 맞춤 지자체 지원(지역별)'],work:['근로장려금','자녀장려금']};
$('c').innerHTML=C.map(function(x){return '<button type="button" class="chip" aria-pressed="false" data-v="'+x[0]+'">'+x[1]+'</button>'}).join('');
$('c').onclick=function(e){var b=e.target.closest('button');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');res();};
function res(){var sel=[].slice.call(document.querySelectorAll('#c [aria-pressed=true]')).map(function(b){return b.dataset.v});var set=[];sel.forEach(function(k){B[k].forEach(function(x){if(set.indexOf(x)<0)set.push(x)})});
if(!set.length){$('out').textContent='해당하는 항목을 눌러 보세요.';window._r='';return;}
$('out').innerHTML='<div><b>확인해 볼 제도 '+set.length+'가지</b></div><ul>'+set.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><div>신청 창구: 복지로(bokjiro.go.kr) · 정부24 · 가까운 행정복지센터(주민센터) · 근로·자녀장려금은 홈택스</div>';window._r=set.map(function(x){return '· '+x}).join('\\n');}""", note="제도 이름만 안내하며 실제 자격(소득·재산·나이 기준)과 금액은 해마다 바뀝니다. 복지로·정부24 또는 주민센터에서 꼭 확인하세요.")

APPS["loan"] = dict(title="대출 이자 계산기", desc="대출금·금리·기간과 갚는 방식(원리금균등·원금균등·만기일시)을 고르면 매달 낼 돈과 총이자를 계산합니다.", body="""
<div class="row2"><div class="field"><label for="P">대출금(원)</label><input id="P" inputmode="numeric" value="100,000,000"></div>
<div class="field"><label for="R">연 금리(%)</label><input id="R" inputmode="decimal" value="4.5"></div></div>
<div class="row2"><div class="field"><label for="N">기간(개월)</label><input id="N" inputmode="numeric" value="360"></div>
<div class="field"><label for="T">갚는 방식</label><select id="T"><option value="eq">원리금균등(매달 같은 금액)</option><option value="pr">원금균등(원금 같게)</option><option value="bl">만기일시(이자만 내다 마지막에 원금)</option></select></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
function calc(){var P=BARO.num($('P').value),i=BARO.num($('R').value)/100/12,n=Math.max(1,Math.round(BARO.num($('N').value))),t=$('T').value,rows='',bal=P,tot=0,first=0;
for(var k=1;k<=n;k++){var it=bal*i,pp;if(t==='eq'){var pay=i?P*i/(1-Math.pow(1+i,-n)):P/n;pp=pay-it;}else if(t==='pr'){pp=P/n;}else{pp=k===n?P:0;}var pay2=pp+it;if(k===1)first=pay2;tot+=it;bal-=pp;if(k<=12)rows+='<tr><td>'+k+'회</td><td>'+BARO.won(pay2)+'</td><td>'+BARO.won(pp)+'</td><td>'+BARO.won(it)+'</td></tr>';}
$('out').innerHTML='<div>첫 달 낼 돈</div><div class="big">'+BARO.won(first)+'</div><div>총이자 '+BARO.won(tot)+' · 총 갚을 돈 '+BARO.won(P+tot)+'</div><table><tr><th>회차</th><th>낼 돈</th><th>원금</th><th>이자</th></tr>'+rows+'</table><small>처음 12회만 표시</small>';
window._r='첫 달 '+BARO.won(first)+', 총이자 '+BARO.won(tot);}
['P','R','N','T'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="중도상환수수료·보험료·금리 변동은 빠진 예시 계산입니다. 실제 상환액은 금융회사 안내를 따르세요.")

APPS["savings"] = dict(title="적금 vs 예금 비교", desc="같은 돈을 매달 적금으로 넣을 때와 처음에 한 번에 예금할 때, 세후 이자가 얼마나 다른지 비교합니다.", body="""
<div class="row2"><div class="field"><label for="M">매달 넣을 돈(원)</label><input id="M" inputmode="numeric" value="500,000"></div>
<div class="field"><label for="N">기간(개월)</label><input id="N" inputmode="numeric" value="12"></div></div>
<div class="row2"><div class="field"><label for="RS">적금 연 금리(%)</label><input id="RS" inputmode="decimal" value="4.0"></div>
<div class="field"><label for="RD">예금 연 금리(%)</label><input id="RD" inputmode="decimal" value="3.0"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
function calc(){var M=BARO.num($('M').value),n=Math.max(1,Math.round(BARO.num($('N').value))),rs=BARO.num($('RS').value)/100,rd=BARO.num($('RD').value)/100,T=0.846;
var si=M*rs/12*n*(n+1)/2*T,P=M*n,di=P*rd*n/12*T,w=si>di?'적금':'예금';
$('out').innerHTML='<div>원금 '+BARO.won(P)+' 기준 세후 이자</div><div class="big">'+w+'이 '+BARO.won(Math.abs(si-di))+' 더 받아요</div><table><tr><th></th><th>세후 이자</th><th>받는 돈</th></tr><tr><td>적금(매달 '+BARO.won(M)+')</td><td>'+BARO.won(si)+'</td><td>'+BARO.won(P+si)+'</td></tr><tr><td>예금(처음에 '+BARO.won(P)+')</td><td>'+BARO.won(di)+'</td><td>'+BARO.won(P+di)+'</td></tr></table><p>적금 금리는 매달 넣은 돈이 머문 기간만큼만 붙어서, 표시 금리의 약 절반 효과입니다. 예금은 처음부터 목돈이 있어야 합니다.</p>';
window._r=w+'이 '+BARO.won(Math.abs(si-di))+' 유리 (세후)';}
['M','N','RS','RD'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="단리·이자소득세 15.4% 기준 예시입니다. 우대금리·비과세 상품은 결과가 달라집니다.")

APPS["dividend"] = dict(title="배당 수익 계산기", desc="투자금과 배당수익률로 세후 연·월 배당을 계산하고, 거꾸로 원하는 월 배당에 필요한 투자금도 알려 줍니다.", body="""
<div class="row2"><div class="field"><label for="A">투자금(원)</label><input id="A" inputmode="numeric" value="50,000,000"></div>
<div class="field"><label for="Y">배당수익률(%)</label><input id="Y" inputmode="decimal" value="4"></div></div>
<div class="field"><label for="G">원하는 월 배당(세후, 원)</label><input id="G" inputmode="numeric" value="1,000,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
function calc(){var A=BARO.num($('A').value),y=BARO.num($('Y').value)/100,G=BARO.num($('G').value),T=0.846,yr=A*y*T,need=y?G*12/(y*T):0;
$('out').innerHTML='<div>세후 한 달 평균 배당</div><div class="big">'+BARO.won(yr/12)+'</div><div>세후 1년 '+BARO.won(yr)+' (세전 '+BARO.won(A*y)+')</div><div style="margin-top:8px">월 '+BARO.won(G)+'을 받으려면 투자금 약 <b>'+BARO.won(need)+'</b>이 필요해요.</div>';
window._r='월 배당 '+BARO.won(yr/12)+' / 목표 월 '+BARO.won(G)+'에 필요한 투자금 '+BARO.won(need);}
['A','Y','G'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="배당소득세 15.4% 기준 교육용 계산이며 특정 종목 추천이 아닙니다. 배당은 줄거나 없어질 수 있고, 금융소득 2천만 원 초과 시 종합과세 대상이 될 수 있습니다.")

APPS["kidsquiz"] = dict(title="어린이 경제 퀴즈", desc="저축·이자·물가·나눔을 쉬운 문제 10개로 배우는 어린이 경제 퀴즈입니다. 틀려도 해설로 바로 배워요.", body="""
<div id="qz"></div><div class="result" id="out" aria-live="polite"></div>""", js="""
var Q=[['돈을 은행에 맡기면 은행이 고마움의 표시로 주는 돈은?',['이자','세금','용돈'],0,'은행은 맡긴 돈을 빌려주고 번 돈 일부를 이자로 줘요.'],
['같은 과자 값이 작년 1,000원에서 올해 1,100원이 됐어요. 이걸 무엇이라 할까요?',['물가 상승','저축','할인'],0,'물건값이 전체적으로 오르는 것을 물가 상승이라고 해요.'],
['꼭 필요한 것과 갖고 싶은 것 중 먼저 사야 하는 것은?',['꼭 필요한 것','갖고 싶은 것','아무거나'],0,'필요(need)를 먼저, 원함(want)은 계획해서!'],
['용돈 10,000원 중 20%를 저축하면 얼마일까요?',['2,000원','200원','8,000원'],0,'10,000 × 0.2 = 2,000원이에요.'],
['돈을 빌리고 나중에 더 얹어 갚는 돈을 무엇이라 할까요?',['대출 이자','선물','거스름돈'],0,'빌린 돈에는 이자가 붙어요. 그래서 빌릴 땐 신중해야 해요.'],
['회사의 작은 조각을 사서 그 회사의 주인이 되는 것은?',['주식','적금','쿠폰'],0,'주식을 가지면 회사의 아주 작은 주인이 돼요.'],
['한 바구니에 달걀을 다 담지 말라는 말은 무슨 뜻일까요?',['나눠서 투자하기','달걀 아끼기','많이 사기'],0,'한곳에만 넣으면 위험하니 나눠 담으라는 뜻이에요.'],
['가게가 물건을 팔아 남긴 돈은?',['이익','손해','원가'],0,'판 돈에서 들어간 돈을 빼고 남은 게 이익이에요.'],
['내가 가진 것을 어려운 친구와 함께 쓰는 것은?',['나눔','낭비','저축'],0,'나눔은 돈의 따뜻한 쓰임새예요.'],
['매주 1,000원씩 10주 모으면 얼마일까요?',['10,000원','1,000원','100,000원'],0,'1,000 × 10 = 10,000원! 꾸준함이 힘이에요.']];
var sc=0,done=0;$('qz').innerHTML=Q.map(function(q,i){return '<div class="field"><label>'+(i+1)+'. '+q[0]+'</label><div class="chips" data-i="'+i+'">'+q[1].map(function(o,j){return '<button type="button" class="chip" data-j="'+j+'">'+o+'</button>'}).join('')+'</div><small id="ex'+i+'"></small></div>'}).join('');
$('qz').onclick=function(e){var b=e.target.closest('button');if(!b)return;var g=b.parentNode;if(g.dataset.done)return;g.dataset.done=1;var i=+g.dataset.i,ok=+b.dataset.j===Q[i][2];if(ok)sc++;done++;b.setAttribute('aria-pressed','true');$('ex'+i).textContent=(ok?'⭕ 정답! ':'❌ 정답은 '+Q[i][1][Q[i][2]]+'. ')+Q[i][3];
$('out').innerHTML='<div class="big">'+sc+' / '+done+'</div>'+(done===10?'<div>'+(sc>=8?'경제 박사예요! 🎉':sc>=5?'잘했어요! 해설을 한 번 더 읽어 봐요.':'괜찮아요, 다시 도전!')+'</div>':'');window._r='어린이 경제 퀴즈 '+sc+'/10';};
$('out').textContent='문제를 풀면 점수가 나와요.';""", note="어린이 금융 교육용 퀴즈입니다. 보호자와 함께 풀며 이야기를 나눠 보세요.")

APPS["severance"] = dict(title="퇴직금 계산기", desc="입사일·퇴사일과 최근 3개월 급여, 상여금·연차수당을 넣으면 법정 퇴직금 예상액을 계산합니다.", body="""
<div class="row2"><div class="field"><label for="S">입사일</label><input id="S" type="date" value="2021-03-02"></div>
<div class="field"><label for="E">퇴사일(마지막 근무 다음 날)</label><input id="E" type="date" value="2026-12-31"></div></div>
<div class="field"><label for="W">최근 3개월 급여 합계(세전, 원)</label><input id="W" inputmode="numeric" value="10,500,000"></div>
<div class="row2"><div class="field"><label for="B">1년 상여금 합계(원)</label><input id="B" inputmode="numeric" value="3,000,000"></div>
<div class="field"><label for="L">1년 연차수당(원)</label><input id="L" inputmode="numeric" value="600,000"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
function calc(){var s=new Date($('S').value),e=new Date($('E').value),o=$('out');if(isNaN(s)||isNaN(e)||e<=s){o.textContent='날짜를 확인해 주세요.';return;}
var days=Math.round((e-s)/864e5),b3=new Date(e);b3.setMonth(b3.getMonth()-3);var d3=Math.round((e-b3)/864e5);
var tot=BARO.num($('W').value)+BARO.num($('B').value)*3/12+BARO.num($('L').value)*3/12,avg=tot/d3,sev=avg*30*days/365;
if(days<365){o.innerHTML='<div class="big">퇴직금 대상 아님</div><div>계속 근로 1년('+days+'일 / 365일) 이상부터 받을 수 있어요.</div>';window._r='재직 1년 미만';return;}
o.innerHTML='<div>예상 퇴직금(세전)</div><div class="big">'+BARO.won(sev)+'</div><div>재직 '+days.toLocaleString('ko-KR')+'일 · 1일 평균임금 '+BARO.won(avg)+' (최근 3개월 '+d3+'일 기준)</div>';
window._r='예상 퇴직금 '+BARO.won(sev)+' (재직 '+days+'일)';}
['S','E','W','B','L'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="근로기준법 평균임금 방식의 예시입니다. 평균임금이 통상임금보다 적으면 통상임금으로 계산하는 등 예외가 있고, 퇴직소득세는 빠져 있습니다. 정확한 금액은 고용노동부 퇴직금 계산기나 노무사와 확인하세요.")

APPS["vat"] = dict(title="부가세 계산기", desc="공급가액에서 합계를, 합계 금액에서 공급가액과 부가세를 한 번에 나눠 계산합니다.", body="""
<div class="field"><label>계산 방향</label><div class="chips" id="dir"><button type="button" class="chip" aria-pressed="true" data-v="sup">공급가액 → 합계</button><button type="button" class="chip" aria-pressed="false" data-v="tot">합계 → 공급가액</button></div></div>
<div class="field"><label for="A">금액(원)</label><input id="A" inputmode="numeric" value="1,000,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
var mode='sup';$('dir').onclick=function(e){var b=e.target.closest('button');if(!b)return;mode=b.dataset.v;[].forEach.call($('dir').children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});calc();};
function calc(){var a=BARO.num($('A').value),sup,vat;if(mode==='sup'){sup=a;vat=Math.round(a*0.1);}else{sup=Math.round(a/1.1);vat=a-sup;}
$('out').innerHTML='<table><tr><th>공급가액</th><td>'+BARO.won(sup)+'</td></tr><tr><th>부가세(10%)</th><td>'+BARO.won(vat)+'</td></tr><tr><th>합계</th><td><b>'+BARO.won(sup+vat)+'</b></td></tr></table>';
window._r='공급가액 '+BARO.won(sup)+' / 부가세 '+BARO.won(vat)+' / 합계 '+BARO.won(sup+vat);}
$('A').addEventListener('input',calc);calc();""", note="일반과세자 10% 기준입니다. 원 단위 반올림 방식은 거래처와 맞추세요.")

APPS["quote"] = dict(title="견적서 만들기", desc="회사 정보와 품목만 넣으면 부가세까지 계산된 견적서를 만들어 바로 인쇄하거나 PDF로 저장할 수 있습니다.", body="""
<div class="row2"><div class="field"><label for="F">보내는 회사</label><input id="F" value="(주)우리회사"></div>
<div class="field"><label for="C">받는 곳</label><input id="C" value="○○상사 귀중"></div></div>
<table style="width:100%;border-collapse:collapse" id="tbl"><thead><tr><th style="text-align:left">품목</th><th style="text-align:left">수량</th><th style="text-align:left">단가(원)</th></tr></thead><tbody></tbody></table>
<div class="tools-row"><button type="button" class="btn ghost" id="add">+ 품목 추가</button><button type="button" class="btn" id="pr">인쇄·PDF 저장</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
var tb=document.querySelector('#tbl tbody');function row(a,b,c){var tr=document.createElement('tr');tr.innerHTML='<td><input aria-label="품목" value="'+a+'"></td><td><input inputmode="numeric" aria-label="수량" value="'+b+'"></td><td><input inputmode="numeric" aria-label="단가" value="'+c+'"></td>';tb.appendChild(tr);tr.querySelectorAll('input').forEach(function(x){x.addEventListener('input',calc)});}
row('홈페이지 제작','1','1,500,000');row('월 유지보수','12','100,000');$('add').onclick=function(){if(tb.children.length<15)row('','1','');};
function calc(){var sum=0,rows='';tb.querySelectorAll('tr').forEach(function(tr){var v=tr.querySelectorAll('input'),q=BARO.num(v[1].value),p=BARO.num(v[2].value);if(!v[0].value&&!p)return;sum+=q*p;rows+='<tr><td>'+BARO.esc(v[0].value)+'</td><td>'+q+'</td><td>'+BARO.won(p)+'</td><td>'+BARO.won(q*p)+'</td></tr>';});
var vat=Math.round(sum*0.1),d=new Date();
$('out').innerHTML='<div style="text-align:center;font-size:24px;font-weight:900;letter-spacing:.3em">견 적 서</div><div>'+BARO.esc($('C').value)+'<br>작성일 '+d.getFullYear()+'.'+(d.getMonth()+1)+'.'+d.getDate()+' · 발신 '+BARO.esc($('F').value)+'</div><table><tr><th>품목</th><th>수량</th><th>단가</th><th>금액</th></tr>'+rows+'<tr><td colspan="3">공급가액</td><td>'+BARO.won(sum)+'</td></tr><tr><td colspan="3">부가세</td><td>'+BARO.won(vat)+'</td></tr><tr><td colspan="3"><b>합계</b></td><td><b>'+BARO.won(sum+vat)+'</b></td></tr></table>';
window._r='견적 합계 '+BARO.won(sum+vat)+' (부가세 포함)';}
['F','C'].forEach(function(x){$(x).addEventListener('input',calc)});calc();
$('pr').onclick=function(){var w=window.open('','_blank');if(!w){BARO.toast('팝업이 막혔어요');return;}w.document.write('<html><head><meta charset=utf-8><title>견적서</title><style>body{font-family:sans-serif;padding:40px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #999;padding:8px}</style></head><body>'+$('out').innerHTML+'</body></html>');w.document.close();w.focus();w.print();};""", note="입력한 회사·거래 정보는 이 기기 안에서만 쓰이며 저장·전송되지 않습니다.")

APPS["ytdesc"] = dict(title="유튜브 설명란 만들기", desc="영상 주제와 요약, 구간별 시간표만 넣으면 검색에 잘 걸리는 유튜브 설명란과 해시태그를 완성합니다.", body="""
<div class="field"><label for="T">영상 제목</label><input id="T" value="정부 지원금, 3가지만 기억하세요"></div>
<div class="field"><label for="S">세 줄 요약</label><textarea id="S" style="min-height:90px">올해 바뀐 지원금 핵심
신청 시기를 놓치지 않는 법
자영업자가 자주 하는 실수</textarea></div>
<div class="field"><label for="C">구간(시간 + 내용, 한 줄에 하나)</label><textarea id="C" style="min-height:90px">0:00 인트로
0:30 첫 번째 핵심
2:10 신청 방법</textarea></div>
<div class="field"><label for="K">핵심어(쉼표로)</label><input id="K" value="정부지원금, 자영업자, 소상공인"></div>
<div class="result"><pre id="out" style="white-space:pre-wrap;font:inherit;margin:0" aria-live="polite"></pre></div>""", js="""
function gen(){var k=$('K').value.split(',').map(function(x){return x.trim()}).filter(Boolean);
var t=$('T').value.trim()+'\\n\\n'+$('S').value.trim().split('\\n').map(function(x){return '✅ '+x.trim()}).join('\\n')+'\\n\\n⏱ 구간\\n'+$('C').value.trim()+'\\n\\n'+'더 자세한 기사는 thedailymoney.com에서 확인\\n구독·좋아요는 다음 영상을 만드는 힘이 됩니다.\\n\\n'+k.map(function(x){return '#'+x.replace(/\\s/g,'')}).join(' ');
$('out').textContent=t;window._r=t;}
['T','S','C','K'].forEach(function(x){$(x).addEventListener('input',gen)});gen();""", note="시간표는 '0:00 내용' 형식으로 적어야 유튜브에서 구간 나누기가 됩니다(첫 줄은 0:00).")

APPS["pagecheck"] = dict(title="상세페이지 문구 점검기", desc="쇼핑몰 상세페이지 문구를 넣으면 과장 광고 위험어, 숫자 근거, 혜택 표현, 구매 안내를 점검해 점수로 알려 줍니다.", body="""
<div class="field"><label for="X">상세페이지 문구</label><textarea id="X">국내 최고 보습력! 100% 천연 성분으로 무조건 효과 보장.
하루 2번 바르면 피부가 촉촉해져요.
지금 주문하면 무료배송, 7일 이내 교환·반품 가능.</textarea></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
var RISK=['최고','최초','100%','무조건','보장','완치','치료','특효','부작용 없','기적','유일','1위'];
function chk(){var x=$('X').value,s=100,t=[],r=RISK.filter(function(w){return x.indexOf(w)>-1});
if(r.length){s-=Math.min(40,r.length*10);t.push('⚠ 근거 없이 쓰면 표시·광고법상 문제가 될 수 있는 말: <b>'+r.join(', ')+'</b> — 시험 결과·출처를 함께 적거나 빼세요.');}
if(!/\\d/.test(x)){s-=15;t.push('숫자(용량·시간·후기 수 등)로 구체적으로 보여 주세요.');}
if(!/(해요|돼요|됩니다|드려요|할 수 있)/.test(x)){s-=10;t.push('고객이 얻는 변화(혜택)를 문장으로 적어 보세요.');}
if(!/(배송|교환|반품|환불)/.test(x)){s-=15;t.push('배송·교환·반품 안내가 없어요.');}
if(!/(주문|구매|신청|담기)/.test(x)){s-=10;t.push('구매를 부르는 행동 문구(지금 주문하기 등)를 넣으세요.');}
s=Math.max(0,s);$('out').innerHTML='<div>문구 점수</div><div class="big">'+s+'점</div>'+(t.length?'<ul>'+t.map(function(y){return '<li>'+y+'</li>'}).join('')+'</ul>':'<div>좋아요! 바로 써도 됩니다.</div>');window._r='상세페이지 문구 '+s+'점';}
$('X').addEventListener('input',chk);chk();""", note="자주 문제 되는 표현을 고르는 기본 점검표이며 법률 검토를 대신하지 않습니다. 식품·화장품·의료기기는 별도 광고 기준이 있습니다.")

APPS["rentconv"] = dict(title="전월세 전환 계산기", desc="전세를 월세로, 월세를 전세로 바꿀 때 적정 월세와 보증금을 전환율로 계산하고 법정 상한도 함께 보여 줍니다.", body="""
<div class="field"><label>계산 방향</label><div class="chips" id="dir"><button type="button" class="chip" aria-pressed="true" data-v="j2w">전세 → 월세</button><button type="button" class="chip" aria-pressed="false" data-v="w2j">월세 → 전세</button></div></div>
<div class="row2"><div class="field"><label for="J" id="lj">현재 전세 보증금(원)</label><input id="J" inputmode="numeric" value="300,000,000"></div>
<div class="field"><label for="D" id="ld">바꾼 뒤 보증금(원)</label><input id="D" inputmode="numeric" value="100,000,000"></div></div>
<div class="row2"><div class="field"><label for="RT">적용 전환율(%)</label><input id="RT" inputmode="decimal" value="5"></div>
<div class="field"><label for="BR">한국은행 기준금리(%)</label><input id="BR" inputmode="decimal" value="3.25"><small>2026년 11월 26일 인상 후 3.25% — 계약 시점 금리로 바꿔 넣으세요</small></div></div>
<div id="mw" class="field" hidden><label for="MW">현재 월세(원)</label><input id="MW" inputmode="numeric" value="1,000,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
var mode='j2w';$('dir').onclick=function(e){var b=e.target.closest('button');if(!b)return;mode=b.dataset.v;[].forEach.call($('dir').children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});$('mw').hidden=mode!=='w2j';$('lj').textContent=mode==='j2w'?'현재 전세 보증금(원)':'현재 월세 보증금(원)';$('ld').textContent=mode==='j2w'?'바꾼 뒤 보증금(원)':'(사용 안 함)';$('D').disabled=mode!=='j2w';calc();};
function calc(){var r=BARO.num($('RT').value)/100,br=$('BR').value.trim(),cap=br?BARO.num(br)+2:null,o=$('out'),txt;
var capTxt=cap!==null?'<div>법정 전환율 상한: 기준금리 '+BARO.num(br)+'% + 2%p = <b>'+cap.toFixed(2)+'%</b>'+(r*100>cap?' — <span style="color:#B91C1C">적용 전환율이 상한을 넘어요</span>':'')+'</div>':'';
if(mode==='j2w'){var gap=BARO.num($('J').value)-BARO.num($('D').value),m=gap*r/12;txt='보증금 '+BARO.won(BARO.num($('D').value))+'에 월세 '+BARO.won(m);o.innerHTML='<div>적정 월세</div><div class="big">'+BARO.won(m)+'</div><div>보증금 차액 '+BARO.won(gap)+' × '+(r*100)+'% ÷ 12</div>'+capTxt;}
else{var add=r?BARO.num($('MW').value)*12/r:0,tot=BARO.num($('J').value)+add;txt='전세 환산 '+BARO.won(tot);o.innerHTML='<div>전세로 바꾸면 보증금</div><div class="big">'+BARO.won(tot)+'</div><div>월세 × 12 ÷ '+(r*100)+'% = '+BARO.won(add)+' 추가</div>'+capTxt;}
window._r=txt;}
['J','D','RT','BR','MW'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="주택임대차보호법의 전환율 상한(기준금리 + 2%p)은 계약 중 보증금 일부를 월세로 바꿀 때 적용됩니다. 기준금리와 지역별 실제 전환율은 한국은행·한국부동산원에서 확인하세요.")

APPS["link"] = dict(title="바로링크 — 링크 하나로 다 모으기", desc="인스타·유튜브·블로그·스토어 링크를 한 페이지에 모아 프로필 링크 하나로 공유하세요. 가입 없이 무료, 워터마크 없음, 서버에 아무것도 저장하지 않습니다.", body=r"""
<div class="row2"><div class="field"><label for="nm">이름·상호</label><input id="nm" value="조찬우의 직설"></div>
<div class="field"><label for="em">대표 이모지</label><input id="em" value="📰" maxlength="4"></div></div>
<div class="field"><label for="bio">한 줄 소개</label><input id="bio" value="40년 경제 기자의 매일 경제 칼럼"></div>
<div class="field"><label>테마 색</label><div class="chips" id="th"></div></div>
<div class="field"><label>링크 (최대 12개)</label><div id="lk"></div>
<div class="tools-row"><button type="button" class="btn ghost" id="add">+ 링크 추가</button></div></div>
<div class="result"><div><b>내 바로링크 주소</b></div><input id="url" readonly style="margin-top:8px;font-size:14px">
<div class="tools-row"><button type="button" class="btn" id="cp">주소 복사</button><a class="btn ghost" id="open" target="_blank" rel="noopener">새 창에서 보기</a></div>
<p style="margin:10px 0 0;font-size:14px">이 주소를 인스타그램·유튜브·틱톡 프로필의 웹사이트 칸에 붙여 넣으세요. 내용을 고치면 주소가 새로 만들어집니다.</p></div>""", js=r"""
var TH=['#0F2347','#111827','#7C3AED','#DB2777','#059669','#EA580C','#2563EB','#B91C1C'],col=TH[0];
$('th').innerHTML=TH.map(function(c,i){return '<button type="button" class="chip" aria-pressed="'+(i===0)+'" data-c="'+c+'" style="background:'+c+';color:#fff;min-width:44px" aria-label="색 '+(i+1)+'">●</button>'}).join('');
$('th').onclick=function(e){var b=e.target.closest('button');if(!b)return;col=b.dataset.c;[].forEach.call($('th').children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});gen();};
var box=$('lk');function row(t,u){if(box.children.length>=12)return;var d=document.createElement('div');d.className='row2';d.style.marginBottom='8px';d.innerHTML='<input aria-label="버튼 이름" placeholder="버튼 이름" value="'+BARO.esc(t)+'"><input aria-label="주소" placeholder="https://" inputmode="url" value="'+BARO.esc(u)+'">';box.appendChild(d);d.querySelectorAll('input').forEach(function(x){x.addEventListener('input',gen)});}
row('오늘의 칼럼 읽기','https://intelcore.kr/column/');row('유튜브 「조찬우의 직설」','https://www.youtube.com/');row('GIP 패밀리 서비스','https://globalinvestpartner.com');
$('add').onclick=function(){row('','https://');gen();};
function enc(o){var s=JSON.stringify(o),b=new TextEncoder().encode(s),bin='';b.forEach(function(x){bin+=String.fromCharCode(x)});return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function gen(){var L=[];box.querySelectorAll('.row2').forEach(function(r){var v=r.querySelectorAll('input'),t=v[0].value.trim(),u=v[1].value.trim();if(t&&/^(https?:\/\/|mailto:|tel:)/i.test(u)&&u.length>8)L.push([t.slice(0,40),u.slice(0,300)]);});
var o={n:$('nm').value.trim().slice(0,40),e:$('em').value.trim().slice(0,4),b:$('bio').value.trim().slice(0,80),c:col,l:L};var url=location.origin+'/l/#'+enc(o);$('url').value=url;$('open').href=url;window._r=url;}
['nm','em','bio'].forEach(function(i){$(i).addEventListener('input',gen)});gen();
$('cp').onclick=function(){BARO.copy($('url').value);};""", note="링크 정보는 주소 안에만 담기고 바로앱 서버에는 저장되지 않습니다. 그래서 가입이 필요 없고, 주소를 가진 사람만 볼 수 있습니다. 성인·도박·불법 사이트 링크는 넣지 마세요.")

APPS["moneytype"] = dict(title="돈 성향 테스트", desc="질문 9개에 답하면 나의 돈 쓰는 습관을 동물 캐릭터 8가지 중 하나로 알려 줍니다. 강점·주의점·바로 쓸 무료 도구까지 1분이면 끝.", body="""
<div id="qz"></div><div class="result" id="out" aria-live="polite"></div>""", js="""
var Q=[['월급(용돈)이 들어오면 제일 먼저 하는 일은?','저축 통장으로 먼저 옮긴다','사고 싶던 걸 장바구니에서 꺼낸다',0],
['친구가 \"이번 달 여행 가자\" 하면?','남은 예산부터 확인한다','일단 간다, 돈은 어떻게든 된다',0],
['통장에 100만 원이 생겼다면?','비상금으로 묶어 둔다','나를 위한 선물에 쓴다',0],
['잘 모르는 회사 주식이 한 달 새 2배 올랐다는 소식에','왜 올랐는지 모르면 안 산다','늦기 전에 조금이라도 사 본다',1],
['돈을 불리는 방법을 고른다면?','원금이 지켜지는 예금·적금','오르내려도 더 크게 크는 주식·펀드',1],
['손해를 볼 수 있는 기회 앞에서 나는','잃지 않는 게 먼저다','해 봐야 안다, 경험도 수익이다',1],
['한 달 지출을 나는','어디에 얼마 썼는지 대략 안다','카드 명세서를 봐야 안다',2],
['큰 물건을 살 때 나는','최소 며칠 비교하고 산다','마음에 들면 바로 산다',2],
['1년 뒤 모을 돈 목표가','숫자로 정해져 있다','딱히 없다',2]];
var T={'SSP':['🐿️','저축왕 다람쥐','차곡차곡 모으고 계획대로 쓰는 안전 제일형','비상금과 목표가 분명해 흔들림이 적어요.','너무 아끼다 물가 상승에 돈 가치가 줄 수 있어요. 일부는 길게 불리는 연습을 해 보세요.',['compound','savings','dividend']],
'SSF':['🐢','느긋한 거북이','안전하게 모으지만 계획은 느슨한 편','큰 손실 없이 꾸준히 모아요.','목표가 없으면 모은 돈이 흐지부지 쓰이기 쉬워요. 금액·날짜가 있는 목표 하나를 정해 보세요.',['savings','compound','allowance']],
'SRP':['🦉','전략가 부엉이','모으면서 공부해서 도전하는 투자 설계형','계획과 도전을 함께 갖춘 균형형이에요.','자신감이 커질수록 한 종목에 몰리기 쉬워요. 나눠 담기 원칙을 지키세요.',['avgprice','dividend','compound']],
'SRF':['🦊','기회 사냥 여우','아끼지만 기회가 보이면 과감한 직감형','기회를 빨리 알아보는 감각이 있어요.','근거 없는 소문 투자는 손실로 이어지기 쉬워요. 사기 전에 이유를 한 줄로 적어 보세요.',['avgprice','loan','compound']],
'CSP':['🐧','계획 소비 펭귄','쓸 땐 쓰지만 예산 안에서 쓰는 알뜰 소비형','즐기면서도 선을 지켜요.','저축이 남는 돈으로 밀리기 쉬워요. 월급날 자동이체로 먼저 떼어 두세요.',['savings','allowance','vat']],
'CSF':['🐶','행복 소비 강아지','오늘의 행복이 먼저인 즉흥 소비형','사람과 경험에 돈을 잘 써요.','카드값이 다음 달의 나를 괴롭힐 수 있어요. 일주일 쓸 돈만 따로 떼어 쓰는 연습부터.',['allowance','loan','savings']],
'CRP':['🦁','통 큰 사자','크게 벌고 크게 쓰는 계획형 승부사','목표가 크고 실행력이 강해요.','빚을 지렛대로 쓰기 시작하면 위험이 커져요. 이자 부담을 먼저 계산하세요.',['loan','dividend','margin']],
'CRF':['🐯','질주 호랑이','쓰는 것도 도전도 빠른 모험가형','결단이 빠르고 겁이 없어요.','속도가 빠를수록 손실도 빨라요. 투자금 상한선과 비상금부터 정해 두세요.',['loan','avgprice','compound']]};
var N={compound:'복리 계산기',savings:'적금 vs 예금 비교',dividend:'배당 수익 계산기',allowance:'용돈 목표 저금통',avgprice:'물타기 평단 계산기',loan:'대출 이자 계산기',vat:'부가세 계산기',margin:'1인 사업 마진 계산기'};
var A=[null,null,null,null,null,null,null,null,null];
$('qz').innerHTML='<p style="margin:0 0 12px;font-weight:800">질문 9개 · 1분 · 정답은 없어요</p>'+Q.map(function(q,i){return '<div class="field"><label>'+(i+1)+'. '+q[0]+'</label><div class="chips" data-i="'+i+'"><button type="button" class="chip" data-j="0" aria-pressed="false">'+q[1]+'</button><button type="button" class="chip" data-j="1" aria-pressed="false">'+q[2]+'</button></div></div>'}).join('');
$('qz').onclick=function(e){var b=e.target.closest('button');if(!b)return;var g=b.parentNode,i=+g.dataset.i;A[i]=+b.dataset.j;[].forEach.call(g.children,function(c){c.setAttribute('aria-pressed',c===b?'true':'false')});show();};
function show(){var left=A.filter(function(x){return x===null}).length;if(left){$('out').textContent='남은 질문 '+left+'개';return;}
var s=[0,0,0];A.forEach(function(v,i){s[Q[i][3]]+=v});var k=(s[0]>=2?'C':'S')+(s[1]>=2?'R':'S')+(s[2]>=2?'F':'P'),t=T[k];
$('out').innerHTML='<div style="font-size:64px;line-height:1">'+t[0]+'</div><div class="big">'+t[1]+'</div><p style="margin:4px 0 12px;font-weight:700">'+t[2]+'</p><p><b>강점</b> '+t[3]+'</p><p><b>주의</b> '+t[4]+'</p><p><b>지금 써 보면 좋은 무료 도구</b><br>'+t[5].map(function(id){return '<a href="/apps/'+id+'/">'+N[id]+' →</a>'}).join('<br>')+'</p><p style="font-size:13px;color:#64748b">8가지 유형 중 하나예요. 친구 유형과 비교해 보세요!</p>';
window._r='나의 돈 성향은 '+t[0]+' '+t[1]+' — '+t[2];BARO.track('result','moneytype:'+k);}
show();""", note="재미와 돈 습관 점검을 위한 성향 테스트이며 심리 진단이나 투자 자문이 아닙니다.")

APPS["charcount"] = dict(title="글자 수 세기", desc="자기소개서·블로그·쇼츠 제목 글자 수를 공백 포함·제외, 바이트까지 바로 셉니다. 붙여 넣기만 하면 끝.", body="""
<div class="field"><label for="tx">글을 붙여 넣으세요</label><textarea id="tx" rows="8" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid #cfd6e4">바로앱은 설치 없이 바로 쓰는 무료 앱 백화점입니다.</textarea></div>
<div class="chips" id="lim"><button type="button" class="chip" data-n="0" aria-pressed="true">제한 없음</button><button type="button" class="chip" data-n="100">100자</button><button type="button" class="chip" data-n="500">500자</button><button type="button" class="chip" data-n="1000">1,000자</button><button type="button" class="chip" data-n="1500">1,500자</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
var L=0;function c(){var t=$('tx').value,a=[...t].length,b=[...t.replace(/\\s/g,'')].length,k=0,u=new TextEncoder().encode(t).length;[...t].forEach(function(ch){k+=ch.charCodeAt(0)>127?2:1});
var w=t.trim()?t.trim().split(/\\s+/).length:0,ln=t?t.split('\\n').length:0;
$('out').innerHTML='<div class="big">'+a.toLocaleString()+'자</div><div>공백 제외 <b>'+b.toLocaleString()+'자</b> · 단어 '+w+'개 · 줄 '+ln+'개</div><div>바이트: 한글 2바이트 기준 <b>'+k.toLocaleString()+'</b> · UTF-8 기준 '+u.toLocaleString()+'</div>'+(L?'<div style="margin-top:6px;font-weight:800;color:'+(a>L?'#DC2626':'#16A34A')+'">'+(a>L?(a-L)+'자 넘었어요':'제한까지 '+(L-a)+'자 남았어요')+'</div>':'');
window._r='글자 수 '+a+'자(공백 제외 '+b+'자)';}
$('tx').addEventListener('input',c);$('lim').onclick=function(e){var x=e.target.closest('.chip');if(!x)return;L=+x.dataset.n;[].forEach.call(this.children,function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});c();};c();""", note="입력한 글은 이 기기 안에서만 세고 저장하지 않습니다. 기관마다 바이트 기준이 다를 수 있습니다.")

APPS["age"] = dict(title="만 나이 계산기", desc="생년월일을 넣으면 오늘 기준 만 나이, 연 나이, 다음 생일까지 남은 날을 바로 알려 줍니다.", body="""
<div class="row2"><div class="field"><label for="bd">생년월일</label><input id="bd" type="date" value="1990-05-15"></div>
<div class="field"><label for="on">기준일</label><input id="on" type="date"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
var t=new Date();$('on').value=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
function c(){var b=$('bd').value,o=$('on').value;if(!b||!o){$('out').textContent='날짜를 넣어 주세요';return;}var B=new Date(b+'T00:00:00'),O=new Date(o+'T00:00:00');if(B>O){$('out').textContent='생년월일이 기준일보다 늦어요';return;}
var m=O.getFullYear()-B.getFullYear();if(O.getMonth()<B.getMonth()||(O.getMonth()===B.getMonth()&&O.getDate()<B.getDate()))m--;
var y=O.getFullYear()-B.getFullYear(),n=new Date(O.getFullYear(),B.getMonth(),B.getDate());if(n<O)n=new Date(O.getFullYear()+1,B.getMonth(),B.getDate());var dd=Math.round((n-O)/864e5),lived=Math.round((O-B)/864e5);
$('out').innerHTML='<div class="big">만 '+m+'세</div><div>연 나이 '+y+'세 · 세는 나이 '+(y+1)+'세</div><div>'+(dd===0?'🎂 오늘이 생일이에요!':'다음 생일까지 <b>'+dd+'일</b>')+' · 태어난 지 '+lived.toLocaleString()+'일째</div>';window._r='만 '+m+'세 (다음 생일까지 '+dd+'일)';}
$('bd').addEventListener('input',c);$('on').addEventListener('input',c);c();""", note="2023년 6월부터 법령·계약·공문서의 나이는 원칙적으로 만 나이로 셉니다. 일부 법(병역·청소년 보호 등)은 연 나이를 씁니다.")

APPS["pyeong"] = dict(title="평수 ↔ 제곱미터 변환", desc="평을 넣으면 제곱미터(㎡)로, 제곱미터를 넣으면 평으로 바로 바꿔 줍니다. 아파트 공급·전용면적 비교도 함께.", body="""
<div class="row2"><div class="field"><label for="py">평</label><input id="py" inputmode="decimal" value="32"></div>
<div class="field"><label for="m2">제곱미터(㎡)</label><input id="m2" inputmode="decimal"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
var K=400/121;function f(n){return (Math.round(n*100)/100).toLocaleString('ko-KR',{maximumFractionDigits:2})}
function show(p,m){var t=[59,74,84,101,114,134].map(function(x){return '<tr><td>전용 '+x+'㎡</td><td>'+f(x/K)+'평</td></tr>'}).join('');
$('out').innerHTML='<div class="big">'+f(p)+'평 = '+f(m)+'㎡</div><div style="font-size:14px;color:#64748b">1평 = 400/121㎡ ≈ 3.3058㎡</div><table style="width:100%;margin-top:8px;border-collapse:collapse"><tr><th style="text-align:left">자주 찾는 면적</th><th style="text-align:left">평</th></tr>'+t+'</table>';window._r=f(p)+'평 = '+f(m)+'㎡';}
$('py').addEventListener('input',function(){var p=BARO.num(this.value);$('m2').value=p?f(p*K):'';show(p,p*K)});
$('m2').addEventListener('input',function(){var m=BARO.num(this.value);$('py').value=m?f(m/K):'';show(m/K,m)});
var p0=BARO.num($('py').value);$('m2').value=f(p0*K);show(p0,p0*K);""", note="계산 결과는 소수 둘째 자리에서 반올림합니다. 실제 공급·전용 면적은 등기부·분양 공고를 확인하세요.")

APPS["dday"] = dict(title="D-day 계산기", desc="시험·전역·결혼식·출산 예정일까지 며칠 남았는지, 오늘부터 100일·1000일은 언제인지 바로 계산합니다.", body="""
<div class="row2"><div class="field"><label for="fr">시작일</label><input id="fr" type="date"></div>
<div class="field"><label for="to">목표일</label><input id="to" type="date" value="2027-03-12"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
function s(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}var W='일월화수목금토';
$('fr').value=s(new Date());function c(){var F=new Date($('fr').value+'T00:00:00'),T=new Date($('to').value+'T00:00:00');if(isNaN(F)||isNaN(T)){$('out').textContent='날짜를 넣어 주세요';return;}
var d=Math.round((T-F)/864e5),lab=d>0?'D-'+d:d===0?'D-DAY':'D+'+(-d);
var ms=[100,200,300,365,500,1000].map(function(n){var x=new Date(F);x.setDate(x.getDate()+n-1);return '<tr><td>'+n+'일째</td><td>'+s(x)+' ('+W[x.getDay()]+')</td></tr>'}).join('');
$('out').innerHTML='<div class="big">'+lab+'</div><div>목표일 '+$('to').value+' ('+W[T.getDay()]+') · 약 '+(Math.abs(d)/7).toFixed(1)+'주</div><table style="width:100%;margin-top:8px"><tr><th style="text-align:left">시작일을 1일째로 셀 때</th><th style="text-align:left">날짜</th></tr>'+ms+'</table>';window._r=$('to').value+'까지 '+lab;}
$('fr').addEventListener('input',c);$('to').addEventListener('input',c);c();""", note="기념일(100일 등)은 시작일을 1일째로 세는 방식입니다. 시작일을 0일로 세는 곳도 있으니 확인하세요.")

APPS["percent"] = dict(title="퍼센트 계산기", desc="A의 B%는 얼마? A는 B의 몇 %? A에서 B로 몇 % 올랐나? 할인·수익률·증감률을 한 화면에서 바로 계산합니다.", body="""
<div class="row2"><div class="field"><label for="a">A</label><input id="a" inputmode="decimal" value="50,000"></div>
<div class="field"><label for="b">B</label><input id="b" inputmode="decimal" value="20"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
function f(n){return isFinite(n)?(Math.round(n*100)/100).toLocaleString('ko-KR',{maximumFractionDigits:2}):'-'}
function c(){var a=BARO.num($('a').value),b=BARO.num($('b').value);
$('out').innerHTML='<table style="width:100%;border-collapse:collapse"><tr><td>A의 B%는</td><td style="text-align:right"><b>'+f(a*b/100)+'</b></td></tr><tr><td>A에서 B% 할인하면</td><td style="text-align:right"><b>'+f(a*(1-b/100))+'</b></td></tr><tr><td>A에 B% 더하면</td><td style="text-align:right"><b>'+f(a*(1+b/100))+'</b></td></tr><tr><td>A는 B의 몇 %</td><td style="text-align:right"><b>'+f(a/b*100)+'%</b></td></tr><tr><td>A → B 증감률</td><td style="text-align:right"><b>'+(b>=a?'+':'')+f((b-a)/a*100)+'%</b></td></tr></table>';
window._r=f(a)+'의 '+f(b)+'% = '+f(a*b/100);}
$('a').addEventListener('input',c);$('b').addEventListener('input',c);c();""", note="소수 둘째 자리에서 반올림합니다.")

APPS["aimusic"] = dict(title="AI 음악 수익화 점검표", desc="AI로 만든 음악을 유튜브 플레이리스트나 스포티파이 같은 음원 사이트에 올리기 전, 수익 정지·삭제·저작권 문제가 생길 곳을 질문 15개로 점검합니다.", body="""
<div id="qz"></div><div class="result" id="out" aria-live="polite"></div>""", js="""
var Q=[['유튜브 업로드 때 \\'변경되거나 합성된 콘텐츠\\' 항목을 표시하고 설명란에도 AI 사용을 적었나요?',3,'AI 사용 표시는 기본 의무예요. 다만 표시만으로 수익 창출이 보장되지는 않아요.'],
['영상마다 제목·썸네일·곡 구성이 다르고, 틀만 바꿔 찍어 낸 영상이 아닌가요?',3,'유튜브는 틀(템플릿)로 찍어 낸 듯한 반복·대량 생산 영상을 수익 창출에서 뺍니다. 채널 전체가 정지될 수 있어요.'],
['채널에 분명한 기획(분위기·세계관·듣는 상황)이 있나요?',2,'잘되는 플레이리스트 채널은 곡보다 \\'언제 듣는 음악인지\\'를 팝니다.'],
['가사를 사람이 직접 썼나요?',2,'프롬프트만으로 만든 곡은 저작권 등록이 어렵고, 사람이 쓴 가사처럼 실제 창작 기여가 있어야 보호받을 여지가 생깁니다.'],
['작곡·편곡에 사람이 직접 고친 부분(멜로디 수정·편곡·믹싱)이 있나요?',2,'사람의 실질적 기여를 보여 줄 수 있어야 해요.'],
['프로젝트 파일·가사 초안·수정 기록을 저장해 두나요?',1,'저작권 단체는 창작 과정 증빙을 요구할 수 있어요.'],
['사용한 AI 음악 도구의 요금제가 상업적 이용(수익 창출)을 허용하나요?',3,'도구마다 무료·유료 요금제의 상업 이용 조건이 달라요. 약관을 꼭 확인하세요.'],
['유명 가수 이름·목소리·곡 제목을 흉내 내는 프롬프트를 쓰지 않았나요?',3,'특정 가수 흉내는 퍼블리시티권·저작권 분쟁의 지름길이에요.'],
['표지 이미지도 직접 만들었거나 사용 권한이 있나요?',1,'영상 이미지도 권리 확인이 필요해요.'],
['AI가 전부 만든 곡을 \\'사람이 만든 곡\\'이라고 신고·홍보하지 않았나요?',3,'AI 사용을 숨기고 저작권료를 받으면 반환·계약 해지 같은 불이익을 받을 수 있어요.'],
['[음원 유통] 유통사에 AI를 쓴 부분(보컬·악기·후반 작업)을 신고했나요?',3,'스포티파이 등은 음원 크레딧에 AI 사용 범위를 밝히는 국제 표준(DDEX)을 쓰고 있어요. 숨기면 삭제·정산 보류 위험이 커요.'],
['[음원 유통] 한꺼번에 대량으로 올리거나, 같은 곡을 제목만 바꿔 여러 번 올리지 않았나요?',3,'대량 업로드·중복 곡은 스팸 필터의 대표 신호예요. 추천·플레이리스트에서 빠지고 삭제될 수 있어요.'],
['[음원 유통] 재생 수를 늘리려고 일부러 아주 짧은 곡을 많이 만들지 않았나요?',2,'인위적으로 짧은 곡도 스팸 신호로 분류돼요. 곡 길이는 듣는 사람 기준으로 정하세요.'],
['[음원 유통] 쓰는 유통사가 AI 음원을 받는지, 국내 플랫폼(멜론·지니 등) 기준은 어떤지 확인했나요?',2,'유통사마다 AI 음원 정책이 달라요. 국내 플랫폼은 프롬프트만으로 만든 곡을 반려하는 경우가 많아요.'],
['[음원 유통] 재생 수를 사거나 봇·반복 재생으로 부풀리지 않았나요?',3,'인위적 재생은 정산 몰수와 계정 해지 사유예요.']];
var A=Q.map(function(){return null});
$('qz').innerHTML='<p style="margin:0 0 12px;font-weight:800">질문 15개 · 예/아니요로 답하세요 (1~10 공통·유튜브, 11~15 음원 유통)</p>'+Q.map(function(q,i){return '<div class="field"><label>'+(i+1)+'. '+q[0]+'</label><div class="chips" data-i="'+i+'"><button type="button" class="chip" data-v="1" aria-pressed="false">예</button><button type="button" class="chip" data-v="0" aria-pressed="false">아니요</button></div></div>'}).join('');
$('qz').onclick=function(e){var b=e.target.closest('button');if(!b)return;var g=b.parentNode,i=+g.dataset.i;A[i]=+b.dataset.v;[].forEach.call(g.children,function(c){c.setAttribute('aria-pressed',c===b?'true':'false')});show();};
function show(){var left=A.filter(function(x){return x===null}).length;if(left){$('out').textContent='남은 질문 '+left+'개';return;}
var tot=0,got=0,miss=[];Q.forEach(function(q,i){tot+=q[1];if(A[i])got+=q[1];else miss.push(q)});var s=Math.round(got/tot*100);
var g=s>=90?'🟢 안전한 편':s>=70?'🟡 보완 필요':'🔴 수익 정지 위험';
miss.sort(function(a,b){return b[1]-a[1]});
$('out').innerHTML='<div class="big">'+s+'점</div><div style="font-weight:800">'+g+'</div>'+(miss.length?'<p style="margin-top:10px"><b>먼저 고칠 것</b></p><ol style="padding-left:20px">'+miss.map(function(q){return '<li>'+q[2]+'</li>'}).join('')+'</ol>':'<p>모든 항목을 지키고 있어요. 그래도 정책은 자주 바뀌니 분기마다 다시 점검하세요.</p>');
window._r='AI 음악 수익화 점검 '+s+'점 — '+g;}
show();""", note="일반 정보 제공용 점검표이며 법률 자문이 아닙니다. 유튜브 정책과 저작권 단체 기준은 바뀔 수 있으니 공식 안내를 확인하세요.")

# ===== batch 4 (2026-12-07) =====
APPS["netpay"] = dict(title="연봉 실수령액 계산기", desc="연봉과 비과세 금액, 부양가족 수를 넣으면 4대보험과 소득세를 뺀 한 달 실수령액을 2027년 국민연금 요율로 추정합니다.", body=r"""
<div class="row2"><div class="field"><label for="ys">연봉(원)</label><input id="ys" inputmode="numeric" value="40,000,000"></div>
<div class="field"><label for="ntx">비과세(월, 원)</label><input id="ntx" inputmode="numeric" value="200,000"><small>식대 등. 보통 월 20만 원</small></div></div>
<div class="field"><label for="fam">부양가족 수(본인 포함)</label><input id="fam" inputmode="numeric" value="1"></div>
<div class="chips" id="pick"><button type="button" class="chip" data-v="30000000">3천만</button><button type="button" class="chip" data-v="40000000">4천만</button><button type="button" class="chip" data-v="50000000">5천만</button><button type="button" class="chip" data-v="70000000">7천만</button><button type="button" class="chip" data-v="100000000">1억</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function f10(x){return Math.floor(x/10)*10}
function ded(G){if(G<=5e6)return G*0.7;if(G<=15e6)return 3.5e6+(G-5e6)*0.4;if(G<=45e6)return 7.5e6+(G-15e6)*0.15;if(G<=1e8)return 12e6+(G-45e6)*0.05;return Math.min(2e7,14.75e6+(G-1e8)*0.02);}
function tax(t){var B=[[14e6,.06,0],[5e7,.15,1.26e6],[8.8e7,.24,5.76e6],[1.5e8,.35,15.44e6],[3e8,.38,19.94e6],[5e8,.40,25.94e6],[1e9,.42,35.94e6],[Infinity,.45,65.94e6]];for(var i=0;i<B.length;i++)if(t<=B[i][0])return Math.max(0,t*B[i][1]-B[i][2]);}
function sp(G,F){var a=F>=2?3.6e6:3.1e6,h=F>=2?[0.02,0.01]:[0.015,0.005];if(G<=3e7)return a+G*0.04;if(G<=4.5e7)return a+G*0.04-(G-3e7)*0.05;if(G<=7e7)return a+G*h[0];return a+G*h[1];}
function credit(c,G){var v=c<=1.3e6?c*0.55:715000+(c-1.3e6)*0.3,lim=G<=33e6?740000:G<=7e7?Math.max(660000,740000-(G-33e6)*0.008):G<=1.2e8?Math.max(500000,660000-(G-7e7)*0.5):Math.max(200000,500000-(G-1.2e8)*0.5);return Math.min(v,lim);}
function calc(){var Y=BARO.num($('ys').value),NT=BARO.num($('ntx').value),F=Math.max(1,Math.round(BARO.num($('fam').value))),M=Y/12,base=Math.max(0,M-NT);
var np=f10(Math.min(Math.max(base,410000),6590000)*0.05),hi=f10(base*0.03595),lt=f10(base*0.004724),ei=f10(base*0.009);if(base<=0){np=0;}
var G=base*12,tb=Math.max(0,G-ded(G)-F*1.5e6-np*12-sp(G,F)),c=tax(tb),fin=Math.max(0,c-credit(c,G)),it=f10(fin/12),lc=f10(it*0.1),tot=np+hi+lt+ei+it+lc,net=M-tot;
$('out').innerHTML='<div>한 달 실수령액(추정)</div><div class="big">'+BARO.won(net)+'</div><div>세전 월급 '+BARO.won(M)+' · 공제 합계 '+BARO.won(tot)+' · 연 실수령 약 '+BARO.won(net*12)+'</div><table><tr><th>공제 항목</th><th>월 금액</th></tr><tr><td>국민연금 5%</td><td>'+BARO.won(np)+'</td></tr><tr><td>건강보험 3.595%</td><td>'+BARO.won(hi)+'</td></tr><tr><td>장기요양 0.4724%</td><td>'+BARO.won(lt)+'</td></tr><tr><td>고용보험 0.9%</td><td>'+BARO.won(ei)+'</td></tr><tr><td>소득세(추정)</td><td>'+BARO.won(it)+'</td></tr><tr><td>지방소득세 10%</td><td>'+BARO.won(lc)+'</td></tr></table>';
window._r='연봉 '+BARO.won(Y)+' → 월 실수령 약 '+BARO.won(net);}
$('pick').onclick=function(e){var b=e.target.closest('button');if(!b)return;$('ys').value=Number(b.dataset.v).toLocaleString('ko-KR');calc();};
['ys','ntx','fam'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육·정보 제공용 추정 계산기이며 세무 자문이 아닙니다. 2027년 국민연금과 건강보험 요율(5%, 3.595%), 2026년 장기요양과 고용보험 요율(0.4724%, 0.9%)과 소득세는 간이세액표 산식(근로소득공제·인적공제·연금보험료·표준 특별공제·근로소득세액공제)을 따라 추정했으며, 자녀 공제·부양가족 3명 이상·연말정산 결과에 따라 실제와 다를 수 있습니다. 국민연금 기준소득월액은 2026년 7월~2027년 6월 하한 41만 원·상한 659만 원을 적용했으며 매년 7월 바뀝니다.")

APPS["splitbank"] = dict(title="월급 통장 쪼개기", desc="월 실수령액을 넣으면 고정비·생활비·저축투자·비상금 통장에 얼마씩 나눌지, 비상금은 몇 달 만에 채우는지 바로 보여 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="inc">월 실수령액(원)</label><input id="inc" inputmode="numeric" value="3,000,000"></div>
<div class="field"><label for="emo">비상금 목표(고정비의 몇 개월)</label><input id="emo" inputmode="numeric" value="3"><small>보통 3~6개월</small></div></div>
<div class="field"><label>나누는 비율 (고정비 / 생활비 / 저축·투자)</label><div class="chips" id="rt"><button type="button" class="chip" data-r="50,30,20" aria-pressed="true">50·30·20 기본</button><button type="button" class="chip" data-r="40,30,30">40·30·30 저축 강화</button><button type="button" class="chip" data-r="40,20,40">40·20·40 사회초년생 종잣돈</button><button type="button" class="chip" data-r="60,25,15">60·25·15 가족 부양</button></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var R=[50,30,20];
function calc(){var I=BARO.num($('inc').value),E=Math.max(1,Math.round(BARO.num($('emo').value))),a=I*R[0]/100,b=I*R[1]/100,c=I*R[2]/100,tg=a*E,em=c>0?Math.ceil(tg/(c*0.5)):0;
$('out').innerHTML='<div>저축·투자 통장에 매달</div><div class="big">'+BARO.won(c)+'</div><table><tr><th>통장</th><th>비율</th><th>매달</th></tr><tr><td>① 고정비 통장 (월세·대출·보험·통신)</td><td>'+R[0]+'%</td><td>'+BARO.won(a)+'</td></tr><tr><td>② 생활비 통장 (체크카드 연결)</td><td>'+R[1]+'%</td><td>'+BARO.won(b)+'</td></tr><tr><td>③ 저축·투자 통장</td><td>'+R[2]+'%</td><td>'+BARO.won(c)+'</td></tr></table>'+
'<p style="margin-top:10px"><b>④ 비상금 통장 목표</b> '+BARO.won(tg)+' (고정비 '+E+'개월치)<br>저축액의 절반을 비상금에 먼저 넣으면 약 <b>'+em+'개월</b> 만에 채워요.</p><p>1년 저축 원금 '+BARO.won(c*12)+' · 10년 '+BARO.won(c*120)+' (이자 제외)</p>';
window._r='월 '+BARO.won(I)+' 쪼개기: 저축 '+BARO.won(c)+', 비상금 '+em+'개월이면 완성';}
$('rt').onclick=function(e){var x=e.target.closest('.chip');if(!x)return;R=x.dataset.r.split(',').map(Number);[].forEach.call(this.children,function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});calc();};
['inc','emo'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="돈 관리 습관을 위한 교육용 도구이며 투자 권유가 아닙니다. 비율은 흔히 쓰는 예시이니 형편에 맞게 조정하세요.")

APPS["weeklypay"] = dict(title="주휴수당·월급 계산기", desc="시급과 하루 근무 시간, 주 근무일을 넣으면 주휴수당과 주급, 한 달 월급을 계산하고 2027년 최저임금 이상인지 확인합니다.", body=r"""
<div class="row2"><div class="field"><label for="wg">시급(원)</label><input id="wg" inputmode="numeric" value="10,700"><small>2027년 최저임금 10,700원(2026년은 10,320원)</small></div>
<div class="field"><label for="hd">하루 근무 시간</label><input id="hd" inputmode="decimal" value="8"></div></div>
<div class="field"><label for="dw">일주일 근무일 수</label><input id="dw" inputmode="numeric" value="5"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var W=BARO.num($('wg').value),H=BARO.num($('hd').value),D=Math.min(7,Math.max(0,BARO.num($('dw').value))),wk=H*D,jh=wk>=15?Math.min(wk,40)/40*8:0,jp=jh*W,wp=wk*W+jp,mh=Math.round((wk+jh)*365/7/12),mp=mh*W;
var warn=W<10700?'<div style="color:#DC2626;font-weight:800;margin-top:6px">⚠️ 2027년 최저임금(10,700원)보다 낮아요. 2026년에 일한 몫은 10,320원이 기준이에요</div>':'<div style="color:#16A34A;font-weight:800;margin-top:6px">✅ 2027년 최저임금 이상이에요</div>';
$('out').innerHTML='<div>한 달 월급(주휴 포함)</div><div class="big">'+BARO.won(mp)+'</div><div>월 환산 '+mh+'시간 기준</div>'+warn+'<table><tr><th>항목</th><th>금액</th></tr><tr><td>주 근무 '+wk+'시간</td><td>'+BARO.won(wk*W)+'</td></tr><tr><td>주휴수당 ('+(Math.round(jh*10)/10)+'시간)</td><td>'+BARO.won(jp)+'</td></tr><tr><td>주급 합계</td><td>'+BARO.won(wp)+'</td></tr></table>'+(wk<15?'<p>주 15시간 미만이라 주휴수당이 생기지 않아요.</p>':'');
window._r='시급 '+BARO.won(W)+' 주 '+wk+'시간 → 월 '+BARO.won(mp)+' (주휴수당 주 '+BARO.won(jp)+')';}
['wg','hd','dw'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="주 15시간 이상 일하고 정해진 날을 모두 나오면 주휴수당이 생깁니다(근로기준법 제55조). 연장·야간·휴일 가산수당과 세금·4대보험은 빠진 금액입니다. 정확한 판단은 고용노동부 상담센터(국번 없이 1350)에서 확인하세요.")

APPS["annualleave"] = dict(title="연차 계산기", desc="입사일을 넣으면 지금 받을 수 있는 연차휴가 일수, 1년 미만 월차, 다음에 연차가 늘어나는 날을 입사일 기준으로 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="jd">입사일</label><input id="jd" type="date" value="2023-03-02"></div>
<div class="field"><label for="bd2">기준일</label><input id="bd2" type="date"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function s(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function add(d,y,m){var x=new Date(d);x.setFullYear(x.getFullYear()+y);x.setMonth(x.getMonth()+m);return x;}
function L(y){return Math.min(25,15+Math.floor((y-1)/2));}
$('bd2').value=s(new Date());
function calc(){var J=new Date($('jd').value+'T00:00:00'),B=new Date($('bd2').value+'T00:00:00');if(isNaN(J)||isNaN(B)||B<J){$('out').textContent='입사일과 기준일을 확인해 주세요';return;}
var y=0;while(add(J,y+1,0)<=B)y++;var m=0;while(m<12&&add(J,0,m+1)<=B)m++;var now,txt,tot=0,rows='<tr><td>입사 첫해 (1개월마다 1일)</td><td>최대 11일</td></tr>';
if(y<1){now=Math.min(11,m);txt='입사 '+m+'개월 → 월차 '+now+'일';tot=now;}else{now=L(y);txt='근속 '+y+'년 → 올해 연차 '+now+'일';tot=11;for(var k=1;k<=y;k++)tot+=L(k);}
for(var k=1;k<=y+4;k++)rows+='<tr><td>'+k+'년 되는 날 ('+s(add(J,k,0))+')</td><td>'+L(k)+'일</td></tr>';
var nx=1;while(L(Math.max(y,1)+nx)<=now&&nx<30)nx++;var nd=y<1?add(J,1,0):add(J,y+nx,0),nv=y<1?15:L(y+nx);
$('out').innerHTML='<div>지금 받을 수 있는 휴가</div><div class="big">'+now+'일</div><div>'+txt+' · 입사 뒤 지금까지 생긴 휴가 합계 '+tot+'일</div><div>다음 변화: '+s(nd)+'부터 '+nv+'일</div><table><tr><th>시점</th><th>생기는 연차</th></tr>'+rows+'</table>';
window._r='근속 '+y+'년, 올해 연차 '+now+'일 (다음 '+s(nd)+'부터 '+nv+'일)';}
['jd','bd2'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="근로기준법 제60조의 입사일 기준 계산 예시입니다(1년 80% 이상 출근 가정). 상시 5인 미만 사업장은 연차 규정이 적용되지 않고, 회계연도 기준으로 주는 회사는 일수가 다를 수 있습니다. 정확한 판단은 고용노동부(1350)에서 확인하세요.")

APPS["pomodoro"] = dict(title="뽀모도로 집중 타이머", desc="25분 집중·5분 휴식을 자동으로 번갈아 알려 주는 집중 타이머입니다. 오늘 몇 번 집중했는지 이 기기에 기록합니다.", body=r"""
<div class="chips" id="md"><button type="button" class="chip" data-f="25" data-b="5" aria-pressed="true">25분 집중 · 5분 휴식</button><button type="button" class="chip" data-f="50" data-b="10">50분 · 10분</button><button type="button" class="chip" data-f="15" data-b="3">15분 · 3분 (가볍게)</button></div>
<div class="field" style="margin-top:14px"><label for="tk">지금 할 일(선택)</label><input id="tk" value="보고서 초안 쓰기"></div>
<div style="text-align:center;margin:10px 0"><div id="ph" style="font-weight:800">집중 준비</div><div id="clk" style="font-size:64px;font-weight:900;font-variant-numeric:tabular-nums;color:#0F2347">25:00</div>
<div class="tools-row" style="justify-content:center"><button type="button" class="btn" id="go">시작</button><button type="button" class="btn ghost" id="rs">처음부터</button></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var F=25,Bk=5,mode='f',left=F*60,end=0,tm=null,day=new Date().toISOString().slice(0,10),st=BARO.store.get('pomo',{d:day,n:0});if(st.d!==day)st={d:day,n:0};
function fmt(x){x=Math.max(0,Math.round(x));return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0')}
function draw(){$('clk').textContent=fmt(left);$('ph').textContent=(mode==='f'?'🍅 집중':'☕ 휴식')+(tm?' 중':' 준비');$('go').textContent=tm?'잠깐 멈춤':'시작';
$('out').innerHTML='<div>오늘 집중</div><div class="big">'+st.n+'번 · '+(st.n*F)+'분</div><div>'+(st.n>=8?'오늘 충분히 집중했어요! 👏':'목표 8번까지 '+(8-st.n)+'번 남았어요.')+'</div>';
window._r='오늘 뽀모도로 '+st.n+'번 집중 ('+(st.n*F)+'분)'+($('tk').value.trim()?' — '+$('tk').value.trim():'');}
function beep(){try{var C=new (window.AudioContext||window.webkitAudioContext)(),o=C.createOscillator();o.connect(C.destination);o.frequency.value=880;o.start();o.stop(C.currentTime+0.4);}catch(e){}}
function tick(){left=(end-Date.now())/1000;if(left<=0){beep();if(mode==='f'){st.n++;BARO.store.set('pomo',st);mode='b';left=Bk*60;}else{mode='f';left=F*60;}end=Date.now()+left*1000;}draw();}
$('go').onclick=function(){if(tm){clearInterval(tm);tm=null;}else{end=Date.now()+left*1000;tm=setInterval(tick,250);}draw();};
$('rs').onclick=function(){if(tm)clearInterval(tm);tm=null;mode='f';left=F*60;draw();};
$('md').onclick=function(e){var x=e.target.closest('.chip');if(!x)return;F=+x.dataset.f;Bk=+x.dataset.b;[].forEach.call(this.children,function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});$('rs').onclick();};
$('tk').addEventListener('input',draw);draw();""", note="화면을 켜 둔 상태에서 가장 정확합니다. 휴대폰 화면이 꺼지면 알림음이 늦을 수 있어요. 집중 횟수는 이 기기에만 저장됩니다.")

APPS["hashtag"] = dict(title="해시태그 만들기", desc="핵심 키워드와 지역·분야를 넣으면 인스타그램·블로그·쇼츠에 쓸 해시태그를 핵심용과 확장용으로 나눠 만들어 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="kw">핵심 키워드 (띄어쓰기·쉼표로 구분)</label><input id="kw" value="성수동 카페 디저트"></div>
<div class="field"><label for="rg">지역(선택)</label><input id="rg" value="서울"></div></div>
<div class="field"><label for="ct">분야</label><select id="ct"><option>카페·디저트</option><option>맛집</option><option>여행</option><option>뷰티</option><option>육아</option><option>운동</option><option>쇼핑몰·브랜드</option><option>공부·자기계발</option><option>재테크</option><option>1인 사업</option></select></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var C={'카페·디저트':[['카페','디저트','카페추천','카페투어','디저트맛집','카페스타그램','신상카페','감성카페'],['추천','맛집','투어']],'맛집':[['맛집','맛집추천','맛스타그램','먹스타그램','오늘뭐먹지','점심메뉴','저녁메뉴','현지인맛집'],['맛집','추천','맛집탐방']],'여행':[['여행','국내여행','여행스타그램','여행기록','주말여행','당일치기','가볼만한곳','여행추천'],['여행','가볼만한곳','여행코스']],'뷰티':[['뷰티','데일리메이크업','화장품추천','스킨케어','뷰티스타그램','올리브영추천','피부관리','메이크업'],['추천','후기','템']],'육아':[['육아','육아스타그램','육아일기','아기','육아템','엄마표놀이','육아맘','육아소통'],['육아','추천','놀이']],'운동':[['운동','오운완','헬스','홈트','운동스타그램','다이어트','필라테스','러닝'],['운동','루틴','챌린지']],'쇼핑몰·브랜드':[['신상','데일리룩','쇼핑','브랜드','오늘의발견','선물추천','신상품','추천템'],['추천','신상','후기']],'공부·자기계발':[['공부','자기계발','공스타그램','습관','독서','동기부여','공부기록','미라클모닝'],['공부','꿀팁','루틴']],'재테크':[['재테크','짠테크','돈공부','경제공부','저축','가계부','월급관리','투자공부'],['재테크','꿀팁','정리']],'1인 사업':[['1인사업','사장님','소상공인','창업','부업','N잡','마케팅','브랜딩'],['창업','마케팅','노하우']]};
function T(s){return '#'+s.replace(/[\s#,]+/g,'')}
function calc(){var ws=$('kw').value.split(/[\s,]+/).filter(Boolean).slice(0,5),r=$('rg').value.trim().replace(/\s+/g,''),c=C[$('ct').value],core=[],ext=[],seen={};
function push(arr,x){var t=T(x);if(t.length<2||seen[t])return;seen[t]=1;arr.push(t);}
if(ws.length>1)push(core,ws.join(''));ws.forEach(function(w){push(core,w)});if(r)push(core,r+c[0][0]);if(ws[0])push(core,ws[0]+c[1][0]);
ws.forEach(function(w){c[1].forEach(function(s){push(ext,w+s)})});if(r){push(ext,r);c[1].forEach(function(s){push(ext,r+s)})}c[0].forEach(function(x){push(ext,x)});
core=core.slice(0,5);ext=ext.filter(function(t){return core.indexOf(t)<0}).slice(0,20);
if(!core.length){$('out').textContent='키워드를 넣어 주세요';return;}
$('out').innerHTML='<div><b>핵심 해시태그 '+core.length+'개</b> (게시물마다 꼭)</div><div class="big" style="font-size:22px;word-break:break-all">'+BARO.esc(core.join(' '))+'</div><p style="margin-top:12px"><b>확장 후보 '+ext.length+'개</b> (게시물마다 바꿔 가며 몇 개씩)</p><p style="word-break:break-all">'+BARO.esc(ext.join(' '))+'</p><p style="font-size:14px;color:#64748b">팁: 많이 넣기보다 글·사진과 관련 깊은 몇 개가 효과적이에요. 같은 묶음을 매번 복사해 붙이면 노출이 줄 수 있어요.</p>';
window._r=core.join(' ')+'\n'+ext.join(' ');}
['kw','rg','ct'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="키워드를 조합해 후보를 만드는 도구이며 실제 검색량·노출을 보장하지 않습니다. 플랫폼마다 권장 해시태그 개수가 다르고 바뀔 수 있습니다.")

APPS["blogcheck"] = dict(title="블로그 글 점검기", desc="블로그 제목·핵심 키워드·본문을 넣으면 제목 길이, 키워드 위치와 횟수, 글 분량, 문단·문장 길이, 과장 표현을 100점 만점으로 점검합니다.", body=r"""
<div class="row2"><div class="field"><label for="bt">제목</label><input id="bt" value="성수동 카페 추천, 디저트 맛집 3곳 솔직 후기"></div>
<div class="field"><label for="bk">핵심 키워드</label><input id="bk" value="성수동 카페"></div></div>
<div class="field"><label for="bb">본문</label><textarea id="bb" rows="9">주말에 성수동 카페 세 곳을 다녀왔어요. 웨이팅 시간, 가격, 좌석까지 직접 확인한 내용을 정리합니다.

첫 번째 카페는 성수역 3번 출구에서 걸어서 5분 거리예요. 크루아상이 6,500원이고 오전 11시 전에는 자리가 넉넉했어요.

두 번째 카페는 창가 자리가 예뻐서 사진 찍기 좋아요. 다만 주말 오후에는 30분 넘게 기다렸어요.

세 번째는 조용한 편이라 노트북 작업하기 좋았어요. 성수동 카페 중에 콘센트가 많은 곳을 찾는다면 추천해요.</textarea></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var BAD=['최고','최초','유일','100%','무조건','완치','보장','기적','특효','부작용 없'];
function cnt(t,k){if(!k)return 0;return t.split(k).length-1;}
function calc(){var T=$('bt').value.trim(),K=$('bk').value.trim(),B=$('bb').value,len=B.replace(/\s/g,'').length,kn=cnt(B,K),ps=B.split(/\n\s*\n/).filter(function(x){return x.trim()}),ss=B.split(/[.!?。]\s|\n/).filter(function(x){return x.trim().length>1}),lg=ss.filter(function(x){return x.trim().length>80}).length,bad=BAD.filter(function(w){return (T+B).indexOf(w)>=0}),S=0,fx=[];
function chk(ok,pt,msg,part){if(ok)S+=pt;else{if(part)S+=part;fx.push(msg);}}
chk(T.length>=15&&T.length<=35,15,'제목은 15~35자가 좋아요 (지금 '+T.length+'자)',T.length>0&&T.length<=45?7:0);
chk(K&&T.indexOf(K)>=0,15,'제목에 핵심 키워드 "'+K+'"를 그대로 넣으세요',0);
chk(len>=1500,15,'본문이 공백 빼고 '+len+'자예요. 1,500자 이상이면 정보가 충분해 보여요',len>=800?8:len>=400?4:0);
chk(kn>=3&&kn<=10,15,kn<3?'본문에 키워드가 '+kn+'번뿐이에요. 3~10번 자연스럽게 넣으세요':'키워드가 '+kn+'번이라 너무 많아요. 반복은 줄이고 비슷한 말로 바꾸세요',kn>=1?7:0);
chk(K&&B.slice(0,200).indexOf(K)>=0,10,'첫 문단(앞 200자)에 키워드를 넣으세요',0);
chk(ps.length>=3&&len/ps.length<=300,10,'문단을 더 자주 나누세요 (빈 줄로 구분, 문단당 300자 이하)',0);
chk(ss.length&&lg/ss.length<0.2,10,'80자 넘는 긴 문장이 '+lg+'개예요. 두 문장으로 나누세요',0);
chk(!bad.length,10,'과장·위험 표현을 빼세요: '+bad.join(', '),0);
var g=S>=85?'🟢 바로 올려도 좋아요':S>=65?'🟡 조금만 다듬으면 좋아요':'🔴 고칠 곳이 많아요';
$('out').innerHTML='<div class="big">'+S+'점</div><div style="font-weight:800">'+g+'</div><div>본문 '+len+'자(공백 제외) · 키워드 '+kn+'번 · 문단 '+ps.length+'개 · 문장 '+ss.length+'개</div>'+(fx.length?'<p style="margin-top:10px"><b>고칠 것</b></p><ol style="padding-left:20px">'+fx.map(function(x){return '<li>'+BARO.esc(x)+'</li>'}).join('')+'</ol>':'<p>모든 항목 통과!</p>');
window._r='블로그 글 점검 '+S+'점 — '+g;}
['bt','bk','bb'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="흔히 알려진 글쓰기·검색 노출 기본 원칙으로 점검하는 도구이며, 포털의 실제 노출 순위나 알고리즘을 보장하지 않습니다.")

APPS["hirecost"] = dict(title="직원 1명 인건비 계산기", desc="직원 월급을 넣으면 사장님이 실제로 내는 돈(회사 부담 4대보험·퇴직금 적립 포함)을 한 달·1년 단위로 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="sal">월 과세 급여(원)</label><input id="sal" inputmode="numeric" value="2,500,000"></div>
<div class="field"><label for="nt2">비과세 식대 등(월, 원)</label><input id="nt2" inputmode="numeric" value="200,000"></div></div>
<div class="row2"><div class="field"><label for="ia">산재보험 요율(%)</label><input id="ia" inputmode="decimal" value="1.0"><small>업종마다 다릅니다. 근로복지공단에서 확인</small></div>
<div class="field"><label for="hc">인원(명)</label><input id="hc" inputmode="numeric" value="1"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function f10(x){return Math.floor(x/10)*10}
function calc(){var S=BARO.num($('sal').value),N=BARO.num($('nt2').value),IA=BARO.num($('ia').value)/100,H=Math.max(1,Math.round(BARO.num($('hc').value))),Gm=S+N;
var np=S>0?f10(Math.min(Math.max(S,410000),6590000)*0.05):0,hi=f10(S*0.03595),lt=f10(S*0.004724),ei=f10(S*0.0115),ia=f10(S*IA),rt=Math.round(Gm/12),ins=np+hi+lt+ei+ia,tot=Gm+ins+rt;
$('out').innerHTML='<div>직원 1명에게 한 달에 드는 돈</div><div class="big">'+BARO.won(tot)+'</div><div>월급의 약 '+(Gm?(tot/Gm*100).toFixed(1):0)+'% · '+H+'명 1년 '+BARO.won(tot*12*H)+'</div><table><tr><th>항목 (회사 부담)</th><th>월 금액</th></tr><tr><td>급여(비과세 포함)</td><td>'+BARO.won(Gm)+'</td></tr><tr><td>국민연금 5%</td><td>'+BARO.won(np)+'</td></tr><tr><td>건강보험 3.595%</td><td>'+BARO.won(hi)+'</td></tr><tr><td>장기요양 0.4724%</td><td>'+BARO.won(lt)+'</td></tr><tr><td>고용보험 1.15% (150인 미만)</td><td>'+BARO.won(ei)+'</td></tr><tr><td>산재보험 '+(IA*100).toFixed(2)+'%</td><td>'+BARO.won(ia)+'</td></tr><tr><td>퇴직금 적립 (1/12)</td><td>'+BARO.won(rt)+'</td></tr></table>';
window._r='월급 '+BARO.won(Gm)+' 직원 1명, 사장님 실제 부담 월 '+BARO.won(tot);}
['sal','nt2','ia','hc'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="2027년 사업주 부담 요율(국민연금 5%, 건강보험 3.595%)과 2026년 장기요양, 고용보험 요율로 계산한 정보 제공용 예시이며 노무·세무 자문이 아닙니다. 퇴직금 적립은 1년 이상 근무 시 지급되는 퇴직금을 월로 나눈 값입니다. 소규모 사업장 사회보험료 지원(두루누리 사회보험료 지원사업 등)은 대상·금액이 해마다 바뀌니 근로복지공단·국민연금공단에서 확인하세요.")

APPS["freelance33"] = dict(title="프리랜서 3.3% 계산기", desc="프리랜서·강사·크리에이터가 받는 돈에서 3.3%(사업소득)나 8.8%(기타소득)를 떼면 얼마인지, 받고 싶은 금액이면 얼마를 청구해야 하는지 양방향으로 계산합니다.", body=r"""
<div class="field"><label>소득 종류</label><div class="chips" id="ty"><button type="button" class="chip" data-t="b" aria-pressed="true">3.3% 사업소득 (프리랜서·강사)</button><button type="button" class="chip" data-t="o">8.8% 기타소득 (일시 강연·원고료)</button></div></div>
<div class="field"><label>계산 방향</label><div class="chips" id="dr"><button type="button" class="chip" data-d="g" aria-pressed="true">세전 → 실수령</button><button type="button" class="chip" data-d="n">받고 싶은 실수령 → 세전 청구액</button></div></div>
<div class="field"><label for="amt" id="amtl">세전 금액(원)</label><input id="amt" inputmode="numeric" value="1,000,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var TY='b',DR='g';function f10(x){return Math.floor(x/10)*10}
function tx(g){var it=TY==='b'?f10(g*0.03):(g*0.4<=50000?0:f10(g*0.4*0.2)),lc=f10(it*0.1);return [it,lc,g-it-lc];}
function calc(){$('amtl').textContent=DR==='g'?'세전 금액(원)':'받고 싶은 실수령액(원)';var A=BARO.num($('amt').value),g=A;
if(DR==='n'){g=Math.floor(A/(TY==='b'?0.967:0.912));while(tx(g)[2]<A)g++;while(g>0&&tx(g-1)[2]>=A)g--;}
var r=tx(g),lab=TY==='b'?'3.3%':'8.8%';
$('out').innerHTML='<div>'+(DR==='g'?'실제로 받는 돈':'청구해야 할 세전 금액')+'</div><div class="big">'+BARO.won(DR==='g'?r[2]:g)+'</div><table><tr><th>항목</th><th>금액</th></tr><tr><td>세전 금액</td><td>'+BARO.won(g)+'</td></tr><tr><td>소득세 ('+(TY==='b'?'3%':'기타소득금액의 20%')+')</td><td>'+BARO.won(r[0])+'</td></tr><tr><td>지방소득세 (소득세의 10%)</td><td>'+BARO.won(r[1])+'</td></tr><tr><td>실수령액</td><td>'+BARO.won(r[2])+'</td></tr></table>'+(TY==='o'&&r[0]===0&&g>0?'<p>건당 기타소득금액(금액의 40%)이 5만 원 이하라 원천징수하지 않아요.</p>':'')+'<p>매달 이 금액이면 1년에 미리 떼이는 세금은 '+BARO.won((r[0]+r[1])*12)+'이에요. 다음 해 5월 종합소득세 신고 때 정산(환급 또는 추가 납부)됩니다.</p>';
window._r=lab+' 원천징수: 세전 '+BARO.won(g)+' → 실수령 '+BARO.won(r[2]);}
function sel(id,cb){$(id).onclick=function(e){var x=e.target.closest('.chip');if(!x)return;cb(x);[].forEach.call(this.children,function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});calc();};}
sel('ty',function(x){TY=x.dataset.t});sel('dr',function(x){DR=x.dataset.d});
$('amt').addEventListener('input',calc);calc();""", note="원천징수 금액을 보여 주는 정보 제공용 계산기이며 세무 자문이 아닙니다. 8.8%는 필요경비 60%를 인정하는 강연료·원고료 등 기타소득 기준입니다. 실제 세금은 종합소득세 신고로 확정되니 국세청(홈택스·126)에서 확인하세요.")

APPS["psst"] = dict(title="사업계획서 뼈대 만들기", desc="아이템·고객·문제·해결 방법을 칸마다 채우면 정부 창업지원사업에서 널리 쓰는 문제-해결-성장-팀(PSST) 순서의 사업계획서 초안 뼈대를 만들어 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="it">아이템 이름</label><input id="it" value="동네 반찬 정기배송"></div>
<div class="field"><label for="cu">핵심 고객</label><input id="cu" value="퇴근이 늦은 30~40대 맞벌이 가구"></div></div>
<div class="field"><label for="pb">고객의 문제(불편)</label><input id="pb" value="평일 저녁 장보기·요리 시간이 부족해 배달 음식에 월 40만 원 이상 쓴다"></div>
<div class="field"><label for="sv">우리의 해결 방법</label><input id="sv" value="동네 반찬가게 3곳과 손잡고 주 2회 반찬 5종을 문 앞에 배송"></div>
<div class="row2"><div class="field"><label for="df">경쟁 서비스와 다른 점</label><input id="df" value="새벽배송 반찬보다 30% 싸고, 동네 가게 이름을 걸어 신뢰"></div>
<div class="field"><label for="bm">돈 버는 방법</label><input id="bm" value="월 구독료 5만 9천 원, 가게 판매 수수료 15%"></div></div>
<div class="field"><label for="tm2">팀(대표·핵심 인력)</label><input id="tm2" value="대표: 식품 유통 7년, 공동대표: 앱 개발 5년"></div>
<div class="result"><pre id="out" style="white-space:pre-wrap;font:inherit;margin:0" aria-live="polite"></pre></div>""", js=r"""
var F=['it','cu','pb','sv','df','bm','tm2'];function v(i){return $(i).value.trim()||'【빈칸: 채워 주세요】'}
function gen(){var e=F.filter(function(i){return !$(i).value.trim()}).length;
var t='[사업계획서 뼈대] '+v('it')+' — '+v('cu')+'의 문제를 푸는 서비스\n\n'+
'1. 문제 인식 (Problem)\n- 핵심 고객: '+v('cu')+'\n- 고객의 문제: '+v('pb')+'\n- 근거로 넣을 것: 통계 1개 + 고객 인터뷰 5명 이상의 실제 말\n\n'+
'2. 실현 가능성 (Solution)\n- 해결 방법: '+v('sv')+'\n- 차별점: '+v('df')+'\n- 넣을 것: 시제품·화면 사진, 지금까지 만든 것과 남은 개발 일정\n\n'+
'3. 성장 전략 (Scale-up)\n- 수익 모델: '+v('bm')+'\n- 넣을 것: 첫 고객 100명을 모을 방법, 1년·3년 매출 목표와 계산 근거, 지원금 사용 계획(항목별)\n\n'+
'4. 팀 구성 (Team)\n- '+v('tm2')+'\n- 넣을 것: 역할별 경력 근거, 앞으로 뽑을 사람, 협력 기관\n\n'+
'[제출 전 점검]\n☐ 공고문의 양식·분량·평가 항목을 다시 확인했다\n☐ 숫자마다 출처를 적었다\n☐ 첫 장 요약만 읽어도 무엇을 누구에게 파는지 알 수 있다'+(e?'\n\n※ 빈칸 '+e+'곳을 채우면 완성도가 올라가요.':'');
$('out').textContent=t;window._r=t;}
F.forEach(function(i){$(i).addEventListener('input',gen)});gen();""", note="문제-해결-성장-팀(PSST) 순서는 여러 창업지원사업 계획서에서 쓰는 틀입니다. 사업마다 양식·분량·평가 항목이 다르니 반드시 해당 공고문과 K-Startup 등 공식 안내를 확인하세요. 입력 내용은 이 기기 밖으로 나가지 않습니다.")

# ── 2026-12-08 batch 5 ──
APPS["subscore"] = dict(title="청약 가점 계산기", desc="무주택 기간·부양가족 수·청약통장 가입 기간을 고르면 민영주택 청약 가점(84점 만점)과 1년 뒤 점수를 바로 계산합니다.", body=r"""
<div class="field"><label for="hs">무주택 기간</label><select id="hs"></select><small>보통 만 30세가 된 날(그 전에 혼인했다면 혼인신고일)부터 셉니다. 집이 있으면 0점</small></div>
<div class="row2"><div class="field"><label for="dp">부양가족 수 (본인 제외)</label><select id="dp"></select></div>
<div class="field"><label for="ac">청약통장 가입 기간</label><select id="ac"></select></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var H=[['집이 있음(유주택)',0],['1년 미만',2]];for(var k=1;k<15;k++)H.push([k+'년 이상 '+(k+1)+'년 미만',2+2*k]);H.push(['15년 이상',32]);
var D=[];for(var j=0;j<=6;j++)D.push([j+(j===6?'명 이상':'명'),5+5*j]);
var A=[['6개월 미만',1],['6개월 이상 1년 미만',2]];for(var y=1;y<15;y++)A.push([y+'년 이상 '+(y+1)+'년 미만',y+2]);A.push(['15년 이상',17]);
function fill(id,arr,def){$(id).innerHTML=arr.map(function(x,i){return '<option value="'+i+'"'+(i===def?' selected':'')+'>'+x[0]+' ('+x[1]+'점)</option>'}).join('');}
fill('hs',H,8);fill('dp',D,2);fill('ac',A,6);
function calc(){var hi=+$('hs').value,di=+$('dp').value,ai=+$('ac').value,h=H[hi][1],d=D[di][1],a=A[ai][1],t=h+d+a;
var nh=(hi>0&&hi<H.length-1)?2:0,na=ai<A.length-1?1:0,pct=Math.round(t/84*100);
$('out').innerHTML='<div>내 청약 가점</div><div class="big">'+t+'점 <small style="font-size:16px">/ 84점</small></div>'+
'<div style="background:#fff;border-radius:999px;height:14px;margin:10px 0;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:#E5B324"></div></div>'+
'<table><tr><th>항목</th><th>내 점수</th><th>만점</th></tr><tr><td>무주택 기간</td><td>'+h+'점</td><td>32점</td></tr><tr><td>부양가족 수</td><td>'+d+'점</td><td>35점</td></tr><tr><td>청약통장 가입 기간</td><td>'+a+'점</td><td>17점</td></tr></table>'+
'<p>지금 조건 그대로 1년이 지나면 <b>'+(t+nh+na)+'점</b>'+(nh+na?' (무주택 +'+nh+', 통장 +'+na+')':' (더 오를 기간 점수 없음)')+'이에요. 단지마다 당첨 가점이 크게 다르니 청약홈의 지난 당첨 결과와 비교해 보세요.</p>';
window._r='내 청약 가점 '+t+'점 (84점 만점), 1년 뒤 '+(t+nh+na)+'점';}
['hs','dp','ac'].forEach(function(i){$(i).addEventListener('change',calc)});calc();""", note="민영주택 가점제 점수표(무주택 32점·부양가족 35점·통장 17점)를 바탕으로 한 교육·정보 제공용 계산기이며 투자 권유가 아닙니다. 무주택 기간을 세는 시작일, 부양가족 인정 기준, 실제 청약 자격은 청약홈(한국부동산원)과 각 입주자 모집공고에서 반드시 확인하세요.")

APPS["ustax"] = dict(title="해외주식 양도세 계산기", desc="올해 해외주식에서 번 돈과 잃은 돈, 수수료를 넣으면 기본공제 250만 원을 빼고 내야 할 양도소득세(22%)를 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="g">이익 본 종목 합계(원)</label><input id="g" inputmode="numeric" value="8,000,000"><small>판 금액 − 산 금액, 원화로</small></div>
<div class="field"><label for="l">손실 본 종목 합계(원)</label><input id="l" inputmode="numeric" value="2,000,000"><small>같은 해에 판 종목만</small></div></div>
<div class="field"><label for="f">매매 수수료 등 필요경비(원)</label><input id="f" inputmode="numeric" value="100,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var G=BARO.num($('g').value),L=Math.abs(BARO.num($('l').value)),F=BARO.num($('f').value),net=G-L-F,ded=Math.max(0,Math.min(net,2500000)),base=Math.max(0,net-2500000),t=Math.floor(base*0.2),lt=Math.floor(t*0.1),tot=t+lt,o=$('out');
var head=net<=0?'<div>올해 해외주식은 합쳐서 손실이에요</div><div class="big">낼 세금 0원</div>':base===0?'<div>기본공제 250만 원 안이에요</div><div class="big">낼 세금 0원</div><div>공제 여유 '+BARO.won(2500000-net)+' 남음</div>':'<div>내야 할 양도소득세(지방세 포함)</div><div class="big">'+BARO.won(tot)+'</div>';
o.innerHTML=head+'<table><tr><th>항목</th><th>금액</th></tr><tr><td>이익 합계</td><td>'+BARO.won(G)+'</td></tr><tr><td>손실 합계</td><td>−'+BARO.won(L)+'</td></tr><tr><td>필요경비</td><td>−'+BARO.won(F)+'</td></tr><tr><td>양도차익</td><td>'+BARO.won(net)+'</td></tr><tr><td>기본공제</td><td>−'+BARO.won(ded)+'</td></tr><tr><td>과세표준</td><td>'+BARO.won(base)+'</td></tr><tr><td>양도소득세 20%</td><td>'+BARO.won(t)+'</td></tr><tr><td>지방소득세 2%</td><td>'+BARO.won(lt)+'</td></tr></table>'+
'<p>같은 해에 판 종목끼리는 이익과 손실이 합쳐져 계산돼요. 신고·납부는 다음 해 5월 종합소득세 신고 기간에 따로 합니다.</p>';
window._r=net<=0||base===0?'해외주식 양도세 0원 (양도차익 '+BARO.won(net)+')':'해외주식 양도세 예상 '+BARO.won(tot)+' (양도차익 '+BARO.won(net)+')';}
['g','l','f'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육·정보 제공용 계산기이며 투자 권유나 세무 자문이 아닙니다. 원화 환산은 실제 결제일 기준환율로 해야 하며, 한시적 감면·특례 제도가 생길 수 있으니 정확한 세액과 신고 방법은 국세청(홈택스·126)이나 세무 전문가에게 확인하세요.")

APPS["prepay"] = dict(title="중도상환수수료 계산기", desc="대출을 미리 갚을 금액, 수수료율, 대출 받은 지 몇 달인지 넣으면 중도상환수수료와 아끼는 이자를 비교해 지금 갚는 게 나은지 보여 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="amt">미리 갚을 금액(원)</label><input id="amt" inputmode="numeric" value="50,000,000"></div>
<div class="field"><label for="rt">중도상환수수료율(%)</label><input id="rt" inputmode="decimal" value="1.0"><small>대출 약정서·은행 앱에 적힌 비율</small></div></div>
<div class="row2"><div class="field"><label for="ex">수수료 면제까지 기간(개월)</label><input id="ex" inputmode="numeric" value="36"><small>보통 3년(36개월)</small></div>
<div class="field"><label for="el">대출 받은 지(개월)</label><input id="el" inputmode="numeric" value="12"></div></div>
<div class="field"><label for="ir">대출 금리(연 %)</label><input id="ir" inputmode="decimal" value="4.5"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var P=BARO.num($('amt').value),R=BARO.num($('rt').value)/100,E=Math.max(1,BARO.num($('ex').value)),M=Math.max(0,BARO.num($('el').value)),I=BARO.num($('ir').value)/100,left=Math.max(0,E-M),fee=Math.floor(P*R*left/E),mi=P*I/12,o=$('out');
if(left===0){o.innerHTML='<div>면제 기간이 지났어요</div><div class="big">수수료 0원</div><div>지금 갚으면 매달 이자 약 '+BARO.won(mi)+'을 아껴요.</div>';window._r='중도상환수수료 0원, 매달 이자 '+BARO.won(mi)+' 절약';return;}
var be=mi>0?fee/mi:0,wait=mi*left;
o.innerHTML='<div>지금 갚으면 내는 중도상환수수료</div><div class="big">'+BARO.won(fee)+'</div><table><tr><th>비교</th><th>금액</th></tr><tr><td>남은 면제 기간</td><td>'+left+'개월</td></tr><tr><td>갚으면 아끼는 이자(월)</td><td>'+BARO.won(mi)+'</td></tr><tr><td>수수료를 이자로 메우는 기간</td><td>약 '+be.toFixed(1)+'개월</td></tr><tr><td>면제 때까지 기다리면 더 낼 이자</td><td>'+BARO.won(wait)+'</td></tr></table>'+
'<p>'+(wait>fee?'수수료보다 기다리는 동안 낼 이자가 '+BARO.won(wait-fee)+' 더 많아요. 계산상으로는 지금 갚는 쪽이 유리합니다.':'기다리는 동안 낼 이자보다 수수료가 더 커요. 계산상으로는 면제 시점까지 기다리는 쪽이 유리합니다.')+'</p>';
window._r='중도상환수수료 '+BARO.won(fee)+', 약 '+be.toFixed(1)+'개월 이자로 회수';}
['amt','rt','ex','el','ir'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육·정보 제공용 계산기이며 대출 상환에 대한 권유가 아닙니다. 흔히 쓰는 '수수료율 × 남은 면제 기간 ÷ 전체 면제 기간' 방식으로 계산했으며, 실제 수수료 기준은 최근 개편되었고 상품마다 다르니 대출 약정서와 거래 금융회사에서 확인하세요.")

APPS["overtime"] = dict(title="연장·야간·휴일수당 계산기", desc="통상시급(또는 월급)과 연장·야간·휴일에 일한 시간을 넣으면 가산수당을 항목별로 계산하고, 5인 미만 사업장과도 비교해 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="hw">통상시급(원)</label><input id="hw" inputmode="numeric" value="12,000"><small>2027년 최저임금 10,700원</small></div>
<div class="field"><label for="mw">또는 월 통상임금(원, 선택)</label><input id="mw" inputmode="numeric" value="" placeholder="넣으면 ÷209로 시급 계산"></div></div>
<div class="row2"><div class="field"><label for="ot">연장근로(시간)</label><input id="ot" inputmode="decimal" value="10"><small>하루 8시간·주 40시간을 넘긴 시간</small></div>
<div class="field"><label for="nt">야간근로(시간)</label><input id="nt" inputmode="decimal" value="4"><small>밤 10시~아침 6시</small></div></div>
<div class="row2"><div class="field"><label for="h8">휴일근로 8시간 이내(시간)</label><input id="h8" inputmode="decimal" value="8"></div>
<div class="field"><label for="h9">휴일근로 8시간 초과(시간)</label><input id="h9" inputmode="decimal" value="2"></div></div>
<div class="field"><label><input type="checkbox" id="five" style="width:auto" checked> 상시 근로자 5인 이상 사업장</label></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var mw=BARO.num($('mw').value),w=mw>0?mw/209:BARO.num($('hw').value),ot=BARO.num($('ot').value),nt=BARO.num($('nt').value),h8=BARO.num($('h8').value),h9=BARO.num($('h9').value),F=$('five').checked;
function pay(f){return [Math.round(w*ot*(f?1.5:1)),Math.round(w*nt*(f?0.5:0)),Math.round(w*h8*(f?1.5:1)),Math.round(w*h9*(f?2:1))];}
var a=pay(F),b=pay(!F),sa=a[0]+a[1]+a[2]+a[3],sb=b[0]+b[1]+b[2]+b[3];
$('out').innerHTML='<div>연장·야간·휴일에 받을 돈'+(F?'':' (5인 미만)')+'</div><div class="big">'+BARO.won(sa)+'</div><div>시급 '+BARO.won(w)+' 기준'+(F?' · 5인 미만이었다면 '+BARO.won(sb):' · 5인 이상이었다면 '+BARO.won(sb))+'</div>'+
'<table><tr><th>항목</th><th>배율</th><th>금액</th></tr><tr><td>연장 '+ot+'시간</td><td>×'+(F?'1.5':'1.0')+'</td><td>'+BARO.won(a[0])+'</td></tr><tr><td>야간 가산 '+nt+'시간</td><td>+'+(F?'0.5':'0')+'</td><td>'+BARO.won(a[1])+'</td></tr><tr><td>휴일 8시간 이내 '+h8+'시간</td><td>×'+(F?'1.5':'1.0')+'</td><td>'+BARO.won(a[2])+'</td></tr><tr><td>휴일 8시간 초과 '+h9+'시간</td><td>×'+(F?'2.0':'1.0')+'</td><td>'+BARO.won(a[3])+'</td></tr></table>'+
'<p>야간 가산(+0.5)은 그 시간의 기본 임금과 따로 붙어요. 밤 10시 이후 연장근로라면 연장 칸과 야간 칸에 모두 넣으세요.</p>';
window._r='연장·야간·휴일수당 '+BARO.won(sa)+' (시급 '+BARO.won(w)+' 기준)';}
['hw','mw','ot','nt','h8','h9','five'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="근로기준법의 가산 배율(연장·휴일 1.5배, 휴일 8시간 초과 2배, 야간 0.5배 가산)로 계산한 정보 제공용 예시이며 노무 자문이 아닙니다. 상시 5인 미만 사업장은 가산 규정이 적용되지 않습니다. 통상임금 범위·포괄임금 계약 등 실제 적용은 고용노동부(1350)나 노무사에게 확인하세요.")

APPS["bizmail"] = dict(title="업무 메일 만들기", desc="요청·재요청·사과·거절·감사·일정 조율 중 상황을 고르고 받는 분과 핵심 내용만 넣으면, 제목과 본문이 갖춰진 정중한 업무 메일을 바로 만들어 줍니다.", body=r"""
<div class="field"><label>어떤 메일인가요?</label><div class="chips" id="ty"><button type="button" class="chip" data-t="req" aria-pressed="true">요청</button><button type="button" class="chip" data-t="re">재요청(독촉)</button><button type="button" class="chip" data-t="sorry">사과</button><button type="button" class="chip" data-t="no">거절</button><button type="button" class="chip" data-t="thx">감사</button><button type="button" class="chip" data-t="sch">일정 조율</button></div></div>
<div class="row2"><div class="field"><label for="to">받는 분</label><input id="to" value="김민수 팀장님"></div>
<div class="field"><label for="fr">보내는 사람</label><input id="fr" value="바로상사 마케팅팀 홍길동"></div></div>
<div class="row2"><div class="field"><label for="it">핵심 내용</label><input id="it" value="11월 광고 성과 보고서"></div>
<div class="field"><label for="du">기한·날짜</label><input id="du" value="12월 12일(금)"></div></div>
<div class="result"><pre id="out" style="white-space:pre-wrap;font:inherit;margin:0" aria-live="polite"></pre></div>""", js=r"""
var TY='req';
var T={req:['[요청] {it} 관련 협조 부탁드립니다','{it} 관련하여 협조를 부탁드리고자 연락드렸습니다.\n번거로우시겠지만 {du}까지 회신해 주시면 일정에 맞춰 진행하겠습니다.\n\n필요한 자료나 궁금하신 점이 있으시면 편하게 말씀해 주세요.'],
re:['[재요청] {it} 회신 부탁드립니다','지난번 요청드린 {it} 건으로 다시 연락드립니다.\n바쁘신 와중에 거듭 말씀드려 송구합니다만, 다음 일정 진행을 위해 {du}까지 회신 부탁드립니다.\n\n이미 보내 주셨다면 이 메일은 넘기셔도 됩니다.'],
sorry:['[사과] {it} 관련하여 사과드립니다','{it} 건으로 불편을 드려 진심으로 죄송합니다.\n원인과 재발 방지 방안을 정리해 {du}까지 다시 말씀드리겠습니다.\n\n앞으로 같은 일이 없도록 더 꼼꼼히 챙기겠습니다.'],
no:['[회신] {it} 제안에 대한 답변드립니다','{it} 제안을 보내 주셔서 감사합니다.\n내부에서 충분히 검토했으나, 아쉽게도 이번에는 함께하기 어렵다는 결론을 내렸습니다.\n\n좋은 제안을 주신 데 다시 한번 감사드리며, 다음에 더 좋은 기회로 뵙기를 바랍니다.'],
thx:['[감사] {it} 진심으로 감사드립니다','{it} 건으로 큰 도움을 주셔서 진심으로 감사드립니다.\n덕분에 일정에 맞춰 잘 마무리할 수 있었습니다.\n\n앞으로도 좋은 관계로 함께하길 바랍니다.'],
sch:['[일정 조율] {it} 미팅 가능하신 시간 여쭙니다','{it} 건으로 미팅을 요청드리고자 합니다.\n{du} 중 편하신 시간을 두세 개 알려 주시면 맞춰서 준비하겠습니다.\n\n화상·대면 모두 가능하니 편하신 방식으로 말씀해 주세요.']};
function v(i,d){return $(i).value.trim()||d}
function gen(){var it=v('it','요청 건'),du=v('du','이번 주'),to=v('to','담당자님'),fr=v('fr','보내는 사람');
function f(s){return s.replace(/\{it\}/g,it).replace(/\{du\}/g,du);}
var sj=f(T[TY][0]),bd=to+', 안녕하세요.\n'+fr+'입니다.\n\n'+f(T[TY][1])+'\n\n감사합니다.\n'+fr+' 드림';
var t='제목: '+sj+'\n\n'+bd;$('out').textContent=t;window._r=t;}
$('ty').onclick=function(e){var x=e.target.closest('.chip');if(!x)return;TY=x.dataset.t;[].forEach.call(this.children,function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});gen();};
['to','fr','it','du'].forEach(function(i){$(i).addEventListener('input',gen)});gen();""", note="자주 쓰는 업무 메일 형식을 바탕으로 만든 초안입니다. 보내기 전에 이름·날짜·첨부 파일을 꼭 다시 확인하세요.")

APPS["ytrevenue"] = dict(title="유튜브 수익 계산기", desc="한 달 롱폼·쇼츠 조회수와 1,000회당 수익(RPM)을 넣으면 예상 월·연 광고 수익과 목표 수익에 필요한 조회수를 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="lv">한 달 롱폼 조회수</label><input id="lv" inputmode="numeric" value="100,000"></div>
<div class="field"><label for="lr">롱폼 RPM(1,000회당 원)</label><input id="lr" inputmode="numeric" value="2,000"><small>분야마다 크게 달라요. 스튜디오 수익 탭에서 확인</small></div></div>
<div class="row2"><div class="field"><label for="sv">한 달 쇼츠 조회수</label><input id="sv" inputmode="numeric" value="500,000"></div>
<div class="field"><label for="sr">쇼츠 RPM(1,000회당 원)</label><input id="sr" inputmode="numeric" value="100"></div></div>
<div class="field"><label for="gl">목표 월수익(원)</label><input id="gl" inputmode="numeric" value="1,000,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var lv=BARO.num($('lv').value),lr=BARO.num($('lr').value),sv=BARO.num($('sv').value),sr=BARO.num($('sr').value),gl=BARO.num($('gl').value),L=lv/1000*lr,S=sv/1000*sr,M=L+S;
var nl=lr>0?Math.ceil(gl/lr*1000):0,ns=sr>0?Math.ceil(gl/sr*1000):0;
$('out').innerHTML='<div>예상 월 광고 수익</div><div class="big">'+BARO.won(M)+'</div><div>1년이면 '+BARO.won(M*12)+'</div><table><tr><th>구분</th><th>조회수</th><th>월 수익</th></tr><tr><td>롱폼</td><td>'+lv.toLocaleString('ko-KR')+'회</td><td>'+BARO.won(L)+'</td></tr><tr><td>쇼츠</td><td>'+sv.toLocaleString('ko-KR')+'회</td><td>'+BARO.won(S)+'</td></tr></table>'+
'<p>목표 월 '+BARO.won(gl)+'을 벌려면 롱폼만으로 한 달 <b>'+nl.toLocaleString('ko-KR')+'회</b>, 쇼츠만으로 <b>'+ns.toLocaleString('ko-KR')+'회</b>가 필요해요'+(M>0?' (지금의 '+(gl/M).toFixed(1)+'배)':'')+'.</p><p>광고 수익 외에 협찬·멤버십·강의 같은 수익원을 더하면 같은 조회수로도 수익이 커집니다.</p>';
window._r='유튜브 예상 월수익 '+BARO.won(M)+' (롱폼 '+lv.toLocaleString('ko-KR')+'회 + 쇼츠 '+sv.toLocaleString('ko-KR')+'회)';}
['lv','lr','sv','sr','gl'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="입력한 RPM으로 계산한 추정치이며 실제 수익을 보장하지 않습니다. RPM은 분야·시청 국가·시기에 따라 크게 달라집니다. 수익 창출(파트너 프로그램) 조건과 지급 방식은 유튜브 공식 고객센터에서, 광고 수익 신고는 국세청에서 확인하세요.")

APPS["script"] = dict(title="대본 읽는 시간 계산기", desc="발표·유튜브·광고 대본을 붙여 넣으면 소리 내어 읽는 데 몇 분 걸리는지, 원고지 몇 장인지, 목표 시간에 맞추려면 몇 자를 줄이거나 늘려야 하는지 알려 줍니다.", body=r"""
<div class="field"><label for="tx">대본 붙여 넣기</label><textarea id="tx" style="min-height:150px">안녕하세요, 바로앱입니다. 오늘은 월급날 통장을 나누는 방법 세 가지를 알려 드릴게요. 첫째, 월급이 들어오면 바로 저축 통장으로 먼저 옮깁니다. 둘째, 고정비와 생활비 통장을 따로 둡니다. 셋째, 비상금 통장에 석 달 치 생활비를 모아 둡니다. 이렇게만 해도 한 달 지출이 눈에 보이기 시작합니다. 끝까지 봐 주셔서 감사합니다.</textarea></div>
<div class="field"><label>읽는 속도</label><div class="chips" id="sp"><button type="button" class="chip" data-v="250">천천히 · 발표·강의</button><button type="button" class="chip" data-v="300" aria-pressed="true">보통 · 유튜브</button><button type="button" class="chip" data-v="350">빠르게 · 쇼츠·광고</button></div></div>
<div class="row2"><div class="field"><label for="cpm">1분에 읽는 글자 수(공백 제외)</label><input id="cpm" inputmode="numeric" value="300"></div>
<div class="field"><label for="tg">목표 시간(분)</label><input id="tg" inputmode="decimal" value="1"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function mmss(sec){sec=Math.round(sec);var m=Math.floor(sec/60),s=sec%60;return (m?m+'분 ':'')+s+'초';}
function calc(){var t=$('tx').value,n=t.replace(/\s/g,'').length,ws=t.replace(/[\r\n]/g,'').length,c=Math.max(1,BARO.num($('cpm').value)),tg=BARO.num($('tg').value),sec=n/c*60,need=Math.round(tg*c),diff=n-need,pg=Math.ceil(ws/200);
$('out').innerHTML='<div>소리 내어 읽으면</div><div class="big">약 '+mmss(sec)+'</div><table><tr><th>항목</th><th>값</th></tr><tr><td>글자 수(공백 제외)</td><td>'+n.toLocaleString('ko-KR')+'자</td></tr><tr><td>글자 수(공백 포함)</td><td>'+ws.toLocaleString('ko-KR')+'자</td></tr><tr><td>원고지(200자) 환산</td><td>약 '+pg+'장</td></tr><tr><td>목표 '+tg+'분에 맞는 분량</td><td>'+need.toLocaleString('ko-KR')+'자</td></tr></table>'+
'<p>'+(tg<=0?'목표 시간을 넣으면 맞출 분량을 알려 드려요.':Math.abs(diff)<=c*0.05?'목표 시간에 거의 딱 맞아요.':diff>0?'목표보다 <b>'+diff.toLocaleString('ko-KR')+'자</b>(약 '+mmss(diff/c*60)+') 길어요. 인사·예시 문장부터 줄여 보세요.':'목표까지 <b>'+(-diff).toLocaleString('ko-KR')+'자</b>(약 '+mmss(-diff/c*60)+') 더 써도 돼요.')+'</p>';
window._r='대본 '+n.toLocaleString('ko-KR')+'자, 읽는 시간 약 '+mmss(sec);}
$('sp').onclick=function(e){var x=e.target.closest('.chip');if(!x)return;$('cpm').value=x.dataset.v;[].forEach.call(this.children,function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});calc();};
['tx','cpm','tg'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="읽는 속도는 사람마다 다른 평균값이라 실제 시간과 차이가 날 수 있습니다. 한 번 소리 내어 읽고 1분에 읽는 글자 수를 직접 넣으면 더 정확해집니다.")

APPS["brokerfee"] = dict(title="부동산 중개수수료 계산기", desc="매매·전세·월세를 고르고 금액을 넣으면 주택 중개보수 법정 상한(복비)과 적용 요율을 바로 계산합니다. 월세는 환산 보증금으로 자동 계산합니다.", body=r"""
<div class="field"><label>거래 종류</label><div class="chips" id="ty"><button type="button" class="chip" data-t="s" aria-pressed="true">매매</button><button type="button" class="chip" data-t="j">전세</button><button type="button" class="chip" data-t="m">월세</button></div></div>
<div class="field" id="fa"><label for="amt" id="al">매매 가격(원)</label><input id="amt" inputmode="numeric" value="500,000,000"></div>
<div class="row2" id="fm" style="display:none"><div class="field"><label for="dep">보증금(원)</label><input id="dep" inputmode="numeric" value="10,000,000"></div>
<div class="field"><label for="rent">월세(원)</label><input id="rent" inputmode="numeric" value="800,000"></div></div>
<div class="field"><label><input type="checkbox" id="vat" style="width:auto"> 부가세 10% 포함해서 보기 (일반과세 중개사무소)</label></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var TY='s';
var S=[[5e7,0.006,250000,'5천만 원 미만'],[2e8,0.005,800000,'5천만~2억 원 미만'],[9e8,0.004,0,'2억~9억 원 미만'],[12e8,0.005,0,'9억~12억 원 미만'],[15e8,0.006,0,'12억~15억 원 미만'],[Infinity,0.007,0,'15억 원 이상']];
var L=[[5e7,0.005,200000,'5천만 원 미만'],[1e8,0.004,300000,'5천만~1억 원 미만'],[6e8,0.003,0,'1억~6억 원 미만'],[12e8,0.004,0,'6억~12억 원 미만'],[15e8,0.005,0,'12억~15억 원 미만'],[Infinity,0.006,0,'15억 원 이상']];
function row(T,a){for(var i=0;i<T.length;i++)if(a<T[i][0])return T[i];}
function calc(){$('fa').style.display=TY==='m'?'none':'';$('fm').style.display=TY==='m'?'':'none';$('al').textContent=TY==='s'?'매매 가격(원)':'전세 보증금(원)';
var a,info='';if(TY==='m'){var d=BARO.num($('dep').value),r=BARO.num($('rent').value);a=d+r*100;if(a<5e7)a=d+r*70;info='<div>환산 보증금 '+BARO.won(a)+' (보증금 + 월세 × '+(d+r*100<5e7?'70':'100')+')</div>';}else a=BARO.num($('amt').value);
var R=row(TY==='s'?S:L,a),fee=Math.floor(a*R[1]),capped=R[2]&&fee>R[2];if(capped)fee=R[2];var v=$('vat').checked,tot=v?Math.floor(fee*1.1):fee;
$('out').innerHTML='<div>중개보수 법정 상한'+(v?' (부가세 포함)':'')+'</div><div class="big">'+BARO.won(tot)+'</div>'+info+'<table><tr><th>항목</th><th>값</th></tr><tr><td>거래 금액 구간</td><td>'+R[3]+'</td></tr><tr><td>상한 요율</td><td>'+(R[1]*100).toFixed(1)+'%</td></tr><tr><td>한도액</td><td>'+(R[2]?BARO.won(R[2])+(capped?' (적용됨)':''):'없음')+'</td></tr>'+(v?'<tr><td>부가세 10%</td><td>'+BARO.won(tot-fee)+'</td></tr>':'')+'</table><p>법정 금액은 "최대 한도"예요. 계약 전에 중개사무소와 요율을 협의해 낮출 수 있고, 매수·매도인(임대·임차인)이 각각 냅니다.</p>';
window._r=(TY==='s'?'매매':TY==='j'?'전세':'월세')+' 중개수수료 상한 '+BARO.won(tot)+' (요율 '+(R[1]*100).toFixed(1)+'%)';}
$('ty').onclick=function(e){var x=e.target.closest('.chip');if(!x)return;TY=x.dataset.t;if(TY==='j'&&BARO.num($('amt').value)===500000000)$('amt').value='300,000,000';if(TY==='s'&&BARO.num($('amt').value)===300000000)$('amt').value='500,000,000';[].forEach.call(this.children,function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});calc();};
['amt','dep','rent','vat'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="주택 중개보수 상한 요율표를 바탕으로 한 정보 제공용 계산기입니다. 오피스텔·상가·토지는 기준이 다르고, 실제 요율은 시·도 조례와 중개사무소와의 협의로 정해지니 계약 전에 해당 지자체와 중개사무소에 확인하세요.")

APPS["incometax"] = dict(title="종합소득세 계산기", desc="1년 수입과 필요경비, 공제, 미리 떼인 3.3%를 넣으면 종합소득세 결정세액과 5월에 돌려받을지(환급) 더 낼지(추가 납부)를 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="rv">1년 수입(매출, 원)</label><input id="rv" inputmode="numeric" value="30,000,000"></div>
<div class="field"><label for="ex">필요경비(원)</label><input id="ex" inputmode="numeric" value="9,000,000"><small>장부에 적은 경비 또는 경비율로 계산한 금액</small></div></div>
<div class="row2"><div class="field"><label for="pp">기본공제 인원(본인 포함, 명)</label><input id="pp" inputmode="numeric" value="1"><small>1명당 150만 원</small></div>
<div class="field"><label for="od">기타 소득공제(원)</label><input id="od" inputmode="numeric" value="0"><small>국민연금 납부액·노란우산공제 등</small></div></div>
<div class="field"><label for="pre">미리 떼인 세금(지방세 포함, 원)</label><input id="pre" inputmode="numeric" value="990,000"></div>
<div class="field"><label><input type="checkbox" id="auto" style="width:auto" checked> 수입의 3.3%로 자동 채우기</label> <label><input type="checkbox" id="std" style="width:auto" checked> 표준세액공제 7만 원 적용</label></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var B=[[14e6,0.06,0],[5e7,0.15,1260000],[88e6,0.24,5760000],[15e7,0.35,15440000],[3e8,0.38,19940000],[5e8,0.40,25940000],[1e9,0.42,35940000],[Infinity,0.45,65940000]];
function calc(){var rv=BARO.num($('rv').value);if($('auto').checked)$('pre').value=Math.round(rv*0.033).toLocaleString('ko-KR');
var ex=BARO.num($('ex').value),pp=Math.max(0,Math.round(BARO.num($('pp').value))),od=BARO.num($('od').value),pre=BARO.num($('pre').value),inc=Math.max(0,rv-ex),base=Math.max(0,inc-pp*1500000-od),b;
for(var i=0;i<B.length;i++)if(base<=B[i][0]){b=B[i];break;}
var calcT=Math.max(0,Math.floor(base*b[1]-b[2])),tax=Math.max(0,calcT-($('std').checked?70000:0)),lt=Math.floor(tax*0.1),tot=tax+lt,diff=pre-tot;
$('out').innerHTML='<div>'+(diff>=0?'5월에 돌려받을 예상 금액':'5월에 더 낼 예상 금액')+'</div><div class="big">'+BARO.won(Math.abs(diff))+'</div><div>'+(diff>=0?'환급':'추가 납부')+' · 결정세액(지방세 포함) '+BARO.won(tot)+'</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>소득금액 (수입 − 경비)</td><td>'+BARO.won(inc)+'</td></tr><tr><td>소득공제</td><td>−'+BARO.won(inc-base)+'</td></tr><tr><td>과세표준</td><td>'+BARO.won(base)+'</td></tr><tr><td>세율 '+(b[1]*100)+'% (누진공제 '+BARO.won(b[2])+')</td><td>'+BARO.won(calcT)+'</td></tr><tr><td>세액공제</td><td>−'+BARO.won(calcT-tax)+'</td></tr><tr><td>종합소득세</td><td>'+BARO.won(tax)+'</td></tr><tr><td>지방소득세 10%</td><td>'+BARO.won(lt)+'</td></tr><tr><td>미리 떼인 세금</td><td>−'+BARO.won(pre)+'</td></tr></table>'+
'<p>필요경비를 빠짐없이 챙기면 과세표준이 줄어요. 지금 구간 세율은 '+(b[1]*100)+'%라서 경비 100만 원을 더 인정받으면 세금(지방세 포함)이 약 '+BARO.won(1000000*b[1]*1.1)+' 줄어듭니다.</p>';
window._r='종합소득세 예상 '+(diff>=0?'환급 ':'추가 납부 ')+BARO.won(Math.abs(diff))+' (결정세액 '+BARO.won(tot)+')';}
['rv','ex','pp','od','pre','auto','std'].forEach(function(i){$(i).addEventListener('input',calc)});$('pre').addEventListener('input',function(){$('auto').checked=false;});calc();""", note="종합소득세 기본세율(6~45%)과 누진공제로 계산한 정보 제공용 예시이며 세무 자문이 아닙니다. 다른 세액공제·감면, 다른 소득과의 합산, 경비율 적용 방식에 따라 실제 세액이 달라지니 국세청 홈택스(모의계산)·126 또는 세무 전문가에게 확인하세요.")

APPS["startcost"] = dict(title="가게 창업 비용 계산기", desc="보증금·권리금·인테리어·설비와 몇 달 버틸 운영자금을 넣으면 창업에 필요한 총자금, 내 돈으로 모자란 금액, 투자금 회수 기간을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="dep">보증금(원)</label><input id="dep" inputmode="numeric" value="30,000,000"></div>
<div class="field"><label for="key">권리금(원)</label><input id="key" inputmode="numeric" value="20,000,000"></div></div>
<div class="row2"><div class="field"><label for="py">매장 평수(평)</label><input id="py" inputmode="decimal" value="15"></div>
<div class="field"><label for="ipp">평당 인테리어(원)</label><input id="ipp" inputmode="numeric" value="2,000,000"></div></div>
<div class="row2"><div class="field"><label for="eq">설비·집기(원)</label><input id="eq" inputmode="numeric" value="15,000,000"></div>
<div class="field"><label for="ini">초도 물품·오픈 홍보(원)</label><input id="ini" inputmode="numeric" value="5,000,000"></div></div>
<div class="row2"><div class="field"><label for="mr">월 임대료(원)</label><input id="mr" inputmode="numeric" value="2,000,000"></div>
<div class="field"><label for="ml">월 인건비(원)</label><input id="ml" inputmode="numeric" value="3,000,000"></div></div>
<div class="row2"><div class="field"><label for="mo">월 기타 고정비(원)</label><input id="mo" inputmode="numeric" value="1,000,000"><small>공과금·관리비·보험·통신 등</small></div>
<div class="field"><label for="mn">운영자금 준비 기간(개월)</label><input id="mn" inputmode="numeric" value="6"><small>매출이 자리 잡을 때까지</small></div></div>
<div class="row2"><div class="field"><label for="own">내 돈(자기자금, 원)</label><input id="own" inputmode="numeric" value="80,000,000"></div>
<div class="field"><label for="np">자리 잡은 뒤 예상 월 순이익(원)</label><input id="np" inputmode="numeric" value="4,000,000"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var F=['dep','key','py','ipp','eq','ini','mr','ml','mo','mn','own','np'];function n(i){return BARO.num($(i).value)}
function calc(){var dep=n('dep'),key=n('key'),it=n('py')*n('ipp'),eq=n('eq'),ini=n('ini'),mf=n('mr')+n('ml')+n('mo'),mn=Math.max(0,Math.round(n('mn'))),op=mf*mn,init=dep+key+it+eq+ini,tot=init+op,own=n('own'),gap=tot-own,np=n('np'),pb=np>0?(tot-dep)/np:0;
$('out').innerHTML='<div>창업에 필요한 총자금</div><div class="big">'+BARO.won(tot)+'</div><div>'+(gap>0?'내 돈으로 <b>'+BARO.won(gap)+'</b> 모자라요':'내 돈으로 충분해요 (여유 '+BARO.won(-gap)+')')+'</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>보증금</td><td>'+BARO.won(dep)+'</td></tr><tr><td>권리금</td><td>'+BARO.won(key)+'</td></tr><tr><td>인테리어 ('+n('py')+'평)</td><td>'+BARO.won(it)+'</td></tr><tr><td>설비·집기</td><td>'+BARO.won(eq)+'</td></tr><tr><td>초도 물품·홍보</td><td>'+BARO.won(ini)+'</td></tr><tr><td>초기 투자 합계</td><td>'+BARO.won(init)+'</td></tr><tr><td>운영자금 (월 '+BARO.won(mf)+' × '+mn+'개월)</td><td>'+BARO.won(op)+'</td></tr></table>'+
(np>0?'<p>보증금(나중에 돌려받는 돈)을 뺀 '+BARO.won(tot-dep)+'을 월 순이익 '+BARO.won(np)+'으로 회수하려면 <b>약 '+Math.ceil(pb)+'개월</b>이 걸려요.</p>':'')+
(gap>0?'<p>모자란 자금은 소상공인 정책자금(소상공인시장진흥공단), 지역신용보증재단 보증 같은 제도를 알아볼 수 있어요. 한도·금리·자격은 해마다 바뀌니 공식 기관에서 확인하세요.</p>':'');
window._r='가게 창업 총자금 '+BARO.won(tot)+(gap>0?', 부족 '+BARO.won(gap):', 자기자금으로 충분');}
F.forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="입력한 금액을 더해 보여 주는 창업 계획용 계산기이며 사업 성공이나 수익을 보장하지 않습니다. 권리금·인테리어 비용은 지역·업종마다 크게 다르니 여러 곳의 견적을 받아 보세요. 정책자금·보증 제도는 이름만 안내하며, 금액과 자격은 소상공인시장진흥공단·지역신용보증재단 등 공식 기관에서 확인하세요.")

APPS["fire"] = dict(title="은퇴 자금 계산기", desc="한 달 생활비와 은퇴 나이, 지금 모은 돈과 매달 저축액을 넣으면 은퇴에 필요한 목표 금액, 예상 모이는 돈, 모자라면 매달 더 모아야 할 금액과 경제적 자유 달성 나이를 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="cost">은퇴 후 한 달 생활비(지금 돈 가치, 원)</label><input id="cost" inputmode="numeric" value="3,000,000"></div>
<div class="field"><label for="wr">1년에 꺼내 쓸 비율(인출률, %)</label><input id="wr" inputmode="decimal" value="4"><small>흔히 쓰는 '4% 규칙' 예시값</small></div></div>
<div class="row2"><div class="field"><label for="age">지금 나이(세)</label><input id="age" inputmode="numeric" value="35"></div>
<div class="field"><label for="ret">은퇴하고 싶은 나이(세)</label><input id="ret" inputmode="numeric" value="55"></div></div>
<div class="row2"><div class="field"><label for="now">지금 모은 돈(원)</label><input id="now" inputmode="numeric" value="50,000,000"></div>
<div class="field"><label for="mon">매달 저축·투자액(원)</label><input id="mon" inputmode="numeric" value="1,500,000"></div></div>
<div class="row2"><div class="field"><label for="rr">기대 연 수익률(%)</label><input id="rr" inputmode="decimal" value="5"></div>
<div class="field"><label for="inf">연 물가상승률(%)</label><input id="inf" inputmode="decimal" value="2.5"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var F=['cost','wr','age','ret','now','mon','rr','inf'];function n(i){return BARO.num($(i).value)}
function fv(P,M,i,N){var g=Math.pow(1+i,N);return P*g+(i?M*(g-1)/i:M*N)}
function calc(){var cost=n('cost'),wr=n('wr')/100,age=Math.round(n('age')),ret=Math.round(n('ret')),P=n('now'),M=n('mon'),i=n('rr')/100/12,inf=n('inf')/100,o=$('out');
if(ret<=age||wr<=0){o.innerHTML='은퇴 나이는 지금 나이보다 커야 하고, 인출률은 0보다 커야 해요.';window._r='';return;}
var yrs=ret-age,N=yrs*12,mc=cost*Math.pow(1+inf,yrs),target=mc*12/wr,have=fv(P,M,i,N),gap=target-have,g=Math.pow(1+i,N),need=(target-P*g)*(i?i/(g-1):1/N);
var fa=null,bal=P,tg;for(var k=1;k<=12*(100-age);k++){bal=bal*(1+i)+M;if(k%12===0){var y=k/12;tg=cost*Math.pow(1+inf,y)*12/wr;if(bal>=tg){fa=age+y;break;}}}
o.innerHTML='<div>'+ret+'세 은퇴에 필요한 목표 금액</div><div class="big">'+BARO.won(target)+'</div>'+
'<div>'+yrs+'년 뒤 예상 모이는 돈 '+BARO.won(have)+' → '+(gap>0?'<b>'+BARO.won(gap)+' 모자라요</b>':'<b>목표 달성!</b> (여유 '+BARO.won(-gap)+')')+'</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>'+yrs+'년 뒤 한 달 생활비(물가 반영)</td><td>'+BARO.won(mc)+'</td></tr><tr><td>목표 금액 = 연 생활비 ÷ 인출률</td><td>'+BARO.won(target)+'</td></tr><tr><td>목표에 맞추려면 매달 저축</td><td>'+(need>0?BARO.won(need):'지금 모은 돈만으로 충분')+'</td></tr><tr><td>지금 계획대로면 경제적 자유 나이</td><td>'+(fa?fa+'세':'100세 안에 어려움')+'</td></tr></table>'+
(gap>0?'<p>매달 '+BARO.won(Math.max(0,need-M))+'을 더 모으거나, 은퇴를 늦추거나, 생활비를 줄이면 목표에 가까워져요.</p>':'')+
'<p>저축을 시작하는 습관은 <a href="/apps/splitbank/">월급 통장 쪼개기</a>, 복리 효과는 <a href="/apps/compound/">복리 계산기</a>로 이어서 볼 수 있어요.</p>';
window._r='나의 경제적 자유 나이: '+(fa?fa+'세':'100세 이후')+' (목표 '+BARO.won(target)+')';}
F.forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="교육용 계산 예시이며 투자 권유가 아닙니다. 매달 말 저축·월 복리, 일정한 수익률과 물가상승률을 가정했고 세금·수수료·국민연금은 넣지 않았습니다. 실제 수익률은 해마다 달라지며 원금 손실이 날 수 있습니다.")

APPS["inflation"] = dict(title="돈의 가치 계산기", desc="물가가 오르면 지금 100만 원이 10년 뒤 얼마어치가 될까? 금액·기간·물가상승률을 넣으면 미래 구매력과 같은 물건의 미래 가격, 이자를 받아도 실제로 남는 실질 수익률을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="amt">금액(원)</label><input id="amt" inputmode="numeric" value="1,000,000"></div>
<div class="field"><label for="yr">기간(년)</label><input id="yr" inputmode="numeric" value="10"></div></div>
<div class="row2"><div class="field"><label for="inf">연 물가상승률(%)</label><input id="inf" inputmode="decimal" value="3"><small>실제 물가는 통계청 소비자물가지수로 확인</small></div>
<div class="field"><label for="int">예금·투자 연 이율(%)</label><input id="int" inputmode="decimal" value="3.5"><small>비교해 볼 이율, 없으면 0</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function n(i){return BARO.num($(i).value)}
function calc(){var A=n('amt'),Y=Math.min(60,Math.max(1,Math.round(n('yr')))),f=n('inf')/100,r=n('int')/100,g=Math.pow(1+f,Y),pv=A/g,fp=A*g,grow=A*Math.pow(1+r,Y),real=(1+r)/(1+f)-1,rows='';
for(var y=1;y<=Y;y++){if(Y>15&&y%5&&y!==Y)continue;var gy=Math.pow(1+f,y);rows+='<tr><td>'+y+'년 뒤</td><td>'+BARO.won(A/gy)+'</td><td>'+BARO.won(A*gy)+'</td></tr>';}
$('out').innerHTML='<div>지금 '+BARO.won(A)+'의 '+Y+'년 뒤 가치</div><div class="big">'+BARO.won(pv)+'</div><div>구매력이 <b>'+(100-pv/A*100).toFixed(1)+'%</b> 줄어요. 지금 '+BARO.won(A)+'짜리 물건은 '+Y+'년 뒤 '+BARO.won(fp)+'</div>'+
'<p>연 '+(r*100).toFixed(2)+'% 이자로 불리면 '+BARO.won(grow)+'이 되지만, 물가를 빼면 실질 수익률은 <b>연 '+(real*100).toFixed(2)+'%</b>'+(real<0?' — 이자를 받아도 실제로는 돈의 가치가 줄어요.':'예요.')+'</p>'+
'<table><tr><th>기간</th><th>지금 돈의 가치</th><th>같은 물건 가격</th></tr>'+rows+'</table><p>물가보다 빨리 불리는 원리는 <a href="/apps/compound/">복리 계산기</a>에서 확인해 보세요.</p>';
window._r='지금 '+BARO.won(A)+'은 '+Y+'년 뒤 '+BARO.won(pv)+'어치 (물가 연 '+(f*100)+'%)';}
['amt','yr','inf','int'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="교육용 계산 예시이며 투자 권유가 아닙니다. 매년 같은 물가상승률과 이율을 가정했고 세금은 넣지 않았습니다. 실제 물가는 해마다 다르니 통계청 자료를 함께 보세요.")

APPS["dsr"] = dict(title="DSR 계산기", desc="연 소득과 기존 대출 상환액, 새로 받을 대출 금액·금리·기간을 넣으면 총부채원리금상환비율(DSR)과, 내가 정한 DSR 한도 안에서 빌릴 수 있는 최대 금액을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="inc">연 소득(세전, 원)</label><input id="inc" inputmode="numeric" value="60,000,000"></div>
<div class="field"><label for="ex">기존 대출 1년 원리금 상환액(원)</label><input id="ex" inputmode="numeric" value="6,000,000"><small>신용대출·자동차 할부 등 1년에 갚는 원금+이자</small></div></div>
<div class="row2"><div class="field"><label for="la">새 대출 금액(원)</label><input id="la" inputmode="numeric" value="300,000,000"></div>
<div class="field"><label for="lr">새 대출 연 금리(%)</label><input id="lr" inputmode="decimal" value="4"></div></div>
<div class="row2"><div class="field"><label for="ly">상환 기간(년)</label><input id="ly" inputmode="numeric" value="30"><small>원리금 균등 상환으로 계산</small></div>
<div class="field"><label for="lim">비교할 DSR 한도(%)</label><input id="lim" inputmode="decimal" value="40"><small>실제 한도는 금융위원회·은행에서 확인</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function n(i){return BARO.num($(i).value)}
function pmtf(i,N){return i?i/(1-Math.pow(1+i,-N)):1/N}
function calc(){var inc=n('inc'),ex=n('ex'),L=n('la'),i=n('lr')/100/12,N=Math.max(1,Math.round(n('ly')))*12,lim=n('lim')/100,o=$('out');
if(inc<=0){o.innerHTML='연 소득을 넣어 주세요.';window._r='';return;}
var mp=L*pmtf(i,N),ny=mp*12,d=(ex+ny)/inc,cap=(inc*lim-ex)/12,mx=cap>0?cap/pmtf(i,N):0,ok=d<=lim;
o.innerHTML='<div>새 대출을 받으면 내 DSR</div><div class="big">'+(d*100).toFixed(1)+'%</div><div>'+(ok?'비교한 한도 '+(lim*100)+'% <b>안쪽</b>이에요':'비교한 한도 '+(lim*100)+'%를 <b>넘어요</b>')+'</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>새 대출 월 상환액</td><td>'+BARO.won(mp)+'</td></tr><tr><td>새 대출 1년 상환액</td><td>'+BARO.won(ny)+'</td></tr><tr><td>기존 대출 1년 상환액</td><td>'+BARO.won(ex)+'</td></tr><tr><td>1년 총 원리금 ÷ 연 소득</td><td>'+BARO.won(ex+ny)+' ÷ '+BARO.won(inc)+'</td></tr><tr><td>한도 '+(lim*100)+'%에서 빌릴 수 있는 최대 금액</td><td>'+BARO.won(mx)+'</td></tr></table>'+
'<p>매달 얼마씩 갚게 되는지는 <a href="/apps/loan/">대출 이자 계산기</a>, 미리 갚을 때 수수료는 <a href="/apps/prepay/">중도상환수수료 계산기</a>로 이어서 보세요.</p>';
window._r='내 DSR '+(d*100).toFixed(1)+'% · 한도 '+(lim*100)+'%면 최대 '+BARO.won(mx)+' 대출 가능(단순 계산)';}
['inc','ex','la','lr','ly','lim'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="교육용 단순 계산이며 대출 권유나 승인 결과가 아닙니다. 실제 DSR은 스트레스 금리, 대출 종류별 만기 가정, 소득 인정 방식 등이 반영되어 달라집니다. DSR 규제 한도와 세부 기준은 금융위원회와 거래 은행에서 확인하세요.")

APPS["worktime"] = dict(title="근무시간 계산기", desc="요일별 출근·퇴근 시각과 쉬는 시간을 넣으면 하루·한 주 실제 근무시간 합계, 주 40시간을 넘은 연장 시간, 주 52시간 초과 여부를 바로 계산합니다. 밤샘 근무도 계산됩니다.", body=r"""
<style>#tbl input[type=time]{padding:8px 4px;font-size:14px}#tbl th,#tbl td{padding-left:3px;padding-right:3px}#tbl{table-layout:fixed;width:100%}#tbl input{width:100%;min-width:0}@media(max-width:480px){#tbl input::-webkit-calendar-picker-indicator{display:none}}</style>
<table id="tbl"><thead><tr><th style="width:10%">요일</th><th>출근</th><th>퇴근</th><th style="width:17%">휴게(분)</th></tr></thead><tbody></tbody></table>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var D=['월','화','수','목','금','토','일'],tb=$('tbl').tBodies[0];
tb.innerHTML=D.map(function(d,k){var on=k<5;return '<tr><td>'+d+'</td><td><input type="time" id="s'+k+'" value="'+(on?'09:00':'')+'" aria-label="'+d+'요일 출근"></td><td><input type="time" id="e'+k+'" value="'+(on?'18:00':'')+'" aria-label="'+d+'요일 퇴근"></td><td><input id="b'+k+'" inputmode="numeric" value="'+(on?'60':'0')+'" aria-label="'+d+'요일 휴게 분"></td></tr>'}).join('');
function mins(t){if(!t)return null;var p=t.split(':');return (+p[0])*60+(+p[1])}
function hm(m){m=Math.round(m);return Math.floor(m/60)+'시간'+(m%60?' '+(m%60)+'분':'')}
function calc(){var tot=0,rows='',days=0,warn='';
for(var k=0;k<7;k++){var s=mins($('s'+k).value),e=mins($('e'+k).value),b=Math.max(0,BARO.num($('b'+k).value));if(s===null||e===null)continue;var w=e-s;if(w<=0)w+=1440;w=Math.max(0,w-b);tot+=w;days++;
var need=w>=480?60:(w>=240?30:0);if(b<need)warn+=D[k]+'요일 ';rows+='<tr><td>'+D[k]+'</td><td>'+hm(w)+'</td></tr>';}
var ot=Math.max(0,tot-2400),o=$('out');
o.innerHTML='<div>이번 주 실제 근무시간 ('+days+'일)</div><div class="big">'+hm(tot)+'</div><div>주 40시간 넘은 연장 시간 <b>'+hm(ot)+'</b> · '+(tot>3120?'<b>주 52시간을 넘었어요</b>':'주 52시간 이내')+'</div>'+
'<table><tr><th>요일</th><th>근무시간(휴게 제외)</th></tr>'+rows+'</table>'+(warn?'<p>⚠️ '+warn+'은 일한 시간에 비해 휴게시간이 짧을 수 있어요. 휴게시간 기준은 고용노동부에서 확인하세요.</p>':'')+
'<p>연장·야간 근무 수당은 <a href="/apps/overtime/">연장·야간·휴일수당 계산기</a>, 주휴수당은 <a href="/apps/weeklypay/">주휴수당 계산기</a>로 이어서 계산해 보세요.</p>';
window._r='이번 주 근무 '+hm(tot)+(ot>0?' (연장 '+hm(ot)+')':'');}
tb.addEventListener('input',calc);calc();""", note="입력한 시각으로 근무시간을 더한 참고용 계산입니다. 연장근로·휴게시간·근로시간 한도 등 법적 판단은 근로계약과 고용노동부 안내를 확인하세요.")

APPS["excelfx"] = dict(title="엑셀 함수 만들기", desc="하고 싶은 일을 고르고 범위와 조건만 넣으면 SUMIFS·XLOOKUP·COUNTIFS·IFERROR 같은 엑셀·구글 시트 수식을 바로 만들어 주고 각 칸이 무슨 뜻인지 풀어 줍니다.", body=r"""
<div class="field"><label>무엇을 하고 싶나요?</label><div class="chips" id="goals"></div></div>
<div class="row2"><div class="field"><label for="ra">조건·찾을 범위</label><input id="ra" value="A2:A100"><small>예: 지역 이름이 있는 열</small></div>
<div class="field"><label for="rb">값(가져올·더할) 범위</label><input id="rb" value="C2:C100"><small>예: 매출 금액이 있는 열</small></div></div>
<div class="row2"><div class="field"><label for="cv">조건 값 또는 셀</label><input id="cv" value="서울"><small>글자는 그대로, 셀은 E2처럼</small></div>
<div class="field"><label for="c2">두 번째 칸(셀·자릿수 등)</label><input id="c2" value="B2"><small>날짜 끝·자릿수·합칠 범위 등에 사용</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var G=[['sum','조건 맞는 것 더하기'],['look','값 찾아오기'],['cnt','조건 맞는 개수'],['avg','조건 맞는 평균'],['dup','중복 찾기'],['days','두 날짜 사이 일수'],['join','여러 칸 글자 합치기'],['err','오류(#N/A) 숨기기'],['rank','순위 매기기'],['round','반올림']],cur='sum';
$('goals').innerHTML=G.map(function(g){return '<button type="button" class="chip" data-g="'+g[0]+'" aria-pressed="'+(g[0]===cur)+'">'+g[1]+'</button>'}).join('');
$('goals').onclick=function(e){var b=e.target.closest('button');if(!b)return;cur=b.dataset.g;[].forEach.call(this.children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
function q(v){v=v.trim();return /^\$?[A-Za-z]{1,3}\$?\d+$/.test(v)||/^-?\d+(\.\d+)?$/.test(v)?v:'"'+v.replace(/"/g,'""')+'"'}
function first(r){return r.split(':')[0].replace(/\$/g,'')}
function abs(r){return r.replace(/([A-Za-z]+)(\d+)/g,'$$$1$$$2')}
function calc(){var a=$('ra').value.trim()||'A2:A100',b=$('rb').value.trim()||'C2:C100',c=q($('cv').value||'서울'),c2=$('c2').value.trim()||'B2',f,ex,alt='';
if(cur==='sum'){f='=SUMIFS('+b+', '+a+', '+c+')';ex=a+' 중 '+c+'인 행만 골라 '+b+' 값을 더해요. 조건을 더 넣으려면 뒤에 ", 범위2, 조건2"를 이어 쓰세요.';}
else if(cur==='look'){f='=XLOOKUP('+c+', '+a+', '+b+', "없음")';ex=a+'에서 '+c+'를 찾아 같은 행의 '+b+' 값을 가져와요. 못 찾으면 "없음"을 보여 줘요.';alt='=IFERROR(INDEX('+b+', MATCH('+c+', '+a+', 0)), "없음")';}
else if(cur==='cnt'){f='=COUNTIFS('+a+', '+c+')';ex=a+' 중 '+c+'인 칸이 몇 개인지 세요.';}
else if(cur==='avg'){f='=AVERAGEIFS('+b+', '+a+', '+c+')';ex=a+' 중 '+c+'인 행의 '+b+' 평균이에요.';}
else if(cur==='dup'){f='=IF(COUNTIF('+abs(a)+', '+first(a)+')>1, "중복", "")';ex=first(a)+' 칸 옆에 넣고 아래로 끌어 채우면, '+a+' 안에 같은 값이 2번 이상 있을 때 "중복"이라고 표시해요.';}
else if(cur==='days'){f='='+c2+'-'+(/^[A-Za-z]+\d+$/.test($('cv').value.trim())?$('cv').value.trim():'A2');ex='끝 날짜('+c2+')에서 시작 날짜를 빼면 일수가 나와요. 셀 서식을 "숫자"로 바꾸세요. 개월 수는 아래 수식을 쓰세요.';alt='=DATEDIF(A2, '+c2+', "M")';}
else if(cur==='join'){f='=TEXTJOIN(", ", TRUE, '+a+')';ex=a+'의 글자를 쉼표로 이어 붙여요. 빈칸은 건너뛰어요.';alt='=A2&" "&B2';}
else if(cur==='err'){f='=IFERROR(VLOOKUP('+c+', '+a.replace(/:([A-Za-z]+)/,':'+(b.match(/^[A-Za-z]+/)||['C'])[0])+', 2, FALSE), 0)';ex='찾는 값이 없어서 #N/A가 날 때 0으로 바꿔 보여 줘요. 2는 범위의 몇 번째 열을 가져올지예요.';}
else if(cur==='rank'){f='=RANK.EQ('+first(b)+', '+abs(b)+', 0)';ex=first(b)+' 값이 '+b+' 안에서 몇 등인지 보여 줘요(0은 큰 값이 1등, 1은 작은 값이 1등).';alt='=RANK('+first(b)+', '+abs(b)+', 0)';}
else {var d=Math.round(BARO.num(c2));f='=ROUND('+first(b)+', '+d+')';ex=first(b)+' 값을 소수 '+d+'자리로 반올림해요. -3을 넣으면 천 원 단위로 반올림해요. 올림은 ROUNDUP, 내림은 ROUNDDOWN.';}
$('out').innerHTML='<div>완성된 수식</div><div class="big" style="font-size:20px;font-family:monospace;word-break:break-all">'+BARO.esc(f)+'</div><p>'+BARO.esc(ex)+'</p>'+(alt?'<p>다른 방법(옛 엑셀·호환용): <code style="word-break:break-all">'+BARO.esc(alt)+'</code></p>':'')+'<p>구글 시트에서도 같은 수식이 그대로 돼요(XLOOKUP·TEXTJOIN은 엑셀 2019/365 이상). 반복 업무 자체를 줄이려면 <a href="/apps/prompt/">업무 프롬프트 만들기</a>로 AI에게 맡겨 보세요.</p>';
window._r='엑셀 수식: '+f;}
['ra','rb','cv','c2'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="자주 쓰는 수식을 틀에 맞춰 만들어 주는 도구입니다. 범위와 조건이 실제 표와 맞는지, 결과를 몇 줄 직접 확인한 뒤 쓰세요.")

APPS["picker"] = dict(title="제비뽑기·조 나누기", desc="이름을 줄마다 넣고 당첨자 뽑기, 조 나누기, 발표 순서 정하기 중 하나를 고르면 공정한 무작위로 바로 결과를 냅니다. 당번·발표 순서·회식 메뉴 결정에 씁니다.", body=r"""
<div class="field"><label for="names">이름(한 줄에 한 명, 쉼표도 됨)</label><textarea id="names" rows="6">김민준
이서연
박지호
최수아
정도윤
강하은
윤시우
한지민</textarea></div>
<div class="field"><label>방식</label><div class="chips" id="mode"><button type="button" class="chip" data-m="pick" aria-pressed="true">당첨자 뽑기</button><button type="button" class="chip" data-m="team" aria-pressed="false">조 나누기</button><button type="button" class="chip" data-m="order" aria-pressed="false">순서 정하기</button></div></div>
<div class="row2"><div class="field"><label for="k">뽑을 사람 수 / 조 개수</label><input id="k" inputmode="numeric" value="2"></div>
<div class="field" style="display:flex;align-items:flex-end"><button type="button" class="btn navy" id="go" style="width:100%">🎲 다시 뽑기</button></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var mode='pick';
$('mode').onclick=function(e){var b=e.target.closest('button');if(!b)return;mode=b.dataset.m;[].forEach.call(this.children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
function rnd(n){var a=new Uint32Array(1);(window.crypto||window.msCrypto).getRandomValues(a);return a[0]%n}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
function calc(){var L=$('names').value.split(/[\n,]+/).map(function(s){return s.trim()}).filter(Boolean),k=Math.max(1,Math.round(BARO.num($('k').value))),o=$('out'),E=BARO.esc;
if(L.length<2){o.innerHTML='이름을 2명 이상 넣어 주세요.';window._r='';return;}
var s=shuffle(L),t=new Date(),stamp=t.getHours()+':'+('0'+t.getMinutes()).slice(-2)+':'+('0'+t.getSeconds()).slice(-2);
if(mode==='pick'){k=Math.min(k,L.length);var w=s.slice(0,k);o.innerHTML='<div>'+L.length+'명 중 '+k+'명 당첨</div><div class="big">🎉 '+w.map(E).join(', ')+'</div>';window._r='제비뽑기 당첨: '+w.join(', ')+' ('+L.length+'명 중)';}
else if(mode==='team'){k=Math.min(k,L.length);var T=[];for(var i=0;i<k;i++)T.push([]);s.forEach(function(x,i){T[i%k].push(x)});o.innerHTML='<div>'+L.length+'명을 '+k+'개 조로</div><div class="big">'+k+'개 조 완성</div><table><tr><th>조</th><th>구성원</th></tr>'+T.map(function(m,i){return '<tr><td>'+(i+1)+'조</td><td>'+m.map(E).join(', ')+'</td></tr>'}).join('')+'</table>';window._r='조 나누기 결과 — '+T.map(function(m,i){return (i+1)+'조: '+m.join(', ')}).join(' / ');}
else {o.innerHTML='<div>'+L.length+'명 순서</div><div class="big">1번 '+E(s[0])+'</div><table><tr><th>순서</th><th>이름</th></tr>'+s.map(function(x,i){return '<tr><td>'+(i+1)+'</td><td>'+E(x)+'</td></tr>'}).join('')+'</table>';window._r='순서 정하기: '+s.map(function(x,i){return (i+1)+'.'+x}).join(' ');}
o.innerHTML+='<p style="font-size:13px">뽑은 시각 '+stamp+' · 브라우저 보안 난수(crypto)로 섞었어요. 회의 시간은 <a href="/apps/pomodoro/">뽀모도로 타이머</a>로 관리해 보세요.</p>';}
$('go').onclick=calc;$('k').addEventListener('change',calc);calc();""", note="결과는 버튼을 누를 때마다 새로 섞입니다. 상품·금전이 걸린 공식 추첨에는 참가자 모두가 보는 앞에서 진행하고 기록을 남기세요.")

APPS["engage"] = dict(title="SNS 참여율 계산기", desc="인스타그램·유튜브·틱톡 게시물의 좋아요·댓글·저장·공유 수와 팔로워·도달 수를 넣으면 참여율(ER)을 계산하고 흔히 쓰는 기준으로 어느 수준인지 알려 줍니다. 협찬 단가 협상 자료로 씁니다.", body=r"""
<div class="row2"><div class="field"><label for="fol">팔로워·구독자 수</label><input id="fol" inputmode="numeric" value="12,000"></div>
<div class="field"><label for="rea">도달(조회) 수 <small>(모르면 0)</small></label><input id="rea" inputmode="numeric" value="5,000"></div></div>
<div class="row2"><div class="field"><label for="lk">좋아요</label><input id="lk" inputmode="numeric" value="450"></div>
<div class="field"><label for="cm">댓글</label><input id="cm" inputmode="numeric" value="35"></div></div>
<div class="row2"><div class="field"><label for="sv">저장</label><input id="sv" inputmode="numeric" value="60"></div>
<div class="field"><label for="sh">공유</label><input id="sh" inputmode="numeric" value="20"></div></div>
<div class="field"><label for="np">평균을 낸 게시물 수 <small>(위 숫자가 여러 게시물 합계면)</small></label><input id="np" inputmode="numeric" value="1"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function n(i){return Math.max(0,BARO.num($(i).value))}
function lv(e){return e>=6?['🔥 매우 좋음','팬이 적극적으로 반응하는 계정이에요']:e>=3?['👍 좋음','평균보다 반응이 좋은 편이에요']:e>=1?['🙂 보통','제목·첫 장면·질문형 문구로 반응을 끌어올려 보세요']:['🧊 낮음','팔로워 수보다 반응이 적어요. 주제를 좁혀 보세요']}
function calc(){var F=n('fol'),R=n('rea'),P=Math.max(1,Math.round(n('np'))),I=(n('lk')+n('cm')+n('sv')+n('sh'))/P,o=$('out');
if(F<=0){o.innerHTML='팔로워 수를 넣어 주세요.';window._r='';return;}
var ef=I/F*100,er=R>0?I/(R/P)*100:null,L=lv(ef),deep=(n('cm')+n('sv')+n('sh'))/P;
o.innerHTML='<div>팔로워 기준 참여율</div><div class="big">'+ef.toFixed(2)+'% '+L[0]+'</div><div>'+L[1]+'</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>게시물당 반응 수</td><td>'+Math.round(I).toLocaleString('ko-KR')+'</td></tr>'+(er!==null?'<tr><td>도달 기준 참여율</td><td>'+er.toFixed(2)+'%</td></tr>':'')+'<tr><td>깊은 반응(댓글·저장·공유) 비중</td><td>'+(I?(deep/I*100).toFixed(1):0)+'%</td></tr></table>'+
'<p>참고 기준(흔히 쓰는 어림값): 1% 미만 낮음 · 1~3% 보통 · 3~6% 좋음 · 6% 이상 매우 좋음. 플랫폼·팔로워 규모마다 평균이 달라요.</p><p>반응을 늘릴 문구는 <a href="/apps/hashtag/">해시태그 만들기</a>, <a href="/apps/shorts/">쇼츠 제목 10개 만들기</a>로 이어서 준비해 보세요.</p>';
window._r='내 SNS 참여율 '+ef.toFixed(2)+'% — '+L[0];}
['fol','rea','lk','cm','sv','sh','np'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="참여율 = (좋아요+댓글+저장+공유) ÷ 팔로워(또는 도달) × 100으로 계산한 참고 지표입니다. 등급 기준은 업계에서 흔히 쓰는 어림값이며 플랫폼 공식 기준이 아닙니다.")

APPS["pressrelease"] = dict(title="보도자료 초안 만들기", desc="회사 이름, 발표할 내용, 핵심 숫자, 대표 한마디, 문의처만 채우면 기자가 읽는 순서(제목-부제-리드-본문-인용-회사 소개-문의)대로 보도자료 초안을 완성해 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="co">회사·기관 이름</label><input id="co" value="바로푸드"></div>
<div class="field"><label for="dt">배포 날짜</label><input id="dt" type="date"></div></div>
<div class="field"><label for="what">무엇을 발표하나요? (한 문장)</label><input id="what" value="동네 반찬가게 전용 AI 주문 비서 '반찬콜' 출시"></div>
<div class="row2"><div class="field"><label for="num">핵심 숫자</label><input id="num" value="시범 운영 3개월 동안 주문 처리 시간 60% 단축"></div>
<div class="field"><label for="who">누구를 위해서</label><input id="who" value="직원 1~3명 반찬가게 사장님"></div></div>
<div class="field"><label for="why">왜 중요한가요? (문제와 해결)</label><textarea id="why" rows="3">바쁜 저녁 시간마다 전화 주문을 놓치던 문제를, AI가 전화·문자 주문을 받아 정리해 주는 방식으로 해결했다.</textarea></div>
<div class="row2"><div class="field"><label for="ceo">대표 이름·직함</label><input id="ceo" value="홍길동 대표"></div>
<div class="field"><label for="qt">대표 한마디</label><input id="qt" value="사장님이 음식에만 집중할 수 있게 돕겠다"></div></div>
<div class="row2"><div class="field"><label for="plan">앞으로 계획·이용 방법</label><input id="plan" value="내년 상반기 전국 500개 매장으로 확대할 계획이다"></div>
<div class="field"><label for="ct">문의처</label><input id="ct" value="홍보팀 김홍보 010-0000-0000 press@example.com"></div></div>
<div class="field"><label for="about">회사 소개(한두 문장)</label><input id="about" value="바로푸드는 2023년 설립된 소상공인 전용 주문 자동화 기업이다."></div>
<div class="result" id="out" aria-live="polite" style="white-space:pre-wrap"></div>""", js=r"""
var d=new Date();$('dt').value=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
var F=['co','dt','what','num','who','why','ceo','qt','plan','ct','about'];function v(i){return $(i).value.trim()}
function jo(w,a,b){var c=(w||'').trim().slice(-1).charCodeAt(0);if(c>=0xAC00&&c<=0xD7A3)return w+((c-0xAC00)%28?a:b);return w+a+'('+b+')';}
function calc(){var co=v('co')||'(회사명)',w=v('what')||'(발표 내용)',num=v('num'),dt=v('dt'),dd=dt?dt.split('-'):null,ds=dd?dd[0]+'년 '+(+dd[1])+'월 '+(+dd[2])+'일':'',ceo=v('ceo')||'대표',
title=co+', '+w,sub=num?num:'',lead=co+'(대표 '+(ceo.replace(/\s*대표$/,'')||'○○○')+')'+jo(co,'이','가').slice(co.length)+' '+ds+' '+w+' 소식을 발표했다.'+(v('who')?' 이번 발표는 '+jo(v('who'),'을','를')+' 위한 것이다.':''),
t='[보도자료] '+(ds?ds+' 배포 · 즉시 보도 가능':'')+'\n\n'+title+'\n'+(sub?'— '+sub+'\n':'')+'\n'+lead+'\n\n'+(v('why')?v('why')+'\n\n':'')+(num?jo(co,'은','는')+' '+num+'의 성과를 거뒀다.\n\n':'')+(v('qt')?jo(ceo,'은','는')+' "'+v('qt').replace(/[."]+$/,'')+'"라고 말했다.\n\n':'')+(v('plan')?jo(co,'은','는')+' '+v('plan')+'\n\n':'')+'■ 회사 소개\n'+(v('about')||co+' 소개 문장을 넣어 주세요.')+'\n\n■ 문의\n'+(v('ct')||'(담당자·연락처)')+'\n\n###',
len=title.length;
$('out').innerHTML='<b>제목 '+len+'자</b> '+(len>45?'— 40자 안팎으로 줄이면 포털 제목에서 잘리지 않아요.':'— 길이 적당해요.')+'\n\n'+BARO.esc(t)+'\n\n<span style="font-size:14px">제목은 <a href="/apps/headline/">보도자료 제목 점검기</a>로 점수를 받아 보세요.</span>';
window._r=title;window._full=t;}
F.forEach(function(x){$(x).addEventListener('input',calc)});calc();
var cb=$('copyBtn');if(cb)cb.addEventListener('click',function(e){e.stopImmediatePropagation();BARO.copy(window._full)},true);""", note="입력한 내용으로 문장을 이어 붙인 초안입니다. 사실관계·숫자·인용문은 배포 전에 반드시 확인하고, 문장은 회사 상황에 맞게 다듬어 쓰세요.")

APPS["bep"] = dict(title="손익분기점 계산기", desc="한 달 고정비, 상품 하나의 판매가와 변동비(재료비·수수료)를 넣으면 본전을 넘기기 위한 월 판매 수량·매출, 하루에 팔아야 할 개수, 목표 이익을 내기 위한 판매량을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="fx">한 달 고정비(원)</label><input id="fx" inputmode="numeric" value="8,000,000"><small>임대료·인건비·관리비·대출이자 등</small></div>
<div class="field"><label for="pr">판매가(객단가, 원)</label><input id="pr" inputmode="numeric" value="15,000"></div></div>
<div class="row2"><div class="field"><label for="vc">하나당 변동비(원)</label><input id="vc" inputmode="numeric" value="6,000"><small>재료비·포장비·카드·배달 수수료 등</small></div>
<div class="field"><label for="dy">한 달 영업일(일)</label><input id="dy" inputmode="numeric" value="26"></div></div>
<div class="row2"><div class="field"><label for="tp">목표 월 이익(원)</label><input id="tp" inputmode="numeric" value="3,000,000"></div>
<div class="field"><label for="cur">지금 하루 판매량(개, 선택)</label><input id="cur" inputmode="numeric" value="30"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function n(i){return Math.max(0,BARO.num($(i).value))}
function calc(){var fx=n('fx'),p=n('pr'),vc=n('vc'),dy=Math.max(1,Math.round(n('dy'))),tp=n('tp'),cur=n('cur'),cm=p-vc,o=$('out');
if(cm<=0){o.innerHTML='판매가가 변동비보다 커야 남는 돈이 생겨요. 가격이나 원가를 다시 확인해 주세요.';window._r='';return;}
var q=Math.ceil(fx/cm),qd=Math.ceil(q/dy),qt=Math.ceil((fx+tp)/cm),qtd=Math.ceil(qt/dy),cr=cm/p*100,prof=cur*dy*cm-fx;
o.innerHTML='<div>한 달 손익분기 판매량</div><div class="big">'+q.toLocaleString('ko-KR')+'개 (하루 '+qd+'개)</div><div>손익분기 매출 '+BARO.won(fx/cr*100)+' · 하나 팔 때 남는 돈(공헌이익) '+BARO.won(cm)+' ('+cr.toFixed(1)+'%)</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>목표 이익 '+BARO.won(tp)+' 내려면</td><td>월 '+qt.toLocaleString('ko-KR')+'개 · 하루 '+qtd+'개</td></tr>'+(cur>0?'<tr><td>지금 하루 '+cur+'개 팔면 월 이익</td><td>'+(prof<0?'−'+BARO.won(-prof)+' (적자)':BARO.won(prof))+'</td></tr>':'')+'<tr><td>판매가 10% 올리면 하루</td><td>'+Math.ceil(fx/(p*1.1-vc)/dy)+'개</td></tr><tr><td>변동비 10% 줄이면 하루</td><td>'+Math.ceil(fx/(p-vc*0.9)/dy)+'개</td></tr></table>'+
'<p>상품별 마진은 <a href="/apps/margin/">1인 사업 마진 계산기</a>, 가게 열 때 드는 돈은 <a href="/apps/startcost/">가게 창업 비용 계산기</a>로 이어서 보세요.</p>';
window._r='손익분기점: 한 달 '+q.toLocaleString('ko-KR')+'개, 하루 '+qd+'개 팔아야 본전';}
['fx','pr','vc','dy','tp','cur'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="한 가지 상품(또는 평균 객단가) 기준의 단순 계산이며 세금은 넣지 않았습니다. 사업 성공이나 수익을 보장하지 않으며, 실제 계획은 세무사·전문가와 함께 점검하세요.")

APPS["rentyield"] = dict(title="임대 수익률 계산기", desc="상가·오피스텔·원룸의 매입가와 부대비용, 보증금·월세, 대출 금액과 금리, 1년 관리비·공실 비용을 넣으면 실제 내 돈 대비 연 수익률과 월 순수익, 대출 없이 샀을 때 수익률을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="pp">매입가(원)</label><input id="pp" inputmode="numeric" value="300,000,000"></div>
<div class="field"><label for="ac">취득세·중개보수 등 부대비용(원)</label><input id="ac" inputmode="numeric" value="12,000,000"><small>세율은 위택스·세무서에서 확인</small></div></div>
<div class="row2"><div class="field"><label for="dep">받는 보증금(원)</label><input id="dep" inputmode="numeric" value="20,000,000"></div>
<div class="field"><label for="mr">받는 월세(원)</label><input id="mr" inputmode="numeric" value="1,200,000"></div></div>
<div class="row2"><div class="field"><label for="loan">대출 금액(원)</label><input id="loan" inputmode="numeric" value="150,000,000"></div>
<div class="field"><label for="lr">대출 연 금리(%)</label><input id="lr" inputmode="decimal" value="4.5"><small>이자만 계산</small></div></div>
<div class="field"><label for="oc">1년 관리·수선·공실 비용(원)</label><input id="oc" inputmode="numeric" value="1,200,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function n(i){return Math.max(0,BARO.num($(i).value))}
function calc(){var pp=n('pp'),ac=n('ac'),dep=n('dep'),mr=n('mr'),L=n('loan'),lr=n('lr')/100,oc=n('oc'),rent=mr*12,int=L*lr,net=rent-int-oc,eq=pp+ac-dep-L,base=pp+ac-dep,y0=base>0?(rent-oc)/base*100:0,o=$('out');
if(eq<=0){o.innerHTML='보증금과 대출이 매입 비용보다 커서 내 돈이 0원 이하예요. 금액을 다시 확인해 주세요.';window._r='';return;}
var y=net/eq*100,gross=pp>0?rent/pp*100:0;
o.innerHTML='<div>실제 내 돈 대비 연 수익률</div><div class="big">'+y.toFixed(2)+'%</div><div>월 순수익 '+(net<0?'−'+BARO.won(-net/12):BARO.won(net/12))+' · 실제 투자한 내 돈 '+BARO.won(eq)+'</div>'+
'<table><tr><th>항목</th><th>1년 금액</th></tr><tr><td>월세 수입</td><td>'+BARO.won(rent)+'</td></tr><tr><td>대출 이자</td><td>−'+BARO.won(int)+'</td></tr><tr><td>관리·수선·공실</td><td>−'+BARO.won(oc)+'</td></tr><tr><td>순수익(세전)</td><td>'+BARO.won(net)+'</td></tr><tr><td>표면 수익률(월세÷매입가)</td><td>'+gross.toFixed(2)+'%</td></tr><tr><td>대출 없이 샀을 때 수익률</td><td>'+y0.toFixed(2)+'%</td></tr></table>'+
(y<y0?'<p>대출 금리가 임대 수익률보다 높아서 대출을 쓰면 오히려 수익률이 낮아져요.</p>':'<p>대출 금리가 임대 수익률보다 낮아서 대출을 쓰면 내 돈 대비 수익률이 올라가요(금리가 오르면 반대가 될 수 있어요).</p>')+
'<p>매달 대출 상환액은 <a href="/apps/loan/">대출 이자 계산기</a>, 계약할 때 복비는 <a href="/apps/brokerfee/">부동산 중개수수료 계산기</a>로 확인해 보세요.</p>';
window._r='임대 수익률 연 '+y.toFixed(2)+'% (월 순수익 '+BARO.won(net/12)+', 세전)';}
['pp','ac','dep','mr','loan','lr','oc'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="교육용 단순 계산이며 투자 권유가 아닙니다. 임대소득세·재산세·종합부동산세, 원금 상환, 시세 변동은 넣지 않았습니다. 취득세 등 세율과 과세 기준은 위택스·국세청·세무 전문가에게 확인하세요.")

APPS["cgtax"] = dict(title="부동산 양도소득세 계산기", desc="집·토지·상가를 판 금액과 산 금액, 필요경비, 보유 기간을 넣으면 장기보유특별공제와 기본공제 250만 원을 빼고 2026년 세율로 양도소득세와 지방소득세를 계산합니다.", body=r"""
<div class="field"><label for="kind">판 자산</label><select id="kind"><option value="h">주택·조합원입주권·분양권</option><option value="o">토지·건물·상가 등</option></select><small>1세대 1주택 비과세(양도가액 12억 원 이하)에 해당하면 세금이 없거나 크게 줄어요. 이 계산기는 과세되는 경우를 계산합니다.</small></div>
<div class="row2"><div class="field"><label for="S">판 금액(양도가액, 원)</label><input id="S" inputmode="numeric" value="700,000,000"></div>
<div class="field"><label for="B">산 금액(취득가액, 원)</label><input id="B" inputmode="numeric" value="450,000,000"></div></div>
<div class="row2"><div class="field"><label for="F">필요경비(원)</label><input id="F" inputmode="numeric" value="20,000,000"><small>취득세·중개수수료·확장 공사비 등 증빙 있는 비용</small></div>
<div class="field"><label for="H">보유 기간(만 년)</label><input id="H" inputmode="decimal" value="8"><small>산 날(잔금일)부터 판 날까지</small></div></div>
<div class="field"><label><input type="checkbox" id="U"> 올해 다른 자산을 팔아 기본공제 250만 원을 이미 썼어요</label></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var BR=[[14e6,0.06,0],[5e7,0.15,1260000],[88e6,0.24,5760000],[15e7,0.35,15440000],[3e8,0.38,19940000],[5e8,0.40,25940000],[1e9,0.42,35940000],[Infinity,0.45,65940000]];
function prog(x){for(var k=0;k<BR.length;k++){if(x<=BR[k][0])return [x*BR[k][1]-BR[k][2],BR[k][1]];}}
function calc(){var h=$('kind').value==='h',S=BARO.num($('S').value),B=BARO.num($('B').value),F=BARO.num($('F').value),H=BARO.num($('H').value),used=$('U').checked,o=$('out');
var gain=S-B-F;if(gain<=0){o.innerHTML='<div>양도차익이 없어요(손실 '+BARO.won(-gain)+')</div><div class="big">낼 세금 0원</div>';window._r='부동산 양도세 0원 (양도차익 없음)';return;}
var yrs=Math.floor(H),lr=yrs>=3?Math.min(yrs*0.02,0.30):0,ltd=Math.floor(gain*lr),inc=gain-ltd,bd=used?0:Math.min(2500000,inc),base=Math.max(0,inc-bd),rt,tax,lab;
if(H<1){rt=h?0.7:0.5;tax=base*rt;lab='단기 보유 '+(rt*100)+'%';}else if(H<2){rt=h?0.6:0.4;tax=base*rt;lab='단기 보유 '+(rt*100)+'%';}else{var p=prog(base);tax=p[0];rt=p[1];lab='기본세율(최고 구간 '+Math.round(rt*100)+'%)';}
tax=Math.floor(Math.max(0,tax)/10)*10;var lt=Math.floor(tax*0.1/10)*10,tot=tax+lt;
o.innerHTML='<div>내야 할 양도소득세(지방소득세 포함)</div><div class="big">'+BARO.won(tot)+'</div><div>양도차익 '+BARO.won(gain)+'의 약 '+(gain?(tot/gain*100).toFixed(1):0)+'% · 남는 돈 '+BARO.won(gain-tot)+'</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>양도가액</td><td>'+BARO.won(S)+'</td></tr><tr><td>취득가액</td><td>−'+BARO.won(B)+'</td></tr><tr><td>필요경비</td><td>−'+BARO.won(F)+'</td></tr><tr><td>양도차익</td><td>'+BARO.won(gain)+'</td></tr><tr><td>장기보유특별공제 '+Math.round(lr*100)+'%</td><td>−'+BARO.won(ltd)+'</td></tr><tr><td>기본공제</td><td>−'+BARO.won(bd)+'</td></tr><tr><td>과세표준</td><td>'+BARO.won(base)+'</td></tr><tr><td>양도소득세 ('+lab+')</td><td>'+BARO.won(tax)+'</td></tr><tr><td>지방소득세 10%</td><td>'+BARO.won(lt)+'</td></tr></table>'+
(yrs<3?'<p>3년 이상 보유하면 장기보유특별공제(1년에 2%, 최대 30%)를 받아요.</p>':yrs<15?'<p>'+(15-yrs)+'년 더 보유하면 공제율이 최대 30%까지 올라가요.</p>':'')+
'<p>해외주식을 팔았다면 <a href="/apps/ustax/">해외주식 양도세 계산기</a>, 중개보수는 <a href="/apps/brokerfee/">중개수수료 계산기</a>로 이어서 계산하세요.</p>';
window._r='부동산 양도세 예상 '+BARO.won(tot)+' (양도차익 '+BARO.won(gain)+', 보유 '+H+'년)';}
['kind','S','B','F','H','U'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="교육·정보 제공용 추정 계산기이며 세무 자문이 아닙니다. 2026년 현행 소득세법 기본세율(6~45%), 단기 보유 세율(주택 1년 미만 70%·2년 미만 60%, 그 밖의 부동산 50%·40%), 일반 장기보유특별공제(3년 이상 연 2%, 최대 30%), 기본공제 연 250만 원을 적용했습니다. 1세대 1주택 비과세·고가주택 특례(최대 80% 공제), 다주택·비사업용 토지 중과, 미등기 양도, 2026년 세제개편안(국회 통과·시행 전)은 반영하지 않았습니다. 신고 전에는 국세청 홈택스 모의계산이나 세무 전문가에게 확인하세요.")

APPS["fx"] = dict(title="환율·환전 수수료 계산기", desc="달러·엔·유로 등 금액을 원화로, 원화를 외화로 바꾸고, 은행 환전 수수료(스프레드)와 환율 우대율을 넣으면 실제로 받는 금액과 아끼는 돈을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="cur">통화</label><select id="cur"><option value="USD|1|달러">미국 달러(USD)</option><option value="JPY|100|엔">일본 엔(JPY, 100엔 기준)</option><option value="EUR|1|유로">유로(EUR)</option><option value="CNY|1|위안">중국 위안(CNY)</option><option value="GBP|1|파운드">영국 파운드(GBP)</option><option value="VND|100|동">베트남 동(VND, 100동 기준)</option><option value="THB|1|바트">태국 바트(THB)</option></select></div>
<div class="field"><label for="R">매매기준율(원)</label><input id="R" inputmode="decimal" placeholder="예: 은행 고시 환율"><small>은행·포털에서 오늘 고시 환율을 확인해 넣으세요. 엔·동은 100단위 환율</small></div></div>
<div class="row2"><div class="field"><label for="dir">무엇을 하나요</label><select id="dir"><option value="buy">원화로 외화 사기(여행 환전)</option><option value="sell">외화를 원화로 팔기</option></select></div>
<div class="field"><label for="A">금액</label><input id="A" inputmode="decimal" value="1,000"><small id="AU">사려는 외화 금액</small></div></div>
<div class="row2"><div class="field"><label for="SP">환전 수수료율(스프레드, %)</label><input id="SP" inputmode="decimal" value="1.75"><small>은행·통화·현찰/송금마다 다릅니다. 은행 고시표의 '현찰 살 때'와 기준율 차이로 확인</small></div>
<div class="field"><label for="PR">환율 우대율(%)</label><input id="PR" inputmode="decimal" value="50"><small>앱 환전·주거래 우대 쿠폰 등</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var c=$('cur').value.split('|'),code=c[0],unit=+c[1],nm=c[2],R=BARO.num($('R').value),buy=$('dir').value==='buy',A=BARO.num($('A').value),sp=BARO.num($('SP').value)/100,pr=Math.min(100,Math.max(0,BARO.num($('PR').value)))/100,o=$('out');
$('AU').textContent=buy?'사려는 외화 금액('+code+')':'팔려는 외화 금액('+code+')';
if(R<=0){o.innerHTML='<div>오늘의 매매기준율을 넣으면 바로 계산해요.</div>';window._r='';return;}
var eff=sp*(1-pr),rate=buy?R*(1+eff):R*(1-eff),noP=buy?R*(1+sp):R*(1-sp),krw=A/unit*rate,krw0=A/unit*noP,base=A/unit*R,save=Math.abs(krw0-krw),fee=Math.abs(krw-base);
o.innerHTML='<div>'+(buy?'필요한 원화':'받는 원화')+'</div><div class="big">'+BARO.won(krw)+'</div><div>'+A.toLocaleString('ko-KR')+' '+nm+' · 적용 환율 '+rate.toFixed(2)+'원'+(unit>1?' (100'+nm+')':'')+'</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>매매기준율로 계산</td><td>'+BARO.won(base)+'</td></tr><tr><td>실제 낸 환전 수수료</td><td>'+BARO.won(fee)+'</td></tr><tr><td>우대 없이 했다면</td><td>'+BARO.won(krw0)+'</td></tr><tr><td>우대로 아낀 돈</td><td>'+BARO.won(save)+'</td></tr></table>'+
'<p>수수료율 '+(sp*100).toFixed(2)+'% 중 '+Math.round(pr*100)+'%를 우대받아 실제 수수료율은 '+(eff*100).toFixed(2)+'%예요.</p><p>해외주식 수익의 세금은 <a href="/apps/ustax/">해외주식 양도세 계산기</a>에서 볼 수 있어요.</p>';
window._r=A.toLocaleString('ko-KR')+' '+nm+' 환전 '+BARO.won(krw)+' (우대로 '+BARO.won(save)+' 절약)';}
['cur','R','dir','A','SP','PR'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="정보 제공용 계산기이며 환율 전망이나 투자 권유가 아닙니다. 환율은 실시간으로 바뀌므로 거래하는 은행·증권사의 고시 환율과 수수료율을 넣어 계산하세요. 현찰·송금·카드 결제는 적용 환율이 서로 다릅니다.")

APPS["annuity"] = dict(title="연금 수령액 계산기", desc="모은 노후 자금(연금저축·IRP·퇴직금 등)과 운용 수익률, 받을 기간을 넣으면 매달 받을 수 있는 금액을, 원하는 월 수령액을 넣으면 그 돈이 몇 년 버티는지 계산하고 나이별 연금소득세도 반영합니다.", body=r"""
<div class="row2"><div class="field"><label for="P">연금 받기 시작할 때 모인 돈(원)</label><input id="P" inputmode="numeric" value="300,000,000"></div>
<div class="field"><label for="r">받는 동안 연 수익률(%)</label><input id="r" inputmode="decimal" value="3"><small>예금 위주면 낮게, 투자형이면 조금 높게</small></div></div>
<div class="row2"><div class="field"><label for="N">몇 년 동안 나눠 받을까요(년)</label><input id="N" inputmode="numeric" value="20"></div>
<div class="field"><label for="W">또는 매달 받고 싶은 돈(세전, 원)</label><input id="W" inputmode="numeric" value="2,000,000"></div></div>
<div class="field"><label for="age">연금 받기 시작하는 나이</label><select id="age"><option value="0.055">55~69세 (연금소득세 5.5%)</option><option value="0.044">70~79세 (4.4%)</option><option value="0.033">80세 이상 (3.3%)</option><option value="0">세금 없음(일반 예금 등)</option></select><small>연금저축·IRP를 연금으로 받을 때의 세율</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var P=BARO.num($('P').value),i=BARO.num($('r').value)/100/12,N=Math.round(BARO.num($('N').value)),n=N*12,W=BARO.num($('W').value),t=+$('age').value,o=$('out');
if(P<=0||N<=0){o.innerHTML='모인 돈과 받을 기간을 넣어 주세요.';window._r='';return;}
var m=i?P*i/(1-Math.pow(1+i,-n)):P/n,net=m*(1-t),yrsTxt,yrs=null;
if(W>0){if(i&&P*i>=W){yrsTxt='원금이 줄지 않아 <b>평생</b> 받을 수 있어요(이자만으로 충당)';}else{var k=i?-Math.log(1-P*i/W)/Math.log(1+i):P/W;yrs=k/12;yrsTxt='약 <b>'+Math.floor(yrs)+'년 '+Math.round((yrs-Math.floor(yrs))*12)+'개월</b> 동안 받을 수 있어요';}}
var tot=m*n,yr=m*12;
o.innerHTML='<div>'+N+'년 동안 매달 받는 돈(세후)</div><div class="big">'+BARO.won(net)+'</div><div>세전 '+BARO.won(m)+' · '+N+'년 합계 '+BARO.won(tot)+' (불어난 이자 '+BARO.won(tot-P)+')</div>'+
(W>0?'<div style="margin-top:8px">매달 '+BARO.won(W)+'씩 받으면 '+yrsTxt+'.</div>':'')+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>연간 수령액(세전)</td><td>'+BARO.won(yr)+'</td></tr><tr><td>연금소득세율</td><td>'+(t*100).toFixed(1)+'%</td></tr><tr><td>매달 세금</td><td>'+BARO.won(m*t)+'</td></tr></table>'+
(t>0&&yr>15000000?'<p>사적연금(연금저축·IRP) 수령액이 1년에 1,500만 원을 넘으면 종합과세나 16.5% 분리과세를 골라야 해요. 나눠 받는 기간을 늘리면 1,500만 원 아래로 맞출 수 있어요.</p>':'')+
'<p>은퇴까지 얼마를 모아야 하는지는 <a href="/apps/fire/">은퇴 자금 계산기</a>, 물가 영향은 <a href="/apps/inflation/">돈의 가치 계산기</a>로 이어서 보세요.</p>';
window._r='노후 자금 '+BARO.won(P)+' → '+N+'년간 매달 '+BARO.won(net)+'(세후)'+(yrs?' / 월 '+BARO.won(W)+'이면 '+Math.floor(yrs)+'년':'');}
['P','r','N','W','age'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="교육용 계산 예시이며 투자 권유가 아닙니다. 매달 말 같은 금액을 받고 수익률이 일정하다고 가정했고, 물가상승과 수수료는 넣지 않았습니다. 연금소득세율(55~69세 5.5%, 70~79세 4.4%, 80세 이상 3.3%, 지방세 포함)은 연금저축·IRP를 연금으로 받는 경우이며, 회사 퇴직금 재원 부분은 퇴직소득세 기준으로 따로 과세됩니다. 국민연금 예상액은 국민연금공단 '내 연금 알아보기'에서 확인하세요.")

APPS["stockpl"] = dict(title="주식 매매 손익 계산기", desc="매수가·매도가·수량과 증권사 수수료, 증권거래세를 넣으면 실제로 손에 남는 돈과 수익률, 수수료·세금까지 빼고 본전이 되는 매도가, 목표 수익률을 내려면 얼마에 팔아야 하는지 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="B">매수가(1주, 원)</label><input id="B" inputmode="numeric" value="50,000"></div>
<div class="field"><label for="Q">수량(주)</label><input id="Q" inputmode="numeric" value="100"></div></div>
<div class="row2"><div class="field"><label for="S">매도가(1주, 원)</label><input id="S" inputmode="numeric" value="55,000"></div>
<div class="field"><label for="TG">목표 수익률(%)</label><input id="TG" inputmode="decimal" value="10"></div></div>
<div class="row2"><div class="field"><label for="FB">매수 수수료(%)</label><input id="FB" inputmode="decimal" value="0.015"><small>증권사·이벤트마다 다릅니다</small></div>
<div class="field"><label for="FS">매도 수수료(%)</label><input id="FS" inputmode="decimal" value="0.015"></div></div>
<div class="field"><label for="TX">증권거래세(%, 팔 때만)</label><input id="TX" inputmode="decimal" value="0.20"><small>국내 상장주식 매도 시. 세율은 바뀔 수 있으니 증권사 앱의 체결 내역에서 확인하세요</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var B=BARO.num($('B').value),Q=BARO.num($('Q').value),S=BARO.num($('S').value),tg=BARO.num($('TG').value)/100,fb=BARO.num($('FB').value)/100,fs=BARO.num($('FS').value)/100,tx=BARO.num($('TX').value)/100,o=$('out');
if(B<=0||Q<=0){o.innerHTML='매수가와 수량을 넣어 주세요.';window._r='';return;}
var ba=B*Q,bf=ba*fb,sa=S*Q,sf=sa*fs,st=sa*tx,cost=ba+bf,net=sa-sf-st-cost,rt=net/cost*100,k=1-fs-tx,be=B*(1+fb)/k,tp=B*(1+fb)*(1+tg)/k;
o.innerHTML='<div>'+(net>=0?'실제로 남는 돈':'실제 손실')+'</div><div class="big">'+(net>=0?'+':'')+BARO.won(net)+'</div><div>수익률 '+(rt>=0?'+':'')+rt.toFixed(2)+'% · 수수료·세금 합계 '+BARO.won(bf+sf+st)+'</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>산 금액</td><td>'+BARO.won(ba)+'</td></tr><tr><td>매수 수수료</td><td>'+BARO.won(bf)+'</td></tr><tr><td>판 금액</td><td>'+BARO.won(sa)+'</td></tr><tr><td>매도 수수료</td><td>'+BARO.won(sf)+'</td></tr><tr><td>증권거래세</td><td>'+BARO.won(st)+'</td></tr><tr><td>본전 매도가(1주)</td><td>'+BARO.won(Math.ceil(be))+'</td></tr><tr><td>목표 '+(tg*100).toFixed(1)+'% 매도가(1주)</td><td>'+BARO.won(Math.ceil(tp))+'</td></tr></table>'+
'<p>값이 '+BARO.won(Math.ceil(be))+' 이상이어야 수수료·세금을 빼고 손해가 없어요. 여러 번 나눠 샀다면 <a href="/apps/avgprice/">물타기 평단 계산기</a>로 평균 단가를 먼저 구해 넣으세요.</p>';
window._r=(net>=0?'+':'')+BARO.won(net)+' ('+rt.toFixed(2)+'%) — 수수료·세금 빼고 실제 남은 돈';}
['B','Q','S','TG','FB','FS','TX'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="교육용 계산 예시이며 특정 종목의 매매나 투자를 권유하지 않습니다. 국내 상장주식을 원화로 사고판 경우를 가정했고, 대주주 양도소득세·해외주식 세금·유관기관 수수료 등은 넣지 않았습니다. 실제 금액은 증권사 체결·잔고 내역을 기준으로 확인하세요.")

APPS["cardded"] = dict(title="신용카드 소득공제 계산기", desc="총급여와 1년 동안 쓴 신용카드·체크카드·현금영수증·전통시장·대중교통·문화비를 넣으면 연말정산 카드 소득공제 금액과 줄어드는 세금, 공제가 시작되는 최소 사용액(총급여 25%)을 계산합니다.", body=r"""
<div class="field"><label for="G">총급여(연봉, 비과세 제외, 원)</label><input id="G" inputmode="numeric" value="50,000,000"></div>
<div class="row2"><div class="field"><label for="C">신용카드(원)</label><input id="C" inputmode="numeric" value="15,000,000"></div>
<div class="field"><label for="D">체크카드·현금영수증(원)</label><input id="D" inputmode="numeric" value="5,000,000"></div></div>
<div class="row2"><div class="field"><label for="M">전통시장(원)</label><input id="M" inputmode="numeric" value="1,000,000"></div>
<div class="field"><label for="T">대중교통(원)</label><input id="T" inputmode="numeric" value="1,000,000"></div></div>
<div class="row2"><div class="field"><label for="K">도서·공연·박물관·영화 등(원)</label><input id="K" inputmode="numeric" value="500,000"><small>총급여 7,000만 원 이하만 따로 공제</small></div>
<div class="field"><label for="R">내 세율(지방세 포함)</label><select id="R"><option value="0.066">6.6% (과세표준 1,400만 이하)</option><option value="0.165" selected>16.5% (5,000만 이하)</option><option value="0.264">26.4% (8,800만 이하)</option><option value="0.385">38.5% (1.5억 이하)</option><option value="0.418">41.8% (3억 이하)</option><option value="0.44">44% (5억 이하)</option><option value="0.462">46.2% (10억 이하)</option><option value="0.495">49.5% (10억 초과)</option></select></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var G=BARO.num($('G').value),C=BARO.num($('C').value),D=BARO.num($('D').value),M=BARO.num($('M').value),T=BARO.num($('T').value),K=BARO.num($('K').value),R=+$('R').value,o=$('out');
if(G<=0){o.innerHTML='총급여를 넣어 주세요.';window._r='';return;}
var low=G<=70000000,cc=low?C:C+K,cats=[['신용카드',cc,0.15,0],['체크카드·현금영수증',D,0.30,0]];if(low)cats.push(['도서·공연·문화',K,0.30,1]);cats.push(['전통시장',M,0.40,1],['대중교통',T,0.40,1]);
var min=G*0.25,left=min,total=0,sp=0,rows='',used=0;
cats.forEach(function(c){used+=c[1];var cut=Math.min(left,c[1]);left-=cut;var d=(c[1]-cut)*c[2];total+=d;if(c[3])sp+=d;rows+='<tr><td>'+c[0]+' ('+Math.round(c[2]*100)+'%)</td><td>'+BARO.won(c[1])+'</td><td>'+BARO.won(d)+'</td></tr>';});
var bl=low?3000000:2500000,al=low?3000000:2000000,base=Math.min(total,bl),add=Math.min(Math.max(0,total-bl),sp,al),ded=base+add,save=ded*R;
var msg=used<min?'아직 최소 사용액까지 <b>'+BARO.won(min-used)+'</b> 남았어요. 그 전까지는 공제가 0원이에요.':ded>=bl+al?'공제 한도를 꽉 채웠어요. 더 써도 공제는 늘지 않아요.':total>bl&&add<Math.min(total-bl,al)?'기본 한도('+BARO.won(bl)+')를 넘었어요. 넘은 부분은 전통시장·대중교통'+(low?'·문화':'')+' 공제만큼만 추가로 인정돼요.':'최소 사용액을 넘긴 뒤에는 신용카드(15%)보다 체크카드·현금(30%)이 공제에 두 배 유리해요.';
o.innerHTML='<div>카드 소득공제 예상</div><div class="big">'+BARO.won(ded)+'</div><div>줄어드는 세금 약 '+BARO.won(save)+' (세율 '+(R*100).toFixed(1)+'% 가정)</div>'+
'<table><tr><th>구분</th><th>사용액</th><th>공제액</th></tr>'+rows+'<tr><td>최소 사용액(총급여 25%)</td><td colspan="2">'+BARO.won(min)+' — 신용카드부터 먼저 차감</td></tr><tr><td>기본 한도 / 추가 한도</td><td colspan="2">'+BARO.won(bl)+' / '+BARO.won(al)+'</td></tr></table>'+
'<p>'+msg+'</p><p>내 월급에서 세금이 얼마 빠지는지는 <a href="/apps/netpay/">연봉 실수령액 계산기</a>로 이어서 보세요.</p>';
window._r='카드 소득공제 '+BARO.won(ded)+' → 세금 약 '+BARO.won(save)+' 절약 (총급여 '+BARO.won(G)+')';}
['G','C','D','M','T','K','R'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="교육용 간이 계산이며 세무 상담이나 투자 권유가 아닙니다. 공제율·한도는 계산기를 만든 시점의 일반 규정을 단순화한 것으로, 자녀 수에 따른 추가 한도·소비 증가분 특례 등은 넣지 않았고 해마다 바뀔 수 있습니다. 정확한 금액은 국세청 홈택스의 연말정산 미리보기에서 확인하세요.")

APPS["carloan"] = dict(title="자동차 할부 계산기", desc="차량 가격·선수금·할부 금리·기간을 넣으면 매달 내는 할부금과 총이자, 취득세까지 더한 실제 총비용을 계산하고 36·48·60개월을 한 번에 비교합니다.", body=r"""
<div class="row2"><div class="field"><label for="P">차량 가격(부가세 포함, 원)</label><input id="P" inputmode="numeric" value="35,000,000"></div>
<div class="field"><label for="A">선수금(원)</label><input id="A" inputmode="numeric" value="5,000,000"></div></div>
<div class="row2"><div class="field"><label for="r">할부 금리(연 %)</label><input id="r" inputmode="decimal" value="5.9"><small>캐피탈·카드사 견적서의 금리</small></div>
<div class="field"><label for="n">할부 기간(개월)</label><input id="n" inputmode="numeric" value="48"></div></div>
<div class="field"><label for="tx">취득세율(%)</label><input id="tx" inputmode="decimal" value="7"><small>비영업용 승용차는 보통 7%. 경차·친환경차 감면은 위택스에서 확인</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function pm(L,i,n){return i?L*i/(1-Math.pow(1+i,-n)):L/n}
function calc(){var P=BARO.num($('P').value),A=BARO.num($('A').value),i=BARO.num($('r').value)/100/12,n=Math.round(BARO.num($('n').value)),t=BARO.num($('tx').value)/100,o=$('out'),L=P-A;
if(P<=0||n<=0||L<0){o.innerHTML='차량 가격·선수금·기간을 확인해 주세요.';window._r='';return;}
var m=pm(L,i,n),int=m*n-L,acq=Math.round(P/1.1*t),tot=P+acq+int,rows='';
[36,48,60].forEach(function(k){var x=pm(L,i,k);rows+='<tr><td>'+k+'개월</td><td>'+BARO.won(x)+'</td><td>'+BARO.won(x*k-L)+'</td></tr>';});
o.innerHTML='<div>매달 내는 할부금</div><div class="big">'+BARO.won(m)+'</div><div>할부 원금 '+BARO.won(L)+' · 총이자 '+BARO.won(int)+'</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>차량 가격</td><td>'+BARO.won(P)+'</td></tr><tr><td>취득세(공급가액 '+BARO.won(P/1.1)+' × '+(t*100).toFixed(1)+'%)</td><td>'+BARO.won(acq)+'</td></tr><tr><td>할부 이자 합계</td><td>'+BARO.won(int)+'</td></tr><tr><td><b>실제 총비용</b></td><td><b>'+BARO.won(tot)+'</b></td></tr></table>'+
'<table><tr><th>기간</th><th>월 할부금</th><th>총이자</th></tr>'+rows+'</table>'+
'<p>기간을 늘리면 월 부담은 줄지만 이자는 늘어요. 대출 한도와 다른 빚을 함께 보려면 <a href="/apps/dsr/">DSR 계산기</a>를 써 보세요.</p>';
window._r='차값 '+BARO.won(P)+' '+n+'개월 할부 → 월 '+BARO.won(m)+', 이자·취득세 포함 총 '+BARO.won(tot);}
['P','A','r','n','tx'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="교육용 계산 예시이며 특정 금융상품을 권유하지 않습니다. 매달 같은 금액을 갚는 원리금균등 방식이며, 공채 매입·탁송료·등록 대행비·보험료는 넣지 않았습니다. 실제 금리·취득세 감면은 할부사 견적서와 위택스(지방세)에서 확인하세요.")

APPS["password"] = dict(title="비밀번호 생성기", desc="길이와 대문자·소문자·숫자·기호 포함 여부를 고르면 추측하기 어려운 무작위 비밀번호를 여러 개 만들고, 헷갈리는 글자(0·O·1·l·I) 빼기와 강도(비트) 표시까지 해 줍니다. 만든 비밀번호는 서버로 보내지 않습니다.", body=r"""
<div class="row2"><div class="field"><label for="L">길이(자)</label><input id="L" inputmode="numeric" value="16"></div>
<div class="field"><label for="N">몇 개 만들까요</label><input id="N" inputmode="numeric" value="5"></div></div>
<div class="field"><label><input type="checkbox" id="u" checked style="width:auto"> 대문자 A-Z</label> <label><input type="checkbox" id="l" checked style="width:auto"> 소문자 a-z</label> <label><input type="checkbox" id="d" checked style="width:auto"> 숫자 0-9</label> <label><input type="checkbox" id="s" checked style="width:auto"> 기호 !@#$%</label> <label><input type="checkbox" id="x" style="width:auto"> 헷갈리는 글자 빼기</label></div>
<div class="field"><button type="button" class="btn navy" id="go" style="width:100%">🔑 새로 만들기</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var SET={u:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',l:'abcdefghijklmnopqrstuvwxyz',d:'0123456789',s:'!@#$%^&*-_=+?.~'},PW=[];
function rnd(n){var a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;do{crypto.getRandomValues(a)}while(a[0]>=lim);return a[0]%n}
function calc(){var L=Math.min(64,Math.max(4,Math.round(BARO.num($('L').value)))),N=Math.min(20,Math.max(1,Math.round(BARO.num($('N').value)))),x=$('x').checked,o=$('out'),groups=[];
['u','l','d','s'].forEach(function(k){if($(k).checked){var g=SET[k];if(x)g=g.replace(/[0O1lI]/g,'');groups.push(g)}});
if(!groups.length){o.innerHTML='글자 종류를 하나 이상 골라 주세요.';window._r='';return;}
var pool=groups.join(''),bits=L*Math.log2(pool.length),lv=bits<50?['약함','#c0392b']:bits<70?['보통','#d68910']:bits<100?['강함','#1e8449']:['매우 강함','#145a32'];PW=[];
for(var j=0;j<N;j++){var c=groups.map(function(g){return g[rnd(g.length)]});while(c.length<L)c.push(pool[rnd(pool.length)]);for(var i=c.length-1;i>0;i--){var k=rnd(i+1),t=c[i];c[i]=c[k];c[k]=t}PW.push(c.slice(0,L).join(''));}
o.innerHTML='<div>'+L+'자 · 글자 '+pool.length+'종</div><div class="big" style="color:'+lv[1]+'">'+lv[0]+' (약 '+Math.round(bits)+'비트)</div>'+
'<table><tr><th>비밀번호</th><th></th></tr>'+PW.map(function(p,i){return '<tr><td style="font-family:monospace;word-break:break-all">'+BARO.esc(p)+'</td><td><button type="button" class="btn ghost" data-i="'+i+'" style="padding:4px 10px">복사</button></td></tr>'}).join('')+'</table>'+
'<p>사이트마다 다른 비밀번호를 쓰고, 비밀번호 관리자나 휴대폰 기본 암호 저장 기능에 보관하세요. 16자 이상에 4종을 섞으면 대부분의 서비스에 충분해요.</p><p>업무 계정 정리가 많다면 <a href="/apps/prompt/">업무 프롬프트 만들기</a>로 AI에게 보안 점검표를 부탁해 보세요.</p>';
window._r='방금 '+L+'자 비밀번호를 만들었어요 — 강도 '+lv[0]+'(약 '+Math.round(bits)+'비트)';}
$('out').addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;var p=PW[+b.dataset.i];if(navigator.clipboard)navigator.clipboard.writeText(p).then(function(){BARO.toast('비밀번호를 복사했어요')});else prompt('복사하세요',p);});
$('go').onclick=calc;['L','N','u','l','d','s','x'].forEach(function(k){$(k).addEventListener('change',calc)});calc();""", note="비밀번호는 브라우저의 암호학적 난수(crypto.getRandomValues)로 이 기기 안에서만 만들어지며 저장·전송되지 않습니다. '결과 복사'·'공유' 버튼은 비밀번호가 아니라 강도 설명만 보냅니다.")

APPS["priority"] = dict(title="할 일 우선순위 정리", desc="오늘 할 일을 줄마다 적고 급한 일에 !, 중요한 일에 * 만 붙이면 '바로 할 일·계획할 일·맡길 일·뺄 일' 네 칸(아이젠하워 매트릭스)으로 나누고 오늘 처리 순서를 정해 줍니다.", body=r"""
<div class="field"><label for="tx">할 일 (한 줄에 하나 · 급하면 ! · 중요하면 *)</label><textarea id="tx" rows="8">거래처 견적서 회신 ! *
분기 사업계획 초안 *
팀원 1:1 면담 준비 *
택배 반품 접수 !
단톡방 공지 답장 !
운동 30분 *
쇼핑몰 장바구니 구경</textarea></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var L=$('tx').value.split('\n').map(function(s){return s.trim()}).filter(Boolean),Q={a:[],b:[],c:[],d:[]},E=BARO.esc,o=$('out');
if(!L.length){o.innerHTML='할 일을 한 줄에 하나씩 적어 주세요.';window._r='';return;}
L.forEach(function(s){var u=s.indexOf('!')>=0,im=s.indexOf('*')>=0,t=s.replace(/[!*！＊]/g,'').trim()||s;Q[u&&im?'a':im?'b':u?'c':'d'].push(t)});
function box(k,ti,sub,bg){return '<div style="background:'+bg+';border-radius:12px;padding:12px;min-width:0"><b>'+ti+' ('+Q[k].length+')</b><div style="font-size:.85em;opacity:.8">'+sub+'</div><ol style="margin:6px 0 0;padding-left:18px">'+(Q[k].map(function(x){return '<li>'+E(x)+'</li>'}).join('')||'<li style="list-style:none;margin-left:-18px">없음</li>')+'</ol></div>'}
var order=Q.a.concat(Q.b.slice(0,2),Q.c);
o.innerHTML='<div>오늘 먼저 할 일</div><div class="big">'+(Q.a.length?E(Q.a[0]):Q.b.length?E(Q.b[0]):E(order[0]||L[0]))+'</div><div>전체 '+L.length+'개 중 바로 할 일 '+Q.a.length+'개</div>'+
'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:12px">'+box('a','① 바로 하기','급하고 중요','#fdecea')+box('b','② 일정 잡기','중요, 덜 급함','#e8f4fd')+box('c','③ 맡기기·짧게','급하지만 덜 중요','#fff6e0')+box('d','④ 빼기','급하지도 중요하지도 않음','#f0f0f0')+'</div>'+
'<p><b>추천 순서:</b> '+(order.length?order.map(function(x,i){return (i+1)+'. '+E(x)}).join(' → '):'중요한 일부터 하나 고르세요')+'</p>'+
'<p>②는 달력에 시간을 먼저 잡아 두고, ③은 다른 사람에게 맡기거나 15분 안에 끝내세요. 집중이 필요하면 <a href="/apps/pomodoro/">뽀모도로 집중 타이머</a>를 켜 보세요.</p>';
window._r='오늘 할 일 '+L.length+'개 정리 — 바로 할 일 '+Q.a.length+'개, 첫 번째는 "'+(Q.a[0]||Q.b[0]||L[0])+'"';}
$('tx').addEventListener('input',calc);calc();""", note="급함·중요함 판단은 쓰는 사람이 정합니다. 매일 아침 5분 정리용 도구이며 목록은 이 기기 화면에만 있고 저장되지 않습니다.")

APPS["srt"] = dict(title="자막 SRT 만들기", desc="대본을 한 줄씩 붙여 넣으면 읽는 속도에 맞춰 시작·끝 시간을 자동으로 계산해 유튜브·프리미어·캡컷에 바로 올리는 SRT 자막 파일을 만들어 줍니다. 긴 줄은 자동으로 나눕니다.", body=r"""
<div class="field"><label for="tx">대본 (한 줄 = 자막 한 장면)</label><textarea id="tx" rows="6">안녕하세요, 바로앱입니다.
오늘은 자막 파일 만드는 법을 알려 드릴게요.
대본을 한 줄씩 붙여 넣기만 하면 됩니다.</textarea></div>
<div class="row2"><div class="field"><label for="cps">1초에 읽는 글자 수(공백 제외)</label><input id="cps" inputmode="decimal" value="5"><small>보통 유튜브 말하기 약 5자(1분 300자)</small></div>
<div class="field"><label for="mx">자막 한 장면 최대 글자 수</label><input id="mx" inputmode="numeric" value="30"></div></div>
<div class="row2"><div class="field"><label for="st">첫 자막 시작(초)</label><input id="st" inputmode="decimal" value="0"></div>
<div class="field"><label for="gp">장면 사이 쉬는 시간(초)</label><input id="gp" inputmode="decimal" value="0.2"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var SRT='';
function ts(s){var ms=Math.round(s*1000),h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),se=Math.floor(ms%60000/1000),r=ms%1000;function p(n,k){n=String(n);while(n.length<k)n='0'+n;return n}return p(h,2)+':'+p(m,2)+':'+p(se,2)+','+p(r,3)}
function split(line,mx){if(line.length<=mx)return [line];var w=line.split(' '),out=[],cur='';w.forEach(function(x){if(cur&&(cur+' '+x).length>mx){out.push(cur);cur=x}else cur=cur?cur+' '+x:x;while(cur.length>mx){out.push(cur.slice(0,mx));cur=cur.slice(mx)}});if(cur)out.push(cur);return out}
function calc(){var cps=Math.max(1,BARO.num($('cps').value)),mx=Math.max(5,Math.round(BARO.num($('mx').value))),t=Math.max(0,BARO.num($('st').value)),gp=Math.max(0,BARO.num($('gp').value)),o=$('out'),cues=[];
$('tx').value.split('\n').map(function(s){return s.trim()}).filter(Boolean).forEach(function(l){split(l,mx).forEach(function(x){cues.push(x)})});
if(!cues.length){o.innerHTML='대본을 한 줄 이상 넣어 주세요.';SRT='';window._r='';return;}
var rows='';SRT='';cues.forEach(function(c,i){var d=Math.max(1.2,c.replace(/\s/g,'').length/cps),a=t,b=t+d;SRT+=(i+1)+'\n'+ts(a)+' --> '+ts(b)+'\n'+c+'\n\n';rows+='<tr><td>'+(i+1)+'</td><td>'+ts(a).slice(3)+'~'+ts(b).slice(3)+'</td><td>'+BARO.esc(c)+'</td></tr>';t=b+gp;});
var end=t-gp;
o.innerHTML='<div>자막 '+cues.length+'장면 · 전체 길이</div><div class="big">'+Math.floor(end/60)+'분 '+(end%60).toFixed(1)+'초</div>'+
'<div class="field" style="margin-top:10px"><button type="button" class="btn navy" id="dl" style="width:100%">⬇ SRT 파일 내려받기</button></div>'+
'<table><tr><th>#</th><th>시간</th><th>자막</th></tr>'+rows+'</table>'+
'<p>올린 뒤 영상에 맞춰 시간을 조금씩 끌어 맞추면 끝이에요. 대본 전체 길이부터 맞추려면 <a href="/apps/script/">대본 읽는 시간 계산기</a>를 먼저 써 보세요.</p>';
$('dl').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+SRT],{type:'text/plain;charset=utf-8'}));a.download='subtitle.srt';document.body.appendChild(a);a.click();a.remove();BARO.toast('SRT 파일을 내려받았어요');};
window._r='대본으로 자막 '+cues.length+'장면 SRT 완성 (길이 '+end.toFixed(1)+'초)';}
['tx','cps','mx','st','gp'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="읽는 속도 평균으로 시간을 나눈 초안입니다. 실제 영상의 말소리와 맞춰 편집 프로그램에서 미세 조정하세요. 한 장면은 최소 1.2초로 잡았습니다.")

APPS["royalty"] = dict(title="책 인세 계산기", desc="종이책 정가·인세율·판매 부수와 전자책 판매가·정산율·판매 부수를 넣으면 작가가 받는 인세와 원천징수(3.3%·8.8%) 뒤 실제 입금액, 목표 금액을 벌려면 몇 부를 팔아야 하는지 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="P">종이책 정가(원)</label><input id="P" inputmode="numeric" value="18,000"></div>
<div class="field"><label for="R">인세율(%)</label><input id="R" inputmode="decimal" value="10"><small>출판 계약서의 비율</small></div></div>
<div class="field"><label for="Q">종이책 판매(정산) 부수</label><input id="Q" inputmode="numeric" value="1,000"></div>
<div class="row2"><div class="field"><label for="EP">전자책 판매가(원)</label><input id="EP" inputmode="numeric" value="12,000"></div>
<div class="field"><label for="ER">전자책 작가 정산율(판매가 대비, %)</label><input id="ER" inputmode="decimal" value="30"><small>계약서에 적힌 비율을 넣으세요(예시값)</small></div></div>
<div class="row2"><div class="field"><label for="EQ">전자책 판매 부수</label><input id="EQ" inputmode="numeric" value="300"></div>
<div class="field"><label for="tx">원천징수</label><select id="tx"><option value="0.033">사업소득 3.3% (전업 작가)</option><option value="0.088">기타소득 8.8% (가끔 쓰는 저자)</option><option value="0">떼지 않음</option></select></div></div>
<div class="field"><label for="TG">목표 인세(세전, 원)</label><input id="TG" inputmode="numeric" value="10,000,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var P=BARO.num($('P').value),R=BARO.num($('R').value)/100,Q=BARO.num($('Q').value),EP=BARO.num($('EP').value),ER=BARO.num($('ER').value)/100,EQ=BARO.num($('EQ').value),t=+$('tx').value,TG=BARO.num($('TG').value),o=$('out');
var u=P*R,eu=EP*ER,pa=u*Q,ea=eu*EQ,g=pa+ea,tax=g*t,net=g-tax;
if(g<=0&&u<=0){o.innerHTML='정가와 인세율을 넣어 주세요.';window._r='';return;}
o.innerHTML='<div>실제 입금될 인세</div><div class="big">'+BARO.won(net)+'</div><div>세전 '+BARO.won(g)+' · 원천징수 '+BARO.won(tax)+' ('+(t*100).toFixed(1)+'%)</div>'+
'<table><tr><th>구분</th><th>1부당</th><th>합계</th></tr><tr><td>종이책 '+Q.toLocaleString('ko-KR')+'부</td><td>'+BARO.won(u)+'</td><td>'+BARO.won(pa)+'</td></tr><tr><td>전자책 '+EQ.toLocaleString('ko-KR')+'부</td><td>'+BARO.won(eu)+'</td><td>'+BARO.won(ea)+'</td></tr></table>'+
(TG>0&&u>0?'<p>세전 '+BARO.won(TG)+'을 종이책만으로 벌려면 <b>'+Math.ceil(TG/u).toLocaleString('ko-KR')+'부</b>'+(eu>0?', 전자책만으로는 <b>'+Math.ceil(TG/eu).toLocaleString('ko-KR')+'부</b>':'')+'를 팔아야 해요.</p>':'')+
'<p>책 홍보용 보도자료는 <a href="/apps/pressrelease/">보도자료 초안 만들기</a>, 상세페이지 문구는 <a href="/apps/pagecheck/">상세페이지 문구 점검기</a>로 이어서 준비해 보세요.</p>';
window._r='책 '+(Q+EQ).toLocaleString('ko-KR')+'부 팔면 인세 '+BARO.won(net)+' 입금 (1부당 종이책 '+BARO.won(u)+')';}
['P','R','Q','EP','ER','EQ','tx','TG'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="계산 예시이며 실제 인세는 출판 계약서의 정산 기준(발행 부수·판매 부수·반품 처리·선인세 차감)에 따라 달라집니다. 기타소득은 필요경비 60%를 뺀 뒤 22%를 떼는 방식(실효 8.8%)으로 단순 계산했고, 종합소득세 신고 때 다시 정산됩니다.")

APPS["linebreak"] = dict(title="인스타 줄바꿈 정리기", desc="인스타그램 캡션에 빈 줄을 넣으면 붙어 버리는 문제를 보이지 않는 공백 문자로 해결해 줍니다. 글자 수(2,200자)·해시태그 수(30개) 제한도 함께 확인하고 바로 복사할 수 있습니다.", body=r"""
<div class="field"><label for="tx">캡션 붙여 넣기</label><textarea id="tx" rows="8">오늘 문을 연 바로상점 ☕

첫 손님 열 분께는
아메리카노 한 잔을 드려요.


매주 화요일은 쉬어요!

#바로상점 #동네카페 #오픈이벤트</textarea></div>
<div class="row2"><div class="field"><label for="ch">빈 줄에 넣을 문자</label><select id="ch"><option value="braille">점자 공백 ⠀ (기본)</option><option value="hangul">한글 채움 문자 ㅤ</option></select></div>
<div class="field"><label><input type="checkbox" id="lead" checked style="width:auto"> 줄 앞 띄어쓰기도 유지</label></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var OUT='';
function calc(){var raw=$('tx').value.replace(/\r/g,''),ch=$('ch').selectedIndex?'\u3164':'\u2800',o=$('out');
if(!raw.trim()){o.innerHTML='캡션을 붙여 넣어 주세요.';OUT='';window._r='';return;}
var fixed=0,lines=raw.split('\n').map(function(l){var t=l.replace(/\s+$/,'');if(!t.trim()){fixed++;return ch}if($('lead').checked){var m=t.match(/^ +/);if(m)t=t.replace(/^ +/,new Array(m[0].length+1).join('\u2800'));}return t});
while(lines.length&&lines[lines.length-1]===ch){lines.pop();fixed--}
OUT=lines.join('\n');var n=Array.from(OUT).length,tags=(OUT.match(/#[^\s#]+/g)||[]).length,warn=[];
if(n>2200)warn.push('글자 수가 2,200자를 넘어 잘려요('+(n-2200)+'자 초과).');if(tags>30)warn.push('해시태그가 30개를 넘으면 캡션이 올라가지 않을 수 있어요.');
o.innerHTML='<div>빈 줄 '+fixed+'곳을 살렸어요</div><div class="big">'+n.toLocaleString('ko-KR')+' / 2,200자</div><div>해시태그 '+tags+' / 30개 · 첫 줄: '+BARO.esc(lines[0]||'')+'</div>'+
'<div class="field" style="margin-top:10px"><textarea id="res" rows="8" readonly>'+BARO.esc(OUT)+'</textarea></div><div class="field"><button type="button" class="btn navy" id="cp" style="width:100%">📋 변환된 캡션 복사</button></div>'+
(warn.length?'<p style="color:#c0392b">'+warn.join(' ')+'</p>':'<p>첫 줄이 피드 미리보기로 보이니 가장 궁금한 말을 첫 줄에 두세요.</p>')+
'<p>해시태그를 새로 고르려면 <a href="/apps/hashtag/">해시태그 만들기</a>, 글자 수만 세려면 <a href="/apps/charcount/">글자 수 세기</a>를 써 보세요.</p>';
$('cp').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(OUT).then(function(){BARO.toast('캡션을 복사했어요. 인스타에 붙여 넣으세요')});else prompt('복사하세요',OUT);};
window._r='인스타 캡션 빈 줄 '+fixed+'곳 살림 · '+n+'자 · 해시태그 '+tags+'개';}
['tx','ch','lead'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="빈 줄 자리에 눈에 보이지 않는 문자를 넣는 방식입니다. 앱 업데이트에 따라 표시가 달라질 수 있으니 게시 전 미리보기로 확인하세요. 글자 수·해시태그 제한은 인스타그램 도움말 기준이며 바뀔 수 있습니다.")

APPS["contract"] = dict(title="근로계약서 초안 만들기", desc="사업장·근로자·근무 시간·휴게·임금·지급일만 채우면 근로기준법이 꼭 적으라고 하는 항목(임금·소정근로시간·주휴일·연차·장소·업무)을 빠짐없이 담은 근로계약서 초안과 시급 환산·휴게시간 점검 결과를 만들어 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="co">사업장 이름</label><input id="co" value="바로상점"></div>
<div class="field"><label for="ce">대표자</label><input id="ce" value="홍길동"></div></div>
<div class="row2"><div class="field"><label for="em">근로자 이름</label><input id="em" value="김바로"></div>
<div class="field"><label for="sd">근로 시작일</label><input id="sd" value="2027-01-04"></div></div>
<div class="row2"><div class="field"><label for="ed">계약 종료일 (정함 없으면 비워 두기)</label><input id="ed" value=""></div>
<div class="field"><label for="pl">근무 장소</label><input id="pl" value="바로상점 본점"></div></div>
<div class="field"><label for="jb">하는 일</label><input id="jb" value="매장 판매·재고 관리"></div>
<div class="row2"><div class="field"><label for="t1">근무 시작 · 끝 (예: 09:00-18:00)</label><input id="t1" value="09:00-18:00"></div>
<div class="field"><label for="br">휴게시간(분)</label><input id="br" inputmode="numeric" value="60"></div></div>
<div class="row2"><div class="field"><label for="dy">주 근무일 수</label><input id="dy" inputmode="numeric" value="5"><small>근무 요일은 아래 초안에서 고쳐 쓰세요</small></div>
<div class="field"><label for="hd">주휴일</label><input id="hd" value="매주 일요일"></div></div>
<div class="row2"><div class="field"><label for="pt">임금 형태</label><select id="pt"><option value="m">월급</option><option value="h">시급</option></select></div>
<div class="field"><label for="pay">금액(원)</label><input id="pay" inputmode="numeric" value="2,500,000"></div></div>
<div class="row2"><div class="field"><label for="pd">지급일</label><input id="pd" value="매월 10일"></div>
<div class="field"><label for="pm">지급 방법</label><input id="pm" value="근로자 명의 계좌 이체"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var DOC='';
function v(i){return $(i).value.trim()}
function calc(){var m=v('t1').match(/(\d{1,2}):?(\d{2})\s*[-~]\s*(\d{1,2}):?(\d{2})/),br=BARO.num(v('br')),dy=Math.min(7,Math.max(1,Math.round(BARO.num(v('dy'))))),pay=BARO.num(v('pay')),mon=v('pt')==='m',o=$('out');
if(!m){o.innerHTML='근무 시간을 09:00-18:00 처럼 적어 주세요.';window._r='';return;}
var a=+m[1]*60+ +m[2],b=+m[3]*60+ +m[4];if(b<=a)b+=1440;var span=b-a,work=(span-br)/60,wk=work*dy,ju=wk>=15?Math.min(8,wk/5):0,mh=Math.round((wk+ju)*365/7/12*100)/100,hr=mon?pay/Math.round(mh):pay,warn=[],ok=[];
if(span-br<=0){o.innerHTML='휴게시간이 근무 시간보다 길어요.';window._r='';return;}
var need=span-br>=480?60:span-br>=240?30:0;if(br<need)warn.push('하루 '+work.toFixed(1)+'시간 일하면 휴게시간이 '+need+'분 이상이어야 해요(근로기준법 제54조).');
if(work>8)warn.push('하루 8시간을 넘는 부분은 연장근로라 근로자 동의와 가산수당이 필요해요.');if(wk>40)warn.push('주 40시간을 넘어요. 연장근로는 주 12시간까지만 가능해요.');
var sal=mon?'월 '+BARO.won(pay)+' (기본급, 주휴수당 포함)':'시간당 '+BARO.won(pay)+(wk>=15?' (주휴수당 별도 지급)':'');
DOC='근 로 계 약 서\n\n'+v('co')+'(이하 "사업주")과(와) '+v('em')+'(이하 "근로자")는 다음과 같이 근로계약을 맺는다.\n\n'+
'1. 근로계약 기간: '+v('sd')+'부터 '+(v('ed')?v('ed')+'까지':'기간의 정함 없음')+'\n2. 근무 장소: '+v('pl')+'\n3. 업무 내용: '+v('jb')+'\n'+
'4. 소정근로시간: '+m[1]+':'+m[2]+'부터 '+m[3]+':'+m[4]+'까지 (휴게시간 '+br+'분, 하루 '+work.toFixed(1)+'시간)\n5. 근무일: 주 '+dy+'일 (월~금 등 요일 기재), 주휴일: '+v('hd')+'\n'+
'6. 임금\n  - '+sal+'\n  - 연장·야간·휴일근로 시 근로기준법에 따른 가산수당 지급\n  - 지급일: '+v('pd')+' (휴일이면 전날 지급)\n  - 지급 방법: '+v('pm')+'\n'+
'7. 연차유급휴가: 근로기준법에서 정하는 바에 따라 부여\n8. 사회보험: 고용보험·산재보험·국민연금·건강보험 가입\n9. 근로계약서 교부: 사업주는 계약을 맺는 즉시 이 계약서를 복사해 근로자에게 준다(근로기준법 제17조).\n10. 기타: 이 계약에 없는 사항은 근로기준법령에 따른다.\n\n'+
'작성일:       년    월    일\n\n(사업주) '+v('co')+' 대표 '+v('ce')+' (서명)\n(근로자) '+v('em')+' (서명)';
[['임금(구성·계산·지급 방법)',pay>0&&v('pd')&&v('pm')],['소정근로시간',1],['주휴일',v('hd')],['연차유급휴가',1],['근무 장소·업무',v('pl')&&v('jb')]].forEach(function(x){ok.push((x[1]?'✅ ':'⚠️ ')+x[0])});
o.innerHTML='<div>주 '+wk.toFixed(1)+'시간 근무 · 월 소정 '+Math.round(mh)+'시간</div><div class="big">시급 환산 '+BARO.won(hr)+'</div><div>'+ok.join(' · ')+'</div>'+
(warn.length?'<p style="color:#c0392b">'+warn.join('<br>')+'</p>':'<p>휴게시간·근로시간 기본 점검을 통과했어요.</p>')+
'<p>시급 환산액이 올해 최저임금 이상인지 고용노동부(최저임금위원회) 고시 금액과 꼭 비교하세요.</p>'+
'<div class="field"><textarea id="doc" rows="14" readonly>'+BARO.esc(DOC)+'</textarea></div><div class="field"><button type="button" class="btn navy" id="cp" style="width:100%">📋 계약서 초안 복사</button></div>'+
'<p>회사가 실제로 내는 돈은 <a href="/apps/hirecost/">직원 1명 인건비 계산기</a>, 주휴수당은 <a href="/apps/weeklypay/">주휴수당·월급 계산기</a>로 이어서 확인하세요.</p>';
$('cp').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(DOC).then(function(){BARO.toast('계약서 초안을 복사했어요')});else prompt('복사하세요',DOC);};
window._r=v('em')+'님 근로계약서 초안 완성 — 주 '+wk.toFixed(1)+'시간, 시급 환산 '+BARO.won(hr);}
['co','ce','em','sd','ed','pl','jb','t1','br','dy','hd','pt','pay','pd','pm'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="법률 자문이 아닌 작성 도우미입니다. 월 소정근로시간은 (주 근로시간+주휴시간)×365÷7÷12로 계산했습니다. 최저임금 금액, 단시간·청소년 근로자 추가 항목은 고용노동부 표준근로계약서와 공식 고시로 확인하고, 계약서는 두 부 작성해 서명 후 한 부를 근로자에게 주세요.")

APPS["graceloan"] = dict(title="거치 후 분할상환 계산기", desc="정책자금·사업자 대출처럼 '몇 년 거치 후 몇 년 분할상환' 조건을 넣으면 거치 기간 동안 매달 내는 이자, 상환이 시작된 뒤 매달 갚을 돈, 해마다 나가는 돈과 총이자를 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="L">대출금(원)</label><input id="L" inputmode="numeric" value="100,000,000"></div>
<div class="field"><label for="r">연 금리(%)</label><input id="r" inputmode="decimal" value="3"></div></div>
<div class="row2"><div class="field"><label for="g">거치 기간(년, 이자만 냄)</label><input id="g" inputmode="decimal" value="2"></div>
<div class="field"><label for="n">분할상환 기간(년)</label><input id="n" inputmode="decimal" value="3"></div></div>
<div class="field"><label for="ty">상환 방식</label><select id="ty"><option value="p">원금균등 (매달 같은 원금 + 이자)</option><option value="a">원리금균등 (매달 같은 금액)</option></select></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var L=BARO.num($('L').value),i=BARO.num($('r').value)/100/12,g=Math.round(BARO.num($('g').value)*12),n=Math.round(BARO.num($('n').value)*12),pp=$('ty').value==='p',o=$('out');
if(L<=0||n<=0){o.innerHTML='대출금과 분할상환 기간을 넣어 주세요.';window._r='';return;}
var gi=L*i,yr={},bal=L,ti=gi*g,first=0,last=0,A=i?L*i/(1-Math.pow(1+i,-n)):L/n;
for(var k=1;k<=g;k++){var y=Math.ceil(k/12);yr[y]=(yr[y]||[0,0]);yr[y][1]+=gi;}
for(var k=1;k<=n;k++){var it=bal*i,pr=pp?L/n:A-it;bal-=pr;ti+=it;var pay=pr+it;if(k===1)first=pay;last=pay;var y=Math.ceil((g+k)/12);yr[y]=(yr[y]||[0,0]);yr[y][0]+=pr;yr[y][1]+=it;}
var rows='';Object.keys(yr).forEach(function(y){rows+='<tr><td>'+y+'년차</td><td>'+BARO.won(yr[y][0])+'</td><td>'+BARO.won(yr[y][1])+'</td><td>'+BARO.won(yr[y][0]+yr[y][1])+'</td></tr>'});
o.innerHTML='<div>상환 시작 후 첫 달 갚을 돈</div><div class="big">'+BARO.won(first)+'</div><div>거치 '+g+'개월 동안 매달 이자 '+BARO.won(gi)+' · 총이자 '+BARO.won(ti)+'</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>거치 기간 이자 합계</td><td>'+BARO.won(gi*g)+'</td></tr><tr><td>상환 기간 이자 합계</td><td>'+BARO.won(ti-gi*g)+'</td></tr><tr><td>상환 마지막 달</td><td>'+BARO.won(last)+'</td></tr><tr><td>갚을 돈 총합(원금+이자)</td><td>'+BARO.won(L+ti)+'</td></tr></table>'+
'<table><tr><th>연차</th><th>원금</th><th>이자</th><th>합계</th></tr>'+rows+'</table>'+
'<p>거치가 끝나는 달부터 부담이 '+(gi>0?Math.round(first/gi*10)/10+'배':'크게')+' 늘어나요. 그때 매출로 감당되는지 <a href="/apps/bep/">손익분기점 계산기</a>로 미리 확인해 보세요.</p>';
window._r=BARO.won(L)+' 대출, '+(g/12)+'년 거치 '+(n/12)+'년 상환 → 거치 중 월 '+BARO.won(gi)+', 상환 첫 달 '+BARO.won(first);}
['L','r','g','n','ty'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="교육용 계산 예시이며 대출이나 특정 상품을 권유하지 않습니다. 금리가 바뀌지 않고 매달 갚는다고 가정했습니다. 정책자금의 금리·거치·상환 기간과 신청 자격은 중소벤처기업진흥공단·소상공인시장진흥공단 등 공식 기관의 공고에서 확인하세요.")


APPS["pensionded"] = dict(title="연금저축·IRP 세액공제 계산기", desc="총급여와 올해 연금저축·IRP에 넣은 돈을 넣으면 연말정산에서 돌려받을 세액공제액과, 공제 한도(합산 900만 원)를 채우려면 얼마를 더 넣어야 하는지 계산합니다.", body=r"""
<div class="field"><label for="ty">소득 종류</label><select id="ty"><option value="w">근로소득만 있음 (총급여 기준)</option><option value="c">종합소득 있음 (종합소득금액 기준)</option></select></div>
<div class="field"><label for="G">총급여 또는 종합소득금액(원, 1년)</label><input id="G" inputmode="numeric" value="50,000,000"></div>
<div class="row2"><div class="field"><label for="ps">올해 연금저축 납입액(원)</label><input id="ps" inputmode="numeric" value="4,000,000"></div>
<div class="field"><label for="irp">올해 IRP 납입액(원)</label><input id="irp" inputmode="numeric" value="2,000,000"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var w=$('ty').value==='w',G=BARO.num($('G').value),P=BARO.num($('ps').value),I=BARO.num($('irp').value),o=$('out');
var cut=w?55e6:45e6,rate=G<=cut?0.165:0.132,pe=Math.min(P,6e6),el=Math.min(pe+I,9e6),cr=el*rate,left=9e6-el,over=(P+I)-el;
o.innerHTML='<div>연말정산에서 돌려받을 세액공제(최대)</div><div class="big">'+BARO.won(cr)+'</div><div>공제 대상 납입액 '+BARO.won(el)+' × 공제율 '+(rate*100).toFixed(1)+'% ('+(w?'총급여 5,500만 원':'종합소득금액 4,500만 원')+(G<=cut?' 이하':' 초과')+')</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>연금저축 공제 대상 (한도 600만 원)</td><td>'+BARO.won(pe)+'</td></tr><tr><td>IRP 포함 합산 (한도 900만 원)</td><td>'+BARO.won(el)+'</td></tr><tr><td>한도까지 더 넣을 수 있는 돈</td><td>'+BARO.won(left)+'</td></tr><tr><td>한도를 다 채우면 공제액</td><td>'+BARO.won(9e6*rate)+'</td></tr><tr><td>한도를 넘어 공제 안 되는 돈</td><td>'+BARO.won(over)+'</td></tr></table>'+
(left>0?'<p>12월 31일까지 '+BARO.won(left)+'을 더 넣으면 세액공제가 '+BARO.won(left*rate)+' 늘어나요. '+(pe<6e6&&P<6e6?'연금저축은 600만 원까지만 공제되니 남은 몫은 IRP로 채우는 방법도 있어요.':'연금저축 한도(600만 원)는 다 찼으니 남은 몫은 IRP로 채워야 공제돼요.')+'</p>':'<p>올해 공제 한도를 다 채웠어요.</p>')+
'<p>실제로 돌려받는 돈은 내가 낸 세금(결정세액)을 넘을 수 없어요. 내 세금 규모는 <a href="/apps/netpay/">연봉 실수령액 계산기</a>, 나중에 받을 연금은 <a href="/apps/annuity/">연금 수령액 계산기</a>로 이어서 보세요.</p>';
window._r='연금저축·IRP '+BARO.won(P+I)+' 납입 → 세액공제 최대 '+BARO.won(cr)+(left>0?' (한도까지 '+BARO.won(left)+' 남음)':' (한도 꽉 채움)');}
['ty','G','ps','irp'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="교육용 계산 예시이며 특정 금융상품 가입을 권유하지 않습니다. 연금저축 연 600만 원·IRP 합산 900만 원 한도와 공제율 16.5%/13.2%(지방소득세 포함)를 적용했으며, ISA 만기 전환분 추가 공제·결정세액 한도는 반영하지 않았습니다. 공제 요건과 한도는 국세청 안내로 꼭 확인하고, 중도 해지하면 공제받은 세금을 다시 낼 수 있습니다.")

APPS["debtplan"] = dict(title="빚 갚기 순서 계산기", desc="여러 대출·카드빚의 잔액·금리·최소 상환액과 한 달에 갚을 수 있는 돈을 넣으면, 금리 높은 것부터(눈사태)와 잔액 작은 것부터(눈덩이) 갚을 때 몇 달 만에 다 갚고 이자를 얼마 내는지 비교해 줍니다.", body=r"""
<div class="field"><label for="tx">빚 목록 (한 줄에 하나: 이름, 잔액, 연 금리%, 매달 최소 상환액)</label><textarea id="tx" rows="5">카드론, 6,000,000, 15, 200,000
마이너스통장, 2,000,000, 7, 50,000
학자금 대출, 8,000,000, 2, 120,000</textarea><small>숫자 안의 쉼표는 그대로 둬도 됩니다. 칸 구분은 ", " (쉼표+띄어쓰기) 또는 | 로 해 주세요.</small></div>
<div class="field"><label for="B">한 달에 빚 갚는 데 쓸 수 있는 돈(원)</label><input id="B" inputmode="numeric" value="600,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function parse(){var L=[];$('tx').value.split('\n').forEach(function(l){if(!l.trim())return;var p=l.split(/\s*\|\s*|,\s+|\t/);if(p.length<4)return;var b=BARO.num(p[1]),r=BARO.num(p[2]),m=BARO.num(p[3]);if(b>0)L.push({n:p[0].trim(),b:b,r:r/100,m:m});});return L;}
function sim(D,B,mode){var d=D.map(function(x){return {n:x.n,b:x.b,r:x.r,m:x.m,done:0}}),ti=0,mo=0,order=[];
while(mo<600&&d.some(function(x){return x.b>0.5})){mo++;var left=B;d.forEach(function(x){if(x.b>0){var it=x.b*x.r/12;x.b+=it;ti+=it;}});
d.forEach(function(x){if(x.b>0){var p=Math.min(x.b,x.m,left);x.b-=p;left-=p;}});
var t=d.filter(function(x){return x.b>0.5}).sort(mode==='a'?function(a,b){return b.r-a.r||a.b-b.b}:function(a,b){return a.b-b.b||b.r-a.r});
t.forEach(function(x){if(left<=0)return;var p=Math.min(x.b,left);x.b-=p;left-=p;});
d.forEach(function(x){if(x.b<=0.5&&!x.done){x.b=0;x.done=mo;order.push(x.n+' '+mo+'개월');}});}
return {mo:mo,ti:ti,order:order,ok:!d.some(function(x){return x.b>0.5})};}
function calc(){var D=parse(),B=BARO.num($('B').value),o=$('out');
if(!D.length){o.innerHTML='빚 목록을 "이름, 잔액, 금리, 최소 상환액" 순서로 적어 주세요.';window._r='';return;}
var mins=D.reduce(function(s,x){return s+x.m},0),tot=D.reduce(function(s,x){return s+x.b},0);
if(B<mins){o.innerHTML='한 달에 갚을 돈('+BARO.won(B)+')이 최소 상환액 합계('+BARO.won(mins)+')보다 적어요. 최소 상환액부터 맞춰 주세요.';window._r='';return;}
var A=sim(D,B,'a'),S=sim(D,B,'s');
if(!A.ok){o.innerHTML='50년 안에 다 갚을 수 없어요. 한 달에 갚을 돈을 늘려 주세요.';window._r='';return;}
var best=A.ti<=S.ti?'금리 높은 것부터(눈사태)':'잔액 작은 것부터(눈덩이)',diff=Math.abs(A.ti-S.ti);
o.innerHTML='<div>빚 '+D.length+'개, 합계 '+BARO.won(tot)+'</div><div class="big">'+Math.floor(A.mo/12)+'년 '+(A.mo%12)+'개월이면 끝</div><div>이자를 가장 적게 내는 방법: '+best+(diff>=1?' (이자 '+BARO.won(diff)+' 절약)':'')+'</div>'+
'<table><tr><th>방법</th><th>다 갚는 데</th><th>총이자</th></tr><tr><td>눈사태 (금리 높은 것부터)</td><td>'+A.mo+'개월</td><td>'+BARO.won(A.ti)+'</td></tr><tr><td>눈덩이 (잔액 작은 것부터)</td><td>'+S.mo+'개월</td><td>'+BARO.won(S.ti)+'</td></tr></table>'+
'<table><tr><th>눈사태 순서</th><th>눈덩이 순서</th></tr>'+A.order.map(function(x,i){return '<tr><td>'+BARO.esc(x)+'</td><td>'+BARO.esc(S.order[i]||'')+'</td></tr>'}).join('')+'</table>'+
'<p>눈사태는 이자를 아끼고, 눈덩이는 빚 개수가 빨리 줄어 끝까지 갚을 힘을 줘요. 중간에 목돈이 생기면 <a href="/apps/prepay/">중도상환수수료 계산기</a>로 수수료부터 확인하세요.</p>';
window._r='빚 '+BARO.won(tot)+', 월 '+BARO.won(B)+'씩 갚으면 '+A.mo+'개월 만에 끝 — '+best+(diff>=1?'가 이자 '+BARO.won(diff)+' 덜 내요':'로 갚으면 돼요');}
['tx','B'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="교육용 계산 예시이며 대출·금융상품을 권유하지 않습니다. 금리가 바뀌지 않고, 매달 이자가 붙은 뒤 최소 상환액을 먼저 내고 남는 돈을 한 곳에 몰아 갚는다고 가정했습니다. 실제 상환액·중도상환수수료·연체 이자는 각 금융회사 약정으로 확인하세요. 빚 문제 상담은 서민금융진흥원·신용회복위원회 같은 공식 기관을 이용하세요.")

APPS["dedupe"] = dict(title="목록 중복 정리기", desc="이메일·연락처·상품명·키워드 목록을 붙여 넣으면 중복을 빼고, 몇 번씩 겹쳤는지 세고, 가나다순·많이 나온 순으로 정렬해 바로 복사할 수 있게 정리합니다.", body=r"""
<div class="field"><label for="tx">목록 붙여 넣기 (엑셀 한 열을 그대로 붙여 넣어도 됩니다)</label><textarea id="tx" rows="8">kim@baro.kr
lee@baro.kr
Kim@baro.kr
park@baro.kr
 lee@baro.kr
choi@baro.kr
park@baro.kr

lee@baro.kr</textarea></div>
<div class="row2"><div class="field"><label for="sp">나누는 기준</label><select id="sp"><option value="n">줄바꿈</option><option value="c">쉼표(,)</option><option value="b">줄바꿈+쉼표 둘 다</option></select></div>
<div class="field"><label for="so">정렬</label><select id="so"><option value="o">처음 나온 순서 그대로</option><option value="a">가나다·ABC 순</option><option value="f">많이 겹친 순</option></select></div></div>
<div class="field"><label><input type="checkbox" id="ic" checked style="width:auto"> 대소문자 구분 안 함 (Kim = kim)</label> <label><input type="checkbox" id="tr" checked style="width:auto"> 앞뒤 띄어쓰기 지우기</label></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var OUT='';
function calc(){var s=$('sp').value,raw=$('tx').value.replace(/\r/g,''),parts=s==='n'?raw.split('\n'):s==='c'?raw.split(','):raw.split(/[\n,]/),ic=$('ic').checked,tr=$('tr').checked,o=$('out');
var map={},keys=[],total=0,blank=0;parts.forEach(function(x){var v=tr?x.trim():x;if(!v.trim()){blank++;return}total++;var k=ic?v.toLowerCase():v;if(!map[k]){map[k]={v:v,c:0};keys.push(k)}map[k].c++;});
if(!total){o.innerHTML='정리할 목록을 붙여 넣어 주세요.';OUT='';window._r='';return;}
var so=$('so').value,list=keys.slice();if(so==='a')list.sort(function(a,b){return map[a].v.localeCompare(map[b].v,'ko')});if(so==='f')list.sort(function(a,b){return map[b].c-map[a].c});
OUT=list.map(function(k){return map[k].v}).join('\n');var dup=list.filter(function(k){return map[k].c>1}).sort(function(a,b){return map[b].c-map[a].c});
o.innerHTML='<div>'+total.toLocaleString('ko-KR')+'개 중 중복 '+(total-keys.length).toLocaleString('ko-KR')+'개를 뺐어요'+(blank?' (빈 칸 '+blank+'개 제외)':'')+'</div><div class="big">고유 항목 '+keys.length.toLocaleString('ko-KR')+'개</div>'+
(dup.length?'<table><tr><th>겹친 항목</th><th>나온 횟수</th></tr>'+dup.slice(0,10).map(function(k){return '<tr><td>'+BARO.esc(map[k].v)+'</td><td>'+map[k].c+'번</td></tr>'}).join('')+'</table>'+(dup.length>10?'<p>그 밖에 겹친 항목 '+(dup.length-10)+'개 더</p>':''):'<p>겹친 항목이 없어요.</p>')+
'<div class="field" style="margin-top:10px"><textarea id="res" aria-label="정리한 목록" rows="8" readonly>'+BARO.esc(OUT)+'</textarea></div><div class="field"><button type="button" class="btn navy" id="cp" style="width:100%">📋 정리된 목록 복사</button></div>'+
'<p>엑셀 안에서 중복을 표시하고 싶다면 <a href="/apps/excelfx/">엑셀 함수 만들기</a>의 "중복 찾기"를 써 보세요.</p>';
$('cp').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(OUT).then(function(){BARO.toast('정리된 목록을 복사했어요')});else prompt('복사하세요',OUT);};
window._r='목록 '+total+'개 → 중복 '+(total-keys.length)+'개 빼고 '+keys.length+'개로 정리';}
['tx','sp','so','ic','tr'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="붙여 넣은 목록은 이 기기 안에서만 정리됩니다. 개인정보가 담긴 목록은 사용 후 창을 닫아 주세요.")

APPS["weekly"] = dict(title="주간 업무 보고 만들기", desc="이번 주 한 일·다음 주 할 일·이슈를 한 줄씩 적으면 보고 기간을 자동으로 넣고, 완료·진행 현황을 세어 개조식 보고서나 메일 본문으로 바로 정리해 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="nm">이름·부서</label><input id="nm" value="마케팅팀 김바로"></div>
<div class="field"><label for="st">형식</label><select id="st"><option value="g">개조식 (□ ○)</option><option value="m">메일 본문</option></select></div></div>
<div class="field"><label for="dn">이번 주 한 일 (한 줄에 하나, 끝에 "완료" 또는 "60%")</label><textarea id="dn" rows="5">신제품 상세페이지 문구 수정 완료
12월 뉴스레터 발송 완료
블로그 체험단 모집 60%
1월 광고 예산안 작성 30%</textarea></div>
<div class="field"><label for="nx">다음 주 할 일</label><textarea id="nx" rows="4">체험단 선정·안내 문자 발송
1월 광고 예산안 팀장 보고</textarea></div>
<div class="field"><label for="is">이슈·요청 사항 (없으면 비워 두기)</label><textarea id="is" rows="2">상세페이지 사진 촬영 일정 확정 필요(디자인팀)</textarea></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var DOC='';
function ln(i){return $(i).value.split('\n').map(function(x){return x.trim()}).filter(Boolean)}
function f(d){return d.getFullYear()+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+('0'+d.getDate()).slice(-2)}
function calc(){var now=new Date(),mon=new Date(now);mon.setDate(now.getDate()-((now.getDay()+6)%7));var fri=new Date(mon);fri.setDate(mon.getDate()+4);
var D=ln('dn'),N=ln('nx'),I=ln('is'),g=$('st').value==='g',done=0,prog=0,sum=0,o=$('out');
if(!D.length){o.innerHTML='이번 주 한 일을 한 줄 이상 적어 주세요.';DOC='';window._r='';return;}
var items=D.map(function(x){var m=x.match(/(\d{1,3})\s*%\s*$/);if(/완료\s*$/.test(x)){done++;sum+=100;return [x.replace(/\s*완료\s*$/,''),'완료']}if(m){prog++;var p=Math.min(100,+m[1]);sum+=p;return [x.replace(/\s*\d{1,3}\s*%\s*$/,''),'진행 '+p+'%']}prog++;return [x,'진행']});
var per=f(mon)+' ~ '+f(fri),avg=Math.round(sum/D.length),head='주간 업무 보고 ('+per+')',who=$('nm').value.trim();
if(g){DOC=head+'\n'+who+'\n\n□ 이번 주 실적 (완료 '+done+'건 · 진행 '+prog+'건)\n'+items.map(function(x){return '  ○ '+x[0]+' — '+x[1]}).join('\n')+'\n\n□ 다음 주 계획\n'+(N.length?N.map(function(x){return '  ○ '+x}).join('\n'):'  ○ (작성 예정)')+(I.length?'\n\n□ 이슈·요청\n'+I.map(function(x){return '  ○ '+x}).join('\n'):'');}
else{DOC='제목: [주간 보고] '+who+' ('+per+')\n\n안녕하세요, '+who+'입니다.\n이번 주 업무 진행 상황을 보고드립니다.\n\n1. 이번 주 한 일 (완료 '+done+'건, 진행 '+prog+'건)\n'+items.map(function(x,i){return '  '+(i+1)+') '+x[0]+' ['+x[1]+']'}).join('\n')+'\n\n2. 다음 주 계획\n'+(N.length?N.map(function(x,i){return '  '+(i+1)+') '+x}).join('\n'):'  (작성 예정)')+(I.length?'\n\n3. 이슈·요청 사항\n'+I.map(function(x,i){return '  '+(i+1)+') '+x}).join('\n'):'')+'\n\n확인 부탁드립니다. 감사합니다.';}
o.innerHTML='<div>'+BARO.esc(per)+' · 이번 주 '+D.length+'건</div><div class="big">완료 '+done+' · 진행 '+prog+'</div><div>평균 진척도 '+avg+'% · 다음 주 계획 '+N.length+'건'+(I.length?' · 이슈 '+I.length+'건':'')+'</div>'+
'<div class="field" style="margin-top:10px"><textarea id="doc" rows="14" readonly>'+BARO.esc(DOC)+'</textarea></div><div class="field"><button type="button" class="btn navy" id="cp" style="width:100%">📋 보고서 복사</button></div>'+
'<p>회의에서 나온 할 일은 <a href="/apps/minutes/">회의 할 일 뽑기</a>, 다음 주 일의 순서는 <a href="/apps/priority/">할 일 우선순위 정리</a>로 정해 보세요.</p>';
$('cp').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(DOC).then(function(){BARO.toast('보고서를 복사했어요')});else prompt('복사하세요',DOC);};
window._r='이번 주 업무 '+D.length+'건 중 '+done+'건 완료, 평균 진척도 '+avg+'% — 주간 보고 1분 완성';}
['nm','st','dn','nx','is'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="적은 내용을 정해진 틀에 맞춰 이어 붙인 초안입니다. 보고 기간은 오늘이 속한 주의 월요일~금요일로 자동 계산되며, 회사 양식에 맞게 고쳐 쓰세요.")

APPS["meetcost"] = dict(title="회의 비용 계산기", desc="참석 인원·평균 연봉·회의 시간·주당 횟수를 넣으면 회의 한 번과 1년 동안 들어가는 인건비를 계산하고, 시간이나 인원을 줄이면 얼마나 아끼는지 보여 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="P">참석 인원(명)</label><input id="P" inputmode="numeric" value="6"></div>
<div class="field"><label for="Y">참석자 평균 연봉(원)</label><input id="Y" inputmode="numeric" value="50,000,000"></div></div>
<div class="row2"><div class="field"><label for="T">회의 시간(분)</label><input id="T" inputmode="numeric" value="60"></div>
<div class="field"><label for="R">준비·이동 시간(분, 1인당)</label><input id="R" inputmode="numeric" value="10"></div></div>
<div class="field"><label for="F">한 주에 몇 번</label><input id="F" inputmode="decimal" value="1"><small>격주 회의는 0.5, 매일 회의는 5</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var P=Math.max(0,Math.round(BARO.num($('P').value))),Y=BARO.num($('Y').value),T=BARO.num($('T').value),R=BARO.num($('R').value),F=BARO.num($('F').value),o=$('out');
if(P<=0||Y<=0||T<=0){o.innerHTML='인원·연봉·회의 시간을 넣어 주세요.';window._r='';return;}
var h=Y/2508,one=P*h*(T+R)/60,yr=one*F*52,hrs=P*(T+R)/60*F*52,s15=P*h*Math.min(15,T)/60*F*52,s2=Math.min(2,P-1)*h*(T+R)/60*F*52;
o.innerHTML='<div>회의 한 번에 드는 인건비</div><div class="big">'+BARO.won(one)+'</div><div>1년이면 '+BARO.won(yr)+' · 모두 합쳐 '+Math.round(hrs).toLocaleString('ko-KR')+'시간</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>1인 시간당 인건비 (연봉 ÷ 2,508시간)</td><td>'+BARO.won(h)+'</td></tr><tr><td>1분당 회의 비용</td><td>'+BARO.won(P*h/60)+'</td></tr><tr><td>한 달(4.3주)</td><td>'+BARO.won(one*F*52/12)+'</td></tr><tr><td>회의를 15분 줄이면 1년에</td><td>'+BARO.won(s15)+' 아낌</td></tr><tr><td>'+Math.min(2,P-1)+'명은 회의록으로 대신하면 1년에</td><td>'+BARO.won(s2)+' 아낌</td></tr></table>'+
'<p>회의를 짧게 끝내려면 안건과 결정할 것을 미리 보내고, 끝난 뒤에는 <a href="/apps/minutes/">회의 할 일 뽑기</a>로 담당자·기한을 바로 정리하세요.</p>';
window._r=P+'명이 '+T+'분 회의하면 한 번에 '+BARO.won(one)+', 1년이면 '+BARO.won(yr)+'이 들어요';}
['P','Y','T','R','F'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="연봉을 1년 소정근로시간 2,508시간(월 209시간×12)으로 나눈 시간당 금액으로 계산한 예시입니다. 회사가 따로 내는 4대보험·퇴직금은 빠져 있어 실제 비용은 더 큽니다(직원 1명 인건비 계산기 참고).")

APPS["citation"] = dict(title="참고문헌 표기 만들기", desc="책·학술지 논문·웹페이지·신문 기사의 저자·연도·제목·출판 정보를 넣으면 APA 7판 또는 국내 논문식 참고문헌과 본문 인용 표기를 만들어 주고, 여러 개를 모아 가나다순 목록으로 복사할 수 있습니다.", body=r"""
<div class="row2"><div class="field"><label for="ty">자료 종류</label><select id="ty"><option value="b">책</option><option value="j">학술지 논문</option><option value="w">웹페이지</option><option value="n">신문·잡지 기사</option></select></div>
<div class="field"><label for="sy">표기 방식</label><select id="sy"><option value="apa">APA 7판</option><option value="ko">국내 논문식 (『』「」)</option></select></div></div>
<div class="row2"><div class="field"><label for="au">저자 (여러 명은 쉼표로)</label><input id="au" value="홍길동, 김바로"></div>
<div class="field"><label for="yr">연도</label><input id="yr" inputmode="numeric" value="2025"></div></div>
<div class="field"><label for="ti">제목</label><input id="ti" value="1인 기업의 AI 활용 실태 연구"></div>
<div class="row2"><div class="field"><label for="pb">출판사 · 학술지 · 사이트 · 신문 이름</label><input id="pb" value="한국경영학회지"></div>
<div class="field"><label for="vo">권(호) · 쪽 (논문만)</label><input id="vo" value="12(3), 45-67"></div></div>
<div class="row2"><div class="field"><label for="ur">주소(URL, 있으면)</label><input id="ur" value=""></div>
<div class="field"><label for="ac">접속일 (웹만, 예: 2026.12.11)</label><input id="ac" value=""></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var LIST=[],CUR='';
function v(i){return $(i).value.trim()}
function build(){var t=v('ty'),apa=v('sy')==='apa',A=v('au').split(/\s*,\s*/).filter(Boolean),y=v('yr')||'n.d.',ti=v('ti'),pb=v('pb'),vo=v('vo'),ur=v('ur'),ac=v('ac'),ko=/[가-힣]/.test(A.join('')+ti);
var au=!A.length?'':apa&&!ko?(A.length===1?A[0]:A.length===2?A[0]+', & '+A[1]:A.slice(0,-1).join(', ')+', & '+A[A.length-1]):A.join(', ');
var cite=!A.length?'('+(ti.slice(0,12))+', '+y+')':A.length===1?'('+A[0]+', '+y+')':A.length===2?'('+A[0]+(ko?'·':' & ')+A[1]+', '+y+')':'('+A[0]+(ko?' 외':' et al.')+', '+y+')';
var H,P;if(apa){var a0=au?au+'. ':'';if(t==='b'){H=BARO.esc(a0)+'('+BARO.esc(y)+'). <i>'+BARO.esc(ti)+'</i>. '+BARO.esc(pb)+'.';P=a0+'('+y+'). '+ti+'. '+pb+'.';}
else if(t==='j'){H=BARO.esc(a0)+'('+BARO.esc(y)+'). '+BARO.esc(ti)+'. <i>'+BARO.esc(pb)+'</i>'+(vo?', '+BARO.esc(vo):'')+'.';P=a0+'('+y+'). '+ti+'. '+pb+(vo?', '+vo:'')+'.';}
else if(t==='w'){H=BARO.esc(a0)+'('+BARO.esc(y)+'). <i>'+BARO.esc(ti)+'</i>. '+BARO.esc(pb)+'.';P=a0+'('+y+'). '+ti+'. '+pb+'.';}
else{H=BARO.esc(a0)+'('+BARO.esc(y)+'). '+BARO.esc(ti)+'. <i>'+BARO.esc(pb)+'</i>.';P=a0+'('+y+'). '+ti+'. '+pb+'.';}
if(ur){H+=' '+BARO.esc(ur);P+=' '+ur;}}
else{var a1=au+'('+y+'). ';if(t==='b')P=a1+'『'+ti+'』. '+pb+'.';else if(t==='j')P=a1+'「'+ti+'」. 『'+pb+'』'+(vo?', '+vo:'')+'.';else if(t==='w')P=a1+'「'+ti+'」. '+pb+'.'+(ur?' '+ur:'')+(ac?' ('+ac+' 접속)':'');else P=a1+'「'+ti+'」. 『'+pb+'』.'+(ur?' '+ur:'');H=BARO.esc(P);}
return {h:H,p:P,c:cite};}
function calc(){var o=$('out');if(!v('ti')){o.innerHTML='제목을 넣어 주세요.';window._r='';return;}var r=build();CUR=r.p;
o.innerHTML='<div>참고문헌 목록에 넣을 표기</div><div style="font-size:18px;font-weight:700;color:var(--navy);margin:8px 0;word-break:break-all">'+r.h+'</div><div>본문 인용: <b>'+BARO.esc(r.c)+'</b></div>'+
'<div class="tools-row"><button type="button" class="btn ghost" id="cp1">이 표기 복사</button><button type="button" class="btn navy" id="add">+ 목록에 담기</button></div>'+
(LIST.length?'<p>담은 참고문헌 '+LIST.length+'개 (가나다·ABC 순)</p><div class="field"><textarea id="lst" rows="6" readonly>'+BARO.esc(LIST.slice().sort(function(a,b){return a.localeCompare(b,'ko')}).join('\n'))+'</textarea></div><div class="tools-row"><button type="button" class="btn navy" id="cpa">📋 목록 전체 복사</button><button type="button" class="btn ghost" id="clr">목록 비우기</button></div>':'<p>여러 자료를 차례로 넣고 "목록에 담기"를 누르면 참고문헌 목록이 정렬돼 쌓여요.</p>')+
'<p>논문·원고 분량은 <a href="/apps/charcount/">글자 수 세기</a>로 확인하세요.</p>';
$('cp1').onclick=function(){BARO.copy(CUR)};$('add').onclick=function(){if(LIST.indexOf(CUR)<0)LIST.push(CUR);calc();BARO.toast('목록에 담았어요')};
if($('cpa'))$('cpa').onclick=function(){BARO.copy(LIST.slice().sort(function(a,b){return a.localeCompare(b,'ko')}).join('\n'))};if($('clr'))$('clr').onclick=function(){LIST=[];calc()};
window._r='참고문헌 표기 완성: '+r.p;}
['ty','sy','au','yr','ti','pb','vo','ur','ac'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="APA 7판과 국내 학술지에서 흔히 쓰는 표기를 단순화한 예시입니다. 영문 저자 이름은 'Kim, B.'처럼 성, 이름 첫 글자 순으로 적어 넣으세요. 학교·학회마다 세부 규정이 다르니 제출처의 작성 지침을 꼭 확인하세요.")

APPS["contentcal"] = dict(title="콘텐츠 발행 달력 만들기", desc="시작일·기간·올릴 요일과 주제 목록, 콘텐츠 형식을 넣으면 날짜별로 무엇을 올릴지 자동으로 배치한 발행 달력을 만들고 엑셀·구글 시트에 바로 붙여 넣을 수 있게 복사해 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="sd">시작일</label><input id="sd" type="date"></div>
<div class="field"><label for="wk">기간(주)</label><input id="wk" inputmode="numeric" value="4"></div></div>
<div class="field"><label>올릴 요일</label><div class="chips" id="days"></div></div>
<div class="field"><label for="chn">채널</label><input id="chn" value="유튜브 쇼츠"></div>
<div class="field"><label for="tp">주제 목록 (한 줄에 하나, 위에서부터 차례로 배치)</label><textarea id="tp" rows="6">연말정산 미리 챙길 3가지
1인 사업자 부가세 신고 일정
월급 통장 쪼개기 실전
신년 목표 세우는 법
겨울 난방비 아끼는 법
청약 가점 올리는 법
중고 거래 사기 피하는 법
설 연휴 전 할 일
통신비 줄이는 법
자동차 보험 갱신 체크
가계부 3분 정리법
새해 저축 챌린지</textarea></div>
<div class="field"><label for="fm">형식 돌려 쓰기 (쉼표로)</label><input id="fm" value="정보형, 사례형, 질문형"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var DW=['일','월','화','수','목','금','토'],SEL={1:1,3:1,5:1},TSV='';
(function(){var d=new Date();d.setDate(d.getDate()+((8-d.getDay())%7||7));$('sd').value=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);})();
function chips(){$('days').innerHTML=[1,2,3,4,5,6,0].map(function(i){return '<button type="button" class="chip" data-d="'+i+'" aria-pressed="'+(SEL[i]?'true':'false')+'" style="'+(SEL[i]?'background:var(--navy);color:#fff':'')+'">'+DW[i]+'</button>'}).join('')}
$('days').onclick=function(e){var b=e.target.closest('button');if(!b)return;var d=+b.dataset.d;if(SEL[d])delete SEL[d];else SEL[d]=1;chips();calc();};
function calc(){var o=$('out'),m=$('sd').value.match(/(\d{4})-(\d{2})-(\d{2})/),W=Math.min(26,Math.max(1,Math.round(BARO.num($('wk').value)))),T=$('tp').value.split('\n').map(function(x){return x.trim()}).filter(Boolean),F=$('fm').value.split(',').map(function(x){return x.trim()}).filter(Boolean),ch=$('chn').value.trim();
if(!m){o.innerHTML='시작일을 골라 주세요.';window._r='';return;}if(!Object.keys(SEL).length){o.innerHTML='올릴 요일을 하나 이상 골라 주세요.';window._r='';return;}if(!T.length){o.innerHTML='주제를 한 줄 이상 적어 주세요.';window._r='';return;}
var d=new Date(+m[1],+m[2]-1,+m[3]),rows=[],k=0;for(var i=0;i<W*7;i++){var x=new Date(d);x.setDate(d.getDate()+i);if(SEL[x.getDay()]){rows.push([(x.getMonth()+1)+'/'+x.getDate(),DW[x.getDay()],F.length?F[k%F.length]:'',k<T.length?T[k]:'(주제 추가 필요)']);k++;}}
var lack=Math.max(0,rows.length-T.length);TSV='날짜\t요일\t채널\t형식\t주제\t상태\n'+rows.map(function(r){return r[0]+'\t'+r[1]+'\t'+ch+'\t'+r[2]+'\t'+r[3]+'\t준비'}).join('\n');
o.innerHTML='<div>'+BARO.esc(ch)+' · '+W+'주 동안 주 '+Object.keys(SEL).length+'회</div><div class="big">발행 '+rows.length+'개 배치 완료</div><div>'+(lack?'주제가 '+lack+'개 모자라요. 아래 "(주제 추가 필요)" 칸을 채워 주세요.':'주제 '+T.length+'개 중 '+rows.length+'개를 배치했어요'+(T.length>rows.length?' (남은 '+(T.length-rows.length)+'개는 다음 달로)':'')+'.')+'</div>'+
'<table><tr><th style="width:22%">날짜</th><th style="width:22%">형식</th><th>주제</th></tr>'+rows.map(function(r){return '<tr><td>'+r[0]+' ('+r[1]+')</td><td>'+BARO.esc(r[2])+'</td><td>'+BARO.esc(r[3])+'</td></tr>'}).join('')+'</table>'+
'<div class="field" style="margin-top:10px"><button type="button" class="btn navy" id="cp" style="width:100%">📋 엑셀·구글 시트용으로 복사</button></div>'+
'<p>제목은 <a href="/apps/shorts/">쇼츠 제목 10개 만들기</a>, 설명란은 <a href="/apps/ytdesc/">유튜브 설명란 만들기</a>로 이어서 채워 보세요.</p>';
$('cp').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(TSV).then(function(){BARO.toast('복사했어요. 시트 A1 칸에 붙여 넣으세요')});else prompt('복사하세요',TSV);};
window._r=ch+' '+W+'주 발행 달력 완성 — 콘텐츠 '+rows.length+'개, 첫 발행 '+rows[0][0]+'('+rows[0][1]+')';}
chips();['sd','wk','chn','tp','fm'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="시작일은 처음 열 때 다음 주 월요일로 자동 설정됩니다. 공휴일은 따로 빼지 않으니 달력을 보고 날짜를 조정하세요. 적은 주제는 이 기기 안에서만 배치됩니다.")

APPS["payslip"] = dict(title="급여명세서 만들기", desc="직원 이름·지급일·기본급·수당·비과세 식대를 넣으면 4대보험과 소득세(추정)를 빼 실지급액을 계산하고, 법에 정한 항목(지급·공제 항목별 금액과 계산 방법)을 담은 임금명세서를 바로 복사할 수 있게 만들어 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="co">사업장 이름</label><input id="co" value="바로상점"></div>
<div class="field"><label for="em">직원 이름 · 생년월일(또는 사번)</label><input id="em" value="김바로 · 1995.03.02"></div></div>
<div class="row2"><div class="field"><label for="ym">귀속 연월</label><input id="ym" value="2026년 12월"></div>
<div class="field"><label for="pd">지급일</label><input id="pd" value="2027.01.10"></div></div>
<div class="row2"><div class="field"><label for="bs">기본급(원)</label><input id="bs" inputmode="numeric" value="2,500,000"></div>
<div class="field"><label for="ot">연장·야간·휴일수당(원)</label><input id="ot" inputmode="numeric" value="143,544"></div></div>
<div class="field"><label for="otm">수당 계산 방법</label><input id="otm" value="연장근로 8시간 × 통상시급 11,962원(기본급 ÷ 209시간) × 1.5"></div>
<div class="row2"><div class="field"><label for="ml">식대(비과세, 원)</label><input id="ml" inputmode="numeric" value="200,000"><small>월 20만 원까지 비과세</small></div>
<div class="field"><label for="et">기타 과세 수당(원)</label><input id="et" inputmode="numeric" value="0"></div></div>
<div class="row2"><div class="field"><label for="fam">부양가족 수(본인 포함)</label><input id="fam" inputmode="numeric" value="1"></div>
<div class="field"><label for="itx">소득세 직접 입력(원)</label><input id="itx" inputmode="numeric" value="" placeholder="비우면 추정값"><small>간이세액표 금액이 있으면 넣으세요</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var DOC='';
function f10(x){return Math.floor(x/10)*10}
function ded(G){if(G<=5e6)return G*0.7;if(G<=15e6)return 3.5e6+(G-5e6)*0.4;if(G<=45e6)return 7.5e6+(G-15e6)*0.15;if(G<=1e8)return 12e6+(G-45e6)*0.05;return Math.min(2e7,14.75e6+(G-1e8)*0.02);}
function tax(t){var B=[[14e6,.06,0],[5e7,.15,1.26e6],[8.8e7,.24,5.76e6],[1.5e8,.35,15.44e6],[3e8,.38,19.94e6],[5e8,.40,25.94e6],[1e9,.42,35.94e6],[Infinity,.45,65.94e6]];for(var i=0;i<B.length;i++)if(t<=B[i][0])return Math.max(0,t*B[i][1]-B[i][2]);}
function sp(G,F){var a=F>=2?3.6e6:3.1e6,h=F>=2?[0.02,0.01]:[0.015,0.005];if(G<=3e7)return a+G*0.04;if(G<=4.5e7)return a+G*0.04-(G-3e7)*0.05;if(G<=7e7)return a+G*h[0];return a+G*h[1];}
function credit(c,G){var v=c<=1.3e6?c*0.55:715000+(c-1.3e6)*0.3,lim=G<=33e6?740000:G<=7e7?Math.max(660000,740000-(G-33e6)*0.008):G<=1.2e8?Math.max(500000,660000-(G-7e7)*0.5):Math.max(200000,500000-(G-1.2e8)*0.5);return Math.min(v,lim);}
function v(i){return $(i).value.trim()}
function calc(){var bs=BARO.num(v('bs')),ot=BARO.num(v('ot')),ml=BARO.num(v('ml')),et=BARO.num(v('et')),Y=+(v('pd').match(/20\d\d/)||[new Date().getFullYear()])[0],NP=Y>=2027?0.05:0.0475,F=Math.max(1,Math.round(BARO.num(v('fam')))),o=$('out');
if(bs<=0){o.innerHTML='기본급을 넣어 주세요.';DOC='';window._r='';return;}
var nt=Math.min(ml,200000),gross=bs+ot+ml+et,base=gross-nt,np=f10(Math.min(Math.max(base,410000),6590000)*NP),hi=f10(base*0.03595),lt=f10(base*0.004724),ei=f10(base*0.009);
var G=base*12,est=f10(Math.max(0,tax(Math.max(0,G-ded(G)-F*1.5e6-np*12-sp(G,F)))-credit(tax(Math.max(0,G-ded(G)-F*1.5e6-np*12-sp(G,F))),G))/12),man=v('itx')!=='',it=man?BARO.num(v('itx')):est,lc=f10(it*0.1),dd=np+hi+lt+ei+it+lc,net=gross-dd;
var P=[['기본급',bs,'월 소정근로 기준'],['연장·야간·휴일수당',ot,v('otm')],['식대(비과세)',ml,'월 정액'],['기타 수당',et,'']].filter(function(x){return x[1]>0}),
D=[['국민연금',np,'과세 급여 × '+(NP*100).toFixed(NP==0.05?0:2)+'%'],['건강보험',hi,'과세 급여 × 3.595%'],['장기요양보험',lt,'과세 급여 × 0.4724%'],['고용보험',ei,'과세 급여 × 0.9%'],['소득세',it,man?'간이세액표':'추정값(간이세액표로 확인)'],['지방소득세',lc,'소득세 × 10%']];
DOC='임 금 명 세 서\n'+v('co')+' · '+v('ym')+' 귀속 · 지급일 '+v('pd')+'\n성명: '+v('em')+'\n\n[지급 항목]\n'+P.map(function(x){return '- '+x[0]+': '+BARO.won(x[1])+(x[2]?' ('+x[2]+')':'')}).join('\n')+'\n지급 합계: '+BARO.won(gross)+
'\n\n[공제 항목]\n'+D.map(function(x){return '- '+x[0]+': '+BARO.won(x[1])+' ('+x[2]+')'}).join('\n')+'\n공제 합계: '+BARO.won(dd)+'\n\n실지급액: '+BARO.won(net);
o.innerHTML='<div>'+BARO.esc(v('em').split('·')[0].trim())+'님 '+BARO.esc(v('ym'))+' 실지급액</div><div class="big">'+BARO.won(net)+'</div><div>지급 합계 '+BARO.won(gross)+' − 공제 합계 '+BARO.won(dd)+(man?'':' · 소득세는 추정값')+'</div>'+
'<table><tr><th>지급 항목</th><th>금액</th></tr>'+P.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+BARO.won(x[1])+'</td></tr>'}).join('')+'</table>'+
'<table><tr><th>공제 항목</th><th>금액</th></tr>'+D.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+BARO.won(x[1])+'</td></tr>'}).join('')+'</table>'+
'<div class="field" style="margin-top:10px"><textarea id="doc" rows="12" readonly>'+BARO.esc(DOC)+'</textarea></div><div class="field"><button type="button" class="btn navy" id="cp" style="width:100%">📋 임금명세서 복사</button></div>'+
'<p>수당 금액은 <a href="/apps/overtime/">연장·야간·휴일수당 계산기</a>, 회사 부담 4대보험까지 합친 비용은 <a href="/apps/hirecost/">직원 1명 인건비 계산기</a>로 확인하세요.</p>';
$('cp').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(DOC).then(function(){BARO.toast('임금명세서를 복사했어요')});else prompt('복사하세요',DOC);};
window._r=v('ym')+' 임금명세서 완성 — 지급 '+BARO.won(gross)+', 공제 '+BARO.won(dd)+', 실지급 '+BARO.won(net);}
['co','em','ym','pd','bs','ot','otm','ml','et','fam','itx'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="작성 도우미이며 세무·노무 자문이 아닙니다. 국민연금은 지급일이 2027년이면 5%, 2026년이면 4.75%로 셈합니다. 건강보험은 3.595%, 장기요양 0.4724%와 고용보험 0.9%는 2026년 요율이라 2027년 고지 금액과 다를 수 있습니다. 소득세는 간이세액표 산식을 단순화한 추정값이니 국세청 근로소득 간이세액표 금액으로 바꿔 넣으세요. 국민연금은 신고한 기준소득월액, 건강보험은 보수월액 기준이라 실제 고지액과 다를 수 있습니다. 임금명세서 기재 항목은 고용노동부 안내로 확인하세요.")

APPS["shoprent"] = dict(title="상가 임대료 인상 계산기", desc="지금 상가 보증금·월세와 건물주가 요구한 금액을 넣으면 인상률이 몇 %인지, 상가건물 임대차보호법의 5% 상한 안에서 올릴 수 있는 최대 금액, 환산보증금이 얼마인지 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="d0">지금 보증금(원)</label><input id="d0" inputmode="numeric" value="30,000,000"></div>
<div class="field"><label for="m0">지금 월세(원)</label><input id="m0" inputmode="numeric" value="2,000,000"></div></div>
<div class="row2"><div class="field"><label for="d1">요구받은 보증금(원)</label><input id="d1" inputmode="numeric" value="30,000,000"></div>
<div class="field"><label for="m1">요구받은 월세(원)</label><input id="m1" inputmode="numeric" value="2,200,000"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function pc(a,b){return a>0?((b-a)/a*100):0}
function calc(){var d0=BARO.num($('d0').value),m0=BARO.num($('m0').value),d1=BARO.num($('d1').value),m1=BARO.num($('m1').value),o=$('out');
if(d0+m0<=0){o.innerHTML='지금 보증금과 월세를 넣어 주세요.';window._r='';return;}
var h0=d0+m0*100,h1=d1+m1*100,pm=pc(m0,m1),pd=pc(d0,d1),ph=pc(h0,h1),over=pm>5.0001||pd>5.0001;
o.innerHTML='<div>월세 인상률 '+pm.toFixed(2)+'% · 보증금 인상률 '+pd.toFixed(2)+'%</div><div class="big">'+(over?'⚠️ 5% 상한 초과':'✅ 5% 안쪽')+'</div><div>'+(over?'요구액이 지금보다 5%를 넘게 올랐어요.':'요구액이 지금 금액의 5% 이내예요.')+'</div>'+
'<table><tr><th>항목</th><th>지금</th><th>5% 상한</th><th>요구액</th></tr><tr><td>월세</td><td>'+BARO.won(m0)+'</td><td>'+BARO.won(m0*1.05)+'</td><td>'+BARO.won(m1)+'</td></tr><tr><td>보증금</td><td>'+BARO.won(d0)+'</td><td>'+BARO.won(d0*1.05)+'</td><td>'+BARO.won(d1)+'</td></tr></table>'+
'<table><tr><th>환산보증금 (보증금 + 월세×100)</th><th>금액</th></tr><tr><td>지금</td><td>'+BARO.won(h0)+'</td></tr><tr><td>요구액 기준</td><td>'+BARO.won(h1)+' ('+(ph>=0?'+':'')+ph.toFixed(2)+'%)</td></tr><tr><td>월세 1년 차이</td><td>'+BARO.won((m1-m0)*12)+'</td></tr></table>'+
'<p>환산보증금이 지역별 기준 금액 이하인지에 따라 법의 적용 범위가 달라져요. 기준 금액은 법령(상가건물 임대차보호법 시행령)이나 대한법률구조공단·상가건물임대차분쟁조정위원회에서 확인하세요. 같은 임대차에서 올린 지 1년이 안 됐다면 다시 올려 달라고 할 수 없어요.</p>'+
'<p>월세가 매출에 비해 적당한지는 <a href="/apps/bep/">손익분기점 계산기</a>, 새 가게 비용은 <a href="/apps/startcost/">가게 창업 비용 계산기</a>로 확인해 보세요.</p>';
window._r='상가 월세 '+BARO.won(m0)+'→'+BARO.won(m1)+' 인상률 '+pm.toFixed(1)+'% — '+(over?'5% 상한 초과':'5% 이내');}
['d0','m0','d1','m1'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="법률 자문이 아닌 정보 제공용 계산 예시입니다. 상가건물 임대차보호법은 차임·보증금 증액을 청구 당시 금액의 5% 이내로, 증액 후 1년 이내 재증액을 제한하지만, 환산보증금이 지역별 기준을 넘는 경우 등 적용 여부와 해석은 사안마다 다릅니다. 기준 금액과 구체적 판단은 법제처 국가법령정보센터, 대한법률구조공단(132), 상가건물임대차분쟁조정위원회에서 확인하세요.")

APPS["shift"] = dict(title="알바 근무표 만들기", desc="직원별 근무 요일과 시간을 한 줄씩 적으면 주간 근무표를 표로 정리하고, 사람마다 주 근무시간·주휴수당 대상 여부·주급 추정액과 가게 전체 인건비를 계산합니다.", body=r"""
<div class="field"><label for="tx">근무 (한 줄에 한 사람: 이름 | 요일 시작-끝 | …)</label><textarea id="tx" rows="5">김바로 | 월 10-15 | 수 10-15 | 금 10-15 | 토 12-18
이하나 | 화 09-18 | 목 09-18
박두리 | 토 18-22 | 일 10-16</textarea><small>시간은 10-15, 9:30-14, 18-22 처럼. 밤을 넘기면 22-06 처럼 적어요.</small></div>
<div class="row2"><div class="field"><label for="w">시급(원)</label><input id="w" inputmode="numeric" value="12,000"><small>올해 최저임금 이상인지 꼭 확인</small></div>
<div class="field"><label><input type="checkbox" id="brk" checked style="width:auto"> 법정 휴게시간 빼기 (4시간 30분 · 8시간 1시간)</label></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var DW=['월','화','수','목','금','토','일'],TSV='';
function tm(s){var m=s.match(/^(\d{1,2})(?::(\d{2}))?$/);return m?(+m[1])*60+(+(m[2]||0)):null}
function calc(){var W=BARO.num($('w').value),bk=$('brk').checked,o=$('out'),P=[],night=0,bad=[];
$('tx').value.split('\n').forEach(function(l){if(!l.trim())return;var p=l.split('|').map(function(x){return x.trim()}),nm=p[0],g=['','','','','','',''],h=0;
p.slice(1).forEach(function(s){var m=s.match(/^([월화수목금토일])\s*([\d:]+)\s*[-~]\s*([\d:]+)$/);if(!m){if(s)bad.push(nm+': '+s);return}var a=tm(m[2]),b=tm(m[3]);if(a===null||b===null){bad.push(nm+': '+s);return}if(b<=a)b+=1440;var d=b-a,br=bk?(d>=480?60:d>=240?30:0):0;if(a<360||b>1320)night=1;var di=DW.indexOf(m[1]);g[di]=(g[di]?g[di]+',':'')+m[2]+'-'+m[3];h+=(d-br)/60;});
if(nm)P.push({n:nm,g:g,h:h});});
if(!P.length){o.innerHTML='근무를 "이름 | 월 10-15" 처럼 적어 주세요.';window._r='';return;}
var tot=0,th=0;P.forEach(function(x){x.j=x.h>=15?Math.min(8,x.h/40*8):0;x.pay=(x.h+x.j)*W;tot+=x.pay;th+=x.h;});
TSV='이름\t'+DW.join('\t')+'\t주 시간\t주휴\t주급(추정)\n'+P.map(function(x){return x.n+'\t'+x.g.join('\t')+'\t'+x.h+'\t'+(x.j?x.j.toFixed(1)+'시간':'-')+'\t'+Math.round(x.pay)}).join('\n');
o.innerHTML='<div>'+P.length+'명 · 주 '+(Math.round(th*10)/10)+'시간</div><div class="big">한 주 인건비 '+BARO.won(tot)+'</div><div>한 달(4.345주) 약 '+BARO.won(tot*4.345)+' · 주휴수당 포함 추정</div>'+
'<table style="font-size:12px"><tr><th style="width:18%">이름</th>'+DW.map(function(d){return '<th style="text-align:center;padding:4px 1px">'+d+'</th>'}).join('')+'</tr>'+P.map(function(x){return '<tr><td>'+BARO.esc(x.n)+'</td>'+x.g.map(function(c){return '<td style="font-size:11px;padding:4px 1px;text-align:center">'+(c?c.split(','):[]).map(function(z){var q=z.split('-');return BARO.esc(q[0])+'<br>~'+BARO.esc(q[1]||'')}).join('<br>')+'</td>'}).join('')+'</tr>'}).join('')+'</table>'+
'<table><tr><th>이름</th><th>주 시간</th><th>주휴</th><th>주급(추정)</th></tr>'+P.map(function(x){return '<tr><td>'+BARO.esc(x.n)+'</td><td>'+(Math.round(x.h*10)/10)+'시간</td><td>'+(x.j?x.j.toFixed(1)+'시간':'대상 아님')+'</td><td>'+BARO.won(x.pay)+'</td></tr>'}).join('')+'</table>'+
(bad.length?'<p style="color:#c0392b">읽지 못한 칸: '+BARO.esc(bad.join(', '))+'</p>':'')+(night?'<p style="color:#c0392b">밤 10시~아침 6시 근무가 있어요. 상시 5명 이상 사업장은 야간수당(50% 가산)이 붙으니 <a href="/apps/overtime/">연장·야간·휴일수당 계산기</a>로 따로 확인하세요.</p>':'')+
'<div class="field" style="margin-top:10px"><button type="button" class="btn navy" id="cp" style="width:100%">📋 엑셀·구글 시트용 근무표 복사</button></div>'+
'<p>주 15시간 이상 일하면 주휴수당 대상이에요. 계약서는 <a href="/apps/contract/">근로계약서 초안 만들기</a>로 함께 준비하세요.</p>';
$('cp').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(TSV).then(function(){BARO.toast('근무표를 복사했어요. 시트에 붙여 넣으세요')});else prompt('복사하세요',TSV);};
window._r='알바 '+P.length+'명 주간 근무표 완성 — 주 '+(Math.round(th*10)/10)+'시간, 한 주 인건비 약 '+BARO.won(tot);}
['tx','w','brk'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="교육·정보 제공용 추정 계산입니다. 주휴수당은 주 15시간 이상이면 (주 근무시간 ÷ 40 × 8시간, 최대 8시간)으로 계산했고, 매주 소정근로일을 다 채웠다고 가정했습니다. 연장·야간·휴일 가산수당과 4대보험은 빠져 있습니다. 최저임금과 세부 요건은 고용노동부 안내로 확인하세요.")

APPS["dutchpay"] = dict(title="더치페이 정산 계산기", desc="여러 사람이 나눠 낸 금액을 한 줄씩 적으면 1인당 부담액을 계산하고, 누가 누구에게 얼마를 보내면 끝나는지 송금 횟수가 가장 적은 정산표를 만들어 줍니다.", body=r"""
<div class="field"><label for="tx">낸 돈 (한 줄에 한 사람: 이름 금액)</label><textarea id="tx" rows="5">민수 120,000
지영 45,000
현우 0
서연 30,000</textarea><small>돈을 안 낸 사람도 이름 0 으로 적어 주세요. 같은 이름은 합쳐서 계산해요.</small></div>
<div class="field"><label for="u">송금 금액 단위</label><select id="u"><option value="1">1원 단위</option><option value="10" selected>10원 단위</option><option value="100">100원 단위</option><option value="1000">1,000원 단위</option></select></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var o=$('out'),M={},order=[],U=+$('u').value||1;
$('tx').value.split('\n').forEach(function(l){l=l.trim();if(!l)return;var m=l.match(/^(.+?)[\s:=,]+([0-9][0-9,]*)\s*원?$/),nm,a;if(m){nm=m[1].trim();a=BARO.num(m[2]);}else{nm=l;a=0;}if(!(nm in M)){M[nm]=0;order.push(nm);}M[nm]+=a;});
var N=order.length;if(N<2){o.innerHTML='두 사람 이상을 "이름 금액" 처럼 적어 주세요.';window._r='';return;}
var T=0;order.forEach(function(k){T+=M[k]});if(T<=0){o.innerHTML='낸 돈이 모두 0원이에요. 금액을 넣어 주세요.';window._r='';return;}
var S=T/N,cr=[],dr=[];order.forEach(function(k){var b=M[k]-S;if(b>0.005)cr.push({n:k,b:b});else if(b<-0.005)dr.push({n:k,b:-b});});
cr.sort(function(a,b){return b.b-a.b});dr.sort(function(a,b){return b.b-a.b});
var tx=[],i=0,j=0;while(i<dr.length&&j<cr.length){var x=Math.min(dr[i].b,cr[j].b);tx.push([dr[i].n,cr[j].n,x]);dr[i].b-=x;cr[j].b-=x;if(dr[i].b<0.005)i++;if(cr[j].b<0.005)j++;}
var ex=0,rd=0;tx.forEach(function(t){ex+=t[2];t[3]=Math.round(t[2]/U)*U;rd+=t[3];});
o.innerHTML='<div>'+N+'명 · 총 '+BARO.won(T)+'</div><div class="big">1인당 '+BARO.won(S)+'</div><div>보낼 송금 '+tx.length+'번이면 정산 끝</div>'+
'<table><tr><th>보내는 사람</th><th>받는 사람</th><th>금액</th></tr>'+(tx.length?tx.map(function(t){return '<tr><td>'+BARO.esc(t[0])+'</td><td>'+BARO.esc(t[1])+'</td><td>'+BARO.won(t[3])+'</td></tr>'}).join(''):'<tr><td colspan="3">모두 똑같이 냈어요. 보낼 돈이 없어요.</td></tr>')+'</table>'+
'<table><tr><th>이름</th><th>낸 돈</th><th>더 낸 돈(+)/덜 낸 돈(−)</th></tr>'+order.map(function(k){var b=M[k]-S;return '<tr><td>'+BARO.esc(k)+'</td><td>'+BARO.won(M[k])+'</td><td>'+(b>=0?'+':'−')+BARO.won(Math.abs(b))+'</td></tr>'}).join('')+'</table>'+
(Math.abs(rd-ex)>=1?'<p>'+U.toLocaleString('ko-KR')+'원 단위로 맞추느라 송금 합계가 '+BARO.won(Math.abs(rd-ex))+' '+(rd>ex?'많아요':'적어요')+'. 받는 사람끼리 조정하세요.</p>':'')+
'<p>모임 통장이 따로 있다면 <a href="/apps/splitbank/">월급 통장 쪼개기</a>로 매달 모임비도 미리 떼어 두세요.</p>';
window._r=N+'명 총 '+BARO.won(T)+' → 1인당 '+BARO.won(S)+', 송금 '+tx.length+'번이면 정산 끝\n'+tx.map(function(t){return t[0]+' → '+t[1]+' '+BARO.won(t[3])}).join('\n');}
['tx','u'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="교육·생활 편의용 계산 도구이며 금융상품이나 투자를 권유하지 않습니다. 모두 똑같이 나누는 방식으로 계산했습니다. 실제 송금 전에 금액을 한 번 더 확인하세요.")

APPS["subs"] = dict(title="구독료 정리 계산기", desc="OTT·음악·쇼핑 멤버십·AI 도구처럼 매달·매년 빠져나가는 구독을 한 줄씩 적으면 한 달·1년·10년 합계와 비싼 순서를 보여 주고, 잘 안 쓰는 구독을 끊으면 얼마를 아끼는지 계산합니다.", body=r"""
<div class="field"><label for="tx">구독 목록 (한 줄에 하나: 이름 금액 월/년/주 [안씀])</label><textarea id="tx" rows="7">영상 OTT 13,500 월
음악 스트리밍 11,000 월
쇼핑 멤버십 7,900 월
AI 도구 29,000 월
클라우드 저장공간 24,000 년
헬스장 60,000 월 안씀</textarea><small>금액은 예시예요. 카드 명세서를 보고 내 금액으로 바꾸세요. 기간을 안 적으면 '월'로 봐요. 잘 안 쓰면 끝에 '안씀'.</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var o=$('out'),L=[],bad=[];
$('tx').value.split('\n').forEach(function(l){l=l.trim();if(!l)return;var ms=l.match(/[0-9][0-9,]*/g);if(!ms){bad.push(l);return}var am=ms[ms.length-1],pos=l.lastIndexOf(am),nm=l.slice(0,pos).trim()||'구독',rest=l.slice(pos+am.length),a=BARO.num(am),per=/년|연/.test(rest)?'년':/주/.test(rest)?'주':'월',mo=per==='년'?a/12:per==='주'?a*52/12:a;L.push({n:nm,a:a,p:per,m:mo,x:/안\s*씀|해지/.test(rest)});});
if(!L.length){o.innerHTML='"넷플릭스 13500 월" 처럼 적어 주세요.';window._r='';return;}
var M=0,X=0;L.forEach(function(s){M+=s.m;if(s.x)X+=s.m;});L.sort(function(a,b){return b.m-a.m});
o.innerHTML='<div>구독 '+L.length+'개 · 하루 약 '+BARO.won(M*12/365)+'</div><div class="big">한 달 '+BARO.won(M)+'</div><div>1년 '+BARO.won(M*12)+' · 10년이면 '+BARO.won(M*120)+'</div>'+
'<table><tr><th>구독</th><th>결제</th><th>한 달 환산</th></tr>'+L.map(function(s){return '<tr><td>'+BARO.esc(s.n)+(s.x?' <b style="color:#c0392b">안씀</b>':'')+'</td><td>'+BARO.won(s.a)+'/'+s.p+'</td><td>'+BARO.won(s.m)+'</td></tr>'}).join('')+'</table>'+
(X>0?'<p><b>안 쓰는 구독을 끊으면 1년에 '+BARO.won(X*12)+' 아껴요.</b> (한 달 '+BARO.won(X)+')</p>':'<p>잘 안 쓰는 구독 끝에 \'안씀\'을 적으면 끊었을 때 아끼는 돈을 계산해 드려요.</p>')+
(bad.length?'<p style="color:#c0392b">금액을 못 읽은 줄: '+BARO.esc(bad.join(', '))+'</p>':'')+
'<p>아낀 돈을 어디에 둘지는 <a href="/apps/splitbank/">월급 통장 쪼개기</a>, 모으면 얼마가 되는지는 <a href="/apps/compound/">복리 계산기</a>로 이어서 보세요.</p>';
window._r='내 구독료 한 달 '+BARO.won(M)+', 1년이면 '+BARO.won(M*12)+(X>0?' — 안 쓰는 것만 끊어도 1년 '+BARO.won(X*12)+' 절약':'');}
$('tx').addEventListener('input',calc);calc();""", note="교육·생활 편의용 정리 도구이며 금융상품이나 투자를 권유하지 않습니다. 연 결제는 12로, 주 결제는 52주 ÷ 12달로 나눠 한 달 금액으로 바꿨습니다. 해지 조건과 위약금은 각 서비스 약관을 확인하세요.")

APPS["carcost"] = dict(title="자동차 유지비 계산기", desc="한 달 주행거리·연비·주유 단가와 보험료·자동차세·정비비·주차비·할부금을 넣으면 내 차의 한 달·1년 유지비와 1km 달릴 때 드는 돈, 항목별 비중을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="km">한 달 주행거리(km)</label><input id="km" inputmode="numeric" value="1,250"><small>1년 1만 5천 km면 1,250</small></div>
<div class="field"><label for="ef">연비(km/L)</label><input id="ef" inputmode="decimal" value="12"><small>전기차는 km/kWh</small></div></div>
<div class="row2"><div class="field"><label for="fp">주유 단가(원/L)</label><input id="fp" inputmode="numeric" value="1,700"><small>내가 주로 넣는 주유소 가격 (전기차는 충전 단가)</small></div>
<div class="field"><label for="ins">자동차보험료(원/년)</label><input id="ins" inputmode="numeric" value="900,000"></div></div>
<div class="row2"><div class="field"><label for="tax">자동차세(원/년)</label><input id="tax" inputmode="numeric" value="300,000"><small>고지서 금액(지방교육세 포함)</small></div>
<div class="field"><label for="mt">정비·소모품(원/년)</label><input id="mt" inputmode="numeric" value="500,000"><small>엔진오일·타이어·세차 등</small></div></div>
<div class="row2"><div class="field"><label for="pk">주차·통행료(원/월)</label><input id="pk" inputmode="numeric" value="100,000"></div>
<div class="field"><label for="ln">할부·리스(원/월)</label><input id="ln" inputmode="numeric" value="0"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var g=function(i){return BARO.num($(i).value)},km=g('km'),ef=g('ef'),o=$('out');
var I=[['기름값(충전비)',ef>0?km/ef*g('fp'):0],['보험료',g('ins')/12],['자동차세',g('tax')/12],['정비·소모품',g('mt')/12],['주차·통행료',g('pk')],['할부·리스',g('ln')]],M=0;
I.forEach(function(x){M+=x[1]});if(M<=0){o.innerHTML='금액을 넣어 주세요.';window._r='';return;}
var pk=km>0?M/km:0;
o.innerHTML='<div>내 차 한 달 유지비</div><div class="big">'+BARO.won(M)+'</div><div>1년 '+BARO.won(M*12)+(km>0?' · 1km당 '+BARO.won(pk):'')+'</div>'+
'<table><tr><th>항목</th><th>한 달</th><th>비중</th></tr>'+I.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+BARO.won(x[1])+'</td><td>'+Math.round(x[1]/M*100)+'%</td></tr>'}).join('')+'</table>'+
(km>0&&ef>0?'<p>한 달 기름 '+(Math.round(km/ef*10)/10).toLocaleString('ko-KR')+'L. 주유 단가가 100원 오르면 한 달 '+BARO.won(km/ef*100)+' 더 들어요.</p>':'')+
'<p>할부로 살 계획이라면 <a href="/apps/carloan/">자동차 할부 계산기</a>로 매달 낼 돈을 먼저 확인하세요.</p>';
window._r='내 차 유지비 한 달 '+BARO.won(M)+', 1년 '+BARO.won(M*12)+(km>0?' — 1km 달릴 때마다 '+BARO.won(pk):'');}
['km','ef','fp','ins','tax','mt','pk','ln'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="교육·생활 편의용 계산 예시이며 금융상품이나 투자를 권유하지 않습니다. 기본값은 예시이니 내 보험 증권·자동차세 고지서·주유 영수증 금액으로 바꿔 넣으세요. 감가상각(차값 하락)은 빠져 있습니다.")

APPS["timezone"] = dict(title="해외 회의 시간 맞추기", desc="기준 도시의 회의 날짜·시간을 넣으면 뉴욕·런던·싱가포르 등 최대 4개 도시의 현지 시간과 날짜를 한 번에 보여 주고, 모든 도시가 근무시간(9~18시)에 걸리는 시간대를 찾아 줍니다. 서머타임도 자동 반영합니다.", body=r"""
<div class="row2"><div class="field"><label for="d">회의 날짜</label><input id="d" type="date"></div>
<div class="field"><label for="t">기준 도시 시간</label><input id="t" type="time" value="09:00"></div></div>
<div class="row2"><div class="field"><label for="c0">기준 도시</label><select id="c0"></select></div>
<div class="field"><label for="c1">상대 도시 1</label><select id="c1"></select></div></div>
<div class="row2"><div class="field"><label for="c2">상대 도시 2</label><select id="c2"></select></div>
<div class="field"><label for="c3">상대 도시 3</label><select id="c3"></select></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var Z=[['서울','Asia/Seoul'],['도쿄','Asia/Tokyo'],['베이징·상하이','Asia/Shanghai'],['홍콩','Asia/Hong_Kong'],['타이베이','Asia/Taipei'],['싱가포르','Asia/Singapore'],['하노이·호찌민','Asia/Ho_Chi_Minh'],['방콕','Asia/Bangkok'],['자카르타','Asia/Jakarta'],['뉴델리·뭄바이','Asia/Kolkata'],['두바이','Asia/Dubai'],['런던','Europe/London'],['파리·베를린','Europe/Paris'],['뉴욕','America/New_York'],['시카고','America/Chicago'],['로스앤젤레스','America/Los_Angeles'],['토론토','America/Toronto'],['상파울루','America/Sao_Paulo'],['시드니','Australia/Sydney'],['오클랜드','Pacific/Auckland']],WD=['일','월','화','수','목','금','토'];
var DEF=['Asia/Seoul','America/New_York','Europe/London','Asia/Singapore'];
[0,1,2,3].forEach(function(k){$('c'+k).innerHTML=(k>1?'<option value="">(선택 안 함)</option>':'')+Z.map(function(z){return '<option value="'+z[1]+'"'+(z[1]===DEF[k]?' selected':'')+'>'+z[0]+'</option>'}).join('')});
(function(){var n=new Date();$('d').value=n.getFullYear()+'-'+('0'+(n.getMonth()+1)).slice(-2)+'-'+('0'+n.getDate()).slice(-2)})();
function parts(tz,t){var p={};new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(new Date(t)).forEach(function(x){p[x.type]=x.value});return {y:+p.year,mo:+p.month,d:+p.day,h:(+p.hour)%24,mi:+p.minute}}
function off(tz,t){var p=parts(tz,t);return (Date.UTC(p.y,p.mo-1,p.d,p.h,p.mi)-Math.floor(t/60000)*60000)/60000}
function inst(tz,y,mo,d,h,mi){var g=Date.UTC(y,mo-1,d,h,mi),t=g-off(tz,g)*60000;return g-off(tz,t)*60000}
function nm(tz){for(var i=0;i<Z.length;i++)if(Z[i][1]===tz)return Z[i][0];return tz}
function fmt(p){return p.mo+'월 '+p.d+'일('+WD[new Date(Date.UTC(p.y,p.mo-1,p.d)).getUTCDay()]+') '+('0'+p.h).slice(-2)+':'+('0'+p.mi).slice(-2)}
function work(p){var x=p.h+p.mi/60;return x>=9&&x<18}
function calc(){var o=$('out'),dv=$('d').value.split('-'),tv=$('t').value.split(':');if(dv.length<3||tv.length<2){o.innerHTML='날짜와 시간을 넣어 주세요.';window._r='';return;}
var y=+dv[0],mo=+dv[1],d=+dv[2],h=+tv[0],mi=+tv[1],C=[];[0,1,2,3].forEach(function(k){var v=$('c'+k).value;if(v&&C.indexOf(v)<0)C.push(v)});
var base=C[0],t=inst(base,y,mo,d,h,mi),R=C.map(function(z){var p=parts(z,t);return {z:z,p:p,w:work(p),o:off(z,t)}});
var best=0,sl=[];for(var k=0;k<48;k++){var tk=inst(base,y,mo,d,Math.floor(k/2),k%2*30),sc=0;C.forEach(function(z){if(work(parts(z,tk)))sc++});sl.push(sc);if(sc>best)best=sc;}
var rg=[],st=-1;for(k=0;k<=48;k++){if(k<48&&sl[k]===best){if(st<0)st=k}else if(st>=0){rg.push([st,k]);st=-1}}
var hm=function(k){return ('0'+Math.floor(k/2)).slice(-2)+':'+(k%2?'30':'00')};
o.innerHTML='<div>'+nm(base)+' '+fmt(R[0].p)+' 회의는</div><div class="big" style="font-size:24px">'+R.slice(1).map(function(r){return nm(r.z)+' '+('0'+r.p.h).slice(-2)+':'+('0'+r.p.mi).slice(-2)}).join(' · ')+'</div>'+
'<table><tr><th>도시</th><th>현지 날짜·시간</th><th>시차</th><th>근무시간</th></tr>'+R.map(function(r){var df=(r.o-R[0].o)/60;return '<tr><td>'+nm(r.z)+'</td><td>'+fmt(r.p)+'</td><td>'+(df===0?'기준':(df>0?'+':'')+df+'시간')+'</td><td>'+(r.w?'✅ 근무 중':(r.p.h<7||r.p.h>=22?'🌙 한밤':'⚠️ 근무 외'))+'</td></tr>'}).join('')+'</table>'+
(C.length>1?'<p><b>'+(best===C.length?'모든 도시가 근무시간(9~18시)인 때':'모두 맞는 때는 없어요. '+best+'개 도시가 근무 중인 때')+'</b> — '+nm(base)+' 기준 '+rg.slice(0,4).map(function(a){return hm(a[0])+'~'+hm(a[1]%48===0&&a[1]===48?48:a[1]).replace('24:00','24:00')}).join(', ')+'</p>':'')+
'<p>회의가 끝나면 <a href="/apps/minutes/">회의 할 일 뽑기</a>로 담당자·기한을 바로 정리하세요.</p>';
window._r=nm(base)+' '+fmt(R[0].p)+' 회의 = '+R.slice(1).map(function(r){return nm(r.z)+' '+fmt(r.p)}).join(' · ');}
['d','t','c0','c1','c2','c3'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="브라우저에 들어 있는 세계 시간대 정보(서머타임 포함)로 계산합니다. 각 나라의 공휴일과 회사별 근무시간은 반영하지 않으니 초대장을 보내기 전에 상대에게 한 번 더 확인하세요.")

APPS["signature"] = dict(title="이메일 서명 만들기", desc="이름·직함·회사·전화·이메일·웹사이트를 넣으면 지메일·아웃룩·네이버 메일에 붙여 넣을 수 있는 깔끔한 이메일 서명을 만들어 주고, 서식 그대로 또는 HTML 코드로 복사할 수 있습니다.", body=r"""
<div class="row2"><div class="field"><label for="n">이름</label><input id="n" value="홍길동"></div>
<div class="field"><label for="j">직함·부서</label><input id="j" value="대표"></div></div>
<div class="row2"><div class="field"><label for="co">회사</label><input id="co" value="바로상사"></div>
<div class="field"><label for="ph">전화</label><input id="ph" inputmode="tel" value="010-1234-5678"></div></div>
<div class="row2"><div class="field"><label for="em">이메일</label><input id="em" inputmode="email" value="hong@example.com"></div>
<div class="field"><label for="web">웹사이트</label><input id="web" inputmode="url" value="https://example.com"></div></div>
<div class="field"><label for="ad">주소 (선택)</label><input id="ad" value=""></div>
<div class="row2"><div class="field"><label for="sl">한 줄 문구 (선택)</label><input id="sl" value="설치 없이 바로 쓰는 업무 도구를 만듭니다"></div>
<div class="field"><label for="col">포인트 색</label><select id="col"><option value="#0F2347">네이비</option><option value="#B8860B">골드</option><option value="#1E7A4C">그린</option><option value="#B03A2E">레드</option><option value="#555555">그레이</option></select></div></div>
<div class="result" id="out" aria-live="polite"></div>
<div class="tools-row"><button type="button" class="btn navy" id="cpRich">서명 복사 (서식 포함)</button><button type="button" class="btn ghost" id="cpHtml">HTML 코드 복사</button></div>""", js=r"""
var SIG='',TXT='';
function v(i){return $(i).value.trim()}
function calc(){var e=BARO.esc,c=$('col').value,N=v('n'),J=v('j'),CO=v('co'),P=v('ph'),E=v('em'),W=v('web'),A=v('ad'),S=v('sl'),o=$('out');
if(!N&&!CO){o.innerHTML='이름이나 회사를 넣어 주세요.';SIG='';window._r='';return;}
var wh=W;if(W&&!/^https?:\/\//i.test(W)&&/^[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(W))wh='https://'+W;var wok=/^https?:\/\/[^\s<>"]+$/i.test(wh),eok=/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(E);
var L=[];if(J||CO)L.push(e([J,CO].filter(Boolean).join(' | ')));var cl=[];if(P)cl.push('T. '+e(P));if(E)cl.push('E. '+(eok?'<a href="mailto:'+e(E)+'" style="color:'+c+';text-decoration:none">'+e(E)+'</a>':e(E)));if(cl.length)L.push(cl.join('&nbsp;&nbsp;'));
if(W)L.push(wok?'<a href="'+e(wh)+'" style="color:'+c+';text-decoration:none">'+e(W.replace(/^https?:\/\//i,'').replace(/\/$/,''))+'</a>':e(W));
SIG='<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,\'Malgun Gothic\',\'Apple SD Gothic Neo\',sans-serif;font-size:13px;color:#333333;line-height:1.6"><tr><td style="border-left:4px solid '+c+';padding:2px 0 2px 12px">'+
(N?'<div style="font-size:16px;font-weight:bold;color:'+c+'">'+e(N)+'</div>':'')+L.map(function(x){return '<div>'+x+'</div>'}).join('')+(A?'<div style="color:#777777;font-size:12px">'+e(A)+'</div>':'')+(S?'<div style="color:#777777;font-size:12px;font-style:italic">'+e(S)+'</div>':'')+'</td></tr></table>';
TXT=[N,[J,CO].filter(Boolean).join(' | '),[P&&'T. '+P,E&&'E. '+E].filter(Boolean).join('  '),W,A,S].filter(Boolean).join('\n');
o.innerHTML='<div>미리보기</div><div id="sigbox" style="background:#fff;border-radius:10px;padding:16px;margin:8px 0;overflow-x:auto">'+SIG+'</div>'+
'<p><b>붙여 넣는 곳</b> — 지메일: 설정 → 모든 설정 보기 → 서명 · 아웃룩: 설정 → 메일 → 작성 및 회신 → 전자 메일 서명 · 네이버 메일: 환경설정 → 서명 관리. \'서명 복사(서식 포함)\'를 누른 뒤 서명 칸에 붙여 넣으세요.</p>'+
(W&&!wok?'<p style="color:#c0392b">웹사이트 주소를 링크로 만들 수 없어 글자로만 넣었어요. https:// 로 시작하게 적어 주세요.</p>':'')+(E&&!eok?'<p style="color:#c0392b">이메일 형식을 확인해 주세요.</p>':'')+
'<p>첫 메일 본문은 <a href="/apps/bizmail/">업무 메일 만들기</a>로 10초 만에 써 보세요.</p>';
window._r=TXT;}
function fb(){var b=$('sigbox');if(!b)return;var r=document.createRange();r.selectNodeContents(b);var s=getSelection();s.removeAllRanges();s.addRange(r);var ok=false;try{ok=document.execCommand('copy')}catch(x){}s.removeAllRanges();BARO.toast(ok?'서명을 복사했어요. 메일 서명 칸에 붙여 넣으세요':'미리보기를 길게 눌러 복사하세요');}
$('cpRich').onclick=function(){if(!SIG)return;try{if(navigator.clipboard&&window.ClipboardItem){navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([SIG],{type:'text/html'}),'text/plain':new Blob([TXT],{type:'text/plain'})})]).then(function(){BARO.toast('서명을 복사했어요. 메일 서명 칸에 붙여 넣으세요')},fb);return;}}catch(x){}fb();};
$('cpHtml').onclick=function(){if(SIG)BARO.copy(SIG);};
['n','j','co','ph','em','web','ad','sl','col'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="기본값은 예시입니다. 서명은 이 기기 안에서만 만들어지며, 메일 프로그램에 따라 글꼴·여백이 조금 달라 보일 수 있습니다.")

APPS["imgshrink"] = dict(title="이미지 용량 줄이기", desc="사진·이미지 파일을 고르면 가로 크기와 화질을 조절해 JPEG·WebP로 다시 저장하고, 원래 용량과 줄어든 용량을 비교해 바로 내려받게 해 줍니다. 파일은 서버로 올라가지 않고 이 기기 안에서만 처리됩니다.", body=r"""
<div class="field"><label for="f">이미지 파일</label><input id="f" type="file" accept="image/*"><small>고르기 전에는 예시 이미지로 보여 드려요. 파일은 서버로 보내지 않아요.</small></div>
<div class="row2"><div class="field"><label for="mw">최대 가로 크기</label><select id="mw"><option value="0">원본 크기 유지</option><option value="2560">2560px</option><option value="1920">1920px (블로그·홈페이지)</option><option value="1280" selected>1280px (메일·메신저)</option><option value="1080">1080px (인스타그램)</option><option value="800">800px (상세페이지 조각)</option></select></div>
<div class="field"><label for="tp">저장 형식</label><select id="tp"><option value="image/jpeg">JPEG (어디서나 열림)</option><option value="image/webp">WebP (더 작음)</option></select></div></div>
<div class="field"><label for="q">화질 <b id="qv">80</b>%</label><input id="q" type="range" min="30" max="100" step="5" value="80" style="padding:0"></div>
<div class="result" id="out" aria-live="polite">예시 이미지를 준비하는 중…</div>""", js=r"""
var IM=null,SZ=0,NM='예시 이미지',U0=null,TM=null;
function kb(b){return b>=1048576?(b/1048576).toFixed(2)+'MB':Math.max(1,Math.round(b/1024)).toLocaleString('ko-KR')+'KB'}
function load(blob){var u=URL.createObjectURL(blob),im=new Image();im.onload=function(){IM=im;run()};im.onerror=function(){$('out').innerHTML='이 파일은 이미지로 열 수 없어요. JPG·PNG·WebP 파일을 골라 주세요.';window._r=''};im.src=u}
function sample(){var c=document.createElement('canvas');c.width=1600;c.height=1000;var x=c.getContext('2d'),g=x.createLinearGradient(0,0,1600,1000);g.addColorStop(0,'#0F2347');g.addColorStop(1,'#E5B324');x.fillStyle=g;x.fillRect(0,0,1600,1000);
for(var i=0;i<300;i++){x.fillStyle='hsla('+(i*37%360)+',70%,60%,.45)';x.beginPath();x.arc((i*97)%1600,(i*53)%1000,8+i%40,0,7);x.fill()}x.fillStyle='#fff';x.font='bold 96px sans-serif';x.fillText('BARO APP 예시',300,530);
c.toBlob(function(b){if(IM)return;SZ=b.size;NM='예시 이미지.png';load(b)},'image/png')}
function run(){if(!IM)return;var o=$('out'),W0=IM.naturalWidth,H0=IM.naturalHeight,mw=+$('mw').value||W0,s=Math.min(1,mw/W0),w=Math.max(1,Math.round(W0*s)),h=Math.max(1,Math.round(H0*s)),tp=$('tp').value,c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');
if(tp==='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,w,h)}x.drawImage(IM,0,0,w,h);
c.toBlob(function(b){if(!b){o.innerHTML='이 브라우저에서는 이 형식으로 저장할 수 없어요. JPEG를 골라 주세요.';return}
if(U0)URL.revokeObjectURL(U0);U0=URL.createObjectURL(b);var ext=b.type==='image/webp'?'webp':b.type==='image/png'?'png':'jpg',fn=NM.replace(/\.[^.]+$/,'')+'_small.'+ext,pct=Math.round((1-b.size/SZ)*100);
o.innerHTML='<div>'+BARO.esc(NM)+' · '+W0+'×'+H0+'px → '+w+'×'+h+'px</div><div class="big">'+kb(SZ)+' → '+kb(b.size)+'</div><div>'+(pct>0?pct+'% 줄었어요':'용량이 줄지 않았어요. 화질을 낮추거나 가로 크기를 줄여 보세요')+(b.type!==tp?' (이 브라우저는 WebP 대신 '+ext.toUpperCase()+'로 저장해요)':'')+'</div>'+
'<p style="margin:12px 0"><a class="btn navy" id="dl" href="'+U0+'" download="'+BARO.esc(fn)+'">⬇ 줄인 이미지 내려받기</a></p>'+
'<img src="'+U0+'" alt="줄인 이미지 미리보기" style="max-width:100%;height:auto;border-radius:10px;display:block">'+
'<p>상세페이지에 올릴 문구는 <a href="/apps/pagecheck/">상세페이지 문구 점검기</a>로, 인스타 글은 <a href="/apps/hashtag/">해시태그 만들기</a>로 이어서 준비하세요.</p>';
window._r='사진 용량 '+kb(SZ)+' → '+kb(b.size)+(pct>0?' ('+pct+'% 줄임)':'')+', 설치 없이 브라우저에서 바로';},tp,(+$('q').value)/100)}
function later(){clearTimeout(TM);TM=setTimeout(run,150)}
$('f').addEventListener('change',function(){var fl=this.files&&this.files[0];if(!fl)return;SZ=fl.size;NM=fl.name;IM=null;$('out').innerHTML='이미지를 여는 중…';load(fl)});
$('q').addEventListener('input',function(){$('qv').textContent=this.value;later()});['mw','tp'].forEach(function(i){$(i).addEventListener('change',run)});sample();""", note="이미지는 브라우저 안에서만 다시 저장되고 서버로 올라가지 않습니다. 사진의 촬영 정보(위치·기기 등 EXIF)는 새 파일에 담기지 않습니다. 남의 사진은 저작권자의 허락을 받고 쓰세요.")

APPS["bookpages"] = dict(title="책 쪽수·책등 두께 계산기", desc="원고 글자 수와 한 쪽에 들어가는 글자 수, 장 수, 앞뒤 부속 쪽을 넣으면 예상 쪽수와 인쇄 대수에 맞춘 최종 쪽수, 종이 두께로 책등(세네카) 두께를 계산합니다. 원고를 붙여 넣으면 글자 수도 자동으로 셉니다.", body=r"""
<div class="field"><label for="tx">원고 붙여 넣기 (선택)</label><textarea id="tx" rows="3" placeholder="원고를 붙여 넣으면 아래 글자 수가 자동으로 바뀌어요"></textarea></div>
<div class="row2"><div class="field"><label for="ch">원고 글자 수(공백 포함)</label><input id="ch" inputmode="numeric" value="150,000"></div>
<div class="field"><label for="pp">한 쪽 글자 수</label><input id="pp" inputmode="numeric" value="650"><small>예시값 — 견본 책 한 쪽의 글자를 세어 넣으세요</small></div></div>
<div class="row2"><div class="field"><label for="nc">장(챕터) 수</label><input id="nc" inputmode="numeric" value="10"></div>
<div class="field"><label for="ce">장마다 더해지는 쪽</label><input id="ce" inputmode="decimal" value="1"><small>장 제목 쪽·빈 쪽</small></div></div>
<div class="row2"><div class="field"><label for="fm">앞뒤 부속 쪽</label><input id="fm" inputmode="numeric" value="16"><small>표제지·차례·머리말·판권</small></div>
<div class="field"><label for="im">그림·표 전용 쪽</label><input id="im" inputmode="numeric" value="0"></div></div>
<div class="row2"><div class="field"><label for="un">인쇄 대수 단위</label><select id="un"><option value="16" selected>16쪽 (1대)</option><option value="8">8쪽</option><option value="4">4쪽</option><option value="2">2쪽 (맞추지 않음)</option></select></div>
<div class="field"><label for="th">종이 한 장 두께(mm)</label><input id="th" inputmode="decimal" value="0.1"><small>예시값 — 인쇄소에 받은 값으로 바꾸세요</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var g=function(i){return BARO.num($(i).value)},o=$('out'),C=g('ch'),P=g('pp'),U=+$('un').value||16;
if(C<=0||P<=0){o.innerHTML='원고 글자 수와 한 쪽 글자 수를 넣어 주세요.';window._r='';return;}
var body=Math.ceil(C/P),ex=Math.ceil(g('nc')*g('ce')),raw=body+ex+g('fm')+g('im'),fin=Math.ceil(raw/U)*U,sp=fin/2*g('th');
o.innerHTML='<div>예상 쪽수 '+raw.toLocaleString('ko-KR')+'쪽 → '+U+'쪽 단위로 맞추면</div><div class="big">'+fin.toLocaleString('ko-KR')+'쪽 · 책등 '+(Math.round(sp*10)/10)+'mm</div><div>원고지(200자) '+Math.ceil(C/200).toLocaleString('ko-KR')+'매 분량</div>'+
'<table><tr><th>항목</th><th>쪽</th></tr><tr><td>본문 (글자 수 ÷ 한 쪽 글자 수)</td><td>'+body.toLocaleString('ko-KR')+'</td></tr><tr><td>장 시작 쪽</td><td>'+ex+'</td></tr><tr><td>앞뒤 부속</td><td>'+g('fm')+'</td></tr><tr><td>그림·표</td><td>'+g('im')+'</td></tr><tr><td>대수 맞춤으로 늘어난 빈 쪽</td><td>'+(fin-raw)+'</td></tr></table>'+
'<p>책등 두께 = 최종 쪽수 ÷ 2 × 종이 한 장 두께. 표지 종이·코팅 두께는 빠져 있으니 표지 시안 전 인쇄소 확인값을 쓰세요. '+(fin-raw>=U/2?'빈 쪽이 많으니 내용을 조금 줄이면 '+U+'쪽(한 대)을 덜 쓸 수 있어요.':'')+'</p>'+
'<p>정가와 부수가 정해졌다면 <a href="/apps/royalty/">책 인세 계산기</a>로 작가 수입도 확인해 보세요.</p>';
window._r='원고 '+C.toLocaleString('ko-KR')+'자 → 책 '+fin.toLocaleString('ko-KR')+'쪽, 책등 약 '+(Math.round(sp*10)/10)+'mm';}
$('tx').addEventListener('input',function(){var t=this.value.replace(/\r?\n/g,'');if(t.length)$('ch').value=t.length.toLocaleString('ko-KR');calc();});
['ch','pp','nc','ce','fm','im','un','th'].forEach(function(x){$(x).addEventListener('input',calc);$(x).addEventListener('change',calc)});calc();""", note="출판 기획용 어림 계산입니다. 한 쪽 글자 수와 종이 두께는 예시값이며 판형·글자 크기·줄 간격·종이 종류에 따라 크게 달라집니다. 최종 쪽수와 책등 두께는 조판 파일과 인쇄소 안내로 확정하세요.")

APPS["roas"] = dict(title="광고 ROAS 계산기", desc="광고비·광고 매출·판매가·개당 비용을 넣으면 ROAS와 손익분기 ROAS, 광고로 실제 남은 이익, 주문 1건 획득 비용(CPA)과 감당할 수 있는 최대 CPA를 계산해 광고를 늘릴지 줄일지 판단을 돕습니다.", body=r"""
<div class="row2"><div class="field"><label for="ad">광고비(원)</label><input id="ad" inputmode="numeric" value="1,000,000"></div>
<div class="field"><label for="rv">광고로 생긴 매출(원)</label><input id="rv" inputmode="numeric" value="3,500,000"></div></div>
<div class="row2"><div class="field"><label for="pr">판매가(원, 1개)</label><input id="pr" inputmode="numeric" value="35,000"></div>
<div class="field"><label for="cs">개당 비용(원)</label><input id="cs" inputmode="numeric" value="21,000"><small>원가+포장·배송+플랫폼 수수료</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var g=function(i){return BARO.num($(i).value)},A=g('ad'),R=g('rv'),P=g('pr'),C=g('cs'),o=$('out');
if(A<=0||P<=0){o.innerHTML='광고비와 판매가를 넣어 주세요.';window._r='';return;}
var mg=(P-C)/P,roas=R/A*100,be=mg>0?100/mg:Infinity,pf=R*mg-A,n=R/P,cpa=n>0?A/n:Infinity,mx=P-C,ok=pf>=0;
o.innerHTML='<div>ROAS (광고비 1원당 매출)</div><div class="big">'+Math.round(roas).toLocaleString('ko-KR')+'%</div><div>손익분기 ROAS '+(isFinite(be)?Math.round(be).toLocaleString('ko-KR')+'%':'— (팔수록 손해)')+' · '+(ok?'✅ 광고로 이익이 나고 있어요':'⚠️ 광고할수록 손해예요')+'</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>마진율 (판매가−개당 비용)÷판매가</td><td>'+(Math.round(mg*1000)/10)+'%</td></tr><tr><td>광고로 판 개수</td><td>'+(Math.round(n*10)/10).toLocaleString('ko-KR')+'개</td></tr><tr><td>광고 뒤 남은 이익 (매출×마진율−광고비)</td><td>'+(pf<0?'−':'')+BARO.won(Math.abs(pf))+'</td></tr><tr><td>주문 1건 광고비 (CPA)</td><td>'+(isFinite(cpa)?BARO.won(cpa):'-')+'</td></tr><tr><td>감당 가능한 최대 CPA (개당 이익)</td><td>'+BARO.won(Math.max(0,mx))+'</td></tr></table>'+
'<p>'+(ok?'ROAS가 손익분기보다 '+Math.round(roas-be)+'%p 높아요. 같은 효율이 유지되는지 보면서 예산을 조금씩 늘려 보세요.':(mg<=0?'개당 비용이 판매가보다 커요. 광고보다 가격·원가부터 점검하세요.':'ROAS를 '+Math.round(be)+'% 이상으로 올리거나 개당 비용을 줄여야 해요.'))+' 가격 구조는 <a href="/apps/margin/">1인 사업 마진 계산기</a>, 본전 판매량은 <a href="/apps/bep/">손익분기점 계산기</a>로 이어서 보세요.</p>';
window._r='광고 ROAS '+Math.round(roas)+'% (손익분기 '+(isFinite(be)?Math.round(be)+'%':'-')+') — 광고 뒤 '+(pf<0?'손실 ':'이익 ')+BARO.won(Math.abs(pf));}
['ad','rv','pr','cs'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="경영 판단을 돕는 단순 계산 예시입니다. 광고 매출은 광고 관리자에 잡힌 전환 매출 기준이며, 반품·쿠폰·재구매 효과와 고정비는 빠져 있습니다.")

APPS["reorder"] = dict(title="재고 발주점 계산기", desc="하루 평균·최대 판매량과 입고까지 걸리는 기간을 넣으면 안전재고와 발주점(재고가 몇 개 남았을 때 주문할지), 지금 재고로 며칠 버티는지, 이번에 몇 개를 주문하면 되는지 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="da">하루 평균 판매량(개)</label><input id="da" inputmode="decimal" value="20"></div>
<div class="field"><label for="dm">하루 최대 판매량(개)</label><input id="dm" inputmode="decimal" value="35"><small>최근 한두 달 중 가장 많이 팔린 날</small></div></div>
<div class="row2"><div class="field"><label for="la">평균 입고 기간(일)</label><input id="la" inputmode="decimal" value="5"><small>주문부터 창고 도착까지</small></div>
<div class="field"><label for="lm">가장 늦었던 입고 기간(일)</label><input id="lm" inputmode="decimal" value="8"></div></div>
<div class="row2"><div class="field"><label for="st">지금 재고(개)</label><input id="st" inputmode="numeric" value="180"></div>
<div class="field"><label for="cy">발주 주기(일)</label><input id="cy" inputmode="decimal" value="7"><small>한 번 주문으로 버틸 기간</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var g=function(i){return Math.max(0,BARO.num($(i).value))},da=g('da'),dm=Math.max(g('dm'),da),la=g('la'),lm=Math.max(g('lm'),la),st=g('st'),cy=g('cy'),o=$('out');
if(da<=0){o.innerHTML='하루 평균 판매량을 넣어 주세요.';window._r='';return;}
var ss=Math.ceil(dm*lm-da*la),rop=Math.ceil(da*la+ss),top=Math.ceil(da*(la+cy)+ss),q=Math.max(0,top-st),days=st/da,now=st<=rop;
o.innerHTML='<div>재고가 이만큼 남으면 주문하세요 (발주점)</div><div class="big">'+rop.toLocaleString('ko-KR')+'개</div><div>'+(now?'⚠️ 지금 재고 '+st.toLocaleString('ko-KR')+'개 — 발주점 아래예요. 지금 '+q.toLocaleString('ko-KR')+'개 주문하세요':'✅ 지금 재고 '+st.toLocaleString('ko-KR')+'개 — 아직 여유 있어요 (발주점까지 약 '+Math.floor((st-rop)/da)+'일)')+'</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>안전재고 (최대 판매×최장 입고 − 평균 판매×평균 입고)</td><td>'+ss.toLocaleString('ko-KR')+'개</td></tr><tr><td>입고 기간 동안 평균 판매</td><td>'+Math.ceil(da*la).toLocaleString('ko-KR')+'개</td></tr><tr><td>지금 재고로 버티는 날</td><td>약 '+(Math.round(days*10)/10)+'일</td></tr><tr><td>주문 후 채울 목표 재고</td><td>'+top.toLocaleString('ko-KR')+'개</td></tr><tr><td>이번 주문 수량 (목표 − 지금 재고)</td><td>'+q.toLocaleString('ko-KR')+'개</td></tr></table>'+
'<p>입고가 늦어질수록 안전재고가 커져 돈이 재고에 묶여요. 공급처와 입고 기간을 줄이는 것이 가장 큰 절약이에요. 판매가·원가 구조는 <a href="/apps/margin/">1인 사업 마진 계산기</a>로 함께 보세요.</p>';
window._r='재고 '+rop+'개 남으면 주문 — 지금 재고 '+st+'개면 '+(now?'지금 '+q+'개 주문':'약 '+Math.floor((st-rop)/da)+'일 뒤 주문');}
['da','dm','la','lm','st','cy'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="최대-평균 방식으로 안전재고를 구한 단순 계산 예시입니다. 계절·행사로 판매가 크게 바뀌거나 유통기한이 있는 상품은 숫자를 따로 조정하세요.")

APPS["ltv"] = dict(title="고객 생애가치(LTV)·CAC 계산기", desc="고객 1명의 한 달 평균 결제액·매출총이익률·월 이탈률과 고객 1명을 데려오는 비용(CAC)을 넣으면 LTV, LTV÷CAC 배수, 광고비를 회수하는 데 걸리는 개월 수를 계산합니다. 구독 서비스·정기 배송·학원·헬스장에 맞습니다.", body=r"""
<div class="row2"><div class="field"><label for="ar">고객 1명 한 달 평균 결제액(원)</label><input id="ar" inputmode="numeric" value="30,000"></div>
<div class="field"><label for="gm">매출총이익률(%)</label><input id="gm" inputmode="decimal" value="60"><small>(매출−원가)÷매출</small></div></div>
<div class="row2"><div class="field"><label for="ch">월 이탈률(%)</label><input id="ch" inputmode="decimal" value="5"><small>한 달에 그만두는 고객 비율</small></div>
<div class="field"><label for="cac">고객 1명 획득 비용 CAC(원)</label><input id="cac" inputmode="numeric" value="120,000"><small>광고·영업비 ÷ 새 고객 수</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var g=function(i){return BARO.num($(i).value)},A=g('ar'),G=g('gm')/100,C=g('ch')/100,K=g('cac'),o=$('out');
if(A<=0||G<=0||C<=0){o.innerHTML='결제액·이익률·이탈률을 0보다 크게 넣어 주세요.';window._r='';return;}
var mp=A*G,life=1/C,L=mp*life,r=K>0?L/K:Infinity,pb=K>0?K/mp:0,grade=r>=3?'✅ 건강해요 (3배 이상)':r>=1?'⚠️ 남긴 하지만 빠듯해요 (1~3배)':'❌ 고객을 데려올수록 손해예요 (1배 미만)';
o.innerHTML='<div>고객 1명이 평생 남겨 주는 이익 (LTV)</div><div class="big">'+BARO.won(L)+'</div><div>LTV÷CAC '+(isFinite(r)?(Math.round(r*10)/10)+'배':'-')+' · '+grade+'</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>고객 1명 한 달 이익 (결제액×이익률)</td><td>'+BARO.won(mp)+'</td></tr><tr><td>평균 유지 기간 (1÷이탈률)</td><td>'+(Math.round(life*10)/10)+'개월</td></tr><tr><td>CAC 회수 기간</td><td>'+(K>0?(Math.round(pb*10)/10)+'개월':'-')+'</td></tr><tr><td>이탈률을 1%p 낮추면 LTV</td><td>'+(C>0.01?BARO.won(mp/(C-0.01)):'-')+'</td></tr><tr><td>LTV÷CAC 3배를 지키는 최대 CAC</td><td>'+BARO.won(L/3)+'</td></tr></table>'+
'<p>LTV÷CAC 3배, 회수 기간 12개월 안쪽을 목표로 삼는 경우가 많아요. 이탈률을 낮추는 것이 광고비를 줄이는 것보다 LTV를 더 크게 올리는 경우가 많습니다. 광고 효율은 <a href="/apps/roas/">광고 ROAS 계산기</a>로 함께 보세요.</p>';
window._r='고객 1명 LTV '+BARO.won(L)+', LTV÷CAC '+(isFinite(r)?(Math.round(r*10)/10)+'배':'-')+(K>0?' — 광고비 회수 '+(Math.round(pb*10)/10)+'개월':'');}
['ar','gm','ch','cac'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="이탈률이 매달 같다고 가정한 단순 LTV 계산 예시이며 할인율(돈의 시간 가치)은 반영하지 않았습니다. 3배·12개월은 흔히 쓰는 참고 기준일 뿐 업종마다 다릅니다.")

# ---- batch 11 (2026-12-13) ----
APPS["cagr"] = dict(title="연평균 수익률(CAGR) 계산기", desc="처음 금액과 지금(또는 목표) 금액, 기간을 넣으면 해마다 몇 %씩 불어난 것인지 연평균 수익률(CAGR)과 72의 법칙으로 본 '두 배 되는 기간'을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="a">처음 금액(원)</label><input id="a" inputmode="numeric" value="10,000,000"></div>
<div class="field"><label for="b">지금·목표 금액(원)</label><input id="b" inputmode="numeric" value="20,000,000"></div></div>
<div class="field"><label for="y">기간(년)</label><input id="y" inputmode="decimal" value="7"><small>6개월은 0.5처럼 넣으세요.</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var A=BARO.num($('a').value),B=BARO.num($('b').value),Y=BARO.num($('y').value),o=$('out');
if(A<=0||B<=0||Y<=0){o.innerHTML='금액과 기간을 0보다 크게 넣어 주세요.';window._r='';return;}
var c=Math.pow(B/A,1/Y)-1,tot=(B/A-1)*100,dbl=c>0?72/(c*100):0,rows='',v=A;
for(var k=1;k<=Math.min(30,Math.ceil(Y));k++){v=A*Math.pow(1+c,Math.min(k,Y));rows+='<tr><td>'+(k>Y?Y:k)+'년</td><td>'+BARO.won(v)+'</td></tr>';}
o.innerHTML='<div>연평균 수익률 (CAGR)</div><div class="big">'+(c*100).toFixed(2)+'%</div><div>전체 '+(tot>=0?'+':'')+tot.toFixed(1)+'% · '+BARO.won(B-A)+(c>0?' · 이 속도면 약 '+dbl.toFixed(1)+'년마다 두 배 (72의 법칙)':'')+'</div>'+
'<table><tr><th>기간</th><th>해마다 같은 비율로 불었다면</th></tr>'+rows+'</table><p>단순히 전체 수익률÷년수('+(tot/Y).toFixed(2)+'%)로 나누면 복리 효과 때문에 실제보다 높게 보입니다.</p>';
window._r=Y+'년 동안 '+BARO.won(A)+' → '+BARO.won(B)+', 연평균 '+(c*100).toFixed(2)+'%씩 불어난 셈';}
['a','b','y'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육·정보 제공용 계산기이며 투자 권유가 아닙니다. 과거 수익률은 미래 수익을 보장하지 않으며 세금·수수료는 빠져 있습니다.")

APPS["savegoal"] = dict(title="목표 금액 월 저축액 계산기", desc="모으고 싶은 금액과 기간, 지금 모은 돈, 예상 연이율을 넣으면 매달 얼마씩 넣어야 목표에 닿는지 거꾸로 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="t">목표 금액(원)</label><input id="t" inputmode="numeric" value="50,000,000"></div>
<div class="field"><label for="c">지금 모은 돈(원)</label><input id="c" inputmode="numeric" value="5,000,000"></div></div>
<div class="row2"><div class="field"><label for="y">기간(년)</label><input id="y" inputmode="decimal" value="3"></div>
<div class="field"><label for="r">예상 연이율(%)</label><input id="r" inputmode="decimal" value="3"><small>0을 넣으면 이자 없이 계산</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var T=BARO.num($('t').value),C=BARO.num($('c').value),Y=BARO.num($('y').value),r=BARO.num($('r').value)/100,o=$('out');
var n=Math.round(Y*12);if(T<=0||n<1){o.innerHTML='목표 금액과 기간을 넣어 주세요.';window._r='';return;}
var i=r/12,g=Math.pow(1+i,n),fc=C*g,need=T-fc;
if(need<=0){o.innerHTML='<div class="big">🎉 지금 모은 돈만으로 닿아요</div><div>'+n+'개월 뒤 예상 '+BARO.won(fc)+'</div>';window._r='지금 모은 돈만으로 '+n+'개월 뒤 목표 달성';return;}
var pmt=i>0?need*i/(g-1):need/n,plain=Math.max(0,T-C)/n,paid=C+pmt*n;
o.innerHTML='<div>매달 넣어야 할 돈</div><div class="big">'+BARO.won(pmt)+'</div><div>'+n+'개월 동안 · 내 돈 '+BARO.won(paid)+' + 이자 '+BARO.won(T-paid)+' = '+BARO.won(T)+'</div>'+
'<table><tr><th>비교</th><th>매달</th></tr><tr><td>이자 없이 모으면</td><td>'+BARO.won(plain)+'</td></tr><tr><td>연 '+(r*100)+'% 월 복리라면</td><td>'+BARO.won(pmt)+'</td></tr><tr><td>기간을 1년 늘리면</td><td>'+BARO.won(i>0?(T-C*Math.pow(1+i,n+12))*i/(Math.pow(1+i,n+12)-1):(T-C)/(n+12))+'</td></tr></table>';
window._r=Y+'년 뒤 '+BARO.won(T)+' 모으려면 매달 '+BARO.won(pmt)+'씩';}
['t','c','y','r'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="매달 말에 넣고 월 복리로 이자가 붙는다고 가정한 교육용 예시이며 투자 권유가 아닙니다. 이자소득세와 실제 상품 조건은 반영하지 않았습니다.")

APPS["workdays"] = dict(title="영업일 계산기", desc="두 날짜 사이의 영업일(주말·공휴일 제외) 수와, 오늘부터 N영업일 뒤가 며칠인지 계산합니다. 납기·계약 기한·처리 기간 계산에 씁니다.", body=r"""
<div class="row2"><div class="field"><label for="fr">시작일</label><input id="fr" type="date" value="2026-12-14"></div>
<div class="field"><label for="to">종료일</label><input id="to" type="date" value="2026-12-31"></div></div>
<div class="row2"><div class="field"><label for="nd">시작일 다음부터 N영업일 뒤</label><input id="nd" inputmode="numeric" value="10"></div>
<div class="field"><label><input type="checkbox" id="sat" style="width:auto"> 토요일도 영업일로 세기</label></div></div>
<div class="field"><label for="hol">쉬는 날(공휴일·회사 휴무일) — 한 줄에 하나, 2026-12-25 형식</label><textarea id="hol" style="min-height:70px">2026-12-25</textarea><small>공휴일·대체공휴일은 해마다 달라요. 공식 달력을 보고 넣어 주세요.</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var W='일월화수목금토';function s(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function calc(){var F=new Date($('fr').value+'T00:00:00'),T=new Date($('to').value+'T00:00:00'),o=$('out');if(isNaN(F)||isNaN(T)){o.innerHTML='날짜를 넣어 주세요.';window._r='';return;}
var H={};$('hol').value.split(/\s+/).forEach(function(x){if(/^\d{4}-\d{2}-\d{2}$/.test(x))H[x]=1});var sat=$('sat').checked;
function biz(d){var w=d.getDay();return !(w===0||(w===6&&!sat)||H[s(d)]);}
var a=F<=T?F:T,b=F<=T?T:F,cnt=0,cal=0,hc=0,d=new Date(a);while(d<=b&&cal<4000){cal++;if(biz(d))cnt++;else if(H[s(d)]&&d.getDay()!==0&&!(d.getDay()===6&&!sat))hc++;d.setDate(d.getDate()+1);}
var N=Math.max(0,Math.min(1000,Math.round(BARO.num($('nd').value)))),e=new Date(F),k=0;while(k<N){e.setDate(e.getDate()+1);if(biz(e))k++;}
o.innerHTML='<div>'+s(a)+' ~ '+s(b)+' (양 끝 날 포함)</div><div class="big">영업일 '+cnt+'일</div><div>달력 기준 '+cal+'일 · 주말 '+(cal-cnt-hc)+'일 · 쉬는 날 '+hc+'일 제외</div>'+
'<table><tr><th>계산</th><th>날짜</th></tr><tr><td>'+s(F)+' 다음 날부터 '+N+'영업일째</td><td>'+s(e)+' ('+W[e.getDay()]+')</td></tr></table>';
window._r=s(a)+'~'+s(b)+' 영업일 '+cnt+'일, '+s(F)+'부터 '+N+'영업일 뒤는 '+s(e)+'('+W[e.getDay()]+')';}
['fr','to','nd','sat','hol'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="기간 계산은 시작일과 종료일을 모두 포함해 셉니다. 계약·법정 기한은 '초일 불산입' 등 계산 방식이 따로 정해진 경우가 있으니 해당 계약서나 기관 안내를 확인하세요.")

APPS["mask"] = dict(title="개인정보 가리기", desc="AI나 단톡방에 붙여 넣기 전에, 글 속 휴대폰 번호·주민등록번호·이메일·카드 번호를 찾아 별표(*)로 가려 줍니다.", body=r"""
<div class="field"><label for="txt">가릴 글 붙여 넣기</label><textarea id="txt" style="min-height:130px">고객 홍길동 님 문의입니다.
연락처 010-1234-5678, 메일 gildong.hong@example.com
주민번호 900101-1234567 / 결제 카드 1234-5678-9012-3456
사무실 02-123-4567 로 회신 부탁드립니다.</textarea></div>
<div class="field"><label><input type="checkbox" id="nm" style="width:auto" checked> '세 글자 이름 + 님·씨' 가운데 글자도 가리기</label></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var t=$('txt').value,c={rrn:0,card:0,ph:0,em:0,nm:0};
t=t.replace(/\b(\d{6})[- ]?([1-8])\d{6}\b/g,function(m,a,b){c.rrn++;return a+'-'+b+'******'});
t=t.replace(/\b(\d{4})[- ](\d{4})[- ](\d{4})[- ](\d{4})\b/g,function(m,a,b,x,d){c.card++;return a+'-****-****-'+d});
t=t.replace(/\b(01[016789]|0\d{1,2})[- .]?(\d{3,4})[- .]?(\d{4})\b/g,function(m,a,b,d){c.ph++;return a+'-'+'*'.repeat(b.length)+'-'+d});
t=t.replace(/([A-Za-z0-9._%+-]{1,64})@([A-Za-z0-9.-]+\.[A-Za-z]{2,})/g,function(m,u,dm){c.em++;return u.slice(0,2)+'*'.repeat(Math.max(2,u.length-2))+'@'+dm});
var NO=/^(담당자|관리자|사용자|운영자|신청자|작성자|대표자|보호자|구매자|판매자|참석자|수신자|발신자|고객사|선생|교수|사장|부장|과장|대리|팀장|고객|회원|기사|원장|실장|이사|대표)$/;
if($('nm').checked)t=t.replace(/([가-힣])([가-힣])([가-힣])(\s*)(님|씨)/g,function(m,a,b,x,sp,h){if(NO.test(a+b+x))return m;c.nm++;return a+'*'+x+sp+h});
var tot=c.rrn+c.card+c.ph+c.em+c.nm;
$('out').innerHTML='<div><b>가린 곳 '+tot+'군데</b> · 주민번호 '+c.rrn+' · 카드 '+c.card+' · 전화 '+c.ph+' · 이메일 '+c.em+' · 이름 '+c.nm+'</div><pre style="white-space:pre-wrap;word-break:break-all;font:inherit;margin:10px 0 0;background:#fff;padding:12px;border-radius:10px">'+BARO.esc(t)+'</pre>';
window._r=t;}
['txt','nm'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="정해진 모양(숫자 자리수·@ 등)으로 찾는 간이 도구라 주소·계좌번호·띄어 쓴 번호 등은 놓칠 수 있습니다. 붙여 넣기 전에 한 번 더 눈으로 확인하세요.")

APPS["textdiff"] = dict(title="글 바뀐 곳 찾기", desc="고치기 전 글과 고친 글을 나란히 붙여 넣으면 빠진 줄은 빨간색, 새로 들어간 줄은 초록색으로 표시합니다. 계약서·보도자료·기획서 수정본 확인에 씁니다.", body=r"""
<div class="row2"><div class="field"><label for="a">고치기 전</label><textarea id="a" style="min-height:140px">제1조 계약 기간은 2027년 1월 1일부터 12월 31일까지로 한다.
제2조 대금은 매월 말일에 지급한다.
제3조 계약 해지는 30일 전에 서면으로 알린다.</textarea></div>
<div class="field"><label for="b">고친 뒤</label><textarea id="b" style="min-height:140px">제1조 계약 기간은 2027년 1월 1일부터 12월 31일까지로 한다.
제2조 대금은 매월 10일에 지급한다.
제3조 계약 해지는 30일 전에 서면으로 알린다.
제4조 비밀 유지 의무는 계약 종료 후 1년간 유지된다.</textarea></div></div>
<div class="field"><label><input type="checkbox" id="ws" style="width:auto" checked> 줄 앞뒤 빈칸 차이는 무시</label></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var ws=$('ws').checked,A=$('a').value.split('\n'),B=$('b').value.split('\n');A=A.slice(0,800);B=B.slice(0,800);
function k(x){return ws?x.trim():x}var n=A.length,m=B.length,L=[];for(var i=0;i<=n;i++){L.push(new Array(m+1).fill(0));}
for(i=n-1;i>=0;i--)for(var j=m-1;j>=0;j--)L[i][j]=k(A[i])===k(B[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
var out=[],add=0,del=0,txt='';i=0;j=0;while(i<n||j<m){if(i<n&&j<m&&k(A[i])===k(B[j])){out.push(['=',B[j]]);i++;j++;}else if(j<m&&(i>=n||L[i][j+1]>=L[i+1][j])){out.push(['+',B[j]]);add++;j++;}else{out.push(['-',A[i]]);del++;i++;}}
var h=out.map(function(r){var bg=r[0]==='+'?'#DCFCE7':r[0]==='-'?'#FEE2E2':'transparent',tx=r[0]==='-'?'line-through':'none';txt+=(r[0]==='='?'  ':r[0]+' ')+r[1]+'\n';return '<div style="background:'+bg+';text-decoration:'+tx+';padding:3px 8px;border-radius:6px;white-space:pre-wrap;word-break:break-all"><b>'+(r[0]==='='?'&nbsp;':r[0])+'</b> '+BARO.esc(r[1])+'</div>'}).join('');
$('out').innerHTML='<div><b>'+(add+del?'바뀐 줄: 추가 '+add+' · 삭제 '+del:'두 글이 같아요')+'</b></div><div style="margin-top:8px;background:#fff;border-radius:10px;padding:8px">'+h+'</div>';
window._r=(add+del?'추가 '+add+'줄 · 삭제 '+del+'줄 바뀜':'두 글이 같아요')+'\n'+txt;}
['a','b','ws'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="줄 단위로 비교합니다(한 줄 안에서 일부만 고쳐도 그 줄 전체가 '삭제+추가'로 보입니다). 중요한 계약서는 원본 파일로도 다시 확인하세요.")

APPS["bookpl"] = dict(title="책 제작 손익 계산기", desc="정가·공급률·인쇄 부수·권당 제작비·편집 디자인비·인세율을 넣으면 몇 부를 팔아야 본전인지(손익분기 부수)와 다 팔았을 때 남는 돈을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="pr">정가(원)</label><input id="pr" inputmode="numeric" value="18,000"></div>
<div class="field"><label for="sr">공급률(%)</label><input id="sr" inputmode="decimal" value="60"><small>서점·총판에 넘기는 값 ÷ 정가</small></div></div>
<div class="row2"><div class="field"><label for="run">인쇄 부수(부)</label><input id="run" inputmode="numeric" value="1,000"></div>
<div class="field"><label for="uc">권당 제작비(원)</label><input id="uc" inputmode="numeric" value="3,500"><small>종이·인쇄·제본</small></div></div>
<div class="row2"><div class="field"><label for="fx">편집·디자인·마케팅 등 고정비(원)</label><input id="fx" inputmode="numeric" value="3,000,000"></div>
<div class="field"><label for="ry">인세율(정가 기준 %)</label><input id="ry" inputmode="decimal" value="10"><small>자가 출판이면 0</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var g=function(i){return BARO.num($(i).value)},P=g('pr'),S=g('sr')/100,R=Math.round(g('run')),U=g('uc'),F=g('fx'),Y=g('ry')/100,o=$('out');
if(P<=0||S<=0||R<=0){o.innerHTML='정가·공급률·부수를 넣어 주세요.';window._r='';return;}
var net=P*S,roy=P*Y,per=net-roy,cost=F+U*R;
if(per<=0){o.innerHTML='한 권 팔 때 받는 돈('+BARO.won(net)+')이 인세('+BARO.won(roy)+')보다 작아요. 공급률·인세율을 확인해 주세요.';window._r='';return;}
var be=Math.ceil(cost/per),all=per*R-cost;
o.innerHTML='<div>손익분기 판매 부수</div><div class="big">'+be.toLocaleString('ko-KR')+'부'+(be>R?' (인쇄 부수 초과)':'')+'</div><div>인쇄한 '+R.toLocaleString('ko-KR')+'부의 '+Math.round(be/R*100)+'%를 팔아야 본전</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>한 권 팔 때 받는 돈 (정가×공급률)</td><td>'+BARO.won(net)+'</td></tr><tr><td>한 권당 인세</td><td>'+BARO.won(roy)+'</td></tr><tr><td>한 권당 남는 돈</td><td>'+BARO.won(per)+'</td></tr><tr><td>총 제작비 (고정비 + 제작비×부수)</td><td>'+BARO.won(cost)+'</td></tr><tr><td>'+R.toLocaleString('ko-KR')+'부 다 팔면</td><td>'+(all>=0?'+':'')+BARO.won(all)+'</td></tr><tr><td>절반만 팔면</td><td>'+BARO.won(per*Math.floor(R/2)-cost)+'</td></tr></table><p>쪽수에 따른 책등 두께는 <a href="/apps/bookpages/">책 쪽수·책등 계산기</a>, 저자 인세는 <a href="/apps/royalty/">책 인세 계산기</a>로 함께 보세요.</p>';
window._r='책 '+R.toLocaleString('ko-KR')+'부 찍으면 '+be.toLocaleString('ko-KR')+'부 팔아야 본전 (다 팔면 '+BARO.won(all)+')';}
['pr','sr','run','uc','fx','ry'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="입력값은 예시이며 실제 공급률·제작비는 출판사·서점·인쇄소마다 다릅니다. 인세를 판매 부수가 아닌 발행 부수로 정산하는 계약도 있으니 계약서를 확인하세요. 반품·물류·세금은 빠져 있습니다.")

APPS["videosize"] = dict(title="영상 파일 크기·비트레이트 계산기", desc="영상 길이와 비트레이트를 넣으면 파일 크기를, 거꾸로 올릴 수 있는 최대 용량을 넣으면 맞춰야 할 비트레이트를 계산합니다. 업로드 용량 제한·메신저 전송에 맞춰 인코딩할 때 씁니다.", body=r"""
<div class="row2"><div class="field"><label for="mn">영상 길이(분)</label><input id="mn" inputmode="decimal" value="10"></div>
<div class="field"><label for="sc">+ 초</label><input id="sc" inputmode="numeric" value="0"></div></div>
<div class="row2"><div class="field"><label for="vb">영상 비트레이트(Mbps)</label><input id="vb" inputmode="decimal" value="8"></div>
<div class="field"><label for="ab">오디오 비트레이트(kbps)</label><input id="ab" inputmode="numeric" value="192"></div></div>
<div class="field"><label for="lim">거꾸로 계산: 최대 파일 크기(MB)</label><input id="lim" inputmode="decimal" value="500"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function f(x){return (Math.round(x*10)/10).toLocaleString('ko-KR')}
function calc(){var g=function(i){return BARO.num($(i).value)},T=g('mn')*60+g('sc'),V=g('vb'),A=g('ab'),L=g('lim'),o=$('out');
if(T<=0){o.innerHTML='영상 길이를 넣어 주세요.';window._r='';return;}
var kbps=V*1000+A,MB=kbps*T/8/1000,MiB=MB*1e6/1048576,tv=L>0?L*8*1000/T-A:0;
o.innerHTML='<div>예상 파일 크기</div><div class="big">'+f(MB)+' MB</div><div>'+f(MB/1000)+' GB · 컴퓨터 표시 기준 약 '+f(MiB)+' MiB · 1분당 '+f(MB/(T/60))+' MB</div>'+
'<table><tr><th>거꾸로 계산</th><th>값</th></tr><tr><td>'+f(L)+' MB 안에 넣으려면 영상 비트레이트</td><td>'+(tv>0?f(tv)+' kbps ('+f(tv/1000)+' Mbps) 이하':'오디오만으로도 넘쳐요')+'</td></tr><tr><td>지금 설정으로 '+f(L)+' MB에 담기는 최대 길이</td><td>'+(kbps>0?f(L*8*1000/kbps/60)+'분':'-')+'</td></tr></table>';
window._r=Math.floor(T/60)+'분 '+Math.round(T%60)+'초 영상('+V+'Mbps+'+A+'kbps) ≈ '+f(MB)+' MB';}
['mn','sc','vb','ab','lim'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="평균 비트레이트로 계산한 추정치입니다. 실제 파일은 가변 비트레이트(VBR)·컨테이너 정보 때문에 몇 % 다를 수 있으니 여유를 두고 설정하세요. 1MB=1,000,000바이트 기준입니다.")

APPS["subgoal"] = dict(title="구독자 목표 달성 예측", desc="지금 구독자(팔로워) 수와 한 달에 늘어나는 수 또는 월 성장률을 넣으면 목표 숫자에 언제 닿는지, 1천·1만·10만 고비는 몇 달 뒤인지 예측합니다.", body=r"""
<div class="row2"><div class="field"><label for="cur">지금 구독자·팔로워(명)</label><input id="cur" inputmode="numeric" value="2,300"></div>
<div class="field"><label for="tg">목표(명)</label><input id="tg" inputmode="numeric" value="10,000"></div></div>
<div class="row2"><div class="field"><label for="add">한 달에 늘어나는 수(명)</label><input id="add" inputmode="numeric" value="400"><small>최근 3개월 평균을 넣어 보세요</small></div>
<div class="field"><label for="gr">또는 월 성장률(%)</label><input id="gr" inputmode="decimal" value="8"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function ym(m){var d=new Date();d.setDate(1);d.setMonth(d.getMonth()+m);return d.getFullYear()+'년 '+(d.getMonth()+1)+'월'}
function calc(){var g=function(i){return BARO.num($(i).value)},C=g('cur'),T=g('tg'),A=g('add'),G=g('gr')/100,o=$('out');
if(C<=0||T<=0){o.innerHTML='지금 숫자와 목표를 넣어 주세요.';window._r='';return;}
function lin(t){return t<=C?0:A>0?Math.ceil((t-C)/A):Infinity}function cmp(t){return t<=C?0:G>0?Math.ceil(Math.log(t/C)/Math.log(1+G)):Infinity}
function sh(m){return m===0?'이미 달성':!isFinite(m)?'-':m>600?'50년 넘게':m+'개월 ('+ym(m)+')'}
var ml=lin(T),mc=cmp(T),rows=[1000,10000,100000,1000000].filter(function(x){return x>C}).slice(0,3).map(function(x){return '<tr><td>'+x.toLocaleString('ko-KR')+'명</td><td>'+sh(lin(x))+'</td><td>'+sh(cmp(x))+'</td></tr>'}).join('');
o.innerHTML='<div>'+T.toLocaleString('ko-KR')+'명까지 (매달 '+A.toLocaleString('ko-KR')+'명씩)</div><div class="big">'+sh(ml)+'</div><div>월 '+(G*100)+'%씩 불어나면 '+sh(mc)+'</div>'+
'<table><tr><th>고비</th><th>매달 같은 수</th><th>월 성장률</th></tr>'+rows+'</table><p>한 달 늘어나는 수를 2배로 만들면 '+(A>0&&T>C?Math.ceil((T-C)/(A*2))+'개월':'-')+'로 줄어요. 올릴 영상 제목은 <a href="/apps/shorts/">쇼츠 제목 10개 만들기</a>, 발행 계획은 <a href="/apps/contentcal/">콘텐츠 발행 달력</a>으로 세워 보세요.</p>';
window._r=T.toLocaleString('ko-KR')+'명까지 '+(isFinite(ml)?ml+'개월 남았어요 ('+ym(ml)+' 예상)':'계산 불가');}
['cur','tg','add','gr'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="지금의 증가 속도가 그대로 이어진다고 가정한 단순 예측입니다. 실제 성장은 콘텐츠·알고리즘·계절에 따라 크게 달라집니다.")

APPS["promo"] = dict(title="할인 행사 손익 계산기", desc="판매가·원가·할인율을 넣으면 할인 뒤에도 지금과 같은 이익을 남기려면 판매량을 몇 % 늘려야 하는지 계산합니다. 블랙프라이데이·특가·쿠폰 행사 전에 확인하세요.", body=r"""
<div class="row2"><div class="field"><label for="pr">지금 판매가(원)</label><input id="pr" inputmode="numeric" value="20,000"></div>
<div class="field"><label for="co">개당 원가(원)</label><input id="co" inputmode="numeric" value="12,000"><small>매입가+포장+배송+수수료</small></div></div>
<div class="row2"><div class="field"><label for="dc">할인율(%)</label><input id="dc" inputmode="decimal" value="20"></div>
<div class="field"><label for="q">지금 한 달 판매량(개)</label><input id="q" inputmode="numeric" value="300"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var g=function(i){return BARO.num($(i).value)},P=g('pr'),C=g('co'),D=g('dc')/100,Q=g('q'),o=$('out');
if(P<=0){o.innerHTML='판매가를 넣어 주세요.';window._r='';return;}
var m0=P-C,np=P*(1-D),m1=np-C;
if(m0<=0){o.innerHTML='지금도 개당 '+BARO.won(m0)+'로 남는 게 없어요. 원가를 다시 확인해 주세요.';window._r='';return;}
if(m1<=0){o.innerHTML='<div class="big">❌ 팔수록 손해</div><div>'+(D*100)+'% 할인하면 판매가 '+BARO.won(np)+'로 원가 '+BARO.won(C)+'보다 낮거나 같아요. 최대 할인율은 '+(m0/P*100).toFixed(1)+'% 미만입니다.</div>';window._r=(D*100)+'% 할인은 팔수록 손해';return;}
var mult=m0/m1,inc=(mult-1)*100,rows=[5,10,15,20,30].map(function(d){var mm=P*(1-d/100)-C;return '<tr><td>'+d+'%</td><td>'+BARO.won(mm)+'</td><td>'+(mm>0?'+'+Math.round((m0/mm-1)*100)+'%':'손해')+'</td></tr>'}).join('');
o.innerHTML='<div>같은 이익을 내려면 판매량을</div><div class="big">+'+inc.toFixed(1)+'%</div><div>'+(Q>0?'한 달 '+Q.toLocaleString('ko-KR')+'개 → '+Math.ceil(Q*mult).toLocaleString('ko-KR')+'개를 팔아야 지금 이익 '+BARO.won(m0*Q)+'과 같아요. ':'')+'개당 이익 '+BARO.won(m0)+' → '+BARO.won(m1)+'</div>'+
'<table><tr><th>할인율</th><th>개당 이익</th><th>필요한 판매량 증가</th></tr>'+rows+'</table><p>할인 대신 사은품·묶음 판매로 같은 혜택을 주면 이익이 덜 깎이는지도 비교해 보세요. 광고비까지 따지려면 <a href="/apps/roas/">광고 ROAS 계산기</a>를 함께 쓰세요.</p>';
window._r=(D*100)+'% 할인하면 판매량을 '+inc.toFixed(1)+'% 늘려야 지금 이익과 같아요';}
['pr','co','dc','q'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="원가가 판매량과 상관없이 개당 같다고 가정한 단순 계산이며 고정비·광고비·부가세는 빠져 있습니다.")

APPS["dayrate"] = dict(title="프리랜서 적정 단가 계산기", desc="1년에 벌고 싶은 돈과 사업 경비, 일하는 주 수, 주당 '돈 받는 시간'을 넣으면 받아야 할 시간당·하루·한 달 단가를 계산합니다. 견적 낼 때 기준으로 씁니다.", body=r"""
<div class="row2"><div class="field"><label for="inc">1년 목표 소득(원)</label><input id="inc" inputmode="numeric" value="48,000,000"></div>
<div class="field"><label for="ex">1년 사업 경비(원)</label><input id="ex" inputmode="numeric" value="6,000,000"><small>장비·프로그램·사무실·보험 등</small></div></div>
<div class="row2"><div class="field"><label for="wk">1년에 일하는 주(주)</label><input id="wk" inputmode="numeric" value="46"><small>휴가·명절·아픈 날 빼고</small></div>
<div class="field"><label for="hr">주당 돈 받는 시간(시간)</label><input id="hr" inputmode="decimal" value="25"><small>영업·행정 시간 제외</small></div></div>
<div class="field"><label for="buf">비수기·미수금 여유분(%)</label><input id="buf" inputmode="decimal" value="10"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var g=function(i){return BARO.num($(i).value)},I=g('inc'),E=g('ex'),W=g('wk'),H=g('hr'),B=g('buf')/100,o=$('out');
if(I<=0||W<=0||H<=0||W>52){o.innerHTML='목표 소득·주 수(52 이하)·시간을 넣어 주세요.';window._r='';return;}
var hrs=W*H,base=(I+E)/hrs,rate=base*(1+B);
o.innerHTML='<div>받아야 할 시간당 단가</div><div class="big">'+BARO.won(rate)+'</div><div>여유분 빼면 '+BARO.won(base)+' · 1년 돈 받는 시간 '+hrs.toLocaleString('ko-KR')+'시간</div>'+
'<table><tr><th>단위</th><th>단가</th></tr><tr><td>하루(8시간)</td><td>'+BARO.won(rate*8)+'</td></tr><tr><td>반나절(4시간)</td><td>'+BARO.won(rate*4)+'</td></tr><tr><td>한 달(월평균)</td><td>'+BARO.won(rate*hrs/12)+'</td></tr><tr><td>20시간짜리 프로젝트</td><td>'+BARO.won(rate*20)+'</td></tr></table><p>세금은 빠진 금액입니다. 3.3% 원천징수 뒤 실제 받는 돈은 <a href="/apps/freelance33/">프리랜서 3.3% 계산기</a>로 확인하세요.</p>';
window._r='연 '+BARO.won(I)+' 벌려면 시간당 '+BARO.won(rate)+', 하루 '+BARO.won(rate*8)+'은 받아야 해요';}
['inc','ex','wk','hr','buf'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="목표 소득과 경비를 돈 받는 시간으로 나눈 단순 계산입니다. 종합소득세·4대 보험료는 반영하지 않았으며, 시장 단가는 업종·경력마다 다릅니다.")

APPS["stoploss"] = dict(title="손절·익절가 계산기", desc="산 가격과 수량, 손절·익절 비율을 넣으면 손절가·익절가와 각각의 손익, 손익비, 본전이 되는 승률을 바로 계산합니다. 매매 전에 '어디서 나올지' 미리 정해 두세요.", body=r"""
<div class="row2"><div class="field"><label for="bp">산 가격(원)</label><input id="bp" inputmode="numeric" value="50,000"></div>
<div class="field"><label for="qt">수량(주)</label><input id="qt" inputmode="numeric" value="100"></div></div>
<div class="row2"><div class="field"><label for="sl">손절 비율(%)</label><input id="sl" inputmode="decimal" value="5"><small>산 가격보다 몇 % 내리면 판다</small></div>
<div class="field"><label for="tp">익절 비율(%)</label><input id="tp" inputmode="decimal" value="10"><small>산 가격보다 몇 % 오르면 판다</small></div></div>
<div class="field"><label for="fe">수수료·세금 합계(사고팔 때 합쳐 %, 매수 금액 기준)</label><input id="fe" inputmode="decimal" value="0.2"><small>증권사·시장마다 다르니 내 거래 내역을 보고 넣으세요</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var g=function(i){return BARO.num($(i).value)},B=g('bp'),Q=g('qt'),S=g('sl')/100,T=g('tp')/100,F=g('fe')/100,o=$('out');
if(B<=0||Q<=0||S<=0||T<=0||S>=1){o.innerHTML='산 가격·수량·손절(100% 미만)·익절 비율을 넣어 주세요.';window._r='';return;}
var amt=B*Q,sp=B*(1-S),tpp=B*(1+T),cost=amt*F,loss=(sp-B)*Q-cost,gain=(tpp-B)*Q-cost;
var rr=gain>0?gain/(-loss):0,be=gain>0?(-loss)/(gain-loss)*100:100;
var ch=rr>=3?'🦅 독수리형 (손익비 3 이상)':rr>=2?'🐺 늑대형 (손익비 2 이상)':rr>=1?'🐢 거북이형 (손익비 1~2)':'🐟 붕어형 (잃을 때가 더 큼)';
o.innerHTML='<div>손절가 / 익절가</div><div class="big">'+BARO.won(sp)+' / '+BARO.won(tpp)+'</div><div>손익비 1 : '+rr.toFixed(2)+' — '+ch+'</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>매수 금액</td><td>'+BARO.won(amt)+'</td></tr><tr><td>손절하면 (비용 포함)</td><td>'+BARO.won(loss)+'</td></tr><tr><td>익절하면 (비용 포함)</td><td>+'+BARO.won(gain)+'</td></tr><tr><td>수수료·세금 추정</td><td>'+BARO.won(cost)+'</td></tr><tr><td>본전이 되는 승률</td><td>'+be.toFixed(1)+'%</td></tr></table>'+
'<p>10번 매매해서 '+Math.ceil(be/10)+'번 이상 익절해야 손해가 아니에요. 여러 번 나눠 샀다면 <a href="/apps/avgprice/">물타기 평단 계산기</a>로 평균 단가부터 구하세요.</p>';
window._r='손익비 1:'+rr.toFixed(1)+' '+ch.split(' (')[0]+' — 10번 중 '+Math.ceil(be/10)+'번만 맞혀도 본전';}
['bp','qt','sl','tp','fe'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="교육·정보 제공용 계산기이며 매수·매도 권유나 수익 보장이 아닙니다. 실제 체결가는 호가 단위·슬리피지 때문에 달라질 수 있습니다.")

APPS["emergency"] = dict(title="비상금 목표 계산기", desc="한 달 꼭 나가는 돈과 버틸 개월 수를 넣으면 모아야 할 비상금과, 지금 속도로 몇 달 뒤 다 모이는지 계산합니다. 갑자기 일이 끊겨도 몇 달 버틸 수 있는지 확인하세요.", body=r"""
<div class="field"><label for="fx">한 달 꼭 나가는 돈(원)</label><input id="fx" inputmode="numeric" value="1,800,000"><small>월세·관리비·식비·통신비·보험료·대출 상환 등</small></div>
<div class="field"><label>버틸 개월 수</label><div class="chips" id="mc"></div></div>
<div class="row2"><div class="field"><label for="sv">지금 모아 둔 비상금(원)</label><input id="sv" inputmode="numeric" value="2,000,000"></div>
<div class="field"><label for="mo">한 달에 더 모을 돈(원)</label><input id="mo" inputmode="numeric" value="500,000"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var M=6;$('mc').innerHTML=[3,6,9,12].map(function(m){return '<button type="button" class="chip" aria-pressed="'+(m===M)+'" data-m="'+m+'">'+m+'개월</button>'}).join('');
$('mc').onclick=function(e){var b=e.target.closest('button');if(!b)return;M=+b.dataset.m;[].forEach.call($('mc').children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
function ym(m){var d=new Date();d.setDate(1);d.setMonth(d.getMonth()+m);return d.getFullYear()+'년 '+(d.getMonth()+1)+'월'}
function calc(){var g=function(i){return BARO.num($(i).value)},F=g('fx'),S=g('sv'),A=g('mo'),o=$('out');
if(F<=0){o.innerHTML='한 달 꼭 나가는 돈을 넣어 주세요.';window._r='';return;}
var T=F*M,L=Math.max(0,T-S),cov=S/F,mm=L===0?0:A>0?Math.ceil(L/A):Infinity,pct=Math.min(100,Math.round(S/T*100));
var lv=cov>=6?'🏰 성벽형':cov>=3?'⛺ 텐트형':cov>=1?'☂️ 우산형':'🎈 풍선형';
o.innerHTML='<div>'+M+'개월 버틸 비상금</div><div class="big">'+BARO.won(T)+'</div><div>지금 '+BARO.won(S)+'으로 약 '+cov.toFixed(1)+'개월 버틸 수 있어요 — '+lv+'</div>'+
'<div style="background:#fff;border-radius:999px;height:14px;margin:10px 0;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:#E5B324"></div></div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>더 모아야 할 돈</td><td>'+BARO.won(L)+'</td></tr><tr><td>다 모이는 때</td><td>'+(mm===0?'이미 달성':isFinite(mm)?mm+'개월 뒤 ('+ym(mm)+')':'매달 모을 돈을 넣어 주세요')+'</td></tr><tr><td>3개월치(최소 목표)</td><td>'+BARO.won(F*3)+'</td></tr></table>'+
'<p>비상금은 바로 꺼낼 수 있는 통장에 따로 두는 게 좋아요. 월급 나누는 법은 <a href="/apps/splitbank/">월급 통장 쪼개기</a>, 새는 구독료는 <a href="/apps/subs/">구독료 정리 계산기</a>로 찾아보세요.</p>';
window._r='내 비상금은 '+lv+' — 지금 '+cov.toFixed(1)+'개월 버팀, '+M+'개월치('+BARO.won(T)+')까지 '+(isFinite(mm)?mm+'개월':'?');}
['fx','sv','mo'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="생활비가 그대로라고 가정한 단순 계산입니다. 몇 개월치를 모을지는 소득이 얼마나 안정적인지에 따라 스스로 정하세요. 교육용 도구이며 금융상품 권유가 아닙니다.")

APPS["refinance"] = dict(title="대출 갈아타기 이득 계산기", desc="남은 대출 원금·기간·지금 금리와 새 금리, 중도상환수수료·부대 비용을 넣으면 갈아탔을 때 줄어드는 이자와 비용을 뺀 실제 이득, 몇 달 만에 본전을 찾는지 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="bal">남은 대출 원금(원)</label><input id="bal" inputmode="numeric" value="100,000,000"></div>
<div class="field"><label for="mon">남은 기간(개월)</label><input id="mon" inputmode="numeric" value="120"></div></div>
<div class="row2"><div class="field"><label for="r0">지금 금리(연 %)</label><input id="r0" inputmode="decimal" value="5.5"></div>
<div class="field"><label for="r1">새 대출 금리(연 %)</label><input id="r1" inputmode="decimal" value="4.5"></div></div>
<div class="row2"><div class="field"><label for="pf">중도상환수수료율(%)</label><input id="pf" inputmode="decimal" value="1.2"><small>지금 대출 약정서·앱에서 확인</small></div>
<div class="field"><label for="oc">기타 비용(원)</label><input id="oc" inputmode="numeric" value="100,000"><small>인지세·설정비 등 내가 낼 몫</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function pmt(P,r,n){var i=r/12;return i===0?P/n:P*i/(1-Math.pow(1+i,-n))}
function calc(){var g=function(i){return BARO.num($(i).value)},P=g('bal'),N=Math.round(g('mon')),R0=g('r0')/100,R1=g('r1')/100,o=$('out');
if(P<=0||N<=0||N>600){o.innerHTML='원금과 남은 기간(600개월 이하)을 넣어 주세요.';window._r='';return;}
var m0=pmt(P,R0,N),m1=pmt(P,R1,N),i0=m0*N-P,i1=m1*N-P,fee=P*g('pf')/100,cost=fee+g('oc'),save=i0-i1,net=save-cost,d=m0-m1,be=d>0?Math.ceil(cost/d):Infinity;
o.innerHTML='<div>갈아타면 실제 이득 (비용 뺀 금액)</div><div class="big">'+(net>=0?'+':'')+BARO.won(net)+'</div><div>'+(net>0?'✅ 갈아타는 쪽이 유리해요':'⚠️ 비용이 더 커요. 지금 대출을 유지하는 쪽이 나을 수 있어요')+'</div>'+
'<table><tr><th>항목</th><th>지금 대출</th><th>새 대출</th></tr><tr><td>월 상환액</td><td>'+BARO.won(m0)+'</td><td>'+BARO.won(m1)+'</td></tr><tr><td>남은 총이자</td><td>'+BARO.won(i0)+'</td><td>'+BARO.won(i1)+'</td></tr></table>'+
'<table><tr><th>비용·효과</th><th>값</th></tr><tr><td>줄어드는 이자</td><td>'+BARO.won(save)+'</td></tr><tr><td>중도상환수수료</td><td>'+BARO.won(fee)+'</td></tr><tr><td>기타 비용</td><td>'+BARO.won(g('oc'))+'</td></tr><tr><td>본전 찾는 시점</td><td>'+(isFinite(be)?be+'개월째':'-')+'</td></tr></table>'+
'<p>중도상환수수료는 남은 기간에 따라 줄어드는 경우가 많으니 몇 달 뒤 갈아타는 것도 비교해 보세요: <a href="/apps/prepay/">중도상환수수료 계산기</a> · <a href="/apps/dsr/">DSR 계산기</a></p>';
window._r='대출 갈아타기: 월 '+BARO.won(d)+' 줄고, 비용 빼고 '+(net>=0?'+':'')+BARO.won(net)+(isFinite(be)?' ('+be+'개월이면 본전)':'');}
['bal','mon','r0','r1','pf','oc'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="원리금균등 상환·고정 금리를 가정한 교육용 계산이며 대출 권유가 아닙니다. 실제 금리·수수료·한도는 금융회사 심사로 정해지니 해당 금융회사와 금융감독원 등 공식 안내로 확인하세요.")

APPS["typing"] = dict(title="한글 타자 속도 측정", desc="제시된 문장을 따라 치면 1분에 몇 타를 치는지(타수)와 정확도를 바로 보여 줍니다. 쌍자음·겹받침도 키를 누른 횟수대로 셉니다. 매일 한 번씩 기록을 올려 보세요.", body=r"""
<div class="field"><label>따라 칠 문장</label><div id="tg" style="background:#fff;border:1.5px solid #cfd6e4;border-radius:12px;padding:14px;font-size:19px;line-height:1.6;word-break:keep-all"></div></div>
<div class="field"><label for="ty">여기에 입력하세요 (다 치면 Enter)</label><textarea id="ty" style="min-height:80px;font-size:19px" autocomplete="off" spellcheck="false"></textarea></div>
<div class="tools-row"><button type="button" class="btn ghost" id="nx">다른 문장</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var S=['작은 습관이 쌓이면 일 년 뒤에는 전혀 다른 사람이 되어 있다.','오늘 할 일을 세 가지만 정하고 가장 어려운 일부터 시작하자.','좋은 질문은 좋은 답보다 더 멀리 데려다준다.','천천히 정확하게 치다 보면 빠르기는 저절로 따라온다.','회의는 짧게 끝내고 결정한 내용은 바로 적어 두자.','돈을 모으는 첫걸음은 어디에 쓰는지 아는 것이다.'],k=0,t0=0,done=false;
var CJ=[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],JV=[1,1,1,1,1,1,1,1,1,2,2,2,1,1,2,2,2,1,1,2,1],JT=[0,1,1,2,1,2,2,1,1,2,2,2,2,2,2,2,1,1,2,1,1,1,1,1,1,1,1,1];
function strokes(s){var n=0;for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);if(c>=0xAC00&&c<=0xD7A3){c-=0xAC00;n+=CJ[Math.floor(c/588)]+JV[Math.floor(c%588/28)]+JT[c%28];}else n+=1;}return n}
function show(){$('tg').textContent=S[k];$('ty').value='';t0=0;done=false;best=BARO.store.get('typing_best',0);idle();}
var best=0;function idle(){$('out').innerHTML='<div>문장을 따라 치기 시작하면 시간이 재져요.</div><div class="big">'+(best?'최고 기록 '+best+'타':'첫 기록에 도전!')+'</div><div>이 문장은 '+strokes(S[k])+'타(키 누름 수)예요.</div>';window._r=best?'내 한글 타자 최고 기록 '+best+'타/분':'';}
function grade(c){return c>=500?'⚡ 번개손':c>=350?'🐆 치타손':c>=250?'🐇 토끼손':c>=150?'🐕 강아지손':'🐢 거북이손'}
function fin(){var tg=S[k],v=$('ty').value.replace(/\n/g,''),sec=Math.max(1,(Date.now()-t0)/1000),ok=0;for(var i=0;i<tg.length;i++)if(v[i]===tg[i])ok++;
var acc=Math.round(ok/Math.max(tg.length,v.length)*100),cpm=Math.round(strokes(v)/sec*60*acc/100);done=true;if(cpm>best){best=cpm;BARO.store.set('typing_best',best);}
$('out').innerHTML='<div>1분당 타수 (정확도 반영)</div><div class="big">'+cpm+'타 · '+grade(cpm)+'</div><div>걸린 시간 '+sec.toFixed(1)+'초 · 정확도 '+acc+'% · 최고 기록 '+best+'타</div><table><tr><th>다음 목표</th><th>방법</th></tr><tr><td>정확도 100%</td><td>틀린 글자가 없을 때까지 천천히</td></tr><tr><td>+50타</td><td>'+(cpm+50)+'타를 목표로 같은 문장 3번 반복</td></tr></table><p>[다른 문장] 버튼으로 새 문장에 도전하세요. 업무 글쓰기는 <a href="/apps/bizmail/">업무 메일 만들기</a>로 시간을 더 아낄 수 있어요.</p>';
window._r='내 한글 타자 '+cpm+'타/분 '+grade(cpm)+' (정확도 '+acc+'%)';}
$('ty').addEventListener('input',function(){if(done)return;if(!t0&&this.value)t0=Date.now();if(!this.value){t0=0;return;}if(this.value.length>=S[k].length&&this.value.slice(-1)===S[k].slice(-1))fin();});
$('ty').addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.isComposing){e.preventDefault();if(t0&&!done)fin();}});
$('nx').onclick=function(){k=(k+1)%S.length;show();$('ty').focus();};
$('ty').addEventListener('paste',function(e){e.preventDefault();BARO.toast('붙여넣기는 기록에 들어가지 않아요');});
show();""", note="타수는 실제 키를 누른 횟수(겹모음·겹받침 2타, 쌍자음 1타, 띄어쓰기·문장부호 1타)로 세고 정확도를 곱한 값입니다. 측정 프로그램마다 세는 방식이 달라 숫자가 다를 수 있습니다. 기록은 이 기기에만 저장됩니다.")

APPS["jsonfmt"] = dict(title="JSON 정리·검사기", desc="뒤죽박죽 JSON을 붙여 넣으면 보기 좋게 줄 맞춤하고, 틀린 곳은 몇째 줄 몇째 칸인지 알려 줍니다. 목록 형태 JSON은 엑셀에 붙일 CSV로도 바꿔 줍니다.", body=r"""
<div class="field"><label for="src">JSON 붙여 넣기</label><textarea id="src" style="min-height:150px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px" spellcheck="false">[{"name":"김바로","dept":"영업","sales":1200000},{"name":"이앱","dept":"마케팅","sales":980000,"remote":true}]</textarea></div>
<div class="field"><label>보기 방식</label><div class="chips" id="md"><button type="button" class="chip" aria-pressed="true" data-m="2">2칸 들여쓰기</button><button type="button" class="chip" aria-pressed="false" data-m="4">4칸</button><button type="button" class="chip" aria-pressed="false" data-m="0">한 줄로 압축</button><button type="button" class="chip" aria-pressed="false" data-m="csv">CSV(엑셀용)</button></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var MD='2';$('md').onclick=function(e){var b=e.target.closest('button');if(!b)return;MD=b.dataset.m;[].forEach.call($('md').children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
function lc(s,p){var a=s.slice(0,p).split('\n');return a.length+'번째 줄 '+(a[a.length-1].length+1)+'번째 칸'}
function cnt(v){var n=0;(function w(x){if(x&&typeof x==='object'){if(!Array.isArray(x))n+=Object.keys(x).length;for(var q in x)w(x[q]);}})(v);return n}
function csv(v){if(!Array.isArray(v)||!v.length||typeof v[0]!=='object')return null;var ks=[];v.forEach(function(r){Object.keys(r||{}).forEach(function(k){if(ks.indexOf(k)<0)ks.push(k)})});
function q(x){x=x==null?'':typeof x==='object'?JSON.stringify(x):String(x);return /[",\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x}
return [ks.map(q).join(',')].concat(v.map(function(r){return ks.map(function(k){return q(r&&r[k])}).join(',')})).join('\n')}
function calc(){var s=$('src').value,o=$('out');if(!s.trim()){o.innerHTML='JSON을 붙여 넣어 주세요.';window._r='';return;}
var v;try{v=JSON.parse(s);}catch(e){var m=String(e.message).match(/position (\d+)/),l=String(e.message).match(/line (\d+) column (\d+)/),where=m?lc(s,+m[1]):l?l[1]+'번째 줄 '+l[2]+'번째 칸':'위치 확인 불가';
o.innerHTML='<div class="big">❌ 틀린 곳: '+where+'</div><div>'+BARO.esc(e.message)+'</div><p>자주 틀리는 곳: 마지막 항목 뒤 쉼표, 작은따옴표(\'), 따옴표 없는 키, 닫는 괄호 누락</p>';window._r='JSON 오류: '+where;return;}
var out=MD==='csv'?csv(v):JSON.stringify(v,null,+MD||0),typ=Array.isArray(v)?'목록 '+v.length+'개':typeof v==='object'&&v?'객체':'값';
if(out===null){out=JSON.stringify(v,null,2);typ+=' · CSV는 [{...},{...}] 모양 목록만 바꿀 수 있어요';}
o.innerHTML='<div>✅ 올바른 JSON</div><div class="big">'+typ+'</div><div>키 '+cnt(v)+'개 · 결과 '+out.length.toLocaleString('ko-KR')+'자 ('+(MD==='csv'?'CSV':'JSON')+')</div><pre style="background:#fff;border-radius:10px;padding:12px;max-height:360px;overflow:auto;white-space:pre-wrap;word-break:break-all;font-size:13px">'+BARO.esc(out)+'</pre><p>[결과 복사]를 누르면 정리된 내용이 복사돼요. 엑셀 수식은 <a href="/apps/excelfx/">엑셀 함수 만들기</a>에서 도와드려요.</p>';
window._r=out;}
$('src').addEventListener('input',calc);calc();""", note="입력한 JSON은 이 브라우저 안에서만 처리되며 서버로 보내지 않습니다. 그래도 비밀번호·API 키가 든 데이터는 붙여 넣기 전에 지워 주세요.")

APPS["aspect"] = dict(title="화면 비율·해상도 계산기", desc="16:9·9:16·4:5 같은 비율과 가로 크기를 넣으면 맞는 세로 크기를 계산하고, 가지고 있는 이미지 크기가 몇 대 몇인지도 알려 줍니다. 쇼츠·릴스·썸네일 만들 때 씁니다.", body=r"""
<div class="field"><label>비율 고르기</label><div class="chips" id="rc"></div></div>
<div class="row2"><div class="field"><label for="ra">비율 가로</label><input id="ra" inputmode="decimal" value="16"></div>
<div class="field"><label for="rb">비율 세로</label><input id="rb" inputmode="decimal" value="9"></div></div>
<div class="field"><label for="w">원하는 가로(px)</label><input id="w" inputmode="numeric" value="1920"></div>
<div class="row2"><div class="field"><label for="iw">가진 이미지 가로(px)</label><input id="iw" inputmode="numeric" value="1080"></div>
<div class="field"><label for="ih">가진 이미지 세로(px)</label><input id="ih" inputmode="numeric" value="1350"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var R=[['16:9 가로 영상',16,9],['9:16 쇼츠·릴스',9,16],['4:5 세로 피드',4,5],['1:1 정사각',1,1],['4:3',4,3],['21:9 와이드',21,9]];
$('rc').innerHTML=R.map(function(x,i){return '<button type="button" class="chip" data-i="'+i+'">'+x[0]+'</button>'}).join('');
$('rc').onclick=function(e){var b=e.target.closest('button');if(!b)return;var x=R[+b.dataset.i];$('ra').value=x[1];$('rb').value=x[2];if(x[1]<x[2])$('w').value='1080';calc();};
function gcd(a,b){return b?gcd(b,a%b):a}
function calc(){var g=function(i){return BARO.num($(i).value)},A=g('ra'),B=g('rb'),W=g('w'),IW=Math.round(g('iw')),IH=Math.round(g('ih')),o=$('out');
if(A<=0||B<=0||W<=0){o.innerHTML='비율과 가로 크기를 넣어 주세요.';window._r='';return;}
var H=W*B/A,He=Math.round(H/2)*2,rows=[720,1080,1280,1920,2560,3840].map(function(x){var h=x*B/A;return '<tr><td>'+x+' × '+(Math.round(h*10)/10)+'</td><td>'+(Math.abs(h-Math.round(h))<1e-9&&Math.round(h)%2===0?'✅ 딱 맞음':'반올림 필요')+'</td></tr>'}).join('');
var r2='';if(IW>0&&IH>0){var c=gcd(IW,IH),d=IW/IH,near=R.map(function(x){return [x[0],Math.abs(x[1]/x[2]-d)]}).sort(function(a,b){return a[1]-b[1]})[0];
r2='<table><tr><th>가진 이미지 '+IW+' × '+IH+'</th><th>값</th></tr><tr><td>약분한 비율</td><td>'+(IW/c)+' : '+(IH/c)+'</td></tr><tr><td>가로÷세로</td><td>'+d.toFixed(3)+'</td></tr><tr><td>가장 가까운 비율</td><td>'+near[0]+(near[1]<0.005?' (일치)':' (잘라내기 필요)')+'</td></tr></table>';}
o.innerHTML='<div>'+A+':'+B+' 비율, 가로 '+W+'px이면 세로</div><div class="big">'+(Math.round(H*100)/100)+'px</div><div>'+(He!==H?'영상 인코딩에는 짝수 '+He+'px을 권해요':'정수·짝수라 바로 쓸 수 있어요')+'</div><table><tr><th>자주 쓰는 가로</th><th>상태</th></tr>'+rows+'</table>'+r2+
'<p>영상 용량은 <a href="/apps/videosize/">영상 파일 크기 계산기</a>, 이미지 용량은 <a href="/apps/imgshrink/">이미지 용량 줄이기</a>로 이어서 확인하세요.</p>';
window._r=A+':'+B+' 비율 가로 '+W+'px → 세로 '+(Math.round(H*100)/100)+'px';}
['ra','rb','w','iw','ih'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="플랫폼별 권장 크기는 수시로 바뀌니 올리기 전 각 플랫폼 고객센터의 최신 안내를 확인하세요.")

APPS["contrast"] = dict(title="글자색·배경색 대비 검사기", desc="글자색과 배경색을 고르면 명도 대비 비율을 계산해 작은 글씨·큰 글씨로 읽기 쉬운지 웹 접근성 기준(WCAG)으로 판정합니다. 썸네일·카드뉴스·버튼 색 정할 때 씁니다.", body=r"""
<div class="row2"><div class="field"><label for="fg">글자색</label><div style="display:flex;gap:8px"><input type="color" id="fgc" value="#ffffff" style="width:52px;padding:2px" aria-label="글자색 고르기"><input id="fg" value="#FFFFFF" style="min-width:0"></div></div>
<div class="field"><label for="bg">배경색</label><div style="display:flex;gap:8px"><input type="color" id="bgc" value="#3b82f6" style="width:52px;padding:2px" aria-label="배경색 고르기"><input id="bg" value="#3B82F6" style="min-width:0"></div></div></div>
<div class="tools-row"><button type="button" class="btn ghost" id="sw">글자·배경 바꾸기</button></div>
<div id="pv" style="border-radius:14px;padding:18px;margin-top:12px"><div style="font-size:28px;font-weight:900">큰 제목 미리보기</div><div style="font-size:16px">작은 본문 글씨는 이렇게 보여요. 바로앱 1234</div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function hx(s){s=String(s).trim().replace('#','');if(/^[0-9a-f]{3}$/i.test(s))s=s.replace(/./g,'$&$&');return /^[0-9a-f]{6}$/i.test(s)?s.toUpperCase():null}
function L(h){return [0,2,4].map(function(i){var c=parseInt(h.substr(i,2),16)/255;return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4)}).reduce(function(a,c,i){return a+c*[0.2126,0.7152,0.0722][i]},0)}
function ratio(a,b){var x=L(a),y=L(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)}
function ok(b){return b?'✅ 통과':'❌ 부족'}
function calc(src){var F=hx($('fg').value),B=hx($('bg').value),o=$('out');if(src==='c'){F=$('fgc').value.slice(1).toUpperCase();B=$('bgc').value.slice(1).toUpperCase();$('fg').value='#'+F;$('bg').value='#'+B;}
if(!F||!B){o.innerHTML='색을 #RRGGBB 모양(예: #1F2937)으로 넣어 주세요.';window._r='';return;}
$('fgc').value='#'+F.toLowerCase();$('bgc').value='#'+B.toLowerCase();$('pv').style.color='#'+F;$('pv').style.background='#'+B;
var r=ratio(F,B),rb=ratio('000000',B),rw=ratio('FFFFFF',B),best=rb>=rw?['검은색 #000000',rb]:['흰색 #FFFFFF',rw];
var lv=r>=7?'👓 누구나 편한 색':r>=4.5?'👍 본문도 OK':r>=3?'🔠 큰 글씨만 OK':'🙈 읽기 힘든 색';
o.innerHTML='<div>명도 대비</div><div class="big">'+r.toFixed(2)+' : 1 · '+lv+'</div>'+
'<table><tr><th>기준 (WCAG 2.x)</th><th>필요</th><th>결과</th></tr><tr><td>작은 본문 글씨 AA</td><td>4.5 : 1</td><td>'+ok(r>=4.5)+'</td></tr><tr><td>큰 글씨(굵은 약 19px·보통 24px 이상) AA</td><td>3 : 1</td><td>'+ok(r>=3)+'</td></tr><tr><td>작은 글씨 AAA</td><td>7 : 1</td><td>'+ok(r>=7)+'</td></tr><tr><td>큰 글씨 AAA</td><td>4.5 : 1</td><td>'+ok(r>=4.5)+'</td></tr></table>'+
'<p>이 배경에서 가장 잘 읽히는 글자색은 <b>'+best[0]+'</b>('+best[1].toFixed(2)+' : 1)이에요. 카드뉴스 문구는 <a href="/apps/linebreak/">인스타 줄바꿈 정리기</a>로 다듬어 보세요.</p>';
window._r='글자 #'+F+' / 배경 #'+B+' 대비 '+r.toFixed(2)+':1 — '+lv;}
['fg','bg'].forEach(function(x){$(x).addEventListener('input',function(){calc()})});['fgc','bgc'].forEach(function(x){$(x).addEventListener('input',function(){calc('c')})});
$('sw').onclick=function(){var t=$('fg').value;$('fg').value=$('bg').value;$('bg').value=t;calc();};calc();""", note="WCAG 2.x 상대 휘도 공식으로 계산합니다. 대비만으로 가독성이 다 정해지지는 않으니 글자 크기·굵기·화면 밝기도 함께 확인하세요.")

APPS["printdpi"] = dict(title="인쇄 해상도(DPI) 계산기", desc="이미지 가로·세로 픽셀을 넣으면 300dpi로 몇 cm까지 선명하게 뽑을 수 있는지, 원하는 종이(A4·엽서·명함 등)에 맞추면 실제 몇 dpi가 되는지 계산합니다. 책 표지·전단·현수막 인쇄 전에 확인하세요.", body=r"""
<div class="row2"><div class="field"><label for="pw">이미지 가로(px)</label><input id="pw" inputmode="numeric" value="3000"></div>
<div class="field"><label for="ph">이미지 세로(px)</label><input id="ph" inputmode="numeric" value="2000"></div></div>
<div class="field"><label for="dp">목표 해상도(dpi)</label><input id="dp" inputmode="numeric" value="300"><small>가까이 보는 인쇄물은 보통 300, 멀리서 보는 큰 포스터는 더 낮아도 됩니다</small></div>
<div class="field"><label>뽑을 종이</label><div class="chips" id="pc"></div></div>
<div class="row2"><div class="field"><label for="mw">종이 가로(mm)</label><input id="mw" inputmode="decimal" value="210"></div>
<div class="field"><label for="mh">종이 세로(mm)</label><input id="mh" inputmode="decimal" value="297"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var PP=[['A4',210,297],['A5',148,210],['B5(국내)',182,257],['A3',297,420],['엽서',100,148],['명함',90,50]];
$('pc').innerHTML=PP.map(function(x,i){return '<button type="button" class="chip" aria-pressed="'+(i===0)+'" data-i="'+i+'">'+x[0]+'</button>'}).join('');
$('pc').onclick=function(e){var b=e.target.closest('button');if(!b)return;var x=PP[+b.dataset.i];$('mw').value=x[1];$('mh').value=x[2];[].forEach.call($('pc').children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
function f1(x){return (Math.round(x*10)/10).toLocaleString('ko-KR')}
function calc(){var g=function(i){return BARO.num($(i).value)},W=Math.round(g('pw')),H=Math.round(g('ph')),D=g('dp'),MW=g('mw'),MH=g('mh'),o=$('out');
if(W<=0||H<=0||D<=0||MW<=0||MH<=0){o.innerHTML='픽셀·dpi·종이 크기를 넣어 주세요.';window._r='';return;}
var cw=W/D*2.54,ch=H/D*2.54,a=Math.min(W/(MW/25.4),H/(MH/25.4)),b=Math.min(W/(MH/25.4),H/(MW/25.4)),rot=b>a,real=Math.max(a,b),nw=Math.ceil(MW/25.4*D),nh=Math.ceil(MH/25.4*D);
var v=real>=300?'✅ 선명해요':real>=200?'🙂 쓸 만해요 (가까이 보면 살짝 부드러움)':real>=150?'⚠️ 멀리서 보는 용도만':'❌ 흐릿하게 나올 수 있어요';
o.innerHTML='<div>'+MW+'×'+MH+'mm 종이에 꽉 채우면</div><div class="big">'+Math.floor(real)+' dpi · '+v+'</div><div>'+(rot?'종이를 가로로 돌려 놓은 기준이에요. ':'')+D+'dpi로 뽑으려면 '+nw.toLocaleString('ko-KR')+' × '+nh.toLocaleString('ko-KR')+'px이 필요해요</div>'+
'<table><tr><th>이 이미지로 '+D+'dpi 인쇄 시</th><th>최대 크기</th></tr><tr><td>가로 × 세로</td><td>'+f1(cw)+' × '+f1(ch)+' cm</td></tr><tr><td>인치</td><td>'+f1(W/D)+' × '+f1(H/D)+' in</td></tr><tr><td>픽셀 합계</td><td>약 '+f1(W*H/1e6)+'백만 화소</td></tr></table>'+
'<p>책 판형·쪽수가 정해졌다면 <a href="/apps/bookpages/">책 쪽수·책등 두께 계산기</a>로 표지 전체 크기도 확인하세요. 인쇄소에 따라 재단 여백(도련)을 위해 사방 몇 mm를 더 요구합니다.</p>';
window._r=W+'×'+H+'px 이미지를 '+MW+'×'+MH+'mm에 뽑으면 '+Math.floor(real)+'dpi '+v.split(' (')[0];}
['pw','ph','dp','mw','mh'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="종이에 꽉 채운다고 보고 계산한 값입니다. 재단 여백·인쇄 방식·종이 질에 따라 결과가 달라지니 최종 파일 규격은 인쇄소 안내를 따르세요.")

APPS["menucost"] = dict(title="메뉴 원가율 계산기", desc="재료를 산 값과 양, 한 그릇에 쓰는 양을 넣으면 메뉴 한 개의 재료 원가와 원가율을 계산하고, 내가 정한 목표 원가율에 맞는 판매가를 알려 줍니다. 식당·카페 메뉴 가격 정할 때 씁니다.", body=r"""
<div id="rows"></div>
<div class="tools-row"><button type="button" class="btn ghost" id="add">+ 재료 추가</button></div>
<div class="row2" style="margin-top:14px"><div class="field"><label for="pr">지금 판매가(원)</label><input id="pr" inputmode="numeric" value="9,000"></div>
<div class="field"><label for="tg">목표 원가율(%)</label><input id="tg" inputmode="decimal" value="33"><small>내 가게 기준으로 직접 정하세요</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var box=$('rows');
function row(n,p,q,u){var d=document.createElement('div');d.className='mrow';d.style.cssText='background:#F6F8FC;border-radius:12px;padding:10px 12px;margin-bottom:10px';
d.innerHTML='<div class="field" style="margin-bottom:8px"><label>재료 이름</label><input data-k="n" value="'+n+'"></div><div class="row2" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="field"><label>산 값(원)</label><input data-k="p" inputmode="numeric" value="'+p+'" style="min-width:0"></div><div class="field"><label>산 양(g·개)</label><input data-k="q" inputmode="decimal" value="'+q+'" style="min-width:0"></div><div class="field"><label>1인분 양</label><input data-k="u" inputmode="decimal" value="'+u+'" style="min-width:0"></div></div>';
box.appendChild(d);d.querySelectorAll('input').forEach(function(e){e.addEventListener('input',calc)});}
row('돼지고기 앞다리','13,000','1000','150');row('김치','30,000','10000','200');row('두부','1,500','300','150');row('양념·채소 등','500','1','1');
$('add').onclick=function(){if(box.children.length<15){row('','','','');}};
function calc(){var tot=0,lines=[];[].forEach.call(box.children,function(d){var v=function(k){return d.querySelector('[data-k='+k+']').value},p=BARO.num(v('p')),q=BARO.num(v('q')),u=BARO.num(v('u'));if(p>0&&q>0&&u>0){var c=p/q*u;tot+=c;lines.push([v('n')||'재료',c]);}});
var P=BARO.num($('pr').value),T=BARO.num($('tg').value)/100,o=$('out');
if(!tot){o.innerHTML='재료의 산 값·산 양·1인분 양을 넣어 주세요.';window._r='';return;}
var rt=P>0?tot/P*100:0,sug=T>0?Math.ceil(tot/T/100)*100:0;
o.innerHTML='<div>한 그릇 재료 원가</div><div class="big">'+BARO.won(tot)+'</div><div>'+(P>0?'판매가 '+BARO.won(P)+' 기준 원가율 <b>'+rt.toFixed(1)+'%</b> · 재료비 빼고 '+BARO.won(P-tot)+' 남음':'판매가를 넣으면 원가율이 나와요')+'</div>'+
'<table><tr><th>재료</th><th>1인분 원가</th></tr>'+lines.map(function(l){return '<tr><td>'+BARO.esc(l[0])+'</td><td>'+BARO.won(l[1])+'</td></tr>'}).join('')+'</table>'+
(sug?'<table><tr><th>목표 원가율 '+(T*100)+'%에 맞춘 판매가</th><th>'+BARO.won(sug)+'</th></tr></table>':'')+
'<p>인건비·임대료까지 넣은 본전 매출은 <a href="/apps/bep/">손익분기점 계산기</a>, 할인 행사 전에는 <a href="/apps/promo/">할인 행사 손익 계산기</a>로 확인하세요.</p>';
window._r='메뉴 1개 재료비 '+BARO.won(tot)+(P>0?', 원가율 '+rt.toFixed(1)+'%':'')+(sug?' → 목표 맞춤 가격 '+BARO.won(sug):'');}
['pr','tg'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="재료비만 계산합니다. 포장재·배달 수수료·인건비·임대료·버리는 양(손실)은 빠져 있으니 필요하면 재료로 한 줄 더 넣으세요. 판매가는 100원 단위로 올림했습니다.")

APPS["latefee"] = dict(title="지연이자 계산기", desc="받을 돈(또는 줄 돈)과 약속한 날, 실제로 낸 날, 연 이율을 넣으면 늦어진 날짜 수와 지연이자를 계산합니다. 거래처 미수금·대여금·물품 대금 독촉할 때 기준으로 씁니다.", body=r"""
<div class="field"><label for="amt">원금(원)</label><input id="amt" inputmode="numeric" value="5,000,000"></div>
<div class="row2"><div class="field"><label for="due">갚기로 한 날</label><input type="date" id="due"></div>
<div class="field"><label for="paid">실제 낸 날(또는 오늘)</label><input type="date" id="paid"></div></div>
<div class="field"><label for="rt">연 지연 이율(%)</label><input id="rt" inputmode="decimal" value="12"><small>계약서에 정한 연체 이율을 넣으세요. 정한 게 없으면 민법·상법의 법정이율, 소송 중이면 소송촉진법 이율이 적용될 수 있으니 공식 기관에서 확인하세요.</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
var t=new Date();t.setHours(12,0,0,0);$('paid').value=iso(t);var d0=new Date(t);d0.setDate(d0.getDate()-44);$('due').value=iso(d0);
function pd(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);return m?Date.UTC(+m[1],+m[2]-1,+m[3]):NaN}
function calc(){var A=BARO.num($('amt').value),R=BARO.num($('rt').value)/100,a=pd($('due').value),b=pd($('paid').value),o=$('out');
if(A<=0||isNaN(a)||isNaN(b)){o.innerHTML='원금과 두 날짜를 넣어 주세요.';window._r='';return;}
var days=Math.round((b-a)/864e5);if(days<=0){o.innerHTML='<div class="big">늦지 않았어요</div><div>낸 날이 약속한 날과 같거나 빨라 지연이자가 없어요.</div>';window._r='기한 안에 냈어요';return;}
var day=A*R/365,it=Math.floor(day*days),rows=[30,60,90,180,365].map(function(n){return '<tr><td>'+n+'일 늦으면</td><td>'+BARO.won(Math.floor(day*n))+'</td></tr>'}).join('');
o.innerHTML='<div>'+days+'일 늦었을 때 지연이자</div><div class="big">'+BARO.won(it)+'</div><div>원금과 합치면 '+BARO.won(A+it)+' · 하루에 '+BARO.won(day)+'씩 늘어요</div><table><tr><th>늦어진 기간</th><th>지연이자</th></tr>'+rows+'</table>'+
'<p>독촉 메일은 <a href="/apps/bizmail/">업무 메일 만들기</a>로 정중하게, 청구서는 <a href="/apps/quote/">견적서 만들기</a>로 다시 보낼 수 있어요.</p>';
window._r=BARO.won(A)+' '+days+'일 연체 → 지연이자 '+BARO.won(it)+' (연 '+(R*100)+'%)';}
['amt','due','paid','rt'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="1년을 365일로 보고 약속한 날 다음 날부터 낸 날까지 단리로 계산했으며 원 단위 미만은 버렸습니다(약정에 따라 첫날·끝날 포함 방식이 다를 수 있음). 법률 자문이 아니므로 적용 이율과 청구 가능 여부는 계약서와 법률구조공단 등 공식 기관에서 확인하세요.")

APPS["cardinst"] = dict(title="카드 할부 수수료 계산기", desc="결제 금액·할부 개월·할부 수수료율(연 %)을 넣으면 매달 내는 돈과 총 수수료를 회차별 표로 계산합니다. 일시불·무이자와 비교해 할부가 얼마짜리인지 확인하세요.", body=r"""
<div class="row2"><div class="field"><label for="amt">결제 금액(원)</label><input id="amt" inputmode="numeric" value="1,200,000"></div>
<div class="field"><label for="rt">할부 수수료율(연 %)</label><input id="rt" inputmode="decimal" value="16"><small>카드사 앱·명세서의 '할부 수수료율'</small></div></div>
<div class="field"><label>할부 개월</label><div class="chips" id="mc"></div></div>
<div class="field"><label for="free">무이자 개월(부분 무이자면 입력)</label><input id="free" inputmode="numeric" value="0"><small>예: 10개월 중 1~3회차 무이자면 3</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var N=6;$('mc').innerHTML=[2,3,6,10,12,24].map(function(m){return '<button type="button" class="chip" aria-pressed="'+(m===N)+'" data-m="'+m+'">'+m+'개월</button>'}).join('');
$('mc').onclick=function(e){var b=e.target.closest('button');if(!b)return;N=+b.dataset.m;[].forEach.call($('mc').children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
function calc(){var P=BARO.num($('amt').value),R=BARO.num($('rt').value)/100,F=Math.max(0,Math.round(BARO.num($('free').value))),o=$('out');
if(P<=0){o.innerHTML='결제 금액을 넣어 주세요.';window._r='';return;}
var pr=Math.floor(P/N),bal=P,tot=0,rows='',first=0;
for(var k=1;k<=N;k++){var p=k===N?bal:pr,f=k<=F?0:Math.floor(bal*R/12);tot+=f;if(k===1)first=p+f;rows+='<tr><td>'+k+'회차</td><td>'+BARO.won(p)+'</td><td>'+BARO.won(f)+'</td><td>'+BARO.won(p+f)+'</td></tr>';bal-=p;}
var eff=tot/P*100;
o.innerHTML='<div>'+N+'개월 할부 총 수수료</div><div class="big">'+BARO.won(tot)+'</div><div>첫 달 '+BARO.won(first)+' 청구 · 일시불보다 '+eff.toFixed(1)+'% 더 내요</div>'+
'<table><tr><th>회차</th><th>원금</th><th>수수료</th><th>청구액</th></tr>'+rows+'<tr><td><b>합계</b></td><td>'+BARO.won(P)+'</td><td>'+BARO.won(tot)+'</td><td>'+BARO.won(P+tot)+'</td></tr></table>'+
'<p>매달 새는 돈은 <a href="/apps/subs/">구독료 정리 계산기</a>, 갚을 순서는 <a href="/apps/debtplan/">빚 갚기 순서 계산기</a>로 확인해 보세요.</p>';
window._r=BARO.won(P)+' '+N+'개월 할부, 수수료만 '+BARO.won(tot)+' 더 내요';}
['amt','rt','free'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="원금을 개월 수로 똑같이 나누고 남은 원금에 매달 수수료(연율÷12)를 붙이는 일반적인 방식의 예시이며, 원 단위 미만은 버렸습니다. 카드사마다 계산 방식·수수료율이 다르니 카드사 안내로 확인하세요. 교육용 도구이며 금융상품 권유가 아닙니다.")

APPS["rentded"] = dict(title="월세 세액공제 계산기", desc="총급여와 매달 내는 월세, 낸 개월 수를 넣으면 연말정산 월세 세액공제로 돌려받을 수 있는 금액을 계산합니다. 무주택 직장인 세입자라면 꼭 확인하세요.", body=r"""
<div class="field"><label for="sal">올해 총급여(원)</label><input id="sal" inputmode="numeric" value="40,000,000"><small>연봉에서 비과세 수당(식대 등)을 뺀 금액</small></div>
<div class="row2"><div class="field"><label for="rent">한 달 월세(원)</label><input id="rent" inputmode="numeric" value="600,000"><small>관리비는 빼고 넣으세요</small></div>
<div class="field"><label for="mo">올해 낸 개월 수</label><input id="mo" inputmode="numeric" value="12"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var S=BARO.num($('sal').value),M=BARO.num($('rent').value),n=Math.min(12,Math.max(0,Math.round(BARO.num($('mo').value)))),o=$('out');
if(S<=0||M<=0||n<=0){o.innerHTML='총급여·월세·개월 수를 넣어 주세요.';window._r='';return;}
var rate=S<=55e6?0.17:S<=80e6?0.15:0,paid=M*n,base=Math.min(paid,1e7),ded=Math.floor(base*rate),loc=Math.floor(ded*0.1);
if(rate===0){o.innerHTML='<div class="big">대상이 아닐 수 있어요</div><div>총급여 8,000만 원 초과면 월세 세액공제 대상에서 빠져요. 정확한 기준은 국세청 홈택스에서 확인하세요.</div>';window._r='총급여 8천만 원 초과 — 월세 세액공제 대상 아님';return;}
o.innerHTML='<div>월세 세액공제 예상액</div><div class="big">'+BARO.won(ded)+'</div><div>지방소득세까지 합치면 최대 '+BARO.won(ded+loc)+' 줄어들 수 있어요</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>올해 낸 월세</td><td>'+BARO.won(paid)+'</td></tr><tr><td>공제 대상 금액(한도 1,000만 원)</td><td>'+BARO.won(base)+'</td></tr><tr><td>공제율</td><td>'+(rate*100)+'%</td></tr><tr><td>한 달 월세당 돌려받는 돈</td><td>'+BARO.won(M*rate)+'</td></tr></table>'+
'<p>확인할 것: 무주택 세대주(또는 조건 맞는 세대원), 전입신고, 계약서 주소 일치, 국민주택규모 또는 기준시가 조건. 다른 공제는 <a href="/apps/cardded/">신용카드 소득공제</a>·<a href="/apps/pensionded/">연금저축·IRP 세액공제</a>로 함께 보세요.</p>';
window._r='월세 '+BARO.won(M)+' 내면 연말정산에서 약 '+BARO.won(ded)+' 돌려받아요';}
['sal','rent','mo'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="총급여 5,500만 원 이하 17%, 8,000만 원 이하 15%, 연 1,000만 원 한도를 적용한 예시이며 종합소득금액 기준·낼 세금(결정세액) 한도는 반영하지 않았습니다. 세법은 해마다 바뀔 수 있으니 공제율·한도·대상 조건은 국세청 홈택스 등 공식 안내로 꼭 확인하세요. 교육용 도구이며 세무 자문이 아닙니다.")

APPS["acqtax"] = dict(title="주택 취득세 계산기", desc="집값과 전용면적을 넣으면 1주택 매매 기준 취득세·지방교육세·농어촌특별세를 합친 총 세금을 계산합니다. 6억~9억 구간의 단계별 세율도 자동으로 적용합니다.", body=r"""
<div class="field"><label for="pr">매매 가격(원)</label><input id="pr" inputmode="numeric" value="750,000,000"></div>
<div class="field"><label>전용면적</label><div class="chips" id="ar"><button type="button" class="chip" aria-pressed="true" data-v="0">85㎡ 이하</button><button type="button" class="chip" aria-pressed="false" data-v="1">85㎡ 초과</button></div></div>
<div class="field"><label>취득 후 주택 수</label><div class="chips" id="hc"><button type="button" class="chip" aria-pressed="true" data-v="1">1주택(일시적 2주택 포함)</button><button type="button" class="chip" aria-pressed="false" data-v="2">2주택 이상</button></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var BIG=0,H=1;function grp(id,cb){$(id).onclick=function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call($(id).children,function(c){c.setAttribute('aria-pressed',c===b)});cb(+b.dataset.v);calc();};}
grp('ar',function(v){BIG=v});grp('hc',function(v){H=v});
function calc(){var P=BARO.num($('pr').value),o=$('out');
if(P<=0){o.innerHTML='매매 가격을 넣어 주세요.';window._r='';return;}
if(H>1){o.innerHTML='<div class="big">중과세율 확인 필요</div><div>2주택 이상은 지역(조정대상지역 여부)·주택 수에 따라 중과세율이 적용될 수 있어 여기서 계산하지 않아요. 위택스나 관할 시·군·구청 세무과에서 확인하세요.</div>';window._r='2주택 이상 취득세 — 공식 확인 필요';return;}
var r=P<=6e8?0.01:P<=9e8?Math.round((P*2/3e8-3)/100*1e4)/1e4:0.03,acq=Math.floor(P*r),edu=Math.floor(acq*0.1),agr=BIG?Math.floor(P*0.002):0,tot=acq+edu+agr;
o.innerHTML='<div>총 내야 할 세금(1주택 기준)</div><div class="big">'+BARO.won(tot)+'</div><div>집값의 '+(tot/P*100).toFixed(2)+'% · 취득세율 '+(r*100).toFixed(2)+'%</div>'+
'<table><tr><th>세목</th><th>금액</th></tr><tr><td>취득세 ('+(r*100).toFixed(2)+'%)</td><td>'+BARO.won(acq)+'</td></tr><tr><td>지방교육세 (취득세의 10%)</td><td>'+BARO.won(edu)+'</td></tr><tr><td>농어촌특별세 (85㎡ 초과 0.2%)</td><td>'+BARO.won(agr)+'</td></tr><tr><td><b>합계</b></td><td><b>'+BARO.won(tot)+'</b></td></tr></table>'+
'<p>생애최초 구입 감면 등은 조건이 있으니 공식 기관에서 확인하세요. 중개 비용은 <a href="/apps/brokerfee/">부동산 중개수수료 계산기</a>, 대출 한도는 <a href="/apps/dsr/">DSR 계산기</a>로 함께 보세요.</p>';
window._r=BARO.won(P)+' 집 사면 취득세 등 약 '+BARO.won(tot)+' (1주택 기준)';}
$('pr').addEventListener('input',calc);calc();""", note="유상 매매로 주택을 취득해 1주택(일시적 2주택 포함)이 되는 경우의 표준 세율(6억 이하 1%, 6억~9억 단계 세율, 9억 초과 3%)로 계산한 예시입니다. 감면·중과·신고 기한은 바뀔 수 있으니 위택스와 관할 지자체에서 꼭 확인하세요. 교육용 도구이며 세무 자문·투자 권유가 아닙니다.")

APPS["wageconv"] = dict(title="시급·월급·연봉 변환기", desc="시급·일급·월급·연봉 중 하나만 넣으면 나머지를 주휴시간까지 반영해 한 번에 바꿔 줍니다. 채용 공고·알바 제안·연봉 협상 때 금액을 같은 기준으로 비교하세요.", body=r"""
<div class="field"><label>무엇을 알고 있나요?</label><div class="chips" id="ty"></div></div>
<div class="row2"><div class="field"><label for="amt">금액(원)</label><input id="amt" inputmode="numeric" value="10,320"></div>
<div class="field"><label for="wh">주 소정근로시간</label><input id="wh" inputmode="decimal" value="40"><small>주 15시간 이상이면 주휴시간 포함</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var T='h',L={h:'시급',d:'일급',m:'월급',y:'연봉'};$('ty').innerHTML=Object.keys(L).map(function(k){return '<button type="button" class="chip" aria-pressed="'+(k===T)+'" data-k="'+k+'">'+L[k]+'</button>'}).join('');
$('ty').onclick=function(e){var b=e.target.closest('button');if(!b)return;T=b.dataset.k;[].forEach.call($('ty').children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
function calc(){var A=BARO.num($('amt').value),W=Math.min(52,Math.max(1,BARO.num($('wh').value))),o=$('out');
if(A<=0){o.innerHTML='금액을 넣어 주세요.';window._r='';return;}
var hol=W>=15?Math.min(8,W/5):0,mh=Math.round((W+hol)*365/7/12),dh=Math.min(8,W/5),h=T==='h'?A:T==='d'?A/dh:T==='m'?A/mh:A/12/mh;
var d=h*dh,m=h*mh,y=m*12;
o.innerHTML='<div>'+L[T]+' '+BARO.won(A)+'을 바꾸면</div><div class="big">시급 '+BARO.won(h)+'</div>'+
'<table><tr><th>기준</th><th>금액</th></tr><tr><td>시급</td><td>'+BARO.won(h)+'</td></tr><tr><td>일급 (하루 '+dh+'시간)</td><td>'+BARO.won(d)+'</td></tr><tr><td>월급 (월 '+mh+'시간)</td><td>'+BARO.won(m)+'</td></tr><tr><td>연봉 (월급×12)</td><td>'+BARO.won(y)+'</td></tr></table>'+
'<div>월 '+mh+'시간 = (주 '+W+'시간 + 주휴 '+hol+'시간) × 365÷7÷12</div>'+
'<p>세금 뗀 실수령은 <a href="/apps/netpay/">연봉 실수령액 계산기</a>, 주휴수당·최저임금 확인은 <a href="/apps/weeklypay/">주휴수당·월급 계산기</a>로 이어서 보세요.</p>';
window._r=L[T]+' '+BARO.won(A)+' = 시급 '+BARO.won(h)+' · 월 '+BARO.won(m)+' · 연 '+BARO.won(y);}
['amt','wh'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="하루 소정근로시간은 주 소정근로시간÷5(최대 8시간), 월 환산시간은 주휴시간을 포함해 365÷7÷12주로 계산한 예시입니다. 연장·야간 수당, 상여금, 세금은 반영하지 않았습니다. 최저임금 등 기준 금액은 고용노동부·최저임금위원회 공식 안내로 확인하세요.")

APPS["resign"] = dict(title="사직서 만들기", desc="이름·소속·입사일·퇴사 희망일과 사유만 고르면 회사에 낼 수 있는 정중한 사직서를 바로 만들고 인쇄합니다. 퇴사 전에 챙길 퇴직금·연차도 함께 확인하세요.", body=r"""
<div class="row2"><div class="field"><label for="nm">이름</label><input id="nm" value="홍길동"></div>
<div class="field"><label for="co">회사 이름</label><input id="co" value="(주)바로상사"></div></div>
<div class="row2"><div class="field"><label for="dp">소속 부서</label><input id="dp" value="영업팀"></div>
<div class="field"><label for="ps">직위</label><input id="ps" value="대리"></div></div>
<div class="row2"><div class="field"><label for="st">입사일</label><input type="date" id="st"></div>
<div class="field"><label for="ed">퇴사 희망일</label><input type="date" id="ed"></div></div>
<div class="field"><label>퇴사 사유</label><div class="chips" id="rs"></div></div>
<div class="result" id="out" aria-live="polite"></div>
<div class="tools-row"><button type="button" class="btn ghost" id="prt">사직서 인쇄</button></div>""", js=r"""
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function ko(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);return m?m[1]+'년 '+(+m[2])+'월 '+(+m[3])+'일':'____년 __월 __일'}
var t=new Date();t.setHours(12,0,0,0);var e=new Date(t);e.setDate(e.getDate()+30);var s=new Date(t);s.setFullYear(s.getFullYear()-3);$('st').value=iso(s);$('ed').value=iso(e);
var RS=['일신상의 사유','이직','학업','건강 회복','가족 돌봄','창업'],R=RS[0];$('rs').innerHTML=RS.map(function(x){return '<button type="button" class="chip" aria-pressed="'+(x===R)+'">'+x+'</button>'}).join('');
$('rs').onclick=function(ev){var b=ev.target.closest('button');if(!b)return;R=b.textContent;[].forEach.call($('rs').children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
var TX='';function calc(){var v=function(i){return $(i).value.trim()},o=$('out'),today=ko(iso(new Date()));
var days=Math.round((Date.parse(v('ed'))-Date.parse(iso(new Date())))/864e5);
TX='사 직 서\n\n소속: '+v('dp')+'\n직위: '+v('ps')+'\n성명: '+v('nm')+'\n입사일: '+ko(v('st'))+'\n퇴사 희망일: '+ko(v('ed'))+'\n\n본인은 '+R+'(으)로 인하여 '+ko(v('ed'))+'부로 퇴사하고자 하오니 허락하여 주시기 바랍니다.\n그동안 베풀어 주신 배려와 가르침에 깊이 감사드리며, 남은 기간 동안 업무 인수인계를 성실히 마치겠습니다.\n\n'+today+'\n\n위 본인 '+v('nm')+' (서명 또는 인)\n\n'+v('co')+' 대표이사 귀하';
o.innerHTML='<div>사직서 미리보기</div><pre id="doc" style="white-space:pre-wrap;word-break:keep-all;background:#fff;border-radius:12px;padding:16px;font-family:inherit;line-height:1.7">'+BARO.esc(TX)+'</pre>'+
(isFinite(days)?'<div>퇴사 희망일까지 '+(days>=0?days+'일 남았어요':'날짜가 지났어요')+(days>=0&&days<30?' — 회사 규정상 보통 30일 전에 알리는 경우가 많아요':'')+'</div>':'')+
'<p>퇴사 전 체크: <a href="/apps/severance/">퇴직금 계산기</a> · <a href="/apps/annualleave/">연차 계산기</a> · 인수인계 메일은 <a href="/apps/bizmail/">업무 메일 만들기</a></p>';
window._r=v('nm')+' 사직서 완성 — '+ko(v('ed'))+' 퇴사, 사유: '+R+'\n\n'+TX.replace(/\n\n/g,'\n');}
['nm','co','dp','ps','st','ed'].forEach(function(x){$(x).addEventListener('input',calc)});calc();
$('prt').onclick=function(){var w=window.open('','_blank');if(!w){BARO.toast&&BARO.toast('팝업을 허용해 주세요');return;}w.document.write('<!DOCTYPE html><meta charset="utf-8"><title>사직서</title><body style="font-family:serif;max-width:640px;margin:60px auto;font-size:17px;line-height:1.9;white-space:pre-wrap">'+BARO.esc(TX).replace(/^사 직 서/,'<h1 style="text-align:center;letter-spacing:12px">사 직 서</h1>')+'</body>');w.document.close();w.focus();w.print();};""", note="일반적인 사직서 양식 예시입니다. 회사에 정해진 양식이 있으면 그 양식을 쓰고, 퇴사 통보 시기·퇴직금·실업급여 등은 근로계약서·취업규칙과 고용노동부 등 공식 기관 안내로 확인하세요.")

APPS["cardnews"] = dict(title="카드뉴스 문구 나누기", desc="긴 글을 붙여 넣고 장 수와 한 장 글자 수를 고르면 표지-본문-마무리 순서의 카드뉴스 문구로 자동으로 나눠 줍니다. 인스타 캐러셀·블로그 카드 만들 때 문구부터 정리하세요.", body=r"""
<div class="field"><label for="tt">표지 제목</label><input id="tt" value="월급날 돈이 사라지는 3가지 이유"></div>
<div class="field"><label for="tx">본문 글</label><textarea id="tx" style="min-height:160px">월급이 들어오면 며칠 안에 반이 사라진다는 사람이 많다. 첫째 이유는 자동이체다. 구독료와 보험료가 월급날 한꺼번에 빠져나간다. 둘째 이유는 기준 없는 소비다. 쓸 돈을 정하지 않으면 남는 돈이 저축이 된다. 셋째 이유는 비상금이 없어서다. 갑자기 돈 쓸 일이 생기면 카드 할부로 막게 된다. 해결법은 간단하다. 월급날 저축부터 먼저 빼고, 생활비 통장을 따로 두고, 석 달치 비상금을 모은다.</textarea></div>
<div class="row2"><div class="field"><label for="cnt">본문 장 수(최대)</label><input id="cnt" inputmode="numeric" value="5"></div>
<div class="field"><label for="mx">한 장 최대 글자 수</label><input id="mx" inputmode="numeric" value="60"></div></div>
<div class="field"><label for="cta">마지막 장 문구</label><input id="cta" value="저장해 두고 다음 월급날 꼭 해 보세요!"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var T=$('tt').value.trim(),X=$('tx').value.replace(/\s+/g,' ').trim(),C=Math.min(15,Math.max(1,Math.round(BARO.num($('cnt').value)))),MX=Math.max(20,Math.round(BARO.num($('mx').value))),o=$('out');
if(!X){o.innerHTML='본문 글을 붙여 넣어 주세요.';window._r='';return;}
var ss=X.match(/[^.!?。]+[.!?。]?/g).map(function(s){return s.trim()}).filter(Boolean),cards=[],cur='';
ss.forEach(function(s){if(cur&&(cur+' '+s).length>MX){cards.push(cur);cur=s;}else cur=cur?cur+' '+s:s;});if(cur)cards.push(cur);
var over=cards.length>C;if(over){var per=Math.ceil(ss.length/C);cards=[];for(var i=0;i<ss.length;i+=per)cards.push(ss.slice(i,i+per).join(' '));}
var all=[T||'제목'].concat(cards,[$('cta').value.trim()||'저장·공유해 주세요']),n=all.length;
var box=function(i,s){var cov=i===0,end=i===n-1;return '<div style="background:'+(cov?'#0F2347':'#fff')+';color:'+(cov?'#fff':'#0F2347')+';border-radius:12px;padding:14px 16px;margin:8px 0;border:1.5px solid #cfd6e4"><small style="opacity:.7">'+(i+1)+'/'+n+(cov?' · 표지':end?' · 마무리':'')+' · '+s.length+'자</small><div style="font-size:'+(cov?'20':'16')+'px;font-weight:'+(cov?'800':'500')+';line-height:1.55;word-break:keep-all">'+BARO.esc(s)+'</div></div>'};
var longest=Math.max.apply(null,cards.map(function(c){return c.length}));
o.innerHTML='<div>총 '+n+'장 카드뉴스</div><div class="big">표지 1 + 본문 '+cards.length+' + 마무리 1</div>'+(longest>MX?'<div>⚠️ 한 장이 '+longest+'자예요. 장 수를 늘리거나 문장을 줄여 보세요.</div>':'')+all.map(function(s,i){return box(i,s)}).join('')+
'<p>표지 문구는 <a href="/apps/headline/">보도자료 제목 점검기</a>, 해시태그는 <a href="/apps/hashtag/">해시태그 만들기</a>, 줄바꿈은 <a href="/apps/linebreak/">인스타 줄바꿈 정리기</a>로 마무리하세요.</p>';
window._r='카드뉴스 '+n+'장 문구 완성: '+(T||'제목')+'\n'+all.map(function(s,i){return (i+1)+'/'+n+' '+s}).join('\n');}
['tt','tx','cnt','mx','cta'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="문장 부호(. ! ?)를 기준으로 문장을 나눈 뒤 한 장 글자 수에 맞게 묶습니다. 한 문장이 너무 길면 그대로 한 장에 들어가니 직접 다듬어 주세요.")

APPS["srtshift"] = dict(title="자막 싱크 맞추기(SRT 시간 밀기)", desc="자막이 영상보다 빠르거나 느릴 때 SRT 내용을 붙여 넣고 초만 입력하면 모든 자막 시간을 한 번에 앞뒤로 옮겨 줍니다. 번호 다시 매기기와 .srt 파일 내려받기까지 됩니다.", body=r"""
<div class="field"><label for="src">SRT 자막 붙여 넣기</label><textarea id="src" style="min-height:170px;font-family:monospace;font-size:14px">1
00:00:01,000 --> 00:00:03,200
안녕하세요, 바로앱입니다.

2
00:00:03,500 --> 00:00:06,000
오늘은 자막 싱크 맞추는 법을 알려 드릴게요.</textarea></div>
<div class="row2"><div class="field"><label for="sh">옮길 시간(초)</label><input id="sh" inputmode="decimal" value="1.5"><small>늦추려면 +, 당기려면 − (예: -0.8)</small></div>
<div class="field"><label for="from">몇 번 자막부터</label><input id="from" inputmode="numeric" value="1"></div></div>
<div class="result" id="out" aria-live="polite"></div>
<div class="tools-row"><button type="button" class="btn ghost" id="dl">.srt 내려받기</button></div>""", js=r"""
function p2(n,w){n=String(n);while(n.length<w)n='0'+n;return n}
function fmt(ms){ms=Math.max(0,Math.round(ms));var h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);return p2(h,2)+':'+p2(m,2)+':'+p2(s,2)+','+p2(ms%1e3,3)}
function prs(t){var m=/(\d+):(\d+):(\d+)[,.](\d+)/.exec(t);return m?((+m[1])*3600+(+m[2])*60+(+m[3]))*1e3+(+(m[4]+'00').slice(0,3)):NaN}
var OUT='';function calc(){var S=$('src').value.replace(/\r/g,'').trim(),D=BARO.num($('sh').value)*1000,F=Math.max(1,Math.round(BARO.num($('from').value))),o=$('out');
if(!S){o.innerHTML='SRT 자막을 붙여 넣어 주세요.';window._r='';OUT='';return;}
var blocks=S.split(/\n\s*\n/),cnt=0,clip=0,res=[],first='';
blocks.forEach(function(b,i){var L=b.split('\n'),ti=L.findIndex(function(x){return x.indexOf('-->')>=0});if(ti<0)return;var pr=L[ti].split('-->'),a=prs(pr[0]),z=prs(pr[1]);if(isNaN(a)||isNaN(z))return;
var no=res.length+1;if(no>=F){a+=D;z+=D;cnt++;if(a<0)clip++;}var line=fmt(a)+' --> '+fmt(z);if(!first&&no>=F)first=line;res.push(no+'\n'+line+'\n'+L.slice(ti+1).join('\n'));});
if(!res.length){o.innerHTML='시간 줄(00:00:01,000 --> 00:00:03,000)을 찾지 못했어요. SRT 형식인지 확인해 주세요.';window._r='';OUT='';return;}
OUT=res.join('\n\n')+'\n';
o.innerHTML='<div>자막 '+res.length+'개 중 '+cnt+'개를 '+(D>=0?'+':'')+(D/1000)+'초 옮겼어요</div><div class="big">'+BARO.esc(first||'-')+'</div>'+(clip?'<div>⚠️ '+clip+'개는 0초보다 앞이 되어 0초로 맞췄어요.</div>':'')+
'<textarea readonly style="min-height:160px;font-family:monospace;font-size:14px;width:100%;margin-top:10px">'+BARO.esc(OUT)+'</textarea>'+
'<p>대본으로 새 자막을 만들려면 <a href="/apps/srt/">자막 SRT 만들기</a>, 영상 용량은 <a href="/apps/videosize/">영상 파일 크기 계산기</a>로 확인하세요.</p>';
window._r='자막 '+cnt+'개 싱크를 '+(D>=0?'+':'')+(D/1000)+'초 맞췄어요 — 첫 줄 '+first;}
['src','sh','from'].forEach(function(x){$(x).addEventListener('input',calc)});calc();
$('dl').onclick=function(){if(!OUT)return;var b=new Blob([OUT],{type:'text/plain;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='subtitle_shifted.srt';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);};""", note="SRT 형식(번호, 시작 --> 끝 시간, 대사)만 처리하며 자막 번호는 1번부터 다시 매깁니다. 프레임 단위로 어긋나는 경우(프레임 속도 차이)는 시간 밀기로 맞지 않을 수 있습니다.")

APPS["noticepay"] = dict(title="해고예고수당 계산기", desc="월급과 입사일·해고 통보일·해고일을 넣으면 30일 전에 알렸는지 확인하고, 아니라면 받을(줄) 해고예고수당 30일분을 계산합니다. 사장님과 직원 모두 기준을 확인하세요.", body=r"""
<div class="row2"><div class="field"><label for="pay">월 통상임금(원)</label><input id="pay" inputmode="numeric" value="2,500,000"><small>기본급+고정 수당(매달 똑같이 받는 돈)</small></div>
<div class="field"><label for="mh">월 소정근로시간</label><input id="mh" inputmode="numeric" value="209"><small>주 40시간이면 209</small></div></div>
<div class="field"><label for="st">입사일</label><input type="date" id="st"></div>
<div class="row2"><div class="field"><label for="nt">해고를 알린 날</label><input type="date" id="nt"></div>
<div class="field"><label for="ed">해고일(마지막 근무 다음 날)</label><input type="date" id="ed"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function pd(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);return m?Date.UTC(+m[1],+m[2]-1,+m[3]):NaN}
var t=new Date();t.setHours(12,0,0,0);var a=new Date(t);a.setFullYear(a.getFullYear()-1);var b=new Date(t);b.setDate(b.getDate()+10);$('st').value=iso(a);$('nt').value=iso(t);$('ed').value=iso(b);
function calc(){var P=BARO.num($('pay').value),MH=Math.max(1,BARO.num($('mh').value)),s=pd($('st').value),n=pd($('nt').value),e=pd($('ed').value),o=$('out');
if(P<=0||isNaN(s)||isNaN(n)||isNaN(e)){o.innerHTML='통상임금과 세 날짜를 넣어 주세요.';window._r='';return;}
var notice=Math.round((e-n)/864e5),ten=Math.round((e-s)/864e5),hr=P/MH,day=hr*8,fee=Math.floor(day*30),sd=new Date(s);sd.setUTCMonth(sd.getUTCMonth()+3);var short=e<sd.getTime();
var head,big,r;
if(notice>=30){head='해고 '+notice+'일 전에 알렸어요';big='해고예고수당 없음';r='30일 전 예고 — 해고예고수당 대상 아님';}
else if(short){head='계속 근로 3개월 미만';big='예외일 수 있어요';r='근속 3개월 미만 — 해고예고 예외 가능(공식 확인)';}
else{head='예고 기간 '+Math.max(0,notice)+'일 (30일 미만)';big=BARO.won(fee);r='30일 전에 알리지 않은 해고 → 해고예고수당 약 '+BARO.won(fee);}
o.innerHTML='<div>'+head+'</div><div class="big">'+big+'</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>근속 기간</td><td>'+ten+'일</td></tr><tr><td>통상시급 (월급÷'+MH+')</td><td>'+BARO.won(hr)+'</td></tr><tr><td>1일 통상임금 (8시간)</td><td>'+BARO.won(day)+'</td></tr><tr><td>30일분</td><td>'+BARO.won(fee)+'</td></tr></table>'+
'<p>해고예고수당은 퇴직금과 별개예요. <a href="/apps/severance/">퇴직금 계산기</a>와 <a href="/apps/annualleave/">연차 계산기</a>(남은 연차 수당)도 함께 확인하세요.</p>';
window._r=r;}
['pay','mh','st','nt','ed'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="근로기준법의 '30일 전 예고 또는 30일분 이상 통상임금' 원칙을 1일 8시간 기준으로 계산한 예시입니다. 근속 3개월 미만 등 예외, 해고 자체의 정당성, 5인 미만 사업장 적용 여부 등은 고용노동부(국번 없이 1350) 등 공식 기관에서 확인하세요. 법률 자문이 아닙니다.")

APPS["prorate"] = dict(title="월급 일할 계산기", desc="월 중간에 입사하거나 퇴사한 달의 월급을 근무한 날만큼 나눠 계산합니다. 달력 일수 기준과 30일 기준을 나란히 보여 줘서 회사 규정에 맞는 금액을 바로 고를 수 있습니다.", body=r"""
<div class="field"><label for="pay">월급(원)</label><input id="pay" inputmode="numeric" value="3,000,000"></div>
<div class="row2"><div class="field"><label for="a">근무 시작일(그 달)</label><input type="date" id="a"></div>
<div class="field"><label for="b">근무 마지막 날(그 달)</label><input type="date" id="b"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function pd(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);return m?{y:+m[1],m:+m[2],d:+m[3],t:Date.UTC(+m[1],+m[2]-1,+m[3])}:null}
var t=new Date();t.setHours(12,0,0,0);var s=new Date(t.getFullYear(),t.getMonth(),10,12),e=new Date(t.getFullYear(),t.getMonth()+1,0,12);$('a').value=iso(s);$('b').value=iso(e);
function calc(){var P=BARO.num($('pay').value),A=pd($('a').value),B=pd($('b').value),o=$('out');
if(P<=0||!A||!B){o.innerHTML='월급과 두 날짜를 넣어 주세요.';window._r='';return;}
if(A.y!==B.y||A.m!==B.m||B.t<A.t){o.innerHTML='같은 달 안의 시작일과 마지막 날을 넣어 주세요(마지막 날이 시작일보다 같거나 뒤).';window._r='';return;}
var dim=new Date(Date.UTC(A.y,A.m,0)).getUTCDate(),w=Math.round((B.t-A.t)/864e5)+1,cal=Math.floor(P*w/dim),th=Math.floor(P/30*Math.min(w,30)),wd=0;
for(var x=A.t;x<=B.t;x+=864e5){var g=new Date(x).getUTCDay();if(g>0&&g<6)wd++;}
o.innerHTML='<div>'+A.m+'월에 '+w+'일 근무 (그 달 '+dim+'일)</div><div class="big">'+BARO.won(cal)+'</div><div>달력 일수 기준 · 하루 '+BARO.won(P/dim)+'</div>'+
'<table><tr><th>계산 방식</th><th>금액</th></tr><tr><td>달력 일수 기준 (월급×'+w+'÷'+dim+')</td><td>'+BARO.won(cal)+'</td></tr><tr><td>30일 기준 (월급÷30×'+Math.min(w,30)+')</td><td>'+BARO.won(th)+'</td></tr><tr><td>참고: 이 기간 평일 수</td><td>'+wd+'일</td></tr></table>'+
'<p>어느 방식을 쓰는지는 취업규칙·근로계약서를 확인하세요. 세금 뗀 금액은 <a href="/apps/netpay/">연봉 실수령액 계산기</a>, 명세서는 <a href="/apps/payslip/">급여명세서 만들기</a>로 이어서 만드세요.</p>';
window._r='월급 '+BARO.won(P)+', '+A.m+'월 '+w+'일 근무 → 일할 월급 '+BARO.won(cal);}
['pay','a','b'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="세전 월급을 근무한 날(시작일·마지막 날 포함)만큼 나눈 예시이며 원 단위 미만은 버렸습니다. 주휴·수당·4대보험·세금은 반영하지 않았습니다. 일할 계산 방식은 회사 규정마다 다르니 취업규칙과 고용노동부 안내로 확인하세요.")

APPS["tablerev"] = dict(title="매장 테이블 회전율·매출 계산기", desc="좌석 수·하루 회전율·좌석 채움률·객단가·영업일을 넣으면 하루 손님 수와 월 예상 매출을 계산하고, 목표 매출을 내려면 회전율이나 객단가를 얼마로 올려야 하는지 거꾸로 알려 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="seat">좌석 수</label><input id="seat" inputmode="numeric" value="30"></div>
<div class="field"><label for="turn">하루 회전율(회)</label><input id="turn" inputmode="decimal" value="2.5"><small>좌석 하나에 하루 몇 팀이 앉나</small></div></div>
<div class="row2"><div class="field"><label for="fill">좌석 채움률(%)</label><input id="fill" inputmode="decimal" value="70"><small>4인석에 2명이면 50%</small></div>
<div class="field"><label for="ppl">객단가(1인 평균 결제, 원)</label><input id="ppl" inputmode="numeric" value="12,000"></div></div>
<div class="row2"><div class="field"><label for="days">월 영업일</label><input id="days" inputmode="numeric" value="26"></div>
<div class="field"><label for="goal">목표 월매출(원)</label><input id="goal" inputmode="numeric" value="20,000,000"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var g=function(i){return BARO.num($(i).value)},S=g('seat'),T=g('turn'),F=g('fill')/100,C=g('ppl'),D=g('days'),G=g('goal'),o=$('out');
if(S<=0||T<=0||F<=0||C<=0||D<=0){o.innerHTML='좌석 수·회전율·채움률·객단가·영업일을 넣어 주세요.';window._r='';return;}
var guest=S*T*F,daily=guest*C,mon=daily*D,needT=G>0?G/(D*C*S*F):0,needC=G>0?G/(D*guest):0,gap=G-mon;
o.innerHTML='<div>월 예상 매출</div><div class="big">'+BARO.won(mon)+'</div><div>하루 손님 약 '+guest.toFixed(1)+'명 · 하루 매출 '+BARO.won(daily)+'</div>'+
(G>0?'<table><tr><th>목표 '+BARO.won(G)+'까지</th><th>값</th></tr><tr><td>모자라는(넘는) 매출</td><td>'+(gap>0?BARO.won(gap)+' 부족':BARO.won(-gap)+' 초과 ✅')+'</td></tr><tr><td>필요한 하루 회전율 (객단가 그대로)</td><td>'+needT.toFixed(2)+'회</td></tr><tr><td>필요한 객단가 (회전율 그대로)</td><td>'+BARO.won(needC)+'</td></tr><tr><td>필요한 하루 손님</td><td>'+(G/D/C).toFixed(1)+'명</td></tr></table>':'')+
'<p>남는 돈까지 보려면 <a href="/apps/menucost/">메뉴 원가율 계산기</a>와 <a href="/apps/bep/">손익분기점 계산기</a>로 이어서 확인하세요.</p>';
window._r='좌석 '+S+'석·회전율 '+T+'회면 월 매출 약 '+BARO.won(mon)+(G>0?' — 목표까지 회전율 '+needT.toFixed(2)+'회 필요':'');}
['seat','turn','fill','ppl','days','goal'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="하루 손님 = 좌석 수 × 회전율 × 좌석 채움률, 월 매출 = 손님 × 객단가 × 영업일로 단순하게 계산한 예시입니다. 포장·배달 매출, 요일·계절 차이, 부가세는 반영하지 않았습니다.")

APPS["networth"] = dict(title="순자산 계산기", desc="예금·투자·집·차 같은 자산과 주택담보대출·신용대출·카드값 같은 빚을 넣으면 내 순자산과 부채 비율, 바로 꺼내 쓸 수 있는 돈의 비중을 한눈에 정리합니다. 1년에 한 번 재산 점검표로 써 보세요.", body=r"""
<div class="field"><label>자산(가진 것)</label></div>
<div class="row2"><div class="field"><label for="a1">현금·예금·적금(원)</label><input id="a1" inputmode="numeric" value="15,000,000"></div>
<div class="field"><label for="a2">주식·펀드·연금 등 투자(원)</label><input id="a2" inputmode="numeric" value="20,000,000"></div></div>
<div class="row2"><div class="field"><label for="a3">집·부동산(시세 또는 보증금, 원)</label><input id="a3" inputmode="numeric" value="300,000,000"></div>
<div class="field"><label for="a4">자동차·기타 자산(원)</label><input id="a4" inputmode="numeric" value="15,000,000"></div></div>
<div class="field"><label>부채(갚을 것)</label></div>
<div class="row2"><div class="field"><label for="d1">주택담보·전세 대출(원)</label><input id="d1" inputmode="numeric" value="150,000,000"></div>
<div class="field"><label for="d2">신용대출·마이너스통장(원)</label><input id="d2" inputmode="numeric" value="10,000,000"></div></div>
<div class="row2"><div class="field"><label for="d3">카드값·할부 잔액(원)</label><input id="d3" inputmode="numeric" value="2,000,000"></div>
<div class="field"><label for="d4">기타 빚(원)</label><input id="d4" inputmode="numeric" value="0"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function n(i){return Math.max(0,BARO.num($(i).value))}
function eok(v){var s=v<0?'−':'';v=Math.abs(v);var e=Math.floor(v/1e8),m=Math.round(v%1e8/1e4);if(m===10000){e++;m=0;}return s+(e?e+'억 ':'')+(m||!e?m.toLocaleString('ko-KR')+'만 ':'')+'원';}
function calc(){var A=[n('a1'),n('a2'),n('a3'),n('a4')],D=[n('d1'),n('d2'),n('d3'),n('d4')],TA=A[0]+A[1]+A[2]+A[3],TD=D[0]+D[1]+D[2]+D[3],NW=TA-TD,o=$('out');
if(TA<=0&&TD<=0){o.innerHTML='자산이나 부채 금액을 넣어 주세요.';window._r='';return;}
var dr=TA>0?TD/TA*100:0,liq=TA>0?(A[0]+A[1])/TA*100:0,hi=D[1]+D[2]+D[3],t,c;
if(NW<0){t='🧗 재정비형';c='빚이 자산보다 많아요. 이자가 높은 빚부터 순서를 정해 보세요.';}
else if(dr>=60){t='🏗️ 레버리지형';c='빚 비중이 높아요. 금리가 오르면 부담이 커질 수 있어요.';}
else if(liq<10){t='🏠 부동산 쏠림형';c='바로 꺼내 쓸 돈이 적어요. 비상금부터 챙겨 보세요.';}
else if(dr<30){t='🛡️ 탄탄형';c='빚 비중이 낮고 균형이 좋아요.';}
else{t='⚖️ 균형형';c='무난한 구조예요. 고금리 빚이 있다면 먼저 줄여 보세요.';}
var bar=function(l,v,col){var p=TA>0?Math.min(100,v/TA*100):0;return '<div style="display:flex;gap:8px;align-items:center;margin:4px 0"><span style="min-width:84px">'+l+'</span><div style="flex:1;background:#fff;border-radius:999px;height:12px;overflow:hidden"><div style="height:100%;width:'+p.toFixed(1)+'%;background:'+col+'"></div></div><span style="min-width:44px;text-align:right">'+p.toFixed(0)+'%</span></div>'};
o.innerHTML='<div>내 순자산 (자산 − 부채)</div><div class="big">'+eok(NW)+'</div><div>'+t+' — '+c+'</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>자산 합계</td><td>'+BARO.won(TA)+'</td></tr><tr><td>부채 합계</td><td>'+BARO.won(TD)+'</td></tr><tr><td>순자산</td><td>'+BARO.won(NW)+'</td></tr><tr><td>부채 비율 (부채÷자산)</td><td>'+dr.toFixed(1)+'%</td></tr><tr><td>바로 쓸 수 있는 돈 비중 (예금+투자)</td><td>'+liq.toFixed(1)+'%</td></tr><tr><td>주택 외 빚 (신용·카드·기타)</td><td>'+BARO.won(hi)+'</td></tr></table>'+
'<div style="margin-top:10px">'+bar('예금',A[0],'#2E7D5B')+bar('투자',A[1],'#E5B324')+bar('부동산',A[2],'#0F2347')+bar('차·기타',A[3],'#8A94A6')+'</div>'+
'<p>빚이 여러 개라면 <a href="/apps/debtplan/">빚 갚기 순서 계산기</a>, 비상금은 <a href="/apps/emergency/">비상금 목표 계산기</a>로 이어서 확인하세요.</p>';
window._r='내 순자산 '+eok(NW)+' · 부채 비율 '+dr.toFixed(1)+'% ('+t+')';}
['a1','a2','a3','a4','d1','d2','d3','d4'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="입력한 금액을 더하고 빼서 정리한 교육·정보 제공용 점검표이며 투자 권유가 아닙니다. 유형 이름은 이해를 돕기 위한 단순 구분입니다. 자산 시세와 세금은 반영하지 않았습니다.")

APPS["jeonsevs"] = dict(title="전세 vs 월세 비용 비교 계산기", desc="전세 보증금·전세대출과 금리, 월세 보증금·월세, 내 돈을 예금에 넣었을 때 금리를 넣으면 계약 기간 동안 어느 쪽이 실제로 돈이 덜 드는지 비교하고, 월세가 얼마 이하여야 월세가 유리한지 알려 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="jd">전세 보증금(원)</label><input id="jd" inputmode="numeric" value="300,000,000"></div>
<div class="field"><label for="jl">그중 전세대출(원)</label><input id="jl" inputmode="numeric" value="200,000,000"></div></div>
<div class="row2"><div class="field"><label for="jr">전세대출 연 금리(%)</label><input id="jr" inputmode="decimal" value="4"></div>
<div class="field"><label for="dr">내 돈 예금 금리(%)</label><input id="dr" inputmode="decimal" value="3"><small>보증금으로 묶인 내 돈이 못 버는 이자</small></div></div>
<div class="row2"><div class="field"><label for="wd">월세 보증금(원)</label><input id="wd" inputmode="numeric" value="50,000,000"></div>
<div class="field"><label for="wm">월세(원)</label><input id="wm" inputmode="numeric" value="1,000,000"></div></div>
<div class="field"><label for="yr">계약 기간(년)</label><input id="yr" inputmode="decimal" value="2"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function n(i){return Math.max(0,BARO.num($(i).value))}
function calc(){var JD=n('jd'),JL=Math.min(n('jl'),JD),JR=n('jr')/100,R=n('dr')/100,WD=n('wd'),WM=n('wm'),Y=n('yr'),o=$('out');
if(JD<=0||Y<=0){o.innerHTML='전세 보증금과 계약 기간을 넣어 주세요.';window._r='';return;}
var jInt=JL*JR,jOpp=(JD-JL)*R,jY=jInt+jOpp,wRent=WM*12,wOpp=WD*R,wY=wRent+wOpp,jT=jY*Y,wT=wY*Y,diff=wT-jT,be=Math.max(0,(jY-wOpp)/12),cheap=diff>0?'전세':'월세';
o.innerHTML='<div>'+Y+'년 동안 '+(Math.abs(diff)<1?'두 방식 비용이 같아요':cheap+'가 덜 들어요')+'</div><div class="big">'+(Math.abs(diff)<1?'차이 없음':cheap+' '+BARO.won(Math.abs(diff))+' 이득')+'</div><div>월세가 '+BARO.won(be)+' 이하이면 월세가 유리해요</div>'+
'<table><tr><th>1년 비용</th><th>전세</th><th>월세</th></tr><tr><td>대출 이자 / 월세</td><td>'+BARO.won(jInt)+'</td><td>'+BARO.won(wRent)+'</td></tr><tr><td>보증금에 묶인 내 돈의 이자</td><td>'+BARO.won(jOpp)+'</td><td>'+BARO.won(wOpp)+'</td></tr><tr><td>1년 합계</td><td>'+BARO.won(jY)+'</td><td>'+BARO.won(wY)+'</td></tr><tr><td>'+Y+'년 합계</td><td>'+BARO.won(jT)+'</td><td>'+BARO.won(wT)+'</td></tr></table>'+
'<p>보증금을 월세로 바꾸는 비율은 <a href="/apps/rentconv/">전월세 전환 계산기</a>, 대출 이자는 <a href="/apps/loan/">대출 이자 계산기</a>로 이어서 확인하세요.</p>';
window._r=Y+'년 기준 '+(Math.abs(diff)<1?'전세·월세 비용이 같아요':cheap+'가 '+BARO.won(Math.abs(diff))+' 덜 들어요')+' (월세 '+BARO.won(be)+' 이하면 월세 유리)';}
['jd','jl','jr','dr','wd','wm','yr'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="대출 이자는 원금을 갚지 않는 이자만 기준, 내 돈의 기회비용은 단리 예금 이자(세전)로 단순하게 계산한 교육·정보 제공용 예시이며 투자·계약 권유가 아닙니다. 보증금 반환 위험, 중개보수·이사 비용, 관리비, 세액공제, 전세대출 자격과 금리는 반영하지 않았습니다. 전세 사기 예방·보증보험은 주택도시보증공사(HUG) 등 공식 기관 안내로 확인하세요.")

APPS["lumpdca"] = dict(title="한 번에 vs 나눠서 투자 비교 계산기", desc="같은 돈을 지금 한 번에 넣을 때(거치식)와 매달 나눠 넣을 때(적립식) 기간 뒤 금액이 얼마나 다른지, 연 수익률을 바꿔 가며 비교합니다. 수익률이 마이너스일 때 결과가 어떻게 뒤집히는지도 함께 보여 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="tot">투자할 총금액(원)</label><input id="tot" inputmode="numeric" value="12,000,000"></div>
<div class="field"><label for="yr">기간(년)</label><input id="yr" inputmode="numeric" value="5"><small>적립식은 이 기간 동안 매달 똑같이 나눠 넣음</small></div></div>
<div class="field"><label for="rt">가정한 연 수익률(%)</label><input id="rt" inputmode="decimal" value="5"><small>마이너스도 넣어 보세요 (예: -3)</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function sim(T,Y,r){var n=Math.round(Y*12),i=Math.pow(1+r,1/12)-1,M=T/n,lump=T*Math.pow(1+r,Y),dca=0;for(var k=0;k<n;k++){dca=(dca+M)*(1+i);}return {lump:lump,dca:dca,M:M,n:n};}
function calc(){var T=Math.max(0,BARO.num($('tot').value)),Y=Math.min(40,Math.max(1,Math.round(BARO.num($('yr').value)))),r=BARO.num($('rt').value)/100,o=$('out');
if(T<=0){o.innerHTML='투자할 총금액을 넣어 주세요.';window._r='';return;}if(r<=-1){o.innerHTML='연 수익률은 -100%보다 커야 해요.';window._r='';return;}
var s=sim(T,Y,r),d=s.lump-s.dca,win=Math.abs(d)<1?'같아요':(d>0?'한 번에(거치식)':'나눠서(적립식)'),rows='';
[-0.05,0,0.03,0.05,0.08].forEach(function(x){var q=sim(T,Y,x);rows+='<tr><td>연 '+(x*100).toFixed(0)+'%</td><td>'+BARO.won(q.lump)+'</td><td>'+BARO.won(q.dca)+'</td></tr>';});
o.innerHTML='<div>연 '+(r*100).toFixed(1)+'%가 '+Y+'년 동안 꾸준히 나온다면</div><div class="big">'+(Math.abs(d)<1?'두 방식 결과가 같아요':win+'가 '+BARO.won(Math.abs(d))+' 더 많아요')+'</div>'+
'<table><tr><th>방식</th><th>'+Y+'년 뒤 금액</th></tr><tr><td>한 번에 '+BARO.won(T)+'</td><td>'+BARO.won(s.lump)+'</td></tr><tr><td>매달 '+BARO.won(s.M)+' × '+s.n+'개월</td><td>'+BARO.won(s.dca)+'</td></tr></table>'+
'<table><tr><th>수익률 가정</th><th>한 번에</th><th>나눠서</th></tr>'+rows+'</table>'+
'<div style="margin-top:8px">수익률이 플러스면 일찍 넣은 쪽이, 마이너스면 나눠 넣은 쪽이 유리해져요. 실제 시장은 해마다 오르내리므로 적립식은 \'수익을 키우는 방법\'보다 \'사는 시점을 나누는 방법\'에 가까워요.</div>'+
'<p>매달 모으는 계획은 <a href="/apps/compound/">복리 계산기</a>, 과거 성과는 <a href="/apps/cagr/">연평균 수익률(CAGR) 계산기</a>로 이어서 보세요.</p>';
window._r=BARO.won(T)+'을 '+Y+'년, 연 '+(r*100).toFixed(1)+'% 가정: 한 번에 '+BARO.won(s.lump)+' vs 나눠서 '+BARO.won(s.dca);}
['tot','yr','rt'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="매년 같은 수익률이 나온다고 가정하고(월 복리 환산), 적립식은 매달 초에 같은 금액을 넣는 방식으로 계산한 교육·정보 제공용 예시이며 투자 권유가 아닙니다. 실제 수익률은 매년 다르고 손실이 날 수 있으며, 아직 넣지 않은 돈의 예금 이자·세금·수수료는 반영하지 않았습니다.")

APPS["csvtable"] = dict(title="엑셀 표 → 마크다운·HTML 표 변환기", desc="엑셀이나 구글 시트에서 복사한 표(또는 CSV)를 붙여 넣으면 노션·깃허브·블로그·AI 채팅에 바로 붙일 수 있는 마크다운 표와 HTML 표로 바꿔 줍니다. 구분자는 탭·쉼표·세미콜론을 자동으로 알아봅니다.", body=r"""
<div class="field"><label for="src">표 붙여 넣기 (엑셀 복사 또는 CSV)</label><textarea id="src" style="min-height:150px;font-family:monospace;font-size:14px">품목,수량,단가,비고
A4 용지,10,4500,"사무용, 80g"
볼펜,50,500,검정
토너,2,65000,</textarea></div>
<div class="row2"><div class="field"><label for="fmt">바꿀 형식</label><select id="fmt"><option value="md">마크다운 표</option><option value="html">HTML 표</option><option value="tsv">엑셀에 다시 붙일 탭 구분</option></select></div>
<div class="field"><label for="al">숫자 열 정렬(마크다운)</label><select id="al"><option value="r">오른쪽 정렬</option><option value="n">그대로</option></select></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function parse(t,d){var rows=[],row=[],f='',q=false;for(var i=0;i<t.length;i++){var c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++;}else q=false;}else f+=c;}
else if(c==='"'&&f===''){q=true;}else if(c===d){row.push(f);f='';}else if(c==='\n'){row.push(f);rows.push(row);row=[];f='';}else if(c!=='\r'){f+=c;}}
row.push(f);rows.push(row);return rows.filter(function(r){return r.some(function(x){return x.trim()!==''})});}
function calc(){var t=$('src').value.replace(/\s+$/,''),o=$('out');if(!t.trim()){o.innerHTML='표를 붙여 넣어 주세요.';window._r='';return;}
var first=t.split('\n')[0],d=first.indexOf('\t')>=0?'\t':(first.split(';').length>first.split(',').length?';':','),dn=d==='\t'?'탭':d===','?'쉼표':'세미콜론';
var R=parse(t,d),C=Math.max.apply(null,R.map(function(r){return r.length}));R=R.map(function(r){while(r.length<C)r.push('');return r.map(function(x){return x.trim()})});
var isNum=[];for(var j=0;j<C;j++){var body=R.slice(1).map(function(r){return r[j]}).filter(function(x){return x!==''});isNum[j]=body.length>0&&body.every(function(x){return /^-?[\d,]+(\.\d+)?%?$/.test(x)});}
var F=$('fmt').value,out='';
if(F==='md'){var e=function(x){return x.replace(/\|/g,'\\|')};out='| '+R[0].map(e).join(' | ')+' |\n|'+R[0].map(function(_,j){return $('al').value==='r'&&isNum[j]?' ---: |':' --- |'}).join('')+'\n'+R.slice(1).map(function(r){return '| '+r.map(e).join(' | ')+' |'}).join('\n');}
else if(F==='html'){var h=function(x){return BARO.esc(x)};out='<table>\n  <thead><tr>'+R[0].map(function(x){return '<th>'+h(x)+'</th>'}).join('')+'</tr></thead>\n  <tbody>\n'+R.slice(1).map(function(r){return '    <tr>'+r.map(function(x){return '<td>'+h(x)+'</td>'}).join('')+'</tr>'}).join('\n')+'\n  </tbody>\n</table>';}
else{out=R.map(function(r){return r.join('\t')}).join('\n');}
var prev='<div style="overflow-x:auto"><table><tr>'+R[0].map(function(x){return '<th>'+BARO.esc(x)+'</th>'}).join('')+'</tr>'+R.slice(1,6).map(function(r){return '<tr>'+r.map(function(x){return '<td>'+BARO.esc(x)+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>';
o.innerHTML='<div>'+dn+' 구분 · '+C+'열 × '+(R.length-1)+'행 (+제목 줄)</div><div class="big">'+(F==='md'?'마크다운 표':F==='html'?'HTML 표':'탭 구분 표')+' 완성</div>'+prev+
'<textarea readonly style="min-height:150px;font-family:monospace;font-size:13px;width:100%;margin-top:10px">'+BARO.esc(out)+'</textarea>'+
'<p>겹치는 줄 정리는 <a href="/apps/dedupe/">목록 중복 정리기</a>, 데이터 형식 검사는 <a href="/apps/jsonfmt/">JSON 정리·검사기</a>로 이어서 하세요.</p>';
window._r=out;}
['src','fmt','al'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="첫 줄을 제목 줄로 봅니다. 따옴표로 감싼 칸 안의 쉼표·줄바꿈도 한 칸으로 처리합니다. 병합된 셀과 서식(색·굵게)은 옮겨지지 않습니다.")

APPS["raise"] = dict(title="연봉 인상률·이직 연봉 계산기", desc="지금 연봉과 제안받은 연봉을 넣으면 인상률과 월급(세전) 차이를 바로 계산하고, 원하는 인상률을 넣으면 협상할 목표 연봉을 거꾸로 알려 줍니다. 연봉 협상·이직 제안 비교에 쓰세요.", body=r"""
<div class="row2"><div class="field"><label for="cur">지금 연봉(원)</label><input id="cur" inputmode="numeric" value="40,000,000"></div>
<div class="field"><label for="off">제안받은 연봉(원)</label><input id="off" inputmode="numeric" value="46,000,000"></div></div>
<div class="field"><label for="tg">원하는 인상률(%)</label><input id="tg" inputmode="decimal" value="10"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var C=Math.max(0,BARO.num($('cur').value)),O=Math.max(0,BARO.num($('off').value)),G=BARO.num($('tg').value)/100,o=$('out');
if(C<=0){o.innerHTML='지금 연봉을 넣어 주세요.';window._r='';return;}
var r=O>0?(O/C-1)*100:0,dm=(O-C)/12,tgt=C*(1+G),gap=tgt-O,rows='';
[3,5,10,15,20,30].forEach(function(p){var v=C*(1+p/100);rows+='<tr><td>'+p+'%</td><td>'+BARO.won(v)+'</td><td>'+BARO.won(v/12)+'</td></tr>';});
o.innerHTML=(O>0?'<div>제안 연봉 '+BARO.won(O)+'은 지금보다</div><div class="big">'+(r>=0?'+':'')+r.toFixed(1)+'% '+(r>=0?'인상':'감소')+'</div><div>월급(세전) '+(dm>=0?'+':'−')+BARO.won(Math.abs(dm))+' · 1년 '+(O>=C?'+':'−')+BARO.won(Math.abs(O-C))+'</div>':'<div>제안 연봉을 넣으면 인상률을 계산해요.</div>')+
'<table><tr><th>목표 인상률 '+(G*100).toFixed(1)+'%</th><th>값</th></tr><tr><td>목표 연봉</td><td>'+BARO.won(tgt)+'</td></tr><tr><td>목표 월급(세전, ÷12)</td><td>'+BARO.won(tgt/12)+'</td></tr>'+(O>0?'<tr><td>제안과의 차이</td><td>'+(gap>0?BARO.won(gap)+' 더 필요':BARO.won(-gap)+' 이미 넘음 ✅')+'</td></tr>':'')+'</table>'+
'<table><tr><th>인상률</th><th>연봉</th><th>월(세전)</th></tr>'+rows+'</table>'+
'<p>세금 뗀 월 실수령 차이는 <a href="/apps/netpay/">연봉 실수령액 계산기</a>, 시급 환산은 <a href="/apps/wageconv/">시급·월급·연봉 변환기</a>로 확인하세요.</p>';
window._r=O>0?'연봉 '+BARO.won(C)+' → '+BARO.won(O)+' = '+(r>=0?'+':'')+r.toFixed(1)+'% (월 세전 '+(dm>=0?'+':'−')+BARO.won(Math.abs(dm))+')':'목표 '+(G*100).toFixed(1)+'% 인상 연봉 '+BARO.won(tgt);}
['cur','off','tg'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="세전 연봉을 12로 나눈 단순 계산입니다. 퇴직금 포함 여부, 상여·성과급, 복지, 4대보험·소득세는 반영하지 않았으니 제안서의 연봉 구성을 꼭 확인하세요.")

APPS["isbn"] = dict(title="ISBN 검사·변환기", desc="책 ISBN을 넣으면 마지막 체크 숫자가 맞는지 검사하고, ISBN-10과 ISBN-13을 서로 바꿔 줍니다. 앞 12자리만 넣으면 체크 숫자를 계산해 완성된 13자리를 만들어 줍니다. 1인 출판·전자책 준비 중 오타를 잡으세요.", body=r"""
<div class="field"><label for="ib">ISBN (하이픈·띄어쓰기 있어도 됨)</label><input id="ib" value="978-89-6077-123"><small>12자리면 체크 숫자 계산, 13자리·10자리면 검사·변환</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function c13(d){var s=0;for(var i=0;i<12;i++)s+=(+d[i])*(i%2?3:1);return String((10-s%10)%10);}
function c10(d){var s=0;for(var i=0;i<9;i++)s+=(+d[i])*(10-i);var c=(11-s%11)%11;return c===10?'X':String(c);}
function calc(){var raw=$('ib').value.toUpperCase().replace(/[^0-9X]/g,''),o=$('out'),h='',r='';
if(!raw){o.innerHTML='ISBN을 넣어 주세요.';window._r='';return;}
if(/^\d{12}$/.test(raw)){var f=raw+c13(raw);h='<div>앞 12자리의 체크 숫자는</div><div class="big">'+c13(raw)+' → '+f+'</div>';r='ISBN 체크 숫자 계산: '+f;
if(raw.slice(0,3)==='978')h+='<div>ISBN-10으로는 '+raw.slice(3,12)+c10(raw.slice(3,12))+'</div>';}
else if(/^\d{13}$/.test(raw)){var ok=c13(raw)===raw[12];h='<div>ISBN-13 '+raw+'</div><div class="big">'+(ok?'✅ 올바른 번호':'❌ 체크 숫자 틀림')+'</div>'+(ok?'':'<div>마지막 숫자는 '+c13(raw)+'이어야 해요 → '+raw.slice(0,12)+c13(raw)+'</div>');
if(raw.slice(0,3)==='978'&&ok)h+='<div>ISBN-10으로는 '+raw.slice(3,12)+c10(raw.slice(3,12))+'</div>';else if(raw.slice(0,3)==='979')h+='<div>979로 시작하는 번호는 ISBN-10이 없어요.</div>';r='ISBN '+raw+(ok?' 올바른 번호':' 체크 숫자 오류');}
else if(/^\d{9}[\dX]$/.test(raw)){var ok=c10(raw)===raw[9],t='978'+raw.slice(0,9);t+=c13(t);h='<div>ISBN-10 '+raw+'</div><div class="big">'+(ok?'✅ 올바른 번호':'❌ 체크 숫자 틀림')+'</div>'+(ok?'':'<div>마지막은 '+c10(raw)+'이어야 해요</div>')+'<div>ISBN-13으로는 '+t+'</div>';r='ISBN-10 '+raw+(ok?' 올바름 → 13자리 '+t:' 체크 숫자 오류');}
else{h='<div>숫자 '+raw.length+'자리예요</div><div class="big">10·12·13자리로 넣어 주세요</div>';r='';}
o.innerHTML=h+'<p>체크 숫자 계산은 번호 오타를 잡는 용도예요. 책 제작비는 <a href="/apps/bookpl/">책 제작 손익 계산기</a>, 책등 두께는 <a href="/apps/bookpages/">책 쪽수·책등 두께 계산기</a>로 이어서 보세요.</p>';window._r=r;}
$('ib').addEventListener('input',calc);calc();""", note="국제 표준 체크 숫자 계산법으로 번호 형식만 검사합니다. 실제로 발급·등록된 번호인지는 알 수 없습니다. ISBN 발급 신청과 등록 확인은 국립중앙도서관 ISBN·ISSN 서지정보 시스템 등 공식 기관에서 하세요.")

APPS["manuscript"] = dict(title="원고지 매수·원고료 계산기", desc="글을 붙여 넣으면 200자 원고지로 몇 매인지(문단 첫 칸 들여쓰기·줄바꿈 반영)와 글자 수만 나눈 단순 매수를 함께 계산하고, 매당 원고료를 넣으면 받을 원고료까지 알려 줍니다. 공모전·기고·과제 분량 맞출 때 쓰세요.", body=r"""
<div class="field"><label for="tx">원고 붙여 넣기</label><textarea id="tx" style="min-height:180px">겨울 아침의 공기는 차갑지만 맑다. 창문을 열면 밤새 내려앉은 서리가 햇빛에 반짝이고, 멀리서 첫 버스가 지나가는 소리가 들린다.
나는 그 소리를 들으며 하루를 시작한다. 따뜻한 차 한 잔을 들고 책상에 앉으면, 어제 쓰다 만 문장이 나를 기다리고 있다.
글을 쓴다는 것은 결국 매일 같은 자리로 돌아오는 일이다. 대단한 영감보다 꾸준한 습관이 더 많은 문장을 만든다.</textarea></div>
<div class="row2"><div class="field"><label for="cell">원고지 칸 수</label><select id="cell"><option value="200">200자 (20칸×10줄)</option><option value="400">400자 (20칸×20줄)</option></select></div>
<div class="field"><label for="fee">매당 원고료(원, 선택)</label><input id="fee" inputmode="numeric" value="0"><small>계약서에 적힌 금액을 넣으세요</small></div></div>
<div class="field"><label for="goal">목표 분량(매, 선택)</label><input id="goal" inputmode="numeric" value="10"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var t=$('tx').value.replace(/\r/g,''),P=+$('cell').value,RL=P/20,F=Math.max(0,BARO.num($('fee').value)),G=Math.max(0,BARO.num($('goal').value)),o=$('out');
var body=t.replace(/\s+$/,'');if(!body.trim()){o.innerHTML='원고를 붙여 넣어 주세요.';window._r='';return;}
var paras=body.split('\n'),lines=0,chars=0,nos=0;paras.forEach(function(p){var s=p.trim();if(!s){lines+=1;return;}var L=Array.from(s).length;chars+=L;nos+=s.replace(/\s/g,'').length;lines+=Math.ceil((L+1)/20);});
var pages=Math.ceil(lines/RL),simple=Math.ceil(chars/P),pay=pages*F;
o.innerHTML='<div>'+P+'자 원고지 기준 (문단 들여쓰기·줄바꿈 반영)</div><div class="big">'+pages+'매</div><div>'+lines+'줄 사용 · 마지막 장 '+(lines%RL||RL)+'/'+RL+'줄</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>글자 수 (공백 포함)</td><td>'+chars.toLocaleString('ko-KR')+'자</td></tr><tr><td>글자 수 (공백 제외)</td><td>'+nos.toLocaleString('ko-KR')+'자</td></tr><tr><td>문단 수</td><td>'+paras.filter(function(p){return p.trim()}).length+'개</td></tr><tr><td>단순 환산 (공백 포함 ÷ '+P+')</td><td>'+simple+'매</td></tr>'+
(F>0?'<tr><td>원고료 ('+pages+'매 × '+BARO.won(F)+')</td><td>'+BARO.won(pay)+'</td></tr>':'')+(G>0?'<tr><td>목표 '+G+'매까지</td><td>'+(pages>=G?'달성 ✅':'약 '+((G-pages)*P).toLocaleString('ko-KR')+'자 더')+'</td></tr>':'')+'</table>'+
'<p>글자 수만 빠르게 세려면 <a href="/apps/charcount/">글자 수 세기</a>, 책 인세는 <a href="/apps/royalty/">책 인세 계산기</a>로 이어서 보세요.</p>';
window._r=P+'자 원고지 '+pages+'매 ('+chars.toLocaleString('ko-KR')+'자)'+(F>0?' · 원고료 '+BARO.won(pay):'');}
['tx','cell','fee','goal'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="한 칸에 한 글자(띄어쓰기도 한 칸), 문단 첫 칸 들여쓰기, 빈 줄 1줄로 단순하게 계산한 예시입니다. 문장부호 위치·숫자·영문을 두 글자씩 쓰는 원고지 규칙과 출판사·공모전 기준에 따라 매수가 달라질 수 있습니다.")

APPS["utm"] = dict(title="UTM 추적 링크 만들기", desc="광고·블로그·인스타·카톡·뉴스레터에 걸 링크에 출처(source)·매체(medium)·캠페인 이름을 붙여, 구글 애널리틱스 등에서 어디서 손님이 왔는지 구분되는 UTM 링크를 만들어 줍니다. 자주 쓰는 채널은 한 번에 고르세요.", body=r"""
<div class="field"><label for="u">연결할 주소(URL)</label><input id="u" inputmode="url" value="https://baroapp.kr/"></div>
<div class="field"><label>채널 빠르게 고르기</label><div class="chips" id="pre"></div></div>
<div class="row2"><div class="field"><label for="s">출처 utm_source (필수)</label><input id="s" value="naver_blog"></div>
<div class="field"><label for="m">매체 utm_medium (필수)</label><input id="m" value="blog"></div></div>
<div class="field"><label for="c">캠페인 utm_campaign (필수)</label><input id="c" value="winter_event"><small>영문 소문자·밑줄(_) 추천 — 대소문자가 다르면 다른 캠페인으로 잡혀요</small></div>
<div class="row2"><div class="field"><label for="t">키워드 utm_term (선택)</label><input id="t" value=""></div>
<div class="field"><label for="ct">구분 utm_content (선택)</label><input id="ct" value="" placeholder="예: banner_a"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var PRE=[['네이버 블로그','naver_blog','blog'],['인스타그램','instagram','social'],['카카오톡','kakaotalk','message'],['유튜브','youtube','video'],['뉴스레터','newsletter','email'],['네이버 검색광고','naver','cpc'],['보도자료','press','pr']];
$('pre').innerHTML=PRE.map(function(p,i){return '<button type="button" class="chip" data-i="'+i+'" aria-pressed="'+(i===0)+'">'+p[0]+'</button>'}).join('');
$('pre').onclick=function(e){var b=e.target.closest('button');if(!b)return;var p=PRE[+b.dataset.i];$('s').value=p[1];$('m').value=p[2];[].forEach.call($('pre').children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
function calc(){var o=$('out'),raw=$('u').value.trim(),v=function(i){return $(i).value.trim()},url;
if(raw&&!/^https?:\/\//i.test(raw))raw='https://'+raw;try{url=new URL(raw);}catch(e){o.innerHTML='주소를 확인해 주세요 (예: https://example.com/page).';window._r='';return;}
var miss=['s','m','c'].filter(function(i){return !v(i)});if(miss.length){o.innerHTML='출처·매체·캠페인 세 칸은 꼭 채워 주세요.';window._r='';return;}
var warn=[];[['s','출처'],['m','매체'],['c','캠페인']].forEach(function(p){if(/[A-Z]/.test(v(p[0])))warn.push(p[1]+'에 대문자가 있어요');if(/\s/.test(v(p[0])))warn.push(p[1]+'에 띄어쓰기가 있어요(밑줄 추천)');});
var P={utm_source:v('s'),utm_medium:v('m'),utm_campaign:v('c'),utm_term:v('t'),utm_content:v('ct')};Object.keys(P).forEach(function(k){url.searchParams.delete(k);if(P[k])url.searchParams.set(k,P[k]);});
var L=url.toString();o.innerHTML='<div>'+BARO.esc(v('s'))+' / '+BARO.esc(v('m'))+' / '+BARO.esc(v('c'))+'</div><div class="big" style="font-size:16px;word-break:break-all">'+BARO.esc(L)+'</div>'+
(warn.length?'<div>⚠️ '+warn.join(' · ')+'</div>':'')+'<div>'+L.length+'자 — 길면 문자·카톡에서 잘릴 수 있어요. 단축 링크 서비스로 줄여서 쓰세요.</div>'+
'<p>광고 성과는 <a href="/apps/roas/">광고 ROAS 계산기</a>, 게시물 반응은 <a href="/apps/engage/">SNS 참여율 계산기</a>로 이어서 확인하세요.</p>';
window._r=L;}
['u','s','m','c','t','ct'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="링크 뒤에 utm_ 값을 붙이는 도구이며 클릭 수를 직접 세지는 않습니다. 결과 확인은 사이트에 설치한 분석 도구(구글 애널리틱스 등)에서 하세요. 개인정보(이름·전화번호)는 UTM 값에 넣지 마세요.")

APPS["bizno"] = dict(title="사업자등록번호 검사기", desc="거래처 사업자등록번호 10자리를 넣으면 국세청 번호 규칙(검증 숫자)에 맞는지 바로 검사하고, 가운데 두 자리로 개인·법인 구분을 참고로 알려 줍니다. 세금계산서·계약서에 적기 전에 오타부터 잡으세요.", body=r"""
<div class="field"><label for="bn">사업자등록번호</label><input id="bn" inputmode="numeric" value="123-45-67891"><small>예시 번호예요. 하이픈은 있어도 없어도 돼요.</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var W=[1,3,7,1,3,7,1,3,5];
function chk(d){var s=0;for(var i=0;i<9;i++)s+=(+d[i])*W[i];s+=Math.floor((+d[8])*5/10);return (10-s%10)%10;}
function kind(m){m=+m;if(m>=1&&m<=79)return '개인 과세사업자';if(m>=90&&m<=99)return '개인 면세사업자';if([81,86,87,88].indexOf(m)>=0)return '영리법인 본점';if(m===85)return '영리법인 지점';if(m===82)return '비영리법인';if(m===84)return '외국법인';return '기타(공식 조회로 확인)';}
function calc(){var d=$('bn').value.replace(/\D/g,''),o=$('out');
if(!d){o.innerHTML='사업자등록번호 10자리를 넣어 주세요.';window._r='';return;}
if(d.length!==10){o.innerHTML='<div>숫자 '+d.length+'자리예요</div><div class="big">10자리를 넣어 주세요</div>';window._r='';return;}
var c=chk(d),ok=c===+d[9],f=d.slice(0,3)+'-'+d.slice(3,5)+'-'+d.slice(5);
o.innerHTML='<div>'+f+'</div><div class="big">'+(ok?'✅ 번호 규칙에 맞아요':'❌ 번호 규칙에 맞지 않아요')+'</div>'+(ok?'':'<div>마지막 숫자가 '+c+'이어야 규칙에 맞아요. 한 자리씩 다시 확인해 보세요.</div>')+
'<table><tr><th>자리</th><th>뜻(참고)</th></tr><tr><td>'+d.slice(0,3)+'</td><td>처음 등록한 세무서 코드</td></tr><tr><td>'+d.slice(3,5)+'</td><td>'+kind(d.slice(3,5))+'</td></tr><tr><td>'+d.slice(5,9)+'</td><td>일련번호</td></tr><tr><td>'+d[9]+'</td><td>검증 숫자</td></tr></table>'+
'<div style="margin-top:8px">규칙에 맞아도 실제로 영업 중인지(휴업·폐업)는 국세청 홈택스 \'사업자 상태 조회\'에서 확인하세요.</div>'+
'<p>거래 문서는 <a href="/apps/quote/">견적서 만들기</a>, 부가세 계산은 <a href="/apps/vat/">부가세 계산기</a>로 이어서 하세요.</p>';
window._r='사업자등록번호 '+f+(ok?' — 번호 규칙에 맞음':' — 번호 규칙 오류(오타 확인)');}
$('bn').addEventListener('input',calc);calc();""", note="국세청 사업자등록번호 검증 숫자 규칙으로 형식만 검사하며, 실제 등록·영업 여부나 상호는 알 수 없습니다. 개인·법인 구분은 일반적인 번호 체계를 참고로 보여 준 것이니 휴·폐업과 과세 유형은 국세청 홈택스에서 확인하세요.")

APPS["certemp"] = dict(title="재직증명서 만들기", desc="직원 이름·부서·직위·입사일과 회사 정보, 제출 용도만 넣으면 은행·관공서에 낼 수 있는 재직증명서를 바로 만들고 인쇄합니다. 주민등록번호 없이 생년월일만으로 만들 수 있어요.", body=r"""
<div class="row2"><div class="field"><label for="nm">직원 성명</label><input id="nm" value="홍길동"></div>
<div class="field"><label for="bd">생년월일(선택)</label><input type="date" id="bd" value="1990-05-01"></div></div>
<div class="row2"><div class="field"><label for="dp">부서</label><input id="dp" value="영업팀"></div>
<div class="field"><label for="ps">직위</label><input id="ps" value="과장"></div></div>
<div class="field"><label for="st">입사일</label><input type="date" id="st"></div>
<div class="row2"><div class="field"><label for="co">회사 이름</label><input id="co" value="(주)바로상사"></div>
<div class="field"><label for="ceo">대표자</label><input id="ceo" value="김대표"></div></div>
<div class="field"><label for="ad">회사 주소</label><input id="ad" value="서울특별시 ○○구 ○○로 00"></div>
<div class="field"><label>제출 용도</label><div class="chips" id="use"></div></div>
<div class="result" id="out" aria-live="polite"></div>
<div class="tools-row"><button type="button" class="btn ghost" id="prt">재직증명서 인쇄</button></div>""", js=r"""
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function ko(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);return m?m[1]+'년 '+(+m[2])+'월 '+(+m[3])+'일':''}
var t=new Date();t.setHours(12,0,0,0);var s=new Date(t);s.setFullYear(s.getFullYear()-2);s.setMonth(2,2);$('st').value=iso(s);
var US=['은행 제출용','관공서 제출용','어린이집·학교 제출용','비자 신청용','기타 제출용'],U=US[0];
$('use').innerHTML=US.map(function(x){return '<button type="button" class="chip" aria-pressed="'+(x===U)+'">'+x+'</button>'}).join('');
$('use').onclick=function(e){var b=e.target.closest('button');if(!b)return;U=b.textContent;[].forEach.call($('use').children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
var TX='';function calc(){var v=function(i){return $(i).value.trim()},o=$('out'),today=iso(new Date());
var st=Date.parse(v('st')),td=Date.parse(today),dy=isFinite(st)?Math.round((td-st)/864e5):NaN,yy=isFinite(dy)&&dy>=0?Math.floor(dy/365.25):0,mm=isFinite(dy)&&dy>=0?Math.floor((dy-yy*365.25)/30.44):0;
TX='재 직 증 명 서\n\n성명: '+v('nm')+(v('bd')?'\n생년월일: '+ko(v('bd')):'')+'\n소속: '+v('dp')+'\n직위: '+v('ps')+'\n재직기간: '+ko(v('st'))+' ~ 현재'+(isFinite(dy)&&dy>=0?' (약 '+(yy?yy+'년 ':'')+mm+'개월)':'')+'\n용도: '+U+'\n\n위 사람은 '+ko(v('st'))+'부터 현재까지 당사에 재직하고 있음을 증명합니다.\n\n'+ko(today)+'\n\n회사명: '+v('co')+'\n주소: '+v('ad')+'\n대표자: '+v('ceo')+' (직인)';
o.innerHTML='<div>재직증명서 미리보기</div><pre style="white-space:pre-wrap;word-break:keep-all;background:#fff;border-radius:12px;padding:16px;font-family:inherit;line-height:1.7">'+BARO.esc(TX)+'</pre>'+
(isFinite(dy)&&dy<0?'<div>⚠️ 입사일이 오늘보다 뒤예요.</div>':'')+
'<p>다른 인사 서류: <a href="/apps/contract/">근로계약서 초안 만들기</a> · <a href="/apps/payslip/">급여명세서 만들기</a> · <a href="/apps/resign/">사직서 만들기</a></p>';
window._r=v('nm')+' '+v('ps')+' 재직증명서 완성 ('+U+')\n\n'+TX.replace(/\n\n/g,'\n');}
['nm','bd','dp','ps','st','co','ceo','ad'].forEach(function(x){$(x).addEventListener('input',calc)});calc();
$('prt').onclick=function(){var w=window.open('','_blank');if(!w){BARO.toast&&BARO.toast('팝업을 허용해 주세요');return;}w.document.write('<!DOCTYPE html><meta charset="utf-8"><title>재직증명서</title><body style="font-family:serif;max-width:640px;margin:60px auto;font-size:17px;line-height:1.9;white-space:pre-wrap">'+BARO.esc(TX).replace(/^재 직 증 명 서/,'<h1 style="text-align:center;letter-spacing:12px">재 직 증 명 서</h1>')+'</body>');w.document.close();w.focus();w.print();};""", note="일반적인 재직증명서 양식 예시입니다. 회사 직인을 찍어야 효력이 있으며, 제출처가 정한 양식(주민등록번호·4대보험 가입 이력 등 요구)이 있으면 그 양식을 따르세요. 주민등록번호는 이 도구에 넣지 않는 것을 권합니다.")

# ===== batch 15 (2026-12-17) =====
APPS["rebalance"] = dict(title="포트폴리오 리밸런싱 계산기", desc="자산별 지금 금액과 목표 비중을 넣으면 목표 비중으로 맞추기 위해 얼마를 사고 팔아야 하는지, 팔지 않고 추가 입금만으로 맞추려면 얼마가 더 필요한지 계산합니다.", body=r"""
<table style="width:100%;border-collapse:collapse" id="tbl"><thead><tr><th style="text-align:left">자산</th><th style="text-align:left">지금 금액(원)</th><th style="text-align:left">목표 비중(%)</th></tr></thead><tbody></tbody></table>
<div class="tools-row"><button type="button" class="btn ghost" id="add">+ 자산 추가</button></div>
<div class="field" style="margin-top:14px"><label for="nw">이번에 더 넣을 돈(원, 선택)</label><input id="nw" inputmode="numeric" value="0"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var tb=document.querySelector('#tbl tbody');function row(a,b,c){var tr=document.createElement('tr');tr.innerHTML='<td><input aria-label="자산" value="'+a+'"></td><td><input inputmode="numeric" aria-label="지금 금액" value="'+b+'"></td><td><input inputmode="decimal" aria-label="목표 비중" value="'+c+'"></td>';tb.appendChild(tr);tr.querySelectorAll('input').forEach(function(x){x.addEventListener('input',calc)});}
row('국내 주식','4,000,000','30');row('해외 주식','3,500,000','40');row('채권','1,500,000','20');row('현금','1,000,000','10');
$('add').onclick=function(){if(tb.children.length<10){row('','0','0');calc();}};$('nw').addEventListener('input',calc);
function calc(){var A=[],cur=0,ws=0,o=$('out');tb.querySelectorAll('tr').forEach(function(tr){var v=tr.querySelectorAll('input'),c=Math.max(0,BARO.num(v[1].value)),w=Math.max(0,BARO.num(v[2].value));if(!v[0].value.trim()&&!c&&!w)return;A.push({n:v[0].value.trim()||'자산',c:c,w:w});cur+=c;ws+=w;});
var nw=Math.max(0,BARO.num($('nw').value)),T=cur+nw;
if(!A.length||ws<=0){o.innerHTML='자산과 목표 비중을 넣어 주세요.';window._r='';return;}
var rows='',big=0,need=0;A.forEach(function(a){var w=a.w/ws,t=T*w,d=t-a.c;a.d=d;if(Math.abs(d)>Math.abs(big))big=d;if(w>0)need=Math.max(need,a.c/w);
rows+='<tr><td>'+BARO.esc(a.n)+'</td><td>'+(cur?(a.c/cur*100).toFixed(1):'0')+'% → '+(w*100).toFixed(1)+'%</td><td>'+BARO.won(t)+'</td><td>'+(Math.round(d)===0?'그대로':(d>0?'＋'+BARO.won(d)+' 사기':'−'+BARO.won(-d)+' 팔기'))+'</td></tr>';});
var add=Math.max(0,need-cur),trade=A.reduce(function(s,a){return s+Math.max(0,-a.d)},0);
o.innerHTML='<div>목표 비중으로 맞추려면 (총 '+BARO.won(T)+')</div><div class="big">사고팔 금액 '+BARO.won(trade)+'</div>'+(Math.abs(ws-100)>0.01?'<div>⚠️ 목표 비중 합이 '+ws+'%라서 100% 기준으로 다시 나눠 계산했어요.</div>':'')+
'<table><tr><th>자산</th><th>지금 → 목표</th><th>목표 금액</th><th>할 일</th></tr>'+rows+'</table><div>팔지 않고 추가 입금만으로 맞추려면 약 '+BARO.won(add)+'이 더 필요해요.</div>'+
'<p>오래 모으면 얼마가 되는지는 <a href="/apps/compound/">복리 계산기</a>, 나눠 넣기 효과는 <a href="/apps/lumpdca/">한 번에 vs 나눠서 투자 비교</a>로 이어서 보세요.</p>';
window._r='내 포트폴리오 리밸런싱: '+A.filter(function(a){return Math.round(a.d)!==0}).map(function(a){return a.n+' '+(a.d>0?'+':'−')+BARO.won(Math.abs(a.d))}).join(', ');}
calc();""", note="교육용 계산 도구이며 투자 권유가 아닙니다. 사고팔 때 드는 수수료·세금·환율은 넣지 않았고, 어떤 비중이 좋은지는 각자의 목표와 위험 성향에 따라 다릅니다.")

APPS["giftax"] = dict(title="증여세 계산기", desc="누구에게서 얼마를 받는지, 10년 안에 같은 사람에게 이미 받은 돈이 있는지 넣으면 증여재산공제를 뺀 과세표준과 대략의 증여세, 신고세액공제 후 낼 세금을 계산합니다.", body=r"""
<div class="field"><label>주는 사람과의 관계</label><div class="chips" id="rel"></div><small>공제 한도는 10년 동안 합친 금액 기준이며, 부모는 아버지·어머니를 합쳐서 봅니다.</small></div>
<div class="row2"><div class="field"><label for="amt">이번에 받는 금액(원)</label><input id="amt" inputmode="numeric" value="100,000,000"></div>
<div class="field"><label for="pri">10년 안에 같은 쪽에서 이미 받은 금액(원)</label><input id="pri" inputmode="numeric" value="0"></div></div>
<div class="row2"><div class="field"><label for="ded">증여재산공제(원)</label><input id="ded" inputmode="numeric" value="50,000,000"><small>관계를 고르면 일반적인 한도가 들어가요. 혼인·출산 공제 등은 직접 더해 넣으세요.</small></div>
<div class="field"><label><input type="checkbox" id="gs" style="width:auto"> 조부모 → 손자녀(세대 건너뛰기, 30% 할증)</label></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var R=[['배우자',600000000],['부모 → 성인 자녀',50000000],['부모 → 미성년 자녀',20000000],['자녀 → 부모',50000000],['기타 친족',10000000],['남(친족 아님)',0]],RI=1;
$('rel').innerHTML=R.map(function(x,i){return '<button type="button" class="chip" aria-pressed="'+(i===RI)+'" data-i="'+i+'">'+x[0]+'</button>'}).join('');
$('rel').onclick=function(e){var b=e.target.closest('button');if(!b)return;RI=+b.dataset.i;[].forEach.call($('rel').children,function(c){c.setAttribute('aria-pressed',c===b)});$('ded').value=R[RI][1].toLocaleString('ko-KR');calc();};
var B=[[1e8,.1,0],[5e8,.2,1e7],[1e9,.3,6e7],[3e9,.4,1.6e8],[Infinity,.5,4.6e8]];
function tax(x){if(x<=0)return 0;for(var i=0;i<B.length;i++)if(x<=B[i][0])return x*B[i][1]-B[i][2];}
function rate(x){for(var i=0;i<B.length;i++)if(x<=B[i][0])return B[i][1]*100;}
function calc(){var a=Math.max(0,BARO.num($('amt').value)),p=Math.max(0,BARO.num($('pri').value)),d=Math.max(0,BARO.num($('ded').value)),g=$('gs').checked,o=$('out');
var base=Math.max(0,a+p-d),bp=Math.max(0,p-d),t1=tax(base),t0=tax(bp),m=g?1.3:1,cal=Math.max(0,(t1-t0)*m),cr=Math.round(cal*0.03),pay=Math.max(0,cal-cr);
o.innerHTML='<div>신고 기한 안에 신고하면 낼 증여세(대략)</div><div class="big">'+BARO.won(pay)+'</div><div>받는 금액 대비 '+(a?(pay/a*100).toFixed(1):'0')+'% · 적용 최고 구간 '+(base>0?rate(base):0)+'%</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>10년 합산 증여액</td><td>'+BARO.won(a+p)+'</td></tr><tr><td>증여재산공제</td><td>−'+BARO.won(Math.min(d,a+p))+'</td></tr><tr><td>과세표준</td><td>'+BARO.won(base)+'</td></tr><tr><td>산출세액'+(p?' (이전 증여분 세액 '+BARO.won(t0*m)+' 뺌)':'')+(g?' · 30% 할증':'')+'</td><td>'+BARO.won(cal)+'</td></tr><tr><td>신고세액공제 3%</td><td>−'+BARO.won(cr)+'</td></tr><tr><td><b>낼 세금</b></td><td><b>'+BARO.won(pay)+'</b></td></tr></table>'+
(base===0?'<div>✅ 공제 한도 안이라 낼 세금이 없어요. 그래도 신고해 두면 나중에 자금 출처를 설명하기 쉬워요.</div>':'')+
'<p>집을 살 때 세금은 <a href="/apps/acqtax/">주택 취득세 계산기</a>, 팔 때는 <a href="/apps/cgtax/">부동산 양도소득세 계산기</a>로 이어서 보세요.</p>';
window._r=R[RI][0]+'에게 '+BARO.won(a)+' 받으면 증여세 약 '+BARO.won(pay);}
['amt','pri','ded','gs'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="교육용 대략 계산이며 세무 상담이나 투자 권유가 아닙니다. 세율표(10~50%, 누진공제)와 공제 한도는 작성 시점 기준 예시로, 법 개정·부담부증여·재산 평가 방법·할증 세부 규정에 따라 달라집니다. 실제 신고 전에 국세청 홈택스나 세무사에게 꼭 확인하세요.")

APPS["numkor"] = dict(title="숫자 → 한글 금액 변환기", desc="계약서·영수증·견적서에 쓰는 금액을 숫자로 넣으면 '금 일천이백삼십사만오천원정' 같은 한글 금액, 읽기 쉬운 한글, 한자 갖은자(壹貳參) 표기를 한 번에 만들어 복사할 수 있습니다.", body=r"""
<div class="field"><label for="n">금액(숫자)</label><input id="n" inputmode="numeric" value="12,345,000"><small>최대 9,999조까지. 쉼표는 있어도 없어도 돼요.</small></div>
<div class="chips" id="ex" style="margin-bottom:14px"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var EX=['1,000,000','12,345,000','30,000,000','150,000,000','2,500,000,000'];
$('ex').innerHTML=EX.map(function(x){return '<button type="button" class="chip">'+x+'</button>'}).join('');
$('ex').onclick=function(e){var b=e.target.closest('button');if(!b)return;$('n').value=b.textContent;calc();};
var D='영일이삼사오육칠팔구',H=['','壹','貳','參','肆','伍','陸','柒','捌','玖'],SU=['','십','백','천'],SH=['','拾','佰','仟'],BU=['','만','억','조'],BH=['','萬','億','兆'];
function grp(g,full,han){var s='';for(var i=0;i<4;i++){var d=+g[i];if(!d)continue;var u=3-i;s+=han?H[d]+SH[u]:((d===1&&u>0&&!full)?'':D[d])+SU[u];}return s;}
function conv(v,full,han,sp){var t=String(v),pad=(4-t.length%4)%4;t='0000'.slice(0,pad)+t;var n=t.length/4,a=[];
for(var k=0;k<n;k++){var g=t.substr(k*4,4),u=n-1-k;if(+g===0)continue;var w=grp(g,full,han);if(!han&&!full&&u===1&&+g===1)w='';a.push(w+(han?BH[u]:BU[u]));}return a.join(sp?' ':'');}
var OUT={};function calc(){var raw=String($('n').value).replace(/[^0-9]/g,'').replace(/^0+/,''),o=$('out');
if(!raw){o.innerHTML='금액을 숫자로 넣어 주세요.';window._r='';return;}if(raw.length>16){o.innerHTML='9,999조 원까지만 바꿀 수 있어요.';window._r='';return;}
var num=Number(raw).toLocaleString('ko-KR');if(raw.length>15)num=raw.replace(/\B(?=(\d{3})+(?!\d))/g,',');
OUT={a:'금 '+conv(raw,true,false,false)+'원정 (₩'+num+')',b:conv(raw,false,false,true)+' 원',c:'金 '+conv(raw,true,true,false)+'원整',d:'일금 '+conv(raw,true,false,false)+'원정'};
var L=[['계약서·영수증용','a'],['읽기 쉬운 한글','b'],['한자 갖은자','c'],['일금 표기','d']];
o.innerHTML='<div>'+num+'원</div><div class="big" style="word-break:keep-all">'+BARO.esc(OUT.a)+'</div><table><tr><th>쓰임</th><th>표기</th><th></th></tr>'+L.map(function(x){return '<tr><td>'+x[0]+'</td><td style="word-break:break-all">'+BARO.esc(OUT[x[1]])+'</td><td><button type="button" class="btn ghost" data-k="'+x[1]+'" style="padding:6px 10px">복사</button></td></tr>'}).join('')+'</table>'+
'<p>금액이 들어가는 서류는 <a href="/apps/quote/">견적서 만들기</a> · <a href="/apps/contract/">근로계약서 초안 만들기</a> · <a href="/apps/vat/">부가세 계산기</a>로 이어서 만들어 보세요.</p>';
window._r=num+'원 = '+OUT.a;}
$('out').onclick=function(e){var b=e.target.closest('button[data-k]');if(b)BARO.copy(OUT[b.dataset.k]);};
$('n').addEventListener('input',calc);calc();""", note="한글 금액 표기는 위변조를 막기 위해 '일백', '일십'처럼 '일'을 붙여 쓰는 관행을 따랐습니다. 제출처가 정한 표기 방식이 있으면 그 방식을 따르세요.")

APPS["unitconv"] = dict(title="단위 변환기(근·돈·자 포함)", desc="길이·무게·부피·온도·속도·데이터 용량을 한 번에 바꿉니다. 고기 1근, 금 1돈, 1자 같은 한국 전통 단위도 g·cm로 바로 바꿔 줍니다.", body=r"""
<div class="field"><label>종류</label><div class="chips" id="cat"></div></div>
<div class="row2"><div class="field"><label for="v">값</label><input id="v" inputmode="decimal" value="1"></div>
<div class="field"><label for="u">단위</label><select id="u"></select></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var C={'무게':[['g',1],['kg',1000],['mg',0.001],['t(톤)',1e6],['근(고기 600g)',600],['근(채소 375g)',375],['돈(3.75g)',3.75],['냥(37.5g)',37.5],['관(3.75kg)',3750],['lb(파운드)',453.59237],['oz(온스)',28.349523125]],
'길이':[['m',1],['cm',0.01],['mm',0.001],['km',1000],['자(30.3cm)',0.30303],['치(3.03cm)',0.030303],['리(약 393m)',392.727],['inch(인치)',0.0254],['ft(피트)',0.3048],['yd(야드)',0.9144],['mile(마일)',1609.344]],
'부피':[['L',1],['mL',0.001],['㎥',1000],['되(1.8L)',1.8039],['말(18L)',18.039],['홉(180mL)',0.18039],['컵(200mL)',0.2],['gal(미국 갤런)',3.785411784],['fl oz(미국)',0.0295735295625]],
'속도':[['km/h',1],['m/s',3.6],['mph',1.609344],['노트(kn)',1.852]],
'데이터':[['B',1],['KB',1024],['MB',1048576],['GB',1073741824],['TB',1099511627776],['bit',0.125]],
'온도':[['℃',0],['℉',0],['K',0]]},K=Object.keys(C),CI='무게';
$('cat').innerHTML=K.map(function(k){return '<button type="button" class="chip" aria-pressed="'+(k===CI)+'">'+k+'</button>'}).join('');
function fill(d){$('u').innerHTML=C[CI].map(function(x,i){return '<option value="'+i+'"'+(i===d?' selected':'')+'>'+x[0]+'</option>'}).join('');}
var DEF={'무게':4,'길이':4,'부피':3,'속도':0,'데이터':3,'온도':0};fill(DEF[CI]);
$('cat').onclick=function(e){var b=e.target.closest('button');if(!b)return;CI=b.textContent;[].forEach.call($('cat').children,function(c){c.setAttribute('aria-pressed',c===b)});fill(DEF[CI]);calc();};
function f(x){if(!isFinite(x))return '-';var a=Math.abs(x);if(a!==0&&(a<0.0001||a>=1e12))return x.toExponential(4);return (+x.toPrecision(8)).toLocaleString('ko-KR',{maximumFractionDigits:6});}
function calc(){var v=parseFloat(String($('v').value).replace(/,/g,'')),ui=+$('u').value,L=C[CI],o=$('out'),rows='',from=L[ui][0];
if(!isFinite(v)){o.innerHTML='값을 숫자로 넣어 주세요.';window._r='';return;}
var res=[];if(CI==='온도'){var c=ui===0?v:ui===1?(v-32)*5/9:v-273.15;res=[c,c*9/5+32,c+273.15];}else{var base=v*L[ui][1];res=L.map(function(x){return base/x[1]});}
L.forEach(function(x,i){if(i!==ui)rows+='<tr><td>'+x[0]+'</td><td>'+f(res[i])+'</td></tr>';});
var j=ui===0?1:0;o.innerHTML='<div>'+f(v)+' '+BARO.esc(from)+'</div><div class="big">= '+f(res[j])+' '+L[j][0]+'</div><table><tr><th>단위</th><th>값</th></tr>'+rows+'</table>'+
'<p>넓이(평·㎡)는 <a href="/apps/pyeong/">평수 ↔ 제곱미터 변환</a>, 화면 크기는 <a href="/apps/aspect/">화면 비율·해상도 계산기</a>에서 바꿔 보세요.</p>';
window._r=f(v)+' '+from+' = '+f(res[j])+' '+L[j][0];}
$('v').addEventListener('input',calc);$('u').addEventListener('change',calc);calc();""", note="근·돈·자·되 같은 전통 단위는 흔히 쓰는 환산값(고기 1근 600g, 금 1돈 3.75g, 1자 약 30.3cm, 1되 약 1.8L)을 썼습니다. 지역·품목에 따라 다르게 쓰는 경우가 있고, 거래·계량에는 법정 단위(g·m·L)를 쓰세요. 데이터 용량은 1KB=1,024B 기준입니다.")

APPS["airoi"] = dict(title="AI 업무 자동화 절감 계산기", desc="AI 도구를 쓸 직원 수, 한 사람이 일주일에 아끼는 시간, 시간당 인건비, 도구 월 구독료와 도입 비용을 넣으면 한 달·1년에 아끼는 돈과 본전 회수 기간을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="pp">AI 도구를 쓸 직원 수(명)</label><input id="pp" inputmode="numeric" value="5"></div>
<div class="field"><label for="hs">한 사람이 일주일에 아끼는 시간(시간)</label><input id="hs" inputmode="decimal" value="3"><small>보고서 초안·메일·회의록·자료 정리 등</small></div></div>
<div class="row2"><div class="field"><label for="hc">시간당 인건비(원)</label><input id="hc" inputmode="numeric" value="25,000"><small>월급 ÷ 209시간 + 4대보험 등을 더한 값</small></div>
<div class="field"><label for="ad">실제로 꾸준히 쓰는 비율(%)</label><input id="ad" inputmode="numeric" value="70"></div></div>
<div class="row2"><div class="field"><label for="sub">1인당 도구 월 구독료(원)</label><input id="sub" inputmode="numeric" value="30,000"><small>쓰려는 도구의 요금표에서 확인해 넣으세요</small></div>
<div class="field"><label for="set">처음 한 번 드는 비용(원)</label><input id="set" inputmode="numeric" value="1,000,000"><small>교육·설정·외주 등</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function n(i){return Math.max(0,BARO.num($(i).value))}
function calc(){var pp=Math.round(n('pp')),hs=n('hs'),hc=n('hc'),ad=Math.min(100,n('ad'))/100,sub=n('sub'),st=n('set'),o=$('out');
var hm=pp*hs*ad*52/12,val=hm*hc,cost=pp*sub,net=val-cost,yr=net*12-st,pb=net>0?st/net:Infinity;
if(pp<=0){o.innerHTML='직원 수를 넣어 주세요.';window._r='';return;}
o.innerHTML='<div>한 달에 아끼는 돈(구독료 뺀 값)</div><div class="big">'+(net<0?'−'+BARO.won(-net):BARO.won(net))+'</div><div>한 달 '+hm.toFixed(1)+'시간 절약 = 약 '+(hm/8).toFixed(1)+'일치 업무</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>아낀 시간의 인건비 가치</td><td>'+BARO.won(val)+'/월</td></tr><tr><td>도구 구독료</td><td>−'+BARO.won(cost)+'/월</td></tr><tr><td>첫해 순이익(도입 비용 뺌)</td><td>'+(yr<0?'−'+BARO.won(-yr):BARO.won(yr))+'</td></tr><tr><td>도입 비용 회수</td><td>'+(isFinite(pb)?'약 '+pb.toFixed(1)+'개월':'회수 안 됨')+'</td></tr><tr><td>본전이 되는 최소 절약 시간</td><td>1인 주 '+(hc>0&&ad>0?(sub/(hc*ad*52/12)).toFixed(2):'-')+'시간</td></tr></table>'+
(net<=0?'<div>⚠️ 지금 조건으로는 구독료가 더 커요. 쓰는 사람을 줄이거나 반복 업무가 많은 사람부터 시작해 보세요.</div>':'')+
'<p>시간을 아낄 업무는 <a href="/apps/priority/">할 일 우선순위 정리</a>로 고르고, 회의 시간 비용은 <a href="/apps/meetcost/">회의 비용 계산기</a>로 함께 보세요.</p>';
window._r='AI 도입하면 한 달 '+hm.toFixed(0)+'시간, '+BARO.won(Math.max(0,net))+' 절약'+(isFinite(pb)?' (본전 약 '+pb.toFixed(1)+'개월)':'');}
['pp','hs','hc','ad','sub','set'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="아낀 시간을 인건비로 환산한 단순 추정이며, 실제 절감 효과나 수익을 보장하지 않습니다. 한 달은 52주÷12(약 4.33주)로 계산했고, 도구 요금은 업체마다 자주 바뀌니 공식 요금표를 확인해 넣으세요.")

APPS["colorconv"] = dict(title="색상 코드 변환기", desc="HEX(#0F2347)나 RGB 값을 넣으면 RGB·HSL·CMYK 값으로 바꾸고, 같은 색의 밝은 톤·어두운 톤 9단계 팔레트와 보색을 만들어 클릭 한 번에 복사할 수 있습니다.", body=r"""
<div class="row2"><div class="field"><label for="hx">색상 코드 (HEX 또는 RGB)</label><input id="hx" value="#0F2347"><small>예: #E5B324, 229,179,36, rgb(15,35,71)</small></div>
<div class="field"><label for="pk">색 고르기</label><input type="color" id="pk" value="#0f2347" style="height:48px;padding:4px"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function parse(s){s=String(s).trim();var m=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(s);if(m){var h=m[1];if(h.length===3)h=h.replace(/./g,'$&$&');return [0,2,4].map(function(i){return parseInt(h.substr(i,2),16)});}
var n=s.match(/\d+(\.\d+)?/g);if(n&&n.length===3){n=n.map(Number);if(n.every(function(x){return x>=0&&x<=255}))return n.map(Math.round);}return null;}
function hex(c){return '#'+c.map(function(x){return ('0'+Math.round(x).toString(16)).slice(-2)}).join('').toUpperCase();}
function hsl(c){var r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn,h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360;}return [Math.round(h),Math.round(s*100),Math.round(l*100)];}
function cmyk(c){var r=c[0]/255,g=c[1]/255,b=c[2]/255,k=1-Math.max(r,g,b);if(k>=1)return [0,0,0,100];return [(1-r-k)/(1-k),(1-g-k)/(1-k),(1-b-k)/(1-k),k].map(function(x){return Math.round(x*100)});}
function mix(c,t,a){return c.map(function(x,i){return x+(t[i]-x)*a});}
var V={};function calc(){var c=parse($('hx').value),o=$('out');if(!c){o.innerHTML='HEX(#RRGGBB) 또는 R,G,B(0~255) 형식으로 넣어 주세요.';window._r='';return;}
$('pk').value=hex(c).toLowerCase();var H=hsl(c),K=cmyk(c),cp=c.map(function(x){return 255-x});
V={hex:hex(c),rgb:'rgb('+c.join(', ')+')',hsl:'hsl('+H[0]+', '+H[1]+'%, '+H[2]+'%)',cmyk:'C'+K[0]+' M'+K[1]+' Y'+K[2]+' K'+K[3],comp:hex(cp)};
var pal=[.8,.6,.4,.2,0].map(function(a){return mix(c,[255,255,255],a)}).concat([.2,.4,.6,.8].map(function(a){return mix(c,[0,0,0],a)}));
o.innerHTML='<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div style="width:72px;height:72px;border-radius:16px;background:'+V.hex+';border:1px solid #cfd6e4"></div><div><div class="big">'+V.hex+'</div><div>'+V.rgb+'</div></div></div>'+
'<table><tr><th>형식</th><th>값</th></tr>'+[['HEX','hex'],['RGB','rgb'],['HSL','hsl'],['CMYK(인쇄 참고)','cmyk'],['보색','comp']].map(function(x){return '<tr><td>'+x[0]+'</td><td><button type="button" class="btn ghost" data-c="'+V[x[1]]+'" style="padding:6px 10px">'+V[x[1]]+'</button></td></tr>'}).join('')+'</table>'+
'<div style="margin-top:12px">밝은 톤 → 어두운 톤 (누르면 복사)</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:6px;margin-top:6px">'+pal.map(function(p){var h=hex(p),l=hsl(p)[2];return '<button type="button" data-c="'+h+'" title="'+h+'" style="height:44px;border:1px solid #cfd6e4;border-radius:8px;background:'+h+';color:'+(l>55?'#000':'#fff')+';font-size:10px;cursor:pointer;padding:0;overflow:hidden">'+h.slice(1)+'</button>'}).join('')+'</div>'+
'<p>글자가 잘 읽히는지는 <a href="/apps/contrast/">글자색·배경색 대비 검사기</a>, 인쇄 해상도는 <a href="/apps/printdpi/">인쇄 해상도(DPI) 계산기</a>로 확인하세요.</p>';
window._r='색상 '+V.hex+' = '+V.rgb+' · '+V.hsl+' · '+V.cmyk;}
$('out').onclick=function(e){var b=e.target.closest('[data-c]');if(b)BARO.copy(b.dataset.c);};
$('hx').addEventListener('input',calc);$('pk').addEventListener('input',function(){$('hx').value=this.value.toUpperCase();calc();});calc();""", note="CMYK 값은 화면 색(RGB)을 단순 공식으로 바꾼 참고값입니다. 실제 인쇄 색은 종이·잉크·인쇄소 색상 설정(ICC 프로파일)에 따라 달라지니 중요한 인쇄물은 인쇄소 교정본으로 확인하세요.")

APPS["romanize"] = dict(title="한글 로마자 변환기(여권 영문 이름)", desc="한글 이름을 넣으면 여권·명함에 쓰는 영문 이름(HONG GILDONG)과 많이 쓰는 성씨 표기(이 → LEE)를 보여 주고, 지명·단어는 국어의 로마자 표기법 기본 규칙(신라 → Silla, 종로 → Jongno)으로 바꿉니다.", body=r"""
<div class="field"><label>무엇을 바꾸나요?</label><div class="chips" id="md"><button type="button" class="chip" aria-pressed="true" data-m="name">사람 이름</button><button type="button" class="chip" aria-pressed="false" data-m="word">지명·단어</button></div></div>
<div class="field"><label for="tx">한글</label><input id="tx" value="홍길동"><small id="hint">성과 이름을 붙여서 넣으세요. 두 글자 성(남궁·제갈·선우·황보 등)도 알아봐요.</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var I=['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'],M=['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
var RP=['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'];
var LI={1:['',0],2:['',1],3:['k',9],4:['',2],5:['n',12],6:['',2],7:['',3],8:['',5],9:['l',0],10:['l',6],11:['l',7],12:['l',9],13:['l',16],14:['l',17],15:['',5],16:['',6],17:['',7],18:['p',9],19:['',9],20:['',10],22:['',12],23:['',14],24:['',15],25:['',16],26:['',17],27:['',-1]};
function dec(ch){var c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return null;return {i:Math.floor(c/588),m:Math.floor(c%588/28),f:c%28};}
function cap(s){return s?s.charAt(0).toUpperCase()+s.slice(1):s}
function word(w){var S=[],out='';for(var k=0;k<w.length;k++)S.push(dec(w[k])||w[k]);
var ini=S.map(function(s){return typeof s==='object'?I[s.i]:null}),fin=S.map(function(s){return typeof s==='object'?RP[s.f]:null});
for(var k=0;k<S.length;k++){var s=S[k];if(typeof s!=='object')continue;if(s.i===5)ini[k]='r';var nx=S[k+1];if(!nx||typeof nx!=='object'||!s.f)continue;var f=s.f,r=RP[f];
if(nx.i===11&&f!==21){var L=LI[f];fin[k]=L[0];ini[k+1]=L[1]<0?'':(L[1]===5?'r':I[L[1]]);if(nx.m===20&&(f===7||f===25))ini[k+1]=f===7?'j':'ch';S[k+1]=Object.assign({},nx,{i:-1});continue;}
if(nx.i===2||nx.i===6){if(r==='k')fin[k]='ng';else if(r==='t')fin[k]='n';else if(r==='p')fin[k]='m';else if(r==='l'&&nx.i===2)ini[k+1]='l';}
else if(nx.i===5){if(r==='l'||r==='n'){fin[k]='l';ini[k+1]='l';S[k+1]=Object.assign({},nx,{i:-2});}else{ini[k+1]='n';S[k+1]=Object.assign({},nx,{i:-2});if(r==='k')fin[k]='ng';else if(r==='p')fin[k]='m';else if(r==='t')fin[k]='n';}}}
for(var k=0;k<S.length;k++){var s=S[k];out+=typeof s==='object'?ini[k]+M[s.m]+fin[k]:s;}return out;}
function syl(ch){var s=dec(ch);return s?I[s.i]+M[s.m]+RP[s.f]:ch;}
var POP={'김':'KIM','이':'LEE','박':'PARK','최':'CHOI','정':'JUNG','강':'KANG','조':'CHO','윤':'YOON','장':'JANG','임':'LIM','한':'HAN','오':'OH','서':'SEO','신':'SHIN','권':'KWON','황':'HWANG','안':'AHN','송':'SONG','류':'RYU','유':'YOO','전':'JEON','홍':'HONG','고':'KO','문':'MOON','양':'YANG','손':'SON','배':'BAE','백':'BAEK','허':'HEO','남':'NAM','심':'SHIM','노':'NOH','하':'HA','곽':'KWAK','성':'SUNG','차':'CHA','주':'JOO','우':'WOO','구':'KOO','민':'MIN','나':'NA','진':'JIN','지':'JI','엄':'EOM','채':'CHAE','원':'WON','천':'CHEON','방':'BANG','공':'KONG','현':'HYUN','변':'BYUN','염':'YEOM','여':'YEO','추':'CHU','도':'DO','소':'SO','석':'SEOK','선':'SUN','설':'SEOL','마':'MA','길':'GIL','연':'YEON','위':'WI','표':'PYO','명':'MYUNG','기':'KI','반':'BAN','라':'RA','왕':'WANG','금':'KEUM','옥':'OK','육':'YOOK','인':'IN','맹':'MAENG','제':'JE','모':'MO','탁':'TAK','국':'KOOK','어':'EO','은':'EUN','편':'PYUN','용':'YONG','예':'YE','경':'KYUNG','봉':'BONG','사':'SA','부':'BOO','가':'KA','복':'BOK','태':'TAE','목':'MOK','형':'HYUNG','피':'PI','두':'DOO','감':'KAM','음':'EUM','빈':'BIN','동':'DONG','온':'ON','호':'HO','범':'BEOM','좌':'JWA','팽':'PAENG','승':'SEUNG','간':'KAN','상':'SANG','갈':'KAL','시':'SI','함':'HAM','설':'SEOL','곡':'KOK','남궁':'NAMGUNG','제갈':'JEGAL','선우':'SUNWOO','황보':'HWANGBO','독고':'DOKGO','사공':'SAGONG','서문':'SEOMUN','동방':'DONGBANG'};
var TWO=['남궁','제갈','선우','황보','독고','사공','서문','동방'],MD='name';
$('md').onclick=function(e){var b=e.target.closest('button');if(!b)return;MD=b.dataset.m;[].forEach.call($('md').children,function(c){c.setAttribute('aria-pressed',c===b)});$('tx').value=MD==='name'?'홍길동':'독립문 신라 설날 종로';$('hint').textContent=MD==='name'?'성과 이름을 붙여서 넣으세요. 두 글자 성(남궁·제갈·선우·황보 등)도 알아봐요.':'띄어쓰기 단위로 바꿔요. 받침 이어 읽기·비음화·ㄹ 소리 같은 기본 규칙을 반영해요.';calc();};
function calc(){var t=$('tx').value.replace(/\s+/g,' ').trim(),o=$('out');if(!/[가-힣]/.test(t)){o.innerHTML='한글을 넣어 주세요.';window._r='';return;}
if(MD==='name'){var n=t.replace(/\s/g,''),sl=TWO.indexOf(n.slice(0,2))>=0&&n.length>=3?2:1,sn=n.slice(0,sl),gn=n.slice(sl);
var std=sn.split('').map(syl).join('').toUpperCase(),pop=POP[sn]||std,g=gn.split('').map(syl),G=g.join('').toUpperCase(),Gh=g.length?cap(g[0])+(g.length>1?'-'+g.slice(1).join(''):''):'';
o.innerHTML='<div>'+BARO.esc(n)+' 여권식 영문 이름</div><div class="big">'+std+' '+G+'</div>'+(pop!==std?'<div>많이 쓰는 성 표기: <b>'+pop+' '+G+'</b></div>':'')+
'<table><tr><th>쓰임</th><th>표기</th></tr><tr><td>여권(성 이름, 대문자)</td><td>'+std+' '+G+(pop!==std?'<br>'+pop+' '+G:'')+'</td></tr><tr><td>명함·서명(이름 성)</td><td>'+cap(gn.split('').map(syl).join(''))+' '+cap((pop!==std?pop:std).toLowerCase())+'</td></tr><tr><td>붙임표 표기(허용)</td><td>'+cap(std.toLowerCase())+' '+Gh+'</td></tr></table>'+
'<div>💡 여권 영문 이름은 한 번 정하면 바꾸기 어려워요. 이미 여권이나 카드에 쓴 표기가 있으면 같은 표기를 쓰세요.</div>';
window._r=n+' 영문 이름: '+(pop!==std?pop:std)+' '+G;}
else{var R=t.split(' ').map(function(w){return cap(word(w))}).join(' ');
o.innerHTML='<div>'+BARO.esc(t)+'</div><div class="big">'+BARO.esc(R)+'</div><table><tr><th>한글</th><th>로마자</th></tr>'+t.split(' ').map(function(w){return '<tr><td>'+BARO.esc(w)+'</td><td>'+BARO.esc(cap(word(w)))+'</td></tr>'}).join('')+'</table>';
window._r=t+' → '+R;}
o.innerHTML+='<p>영문 자료를 만들 땐 <a href="/apps/citation/">참고문헌 표기 만들기</a>, 보도자료는 <a href="/apps/pressrelease/">보도자료 초안 만들기</a>로 이어서 보세요.</p>';}
$('tx').addEventListener('input',calc);calc();""", note="국어의 로마자 표기법의 기본 규칙을 따른 자동 변환이라 거센소리되기·된소리·사이시옷 등 예외는 반영되지 않을 수 있습니다. 여권 영문 성명은 외교부 여권안내 누리집 등 공식 안내를 확인하고, 이미 쓰고 있는 표기가 있으면 그대로 쓰는 것이 안전합니다.")

APPS["runway"] = dict(title="스타트업 현금 소진(런웨이) 계산기", desc="지금 통장 잔고, 한 달 지출, 한 달 매출과 매출 성장률을 넣으면 돈이 몇 개월 버티는지, 언제 흑자로 돌아서는지, 다음 투자·자금 조달을 언제까지 준비해야 하는지 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="cash">지금 현금 잔고(원)</label><input id="cash" inputmode="numeric" value="300,000,000"></div>
<div class="field"><label for="ex">한 달 지출(원)</label><input id="ex" inputmode="numeric" value="25,000,000"><small>인건비·임대료·서버·마케팅 등 모두</small></div></div>
<div class="row2"><div class="field"><label for="rv">한 달 매출(원)</label><input id="rv" inputmode="numeric" value="10,000,000"></div>
<div class="field"><label for="g">매출 월 성장률(%)</label><input id="g" inputmode="decimal" value="5"></div></div>
<div class="row2"><div class="field"><label for="eg">지출 월 증가율(%)</label><input id="eg" inputmode="decimal" value="0"></div>
<div class="field"><label for="lead">자금 조달 준비 기간(개월)</label><input id="lead" inputmode="numeric" value="6"><small>투자 유치·대출·정책자금 심사에 걸리는 시간</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function n(i){return BARO.num($(i).value)}
function calc(){var c=n('cash'),e=Math.max(0,n('ex')),r=Math.max(0,n('rv')),g=n('g')/100,eg=n('eg')/100,ld=Math.max(0,Math.round(n('lead'))),o=$('out');
var bal=c,out=0,be=0,low=c,rows='',t;for(t=1;t<=120;t++){var R=r*Math.pow(1+g,t-1),E=e*Math.pow(1+eg,t-1);bal+=R-E;if(!be&&R>=E)be=t;if(bal<low)low=bal;if(t<=24&&(t<=6||t%3===0))rows+='<tr><td>'+t+'개월</td><td>'+BARO.won(R)+'</td><td>'+BARO.won(E)+'</td><td>'+(bal<0?'−'+BARO.won(-bal):BARO.won(bal))+'</td></tr>';if(bal<0&&!out){out=t;break;}if(be&&t>=be&&t>=24)break;}
var flat=e>r?c/(e-r):Infinity,d=new Date(),hd;function ym(m){var x=new Date(d.getFullYear(),d.getMonth()+m,1);return x.getFullYear()+'년 '+(x.getMonth()+1)+'월';}
if(out){hd='<div class="big">약 '+(out-1)+'개월 버팀 ('+ym(out)+'쯤 바닥)</div><div>⚠️ 늦어도 '+ym(Math.max(0,out-1-ld))+'에는 자금 조달을 시작해야 해요.</div>';}
else if(be){hd='<div class="big">'+be+'개월째 흑자 전환</div><div>돈이 가장 적을 때 '+(low<0?'−':'')+BARO.won(Math.abs(low))+' 남아요.</div>';}
else hd='<div class="big">10년 넘게 버텨요</div>';
o.innerHTML='<div>지금 추세라면</div>'+hd+'<div>매출이 지금에서 늘지 않으면: '+(isFinite(flat)?'약 '+flat.toFixed(1)+'개월':'적자가 아니에요')+'</div><table><tr><th>시점</th><th>매출</th><th>지출</th><th>잔고</th></tr>'+rows+'</table>'+
'<p>본전이 되는 판매량은 <a href="/apps/bep/">손익분기점 계산기</a>, 고객 한 명의 가치는 <a href="/apps/ltv/">고객 생애가치(LTV)·CAC 계산기</a>로 이어서 보세요.</p>';
window._r=out?'우리 회사 런웨이: 약 '+(out-1)+'개월 (조달 시작 '+ym(Math.max(0,out-1-ld))+')':(be?'우리 회사: '+be+'개월째 흑자 전환 예상':'우리 회사: 10년 넘게 버팀');}
['cash','ex','rv','g','eg','lead'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="매달 같은 비율로 매출·지출이 늘어난다고 가정한 단순 예측이며, 세금·외상·투자금 유입은 넣지 않았습니다. 정책자금·보증 같은 자금 조달 제도의 이름·조건·한도는 중소벤처기업진흥공단, 신용보증기금 등 공식 기관에서 확인하세요.")

APPS["invoice"] = dict(title="거래명세서 만들기", desc="공급자·공급받는 자 정보와 품목·규격·수량·단가를 넣으면 공급가액·세액·합계가 계산된 거래명세서를 만들어 바로 인쇄하거나 PDF로 저장할 수 있습니다.", body=r"""
<div class="row2"><div class="field"><label for="sp">공급자(상호)</label><input id="sp" value="(주)바로상사"></div>
<div class="field"><label for="spn">공급자 사업자번호(선택)</label><input id="spn" value="000-00-00000"></div></div>
<div class="row2"><div class="field"><label for="by">공급받는 자</label><input id="by" value="○○상회"></div>
<div class="field"><label for="dt">거래일</label><input type="date" id="dt"></div></div>
<table style="width:100%;border-collapse:collapse" id="tbl"><thead><tr><th style="text-align:left">품목</th><th style="text-align:left">규격</th><th style="text-align:left">수량</th><th style="text-align:left">단가(원)</th></tr></thead><tbody></tbody></table>
<div class="tools-row"><button type="button" class="btn ghost" id="add">+ 품목 추가</button><button type="button" class="btn ghost" id="prt">인쇄·PDF 저장</button></div>
<div class="field" style="margin-top:14px"><label><input type="checkbox" id="vi" style="width:auto"> 단가에 부가세가 이미 들어 있음</label></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var d0=new Date();$('dt').value=d0.getFullYear()+'-'+('0'+(d0.getMonth()+1)).slice(-2)+'-'+('0'+d0.getDate()).slice(-2);
var tb=document.querySelector('#tbl tbody');function row(a,b,c,e){var tr=document.createElement('tr');tr.innerHTML='<td><input aria-label="품목" value="'+a+'"></td><td><input aria-label="규격" value="'+b+'"></td><td><input inputmode="numeric" aria-label="수량" value="'+c+'"></td><td><input inputmode="numeric" aria-label="단가" value="'+e+'"></td>';tb.appendChild(tr);tr.querySelectorAll('input').forEach(function(x){x.addEventListener('input',calc)});}
row('A4 복사용지','80g 2,500매','10','25,000');row('레이저 토너','검정','2','85,000');$('add').onclick=function(){if(tb.children.length<20)row('','','1','');};
var HT='',SUM=0;function calc(){var sup=0,vat=0,rows='',vi=$('vi').checked,i=0;
tb.querySelectorAll('tr').forEach(function(tr){var v=tr.querySelectorAll('input'),q=BARO.num(v[2].value),p=BARO.num(v[3].value);if(!v[0].value.trim()&&!p)return;i++;var amt=q*p,s=vi?Math.round(amt/1.1):Math.round(amt),t=vi?Math.round(amt)-s:Math.round(amt*0.1);sup+=s;vat+=t;
rows+='<tr><td>'+i+'</td><td>'+BARO.esc(v[0].value)+'</td><td>'+BARO.esc(v[1].value)+'</td><td>'+q.toLocaleString('ko-KR')+'</td><td>'+BARO.won(p)+'</td><td>'+BARO.won(s)+'</td><td>'+BARO.won(t)+'</td></tr>';});
SUM=sup+vat;var dt=$('dt').value.split('-');
HT='<div style="text-align:center;font-size:24px;font-weight:900;letter-spacing:.3em">거 래 명 세 서</div><div style="margin:8px 0">거래일 '+(dt.length===3?dt[0]+'년 '+(+dt[1])+'월 '+(+dt[2])+'일':'')+'<br>공급받는 자: '+BARO.esc($('by').value)+' 귀하<br>공급자: '+BARO.esc($('sp').value)+($('spn').value.trim()?' ('+BARO.esc($('spn').value)+')':'')+'</div>'+
'<table><tr><th>No</th><th>품목</th><th>규격</th><th>수량</th><th>단가</th><th>공급가액</th><th>세액</th></tr>'+rows+'<tr><td colspan="5">합계</td><td>'+BARO.won(sup)+'</td><td>'+BARO.won(vat)+'</td></tr><tr><td colspan="5"><b>합계 금액</b></td><td colspan="2"><b>'+BARO.won(SUM)+'</b></td></tr></table>';
$('out').innerHTML=HT+'<div style="margin-top:8px">인수자 확인: ____________ (인)</div><p>견적 단계라면 <a href="/apps/quote/">견적서 만들기</a>, 금액 한글 표기는 <a href="/apps/numkor/">숫자 → 한글 금액 변환기</a>, 부가세만 따로 보려면 <a href="/apps/vat/">부가세 계산기</a>를 쓰세요.</p>';
window._r='거래명세서: '+BARO.esc($('by').value)+' 앞 합계 '+BARO.won(SUM)+' (공급가액 '+BARO.won(sup)+' + 세액 '+BARO.won(vat)+')';}
['sp','spn','by','dt','vi'].forEach(function(x){$(x).addEventListener('input',calc)});calc();
$('prt').onclick=function(){var w=window.open('','_blank');if(!w){BARO.toast&&BARO.toast('팝업을 허용해 주세요');return;}w.document.write('<!DOCTYPE html><meta charset="utf-8"><title>거래명세서</title><style>body{font-family:sans-serif;max-width:760px;margin:40px auto;font-size:14px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #333;padding:6px;text-align:left}</style><body>'+HT+'<p style="margin-top:30px">인수자 확인: ____________ (인)</p></body>');w.document.close();w.focus();w.print();};""", note="거래 내역을 주고받기 위한 일반 양식 예시이며 세금계산서가 아닙니다. 세금계산서·현금영수증은 국세청 홈택스 등에서 따로 발급해야 합니다. 세액은 품목별로 10%를 반올림해 계산했습니다.")

APPS["priceup"] = dict(title="가격 인상 손익 계산기", desc="지금 판매가·원가·한 달 판매량과 올릴 가격(%)을 넣으면 손님이 얼마나 줄어도 이익이 그대로인지, 판매량이 5~30% 줄 때 이익이 어떻게 바뀌는지 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="p">지금 판매가(원)</label><input id="p" inputmode="numeric" value="10,000"></div>
<div class="field"><label for="c">하나당 원가(원)</label><input id="c" inputmode="numeric" value="6,000"><small>재료비·포장·수수료 등 팔 때마다 드는 돈</small></div></div>
<div class="row2"><div class="field"><label for="q">한 달 판매량(개)</label><input id="q" inputmode="numeric" value="1,000"></div>
<div class="field"><label for="u">가격 인상률(%)</label><input id="u" inputmode="decimal" value="10"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function n(i){return Math.max(0,BARO.num($(i).value))}
function sw(x){return x<0?'−'+BARO.won(-x):BARO.won(x)}
function calc(){var p=n('p'),c=n('c'),q=n('q'),u=BARO.num($('u').value)/100,np=Math.round(p*(1+u)),m0=p-c,m1=np-c,o=$('out');
if(m1<=0||m0<=0){o.innerHTML='판매가가 원가보다 커야 계산할 수 있어요.';window._r='';return;}if(q<=0){o.innerHTML='한 달 판매량을 넣어 주세요.';window._r='';return;}
var P0=m0*q,qn=P0/m1,drop=(1-qn/q)*100,rows='';[0,5,10,20,30].forEach(function(dr){var qq=q*(1-dr/100),pr=m1*qq-P0;rows+='<tr><td>'+dr+'% 줄면 ('+Math.round(qq).toLocaleString('ko-KR')+'개)</td><td>'+sw(m1*qq)+'</td><td>'+(pr>=0?'＋':'')+sw(pr)+'</td></tr>';});
o.innerHTML='<div>'+BARO.won(p)+' → '+BARO.won(np)+'으로 올리면</div><div class="big">'+(u>0?'판매량이 '+drop.toFixed(1)+'% 줄어도 이익 그대로':'판매량이 '+(-drop).toFixed(1)+'% 늘어야 이익 그대로')+'</div><div>지금 월 이익 '+BARO.won(P0)+' · 하나당 남는 돈 '+BARO.won(m0)+' → '+BARO.won(m1)+' · 같은 이익에 필요한 판매량 '+Math.ceil(qn).toLocaleString('ko-KR')+'개</div>'+
'<table><tr><th>판매량 변화</th><th>월 이익</th><th>지금과 차이</th></tr>'+rows+'</table>'+
'<p>할인 행사의 손익은 <a href="/apps/promo/">할인 행사 손익 계산기</a>, 메뉴 원가는 <a href="/apps/menucost/">메뉴 원가율 계산기</a>로 이어서 보세요.</p>';
window._r=(u*100).toFixed(0)+'% 가격 인상: 손님이 '+drop.toFixed(1)+'% 줄어도 이익은 그대로';}
['p','c','q','u'].forEach(function(x){$(x).addEventListener('input',calc)});calc();""", note="고정비는 그대로라고 보고 판매량에 따라 바뀌는 이익만 비교한 단순 계산입니다. 실제 손님 반응은 업종·경쟁 상황에 따라 달라지며 수익을 보장하지 않습니다.")

# ---- batch 16 (2026-12-18) ----
APPS["lossrecover"] = dict(title="손실 회복 수익률 계산기", desc="투자금과 손실률(또는 지금 평가금액)을 넣으면 본전까지 몇 % 올라야 하는지, 기대 수익률로 몇 년이 걸리는지 계산하고 손실률별 회복 수익률 표를 보여 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="a">처음 넣은 돈(원)</label><input id="a" inputmode="numeric" value="10,000,000"></div>
<div class="field"><label for="l">지금 손실률(%)</label><input id="l" inputmode="decimal" value="30"><small>지금 평가금액을 알면 아래 칸에 넣어도 돼요</small></div></div>
<div class="row2"><div class="field"><label for="v">지금 평가금액(원, 선택)</label><input id="v" inputmode="numeric" placeholder="넣으면 손실률을 자동 계산"></div>
<div class="field"><label for="r">회복 기간 가정: 연 수익률(%)</label><input id="r" inputmode="decimal" value="8"><small>예시 가정값 — 실제 수익률은 아무도 보장할 수 없어요</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function need(L){return L>=1?Infinity:(1/(1-L)-1)}
function calc(){var A=Math.max(0,BARO.num($('a').value)),V=BARO.num($('v').value),L=BARO.num($('l').value)/100,r=BARO.num($('r').value)/100,o=$('out');
if($('v').value.trim()!==''&&A>0){L=1-V/A;}
if(!(A>0)){o.innerHTML='처음 넣은 돈을 넣어 주세요.';window._r='';return;}
if(L<=0){o.innerHTML='<div class="big">손실이 없어요 🎉</div><div>평가금액이 처음 넣은 돈 이상이에요.</div>';window._r='손실 없음';return;}
if(L>=1){o.innerHTML='손실률이 100%면 회복할 원금이 남아 있지 않아요.';window._r='';return;}
var g=need(L),now=A*(1-L),yrs=r>0?Math.log(1/(1-L))/Math.log(1+r):Infinity,rows='';
[10,20,30,40,50,60,70,80,90].forEach(function(x){var gg=need(x/100);rows+='<tr'+(Math.abs(x/100-L)<1e-9?' style="background:#FFF4CC;font-weight:700"':'')+'><td>−'+x+'%</td><td>+'+(gg*100).toFixed(1)+'%</td><td>'+(r>0?(Math.log(1/(1-x/100))/Math.log(1+r)).toFixed(1)+'년':'-')+'</td></tr>';});
o.innerHTML='<div>−'+(L*100).toFixed(1)+'% 손실에서 본전까지</div><div class="big">+'+(g*100).toFixed(1)+'% 올라야 해요</div><div>지금 '+BARO.won(now)+' → 본전 '+BARO.won(A)+' (부족한 돈 '+BARO.won(A-now)+')</div><div>해마다 '+(r*100).toFixed(1)+'%씩 불어난다고 가정하면 약 <b>'+(isFinite(yrs)?yrs.toFixed(1)+'년':'계산 불가')+'</b> 걸려요.</div>'+
'<table><tr><th>손실률</th><th>본전에 필요한 상승률</th><th>연 '+(r*100).toFixed(1)+'% 가정 시 기간</th></tr>'+rows+'</table>'+
'<p>잃는 것보다 되찾기가 훨씬 어려워요. 다음엔 <a href="/apps/stoploss/">손절·익절가 계산기</a>로 미리 기준을 정하고, 추가 매수 평단은 <a href="/apps/avgprice/">물타기 평단 계산기</a>로 확인하세요.</p>';
window._r='−'+(L*100).toFixed(0)+'% 손실이면 본전까지 +'+(g*100).toFixed(1)+'% 올라야 해요';}
['a','l','v','r'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육·정보 제공용 계산기이며 투자 권유가 아닙니다. 회복 기간은 일정한 수익률을 가정한 산수일 뿐 미래 수익을 보장하지 않으며, 수수료·세금은 빠져 있습니다.")

APPS["possize"] = dict(title="투자 비중(포지션 크기) 계산기", desc="계좌 총액과 한 번에 감수할 손실 비율, 매수가·손절가를 넣으면 몇 주까지 사야 손절해도 계좌의 정해 둔 비율만 잃는지 계산합니다. 0.5%·1%·2% 기준 비교표도 함께 보여 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="ac">계좌 총액(원)</label><input id="ac" inputmode="numeric" value="10,000,000"></div>
<div class="field"><label for="rk">한 번에 감수할 손실(계좌의 %)</label><input id="rk" inputmode="decimal" value="1"><small>많은 투자 교재가 1~2% 이하를 예로 들어요</small></div></div>
<div class="row2"><div class="field"><label for="bp">매수 예정가(원)</label><input id="bp" inputmode="numeric" value="50,000"></div>
<div class="field"><label for="sp">손절가(원)</label><input id="sp" inputmode="numeric" value="46,000"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var A=BARO.num($('ac').value),R=BARO.num($('rk').value)/100,B=BARO.num($('bp').value),S=BARO.num($('sp').value),o=$('out');
if(!(A>0&&B>0)){o.innerHTML='계좌 총액과 매수 예정가를 넣어 주세요.';window._r='';return;}
if(!(S>0&&S<B)){o.innerHTML='손절가는 매수 예정가보다 낮아야 해요.';window._r='';return;}
var per=B-S,maxSh=Math.floor(A/B);function sh(rr){return Math.min(maxSh,Math.floor(A*rr/per))}
var n=sh(R),pos=n*B,loss=n*per,rows='';
[0.005,0.01,0.02].forEach(function(x){var k=sh(x);rows+='<tr><td>'+(x*100).toFixed(1)+'%</td><td>'+k.toLocaleString('ko-KR')+'주</td><td>'+BARO.won(k*B)+'</td><td>'+BARO.won(k*per)+'</td></tr>';});
o.innerHTML='<div>계좌의 '+(R*100).toFixed(1)+'%('+BARO.won(A*R)+')만 잃으려면</div><div class="big">최대 '+n.toLocaleString('ko-KR')+'주 ('+BARO.won(pos)+')</div><div>한 주당 손실 '+BARO.won(per)+' ('+(per/B*100).toFixed(1)+'%) · 손절 시 손실 '+BARO.won(loss)+' · 계좌 대비 비중 '+(pos/A*100).toFixed(1)+'%</div>'+
(n===maxSh&&A*R/per>maxSh?'<div>계좌 총액으로 살 수 있는 최대 수량에 걸렸어요.</div>':'')+(n===0?'<div>손절 폭이 커서 1주도 살 수 없어요. 손실 비율이나 손절가를 다시 보세요.</div>':'')+
'<table><tr><th>감수할 손실</th><th>수량</th><th>매수 금액</th><th>손절 시 손실</th></tr>'+rows+'</table>'+
'<p>손절가를 정하는 법은 <a href="/apps/stoploss/">손절·익절가 계산기</a>, 잃었을 때 회복이 얼마나 어려운지는 <a href="/apps/lossrecover/">손실 회복 수익률 계산기</a>에서 보세요.</p>';
window._r='계좌 '+(R*100).toFixed(1)+'% 위험 기준 최대 '+n+'주, 비중 '+(pos/A*100).toFixed(1)+'%';}
['ac','rk','bp','sp'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="위험 관리 개념을 익히기 위한 교육용 계산기이며 특정 종목의 매수·매도 권유가 아닙니다. 급락·거래 정지 때는 손절가에 팔리지 않을 수 있고, 수수료·세금은 빠져 있습니다.")

APPS["latte"] = dict(title="라떼 효과 계산기", desc="매일 무심코 쓰는 커피·배달·간식 값을 넣으면 1년·10년 동안 쓰는 돈과, 그 돈을 대신 모았을 때 쌓이는 금액을 계산합니다.", body=r"""
<div class="field"><label>자주 쓰는 지출 고르기</label><div class="chips" id="ch"></div></div>
<div class="row2"><div class="field"><label for="c">한 번에 쓰는 돈(원)</label><input id="c" inputmode="numeric" value="5,000"></div>
<div class="field"><label for="f">일주일에 몇 번</label><input id="f" inputmode="decimal" value="5"></div></div>
<div class="row2"><div class="field"><label for="y">기간(년)</label><input id="y" inputmode="numeric" value="20"></div>
<div class="field"><label for="r">모았을 때 연 수익률(%)</label><input id="r" inputmode="decimal" value="4"><small>예시 가정값 — 예금처럼 낮게 잡아 보세요</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var CH=[['☕ 카페 커피',5000,5],['🛵 배달 음식',25000,2],['🍫 편의점 간식',3000,5],['🚕 택시',12000,2],['🧋 음료',6000,3]];
$('ch').innerHTML=CH.map(function(x,i){return '<button type="button" class="chip" data-i="'+i+'" aria-pressed="'+(i===0)+'">'+x[0]+'</button>'}).join('');
var NM='카페 커피';$('ch').onclick=function(e){var b=e.target.closest('button');if(!b)return;var x=CH[+b.dataset.i];NM=x[0].replace(/^\S+\s/,'');$('c').value=x[1].toLocaleString('ko-KR');$('f').value=x[2];[].forEach.call($('ch').children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
function fv(M,i,n){return i>0?M*(Math.pow(1+i,n)-1)/i:M*n}
function calc(){var C=Math.max(0,BARO.num($('c').value)),F=Math.max(0,BARO.num($('f').value)),Y=Math.min(50,Math.max(1,Math.round(BARO.num($('y').value)))),r=BARO.num($('r').value)/100,i=r/12,o=$('out');
var yr=C*F*52,M=yr/12;if(!(yr>0)){o.innerHTML='한 번에 쓰는 돈과 횟수를 넣어 주세요.';window._r='';return;}
var tot=yr*Y,end=fv(M,i,Y*12),rows='';[1,5,10,20,30].forEach(function(k){if(k>Y&&k!==1)return;rows+='<tr><td>'+k+'년</td><td>'+BARO.won(yr*k)+'</td><td>'+BARO.won(fv(M,i,k*12))+'</td></tr>';});
o.innerHTML='<div>'+BARO.esc(NM)+' '+BARO.won(C)+' × 주 '+F+'번 = 한 달 약 '+BARO.won(M)+'</div><div class="big">'+Y+'년이면 '+BARO.won(tot)+' 지출</div><div>같은 돈을 매달 모아 연 '+(r*100).toFixed(1)+'%로 굴렸다면 <b>'+BARO.won(end)+'</b> (늘어난 돈 '+BARO.won(end-tot)+')</div>'+
'<table><tr><th>기간</th><th>쓴 돈</th><th>모았다면</th></tr>'+rows+'</table>'+
'<p>줄이기보다 “절반만” 아껴도 충분해요. 매달 아낀 돈은 <a href="/apps/splitbank/">월급 통장 쪼개기</a>로 자리를 정하고, 목표는 <a href="/apps/savegoal/">목표 금액 월 저축액 계산기</a>로 세워 보세요.</p>';
window._r=BARO.esc(NM)+' 주 '+F+'번, '+Y+'년이면 '+BARO.won(tot)+' — 모았다면 '+BARO.won(end);}
['c','f','y','r'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="매달 말에 모아 월 복리로 불어난다고 가정한 교육용 예시이며 투자 권유가 아닙니다. 수익률은 보장되지 않고 세금·수수료는 빠져 있습니다.")

APPS["lorem"] = dict(title="한글 더미 텍스트 만들기", desc="디자인 시안·홈페이지·앱 화면에 넣을 한글 임시 글(한글 로렘 입숨)을 문단 수와 문장 수, 형식(일반 글·HTML·목록)을 골라 바로 만들어 복사합니다.", body=r"""
<div class="row2"><div class="field"><label for="pn">문단 수</label><input id="pn" inputmode="numeric" value="3"></div>
<div class="field"><label for="sn">문단마다 문장 수</label><input id="sn" inputmode="numeric" value="4"></div></div>
<div class="row2"><div class="field"><label for="fm">형식</label><select id="fm"><option value="t">일반 글</option><option value="h">HTML &lt;p&gt; 태그</option><option value="l">글머리 목록</option><option value="title">제목 10개</option></select></div>
<div class="field"><label>&nbsp;</label><button type="button" class="btn ghost" id="re">🔄 다른 문장으로</button></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var S=['오늘 소개할 내용은 누구나 쉽게 따라 할 수 있는 방법입니다','작은 습관 하나가 한 해의 결과를 바꾸기도 합니다','이 문장은 화면 구성을 확인하기 위한 임시 글입니다','고객이 가장 먼저 보는 곳은 제목과 첫 문장입니다','필요한 정보만 골라 짧고 분명하게 전달합니다','다음 단계에서는 실제 사례를 함께 살펴봅니다','글자 크기와 줄 간격이 읽기 편한지 확인해 보세요','새로운 서비스는 다음 달부터 차례로 선보일 예정입니다','이용 방법은 간단하며 별도의 설치가 필요하지 않습니다','자세한 내용은 아래 안내를 참고해 주시기 바랍니다','가벼운 마음으로 시작해도 충분히 좋은 결과를 얻을 수 있습니다','봄바람이 부는 오후 작은 카페에서 새로운 계획을 세웠습니다','한 줄 요약이 있으면 바쁜 사람도 핵심을 놓치지 않습니다','사진과 글의 균형이 맞을 때 화면이 한결 정돈되어 보입니다','문의가 많았던 질문을 모아 한곳에 정리했습니다','처음 방문한 분도 길을 잃지 않도록 메뉴를 단순하게 만들었습니다','이 영역에는 나중에 실제 소개 글이 들어갑니다','숫자와 근거를 함께 보여 주면 믿음이 커집니다'];
var T=['처음 시작하는 분을 위한 안내','이번 달 새로 나온 기능','자주 묻는 질문 모음','한눈에 보는 이용 방법','우리가 일하는 방식','고객 이야기','지금 바로 시작하기','알아 두면 좋은 작은 팁','서비스 소개','함께 만드는 다음 단계'];
var E=['.','.','.','!','.'],seed=7;function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
function pick(a){return a[Math.floor(rnd()*a.length)]}
function gen(){var P=Math.min(20,Math.max(1,Math.round(BARO.num($('pn').value)))),N=Math.min(12,Math.max(1,Math.round(BARO.num($('sn').value)))),fm=$('fm').value,s0=seed,ps=[],txt;
if(fm==='title'){var tt=T.slice();for(var k=tt.length-1;k>0;k--){var j=Math.floor(rnd()*(k+1)),q=tt[k];tt[k]=tt[j];tt[j]=q;}txt=tt.join('\n');}
else{for(var p=0;p<P;p++){var ss=[],last='';for(var n=0;n<N;n++){var x=pick(S);if(x===last)x=pick(S);last=x;ss.push(x+pick(E));}ps.push(ss.join(' '));}
txt=fm==='h'?ps.map(function(x){return '<p>'+x+'</p>'}).join('\n'):fm==='l'?(ps.join(' ').match(/[^.!]+[.!]/g)||[]).map(function(x){return '- '+x.trim()}).join('\n'):ps.join('\n\n');}
seed=s0;var nc=txt.length,nn=txt.replace(/\s/g,'').length;
$('out').innerHTML='<div>'+(fm==='title'?'제목 10개':P+'문단 · 문단마다 '+N+'문장')+' · 공백 포함 '+nc.toLocaleString('ko-KR')+'자 (공백 제외 '+nn.toLocaleString('ko-KR')+'자)</div><textarea id="tx" aria-label="만든 글" readonly style="width:100%;min-height:200px;margin-top:8px">'+BARO.esc(txt)+'</textarea>'+
'<p>글자 수를 맞춰야 하면 <a href="/apps/charcount/">글자 수 세기</a>, 버튼 색이 잘 보이는지는 <a href="/apps/contrast/">글자색·배경색 대비 검사기</a>로 확인하세요.</p>';
window._r=txt;}
$('re').onclick=function(){seed=(seed*48271)%2147483647||7;gen();};['pn','sn','fm'].forEach(function(i){$(i).addEventListener('input',gen)});gen();""", note="문장은 바로앱이 직접 쓴 임시 글이라 시안·시제품에 자유롭게 쓸 수 있습니다. 실제 서비스에 내보내기 전에는 진짜 내용으로 바꾸세요.")

APPS["pdftext"] = dict(title="PDF 복사 글 줄바꿈 정리기", desc="PDF·이미지 글자 인식(OCR)에서 복사하면 줄마다 끊기는 글을 붙여 넣으면, 문단 안 줄바꿈을 합치고 겹친 띄어쓰기·쪽 번호 줄·영어 하이픈을 정리해 바로 쓸 수 있는 글로 만들어 줍니다.", body=r"""
<div class="field"><label for="src">PDF에서 복사한 글</label><textarea id="src" style="min-height:160px">2027년 사업 계획 요약
올해는 온라인 판매 비중을 높이고 고객
상담 시간을 줄이는 데 집중합니다.  이를
위해 자주 묻는 질문을 정리하고 주문
확인 문자를 자동으로 보냅니다.
3
다음 분기에는 신제품 두 가지를 선보이고
재구매 고객에게 감사 쿠폰을 보냅니다.
The new work-
flow will start in March.</textarea></div>
<div class="field"><label><input type="checkbox" id="o1" checked style="width:auto"> 문단 안 줄바꿈 합치기 (문장이 끝나지 않은 줄만)</label>
<label><input type="checkbox" id="o2" checked style="width:auto"> 여러 칸 띄어쓰기를 한 칸으로</label>
<label><input type="checkbox" id="o3" checked style="width:auto"> 숫자만 있는 줄(쪽 번호) 지우기</label>
<label><input type="checkbox" id="o4" checked style="width:auto"> 영어 줄 끝 하이픈(-) 이어 붙이기</label>
<label><input type="checkbox" id="o5" style="width:auto"> 한글은 띄어쓰기 없이 붙이기 (글자 중간에서 끊긴 PDF)</label></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function clean(t){var L=t.replace(/\r\n?/g,'\n').split('\n');
if($('o3').checked)L=L.filter(function(x){return !/^\s*[-–]?\s*\d{1,4}\s*[-–]?\s*$/.test(x)});
L=L.map(function(x){return x.replace(/[ \t\u00a0]+$/,'')});
var out=[],cur='';function flush(){if(cur!==''){out.push(cur);cur='';}}
var END=/([.!?。！？…:"”’)\]」』>]|다|요|함|됨|음)$/;
for(var i=0;i<L.length;i++){var x=L[i];
if(x.trim()===''){flush();out.push('');continue;}
if(cur===''){cur=x.replace(/^\s+/,'');}
else if($('o4').checked&&/[A-Za-z]-$/.test(cur)&&/^[a-z]/.test(x.trim())){cur=cur.slice(0,-1)+x.trim();}
else if($('o5').checked&&/[가-힣]$/.test(cur)&&/^[가-힣]/.test(x.trim())){cur+=x.trim();}
else{cur+=' '+x.trim();}
var nx=L[i+1];if(!$('o1').checked||END.test(cur)||nx===undefined||(cur.length<25&&!/[,，]$/.test(cur)&&i===0)){flush();}}
flush();var r=out.join('\n').replace(/\n{3,}/g,'\n\n');if($('o2').checked)r=r.replace(/[ \t]{2,}/g,' ');return r.trim();}
function run(){var s=$('src').value,r=clean(s),o=$('out'),a=s.split('\n').length,b=r?r.split('\n').length:0;
if(!s.trim()){o.innerHTML='정리할 글을 붙여 넣어 주세요.';window._r='';return;}
o.innerHTML='<div>'+a+'줄 → <b>'+b+'줄</b>로 정리했어요</div><textarea id="res" style="width:100%;min-height:180px;margin-top:8px">'+BARO.esc(r)+'</textarea>'+
'<p>정리한 글에서 할 일만 뽑으려면 <a href="/apps/minutes/">회의 할 일 뽑기</a>, AI에 넣기 전 전화번호 등은 <a href="/apps/mask/">개인정보 가리기</a>로 먼저 가리세요.</p>';
window._r=r;}
['src','o1','o2','o3','o4','o5'].forEach(function(i){$(i).addEventListener('input',run)});run();""", note="줄 끝 글자로 문장이 끝났는지 짐작하는 방식이라 표·목차·시처럼 줄 구분이 중요한 글은 일부 줄이 합쳐질 수 있습니다. 결과를 한 번 훑어보고 쓰세요.")

APPS["agenda"] = dict(title="회의 안건지 만들기", desc="회의 제목·시작 시간과 안건별 시간·담당자를 한 줄씩 적으면, 안건마다 시작·끝 시각이 붙은 회의 안건지(어젠다)를 만들고 총 회의 시간과 끝나는 시각을 알려 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="tt">회의 제목</label><input id="tt" value="12월 마케팅 주간 회의"></div>
<div class="field"><label for="st">시작 시각</label><input id="st" type="time" value="14:00"></div></div>
<div class="field"><label for="gl">회의 목적 (끝났을 때 정해져 있어야 할 것)</label><input id="gl" value="신제품 홍보 방법과 예산 결정"></div>
<div class="field"><label for="it">안건 — 한 줄에 하나씩 “안건 | 분 | 담당”</label><textarea id="it" style="min-height:120px">지난주 할 일 점검 | 10 | 김대리
신제품 홍보 방법 결정 | 25 | 이과장
예산 확정 | 10 | 박팀장
다음 할 일·담당 정리 | 5 | 김대리</textarea></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function hm(m){m=((m%1440)+1440)%1440;return ('0'+Math.floor(m/60)).slice(-2)+':'+('0'+m%60).slice(-2)}
function run(){var o=$('out'),t=$('st').value||'14:00',p=t.split(':'),s0=(+p[0])*60+(+p[1]||0),cur=s0,rows='',txt,items=[];
$('it').value.split('\n').forEach(function(l){if(!l.trim())return;var a=l.split('|').map(function(x){return x.trim()});var m=Math.max(0,Math.round(BARO.num(a[1]||'0')));items.push([a[0],m||5,a[2]||'']);});
if(!items.length){o.innerHTML='안건을 한 줄 이상 적어 주세요.';window._r='';return;}
txt='['+$('tt').value.trim()+']\n목적: '+$('gl').value.trim()+'\n';
items.forEach(function(x,i){var a=cur,b=cur+x[1];cur=b;rows+='<tr><td>'+(i+1)+'</td><td>'+hm(a)+'–'+hm(b)+'</td><td>'+BARO.esc(x[0])+'</td><td>'+x[1]+'분</td><td>'+BARO.esc(x[2])+'</td></tr>';txt+='\n'+(i+1)+'. '+hm(a)+'–'+hm(b)+' '+x[0]+' ('+x[1]+'분'+(x[2]?', '+x[2]:'')+')';});
var tot=cur-s0;txt+='\n\n총 '+tot+'분 · '+hm(s0)+' 시작, '+hm(cur)+' 종료\n※ 안건 자료는 회의 전날까지 공유해 주세요.';
o.innerHTML='<div>'+BARO.esc($('tt').value)+' · 안건 '+items.length+'개</div><div class="big">총 '+tot+'분, '+hm(cur)+'에 끝나요</div>'+(tot>60?'<div>⚠ 1시간이 넘어요. 정보 공유 안건은 미리 글로 돌리고 결정할 안건만 남겨 보세요.</div>':'')+
'<table><tr><th>#</th><th>시간</th><th>안건</th><th>분</th><th>담당</th></tr>'+rows+'</table><pre style="white-space:pre-wrap;font:inherit;background:#fff;border-radius:12px;padding:12px">'+BARO.esc(txt)+'</pre>'+
'<p>이 회의가 얼마짜리인지는 <a href="/apps/meetcost/">회의 비용 계산기</a>, 끝난 뒤 할 일은 <a href="/apps/minutes/">회의 할 일 뽑기</a>로 정리하세요.</p>';
window._r=txt;}
['tt','st','gl','it'].forEach(function(i){$(i).addEventListener('input',run)});run();""", note="입력한 회의 내용은 이 기기 안에서만 쓰이며 저장되지 않습니다. 분 칸을 비우면 5분으로 잡습니다.")

APPS["imgcrop"] = dict(title="사진 비율 맞춰 자르기", desc="사진을 고르고 인스타 피드(4:5·1:1), 릴스·쇼츠(9:16), 유튜브 썸네일(16:9) 같은 비율을 누르면 가운데·위·아래 기준으로 잘라 올리기 좋은 크기로 바로 내려받게 해 줍니다.", body=r"""
<div class="field"><label for="f">사진 파일</label><input id="f" type="file" accept="image/*"><small>고르기 전에는 예시 이미지로 보여 드려요. 사진은 서버로 보내지 않아요.</small></div>
<div class="field"><label>비율</label><div class="chips" id="rt"></div></div>
<div class="field"><label for="ps">자를 기준</label><select id="ps"><option value="0.5">가운데</option><option value="0">위쪽(왼쪽)</option><option value="1">아래쪽(오른쪽)</option></select></div>
<div class="result" id="out" aria-live="polite">예시 이미지를 준비하는 중…</div>""", js=r"""
var RT=[['인스타 피드 4:5',1080,1350],['정사각형 1:1',1080,1080],['릴스·쇼츠 9:16',1080,1920],['유튜브 썸네일 16:9',1280,720],['세로 3:4',1080,1440],['링크 미리보기 1.91:1',1200,628]],K=0,IM=null,NM='예시 이미지',U=null;
$('rt').innerHTML=RT.map(function(x,i){return '<button type="button" class="chip" data-i="'+i+'" aria-pressed="'+(i===0)+'">'+x[0]+'</button>'}).join('');
$('rt').onclick=function(e){var b=e.target.closest('button');if(!b)return;K=+b.dataset.i;[].forEach.call($('rt').children,function(c){c.setAttribute('aria-pressed',c===b)});run();};
function load(blob){var u=URL.createObjectURL(blob),im=new Image();im.onload=function(){IM=im;run()};im.onerror=function(){$('out').innerHTML='이 파일은 이미지로 열 수 없어요. JPG·PNG·WebP 파일을 골라 주세요.';window._r=''};im.src=u}
function sample(){var c=document.createElement('canvas');c.width=1600;c.height=1000;var x=c.getContext('2d'),g=x.createLinearGradient(0,0,1600,0);g.addColorStop(0,'#0F2347');g.addColorStop(1,'#E5B324');x.fillStyle=g;x.fillRect(0,0,1600,1000);x.fillStyle='#fff';x.font='bold 90px sans-serif';x.textAlign='center';x.fillText('BARO APP',800,470);x.font='48px sans-serif';x.fillText('가운데를 기준으로 잘라요',800,560);c.toBlob(function(b){if(!IM)load(b)},'image/png')}
function run(){if(!IM)return;var W0=IM.naturalWidth,H0=IM.naturalHeight,r=RT[K],R=r[1]/r[2],pos=+$('ps').value,sx=0,sy=0,cw=W0,ch=H0;
if(W0/H0>R){cw=Math.round(H0*R);sx=Math.round((W0-cw)*pos);}else{ch=Math.round(W0/R);sy=Math.round((H0-ch)*pos);}
var c=document.createElement('canvas');c.width=r[1];c.height=r[2];var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,r[1],r[2]);x.imageSmoothingQuality='high';x.drawImage(IM,sx,sy,cw,ch,0,0,r[1],r[2]);
c.toBlob(function(b){if(!b)return;if(U)URL.revokeObjectURL(U);U=URL.createObjectURL(b);var fn=NM.replace(/\.[^.]+$/,'')+'_'+r[1]+'x'+r[2]+'.jpg',up=cw<r[1];
$('out').innerHTML='<div>'+BARO.esc(NM)+' '+W0+'×'+H0+'px에서 '+cw+'×'+ch+'px 부분을 잘라</div><div class="big">'+r[0]+' · '+r[1]+'×'+r[2]+'px</div>'+(up?'<div>⚠ 원본이 작아 확대했어요. 화질이 흐릴 수 있어요.</div>':'')+
'<p style="margin:12px 0"><a class="btn navy" href="'+U+'" download="'+BARO.esc(fn)+'">⬇ 자른 사진 내려받기</a></p><img src="'+U+'" alt="자른 사진 미리보기" style="max-width:100%;max-height:420px;height:auto;border-radius:10px;display:block">'+
'<p>용량을 더 줄이려면 <a href="/apps/imgshrink/">이미지 용량 줄이기</a>, 내 이름을 넣으려면 <a href="/apps/watermark/">사진 워터마크 넣기</a>로 이어서 쓰세요.</p>';
window._r='사진을 '+r[0]+'('+r[1]+'×'+r[2]+'px)로 1초 만에 잘랐어요, 설치 없이 브라우저에서';},'image/jpeg',0.9)}
$('f').addEventListener('change',function(){var fl=this.files&&this.files[0];if(!fl)return;NM=fl.name;IM=null;$('out').innerHTML='이미지를 여는 중…';load(fl)});$('ps').addEventListener('change',run);sample();""", note="사진은 브라우저 안에서만 잘리고 서버로 올라가지 않습니다. 플랫폼별 권장 크기는 바뀔 수 있으니 올리기 전 각 서비스 안내를 확인하세요. 남의 사진은 저작권자의 허락을 받고 쓰세요.")

APPS["watermark"] = dict(title="사진 워터마크 넣기", desc="사진을 고르고 이름·계정·주소 같은 글자를 적으면 오른쪽 아래·가운데·바둑판 반복 위치에 반투명 워터마크를 넣어 바로 내려받게 해 줍니다. 상품 사진·작품 무단 도용을 줄이는 데 씁니다.", body=r"""
<div class="field"><label for="f">사진 파일</label><input id="f" type="file" accept="image/*"><small>고르기 전에는 예시 이미지로 보여 드려요. 사진은 서버로 보내지 않아요.</small></div>
<div class="row2"><div class="field"><label for="tx">워터마크 글자</label><input id="tx" value="© 바로상회 @baro_shop"></div>
<div class="field"><label for="ps">위치</label><select id="ps"><option value="br">오른쪽 아래</option><option value="c">가운데</option><option value="tile">바둑판 반복(도용 방지용)</option></select></div></div>
<div class="row2"><div class="field"><label for="op">진하기 <b id="opv">45</b>%</label><input id="op" type="range" min="10" max="90" step="5" value="45" style="padding:0"></div>
<div class="field"><label for="sz">글자 크기 <b id="szv">4</b>% (사진 가로 대비)</label><input id="sz" type="range" min="2" max="10" step="0.5" value="4" style="padding:0"></div></div>
<div class="field"><label for="cl">글자색</label><select id="cl"><option value="255,255,255">흰색</option><option value="0,0,0">검은색</option><option value="229,179,36">금색</option></select></div>
<div class="result" id="out" aria-live="polite">예시 이미지를 준비하는 중…</div>""", js=r"""
var IM=null,NM='예시 이미지',U=null,TM=null;
function load(blob){var u=URL.createObjectURL(blob),im=new Image();im.onload=function(){IM=im;run()};im.onerror=function(){$('out').innerHTML='이 파일은 이미지로 열 수 없어요. JPG·PNG·WebP 파일을 골라 주세요.';window._r=''};im.src=u}
function sample(){var c=document.createElement('canvas');c.width=1200;c.height=1200;var x=c.getContext('2d');x.fillStyle='#F4EBDD';x.fillRect(0,0,1200,1200);x.fillStyle='#C8553D';x.beginPath();x.arc(600,560,300,0,7);x.fill();x.fillStyle='#0F2347';x.font='bold 70px sans-serif';x.textAlign='center';x.fillText('상품 사진 예시',600,1020);c.toBlob(function(b){if(!IM)load(b)},'image/png')}
function run(){if(!IM)return;var W=IM.naturalWidth,H=IM.naturalHeight,t=$('tx').value.trim()||'©',op=+$('op').value/100,fs=Math.max(10,Math.round(W*(+$('sz').value)/100)),ps=$('ps').value,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
x.drawImage(IM,0,0);x.font='bold '+fs+'px sans-serif';x.fillStyle='rgba('+$('cl').value+','+op+')';x.strokeStyle='rgba(0,0,0,'+(op*0.35)+')';x.lineWidth=Math.max(1,fs/18);x.textBaseline='middle';
var tw=x.measureText(t).width,m=Math.round(fs*0.8);
function put(px,py){x.strokeText(t,px,py);x.fillText(t,px,py);}
if(ps==='br'){x.textAlign='right';put(W-m,H-m);}
else if(ps==='c'){x.textAlign='center';put(W/2,H/2);}
else{x.save();x.translate(W/2,H/2);x.rotate(-Math.PI/6);x.textAlign='center';var gx=tw+fs*2,gy=fs*4,R=Math.sqrt(W*W+H*H)/2;for(var yy=-R;yy<=R;yy+=gy){for(var xx=-R;xx<=R;xx+=gx){put(xx+((Math.round(yy/gy)%2)?gx/2:0),yy);}}x.restore();}
c.toBlob(function(b){if(!b)return;if(U)URL.revokeObjectURL(U);U=URL.createObjectURL(b);var fn=NM.replace(/\.[^.]+$/,'')+'_wm.jpg';
$('out').innerHTML='<div>'+BARO.esc(NM)+' · '+W+'×'+H+'px</div><div class="big">“'+BARO.esc(t)+'” 넣기 완료</div><div>위치 '+$('ps').selectedOptions[0].textContent+' · 진하기 '+Math.round(op*100)+'% · 글자 '+fs+'px</div>'+
'<p style="margin:12px 0"><a class="btn navy" href="'+U+'" download="'+BARO.esc(fn)+'">⬇ 워터마크 사진 내려받기</a></p><img src="'+U+'" alt="워터마크 넣은 사진 미리보기" style="max-width:100%;max-height:420px;height:auto;border-radius:10px;display:block">'+
'<p>올릴 비율로 자르려면 <a href="/apps/imgcrop/">사진 비율 맞춰 자르기</a>, 용량은 <a href="/apps/imgshrink/">이미지 용량 줄이기</a>로 맞추세요.</p>';
window._r='사진에 워터마크 “'+t+'”를 1분 만에 넣었어요, 설치 없이 브라우저에서';},'image/jpeg',0.92)}
function later(){clearTimeout(TM);TM=setTimeout(run,150)}
$('f').addEventListener('change',function(){var fl=this.files&&this.files[0];if(!fl)return;NM=fl.name;IM=null;$('out').innerHTML='이미지를 여는 중…';load(fl)});
$('op').addEventListener('input',function(){$('opv').textContent=this.value;later()});$('sz').addEventListener('input',function(){$('szv').textContent=this.value;later()});['tx','ps','cl'].forEach(function(i){$(i).addEventListener('input',later)});sample();""", note="사진은 브라우저 안에서만 처리되고 서버로 올라가지 않습니다. 워터마크는 도용을 어렵게 할 뿐 완전히 막지는 못하며, 저작권 보호 여부는 별개로 판단됩니다.")

APPS["taxcal"] = dict(title="사업자 세금 신고 달력", desc="개인 일반·간이·면세사업자 또는 법인(12월 결산)과 직원 유무를 고르면 앞으로 12개월의 부가가치세·종합소득세·법인세·원천세 등 주요 신고·납부 기한을 날짜순으로 보여 주고 다음 마감까지 남은 날을 알려 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="tp">사업자 유형</label><select id="tp"><option value="g">개인 일반과세자</option><option value="s">개인 간이과세자</option><option value="m">개인 면세사업자</option><option value="c">법인 (12월 결산)</option></select></div>
<div class="field"><label for="bd">기준 날짜</label><input id="bd" type="date"></div></div>
<div class="field"><label><input type="checkbox" id="em" checked style="width:auto"> 직원(또는 3.3% 떼고 주는 프리랜서)에게 돈을 줘요 — 원천세 포함</label>
<label><input type="checkbox" id="hf" style="width:auto"> 원천세 반기별 납부 승인을 받았어요</label></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
var t0=new Date();t0.setHours(12,0,0,0);$('bd').value=iso(t0);
function L(tp,em,hf){var a=[];
if(tp==='g'){a.push([1,25,'부가가치세 확정신고·납부 (지난해 7~12월분)']);a.push([7,25,'부가가치세 확정신고·납부 (1~6월분)']);a.push([4,25,'부가가치세 예정고지 납부 (고지서를 받은 경우)']);a.push([10,25,'부가가치세 예정고지 납부 (고지서를 받은 경우)']);}
if(tp==='s'){a.push([1,25,'부가가치세 신고·납부 (간이과세자, 지난해 1년분)']);a.push([7,25,'부가가치세 예정부과 납부 (고지서를 받은 경우)']);}
if(tp==='m'){a.push([2,10,'사업장현황신고 (면세사업자, 지난해분)']);}
if(tp==='c'){a.push([1,25,'부가가치세 확정신고·납부 (지난해 10~12월분)']);a.push([4,25,'부가가치세 예정신고·납부 (1~3월분)']);a.push([7,25,'부가가치세 확정신고·납부 (4~6월분)']);a.push([10,25,'부가가치세 예정신고·납부 (7~9월분)']);a.push([3,31,'법인세 신고·납부 (12월 결산 법인)']);a.push([4,30,'법인지방소득세 신고·납부']);}
else{a.push([5,31,'종합소득세·개인지방소득세 신고·납부 (성실신고확인 대상은 6월 30일)']);}
if(em){if(hf){a.push([1,10,'원천세 신고·납부 (반기 납부: 지난해 7~12월분)']);a.push([7,10,'원천세 신고·납부 (반기 납부: 1~6월분)']);}else{for(var m=1;m<=12;m++)a.push([m,10,'원천세 신고·납부 (지난달 지급분)']);}
a.push([3,10,'근로·퇴직·사업소득 지급명세서 제출 (지난해분)']);}
return a;}
function shift(d){var w=d.getDay(),s=w===6?2:w===0?1:0;var e=new Date(d);e.setDate(e.getDate()+s);return [e,s]}
var WD='일월화수목금토';
function run(){var b=new Date(($('bd').value||iso(t0))+'T12:00:00'),o=$('out');if(isNaN(b)){b=new Date(t0)}
var end=new Date(b);end.setFullYear(end.getFullYear()+1);var ev=[];
L($('tp').value,$('em').checked,$('hf').checked).forEach(function(x){[b.getFullYear(),b.getFullYear()+1].forEach(function(y){var d=new Date(y,x[0]-1,x[1],12),sd=shift(d);if(sd[0]>=b&&sd[0]<end)ev.push([sd[0],x[2],sd[1]]);});});
ev.sort(function(p,q){return p[0]-q[0]});if(!ev.length){o.innerHTML='표시할 일정이 없어요.';window._r='';return;}
var f=ev[0],dd=Math.round((f[0]-b)/864e5),rows='';
ev.forEach(function(e){var k=Math.round((e[0]-b)/864e5);rows+='<tr><td>'+(e[0].getMonth()+1)+'/'+e[0].getDate()+'('+WD[e[0].getDay()]+')'+(e[2]?'*':'')+'</td><td>'+e[1]+'</td><td>D-'+k+'</td></tr>';});
o.innerHTML='<div>다음 마감</div><div class="big">'+(dd===0?'오늘':'D-'+dd)+' · '+f[0].getFullYear()+'년 '+(f[0].getMonth()+1)+'월 '+f[0].getDate()+'일</div><div>'+f[1]+'</div>'+
'<table><tr><th>날짜</th><th>할 일</th><th>남은 날</th></tr>'+rows+'</table><div><small>* 기한이 토·일요일이라 다음 월요일로 옮겨 표시했어요. 공휴일은 반영하지 않았어요.</small></div>'+
'<p>원천세 낼 돈은 <a href="/apps/freelance33/">프리랜서 3.3% 계산기</a>, 5월 종합소득세는 <a href="/apps/incometax/">종합소득세 계산기</a>로 미리 가늠해 보세요.</p>';
window._r='다음 세금 마감 '+(dd===0?'오늘':'D-'+dd)+': '+(f[0].getMonth()+1)+'월 '+f[0].getDate()+'일 '+f[1];}
['tp','bd','em','hf'].forEach(function(i){$(i).addEventListener('input',run)});run();""", note="일반적인 법정 기한을 정리한 안내용 달력이며 세무 자문이 아닙니다. 공휴일·기한 연장·업종·결산월에 따라 날짜가 달라질 수 있으니 국세청 홈택스와 세무 전문가에게 꼭 확인하세요.")

APPS["jobpost"] = dict(title="채용 공고 만들기", desc="가게·회사 이름, 모집 직무, 근무 요일·시간, 급여, 하는 일, 지원 방법을 채우면 구인 사이트·당근·SNS에 바로 올릴 수 있는 채용 공고 글을 만들고, 빠진 필수 항목과 피해야 할 표현을 점검해 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="co">가게·회사 이름</label><input id="co" value="바로베이커리 성수점"></div>
<div class="field"><label for="jb">모집 직무</label><input id="jb" value="매장 판매·포장 직원"></div></div>
<div class="row2"><div class="field"><label for="ty">고용 형태</label><select id="ty"><option>아르바이트</option><option>정규직</option><option>계약직</option><option>파트타임(단시간)</option></select></div>
<div class="field"><label for="nn">모집 인원</label><input id="nn" value="1명"></div></div>
<div class="row2"><div class="field"><label for="wh">근무 요일·시간</label><input id="wh" value="주 5일(월~금) 10:00~16:00, 휴게 30분"></div>
<div class="field"><label for="pl">근무지</label><input id="pl" value="서울 성동구 성수동 (성수역 3번 출구 도보 5분)"></div></div>
<div class="row2"><div class="field"><label for="pt">급여 형태</label><select id="pt"><option>시급</option><option>월급</option><option>연봉</option><option>면접 후 협의</option></select></div>
<div class="field"><label for="pa">급여 금액(원)</label><input id="pa" inputmode="numeric" value="12,000"></div></div>
<div class="field"><label for="dt">하는 일 (한 줄에 하나)</label><textarea id="dt" style="min-height:80px">빵 진열·판매·계산
포장 및 매장 정리</textarea></div>
<div class="field"><label for="pf">우대 사항 (한 줄에 하나, 선택)</label><textarea id="pf" style="min-height:60px">카페·베이커리 근무 경험
6개월 이상 근무 가능</textarea></div>
<div class="row2"><div class="field"><label for="ap">지원 방법</label><input id="ap" value="문자로 이름·연락처·가능한 요일 보내기 010-0000-0000"></div>
<div class="field"><label for="dl">마감</label><input id="dl" value="채용 시 마감"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var BAD=[[/(남자|여자|남성|여성)\s*(만|우대|환영|구함|직원)/,'성별을 정하거나 우대하는 표현'],[/(\d{2})\s*(세|살)\s*(이하|미만|까지)|\d0\s*대\s*(만|우대|환영|구함|직원|여성|남성|여자|남자)|나이\s*제한|젊은/,'나이를 제한하는 표현'],[/외모|용모\s*단정|키\s*\d|몸무게/,'외모·신체 조건 표현'],[/결혼|미혼|기혼|출산/,'혼인·출산 관련 표현'],[/고향|출신\s*지역/,'출신 지역 표현']];
function v(i){return $(i).value.trim()}
function lines(i){return $(i).value.split('\n').map(function(x){return x.trim()}).filter(Boolean)}
function run(){var o=$('out'),pt=$('pt').value,pa=BARO.num($('pa').value),pay=pt==='면접 후 협의'?'면접 후 협의':pt+' '+(pa>0?pa.toLocaleString('ko-KR')+'원':'(금액 입력)');
var T='['+v('co')+'] '+v('jb')+' 모집 ('+$('ty').value+')\n\n■ 모집 직무: '+v('jb')+' / '+v('nn')+'\n■ 고용 형태: '+$('ty').value+'\n■ 근무 요일·시간: '+v('wh')+'\n■ 근무지: '+v('pl')+'\n■ 급여: '+pay+'\n\n■ 하는 일\n'+lines('dt').map(function(x){return '- '+x}).join('\n')+
(lines('pf').length?'\n\n■ 우대 사항\n'+lines('pf').map(function(x){return '- '+x}).join('\n'):'')+'\n\n■ 지원 방법: '+v('ap')+'\n■ 마감: '+v('dl')+'\n\n※ 제출하신 개인정보는 채용 목적으로만 쓰고 채용이 끝나면 파기합니다.';
var miss=[];[['jb','모집 직무'],['wh','근무 요일·시간'],['pl','근무지'],['ap','지원 방법']].forEach(function(x){if(!v(x[0]))miss.push(x[1]);});if(pt!=='면접 후 협의'&&!(pa>0))miss.push('급여 금액');if(!lines('dt').length)miss.push('하는 일');
var all=[v('co'),v('jb'),v('wh'),v('pl'),$('dt').value,$('pf').value,v('ap')].join(' '),bad=BAD.filter(function(b){return b[0].test(all)}).map(function(b){return b[1]});
var ok=!miss.length&&!bad.length;
o.innerHTML='<div class="big">'+(ok?'✅ 필수 항목을 모두 갖췄어요':'⚠ 점검할 곳 '+(miss.length+bad.length)+'개')+'</div>'+(miss.length?'<div>빠진 항목: '+miss.join(', ')+'</div>':'')+(bad.length?'<div>피해야 할 표현: '+bad.join(', ')+' — 채용 차별로 문제가 될 수 있어요</div>':'')+
(pt==='시급'?'<div>시급이 올해 최저임금 이상인지 꼭 확인하세요 → <a href="/apps/weeklypay/">주휴수당·월급 계산기</a></div>':'')+
'<pre style="white-space:pre-wrap;word-break:keep-all;background:#fff;border-radius:12px;padding:16px;font:inherit;line-height:1.7">'+BARO.esc(T)+'</pre>'+
'<p>채용이 정해지면 <a href="/apps/contract/">근로계약서 초안 만들기</a>, 실제 인건비는 <a href="/apps/hirecost/">직원 1명 인건비 계산기</a>로 확인하세요.</p>';
window._r=T;}
['co','jb','ty','nn','wh','pl','pt','pa','dt','pf','ap','dl'].forEach(function(i){$(i).addEventListener('input',run)});run();""", note="일반적인 채용 공고 예시와 점검 항목입니다. 최저임금·채용 관련 법령과 고용 지원 제도는 고용노동부·고용24 등 공식 기관 안내로 확인하세요. 표현 점검은 일부 단어만 살피므로 모든 위험을 잡아내지는 못합니다.")

APPS["returns"] = dict(title="반품 사유 분석기", desc="쇼핑몰·스마트스토어 반품·교환 사유를 붙여 넣으면 사이즈·품질·배송·설명과 다름·단순 변심 등으로 자동 분류해 많은 순서대로 보여 주고, 사유별로 상세페이지·포장·안내에서 바로 고칠 점을 알려 줍니다.", body=r"""
<div class="field"><label for="rt">반품·교환 사유(한 줄에 하나, 엑셀에서 열 하나를 복사해 붙여 넣어도 됩니다)</label>
<textarea id="rt" rows="9">사이즈가 작아요
생각보다 색이 달라요
배송이 너무 늦었어요
박음질이 터져서 왔어요
단순 변심
사진이랑 너무 달라요
한 치수 크게 주문할걸
포장이 찢어져서 왔어요</textarea></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var C=[['사이즈·핏',/사이즈|치수|작아|커요|크다|작다|핏|길이|품이|발볼|맞지/,'상세페이지에 실측표(cm)와 모델 키·착용 사이즈를 넣고, \"평소보다 한 치수 크게\" 같은 안내를 첫 화면에 둡니다.'],
['설명·사진과 다름',/사진|색|색상|달라|다름|화면|실물|재질이 다|설명/,'자연광 실물 사진과 색상 차이 안내를 추가하고, 재질·두께를 숫자와 함께 적습니다.'],
['품질·불량',/불량|터져|찢|하자|고장|파손|깨|얼룩|냄새|올이|박음질|작동/,'출고 전 검수 체크리스트를 만들고, 불량 많은 입고분(로트)을 따로 표시해 거래처와 협의합니다.'],
['배송',/배송|늦|지연|택배|분실|오배송|다른 상품/,'출고 마감 시간과 예상 도착일을 상품 상단에 적고, 지연 시 먼저 문자로 알립니다.'],
['포장',/포장|박스|구겨|눌려|뽁뽁이|완충/,'완충재를 늘리고 파손 잦은 상품은 이중 포장으로 바꿉니다.'],
['단순 변심·가격',/변심|마음|필요 없|가격|더 싸|중복 주문|실수/,'구매 전 비교표·사용 장면 영상을 넣고, 장바구니에서 중복 주문 알림을 켭니다.']];
function run(){var L=rt.value.split(/\n+/).map(function(s){return s.trim()}).filter(Boolean),cnt={},etc=[];C.forEach(function(c){cnt[c[0]]=0});
L.forEach(function(s){var hit=C.filter(function(c){return c[1].test(s)});if(hit.length)hit.forEach(function(c){cnt[c[0]]++});else etc.push(s)});
var tot=L.length,rows=C.slice().sort(function(a,b){return cnt[b[0]]-cnt[a[0]]}).filter(function(c){return cnt[c[0]]});
out.innerHTML=tot?'<div>사유 '+tot+'건 분석</div><div class="big">1위: '+(rows[0]?rows[0][0]+' '+Math.round(cnt[rows[0][0]]/tot*100)+'%':'분류 안 됨')+'</div>'+
'<table><tr><th>사유</th><th>건수</th><th>바로 고칠 점</th></tr>'+rows.map(function(c){return '<tr><td>'+c[0]+'</td><td>'+cnt[c[0]]+'</td><td>'+c[2]+'</td></tr>'}).join('')+'</table>'+
(etc.length?'<p>분류 안 된 사유 '+etc.length+'건: '+etc.slice(0,5).map(BARO.esc).join(' / ')+'</p>':'')+'<p>한 사유에 여러 분류가 함께 잡히면 각각 셉니다. 매달 같은 방법으로 세면 개선 효과를 비교할 수 있어요.</p>':'<div>사유를 붙여 넣어 주세요.</div>';
window._r=rows.map(function(c){return c[0]+' '+cnt[c[0]]+'건'}).join(', ');}
rt.addEventListener('input',run);run();""", note="키워드로 나누는 간단한 분류입니다. 실제 반품 처리·환불은 전자상거래법과 각 판매처 정책을 따르세요.")

APPS["windmill"] = dict(title="예금 풍차돌리기 계산기", desc="매달 같은 금액으로 새 예금을 하나씩 들면(풍차돌리기) 언제부터 매달 만기가 돌아오는지, 이자는 모두 얼마인지 계산하고 같은 돈을 적금에 넣었을 때와 비교합니다.", body=r"""
<div class="row2"><div class="field"><label for="m">매달 새로 넣을 예금(원)</label><input id="m" inputmode="numeric" value="1,000,000"></div>
<div class="field"><label for="n">몇 달 동안 새 예금을 들까(개월)</label><input id="n" inputmode="numeric" value="12"></div></div>
<div class="row2"><div class="field"><label for="t">예금 하나의 기간</label><select id="t"><option value="6">6개월</option><option value="12" selected>12개월</option><option value="24">24개월</option></select></div>
<div class="field"><label for="r">연 금리(%)</label><input id="r" inputmode="decimal" value="3.5"><small>예시 가정값 — 가입할 상품의 금리로 바꿔 넣으세요</small></div></div>
<div class="field"><label><input type="checkbox" id="tax" style="width:auto" checked> 이자소득세 15.4% 빼고 보기</label></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var M=Math.max(0,BARO.num($('m').value)),N=Math.min(60,Math.max(1,Math.round(BARO.num($('n').value)))),T=+$('t').value,r=BARO.num($('r').value)/100,tx=$('tax').checked,k=tx?(1-0.154):1,o=$('out');
if(!(M>0)){o.innerHTML='매달 넣을 금액을 넣어 주세요.';window._r='';return;}
var each=M*r*T/12*k,I=each*N,P=M*N,rows='';
for(var i=1;i<=N;i++){rows+='<tr><td>'+i+'개월째</td><td>'+(i+T)+'개월째</td><td>'+BARO.won(M+each)+'</td></tr>';}
var sav=M*r/12*N*(N+1)/2*k;
o.innerHTML='<div>매달 '+BARO.won(M)+'씩 '+N+'개월 동안 '+T+'개월짜리 예금을 하나씩</div><div class="big">이자 '+BARO.won(I)+(tx?' (세후)':' (세전)')+'</div>'+
'<div>넣은 돈 '+BARO.won(P)+' · 예금 하나당 이자 '+BARO.won(each)+'</div><div><b>'+(T+1)+'개월째부터 '+(N+T)+'개월째까지</b> 매달 '+BARO.won(M+each)+'씩 만기가 돌아와요.</div>'+
'<div style="margin-top:6px">같은 돈을 '+N+'개월 적금(매달 '+BARO.won(M)+')에 넣었다면 이자 약 '+BARO.won(sav)+' — 풍차돌리기는 돈이 더 오래 묶이는 대신 이자가 '+BARO.won(I-sav)+' 더 많아요.</div>'+
'<table><tr><th>가입</th><th>만기</th><th>만기에 받는 돈</th></tr>'+rows+'</table>'+
'<p>매달 넣을 돈부터 정하려면 <a href="/apps/splitbank/">월급 통장 쪼개기</a>, 예금·적금 이자만 따로 보려면 <a href="/apps/savings/">적금 vs 예금 비교</a>를 쓰세요.</p>';
window._r='매달 '+BARO.won(M)+'씩 '+N+'개월 예금 풍차돌리기 → 이자 '+BARO.won(I)+(tx?'(세후)':'(세전)')+', '+(T+1)+'개월째부터 매달 만기';}
['m','n','t','r','tax'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육·정보 제공용 계산기이며 특정 금융상품 가입 권유가 아닙니다. 예금마다 만기에 이자를 한 번에 주는 단리 방식을 가정했고, 실제 금리·이자 계산 방식·중도해지 이율·세금우대 여부는 상품마다 다르니 가입 전 금융사 안내를 확인하세요.")

APPS["gold"] = dict(title="금 한 돈 값 계산기", desc="오늘 금 시세(1돈 또는 1g 가격)를 넣고 무게와 순도(24K·18K·14K)를 고르면 돌반지·골드바·금목걸이가 얼마인지 계산하고 돈·g·냥·온스 단위를 서로 바꿔 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="pr">순금(24K) 기준 시세(원)</label><input id="pr" inputmode="numeric" value="500,000"><small>예시 값이에요 — 오늘 금거래소·금은방 고시 시세로 바꿔 넣으세요</small></div>
<div class="field"><label for="pu">시세 단위</label><select id="pu"><option value="3.75">1돈(3.75g)당</option><option value="1">1g당</option></select></div></div>
<div class="field"><label>자주 찾는 무게</label><div class="chips" id="ch"></div></div>
<div class="row2"><div class="field"><label for="w">무게</label><input id="w" inputmode="decimal" value="1"></div>
<div class="field"><label for="wu">무게 단위</label><select id="wu"><option value="3.75">돈</option><option value="1">g</option><option value="37.5">냥(10돈)</option><option value="31.1035">트로이온스(oz)</option></select></div></div>
<div class="row2"><div class="field"><label for="k">순도</label><select id="k"><option value="1">24K 순금</option><option value="0.75">18K (75%)</option><option value="0.585">14K (58.5%)</option></select></div>
<div class="field"><label for="dc">팔 때 빠지는 비율(%, 선택)</label><input id="dc" inputmode="decimal" value="0"><small>가게마다 달라요. 모르면 0으로 두세요</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var CH=[['돌반지 1돈',1,'3.75'],['반 돈',0.5,'3.75'],['한 냥(10돈)',1,'37.5'],['골드바 10g',10,'1'],['골드바 100g',100,'1'],['1온스',1,'31.1035']];
$('ch').innerHTML=CH.map(function(x,i){return '<button type="button" class="chip" data-i="'+i+'" aria-pressed="'+(i===0)+'">'+x[0]+'</button>'}).join('');
$('ch').onclick=function(e){var b=e.target.closest('button');if(!b)return;var x=CH[+b.dataset.i];$('w').value=x[1];$('wu').value=x[2];[].forEach.call($('ch').children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
function f(n,d){return (+n.toFixed(d)).toLocaleString('ko-KR')}
function calc(){var P=BARO.num($('pr').value),pu=+$('pu').value,W=Math.max(0,BARO.num($('w').value)),wu=+$('wu').value,K=+$('k').value,dc=Math.min(100,Math.max(0,BARO.num($('dc').value)))/100,o=$('out');
if(!(P>0&&W>0)){o.innerHTML='시세와 무게를 넣어 주세요.';window._r='';return;}
var g=W*wu,ppg=P/pu,v=g*ppg*K,s=v*(1-dc),kn=$('k').selectedOptions[0].textContent,rows='';
[['24K 순금',1],['18K',0.75],['14K',0.585]].forEach(function(x){rows+='<tr'+(x[1]===K?' style="background:#FFF4CC;font-weight:700"':'')+'><td>'+x[0]+'</td><td>'+BARO.won(g*ppg*x[1])+'</td></tr>';});
o.innerHTML='<div>'+f(g,2)+'g = '+f(g/3.75,3)+'돈 = '+f(g/37.5,4)+'냥 = '+f(g/31.1035,4)+'oz · '+BARO.esc(kn)+'</div><div class="big">약 '+BARO.won(v)+'</div>'+
'<div>순금 1g당 '+BARO.won(ppg)+' · 1돈당 '+BARO.won(ppg*3.75)+' 기준'+(dc>0?' · 팔 때 '+(dc*100).toFixed(1)+'% 빠지면 약 <b>'+BARO.won(s)+'</b>':'')+'</div>'+
'<table><tr><th>같은 무게의 순도별 값</th><th>금액</th></tr>'+rows+'</table>'+
'<p>금값이 몇 년 동안 얼마나 올랐는지 연평균으로 보려면 <a href="/apps/cagr/">연평균 수익률(CAGR) 계산기</a>, 돈의 가치 변화는 <a href="/apps/inflation/">돈의 가치 계산기</a>로 이어서 보세요.</p>';
window._r='금 '+f(g/3.75,3)+'돈('+f(g,2)+'g) '+kn+' = 약 '+BARO.won(v)+' (순금 1돈 '+BARO.won(ppg*3.75)+' 기준)';}
['pr','pu','w','wu','k','dc'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="단위 환산(1돈=3.75g, 1냥=37.5g, 1트로이온스=31.1035g)과 순도 비율로 계산한 참고용 도구이며 투자 권유가 아닙니다. 실제로 살 때·팔 때 가격은 공임·부가가치세·수수료·가게별 매입 기준에 따라 달라지니 거래 전 해당 업체에 확인하세요.")

APPS["insure"] = dict(title="보험료 적정 비율 점검기", desc="가구 월 소득과 내고 있는 보험을 하나씩 적으면 보험료가 소득의 몇 %인지, 남은 기간 동안 모두 얼마를 내는지, 가장 비중이 큰 보험이 무엇인지 보여 주고 점검할 거리를 알려 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="inc">가구 월 소득(세후, 원)</label><input id="inc" inputmode="numeric" value="4,000,000"></div>
<div class="field"><label for="yr">앞으로 더 낼 기간(년, 평균)</label><input id="yr" inputmode="numeric" value="20"></div></div>
<table style="width:100%;border-collapse:collapse" id="tbl"><thead><tr><th style="text-align:left">보험 이름</th><th style="text-align:left">월 보험료(원)</th><th style="text-align:left">종류</th></tr></thead><tbody></tbody></table>
<div class="tools-row"><button type="button" class="btn ghost" id="add">+ 보험 추가</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var tb=document.querySelector('#tbl tbody');
function row(n,p,t){if(tb.children.length>=12)return;var tr=document.createElement('tr');tr.innerHTML='<td><input aria-label="보험 이름" value="'+BARO.esc(n)+'"></td><td><input inputmode="numeric" aria-label="월 보험료" value="'+p+'"></td><td><select aria-label="종류"><option'+(t==='보장성'?' selected':'')+'>보장성</option><option'+(t==='저축성'?' selected':'')+'>저축성</option></select></td>';tb.appendChild(tr);tr.querySelectorAll('input,select').forEach(function(e){e.addEventListener('input',calc)});}
row('실손 의료비','30,000','보장성');row('종신 보험','150,000','보장성');row('암 보험','50,000','보장성');row('연금 보험','100,000','저축성');
$('add').onclick=function(){row('','','보장성');};
function calc(){var I=BARO.num($('inc').value),Y=Math.min(50,Math.max(1,Math.round(BARO.num($('yr').value)))),tot=0,pro=0,sv=0,big=['',0],n=0,o=$('out');
tb.querySelectorAll('tr').forEach(function(tr){var v=tr.querySelectorAll('input,select'),p=Math.max(0,BARO.num(v[1].value));if(!p)return;n++;tot+=p;if(v[2].value==='저축성')sv+=p;else pro+=p;if(p>big[1])big=[v[0].value.trim()||'이름 없는 보험',p];});
if(!(I>0)){o.innerHTML='가구 월 소득을 넣어 주세요.';window._r='';return;}
if(!tot){o.innerHTML='보험료를 하나 이상 넣어 주세요.';window._r='';return;}
var pr=pro/I*100,tr_=tot/I*100,lv=pr<5?['🪶 가벼운 편','참고 범위(5~10%)보다 낮아요. 꼭 필요한 보장이 비어 있지 않은지 확인해 보세요.']:pr<=10?['✅ 참고 범위 안','흔히 쓰는 참고 범위(5~10%) 안이에요. 겹치는 보장만 점검해 보세요.']:['⚠ 점검 권장','참고 범위(5~10%)보다 높아요. 해지하기 전에 보장 내용부터 하나씩 확인해 보세요.'];
o.innerHTML='<div>보험 '+n+'개 · 매달 '+BARO.won(tot)+' (소득의 '+tr_.toFixed(1)+'%)</div><div class="big">보장성 '+pr.toFixed(1)+'% · '+lv[0]+'</div><div>'+lv[1]+'</div>'+
'<table><tr><th>구분</th><th>매달</th><th>1년</th><th>'+Y+'년</th></tr><tr><td>보장성</td><td>'+BARO.won(pro)+'</td><td>'+BARO.won(pro*12)+'</td><td>'+BARO.won(pro*12*Y)+'</td></tr><tr><td>저축성</td><td>'+BARO.won(sv)+'</td><td>'+BARO.won(sv*12)+'</td><td>'+BARO.won(sv*12*Y)+'</td></tr><tr><td><b>합계</b></td><td><b>'+BARO.won(tot)+'</b></td><td><b>'+BARO.won(tot*12)+'</b></td><td><b>'+BARO.won(tot*12*Y)+'</b></td></tr></table>'+
'<div style="margin-top:8px">가장 비중이 큰 보험: <b>'+BARO.esc(big[0])+'</b> ('+BARO.won(big[1])+', 전체의 '+(big[1]/tot*100).toFixed(1)+'%)</div>'+
'<p><b>점검할 거리</b><br>· 실손 보험을 두 개 이상 들었다면 중복으로 더 받지 않고 나눠서 받아요(비례 보상).<br>· 갱신형은 나이가 들수록 보험료가 오를 수 있어요.<br>· 해지하면 환급금이 낸 돈보다 적을 수 있고, 다시 가입이 어려울 수 있어요.</p>'+
'<p>줄인 보험료를 어디에 둘지는 <a href="/apps/splitbank/">월급 통장 쪼개기</a>, 매달 새는 돈 전체는 <a href="/apps/subs/">구독료 정리 계산기</a>로 함께 보세요.</p>';
window._r='우리 집 보장성 보험료는 소득의 '+pr.toFixed(1)+'% — '+lv[0].replace(/^\S+\s/,'')+' (참고 범위 5~10%)';}
['inc','yr'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육·참고용 점검 도구이며 특정 보험의 가입·해지 권유가 아닙니다. 5~10%는 재무 상담에서 흔히 쓰는 참고 기준일 뿐 공식 기준이 아니고, 필요한 보장은 가족 상황마다 다릅니다. 해지·변경 전에는 보험사나 전문가에게 보장 내용과 환급금을 꼭 확인하세요.")

APPS["qr"] = dict(title="QR 코드 만들기", desc="홈페이지 주소·와이파이·전화번호·글을 넣으면 휴대폰 카메라로 찍으면 바로 열리는 QR 코드를 만들어 PNG로 내려받게 해 줍니다. 가게 메뉴판·명함·전단지에 넣기 좋습니다.", body=r"""
<div class="row2"><div class="field"><label for="ty">무엇을 담을까요?</label><select id="ty"><option value="url">홈페이지·링크 주소</option><option value="wifi">와이파이 접속</option><option value="tel">전화 걸기</option><option value="text">그냥 글</option></select></div>
<div class="field" id="fu"><label for="u" id="ul">주소</label><input id="u" value="https://baroapp.kr/"></div></div>
<div class="row2" id="fw" hidden><div class="field"><label for="ws">와이파이 이름</label><input id="ws" value="BARO_WIFI"></div>
<div class="field"><label for="wp">비밀번호</label><input id="wp" value="" placeholder="비밀번호(없으면 비워 두세요)"></div></div>
<div class="row2"><div class="field"><label for="ec">손상 복원력</label><select id="ec"><option value="0">낮음(L) — 가장 단순</option><option value="1" selected>보통(M)</option><option value="2">높음(Q)</option><option value="3">매우 높음(H) — 인쇄물 추천</option></select></div>
<div class="field"><label for="px">이미지 크기</label><select id="px"><option>256</option><option selected>512</option><option>1024</option></select></div></div>
<div class="row2"><div class="field"><label for="fg">QR 색</label><input id="fg" type="color" value="#0F2347" style="height:46px;padding:4px"></div>
<div class="field"><label for="bg">바탕 색</label><input id="bg" type="color" value="#FFFFFF" style="height:46px;padding:4px"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var QR=(function(){
var EC=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]];
var NB=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]];
var FB=[1,0,3,2];
function mul(x,y){var z=0;for(var i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x;}return z&255;}
function dvs(d){var r=[],i,j;for(i=0;i<d-1;i++)r.push(0);r.push(1);var rt=1;for(i=0;i<d;i++){for(j=0;j<r.length;j++){r[j]=mul(r[j],rt);if(j+1<r.length)r[j]^=r[j+1];}rt=mul(rt,2);}return r;}
function rem(data,dv){var r=dv.map(function(){return 0});data.forEach(function(b){var f=b^r.shift();r.push(0);dv.forEach(function(c,i){r[i]^=mul(c,f)})});return r;}
function raw(v){var r=(16*v+128)*v+64;if(v>=2){var n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36;}return r;}
function ndc(v,e){return Math.floor(raw(v)/8)-EC[e][v]*NB[e][v];}
return function(bytes,e){var v,cc,i,j;for(v=1;v<=40;v++){cc=v<10?8:16;if(4+cc+bytes.length*8<=ndc(v,e)*8)break;}if(v>40)return null;
var bits=[];function ap(val,len){for(var q=len-1;q>=0;q--)bits.push((val>>>q)&1);}
ap(4,4);ap(bytes.length,cc);for(i=0;i<bytes.length;i++)ap(bytes[i],8);var cap=ndc(v,e)*8;ap(0,Math.min(4,cap-bits.length));ap(0,(8-bits.length%8)%8);for(var p=0xEC;bits.length<cap;p^=0xEC^0x11)ap(p,8);
var data=[];for(i=0;i<bits.length;i+=8){var b=0;for(j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b);}
var nb=NB[e][v],el=EC[e][v],rc=Math.floor(raw(v)/8),ns=nb-rc%nb,sl=Math.floor(rc/nb),dv=dvs(el),blocks=[],k=0;
for(i=0;i<nb;i++){var d=data.slice(k,k+sl-el+(i<ns?0:1));k+=d.length;var ec=rem(d,dv);if(i<ns)d.push(0);blocks.push(d.concat(ec));}
var all=[];for(i=0;i<blocks[0].length;i++)for(j=0;j<nb;j++)if(i!=sl-el||j>=ns)all.push(blocks[j][i]);
var N=v*4+17,M=[],F=[];for(i=0;i<N;i++){M.push([]);F.push([]);for(j=0;j<N;j++){M[i].push(false);F[i].push(false);}}
function set(x,y,dk){M[y][x]=dk;F[y][x]=true;}
for(i=0;i<N;i++){set(6,i,i%2==0);set(i,6,i%2==0);}
function finder(x,y){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var ds=Math.max(Math.abs(dx),Math.abs(dy)),xx=x+dx,yy=y+dy;if(xx>=0&&xx<N&&yy>=0&&yy<N)set(xx,yy,ds!=2&&ds!=4);}}
finder(3,3);finder(N-4,3);finder(3,N-4);
var al=[];if(v>1){var na=Math.floor(v/7)+2,st=v==32?26:Math.ceil((v*4+4)/(na*2-2))*2;al=[6];for(var pos=N-7;al.length<na;pos-=st)al.splice(1,0,pos);}
for(i=0;i<al.length;i++)for(j=0;j<al.length;j++){if((i==0&&j==0)||(i==0&&j==al.length-1)||(i==al.length-1&&j==0))continue;for(var ay=-2;ay<=2;ay++)for(var ax=-2;ax<=2;ax++)set(al[i]+ax,al[j]+ay,Math.max(Math.abs(ax),Math.abs(ay))!=1);}
function fmt(mk){var d=FB[e]<<3|mk,r=d,q;for(q=0;q<10;q++)r=(r<<1)^((r>>>9)*0x537);var bb=(d<<10|r)^0x5412;function g(q){return((bb>>>q)&1)!=0}
for(q=0;q<=5;q++)set(8,q,g(q));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(q=9;q<15;q++)set(14-q,8,g(q));
for(q=0;q<8;q++)set(N-1-q,8,g(q));for(q=8;q<15;q++)set(8,N-15+q,g(q));set(8,N-8,true);}
fmt(0);
if(v>=7){var vr=v;for(i=0;i<12;i++)vr=(vr<<1)^((vr>>>11)*0x1F25);var vb=v<<12|vr;for(i=0;i<18;i++){var bt=((vb>>>i)&1)!=0,a=N-11+i%3,c=Math.floor(i/3);set(a,c,bt);set(c,a,bt);}}
var idx=0;for(var rt=N-1;rt>=1;rt-=2){if(rt==6)rt=5;for(var vt=0;vt<N;vt++)for(j=0;j<2;j++){var x=rt-j,up=((rt+1)&2)==0,y=up?N-1-vt:vt;if(!F[y][x]&&idx<all.length*8){M[y][x]=((all[idx>>>3]>>>(7-(idx&7)))&1)!=0;idx++;}}}
function mask(m){for(var y=0;y<N;y++)for(var x=0;x<N;x++){if(F[y][x])continue;var iv;switch(m){case 0:iv=(x+y)%2==0;break;case 1:iv=y%2==0;break;case 2:iv=x%3==0;break;case 3:iv=(x+y)%3==0;break;case 4:iv=(Math.floor(x/3)+Math.floor(y/2))%2==0;break;case 5:iv=x*y%2+x*y%3==0;break;case 6:iv=(x*y%2+x*y%3)%2==0;break;default:iv=((x+y)%2+x*y%3)%2==0;}if(iv)M[y][x]=!M[y][x];}}
function pen(){var p=0,x,y,run,dk=0;for(y=0;y<N;y++){run=1;for(x=1;x<N;x++){if(M[y][x]==M[y][x-1]){run++;if(run==5)p+=3;else if(run>5)p++;}else run=1;}}
for(x=0;x<N;x++){run=1;for(y=1;y<N;y++){if(M[y][x]==M[y-1][x]){run++;if(run==5)p+=3;else if(run>5)p++;}else run=1;}}
for(y=0;y<N-1;y++)for(x=0;x<N-1;x++){var c=M[y][x];if(c==M[y][x+1]&&c==M[y+1][x]&&c==M[y+1][x+1])p+=3;}
for(y=0;y<N;y++)for(x=0;x<N;x++)if(M[y][x])dk++;var t=N*N;p+=Math.max(0,Math.ceil(Math.abs(dk*20-t*10)/t)-1)*10;return p;}
var best=0,bp=1e9;for(var m=0;m<8;m++){mask(m);fmt(m);var pp=pen();if(pp<bp){bp=pp;best=m;}mask(m);}
mask(best);fmt(best);return {size:N,mod:M,ver:v};};})();
window.QR=QR;
var LB={url:['주소','https://baroapp.kr/'],tel:['전화번호','010-0000-0000'],text:['담을 글','바로앱에서 만든 QR 코드예요']},U=null;
function wesc(s){return s.replace(/([\\;,:"])/g,'\\$1')}
function payload(){var t=$('ty').value;if(t==='wifi'){var s=$('ws').value.trim(),p=$('wp').value;return s?'WIFI:T:'+(p?'WPA':'nopass')+';S:'+wesc(s)+';'+(p?'P:'+wesc(p)+';':'')+';':'';}var u=$('u').value.trim();if(t==='tel')return u?'tel:'+u.replace(/[^0-9+]/g,''):'';return u;}
$('ty').addEventListener('change',function(){var t=this.value;$('fw').hidden=t!=='wifi';$('fu').hidden=t==='wifi';if(LB[t]){$('ul').textContent=LB[t][0];$('u').value=LB[t][1];}run();});
function run(){var s=payload(),o=$('out');if(!s){o.innerHTML='담을 내용을 넣어 주세요.';window._r='';return;}
var by=new TextEncoder().encode(s);if(by.length>1200){o.innerHTML='글이 너무 길어요(1,200바이트 이하). 긴 글은 주소로 바꿔 담으세요.';window._r='';return;}
var q=QR(Array.prototype.slice.call(by),+$('ec').value);if(!q){o.innerHTML='이 복원력으로는 담을 수 없는 길이예요. 복원력을 낮추거나 글을 줄여 주세요.';window._r='';return;}
var px=+$('px').value,n=q.size+8,sc=Math.max(1,Math.ceil(px/n)),c=document.createElement('canvas');c.width=c.height=n*sc;var x=c.getContext('2d');x.fillStyle=$('bg').value;x.fillRect(0,0,c.width,c.height);x.fillStyle=$('fg').value;
for(var yy=0;yy<q.size;yy++)for(var xx=0;xx<q.size;xx++)if(q.mod[yy][xx])x.fillRect((xx+4)*sc,(yy+4)*sc,sc,sc);
function lum(h){var v=parseInt(h.slice(1),16);return ((v>>16)&255)*0.299+((v>>8)&255)*0.587+(v&255)*0.114}var warn=lum($('fg').value)>lum($('bg').value)-90;
c.toBlob(function(b){if(!b)return;if(U)URL.revokeObjectURL(U);U=URL.createObjectURL(b);
o.innerHTML='<div>'+BARO.esc(s.length>60?s.slice(0,60)+'…':s)+'</div><div class="big">QR 코드 완성 · '+c.width+'px</div><div>버전 '+q.ver+' ('+q.size+'×'+q.size+'칸) · '+by.length+'바이트</div>'+(warn?'<div>⚠ QR 색이 바탕보다 충분히 진하지 않아 안 찍힐 수 있어요. 진한 색 QR + 밝은 바탕을 쓰세요.</div>':'')+
'<p style="margin:12px 0"><a class="btn navy" href="'+U+'" download="qr_'+c.width+'.png">⬇ QR 이미지 내려받기</a></p><img src="'+U+'" alt="만든 QR 코드" style="width:220px;max-width:100%;height:auto;image-rendering:pixelated;display:block;border-radius:8px">'+
'<p>인쇄하기 전에 휴대폰 카메라로 꼭 한 번 찍어 보세요. 링크에 유입 꼬리표를 달려면 <a href="/apps/utm/">UTM 추적 링크 만들기</a>, 명함용 연락처 파일은 <a href="/apps/vcard/">연락처 파일 만들기</a>를 쓰세요.</p>';
window._r='QR 코드를 1초 만에 만들었어요 — 카메라로 찍으면 '+(s.length>40?s.slice(0,40)+'…':s);},'image/png');}
['u','ws','wp','ec','px','fg','bg'].forEach(function(i){$(i).addEventListener('input',run)});run();""", note="QR 코드는 이 브라우저 안에서 표준(ISO/IEC 18004) 방식으로 만들어지며 담은 내용은 서버로 보내지 않습니다. 인쇄·배포 전에 여러 휴대폰으로 찍어 제대로 열리는지 확인하세요. 와이파이 비밀번호를 담은 QR은 아무나 볼 수 있는 곳에 붙이지 마세요.")

APPS["vcard"] = dict(title="연락처 파일(vCard) 만들기", desc="이름·회사·직함·전화·이메일·주소를 채우면 휴대폰 연락처에 한 번에 저장되는 연락처 파일(.vcf)을 만들어 내려받게 해 줍니다. 문자·메일로 보내거나 QR 코드에 담아 명함 대신 쓸 수 있습니다.", body=r"""
<div class="row2"><div class="field"><label for="ln">성</label><input id="ln" value="김"></div>
<div class="field"><label for="fn">이름</label><input id="fn" value="바로"></div></div>
<div class="row2"><div class="field"><label for="og">회사·가게</label><input id="og" value="바로상회"></div>
<div class="field"><label for="ti">직함</label><input id="ti" value="대표"></div></div>
<div class="row2"><div class="field"><label for="mo">휴대폰</label><input id="mo" inputmode="tel" value="010-0000-0000"></div>
<div class="field"><label for="tw">회사 전화(선택)</label><input id="tw" inputmode="tel" value=""></div></div>
<div class="row2"><div class="field"><label for="em">이메일</label><input id="em" inputmode="email" value="hello@example.com"></div>
<div class="field"><label for="ur">홈페이지(선택)</label><input id="ur" value="https://baroapp.kr"></div></div>
<div class="field"><label for="ad">주소(선택)</label><input id="ad" value=""></div>
<div class="field"><label for="nt">메모(선택)</label><input id="nt" value="" placeholder="예: 12월 박람회에서 만남"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var U=null;function e(s){return String(s).trim().replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/([,;])/g,'\\$1')}
function v(i){return $(i).value.trim()}
function run(){var o=$('out'),ln=v('ln'),fn=v('fn'),full=ln+fn;if(/[A-Za-z]/.test(ln+fn)&&ln&&fn)full=fn+' '+ln;
if(!full){o.innerHTML='이름을 넣어 주세요.';window._r='';return;}
if(!v('mo')&&!v('tw')&&!v('em')){o.innerHTML='전화번호나 이메일을 하나 이상 넣어 주세요.';window._r='';return;}
var L=['BEGIN:VCARD','VERSION:3.0','N:'+e(ln)+';'+e(fn)+';;;','FN:'+e(full)],n=0;
if(v('og')){L.push('ORG:'+e(v('og')));n++}if(v('ti')){L.push('TITLE:'+e(v('ti')));n++}if(v('mo')){L.push('TEL;TYPE=CELL:'+v('mo').replace(/[^0-9+\-]/g,''));n++}if(v('tw')){L.push('TEL;TYPE=WORK:'+v('tw').replace(/[^0-9+\-]/g,''));n++}
if(v('em')){L.push('EMAIL;TYPE=INTERNET:'+e(v('em')));n++}if(v('ur')){L.push('URL:'+v('ur'));n++}if(v('ad')){L.push('ADR;TYPE=WORK:;;'+e(v('ad'))+';;;;');n++}if(v('nt')){L.push('NOTE:'+e(v('nt')));n++}
L.push('END:VCARD');var txt=L.join('\r\n')+'\r\n',warn=v('em')&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('em'))?'<div>⚠ 이메일 형식을 다시 확인해 주세요.</div>':'';
if(U)URL.revokeObjectURL(U);U=URL.createObjectURL(new Blob([txt],{type:'text/vcard;charset=utf-8'}));var fnm=(full.replace(/\s+/g,'_')||'contact')+'.vcf',who=full+(v('og')?' · '+v('og'):'')+(v('ti')?' '+v('ti'):'');
o.innerHTML='<div>'+BARO.esc(who)+'</div><div class="big">연락처 파일 완성 · 항목 '+(n+1)+'개</div>'+warn+
'<p style="margin:12px 0"><a class="btn navy" href="'+U+'" download="'+BARO.esc(fnm)+'">⬇ '+BARO.esc(fnm)+' 내려받기</a></p>'+
'<pre style="white-space:pre-wrap;word-break:break-all;background:#fff;border-radius:10px;padding:12px;font-size:13px;margin:0">'+BARO.esc(txt)+'</pre>'+
'<p>받는 사람이 파일을 누르면 연락처에 바로 저장돼요. 위 글을 복사해 <a href="/apps/qr/">QR 코드 만들기</a>의 ‘그냥 글’에 넣으면 찍기만 해도 저장되는 QR 명함이 되고, 메일 끝에는 <a href="/apps/signature/">이메일 서명</a>을 붙여 보세요.</p>';
window._r=who+' 연락처 파일(vCard)을 1분 만에 만들었어요\n\n'+txt;}
['ln','fn','og','ti','mo','tw','em','ur','ad','nt'].forEach(function(i){$(i).addEventListener('input',run)});run();""", note="연락처 파일은 이 브라우저 안에서만 만들어지고 서버로 보내지 않습니다. 대부분의 아이폰·안드로이드·아웃룩·지메일이 vCard 3.0 형식을 읽지만, 기기에 따라 일부 항목이 다르게 보일 수 있습니다.")

APPS["travelexp"] = dict(title="출장비 정산 계산기", desc="출장 일수·숙박·인원과 교통비·숙박비·일비·식비, 미리 받은 돈(가지급금)을 넣으면 총 출장비와 더 받을 돈 또는 돌려줄 돈을 계산하고 바로 제출할 수 있는 정산서 글을 만들어 줍니다.", body=r"""
<div class="field"><label for="wh">출장자 · 목적</label><input id="wh" value="김바로 / 부산 거래처 미팅"></div>
<div class="row2"><div class="field"><label for="dy">출장 일수(일)</label><input id="dy" inputmode="numeric" value="2"></div>
<div class="field"><label for="nt">숙박(박)</label><input id="nt" inputmode="numeric" value="1"></div></div>
<div class="row2"><div class="field"><label for="pp">인원(명)</label><input id="pp" inputmode="numeric" value="1"></div>
<div class="field"><label for="tr">교통비(1인 왕복, 원)</label><input id="tr" inputmode="numeric" value="120,000"></div></div>
<div class="row2"><div class="field"><label for="lg">숙박비(1인 1박, 원)</label><input id="lg" inputmode="numeric" value="100,000"></div>
<div class="field"><label for="pd">일비(1인 1일, 원)</label><input id="pd" inputmode="numeric" value="25,000"><small>예시 값 — 회사 여비 규정 금액을 넣으세요</small></div></div>
<div class="row2"><div class="field"><label for="ml">식비(1인 1일, 원)</label><input id="ml" inputmode="numeric" value="30,000"></div>
<div class="field"><label for="et">기타(주차·통행료 등, 전체, 원)</label><input id="et" inputmode="numeric" value="20,000"></div></div>
<div class="field"><label for="ad">미리 받은 돈(가지급금, 원)</label><input id="ad" inputmode="numeric" value="300,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var n=function(i){return Math.max(0,BARO.num($(i).value))},D=Math.round(n('dy')),Nt=Math.round(n('nt')),P=Math.max(1,Math.round(n('pp'))),o=$('out');
if(!(D>0)){o.innerHTML='출장 일수를 넣어 주세요.';window._r='';return;}
var it=[['교통비',n('tr')*P,BARO.won(n('tr'))+' × '+P+'명'],['숙박비',n('lg')*Nt*P,BARO.won(n('lg'))+' × '+Nt+'박 × '+P+'명'],['일비',n('pd')*D*P,BARO.won(n('pd'))+' × '+D+'일 × '+P+'명'],['식비',n('ml')*D*P,BARO.won(n('ml'))+' × '+D+'일 × '+P+'명'],['기타',n('et'),'영수증 합계']];
var tot=it.reduce(function(s,x){return s+x[1]},0),adv=n('ad'),df=tot-adv,rows='',txt='[출장비 정산서]\n출장자·목적: '+$('wh').value.trim()+'\n기간: '+D+'일('+Nt+'박) · 인원 '+P+'명\n';
it.forEach(function(x){rows+='<tr><td>'+x[0]+'</td><td>'+BARO.esc(x[2])+'</td><td>'+BARO.won(x[1])+'</td></tr>';txt+='- '+x[0]+': '+BARO.won(x[1])+' ('+x[2]+')\n';});
var st=df>0?'회사가 '+BARO.won(df)+' 더 지급':df<0?'출장자가 '+BARO.won(-df)+' 반납':'더 주고받을 돈 없음';
txt+='합계: '+BARO.won(tot)+'\n가지급금: '+BARO.won(adv)+'\n정산: '+st+'\n첨부: 교통·숙박·기타 영수증';
o.innerHTML='<div>총 출장비 '+BARO.won(tot)+' − 가지급금 '+BARO.won(adv)+'</div><div class="big">'+st+'</div>'+(Nt>D?'<div>⚠ 숙박이 출장 일수보다 많아요. 다시 확인해 주세요.</div>':'')+
'<table><tr><th>항목</th><th>계산</th><th>금액</th></tr>'+rows+'<tr><td><b>합계</b></td><td></td><td><b>'+BARO.won(tot)+'</b></td></tr></table>'+
'<pre style="white-space:pre-wrap;background:#fff;border-radius:10px;padding:12px;font:inherit;font-size:14px;margin:12px 0 0">'+BARO.esc(txt)+'</pre>'+
'<p>‘결과 복사’를 누르면 위 정산서 글이 복사돼요. 근무 일수 계산은 <a href="/apps/workdays/">영업일 계산기</a>, 거래처에 보낼 청구서는 <a href="/apps/invoice/">거래명세서 만들기</a>로 이어서 하세요.</p>';
window._r='출장비 정산: 총 '+BARO.won(tot)+' · '+st+'\n\n'+txt;}
['wh','dy','nt','pp','tr','lg','pd','ml','et','ad'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="일비·식비·숙박비 한도와 증빙 기준은 회사 여비 규정을 따르세요. 일비 등의 비과세 여부와 처리 방법은 회사 세무 담당자나 세무사에게 확인하시기 바랍니다.")

APPS["imggrid"] = dict(title="사진 바둑판 분할(인스타 그리드)", desc="사진 한 장을 3×1·3×2·3×3·2×2 조각으로 나눠 인스타그램 프로필에 이어지는 큰 그림처럼 올릴 수 있게 해 줍니다. 조각마다 올리는 순서 번호를 붙여 바로 내려받게 합니다.", body=r"""
<div class="field"><label for="f">사진 파일</label><input id="f" type="file" accept="image/*"><small>고르기 전에는 예시 이미지로 보여 드려요. 사진은 서버로 보내지 않아요.</small></div>
<div class="field"><label>나눌 칸</label><div class="chips" id="gd"></div></div>
<div class="field"><label for="rt">조각 하나의 비율</label><select id="rt"><option value="1080,1080">1:1 정사각형</option><option value="1080,1440">3:4 세로(요즘 프로필 격자)</option><option value="1080,1350">4:5 세로</option></select></div>
<div class="result" id="out" aria-live="polite">예시 이미지를 준비하는 중…</div>""", js=r"""
var GD=[['3×1 가로 띠',3,1],['3×2',3,2],['3×3',3,3],['2×2',2,2]],K=2,IM=null,NM='예시 이미지',US=[],SEQ=0;
$('gd').innerHTML=GD.map(function(x,i){return '<button type="button" class="chip" data-i="'+i+'" aria-pressed="'+(i===K)+'">'+x[0]+'</button>'}).join('');
$('gd').onclick=function(e){var b=e.target.closest('button');if(!b)return;K=+b.dataset.i;[].forEach.call($('gd').children,function(c){c.setAttribute('aria-pressed',c===b)});run();};
function load(blob){var u=URL.createObjectURL(blob),im=new Image();im.onload=function(){IM=im;run()};im.onerror=function(){$('out').innerHTML='이 파일은 이미지로 열 수 없어요. JPG·PNG·WebP 파일을 골라 주세요.';window._r=''};im.src=u}
function sample(){var c=document.createElement('canvas');c.width=1800;c.height=1800;var x=c.getContext('2d'),g=x.createLinearGradient(0,0,1800,1800);g.addColorStop(0,'#0F2347');g.addColorStop(1,'#E5B324');x.fillStyle=g;x.fillRect(0,0,1800,1800);x.fillStyle='#fff';x.font='bold 200px sans-serif';x.textAlign='center';x.fillText('BARO',900,860);x.font='bold 120px sans-serif';x.fillText('GRID',900,1060);c.toBlob(function(b){if(!IM)load(b)},'image/png')}
function run(){if(!IM)return;var g=GD[K],C=g[1],R=g[2],tw=+$('rt').value.split(',')[0],th=+$('rt').value.split(',')[1],TW=C*tw,TH=R*th,W0=IM.naturalWidth,H0=IM.naturalHeight,sx=0,sy=0,cw=W0,ch=H0,ar=TW/TH;
if(W0/H0>ar){cw=H0*ar;sx=(W0-cw)/2;}else{ch=W0/ar;sy=(H0-ch)/2;}
var sc=cw/TW,tot=C*R,done=0,out=new Array(tot),my=++SEQ;US.forEach(function(u){URL.revokeObjectURL(u)});US=[];$('out').innerHTML='<div>'+BARO.esc(NM)+'</div><div class="big">'+C+'×'+R+' 조각으로 나누는 중…</div>';
for(var r=0;r<R;r++)for(var c=0;c<C;c++)(function(r,c){var cv=document.createElement('canvas');cv.width=tw;cv.height=th;var x=cv.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(IM,sx+c*tw*sc,sy+r*th*sc,tw*sc,th*sc,0,0,tw,th);
cv.toBlob(function(b){if(my!==SEQ)return;var u=URL.createObjectURL(b);US.push(u);out[r*C+c]=u;if(++done===tot)show(C,R,tw,th,out,cw,ch);},'image/jpeg',0.92);})(r,c);}
function show(C,R,tw,th,u,cw,ch){var tot=C*R,h='<div style="display:grid;grid-template-columns:repeat('+C+',1fr);gap:3px;max-width:420px;margin:10px 0">';
for(var i=0;i<tot;i++){var od=tot-i,fn='grid_'+(od<10?'0':'')+od+'.jpg';h+='<a href="'+u[i]+'" download="'+fn+'" style="position:relative;display:block" title="'+od+'번째로 올리기"><img src="'+u[i]+'" alt="'+od+'번째로 올릴 조각" style="width:100%;height:auto;display:block"><span style="position:absolute;left:4px;top:4px;background:#0F2347;color:#fff;border-radius:999px;padding:1px 8px;font-size:13px;font-weight:700">'+od+'</span></a>';}
h+='</div>';var up=cw<C*tw&&NM!=='예시 이미지';
$('out').innerHTML='<div>'+BARO.esc(NM)+' → '+C+'×'+R+' 조각 · 한 조각 '+tw+'×'+th+'px</div><div class="big">'+tot+'조각으로 나눴어요</div>'+(up?'<div>⚠ 원본이 작아 확대했어요. 화질이 흐릴 수 있어요.</div>':'')+
'<div>번호 <b>1번부터 순서대로</b> 올리세요. 인스타는 새 글이 왼쪽 위에 오므로 오른쪽 아래 조각(1번)을 가장 먼저 올려야 그림이 맞춰져요.</div>'+h+
'<p style="margin:12px 0"><button type="button" class="btn navy" id="all">⬇ 조각 모두 내려받기</button></p><p>조각을 하나씩 누르면 따로 내려받을 수 있어요. 한 장을 원하는 비율로만 자르려면 <a href="/apps/imgcrop/">사진 비율 맞춰 자르기</a>, 내 이름을 넣으려면 <a href="/apps/watermark/">사진 워터마크 넣기</a>를 쓰세요.</p>';
$('all').onclick=function(){var as=$('out').querySelectorAll('a[download]'),list=[].slice.call(as).sort(function(a,b){return a.download<b.download?-1:1});list.forEach(function(a,i){setTimeout(function(){a.click()},i*350)});};
window._r='사진 한 장을 '+C+'×'+R+' = '+tot+'조각 인스타 그리드로 나눴어요, 설치 없이 브라우저에서';}
$('f').addEventListener('change',function(){var fl=this.files&&this.files[0];if(!fl)return;NM=fl.name;IM=null;$('out').innerHTML='이미지를 여는 중…';load(fl)});$('rt').addEventListener('change',run);sample();""", note="사진은 브라우저 안에서만 잘리고 서버로 올라가지 않습니다. 인스타그램 프로필 격자의 보이는 비율은 앱 버전에 따라 바뀔 수 있으니 올리기 전 내 화면에서 확인하세요. 휴대폰 브라우저는 ‘모두 내려받기’ 때 여러 파일 저장을 허용해 달라고 물을 수 있습니다.")

APPS["mosaic"] = dict(title="사진 모자이크·가리기", desc="사진을 고르고 얼굴·차량 번호판·주소·전화번호처럼 가릴 곳을 손가락이나 마우스로 끌어 표시하면 모자이크나 검은 박스로 가려 바로 내려받게 해 줍니다. 블로그·중고거래·후기 사진의 개인정보를 지킬 때 씁니다.", body=r"""
<div class="field"><label for="f">사진 파일</label><input id="f" type="file" accept="image/*"><small>고르기 전에는 예시 이미지로 보여 드려요. 사진은 서버로 보내지 않아요.</small></div>
<div class="row2"><div class="field"><label for="md">가리는 방식</label><select id="md"><option value="m">모자이크</option><option value="b">검은 박스(글자는 이쪽이 안전)</option></select></div>
<div class="field"><label for="bs">모자이크 굵기 <b id="bsv">4</b>% (사진 가로 대비)</label><input id="bs" type="range" min="1.5" max="10" step="0.5" value="4" style="padding:0"></div></div>
<div class="tools-row"><button type="button" class="btn ghost" id="undo">↶ 하나 되돌리기</button><button type="button" class="btn ghost" id="clr">모두 지우기</button><button type="button" class="btn navy" id="dl">⬇ 가린 사진 내려받기</button></div>
<div class="result" id="out" aria-live="polite"><div id="info">예시 이미지를 준비하는 중…</div><canvas id="cv" style="max-width:100%;height:auto;display:block;margin-top:10px;touch-action:none;cursor:crosshair;border-radius:8px"></canvas></div>""", js=r"""
var IM=null,NM='예시 이미지',RS=[],DR=null,cv=$('cv'),cx=cv.getContext('2d');
function load(blob,pre){var u=URL.createObjectURL(blob),im=new Image();im.onload=function(){IM=im;cv.width=im.naturalWidth;cv.height=im.naturalHeight;RS=pre||[];draw()};im.onerror=function(){$('info').innerHTML='이 파일은 이미지로 열 수 없어요. JPG·PNG·WebP 파일을 골라 주세요.';window._r=''};im.src=u}
function sample(){var c=document.createElement('canvas');c.width=1200;c.height=800;var x=c.getContext('2d');x.fillStyle='#DDE6F2';x.fillRect(0,0,1200,800);x.fillStyle='#F2C9A0';x.beginPath();x.arc(330,300,150,0,7);x.fill();x.fillStyle='#0F2347';x.beginPath();x.arc(280,270,16,0,7);x.arc(380,270,16,0,7);x.fill();
x.fillStyle='#fff';x.fillRect(650,470,420,140);x.strokeStyle='#0F2347';x.lineWidth=6;x.strokeRect(650,470,420,140);x.fillStyle='#0F2347';x.font='bold 84px sans-serif';x.textAlign='center';x.fillText('12가 3456',860,570);x.font='bold 40px sans-serif';x.fillText('예시: 얼굴·번호판 가리기',600,740);
c.toBlob(function(b){if(!IM)load(b,[[640,460,440,160]])},'image/png')}
function px(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]}
function apply(q,mode){var x=Math.max(0,Math.round(Math.min(q[0],q[0]+q[2]))),y=Math.max(0,Math.round(Math.min(q[1],q[1]+q[3]))),w=Math.min(cv.width-x,Math.round(Math.abs(q[2]))),h=Math.min(cv.height-y,Math.round(Math.abs(q[3])));if(w<2||h<2)return;
if(mode==='b'){cx.fillStyle='#111';cx.fillRect(x,y,w,h);return;}
var b=Math.max(4,Math.round(cv.width*(+$('bs').value)/100)),t=document.createElement('canvas');t.width=Math.max(1,Math.ceil(w/b));t.height=Math.max(1,Math.ceil(h/b));var tx=t.getContext('2d');tx.drawImage(IM,x,y,w,h,0,0,t.width,t.height);cx.imageSmoothingEnabled=false;cx.drawImage(t,0,0,t.width,t.height,x,y,w,h);cx.imageSmoothingEnabled=true;}
function draw(){if(!IM)return;cx.drawImage(IM,0,0);var md=$('md').value;RS.forEach(function(q){apply(q,md)});
if(DR){cx.save();cx.strokeStyle='#E5B324';cx.lineWidth=Math.max(2,cv.width/300);cx.setLineDash([12,8]);cx.strokeRect(DR[0],DR[1],DR[2],DR[3]);cx.restore();}
var n=RS.length;$('info').innerHTML='<div>'+BARO.esc(NM)+' · '+cv.width+'×'+cv.height+'px</div><div class="big">'+(n?n+'군데 가렸어요':'가릴 곳을 끌어서 표시하세요')+'</div><div>사진 위를 손가락·마우스로 끌면 네모 영역이 '+(md==='b'?'검은 박스':'모자이크')+'로 가려져요. 글자·번호는 검은 박스가 더 안전해요.</div>'+
'<p style="margin:8px 0 0">가린 사진의 용량은 <a href="/apps/imgshrink/">이미지 용량 줄이기</a>, 도용 방지 표시는 <a href="/apps/watermark/">사진 워터마크 넣기</a>로 이어서 하세요.</p>';
window._r=n?'사진 속 개인정보 '+n+'군데를 '+(md==='b'?'검은 박스':'모자이크')+'로 가렸어요, 서버 업로드 없이':'';}
cv.addEventListener('pointerdown',function(e){if(!IM)return;var p=px(e);DR=[p[0],p[1],0,0];cv.setPointerCapture(e.pointerId);e.preventDefault();});
cv.addEventListener('pointermove',function(e){if(!DR)return;var p=px(e);DR[2]=p[0]-DR[0];DR[3]=p[1]-DR[1];draw();});
function end(){if(!DR)return;var q=DR;DR=null;if(Math.abs(q[2])>4&&Math.abs(q[3])>4)RS.push(q);draw();}
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
$('undo').onclick=function(){RS.pop();draw()};$('clr').onclick=function(){RS=[];draw()};
$('dl').onclick=function(){if(!IM)return;cv.toBlob(function(b){var a=document.createElement('a'),u=URL.createObjectURL(b);a.href=u;a.download=NM.replace(/\.[^.]+$/,'')+'_가림.jpg';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);},'image/jpeg',0.92)};
$('md').addEventListener('change',draw);$('bs').addEventListener('input',function(){$('bsv').textContent=this.value;draw()});
$('f').addEventListener('change',function(){var fl=this.files&&this.files[0];if(!fl)return;NM=fl.name;IM=null;$('info').innerHTML='이미지를 여는 중…';load(fl)});sample();""", note="사진은 브라우저 안에서만 처리되고 서버로 올라가지 않습니다. 약한 모자이크는 글자를 알아볼 수 있으니 번호판·전화번호·주소는 검은 박스로 가리고, 올리기 전에 크게 확대해 다시 확인하세요. 다시 저장한 사진에는 촬영 위치 같은 사진 정보(EXIF)가 담기지 않습니다.")

APPS["reviewreply"] = dict(title="리뷰 답글 만들기", desc="가게 이름·업종·별점과 손님 리뷰를 붙여 넣으면 칭찬한 점과 아쉬운 점을 골라 짚은 사장님 답글을 정중한·따뜻한·짧은 세 가지 말투로 만들어 줍니다. 배달앱·네이버 플레이스·쇼핑몰 리뷰에 바로 붙여 넣으세요.", body=r"""
<div class="row2"><div class="field"><label for="nm">가게 이름</label><input id="nm" value="바로식당"></div>
<div class="field"><label for="ty">업종</label><select id="ty"><option value="food">음식점·배달</option><option value="cafe">카페·디저트</option><option value="shop">온라인 쇼핑몰</option><option value="beauty">미용·뷰티</option><option value="stay">숙박·펜션</option><option value="edu">학원·교육</option></select></div></div>
<div class="field"><label>손님 별점</label><div class="chips" id="st"></div></div>
<div class="field"><label for="rv">손님 리뷰 붙여 넣기</label><textarea id="rv" style="min-height:90px">음식은 정말 맛있었는데 배달이 좀 늦었어요. 양은 많아서 좋았어요!</textarea></div>
<div class="field"><label for="sg">끝인사·서명</label><input id="sg" value="바로식당 사장 드림"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var S=4;$('st').innerHTML=[5,4,3,2,1].map(function(n){return '<button type="button" class="chip" data-n="'+n+'" aria-pressed="'+(n===S)+'">'+'★'.repeat(n)+'</button>'}).join('');
$('st').onclick=function(e){var b=e.target.closest('button');if(!b)return;S=+b.dataset.n;[].forEach.call($('st').children,function(c){c.setAttribute('aria-pressed',c===b)});run();};
var PR=[[/맛있|맛나|존맛|맛집/,'맛있게 드셨다니'],[/친절|상냥/,'친절하다고 느껴 주셔서'],[/깨끗|청결|깔끔/,'깔끔하다고 말씀해 주셔서'],[/양.{0,4}(많|넉넉|푸짐)|푸짐|넉넉/,'넉넉하다고 해 주셔서'],[/빠르|빨리|금방/,'빨랐다고 해 주셔서'],[/예쁘|이쁘|예뻐|이뻐/,'예쁘다고 해 주셔서'],[/가성비|저렴|합리/,'가격까지 좋게 봐 주셔서'],[/분위기|인테리어|뷰|전망/,'분위기를 좋게 봐 주셔서'],[/재방문|또 (올|갈|시킬|주문|살)|단골|재주문|재구매/,'또 찾아 주신다니']];
var CP=[[/늦|지연|오래 걸|한참/,'늦어진 점','준비·전달 시간을 다시 점검해 더 빨리 전해 드리겠습니다'],[/식었|식어|차갑|미지근/,'식어서 도착한 점','포장과 전달 방식을 바꿔 따뜻하게 드실 수 있게 하겠습니다'],[/너무 짜|짜요|짰|짜서|싱거|맛없|별로|비려|느끼/,'맛이 기대에 못 미친 점','맛과 간을 다시 꼼꼼히 점검하겠습니다'],[/불친절|태도|무뚝뚝|퉁명/,'응대가 불편하셨던 점','모든 직원이 다시 한번 응대를 점검하겠습니다'],[/양.{0,4}(적|작)|부실/,'양이 아쉬우셨던 점','양과 구성을 다시 살펴보겠습니다'],[/비싸|비쌈/,'가격이 부담되셨던 점','가격에 맞는 만족을 드리도록 구성을 고민하겠습니다'],[/더럽|위생|머리카락|이물|벌레/,'위생 문제로 불쾌하셨던 점','위생 관리를 즉시 다시 점검하겠습니다'],[/누락|빠졌|빠져|안 왔|안왔|오배송|잘못 (왔|와)/,'빠지거나 잘못 간 점','보내기 전 확인 단계를 하나 더 두겠습니다'],[/파손|깨져|깨짐|터져|찌그러/,'파손되어 도착한 점','포장을 더 튼튼하게 바꾸겠습니다'],[/사이즈|치수|안 맞|작아요|커요/,'사이즈가 맞지 않았던 점','상세 안내의 사이즈 정보를 더 자세히 적겠습니다'],[/시끄|소음|좁/,'머무시는 동안 불편하셨던 점','공간과 환경을 다시 살펴보겠습니다']];
var VN={food:'음식',cafe:'메뉴',shop:'상품',beauty:'시술',stay:'숙소',edu:'수업'};
function run(){var nm=$('nm').value.trim()||'저희 가게',rv=$('rv').value,ty=$('ty').value,sg=$('sg').value.trim(),o=$('out');
var p=PR.filter(function(x){return x[0].test(rv)}).map(function(x){return x[1]}),c=CP.filter(function(x){return x[0].test(rv)});
var t1,t2,t3,thx=p.length?p.slice(0,2).join(', ')+' 정말 감사합니다.':'소중한 리뷰 남겨 주셔서 감사합니다.';
var sorry=c.length?c.map(function(x){return x[1]}).slice(0,2).join('과 ')+' 진심으로 죄송합니다. '+c.slice(0,2).map(function(x){return x[2]}).join(' 또한 ')+'.':'';
if(S>=4){t1='안녕하세요, '+nm+'입니다. '+thx+(sorry?' 다만 '+sorry:'')+' 다음에도 만족하실 수 있도록 늘 같은 마음으로 준비하겠습니다.';
t2='고객님, 리뷰 읽고 힘이 났어요 😊 '+thx+(sorry?' '+c[0][1]+'은 정말 죄송해요. 꼭 고칠게요!':'')+' 또 뵐 날 기다릴게요!';
t3=(p.length?p[0]+' 감사합니다!':'감사합니다!')+(c.length?' '+c[0][1]+'은 바로 고치겠습니다.':'')+' 또 찾아 주세요 🙏';}
else if(S===3){t1='안녕하세요, '+nm+'입니다. 솔직한 리뷰 감사합니다. '+(p.length?p[0]+' 기쁩니다. ':'')+(sorry||'기대만큼 만족을 드리지 못한 부분이 있었던 것 같아 아쉽습니다. 어떤 점이 아쉬우셨는지 알려 주시면 꼭 반영하겠습니다.')+' 다음에는 별 다섯 개를 받을 수 있도록 노력하겠습니다.';
t2='고객님, 소중한 의견 고맙습니다. '+(c.length?c[0][1]+' 마음에 걸려요. '+c[0][2]+'.':'더 만족스러운 '+VN[ty]+'(으)로 보답하고 싶어요.')+' 다음엔 더 좋은 모습 보여 드릴게요!';
t3='의견 감사합니다. '+(c.length?c[0][2]+'.':'더 나아지겠습니다.')+' 다시 기회 주세요!';}
else{t1='안녕하세요, '+nm+'입니다. 먼저 불편을 드려 정말 죄송합니다. '+(sorry||'기대하신 만큼의 '+VN[ty]+'을(를) 드리지 못한 점 깊이 사과드립니다. 같은 일이 반복되지 않도록 바로 점검하겠습니다.')+' 자세한 상황을 매장(또는 고객센터)으로 알려 주시면 책임지고 해결해 드리겠습니다.';
t2='고객님, 실망을 드려 마음이 무겁습니다. '+(c.length?c[0][1]+' 정말 죄송합니다. '+c[0][2]+'.':'어떤 점이 불편하셨는지 꼭 듣고 고치겠습니다.')+' 한 번만 더 기회를 주시면 달라진 모습 보여 드리겠습니다.';
t3='불편을 드려 죄송합니다. '+(c.length?c[0][2]+'.':'바로 점검하겠습니다.')+' 연락 주시면 해결해 드리겠습니다.';}
var A=[['정중한 말투',t1+(sg?'\n— '+sg:'')],['따뜻한 말투',t2+(sg?'\n— '+sg:'')],['짧은 말투',t3]];
o.innerHTML='<div>'+'★'.repeat(S)+' · 칭찬 '+p.length+'개 · 아쉬운 점 '+c.length+'개 찾음</div><div class="big">답글 3가지 완성</div>'+
A.map(function(a,i){return '<div style="background:#fff;border-radius:12px;padding:14px;margin-top:10px"><b>'+a[0]+'</b><p style="white-space:pre-wrap;margin:6px 0">'+BARO.esc(a[1])+'</p><button type="button" class="btn ghost" data-k="'+i+'">이 답글 복사</button></div>'}).join('')+
'<p><b>올리기 전 확인</b><br>· 손님 탓으로 들리는 말(“원래 그래요”)은 빼세요.<br>· 같은 답글을 모든 리뷰에 복사해 쓰면 성의 없어 보여요. 한두 단어는 직접 바꿔 주세요.<br>· 손님 이름·주소·전화번호는 답글에 적지 마세요.</p>'+
'<p>반품·불만이 쌓인다면 <a href="/apps/returns/">반품 사유 분석기</a>로 원인을 모아 보고, 공지는 <a href="/apps/shopnotice/">휴무·영업시간 공지 만들기</a>로 만드세요.</p>';
o.querySelectorAll('button[data-k]').forEach(function(b){b.onclick=function(){BARO.copy(A[+b.dataset.k][1])}});
window._r='★'+S+' 리뷰에 사장님 답글 3가지를 1초 만에 만들었어요\n\n'+A[0][1];}
['nm','ty','rv','sg'].forEach(function(i){$(i).addEventListener('input',run)});run();""", note="리뷰 속 표현을 찾아 문장을 조합하는 간이 도구이며 리뷰 내용은 서버로 보내지 않습니다. 보상·환불을 약속하는 문장은 넣지 않았으니 필요하면 가게 방침에 맞게 직접 덧붙이세요.")

APPS["shopnotice"] = dict(title="휴무·영업시간 공지 만들기", desc="가게 이름과 임시 휴무·명절 휴무·휴가·공사·영업시간 변경 중 하나를 고르고 날짜를 넣으면 문 앞 안내문, 네이버 플레이스·인스타 소식 글, 단골 문자 세 가지를 요일까지 맞춰 바로 만들어 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="nm">가게 이름</label><input id="nm" value="바로식당"></div>
<div class="field"><label for="kd">공지 종류</label><select id="kd"><option>임시 휴무</option><option>명절 휴무</option><option>여름휴가</option><option>내부 공사</option><option>영업시간 변경</option></select></div></div>
<div class="row2"><div class="field"><label for="sd">시작일</label><input id="sd" type="date"></div>
<div class="field"><label for="ed" id="edl">끝나는 날</label><input id="ed" type="date"></div></div>
<div class="row2"><div class="field"><label for="hr">새 영업시간(영업시간 변경일 때)</label><input id="hr" value="11:00~21:00"></div>
<div class="field"><label for="ph">문의 연락처(선택)</label><input id="ph" value="" placeholder="예: 02-000-0000"></div></div>
<div class="field"><label for="rs">사유·한마디(선택)</label><input id="rs" value="재료 준비와 가게 정비"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var WD='일월화수목금토';function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
var t0=new Date();t0.setHours(0,0,0,0);var a=new Date(t0);a.setDate(a.getDate()+7);var b=new Date(a);b.setDate(b.getDate()+1);$('sd').value=iso(a);$('ed').value=iso(b);
function pd(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);return m?new Date(+m[1],+m[2]-1,+m[3]):null}
function f(d){return (d.getMonth()+1)+'월 '+d.getDate()+'일('+WD[d.getDay()]+')'}
function run(){var nm=$('nm').value.trim()||'저희 가게',kd=$('kd').value,S=pd($('sd').value),E=pd($('ed').value),rs=$('rs').value.trim(),ph=$('ph').value.trim(),hr=$('hr').value.trim(),o=$('out'),ch=kd==='영업시간 변경';
$('edl').textContent=ch?'끝나는 날(영업시간 변경은 비워도 돼요)':'끝나는 날';
if(!S){o.innerHTML='시작일을 넣어 주세요.';window._r='';return;}
var door,sns,sms,head;
if(ch){if(!hr){o.innerHTML='새 영업시간을 넣어 주세요.';window._r='';return;}head=f(S)+'부터 영업시간이 '+hr+'(으)로 바뀌어요';
door='[영업시간 변경 안내]\n\n'+f(S)+'부터\n영업시간이 '+hr+'(으)로 바뀝니다.\n'+(rs?'\n'+rs+'\n':'')+'\n늘 찾아 주셔서 감사합니다.\n'+nm+(ph?'\n문의 '+ph:'');
sns='📢 '+nm+' 영업시간 변경 안내\n\n'+f(S)+'부터 '+hr+'로 영업합니다.'+(rs?'\n'+rs:'')+'\n방문 전 참고 부탁드려요 🙏\n\n#'+nm.replace(/\s/g,'')+' #영업시간변경';
sms='[' +nm+'] '+f(S)+'부터 영업시간이 '+hr+'로 바뀝니다. 늘 감사합니다!';}
else{if(!E){o.innerHTML='끝나는 날을 넣어 주세요.';window._r='';return;}if(E<S){o.innerHTML='끝나는 날이 시작일보다 빨라요. 날짜를 다시 확인해 주세요.';window._r='';return;}
var n=Math.round((E-S)/864e5)+1,R=new Date(E);R.setDate(R.getDate()+1);var span=n===1?f(S)+' 하루':f(S)+' ~ '+f(E)+' ('+n+'일)';head=span+' '+kd+', '+f(R)+'부터 정상 영업';
door='['+kd+' 안내]\n\n'+span+'\n'+kd+'합니다.\n'+(rs?'('+rs+')\n':'')+'\n'+f(R)+'부터 정상 영업합니다.\n이용에 불편을 드려 죄송합니다.\n\n'+nm+(ph?'\n문의 '+ph:'');
sns='📢 '+nm+' '+kd+' 안내\n\n🗓 '+span+'\n'+(rs?rs+'(으)로 '+kd+'합니다.\n':'')+'✅ '+f(R)+'부터 정상 영업해요!\n헛걸음하시지 않도록 미리 알려 드려요 🙏\n\n#'+nm.replace(/\s/g,'')+' #'+kd.replace(/\s/g,'');
sms='['+nm+'] '+span+' '+kd+'입니다. '+f(R)+'부터 정상 영업해요. 늘 감사합니다!';}
var T=[['가게 문 앞 안내문',door],['네이버 플레이스·인스타 소식',sns],['단골 문자·카톡',sms]];
o.innerHTML='<div>'+BARO.esc(nm)+' · '+kd+'</div><div class="big">'+BARO.esc(head)+'</div>'+
T.map(function(x,i){return '<div style="background:#fff;border-radius:12px;padding:14px;margin-top:10px"><b>'+x[0]+'</b>'+(i===2?' <small>('+x[1].length+'자)</small>':'')+'<pre style="white-space:pre-wrap;font:inherit;margin:6px 0'+(i===0?';font-size:18px;font-weight:700;text-align:center':'')+'">'+BARO.esc(x[1])+'</pre><button type="button" class="btn ghost" data-k="'+i+'">이 글 복사</button></div>'}).join('')+
'<p>배달앱·네이버 스마트플레이스·지도 앱의 휴무 설정은 각 앱에서 따로 바꿔야 손님이 헛걸음하지 않아요. 남은 날짜는 <a href="/apps/dday/">D-day 계산기</a>, 손님 리뷰 답글은 <a href="/apps/reviewreply/">리뷰 답글 만들기</a>로 이어서 챙기세요.</p>';
o.querySelectorAll('button[data-k]').forEach(function(b){b.onclick=function(){BARO.copy(T[+b.dataset.k][1])}});
window._r=nm+' '+head+'\n\n'+sns;}
['nm','kd','sd','ed','hr','ph','rs'].forEach(function(i){$(i).addEventListener('input',run)});run();""", note="입력한 날짜로 요일과 영업 재개일을 계산해 글을 만드는 도구이며 내용은 서버로 보내지 않습니다. 공휴일·대체공휴일 여부는 따로 확인하고, 각 플랫폼의 휴무 설정도 함께 바꿔 주세요.")

APPS["isa"] = dict(title="ISA 절세 효과 계산기", desc="ISA(개인종합자산관리계좌)에서 이자·배당 수익과 손실을 넣으면 일반 계좌로 냈을 세금과 ISA로 냈을 세금을 나란히 계산해 얼마를 아끼는지 보여 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="g">이자·배당 등 과세 대상 수익 합계(원)</label><input id="g" inputmode="numeric" value="5,000,000"><small>ISA 안에서 만기까지 생긴 수익 합계</small></div>
<div class="field"><label for="l">같은 기간 손실 합계(원)</label><input id="l" inputmode="numeric" value="1,000,000"><small>ISA 안에서는 이익과 손실을 합쳐(손익통산) 계산해요</small></div></div>
<div class="field"><label>가입 유형</label><div class="chips" id="ty"></div></div>
<div class="row2"><div class="field"><label for="lim">비과세 한도(원)</label><input id="lim" inputmode="numeric" value="2,000,000"><small>유형을 고르면 바뀌어요. 세법 개정 시 직접 고쳐 넣으세요</small></div>
<div class="field"><label for="sr">한도 초과분 분리과세율(%)</label><input id="sr" inputmode="decimal" value="9.9"></div></div>
<div class="field"><label for="nr">일반 계좌 세율(%)</label><input id="nr" inputmode="decimal" value="15.4"><small>이자·배당소득세 14% + 지방소득세 1.4%</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var TY=[['일반형',2000000],['서민형·농어민형',4000000]];
$('ty').innerHTML=TY.map(function(x,i){return '<button type="button" class="chip" data-i="'+i+'" aria-pressed="'+(i===0)+'">'+x[0]+'</button>'}).join('');
$('ty').onclick=function(e){var b=e.target.closest('button');if(!b)return;$('lim').value=TY[+b.dataset.i][1].toLocaleString('ko-KR');[].forEach.call($('ty').children,function(c){c.setAttribute('aria-pressed',c===b)});calc();};
function calc(){var G=Math.max(0,BARO.num($('g').value)),L=Math.max(0,BARO.num($('l').value)),LIM=Math.max(0,BARO.num($('lim').value)),sr=BARO.num($('sr').value)/100,nr=BARO.num($('nr').value)/100,o=$('out');
if(!(G>0)){o.innerHTML='수익 합계를 넣어 주세요.';window._r='';return;}
var net=Math.max(0,G-L),over=Math.max(0,net-LIM),tN=Math.round(G*nr),tI=Math.round(over*sr),sv=tN-tI;
o.innerHTML='<div>순이익 '+BARO.won(net)+' (수익 '+BARO.won(G)+' − 손실 '+BARO.won(L)+') · 비과세 한도 '+BARO.won(LIM)+'</div><div class="big">세금 '+BARO.won(sv)+' 절약</div>'+
'<table><tr><th>구분</th><th>세금 계산</th><th>세금</th></tr><tr><td>일반 계좌</td><td>'+BARO.won(G)+' × '+(nr*100).toFixed(1)+'%</td><td>'+BARO.won(tN)+'</td></tr><tr><td>ISA</td><td>'+(over?BARO.won(over)+' × '+(sr*100).toFixed(1)+'%':'한도 안 → 비과세')+'</td><td>'+BARO.won(tI)+'</td></tr></table>'+
'<p>일반 계좌는 손실이 나도 이자·배당에 세금이 붙지만, ISA는 손실을 빼고 남은 순이익에만 과세해요. 만기 후 연금 계좌로 옮기는 방법 등은 가입 금융회사에 확인하세요.</p>'+
'<p>매달 얼마씩 모으면 얼마가 되는지는 <a href="/apps/compound/">복리 계산기</a>, 연금저축 세액공제는 <a href="/apps/pensionded/">연금저축·IRP 세액공제 계산기</a>로 이어서 보세요.</p>';
window._r='ISA로 하면 세금 '+BARO.won(sv)+' 절약 (일반 계좌 '+BARO.won(tN)+' → ISA '+BARO.won(tI)+')';}
['g','l','lim','sr','nr'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육·참고용 계산기이며 특정 상품 가입이나 투자 권유가 아닙니다. 비과세 한도·세율·의무 가입 기간·과세 대상 범위는 세법 개정과 상품에 따라 달라질 수 있으니 가입 금융회사와 국세청에서 꼭 확인하세요.")

APPS["jeonsesafe"] = dict(title="깡통전세 위험 점검기", desc="집 매매 시세, 내 전세 보증금, 등기부등본의 근저당(채권최고액)과 먼저 들어온 세입자 보증금을 넣으면 전세가율과 경매로 넘어갔을 때 돌려받기 어려울 수 있는 금액을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="p">집 매매 시세(원)</label><input id="p" inputmode="numeric" value="300,000,000"><small>국토교통부 실거래가·KB시세 등으로 확인</small></div>
<div class="field"><label for="d">내 전세 보증금(원)</label><input id="d" inputmode="numeric" value="210,000,000"></div></div>
<div class="row2"><div class="field"><label for="s">근저당 등 나보다 앞선 채권(원)</label><input id="s" inputmode="numeric" value="30,000,000"><small>등기부등본 을구의 ‘채권최고액’ 합계</small></div>
<div class="field"><label for="t">먼저 들어온 다른 세입자 보증금(원)</label><input id="t" inputmode="numeric" value="0"><small>다가구·다세대라면 꼭 확인</small></div></div>
<div class="field"><label for="a">경매 때 예상 낙찰가율(%)</label><input id="a" inputmode="decimal" value="80"><small>예시 값이에요. 지역·주택 종류마다 크게 달라요</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var P=BARO.num($('p').value),D=Math.max(0,BARO.num($('d').value)),S=Math.max(0,BARO.num($('s').value)),T=Math.max(0,BARO.num($('t').value)),A=Math.min(150,Math.max(0,BARO.num($('a').value)))/100,o=$('out');
if(!(P>0&&D>0)){o.innerHTML='매매 시세와 전세 보증금을 넣어 주세요.';window._r='';return;}
var tot=D+S+T,rt=tot/P*100,jr=D/P*100,ret=Math.max(0,P*A-S-T),rec=Math.min(D,ret),sh=D-rec,
lv=rt<70?['🟢 비교적 낮음','빚과 보증금을 합쳐도 시세의 70% 아래예요.']:rt<=80?['🟡 주의','시세의 70~80%예요. 시세가 조금만 내려도 위험해질 수 있어요.']:['🔴 위험 신호','시세의 80%를 넘어요. 흔히 ‘깡통전세’를 의심하는 구간이에요.'];
o.innerHTML='<div>보증금 + 앞선 채권 = '+BARO.won(tot)+' / 시세 '+BARO.won(P)+'</div><div class="big">부채 비율 '+rt.toFixed(1)+'% · '+lv[0]+'</div><div>'+lv[1]+' (보증금만 본 전세가율 '+jr.toFixed(1)+'%)</div>'+
'<table><tr><th>경매로 넘어가면 (낙찰가율 '+(A*100).toFixed(0)+'%)</th><th>금액</th></tr><tr><td>예상 낙찰가</td><td>'+BARO.won(P*A)+'</td></tr><tr><td>앞선 채권·세입자 몫</td><td>− '+BARO.won(S+T)+'</td></tr><tr><td>내가 돌려받을 수 있는 돈</td><td>'+BARO.won(rec)+'</td></tr><tr><td><b>못 돌려받을 수 있는 돈</b></td><td><b>'+BARO.won(sh)+'</b></td></tr></table>'+
'<p><b>계약 전 확인할 것</b><br>· 등기부등본(갑구 소유자, 을구 근저당)을 계약 직전·잔금 날 다시 떼 보기<br>· 집주인 세금 체납 여부(미납 국세·지방세 열람)<br>· 전입신고와 확정일자는 이사 당일에<br>· 전세보증금 반환보증(주택도시보증공사·한국주택금융공사·서울보증 등) 가입이 되는지 미리 확인</p>'+
'<p>전세와 월세 중 무엇이 나은지는 <a href="/apps/jeonsevs/">전세 vs 월세 비용 비교 계산기</a>, 전환 금액은 <a href="/apps/rentconv/">전월세 전환 계산기</a>로 보세요.</p>';
window._r='우리 집 전세 부채 비율 '+rt.toFixed(1)+'% — '+lv[0].replace(/^\S+\s/,'')+(sh>0?' (경매 시 '+BARO.won(sh)+' 못 받을 수도)':'');}
['p','d','s','t','a'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="70%·80%는 흔히 쓰는 참고 구간일 뿐 공식 기준이 아니며, 경매 비용·최우선변제·세금 체납 등은 빠진 단순 계산입니다. 계약·보증 가입 여부는 공인중개사, 주택도시보증공사 등 공식 기관에서 꼭 확인하세요. 법률 자문이 아닌 참고용 도구입니다.")

APPS["depositsplit"] = dict(title="예금자보호 한도 나누기 계산기", desc="맡길 돈 전체와 금리·기간, 금융회사 한 곳당 보호 한도를 넣으면 만기 이자까지 한도 안에 들도록 몇 곳에 얼마씩 나눠 넣으면 되는지 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="t">맡길 돈 전체(원)</label><input id="t" inputmode="numeric" value="300,000,000"></div>
<div class="field"><label for="lim">한 곳당 보호 한도(원)</label><input id="lim" inputmode="numeric" value="100,000,000"><small>원금과 이자를 합친 금액 기준이에요. 바뀌면 고쳐 넣으세요</small></div></div>
<div class="row2"><div class="field"><label for="r">연 금리(%, 세전)</label><input id="r" inputmode="decimal" value="3"></div>
<div class="field"><label for="m">기간(개월)</label><input id="m" inputmode="numeric" value="12"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var T=Math.max(0,BARO.num($('t').value)),L=Math.max(0,BARO.num($('lim').value)),r=Math.max(0,BARO.num($('r').value))/100,m=Math.min(120,Math.max(1,Math.round(BARO.num($('m').value)))),o=$('out');
if(!(T>0&&L>0)){o.innerHTML='맡길 돈과 보호 한도를 넣어 주세요.';window._r='';return;}
var f=1+r*m/12,mx=Math.floor(L/f/100000)*100000;if(mx<=0){o.innerHTML='한도가 너무 작아요.';window._r='';return;}
var n=Math.ceil(T/mx),rows='',left=T;
for(var i=1;i<=n&&i<=30;i++){var a=Math.min(mx,left);left-=a;rows+='<tr><td>'+i+'번째 금융회사</td><td>'+BARO.won(a)+'</td><td>'+BARO.won(Math.round(a*f))+'</td></tr>';}
o.innerHTML='<div>한 곳당 원금은 '+BARO.won(mx)+'까지 (만기 원리금 '+BARO.won(Math.round(mx*f))+' ≤ 한도 '+BARO.won(L)+')</div><div class="big">'+n+'곳에 나눠 넣기</div>'+
'<table><tr><th>어디에</th><th>넣을 원금</th><th>만기 원리금(세전)</th></tr>'+rows+'</table>'+
'<p><b>알아 둘 점</b><br>· 같은 금융회사의 여러 지점·여러 상품은 합쳐서 한 곳으로 봐요.<br>· 새마을금고·신협·농축수협 단위조합 등은 예금보험공사가 아닌 각자의 보호 제도를 따라요.<br>· 펀드·주식 같은 투자 상품은 보호 대상이 아니에요.</p>'+
'<p>여러 곳에 나눈 예금을 매달 만기로 돌리려면 <a href="/apps/windmill/">예금 풍차돌리기 계산기</a>, 비상금 크기는 <a href="/apps/emergency/">비상금 목표 계산기</a>로 보세요.</p>';
window._r=BARO.won(T)+'을 예금자보호 한도 안에 두려면 '+n+'곳에 '+BARO.won(mx)+'씩 나눠 넣기';}
['t','lim','r','m'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="단리·세전 이자로 계산한 참고용 도구이며 특정 금융회사·상품 권유가 아닙니다. 보호 한도·대상 상품·적용 기관은 제도 변경에 따라 달라질 수 있으니 예금보험공사와 각 금융회사에서 꼭 확인하세요.")

APPS["regex"] = dict(title="정규식 테스트기", desc="정규식(정규 표현식)과 시험할 글을 넣으면 맞는 부분을 색으로 표시하고 개수·위치·그룹을 보여 주며, 바꿀 글을 넣으면 한꺼번에 바꾼 결과도 만들어 줍니다. 전화번호·이메일·날짜 같은 자주 쓰는 식도 바로 고를 수 있습니다.", body=r"""
<div class="field"><label>자주 쓰는 식</label><div class="chips" id="ps"></div></div>
<div class="field"><label for="re">정규식</label><input id="re" spellcheck="false" autocomplete="off" value="\d{2,3}-\d{3,4}-\d{4}" style="font-family:monospace"></div>
<div class="field"><label><input type="checkbox" id="fg" style="width:auto" checked> 모두 찾기(g)</label> <label><input type="checkbox" id="fi" style="width:auto"> 대소문자 무시(i)</label> <label><input type="checkbox" id="fm" style="width:auto"> 여러 줄(m)</label></div>
<div class="field"><label for="tx">시험할 글</label><textarea id="tx" spellcheck="false">담당: 김바로 010-1234-5678 / 사무실 02-345-6789
문의 메일 help@baroapp.kr, 팩스 031-987-6543
주문번호 2026-12-20-001</textarea></div>
<div class="field"><label for="rp">바꿀 글(선택)</label><input id="rp" spellcheck="false" placeholder="예: ***-****-****  또는  $1" value=""><small>$1, $2 로 괄호 그룹을 넣을 수 있어요</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var PS=[['전화번호','\\d{2,3}-\\d{3,4}-\\d{4}'],['이메일','[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+'],['인터넷 주소','https?:\\/\\/[^\\s]+'],['날짜 YYYY-MM-DD','\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])'],['한글만','[가-힣]+'],['숫자만','\\d+'],['빈 줄','^\\s*$']];
$('ps').innerHTML=PS.map(function(x,i){return '<button type="button" class="chip" data-i="'+i+'">'+x[0]+'</button>'}).join('');
$('ps').onclick=function(e){var b=e.target.closest('button');if(!b)return;var x=PS[+b.dataset.i];$('re').value=x[1].replace(/\\\\/g,'\\');if(x[0]==='빈 줄')$('fm').checked=true;run();};
function run(){var o=$('out'),src=$('re').value,fl=($('fg').checked?'g':'')+($('fi').checked?'i':'')+($('fm').checked?'m':''),tx=$('tx').value,re;
if(!src){o.innerHTML='정규식을 넣어 주세요.';window._r='';return;}
try{re=new RegExp(src,fl.indexOf('g')<0?fl+'g':fl);}catch(err){o.innerHTML='<div class="big">⚠ 식에 오류가 있어요</div><div>'+BARO.esc(err.message)+'</div>';window._r='';return;}
var ms=[],m,last=0,h='';while((m=re.exec(tx))!==null){ms.push(m);if(m[0]===''){re.lastIndex++;}if(ms.length>=500||!$('fg').checked)break;}
ms.forEach(function(x){if(x[0]==='')return;h+=BARO.esc(tx.slice(last,x.index))+'<mark style="background:#FFE08A;border-radius:4px">'+BARO.esc(x[0])+'</mark>';last=x.index+x[0].length;});h+=BARO.esc(tx.slice(last));
var rows=ms.slice(0,50).map(function(x,i){return '<tr><td>'+(i+1)+'</td><td style="word-break:break-all"><code>'+BARO.esc(x[0])+'</code></td><td>'+x.index+'</td><td style="word-break:break-all">'+(x.length>1?x.slice(1).map(function(g,j){return '$'+(j+1)+'='+BARO.esc(g===undefined?'':g)}).join(' '):'-')+'</td></tr>'}).join('');
var rp=$('rp').value,rep='';if(rp){try{rep=tx.replace(new RegExp(src,fl),rp);}catch(e2){rep='';}}
o.innerHTML='<div>/'+BARO.esc(src)+'/'+fl+'</div><div class="big">'+ms.length+'곳 일치'+(ms.length>=500?'(500개까지만)':'')+'</div>'+
'<div style="white-space:pre-wrap;word-break:break-all;background:#fff;border-radius:10px;padding:12px;margin:8px 0;font-family:monospace;font-size:14px">'+h+'</div>'+
(ms.length?'<table><tr><th style="width:40px">#</th><th>찾은 글</th><th style="width:60px">위치</th><th>그룹</th></tr>'+rows+'</table>':'<div>맞는 부분이 없어요. 띄어쓰기·대소문자·여러 줄(m) 설정을 확인해 보세요.</div>')+
(rp?'<p><b>바꾼 결과</b></p><div style="white-space:pre-wrap;word-break:break-all;background:#fff;border-radius:10px;padding:12px;font-family:monospace;font-size:14px">'+BARO.esc(rep)+'</div>':'')+
'<p>찾은 목록에서 겹치는 줄을 지우려면 <a href="/apps/dedupe/">목록 중복 정리기</a>, 전화번호·이메일을 가리려면 <a href="/apps/mask/">개인정보 가리기</a>를 쓰세요.</p>';
window._r=rp?rep:'정규식 /'+src+'/'+fl+' → '+ms.length+'곳 일치'+(ms.length?': '+ms.slice(0,5).map(function(x){return x[0]}).join(', '):'');}
['re','fg','fi','fm','tx','rp'].forEach(function(i){$(i).addEventListener('input',run)});run();""", note="자바스크립트(브라우저) 정규식 문법으로 동작합니다. 파이썬·엑셀·자바 등 다른 프로그램은 문법이 조금 다를 수 있으니 실제로 쓸 곳에서 한 번 더 확인하세요.")

APPS["handover"] = dict(title="업무 인수인계서 만들기", desc="퇴사·휴직·부서 이동 때 넘길 업무, 진행 중인 일, 거래처, 자료 위치, 주의할 점을 칸에 채우면 바로 출력·공유할 수 있는 인수인계서를 만들고 빠진 항목을 알려 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="fr">인계자(넘기는 사람)</label><input id="fr" value="김바로 대리"></div>
<div class="field"><label for="to">인수자(받는 사람)</label><input id="to" value="이앱 주임"></div></div>
<div class="row2"><div class="field"><label for="dp">부서·직무</label><input id="dp" value="마케팅팀 / SNS 운영"></div>
<div class="field"><label for="dt">인계일</label><input id="dt" type="date"></div></div>
<div class="field"><label for="ws">담당 업무 (한 줄에 하나: 업무 | 주기 | 메모)</label><textarea id="ws" style="min-height:110px">인스타그램 게시물 발행 | 주 3회 | 월·수·금 오전 10시
월간 광고 성과 보고 | 매월 첫째 주 | 대시보드에서 내려받아 정리
협찬 문의 메일 응대 | 수시 | 3일 안에 답장</textarea></div>
<div class="field"><label for="ip">진행 중인 일 (한 줄에 하나: 일 | 마감 | 상태)</label><textarea id="ip" style="min-height:80px">연말 이벤트 카드뉴스 | 12/26 | 시안 2차 수정 중</textarea></div>
<div class="field"><label for="ct">거래처·연락처 (한 줄에 하나)</label><textarea id="ct" style="min-height:70px">디자인 외주 박OO 실장 | 메일로만 연락</textarea></div>
<div class="field"><label for="fl">자료·계정 위치</label><textarea id="fl" style="min-height:70px">공유 드라이브 > 마케팅 > 2026 SNS
광고 계정은 팀장님께 권한 이전 요청</textarea><small>⚠ 비밀번호는 여기에 적지 말고 직접 만나서 바꾸게 하세요</small></div>
<div class="field"><label for="nt">주의할 점·노하우</label><textarea id="nt" style="min-height:70px">게시물 문구는 발행 전 팀장 확인 필수</textarea></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
(function(){var d=new Date();$('dt').value=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');})();
function lines(id){return $(id).value.split('\n').map(function(s){return s.trim()}).filter(Boolean)}
function tbl(arr,hd){if(!arr.length)return '  (없음)\n';return arr.map(function(s,i){var p=s.split('|').map(function(x){return x.trim()});return '  '+(i+1)+'. '+p[0]+(p[1]?' — '+hd[0]+': '+p[1]:'')+(p[2]?' / '+hd[1]+': '+p[2]:'')}).join('\n')+'\n'}
function gen(){var W=lines('ws'),I=lines('ip'),C=lines('ct'),F=lines('fl'),N=lines('nt'),miss=[],o=$('out');
if(!$('fr').value.trim())miss.push('인계자');if(!$('to').value.trim())miss.push('인수자');if(!W.length)miss.push('담당 업무');if(!F.length)miss.push('자료 위치');
var pw=/(비밀번호|비번|password|pw\s*[:=])/i.test($('fl').value+$('nt').value+$('ct').value);
var t='업무 인수인계서\n\n인계자: '+$('fr').value.trim()+'\n인수자: '+$('to').value.trim()+'\n부서·직무: '+$('dp').value.trim()+'\n인계일: '+$('dt').value+'\n\n1. 담당 업무\n'+tbl(W,['주기','메모'])+'\n2. 진행 중인 일\n'+tbl(I,['마감','상태'])+'\n3. 거래처·연락처\n'+tbl(C,['연락',''])+'\n4. 자료·계정 위치\n'+(F.length?F.map(function(s){return '  · '+s}).join('\n'):'  (없음)')+'\n\n5. 주의할 점\n'+(N.length?N.map(function(s){return '  · '+s}).join('\n'):'  (없음)')+'\n\n6. 확인\n  인계자: ________ (서명)   인수자: ________ (서명)   확인자: ________ (서명)';
o.innerHTML='<div>담당 업무 '+W.length+'건 · 진행 중 '+I.length+'건 · 거래처 '+C.length+'곳</div><div class="big">'+(miss.length?'⚠ 빠진 항목 '+miss.length+'개':'✅ 인수인계서 완성')+'</div>'+(miss.length?'<div>채워 주세요: '+miss.join(', ')+'</div>':'')+(pw?'<div style="color:#B91C1C;font-weight:700">⚠ 비밀번호로 보이는 글이 있어요. 문서에서 지우고 직접 전달하세요.</div>':'')+
'<pre style="white-space:pre-wrap;font:inherit;background:#fff;border-radius:10px;padding:14px;margin-top:10px">'+BARO.esc(t)+'</pre>'+
'<p>남은 할 일의 순서를 정하려면 <a href="/apps/priority/">할 일 우선순위 정리</a>, 인수자에게 보낼 메일은 <a href="/apps/bizmail/">업무 메일 만들기</a>를 쓰세요.</p>';
window._r=t;}
['fr','to','dp','dt','ws','ip','ct','fl','nt'].forEach(function(i){$(i).addEventListener('input',gen)});gen();""", note="회사 양식이 따로 있으면 그 양식을 우선하세요. 개인정보·비밀번호·영업 비밀은 문서에 적지 말고 회사 규정에 맞게 전달하세요.")

APPS["imgprompt"] = dict(title="AI 이미지 프롬프트 만들기", desc="그리고 싶은 장면과 용도·스타일·분위기·조명을 고르면 ChatGPT·Gemini·미드저니 같은 이미지 AI에 바로 붙여 넣을 한국어·영어 프롬프트와 화면 비율, 빼야 할 것까지 한 번에 만들어 줍니다.", body=r"""
<div class="field"><label for="sb">무엇을 그릴까요?</label><textarea id="sb" style="min-height:70px">카페 창가 나무 테이블에 놓인 라떼 한 잔과 작은 화분</textarea></div>
<div class="row2"><div class="field"><label for="us">용도(비율)</label><select id="us"><option value="1:1|인스타그램 피드">인스타그램 피드 1:1</option><option value="4:5|상세페이지·인스타 세로">상세페이지·인스타 세로 4:5</option><option value="16:9|블로그·유튜브 썸네일">블로그·유튜브 썸네일 16:9</option><option value="9:16|쇼츠·릴스·스토리">쇼츠·릴스·스토리 9:16</option><option value="3:2|발표 자료·배너">발표 자료·배너 3:2</option></select></div>
<div class="field"><label for="lt">조명</label><select id="lt"><option value="부드러운 자연광|soft natural window light">부드러운 자연광</option><option value="따뜻한 오후 햇살|warm golden hour sunlight">따뜻한 오후 햇살</option><option value="밝은 스튜디오 조명|bright even studio lighting">밝은 스튜디오 조명</option><option value="은은한 밤 조명|moody low-key night lighting">은은한 밤 조명</option></select></div></div>
<div class="field"><label>스타일</label><div class="chips" id="st"></div></div>
<div class="field"><label>분위기</label><div class="chips" id="md"></div></div>
<div class="field"><label for="ng">빼고 싶은 것</label><input id="ng" value="글자, 워터마크, 로고, 흐릿함"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var ST=[['실사 사진','사실적인 사진','photorealistic photo, 35mm lens, shallow depth of field'],['일러스트','부드러운 일러스트','soft flat illustration, clean lines'],['3D 렌더','귀여운 3D 렌더','cute 3D render, clay style'],['수채화','수채화','watercolor painting, paper texture'],['미니멀','미니멀 디자인','minimal design, lots of negative space']],
MD=[['따뜻한','따뜻하고 아늑한','warm and cozy'],['차분한','차분하고 깔끔한','calm and clean'],['생동감','밝고 생동감 있는','vibrant and lively'],['고급스러운','고급스럽고 세련된','premium and elegant']],SI=0,MI=0;
function chips(id,arr,get,set){$(id).innerHTML=arr.map(function(x,i){return '<button type="button" class="chip" data-i="'+i+'" aria-pressed="'+(i===get())+'">'+x[0]+'</button>'}).join('');$(id).onclick=function(e){var b=e.target.closest('button');if(!b)return;set(+b.dataset.i);[].forEach.call($(id).children,function(c){c.setAttribute('aria-pressed',c===b)});gen();};}
chips('st',ST,function(){return SI},function(i){SI=i});chips('md',MD,function(){return MI},function(i){MI=i});
function gen(){var sb=$('sb').value.trim(),u=$('us').value.split('|'),l=$('lt').value.split('|'),s=ST[SI],m=MD[MI],ng=$('ng').value.trim(),o=$('out');
if(!sb){o.innerHTML='그릴 장면을 적어 주세요.';window._r='';return;}
var ko=sb+'. '+s[1]+' 스타일, '+m[1]+' 분위기, '+l[0]+'. '+u[1]+'용 '+u[0]+' 비율. 주제가 화면 가운데에 또렷하게 보이게.'+(ng?' 넣지 말 것: '+ng+'.':''),
en='['+sb+'], '+s[2]+', '+m[2]+' mood, '+l[1]+', centered composition, highly detailed --ar '+u[0]+(ng?' --no '+ng.replace(/\s*,\s*/g,', '):'');
o.innerHTML='<div>'+BARO.esc(u[1])+' · '+s[0]+' · '+m[0]+' · '+u[0]+'</div><div class="big">프롬프트 2개 완성</div>'+
'<p><b>한국어 (ChatGPT·Gemini 등)</b></p><pre style="white-space:pre-wrap;font:inherit;background:#fff;border-radius:10px;padding:12px">'+BARO.esc(ko)+'</pre>'+
'<p><b>영어 (미드저니 등)</b> — 대괄호 안 장면은 영어로 바꿔 넣으면 더 정확해요</p><pre style="white-space:pre-wrap;font:inherit;background:#fff;border-radius:10px;padding:12px">'+BARO.esc(en)+'</pre>'+
'<p>만든 그림에 글을 넣어 카드로 만들려면 <a href="/apps/quotecard/">문장 카드 이미지 만들기</a>, 비율을 다시 맞추려면 <a href="/apps/imgcrop/">사진 비율 맞춰 자르기</a>를 쓰세요.</p>';
window._r=ko;}
['sb','us','lt','ng'].forEach(function(i){$(i).addEventListener('input',gen)});gen();""", note="프롬프트 문장만 만들어 주는 도구이며 이미지는 각 AI 서비스에서 만들어집니다. 실존 인물·유명 캐릭터·상표를 흉내 낸 그림은 권리 침해가 될 수 있으니 피하고, 각 서비스의 이용 규칙을 확인하세요.")

APPS["chapters"] = dict(title="유튜브 챕터(타임스탬프) 만들기", desc="영상 구간의 시작 시간과 제목을 적으면 유튜브 설명란에 그대로 붙여 넣을 챕터 목록을 정리해 주고, 0:00 시작·3개 이상·구간당 10초 이상 같은 챕터 규칙을 지켰는지 점검합니다.", body=r"""
<div class="field"><label for="tx">구간 목록 (한 줄에 하나: 시작 시간 제목)</label><textarea id="tx" spellcheck="false">0:00 인트로
1:25 오늘 다룰 3가지
4:10 첫 번째 - 통장 쪼개기
9:45 두 번째 - 자동이체 설정
15:30 마무리와 다음 영상 예고</textarea><small>1:25, 01:25, 1:02:30 모두 돼요. 순서가 섞여도 시간순으로 정리해요</small></div>
<div class="row2"><div class="field"><label for="ln">영상 전체 길이(선택)</label><input id="ln" value="17:02" placeholder="예: 17:02"></div>
<div class="field"><label for="pf">앞에 붙일 말(선택)</label><input id="pf" value="⏱ 목차"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function ps(t){var m=String(t).trim().match(/^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/);if(!m)return -1;return m[3]!==undefined?(+m[1])*3600+(+m[2])*60+(+m[3]):(+m[1])*60+(+m[2]);}
function fm(s,h){var hh=Math.floor(s/3600),mm=Math.floor(s%3600/60),ss=s%60;return h?hh+':'+String(mm).padStart(2,'0')+':'+String(ss).padStart(2,'0'):mm+':'+String(ss).padStart(2,'0');}
function run(){var L=$('tx').value.split('\n'),cs=[],bad=[],o=$('out');
L.forEach(function(x,i){x=x.trim();if(!x)return;var m=x.match(/^\(?\[?(\d{1,2}:\d{1,2}(?::\d{1,2})?)\]?\)?\s*[-–—.:]?\s*(.*)$/);if(!m||ps(m[1])<0){bad.push(i+1);return;}cs.push({s:ps(m[1]),t:m[2].trim()||'제목 없음'});});
cs.sort(function(a,b){return a.s-b.s});var w=[],ln=ps($('ln').value),fixed=false;
if(!cs.length){o.innerHTML='시간과 제목을 한 줄에 하나씩 적어 주세요. 예: 0:00 인트로';window._r='';return;}
if(cs[0].s!==0){cs.unshift({s:0,t:'인트로'});fixed=true;w.push('첫 챕터가 0:00이 아니라서 ‘0:00 인트로’를 넣었어요.');}
for(var i=1;i<cs.length;i++){if(cs[i].s===cs[i-1].s)w.push(fm(cs[i].s,false)+' 시간이 두 번 있어요.');else if(cs[i].s-cs[i-1].s<10)w.push('‘'+cs[i-1].t+'’ 구간이 10초보다 짧아요.');}
if(ln>0){var lt=cs[cs.length-1];if(lt.s>=ln)w.push('마지막 챕터가 영상 길이보다 늦어요.');else if(ln-lt.s<10)w.push('마지막 구간이 10초보다 짧아요.');}
if(cs.length<3)w.push('챕터는 3개 이상이어야 유튜브에 표시돼요.');if(bad.length)w.push(bad.join(', ')+'번째 줄은 시간 형식을 못 읽었어요.');
var h=cs[cs.length-1].s>=3600||ln>=3600,txt=($('pf').value.trim()?$('pf').value.trim()+'\n':'')+cs.map(function(c){return fm(c.s,h)+' '+c.t}).join('\n');
var rows=cs.map(function(c,i){var e=i<cs.length-1?cs[i+1].s:(ln>0?ln:-1);return '<tr><td>'+fm(c.s,h)+'</td><td>'+BARO.esc(c.t)+'</td><td>'+(e>=0?fm(e-c.s,false):'-')+'</td></tr>'}).join('');
o.innerHTML='<div>챕터 '+cs.length+'개'+(ln>0?' · 영상 '+fm(ln,ln>=3600):'')+'</div><div class="big">'+(w.length?'⚠ 확인할 점 '+w.length+'개':'✅ 챕터 규칙 통과')+'</div>'+(w.length?'<div>'+w.map(BARO.esc).join('<br>')+'</div>':'')+
'<pre style="white-space:pre-wrap;font:inherit;background:#fff;border-radius:10px;padding:12px;margin-top:10px">'+BARO.esc(txt)+'</pre><table><tr><th>시작</th><th>제목</th><th>길이</th></tr>'+rows+'</table>'+
'<p>설명란 전체를 만들려면 <a href="/apps/ytdesc/">유튜브 설명란 만들기</a>, 대본 길이는 <a href="/apps/script/">대본 읽는 시간 계산기</a>로 확인하세요.</p>';
window._r=txt;}
['tx','ln','pf'].forEach(function(i){$(i).addEventListener('input',run)});run();""", note="유튜브 챕터 규칙(첫 시간 0:00, 3개 이상, 구간당 10초 이상)을 기준으로 점검합니다. 규칙이나 표시 방식은 유튜브 정책에 따라 바뀔 수 있으니 올린 뒤 영상 진행 막대에서 확인하세요.")

APPS["quotecard"] = dict(title="문장 카드 이미지 만들기", desc="한 줄 문장이나 공지를 적고 색 조합과 크기(정사각·세로·스토리)를 고르면 글자 크기와 줄바꿈을 자동으로 맞춘 카드 이미지를 만들어 PNG로 내려받게 해 줍니다. 인스타·카카오톡·블로그용 명언·공지 카드에 씁니다.", body=r"""
<div class="field"><label for="tx">카드에 넣을 문장</label><textarea id="tx" style="min-height:90px">작게 시작해도 괜찮아요.
매일 하는 사람이 결국 멀리 갑니다.</textarea><small>엔터로 줄을 나눌 수 있어요. 남의 글을 쓸 때는 출처를 꼭 적으세요</small></div>
<div class="row2"><div class="field"><label for="by">아래 작은 글(이름·출처)</label><input id="by" value="— 바로앱"></div>
<div class="field"><label for="sz">크기</label><select id="sz"><option value="1080,1080">정사각 1080×1080</option><option value="1080,1350">세로 1080×1350</option><option value="1080,1920">스토리 1080×1920</option></select></div></div>
<div class="field"><label>색 조합</label><div class="chips" id="th"></div></div>
<div class="field"><label for="al">정렬</label><select id="al"><option value="center">가운데</option><option value="left">왼쪽</option></select></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var TH=[['네이비','#0F2347','#FFFFFF','#E5B324'],['크림','#FFF8E7','#1F2937','#B45309'],['블랙','#111111','#FFFFFF','#9CA3AF'],['골드','#E5B324','#0F2347','#0F2347'],['민트','#E6F4F1','#134E4A','#0F766E']],TI=0,URLX=null,FF='"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
$('th').innerHTML=TH.map(function(x,i){return '<button type="button" class="chip" data-i="'+i+'" aria-pressed="'+(i===0)+'"><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:'+x[1]+';border:1px solid #ccc;margin-right:6px;vertical-align:-1px"></span>'+x[0]+'</button>'}).join('');
$('th').onclick=function(e){var b=e.target.closest('button');if(!b)return;TI=+b.dataset.i;[].forEach.call($('th').children,function(c){c.setAttribute('aria-pressed',c===b)});draw();};
function wrap(x,t,mw){var out=[];t.split('\n').forEach(function(p){var ws=p.split(' '),ln='';ws.forEach(function(w){var tr=ln?ln+' '+w:w;if(x.measureText(tr).width<=mw){ln=tr;return;}if(ln)out.push(ln);ln='';var cur='';for(var k=0;k<w.length;k++){if(x.measureText(cur+w[k]).width>mw&&cur){out.push(cur);cur=w[k];}else cur+=w[k];}ln=cur;});out.push(ln);});return out;}
function draw(){var tx=$('tx').value.trim(),o=$('out'),W=+$('sz').value.split(',')[0],H=+$('sz').value.split(',')[1],t=TH[TI],al=$('al').value;
if(!tx){o.innerHTML='카드에 넣을 문장을 적어 주세요.';window._r='';return;}
var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d'),pad=110,mw=W-pad*2,fs=96,lines,lh;
x.fillStyle=t[1];x.fillRect(0,0,W,H);
for(;fs>=36;fs-=4){x.font='800 '+fs+'px '+FF;lines=wrap(x,tx,mw);lh=fs*1.45;if(lines.length*lh<=H*0.62)break;}
var th=lines.length*lh,y0=(H-th)/2+fs*0.95,xx=al==='center'?W/2:pad;x.textAlign=al;x.fillStyle=t[2];
lines.forEach(function(l,i){x.fillText(l,xx,y0+i*lh)});
x.fillStyle=t[3];x.fillRect(al==='center'?W/2-40:pad,y0-fs-50,80,8);
var by=$('by').value.trim();if(by){x.font='600 40px '+FF;x.fillStyle=t[3];x.fillText(by,xx,Math.min(H-pad,y0+th+40));}
x.font='500 26px '+FF;x.textAlign='right';x.globalAlpha=0.5;x.fillStyle=t[2];x.fillText('baroapp.kr',W-40,H-36);x.globalAlpha=1;
c.toBlob(function(b){if(URLX)URL.revokeObjectURL(URLX);URLX=URL.createObjectURL(b);
o.innerHTML='<div>'+W+'×'+H+'px · '+t[0]+' · 글자 '+fs+'px · '+lines.length+'줄</div><div class="big">카드 이미지 완성</div><img src="'+URLX+'" alt="만든 문장 카드 미리보기" style="width:100%;max-width:360px;height:auto;display:block;margin:10px 0;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,.15)">'+
'<p><a class="btn navy" href="'+URLX+'" download="baro_card_'+W+'x'+H+'.png">⬇ PNG 내려받기</a></p><p>긴 글을 여러 장 카드뉴스로 나누려면 <a href="/apps/cardnews/">카드뉴스 문구 나누기</a>, 올릴 때 쓸 해시태그는 <a href="/apps/hashtag/">해시태그 만들기</a>를 쓰세요.</p>';},'image/png');
window._r='“'+tx.replace(/\n/g,' ')+'” 문장 카드를 1분 만에 만들었어요';}
['tx','by','sz','al'].forEach(function(i){$(i).addEventListener('input',draw)});draw();""", note="카드는 브라우저 안에서만 만들어지고 서버로 보내지지 않습니다. 글꼴은 기기에 설치된 기본 한글 글꼴을 쓰므로 기기마다 모양이 조금 다를 수 있습니다. 남의 글·책 문장을 옮길 때는 출처를 밝히고 저작권을 확인하세요.")

APPS["delivery"] = dict(title="배달 주문 1건 남는 돈 계산기", desc="배달앱 주문 금액, 재료비, 중개·결제 수수료, 사장님이 내는 배달비, 쿠폰, 포장비를 넣으면 주문 한 건에 실제로 남는 돈과 남는 비율, 목표 비율을 맞추려면 받아야 할 주문 금액을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="p">주문 금액(원)</label><input id="p" inputmode="numeric" value="20,000"></div>
<div class="field"><label for="f">재료비(원가, 원)</label><input id="f" inputmode="numeric" value="7,000"></div></div>
<div class="row2"><div class="field"><label for="c">중개 수수료(%)</label><input id="c" inputmode="decimal" value="7.8"><small>예시 값 — 내 배달앱 계약 조건으로 바꾸세요</small></div>
<div class="field"><label for="k">결제·카드 수수료(%)</label><input id="k" inputmode="decimal" value="3"><small>예시 값 — 정산서에서 확인</small></div></div>
<div class="row2"><div class="field"><label for="d">사장님 부담 배달비(원)</label><input id="d" inputmode="numeric" value="2,900"></div>
<div class="field"><label for="q">사장님 부담 쿠폰·할인(원)</label><input id="q" inputmode="numeric" value="0"></div></div>
<div class="row2"><div class="field"><label for="b">포장·용기비(원)</label><input id="b" inputmode="numeric" value="500"></div>
<div class="field"><label for="n">한 달 배달 주문 수(건)</label><input id="n" inputmode="numeric" value="600"></div></div>
<div class="field"><label for="g">목표로 남길 비율(%)</label><input id="g" inputmode="decimal" value="40"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var P=BARO.num($('p').value),F=Math.max(0,BARO.num($('f').value)),c=BARO.num($('c').value)/100,k=BARO.num($('k').value)/100,D=Math.max(0,BARO.num($('d').value)),Q=Math.max(0,BARO.num($('q').value)),B=Math.max(0,BARO.num($('b').value)),N=Math.max(0,Math.round(BARO.num($('n').value))),G=BARO.num($('g').value)/100,o=$('out');
if(!(P>0)){o.innerHTML='주문 금액을 넣어 주세요.';window._r='';return;}
var fee=Math.round(P*(c+k)),net=P-fee-D-Q-B-F,rt=net/P*100,den=1-c-k-G,need=den>0?Math.ceil((D+Q+B+F)/den/100)*100:0;
var rows=[['중개·결제 수수료',fee],['배달비',D],['쿠폰·할인',Q],['포장·용기',B],['재료비',F]].map(function(x){return '<tr><td>'+x[0]+'</td><td>− '+BARO.won(x[1])+'</td><td>'+(x[1]/P*100).toFixed(1)+'%</td></tr>'}).join('');
o.innerHTML='<div>주문 '+BARO.won(P)+'에서 빠지는 돈 '+BARO.won(P-net)+'</div><div class="big">한 건에 '+BARO.won(net)+' 남음 ('+rt.toFixed(1)+'%)</div>'+
'<table><tr><th>항목</th><th>금액</th><th>비율</th></tr>'+rows+'<tr><td><b>남는 돈</b></td><td><b>'+BARO.won(net)+'</b></td><td><b>'+rt.toFixed(1)+'%</b></td></tr></table>'+
'<div style="margin-top:8px">한 달 '+N.toLocaleString('ko-KR')+'건이면 약 <b>'+BARO.won(net*N)+'</b> (인건비·임대료·세금 빼기 전)</div>'+
'<div>'+(den>0?'남는 비율 '+(G*100).toFixed(0)+'%를 맞추려면 같은 원가로 주문 금액이 약 <b>'+BARO.won(need)+'</b>이어야 해요.':'목표 비율이 너무 높아요. 수수료와 합쳐 100%를 넘지 않게 해 주세요.')+'</div>'+
(net<0?'<div style="color:#B91C1C;font-weight:700">⚠ 팔수록 손해예요. 배달비·쿠폰 부담이나 메뉴 가격을 다시 보세요.</div>':'')+
'<p>메뉴별 원가율은 <a href="/apps/menucost/">메뉴 원가율 계산기</a>, 가게 전체가 남는 매출은 <a href="/apps/bep/">손익분기점 계산기</a>로 이어서 보세요.</p>';
window._r='배달 '+BARO.won(P)+' 주문 1건에 남는 돈 '+BARO.won(net)+' ('+rt.toFixed(1)+'%)';}
['p','f','c','k','d','q','b','n','g'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="수수료율·배달비 기본값은 계산을 보여 주기 위한 예시이며 실제 배달앱 요금이 아닙니다. 내 계약 조건과 정산서 숫자로 바꿔 넣으세요. 부가가치세·카드 수수료 우대·광고비는 빠진 참고용 계산입니다.")

APPS["govdocs"] = dict(title="정부지원사업 서류 준비 체크리스트", desc="정책자금 융자·창업 지원·R&D·고용 지원금·소상공인 지원 중 신청할 사업과 개인·법인 여부를 고르면 흔히 내는 서류 목록과 어디서 떼는지를 보여 주고, 준비한 것을 체크하며 남은 서류를 정리해 줍니다.", body=r"""
<div class="field"><label>신청할 사업 종류</label><div class="chips" id="ty"></div></div>
<div class="field"><label>사업자 형태</label><div class="chips" id="bz"></div></div>
<div class="field"><label for="dl">신청 마감일(선택)</label><input id="dl" type="date"></div>
<div id="list" style="margin-top:6px"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var TY=['정책자금 융자','창업 지원사업','R&D 과제','고용 지원금','소상공인 지원'],BZ=['개인사업자','법인'],TI=0,BI=0,CK={};
var D={c:[['사업자등록증명','홈택스·세무서'],['국세 납세증명서(완납증명)','홈택스·세무서'],['지방세 납세증명서','정부24·위택스'],['대표자 신분증 사본','본인 준비'],['사업계획서(공고문 양식)','공고문 첨부 양식']],
'법인':[['법인 등기사항전부증명서','인터넷등기소'],['주주명부','회사 보관 서류'],['법인 인감증명서','등기소·무인발급기']],
'개인사업자':[['대표자 주민등록등본(요구 시)','정부24']],
'정책자금 융자':[['부가가치세 과세표준증명','홈택스'],['최근 결산 재무제표(표준재무제표증명)','홈택스'],['4대 사회보험 가입자 명부','4대 사회보험 정보연계센터'],['기존 대출·보증 현황','거래 은행·신용정보원']],
'창업 지원사업':[['업력 확인용 서류(사업자등록증명 등)','홈택스'],['대표자 이력·경력 증빙(요구 시)','본인 준비'],['지식재산권 증빙(있을 때)','특허로'],['발표 자료(서류 통과 후)','본인 준비']],
'R&D 과제':[['연구개발계획서(공고문 양식)','공고문 첨부 양식'],['기업부설연구소·연구개발전담부서 인정서(있을 때)','한국산업기술진흥협회'],['최근 결산 재무제표','홈택스'],['참여 연구원 명단·재직 증빙','회사 준비']],
'고용 지원금':[['근로계약서','회사 보관 서류'],['임금대장·급여 이체 내역','회사·은행'],['4대 사회보험 가입 내역','4대 사회보험 정보연계센터'],['출근부·근무 기록','회사 보관 서류']],
'소상공인 지원':[['소상공인 확인서(요구 시)','소상공인 확인서 발급 시스템'],['매출 증빙(부가가치세 과세표준증명 등)','홈택스'],['임대차계약서(사업장)','본인 보관']]};
function chips(id,arr,get,set){$(id).innerHTML=arr.map(function(x,i){return '<button type="button" class="chip" data-i="'+i+'" aria-pressed="'+(i===get())+'">'+x+'</button>'}).join('');$(id).onclick=function(e){var b=e.target.closest('button');if(!b)return;set(+b.dataset.i);[].forEach.call($(id).children,function(c){c.setAttribute('aria-pressed',c===b)});build();};}
chips('ty',TY,function(){return TI},function(i){TI=i});chips('bz',BZ,function(){return BI},function(i){BI=i});
function items(){return D.c.concat(D[BZ[BI]],D[TY[TI]])}
function build(){var it=items();$('list').innerHTML='<table style="width:100%;border-collapse:collapse"><thead><tr><th style="text-align:left;width:44px">준비</th><th style="text-align:left">서류</th><th style="text-align:left">어디서</th></tr></thead><tbody>'+it.map(function(x,i){return '<tr><td><input type="checkbox" data-k="'+BARO.esc(x[0])+'" aria-label="'+BARO.esc(x[0])+' 준비 완료" style="width:22px;height:22px"'+(CK[x[0]]?' checked':'')+'></td><td>'+BARO.esc(x[0])+'</td><td>'+BARO.esc(x[1])+'</td></tr>'}).join('')+'</tbody></table>';
$('list').querySelectorAll('input').forEach(function(e){e.addEventListener('change',function(){CK[e.dataset.k]=e.checked;sum();})});sum();}
function sum(){var it=items(),left=it.filter(function(x){return !CK[x[0]]}),done=it.length-left.length,pct=Math.round(done/it.length*100),o=$('out'),dl=$('dl').value,dd='';
if(dl){var t=new Date();t.setHours(0,0,0,0);var n=Math.round((new Date(dl+'T00:00:00')-t)/864e5);dd=n>=0?' · 마감까지 '+n+'일':' · 마감일이 지났어요';}
o.innerHTML='<div>'+TY[TI]+' · '+BZ[BI]+dd+'</div><div class="big">'+done+'/'+it.length+' 준비 ('+pct+'%)</div><div style="background:#fff;border-radius:999px;height:14px;margin:8px 0;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:#E5B324"></div></div>'+
(left.length?'<div><b>남은 서류</b><br>'+left.map(function(x){return '· '+BARO.esc(x[0])+' — '+BARO.esc(x[1])}).join('<br>')+'</div>':'<div>✅ 목록의 서류를 모두 챙겼어요. 공고문의 추가 서류를 마지막으로 확인하세요.</div>')+
'<p>발급일 기준(보통 최근 1~3개월 이내)·원본/사본·날인 여부는 공고문마다 달라요. 기업마당·K-Startup·소상공인시장진흥공단 등 해당 사업 공고문을 꼭 확인하세요.</p>'+
'<p>신청 자격부터 보려면 <a href="/apps/fundcheck/">정책자금 1분 자격 진단</a>, 사업계획서 뼈대는 <a href="/apps/psst/">사업계획서 뼈대 만들기</a>를 쓰세요.</p>';
window._r=TY[TI]+' 서류 '+done+'/'+it.length+' 준비 완료'+(left.length?', 남은 서류: '+left.map(function(x){return x[0]}).join(', '):'');}
$('dl').addEventListener('input',sum);build();""", note="여러 지원사업에서 흔히 요구하는 서류를 모은 참고용 목록이며 특정 사업의 공식 서류 목록이 아닙니다. 지원 금액·자격·제출 서류는 사업과 연도마다 다르니 반드시 해당 공고문과 주관 기관에서 확인하세요.")

# ===== batch 20 (2026-12-21) =====
APPS["etffee"] = dict(title="ETF·펀드 보수 차이 계산기", desc="같은 돈을 같은 기간 넣을 때 총보수(운용 수수료) 0.5%와 0.05%처럼 보수만 다른 두 상품이 몇 년 뒤 얼마나 차이 나는지, 보수로 빠져나간 돈이 얼마인지 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="p">처음 넣는 돈(원)</label><input id="p" inputmode="numeric" value="10,000,000"></div>
<div class="field"><label for="m">매달 넣는 돈(원)</label><input id="m" inputmode="numeric" value="500,000"></div></div>
<div class="row2"><div class="field"><label for="r">연 수익률 가정(보수 빼기 전, %)</label><input id="r" inputmode="decimal" value="6"><small>예시 가정 — 미래 수익률은 알 수 없어요</small></div>
<div class="field"><label for="n">기간(년)</label><input id="n" inputmode="numeric" value="20"></div></div>
<div class="row2"><div class="field"><label for="fa">상품 A 총보수(연 %)</label><input id="fa" inputmode="decimal" value="0.5"></div>
<div class="field"><label for="fb">상품 B 총보수(연 %)</label><input id="fb" inputmode="decimal" value="0.05"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function fv(P,M,rate,n){var i=rate/12,b=P;for(var k=0;k<n*12;k++){b=b*(1+i)+M;}return b;}
function calc(){var P=Math.max(0,BARO.num($('p').value)),M=Math.max(0,BARO.num($('m').value)),r=BARO.num($('r').value)/100,n=Math.min(50,Math.max(1,Math.round(BARO.num($('n').value)))),fa=Math.max(0,BARO.num($('fa').value))/100,fb=Math.max(0,BARO.num($('fb').value))/100,o=$('out');
if(!(P+M>0)){o.innerHTML='넣는 돈을 입력해 주세요.';window._r='';return;}
var g=fv(P,M,r,n),A=fv(P,M,r-fa,n),B=fv(P,M,r-fb,n),prin=P+M*12*n,diff=B-A,rows='';
[1,3,5,10,15,20,30,40,50].filter(function(y){return y<=n}).concat(n).filter(function(y,i,a){return a.indexOf(y)===i}).forEach(function(y){var a=fv(P,M,r-fa,y),b=fv(P,M,r-fb,y);rows+='<tr><td>'+y+'년</td><td>'+BARO.won(a)+'</td><td>'+BARO.won(b)+'</td><td>'+BARO.won(b-a)+'</td></tr>';});
o.innerHTML='<div>'+n+'년 동안 넣은 돈 '+BARO.won(prin)+' · 보수 '+(fa*100).toFixed(2)+'% vs '+(fb*100).toFixed(2)+'%</div><div class="big">'+n+'년 뒤 '+BARO.won(Math.abs(diff))+' 차이</div>'+
'<table><tr><th>항목</th><th>상품 A</th><th>상품 B</th></tr><tr><td>예상 금액</td><td>'+BARO.won(A)+'</td><td>'+BARO.won(B)+'</td></tr><tr><td>보수가 없었다면</td><td colspan="2">'+BARO.won(g)+'</td></tr><tr><td>보수로 줄어든 돈</td><td>'+BARO.won(g-A)+'</td><td>'+BARO.won(g-B)+'</td></tr></table>'+
'<table><tr><th>기간</th><th>A</th><th>B</th><th>차이</th></tr>'+rows+'</table>'+
'<p>총보수 말고도 매매 수수료·세금·추적 오차가 있어요. 수익률을 바꿔 가며 보고 싶다면 <a href="/apps/compound/">복리 계산기</a>, 한 번에 넣을지 나눠 넣을지는 <a href="/apps/lumpdca/">한 번에 vs 나눠서 투자 비교</a>로 이어서 보세요.</p>';
window._r='보수 '+(fa*100).toFixed(2)+'%와 '+(fb*100).toFixed(2)+'% 차이, '+n+'년 뒤 '+BARO.won(Math.abs(diff))+' 벌어져요';}
['p','m','r','n','fa','fb'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육용 계산 예시이며 투자 권유가 아닙니다. 수익률은 가정일 뿐 미래 수익을 보장하지 않고, 보수는 '연 수익률 − 총보수'로 단순하게 반영한 월 복리 계산입니다. 실제 상품의 보수·세금·수수료는 투자설명서와 판매사에서 확인하세요.")

APPS["couplesplit"] = dict(title="부부·커플 생활비 나누기 계산기", desc="두 사람의 월소득과 함께 쓰는 생활비를 넣으면 반반으로 낼 때와 소득 비율대로 낼 때 각자 얼마를 내고 얼마가 남는지 나란히 비교해 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="na">사람 1 이름</label><input id="na" value="나"></div>
<div class="field"><label for="nb">사람 2 이름</label><input id="nb" value="짝꿍"></div></div>
<div class="row2"><div class="field"><label for="a">사람 1 월소득(세후, 원)</label><input id="a" inputmode="numeric" value="4,000,000"></div>
<div class="field"><label for="b">사람 2 월소득(세후, 원)</label><input id="b" inputmode="numeric" value="3,000,000"></div></div>
<div class="field"><label for="e">함께 쓰는 생활비(월, 원)</label><input id="e" inputmode="numeric" value="2,000,000"><small>월세·관리비·식비·공과금·통신비처럼 같이 쓰는 돈</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var A=Math.max(0,BARO.num($('a').value)),B=Math.max(0,BARO.num($('b').value)),E=Math.max(0,BARO.num($('e').value)),na=BARO.esc($('na').value.trim()||'사람 1'),nb=BARO.esc($('nb').value.trim()||'사람 2'),o=$('out');
if(!(A+B>0)){o.innerHTML='두 사람의 월소득을 넣어 주세요.';window._r='';return;}
var ra=A/(A+B),pa=Math.round(E*ra),pb=E-pa,h=E/2,ha=Math.round(h),hb=E-ha;
function pct(x,y){return y>0?(x/y*100).toFixed(1)+'%':'-'}
o.innerHTML='<div>생활비 '+BARO.won(E)+' · 소득 비율 '+(ra*100).toFixed(1)+' : '+(100-ra*100).toFixed(1)+'</div><div class="big">'+na+' '+BARO.won(pa)+' · '+nb+' '+BARO.won(pb)+'</div>'+
'<table><tr><th>방식</th><th>'+na+'</th><th>'+nb+'</th></tr>'+
'<tr><td>소득 비율로 내기</td><td>'+BARO.won(pa)+'<br><small>소득의 '+pct(pa,A)+' · 남는 돈 '+BARO.won(A-pa)+'</small></td><td>'+BARO.won(pb)+'<br><small>소득의 '+pct(pb,B)+' · 남는 돈 '+BARO.won(B-pb)+'</small></td></tr>'+
'<tr><td>반반 내기</td><td>'+BARO.won(ha)+'<br><small>소득의 '+pct(ha,A)+' · 남는 돈 '+BARO.won(A-ha)+'</small></td><td>'+BARO.won(hb)+'<br><small>소득의 '+pct(hb,B)+' · 남는 돈 '+BARO.won(B-hb)+'</small></td></tr></table>'+
(E>A+B?'<div style="color:#B91C1C;font-weight:700">⚠ 생활비가 두 사람 소득 합계보다 많아요.</div>':'')+
'<div style="margin-top:8px">소득 비율로 내면 두 사람 모두 소득의 같은 비율('+pct(E,A+B)+')을 내게 돼요. 반반과의 차이는 한 달 '+BARO.won(Math.abs(pa-ha))+'입니다.</div>'+
'<p>남는 돈을 통장별로 나누려면 <a href="/apps/splitbank/">월급 통장 쪼개기</a>, 여럿이 낸 돈 정산은 <a href="/apps/dutchpay/">더치페이 정산 계산기</a>를 쓰세요.</p>';
window._r='생활비 '+BARO.won(E)+' 소득 비율로 나누면 '+na+' '+BARO.won(pa)+', '+nb+' '+BARO.won(pb);}
['na','nb','a','b','e'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="정답이 있는 방식이 아니라 대화를 돕기 위한 비교용 계산입니다. 저축·용돈·개인 빚 같은 항목을 어떻게 나눌지는 두 사람이 함께 정하세요.")

APPS["revolving"] = dict(title="리볼빙(일부결제금액이월) 이자 계산기", desc="카드값 일부만 내고 나머지를 넘기는 리볼빙 잔액과 이자율, 매달 갚는 비율을 넣으면 다 갚는 데 몇 달이 걸리고 이자를 모두 얼마 내는지, 매달 정한 금액을 갚으면 얼마나 줄어드는지 비교합니다.", body=r"""
<div class="row2"><div class="field"><label for="bal">리볼빙 잔액(원)</label><input id="bal" inputmode="numeric" value="3,000,000"></div>
<div class="field"><label for="r">연 이자율(%)</label><input id="r" inputmode="decimal" value="17"><small>예시 값 — 카드사 명세서의 적용 이자율로 바꾸세요</small></div></div>
<div class="row2"><div class="field"><label for="pp">매달 갚는 비율(잔액의 %)</label><input id="pp" inputmode="decimal" value="10"></div>
<div class="field"><label for="mn">매달 최소로 내는 금액(원)</label><input id="mn" inputmode="numeric" value="50,000"><small>예시 값 — 카드사 약정 확인</small></div></div>
<div class="field"><label for="fx">비교: 매달 고정으로 갚을 금액(원)</label><input id="fx" inputmode="numeric" value="300,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function sim(B,i,fn){var m=0,ti=0;while(B>0.5&&m<600){var it=B*i;var pay=Math.min(B+it,fn(B));if(pay<=it)return {m:-1,ti:ti};B=B+it-pay;ti+=it;m++;}return {m:B>0.5?-1:m,ti:ti};}
function calc(){var B=Math.max(0,BARO.num($('bal').value)),r=Math.max(0,BARO.num($('r').value))/100,pp=Math.max(0,BARO.num($('pp').value))/100,mn=Math.max(0,BARO.num($('mn').value)),fx=Math.max(0,BARO.num($('fx').value)),i=r/12,o=$('out');
if(!(B>0)){o.innerHTML='리볼빙 잔액을 넣어 주세요.';window._r='';return;}
var a=sim(B,i,function(b){return Math.max(b*pp,mn)}),c=sim(B,i,function(){return fx});
function yr(m){return m<0?'다 못 갚아요(갚는 돈이 이자보다 적음)':m+'개월'+(m>=12?' (약 '+(m/12).toFixed(1)+'년)':'')}
o.innerHTML='<div>잔액 '+BARO.won(B)+' · 연 '+(r*100).toFixed(1)+'% · 첫 달 이자 약 '+BARO.won(B*i)+'</div><div class="big">'+(a.m<0?'이대로면 잔액이 줄지 않아요':'다 갚는 데 '+yr(a.m)+', 이자 '+BARO.won(a.ti))+'</div>'+
'<table><tr><th>갚는 방식</th><th>걸리는 기간</th><th>내는 이자 합계</th></tr><tr><td>잔액의 '+(pp*100).toFixed(0)+'% (최소 '+BARO.won(mn)+')</td><td>'+yr(a.m)+'</td><td>'+(a.m<0?'-':BARO.won(a.ti))+'</td></tr><tr><td>매달 '+BARO.won(fx)+' 고정</td><td>'+yr(c.m)+'</td><td>'+(c.m<0?'-':BARO.won(c.ti))+'</td></tr></table>'+
(a.m>0&&c.m>0?'<div style="margin-top:8px">고정 금액으로 갚으면 이자가 <b>'+BARO.won(a.ti-c.ti)+'</b> '+(a.ti>=c.ti?'줄어요':'늘어요')+'.</div>':'')+
'<p>새로 쓰는 카드값이 없다고 가정했어요. 리볼빙에 새 사용액이 더해지면 기간과 이자는 더 늘어납니다. 여러 빚을 어떤 순서로 갚을지는 <a href="/apps/debtplan/">빚 갚기 순서 계산기</a>, 할부와 비교는 <a href="/apps/cardinst/">카드 할부 수수료 계산기</a>로 보세요.</p>';
window._r='리볼빙 '+BARO.won(B)+', 이대로면 '+(a.m<0?'잔액이 줄지 않아요':yr(a.m)+' 동안 이자 '+BARO.won(a.ti));}
['bal','r','pp','mn','fx'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육용 계산 예시이며 금융 상품 권유가 아닙니다. 연 이자율을 12로 나눈 월 이자로 단순 계산했으며, 실제 카드사는 일할 계산·결제일·약정 조건에 따라 금액이 다릅니다. 정확한 금액은 카드사 명세서와 고객센터에서 확인하세요.")

APPS["okr"] = dict(title="OKR(목표·핵심결과) 만들기", desc="이번 분기 목표 한 문장과 숫자로 잴 핵심결과를 칸에 채우면 팀에 공유할 OKR 문서를 정리하고, 핵심결과가 숫자로 되어 있는지·개수가 적당한지·지금 몇 % 왔는지 점검해 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="tm">팀·사람</label><input id="tm" value="마케팅팀"></div>
<div class="field"><label for="pd">기간</label><input id="pd" value="2027년 1분기"></div></div>
<div class="field"><label for="ob">목표(Objective) — 가슴 뛰는 한 문장</label><input id="ob" value="우리 브랜드를 동네 1등 단골 가게로 만든다"></div>
<div class="field"><label for="kr">핵심결과(Key Results) — 한 줄에 하나: 지표 | 지금 값 | 목표 값 | 단위</label><textarea id="kr" style="min-height:110px">재방문 고객 수 | 120 | 200 | 명
네이버 리뷰 평균 별점 | 4.3 | 4.7 | 점
카카오 채널 친구 수 | 800 | 1500 | 명</textarea></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function gen(){var o=$('out'),L=$('kr').value.split('\n').map(function(s){return s.trim()}).filter(Boolean),warn=[],sum=0,cnt=0,txt='',ob=$('ob').value.trim();
if(!ob)warn.push('목표 문장을 적어 주세요.');if(L.length<2||L.length>5)warn.push('핵심결과는 보통 2~5개가 알맞아요(지금 '+L.length+'개).');
var rows=L.map(function(s,i){var p=s.split('|').map(function(x){return x.trim()}),nm=p[0]||'',cur=parseFloat((p[1]||'').replace(/,/g,'')),tg=parseFloat((p[2]||'').replace(/,/g,'')),u=p[3]||'',pr='';
if(!isFinite(cur)||!isFinite(tg)){warn.push((i+1)+'번 핵심결과에 숫자(지금 값·목표 값)가 없어요.');}
else if(tg===cur){warn.push((i+1)+'번은 목표 값이 지금 값과 같아요.');}
else{pr=0;cnt++;}
txt+='  KR'+(i+1)+'. '+nm+(isFinite(cur)&&isFinite(tg)?': '+cur.toLocaleString('ko-KR')+u+' → '+tg.toLocaleString('ko-KR')+u:'')+'\n';
return '<tr><td>KR'+(i+1)+'</td><td>'+BARO.esc(nm)+'</td><td>'+(isFinite(cur)?BARO.esc(cur.toLocaleString('ko-KR')+u):'-')+'</td><td>'+(isFinite(tg)?BARO.esc(tg.toLocaleString('ko-KR')+u):'-')+'</td></tr>';}).join('');
var doc=$('tm').value.trim()+' OKR · '+$('pd').value.trim()+'\n\nO. '+ob+'\n\n'+txt+'\n진행률 = (현재 값 − 시작 값) ÷ (목표 값 − 시작 값)\n매주 같은 요일에 숫자를 업데이트하고, 분기 말 0.7(70%) 안팎이면 도전적인 목표를 잘 세운 것으로 봅니다.';
o.innerHTML='<div>'+BARO.esc($('tm').value.trim())+' · '+BARO.esc($('pd').value.trim())+'</div><div class="big">'+(warn.length?'⚠ 고칠 곳 '+warn.length+'개':'✅ 숫자로 잴 수 있는 OKR 완성')+'</div>'+
(warn.length?'<div>'+warn.map(BARO.esc).join('<br>')+'</div>':'')+
'<table><tr><th>#</th><th>핵심결과</th><th>시작</th><th>목표</th></tr>'+rows+'</table>'+
'<pre style="white-space:pre-wrap;font:inherit;background:#fff;border-radius:10px;padding:14px;margin-top:10px">'+BARO.esc(doc)+'</pre>'+
'<p>OKR을 이번 주 할 일로 쪼개려면 <a href="/apps/priority/">할 일 우선순위 정리</a>, 매주 진행 보고는 <a href="/apps/weekly/">주간 업무 보고 만들기</a>로 이어 가세요.</p>';
window._r=$('pd').value.trim()+' OKR: '+ob+' (핵심결과 '+L.length+'개)';}
['tm','pd','ob','kr'].forEach(function(i){$(i).addEventListener('input',gen)});gen();""", note="OKR을 정리하는 문서 틀입니다. 0.7 안팎은 OKR을 쓰는 조직에서 흔히 쓰는 참고 기준일 뿐이며, 평가·보상 기준은 조직에서 정하세요.")

APPS["aipolicy"] = dict(title="사내 AI 사용 가이드라인 만들기", desc="회사에서 쓰는 AI 도구와 지킬 규칙(개인정보·고객 정보 입력 금지, 결과 검토, 저작권 확인, 문의 담당자)을 고르면 직원에게 바로 공지할 수 있는 사내 AI 사용 가이드라인 초안을 만들어 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="co">회사·팀 이름</label><input id="co" value="바로상사"></div>
<div class="field"><label for="ow">문의·승인 담당</label><input id="ow" value="경영지원팀 김바로 팀장"></div></div>
<div class="field"><label for="tl">쓸 수 있는 AI 도구(쉼표로 구분)</label><input id="tl" value="Claude, ChatGPT, Gemini"></div>
<div class="field"><label for="ok">이런 일에 써도 돼요(한 줄에 하나)</label><textarea id="ok" style="min-height:80px">메일·보고서 초안 쓰기
회의록 요약
엑셀 함수·문서 서식 도움</textarea></div>
<div class="field"><label>지킬 규칙</label><div id="rl"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var R=[['개인정보(주민등록번호·연락처·주소 등)를 입력하지 않는다',1],['고객사·거래처의 비공개 자료와 계약 내용을 입력하지 않는다',1],['비밀번호·API 키·계정 정보를 절대 입력하지 않는다',1],['AI가 만든 결과는 사람이 사실·숫자를 확인한 뒤 쓴다',1],['외부에 나가는 글·이미지는 저작권과 출처를 확인한다',1],['AI로 만든 콘텐츠를 외부에 낼 때는 필요하면 AI 활용 사실을 밝힌다',0],['회사 계정(업무용 요금제)으로만 쓰고 개인 계정에 업무 자료를 넣지 않는다',0],['새 AI 도구를 쓰기 전에 담당자 승인을 받는다',1]];
$('rl').innerHTML=R.map(function(x,i){return '<label style="display:flex;gap:8px;align-items:flex-start;margin:6px 0;font-weight:400"><input type="checkbox" data-i="'+i+'" style="width:20px;height:20px;flex:none"'+(x[1]?' checked':'')+'> <span>'+x[0]+'</span></label>'}).join('');
function gen(){var o=$('out'),co=$('co').value.trim()||'우리 회사',ow=$('ow').value.trim(),tl=$('tl').value.split(',').map(function(s){return s.trim()}).filter(Boolean),ok=$('ok').value.split('\n').map(function(s){return s.trim()}).filter(Boolean),rs=[];
$('rl').querySelectorAll('input').forEach(function(e){if(e.checked)rs.push(R[+e.dataset.i][0])});
var t=co+' AI 사용 가이드라인\n\n1. 목적\n  AI 도구를 안전하고 똑똑하게 써서 반복 업무 시간을 줄이고, 회사와 고객의 정보를 지키기 위한 기준입니다.\n\n2. 쓸 수 있는 도구\n'+(tl.length?tl.map(function(s){return '  · '+s}).join('\n'):'  (담당자에게 문의)')+'\n\n3. 이런 일에 쓸 수 있어요\n'+(ok.length?ok.map(function(s){return '  · '+s}).join('\n'):'  (없음)')+'\n\n4. 꼭 지킬 규칙\n'+(rs.length?rs.map(function(s,i){return '  '+(i+1)+') '+s}).join('\n'):'  (규칙을 골라 주세요)')+'\n\n5. 문제가 생기면\n  실수로 민감한 정보를 입력했거나 이상한 결과를 발견하면 바로 '+(ow||'담당자')+'에게 알려 주세요.\n\n6. 문의\n  '+(ow||'(담당자 미정)')+'\n\n이 가이드라인은 도구와 법령이 바뀌면 함께 고칩니다.';
var miss=[];if(!ow)miss.push('문의·승인 담당');if(!tl.length)miss.push('쓸 수 있는 도구');if(rs.length<3)miss.push('규칙(3개 이상 권장)');
o.innerHTML='<div>도구 '+tl.length+'개 · 허용 업무 '+ok.length+'개 · 규칙 '+rs.length+'개</div><div class="big">'+(miss.length?'⚠ 채울 곳: '+miss.join(', '):'✅ 공지용 초안 완성')+'</div>'+
'<pre style="white-space:pre-wrap;font:inherit;background:#fff;border-radius:10px;padding:14px;margin-top:10px">'+BARO.esc(t)+'</pre>'+
'<p>공지 전에 개인정보 보호 책임자나 법무 담당과 한 번 확인하세요. 직원 프롬프트 연습은 <a href="/apps/prompt/">업무 프롬프트 만들기</a>, 자료 속 개인정보를 지우려면 <a href="/apps/mask/">개인정보 가리기</a>를 쓰세요.</p>';
window._r=co+' AI 사용 가이드라인 초안: 규칙 '+rs.length+'개, 문의 '+(ow||'미정');window._doc=t;}
['co','ow','tl','ok'].forEach(function(i){$(i).addEventListener('input',gen)});$('rl').addEventListener('change',gen);gen();""", note="회사 내부 공지용 초안 틀이며 법률 자문이 아닙니다. 개인정보 보호법 등 관련 법령과 회사 보안 규정에 맞는지 담당자·전문가와 확인한 뒤 쓰세요.")

APPS["serp"] = dict(title="검색 결과 미리보기(제목·설명 길이 점검기)", desc="블로그·홈페이지의 제목과 설명(메타 설명)을 넣으면 검색 결과에 어떻게 보일지 미리 보여 주고, 글자 수와 화면 너비로 잘릴 위험이 있는지 점검합니다.", body=r"""
<div class="field"><label for="u">주소</label><input id="u" value="https://baroapp.kr/apps/serp/"></div>
<div class="field"><label for="t">제목(title)</label><input id="t" value="검색 결과 미리보기 — 제목·설명 길이 점검 | 바로앱"></div>
<div class="field"><label for="d">설명(meta description)</label><textarea id="d" style="min-height:80px">검색 결과 미리보기로 블로그와 홈페이지 제목·설명이 검색 결과에서 잘리지 않는지 설치 없이 바로 확인하세요. 글자 수와 화면 너비를 함께 보여 줍니다.</textarea></div>
<div class="field"><label for="kw">핵심 키워드(선택)</label><input id="kw" value="검색 결과 미리보기"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var cv=document.createElement('canvas').getContext('2d');function w(s,f){cv.font=f;return Math.round(cv.measureText(s).width);}
function cut(s,f,max){if(w(s,f)<=max)return s;var x=s;while(x.length&&w(x+'…',f)>max)x=x.slice(0,-1);return x+'…';}
function gen(){var u=$('u').value.trim(),t=$('t').value.trim(),d=$('d').value.replace(/\s+/g,' ').trim(),kw=$('kw').value.trim(),o=$('out'),TF='20px Arial, sans-serif',DF='14px Arial, sans-serif',TW=600,DW=920*2;
var tw=w(t,TF),dw=w(d,DF),is=[];
if(!t)is.push('제목이 비어 있어요.');else if(tw>TW)is.push('제목이 약 '+TW+'px보다 길어 뒤가 잘릴 수 있어요(지금 약 '+tw+'px).');else if(t.length<10)is.push('제목이 너무 짧아요. 무엇을 하는 페이지인지 담아 보세요.');
if(!d)is.push('설명이 비어 있어요. 비어 있으면 검색엔진이 본문에서 아무 문장이나 가져가요.');else if(dw>DW)is.push('설명이 두 줄(약 '+DW+'px)을 넘어 잘릴 수 있어요.');else if(d.length<40)is.push('설명이 짧아요. 누구에게 무엇이 좋은지 한 문장 더 넣어 보세요.');
if(kw){if(t.indexOf(kw)<0)is.push('제목에 핵심 키워드 "'+kw+'"가 없어요.');else if(t.indexOf(kw)>t.length/2)is.push('핵심 키워드를 제목 앞쪽으로 옮겨 보세요.');if(d&&d.indexOf(kw)<0)is.push('설명에 핵심 키워드가 없어요.');}
var host=u.replace(/^https?:\/\//,'').replace(/\/$/,'').split('/').join(' › ');
o.innerHTML='<div>제목 '+t.length+'자(약 '+tw+'px) · 설명 '+d.length+'자(약 '+dw+'px)</div><div class="big">'+(is.length?'⚠ 고칠 곳 '+is.length+'개':'✅ 잘리지 않을 길이예요')+'</div>'+
'<div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:14px;margin:10px 0;max-width:100%;overflow:hidden;font-family:Arial,sans-serif"><div style="font-size:13px;color:#4d5156;word-break:break-all">'+BARO.esc(host)+'</div><div style="font-size:20px;color:#1a0dab;line-height:1.3;margin:4px 0;word-break:keep-all">'+BARO.esc(cut(t,TF,TW))+'</div><div style="font-size:14px;color:#4d5156;line-height:1.55">'+BARO.esc(cut(d,DF,DW))+'</div></div>'+
(is.length?'<div>'+is.map(BARO.esc).join('<br>')+'</div>':'')+
'<p>길이 기준은 화면과 검색엔진에 따라 수시로 바뀌는 대략적인 값이에요. 제목 아이디어는 <a href="/apps/headline/">보도자료 제목 점검기</a>, 글 전체 점검은 <a href="/apps/blogcheck/">블로그 글 점검기</a>로 이어 보세요.</p>';
window._r='검색 결과 미리보기: 제목 '+t.length+'자 · 설명 '+d.length+'자 — '+(is.length?'고칠 곳 '+is.length+'개':'잘리지 않을 길이');}
['u','t','d','kw'].forEach(function(i){$(i).addEventListener('input',gen)});gen();""", note="검색 결과 모양을 흉내 낸 참고용 미리보기입니다. 실제로 보이는 제목·설명은 검색엔진이 정하며, 화면 크기와 기기에 따라 잘리는 위치가 달라집니다.")

APPS["webnovel"] = dict(title="웹소설 연재 분량·일정 계산기", desc="목표 회차, 한 회 분량(글자 수), 하루에 쓸 수 있는 글자 수, 주간 연재 횟수, 비축분을 넣으면 총 분량과 완결 날짜, 비축분이 언제 바닥나는지, 연재를 버티려면 하루에 몇 자를 써야 하는지 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="n">목표 회차(화)</label><input id="n" inputmode="numeric" value="100"></div>
<div class="field"><label for="c">한 회 분량(공백 포함, 자)</label><input id="c" inputmode="numeric" value="5,500"></div></div>
<div class="row2"><div class="field"><label for="d">하루에 쓰는 글자 수(자)</label><input id="d" inputmode="numeric" value="3,000"></div>
<div class="field"><label for="wd">일주일에 쓰는 날(일)</label><input id="wd" inputmode="numeric" value="6"></div></div>
<div class="row2"><div class="field"><label for="w">일주일 연재 횟수(회)</label><input id="w" inputmode="numeric" value="5"></div>
<div class="field"><label for="s">미리 써 둔 비축분(화)</label><input id="s" inputmode="numeric" value="10"></div></div>
<div class="field"><label for="st">연재 시작일</label><input id="st" type="date"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
(function(){var d=new Date();$('st').value=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');})();
function fmt(dt){return dt.getFullYear()+'년 '+(dt.getMonth()+1)+'월 '+dt.getDate()+'일'}
function calc(){var N=Math.max(0,Math.round(BARO.num($('n').value))),C=Math.max(0,BARO.num($('c').value)),D=Math.max(0,BARO.num($('d').value)),WD=Math.min(7,Math.max(0,Math.round(BARO.num($('wd').value)))),W=Math.min(14,Math.max(0,Math.round(BARO.num($('w').value)))),S=Math.min(N,Math.max(0,Math.round(BARO.num($('s').value)))),o=$('out');
if(!(N>0&&C>0&&W>0)){o.innerHTML='목표 회차·한 회 분량·주간 연재 횟수를 넣어 주세요.';window._r='';return;}
var tot=N*C,wr=D*WD/C,pubWk=Math.ceil(N/W),st=$('st').value?new Date($('st').value+'T00:00:00'):new Date(),end=new Date(st);end.setDate(end.getDate()+pubWk*7);
var need=Math.ceil(C*W/Math.max(1,WD)),left=(N-S)*C,wrWk=D*WD>0?Math.ceil(left/(D*WD)):-1,msg;
if(wr>=W)msg='쓰는 속도(주 '+wr.toFixed(1)+'화)가 연재 속도(주 '+W+'화)보다 빨라 비축분이 줄지 않아요.';
else{var wk=S/(W-wr),run=new Date(st);run.setDate(run.getDate()+Math.floor(wk*7));msg=(wk*7<pubWk*7?'⚠ 비축분이 약 '+wk.toFixed(1)+'주 뒤('+fmt(run)+'쯤) 바닥나요. 하루 '+need.toLocaleString('ko-KR')+'자 이상 써야 연재를 버틸 수 있어요.':'비축분이 완결까지 버텨요.');}
o.innerHTML='<div>총 '+N+'화 × '+C.toLocaleString('ko-KR')+'자 = '+tot.toLocaleString('ko-KR')+'자 (원고지 약 '+Math.ceil(tot/200).toLocaleString('ko-KR')+'매)</div><div class="big">주 '+W+'회 연재면 '+pubWk+'주 뒤 완결 ('+fmt(end)+'쯤)</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>일주일에 쓰는 분량</td><td>'+(D*WD).toLocaleString('ko-KR')+'자 (약 '+wr.toFixed(1)+'화)</td></tr><tr><td>일주일에 나가는 분량</td><td>'+(C*W).toLocaleString('ko-KR')+'자 ('+W+'화)</td></tr><tr><td>연재를 버티는 하루 최소 분량</td><td>'+need.toLocaleString('ko-KR')+'자 (주 '+WD+'일 쓰기)</td></tr><tr><td>남은 원고 다 쓰는 데</td><td>'+(wrWk<0?'-':wrWk+'주')+'</td></tr></table>'+
'<div style="margin-top:8px">'+msg+'</div>'+
'<p>원고 분량을 원고지로 바꿔 보려면 <a href="/apps/manuscript/">원고지 매수·원고료 계산기</a>, 연재 날짜를 달력으로 잡으려면 <a href="/apps/contentcal/">콘텐츠 발행 달력 만들기</a>를 쓰세요.</p>';
window._r='웹소설 '+N+'화 · '+tot.toLocaleString('ko-KR')+'자, 주 '+W+'회 연재로 '+fmt(end)+'쯤 완결';}
['n','c','d','wd','w','s','st'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="한 회 분량·연재 횟수 기본값은 계산을 보여 주기 위한 예시입니다. 플랫폼별 연재 규정·분량 기준은 각 플랫폼 공지에서 확인하세요. 원고지 매수는 200자 기준 단순 환산입니다.")

APPS["nps"] = dict(title="NPS(고객 추천 지수) 계산기", desc="‘이 가게를 친구에게 추천하시겠어요?’ 0~10점 설문 결과를 넣으면 추천·중립·비추천 비율과 NPS 점수를 계산하고, 목표 점수까지 추천 고객이 몇 명 더 필요한지 알려 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="p">추천(9~10점) 응답 수</label><input id="p" inputmode="numeric" value="120"></div>
<div class="field"><label for="m">중립(7~8점) 응답 수</label><input id="m" inputmode="numeric" value="50"></div></div>
<div class="row2"><div class="field"><label for="d">비추천(0~6점) 응답 수</label><input id="d" inputmode="numeric" value="30"></div>
<div class="field"><label for="g">목표 NPS 점수</label><input id="g" inputmode="numeric" value="50"></div></div>
<div class="field"><label for="raw">또는 점수 목록 붙여 넣기(선택, 쉼표·줄바꿈 구분)</label><textarea id="raw" style="min-height:70px" placeholder="10, 9, 7, 3, 10, 8 …"></textarea><small>목록을 넣으면 위 세 칸 대신 목록으로 계산해요</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var P=Math.max(0,Math.round(BARO.num($('p').value))),M=Math.max(0,Math.round(BARO.num($('m').value))),D=Math.max(0,Math.round(BARO.num($('d').value))),G=Math.min(99,Math.max(-100,BARO.num($('g').value))),raw=$('raw').value.trim(),src='응답 수',o=$('out');
if(raw){var s=raw.split(/[\s,]+/).map(Number).filter(function(x){return isFinite(x)&&x>=0&&x<=10&&Math.floor(x)===x});if(s.length){P=s.filter(function(x){return x>=9}).length;M=s.filter(function(x){return x>=7&&x<=8}).length;D=s.filter(function(x){return x<=6}).length;src='점수 목록 '+s.length+'개';}}
var n=P+M+D;if(!(n>0)){o.innerHTML='응답 수를 넣어 주세요.';window._r='';return;}
var pp=P/n*100,mp=M/n*100,dp=D/n*100,nps=Math.round(pp-dp),need=Math.max(0,Math.ceil((G*n/100-P+D)/(1-G/100)-1e-9));
var lab=nps>0?'추천하는 고객이 더 많아요':nps<0?'비추천 고객이 더 많아요':'추천과 비추천이 같아요';
o.innerHTML='<div>'+src+' · 응답 '+n+'명</div><div class="big">NPS '+(nps>0?'+':'')+nps+'</div><div>'+lab+'</div>'+
'<div style="display:flex;height:18px;border-radius:999px;overflow:hidden;margin:10px 0;background:#fff"><div style="width:'+pp+'%;background:#16A34A"></div><div style="width:'+mp+'%;background:#E5B324"></div><div style="width:'+dp+'%;background:#DC2626"></div></div>'+
'<table><tr><th>구분</th><th>응답</th><th>비율</th></tr><tr><td>추천(9~10)</td><td>'+P+'명</td><td>'+pp.toFixed(1)+'%</td></tr><tr><td>중립(7~8)</td><td>'+M+'명</td><td>'+mp.toFixed(1)+'%</td></tr><tr><td>비추천(0~6)</td><td>'+D+'명</td><td>'+dp.toFixed(1)+'%</td></tr></table>'+
'<div style="margin-top:8px">'+(nps>=G?'목표 NPS '+G+'점을 이미 넘었어요.':'다른 응답이 그대로일 때 추천 고객이 <b>'+need+'명</b> 더 있으면 목표 '+G+'점에 닿아요.')+'</div>'+
'<p>응답이 적으면(수십 명 이하) 점수가 크게 출렁이니 기간을 정해 꾸준히 모으세요. 비추천 고객의 이유는 <a href="/apps/returns/">반품 사유 분석기</a>처럼 분류해 보고, 리뷰 응대는 <a href="/apps/reviewreply/">리뷰 답글 만들기</a>로 이어 가세요.</p>';
window._r='우리 가게 NPS '+(nps>0?'+':'')+nps+'점 (응답 '+n+'명, 추천 '+pp.toFixed(0)+'%)';}
['p','m','d','g','raw'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="NPS = 추천 비율(%) − 비추천 비율(%)로 계산합니다. 업종·설문 방식에 따라 점수 수준이 크게 달라 다른 회사 점수와 단순 비교하기보다 우리 가게의 변화 추이를 보는 데 쓰세요.")

APPS["funnel"] = dict(title="영업 퍼널 목표 매출 역산 계산기", desc="이번 달 목표 매출과 평균 계약 금액, 문의 → 상담 → 견적 → 계약 단계별 전환율을 넣으면 목표를 채우려면 문의가 몇 건 들어와야 하는지 거꾸로 계산하고, 문의 1건 비용으로 필요한 마케팅 예산도 알려 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="R">목표 매출(원)</label><input id="R" inputmode="numeric" value="30,000,000"></div>
<div class="field"><label for="A">평균 계약 금액(원)</label><input id="A" inputmode="numeric" value="1,500,000"></div></div>
<div class="row2"><div class="field"><label for="c1">문의 → 상담 전환율(%)</label><input id="c1" inputmode="decimal" value="40"></div>
<div class="field"><label for="c2">상담 → 견적 전환율(%)</label><input id="c2" inputmode="decimal" value="50"></div></div>
<div class="row2"><div class="field"><label for="c3">견적 → 계약 전환율(%)</label><input id="c3" inputmode="decimal" value="30"></div>
<div class="field"><label for="cpl">문의 1건 얻는 비용(원, 선택)</label><input id="cpl" inputmode="numeric" value="20,000"></div></div>
<p style="margin:0 0 10px"><small>전환율 기본값은 예시예요. 지난 3~6개월 내 실제 숫자(계약 수 ÷ 견적 수 등)로 바꿔 넣으세요.</small></p>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var R=Math.max(0,BARO.num($('R').value)),A=Math.max(0,BARO.num($('A').value)),c1=BARO.num($('c1').value)/100,c2=BARO.num($('c2').value)/100,c3=BARO.num($('c3').value)/100,cpl=Math.max(0,BARO.num($('cpl').value)),o=$('out');
if(!(R>0&&A>0)){o.innerHTML='목표 매출과 평균 계약 금액을 넣어 주세요.';window._r='';return;}
if(!(c1>0&&c2>0&&c3>0)||c1>1||c2>1||c3>1){o.innerHTML='전환율은 0보다 크고 100 이하로 넣어 주세요.';window._r='';return;}
var k=Math.ceil(R/A-1e-9),q=Math.ceil(k/c3-1e-9),s=Math.ceil(q/c2-1e-9),l=Math.ceil(s/c1-1e-9),all=c1*c2*c3*100,bud=l*cpl;
var st=[['문의',l],['상담',s],['견적',q],['계약',k]],mx=l;
o.innerHTML='<div>목표 '+BARO.won(R)+' ÷ 평균 '+BARO.won(A)+' = 계약 '+k+'건 · 전체 전환율 '+all.toFixed(1)+'%</div><div class="big">문의 '+l.toLocaleString('ko-KR')+'건이 필요해요</div>'+
st.map(function(x){return '<div style="margin:6px 0"><div style="display:flex;justify-content:space-between"><span>'+x[0]+'</span><b>'+x[1].toLocaleString('ko-KR')+'건</b></div><div style="background:#fff;border-radius:999px;height:12px;overflow:hidden"><div style="height:100%;width:'+(x[1]/mx*100)+'%;background:#0F2347"></div></div></div>'}).join('')+
(cpl>0?'<div style="margin-top:8px">문의 1건 '+BARO.won(cpl)+'이면 마케팅 예산 약 <b>'+BARO.won(bud)+'</b> (목표 매출의 '+(bud/R*100).toFixed(1)+'%)</div>':'')+
'<div>견적 → 계약 전환율을 '+(c3*100).toFixed(0)+'%에서 '+Math.min(100,c3*100+10).toFixed(0)+'%로 올리면 필요한 문의가 '+Math.ceil(Math.ceil(Math.ceil(k/Math.min(1,c3+0.1)-1e-9)/c2-1e-9)/c1-1e-9).toLocaleString('ko-KR')+'건으로 줄어요.</div>'+
'<p>광고비 대비 매출은 <a href="/apps/roas/">광고 ROAS 계산기</a>, 고객 1명의 가치는 <a href="/apps/ltv/">LTV·CAC 계산기</a>로 이어서 보세요.</p>';
window._r='월 매출 '+BARO.won(R)+' 목표엔 문의 '+l+'건 → 계약 '+k+'건이 필요해요';}
['R','A','c1','c2','c3','cpl'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="단계마다 올림해서 거꾸로 계산한 참고용 숫자입니다. 전환율·문의 비용 기본값은 예시일 뿐 업종 평균이 아니며, 실제 영업 기록의 숫자로 바꿔 쓰세요.")

APPS["onepager"] = dict(title="회사 소개 한 장(원페이저) 만들기", desc="회사 이름, 한 줄 소개, 고객의 문제, 해결 방법, 차별점, 실적, 연락처를 칸에 채우면 투자자·거래처·기자에게 보낼 회사 소개 한 장을 정리하고, 빠진 칸과 너무 긴 문장을 알려 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="nm">회사 이름</label><input id="nm" value="바로상사"></div>
<div class="field"><label for="ct">연락처(이메일·홈페이지)</label><input id="ct" value="hello@example.com"></div></div>
<div class="field"><label for="ln">한 줄 소개</label><input id="ln" value="동네 가게 사장님의 예약·리뷰 관리를 대신해 주는 AI 비서"></div>
<div class="field"><label for="pb">고객의 문제</label><textarea id="pb" style="min-height:60px">혼자 가게를 보는 사장님은 예약 전화와 리뷰 답글에 하루 1~2시간을 씁니다.</textarea><small>숫자는 직접 확인한 것만 적으세요</small></div>
<div class="field"><label for="sv">해결 방법(우리 서비스)</label><textarea id="sv" style="min-height:60px">카카오톡 예약 응대와 리뷰 답글 초안을 AI가 만들고, 사장님은 승인만 누릅니다.</textarea></div>
<div class="field"><label for="df">차별점(한 줄에 하나)</label><textarea id="df" style="min-height:60px">설치 없이 카카오톡으로 사용
업종별 말투 맞춤</textarea></div>
<div class="field"><label for="tr">실적·고객(한 줄에 하나, 사실만)</label><textarea id="tr" style="min-height:60px"></textarea></div>
<div class="field"><label for="ask">원하는 것(투자·제휴·취재 등)</label><input id="ask" value="지역 상인회와의 시범 운영 제휴"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function L(id){return $(id).value.split('\n').map(function(s){return s.trim()}).filter(Boolean)}
function gen(){var v=function(i){return $(i).value.trim()},o=$('out'),df=L('df'),tr=L('tr'),miss=[],warn=[];
[['nm','회사 이름'],['ln','한 줄 소개'],['pb','고객의 문제'],['sv','해결 방법'],['ct','연락처']].forEach(function(x){if(!v(x[0]))miss.push(x[1])});
if(!df.length)miss.push('차별점');if(!tr.length)warn.push('실적·고객 칸이 비어 있어요. 시범 고객 수, 계약, 수상처럼 확인된 사실이 있으면 넣으세요(없으면 비워 두세요).');
if(v('ln').length>40)warn.push('한 줄 소개가 '+v('ln').length+'자예요. 40자 안쪽이면 더 잘 기억돼요.');
['pb','sv'].forEach(function(i){$(i).value.split(/[.!?。]\s*/).forEach(function(s){if(s.trim().length>80)warn.push('80자가 넘는 긴 문장이 있어요. 둘로 나눠 보세요.')})});
warn=warn.filter(function(x,i,a){return a.indexOf(x)===i});
var t=(v('nm')||'(회사 이름)')+'\n'+(v('ln')||'')+'\n\n■ 고객의 문제\n'+v('pb')+'\n\n■ 우리의 해결 방법\n'+v('sv')+'\n\n■ 차별점\n'+(df.length?df.map(function(s){return '· '+s}).join('\n'):'')+(tr.length?'\n\n■ 실적·고객\n'+tr.map(function(s){return '· '+s}).join('\n'):'')+(v('ask')?'\n\n■ 함께하고 싶은 일\n'+v('ask'):'')+'\n\n■ 연락처\n'+v('ct');
o.innerHTML='<div>'+t.replace(/\s/g,'').length+'자(공백 제외) · 차별점 '+df.length+'개 · 실적 '+tr.length+'개</div><div class="big">'+(miss.length?'⚠ 빠진 칸 '+miss.length+'개':'✅ 회사 소개 한 장 완성')+'</div>'+
(miss.length?'<div>채워 주세요: '+miss.join(', ')+'</div>':'')+(warn.length?'<div>'+warn.map(BARO.esc).join('<br>')+'</div>':'')+
'<pre style="white-space:pre-wrap;font:inherit;background:#fff;border-radius:10px;padding:14px;margin-top:10px">'+BARO.esc(t)+'</pre>'+
'<p>기자에게 보낼 때는 <a href="/apps/pressrelease/">보도자료 초안 만들기</a>, 지원사업 서류로 늘리려면 <a href="/apps/psst/">사업계획서 뼈대 만들기</a>로 이어 가세요.</p>';
window._r=(v('nm')||'회사')+' — '+v('ln');}
['nm','ct','ln','pb','sv','df','tr','ask'].forEach(function(i){$(i).addEventListener('input',gen)});gen();""", note="회사 소개 문서를 정리하는 틀입니다. 매출·고객 수·수상 같은 실적은 확인된 사실만 적고, 투자 유치 자료로 쓸 때는 관련 법령과 전문가 검토를 거치세요.")

APPS["medtax"] = dict(title="의료비 세액공제 계산기(연말정산)", desc="총급여와 본인·가족 의료비, 난임 시술비를 넣으면 총급여 3%를 넘는 부분부터 공제되는 구조로 연말정산 의료비 세액공제 예상액을 계산하고, 의료비를 얼마나 더 써야 공제가 시작되는지 알려 줍니다.", body=r"""
<div class="field"><label for="sal">총급여(원, 연봉에서 비과세 소득을 뺀 금액)</label><input id="sal" inputmode="numeric" value="50,000,000"></div>
<div class="row2"><div class="field"><label for="me">본인·65세 이상·장애인·6세 이하 등 의료비(원)</label><input id="me" inputmode="numeric" value="1,000,000"><small>한도 없이 공제되는 대상</small></div>
<div class="field"><label for="fa">그 밖의 부양가족 의료비(원)</label><input id="fa" inputmode="numeric" value="3,000,000"><small>공제 대상 금액 연 700만 원 한도</small></div></div>
<div class="row2"><div class="field"><label for="iv">난임 시술비(원)</label><input id="iv" inputmode="numeric" value="0"><small>공제율 30%</small></div>
<div class="field"><label for="ins">실손보험으로 돌려받은 금액(원)</label><input id="ins" inputmode="numeric" value="0"><small>그만큼 일반 의료비에서 빼고 계산</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var g=function(i){return Math.max(0,BARO.num($(i).value))},S=g('sal'),ME=g('me'),FA=g('fa'),IV=g('iv'),IN=g('ins'),o=$('out');
if(!(S>0)){o.innerHTML='총급여를 넣어 주세요.';window._r='';return;}
var t=IN;var fa=Math.max(0,FA-t);t=Math.max(0,t-FA);var me=Math.max(0,ME-t);t=Math.max(0,t-ME);var iv=Math.max(0,IV-t);
var th=S*0.03,r=th,fa2=Math.max(0,fa-r);r=Math.max(0,r-fa);var me2=Math.max(0,me-r);r=Math.max(0,r-me);var iv2=Math.max(0,iv-r);
var faC=Math.min(fa2,7000000),base=faC+me2,cr=Math.floor(base*0.15+iv2*0.30),loc=Math.floor(cr*0.1),tot=fa+me+iv,gap=Math.max(0,th-tot);
o.innerHTML='<div>총급여 3% 문턱 '+BARO.won(th)+' · 공제 대상 의료비 합계 '+BARO.won(tot)+'</div>'+
(cr>0?'<div class="big">세액공제 약 '+BARO.won(cr)+'</div><div>지방소득세(10%)까지 합치면 약 '+BARO.won(cr+loc)+' 세금이 줄어요</div>':'<div class="big">아직 공제가 없어요</div><div>의료비가 문턱('+BARO.won(th)+')보다 <b>'+BARO.won(gap)+'</b> 적어요. 가족 의료비를 한 사람에게 모으면 문턱을 넘기 쉬워요.</div>')+
'<table><tr><th>구분</th><th>문턱 뺀 뒤</th><th>공제율</th><th>공제액</th></tr><tr><td>그 밖의 가족</td><td>'+BARO.won(fa2)+(fa2>7000000?' (700만 원까지)':'')+'</td><td>15%</td><td>'+BARO.won(faC*0.15)+'</td></tr><tr><td>본인 등</td><td>'+BARO.won(me2)+'</td><td>15%</td><td>'+BARO.won(me2*0.15)+'</td></tr><tr><td>난임 시술비</td><td>'+BARO.won(iv2)+'</td><td>30%</td><td>'+BARO.won(iv2*0.3)+'</td></tr></table>'+
'<p>문턱(총급여 3%)은 그 밖의 가족 의료비 → 본인 등 → 난임 시술비 순서로 먼저 빼고 계산했어요. 의료비를 쓴 날짜·영수증은 국세청 연말정산 간소화 서비스에서 확인하세요. 카드 공제는 <a href="/apps/cardded/">신용카드 소득공제 계산기</a>, 연금 공제는 <a href="/apps/pensionded/">연금저축·IRP 세액공제 계산기</a>로 이어서 보세요.</p>';
window._r=cr>0?'연말정산 의료비 세액공제 약 '+BARO.won(cr)+' (지방세 포함 '+BARO.won(cr+loc)+')':'의료비 공제 문턱까지 '+BARO.won(gap)+' 남았어요';}
['sal','me','fa','iv','ins'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="연말정산 이해를 돕는 교육용 단순 계산입니다. 미숙아·선천성이상아 의료비(20%), 공제 대상 의료비 범위, 결정세액 한도(낼 세금보다 많이 돌려받을 수 없음) 등은 반영하지 않았으니 정확한 금액은 국세청 홈택스와 회사 담당자에게 확인하세요.")

APPS["ratecompare"] = dict(title="고정금리 vs 변동금리 비교 계산기", desc="대출 금액·기간과 고정금리, 변동금리 시작 금리, 앞으로 금리가 해마다 얼마나 오르내릴지 가정을 넣으면 두 방식의 총이자와 월 상환액 변화를 비교하고, 변동금리가 더 비싸지는 금리 상승 폭(손익 분기점)을 알려 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="P">대출 금액(원)</label><input id="P" inputmode="numeric" value="300,000,000"></div>
<div class="field"><label for="Y">대출 기간(년)</label><input id="Y" inputmode="numeric" value="30"></div></div>
<div class="row2"><div class="field"><label for="F">고정금리(연 %)</label><input id="F" inputmode="decimal" value="4.2"></div>
<div class="field"><label for="V">변동금리 시작 금리(연 %)</label><input id="V" inputmode="decimal" value="3.8"></div></div>
<div class="row2"><div class="field"><label for="D">변동금리가 해마다 바뀌는 폭(%p, 내리면 −)</label><input id="D" inputmode="decimal" value="0.2"></div>
<div class="field"><label for="K">그 변화가 이어지는 기간(년)</label><input id="K" inputmode="numeric" value="5"><small>그 뒤로는 금리가 그대로라고 가정</small></div></div>
<p style="margin:0 0 10px"><small>금리 변화 폭은 예측이 아니라 시나리오예요. 여러 값을 넣어 보세요. 원리금균등 상환, 변동금리는 1년마다 바뀐다고 계산해요.</small></p>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function sim(P,Y,v0,d,k){var n=Y*12,b=P,ti=0,pays=[],rate=v0;for(var m=0;m<n;m++){if(m%12===0){var y=m/12;rate=Math.max(0,v0+d*Math.min(y,k));var i=rate/1200,rem=n-m;var pm=i>0?b*i/(1-Math.pow(1+i,-rem)):b/rem;pays.push([y+1,rate,pm]);}var it=b*i;ti+=it;b-=pm-it;}return {ti:ti,pays:pays};}
function calc(){var P=Math.max(0,BARO.num($('P').value)),Y=Math.min(50,Math.max(1,Math.round(BARO.num($('Y').value)))),F=BARO.num($('F').value),V=BARO.num($('V').value),D=BARO.num($('D').value),K=Math.max(0,Math.round(BARO.num($('K').value))),o=$('out');
if(!(P>0)||F<0||V<0){o.innerHTML='대출 금액과 금리를 넣어 주세요.';window._r='';return;}
var f=sim(P,Y,F,0,0),v=sim(P,Y,V,D,K),diff=v.ti-f.ti;
var lo=-20,hi=20,ok=K>0&&sim(P,Y,V,lo,K).ti<f.ti&&sim(P,Y,V,hi,K).ti>f.ti,be=null;if(ok){for(var j=0;j<60;j++){var mid=(lo+hi)/2;if(sim(P,Y,V,mid,K).ti<f.ti)lo=mid;else hi=mid;}be=(lo+hi)/2;}
var rows=v.pays.filter(function(x,i){return i<Math.min(K+2,Y)}).map(function(x){return '<tr><td>'+x[0]+'년차</td><td>'+x[1].toFixed(2)+'%</td><td>'+BARO.won(x[2])+'</td><td>'+BARO.won(f.pays[0][2])+'</td></tr>'}).join('');
o.innerHTML='<div>고정 총이자 '+BARO.won(f.ti)+' · 변동 총이자 '+BARO.won(v.ti)+'</div><div class="big">'+(Math.abs(diff)<1?'두 방식이 같아요':(diff<0?'이 시나리오에선 변동이 '+BARO.won(-diff)+' 덜 내요':'이 시나리오에선 고정이 '+BARO.won(diff)+' 덜 내요'))+'</div>'+
(be!==null?'<div>변동금리가 해마다 <b>'+be.toFixed(2)+'%p</b>씩 '+K+'년 동안 바뀌면 두 방식의 총이자가 같아져요. 그보다 많이 오르면 고정이 유리해요.</div>':'')+
'<table><tr><th>기간</th><th>변동 금리</th><th>변동 월 상환</th><th>고정 월 상환</th></tr>'+rows+'</table>'+
'<p>갈아탈 때 드는 비용은 <a href="/apps/prepay/">중도상환수수료 계산기</a>와 <a href="/apps/refinance/">대출 갈아타기 이득 계산기</a>, 소득 대비 부담은 <a href="/apps/dsr/">DSR 계산기</a>로 이어서 보세요.</p>';
window._r=Math.abs(diff)<1?'고정·변동 총이자가 같아요':(diff<0?'변동금리가 총이자 '+BARO.won(-diff)+' 덜 내는 시나리오':'고정금리가 총이자 '+BARO.won(diff)+' 덜 내는 시나리오')+(be!==null?' (분기점: 해마다 '+be.toFixed(2)+'%p)':'');}
['P','Y','F','V','D','K'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육용 시나리오 계산이며 대출 상품 추천이나 금리 예측이 아닙니다. 실제 변동금리는 기준금리(COFIX 등)와 가산금리, 변동 주기·상한 조건에 따라 달라지니 대출 약정서와 금융회사에 확인하세요.")

APPS["cartax"] = dict(title="자동차세 계산기(승용차 배기량·차령)", desc="비영업용 승용차의 배기량과 처음 등록한 해를 넣으면 cc당 세율과 차령(오래된 정도) 경감을 반영해 1년 자동차세와 지방교육세, 6월·12월에 나눠 내는 금액을 계산합니다. 전기·수소차도 고를 수 있어요.", body=r"""
<div class="row2"><div class="field"><label for="tp">차 종류</label><select id="tp"><option value="g">휘발유·경유·LPG·하이브리드 승용</option><option value="e">전기·수소 승용</option></select></div>
<div class="field"><label for="cc">배기량(cc)</label><input id="cc" inputmode="numeric" value="1,998"><small>자동차등록증의 배기량</small></div></div>
<div class="row2"><div class="field"><label for="ry">처음 등록한 해</label><input id="ry" inputmode="numeric" value="2022"></div>
<div class="field"><label for="ty">세금을 낼 해</label><input id="ty" inputmode="numeric" value=""></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
$('ty').value=new Date().getFullYear();
function calc(){var tp=$('tp').value,cc=Math.max(0,Math.round(BARO.num($('cc').value))),ry=Math.round(BARO.num($('ry').value)),ty=Math.round(BARO.num($('ty').value)),o=$('out');
$('cc').disabled=tp==='e';
if(!(ry>1900&&ty>=ry)){o.innerHTML='처음 등록한 해와 세금을 낼 해를 확인해 주세요.';window._r='';return;}
var age=ty-ry+1,cut=Math.min(0.5,Math.max(0,(age-2)*0.05)),per=0,base;
if(tp==='e'){base=100000;}else{if(!(cc>0)){o.innerHTML='배기량을 넣어 주세요.';window._r='';return;}per=cc<=1000?80:cc<=1600?140:200;base=cc*per;}
var tax=Math.floor(base*(1-cut)),edu=Math.floor(tax*0.3),tot=tax+edu;
o.innerHTML='<div>'+(tp==='e'?'전기·수소 승용 정액 10만 원':cc.toLocaleString('ko-KR')+'cc × '+per+'원')+' · 차령 '+age+'년차'+(cut>0?' → '+Math.round(cut*100)+'% 경감':'')+'</div><div class="big">1년 약 '+BARO.won(tot)+'</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>자동차세 (경감 전)</td><td>'+BARO.won(base)+'</td></tr><tr><td>차령 경감 후 자동차세</td><td>'+BARO.won(tax)+'</td></tr><tr><td>지방교육세 (자동차세의 30%)</td><td>'+BARO.won(edu)+'</td></tr><tr><td><b>합계</b></td><td><b>'+BARO.won(tot)+'</b></td></tr><tr><td>6월·12월 한 번에</td><td>약 '+BARO.won(tot/2)+'</td></tr></table>'+
(tp!=='e'&&cut<0.5?'<div style="margin-top:8px">차령 경감은 3년차부터 해마다 5%씩 늘어 12년차에 최대 50%가 돼요.</div>':'')+
'<p>1월에 1년치를 미리 내는 연납 신청을 하면 할인을 받을 수 있어요(할인율은 해마다 위택스에서 확인). 기름값·보험료까지 합친 한 달 비용은 <a href="/apps/carcost/">자동차 유지비 계산기</a>, 할부라면 <a href="/apps/carloan/">자동차 할부 계산기</a>로 이어서 보세요.</p>';
window._r=(tp==='e'?'전기·수소차':cc.toLocaleString('ko-KR')+'cc')+' '+age+'년차 자동차세 1년 약 '+BARO.won(tot)+' (교육세 포함)';}
['tp','cc','ry','ty'].forEach(function(i){$(i).addEventListener('input',calc);$(i).addEventListener('change',calc)});calc();""", note="비영업용 승용차 기준 생활 정보용 계산입니다. 영업용·화물·승합차, 경차·다자녀·장애인 감면, 연납 할인은 반영하지 않았으며 실제 고지 금액은 위택스·이택스(서울)와 지자체 고지서로 확인하세요.")

APPS["leavepay"] = dict(title="연차수당 계산기(미사용 연차)", desc="월 통상임금(기본급과 매달 고정으로 받는 수당)과 쓰지 못한 연차 일수를 넣으면 통상시급·1일 통상임금을 구해 연차수당을 계산합니다. 퇴사할 때 남은 연차 정산에도 쓸 수 있어요.", body=r"""
<div class="field"><label for="w">월 통상임금(원)</label><input id="w" inputmode="numeric" value="3,000,000"><small>기본급 + 매달 똑같이 받는 고정 수당(성과급·연장수당 제외)</small></div>
<div class="row2"><div class="field"><label for="mh">월 소정근로시간</label><input id="mh" inputmode="decimal" value="209"><small>주 40시간이면 209시간(주휴 포함)</small></div>
<div class="field"><label for="dh">하루 소정근로시간</label><input id="dh" inputmode="decimal" value="8"></div></div>
<div class="field"><label for="d">쓰지 못한 연차(일)</label><input id="d" inputmode="decimal" value="5"><small>반차는 0.5일로 넣으세요</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var W=Math.max(0,BARO.num($('w').value)),MH=BARO.num($('mh').value),DH=BARO.num($('dh').value),D=Math.max(0,BARO.num($('d').value)),o=$('out');
if(!(W>0&&MH>0&&DH>0)){o.innerHTML='월 통상임금과 근로시간을 넣어 주세요.';window._r='';return;}
var h=W/MH,day=h*DH,pay=Math.floor(day*D);
o.innerHTML='<div>통상시급 '+BARO.won(h)+' (= '+BARO.won(W)+' ÷ '+MH+'시간)</div><div class="big">연차수당 약 '+BARO.won(pay)+'</div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>1일 통상임금 (시급 × '+DH+'시간)</td><td>'+BARO.won(day)+'</td></tr><tr><td>남은 연차</td><td>'+D+'일</td></tr><tr><td><b>연차수당 (세전)</b></td><td><b>'+BARO.won(pay)+'</b></td></tr></table>'+
'<p>연차수당도 근로소득이라 4대보험·소득세를 뗀 뒤 받아요. 회사가 연차 사용을 정식으로 권했는데 쓰지 않은 경우(연차 사용 촉진)에는 수당이 없을 수 있어요. 남은 연차 일수는 <a href="/apps/annualleave/">연차 계산기</a>, 퇴사 정산은 <a href="/apps/severance/">퇴직금 계산기</a>로 이어서 확인하세요.</p>';
window._r='남은 연차 '+D+'일 → 연차수당 약 '+BARO.won(pay)+' (세전)';}
['w','mh','dh','d'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="근로기준법 일반 원칙에 따른 참고용 계산입니다. 통상임금 범위, 회사 취업규칙·단체협약, 연차 사용 촉진 여부에 따라 달라지니 정확한 금액은 회사 인사 담당자나 고용노동부(국번 없이 1350)에 확인하세요.")

APPS["timelog"] = dict(title="작업 시간 기록기(타임 트래커)", desc="일 이름을 적고 시작·정지 버튼만 누르면 작업 시간이 쌓이고, 오늘과 이번 주 일별·작업별 합계와 시간당 단가로 청구 금액까지 계산합니다. 기록은 이 기기 브라우저에만 저장돼요.", body=r"""
<div class="row2"><div class="field"><label for="nm">지금 하는 일</label><input id="nm" value="고객사 제안서 작성" list="pl"><datalist id="pl"></datalist></div>
<div class="field"><label for="rate">시간당 단가(원, 선택)</label><input id="rate" inputmode="numeric" value="50,000"></div></div>
<div class="tools-row"><button type="button" class="btn navy" id="go">▶ 시작</button><button type="button" class="btn ghost" id="add15">+ 15분 직접 추가</button><button type="button" class="btn ghost" id="csv">CSV 복사</button><button type="button" class="btn ghost" id="clr">기록 모두 지우기</button></div>
<div class="field" style="margin-top:10px"><label>진행 중</label><div id="live" style="font-size:28px;font-weight:800">00:00:00</div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var K='baro_timelog_v1',S={run:null,logs:[]},TK=null;
try{var sv=JSON.parse(localStorage.getItem(K)||'null');if(sv&&sv.logs)S=sv;}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function hm(ms){var m=Math.round(ms/60000);return Math.floor(m/60)+'시간 '+(m%60)+'분'}
function hms(ms){var s=Math.floor(ms/1000),p=function(x){return (x<10?'0':'')+x};return p(Math.floor(s/3600))+':'+p(Math.floor(s/60)%60)+':'+p(s%60)}
function dk(t){var d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1<10?'0':'')+(d.getMonth()+1)+'-'+(d.getDate()<10?'0':'')+d.getDate()}
function tick(){$('live').textContent=S.run?hms(Date.now()-S.run.s):'00:00:00';}
function draw(){var o=$('out'),now=Date.now(),R=BARO.num($('rate').value),L=S.logs.slice();if(S.run)L.push({n:S.run.n,s:S.run.s,e:now});
var today=dk(now),wk=now-6*86400000,tt=0,byN={},byD={};L.forEach(function(x){var ms=x.e-x.s;if(dk(x.s)===today)tt+=ms;if(x.s>=wk){byN[x.n]=(byN[x.n]||0)+ms;byD[dk(x.s)]=(byD[dk(x.s)]||0)+ms;}});
var wt=0;Object.keys(byD).forEach(function(k){wt+=byD[k]});
$('go').textContent=S.run?'■ 정지 ('+S.run.n+')':'▶ 시작';$('pl').innerHTML=Object.keys(byN).map(function(n){return '<option value="'+BARO.esc(n)+'">'}).join('');
var rows=Object.keys(byN).sort(function(a,b){return byN[b]-byN[a]}).map(function(n){return '<tr><td>'+BARO.esc(n)+'</td><td>'+hm(byN[n])+'</td><td>'+(R>0?BARO.won(byN[n]/3600000*R):'-')+'</td></tr>'}).join('');
var days=Object.keys(byD).sort().reverse().map(function(k){return '<tr><td>'+k+'</td><td>'+hm(byD[k])+'</td></tr>'}).join('');
var rec=S.logs.slice(-5).reverse().map(function(x){var d=new Date(x.s);return '<li>'+BARO.esc(x.n)+' · '+(d.getMonth()+1)+'/'+d.getDate()+' '+d.getHours()+':'+(d.getMinutes()<10?'0':'')+d.getMinutes()+' · '+hm(x.e-x.s)+'</li>'}).join('');
o.innerHTML='<div>오늘 '+dk(now)+(S.run?' · 기록 중':'')+'</div><div class="big">오늘 '+hm(tt)+'</div><div>최근 7일 '+hm(wt)+(R>0?' · 청구 금액 약 '+BARO.won(wt/3600000*R):'')+'</div>'+
(rows?'<table><tr><th>작업(최근 7일)</th><th>시간</th><th>금액</th></tr>'+rows+'</table><table><tr><th>날짜</th><th>합계</th></tr>'+days+'</table>'+(rec?'<div style="margin-top:8px">최근 기록</div><ul>'+rec+'</ul>':''):'<p>아직 기록이 없어요. 일 이름을 적고 ▶ 시작을 누르거나 “+ 15분 직접 추가”로 지난 작업을 넣어 보세요.</p>')+
'<p>쌓인 시간으로 견적을 내려면 <a href="/apps/quote/">견적서 만들기</a>, 적정 단가는 <a href="/apps/dayrate/">프리랜서 적정 단가 계산기</a>로 이어 가세요.</p>';
window._r='오늘 '+hm(tt)+' 집중, 최근 7일 '+hm(wt)+' 기록';}
$('go').onclick=function(){if(S.run){S.logs.push({n:S.run.n,s:S.run.s,e:Date.now()});S.run=null;clearInterval(TK);}else{S.run={n:$('nm').value.trim()||'이름 없는 작업',s:Date.now()};TK=setInterval(tick,1000);}save();tick();draw();};
$('add15').onclick=function(){var e=Date.now();S.logs.push({n:$('nm').value.trim()||'이름 없는 작업',s:e-900000,e:e});save();draw();};
$('clr').onclick=function(){if(confirm('이 기기에 저장된 작업 기록을 모두 지울까요?')){S={run:null,logs:[]};clearInterval(TK);save();tick();draw();}};
$('csv').onclick=function(){var t='작업,시작,끝,분\n'+S.logs.map(function(x){return '"'+x.n.replace(/"/g,'""')+'",'+new Date(x.s).toLocaleString('ko-KR')+','+new Date(x.e).toLocaleString('ko-KR')+','+Math.round((x.e-x.s)/60000)}).join('\n');BARO.copy(t);};
$('rate').addEventListener('input',draw);if(S.run)TK=setInterval(tick,1000);setInterval(draw,30000);tick();draw();""", note="기록은 이 기기의 브라우저 저장소에만 남고 서버로 보내지 않습니다. 브라우저 기록을 지우거나 다른 기기에서 열면 보이지 않으니 중요한 기록은 CSV로 복사해 두세요.")

APPS["encode"] = dict(title="Base64·URL 인코딩 변환기", desc="글자를 Base64, URL(퍼센트) 인코딩, HTML 특수문자로 바꾸거나 거꾸로 되돌립니다. 한글도 깨지지 않게 UTF-8로 처리하고, 잘못된 입력이면 어디가 문제인지 알려 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="md">방식</label><select id="md"><option value="b64">Base64</option><option value="b64u">Base64 (URL용, -_ 사용)</option><option value="url">URL 인코딩 (주소 한 조각)</option><option value="urlf">URL 인코딩 (주소 전체)</option><option value="html">HTML 특수문자</option></select></div>
<div class="field"><label for="dir">방향</label><select id="dir"><option value="enc">바꾸기(인코딩)</option><option value="dec">되돌리기(디코딩)</option></select></div></div>
<div class="field"><label for="tx">입력</label><textarea id="tx" style="min-height:90px">바로앱 https://baroapp.kr/?q=한글 검색&x=1</textarea></div>
<div class="tools-row"><button type="button" class="btn ghost" id="sw">결과를 입력으로 옮기기</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function u8(s){return new TextEncoder().encode(s)}
function b64e(s){var b=u8(s),t='';for(var i=0;i<b.length;i++)t+=String.fromCharCode(b[i]);return btoa(t)}
function b64d(s){s=s.replace(/\s+/g,'');if(/[^A-Za-z0-9+\/=]/.test(s))throw new Error('Base64에 쓸 수 없는 글자가 있어요: '+s.match(/[^A-Za-z0-9+\/=]/)[0]);while(s.length%4)s+='=';var t=atob(s),b=new Uint8Array(t.length);for(var i=0;i<t.length;i++)b[i]=t.charCodeAt(i);return new TextDecoder('utf-8',{fatal:true}).decode(b)}
var R='';
function run(){var md=$('md').value,dir=$('dir').value,s=$('tx').value,o=$('out'),err='';
try{if(md==='b64')R=dir==='enc'?b64e(s):b64d(s);
else if(md==='b64u')R=dir==='enc'?b64e(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''):b64d(s.replace(/-/g,'+').replace(/_/g,'/'));
else if(md==='url')R=dir==='enc'?encodeURIComponent(s):decodeURIComponent(s.replace(/\+/g,' '));
else if(md==='urlf')R=dir==='enc'?encodeURI(s):decodeURI(s);
else{if(dir==='enc')R=BARO.esc(s);else{var d=document.createElement('textarea');d.innerHTML=s;R=d.value;}}}catch(e){err=e&&e.message&&/Base64/.test(e.message)?e.message:(dir==='dec'?'되돌릴 수 없는 형식이에요. 방식이 맞는지, 글자가 잘리지 않았는지 확인해 주세요.':'바꿀 수 없는 글자가 있어요.');R='';}
var L=function(x){return u8(x).length};
o.innerHTML=err?'<div class="big">⚠ 변환 실패</div><div>'+BARO.esc(err)+'</div>':'<div>입력 '+s.length+'자('+L(s)+'바이트) → 결과 '+R.length+'자('+L(R)+'바이트)</div><div class="big">'+(dir==='enc'?'인코딩 완료':'디코딩 완료')+'</div><pre style="white-space:pre-wrap;word-break:break-all;font:inherit;background:#fff;border-radius:10px;padding:12px;margin:8px 0">'+BARO.esc(R||'(빈 결과)')+'</pre>'+
'<p>설정 파일(JSON)을 함께 다룬다면 <a href="/apps/jsonfmt/">JSON 정리·검사기</a>, 광고 링크 꼬리표는 <a href="/apps/utm/">UTM 추적 링크 만들기</a>로 이어 가세요. Base64는 암호화가 아니라 누구나 되돌릴 수 있는 표기법이에요.</p>';
window._r=R;}
$('sw').onclick=function(){if(!R)return;$('tx').value=R;$('dir').value=$('dir').value==='enc'?'dec':'enc';run();};
['md','dir','tx'].forEach(function(i){$(i).addEventListener('input',run);$(i).addEventListener('change',run)});run();""", note="입력한 글은 이 기기 브라우저 안에서만 변환됩니다. Base64·URL 인코딩은 암호화가 아니므로 비밀번호·개인정보를 숨기는 용도로 쓰지 마세요.")

APPS["exifclean"] = dict(title="사진 위치정보(EXIF) 확인·지우기", desc="사진 파일을 고르면 그 안에 숨은 촬영 위치(GPS), 촬영 날짜, 휴대폰 기종 같은 정보가 있는지 먼저 보여 주고, 이런 정보를 모두 뺀 깨끗한 사진으로 다시 저장해 줍니다. 중고거래·SNS 올리기 전에 확인하세요.", body=r"""
<div class="field"><label for="f">사진 파일 (JPG 권장)</label><input id="f" type="file" accept="image/*"><small>파일은 서버로 보내지 않고 이 기기 안에서만 읽어요.</small></div>
<div class="field"><label for="q">새로 저장할 화질</label><select id="q"><option value="0.95">95% (거의 원본)</option><option value="0.9" selected>90%</option><option value="0.8">80% (용량 작게)</option></select></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var U0=null;
function exif(buf){var v=new DataView(buf),r={};if(v.byteLength<4||v.getUint16(0)!==0xFFD8)return null;var p=2;
while(p+4<v.byteLength){if(v.getUint8(p)!==0xFF)break;var mk=v.getUint8(p+1),ln=v.getUint16(p+2);if(mk===0xDA)break;
if(mk===0xE1&&v.getUint32(p+4)===0x45786966){var t=p+10,le=v.getUint16(t)===0x4949,g16=function(o){return v.getUint16(t+o,le)},g32=function(o){return v.getUint32(t+o,le)};
var str=function(o,n){var s='';for(var i=0;i<n;i++){var c=v.getUint8(t+o+i);if(!c)break;s+=String.fromCharCode(c)}return s.trim()};
var ifd=function(o){var out={},n=g16(o);for(var i=0;i<n;i++){var e=o+2+i*12,tag=g16(e),ty=g16(e+2),cnt=g32(e+4),vo=e+8,sz=[0,1,1,2,4,8,1,1,2,4,8][ty]*cnt;var off=sz>4?g32(vo):vo;out[tag]={ty:ty,cnt:cnt,off:off,val:g32(vo)};}return out};
var rat=function(o,k){var a=[];for(var i=0;i<k;i++){var d=g32(o+i*8+4);a.push(d?g32(o+i*8)/d:0)}return a};
try{var i0=ifd(g32(4));if(i0[0x010F])r.make=str(i0[0x010F].off,i0[0x010F].cnt);if(i0[0x0110])r.model=str(i0[0x0110].off,i0[0x0110].cnt);
if(i0[0x8769]){var ex=ifd(i0[0x8769].val);if(ex[0x9003])r.date=str(ex[0x9003].off,ex[0x9003].cnt);}
if(!r.date&&i0[0x0132])r.date=str(i0[0x0132].off,i0[0x0132].cnt);
if(i0[0x8825]){var gp=ifd(i0[0x8825].val);r.gps=true;if(gp[2]&&gp[4]){var la=rat(gp[2].off,3),lo=rat(gp[4].off,3),lat=la[0]+la[1]/60+la[2]/3600,lon=lo[0]+lo[1]/60+lo[2]/3600;
if(gp[1]&&String.fromCharCode(v.getUint8(t+gp[1].off))==='S')lat=-lat;if(gp[3]&&String.fromCharCode(v.getUint8(t+gp[3].off))==='W')lon=-lon;if(lat||lon){r.lat=lat;r.lon=lon;}}}}catch(e){r.err=true}}
p+=2+ln;}return r;}
function show(name,size,info,blob){var o=$('out'),items=[];if(info){if(info.lat!==undefined)items.push('📍 촬영 위치: 위도 '+info.lat.toFixed(5)+', 경도 '+info.lon.toFixed(5));else if(info.gps)items.push('📍 위치 정보 칸이 들어 있어요');if(info.date)items.push('🕒 촬영 날짜: '+BARO.esc(info.date));if(info.make||info.model)items.push('📱 기기: '+BARO.esc(((info.make||'')+' '+(info.model||'')).trim()));}
var risky=info&&(info.lat!==undefined||info.gps);
var im=new Image(),u=URL.createObjectURL(blob);im.onload=function(){var c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0);URL.revokeObjectURL(u);
c.toBlob(function(b){if(U0)URL.revokeObjectURL(U0);U0=URL.createObjectURL(b);var fn=name.replace(/\.[^.]+$/,'')+'_clean.jpg';
o.innerHTML='<div>'+BARO.esc(name)+' · '+c.width+'×'+c.height+'px</div><div class="big">'+(risky?'⚠ 이 사진엔 촬영 위치가 들어 있어요':items.length?'위치는 없지만 촬영 정보가 '+items.length+'개 있어요':'✅ 숨은 촬영 정보가 없어요')+'</div>'+
(items.length?'<ul>'+items.map(function(s){return '<li>'+s+'</li>'}).join('')+'</ul>':'<div>'+(info===null?'JPG가 아닌 파일은 촬영 정보를 읽지 않고 새로 저장만 해요.':'GPS·날짜·기기 정보를 찾지 못했어요.')+'</div>')+
'<p style="margin:12px 0"><a class="btn navy" href="'+U0+'" download="'+BARO.esc(fn)+'">⬇ 정보 지운 사진 내려받기</a></p><div>새 파일: '+Math.max(1,Math.round(b.size/1024)).toLocaleString('ko-KR')+'KB · 위치·날짜·기기 정보 없음</div>'+
'<img src="'+U0+'" alt="정보를 지운 사진 미리보기" style="max-width:100%;height:auto;border-radius:10px;display:block;margin-top:8px">'+
'<p>얼굴·차 번호판·택배 송장은 <a href="/apps/mosaic/">사진 모자이크·가리기</a>로 가리고, 용량은 <a href="/apps/imgshrink/">이미지 용량 줄이기</a>로 줄여 올리세요.</p>';
window._r=risky?'사진 속 촬영 위치를 찾아 지웠어요 — 올리기 전에 꼭 확인!':'사진 촬영 정보 '+items.length+'개 확인 후 깨끗한 사진으로 저장';},'image/jpeg',+$('q').value)};
im.onerror=function(){o.innerHTML='이 파일은 이미지로 열 수 없어요. JPG·PNG 사진을 골라 주세요.';window._r=''};im.src=u;}
var CUR=null;
$('f').addEventListener('change',function(){var fl=this.files&&this.files[0];if(!fl)return;$('out').innerHTML='사진을 읽는 중…';var rd=new FileReader();rd.onload=function(){var info=null;try{info=exif(rd.result)}catch(e){info={}}CUR=[fl.name,fl.size,info,fl];show(fl.name,fl.size,info,fl)};rd.readAsArrayBuffer(fl)});
$('q').addEventListener('change',function(){if(CUR)show.apply(null,CUR)});
$('out').innerHTML='<div>아직 고른 사진이 없어요</div><div class="big">사진을 골라 숨은 정보를 확인하세요</div><ul><li>📍 휴대폰 사진에는 찍은 곳의 GPS 좌표가 들어 있는 경우가 많아요</li><li>🕒 촬영 날짜·시간, 📱 휴대폰 기종도 함께 저장돼요</li><li>중고거래·SNS·블로그에 올리기 전에 지운 사진을 쓰면 집 위치가 드러나지 않아요</li></ul>';window._r='사진 올리기 전 위치정보(EXIF) 확인하기';""", note="사진은 이 기기 브라우저 안에서만 읽고 다시 저장하며 서버로 보내지 않습니다. JPG의 촬영 정보(EXIF)만 읽으며, 일부 형식(HEIC 등)은 브라우저에 따라 열리지 않을 수 있습니다. 사진 속 간판·창밖 풍경처럼 그림 자체에 보이는 정보는 지워지지 않아요.")

APPS["readplan"] = dict(title="독서 계획 계산기(하루 몇 쪽)", desc="책 쪽수와 지금 읽은 쪽, 하루 독서 시간, 내 읽는 속도를 넣으면 다 읽는 날짜를 알려 주고, 원하는 날까지 끝내려면 하루에 몇 쪽·몇 분을 읽어야 하는지, 1년에 몇 권을 읽을 수 있는지 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="bk">책 제목(선택)</label><input id="bk" value="이번 달 읽을 책"></div>
<div class="field"><label for="tp">전체 쪽수</label><input id="tp" inputmode="numeric" value="320"></div></div>
<div class="row2"><div class="field"><label for="rd">지금까지 읽은 쪽</label><input id="rd" inputmode="numeric" value="0"></div>
<div class="field"><label for="mn">하루 독서 시간(분)</label><input id="mn" inputmode="numeric" value="30"></div></div>
<div class="row2"><div class="field"><label for="sp">10분에 읽는 쪽수</label><input id="sp" inputmode="decimal" value="7"><small>타이머로 10분 재어 내 속도로 바꿔 넣으세요</small></div>
<div class="field"><label for="dd">끝내고 싶은 날(선택)</label><input id="dd" type="date"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
(function(){var d=new Date();d.setDate(d.getDate()+30);$('dd').value=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();
function fmt(d){return (d.getMonth()+1)+'월 '+d.getDate()+'일'}
function calc(){var T=Math.max(0,Math.round(BARO.num($('tp').value))),R=Math.max(0,Math.round(BARO.num($('rd').value))),M=Math.max(0,BARO.num($('mn').value)),S=Math.max(0,BARO.num($('sp').value)),o=$('out'),bk=$('bk').value.trim()||'이 책';
if(!(T>0)){o.innerHTML='전체 쪽수를 넣어 주세요.';window._r='';return;}
var left=Math.max(0,T-R);if(left===0){o.innerHTML='<div class="big">🎉 다 읽었어요!</div><div>다음 책을 골라 새로 계획해 보세요.</div>';window._r=bk+' 완독!';return;}
if(!(M>0&&S>0)){o.innerHTML='하루 독서 시간과 읽는 속도를 넣어 주세요.';window._r='';return;}
var ppd=Math.floor(S*M/10*10)/10,days=Math.ceil(left/(S*M/10)-1e-9),end=new Date();end.setDate(end.getDate()+days-1);var pct=Math.round(R/T*100),books=Math.floor(365*S*M/10/T*10)/10;
var dd=$('dd').value,tg='';if(dd){var td=new Date(dd+'T00:00:00'),now=new Date();now.setHours(0,0,0,0);var nd=Math.round((td-now)/86400000)+1;
if(nd<1)tg='<div>끝내고 싶은 날이 이미 지났어요.</div>';else{var need=Math.ceil(left/nd-1e-9),nm=Math.ceil(need/S*10-1e-9);tg='<div style="margin-top:8px">'+fmt(td)+'까지('+nd+'일) 끝내려면 하루 <b>'+need+'쪽</b>, 약 <b>'+nm+'분</b>이 필요해요'+(nm>M?' (지금보다 '+(nm-M)+'분 더)':' (지금 계획으로 충분해요)')+'.</div>';}}
o.innerHTML='<div>'+BARO.esc(bk)+' · 남은 '+left+'쪽 · 하루 약 '+ppd+'쪽</div><div class="big">'+days+'일 뒤 ('+fmt(end)+') 완독</div>'+
'<div style="background:#fff;border-radius:999px;height:14px;margin:10px 0;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:#E5B324"></div></div><div>지금 '+pct+'% 읽었어요.</div>'+tg+
'<div style="margin-top:8px">이 속도와 시간이면 '+T+'쪽짜리 책을 1년에 약 <b>'+books+'권</b> 읽을 수 있어요.</div>'+
'<p>읽은 책을 SNS에 나누려면 <a href="/apps/quotecard/">문장 카드 이미지 만들기</a>, 글을 쓰는 쪽이라면 <a href="/apps/bookpages/">책 쪽수·책등 두께 계산기</a>로 이어 가세요.</p>';
window._r=bk+' — 하루 '+M+'분이면 '+days+'일 뒤 완독, 1년에 약 '+books+'권';}
['bk','tp','rd','mn','sp','dd'].forEach(function(i){$(i).addEventListener('input',calc);$(i).addEventListener('change',calc)});calc();""", note="읽는 속도 기본값(10분에 7쪽)은 예시일 뿐 평균값이 아닙니다. 책의 판형·글자 크기·내용에 따라 속도가 크게 다르니 직접 재어 넣으세요. 오늘을 1일째로 계산합니다.")

APPS["finratio"] = dict(title="재무비율 점검기(부채비율·유동비율)", desc="재무상태표와 손익계산서의 숫자 몇 개만 넣으면 부채비율, 유동비율, 자기자본비율, 영업이익률, ROE, 이자보상배율을 한 번에 계산하고 정책자금·대출 상담 전에 우리 회사 재무 상태를 미리 점검합니다.", body=r"""
<p style="margin:0 0 10px"><small>단위는 모두 원입니다. 재무제표(재무상태표·손익계산서)에서 옮겨 적으세요.</small></p>
<div class="row2"><div class="field"><label for="ca">유동자산</label><input id="ca" inputmode="numeric" value="500,000,000"></div>
<div class="field"><label for="cl">유동부채</label><input id="cl" inputmode="numeric" value="300,000,000"></div></div>
<div class="row2"><div class="field"><label for="ta">자산총계</label><input id="ta" inputmode="numeric" value="1,200,000,000"></div>
<div class="field"><label for="tl">부채총계</label><input id="tl" inputmode="numeric" value="700,000,000"><small>자본총계 = 자산총계 − 부채총계</small></div></div>
<div class="row2"><div class="field"><label for="sl">매출액</label><input id="sl" inputmode="numeric" value="2,000,000,000"></div>
<div class="field"><label for="op">영업이익(손실은 −)</label><input id="op" inputmode="numeric" value="120,000,000"></div></div>
<div class="row2"><div class="field"><label for="ni">당기순이익(손실은 −)</label><input id="ni" inputmode="numeric" value="80,000,000"></div>
<div class="field"><label for="ie">이자비용</label><input id="ie" inputmode="numeric" value="30,000,000"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var g=function(i){return BARO.num($(i).value)},CA=g('ca'),CL=g('cl'),TA=g('ta'),TL=g('tl'),SL=g('sl'),OP=g('op'),NI=g('ni'),IE=g('ie'),EQ=TA-TL,o=$('out');
if(!(TA>0)){o.innerHTML='자산총계를 넣어 주세요.';window._r='';return;}
var pc=function(a,b){return b>0?(a/b*100):null},f=function(x,u){return x===null?'계산 불가':x.toFixed(1)+(u||'%')};
var debt=EQ>0?TL/EQ*100:null,cur=pc(CA,CL),eqr=EQ/TA*100,opm=pc(OP,SL),npm=pc(NI,SL),roe=EQ>0?NI/EQ*100:null,icr=IE>0?OP/IE:null;
var R=[['부채비율','부채총계 ÷ 자본총계',debt===null?'자본잠식':f(debt),debt===null?'⚠ 자본이 0 이하(자본잠식)예요':debt<=100?'낮은 편':debt<=200?'보통':'높은 편 — 빚이 자본의 2배 넘음'],
['유동비율','유동자산 ÷ 유동부채',f(cur),cur===null?'':cur>=200?'여유 있음':cur>=100?'1년 안 갚을 빚은 감당':'⚠ 1년 안 갚을 빚이 더 많음'],
['자기자본비율','자본총계 ÷ 자산총계',f(eqr),eqr<=0?'⚠ 자본잠식':eqr>=50?'탄탄한 편':'빚 의존도 확인'],
['영업이익률','영업이익 ÷ 매출액',f(opm),opm===null?'':opm<0?'⚠ 영업 적자':'본업에서 남는 비율'],
['순이익률','당기순이익 ÷ 매출액',f(npm),''],
['ROE','당기순이익 ÷ 자본총계',f(roe),roe===null?'':'자본 대비 이익'],
['이자보상배율','영업이익 ÷ 이자비용',icr===null?'이자 없음':icr.toFixed(2)+'배',icr===null?'':icr<1?'⚠ 영업이익으로 이자를 못 냄':icr<3?'빠듯함':'여유 있음']];
var warn=R.filter(function(r){return r[3].indexOf('⚠')===0}).length;
o.innerHTML='<div>자본총계 '+BARO.won(EQ)+' · 부채총계 '+BARO.won(TL)+'</div><div class="big">'+(warn?'⚠ 살펴볼 지표 '+warn+'개':'✅ 큰 경고 신호 없음')+'</div>'+
'<table><tr><th>지표</th><th>값</th><th>읽는 법</th></tr>'+R.map(function(r){return '<tr><td><b>'+r[0]+'</b><br><small>'+r[1]+'</small></td><td>'+r[2]+'</td><td>'+r[3]+'</td></tr>'}).join('')+'</table>'+
'<p>‘낮은 편·높은 편’은 흔히 쓰는 일반적인 눈금일 뿐 업종마다 기준이 달라요. 정책자금·보증 심사에서는 부채비율·이자보상배율·자본잠식 여부를 보는 경우가 많으니, 실제 기준은 각 기관 공고에서 확인하세요. 남은 현금으로 버틸 기간은 <a href="/apps/runway/">런웨이 계산기</a>, 흑자 기준선은 <a href="/apps/bep/">손익분기점 계산기</a>로 이어 보세요.</p>';
window._r='우리 회사 부채비율 '+(debt===null?'자본잠식':debt.toFixed(0)+'%')+', 유동비율 '+(cur===null?'-':cur.toFixed(0)+'%')+', 이자보상배율 '+(icr===null?'-':icr.toFixed(1)+'배');}
['ca','cl','ta','tl','sl','op','ni','ie'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="경영 점검을 돕는 교육용 계산이며 신용평가·대출 심사 결과를 뜻하지 않습니다. 정책자금·보증의 재무 기준과 자격은 중소벤처기업진흥공단·신용보증기금 등 해당 기관 공고에서 확인하세요.")

APPS["simplevat"] = dict(title="간이과세 vs 일반과세 부가세 비교 계산기", desc="1년 매출과 업종, 세금계산서·카드로 받은 매입 금액을 넣으면 간이과세자와 일반과세자일 때 부가가치세를 나란히 계산해 어느 쪽 세금이 적은지, 매입이 많으면 왜 일반과세가 유리할 수 있는지 보여 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="S">1년 매출(부가세 포함, 원)</label><input id="S" inputmode="numeric" value="80,000,000"></div>
<div class="field"><label for="B">1년 매입(부가세 포함, 원)</label><input id="B" inputmode="numeric" value="30,000,000"><small>세금계산서·사업용 카드로 받은 매입만</small></div></div>
<div class="row2"><div class="field"><label for="ind">업종</label><select id="ind"><option value="15">소매업·음식점업 (부가가치율 15%)</option><option value="20">제조업·농림어업 (20%)</option><option value="25">숙박업 (25%)</option><option value="30" selected>건설·운수·정보통신·그 밖의 업종 (30%)</option><option value="40">금융·전문서비스·부동산임대 등 (40%)</option></select></div>
<div class="field"><label for="vr">업종별 부가가치율(%)</label><input id="vr" inputmode="decimal" value="30"><small>업종을 고르면 채워져요. 국세청 기준으로 확인</small></div></div>
<div class="field"><label for="ex">간이과세 납부 면제 기준 매출(원)</label><input id="ex" inputmode="numeric" value="48,000,000"><small>기준 금액은 바뀔 수 있으니 국세청에서 확인</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
$('ind').addEventListener('change',function(){$('vr').value=this.value;calc()});
function calc(){var S=Math.max(0,BARO.num($('S').value)),B=Math.max(0,BARO.num($('B').value)),vr=Math.max(0,BARO.num($('vr').value))/100,EX=Math.max(0,BARO.num($('ex').value)),o=$('out');
if(!(S>0)){o.innerHTML='1년 매출을 넣어 주세요.';window._r='';return;}
var gOut=Math.round(S/11),gIn=Math.round(B/11),gen=gOut-gIn;
var sRaw=S*vr*0.1,sCr=B*0.005,simp=Math.max(0,Math.round(sRaw-sCr)),free=S<EX;if(free)simp=0;
var d=gen-simp,win=d>0?'간이과세가 '+BARO.won(d)+' 적어요':d<0?'일반과세가 '+BARO.won(-d)+' 적어요':'두 방식이 같아요';
o.innerHTML='<div>매출 '+BARO.won(S)+' · 매입 '+BARO.won(B)+' · 부가가치율 '+(vr*100).toFixed(0)+'%</div><div class="big">'+win+'</div>'+
'<table><tr><th>구분</th><th>일반과세자</th><th>간이과세자</th></tr>'+
'<tr><td>매출에 붙는 세금</td><td>'+BARO.won(gOut)+'<br><small>매출 × 10/110</small></td><td>'+BARO.won(sRaw)+'<br><small>매출 × '+(vr*100).toFixed(0)+'% × 10%</small></td></tr>'+
'<tr><td>매입으로 빼는 세금</td><td>'+BARO.won(gIn)+'<br><small>매입 × 10/110</small></td><td>'+BARO.won(sCr)+'<br><small>매입 × 0.5%</small></td></tr>'+
'<tr><td><b>1년 부가세</b></td><td><b>'+(gen<0?'환급 '+BARO.won(-gen):BARO.won(gen))+'</b></td><td><b>'+(free?'0원 (납부 면제 기준 미만)':BARO.won(simp))+'</b></td></tr></table>'+
'<p>간이과세자는 매입이 아무리 많아도 환급을 받을 수 없고, 세금계산서를 발급하지 못하는 경우가 있어 기업 거래처가 많으면 불리할 수 있어요. 인테리어·장비 구입처럼 창업 초기 매입이 크면 일반과세 환급이 더 유리할 수 있어요. 신용카드 매출 세액공제, 음식점 의제매입세액공제는 빠져 있어요. 종합소득세는 <a href="/apps/incometax/">종합소득세 계산기</a>, 부가세 금액 나누기는 <a href="/apps/vat/">부가세 계산기</a>, 신고 날짜는 <a href="/apps/taxcal/">사업자 세금 신고 달력</a>에서 확인하세요.</p>';
window._r='연 매출 '+BARO.won(S)+'이면 '+win+' (일반 '+BARO.won(gen)+' vs 간이 '+BARO.won(simp)+')';}
['S','B','vr','ex'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="창업 전 이해를 돕는 단순 비교 계산이며 세무 상담을 대신하지 않습니다. 간이과세 적용 기준 금액·배제 업종·업종별 부가가치율은 바뀔 수 있으니 국세청 홈택스와 세무 전문가에게 확인하세요.")


APPS["carlease"] = dict(title="자동차 리스 vs 할부 vs 현금 구매 비교 계산기", desc="차량 가격과 타는 기간, 할부 조건, 리스 견적서의 월 리스료·보증금을 넣으면 현금·할부·리스 세 가지로 샀을 때 실제로 나가는 돈을 나란히 계산합니다. 묶인 돈의 기회비용과 되팔 때 받을 중고 시세까지 반영해 어느 쪽 부담이 적은지 보여 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="P">차량 가격(원)</label><input id="P" inputmode="numeric" value="40,000,000"></div>
<div class="field"><label for="n">타는 기간(개월)</label><input id="n" inputmode="numeric" value="48"></div></div>
<div class="row2"><div class="field"><label for="rv">기간 끝 예상 중고 시세(차량가의 %)</label><input id="rv" inputmode="decimal" value="50"><small>현금·할부로 산 차를 팔 때 받을 금액. 중고차 시세로 직접 확인</small></div>
<div class="field"><label for="oi">묶인 돈의 기대 수익률(연 %)</label><input id="oi" inputmode="decimal" value="3"><small>그 돈을 예금에 뒀다면 받았을 이자(기회비용)</small></div></div>
<p style="margin:6px 0"><b>할부 조건</b></p>
<div class="row2"><div class="field"><label for="D">선수금(원)</label><input id="D" inputmode="numeric" value="10,000,000"></div>
<div class="field"><label for="ir">할부 금리(연 %)</label><input id="ir" inputmode="decimal" value="5.5"></div></div>
<p style="margin:6px 0"><b>리스 견적서 조건</b> <small>(운용리스, 기간 끝에 반납 기준)</small></p>
<div class="row2"><div class="field"><label for="L">월 리스료(원)</label><input id="L" inputmode="numeric" value="650,000"><small>받은 견적서 금액으로 바꿔 넣으세요</small></div>
<div class="field"><label for="dep">보증금(원, 반납 때 돌려받음)</label><input id="dep" inputmode="numeric" value="4,000,000"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var P=Math.max(0,BARO.num($('P').value)),n=Math.max(1,Math.round(BARO.num($('n').value))),rv=Math.max(0,BARO.num($('rv').value))/100,oi=Math.max(0,BARO.num($('oi').value))/100/12,
D=Math.min(P,Math.max(0,BARO.num($('D').value))),ir=Math.max(0,BARO.num($('ir').value))/100/12,L=Math.max(0,BARO.num($('L').value)),dep=Math.max(0,BARO.num($('dep').value)),o=$('out');
if(!(P>0)){o.innerHTML='차량 가격을 넣어 주세요.';window._r='';return;}
var opp=function(x){return x*(Math.pow(1+oi,n)-1)},resale=P*rv,fin=P-D,pay=fin<=0?0:(ir>0?fin*ir/(1-Math.pow(1+ir,-n)):fin/n),interest=pay*n-fin;
var cash=P+opp(P)-resale,inst=D+pay*n+opp(D)-resale,lease=L*n+opp(dep);
var R=[['현금 구매',cash,'차값 '+BARO.won(P)+' + 기회비용 '+BARO.won(opp(P))+' − 중고 매각 '+BARO.won(resale)],
['할부 구매',inst,'선수금 '+BARO.won(D)+' + 할부금 '+BARO.won(pay)+'×'+n+'회(이자 '+BARO.won(interest)+') + 기회비용 '+BARO.won(opp(D))+' − 중고 매각 '+BARO.won(resale)],
['리스(반납)',lease,'리스료 '+BARO.won(L)+'×'+n+'회 + 보증금 기회비용 '+BARO.won(opp(dep))+' (보증금 '+BARO.won(dep)+'은 반납 때 돌려받음)']];
var best=R.slice().sort(function(a,b){return a[1]-b[1]}),gap=best[1][1]-best[0][1];
o.innerHTML='<div>'+n+'개월 동안 실제로 나가는 돈(중고 매각·기회비용 반영)</div><div class="big">'+best[0][0]+' 쪽이 '+BARO.won(gap)+' 덜 들어요</div>'+
'<table><tr><th>방법</th><th>실제 부담</th><th>한 달 환산</th></tr>'+R.map(function(r){return '<tr><td><b>'+r[0]+'</b><br><small>'+r[2]+'</small></td><td>'+BARO.won(r[1])+'</td><td>'+BARO.won(r[1]/n)+'</td></tr>'}).join('')+'</table>'+
'<p>리스는 차가 내 자산이 아니어서 기간 끝 중고 시세가 떨어져도 부담이 없고, 현금·할부는 중고 시세가 높을수록 유리해져요. 중고 시세 %를 바꿔 가며 결과가 뒤집히는 지점을 찾아보세요. 할부만 자세히 보려면 <a href="/apps/carloan/">자동차 할부 계산기</a>, 차를 산 뒤 드는 돈은 <a href="/apps/carcost/">자동차 유지비 계산기</a>로 이어 가세요.</p>';
window._r=n+'개월 타면 가장 덜 드는 방법은 '+best[0][0]+' (현금 '+BARO.won(cash)+' · 할부 '+BARO.won(inst)+' · 리스 '+BARO.won(lease)+')';}
['P','n','rv','oi','D','ir','L','dep'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육용 단순 비교 계산이며 특정 금융상품 가입 권유가 아닙니다. 취득세·보험료·자동차세·정비비, 리스 약정 거리 초과·차량 손상 정산금, 사업자 비용 처리 효과는 빠져 있습니다. 리스료에 무엇이 포함됐는지는 견적서에서 확인하세요.")

APPS["pensiontiming"] = dict(title="국민연금 조기·연기 수령 비교 계산기", desc="예상 국민연금 월액과 정상 수령 나이를 넣으면 몇 년 앞당겨(조기) 받거나 미뤄(연기) 받을 때 월 수령액이 얼마로 바뀌는지, 몇 살까지 살아야 손해가 아닌지(손익분기 나이)와 나이별 누적 수령액을 비교합니다.", body=r"""
<div class="row2"><div class="field"><label for="A">정상 수령 시작 나이</label><input id="A" inputmode="numeric" value="65"><small>출생 연도에 따라 다르니 국민연금공단에서 확인</small></div>
<div class="field"><label for="B">정상 수령 때 예상 월 연금액(원)</label><input id="B" inputmode="numeric" value="1,000,000"><small>국민연금공단 ‘내 연금 알아보기’의 예상액을 넣으세요</small></div></div>
<div class="row2"><div class="field"><label for="e">조기 수령: 몇 년 앞당기기</label><select id="e"><option>1</option><option>2</option><option>3</option><option>4</option><option selected>5</option></select></div>
<div class="field"><label for="d">연기 수령: 몇 년 미루기</label><select id="d"><option>1</option><option>2</option><option>3</option><option>4</option><option selected>5</option></select></div></div>
<div class="row2"><div class="field"><label for="er">조기 감액률(1년당 %)</label><input id="er" inputmode="decimal" value="6"></div>
<div class="field"><label for="dr">연기 가산율(1년당 %)</label><input id="dr" inputmode="decimal" value="7.2"><small>두 비율 모두 제도 변경 여부를 공단에서 확인</small></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var A=Math.round(BARO.num($('A').value)),B=Math.max(0,BARO.num($('B').value)),e=+$('e').value,d=+$('d').value,er=Math.max(0,BARO.num($('er').value))/100,dr=Math.max(0,BARO.num($('dr').value))/100,o=$('out');
if(!(B>0)||!(A>=50&&A<=80)){o.innerHTML='정상 수령 나이(50~80)와 예상 월 연금액을 넣어 주세요.';window._r='';return;}
var Me=Math.max(0,B*(1-er*e)),Md=B*(1+dr*d),se=A-e,sd=A+d;
var cum=function(m,s,x){return x>s?m*12*(x-s):0};
var be1=er*e>0&&er*e<1?A+(1-er*e)/er:null,be2=dr>0?A+(1+dr*d)/dr:null;
var f=function(x){if(x===null)return '-';var y=Math.floor(x),m=Math.round((x-y)*12);if(m===12){y++;m=0;}return '만 '+y+'세'+(m?' '+m+'개월':'')};
var ages=[70,75,80,85,90,95],rows=ages.map(function(x){var c=[cum(Me,se,x),cum(B,A,x),cum(Md,sd,x)],mx=Math.max.apply(null,c);return '<tr><td>만 '+x+'세까지</td>'+c.map(function(v){return '<td>'+(v===mx&&v>0?'<b>'+BARO.won(v)+'</b>':BARO.won(v))+'</td>'}).join('')+'</tr>'}).join('');
o.innerHTML='<div>정상 '+A+'세부터 월 '+BARO.won(B)+' 기준</div><div class="big">조기는 '+f(be1)+', 연기는 '+f(be2)+'부터 역전</div>'+
'<table><tr><th>구분</th><th>시작</th><th>월 수령액</th></tr><tr><td>조기 '+e+'년</td><td>'+se+'세</td><td>'+BARO.won(Me)+' ('+Math.round(er*e*1000)/10+'% 감액)</td></tr><tr><td>정상</td><td>'+A+'세</td><td>'+BARO.won(B)+'</td></tr><tr><td>연기 '+d+'년</td><td>'+sd+'세</td><td>'+BARO.won(Md)+' ('+Math.round(dr*d*1000)/10+'% 가산)</td></tr></table>'+
'<table><tr><th>누적 수령액</th><th>조기</th><th>정상</th><th>연기</th></tr>'+rows+'</table>'+
'<p>조기 수령은 '+f(be1)+' 전에 끝나면 정상보다 많이 받고, 그 뒤로는 정상이 앞서요. 연기 수령은 '+f(be2)+'를 넘겨 오래 받을수록 유리해요. 일하면서 소득이 있으면 조기 수령이 제한되거나 감액될 수 있고, 건강·다른 노후 자금도 함께 따져야 해요. 개인연금 수령액은 <a href="/apps/annuity/">연금 수령액 계산기</a>, 노후에 필요한 돈은 <a href="/apps/fire/">은퇴 자금 계산기</a>로 이어 보세요.</p>';
window._r='국민연금 조기 수령은 '+f(be1)+', 연기 수령은 '+f(be2)+'부터 누적액이 역전돼요';}
['A','B','e','d','er','dr'].forEach(function(i){$(i).addEventListener('input',calc);$(i).addEventListener('change',calc)});calc();""", note="이해를 돕는 단순 계산이며 수령 시기 결정을 권하는 것이 아닙니다. 물가 연동 인상·소득 활동에 따른 감액·세금·건강보험료는 빠져 있습니다. 수령 나이, 조기 감액률·연기 가산율, 신청 자격은 국민연금공단(1355)에서 꼭 확인하세요.")

APPS["kidsledger"] = dict(title="어린이 용돈기입장", desc="받은 용돈과 쓴 돈을 한 줄씩 적으면 남은 돈, 이번 달 들어온 돈·나간 돈, ‘꼭 필요해요’와 ‘갖고 싶어요’에 쓴 비율을 계산해 우리 아이 돈 습관을 캐릭터로 보여 줍니다. 기록은 이 기기에만 저장됩니다.", body=r"""
<div class="row2"><div class="field"><label for="dt">날짜</label><input id="dt" type="date"></div>
<div class="field"><label for="wh">내용</label><input id="wh" placeholder="예: 할머니 용돈, 떡볶이"></div></div>
<div class="row2"><div class="field"><label for="am">금액(원)</label><input id="am" inputmode="numeric" placeholder="5,000"></div>
<div class="field"><label for="ty">종류</label><select id="ty"><option value="in">💰 들어온 돈</option><option value="need">✅ 꼭 필요해서 쓴 돈</option><option value="want">🎁 갖고 싶어서 쓴 돈</option><option value="save">🐷 저금(통장·저금통)</option></select></div></div>
<div class="tools-row"><button type="button" class="btn navy" id="addb">한 줄 적기</button><button type="button" class="btn ghost" id="clr">처음부터 다시</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
(function(){var t=new Date();$('dt').value=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')})();
function sample(){var t=new Date(),m=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-';return [{d:m+'01',w:'이번 달 용돈',a:20000,t:'in'},{d:m+'02',w:'학용품',a:3000,t:'need'},{d:m+'03',w:'과자',a:2000,t:'want'},{d:m+'05',w:'저금통',a:5000,t:'save'}];}
var L=BARO.store.get('kidsledger',null),demo=false;if(!L||!L.length){L=sample();demo=true;}
var TN={'in':'💰 들어옴','need':'✅ 필요','want':'🎁 갖고 싶음','save':'🐷 저금'};
function save(){if(!demo)BARO.store.set('kidsledger',L);}
$('addb').onclick=function(){var a=Math.round(BARO.num($('am').value)),w=$('wh').value.trim();if(!(a>0)){BARO.toast('금액을 넣어 주세요');return;}if(demo){L=[];demo=false;}
L.push({d:$('dt').value,w:w||'(내용 없음)',a:a,t:$('ty').value});L.sort(function(x,y){return x.d<y.d?-1:x.d>y.d?1:0});save();$('am').value='';$('wh').value='';draw();};
$('clr').onclick=function(){if(!confirm('적은 내용을 모두 지울까요?'))return;L=[];demo=false;save();draw();};
function del(i){L.splice(i,1);if(demo&&!L.length)demo=false;save();draw();}
function draw(){var o=$('out'),now=new Date(),ym=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
if(!L.length){o.innerHTML='<div class="big">빈 용돈기입장</div><div>위에서 첫 줄을 적어 보세요. 받은 용돈부터 적으면 좋아요.</div>';window._r='';return;}
var bal=0,sv=0,mi=0,mn=0,mw=0,ms=0;L.forEach(function(x){if(x.t==='in')bal+=x.a;else bal-=x.a;if(x.t==='save')sv+=x.a;if(x.d.slice(0,7)===ym){if(x.t==='in')mi+=x.a;if(x.t==='need')mn+=x.a;if(x.t==='want')mw+=x.a;if(x.t==='save')ms+=x.a;}});
var out=mn+mw+ms,sr=mi>0?Math.round(ms/mi*100):0,wr=(mn+mw)>0?Math.round(mw/(mn+mw)*100):0;
var ch=mi===0&&out===0?['🌱 새싹 기록가','이번 달 기록이 아직 없어요. 오늘 쓴 돈부터 적어 봐요.']:sr>=30?['🐿️ 알뜰 다람쥐','들어온 돈의 '+sr+'%를 저금했어요. 목표 저금통을 만들어 봐요!']:wr>50?['🦊 갖고 싶은 게 많은 여우','쓴 돈의 '+wr+'%가 갖고 싶어서 쓴 돈이에요. 사기 전에 하루만 기다려 봐요.']:['🐢 꾸준한 거북이','필요한 데 먼저 쓰고 있어요. 저금 비율을 조금만 올려 볼까요?'];
var rows=L.map(function(x,i){return '<tr><td>'+x.d.slice(5).replace('-','/')+'</td><td>'+BARO.esc(x.w)+'<br><small>'+TN[x.t]+'</small></td><td style="text-align:right">'+(x.t==='in'?'+':'−')+BARO.won(x.a)+'</td><td><button type="button" class="chip" data-del="'+i+'" aria-label="'+BARO.esc(x.w)+' 지우기" style="padding:2px 10px">✕</button></td></tr>'}).reverse().join('');
o.innerHTML=(demo?'<div><small>보기용 예시예요. 첫 줄을 적으면 예시는 사라지고 내 기록만 남아요.</small></div>':'')+'<div>지금 남은 돈(쓴 돈·저금 뺀 금액)</div><div class="big">'+BARO.won(bal)+'</div>'+
'<div style="font-size:20px;font-weight:800;margin:6px 0">'+ch[0]+'</div><div>'+ch[1]+'</div>'+
'<table><tr><th>이번 달</th><th>금액</th></tr><tr><td>들어온 돈</td><td>'+BARO.won(mi)+'</td></tr><tr><td>✅ 꼭 필요해서 쓴 돈</td><td>'+BARO.won(mn)+'</td></tr><tr><td>🎁 갖고 싶어서 쓴 돈</td><td>'+BARO.won(mw)+'</td></tr><tr><td>🐷 저금</td><td>'+BARO.won(ms)+' (지금까지 '+BARO.won(sv)+')</td></tr></table>'+
'<table><tr><th>날짜</th><th>내용</th><th>금액</th><th></th></tr>'+rows+'</table>'+
'<p>사고 싶은 게 있으면 <a href="/apps/allowance/">용돈 목표 저금통</a>으로 몇 주 모아야 하는지 계산하고, <a href="/apps/kidsquiz/">어린이 경제 퀴즈</a>로 돈 공부도 해 보세요.</p>';
window._r='내 용돈 습관은 '+ch[0]+'! 이번 달 들어온 돈 '+BARO.won(mi)+', 저금 '+BARO.won(ms);}
$('out').addEventListener('click',function(e){var b=e.target.closest('[data-del]');if(b)del(+b.dataset.del);});draw();""", note="어린이 금융 교육용 도구입니다. 기록은 이 기기의 브라우저에만 저장되므로 브라우저 기록을 지우면 사라질 수 있어요. 보호자와 함께 매주 한 번 살펴보세요.")

APPS["gantt"] = dict(title="업무 일정표(간트 차트) 만들기", desc="업무 이름과 걸리는 날수만 한 줄씩 적으면 시작일부터 순서대로 날짜를 계산해 막대 일정표(간트 차트)를 그려 주고, 주말을 빼고 셀 수 있으며 전체 종료일을 알려 줍니다. 보고서에 붙일 표로 복사할 수 있습니다.", body=r"""
<div class="row2"><div class="field"><label for="st">프로젝트 시작일</label><input id="st" type="date"></div>
<div class="field"><label for="wk">날짜 세는 법</label><select id="wk"><option value="1">주말(토·일) 빼고 영업일로</option><option value="0">달력 날짜 그대로</option></select></div></div>
<div class="field"><label for="tx">업무 목록 (한 줄에 “업무, 일수”)</label><textarea id="tx" style="min-height:150px">기획·자료 조사, 3
디자인 시안, 5
개발, 10
검수·수정, 3, 같이
오픈 준비, 2</textarea><small>앞 업무가 끝나면 다음 업무가 시작돼요. 세 번째 칸에 “같이”를 쓰면 바로 앞 업무와 같은 날 시작, 날짜(2027-01-11)를 쓰면 그날 시작해요.</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
(function(){var t=new Date();$('st').value=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')})();
function P(s){var a=s.split('-');return new Date(+a[0],+a[1]-1,+a[2]);}
function F(d){return (d.getMonth()+1)+'/'+d.getDate();}
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function off(d){var x=new Date(d);while(WK&&(x.getDay()===0||x.getDay()===6))x.setDate(x.getDate()+1);return x;}
function add(d,n){var x=new Date(d),c=1;x=off(x);while(c<n){x.setDate(x.getDate()+1);if(WK&&(x.getDay()===0||x.getDay()===6))continue;c++;}return x;}
function nxt(d){var x=new Date(d);x.setDate(x.getDate()+1);return off(x);}
var WK=true;
function calc(){WK=$('wk').value==='1';var o=$('out'),sv=$('st').value;if(!sv){o.innerHTML='시작일을 골라 주세요.';window._r='';return;}
var S0=off(P(sv)),T=[],cur=S0,prev=null,bad=[];
$('tx').value.split('\n').forEach(function(l,li){l=l.trim();if(!l)return;var p=l.split(/[,，\t]/).map(function(s){return s.trim()});var n=Math.round(BARO.num(p[1]||''));if(!(n>0)||n>365){bad.push(li+1);return;}
var s=cur;if(p[2]){if(p[2]==='같이'&&prev)s=prev.s;else if(/^\d{4}-\d{1,2}-\d{1,2}$/.test(p[2]))s=off(P(p[2]));}
var e=add(s,n);var t={n:p[0]||'업무',d:n,s:s,e:e};T.push(t);prev=t;cur=T.reduce(function(m,x){var q=nxt(x.e);return q>m?q:m},nxt(e));});
if(!T.length){o.innerHTML='“업무, 일수” 형식으로 한 줄 이상 적어 주세요.';window._r='';return;}
var mn=T.reduce(function(m,x){return x.s<m?x.s:m},T[0].s),mx=T.reduce(function(m,x){return x.e>m?x.e:m},T[0].e),span=Math.round((mx-mn)/86400000)+1;
var bd=0,z=new Date(mn);while(z<=mx){if(!(z.getDay()===0||z.getDay()===6))bd++;z.setDate(z.getDate()+1);}
var C=['#0F2347','#E5B324','#0F766E','#B91C1C','#1D4ED8','#EA580C'];
var bars=T.map(function(t,i){var l=(t.s-mn)/86400000/span*100,w=(Math.round((t.e-t.s)/86400000)+1)/span*100;return '<tr><td style="white-space:nowrap"><b>'+BARO.esc(t.n)+'</b><br><small>'+F(t.s)+'~'+F(t.e)+' · '+t.d+'일</small></td><td style="width:62%;min-width:160px"><div style="position:relative;height:18px;background:#eef1f6;border-radius:4px"><div style="position:absolute;left:'+l.toFixed(2)+'%;width:'+w.toFixed(2)+'%;top:0;bottom:0;background:'+C[i%C.length]+';border-radius:4px"></div></div></td></tr>'}).join('');
o.innerHTML='<div>'+T.length+'개 업무 · '+(WK?'영업일 기준':'달력 날짜 기준')+(bad.length?' · '+bad.join(',')+'번째 줄은 일수를 못 읽어 뺐어요':'')+'</div><div class="big">'+iso(mx)+' 끝 ('+span+'일, 영업일 '+bd+'일)</div>'+
'<div style="overflow-x:auto"><table><tr><th>업무</th><th>'+F(mn)+' → '+F(mx)+'</th></tr>'+bars+'</table></div>'+
'<p>공휴일은 따로 빼지 않으니 중간에 휴일이 있으면 그 업무 일수를 하루 늘려 주세요. 공휴일까지 세려면 <a href="/apps/workdays/">영업일 계산기</a>, 회의에서 정할 일은 <a href="/apps/agenda/">회의 안건지 만들기</a>, 매주 보고는 <a href="/apps/weekly/">주간 업무 보고 만들기</a>로 이어 가세요.</p>';
window._r='프로젝트 일정: '+iso(S0)+' 시작 → '+iso(mx)+' 끝 ('+span+'일)\n'+T.map(function(t){return '- '+t.n+': '+iso(t.s)+' ~ '+iso(t.e)+' ('+t.d+'일)'}).join('\n');}
['st','wk','tx'].forEach(function(i){$(i).addEventListener('input',calc);$(i).addEventListener('change',calc)});calc();""", note="공휴일·대체공휴일은 자동으로 빼지 않습니다. 실제 일정은 팀원 휴가와 공휴일을 반영해 조정하세요.")

APPS["extract"] = dict(title="이메일·전화번호·링크 추출기", desc="긴 글, 엑셀에서 복사한 표, 단체 문자 목록을 붙여 넣으면 이메일 주소·휴대폰·일반 전화번호·웹 링크만 골라내 중복을 지우고 한 줄씩 정리해 줍니다. 전화번호는 010-1234-5678 형식으로 맞춰 줍니다.", body=r"""
<div class="field"><label for="tx">글 붙여 넣기</label><textarea id="tx" style="min-height:150px">문의: 홍길동 팀장 010 1234 5678 / gildong@example.com
담당 김바로 010-9876-5432, baro.kim@example.co.kr (회신은 gildong@example.com 으로)
대표번호 02-123-4567 · 자세한 내용 https://baroapp.kr/apps/ 참고
같은 사람: 01012345678</textarea></div>
<div class="field"><label>무엇을 골라낼까요?</label><div class="chips"><label class="chip"><input type="checkbox" id="ce" checked style="width:auto"> 이메일</label><label class="chip"><input type="checkbox" id="cp" checked style="width:auto"> 전화번호</label><label class="chip"><input type="checkbox" id="cu" checked style="width:auto"> 링크</label></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function nph(s){var d=s.replace(/[^0-9+]/g,'');if(d.indexOf('+82')===0)d='0'+d.slice(3);d=d.replace(/\D/g,'');
if(/^01\d{8,9}$/.test(d))return d.replace(/^(01\d)(\d{3,4})(\d{4})$/,'$1-$2-$3');if(/^02\d{7,8}$/.test(d))return d.replace(/^(02)(\d{3,4})(\d{4})$/,'$1-$2-$3');if(/^0\d{9,10}$/.test(d))return d.replace(/^(0\d{2})(\d{3,4})(\d{4})$/,'$1-$2-$3');return null;}
function uniq(a){var s={},r=[];a.forEach(function(x){var k=x.toLowerCase();if(!s[k]){s[k]=1;r.push(x)}});return r;}
function calc(){var t=$('tx').value,o=$('out'),E=[],Pn=[],U=[];
if(!t.trim()){o.innerHTML='글을 붙여 넣어 주세요.';window._r='';return;}
if($('ce').checked)E=uniq(t.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g)||[]);
if($('cu').checked)U=uniq((t.match(/(?:https?:\/\/|www\.)[^\s<>"'()]+/g)||[]).map(function(u){return u.replace(/[.,;:!?。、]+$/,'')}));
if($('cp').checked){var t2=t;U.forEach(function(u){t2=t2.split(u).join(' ')});Pn=uniq((t2.match(/(?<![\d+])(?:\+82[\s-]?|0)\d{1,2}[\s.-]?\d{3,4}[\s.-]?\d{4}(?!\d)/g)||[]).map(nph).filter(Boolean));}
var sec=function(h,a){return a.length?'<div style="margin-top:10px"><b>'+h+' '+a.length+'개</b></div><pre style="white-space:pre-wrap;margin:4px 0;font:inherit;background:#fff;padding:8px;border-radius:8px">'+BARO.esc(a.join('\n'))+'</pre>':''};
var total=E.length+Pn.length+U.length;
o.innerHTML='<div>중복은 한 번만 남겼어요</div><div class="big">'+total+'개 찾음</div><div>이메일 '+E.length+' · 전화번호 '+Pn.length+' · 링크 '+U.length+'</div>'+sec('📧 이메일',E)+sec('📞 전화번호',Pn)+sec('🔗 링크',U)+
'<p>결과 복사 버튼을 누르면 목록 전체가 복사돼요. 연락처를 공유하기 전에 가릴 부분은 <a href="/apps/mask/">개인정보 가리기</a>, 남은 중복 정리는 <a href="/apps/dedupe/">목록 중복 정리기</a>, 연락처 파일은 <a href="/apps/vcard/">vCard 만들기</a>로 이어 가세요.</p>';
window._r=total?('찾은 연락처·링크 '+total+'개\n'+[E.join('\n'),Pn.join('\n'),U.join('\n')].filter(Boolean).join('\n\n')):'';}
['tx','ce','cp','cu'].forEach(function(i){$(i).addEventListener('input',calc);$(i).addEventListener('change',calc)});calc();""", note="글은 이 기기 안에서만 처리됩니다. 모은 연락처로 광고 문자·메일을 보내려면 받는 사람의 사전 동의가 필요하니 개인정보보호법과 정보통신망법을 지켜 주세요.")

APPS["pumui"] = dict(title="품의서·기안서 만들기", desc="문서 종류와 제목, 목적, 구매할 품목·수량·단가, 결재선을 넣으면 합계·부가세·한글 금액까지 계산한 회사용 품의서(기안서) 초안을 결재란과 함께 만들어 인쇄하거나 PDF로 저장할 수 있게 해 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="ki">문서 종류</label><select id="ki"><option>품의서</option><option>기안서</option><option>지출결의서</option></select></div>
<div class="field"><label for="dp">부서 · 기안자</label><input id="dp" value="경영지원팀 · 홍길동"></div></div>
<div class="field"><label for="ti">제목</label><input id="ti" value="업무용 노트북 구매의 건"></div>
<div class="field"><label for="pu">목적·사유</label><textarea id="pu" style="min-height:70px">신규 입사자 2명의 업무용 노트북이 필요하여 아래와 같이 구매하고자 합니다.</textarea></div>
<div class="field"><label for="it">품목 (한 줄에 “품목, 수량, 단가”)</label><textarea id="it" style="min-height:80px">노트북, 2, 1,350,000
마우스·키보드 세트, 2, 45,000</textarea></div>
<div class="row2"><div class="field"><label for="vt">단가 기준</label><select id="vt"><option value="ex">부가세 별도(합계에 10% 더함)</option><option value="in">부가세 포함</option><option value="no">부가세 없음</option></select></div>
<div class="field"><label for="ap">결재선(쉼표로)</label><input id="ap" value="담당, 팀장, 이사, 대표"></div></div>
<div class="field"><label for="ef">기대 효과·첨부(선택)</label><input id="ef" value="첨부: 견적서 2부(비교 견적)"></div>
<div class="tools-row"><button type="button" class="btn ghost" id="prt">인쇄·PDF 저장</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function kor(n){n=Math.round(n);if(n===0)return '영';var D=['','일','이','삼','사','오','육','칠','팔','구'],U=['','십','백','천'],B=['','만','억','조'],s='',bi=0;
while(n>0){var c=n%10000,p='';for(var i=0;i<4&&c>0;i++){var d=c%10;if(d)p=D[d]+U[i]+p;c=Math.floor(c/10);}if(p)s=p+B[bi]+s;n=Math.floor(n/10000);bi++;}return s;}
var DOC='';
function calc(){var o=$('out'),rows=[],sum=0;
$('it').value.split('\n').forEach(function(l){l=l.trim();if(!l)return;var p=l.split(/\s*[,，\t]\s*(?!\d{3}(?:\D|$))/);var nm=p[0].trim(),q=p.length>2?(BARO.num(p[1])||1):1,u=BARO.num(p.length>2?p[2]:(p[1]||'0'));rows.push([nm,q,u,q*u]);sum+=q*u;});
if(!rows.length){o.innerHTML='품목을 한 줄 이상 적어 주세요.';window._r='';return;}
var vt=$('vt').value,sup=vt==='in'?Math.round(sum/1.1):sum,vat=vt==='ex'?Math.round(sum*0.1):vt==='in'?sum-sup:0,tot=sup+vat,ki=$('ki').value,d=new Date(),ds=d.getFullYear()+'. '+(d.getMonth()+1)+'. '+d.getDate()+'.';
var ap=$('ap').value.split(/[,，]/).map(function(s){return s.trim()}).filter(Boolean).slice(0,6);
var td='border:1px solid #333;padding:6px 8px';
DOC='<h1 style="text-align:center;letter-spacing:12px;margin:0 0 14px;font-size:26px">'+ki.split('').join(' ')+'</h1>'+
(ap.length?'<table style="border-collapse:collapse;margin-left:auto;margin-bottom:12px"><tr>'+ap.map(function(a){return '<td style="'+td+';text-align:center;min-width:56px;font-size:13px">'+BARO.esc(a)+'</td>'}).join('')+'</tr><tr>'+ap.map(function(){return '<td style="'+td+';height:44px"></td>'}).join('')+'</tr></table>':'')+
'<table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th style="'+td+';width:90px;background:#f3f4f6">기안 부서</th><td style="'+td+'">'+BARO.esc($('dp').value)+'</td><th style="'+td+';width:70px;background:#f3f4f6">기안일</th><td style="'+td+'">'+ds+'</td></tr>'+
'<tr><th style="'+td+';background:#f3f4f6">제목</th><td colspan="3" style="'+td+'"><b>'+BARO.esc($('ti').value)+'</b></td></tr>'+
'<tr><th style="'+td+';background:#f3f4f6">목적</th><td colspan="3" style="'+td+';white-space:pre-wrap">'+BARO.esc($('pu').value)+'</td></tr>'+
'<tr><th style="'+td+';background:#f3f4f6">금액</th><td colspan="3" style="'+td+'"><b>금 '+kor(tot)+'원정 (₩'+tot.toLocaleString('ko-KR')+')</b>'+(vt==='no'?'':' · 부가세 포함')+'</td></tr></table>'+
'<table style="width:100%;border-collapse:collapse;font-size:14px;margin-top:10px"><tr><th style="'+td+';background:#f3f4f6">품목</th><th style="'+td+';background:#f3f4f6">수량</th><th style="'+td+';background:#f3f4f6">단가</th><th style="'+td+';background:#f3f4f6">금액</th></tr>'+
rows.map(function(r){return '<tr><td style="'+td+'">'+BARO.esc(r[0])+'</td><td style="'+td+';text-align:right">'+r[1].toLocaleString('ko-KR')+'</td><td style="'+td+';text-align:right">'+Math.round(r[2]).toLocaleString('ko-KR')+'</td><td style="'+td+';text-align:right">'+Math.round(r[3]).toLocaleString('ko-KR')+'</td></tr>'}).join('')+
'<tr><td colspan="3" style="'+td+';text-align:right">공급가액</td><td style="'+td+';text-align:right">'+sup.toLocaleString('ko-KR')+'</td></tr><tr><td colspan="3" style="'+td+';text-align:right">부가세</td><td style="'+td+';text-align:right">'+vat.toLocaleString('ko-KR')+'</td></tr><tr><td colspan="3" style="'+td+';text-align:right"><b>합계</b></td><td style="'+td+';text-align:right"><b>'+tot.toLocaleString('ko-KR')+'</b></td></tr></table>'+
($('ef').value.trim()?'<p style="margin:10px 0 0">'+BARO.esc($('ef').value)+'</p>':'')+'<p style="text-align:center;margin:18px 0 0">위와 같이 '+(ki==='지출결의서'?'지출하고자':'시행하고자')+' 하오니 재가하여 주시기 바랍니다.</p>';
o.innerHTML='<div>'+ki+' · 품목 '+rows.length+'개</div><div class="big">합계 '+BARO.won(tot)+'</div><div style="background:#fff;color:#111;padding:16px;border-radius:8px;margin-top:10px;overflow-x:auto">'+DOC+'</div>'+
'<p>비교 견적이 필요하면 <a href="/apps/quote/">견적서 만들기</a>, 물품을 받을 때는 <a href="/apps/invoice/">거래명세서 만들기</a>, 출장 경비는 <a href="/apps/travelexp/">출장비 정산 계산기</a>로 이어 가세요.</p>';
window._r=ki+' 「'+$('ti').value+'」 합계 '+BARO.won(tot)+' (금 '+kor(tot)+'원정)';}
$('prt').onclick=function(){var w=window.open('','_blank');if(!w){BARO.toast&&BARO.toast('팝업을 허용해 주세요');return;}w.document.write('<!DOCTYPE html><meta charset="utf-8"><title>'+$('ki').value+'</title><body style="font-family:sans-serif;max-width:720px;margin:40px auto">'+DOC+'</body>');w.document.close();w.focus();w.print();};
['ki','dp','ti','pu','it','vt','ap','ef'].forEach(function(i){$(i).addEventListener('input',calc);$(i).addEventListener('change',calc)});calc();""", note="회사마다 품의서 양식과 결재 규정이 다르니 사내 양식에 맞춰 고쳐 쓰세요. 금액은 원 단위에서 반올림합니다.")

APPS["ytthumb"] = dict(title="유튜브 썸네일 만들기", desc="제목 문구와 강조할 단어, 배경 사진이나 색을 고르면 1280×720 유튜브 썸네일을 굵은 테두리 글자로 만들어 PNG로 내려받게 해 줍니다. 휴대폰 목록에서 보이는 작은 크기 미리보기로 글자가 읽히는지 바로 확인할 수 있습니다.", body=r"""
<div class="field"><label for="tx">썸네일 문구 (두 줄까지 추천)</label><textarea id="tx" style="min-height:70px">월급 300만 원
[통장 쪼개기] 1분 정리</textarea><small>[대괄호]로 감싼 단어는 강조색으로 칠해져요</small></div>
<div class="row2"><div class="field"><label for="bd">왼쪽 위 작은 띠 문구(선택)</label><input id="bd" value="초보 필수"></div>
<div class="field"><label for="th">색 조합</label><select id="th"><option value="0">네이비 + 노랑</option><option value="1">블랙 + 빨강</option><option value="2">흰색 + 파랑</option><option value="3">초록 + 흰색</option></select></div></div>
<div class="row2"><div class="field"><label for="im">배경 사진(선택)</label><input id="im" type="file" accept="image/*"><small>사진은 이 기기 안에서만 쓰이고 서버로 가지 않아요</small></div>
<div class="field"><label for="dk">사진 어둡게(%)</label><input id="dk" type="range" min="0" max="80" value="45"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var TH=[['#0F2347','#FFFFFF','#FFD400','#000000'],['#111111','#FFFFFF','#FF2D2D','#000000'],['#FFFFFF','#111111','#1D4ED8','#FFFFFF'],['#0F766E','#FFFFFF','#FFFFFF','#063B36']],IMG=null,URLX=null,FF='"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
$('im').addEventListener('change',function(){var f=this.files[0];if(!f){IMG=null;draw();return;}var r=new FileReader();r.onload=function(){var i=new Image();i.onload=function(){IMG=i;draw();};i.src=r.result;};r.readAsDataURL(f);});
function segs(line){var out=[],re=/\[([^\]]*)\]/g,m,last=0;while((m=re.exec(line))){if(m.index>last)out.push([line.slice(last,m.index),0]);out.push([m[1],1]);last=re.lastIndex;}if(last<line.length)out.push([line.slice(last),0]);return out;}
function draw(){var raw=$('tx').value.trim(),o=$('out'),t=TH[+$('th').value],W=1280,H=720;
if(!raw){o.innerHTML='썸네일 문구를 적어 주세요.';window._r='';return;}
var lines=raw.split('\n').map(function(s){return s.trim()}).filter(Boolean).slice(0,3);
var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
x.fillStyle=t[0];x.fillRect(0,0,W,H);
if(IMG){var s=Math.max(W/IMG.width,H/IMG.height),iw=IMG.width*s,ih=IMG.height*s;x.drawImage(IMG,(W-iw)/2,(H-ih)/2,iw,ih);x.fillStyle='rgba(0,0,0,'+(BARO.num($('dk').value)/100)+')';x.fillRect(0,0,W,H);}
var pad=70,mw=W-pad*2,fs=170,plain=lines.map(function(l){return l.replace(/[\[\]]/g,'')});
for(;fs>=60;fs-=6){x.font='900 '+fs+'px '+FF;var ok=plain.every(function(l){return x.measureText(l).width<=mw});if(ok&&lines.length*fs*1.18<=H-200)break;}
var lh=fs*1.18,y0=H-pad-(lines.length-1)*lh-fs*0.18,fg=IMG?'#FFFFFF':t[1],ol=IMG?'#000000':t[3];
x.lineJoin='round';x.textBaseline='alphabetic';
lines.forEach(function(l,i){var xx=pad,yy=y0+i*lh;segs(l).forEach(function(sg){x.font='900 '+fs+'px '+FF;x.lineWidth=fs*0.16;x.strokeStyle=ol;x.strokeText(sg[0],xx,yy);x.fillStyle=sg[1]?t[2]:fg;x.fillText(sg[0],xx,yy);xx+=x.measureText(sg[0]).width;});});
var bd=$('bd').value.trim();if(bd){x.font='800 54px '+FF;var bw=x.measureText(bd).width+48;x.fillStyle=t[2];x.fillRect(pad,56,bw,84);x.fillStyle=t[2]==='#FFFFFF'||t[2]==='#FFD400'?'#111111':'#FFFFFF';x.fillText(bd,pad+24,118);}
c.toBlob(function(b){if(URLX)URL.revokeObjectURL(URLX);URLX=URL.createObjectURL(b);var kb=Math.round(b.size/1024);
o.innerHTML='<div>1280×720px · 글자 '+fs+'px · '+lines.length+'줄 · '+kb+'KB</div><div class="big">썸네일 완성</div><img src="'+URLX+'" alt="만든 유튜브 썸네일 미리보기" style="width:100%;max-width:520px;height:auto;display:block;margin:10px 0;border-radius:8px">'+
'<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:8px 0"><img src="'+URLX+'" alt="휴대폰 목록 크기 미리보기" style="width:168px;height:94px;border-radius:6px"><small>휴대폰 목록 크기(168×94)예요. 여기서도 글자가 읽혀야 클릭돼요.'+(fs<100?' 글자가 작아요. 문구를 줄여 보세요.':'')+'</small></div>'+
'<p><a class="btn navy" href="'+URLX+'" download="thumbnail-1280x720.png">PNG 내려받기</a></p>'+
'<p>유튜브 썸네일은 2MB 이하여야 하니 용량이 크면 <a href="/apps/imgshrink/">이미지 용량 줄이기</a>로 줄이세요. 제목 아이디어는 <a href="/apps/shorts/">쇼츠 제목 10개 만들기</a>, 설명란은 <a href="/apps/ytdesc/">유튜브 설명란 만들기</a>로 이어 가세요.</p>';
window._r='썸네일 문구 「'+plain.join(' ')+'」로 1280×720 썸네일을 만들었어요';});}
['tx','bd','th','dk'].forEach(function(i){$(i).addEventListener('input',draw);$(i).addEventListener('change',draw)});draw();""", note="남이 찍은 사진·연예인 사진·다른 채널 썸네일을 쓰면 저작권·초상권 문제가 될 수 있으니 직접 찍었거나 사용 허락을 받은 사진만 쓰세요. 글꼴은 기기에 깔린 기본 한글 글꼴로 그려집니다.")

APPS["prompter"] = dict(title="프롬프터(대본 자동 스크롤)", desc="대본을 붙여 넣고 말하는 속도와 글자 크기를 정하면 화면이 저절로 올라가는 프롬프터가 됩니다. 전체 화면·좌우 반전(반사판용)·스페이스바 일시정지를 지원하고, 다 읽는 데 걸리는 시간을 미리 알려 줍니다.", body=r"""
<div class="field"><label for="tx">대본</label><textarea id="tx" style="min-height:120px">안녕하세요, 바로앱입니다.
오늘은 월급 통장을 네 개로 나누는 방법을 1분 안에 알려 드릴게요.
첫째, 고정비 통장에는 월세와 통신비처럼 매달 꼭 나가는 돈을 넣습니다.
둘째, 생활비 통장은 체크카드와 연결해서 쓸 만큼만 넣어 둡니다.
셋째, 저축·투자 통장은 월급날 자동이체로 먼저 빼 둡니다.
넷째, 비상금 통장은 생활비 3개월치를 목표로 천천히 채웁니다.
오늘 바로 은행 앱을 열어 통장 이름부터 바꿔 보세요. 감사합니다.</textarea></div>
<div class="row2"><div class="field"><label for="sp">말하는 속도(1분에 읽는 글자 수)</label><input id="sp" inputmode="numeric" value="300"><small>내 속도는 <a href="/apps/script/">대본 읽는 시간 계산기</a>로 재어 보세요</small></div>
<div class="field"><label for="fz">글자 크기(px)</label><input id="fz" type="range" min="24" max="80" value="40"></div></div>
<div class="field"><label><input type="checkbox" id="mr" style="width:auto"> 좌우 반전(유리 반사판 프롬프터용)</label></div>
<div class="tools-row"><button type="button" class="btn navy" id="go">▶ 시작</button><button type="button" class="btn ghost" id="rs">처음으로</button><button type="button" class="btn ghost" id="fs">전체 화면</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var run=false,pos=0,last=0,raf=0;
$('out').innerHTML='<div id="inf"></div><div id="pv" style="position:relative;height:320px;overflow:hidden;background:#000;color:#fff;border-radius:10px;margin-top:10px"><div style="position:absolute;left:0;right:0;top:40%;border-top:2px solid rgba(229,179,36,.8);z-index:2;pointer-events:none"></div><div id="sc" style="position:absolute;left:0;right:0;padding:0 24px;line-height:1.5;font-weight:700;white-space:pre-wrap;word-break:keep-all"></div></div>';
function chars(){return $('tx').value.replace(/\s/g,'').length}
function dur(){var s=Math.max(30,BARO.num($('sp').value));return chars()/s*60;}
function setup(){var sc=$('sc'),pv=$('pv');sc.textContent=$('tx').value;sc.style.fontSize=$('fz').value+'px';pv.style.transform=$('mr').checked?'scaleX(-1)':'';var d=dur(),m=Math.floor(d/60),s=Math.round(d%60);if(s===60){m++;s=0;}
$('inf').innerHTML='<div>공백 뺀 '+chars().toLocaleString('ko-KR')+'자 · 1분에 '+Math.max(30,BARO.num($('sp').value))+'자</div><div class="big">약 '+(m?m+'분 ':'')+s+'초 분량</div><div><small>노란 선에 오는 줄을 읽으세요. 화면을 누르거나 스페이스바로 멈추고 다시 시작해요.</small></div>';
window._r='대본 '+chars()+'자, 1분 '+BARO.num($('sp').value)+'자 속도로 약 '+(m?m+'분 ':'')+s+'초 분량';place();}
function place(){var pv=$('pv'),sc=$('sc'),h=pv.clientHeight;sc.style.top=(h*0.4-pos)+'px';}
function step(ts){if(!run)return;var dt=last?(ts-last)/1000:0;last=ts;var sc=$('sc'),total=Math.max(1,sc.scrollHeight),v=total/Math.max(1,dur());pos+=v*dt;if(pos>=total){pos=total;stop();}place();raf=requestAnimationFrame(step);}
function start(){if(!chars())return;run=true;last=0;$('go').textContent='⏸ 멈춤';raf=requestAnimationFrame(step);}
function stop(){run=false;cancelAnimationFrame(raf);$('go').textContent='▶ 시작';}
$('go').onclick=function(){run?stop():start()};
$('rs').onclick=function(){stop();pos=0;place();};
$('fs').onclick=function(){var pv=$('pv');if(pv.requestFullscreen)pv.requestFullscreen().catch(function(){BARO.toast('이 기기에서는 전체 화면을 쓸 수 없어요')});else BARO.toast('이 기기에서는 전체 화면을 쓸 수 없어요');};
document.addEventListener('fullscreenchange',function(){var pv=$('pv');pv.style.height=document.fullscreenElement?'100vh':'320px';pv.style.borderRadius=document.fullscreenElement?'0':'10px';place();});
$('pv').addEventListener('click',function(){run?stop():start()});
document.addEventListener('keydown',function(e){if(e.code==='Space'&&document.activeElement&&!/TEXTAREA|INPUT|SELECT|BUTTON/.test(document.activeElement.tagName)){e.preventDefault();run?stop():start();}});
['tx','sp','fz','mr'].forEach(function(i){$(i).addEventListener('input',setup);$(i).addEventListener('change',setup)});setup();""", note="대본은 이 기기 안에서만 쓰이고 저장되지 않습니다. 실제 녹화 전에 한 번 따라 읽으며 속도를 맞춰 보세요.")

APPS["marketfee"] = dict(title="오픈마켓 판매 정산금·수수료 비교 계산기", desc="판매가·배송비·원가와 마켓별 판매 수수료율을 넣으면 마켓 3곳에서 한 개 팔 때 정산받는 돈, 수수료, 택배비·포장비·광고비·부가세를 뺀 실제 남는 돈과 마진율을 나란히 비교하고, 목표 마진을 맞추려면 판매가를 얼마로 해야 하는지 알려 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="pr">판매가(원)</label><input id="pr" inputmode="numeric" value="29,900"></div>
<div class="field"><label for="sh">고객이 내는 배송비(원)</label><input id="sh" inputmode="numeric" value="0"><small>무료배송이면 0</small></div></div>
<div class="row2"><div class="field"><label for="co">상품 원가(원)</label><input id="co" inputmode="numeric" value="12,000"></div>
<div class="field"><label for="dl">실제 택배비 + 포장비(원)</label><input id="dl" inputmode="numeric" value="3,500"></div></div>
<div class="row2"><div class="field"><label for="ad">주문 1건당 광고비(원)</label><input id="ad" inputmode="numeric" value="2,000"></div>
<div class="field"><label for="tg">목표 마진율(%)</label><input id="tg" inputmode="decimal" value="20"></div></div>
<div class="field"><label><input type="checkbox" id="vt" checked style="width:auto"> 일반과세자(부가세 납부분 빼고 보기)</label></div>
<p style="margin:6px 0"><b>마켓별 수수료율(%)</b> <small>— 기본값은 계산 예시일 뿐 실제 마켓 수수료가 아니에요. 판매자 센터의 카테고리 수수료로 바꿔 넣으세요.</small></p>
<table style="width:100%"><tr><th style="text-align:left">마켓 이름</th><th style="text-align:left">판매 수수료</th><th style="text-align:left">배송비 수수료</th></tr>
<tr><td><input id="n1" value="마켓 A" aria-label="마켓 1 이름"></td><td><input id="r1" inputmode="decimal" value="6" aria-label="마켓 1 판매 수수료"></td><td><input id="s1" inputmode="decimal" value="3" aria-label="마켓 1 배송비 수수료"></td></tr>
<tr><td><input id="n2" value="마켓 B" aria-label="마켓 2 이름"></td><td><input id="r2" inputmode="decimal" value="11" aria-label="마켓 2 판매 수수료"></td><td><input id="s2" inputmode="decimal" value="3" aria-label="마켓 2 배송비 수수료"></td></tr>
<tr><td><input id="n3" value="마켓 C" aria-label="마켓 3 이름"></td><td><input id="r3" inputmode="decimal" value="15" aria-label="마켓 3 판매 수수료"></td><td><input id="s3" inputmode="decimal" value="3" aria-label="마켓 3 배송비 수수료"></td></tr></table>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function one(pr,sh,co,dl,ad,r,s,vt){var fee=pr*r+sh*s,settle=pr+sh-fee,vat=vt?Math.max(0,((pr+sh)-(co+dl+ad+fee))/11):0,net=settle-co-dl-ad-vat;return {fee:fee,settle:settle,vat:vat,net:net,m:(pr+sh)>0?net/(pr+sh)*100:0};}
function calc(){var g=function(i){return Math.max(0,BARO.num($(i).value))},pr=g('pr'),sh=g('sh'),co=g('co'),dl=g('dl'),ad=g('ad'),tg=g('tg')/100,vt=$('vt').checked,o=$('out');
if(!(pr>0)){o.innerHTML='판매가를 넣어 주세요.';window._r='';return;}
var M=[1,2,3].map(function(k){var r=g('r'+k)/100,s=g('s'+k)/100,x=one(pr,sh,co,dl,ad,r,s,vt);
var lo=0,hi=Math.max(pr*20,1e7),need=null;if(one(hi,sh,co,dl,ad,r,s,vt).m/100>=tg){for(var j=0;j<60;j++){var mid=(lo+hi)/2;if(one(mid,sh,co,dl,ad,r,s,vt).m/100>=tg)hi=mid;else lo=mid;}need=Math.ceil(hi/100)*100;}
x.name=$('n'+k).value.trim()||('마켓 '+k);x.need=need;return x;});
var best=M.slice().sort(function(a,b){return b.net-a.net})[0];
var c=function(v){return (v<0?'−':'')+BARO.won(Math.abs(v))};
o.innerHTML='<div>판매가 '+BARO.won(pr)+(sh?' + 배송비 '+BARO.won(sh):'')+' · 1개 팔 때</div><div class="big">'+BARO.esc(best.name)+'에서 '+c(best.net)+' 남아요</div>'+
'<div style="overflow-x:auto"><table><tr><th>항목</th>'+M.map(function(x){return '<th>'+BARO.esc(x.name)+'</th>'}).join('')+'</tr>'+
'<tr><td>마켓 수수료</td>'+M.map(function(x){return '<td>'+BARO.won(x.fee)+'</td>'}).join('')+'</tr>'+
'<tr><td>정산받는 돈</td>'+M.map(function(x){return '<td>'+BARO.won(x.settle)+'</td>'}).join('')+'</tr>'+
(vt?'<tr><td>부가세 납부분</td>'+M.map(function(x){return '<td>'+BARO.won(x.vat)+'</td>'}).join('')+'</tr>':'')+
'<tr><td><b>실제 남는 돈</b></td>'+M.map(function(x){return '<td><b>'+c(x.net)+'</b></td>'}).join('')+'</tr>'+
'<tr><td>마진율</td>'+M.map(function(x){return '<td>'+x.m.toFixed(1)+'%</td>'}).join('')+'</tr>'+
'<tr><td>목표 '+Math.round(tg*100)+'% 판매가</td>'+M.map(function(x){return '<td>'+(x.need?BARO.won(x.need):'수수료가 너무 높아 불가')+'</td>'}).join('')+'</tr></table></div>'+
'<p>부가세 납부분은 (매출 − 원가·택배·광고·수수료) ÷ 11로 어림한 값이에요. 원가·광고비에 세금계산서를 못 받으면 더 늘어나요. 할인 쿠폰을 걸 때는 <a href="/apps/promo/">할인 행사 손익 계산기</a>, 광고 효율은 <a href="/apps/roas/">광고 ROAS 계산기</a>, 반품이 많다면 <a href="/apps/returns/">반품 사유 분석기</a>를 함께 보세요.</p>';
window._r=BARO.won(pr)+'짜리 1개 팔면 '+M.map(function(x){return x.name+' '+c(x.net)}).join(' · ')+' 남아요';}
['pr','sh','co','dl','ad','tg','vt','n1','r1','s1','n2','r2','s2','n3','r3','s3'].forEach(function(i){$(i).addEventListener('input',calc);$(i).addEventListener('change',calc)});calc();""", note="판매 의사결정을 돕는 단순 계산입니다. 마켓 수수료율은 카테고리·프로모션·입점 조건에 따라 다르고 자주 바뀌니 각 마켓 판매자 센터에서 확인하세요. 소득세, 반품·교환 비용, 쿠폰 부담금은 빠져 있습니다.")

APPS["menuboard"] = dict(title="메뉴판·가격표 만들기", desc="가게 이름과 메뉴·가격을 한 줄씩 적으면 분류별로 정리된 메뉴판을 A4 세로 이미지로 만들어 PNG로 내려받거나 인쇄할 수 있게 해 줍니다. 가격 일괄 인상률을 넣으면 100원 단위로 반올림한 새 가격표도 바로 만들어 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="nm">가게 이름</label><input id="nm" value="바로 분식"></div>
<div class="field"><label for="sub">아래 작은 글(선택)</label><input id="sub" value="영업 11:00~21:00 · 포장 가능"></div></div>
<div class="field"><label for="tx">메뉴 (한 줄에 “메뉴, 가격, 설명”, # 으로 분류)</label><textarea id="tx" style="min-height:170px"># 분식
떡볶이, 4500, 매콤달콤 기본
치즈 떡볶이, 6000
김밥, 3500, 오늘 싼 야채 김밥
# 튀김·사이드
모둠 튀김, 5000, 5개
순대, 4500
# 음료
콜라·사이다, 2000</textarea></div>
<div class="row2"><div class="field"><label for="up">가격 일괄 인상(%)</label><input id="up" inputmode="decimal" value="0"><small>0이면 그대로. 인상 후 100원 단위 반올림</small></div>
<div class="field"><label for="th">스타일</label><select id="th"><option value="0">크림 + 브라운</option><option value="1">블랙 칠판</option><option value="2">화이트 + 네이비</option></select></div></div>
<div class="tools-row"><button type="button" class="btn ghost" id="prt">인쇄</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var TH=[['#FFF8E7','#3B2A1A','#B45309','#D6C7A8'],['#1F2A24','#F5F5F0','#E5B324','#4B5A52'],['#FFFFFF','#0F2347','#1D4ED8','#CBD5E1']],URLX=null,FF='"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
function parse(){var G=[],cur=null,up=BARO.num($('up').value)/100;$('tx').value.split('\n').forEach(function(l){l=l.trim();if(!l)return;if(l[0]==='#'){cur={h:l.replace(/^#+\s*/,''),it:[]};G.push(cur);return;}
var p=l.split(/\s*[,，\t]\s*(?!\d{3}(?:\D|$))/).map(function(s){return s.trim()});var pr=BARO.num(p[1]||'');if(!cur){cur={h:'',it:[]};G.push(cur);}var np=up?Math.round(pr*(1+up)/100)*100:pr;cur.it.push({n:p[0],p:pr,np:np,d:p.slice(2).join(', ')});});return G.filter(function(g){return g.it.length});}
function draw(){var G=parse(),o=$('out'),t=TH[+$('th').value],W=1240,H=1754;
if(!G.length){o.innerHTML='메뉴를 한 줄 이상 적어 주세요.';window._r='';return;}
var n=G.reduce(function(s,g){return s+g.it.length},0),up=BARO.num($('up').value);
var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');x.fillStyle=t[0];x.fillRect(0,0,W,H);
x.strokeStyle=t[3];x.lineWidth=6;x.strokeRect(40,40,W-80,H-80);
x.fillStyle=t[1];x.textAlign='center';x.font='900 96px '+FF;x.fillText($('nm').value.trim()||'메뉴',W/2,210);
x.fillStyle=t[2];x.fillRect(W/2-60,250,120,8);
var units=G.length*2.1+n*(G.some(function(g){return g.it.some(function(i){return i.d})})?1.55:1),avail=H-330-200,u=Math.min(78,avail/units),fs=Math.max(26,u*0.6),y=330;
G.forEach(function(g,gi){if(g.h){y+=u*(gi?1.4:0.9);x.textAlign='left';x.fillStyle=t[2];x.font='800 '+Math.round(fs*1.05)+'px '+FF;x.fillText(g.h,130,y);x.fillStyle=t[3];x.fillRect(130,y+u*0.25,W-260,3);y+=u*0.7;}
g.it.forEach(function(i){y+=u;x.fillStyle=t[1];x.textAlign='left';x.font='700 '+Math.round(fs)+'px '+FF;x.fillText(i.n,130,y);var nw=x.measureText(i.n).width;
var ps=i.np?i.np.toLocaleString('ko-KR'):'';x.textAlign='right';x.font='800 '+Math.round(fs)+'px '+FF;x.fillText(ps,W-130,y);var pw=x.measureText(ps).width;
x.fillStyle=t[3];for(var dx=130+nw+20;dx<W-130-pw-20;dx+=18)x.fillRect(dx,y-fs*0.25,5,5);
if(i.d){y+=u*0.55;x.textAlign='left';x.fillStyle=t[1];x.globalAlpha=0.65;x.font='500 '+Math.round(fs*0.62)+'px '+FF;x.fillText(i.d,130,y);x.globalAlpha=1;}});});
var sub=$('sub').value.trim();x.textAlign='center';x.fillStyle=t[1];if(sub){x.font='600 38px '+FF;x.fillText(sub,W/2,H-150);}
x.globalAlpha=0.45;x.font='500 24px '+FF;x.fillText('가격 단위: 원',W/2,H-90);x.globalAlpha=1;
c.toBlob(function(b){if(URLX)URL.revokeObjectURL(URLX);URLX=URL.createObjectURL(b);
var ch=up?G.map(function(g){return g.it.map(function(i){return '<tr><td>'+BARO.esc(i.n)+'</td><td>'+BARO.won(i.p)+'</td><td><b>'+BARO.won(i.np)+'</b></td></tr>'}).join('')}).join(''):'';
o.innerHTML='<div>A4 세로(1240×1754px) · 분류 '+G.filter(function(g){return g.h}).length+'개 · 메뉴 '+n+'개</div><div class="big">메뉴판 완성'+(up?' (+'+up+'%)':'')+'</div><img src="'+URLX+'" alt="만든 메뉴판 미리보기" style="width:100%;max-width:380px;height:auto;display:block;margin:10px 0;border-radius:6px;box-shadow:0 2px 10px rgba(0,0,0,.15)">'+
'<p><a class="btn navy" href="'+URLX+'" download="menu-a4.png">PNG 내려받기</a></p>'+(up?'<table><tr><th>메뉴</th><th>지금</th><th>인상 후</th></tr>'+ch+'</table>':'')+
'<p>가격을 올리기 전에 손님이 얼마나 줄어도 괜찮은지 <a href="/apps/priceup/">가격 인상 손익 계산기</a>로, 메뉴별 원가율은 <a href="/apps/menucost/">메뉴 원가율 계산기</a>로 먼저 확인해 보세요. 휴무 안내는 <a href="/apps/shopnotice/">휴무·영업시간 공지 만들기</a>로 만들 수 있어요.</p>';
window._r=($('nm').value.trim()||'우리 가게')+' 메뉴판 완성! 메뉴 '+n+'개'+(up?', 가격 '+up+'% 조정':'');});}
$('prt').onclick=function(){if(!URLX)return;var w=window.open('','_blank');if(!w){BARO.toast&&BARO.toast('팝업을 허용해 주세요');return;}w.document.write('<!DOCTYPE html><meta charset="utf-8"><title>메뉴판</title><style>@page{size:A4;margin:0}body{margin:0}img{width:100%;display:block}</style><img src="'+URLX+'" onload="window.print()">');w.document.close();};
['nm','sub','tx','up','th'].forEach(function(i){$(i).addEventListener('input',draw);$(i).addEventListener('change',draw)});draw();""", note="음식점 등은 가격을 손님이 보기 쉽게 표시해야 하는 의무가 있을 수 있으니 업종별 가격 표시 기준을 관할 지자체에서 확인하세요. 글꼴은 기기에 깔린 기본 한글 글꼴로 그려집니다.")

APPS["tbm"] = dict(title="작업 전 안전점검 회의(TBM) 기록지 만들기", desc="오늘 작업 종류를 고르고 참석자를 적으면, 작업별로 자주 생기는 위험과 확인할 대책, 참석자 확인 칸이 들어간 TBM 기록지를 만들어 복사·인쇄할 수 있게 해 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="dt">날짜</label><input id="dt" type="date"></div>
<div class="field"><label for="wk">작업 장소·작업명</label><input id="wk" value="2층 창고 선반 설치"></div></div>
<div class="row2"><div class="field"><label for="ld">진행자</label><input id="ld" value="현장 반장"></div>
<div class="field"><label for="pp">참석자 (쉼표로 구분)</label><input id="pp" value="김OO, 이OO, 박OO"></div></div>
<div class="field"><span style="display:block;font-weight:700;margin-bottom:6px">오늘 하는 작업 (여러 개 고르기)</span><div class="chips" id="ks" role="group" aria-label="작업 종류"></div></div>
<div class="field"><label for="ex">그 밖에 오늘 조심할 점 — 한 줄에 하나씩 “위험 | 대책”</label><textarea id="ex" style="min-height:70px">바닥 자재 적치 | 통로 쪽 자재는 작업 전 한쪽으로 정리</textarea></div>
<div class="result" id="out" aria-live="polite"></div>
<div class="tools-row"><button type="button" class="btn ghost" id="prt">기록지 인쇄·PDF 저장</button></div>""", js=r"""
var K=[['높은 곳 작업','떨어짐','안전대 걸 곳·작업 발판·난간 상태를 올라가기 전에 확인'],
['무거운 물건 운반','허리 다침·깔림','혼자 들지 않기(2인 운반·대차 사용), 이동 통로 미리 정리'],
['전기 작업','감전','전원 차단 후 작업, 차단 스위치에 잠금·작업 중 표시, 절연 장갑 착용'],
['용접·절단(불꽃)','화재·화상','주변 탈 것 치우기, 소화기 가까이 두기, 불티 감시하는 사람 정하기'],
['지게차·차량','부딪힘·끼임','작업 반경 출입 막기, 신호하는 사람 정하기, 후진 경보음 확인'],
['밀폐된 곳(탱크·맨홀)','질식','들어가기 전 산소·유해가스 측정, 환기, 밖에서 지켜보는 사람 배치'],
['기계 정비·청소','끼임','정비 전 기계 정지·전원 차단, 방호 덮개 다시 닫았는지 확인'],
['추위·눈길','미끄러짐·한랭','통로 눈·얼음 치우기, 미끄럼 방지 신발, 따뜻한 쉼터와 쉬는 시간 정하기']];
var on={0:1,1:1};
function chips(){$('ks').innerHTML=K.map(function(k,i){return '<button type="button" class="chip" aria-pressed="'+(on[i]?'true':'false')+'" data-i="'+i+'" style="'+(on[i]?'background:#0F2347;color:#fff':'')+'">'+k[0]+'</button>'}).join('');}
$('ks').onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.i;if(on[i])delete on[i];else on[i]=1;chips();run();};
var T='';
function run(){var o=$('out'),rows=[],ppl=$('pp').value.split(/[,，]/).map(function(x){return x.trim()}).filter(Boolean);
Object.keys(on).sort(function(a,b){return a-b}).forEach(function(i){var k=K[i];rows.push([k[0],k[1],k[2]]);});
$('ex').value.split('\n').forEach(function(l){if(!l.trim())return;var a=l.split('|');rows.push(['기타',a[0].trim(),(a[1]||'').trim()||'대책을 함께 정하기']);});
if(!rows.length){o.innerHTML='오늘 하는 작업을 하나 이상 고르거나 조심할 점을 적어 주세요.';window._r='';T='';return;}
var d=$('dt').value||'';var tr=rows.map(function(r,i){return '<tr><td><b>'+(i+1)+'. '+BARO.esc(r[0])+'</b><br>'+BARO.esc(r[1])+'</td><td>'+BARO.esc(r[2])+'</td><td>□</td></tr>'}).join('');
var sg=ppl.map(function(p){return '<tr><td>'+BARO.esc(p)+'</td><td style="min-width:120px">&nbsp;</td></tr>'}).join('');
T='<h2 style="margin:0 0 6px">작업 전 안전점검 회의(TBM) 기록</h2><p style="margin:0 0 10px">날짜 '+BARO.esc(d)+' · '+BARO.esc($('wk').value)+' · 진행 '+BARO.esc($('ld').value)+'</p>'+
'<table style="font-size:15px"><tr><th style="width:32%">작업 · 위험</th><th>오늘 확인할 대책</th><th style="width:3.5em">확인</th></tr>'+tr+'</table>'+
(ppl.length?'<p style="margin:12px 0 4px"><b>참석자 확인</b> ('+ppl.length+'명)</p><table><tr><th>이름</th><th>서명</th></tr>'+sg+'</table>':'')+
'<p style="margin-top:10px">몸이 안 좋거나 작업이 위험해 보이면 누구든 작업을 멈추고 말할 수 있습니다.</p>';
var txt='[TBM 기록] '+d+' '+$('wk').value.trim()+' (진행 '+$('ld').value.trim()+')\n'+rows.map(function(r,i){return (i+1)+'. '+r[0]+' — 위험: '+r[1]+' / 대책: '+r[2]}).join('\n')+'\n참석: '+(ppl.join(', ')||'-');
o.innerHTML='<div class="big">위험 '+rows.length+'가지 · 참석 '+ppl.length+'명</div>'+T+'<p>작업자 근무 시간은 <a href="/apps/worktime/">근무시간 계산기</a>, 근무 순번은 <a href="/apps/shift/">알바 근무표 만들기</a>로 정리할 수 있어요.</p>';
window._r='오늘 TBM: 위험 '+rows.length+'가지 확인, 참석 '+ppl.length+'명\n'+txt;}
$('prt').onclick=function(){if(!T)return;var w=window.open('','_blank');if(!w){BARO.toast&&BARO.toast('팝업을 허용해 주세요');return;}w.document.write('<!DOCTYPE html><meta charset="utf-8"><title>TBM 기록</title><style>body{font-family:sans-serif;padding:24px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #333;padding:6px;text-align:left;vertical-align:top}</style>'+T+'<script>window.print()<\/script>');w.document.close();};
(function(){var n=new Date();$('dt').value=n.getFullYear()+'-'+('0'+(n.getMonth()+1)).slice(-2)+'-'+('0'+n.getDate()).slice(-2);})();
chips();['dt','wk','ld','pp','ex'].forEach(function(i){$(i).addEventListener('input',run)});run();""", note="작업 전 짧게 모여 위험과 대책을 함께 확인하도록 돕는 기록 양식 예시입니다. 업종별 법정 안전 기준과 의무는 고용노동부·한국산업안전보건공단 안내를 확인하세요.")

APPS["savecancel"] = dict(title="적금·예금 중도해지 손해 계산기", desc="가입한 적금·예금의 약정 금리와 기간, 지금까지 지난 개월 수, 중도해지 때 적용되는 금리를 넣으면 지금 깨면 받는 이자와 만기까지 두면 받는 이자를 세후로 비교해 얼마를 손해 보는지 알려 줍니다.", body=r"""
<div class="chips" id="tp"><button type="button" class="chip" data-t="s" aria-pressed="true">적금(매달 넣기)</button><button type="button" class="chip" data-t="d" aria-pressed="false">예금(한 번에 넣기)</button></div>
<div class="row2" style="margin-top:12px"><div class="field"><label for="am" id="aml">매달 넣는 돈(원)</label><input id="am" inputmode="numeric" value="500,000"></div>
<div class="field"><label for="rt">약정 금리(연 %, 세전)</label><input id="rt" inputmode="decimal" value="4"></div></div>
<div class="row2"><div class="field"><label for="tm">가입 기간(개월)</label><input id="tm" inputmode="numeric" value="12"></div>
<div class="field"><label for="el">지금까지 지난 기간(개월)</label><input id="el" inputmode="numeric" value="6"></div></div>
<div class="row2"><div class="field"><label for="cr">중도해지 때 적용 금리(연 %)</label><input id="cr" inputmode="decimal" value="1"><small>기본값은 계산 예시예요. 상품설명서의 ‘중도해지 이율’을 넣으세요.</small></div>
<div class="field"><label><input type="checkbox" id="tx" checked style="width:auto"> 이자소득세 15.4% 빼고 보기</label></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var T='s';
function interest(t,a,r,m){return t==='s'?a*r/12*m*(m+1)/2:a*r/12*m;}
function calc(){var a=Math.max(0,BARO.num($('am').value)),r=Math.max(0,BARO.num($('rt').value))/100,n=Math.max(1,Math.round(BARO.num($('tm').value))),k=Math.max(0,Math.round(BARO.num($('el').value))),c=Math.max(0,BARO.num($('cr').value))/100,f=$('tx').checked?0.846:1,o=$('out');
if(!a){o.innerHTML='금액을 넣어 주세요.';window._r='';return;}
if(k>=n){o.innerHTML='<div class="big">이미 만기예요</div><div>지난 기간이 가입 기간 이상이면 약정 금리 이자를 모두 받을 수 있어요.</div>';window._r='이미 만기';return;}
var pin=T==='s'?a*k:a,pfull=T==='s'?a*n:a,ic=interest(T,a,c,k)*f,im=interest(T,a,r,n)*f,loss=im-ic,left=n-k,gain=T==='s'?interest(T,a,r,n)*f-interest(T,a,r,k)*f:0;
o.innerHTML='<div>지금 해지하면 받는 이자'+(f<1?'(세후)':'')+'</div><div class="big">'+BARO.won(ic)+'</div>'+
'<table><tr><th>구분</th><th>넣은 돈</th><th>이자'+(f<1?'(세후)':'')+'</th></tr>'+
'<tr><td>지금('+k+'개월) 해지</td><td>'+BARO.won(pin)+'</td><td>'+BARO.won(ic)+'</td></tr>'+
'<tr><td>만기('+n+'개월)까지 유지</td><td>'+BARO.won(pfull)+'</td><td>'+BARO.won(im)+'</td></tr></table>'+
'<p><b>깨면 덜 받는 이자: '+BARO.won(loss)+'</b> · 만기까지 '+left+'개월 남았어요.'+(T==='s'?' (만기까지 남은 '+left+'번 더 넣는다는 가정)':'')+'</p>'+
'<p>급한 돈이 필요하다면 해지 전에 가입 은행에 <b>예·적금 담보대출</b>이나 <b>일부 해지</b>가 되는지 먼저 물어보세요. 금리는 은행마다 달라요. 다음 목돈 계획은 <a href="/apps/windmill/">예금 풍차돌리기 계산기</a>, 비상금 크기는 <a href="/apps/emergency/">비상금 목표 계산기</a>로 정해 보세요.</p>';
window._r=k+'개월 만에 깨면 이자 '+BARO.won(ic)+', 만기까지 두면 '+BARO.won(im)+' — '+BARO.won(loss)+' 차이';}
$('tp').onclick=function(e){var x=e.target.closest('.chip');if(!x)return;T=x.dataset.t;[].forEach.call(this.children,function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});$('aml').textContent=T==='s'?'매달 넣는 돈(원)':'맡긴 돈(원)';if(T==='d'&&BARO.num($('am').value)<1000000)$('am').value='10,000,000';calc();};
['am','rt','tm','el','cr','tx'].forEach(function(i){$(i).addEventListener('input',calc);$(i).addEventListener('change',calc)});calc();""", note="교육·정보 제공용 단리 계산 예시이며 특정 상품 가입·해지 권유가 아닙니다. 실제 중도해지 이율은 상품마다 기간별로 다르게 정해져 있으니 상품설명서와 은행에서 확인하세요.")

APPS["fintax"] = dict(title="금융소득 종합과세 2천만 원 점검기", desc="올해 받을 예금·적금 이자와 주식·ETF 배당금을 넣으면 금융소득 합계가 연 2,000만 원 종합과세 기준을 넘는지, 얼마나 남았는지, 이미 떼인 원천징수 세금은 얼마인지 한눈에 보여 줍니다.", body=r"""
<p style="margin:0 0 8px"><b>올해(1~12월) 받을 금융소득을 적어 주세요</b> <small>— 모두 세금 떼기 전 금액</small></p>
<div class="row2"><div class="field"><label for="it">예금·적금 이자(원)</label><input id="it" inputmode="numeric" value="9,000,000"></div>
<div class="field"><label for="dv">국내 주식·ETF 배당금(원)</label><input id="dv" inputmode="numeric" value="7,000,000"></div></div>
<div class="row2"><div class="field"><label for="ot">기타 이자·배당(채권 이자 등, 원)</label><input id="ot" inputmode="numeric" value="2,000,000"></div>
<div class="field"><label for="ex">비과세·분리과세라서 빼는 금액(원)</label><input id="ex" inputmode="numeric" value="0"><small>ISA 등 비과세 계좌 이자는 여기에</small></div></div>
<details style="margin:6px 0 12px"><summary>예금 원금과 금리로 이자 어림하기</summary>
<div class="row2" style="margin-top:8px"><div class="field"><label for="pp">예금 원금(원)</label><input id="pp" inputmode="numeric" value="100,000,000"></div>
<div class="field"><label for="pr">연 금리(%)</label><input id="pr" inputmode="decimal" value="3.5"></div></div>
<button type="button" class="btn ghost" id="fill">이 이자를 위 칸에 넣기</button> <small id="est"></small></details>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var LIM=20000000;
function est(){var v=BARO.num($('pp').value)*BARO.num($('pr').value)/100;$('est').textContent='연 이자 약 '+BARO.won(v);return v;}
function calc(){est();var it=Math.max(0,BARO.num($('it').value)),dv=Math.max(0,BARO.num($('dv').value)),ot=Math.max(0,BARO.num($('ot').value)),ex=Math.max(0,BARO.num($('ex').value)),o=$('out');
var tot=Math.max(0,it+dv+ot-ex),wh=tot*0.154,over=tot-LIM,pct=Math.min(100,tot/LIM*100);
var head=over>0?'기준을 '+BARO.won(over)+' 넘었어요':'기준까지 '+BARO.won(-over)+' 남았어요';
o.innerHTML='<div>과세 대상 금융소득 합계 '+BARO.won(tot)+'</div><div class="big">'+head+'</div>'+
'<div style="background:#fff;border-radius:999px;height:16px;margin:10px 0;overflow:hidden"><div style="height:100%;width:'+pct.toFixed(1)+'%;background:'+(over>0?'#DC2626':'#E5B324')+'"></div></div>'+
'<table><tr><th>항목</th><th>금액</th></tr><tr><td>이자</td><td>'+BARO.won(it+ot)+'</td></tr><tr><td>배당</td><td>'+BARO.won(dv)+'</td></tr><tr><td>빼는 금액</td><td>−'+BARO.won(ex)+'</td></tr>'+
'<tr><td>이미 떼인 세금(15.4% 원천징수 어림)</td><td>'+BARO.won(wh)+'</td></tr></table>'+
(over>0?'<p><b>2,000만 원을 넘는 '+BARO.won(over)+'</b>은 다음 해 5월 종합소득세 신고 때 근로·사업소득 등 다른 소득과 합쳐 누진세율로 다시 계산될 수 있어요. 실제 추가 세금은 다른 소득 크기에 따라 달라지니 국세청 홈택스 또는 세무 전문가에게 확인하세요.</p>':
'<p>지금은 원천징수(15.4%)로 세금이 끝나는 분리과세 범위로 보여요. 만기가 겹치면 한 해에 이자가 몰릴 수 있으니 만기일을 나눠 보세요.</p>')+
'<p>세금이 덜 붙는 계좌는 <a href="/apps/isa/">ISA 절세 효과 계산기</a>, 예금을 나눠 넣는 방법은 <a href="/apps/windmill/">예금 풍차돌리기 계산기</a>를 함께 보세요.</p>';
window._r='올해 금융소득 '+BARO.won(tot)+' — 종합과세 기준(2,000만 원) '+(over>0?BARO.won(over)+' 초과':'까지 '+BARO.won(-over)+' 여유');}
$('fill').onclick=function(){$('it').value=Math.round(est()).toLocaleString('ko-KR');calc();};
['it','dv','ot','ex','pp','pr'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육·정보 제공용 어림 계산이며 세무 상담이나 투자 권유가 아닙니다. 종합과세 기준 금액, 원천징수 세율, 비과세·분리과세 대상, 해외 배당 처리 등은 법 개정에 따라 바뀔 수 있으니 국세청(홈택스)에서 확인하세요.")

APPS["hanyoung"] = dict(title="한영 오타 변환기(dkssud → 안녕)", desc="한/영 키를 안 바꾸고 친 글(dkssudgktpdy)을 붙여 넣으면 원래 쓰려던 한글(안녕하세요)로 바로 고쳐 줍니다. 반대로 한글로 잘못 친 영어·비밀번호 자판도 영문으로 바꿔 줍니다.", body=r"""
<div class="chips" id="md"><button type="button" class="chip" data-m="auto" aria-pressed="true">자동</button><button type="button" class="chip" data-m="k" aria-pressed="false">영문 → 한글</button><button type="button" class="chip" data-m="e" aria-pressed="false">한글 → 영문</button></div>
<div class="field" style="margin-top:12px"><label for="tx">잘못 친 글을 붙여 넣으세요</label><textarea id="tx" rows="5" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid #cfd6e4">dkssudgktpdy! qkfhdoq dlqslek.</textarea><small>한글 두벌식 자판 기준이에요.</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var K={q:'ㅂ',w:'ㅈ',e:'ㄷ',r:'ㄱ',t:'ㅅ',y:'ㅛ',u:'ㅕ',i:'ㅑ',o:'ㅐ',p:'ㅔ',a:'ㅁ',s:'ㄴ',d:'ㅇ',f:'ㄹ',g:'ㅎ',h:'ㅗ',j:'ㅓ',k:'ㅏ',l:'ㅣ',z:'ㅋ',x:'ㅌ',c:'ㅊ',v:'ㅍ',b:'ㅠ',n:'ㅜ',m:'ㅡ',Q:'ㅃ',W:'ㅉ',E:'ㄸ',R:'ㄲ',T:'ㅆ',O:'ㅒ',P:'ㅖ'};
var CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
var VV={'ㅗㅏ':'ㅘ','ㅗㅐ':'ㅙ','ㅗㅣ':'ㅚ','ㅜㅓ':'ㅝ','ㅜㅔ':'ㅞ','ㅜㅣ':'ㅟ','ㅡㅣ':'ㅢ'},CC={'ㄱㅅ':'ㄳ','ㄴㅈ':'ㄵ','ㄴㅎ':'ㄶ','ㄹㄱ':'ㄺ','ㄹㅁ':'ㄻ','ㄹㅂ':'ㄼ','ㄹㅅ':'ㄽ','ㄹㅌ':'ㄾ','ㄹㅍ':'ㄿ','ㄹㅎ':'ㅀ','ㅂㅅ':'ㅄ'};
var R={};Object.keys(K).forEach(function(k){if(!R[K[k]]||k===k.toLowerCase())R[K[k]]=k;});
var SPLIT={};Object.keys(VV).forEach(function(k){SPLIT[VV[k]]=k});Object.keys(CC).forEach(function(k){SPLIT[CC[k]]=k});
function isC(c){return CHO.indexOf(c)>=0||JONG.indexOf(c)>0}function isV(c){return JUNG.indexOf(c)>=0}
function compose(a){var out='',i=0,n=a.length;while(i<n){var c=a[i];
 if(CHO.indexOf(c)>=0&&i+1<n&&isV(a[i+1])){var v=a[i+1];i+=2;if(i<n&&isV(a[i])&&VV[v+a[i]]){v=VV[v+a[i]];i++;}var j='';
  if(i<n&&JONG.indexOf(a[i])>0&&!(i+1<n&&isV(a[i+1]))){j=a[i];if(i+1<n&&CC[j+a[i+1]]&&!(i+2<n&&isV(a[i+2]))){j=CC[j+a[i+1]];i+=2;}else i++;}
  out+=String.fromCharCode(0xAC00+(CHO.indexOf(c)*21+JUNG.indexOf(v))*28+JONG.indexOf(j));}
 else if(isV(c)&&i+1<n&&isV(a[i+1])&&VV[c+a[i+1]]){out+=VV[c+a[i+1]];i+=2;}
 else{out+=c;i++;}}return out;}
function en2ko(t){var a=[].map.call(t,function(ch){return K[ch]||K[ch.toLowerCase()]||ch});return compose(a);}
function ko2en(t){var s='';[].forEach.call(t,function(ch){var c=ch.charCodeAt(0);var parts=[];
 if(c>=0xAC00&&c<=0xD7A3){var x=c-0xAC00;parts=[CHO[Math.floor(x/588)],JUNG[Math.floor(x%588/28)],JONG[x%28]];}else parts=[ch];
 parts.forEach(function(p){if(!p)return;(SPLIT[p]||p).split('').forEach(function(q){s+=R[q]||q;});});});return s;}
var M='auto';
function run(){var t=$('tx').value,o=$('out'),m=M;if(m==='auto')m=/[가-힣ㄱ-ㅣ]/.test(t)?'e':'k';
 var r=m==='k'?en2ko(t):ko2en(t);
 o.innerHTML='<div>'+(m==='k'?'영문 → 한글':'한글 → 영문')+'으로 바꿨어요</div><div class="big" style="font-size:24px;white-space:pre-wrap;word-break:break-all">'+BARO.esc(r||'(글을 넣어 주세요)')+'</div>'+
 '<p>대문자로 친 Q·W·E·R·T·O·P는 쌍자음·ㅒ·ㅖ로 바꿔요. 한글 이름을 여권 영문으로 바꾸려면 <a href="/apps/romanize/">한글 로마자 변환기</a>, 글자 수는 <a href="/apps/charcount/">글자 수 세기</a>를 쓰세요.</p>';
 window._r=r;}
$('md').onclick=function(e){var x=e.target.closest('.chip');if(!x)return;M=x.dataset.m;[].forEach.call(this.children,function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});run();};
$('tx').addEventListener('input',run);run();""", note="두벌식 표준 자판 기준으로 글자를 바꿉니다. 영어 단어와 한글이 섞여 있으면 바꾸고 싶은 부분만 붙여 넣으세요.")

APPS["career"] = dict(title="경력기술서 성과 문장 만들기", desc="맡았던 일, 내가 한 행동, 바뀐 숫자(전·후)를 넣으면 개선율을 계산해 이력서·경력기술서·자기소개서에 바로 쓰는 성과 문장 3가지 버전과 상황-과제-행동-결과(STAR) 정리본을 만들어 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="pj">프로젝트·업무 이름</label><input id="pj" value="고객 문의 응대 프로세스 개선"></div>
<div class="field"><label for="pd">기간</label><input id="pd" value="2025.03~2025.08 (6개월)"></div></div>
<div class="field"><label for="sit">상황·문제(왜 해야 했나)</label><input id="sit" value="문의가 늘어 답변이 늦어지고 불만 접수가 쌓임"></div>
<div class="field"><label for="act">내가 한 행동(쉼표로 여러 개)</label><input id="act" value="자주 묻는 질문 40개 정리, 답변 템플릿 도입, 담당자 배정 규칙 마련"></div>
<div class="row2"><div class="field"><label for="mt">바뀐 지표 이름</label><input id="mt" value="평균 답변 시간"></div>
<div class="field"><label for="un">단위</label><input id="un" value="분"></div></div>
<div class="row2"><div class="field"><label for="b4">전</label><input id="b4" inputmode="decimal" value="120"></div>
<div class="field"><label for="af">후</label><input id="af" inputmode="decimal" value="84"></div></div>
<div class="row2"><div class="field"><label for="rl">내 역할</label><select id="rl"><option>주도</option><option>공동 수행</option><option>참여</option></select></div>
<div class="field"><label for="tl">사용한 도구·기술(선택)</label><input id="tl" value="엑셀, 사내 메신저 자동응답"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function v(i){return $(i).value.trim()}
function run(){var b=BARO.num($('b4').value),a=BARO.num($('af').value),un=v('un'),mt=v('mt')||'지표',o=$('out');
 var acts=v('act').split(/[,，]/).map(function(s){return s.trim()}).filter(Boolean),rl=v('rl'),by=rl==='주도'?'주도하여':rl==='공동 수행'?'팀원과 함께':'참여하여';
 var ch='',pc=0,dir='';if(b>0&&isFinite(a)){pc=(a-b)/b*100;dir=pc<0?'단축':'향상';if(/(시간|비용|오류|불량|이탈|반품|불만|분|초|일)$/.test(mt)&&pc<0)dir='감소';
  ch=mt+' '+b.toLocaleString('ko-KR')+un+' → '+a.toLocaleString('ko-KR')+un+' ('+Math.abs(pc).toFixed(1)+'% '+dir+')';}
 var A=acts.join(', '),tools=v('tl')?' ('+v('tl')+' 활용)':'';
 var s1='• '+(ch?ch:mt+' 개선')+' — '+A+tools;
 var s2='• '+v('sit')+' 문제를 해결하기 위해 '+A+'을(를) '+by+' '+(ch?mt+'을(를) '+Math.abs(pc).toFixed(1)+'% '+dir+'시킴':'개선함');
 var s3='• '+v('pj')+'('+v('pd')+'): '+(acts[0]||'업무 개선')+' 등 '+acts.length+'가지 개선을 '+by+' 실행, '+(ch||mt+' 개선');
 var star='[프로젝트] '+v('pj')+' / '+v('pd')+' / 역할: '+rl+'\nS(상황) '+v('sit')+'\nT(과제) '+mt+' 개선\nA(행동) '+acts.map(function(x,i){return (i+1)+') '+x}).join(' ')+tools+'\nR(결과) '+(ch||'숫자로 확인한 결과를 적어 주세요');
 var all='[한 줄 요약형]\n'+s1+'\n\n[문제 해결형]\n'+s2+'\n\n[프로젝트형]\n'+s3+'\n\n[STAR 정리]\n'+star;
 o.innerHTML='<div>성과를 숫자로 보면</div><div class="big" style="font-size:26px">'+(ch?BARO.esc(mt)+' '+Math.abs(pc).toFixed(1)+'% '+dir:'전·후 숫자를 넣어 주세요')+'</div><pre style="white-space:pre-wrap;font:inherit;margin:10px 0 0;background:#fff;padding:12px;border-radius:10px">'+BARO.esc(all)+'</pre>'+
 '<p>숫자는 실제 기록으로 확인할 수 있는 것만 쓰세요(면접에서 근거를 물어봐요). 연봉 협상은 <a href="/apps/raise/">연봉 인상률·이직 연봉 계산기</a>, 퇴사 서류는 <a href="/apps/resign/">사직서 만들기</a>를 보세요.</p>';
 window._r=(ch?ch:mt+' 개선')+' — 경력기술서 문장 완성\n'+all;}
['pj','pd','sit','act','mt','un','b4','af','rl','tl'].forEach(function(i){$(i).addEventListener('input',run);$(i).addEventListener('change',run)});run();""", note="입력한 경험을 문장 틀에 맞춰 정리해 주는 도구입니다. 사실과 다른 숫자나 경력을 적지 마시고, 회사 기밀·고객 정보는 넣지 마세요.")

APPS["img2pdf"] = dict(title="사진 PDF로 합치기", desc="휴대폰·PC에 있는 사진 여러 장을 골라 순서를 정하면 A4 또는 사진 크기 그대로 한 개의 PDF 파일로 합쳐 내려받게 해 줍니다. 영수증·서류 사진 제출, 포트폴리오 묶기에 쓰세요. 사진은 서버로 올라가지 않습니다.", body=r"""
<div class="field"><label for="fi">사진 고르기(여러 장 가능)</label><input id="fi" type="file" accept="image/*" multiple></div>
<div class="row2"><div class="field"><label for="ps">쪽 크기</label><select id="ps"><option value="a4">A4 세로(사진을 가운데 맞춤)</option><option value="a4l">A4 가로</option><option value="fit">사진 크기 그대로</option></select></div>
<div class="field"><label for="mg">여백</label><select id="mg"><option value="0">없음</option><option value="20" selected>좁게</option><option value="40">넓게</option></select></div></div>
<div class="field"><label for="qu">화질</label><select id="qu"><option value="0.6">보통(파일 작게)</option><option value="0.82" selected>좋음</option><option value="0.92">최고</option></select></div>
<div id="list" style="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0"></div>
<div class="tools-row"><button type="button" class="btn navy" id="mk">PDF 만들기</button></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var IM=[];
function show(){var L=$('list');L.innerHTML='';IM.forEach(function(x,i){var d=document.createElement('div');d.style.cssText='width:88px;text-align:center;font-size:13px';
 d.innerHTML='<img src="'+x.url+'" alt="'+(i+1)+'번째 사진" style="width:88px;height:88px;object-fit:cover;border-radius:8px;border:1px solid #cfd6e4"><div>'+(i+1)+' <button type="button" class="chip" style="padding:2px 8px" data-u="'+i+'" aria-label="앞으로">◀</button><button type="button" class="chip" style="padding:2px 8px" data-x="'+i+'" aria-label="빼기">✕</button></div>';L.appendChild(d);});
 if(!IM.length)$('out').innerHTML='<div class="big" style="font-size:22px">사진을 골라 주세요</div><div>여러 장을 고르면 고른 순서대로 한 PDF의 쪽이 돼요. ◀로 순서를 바꾸고 ✕로 뺄 수 있어요.</div>';
 else $('out').innerHTML='<div class="big" style="font-size:22px">사진 '+IM.length+'장 준비됨</div><div>‘PDF 만들기’를 누르세요.</div>';window._r='';}
$('list').onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.x!=null){IM.splice(+b.dataset.x,1);}else{var i=+b.dataset.u;if(i>0){var t=IM[i];IM[i]=IM[i-1];IM[i-1]=t;}}show();};
$('fi').onchange=function(){[].forEach.call(this.files,function(f){if(/^image\//.test(f.type))IM.push({f:f,url:URL.createObjectURL(f),name:f.name});});this.value='';show();};
function load(u){return new Promise(function(ok,no){var i=new Image();i.onload=function(){ok(i)};i.onerror=no;i.src=u;});}
function b64(s){var b=atob(s.split(',')[1]),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a;}
function build(pages){var parts=[],off=0,xref=[];function add(x){parts.push(x);off+=typeof x==='string'?x.length:x.length;}
 var n=pages.length,obj=function(id){xref[id]=off;add(id+' 0 obj\n');};
 add('%PDF-1.4\n');obj(1);add('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
 var kids=[];for(var i=0;i<n;i++)kids.push((3+i*3)+' 0 R');obj(2);add('<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+n+' >>\nendobj\n');
 pages.forEach(function(p,i){var pid=3+i*3,cid=pid+1,iid=pid+2,c='q '+p.w.toFixed(2)+' 0 0 '+p.h.toFixed(2)+' '+p.x.toFixed(2)+' '+p.y.toFixed(2)+' cm /Im0 Do Q';
  obj(pid);add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+p.pw.toFixed(2)+' '+p.ph.toFixed(2)+'] /Resources << /XObject << /Im0 '+iid+' 0 R >> >> /Contents '+cid+' 0 R >>\nendobj\n');
  obj(cid);add('<< /Length '+c.length+' >>\nstream\n'+c+'\nendstream\nendobj\n');
  obj(iid);add('<< /Type /XObject /Subtype /Image /Width '+p.iw+' /Height '+p.ih+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+p.jpg.length+' >>\nstream\n');add(p.jpg);add('\nendstream\nendobj\n');});
 var tot=3+n*3,xo=off,x='xref\n0 '+tot+'\n0000000000 65535 f \n';for(var k=1;k<tot;k++)x+=('000000000'+xref[k]).slice(-10)+' 00000 n \n';
 add(x+'trailer\n<< /Size '+tot+' /Root 1 0 R >>\nstartxref\n'+xo+'\n%%EOF');
 return new Blob(parts.map(function(q){return typeof q==='string'?new TextEncoder().encode(q):q}),{type:'application/pdf'});}
$('mk').onclick=function(){if(!IM.length){show();return;}var ps=$('ps').value,mg=+$('mg').value,q=+$('qu').value,o=$('out');o.innerHTML='만드는 중…';
 Promise.all(IM.map(function(x){return load(x.url)})).then(function(imgs){var pages=imgs.map(function(im){var w=im.naturalWidth,h=im.naturalHeight,s=Math.min(1,2400/Math.max(w,h)),cw=Math.max(1,Math.round(w*s)),ch=Math.max(1,Math.round(h*s));
  var cv=document.createElement('canvas');cv.width=cw;cv.height=ch;var g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cw,ch);g.drawImage(im,0,0,cw,ch);
  var pw,ph;if(ps==='fit'){pw=595.28;ph=pw*ch/cw;}else if(ps==='a4l'){pw=841.89;ph=595.28;}else{pw=595.28;ph=841.89;}
  var aw=pw-mg*2,ah=ph-mg*2,k=Math.min(aw/cw,ah/ch),dw=cw*k,dh=ch*k;
  return {pw:pw,ph:ph,w:dw,h:dh,x:(pw-dw)/2,y:(ph-dh)/2,iw:cw,ih:ch,jpg:b64(cv.toDataURL('image/jpeg',q))};});
  var blob=build(pages),url=URL.createObjectURL(blob),kb=Math.round(blob.size/1024),nm='사진묶음_'+pages.length+'장.pdf';
  o.innerHTML='<div>PDF '+pages.length+'쪽 · '+(kb>1024?(kb/1024).toFixed(1)+'MB':kb+'KB')+'</div><div class="big" style="font-size:24px">PDF가 만들어졌어요</div><p><a class="btn navy" href="'+url+'" download="'+nm+'">PDF 내려받기</a></p>'+
  '<p>제출처 용량 제한이 있으면 화질을 ‘보통’으로 낮춰 다시 만드세요. 사진 용량만 줄이려면 <a href="/apps/imgshrink/">이미지 용량 줄이기</a>, 개인정보를 가리려면 <a href="/apps/mosaic/">사진 모자이크</a>를 먼저 쓰세요.</p>';
  window._r='사진 '+pages.length+'장을 PDF 1개('+kb+'KB)로 합쳤어요';}).catch(function(){o.innerHTML='읽을 수 없는 사진이 있어요. 다른 사진으로 바꿔 주세요.';});};
show();""", note="사진은 이 기기 안에서만 PDF로 바뀌며 서버로 올라가지 않습니다. 아주 큰 사진은 긴 변 2,400픽셀로 줄여 담습니다. 아이폰 HEIC 사진은 브라우저에 따라 열리지 않을 수 있으니 JPG로 바꿔 쓰세요.")

APPS["interview"] = dict(title="인터뷰 질문지 만들기", desc="인터뷰할 사람의 유형(창업자·전문가·크리에이터·공직자 등)과 주제, 진행 시간, 매체(기사·영상·팟캐스트)를 고르면 여는 질문부터 핵심·후속·마무리 질문까지 시간 배분이 들어간 인터뷰 질문지와 사전 준비 체크리스트를 만들어 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="ty">인터뷰 대상</label><select id="ty"><option value="ceo">창업자·대표</option><option value="pro">전문가·연구자</option><option value="cr">크리에이터·작가</option><option value="pub">공직자·기관장</option><option value="emp">직원·실무자</option><option value="cit">시민·고객</option></select></div>
<div class="field"><label for="md">매체</label><select id="md"><option>기사</option><option>영상(유튜브)</option><option>팟캐스트</option></select></div></div>
<div class="row2"><div class="field"><label for="nm">대상 이름·소속(선택)</label><input id="nm" value="홍길동 대표"></div>
<div class="field"><label for="tm">진행 시간(분)</label><input id="tm" inputmode="numeric" value="30"></div></div>
<div class="field"><label for="tp">주제</label><input id="tp" value="AI로 작은 회사 업무 바꾸기"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var Q={ceo:['{t}에 처음 관심을 가진 계기는 무엇이었나요?','사업을 시작할 때 가장 크게 반대하거나 걱정한 사람은 누구였고, 어떻게 설득했나요?','{t}과 관련해 지금까지 가장 큰 실패는 무엇이었고, 그 뒤 무엇을 바꿨나요?','고객이 실제로 돈을 내기 시작한 순간은 언제였나요?','숫자로 말할 수 있는 가장 의미 있는 변화는 무엇인가요?','경쟁사와 다르게 하고 있는 한 가지를 꼽는다면요?','직원을 뽑을 때 꼭 보는 것은 무엇인가요?','같은 길을 가려는 사람에게 하지 말라고 하고 싶은 일은요?'],
pro:['{t}을(를) 처음 듣는 사람에게 한 문장으로 설명한다면요?','사람들이 {t}에 대해 가장 많이 오해하는 것은 무엇인가요?','최근 연구나 현장에서 본 가장 놀라운 변화는요?','그 근거가 되는 자료나 사례를 소개해 주실 수 있나요?','반대 의견을 가진 전문가들은 어떤 점을 지적하나요?','일반인이 당장 해 볼 수 있는 일은 무엇인가요?','앞으로 지켜봐야 할 신호는 무엇인가요?','이 분야를 공부하려는 사람에게 추천할 첫걸음은요?'],
cr:['{t}을(를) 콘텐츠로 만들기 시작한 계기는요?','처음 반응이 온 콘텐츠는 무엇이었고, 왜 통했다고 보나요?','한 편을 만드는 데 실제로 얼마나 걸리나요? 과정을 보여 주신다면요?','소재가 떨어질 때는 어떻게 찾나요?','악플이나 슬럼프는 어떻게 넘기셨나요?','수익은 어디에서 나오나요? 말할 수 있는 범위에서요.','지금 시작한다면 처음 석 달은 무엇을 하시겠어요?','다음에 꼭 해 보고 싶은 작업은요?'],
pub:['{t}을(를) 추진하게 된 배경과 목표는 무엇인가요?','이 정책·사업의 혜택을 가장 먼저 받는 사람은 누구인가요?','현장에서 나오는 가장 큰 불만이나 우려는 무엇이고, 어떻게 답하시겠어요?','예산과 성과는 어떤 기준으로 점검하나요?','비슷한 해외·다른 지역 사례와 다른 점은요?','시민이 직접 확인하거나 신청할 수 있는 곳은 어디인가요?','1년 뒤 무엇이 달라져 있으면 성공이라고 보시나요?','마지막으로 시민께 꼭 전하고 싶은 말씀은요?'],
emp:['지금 맡고 계신 일과 하루 일과를 간단히 소개해 주세요.','{t} 전에는 일이 어떻게 돌아갔나요?','바뀐 뒤 가장 편해진 점과 오히려 불편해진 점은요?','처음 적응할 때 가장 어려웠던 부분은요?','동료나 고객 반응은 어땠나요?','회사에 하나만 더 바꿔 달라고 한다면요?','같은 일을 시작하는 신입에게 줄 팁은요?','이 일을 하며 가장 보람 있었던 순간은요?'],
cit:['{t}을(를) 처음 접한 건 언제, 어떤 계기였나요?','실제로 써 보니(겪어 보니) 어땠나요?','가장 좋았던 점과 아쉬웠던 점을 하나씩 꼽는다면요?','주변 사람들은 어떻게 반응하나요?','이전과 비교해 생활에서 달라진 것이 있나요?','개선되면 좋겠다고 생각하는 점은요?','다른 사람에게 추천하시겠어요? 이유는요?','마지막으로 하고 싶은 말씀이 있나요?']};
var FU=['방금 말씀하신 부분을 예를 들어 설명해 주실 수 있나요?','그때 구체적으로 어떤 숫자(기간·금액·인원)였나요?','그 결정을 다시 한다면 무엇을 다르게 하시겠어요?'];
function run(){var t=$('tp').value.trim()||'이 주제',ty=$('ty').value,md=$('md').value,nm=$('nm').value.trim(),T=Math.max(5,Math.min(180,Math.round(BARO.num($('tm').value)||30))),o=$('out');
 var core=Math.max(3,Math.min(8,Math.round((T-6)/3.5))),open=T>=10?2:1,each=((T-open*2-4)/core).toFixed(1);
 var L=['인터뷰 질문지 — '+(nm||'대상자')+' / 주제: '+t+' / '+md+' / '+T+'분',''];
 L.push('[여는 질문 · 약 '+(open*2)+'분]');L.push('1. 오늘 '+(nm||'본인')+'을(를) 처음 만나는 '+(md==='기사'?'독자':'시청자')+'께 직접 소개해 주시겠어요?');if(open>1)L.push('2. 요즘 가장 많은 시간을 쓰는 일은 무엇인가요?');
 L.push('');L.push('[핵심 질문 '+core+'개 · 질문당 약 '+each+'분]');
 Q[ty].slice(0,core).forEach(function(q,i){L.push((open+i+1)+'. '+q.replace(/\{t\}/g,t));});
 L.push('');L.push('[꼬리 질문 — 답이 짧을 때]');FU.forEach(function(q){L.push('- '+q)});
 L.push('');L.push('[마무리 · 약 4분]');L.push('- 오늘 이야기 중 꼭 강조하고 싶은 한 가지는요?');L.push('- 제가 묻지 않았지만 하고 싶으셨던 말씀이 있나요?');
 L.push('');L.push('[사전 준비]');['대상자 최근 기사·발표·SNS 3개 이상 읽기','녹음·녹화 동의 받기(시작할 때 다시 확인)','이름·직함·숫자 표기 확인 방법 정하기','게재 전 사실 확인 범위(인용 확인 여부) 미리 합의',md==='기사'?'사진 촬영 여부·장소 확인':'마이크·조명·배경 소음 점검'].forEach(function(x){L.push('□ '+x)});
 var txt=L.join('\n');
 o.innerHTML='<div>'+T+'분 '+md+' 인터뷰</div><div class="big">질문 '+(open+core+2)+'개 + 꼬리 질문 3개</div><pre style="white-space:pre-wrap;font:inherit;margin:10px 0 0;background:#fff;padding:12px;border-radius:10px">'+BARO.esc(txt)+'</pre>'+
 '<p>녹음을 자막으로 만들 땐 <a href="/apps/srt/">자막 SRT 만들기</a>, 기사로 쓸 땐 <a href="/apps/headline/">보도자료 제목 점검기</a>를 함께 쓰세요.</p>';
 window._r=(nm||'인터뷰')+' 질문지 완성 — '+t+' ('+T+'분, 질문 '+(open+core+2)+'개)\n'+txt;}
['ty','md','nm','tm','tp'].forEach(function(i){$(i).addEventListener('input',run);$(i).addEventListener('change',run)});run();""", note="질문 틀을 만들어 주는 도구입니다. 대상자에 맞게 고치고, 녹음·녹화와 개인정보 게재는 반드시 상대방 동의를 받으세요.")

APPS["conti"] = dict(title="영상 촬영 콘티(장면 구성표) 만들기", desc="영상 주제와 총 길이(초), 화면 방향을 정하고 전하고 싶은 핵심 내용을 한 줄씩 적으면 훅-문제-본론-마무리 순서로 장면마다 시작·끝 시간, 화면(샷) 제안, 자막 자리가 들어간 촬영 콘티 표를 만들어 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="tt">영상 주제</label><input id="tt" value="1분 만에 끝내는 연말정산 준비"></div>
<div class="field"><label for="ln">총 길이(초)</label><input id="ln" inputmode="numeric" value="60"></div></div>
<div class="row2"><div class="field"><label for="dr">화면 방향</label><select id="dr"><option value="v">세로(쇼츠·릴스)</option><option value="h">가로(유튜브 롱폼)</option></select></div>
<div class="field"><label for="hk">첫 장면 한마디(훅)</label><input id="hk" value="이거 모르면 13월의 월급 놓칩니다"></div></div>
<div class="field"><label for="pt">핵심 내용(한 줄에 하나)</label><textarea id="pt" rows="4" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid #cfd6e4">간소화 자료 먼저 내려받기
빠지기 쉬운 공제 3가지 확인
회사 제출 기한 달력에 적기</textarea></div>
<div class="field"><label for="ct">마지막 행동 요청(CTA)</label><input id="ct" value="저장해 두고 1월에 다시 보세요"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function ts(s){return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2)}
function run(){var T=Math.max(10,Math.min(1800,Math.round(BARO.num($('ln').value)||60))),v=$('dr').value==='v',o=$('out');
 var pts=$('pt').value.split('\n').map(function(s){return s.trim()}).filter(Boolean);if(!pts.length)pts=['핵심 내용'];
 var h=Math.max(2,Math.round(T*0.1)),pr=Math.max(2,Math.round(T*0.1)),c=Math.max(2,Math.round(T*0.1)),body=T-h-pr-c;
 if(body<pts.length*2){pts=pts.slice(0,Math.max(1,Math.floor(body/2)));}
 var each=Math.floor(body/pts.length),S=[];
 S.push(['훅',h,v?'얼굴 클로즈업 + 큰 자막':'결과 화면 먼저 보여 주기',$('hk').value.trim()]);
 S.push(['문제 제기',pr,v?'상반신, 손짓으로 강조':'상황 재연 컷 또는 화면 녹화','왜 이게 중요한지 한 문장']);
 pts.forEach(function(p,i){var d=i===pts.length-1?body-each*(pts.length-1):each;S.push(['본론 '+(i+1),d,i%2?(v?'화면 녹화·자료 컷(세로 크롭)':'자료 화면 + 음성 설명'):(v?'정면 상반신':'인물 미디엄 샷'),p]);});
 S.push(['마무리·CTA',c,v?'얼굴 클로즈업 + 구독·저장 자막':'요약 화면 + 끝 화면(다음 영상)',$('ct').value.trim()]);
 var t0=0,rows='',txt='콘티 — '+$('tt').value.trim()+' ('+ts(T)+', '+(v?'세로 9:16':'가로 16:9')+')\n';
 S.forEach(function(s,i){var a=t0,b=t0+s[1];t0=b;rows+='<tr><td>'+(i+1)+'</td><td>'+ts(a)+'–'+ts(b)+'<br><small>'+s[1]+'초</small></td><td>'+BARO.esc(s[0])+'</td><td>'+BARO.esc(s[2])+'</td><td>'+BARO.esc(s[3])+'</td></tr>';txt+=(i+1)+'. '+ts(a)+'–'+ts(b)+' ['+s[0]+'] 화면: '+s[2]+' / 자막: '+s[3]+'\n';});
 o.innerHTML='<div>'+(v?'세로 9:16':'가로 16:9')+' · 총 '+ts(T)+'</div><div class="big">장면 '+S.length+'개 콘티</div><div style="overflow-x:auto"><table style="min-width:560px"><tr><th style="width:36px">#</th><th style="width:90px">시간</th><th style="width:90px">구간</th><th>화면(샷)</th><th>자막·대사</th></tr>'+rows+'</table></div>'+
 '<p>대본 길이가 맞는지는 <a href="/apps/script/">대본 읽는 시간 계산기</a>, 촬영할 때는 <a href="/apps/prompter/">프롬프터</a>, 올린 뒤 제목은 <a href="/apps/shorts/">쇼츠 제목 10개 만들기</a>로 이어 가세요.</p>';
 window._r=$('tt').value.trim()+' 콘티: '+S.length+'장면 / '+ts(T)+'\n'+txt;}
['tt','ln','dr','hk','pt','ct'].forEach(function(i){$(i).addEventListener('input',run);$(i).addEventListener('change',run)});run();""", note="장면 시간은 훅·문제·마무리를 각 10% 안팎, 나머지를 본론에 고르게 나눈 기본 배분입니다. 촬영 후 편집하면서 자유롭게 조정하세요.")

APPS["bizcard"] = dict(title="명함 만들기(PNG·인쇄용)", desc="이름·직함·회사·연락처를 넣고 디자인 3가지 중 하나를 고르면 표준 명함 크기(90×50mm, 300dpi)로 명함을 그려 PNG로 내려받거나 A4 한 장에 10장씩 인쇄할 수 있게 해 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="nm">이름</label><input id="nm" value="조바로"></div>
<div class="field"><label for="jb">직함</label><input id="jb" value="대표"></div></div>
<div class="row2"><div class="field"><label for="co">회사·가게 이름</label><input id="co" value="바로상사"></div>
<div class="field"><label for="tl">한 줄 소개(선택)</label><input id="tl" value="작은 회사의 업무 자동화 파트너"></div></div>
<div class="row2"><div class="field"><label for="ph">전화</label><input id="ph" value="010-0000-0000"></div>
<div class="field"><label for="em">이메일</label><input id="em" value="hello@example.com"></div></div>
<div class="row2"><div class="field"><label for="ad">주소</label><input id="ad" value="서울시 ○○구 ○○로 00"></div>
<div class="field"><label for="wb">웹사이트·SNS</label><input id="wb" value="example.com"></div></div>
<div class="chips" id="th"><button type="button" class="chip" data-t="0" aria-pressed="true">네이비 클래식</button><button type="button" class="chip" data-t="1" aria-pressed="false">화이트 미니멀</button><button type="button" class="chip" data-t="2" aria-pressed="false">컬러 띠</button></div>
<div class="field" style="margin-top:10px"><label for="cl">강조색</label><input id="cl" type="color" value="#E5B324" style="height:44px"></div>
<div class="result" id="out" aria-live="polite"><canvas id="cv" width="1063" height="591" style="width:100%;max-width:520px;height:auto;display:block;border-radius:8px;box-shadow:0 4px 18px rgba(0,0,0,.15)"></canvas><div id="msg" style="margin-top:12px"></div>
<div class="tools-row"><button type="button" class="btn navy" id="dl">PNG 내려받기</button><button type="button" class="btn ghost" id="pr">A4에 10장 인쇄</button></div></div>""", js=r"""
var TH=0;function v(i){return $(i).value.trim()}
function fit(g,t,max,size,wt){var s=size;g.font=wt+' '+s+'px sans-serif';while(g.measureText(t).width>max&&s>18){s-=2;g.font=wt+' '+s+'px sans-serif';}}
function draw(){var c=$('cv'),g=c.getContext('2d'),W=1063,H=591,ac=$('cl').value,dark=TH===0,bg=dark?'#0F2347':'#ffffff',fg=dark?'#ffffff':'#1b2333',sub=dark?'#c9d3e6':'#5b6475';
 g.fillStyle=bg;g.fillRect(0,0,W,H);g.textBaseline='alphabetic';
 if(TH===2){g.fillStyle=ac;g.fillRect(0,0,W,70);}
 if(TH===0){g.fillStyle=ac;g.fillRect(70,250,80,6);}
 if(TH===1){g.strokeStyle='#e3e7ef';g.lineWidth=2;g.strokeRect(1,1,W-2,H-2);g.fillStyle=ac;g.fillRect(70,250,6,120);}
 var x=TH===1?100:70;g.fillStyle=TH===2?'#ffffff':ac;fit(g,v('co'),W-140,34,'700');g.fillText(v('co'),70,TH===2?48:110);
 if(v('tl')){g.fillStyle=sub;fit(g,v('tl'),W-140,26,'400');g.fillText(v('tl'),70,TH===2?130:155);}
 g.fillStyle=fg;fit(g,v('nm'),560,76,'800');g.fillText(v('nm'),x,TH===0?240:330);var nw=g.measureText(v('nm')).width;
 g.fillStyle=sub;fit(g,v('jb'),300,32,'500');g.fillText(v('jb'),x+nw+24,TH===0?240:330);
 var L=[['T',v('ph')],['E',v('em')],['A',v('ad')],['W',v('wb')]].filter(function(r){return r[1]}),y=TH===0?340:400,lh=L.length>3?44:50;
 L.forEach(function(r){g.fillStyle=ac;g.font='700 24px sans-serif';g.fillText(r[0],x,y);g.fillStyle=fg;fit(g,r[1],W-x-120,26,'400');g.fillText(r[1],x+40,y);y+=lh;});
 $('msg').innerHTML='<b>'+BARO.esc(v('nm'))+' '+BARO.esc(v('jb'))+'</b> 명함 · 90×50mm · 1063×591px(300dpi)<br><small>인쇄소에 맡길 땐 PNG를 보내고 ‘재단 여백(도련)’이 필요한지 물어보세요. 연락처 파일은 <a href="/apps/vcard/">연락처 파일(vCard) 만들기</a>, 연락처 QR은 <a href="/apps/qr/">QR 코드 만들기</a>로 만들 수 있어요.</small>';
 window._r=v('co')+' '+v('nm')+' '+v('jb')+' 명함 완성 (90×50mm)';}
$('th').onclick=function(e){var x=e.target.closest('.chip');if(!x)return;TH=+x.dataset.t;[].forEach.call(this.children,function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});draw();};
$('dl').onclick=function(){var a=document.createElement('a');a.href=$('cv').toDataURL('image/png');a.download='명함_'+(v('nm')||'card')+'.png';a.click();};
$('pr').onclick=function(){var u=$('cv').toDataURL('image/png'),w=window.open('','_blank');if(!w){BARO.toast&&BARO.toast('팝업을 허용해 주세요');return;}var im='';for(var i=0;i<10;i++)im+='<img src="'+u+'">';w.document.write('<!DOCTYPE html><meta charset="utf-8"><title>명함 인쇄</title><style>@page{size:A4;margin:10mm 15mm}body{margin:0}div{display:grid;grid-template-columns:90mm 90mm;gap:0}img{width:90mm;height:50mm;outline:0.2mm dashed #bbb}</style><div>'+im+'</div>');w.document.close();w.focus();setTimeout(function(){w.print()},300);};
['nm','jb','co','tl','ph','em','ad','wb','cl'].forEach(function(i){$(i).addEventListener('input',draw)});draw();""", note="명함 이미지는 이 기기 안에서만 만들어집니다. 집 프린터로 뽑을 땐 두꺼운 종이(200g 이상)를 쓰고 인쇄 설정을 ‘실제 크기(100%)’로 맞추세요.")

APPS["stampcard"] = dict(title="도장 쿠폰(스탬프 카드) 만들기", desc="가게 이름과 혜택(예: 10개 모으면 아메리카노 1잔), 칸 수를 정하면 명함 크기 도장 쿠폰을 그려 PNG로 내려받거나 A4 한 장에 10장씩 인쇄할 수 있게 해 줍니다. 단골 손님을 만드는 가장 싼 방법이에요.", body=r"""
<div class="row2"><div class="field"><label for="nm">가게 이름</label><input id="nm" value="바로 커피"></div>
<div class="field"><label for="bn">혜택 문구</label><input id="bn" value="10개 모으면 아메리카노 1잔 무료"></div></div>
<div class="row2"><div class="field"><label for="n">도장 칸 수</label><select id="n"><option>6</option><option>8</option><option selected>10</option><option>12</option></select></div>
<div class="field"><label for="ex">유효기간·조건(선택)</label><input id="ex" value="발급일로부터 6개월 · 1일 1회 적립"></div></div>
<div class="row2"><div class="field"><label for="ph">전화·주소(선택)</label><input id="ph" value="02-000-0000 · ○○동 ○○길 00"></div>
<div class="field"><label for="cl">대표 색</label><input id="cl" type="color" value="#0F766E" style="height:44px"></div></div>
<div class="result" id="out" aria-live="polite"><canvas id="cv" width="1063" height="591" style="width:100%;max-width:520px;height:auto;display:block;border-radius:8px;box-shadow:0 4px 18px rgba(0,0,0,.15)"></canvas><div id="msg" style="margin-top:12px"></div>
<div class="tools-row"><button type="button" class="btn navy" id="dl">PNG 내려받기</button><button type="button" class="btn ghost" id="pr">A4에 10장 인쇄</button></div></div>""", js=r"""
function v(i){return $(i).value.trim()}
function fit(g,t,max,size,wt){var s=size;g.font=wt+' '+s+'px sans-serif';while(g.measureText(t).width>max&&s>16){s-=2;g.font=wt+' '+s+'px sans-serif';}}
function draw(){var c=$('cv'),g=c.getContext('2d'),W=1063,H=591,ac=$('cl').value,n=+$('n').value,cols=n/2,rows=2;
 g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle=ac;g.fillRect(0,0,W,120);
 g.fillStyle='#fff';fit(g,v('nm'),W-120,48,'800');g.textAlign='center';g.fillText(v('nm'),W/2,78);
 g.fillStyle='#1b2333';fit(g,v('bn'),W-100,32,'700');g.fillText(v('bn'),W/2,180);
 var gw=W-120,cell=gw/cols,r=Math.min(cell*0.38,58),top=225;
 for(var i=0;i<n;i++){var cx=60+cell*(i%cols)+cell/2,cy=top+(Math.floor(i/cols))*(r*2+26)+r;g.beginPath();g.arc(cx,cy,r,0,Math.PI*2);g.lineWidth=4;g.strokeStyle=ac;g.setLineDash(i===n-1?[]:[10,8]);g.stroke();g.setLineDash([]);
  if(i===n-1){g.fillStyle=ac;g.font='800 '+Math.round(r*0.55)+'px sans-serif';g.fillText('FREE',cx,cy+r*0.2);}else{g.fillStyle='#b8c0cf';g.font='600 '+Math.round(r*0.6)+'px sans-serif';g.fillText(String(i+1),cx,cy+r*0.22);}}
 g.fillStyle='#5b6475';var ft=[v('ex'),v('ph')].filter(Boolean).join('  |  ');fit(g,ft,W-80,24,'400');g.fillText(ft,W/2,H-30);g.textAlign='left';
 $('msg').innerHTML='<b>'+BARO.esc(v('nm'))+'</b> 도장 쿠폰 · '+n+'칸 · 90×50mm(300dpi)<br><small>마지막 칸은 ‘FREE’로 표시돼요. 무료로 줄 메뉴 원가가 걱정되면 <a href="/apps/menucost/">메뉴 원가율 계산기</a>로, 할인 행사 손익은 <a href="/apps/promo/">할인 행사 손익 계산기</a>로 먼저 확인하세요. 영업시간 안내는 <a href="/apps/shopnotice/">휴무·영업시간 공지 만들기</a>.</small>';
 window._r=v('nm')+' 도장 쿠폰: '+v('bn')+' ('+n+'칸)';}
$('dl').onclick=function(){var a=document.createElement('a');a.href=$('cv').toDataURL('image/png');a.download='도장쿠폰_'+(v('nm')||'card')+'.png';a.click();};
$('pr').onclick=function(){var u=$('cv').toDataURL('image/png'),w=window.open('','_blank');if(!w){BARO.toast&&BARO.toast('팝업을 허용해 주세요');return;}var im='';for(var i=0;i<10;i++)im+='<img src="'+u+'">';w.document.write('<!DOCTYPE html><meta charset="utf-8"><title>도장 쿠폰 인쇄</title><style>@page{size:A4;margin:10mm 15mm}body{margin:0}div{display:grid;grid-template-columns:90mm 90mm}img{width:90mm;height:50mm;outline:0.2mm dashed #bbb}</style><div>'+im+'</div>');w.document.close();w.focus();setTimeout(function(){w.print()},300);};
['nm','bn','n','ex','ph','cl'].forEach(function(i){$(i).addEventListener('input',draw);$(i).addEventListener('change',draw)});draw();""", note="쿠폰 이미지는 이 기기 안에서만 만들어집니다. 무료 제공 조건·유효기간은 손님이 잘 보이게 적고, 정한 조건은 끝까지 지켜 주세요.")

APPS["gongmun"] = dict(title="공문(협조 요청 공문) 만들기", desc="보내는 기관·회사, 받는 곳, 제목, 요청 내용과 붙임 파일을 넣으면 1. 가. 순서 항목 번호와 ‘끝.’ 표시, 발신 명의·시행 번호·담당자 칸까지 갖춘 공문 초안을 만들어 복사하거나 인쇄·PDF로 저장할 수 있게 해 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="or">보내는 기관·회사</label><input id="or" value="주식회사 바로상사"></div>
<div class="field"><label for="to">수신(받는 곳)</label><input id="to" value="○○구청장(일자리경제과장)"></div></div>
<div class="row2"><div class="field"><label for="ref">참조(선택)</label><input id="ref" value=""></div>
<div class="field"><label for="no">시행 번호</label><input id="no" value="바로상사-2026-015"></div></div>
<div class="field"><label for="ti">제목</label><input id="ti" value="지역 청년 채용 박람회 참가 협조 요청"></div>
<div class="field"><label for="bg">관련 근거(선택, 한 줄에 하나)</label><textarea id="bg" rows="2" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid #cfd6e4">○○구 공고 제2026-000호(2026. 11. 2.)</textarea></div>
<div class="field"><label for="bd">요청 내용(한 줄에 하나, ‘- ’로 시작하면 세부 항목)</label><textarea id="bd" rows="6" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid #cfd6e4">귀 기관의 무궁한 발전을 기원합니다.
당사는 지역 청년 채용 확대를 위해 아래와 같이 채용 박람회 참가를 희망하오니 협조하여 주시기 바랍니다.
- 일시: 2027. 1. 20.(수) 14:00~17:00
- 장소: ○○구청 대강당
- 요청 사항: 부스 1개 배정 및 홍보물 게시
참가 관련 문의는 아래 담당자에게 연락하여 주시기 바랍니다.</textarea></div>
<div class="row2"><div class="field"><label for="at">붙임(한 줄에 하나, 선택)</label><textarea id="at" rows="2" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid #cfd6e4">참가 신청서 1부
회사 소개서 1부</textarea></div>
<div class="field"><label for="sg">발신 명의</label><input id="sg" value="주식회사 바로상사 대표이사"></div></div>
<div class="row2"><div class="field"><label for="dt">시행일</label><input id="dt" type="date"></div>
<div class="field"><label for="pc">담당자·연락처</label><input id="pc" value="총무팀 김담당 / 02-000-0000 / hello@example.com"></div></div>
<div class="result" id="out" aria-live="polite"></div>
<div class="tools-row"><button type="button" class="btn ghost" id="prt">인쇄·PDF 저장</button></div>""", js=r"""
var TX='',K='가나다라마바사아자차카타파하';
function lines(i){return $(i).value.split('\n').map(function(s){return s.trim()}).filter(Boolean)}
function run(){var d=$('dt').value,o=$('out'),L=[],n=0,sub=0,bgs=lines('bg'),bd=lines('bd'),at=lines('at');
 L.push($('or').value.trim());L.push('');L.push('수신  '+$('to').value.trim());if($('ref').value.trim())L.push('참조  '+$('ref').value.trim());L.push('제목  '+$('ti').value.trim());L.push('');
 if(bgs.length){n++;L.push(n+'. 관련: '+(bgs.length===1?bgs[0]:''));if(bgs.length>1)bgs.forEach(function(b,i){L.push('  '+K[i]+'. '+b)});}
 bd.forEach(function(b){if(/^[-·•]\s*/.test(b)){L.push('  '+K[sub%14]+'. '+b.replace(/^[-·•]\s*/,''));sub++;}else{n++;sub=0;L.push(n+'. '+b);}});
 if(at.length){L.push('');if(at.length===1)L.push('붙임  '+at[0]+'.  끝.');else at.forEach(function(a,i){L.push((i?'      ':'붙임  ')+(i+1)+'. '+a+(i===at.length-1?'.  끝.':''));});}
 else if(L.length){L[L.length-1]+='.  끝.';L[L.length-1]=L[L.length-1].replace(/\.\.  끝\.$/,'.  끝.');}
 L.push('');L.push('');L.push($('sg').value.trim());L.push('');L.push('시행  '+$('no').value.trim()+' ('+(d?d.replace(/-/g,'. ').replace(/^(\d+)\. 0?(\d+)\. 0?(\d+)$/,'$1. $2. $3.'):'')+')');L.push('담당  '+$('pc').value.trim());
 TX=L.join('\n');
 o.innerHTML='<div>공문 초안 · 항목 '+n+'개'+(at.length?' · 붙임 '+at.length+'건':'')+'</div><div class="big" style="font-size:22px">'+BARO.esc($('ti').value.trim()||'제목을 넣어 주세요')+'</div><pre style="white-space:pre-wrap;font:inherit;margin:10px 0 0;background:#fff;padding:14px;border-radius:10px;line-height:1.8">'+BARO.esc(TX)+'</pre>'+
 '<p>회사 안에서 결재받을 문서는 <a href="/apps/pumui/">품의서·기안서 만들기</a>, 보도용 글은 <a href="/apps/pressrelease/">보도자료 초안 만들기</a>를 쓰세요.</p>';
 window._r=$('or').value.trim()+' → '+$('to').value.trim()+' 공문: '+$('ti').value.trim()+'\n'+TX;}
$('prt').onclick=function(){if(!TX)return;var w=window.open('','_blank');if(!w){BARO.toast&&BARO.toast('팝업을 허용해 주세요');return;}w.document.write('<!DOCTYPE html><meta charset="utf-8"><title>공문</title><body style="font-family:serif;max-width:660px;margin:50px auto;font-size:16px;line-height:1.9;white-space:pre-wrap">'+BARO.esc(TX).replace(/^(.*)/,'<h1 style="text-align:center;font-size:24px;margin:0 0 10px">$1</h1>')+'</body>');w.document.close();w.focus();w.print();};
(function(){var t=new Date();$('dt').value=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);})();
['or','to','ref','no','ti','bg','bd','at','sg','dt','pc'].forEach(function(i){$(i).addEventListener('input',run);$(i).addEventListener('change',run)});run();""", note="일반적인 공문서 작성 형식을 참고한 초안입니다. 받는 기관이 정한 서식이나 제출 방법이 있으면 그것을 따르고, 직인·전자 서명은 회사 규정대로 처리하세요.")

APPS["ipo"] = dict(title="공모주 청약 계산기(증거금·예상 배정)", desc="공모가와 청약 주수, 증거금률을 넣으면 넣어야 할 증거금을 계산하고, 균등 배정 물량·청약 건수와 비례 경쟁률로 받을 수 있는 예상 주식 수와 상장일 가격 가정에 따른 손익을 보여 줍니다.", body=r"""
<div class="row2"><div class="field"><label for="pp">확정 공모가(원)</label><input id="pp" inputmode="numeric" value="20,000"></div>
<div class="field"><label for="q">청약 주수(주)</label><input id="q" inputmode="numeric" value="20"><small>균등 배정은 보통 최소 청약 주수(예: 10주)만 넣어도 받을 수 있어요.</small></div></div>
<div class="row2"><div class="field"><label for="mr">증거금률(%)</label><input id="mr" inputmode="decimal" value="50"></div>
<div class="field"><label for="fee">청약 수수료(원, 배정 시)</label><input id="fee" inputmode="numeric" value="2,000"></div></div>
<div class="row2"><div class="field"><label for="eq">이 증권사 균등 배정 물량(주)</label><input id="eq" inputmode="numeric" value="500,000"></div>
<div class="field"><label for="cnt">예상 청약 건수(건)</label><input id="cnt" inputmode="numeric" value="1,000,000"></div></div>
<div class="row2"><div class="field"><label for="cr">비례 경쟁률(: 1)</label><input id="cr" inputmode="decimal" value="1,000"></div>
<div class="field"><label for="lp">상장일 가격 가정(원)</label><input id="lp" inputmode="numeric" value="30,000"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var P=BARO.num($('pp').value),Q=BARO.num($('q').value),M=BARO.num($('mr').value)/100,F=BARO.num($('fee').value),E=BARO.num($('eq').value),C=BARO.num($('cnt').value),R=BARO.num($('cr').value),L=BARO.num($('lp').value),o=$('out');
if(P<=0||Q<=0){o.innerHTML='공모가와 청약 주수를 넣어 주세요.';window._r='';return;}
var dep=P*Q*M,eqx=C>0?E/C:0,prx=R>0?Q/R:0,tot=eqx+prx,base=Math.floor(tot),pr=Math.round((tot-base)*100),pl=(L-P),sh=Math.max(1,Math.round(tot));
var got=base>=1?('약 '+base+'주'+(pr?' + '+pr+'% 확률로 1주 더':'')):(pr+'% 확률로 1주');
o.innerHTML='<div>넣어야 할 청약 증거금</div><div class="big">'+BARO.won(dep)+'</div>'+
'<div>예상 배정: <b>'+got+'</b> (균등 '+eqx.toFixed(2)+'주 + 비례 '+prx.toFixed(2)+'주)</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>청약 금액(공모가×주수)</td><td>'+BARO.won(P*Q)+'</td></tr><tr><td>1주 받으면 손익(가정)</td><td>'+(pl>=0?'+':'')+BARO.won(pl-F)+' (수수료 '+BARO.won(F)+' 포함)</td></tr>'+(sh>1?'<tr><td>'+sh+'주 받으면 손익(가정)</td><td>'+(pl*sh-F>=0?'+':'')+BARO.won(pl*sh-F)+'</td></tr>':'')+'<tr><td>환불 예상액(배정 '+sh+'주 기준)</td><td>'+BARO.won(Math.max(0,dep-P*sh-F))+'</td></tr></table>'+
'<p style="margin:10px 0 0;font-size:14px;line-height:1.7"><b>다음 단계</b> · 받은 주식을 언제 팔지 미리 정하려면 <a href="/apps/stoploss/">손절·익절가 계산기</a>, 매매 뒤 손익은 <a href="/apps/stockpl/">주식 매매 손익 계산기</a>로 확인하세요.</p>';
window._r='공모주 청약 증거금 '+BARO.won(dep)+', 예상 배정 '+got;}
['pp','q','mr','fee','eq','cnt','cr','lp'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육·정보 제공용 계산기이며 투자 권유가 아닙니다. 균등·비례 배정 방식, 최소 청약 주수, 증거금률, 수수료는 증권사·종목마다 다르니 투자설명서와 증권사 공지를 꼭 확인하세요. 상장일 가격은 사용자가 넣은 가정일 뿐 예측이 아닙니다.")

APPS["parking"] = dict(title="파킹통장 이자 계산기(하루 이자·한도 초과분)", desc="넣어 둔 돈과 연 금리, 기간(일)을 넣으면 하루 이자와 기간 이자를 세전·세후로 계산합니다. 우대 금리 한도가 있는 통장이면 한도까지와 초과분 금리를 나눠 계산해 줘요.", body=r"""
<div class="row2"><div class="field"><label for="b">넣어 둔 돈(원)</label><input id="b" inputmode="numeric" value="10,000,000"></div>
<div class="field"><label for="d">기간(일)</label><input id="d" inputmode="numeric" value="30"></div></div>
<div class="row2"><div class="field"><label for="r1">연 금리(%) — 한도까지</label><input id="r1" inputmode="decimal" value="3.0"></div>
<div class="field"><label for="lim">우대 금리 한도(원, 없으면 0)</label><input id="lim" inputmode="numeric" value="5,000,000"></div></div>
<div class="row2"><div class="field"><label for="r2">한도 초과분 연 금리(%)</label><input id="r2" inputmode="decimal" value="1.0"></div>
<div class="field"><label for="tx">이자소득세</label><select id="tx"><option value="15.4" selected>일반 15.4%</option><option value="0">비과세 0%</option><option value="9.5">세금우대 9.5%</option></select></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function calc(){var B=BARO.num($('b').value),D=Math.max(0,Math.round(BARO.num($('d').value))),r1=BARO.num($('r1').value)/100,r2=BARO.num($('r2').value)/100,L=BARO.num($('lim').value),T=BARO.num($('tx').value)/100,o=$('out');
if(B<=0){o.innerHTML='넣어 둔 돈을 입력해 주세요.';window._r='';return;}
var a=L>0?Math.min(B,L):B,c=L>0?Math.max(0,B-L):0,day=(a*r1+c*r2)/365,gross=day*D,tax=gross*T,net=gross-tax,eff=B?(a*r1+c*r2)/B*100:0;
o.innerHTML='<div>'+D+'일 동안 받는 이자(세후)</div><div class="big">'+BARO.won(net)+'</div>'+
'<div>하루 이자 '+BARO.won(day)+' (세전) · 세전 '+BARO.won(gross)+' − 세금 '+BARO.won(tax)+'</div>'+
'<table><tr><th>구간</th><th>금액</th><th>연 금리</th></tr><tr><td>한도까지</td><td>'+BARO.won(a)+'</td><td>'+(r1*100).toFixed(2)+'%</td></tr>'+(L>0?'<tr><td>한도 초과분</td><td>'+BARO.won(c)+'</td><td>'+(r2*100).toFixed(2)+'%</td></tr>':'')+'<tr><td>전체 평균</td><td>'+BARO.won(B)+'</td><td>'+eff.toFixed(2)+'%</td></tr></table>'+
'<p style="margin:10px 0 0;font-size:14px;line-height:1.7"><b>다음 단계</b> · 묶어 둘 돈이면 <a href="/apps/savings/">적금 vs 예금 비교</a>, 비상금 크기는 <a href="/apps/emergency/">비상금 목표 계산기</a>로 정해 보세요.</p>';
window._r='파킹통장 '+BARO.won(B)+' '+D+'일 이자: 세후 '+BARO.won(net)+' (하루 '+BARO.won(day)+')';}
['b','d','r1','lim','r2','tx'].forEach(function(i){$(i).addEventListener('input',calc);$(i).addEventListener('change',calc)});calc();""", note="교육·정보 제공용 계산기이며 특정 상품 가입 권유가 아닙니다. 매일 잔액에 연 금리÷365를 곱하는 단리 방식 예시이며, 실제 이자 지급 주기(매일·매월), 원 단위 절사, 세금 계산 방식은 은행마다 다릅니다. 비과세·세금우대는 가입 자격이 있을 때만 적용되니 은행에서 확인하세요.")

APPS["fairprice"] = dict(title="적정주가 계산기(PER·PBR)", desc="주당순이익(EPS)과 주당순자산(BPS), 비교할 PER·PBR 배수와 지금 주가를 넣으면 두 방식으로 구한 적정주가와 지금 주가와의 차이, ROE를 한 번에 보여 줍니다. 숫자로 주식 읽는 법을 연습하는 교육용 도구예요.", body=r"""
<div class="row2"><div class="field"><label for="eps">주당순이익 EPS(원)</label><input id="eps" inputmode="numeric" value="5,000"></div>
<div class="field"><label for="per">비교 PER(배)</label><input id="per" inputmode="decimal" value="10"><small>같은 업종 평균이나 과거 평균을 직접 찾아 넣으세요.</small></div></div>
<div class="row2"><div class="field"><label for="bps">주당순자산 BPS(원)</label><input id="bps" inputmode="numeric" value="40,000"></div>
<div class="field"><label for="pbr">비교 PBR(배)</label><input id="pbr" inputmode="decimal" value="1.2"></div></div>
<div class="field"><label for="cur">지금 주가(원)</label><input id="cur" inputmode="numeric" value="45,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function pct(a,b){return b?((a/b-1)*100):0}
function calc(){var E=BARO.num($('eps').value),Pe=BARO.num($('per').value),B=BARO.num($('bps').value),Pb=BARO.num($('pbr').value),C=BARO.num($('cur').value),o=$('out');
var v1=E*Pe,v2=B*Pb,n=(v1>0?1:0)+(v2>0?1:0);if(!n||C<=0){o.innerHTML='EPS 또는 BPS와 지금 주가를 넣어 주세요.';window._r='';return;}
var avg=((v1>0?v1:0)+(v2>0?v2:0))/n,gap=pct(avg,C),cper=E>0?C/E:0,cpbr=B>0?C/B:0,roe=B>0?E/B*100:0;
o.innerHTML='<div>두 방식 평균 적정주가(계산값)</div><div class="big">'+BARO.won(avg)+'</div><div>지금 주가 '+BARO.won(C)+' 대비 '+(gap>=0?'+':'')+gap.toFixed(1)+'%</div>'+
'<table><tr><th>방식</th><th>계산</th><th>적정주가</th></tr><tr><td>PER</td><td>EPS × '+Pe+'배</td><td>'+(v1>0?BARO.won(v1):'-')+'</td></tr><tr><td>PBR</td><td>BPS × '+Pb+'배</td><td>'+(v2>0?BARO.won(v2):'-')+'</td></tr></table>'+
'<div style="margin-top:8px">지금 주가 기준 PER '+(cper?cper.toFixed(1)+'배':'-')+' · PBR '+(cpbr?cpbr.toFixed(2)+'배':'-')+' · ROE '+roe.toFixed(1)+'%</div>'+
'<p style="margin:10px 0 0;font-size:14px;line-height:1.7"><b>다음 단계</b> · 한 종목에 얼마를 넣을지는 <a href="/apps/possize/">투자 비중 계산기</a>, 배당까지 보려면 <a href="/apps/dividend/">배당 수익 계산기</a>로 이어 보세요.</p>';
window._r='PER·PBR로 계산한 적정주가 '+BARO.won(avg)+' (지금 주가 대비 '+(gap>=0?'+':'')+gap.toFixed(1)+'%)';}
['eps','per','bps','pbr','cur'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육·정보 제공용 계산기이며 매수·매도 권유가 아닙니다. 적정주가는 넣은 EPS·BPS와 비교 배수에 따라 크게 달라지는 단순 계산값일 뿐, 실제 주가나 기업 가치를 예측하지 않습니다. 재무 숫자는 사업보고서 등 공식 공시에서 직접 확인하세요.")

APPS["kanban"] = dict(title="칸반 보드(할 일 보드)", desc="할 일을 카드로 적어 ‘할 일 → 하는 중 → 끝’ 세 칸으로 옮기며 진행 상황을 한눈에 보는 칸반 보드입니다. 가입 없이 이 기기에 저장되고, 진행률과 목록을 글로 복사할 수 있어요.", body=r"""
<div class="row2"><div class="field"><label for="nt">새 카드</label><input id="nt" placeholder="예: 견적서 보내기" maxlength="80"></div>
<div class="field"><label for="nc">넣을 칸</label><select id="nc"><option value="0">할 일</option><option value="1">하는 중</option><option value="2">끝</option></select></div></div>
<div class="tools-row"><button type="button" class="btn navy" id="add">카드 추가</button><button type="button" class="btn ghost" id="clr">끝난 카드 비우기</button></div>
<div id="board" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:12px"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var K='baro_kanban_v1',N=['할 일','하는 중','끝'],S=null;
try{S=JSON.parse(localStorage.getItem(K)||'null');}catch(e){}
if(!S||!S.c)S={c:[[{t:'이번 주 할 일 적기'},{t:'견적서 보내기'}],[{t:'보도자료 초안 쓰기'}],[{t:'회의 안건 정리'}]]};
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function render(){var h='';S.c.forEach(function(col,ci){h+='<div style="background:#f3f5f9;border-radius:12px;padding:10px;min-width:0"><b>'+N[ci]+' ('+col.length+')</b>';
 col.forEach(function(it,ii){h+='<div style="background:#fff;border-radius:10px;padding:8px 10px;margin-top:8px;box-shadow:0 1px 3px rgba(0,0,0,.08);word-break:break-all">'+BARO.esc(it.t)+'<div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">'+
 (ci>0?'<button type="button" class="chip" data-a="l" data-c="'+ci+'" data-i="'+ii+'" aria-label="왼쪽 칸으로">←</button>':'')+(ci<2?'<button type="button" class="chip" data-a="r" data-c="'+ci+'" data-i="'+ii+'" aria-label="오른쪽 칸으로">→</button>':'')+
 '<button type="button" class="chip" data-a="x" data-c="'+ci+'" data-i="'+ii+'" aria-label="삭제">삭제</button></div></div>';});h+='</div>';});
 $('board').innerHTML=h;var a=S.c[0].length,b=S.c[1].length,d=S.c[2].length,t=a+b+d,p=t?Math.round(d/t*100):0;
 $('out').innerHTML='<div>진행률</div><div class="big">'+p+'% 완료</div><div>할 일 '+a+' · 하는 중 '+b+' · 끝 '+d+' (전체 '+t+'개)</div><div style="background:#fff;border-radius:999px;height:12px;margin:10px 0;overflow:hidden"><div style="height:100%;width:'+p+'%;background:#0F766E"></div></div>'+
 '<p style="margin:6px 0 0;font-size:14px;line-height:1.7"><b>다음 단계</b> · 급한 일부터 고르려면 <a href="/apps/priority/">할 일 우선순위 정리</a>, 한 주를 정리하려면 <a href="/apps/weekly/">주간 업무 보고 만들기</a>를 쓰세요.</p>';
 window._r='칸반 진행률 '+p+'% (할 일 '+a+' · 하는 중 '+b+' · 끝 '+d+')\n'+S.c.map(function(col,ci){return '['+N[ci]+'] '+col.map(function(x){return x.t}).join(', ')}).join('\n');}
$('board').onclick=function(e){var b=e.target.closest('button');if(!b)return;var c=+b.dataset.c,i=+b.dataset.i,it=S.c[c].splice(i,1)[0];if(b.dataset.a==='l')S.c[c-1].push(it);else if(b.dataset.a==='r')S.c[c+1].push(it);save();render();};
$('add').onclick=function(){var t=$('nt').value.trim();if(!t){$('nt').focus();return;}S.c[+$('nc').value].push({t:t.slice(0,80)});$('nt').value='';save();render();};
$('nt').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();$('add').click();}});
$('clr').onclick=function(){S.c[2]=[];save();render();};render();""", note="카드는 이 기기 브라우저에만 저장되며 다른 기기와 동기화되지 않습니다. 브라우저 기록을 지우면 함께 지워질 수 있으니 중요한 목록은 ‘결과 복사’로 따로 보관하세요.")

APPS["habit"] = dict(title="습관 체크 달력(습관 트래커)", desc="만들고 싶은 습관을 최대 5개 적고, 이번 달 달력에서 한 날을 눌러 체크하면 습관별 달성률과 지금 이어지는 연속 일수를 보여 줍니다. 가입 없이 이 기기에 저장돼요.", body=r"""
<div class="field"><label for="hs">습관(한 줄에 하나, 최대 5개)</label><textarea id="hs" rows="3" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid #cfd6e4">물 8잔 마시기
30분 걷기
책 10쪽 읽기</textarea></div>
<div id="grid" style="overflow-x:auto;max-width:100%"></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var K='baro_habit_v1',S={};try{S=JSON.parse(localStorage.getItem(K)||'{}')||{};}catch(e){S={};}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
var now=new Date(),Y=now.getFullYear(),Mo=now.getMonth(),T=now.getDate(),DN=new Date(Y,Mo+1,0).getDate(),PFX=Y+'-'+(Mo+1)+'-';
if(S._h)$('hs').value=S._h;
function hab(){return $('hs').value.split('\n').map(function(s){return s.trim()}).filter(Boolean).slice(0,5)}
function on(h,d){return !!(S[h]&&S[h][PFX+d])}
function render(){var H=hab(),g='<table style="border-collapse:collapse;font-size:13px"><tr><th style="text-align:left;padding:4px">습관</th>';
 for(var d=1;d<=DN;d++)g+='<th style="padding:2px;min-width:26px;'+(d===T?'color:#B91C1C':'')+'">'+d+'</th>';g+='</tr>';
 H.forEach(function(h,hi){g+='<tr><td style="padding:4px;white-space:nowrap;max-width:130px;overflow:hidden;text-overflow:ellipsis">'+BARO.esc(h)+'</td>';for(var d=1;d<=DN;d++){var c=on(h,d);g+='<td style="padding:2px"><button type="button" data-h="'+hi+'" data-d="'+d+'" aria-label="'+BARO.esc(h)+' '+d+'일" '+(d>T?'disabled ':'')+'style="width:24px;height:24px;border-radius:6px;border:1.5px solid #cfd6e4;cursor:pointer;background:'+(c?'#0F766E':'#fff')+';color:#fff;padding:0">'+(c?'✓':'')+'</button></td>';}g+='</tr>';});
 $('grid').innerHTML=g+'</table>';
 var rows='',sum=0,best=null;H.forEach(function(h){var n=0;for(var d=1;d<=T;d++)if(on(h,d))n++;var st=0;for(var d2=T;d2>=1;d2--){if(on(h,d2))st++;else if(d2===T)continue;else break;}var p=Math.round(n/T*100);sum+=p;if(!best||st>best[1])best=[h,st];rows+='<tr><td>'+BARO.esc(h)+'</td><td>'+n+'/'+T+'일 ('+p+'%)</td><td>'+st+'일</td></tr>';});
 var avg=H.length?Math.round(sum/H.length):0;
 $('out').innerHTML='<div>'+(Mo+1)+'월 '+T+'일까지 평균 달성률</div><div class="big">'+avg+'%</div>'+(best&&best[1]?'<div>가장 길게 잇는 습관: '+BARO.esc(best[0])+' '+best[1]+'일 연속</div>':'<div>오늘 한 습관을 눌러 첫 체크를 해 보세요.</div>')+
 '<table><tr><th>습관</th><th>이번 달</th><th>연속</th></tr>'+rows+'</table><p style="margin:10px 0 0;font-size:14px;line-height:1.7"><b>다음 단계</b> · 집중 시간을 늘리려면 <a href="/apps/pomodoro/">뽀모도로 집중 타이머</a>, 하루 할 일은 <a href="/apps/kanban/">칸반 보드</a>에 정리하세요.</p>';
 window._r=(Mo+1)+'월 습관 달성률 '+avg+'%'+(best&&best[1]?' · '+best[0]+' '+best[1]+'일 연속':'');}
$('grid').onclick=function(e){var b=e.target.closest('button');if(!b||b.disabled)return;var h=hab()[+b.dataset.h],k=PFX+b.dataset.d;S[h]=S[h]||{};if(S[h][k])delete S[h][k];else S[h][k]=1;save();render();};
$('hs').addEventListener('input',function(){S._h=$('hs').value;save();render();});render();""", note="체크 기록은 이 기기 브라우저에만 저장되며 다른 기기와 동기화되지 않습니다. 연속 일수는 오늘을 아직 체크하지 않았다면 어제까지로 셉니다.")

APPS["nocrop"] = dict(title="사진 안 자르고 정사각형 만들기(여백 넣기)", desc="사진을 고르고 1:1·4:5·9:16 중 비율을 정하면 사진을 자르지 않고 흰색·검정·흐린 배경 여백을 넣어 인스타그램·스토리에 꼭 맞는 이미지로 만들어 PNG·JPG로 내려받게 해 줍니다.", body=r"""
<div class="field"><label for="f">사진 고르기</label><input id="f" type="file" accept="image/*"><small>고르기 전에는 예시 그림으로 미리 보여 줘요.</small></div>
<div class="row2"><div class="field"><label for="ar">비율</label><select id="ar"><option value="1:1" selected>1:1 정사각형(피드)</option><option value="4:5">4:5 세로(피드)</option><option value="9:16">9:16 스토리·릴스</option><option value="16:9">16:9 가로(유튜브)</option></select></div>
<div class="field"><label for="bg">여백 배경</label><select id="bg"><option value="#ffffff" selected>흰색</option><option value="#000000">검정</option><option value="blur">사진 흐리게</option><option value="custom">색 직접 고르기</option></select></div></div>
<div class="row2"><div class="field"><label for="cc">직접 고를 색</label><input id="cc" type="color" value="#f3e9dc" style="height:44px"></div>
<div class="field"><label for="pd">사진 둘레 여백(%)</label><input id="pd" type="range" min="0" max="20" value="4"></div></div>
<div class="result" id="out" aria-live="polite"><canvas id="cv" style="width:100%;max-width:420px;height:auto;display:block;margin:0 auto;border-radius:8px;box-shadow:0 4px 18px rgba(0,0,0,.15)"></canvas><div id="msg" style="margin-top:10px"></div>
<div class="tools-row"><button type="button" class="btn navy" id="png">PNG 내려받기</button><button type="button" class="btn ghost" id="jpg">JPG 내려받기</button></div></div>""", js=r"""
var IMG=null,NAME='sample';
function sample(){var c=document.createElement('canvas');c.width=1200;c.height=800;var g=c.getContext('2d'),gr=g.createLinearGradient(0,0,1200,800);gr.addColorStop(0,'#1D4ED8');gr.addColorStop(1,'#F59E0B');g.fillStyle=gr;g.fillRect(0,0,1200,800);g.fillStyle='rgba(255,255,255,.9)';g.font='800 90px sans-serif';g.textAlign='center';g.fillText('예시 사진 3:2',600,430);return c;}
function draw(){var src=IMG||sample(),ar=$('ar').value.split(':'),W=1080,H=Math.round(W*ar[1]/ar[0]),c=$('cv'),g=c.getContext('2d'),bg=$('bg').value,pd=+$('pd').value/100;
 c.width=W;c.height=H;var sw=src.naturalWidth||src.width,sh=src.naturalHeight||src.height;
 if(bg==='blur'){var s=Math.max(W/sw,H/sh);g.filter='blur(30px)';g.drawImage(src,(W-sw*s)/2,(H-sh*s)/2,sw*s,sh*s);g.filter='none';g.fillStyle='rgba(0,0,0,.15)';g.fillRect(0,0,W,H);}
 else{g.fillStyle=bg==='custom'?$('cc').value:bg;g.fillRect(0,0,W,H);}
 var bw=W*(1-2*pd),bh=H*(1-2*pd),k=Math.min(bw/sw,bh/sh),dw=sw*k,dh=sh*k;g.drawImage(src,(W-dw)/2,(H-dh)/2,dw,dh);
 $('msg').innerHTML=(IMG?'원본 '+sw+'×'+sh+'px → ':'예시 그림 → ')+'<b>'+W+'×'+H+'px ('+$('ar').value+')</b>, 사진은 잘리지 않았어요.<br><small><b>다음 단계</b> · 용량이 크면 <a href="/apps/imgshrink/">이미지 용량 줄이기</a>, 여러 장으로 나눠 올리려면 <a href="/apps/imggrid/">사진 바둑판 분할</a>, 위치정보가 걱정되면 <a href="/apps/exifclean/">EXIF 지우기</a>.</small>';
 window._r='사진을 자르지 않고 '+$('ar').value+' ('+W+'×'+H+'px) 이미지로 만들었어요';}
$('f').onchange=function(){var fl=this.files&&this.files[0];if(!fl)return;NAME=fl.name.replace(/\.[^.]+$/,'').slice(0,40);var u=URL.createObjectURL(fl),im=new Image();im.onload=function(){IMG=im;draw();};im.onerror=function(){BARO.toast&&BARO.toast('이 파일은 열 수 없어요');};im.src=u;};
function dl(t){var a=document.createElement('a');a.href=$('cv').toDataURL(t,0.92);a.download=NAME+'_'+$('ar').value.replace(':','x')+(t==='image/png'?'.png':'.jpg');document.body.appendChild(a);a.click();a.remove();}
$('png').onclick=function(){dl('image/png')};$('jpg').onclick=function(){dl('image/jpeg')};
['ar','bg','cc','pd'].forEach(function(i){$(i).addEventListener('input',draw);$(i).addEventListener('change',draw)});draw();""", note="사진은 이 기기 브라우저 안에서만 처리되고 어디에도 올라가지 않습니다. 다른 사람의 사진이나 저작물은 허락받은 범위 안에서만 쓰세요.")

APPS["timecode"] = dict(title="타임코드 계산기(더하기·빼기·프레임 환산)", desc="영상 편집할 때 쓰는 타임코드(시:분:초:프레임)를 한 줄에 하나씩 적으면 모두 더하거나 앞에 - 를 붙인 줄은 빼서 총길이를 타임코드·초·프레임 수로 계산합니다. 24·25·30·60fps를 고를 수 있어요.", body=r"""
<div class="field"><label for="fps">프레임 수(fps)</label><select id="fps"><option>24</option><option>25</option><option selected>30</option><option>60</option></select><small>29.97·23.976은 프레임 번호가 같은 30·24(논드롭)로 고르세요.</small></div>
<div class="field"><label for="tc">타임코드(한 줄에 하나, 빼려면 앞에 -)</label><textarea id="tc" rows="5" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid #cfd6e4">00:01:30:12
00:02:15:20
-00:00:10:05</textarea><small>시:분:초:프레임, 분:초, 초만 써도 돼요. 예) 1:30 = 1분 30초</small></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function p2(n){return(n<10?'0':'')+n}
function parse(s,f){var neg=/^-/.test(s);s=s.replace(/^[-+]\s*/,'');var a=s.split(/[:;.]/).map(function(x){return parseInt(x,10)});if(a.some(isNaN))return null;var h=0,m=0,sc=0,fr=0;
 if(a.length===4){h=a[0];m=a[1];sc=a[2];fr=a[3];}else if(a.length===3){h=a[0];m=a[1];sc=a[2];}else if(a.length===2){m=a[0];sc=a[1];}else if(a.length===1){sc=a[0];}else return null;
 if(fr>=f)return null;var t=((h*60+m)*60+sc)*f+fr;return neg?-t:t;}
function fmt(t,f){var s=t<0?'-':'';t=Math.abs(t);var fr=t%f,x=Math.floor(t/f),sc=x%60,m=Math.floor(x/60)%60,h=Math.floor(x/3600);return s+p2(h)+':'+p2(m)+':'+p2(sc)+':'+p2(fr);}
function calc(){var f=+$('fps').value,L=$('tc').value.split('\n').map(function(s){return s.trim()}).filter(Boolean),tot=0,rows='',bad=0;
 L.forEach(function(l,i){var v=parse(l,f);if(v===null){bad++;rows+='<tr><td>'+(i+1)+'</td><td>'+BARO.esc(l)+'</td><td>읽을 수 없음</td></tr>';return;}tot+=v;rows+='<tr><td>'+(i+1)+'</td><td>'+(v<0?'빼기 ':'')+fmt(Math.abs(v),f)+'</td><td>'+fmt(tot,f)+'</td></tr>';});
 var o=$('out');if(!L.length){o.innerHTML='타임코드를 한 줄 이상 넣어 주세요.';window._r='';return;}
 o.innerHTML='<div>총길이 ('+f+'fps)</div><div class="big">'+fmt(tot,f)+'</div><div>'+(tot/f).toFixed(2)+'초 · '+tot.toLocaleString('ko-KR')+'프레임'+(bad?' · 읽지 못한 줄 '+bad+'개(프레임이 fps 이상이거나 형식 오류)':'')+'</div>'+
 '<table><tr><th>줄</th><th>값</th><th>누적</th></tr>'+rows+'</table><p style="margin:10px 0 0;font-size:14px;line-height:1.7"><b>다음 단계</b> · 영상 구간에 제목을 붙이려면 <a href="/apps/chapters/">유튜브 챕터 만들기</a>, 자막 시간이 어긋났다면 <a href="/apps/srtshift/">자막 싱크 맞추기</a>, 파일 크기는 <a href="/apps/videosize/">영상 파일 크기 계산기</a>로.</p>';
 window._r='타임코드 합계 '+fmt(tot,f)+' ('+f+'fps, '+(tot/f).toFixed(2)+'초)';}
['fps','tc'].forEach(function(i){$(i).addEventListener('input',calc);$(i).addEventListener('change',calc)});calc();""", note="논드롭 프레임(NDF) 방식으로 계산합니다. 29.97fps 드롭 프레임(DF) 타임코드는 실제 시간과 조금 차이가 날 수 있으니 편집 프로그램 표시와 함께 확인하세요.")

APPS["swot"] = dict(title="SWOT 분석표 만들기(전략 4칸 포함)", desc="사업·제품 이름과 강점·약점·기회·위협을 한 줄씩 적으면 SWOT 4칸 표를 그리고, 강점×기회(SO)·강점×위협(ST)·약점×기회(WO)·약점×위협(WT) 전략 질문까지 짝지어 사업계획서·지원사업 서류에 바로 옮길 수 있게 정리해 줍니다.", body=r"""
<div class="field"><label for="nm">사업·제품 이름</label><input id="nm" value="동네 반찬 구독 서비스"></div>
<div class="row2"><div class="field"><label for="s">강점 S(한 줄에 하나)</label><textarea id="s" rows="3" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid #cfd6e4">10년 운영한 반찬가게 손맛
단골 300명</textarea></div>
<div class="field"><label for="w">약점 W</label><textarea id="w" rows="3" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid #cfd6e4">배송 인력 부족
온라인 홍보 경험 없음</textarea></div></div>
<div class="row2"><div class="field"><label for="op">기회 O</label><textarea id="op" rows="3" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid #cfd6e4">1인 가구 증가
맞벌이 가정의 저녁 준비 부담</textarea></div>
<div class="field"><label for="t">위협 T</label><textarea id="t" rows="3" style="width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid #cfd6e4">대형 플랫폼 밀키트 경쟁
식재료 값 상승</textarea></div></div>
<div class="result" id="out" aria-live="polite"></div>
<div class="tools-row"><button type="button" class="btn ghost" id="prt">인쇄·PDF 저장</button></div>""", js=r"""
var TX='',HT='';
function ls(i){return $(i).value.split('\n').map(function(x){return x.trim()}).filter(Boolean).slice(0,8)}
function box(t,a,c){return '<div style="background:'+c+';border-radius:10px;padding:10px;min-width:0"><b>'+t+'</b><ul style="margin:6px 0 0;padding-left:18px">'+(a.length?a.map(function(x){return '<li>'+BARO.esc(x)+'</li>'}).join(''):'<li>(비어 있음)</li>')+'</ul></div>';}
function q(x,y,v){return x.length&&y.length?('「'+x[0]+'」'+v+'「'+y[0]+'」'):'(두 칸을 모두 채우면 질문이 만들어져요)';}
function run(){var S=ls('s'),W=ls('w'),O=ls('op'),T=ls('t'),nm=$('nm').value.trim()||'우리 사업';
 var st=[['SO 전략(강점으로 기회 잡기)',q(S,O,'(으)로 ')+(S.length&&O.length?' 기회를 어떻게 잡을까?':'')],['ST 전략(강점으로 위협 막기)',q(S,T,'(으)로 ')+(S.length&&T.length?' 위협을 어떻게 막을까?':'')],['WO 전략(기회로 약점 메우기)',q(O,W,'을(를) 활용해 ')+(O.length&&W.length?' 약점을 어떻게 메울까?':'')],['WT 전략(약점·위협 줄이기)',q(W,T,'와(과) ')+(W.length&&T.length?'이 겹칠 때 피해를 어떻게 줄일까?':'')]];
 HT='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;margin-top:10px">'+box('강점 S',S,'#e6f4ef')+box('약점 W',W,'#fdecea')+box('기회 O',O,'#e8eefc')+box('위협 T',T,'#fff4e0')+'</div>'+
 '<table style="margin-top:10px"><tr><th>전략</th><th>생각해 볼 질문</th></tr>'+st.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+BARO.esc(r[1])+'</td></tr>'}).join('')+'</table>';
 $('out').innerHTML='<div>SWOT 분석표</div><div class="big" style="font-size:22px">'+BARO.esc(nm)+'</div><div>강점 '+S.length+' · 약점 '+W.length+' · 기회 '+O.length+' · 위협 '+T.length+'</div>'+HT+
 '<p style="margin:10px 0 0;font-size:14px;line-height:1.7"><b>다음 단계</b> · 이 표를 <a href="/apps/psst/">사업계획서 뼈대 만들기</a>의 ‘문제·해결’ 칸에 옮기고, 지원사업 서류는 <a href="/apps/govdocs/">정부지원사업 서류 준비 체크리스트</a>로 챙기세요.</p>';
 TX=nm+' SWOT 분석\n[강점] '+S.join(' / ')+'\n[약점] '+W.join(' / ')+'\n[기회] '+O.join(' / ')+'\n[위협] '+T.join(' / ')+'\n'+st.map(function(r){return '['+r[0]+'] '+r[1]}).join('\n');
 window._r=nm+' SWOT: 강점 '+S.length+'·약점 '+W.length+'·기회 '+O.length+'·위협 '+T.length+'\n'+TX;}
$('prt').onclick=function(){var w=window.open('','_blank');if(!w){BARO.toast&&BARO.toast('팝업을 허용해 주세요');return;}w.document.write('<!DOCTYPE html><meta charset="utf-8"><title>SWOT 분석</title><body style="font-family:sans-serif;max-width:760px;margin:30px auto;line-height:1.6"><h1 style="font-size:22px">'+BARO.esc($('nm').value)+' SWOT 분석</h1>'+HT+'</body>');w.document.close();w.focus();setTimeout(function(){w.print()},300);};
['nm','s','w','op','t'].forEach(function(i){$(i).addEventListener('input',run)});run();""", note="SWOT 표는 생각을 정리하는 틀입니다. 전략 질문은 넣은 첫 항목끼리 짝지은 예시이니, 다른 항목끼리도 바꿔 보며 실제 근거(매출·고객 의견·시장 자료)로 채우세요.")

APPS["cashcount"] = dict(title="매장 시재 정산 계산기(돈 세기)", desc="마감 때 금고의 지폐·동전 개수를 권종별로 넣으면 현금 합계를 계산하고, 시작 준비금과 포스(POS) 현금 매출을 넣으면 남거나 모자란 돈(과부족)과 오늘 입금할 금액을 바로 보여 줍니다.", body=r"""
<table style="width:100%;border-collapse:collapse" id="tbl"><thead><tr><th style="text-align:left">권종</th><th style="text-align:left">개수</th><th style="text-align:right">금액</th></tr></thead><tbody></tbody></table>
<div class="row2" style="margin-top:12px"><div class="field"><label for="st">시작 준비금(원)</label><input id="st" inputmode="numeric" value="100,000"></div>
<div class="field"><label for="pos">포스 현금 매출(원)</label><input id="pos" inputmode="numeric" value="415,000"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
var D=[[50000,4],[10000,23],[5000,6],[1000,42],[500,20],[100,35],[50,4],[10,3]],tb=document.querySelector('#tbl tbody');
D.forEach(function(d,i){var tr=document.createElement('tr');tr.innerHTML='<td>'+d[0].toLocaleString('ko-KR')+'원 '+(d[0]>=1000?'지폐':'동전')+'</td><td><input inputmode="numeric" id="c'+i+'" aria-label="'+d[0]+'원 개수" value="'+d[1]+'" style="max-width:120px"></td><td style="text-align:right" id="v'+i+'"></td>';tb.appendChild(tr);});
function calc(){var tot=0,bill=0;D.forEach(function(d,i){var n=Math.max(0,Math.round(BARO.num($('c'+i).value))),v=n*d[0];tot+=v;if(d[0]>=1000)bill+=v;$('v'+i).textContent=BARO.won(v);});
 var S=BARO.num($('st').value),P=BARO.num($('pos').value),exp=S+P,diff=tot-exp,dep=tot-S,o=$('out');
 var tag=diff===0?'딱 맞아요':(diff>0?BARO.won(diff)+' 남아요':BARO.won(-diff)+' 모자라요');
 o.innerHTML='<div>금고 현금 합계</div><div class="big">'+BARO.won(tot)+'</div><div>지폐 '+BARO.won(bill)+' · 동전 '+BARO.won(tot-bill)+'</div>'+
 '<table><tr><th>항목</th><th>금액</th></tr><tr><td>있어야 할 돈(준비금+현금 매출)</td><td>'+BARO.won(exp)+'</td></tr><tr><td>과부족</td><td><b>'+(diff>0?'+':'')+BARO.won(diff)+'</b> ('+tag+')</td></tr><tr><td>오늘 입금할 돈(합계−준비금)</td><td>'+BARO.won(dep)+'</td></tr></table>'+
 '<p style="margin:10px 0 0;font-size:14px;line-height:1.7"><b>다음 단계</b> · 테이블당 매출을 보려면 <a href="/apps/tablerev/">매장 테이블 회전율·매출 계산기</a>, 메뉴별로 남는 돈은 <a href="/apps/menucost/">메뉴 원가율 계산기</a>로 확인하세요.</p>';
 window._r='오늘 시재 '+BARO.won(tot)+' · 과부족 '+(diff>0?'+':'')+BARO.won(diff)+' · 입금할 돈 '+BARO.won(dep);}
tb.addEventListener('input',calc);['st','pos'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="현금 정산을 돕는 계산 도구입니다. 카드·계좌이체 매출은 포함하지 않으며, 과부족이 생기면 환불·거스름돈·현금 지출 기록을 함께 확인하세요.")

APPS["dilution"] = dict(title="투자 유치 지분 희석 계산기", desc="지금 발행 주식 수와 내 주식 수, 투자 전 기업가치(프리머니)와 투자금을 넣으면 신주 발행가와 새로 발행할 주식 수, 투자 후 기업가치(포스트머니), 투자 뒤 내 지분율과 투자자 지분율을 계산합니다.", body=r"""
<div class="row2"><div class="field"><label for="sh">지금 발행 주식 수(주)</label><input id="sh" inputmode="numeric" value="100,000"></div>
<div class="field"><label for="my">내(창업자) 주식 수(주)</label><input id="my" inputmode="numeric" value="60,000"></div></div>
<div class="row2"><div class="field"><label for="pre">투자 전 기업가치 프리머니(원)</label><input id="pre" inputmode="numeric" value="3,000,000,000"></div>
<div class="field"><label for="inv">이번 투자금(원)</label><input id="inv" inputmode="numeric" value="1,000,000,000"></div></div>
<div class="result" id="out" aria-live="polite"></div>""", js=r"""
function pc(a,b){return b?(a/b*100).toFixed(2)+'%':'-'}
function calc(){var N=BARO.num($('sh').value),M=BARO.num($('my').value),PR=BARO.num($('pre').value),I=BARO.num($('inv').value),o=$('out');
if(N<=0||PR<=0){o.innerHTML='발행 주식 수와 프리머니를 넣어 주세요.';window._r='';return;}
var price=PR/N,ns=Math.floor(I/price),post=N+ns,pm=PR+I;
o.innerHTML='<div>투자 뒤 내 지분율</div><div class="big">'+pc(M,post)+'</div><div>투자 전 '+pc(M,N)+' → 투자 후 '+pc(M,post)+'</div>'+
'<table><tr><th>항목</th><th>값</th></tr><tr><td>신주 1주 가격(프리머니÷주식 수)</td><td>'+BARO.won(price)+'</td></tr><tr><td>새로 발행할 주식</td><td>'+ns.toLocaleString('ko-KR')+'주</td></tr><tr><td>투자 후 총 주식 수</td><td>'+post.toLocaleString('ko-KR')+'주</td></tr><tr><td>투자 후 기업가치(포스트머니)</td><td>'+BARO.won(pm)+'</td></tr><tr><td>투자자 지분율</td><td>'+pc(ns,post)+'</td></tr><tr><td>내 주식 가치(포스트머니 기준)</td><td>'+BARO.won(M*price)+'</td></tr></table>'+
'<p style="margin:10px 0 0;font-size:14px;line-height:1.7"><b>다음 단계</b> · 투자금으로 몇 달 버틸지는 <a href="/apps/runway/">스타트업 현금 소진(런웨이) 계산기</a>, 투자자에게 보낼 회사 소개는 <a href="/apps/onepager/">원페이저 만들기</a>로 준비하세요.</p>';
window._r='투자 '+BARO.won(I)+' 유치 뒤 내 지분 '+pc(M,N)+' → '+pc(M,post)+' (포스트머니 '+BARO.won(pm)+')';}
['sh','my','pre','inv'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="교육·정보 제공용 단순 계산이며 투자 권유나 법률·세무 자문이 아닙니다. 스톡옵션 풀, 전환사채·상환전환우선주(RCPS) 전환 조건, 단주 처리 방식에 따라 실제 지분은 달라지니 계약 전 전문가와 확인하세요.")

APPS["autofirst"] = dict(title="반복 업무 자동화 순서 정하기", desc="매주 되풀이하는 일을 한 줄에 하나씩 '업무 이름, 일주일 횟수, 한 번에 걸리는 분'으로 적으면 1년에 드는 시간을 계산해 많이 드는 순서로 줄 세우고, 먼저 줄일 업무 하나를 골라 줍니다.", body="""
<div class="field"><label for="tasks">매주 반복하는 업무(한 줄에 하나: 이름, 일주일 횟수, 한 번에 걸리는 분)</label><textarea id="tasks" rows="7">주문 내역 엑셀로 옮기기, 5, 20
거래처 입금 확인, 5, 10
세금계산서 발행, 2, 15
손님 문의 답장, 10, 5
주간 매출 보고 만들기, 1, 60</textarea><small>쉼표(,)로 나눠 주세요. 끝에 ! 를 붙이면 '틀리면 손해가 큰 일'로 표시해 먼저 봅니다.</small></div>
<div class="chips" id="ex" style="margin-bottom:14px"></div>
<div class="field"><label for="wk">1년에 일하는 주 수</label><input id="wk" inputmode="numeric" value="50"><small>휴가·명절을 빼고 대략 적으세요.</small></div>
<div class="result" id="out" aria-live="polite"></div>
<div class="tools-row"><button type="button" class="btn ghost" id="prtBtn">결과 인쇄·PDF 저장</button></div>""", js="""
var EX=[['가게',"주문 내역 엑셀로 옮기기, 5, 20\\n거래처 입금 확인, 5, 10\\n세금계산서 발행, 2, 15 !\\n손님 문의 답장, 10, 5\\n주간 매출 보고 만들기, 1, 60"],['사무실',"메일 첨부 파일 폴더 정리, 5, 15\\n회의록 정리, 3, 30\\n출장비 영수증 모으기, 1, 40\\n견적서 작성, 4, 25 !"],['1인 사장',"SNS 글 올리기, 3, 30\\n예약 문자 보내기, 6, 10\\n장부 적기, 5, 15 !\\n재고 세기, 1, 45"]];
$('ex').innerHTML=EX.map(function(x,i){return '<button type="button" class="chip" data-i="'+i+'">'+x[0]+' 예시</button>'}).join('');
$('ex').onclick=function(e){var b=e.target.closest('button');if(!b)return;$('tasks').value=EX[+b.dataset.i][1];calc();};
function calc(){var W=Math.min(53,Math.max(1,Math.round(BARO.num($('wk').value)||50))),rows=[],bad=0,o=$('out');
$('tasks').value.split(/\\n/).forEach(function(l){l=l.trim();if(!l)return;var risk=/!\\s*$/.test(l);l=l.replace(/!\\s*$/,'');var p=l.split(/[,，]/);
if(p.length<3){bad++;return;}var n=BARO.num(p[p.length-2]),m=BARO.num(p[p.length-1]),name=p.slice(0,p.length-2).join(',').trim().slice(0,60);
if(!(n>0)||!(m>0)||!name){bad++;return;}n=Math.min(n,500);m=Math.min(m,1440);rows.push({name:name,n:n,m:m,risk:risk,h:n*m*W/60});});
if(!rows.length){o.innerHTML='업무를 한 줄에 하나씩 \\'이름, 횟수, 분\\' 으로 적어 주세요.';window._r='';return;}
rows.sort(function(a,b){return (b.risk-a.risk)||(b.h-a.h)});var tot=rows.reduce(function(s,r){return s+r.h},0),top=rows[0];
function hh(x){return x>=10?Math.round(x).toLocaleString('ko-KR'):(Math.round(x*10)/10)}
var t='<table><tr><th>순서</th><th>업무</th><th>1주</th><th>1년</th></tr>'+rows.map(function(r,i){return '<tr><td>'+(i+1)+'</td><td>'+BARO.esc(r.name)+(r.risk?' <b>(틀리면 손해 큼)</b>':'')+'</td><td>'+hh(r.n*r.m/60)+'시간</td><td>'+hh(r.h)+'시간</td></tr>'}).join('')+'</table>';
o.innerHTML='<div>먼저 줄일 업무</div><div class="big">'+BARO.esc(top.name)+'</div><div>1년에 약 '+hh(top.h)+'시간 · 적은 업무 '+rows.length+'개 합계 약 '+hh(tot)+'시간</div>'+t+
(bad?'<p style="margin:8px 0 0;font-size:14px">읽지 못한 줄 '+bad+'개는 빼고 계산했어요. \\'이름, 횟수, 분\\' 형식인지 확인해 주세요.</p>':'')+
'<p style="margin:10px 0 0;font-size:14px;line-height:1.7"><b>줄이기 전 확인 세 가지</b> · ① 매번 같은 규칙으로 하는 일인가(예외가 많으면 사람이 맡는 편이 낫습니다) ② 고객 개인정보가 들어가는가(넣어도 되는지 사내 기준 먼저) ③ 처음 한 달은 결과를 사람이 확인할 날을 정했는가</p>'+
'<p style="margin:8px 0 0;font-size:14px;line-height:1.7"><b>다음 단계</b> · 아낀 시간을 돈으로 보려면 <a href="/apps/airoi/">AI 업무 자동화 절감 계산기</a>, 작은 업무 자동화를 맡기려면 <a href="https://bizauto.co.kr/" target="_blank" rel="noopener">일손덜기</a>에서 무료로 업무 찾기를 해 보세요.</p>';
window._r='먼저 줄일 업무: '+top.name+' (1년 약 '+hh(top.h)+'시간) · 반복 업무 '+rows.length+'개 합계 약 '+hh(tot)+'시간';}
['tasks','wk'].forEach(function(i){$(i).addEventListener('input',calc)});$('prtBtn').onclick=function(){window.print();};calc();""", note="1년 시간 = 일주일 횟수 × 한 번에 걸리는 분 × 1년에 일하는 주 수 ÷ 60 으로 어림한 값입니다. 틀리면 손해가 큰 일(!)을 먼저, 그다음 시간이 많이 드는 순서로 줄 세웁니다. 실제 절감 시간은 업무 방식과 도구에 따라 다릅니다.")
