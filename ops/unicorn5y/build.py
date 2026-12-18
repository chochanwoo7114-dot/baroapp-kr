#!/usr/bin/env python3
"""GIP 32개 홈 — 검증·수익성·수익 모델 개선·CEO 실효성·개선 10×32·5년(월·분기·연) 수익 가정 모델·유니콘 로드맵.
모든 매출 숫자는 '가정 모델'(실적 아님). 2026-12 현재 결제(PG) 개통 전이라 실매출은 0원."""
import os, sys, json, io, contextlib, runpy, datetime, math, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); B = os.path.dirname(os.path.dirname(HERE)); ROOT = os.path.dirname(B)
OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
f = io.StringIO()
with contextlib.redirect_stdout(f): G = runpy.run_path(f'{B}/ops/marketing30/build.py')
H, REV, NAME, PROF, convert, pns, HOMEKEY, CROSS, SEG = G['H30'], G['REV'], G['NAME'], G['PROF'], G['convert'], G['pns'], G['HOMEKEY'], G['CROSS'], G['SEG']
K = {h[0]: h for h in H}
# ── 홈별 1년차 월별 곡선(가정 모델: products.py 와 같은 계산)
M1 = {h[0]: [0.0] * 12 for h in H}
for p in pns['P']:
    if p[0] in HOMEKEY:
        for i, v in enumerate(pns['monthly'](p)): M1[HOMEKEY[p[0]]][i] += v
PAY = json.loads(subprocess.check_output(['node', '-e', "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.GIPAX_PAY.groups))", f'{ROOT}/gipax-kr/pay/products.js']))
for g in PAY:
    if g['id'] not in ('law', 'tax', 'insa', 'baddon', 'jodal', 'safety'): continue
    for it in g['items']:
        net = round(it['price'] / 1.1) if g['id'] != 'law' else it['price']
        kind = '초저가단건' if net < 10000 else ('사업자구독' if net < 100000 else 'B2B중가')
        for i, v in enumerate(pns['monthly']((g['id'], it['name'], kind, 'one', net, '', ''))): M1[g['id']][i] += v
# ── 라이브 검증 결과
LC = json.load(open(f'{B}/ops/live-check/latest.json', encoding='utf-8'))
LIVE = {}
for s in LC.get('sites', LC.get('results', [])):
    OLD = ('/24', '빨간 박스', '데스크 줄 수')  # 2026-12-19 바뀐 기준(배너 32·박스 폐지)으로 지난 판정 제외
    fails = sorted(set(x for v in s.get('views', []) for x in v.get('fails', []) + v.get('errors', []) if not any(o in x for o in OLD)))
    LIVE[s['url']] = (not fails, fails)
def live_for(h):
    url = G['URL'][h[0]]
    for u, v in LIVE.items():
        if u.rstrip('/') == url.rstrip('/'): return v
    return (None, ['라이브 점검 목록에 없음'])
# ── 수익 모델 개선(홈 역할·상품 유형별)
def better_model(h):
    k, role, prod = h[0], h[5], h[7]
    if k in ('law', 'tax', 'insa', 'baddon', 'jodal', 'safety'):
        return ('서식 낱개 판매 중심', '연간 이용권 + 「작은 회사 올인원 이용권」 묶음(인사·세무·법률·받을돈·안전·조달) — 한 번 결제로 1년 반복 매출, 객단가 상승')
    if role == '무료 상품':
        return ('무료 이용 중심(직접 매출 작음)', '무료 결과 끝 짝꿍 홈 유료 상품 연결(내부 소개) + 물풍선 응원 + 동의받은 이메일 소식 → 다른 홈 매출로 회수')
    if role == '확장':
        return ('구축·대행 단건', '구축비 + 월 운영 구독(유지·업데이트)으로 바꿔 반복 매출, 업종별 표준 패키지로 제작 시간 단축')
    if role == '관문':
        return ('소개·안내 중심', 'GIP 패밀리 패스(통합 구독)와 올인원 이용권 판매 창구로, 목적 3문항 진단 결과에 맞는 묶음 제안')
    return ('단건·구독 혼합', '월 구독을 기본으로, 연간 결제(2개월 할인 효과)와 묶음 이용권을 함께 제시해 이탈을 줄임')
