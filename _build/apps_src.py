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
<div class="result" id="out" aria-live="polite"></div>""", js="""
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
['what','g','s','w'].forEach(function(i){$(i).addEventListener('input',calc)});calc();""", note="어린이 금융 교육용 도구입니다. 보호자와 함께 목표와 저축 계획을 세워 보세요.")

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
<div class="result" id="out" aria-live="polite"></div>""", js="""
var CL=['최고','혁신적','획기적','국내 최초','세계 최초','업계 최초','차별화된','최상의','완벽','대박','충격'];
function chk(){var h=$('h').value.trim(),k=$('k').value.trim(),s=0,t=[],len=h.replace(/\\s/g,'').length;
if(len>=18&&len<=38){s+=25;}else t.push(len<18?'제목이 짧아요('+len+'자). 무엇이 달라졌는지 한 마디 더 넣으세요.':'제목이 길어요('+len+'자). 포털에서 잘릴 수 있어 38자 안쪽을 권해요.');
if(/\\d/.test(h)){s+=20;}else t.push('숫자(규모·기간·순위)를 넣으면 눈에 잘 띄어요.');
if(k&&h.indexOf(k)>-1){s+=20;}else t.push('회사·제품 이름이 제목에 없어요.');
var cl=CL.filter(function(w){return h.indexOf(w)>-1});if(!cl.length){s+=15;}else t.push('근거 없는 상투어('+cl.join(', ')+')는 빼고 사실로 보여 주세요.');
if(/(열어|출시|공개|선정|돌파|확대|체결|도입|개발|선보|시작)/.test(h)){s+=10;}else t.push('무슨 일이 있었는지 보여 주는 동사(출시·공개·체결 등)를 넣으세요.');
if(!/[!?]{2,}|!/.test(h)){s+=10;}else t.push('느낌표는 기사 제목에서 신뢰를 떨어뜨려요.');
var g=s>=90?'아주 좋아요':s>=70?'좋아요':s>=50?'보통':'고쳐 볼까요';
$('out').innerHTML='<div>제목 점수</div><div class="big">'+s+'점 · '+g+'</div>'+(t.length?'<ul>'+t.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>':'<div>고칠 점이 없어요. 바로 송출해도 좋습니다.</div>');window._r='제목 점수 '+s+'점: '+h;}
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
<div class="field"><label for="BR">한국은행 기준금리(%)</label><input id="BR" inputmode="decimal" value=""><small>직접 입력하면 법정 상한을 함께 계산해요</small></div></div>
<div id="mw" class="field" hidden><label for="MW">현재 월세(원)</label><input id="MW" inputmode="numeric" value="1,000,000"></div>
<div class="result" id="out" aria-live="polite"></div>""", js="""
var mode='j2w';$('dir').onclick=function(e){var b=e.target.closest('button');if(!b)return;mode=b.dataset.v;[].forEach.call($('dir').children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});$('mw').hidden=mode!=='w2j';$('lj').textContent=mode==='j2w'?'현재 전세 보증금(원)':'현재 월세 보증금(원)';$('ld').textContent=mode==='j2w'?'바꾼 뒤 보증금(원)':'(사용 안 함)';$('D').disabled=mode!=='j2w';calc();};
function calc(){var r=BARO.num($('RT').value)/100,br=$('BR').value.trim(),cap=br?BARO.num(br)+2:null,o=$('out'),txt;
var capTxt=cap!==null?'<div>법정 전환율 상한: 기준금리 '+br+'% + 2%p = <b>'+cap.toFixed(2)+'%</b>'+(r*100>cap?' — <span style="color:#B91C1C">적용 전환율이 상한을 넘어요</span>':'')+'</div>':'';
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
row('오늘의 칼럼 읽기','https://thedailymoney.com');row('유튜브 「조찬우의 직설」','https://www.youtube.com/');row('GIP 패밀리 서비스','https://globalinvestpartner.com');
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
