import json, sys, os, urllib.parse
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from music_ideas_src import CATS, LBL
SITE=sys.argv[1]
items=[]; n=0
html_secs=""
for ci,(cat,why,rows) in enumerate(CATS):
    cards=""
    for (t,g,bpm,ch) in rows:
        n+=1
        q=urllib.parse.urlencode({"theme":t,"g":g})
        cards+=f'<a class="idea" href="/music/studio/?{q}"><span class="no">{n:03d}</span><b>{t}</b><span class="tg {g}">{LBL[g]} · {bpm} BPM</span><em>{ch}</em><i>스튜디오에서 만들기 →</i></a>'
        items.append({"@type":"ListItem","position":n,"name":f"{t} — {LBL[g]}"})
    html_secs+=f'<section class="{"soft" if ci%2 else ""}"><div class="wrap"><p class="eyebrow">{ci+1:02d} · {cat}</p><h2>{cat} 10</h2><p class="lead">{why}</p><div class="ig">{cards}</div></div></section>\n'
ld=json.dumps({"@context":"https://schema.org","@type":"ItemList","name":"돈이 되는 AI 음악 주제·장르 100","itemListElement":items},ensure_ascii=False)
page=f'''<!DOCTYPE html>
<html lang="ko">
<head><meta name="referrer" content="strict-origin-when-cross-origin">
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>돈이 되는 AI 음악 주제·장르 100가지 — 누르면 바로 10곡 만들기 | 바로앱</title>
<meta name="description" content="공부·수면·운동·매장 BGM·직장인 공감·사랑·어린이 경제교육·시니어·기업 로고송·계절까지 10분야 100가지 주제를 장르·빠르기·수익 통로와 함께 정리했습니다. 누르면 GIP 뮤직 스튜디오에서 바로 만들어집니다.">
<link rel="canonical" href="https://baroapp.kr/music/ideas/"><meta name="theme-color" content="#0F2347">
<meta property="og:title" content="돈이 되는 AI 음악 주제·장르 100"><meta property="og:url" content="https://baroapp.kr/music/ideas/"><meta property="og:image" content="https://baroapp.kr/assets/og-image.png">
<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/assets/baro.css">
<style>
.ig{{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}}
.idea{{display:flex;flex-direction:column;gap:4px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px;text-decoration:none;color:var(--ink);transition:transform .15s,box-shadow .15s}}
.idea:hover{{transform:translateY(-2px);box-shadow:0 10px 24px rgba(15,35,71,.1)}}
.idea .no{{font-size:12px;font-weight:900;color:var(--mute)}}.idea b{{color:var(--navy);font-size:15px;line-height:1.4}}
.idea em{{font-style:normal;font-size:12px;color:var(--mute)}}.idea i{{font-style:normal;font-size:12px;font-weight:800;color:var(--navy);margin-top:auto}}
.tg{{align-self:flex-start;font-size:11px;font-weight:900;border-radius:999px;padding:1px 8px}}.tg.acoustic{{background:#e5f4e4}}.tg.folk{{background:#f9eeda}}.tg.hardrock{{background:#fbebeb}}.tg.edm{{background:#e7f1fb}}
@media(max-width:1000px){{.ig{{grid-template-columns:repeat(3,1fr)}}}}@media(max-width:600px){{.ig{{grid-template-columns:repeat(2,1fr)}}}}
</style>
<script type="application/ld+json">{ld}</script>
</head>
<body>
<div data-baro-header></div>
<main id="main">
<div class="apphead"><div class="wrap"><div class="crumb"><a href="/">바로앱</a> › <a href="/music/">AI 음악</a> › 주제·장르 100</div>
<h1>돈이 되는 AI 음악 주제·장르 100가지</h1>
<p>사람들이 '언제' 듣는지가 곧 검색어입니다. 10분야 100가지 주제에 어울리는 장르·빠르기·수익 통로를 붙였습니다. 누르면 GIP 뮤직 스튜디오가 그 주제로 10곡 초안을 바로 만듭니다. 가사는 꼭 직접 고쳐 쓰세요 — 그래야 저작권료를 기대할 수 있습니다.</p></div></div>
{html_secs}
<section><div class="wrap"><p class="notice">수익 통로는 그 주제가 주로 쓰이는 곳을 적은 것이며, 수익을 보장하지 않습니다. 같은 틀의 영상을 대량으로 찍어 올리면 유튜브 수익 창출에서 빠질 수 있으니 곡마다 제목·구성을 다르게 만드세요.</p></div></section>
<section class="soft"><div class="wrap" id="gipnext"></div></section>
<div data-baro-ad></div>
</main>
<div data-baro-footer></div>
<script src="/js/baro.js" data-root="/"></script>
<script>document.addEventListener("DOMContentLoaded",function(){{BARO.renderLinks(['creator','content','solo','kidsmoney','fingame','bizauto'],"music-ideas",document.getElementById("gipnext"))}});</script>
</body>
</html>
'''
import os; os.makedirs(SITE+'/music/ideas',exist_ok=True)
open(SITE+'/music/ideas/index.html','w').write(page); print("ideas",n)
