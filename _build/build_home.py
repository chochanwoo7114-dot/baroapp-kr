import json, sys, html, os
SITE=sys.argv[1]
apps=json.load(open(f"{SITE}/data/apps.json"))["apps"]
prods=json.load(open(f"{SITE}/data/products.json"))["products"]
P={p["id"]:p for p in prods}
E=html.escape
FL=[("4F","정책자금·비즈니스","지원금·정책자금·사업 진단"),("3F","미디어·출판","보도자료·영상·콘텐츠 제작"),("2F","AI·업무 자동화","AI 지시문·회의·1인 사업"),("1F","금융·투자","저축·복리·투자 계산 교육")]
def card(a,new=False):
    return f'<a class="card" href="{a["path"]}"><span class="fl">{a["floor"]}</span>{"<span class=new>NEW</span>" if new else ""}<h3>{E(a["name"])}</h3><p>{E(a["tagline"])}</p><p style="font-size:13px">{E(a["hook"])}</p><span class="go">바로 쓰기 →</span></a>'
last=max(a.get("batch",1) for a in apps)
today="".join(card(a,True) for a in apps if a.get("batch",1)==last)
NTODAY=sum(1 for a in apps if a.get("batch",1)==last)
# 2026-12-19 아이디어(바로앱 · 오늘의 새 앱): 가장 최근 입점 앱 1개를 맨 위 안내 띠에
NEWEST=[a for a in apps if a.get("batch",1)==last][-1]
floors=""
for f,n,d in FL:
    lst=[a for a in apps if a["floor"]==f]
    floors+=f'<div class="floor" id="floor-{f}"><div class="lv">{f[0]}<span>F</span></div><div><h3>{n}</h3><p>{d} · 입점 {len(lst)}개</p><div class="mini">'+"".join(f'<a href="{a["path"]}">{E(a["name"])}</a>' for a in lst)+'</div></div></div>'
fam="".join(f'<li><a href="{E(p["url"])}?utm_source=baroapp&amp;utm_medium=family" style="--c:{p["color"]}" target="_blank" rel="noopener"><span class="en">{E(p["en"])}</span><span class="ko">{E(p["ko"])}</span><span class="ds">{E(p["desc"])}</span></a></li>' for p in prods)
faq=[("바로앱은 무엇인가요?","이미 많은 사람이 쓰고 돈을 내는 것으로 검증된 앱 유형을 골라, 설치 없이 인터넷 주소만으로 바로 쓰는 웹앱으로 다시 만든 GIP의 앱 백화점입니다."),
("정말 무료인가요? 가입해야 하나요?","입점 앱은 모두 무료이며 가입·로그인 없이 바로 쓸 수 있습니다. 더 깊은 서비스가 필요할 때만 연결된 GIP 패밀리 사이트로 안내합니다."),
("입력한 내용은 어디에 저장되나요?","계산과 정리는 모두 쓰시는 기기 안에서만 이루어지며 서버로 보내지 않습니다."),
("휴대폰 앱처럼 쓸 수 있나요?","네. 브라우저 메뉴의 '홈 화면에 추가'를 누르면 앱 아이콘이 생기고, 한 번 연 앱은 인터넷이 끊겨도 열립니다."),
("투자 추천을 해 주나요?","아닙니다. GIP와 바로앱은 금융투자업 인가 회사가 아니며, 금융 계산기는 모두 교육·정보 제공용이며 투자 권유가 아닙니다."),
("회사 홈페이지에 바로앱을 넣을 수 있나요?","네. 두 가지 방법이 있습니다. 바로앱 PRO 구독(월 29,000원)은 전체 앱을 위젯으로 넣고 새 앱이 자동으로 추가되며, 앱 분양(99,000원부터)은 원하는 앱의 원본 파일을 회사 이름으로 넘겨 드립니다. 가격은 부가세 별도입니다."),
("새 앱은 언제 들어오나요?","매일 새 앱을 입점시키는 것이 목표이며, 새로 들어온 앱에는 NEW 표시가 붙습니다.")]
faqhtml="".join(f'<details><summary>{E(q)}</summary><p>{E(a)}</p></details>' for q,a in faq)
faqld=json.dumps({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq]},ensure_ascii=False)
tabs=[("한눈에 보는 구조","검증된 앱 유형 → 설치 없는 웹앱 → 4개 층 진열 → 결과 화면에서 GIP 24개 서비스로 연결. 손님은 무료 앱으로 들어와 필요한 서비스로 이어집니다."),
("세 장면","① 카톡으로 받은 링크를 누른다 ② 3초 안에 계산·정리 결과를 본다 ③ '다음 단계' 카드로 더 깊은 GIP 서비스를 만난다."),
("미국에서 검증","HubSpot은 2006년 무료 진단 도구 Website Grader로 400만 개 넘는 사이트를 진단하며 고객을 모았고, Omni Calculator는 무료 계산기만으로 한 달 방문 1,800만 회 규모의 사이트로 컸습니다."),
("서비스","1층 금융·투자, 2층 AI·업무 자동화, 3층 미디어·출판, 4층 정책자금·비즈니스. 오늘 앱 10개로 문을 열고 매일 새 앱이 입점합니다."),
("작동 방식","가입·설치·광고 팝업 없음. 입력값은 기기 안에서만 계산. 홈 화면에 추가하면 앱처럼, 끊겨도 열리는 오프라인 지원.")]
tabbtn="".join(f'<button type="button" role="tab" id="t{i}" aria-controls="tp{i}" aria-selected="{"true" if i==0 else "false"}">{E(n)}</button>' for i,(n,_) in enumerate(tabs))
tabpan="".join(f'<div role="tabpanel" id="tp{i}" aria-labelledby="t{i}" {"" if i==0 else "hidden"}><p>{E(t)}</p></div>' for i,(_,t) in enumerate(tabs))
conn_rows="".join(f'<tr><td><b>{E(p["ko"])}</b><br><small>{E(p["en"])}</small></td><td>'+(", ".join(f'<a href="{a["path"]}">{E(a["name"])}</a>' for a in apps if p["id"] in a["links"]) or "패밀리 배너·바닥글로 연결")+'</td></tr>' for p in prods)

