#!/usr/bin/env python3
"""GIP 40개 홈 홈앤드홈 시너지 연결 로드맵 — 원형 5단(가운데 GIP 지주, 1단 손님을 모으는 홈, 2단 매출을 내는 홈). 내부 자료(파일로만 전달)."""
import math, json, os, sys, datetime
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from profiles import H30
H = [h for h in H30 if h[0] != 'fingame'] + [
 ("margin", 7, "남는장사", "gipax.kr/margin", "B", "전환", "납품대금 연동 계산·고정비 진단", "납품단가 연동 준비 패키지",
  [5, 5, 4, 3, 4, 5, 4, 4], [("together", "공동구매로 원가를 더 낮추기"), ("stock", "남는 재고는 현금으로"), ("tax", "원가 근거로 세무 정리")]),
 ("together", 32, "함께사요", "gipax.kr/together", "B", "무료 상품", "묶음 견적 요청서 만들기", "공동구매 묶음 견적(회원 수수료 0원)",
  [4, 4, 2, 2, 5, 5, 4, 3], [("margin", "원가 근거로 납품단가 지키기"), ("jodal", "공공 조달 판로도 함께"), ("stock", "남는 물량은 재고현금으로")]),
 ("stock", 33, "재고현금", "gipax.kr/stock", "B", "전환", "재고 보유 비용 계산", "기업 간 재고 처분(성사 8%)",
  [3, 4, 2, 3, 2, 4, 4, 3], [("margin", "서로사줘 회원사에 먼저"), ("export", "해외 판로로 넘기기"), ("baddon", "처분 대금 받을 돈 관리")]),
 ("halfday", 34, "반나절임원", "gipax.kr/halfday", "B", "확장", "임원 연봉과 반나절 비교", "월 4회 반나절 자문",
  [4, 3, 4, 5, 4, 4, 4, 2], [("policy", "재무 임원과 정책자금 준비"), ("ieum", "승계 준비를 함께"), ("ceoclass", "대표 공부로 이어 가기")]),
 ("export", 35, "수출길", "gipax.kr/export", "B", "도약", "수출 준비도 1분 진단", "영문 소개서·바이어 목록 30곳",
  [4, 4, 4, 4, 2, 4, 4, 3], [("dub", "영상을 그 나라 말로"), ("kbeauty", "화장품은 뷰티수출관"), ("news", "해외 진출 보도자료")]),
 ("review", 36, "평판도움", "gipax.kr/review", "S", "전환", "리뷰 답글 초안 만들기", "답글 대행 월 구독",
  [4, 5, 4, 2, 5, 4, 4, 4], [("content", "좋은 리뷰를 콘텐츠로"), ("agent", "문의는 밤낮상담원이"), ("webstudio", "홈페이지에 후기 정리")]),
 ("ieum", 37, "승계 이음", "gipax.kr/ieum", "B", "도약", "승계 준비 진단 10문항", "승계 준비 정밀 진단",
  [4, 4, 3, 4, 1, 3, 3, 3], [("bizauto", "인수합병은 기업승계 연결 센터"), ("tax", "승계 세금 일정"), ("law", "계약·지분 서식")]),
 ("calldesk", 39, "GIP 콜데스크", "gipax.kr/calldesk", "SB", "전환", "우리 회사 AI 상담원 바로 만들기", "웹 AI 상담원 월 19,000원",
  [5, 5, 4, 3, 5, 5, 4, 4], [("agent", "업종별 24시간 상담원과 함께"), ("webstudio", "홈페이지에 상담원 붙이기"), ("dub", "24개국 언어 안내 영상으로")]),
 ("ceoclass", 38, "사장님 공부방", "gipax.kr/ceoclass", "SB", "관문", "내 고민 4주 수업표", "사장님 공부방 회원",
  [3, 5, 4, 1, 5, 5, 5, 4], [("halfday", "배운 것을 전문가와 실행"), ("aitx", "회사 AI 전환으로"), ("margin", "원가 수업 뒤 단가 계산")]),
]
LEAPK = {'export', 'ieum', 'kbeauty', 'dub', 'meditour'}
H = [(h[:5] + ('도약',) + h[6:]) if h[0] in LEAPK else h for h in H]
EXTRA = [("hub", "ceoclass", "대표 공부부터 시작"), ("aitx", "margin", "AI 전환 뒤 원가 관리"), ("bizauto", "ieum", "기업승계 연결"),
         ("insa", "halfday", "인사 임원 반나절"), ("content", "review", "리뷰 답글 관리"), ("kbeauty", "export", "화장품 외 품목 수출"),
         ("jodal", "together", "공동구매로 원가 낮추기"), ("policy", "halfday", "재무 임원과 자금 준비"), ("baddon", "stock", "재고를 현금으로"),
         ("solo", "ceoclass", "1인 사장 공부방"), ("bizauto", "calldesk", "전화 응대까지 자동화"), ("solo", "calldesk", "혼자서도 전화 놓치지 않기"), ("agent", "calldesk", "상담원을 전화로 확장"), ("meditour", "calldesk", "외국인 환자 전화 응대"), ("hub", "academy", "창업을 준비하는 방문자"), ("insa", "safety", "직원 5명이 넘으면 안전 의무")]