# ── CEO 실효성(5기준, 1~5점) — 평가 8기준에서 환산 + 분야 성격
def ceo_score(h):
    s = h[8]  # 수요,미끼,준비,객단가,반복,연결력,규제안전,운영가벼움
    biz = 1 if set(h[4]) & set('SBPM') else 0
    time_ = min(5, round((s[1] + s[7]) / 2 + biz * .5)); cost = min(5, round((s[0] + s[1]) / 2)); risk = min(5, 3 + biz + (1 if h[0] in ('law', 'tax', 'insa', 'baddon', 'jodal', 'safety', 'guard') else 0))
    sales = min(5, round((s[3] + s[5]) / 2 + (1 if h[0] in ('content', 'webstudio', 'news', 'agent', 'kbeauty', 'dub', 'jodal', 'policy') else 0)))
    easy = min(5, round((s[1] + s[2]) / 2))
    tot = time_ + cost + risk + sales + easy
    verdict = '실제 도움 큼' if tot >= 20 and biz else ('도움 됨' if tot >= 16 else '보완 필요')
    if not biz: verdict += '(개인·가정 대상 — CEO 직접 도움은 간접)'
    return [time_, cost, risk, sales, easy, tot, verdict]
# ── 개선 10가지(홈별)
def improve10(h):
    k, nm, free, prod, nx = h[0], h[2], h[6], h[7], h[9]
    conv = convert(k)[:2]; got = [c for c in CROSS if c['to_key'] == k][:1]
    seg = '·'.join(SEG[c] for c in h[4]); p1 = NAME[nx[0][0]]
    L = [('약점 보완', c) for c in conv]
    L += [('군단 아이디어', f"{got[0]['frm']} 제안 — {got[0]['idea']}: {got[0]['detail']}")] if got else [('군단 아이디어', f'{p1}와 공동 무료 진단 묶음')]
    L += [('무료 상품', f'「{free}」 결과를 저장·인쇄·공유 카드로 남기고, 결과 끝에 다음 단계 한 줄'),
          ('수익 모델', better_model(h)[1].split(' — ')[0] if ' — ' in better_model(h)[1] else better_model(h)[1]),
          ('CEO 시간', f'첫 화면 3분 안에 {seg} 손님이 결과 하나를 얻게 입력 칸 줄이기'),
          ('신뢰', '결과 옆에 근거·출처·기준일 표기, 전문 자격이 필요한 부분은 전문가 연결 안내'),
          ('재방문', '신고·점검·갱신 일정을 달력 파일(.ics)로 받고, 동의한 분께만 알림'),
          ('결제 전환', f'「{prod}」 가격·포함 내용·환불 기준을 결제 버튼 바로 위에 한 줄로'),
          ('홈앤드홈', f'짝꿍 홈 {p1} 연결 — {nx[0][1]}')]
    return L[:10]
# ── 5년 월별(가정 모델) 3가지 시나리오
START = datetime.date(2027, 1, 1)
SCN = {'보수': (0.30, [1.0, 1.6, 1.5, 1.4, 1.3]), '기본': (0.60, [1.0, 2.0, 1.8, 1.6, 1.4]), '공격': (1.00, [1.0, 2.8, 2.2, 1.8, 1.5])}
BUNDLE_UP = 0.12   # 올인원 이용권·연간 결제로 서식 6개 홈 매출 +12%(가정)
def series(k, scn):
    lvl, gr = SCN[scn]; base = [v * lvl for v in M1[k]]
    if k in ('law', 'tax', 'insa', 'baddon', 'jodal', 'safety'): base = [v * (1 + BUNDLE_UP * min(1, i / 6)) for i, v in enumerate(base)]
    base = [0, 0] + base[:10]  # 결제 개통·준비 2개월 반영
    out = list(base); last = base[-1]
    for y in range(1, 5):
        r = gr[y] ** (1 / 12)  # 월 성장률 = 연 성장 배수의 12제곱근
        for j in range(12): last *= r; out.append(last)
    return [round(x) for x in out]
