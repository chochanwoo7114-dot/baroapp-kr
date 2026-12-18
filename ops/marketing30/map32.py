#!/usr/bin/env python3
"""GIP 32개 홈 홈앤드홈 연결 맵 — 원형 2단(가운데 GIP 지주, 1단 손님을 모으는 홈, 2단 매출을 내는 홈). 내부 자료(파일로만 전달)."""
import math, json, os, sys, datetime
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from profiles import H30
H = list(H30) + [
 ("academy", 30, "AI 창업스쿨", "gipax.kr/academy", "S", "관문", "무료 창업 준비도 진단·온라인 설명회", "3개월·6개월·1년 창업 과정",
  [4, 4, 3, 4, 2, 5, 3, 3], [("solo", "창업 뒤 1인 사장 회원으로"), ("policy", "창업 자금·정부 지원 찾기"), ("tax", "사업자등록 뒤 첫 세금 신고")]),
 ("safety", 31, "안전도움", "gipax.kr/safety", "SB", "전환", "적용 진단·위험성평가 바로 만들기", "9대 조치 문서 세트·연간 이용권",
  [5, 5, 5, 1, 4, 4, 3, 4], [("insa", "안전교육 대상 직원 명부·근로계약은 인사도움"), ("law", "사고 뒤 필요한 법률 서식"), ("policy", "안전 설비 투자 지원 찾기")]),
]
# 새 두 홈으로 들어오는 연결(기존 홈에서)
EXTRA = [("hub", "academy", "창업을 준비하는 방문자"), ("solo", "academy", "창업 전 배우고 싶은 1인 사장"), ("policy", "academy", "자금 신청 전 사업계획 배우기"),
         ("insa", "safety", "직원 5명이 넘으면 안전 의무"), ("bizauto", "safety", "현장 자동화 전 위험성평가"), ("jodal", "safety", "공공 공사 입찰 전 안전 서류 점검")]
K = {h[0]: h for h in H}; NAME = {h[0]: h[2] for h in H}
links = {}
for h in H:
    for n, r in h[9]:
        if n in K: links[(h[0], n)] = r
for a, b, r in EXTRA: links[(a, b)] = r
inb = {h[0]: 0 for h in H}
for a, b in links: inb[b] += 1
assert len(H) == 32
# 링 배치: 가운데 지주, 1단 = 관문·무료 상품(손님을 모으는 홈), 2단 = 전환·확장(매출을 내는 홈)
inner = [h for h in H if h[0] != 'hub' and h[5] in ('관문', '무료 상품')]
outer = [h for h in H if h[5] in ('전환', '확장')]
W = Hh = 1200; cx = cy = 600; R1, R2 = 255, 480
pos = {'hub': (cx, cy, 0)}
for ring, R in ((inner, R1), (outer, R2)):
    for i, h in enumerate(ring):
        a = -math.pi / 2 + 2 * math.pi * i / len(ring); pos[h[0]] = (cx + R * math.cos(a), cy + R * math.sin(a), a)
COL = {'관문': '#0B192C', '무료 상품': '#0E7C66', '전환': '#1F4FD1', '확장': '#B4400A'}

def curve(a, b):
    x1, y1, _ = pos[a]; x2, y2, _ = pos[b]; mx, my = (x1 + x2) / 2, (y1 + y2) / 2
    qx, qy = mx + (cx - mx) * .35, my + (cy - my) * .35
    return f'M{x1:.0f},{y1:.0f} Q{qx:.0f},{qy:.0f} {x2:.0f},{y2:.0f}'

edges = ''.join(f'<path d="{curve(a, b)}" class="e" data-a="{a}" data-b="{b}" marker-end="url(#ar)"/>' for a, b in sorted(links))
def label(k):
    x, y, a = pos[k]; r = 14 + inb[k] * 2
    if k == 'hub': return f'<text x="{x:.0f}" y="{y + 6:.0f}" class="c">GIP 지주</text>'
    lx, ly = x + (r + 14) * math.cos(a), y + (r + 14) * math.sin(a) + 5
    anc = 'start' if math.cos(a) > .3 else 'end' if math.cos(a) < -.3 else 'middle'
    if anc == 'middle': ly += 6 if math.sin(a) > 0 else -2
    return f'<text x="{lx:.0f}" y="{ly:.0f}" text-anchor="{anc}">{NAME[k]}</text>'