K = {h[0]: h for h in H}; NAME = {h[0]: h[2] for h in H}
links = {}
for h in H:
    for n, r in h[9]:
        if n in K: links[(h[0], n)] = r
for a, b, r in EXTRA: links[(a, b)] = r
inb = {h[0]: 0 for h in H}
for a, b in links: inb[b] += 1
assert len(H) == 40, len(H)
# 5단 링: 가운데 지주 → 1단 관문 → 2단 무료 상품 → 3단 전환 → 4단 확장 → 5단 도약
ORDER = ['관문', '무료 상품', '전환', '확장', '도약']
RINGS = [[h for h in H if h[0] != 'hub' and h[5] == r] for r in ORDER]
W = Hh = 1400; cx = cy = 700; RR = [150, 260, 370, 480, 590]
pos = {'hub': (cx, cy, 0)}
for ri, ring in enumerate(RINGS):
    for i, h in enumerate(ring):
        a = -math.pi / 2 + 2 * math.pi * (i + .5 * (ri % 2)) / max(1, len(ring)); pos[h[0]] = (cx + RR[ri] * math.cos(a), cy + RR[ri] * math.sin(a), a)
inner = RINGS[0] + RINGS[1]; outer = RINGS[2] + RINGS[3] + RINGS[4]
COL = {'관문': '#0B192C', '무료 상품': '#0E7C66', '전환': '#1F4FD1', '확장': '#B4400A', '도약': '#C9A227'}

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
rings = ''.join(f'<circle cx="{cx}" cy="{cy}" r="{R}" class="rg"/>' for R in RR) + ''.join(f'<text x="24" y="{38 + 24 * n}" class="rl" text-anchor="start">{n + 1}단 {ORDER[n]} {len(RINGS[n])}곳</text>' for n in range(5)) + '<text x="24" y="158" class="rl" text-anchor="start">가운데 · GIP 지주</text>'
info = json.dumps({h[0]: dict(n=h[2], role=h[5], url=h[3], free=h[6], prod=h[7], score=sum(h[8]), inb=inb[h[0]],
    nx=[[NAME[b], r] for (a, b), r in sorted(links.items()) if a == h[0]], fr=[[NAME[a], r] for (a, b), r in sorted(links.items()) if b == h[0]]) for h in H}, ensure_ascii=False)