# 오늘의 1등 앱(편집장 추천, 날짜마다 바뀜) + 검색용 목록 + 계산표 수
PICK=["moneytype","loan","charcount","fundcheck","compound","age","pyeong","margin","benefit","prompt","dday","percent","severance","dividend","aimusic"]
PICK=[i for i in PICK if any(a["id"]==i for a in apps)]
AM={a["id"]:a for a in apps}
import datetime
doy=datetime.date.today().toordinal()
def potd_html(k):
    top=AM[PICK[k%len(PICK)]]; rest=[AM[PICK[(k+j)%len(PICK)]] for j in range(1,5)]
    return (f'<span class="k">🏆 오늘의 1등 앱 · 편집장 추천</span><h3>{E(top["name"])}</h3><p>{E(top["tagline"])}</p>'
      f'<a class="btn" href="{top["path"]}">바로 쓰기 →</a><ol class="rank">'+''.join(f'<li><b>{j+2}</b><a href="{a["path"]}">{E(a["name"])}</a></li>' for j,a in enumerate(rest))+'</ol>')
POTD=potd_html(doy)
APPSJSON=json.dumps([{"n":a["name"],"t":a["tagline"],"h":a.get("hook",""),"k":a.get("cat","")+" "+a["floor"],"p":a["path"]} for a in apps]+[
  {"n":"대출 상환표","t":"금액·금리별 한 달 상환액","h":"대출 이자 원리금 월 상환","k":"표","p":"/calc/loan/"},
  {"n":"적립식 모으기 표","t":"매달 모으면 몇 년 뒤 얼마","h":"적금 저축 복리","k":"표","p":"/calc/saving/"},
  {"n":"면적 변환표","t":"평 ↔ 제곱미터","h":"평수 아파트 전용면적","k":"표","p":"/calc/area/"},
  {"n":"AI 뮤직 스튜디오","t":"프롬프트 한 번에 10곡, 무료","h":"작곡 음악 만들기 노래 수노 플레이리스트","k":"AI 음악","p":"/music/studio/"},
  {"n":"뮤직비디오 편집기","t":"MP3·WAV+SRT+사진·영상 → EQ·마스터링·가사 영상","h":"뮤직비디오 영상 만들기 쇼츠 캡컷 섬네일 마스터링 EQ SRT 가사 자막 lyric video freebeat","k":"AI 음악","p":"/music/video/"},
  {"n":"AI 음악 채널 자동화","t":"플리 채널·음악 채널, 유튜브 수익화 10가지","h":"유튜브 채널 플레이리스트 수익화 자동화 클로드","k":"AI 음악","p":"/music/channel/"},
  {"n":"20분 작곡 공식","t":"훅·후렴 먼저, 타이머로 곡 하나","h":"작곡 히트곡 만들기 20분 후렴","k":"AI 음악","p":"/music/hit-song/"},
  {"n":"종교 음악 수익화 10","t":"찬양 MR·묵상 플레이리스트·CCLI","h":"찬양 CCM 찬송가 묵상 명상 불교 음악 교회","k":"AI 음악","p":"/music/religious/"},
  {"n":"AI 아바타 북튜브 스튜디오","t":"AI 책방지기가 책 한 권씩 소개 영상","h":"북튜브 AI 아바타 책 소개 유튜브 전자책 판매 얼굴 없는 채널","k":"AI 영상","p":"/booktube/"},
  {"n":"SaaS 10단계 플레이북 점검기","t":"내 SaaS 아이디어 채점 + 선판매 계산","h":"SaaS 창업 플레이북 평생 이용권 LTD 아이디어 검증 MRR 구독","k":"창업","p":"/saas-playbook/"},
  {"n":"K-AI 드라마 스튜디오","t":"대본·장면 이미지 → 숏드라마 영상 자동","h":"AI 드라마 숏드라마 웹드라마 숏폼 드라마 만들기 채널","k":"AI 영상","p":"/drama/"},
  {"n":"유튜브 1위 벤치마킹","t":"공식 2026 결산·캡컷·구글 전문가 스킬 10","h":"유튜브 1위 유튜버 캡컷 구글 전문가 채널 성장","k":"AI 음악","p":"/music/youtube-pro/"},
  {"n":"저작권 등록 준비 창","t":"음저협 신고서·AI 활용 확인서 초안","h":"저작권 등록 음저협 신고","k":"AI 음악","p":"/music/register/"},
  {"n":"돈이 되는 음악 주제 100","t":"누르면 10곡 초안","h":"음악 주제 장르 수익","k":"AI 음악","p":"/music/ideas/"},
  {"n":"바로앱 PRO 구독","t":"회사 홈페이지에 바로앱 전체를","h":"구독 위젯 사업자","k":"구매","p":"/pro/"},
  {"n":"앱 분양","t":"앱 원본을 우리 회사 이름으로","h":"분양 매각 화이트라벨","k":"구매","p":"/license/"}],ensure_ascii=False).replace("</","<\\/")