nodes = ''.join(f'<g class="n" data-k="{h[0]}" tabindex="0" role="button" aria-label="{h[2]}"><circle cx="{pos[h[0]][0]:.0f}" cy="{pos[h[0]][1]:.0f}" r="{(46 if h[0] == "hub" else 14 + inb[h[0]] * 2)}" fill="{COL[h[5]]}"/>{label(h[0])}</g>' for h in H)
rings = (f'<circle cx="{cx}" cy="{cy}" r="{R1}" class="rg"/><circle cx="{cx}" cy="{cy}" r="{R2}" class="rg"/>'
         f'<text x="24" y="38" class="rl" text-anchor="start">안쪽 원 1단 · 손님을 모으는 홈 {len(inner)}곳</text><text x="24" y="62" class="rl" text-anchor="start">바깥 원 2단 · 매출을 내는 홈 {len(outer)}곳</text><text x="24" y="86" class="rl" text-anchor="start">가운데 · GIP 지주</text>')
info = json.dumps({h[0]: dict(n=h[2], role=h[5], url=h[3], free=h[6], prod=h[7], score=sum(h[8]), inb=inb[h[0]],
    nx=[[NAME[b], r] for (a, b), r in sorted(links.items()) if a == h[0]], fr=[[NAME[a], r] for (a, b), r in sorted(links.items()) if b == h[0]]) for h in H}, ensure_ascii=False)