EXTRA = {'물풍선 응원': lambda i: 0 if i < 3 else min(3_000_000, 50_000 * (i - 2)), '두들 머니 채널(광고·연결)': lambda i: 0 if i < 6 else min(8_000_000, 120_000 * (i - 5))}
SER = {s: {h[0]: series(h[0], s) for h in H} for s in SCN}
LEVEL = {'보수': .5, '기본': 1.0, '공격': 1.5}
for s in SCN:
    for nm, fn in EXTRA.items(): SER[s][nm] = [round(fn(i) * LEVEL[s]) for i in range(60)]
MONTHS = [(START.year + (START.month - 1 + i) // 12, (START.month - 1 + i) % 12 + 1) for i in range(60)]
TOT = {s: [sum(v[i] for v in SER[s].values()) for i in range(60)] for s in SCN}
YEAR = {s: [sum(TOT[s][y * 12:(y + 1) * 12]) for y in range(5)] for s in SCN}
ARR = {s: TOT[s][-1] * 12 for s in SCN}
# ── 엑셀
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
wb = Workbook(); NAV = PatternFill('solid', fgColor='0B192C'); thin = Side(style='thin', color='D5DAE1')
def sheet(title, head, rows, widths, first=False, num=False):
    ws = wb.active if first else wb.create_sheet(); ws.title = title
    ws.append(head)
    for c in ws[1]: c.font = Font(bold=True, color='FFFFFF'); c.fill = NAV; c.alignment = Alignment(wrap_text=True, vertical='center')
    for r in rows: ws.append(r)
    for i, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(i)].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical='top'); c.border = Border(top=thin, bottom=thin, left=thin, right=thin)
            if num and isinstance(c.value, (int, float)): c.number_format = '#,##0'
    ws.freeze_panes = 'B2'; return ws
sheet('0 읽는 법', ['항목', '내용'], [
    ['기준일', '2026-12-19'], ['실매출', '결제(PG) 개통 전 — 실제 매출 0원. 아래 모든 매출은 가정 모델입니다.'],
    ['1년차 바탕', 'ops/growth24/products.py 가정 모델(상품 유형별 월 판매량·구독 이탈률) + 결제 센터 상품. 부가세 별도 기준.'],
    ['시나리오', '보수 = 1년차 모델의 30%, 기본 60%, 공격 100%. 2~5년차 성장 배수(월 성장률 = 배수의 12제곱근, 1년차 마지막 달에서 이어 감): 보수 1.6·1.5·1.4·1.3 / 기본 2.0·1.8·1.6·1.4 / 공격 2.8·2.2·1.8·1.5'],
    ['반영한 개선', '서식 6개 홈 올인원 이용권·연간 결제 +12%(6개월에 걸쳐), 결제 개통·준비 2개월(1~2월 0원), 물풍선 응원·두들 머니 채널 수익(보수적 상한)'],
    ['쓰지 않은 것', '투자 유치 금액, 다른 회사 실적, 지어낸 이용자 수'],
    ['주의', '실적이 쌓이면 매월 실제 숫자로 바꿔 다시 계산합니다. 투자 권유가 아닙니다.']], [16, 110], first=True)
rows = []
for h in H:
    ok, fl = live_for(h)
    rows.append([h[2], G['URL'][h[0]], '통과' if ok else ('점검 필요' if ok is False else '—'), ' / '.join(sorted(set(fl)))[:300]])
