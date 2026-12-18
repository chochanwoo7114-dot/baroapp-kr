# 100일 마케팅 작전 1차 (2026-12-14 ~ 2027-03-23) 생성기
import os, sys, json, datetime as dt, html
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from strategy import H, COMMON, CONVERT
R = os.path.abspath(os.path.join(HERE, '..', '..'))
START = dt.date(2026, 12, 14)
HOMES = list(H.keys())
URL = {"GIP 지주": "https://globalinvestpartner.com/", "인텔코어": "https://intelcore.kr/", "큐렌즈": "https://intelcore.kr/qlens", "ALL-ACCESS": "https://chochanwoo7114-dot.github.io/gip-reserve/?p=ALL-ACCESS", "뉴스엔진": "https://newsengineai.com/", "바로앱": "https://baroapp.kr/", "핀게임": "https://www.fingame.kr/", "키즈머니": "https://kidsmoneyai.com/", "보조24": "https://bojo24.co.kr/", "정책자금": "https://policyfund.co.kr/", "나홀로사장": "https://intelcore.kr/solo/", "비즈오토": "https://bizauto.co.kr/", "GIP-AITX": "https://www.gipax.kr/", "에이전트빌드": "https://www.gipax.kr/agentbuild", "콘텐츠팩토리": "https://www.gipax.kr/content", "크리에이터스쿨": "https://www.gipax.kr/creator", "K-메디투어": "https://www.gipax.kr/meditour", "삶의 신호": "https://www.gipax.kr/lifesignal/", "뷰티수출관": "https://www.gipax.kr/kbeauty", "다국어 영상": "https://www.gipax.kr/dub", "맡김AI": "https://matgimai.com/", "GIP 보안관": "https://gipguard.kr/", "AI 웹스튜디오": "https://bizauto.co.kr/#webmall", "마이이북스토어": "https://chochanwoo7114-dot.github.io/gip-reserve/?p=마이이북스토어"}
PHASE = [(1, 30, "1단계 알리기", "32개 홈 각각의 '무료 상품'를 알린다 — 쇼츠·스레드·블로그로 첫 방문 만들기"),
         (31, 60, "2단계 참여시키기", "무료 진단·계산기 사용 → 사전 예약·문의로 연결, 첫 후기 주인공 모집"),
         (61, 90, "3단계 전환하기", "결제 개통 상품부터 판매 시작(미개통은 예약 우선권), 3/12 창간 30주년 대행사"),
         (91, 100, "4단계 평가·2차 준비", "100일 실적 집계 → 잘 된 홈·채널 2배, 안 된 것 원인 분석 → 2차 100일 설계")]
WEEK = ["패밀리 첫인사 주간", "연말 돈 정리 주간(지원금·정책자금·연말정산 안내)", "새해 계획 주간(1인 창업·AI 전환)", "국회일보 오픈 준비 주간", "어린이·가족 금융 주간(방학)",
        "중소기업 자동화 주간", "설 연휴 가족 주간(용돈·궁합·지원금)", "K-콘텐츠 수출 주간(뷰티·영상·메디투어)", "보안·신뢰 주간", "책·전자책 주간",
        "AI 비서·에이전트 주간", "창간 30주년 카운트다운 주간", "30주년 기념 주간(3/12)", "100일 평가 주간"]
MONTH = [("2026-12", "연말 결산·지원금 시즌 — 무료 조회·진단 도구 집중 노출"), ("2027-01", "새해 계획 — 1인 창업·AI 전환·국회일보 오픈"),
         ("2027-02", "설 연휴 가족 콘텐츠 + 중소기업 자동화"), ("2027-03", "창간 30주년(3/12) 대표작·예약 판매 + 100일 평가")]