today = datetime.date(2026, 12, 20).isoformat()
htm = f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GIP 40개 홈 홈앤드홈 시너지 연결 로드맵 (원형 5단)</title>
<style>body{{margin:0;font-family:"Noto Sans KR","Apple SD Gothic Neo",system-ui,sans-serif;background:#F8F9FA;color:#0B192C}}main{{max-width:1320px;margin:0 auto;padding:24px 16px}}h1{{font-size:26px;margin:0 0 6px}}p.l{{color:#4A5668;margin:0 0 12px;line-height:1.6}}
.lg span{{display:inline-flex;align-items:center;gap:6px;margin-right:14px;font-size:14px}}.lg i{{width:12px;height:12px;border-radius:50%;display:inline-block}}
.wrap{{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:16px;align-items:start}}svg{{width:100%;height:auto;background:#fff;border:1px solid #D5DAE1;border-radius:14px}}
.rg{{fill:none;stroke:#E3E7ED;stroke-width:2;stroke-dasharray:6 6}}.rl{{font-size:15px;font-weight:700;fill:#6B7585}}
.e{{fill:none;stroke:#9AA6B8;stroke-width:1.1;opacity:.35}}.e.on{{stroke:#D4AF37;stroke-width:3;opacity:1}}.e.in{{stroke:#1F4FD1;stroke-width:2.4;opacity:.9}}.dim .n:not(.sel):not(.nb){{opacity:.35}}
.n text{{font-size:14px;font-weight:700;fill:#0B192C;paint-order:stroke;stroke:#fff;stroke-width:4px}}.n text.c{{fill:#fff;stroke:none;text-anchor:middle;font-size:16px}}.n{{cursor:pointer}}.n:focus{{outline:none}}.n:focus circle,.n:hover circle,.n.sel circle{{stroke:#D4AF37;stroke-width:5}}
aside{{background:#fff;border:1px solid #D5DAE1;border-radius:14px;padding:16px;position:sticky;top:12px}}aside h2{{margin:0 0 6px;font-size:20px}}aside li{{margin:5px 0;font-size:14px}}aside b{{font-size:14px}}small{{color:#4A5668}}
table{{width:100%;border-collapse:collapse;margin-top:22px;background:#fff;font-size:13.5px}}th,td{{border:1px solid #D5DAE1;padding:7px 9px;text-align:left;vertical-align:top}}th{{background:#0B192C;color:#fff}}
@media(max-width:900px){{.wrap{{grid-template-columns:1fr}}aside{{position:static}}}}</style></head><body><main>
<h1>GIP 40개 홈 홈앤드홈 시너지 연결 로드맵 — 원형 5단</h1>
<p class="l">가운데는 GIP 지주입니다. 안쪽부터 1단 관문(손님을 처음 맞는 홈) → 2단 무료 상품(써 보고 믿게 되는 홈) → 3단 전환(첫 구매가 일어나는 홈) → 4단 확장(반복 이용·회사 체계를 세우는 홈) → 5단 도약(해외·승계로 다음 단계를 여는 홈) 순서입니다. 원 크기는 다른 홈에서 받는 연결 수, 선은 '다음 홈' 연결입니다. 홈을 누르면 나가는 연결(금색)과 들어오는 연결(파랑)이 보입니다. (기준일 {today})</p>
<p class="lg">{''.join(f'<span><i style="background:{c}"></i>{r}</span>' for r, c in COL.items())}</p>
<div class="wrap"><svg id="mp" viewBox="0 0 {W} {Hh}" role="img" aria-label="40개 홈 원형 5단 시너지 연결 로드맵"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#9AA6B8"/></marker></defs>{rings}{edges}{nodes}</svg>
<aside id="info"><h2>홈을 눌러 보세요</h2><p><small>연결 {len(links)}개 · 홈 40곳 · 5단</small></p></aside></div>
<table><thead><tr><th>단</th><th>홈</th><th>역할</th><th>받는 연결</th><th>무료 상품</th><th>대표 상품</th><th>다음 홈</th></tr></thead><tbody>
{''.join(f'<tr><td>{"중심" if h[0]=="hub" else str(ORDER.index(h[5])+1)+"단"}</td><td>{h[2]}</td><td>{h[5]}</td><td>{inb[h[0]]}</td><td>{h[6]}</td><td>{h[7]}</td><td>{" · ".join(NAME[b] for (a,b) in sorted(links) if a==h[0])}</td></tr>' for h in [K["hub"]] + [x for r in RINGS for x in r])}
</tbody></table></main>
<script>const D={info};const box=document.getElementById('info'),svg=document.getElementById('mp');function show(k){{const d=D[k];svg.classList.add('dim');
document.querySelectorAll('.e').forEach(e=>{{e.classList.toggle('on',e.dataset.a===k);e.classList.toggle('in',e.dataset.b===k)}});
const nb=new Set();document.querySelectorAll('.e').forEach(e=>{{if(e.dataset.a===k)nb.add(e.dataset.b);if(e.dataset.b===k)nb.add(e.dataset.a)}});
document.querySelectorAll('.n').forEach(g=>{{g.classList.toggle('sel',g.dataset.k===k);g.classList.toggle('nb',nb.has(g.dataset.k))}});
box.innerHTML='<h2>'+d.n+'</h2><p><small>'+d.role+' · '+d.url+' · 받는 연결 '+d.inb+' · 평가 '+d.score+'/40</small></p><p><b>무료 상품</b><br>'+d.free+'</p><p><b>대표 상품</b><br>'+d.prod+'</p><p><b>다음 홈 (나가는 연결)</b></p><ol>'+d.nx.map(x=>'<li>'+x[0]+' — '+x[1]+'</li>').join('')+'</ol><p><b>들어오는 연결</b></p><ul>'+(d.fr.length?d.fr.map(x=>'<li>'+x[0]+' — '+x[1]+'</li>').join(''):'<li>없음</li>')+'</ul>';}}
document.querySelectorAll('.n').forEach(g=>{{g.addEventListener('click',()=>show(g.dataset.k));g.addEventListener('keydown',e=>{{if(e.key==='Enter'||e.key===' '){{e.preventDefault();show(g.dataset.k)}}}})}});</script></body></html>'''
out = os.path.join(HERE, 'out', 'GIP_40개홈_홈앤드홈_시너지연결로드맵_5단_1220.html'); open(out, 'w', encoding='utf-8').write(htm)
print(out, len(inner), len(outer), len(links))
