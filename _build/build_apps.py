import json, sys, os, html
sys.path.insert(0, os.path.dirname(__file__))
from apps_src import APPS
from guides import GUIDES
def guide_html(g):
    if not g: return ''
    e=html.escape
    use=''.join(f'<li>{e(x)}</li>' for x in g.get('use',[]))
    faq=''.join(f'<details><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q,a in g.get('faq',[]))
    return ('<section class="guide" style="max-width:760px;margin:28px auto 0;line-height:1.75;font-size:16px">'
      '<h2 style="font-size:20px">이렇게 계산합니다</h2>'+f'<p>{e(g["how"])}</p>'+
      '<h2 style="font-size:20px">계산 예시</h2>'+f'<p>{e(g["ex"])}</p>'+
      ('<h2 style="font-size:20px">활용 팁</h2><ul>'+use+'</ul>' if use else '')+
      ('<h2 style="font-size:20px">자주 묻는 질문</h2>'+faq if faq else '')+'</section>')
SITE = sys.argv[1]
data = json.load(open(f"{SITE}/data/apps.json"))
FLOOR = {"1F":"1층 금융·투자","2F":"2층 AI·업무 자동화","3F":"3층 미디어·출판","4F":"4층 정책자금·비즈니스"}
for a in data["apps"]:
    s = APPS[a["id"]]
    url = f"https://baroapp.kr/apps/{a['id']}/"
    ld = json.dumps({"@context":"https://schema.org","@type":"WebApplication","name":f"{s['title']} — 바로앱","url":url,
        "applicationCategory":"UtilitiesApplication","operatingSystem":"Web","isAccessibleForFree":True,
        "offers":{"@type":"Offer","price":"0","priceCurrency":"KRW"},"publisher":{"@type":"Organization","name":"GIP Global Invest Partner"}},ensure_ascii=False)
    t = html.escape(s["title"]); d = html.escape(s["desc"])
    page = f"""<!DOCTYPE html>
<html lang="ko"><head><meta name="referrer" content="strict-origin-when-cross-origin"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t} — 무료 웹앱 | 바로앱 BARO APP</title>
<meta name="description" content="{d}">
<link rel="canonical" href="{url}"><meta name="theme-color" content="#0F2347">
<meta property="og:type" content="website"><meta property="og:site_name" content="바로앱 BARO APP"><meta property="og:title" content="{t} — 설치 없이 바로"><meta property="og:description" content="{d}"><meta property="og:url" content="{url}"><meta property="og:image" content="https://baroapp.kr/assets/og-image.png">
<link rel="icon" href="/favicon.ico"><link rel="apple-touch-icon" href="/assets/icon-180.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="stylesheet" href="/assets/baro.css">
<script type="application/ld+json">{ld}</script>
</head><body data-app="{a['id']}">
<div data-baro-header></div>
<main id="main">
<div class="apphead"><div class="wrap"><div class="crumb"><a href="/">바로앱</a> › <a href="/#floor-{a['floor']}">{FLOOR[a['floor']]}</a></div><h1>{t}</h1><p>{d}</p></div></div>
<div class="wrap"><div class="tool">
{s['body'].strip()}
<div class="tools-row"><button type="button" class="btn navy" id="copyBtn">결과 복사</button><button type="button" class="btn ghost" id="shareBtn">친구에게 공유</button><button type="button" class="btn ghost" data-install hidden onclick="BARO.install()">홈 화면에 추가</button></div>
<p class="notice">{html.escape(s['note'])} 입력하신 내용은 이 기기 안에서만 계산되고 서버로 보내지 않습니다.</p>
</div>
{guide_html(GUIDES.get(a['id']))}
<div data-baro-ad></div>
<section class="next" id="next" aria-label="연결된 GIP 서비스"></section>
<p style="max-width:760px;margin:24px auto 0;text-align:center"><a class="btn ghost" href="/#today">다른 무료 앱 보기</a></p>
</div>
</main>
<div style="height:60px"></div>
<div data-baro-footer></div>
<script src="/js/baro.js" data-root="/"></script>
<script>
(function(){{function $(i){{return document.getElementById(i)}}window.$=$;
{s['js'].strip()}
$('copyBtn').onclick=function(){{if(!window._r){{alert('먼저 위에서 값을 넣어 결과를 만들어 주세요.');return}}BARO.copy(window._r+'\\n— 바로앱 {t} https://baroapp.kr/apps/{a['id']}/');}};
$('shareBtn').onclick=function(){{BARO.share('{t} — 바로앱',window._r);}};
}})();
</script>
</body></html>
"""
    os.makedirs(f"{SITE}/apps/{a['id']}", exist_ok=True)
    open(f"{SITE}/apps/{a['id']}/index.html","w").write(page)
print("built", len(data["apps"]))