NCALC=sum(1 for d,ds,fs in os.walk(os.path.join(SITE,"calc")) if "index.html" in fs)
tpl=open(os.path.join(os.path.dirname(__file__),"index.tpl.html")).read()
out=tpl.replace("{{NEWPATH}}",E(NEWEST["path"])).replace("{{NEWNAME}}",E(NEWEST["name"])).replace("{{TODAY}}",today).replace("{{FLOORS}}",floors).replace("{{FAMILY}}",fam).replace("{{FAQ}}",faqhtml).replace("{{FAQLD}}",faqld).replace("{{TABBTN}}",tabbtn).replace("{{TABPAN}}",tabpan).replace("{{NTODAY}}",str(NTODAY)).replace("{{NAPPS}}",str(len(apps))).replace("{{NPROD}}",str(len(prods))).replace("{{POTD}}",POTD).replace("{{APPSJSON}}",APPSJSON).replace("{{NCALC}}",str(NCALC))
open(f"{SITE}/index.html","w").write(out)
ctpl=open(os.path.join(os.path.dirname(__file__),"connect.tpl.html")).read()
opts="".join(f'<option value="{p["id"]}">{E(p["ko"])} ({E(p["en"])})</option>' for p in prods)
open(f"{SITE}/connect/index.html","w").write(ctpl.replace("{{ROWS}}",conn_rows).replace("{{OPTS}}",opts).replace("{{NAPPS}}",str(len(apps))).replace("{{NPROD}}",str(len(prods))))
print("home ok")
