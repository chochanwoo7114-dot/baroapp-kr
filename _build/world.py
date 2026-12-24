"""나라별 앱(지팍스 검수 통과분)을 앱 백화점에 넣는다. 자료는 data/world.json, 화면은 /world/ 와 첫 화면의 #world"""
import json,html,re,os
E=html.escape;R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/..')+'/'
W=json.load(open(R+'data/world.json'));CC=[('us','미국','Apps for the United States','en'),('jp','일본','日本で使うアプリ','ja'),('cn','중국','中国生活应用','zh'),('in','인도','Apps for India','en'),('id','인도네시아','Aplikasi untuk Indonesia','id')]
N=len(W);u=lambda a:f'https://www.gipax.kr/local/{a["u"]}/'
sec=f'''<!--world--><section id="world"><div class="wrap">
  <span class="eyebrow">World Floor</span>
  <h2>나라별 앱 {N}개</h2>
  <p class="lead">미국, 일본, 중국, 인도, 인도네시아에서 자주 겪는 불편을 그 나라 말로 풀었습니다. 한국어로도 볼 수 있고 모두 무료입니다.</p>
  <div class="floors">'''+''.join(f'<div class="floor"><div class="lv" style="font-size:20px">{ko}</div><div><h3 lang="{lg}">{E(t)}</h3><p>{sum(a["c"]==c for a in W)}개</p><div class="mini">'+''.join(f'<a href="{u(a)}" lang="{lg}">{E(a["n"])}</a>' for a in W if a['c']==c)[:100000]+'</div></div></div>' for c,ko,t,lg in CC)+f'''</div>
  <p style="margin-top:16px"><a class="btn" href="/world/" style="display:inline-flex;align-items:center;min-height:44px;font-weight:700">한국어 설명으로 모두 보기</a></p>
</div></section><!--/world-->

'''
for f in ('index.html','_build/index.tpl.html'):
    s=open(R+f).read();s=re.sub(r'<!--world-->.*?<!--/world-->\s*','',s,flags=re.S);assert s.count('<section id="calc">')==1;open(R+f,'w').write(s.replace('<section id="calc">',sec+'<section id="calc">'))
os.makedirs(R+'world',exist_ok=True)
open(R+'world/index.html','w').write(f'''<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>나라별 앱 {N}개 | 바로앱</title><meta name="description" content="미국, 일본, 중국, 인도, 인도네시아 생활에 쓰는 무료 앱입니다. 그 나라 말과 한국어로 봅니다."><link rel="canonical" href="https://baroapp.kr/world/"><meta property="og:title" content="나라별 앱 {N}개 | 바로앱"><meta property="og:description" content="다섯 나라에서 자주 겪는 불편을 그 나라 말로 풀었습니다."><link rel="icon" href="/favicon.ico"><style>*{{box-sizing:border-box}}body{{margin:0;font:17px/1.6 Pretendard,"Noto Sans KR","Noto Sans JP","Noto Sans SC",system-ui,sans-serif;color:#062a2e;word-break:keep-all;overflow-wrap:anywhere}}.w{{max-width:1100px;margin:0 auto;padding:0 18px}}header{{border-bottom:1px solid #c5d6d5}}header a{{display:inline-flex;align-items:center;min-height:56px;font-weight:800;text-decoration:none;color:inherit;font-size:20px}}h1{{font-size:clamp(32px,6vw,56px);line-height:1.15;letter-spacing:-.03em;margin:36px 0 10px}}nav{{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0}}nav a{{min-height:46px;padding:8px 18px;border:2px solid #0f7c7a;border-radius:99px;color:#0b5f5d;font-weight:700;text-decoration:none;display:inline-flex;align-items:center}}h2{{font-size:28px;margin:44px 0 4px;scroll-margin-top:12px}}ul{{list-style:none;margin:12px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:0 34px}}li a{{display:block;padding:14px 0;border-top:1px solid #c5d6d5;color:inherit;text-decoration:none}}li a:hover b{{text-decoration:underline}}li b{{display:block;font-size:19px}}li span{{color:#40595a}}:focus-visible{{outline:3px solid #0f7c7a;outline-offset:2px}}footer{{margin-top:60px;background:#062a2e;color:#dfeceb;padding:26px 0;font-size:15px}}footer a{{color:#9fe7df}}@media(max-width:760px){{ul{{grid-template-columns:minmax(0,1fr)}}}}</style></head><body><header><div class="w"><a href="/">바로앱</a></div></header><main class="w"><h1>나라별 앱 {N}개</h1><p>다섯 나라에서 자주 겪는 불편을 그 나라 말로 풀었습니다. 모두 무료이고 한국어로도 봅니다.</p><nav aria-label="나라">{''.join(f'<a href="#{c}">{ko}</a>' for c,ko,t,l in CC)}</nav>{''.join(f'<h2 id="{c}">{ko} <span lang="{lg}" style="font-size:18px;font-weight:500">{E(t)}</span></h2><ul>'+''.join(f'<li><a href="{u(a)}?l=ko"><b>{E(a["k"])}</b><span lang="{lg}">{E(a["n"])}</span></a></li>' for a in W if a["c"]==c)+'</ul>' for c,ko,t,lg in CC)}<p style="margin-top:34px">앱은 지팍스(gipax.kr)에서 열립니다. 현지인 감수를 받은 글은 아닙니다. 법과 요금은 쓰기 전에 그 나라 공식 안내에서 확인하세요.</p></main><footer><div class="w"><a href="/">바로앱 첫 화면</a>, 문의 <a href="tel:027833114">02-783-3114</a></div></footer></body></html>''')
s=open(R+'sitemap.xml').read()
if 'baroapp.kr/world/' not in s:
    b=re.search(r'<loc>(https://[^/]*baroapp\.kr)/',s)[1];open(R+'sitemap.xml','w').write(s.replace('</urlset>',f'<url><loc>{b}/world/</loc></url></urlset>'))
print('나라별 앱',N)