ROLE = "공통 원칙: 가짜 숫자·후기 금지, '최초·최고·유일' 금지, 투자 관련 '투자 권유 아님', 유료 광고 금지, 결제 개통 전엔 사전 예약 센터로 연결."
rows = []
for i in range(100):
    d = START + dt.timedelta(days=i); n = i + 1
    h = HOMES[i % 24]; v = H[h]
    ph = next(p for p in PHASE if p[0] <= n <= p[1])
    rows.append({"day": n, "date": d.isoformat(), "wd": "월화수목금토일"[d.weekday()], "phase": ph[2], "week": WEEK[min(i // 7, 13)],
                 "home": h, "agent": v[0], "shorts": v[5][(i // 24) % 3], "threads": v[6], "system": v[3][(i // 24) % 10],
                 "url": URL.get(h, ""), "note": "창간 30주년 당일 — 대표 칼럼·대표작 공개" if d == dt.date(2027, 3, 12) else ""})
for r in rows:
    if r['note']:
        v = H['GIP 지주']; r.update(home='GIP 지주', agent=v[0], shorts='창간 30주년, 살아남는 자가 이긴다', threads=v[6], system=v[3][9], url=URL['GIP 지주'])
json.dump(rows, open(os.path.join(HERE, 'campaign100.json'), 'w'), ensure_ascii=False, indent=0)

md = ["# GIP 32개 홈 초격차 전략 + 100일 마케팅 작전 1차 (2026-12-14 ~ 2027-03-23)\n", "작성 2026-12-13 · 국회일보사(GIP) · 매일/주간/월간 실행은 예약 작업이 이 파일(ops/growth24/campaign100.json)을 읽어 진행합니다.\n",
      "## 1. 32개 홈 공통 진단\n### 공통 강점"] + ["- " + x for x in COMMON["강점"]] + ["### 공통 약점"] + ["- " + x for x in COMMON["약점"]] + \
     ["\n## 2. 약점 → 강점 전환 프로그램 (32곳 공통, '약점 전환 엔진')", "| 약점 | 전환 방법 | 상태 |", "|---|---|---|"] + ["| %s | %s | %s |" % c for c in CONVERT] + \
     ["\n## 3. 홈별 진단 · GIP 독자 시스템 10 · 신상품 · 전담 마케팅 에이전트", "독자 시스템은 GIP가 직접 만들 후보이며, 업계에 같은 것이 없는지는 출시 전에 다시 확인합니다. 매일 '벤처 성장 엔진 협의체'가 실제 기능으로 만들어 올립니다.\n"]
for h, v in H.items():
    md += ["### %s — %s" % (h, v[0]), "- 강점: " + " · ".join(v[1]), "- 약점: " + " · ".join(v[2]), "- 신상품: " + v[4], "- GIP 독자 시스템 10:"] + \
          ["  %d. %s" % (j + 1, x) for j, x in enumerate(v[3])] + ["- 쇼츠 제목 3: " + " / ".join(v[5]), "- 스레드 글: " + v[6], ""]
md += ["## 4. 32개 홈 강점으로 만든 새 상품 (결제 개통 후 판매, 그 전엔 사전 예약)"] + ["- %s → %s" % (h, v[4]) for h, v in H.items()]
md += ["\n## 5. 100일 작전 구조", ROLE, "", "### 단계"] + ["- %d~%d일차 %s: %s" % p for p in PHASE] + ["\n### 월간 전략"] + ["- %s: %s" % m for m in MONTH] + \
      ["\n### 주간 테마 (14주)"] + ["- %d주차: %s" % (i + 1, w) for i, w in enumerate(WEEK)] + \
      ["\n### 매일 실행 (기존 예약 작업에 연결)", "- 05:37 6시간 송출: 오늘 행의 '집중 홈'으로 06 블로그·12 쇼츠/스레드·18 검색 글·24 제휴 초안", "- 05:38 벤처 성장 엔진 협의체: 독자 시스템·강점을 실제 기능으로 올림", "- 07:13 일일 보고: 오늘 행 실행 여부 체크", "- 매주 월 13:41 판매 매뉴얼 주간 업데이트: 주간 테마 점검 + 매월 첫 월요일 월간 평가",
       "- 2027-03-24 100일 평가: 실적 집계 → 2차 100일 작전 생성",
       "\n### 측정 지표 (지어낸 목표치 없이 기준선부터)", "- 게시 수(채널별), 워드프레스 방문 수, 유튜브·스레드 조회 수(각 채널 통계에 보이는 값), 사전 예약 수·문의 메일 수(대표 기록), 매출(지팍스 매출기록)", "- 1~14일차에 기준선을 재고, 15일차에 홈별 목표를 정해 이 파일에 적습니다.",
       "\n## 6. 100일 일정표", "| 일차 | 날짜 | 요일 | 단계 | 주간 테마 | 집중 홈 | 전담 에이전트 | 쇼츠 제목 | 오늘 소개할 독자 시스템 | 비고 |", "|---|---|---|---|---|---|---|---|---|---|"]
md += ["| %(day)d | %(date)s | %(wd)s | %(phase)s | %(week)s | %(home)s | %(agent)s | %(shorts)s | %(system)s | %(note)s |" % r for r in rows]
open(os.path.join(HERE, 'GIP_초격차전략_100일작전_1차.md'), 'w').write('\n'.join(md))
print(len(rows), rows[88]['date'], rows[88]['home'])

# 웹 페이지
def e(x): return html.escape(str(x))
trs = ''.join('<tr><td>%d</td><td>%s(%s)</td><td>%s</td><td><a href="%s" target="_blank" rel="noopener">%s</a></td><td>%s</td><td>%s</td><td>%s</td></tr>' % (r['day'], e(r['date'][5:]), e(r['wd']), e(r['phase'][:3]), e(r['url']), e(r['home']), e(r['shorts']), e(r['system']), e(r['note'])) for r in rows)
cards = ''.join('<article><h3>%s</h3><p class="ag">%s</p><p><b>강점</b> %s</p><p><b>약점</b> %s</p><p><b>신상품</b> %s</p><ol>%s</ol></article>' % (e(h), e(v[0]), e(' · '.join(v[1])), e(' · '.join(v[2])), e(v[4]), ''.join('<li>%s</li>' % e(x) for x in v[3])) for h, v in H.items())
conv = ''.join('<tr><td>%s</td><td>%s</td><td>%s</td></tr>' % tuple(e(x) for x in c) for c in CONVERT)
page = """<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GIP 초격차 전략 · 100일 마케팅 작전 | 바로앱</title>
<meta name="description" content="GIP 32개 홈 장단점 진단, 약점→강점 전환, 홈별 독자 시스템 10, 신상품, 100일 마케팅 작전 일정"><link rel="canonical" href="https://baroapp.kr/growth24/100days/">
<style>*{box-sizing:border-box}body{margin:0;font-family:"Noto Sans KR",system-ui,sans-serif;color:#0f172a;background:#f5f7fb;word-break:keep-all}.hero{background:#0F2A4A;color:#fff;padding:44px 20px}.in{max-width:1080px;margin:0 auto}.hero small{color:#E8C76A;font-weight:900;letter-spacing:.12em}.hero h1{margin:10px 0;font-size:30px;line-height:1.35}.hero p{color:#d7e1ef;line-height:1.7;margin:0}
main{max-width:1080px;margin:0 auto;padding:16px}h2{margin:28px 0 10px;font-size:22px}table{width:100%;border-collapse:collapse;background:#fff;font-size:14px}td,th{border:1px solid #e2e8f0;padding:8px;text-align:left;vertical-align:top}th{background:#0F2A4A;color:#fff}.wrap{overflow-x:auto;border-radius:12px}
.ph{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.ph div{background:#fff;border:1px solid #dbe3ee;border-radius:14px;padding:14px}.ph b{color:#B45309}.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}article{background:#fff;border:1px solid #dbe3ee;border-radius:14px;padding:14px;font-size:14px;line-height:1.6;min-width:0}article h3{margin:0;font-size:17px;color:#0F2A4A}.ag{margin:2px 0 6px;color:#B45309;font-weight:800;font-size:13px}article ol{margin:6px 0 0;padding-left:20px}
@media(max-width:860px){.ph,.cards{grid-template-columns:1fr}.hero h1{font-size:24px}}</style></head><body>
<section class="hero"><div class="in"><small>GIP 32 HOMES · 100-DAY CAMPAIGN #1</small><h1>32개 홈 초격차 전략과<br>100일 마케팅 작전 (2026.12.14 ~ 2027.3.23)</h1><p>홈마다 강점·약점을 진단하고, 약점은 강점으로 바꾸는 프로그램을, 홈마다 GIP 독자 시스템 10가지를 정했습니다. 24명의 전담 마케팅 에이전트가 100일 일정표대로 매일 홍보하고, 100일 뒤 실적을 평가해 2차 작전을 시작합니다.</p></div></section>
<main><h2>4단계 작전</h2><div class="ph">""" + ''.join('<div><b>%d~%d일차</b><h3 style="margin:4px 0">%s</h3><p style="margin:0;font-size:14px;line-height:1.6">%s</p></div>' % (p[0], p[1], e(p[2]), e(p[3])) for p in PHASE) + """</div>
<h2>약점 → 강점 전환 프로그램 (32곳 공통)</h2><div class="wrap"><table><tr><th>약점</th><th>전환 방법</th><th>상태</th></tr>""" + conv + """</table></div>
<h2>홈별 진단 · GIP 독자 시스템 10 · 신상품</h2><p style="font-size:13.5px;color:#64748b">독자 시스템은 GIP가 직접 만들 후보입니다. 같은 것이 업계에 없는지는 출시 전에 다시 확인하며, 매일 에이전트 협의체가 실제 기능으로 올립니다.</p><div class="cards">""" + cards + """</div>
<h2>100일 일정표</h2><div class="wrap"><table><tr><th>일차</th><th>날짜</th><th>단계</th><th>집중 홈</th><th>쇼츠 제목</th><th>소개할 독자 시스템</th><th>비고</th></tr>""" + trs + """</table></div>
<p style="font-size:13px;color:#64748b;margin-top:16px">측정 지표는 지어낸 목표 없이 1~14일차 기준선을 먼저 재고 15일차에 홈별 목표를 정합니다. 투자 관련 콘텐츠는 투자 권유가 아닙니다.</p></main>
<script src="https://baroapp.kr/shared/gip-shared.js?v=26" defer></script></body></html>"""
os.makedirs(os.path.join(R, 'growth24', '100days'), exist_ok=True)
open(os.path.join(R, 'growth24', '100days', 'index.html'), 'w').write(page)