sheet('1 32개 홈 검증', ['홈', '주소', '라이브 점검', '찾은 문제'], rows, [16, 44, 12, 90])
rows = [[i + 1, h[2], h[5], REV[h[0]]['n'], round(REV[h[0]]['year']), REV[h[0]]['top'] or '—', sum(h[8])] for i, h in enumerate(sorted(H, key=lambda h: -REV[h[0]]['year']))]
sheet('2 수익성 분석', ['순위', '홈', '역할', '유료 상품 수', '1년차 가정 매출(원, 모델 100%)', '가장 큰 상품', '평가(40점)'], rows, [6, 16, 10, 10, 22, 44, 10], num=True)
sheet('3 수익 모델 개선', ['홈', '지금 모델', '더 효율적인 모델(적용)'], [[h[2]] + list(better_model(h)) for h in H], [16, 26, 100])
sheet('4 CEO 실효성', ['홈', '시간 절약', '비용 절감', '법적 위험 줄임', '매출 기여', '쉬움', '합계(25)', '판정'], [[h[2]] + ceo_score(h) for h in H], [16, 10, 10, 12, 10, 8, 10, 40])
IMP = []
d = 0
for h in H:
    for j, (cat, txt) in enumerate(improve10(h)):
        IMP.append(dict(home=h[2], key=h[0], no=j + 1, cat=cat, text=txt, day=len(IMP) // 8 + 1))
sheet('5 개선 10×32', ['홈', '번호', '분야', '개선 내용', '적용 일차(협의회 하루 8건)'], [[x['home'], x['no'], x['cat'], x['text'], x['day']] for x in IMP], [16, 6, 12, 100, 14])
for s in SCN:
    hd = ['홈'] + [f'{y}-{m:02d}' for y, m in MONTHS]
    rows = [[NAME.get(k, k)] + v for k, v in SER[s].items()] + [['합계'] + TOT[s]]
    sheet(f'6 월별 {s}', hd, rows, [18] + [11] * 60, num=True)
Q = {s: [sum(TOT[s][q * 3:(q + 1) * 3]) for q in range(20)] for s in SCN}
sheet('7 분기별', ['분기'] + list(SCN), [[f'{2027 + q // 4}년 {q % 4 + 1}분기'] + [Q[s][q] for s in SCN] for q in range(20)], [16, 18, 18, 18], num=True)
sheet('8 연간', ['연도'] + [f'{s} 매출' for s in SCN] + [f'{s} 연말 월 매출×12(ARR)' for s in SCN],
      [[f'{2027 + y}년'] + [YEAR[s][y] for s in SCN] + [TOT[s][y * 12 + 11] * 12 for s in SCN] for y in range(5)], [10] + [18] * 6, num=True)
UNI = [('0 지금', '2026-12', '실매출 0원, 32개 홈·무료 상품·결제 센터 준비', '결제 개통(토스), 통신판매업 신고, 첫 유료 고객 10곳'),
       ('1 첫 매출', '2027 상반기', 'ARR 1~5억 원(가정)', '서식 6개 홈 올인원 이용권, 콘텐츠·웹스튜디오 구축 첫 계약, 실제 사례 5건(동의)'),
       ('2 시드·Pre-A', '2027 하반기', 'ARR 10억 원 안팎, 월 성장 10%+', 'TIPS·정책자금 준비, IR 10장, 재구매율·이탈률 기록'),
       ('3 시리즈 A', '2028', 'ARR 30~50억 원', 'B2B 라이선스(GIP Rail), 업종 AI 상담원·보안관 구독 확대, 지역 판매 파트너'),
       ('4 시리즈 B', '2029', 'ARR 150억 원 이상', '24개국 다국어 확장(뷰티수출·메디투어·다국어 영상), 기업 고객 단가 상향'),
       ('5 유니콘 후보', '2030~', 'ARR 1,000억 원 수준(기업가치 1조 원 = ARR 약 10배 가정)', '해외 매출 비중 확대, 인수합병, 데이터·AI 플랫폼으로 확장')]
sheet('9 유니콘 로드맵', ['단계', '시기(목표)', '기준 지표(가정)', '해야 할 일'], [list(u) for u in UNI] + [
    ['참고', '', f"5년차 연말 ARR(가정) — 보수 {ARR['보수']:,}원 · 기본 {ARR['기본']:,}원 · 공격 {ARR['공격']:,}원", '지금 32개 홈 상품만으로는 유니콘 기준(ARR 약 1,000억 원)에 못 미칩니다. B2B 라이선스·해외 확장·기업 고객 단가 상향·인수합병이 더해져야 합니다.']], [14, 14, 50, 80])
xl = os.path.join(OUT, 'GIP_32개홈_검증_수익성_CEO실효성_5년수익_유니콘로드맵_1219.xlsx'); wb.save(xl)
json.dump(IMP, open(os.path.join(B, 'ops', 'council', 'improve320.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
json.dump(dict(year=YEAR, arr=ARR), open(os.path.join(OUT, 'summary.json'), 'w', encoding='utf-8'), ensure_ascii=False)
print(xl); print({s: [f'{v/1e8:.1f}억' for v in YEAR[s]] for s in SCN}); print({s: f'{ARR[s]/1e8:.1f}억' for s in SCN}); print(len(IMP))
print([(h[2], ceo_score(h)[-1]) for h in H][:8])