today = datetime.date(2026, 12, 18).isoformat()
htm = f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GIP 32개 홈 홈앤드홈 연결 맵 (원형 2단)</title>
<style>body{{margin:0;font-family:"Noto Sans KR","Apple SD Gothic Neo",system-ui,sans-serif;background:#F8F9FA;color:#0B192C}}main{{max-width:1320px;margin:0 auto;padding:24px 16px}}h1{{font-size:26px;margin:0 0 6px}}p.l{{color:#4A5668;margin:0 0 12px;line-height:1.6}}
.lg span{{display:inline-flex;align-items:center;gap:6px;margin-right:14px;font-size:14px}}.lg i{{width:12px;height:12px;border-radius:50%;display:inline-block}}
.wrap{{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:16px;align-items:start}}svg{{width:100%;height:auto;background:#fff;border:1px solid #D5DAE1;border-radius:14px}}
.rg{{fill:none;stroke:#E3E7ED;stroke-width:2;stroke-dasharray:6 6}}.rl{{font-size:15px;font-weight:700;fill:#6B7585}}
.e{{fill:none;stroke:#9AA6B8;stroke-width:1.1;opacity:.35}}.e.on{{stroke:#D4AF37;stroke-width:3;opacity:1}}.e.in{{stroke:#1F4FD1;stroke-width:2.4;opacity:.9}}.dim .n:not(.sel):not(.nb){{opacity:.35}}
.n text{{font-size:14px;font-weight:700;fill:#0B192C;paint-order:stroke;stroke:#fff;stroke-width:4px}}.n text.c{{fill:#fff;stroke:none;text-anchor:middle;font-size:16px}}.n{{cursor:pointer}}.n:focus{{outline:none}}.n:focus circle,.n:hover circle,.n.sel circle{{stroke:#D4AF37;stroke-width:5}}
aside{{background:#fff;border:1px solid #D5DAE1;border-radius:14px;padding:16px;position:sticky;top:12px}}aside h2{{margin:0 0 6px;font-size:20px}}aside li{{margin:5px 0;font-size:14px}}aside b{{font-size:14px}}small{{color:#4A5668}}
table{{width:100%;border-collapse:collapse;margin-top:22px;background:#fff;font-size:13.5px}}th,td{{border:1px solid #D5DAE1;padding:7px 9px;text-align:left;vertical-align:top}}th{{background:#0B192C;color:#fff}}
@media(max-width:900px){{.wrap{{grid-template-columns:1fr}}aside{{position:static}}}}</style></head><body><main>
<h1>GIP 32개 홈 홈앤드홈 연결 맵 — 원형 2단</h1>
<p class="l">가운데는 GIP 지주, 1단(안쪽)은 무료 도구로 손님을 모으는 홈, 2단(바깥)은 상품으로 매출을 내는 홈입니다. 원 크기는 다른 홈에서 받는 연결 수, 선은 '다음 홈' 연결입니다. 홈을 누르면 나가는 연결(금색)과 들어오는 연결(파랑)이 보입니다. (기준일 {today})</p>
<p class="lg">{''.join(f'<span><i style="background:{c}"></i>{r}</span>' for r, c in COL.items())}</p>
<div class="wrap"><svg id="mp" viewBox="0 0 {W} {Hh}" role="img" aria-label="32개 홈 원형 2단 연결 맵"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#9AA6B8"/></marker></defs>{rings}{edges}{nodes}</svg>
<aside id="info"><h2>홈을 눌러 보세요</h2><p><small>연결 {len(links)}개 · 1단 {len(inner)}곳 · 2단 {len(outer)}곳 · 지주 1곳</small></p></aside></div>
<table><thead><tr><th>단</th><th>홈</th><th>역할</th><th>받는 연결</th><th>무료 상품</th><th>대표 상품</th><th>다음 홈</th></tr></thead><tbody>
{''.join(f'<tr><td>{"중심" if h[0]=="hub" else ("1단" if h in inner else "2단")}</td><td>{h[2]}</td><td>{h[5]}</td><td>{inb[h[0]]}</td><td>{h[6]}</td><td>{h[7]}</td><td>{" · ".join(NAME[b] for (a,b) in sorted(links) if a==h[0])}</td></tr>' for h in [K["hub"]] + inner + outer)}
</tbody></table></main>
<script>const D={info};const box=document.getElementById('info'),svg=document.getElementById('mp');function show(k){{const d=D[k];svg.classList.add('dim');
document.querySelectorAll('.e').forEach(e=>{{e.classList.toggle('on',e.dataset.a===k);e.classList.toggle('in',e.dataset.b===k)}});
const nb=new Set();document.querySelectorAll('.e').forEach(e=>{{if(e.dataset.a===k)nb.add(e.dataset.b);if(e.dataset.b===k)nb.add(e.dataset.a)}});
document.querySelectorAll('.n').forEach(g=>{{g.classList.toggle('sel',g.dataset.k===k);g.classList.toggle('nb',nb.has(g.dataset.k))}});
box.innerHTML='<h2>'+d.n+'</h2><p><small>'+d.role+' · '+d.url+' · 받는 연결 '+d.inb+' · 평가 '+d.score+'/40</small></p><p><b>무료 상품</b><br>'+d.free+'</p><p><b>대표 상품</b><br>'+d.prod+'</p><p><b>다음 홈 (나가는 연결)</b></p><ol>'+d.nx.map(x=>'<li>'+x[0]+' — '+x[1]+'</li>').join('')+'</ol><p><b>들어오는 연결</b></p><ul>'+(d.fr.length?d.fr.map(x=>'<li>'+x[0]+' — '+x[1]+'</li>').join(''):'<li>없음</li>')+'</ul>';}}
document.querySelectorAll('.n').forEach(g=>{{g.addEventListener('click',()=>show(g.dataset.k));g.addEventListener('keydown',e=>{{if(e.key==='Enter'||e.key===' '){{e.preventDefault();show(g.dataset.k)}}}})}});</script></body></html>'''
out = os.path.join(HERE, 'out', 'GIP_32개홈_홈앤드홈_연결맵_원형2단_1218.html'); open(out, 'w', encoding='utf-8').write(htm)
print(out, len(inner), len(outer), len(links))
