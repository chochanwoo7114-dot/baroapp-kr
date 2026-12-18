#!/usr/bin/env python3
"""GIP 32개 홈 평가·시너지·연결 맵·수익성 순위·장단점 전환·홈별 마케팅 100 전략·기발한 아이디어 10×10 실행표 생성.
사용: python3 ops/marketing30/build.py  (GIP_ROOT 기본 /home/claude) → ops/marketing30/plan30.json + out/ 파일"""
import os, sys, json, re, math, datetime, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from profiles import CRIT, SEG, H30, NEW6, NEW6_CONVERT
ROOT = os.environ.get('GIP_ROOT', '/home/claude'); B = f'{ROOT}/baroapp-kr'
OUT = os.environ.get('OUT', f'{HERE}/out'); os.makedirs(OUT, exist_ok=True)
K = {h[0]: h for h in H30}; NAME = {h[0]: h[2] for h in H30}
sh = open(f'{B}/shared/gip-shared.js', encoding='utf-8').read(); j = sh.index('var FAM = '); FAM = json.loads(sh[j + 10:sh.index('];', j) + 1])
URL = {h[0]: FAM[h[1]][0] for h in H30}
# 기존 24개 홈 분석(strategy.py) + 신규 6
src = open(f'{B}/ops/growth24/strategy.py', encoding='utf-8').read(); ns = {}; exec(src.split('\ndef ')[0], ns); SH = ns['H']; CONV = ns['CONVERT']
ALIAS = {'키즈머니': '용돈학교', '비즈오토': '일손덜기', 'GIP-AITX': '일터새단장', '에이전트빌드': '밤낮상담원', '콘텐츠팩토리': '콘텐츠방앗간', '크리에이터스쿨': '경력 책방', '맡김AI': '맡김', 'ALL-ACCESS': '통합 구독'}
PROF = {}
for hk, v in SH.items():
    nm = ALIAS.get(hk, hk); key = next(h[0] for h in H30 if h[2] == nm)
    PROF[key] = dict(agent=v[0], strong=v[1], weak=v[2], systems=v[3], new=v[4], shorts=v[5], thread=v[6])
for nm, (st, wk) in NEW6.items():
    key = next(h[0] for h in H30 if h[2] == nm); h = K[key]
    PROF[key] = dict(agent=f'MK-{h[1]+1:02d} {nm}', strong=st, weak=wk, systems=[], new=h[7], shorts=[f'{h[6]}, 무료로 해 보세요'], thread='')
fix = lambda t: re.sub(r'(?<!\d)24(곳|개 홈|개 패밀리|개 홈페이지)', r'32\1', str(t))
# ── 1) 평가
EVAL = []
for h in H30:
    sc = h[8]; EVAL.append(dict(key=h[0], name=h[2], seg=''.join(h[4]), role=h[5], scores=sc, total=sum(sc)))
# ── 2) 시너지(고객군 공유·직접 연결·역할 보완)
ROLE_ORDER = {'관문': 0, '무료 상품': 1, '전환': 2, '확장': 3}
links = {(a[0], n) for a in H30 for n, _ in a[9]}
pairs = []
for i, a in enumerate(H30):
    for b in H30[i + 1:]:
        shared = set(a[4]) & set(b[4]); lk = ((a[0], b[0]) in links) + ((b[0], a[0]) in links)
        comp = 1 if ROLE_ORDER[a[5]] != ROLE_ORDER[b[5]] else 0
        s = len(shared) * 2 + lk * 3 + comp
        if s >= 5: pairs.append(dict(a=a[2], b=b[2], score=s, shared='·'.join(SEG[c] for c in sorted(shared)), linked=lk, why=next((r for n, r in a[9] if n == b[0]), None) or next((r for n, r in b[9] if n == a[0]), '') ))
pairs.sort(key=lambda x: -x['score'])
inbound = {h[0]: 0 for h in H30}
for a, b in links: inbound[b] += 1
# ── 3) 수익성(products.py 와 같은 가정 모델)
psrc = open(f'{B}/ops/growth24/products.py', encoding='utf-8').read(); pns = {}
exec(psrc[:psrc.index('def ready')] + psrc[psrc.index('def ready'):psrc.index('\n', psrc.index('return [round(x) for x in out]')) + 1], pns)
HOMEKEY = {'GIP 지주': 'hub', '인텔코어': 'intelcore', '큐렌즈': 'qlens', 'ALL-ACCESS': 'allaccess', '뉴스엔진': 'news', '마이이북스토어': 'ebook', '바로앱': 'baro', '핀게임': 'fingame', '키즈머니': 'kids', '보조24': 'bojo24', '정책자금': 'policy', '나홀로사장': 'solo', '비즈오토': 'bizauto', 'GIP-AITX': 'aitx', '에이전트빌드': 'agent', '콘텐츠팩토리': 'content', '크리에이터스쿨': 'creator', 'K-메디투어': 'meditour', '삶의 신호': 'lifesignal', '뷰티수출관': 'kbeauty', '다국어 영상': 'dub', '맡김AI': 'matgim', 'GIP 보안관': 'guard', 'AI 웹스튜디오': 'webstudio'}
REV = {h[0]: dict(year=0, n=0, top='', topv=0) for h in H30}
def addrev(key, p):
    m = pns['monthly'](p); y = sum(m); r = REV[key]; r['year'] += y; r['n'] += 1
    if y > r['topv']: r['topv'], r['top'] = y, p[1]
for p in pns['P']:
    if p[0] in HOMEKEY: addrev(HOMEKEY[p[0]], p)
PAY = json.loads(subprocess.check_output(['node', '-e', "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.GIPAX_PAY.groups))", f'{ROOT}/gipax-kr/pay/products.js']))
PAYKEY = {'law': 'law', 'tax': 'tax', 'insa': 'insa', 'baddon': 'baddon', 'jodal': 'jodal', 'safety': 'safety'}
for g in PAY:
    if g['id'] not in PAYKEY: continue
    for it in g['items']:
        net = round(it['price'] / 1.1) if g['id'] != 'law' else it['price']
        kind = '초저가단건' if net < 10000 else ('사업자구독' if net < 100000 else 'B2B중가')
        addrev(g['id'], (g['id'], it['name'], kind, 'one', net, '', ''))
RANK = sorted(H30, key=lambda h: -REV[h[0]]['year'])
# ── 4) 장단점 → 전환
CONV_COMMON = [(a, b) for a, b, _ in CONV]
def convert(key):
    nm = NAME[key]
    if nm in NEW6_CONVERT: return NEW6_CONVERT[nm]
    out = []
    for w in PROF[key]['weak']:
        hit = next((b for a, b in CONV_COMMON if any(t in w for t in re.split(r'[ ·]', a) if len(t) > 1)), None)
        if hit: out.append(f'{w} → {hit}')
        elif '무거' in w or 'KB' in w: out.append(f'{w} → 안 쓰는 코드·큰 이미지 정리로 휴대폰 첫 화면 가볍게')
        elif '어려' in w or '용어' in w: out.append(f'{w} → 첫 화면 어려운 말 3개를 쉬운 말 풀이 카드로, 처음 온 분용 1분 안내')
        elif '가격' in w: out.append(f'{w} → 대표 상품 가격·포함 내용을 첫 화면 한 줄로 공개')
        elif '후기' in w or '사례' in w: out.append(f'{w} → 동의받은 실제 이용 사례만 사례 카드로(지어낸 후기 금지)')
        elif '많' in w or '길을' in w: out.append(f'{w} → 목적 3문항으로 필요한 상자만 먼저 보이게')
        else: out.append(f'{w} → {PROF[key]["strong"][0]} 강점을 첫 화면에 앞세워 약점을 덮음')
    return out
# ── 5) 홈별 마케팅 100 전략
S100 = json.load(open(f'{B}/ops/marketing24/strategies100.json', encoding='utf-8'))
CH = ['스레드', '인스타그램', '유튜브 쇼츠', 'INTELCORE 블로그', '데일리머니 지면', '페이스북', '당근 비즈프로필', '카카오톡 공유', '틱톡', '경제투데이 지면']
MET = {'A': '무료 도구 시작 수', 'B': '무료 결과 완료 수', 'C': '7일 안 재방문', 'D': '다른 홈으로 넘어간 클릭', 'E': '상담·문의 수', 'F': '게시 수·조회·저장', 'G': 'QR·오프라인 유입', 'H': '해외 방문·번역 사용', 'I': '사전 예약·결제', 'J': '제휴·단체 문의'}
def apply(h, cat, i, text):
    key, nm, free, prod, nx = h[0], h[2], h[6], h[7], h[9]
    pn, pr = NAME[nx[i % 3][0]], nx[i % 3][1]; seg = '·'.join(SEG[c] for c in h[4]); ch = CH[i]
    core = fix(text).rstrip('.')
    V = {'A': [f'첫 줄 예: "{free}, 무료로 바로" — {seg} 손님 기준 문장', f'첫 화면 버튼 1개: {free}', f'첫 화면 아래 다음 단계: {prod} 한 줄 소개'],
         'B': [f'무료 상품 = {free}, 결과를 저장·공유 카드로', f'무료 결과 끝에 {prod} 안내(권유 아닌 안내)', f'무료 결과 끝에 {pn} 연결 — {pr}'],
         'C': [f'{free} 결과를 달력(.ics)·기기 저장으로 남김', f'{ch} 알림 문구로 다시 부름', f'다음 방문 때 이어 하기 버튼'],
         'D': [f'짝꿍 홈 {pn}: {pr}', f'결과 화면 끝 버튼 → {pn}', f'{pn}와 공동 무료 진단 묶음'],
         'E': ['근거·출처·기준일을 결과 옆에', '대표 40년 기자 편집 기준 한 줄', '동의받은 실제 사례만 사례 카드로'],
         'F': [f'{ch}: {free} 30초 시연 + "더 자세한 기사는 thedailymoney.com에서 확인"', f'{ch}: {seg} 고민 하나 → {nm} 해결 한 장', f'{ch}: 짝꿍 {pn} 함께 소개'],
         'G': [f'{seg} 모이는 곳(상가·협회·학교) QR 한 장', '당근 비즈프로필 소식으로 무료 안내', '오프라인 설명회 자료 한 장(무료 배포만)'],
         'H': ['영어·일본어·중국어 핵심 한 장', '해외 방문자는 한류지금·다국어 영상과 연결', '국가별 첫 화면 버튼'],
         'I': [f'{prod} 가격·포함 내용 한 줄 공개', '결제 개통 전 사전 예약 버튼(우선권 안내)', '부가세·환불 기준을 가격 옆에'],
         'J': [f'{seg} 단체(협회·조합·학교)에 단체 이용 제안 — 수수료 없는 소개', f'{pn}와 공동 제안서', '제휴 문의 02-783-7373 안내']}[cat]
    return f'{nm} — {core}: {V[i % len(V)]}'
PLAN = {}
for h in H30:
    rows = []
    for n, (cat, cname, text) in enumerate(S100):
        i = n % 10
        rows.append(dict(no=n + 1, cat=f'{cat} {fix(cname)}', strategy=fix(text), apply=apply(h, cat, i, text), channel=CH[i] if cat in 'FC' else ('홈페이지' if cat in 'ABDEI' else ('오프라인' if cat == 'G' else ('다국어 페이지' if cat == 'H' else '제휴 메일·전화'))), metric=MET[cat], week='ABCDEFGHIJ'.index(cat) + 1))
    PLAN[h[0]] = rows
# ── 6) 기발한 아이디어 10 × 실행 10
IDEAS = [
 ("GIP 여권 스탬프 투어", "32곳 중 3곳을 써 보면 '나의 GIP 여권' 카드가 완성되는 놀이", ["여권 카드 디자인(홈 마크 32개)", "{nm} 도장 조건 정하기: {free} 완료", "도장 찍는 화면을 {nm} 결과 끝에 붙이기", "다음 도장 추천: {p1}", "완성 카드 이미지 저장·공유 버튼", "스레드에 '여권 첫 도장' 안내", "쇼츠 '3곳 돌면 생기는 일'", "완성자에게 줄 혜택은 결제 개통 후 공지(약속 금지)", "도장 수 기록(기기 안에만 저장)", "주간 회의에서 도장 많은 경로 점검"]),
 ("30초 직설 처방전", "40년 경제 기자 대표가 {seg}의 고민 하나를 30초로 처방", ["{nm} 손님이 자주 묻는 고민 10개 뽑기", "처방 대본 30초×10편(과장·보장 금지)", "썸네일 먼저: 훅 문구 2줄", "대표 사진 인트로 3초", "쇼츠 제작·자막 2줄 이내", "끝 화면에 {nm} {free} 안내", "데일리머니 칼럼 한 단락과 연결", "유튜브·틱톡·인스타 예약 송출", "댓글 질문은 초안만 만들어 대표 승인", "조회·저장 높은 처방을 다음 주 반복"]),
 ("내 돈 새는 곳 찾기 7일 챌린지", "7일 동안 하루 한 곳씩 돈 새는 곳을 막는 챌린지", ["7일 과제표에 {nm} 하루 배정: {free}", "1일차~7일차 홈 순서 정하기({nm}→{p1}→{p2})", "챌린지 시작 카드(카톡 공유용)", "하루 과제 알림 달력 파일", "완료 체크 화면(기기 안 저장)", "참여 안내 스레드 7편", "중간 점검 쇼츠 '3일차 해 보니'", "끝난 사람에게 다음 챌린지 안내", "참여 수는 실제 기록만 공개", "다음 달 주제 바꿔 재가동"]),
 ("사장님 비상 버튼", "일이 터졌을 때 바로 맞는 홈으로 가는 QR 카드", ["{nm}가 해결하는 비상 상황 3가지 정리", "상황별 첫 30분 할 일 카드", "QR 카드 디자인(가게·사무실 부착용)", "QR → {nm} 해당 도구로 바로 연결", "당근 비즈프로필에 카드 게시", "상인회·협회에 무료 배포 제안", "비상 상황 쇼츠 3편", "카드 받은 곳 기록(동의받은 곳만)", "QR 유입 수 주간 확인", "상황 카드 분기마다 갱신"]),
 ("오늘의 숫자 하나", "공식 통계 숫자 하나로 {nm}의 쓸모를 보여 주는 카드", ["{nm} 관련 공식 통계 출처 10개 목록", "숫자 하나+출처+기준일 카드 틀", "숫자 → '그래서 나는?' 한 줄 → {free}", "스레드·인스타 카드 송출", "INTELCORE 블로그 짧은 해설", "쇼츠 '숫자 하나로 보는 오늘'", "출처 링크 크로스체크", "틀린 숫자 발견 시 즉시 정정 공지", "반응 좋은 숫자 주제 기록", "월말 '이달의 숫자 10' 묶음"]),
 ("홈앤드홈 릴레이", "{nm}와 짝꿍 홈 {p1}이 서로 손님을 넘기는 주간 릴레이", ["짝꿍 홈 확정: {p1}({r1})", "두 홈 결과 화면에 서로 연결 버튼", "릴레이 주제 1주 1개", "두 홈 공동 스레드 글", "공동 쇼츠 '같이 쓰면 이렇게'", "공동 무료 진단 묶음 안내", "넘어간 클릭 수 기록", "릴레이 짝꿍 매주 순환({p2})", "잘 된 짝꿍은 묶음 상품 후보로", "분기 결산(실제 기록만)"]),
 ("먼저 해 드립니다", "무료 진단 결과를 깔끔한 한 장 리포트로 먼저 드림", ["{free} 결과 한 장 리포트 틀", "인쇄·PDF 저장 버튼", "리포트 끝에 {prod} 소개(권유 아닌 안내)", "이메일 받기는 본인 동의 체크 후에만", "리포트 견본을 상품 상자에 공개", "리포트 공유 카드", "쇼츠 '무료 리포트 받아 보기'", "받은 분 다음 단계 안내 메일 초안(대표 승인)", "리포트 완료 수 기록", "리포트 항목 월 1회 개선"]),
 ("기사형 실제 사례", "동의받은 실제 이용 사례를 데일리머니 지면에 소개", ["{nm} 이용자 인터뷰 동의서 양식", "사례 질문 10개", "사례 기사 초안(광고 표기)", "사진·실명은 동의 범위만", "데일리머니·경제투데이 게재", "기사 → {nm} 링크", "사례 카드 3장 SNS", "사례 쇼츠 1편", "사례 페이지에 기준일 표기", "분기마다 새 사례로 교체"]),
 ("AI 비서가 추천하는 홈", "ChatGPT·Claude·Gemini가 {nm}를 정확히 소개하도록", ["llms.txt에 {nm} 소개 3줄 갱신", "자주 묻는 질문 10개 구조화", "공식 근거·기준일 표기", "검색 설명·공유 이미지 점검", "AI에게 '{seg}용 무료 도구' 질문해 노출 확인", "빠진 설명 보완", "다른 홈과 연결 문장 추가({p1})", "월 1회 AI 노출 점검 기록", "잘못 소개되면 정정 문서 공개", "AI 비서 사용자용 안내 카드"]),
 ("24개국 한 장 안내", "해외 방문자용 현지어 한 장 안내", ["{nm} 핵심 한 장 문구(한국어)", "영어·일본어·중국어 번역", "번역 검수(오역·과장 점검)", "현지어 안내 페이지 공개", "한류지금·다국어 영상과 연결", "해외용 쇼츠 자막", "국가별 첫 화면 버튼", "해외 방문 기록 주간 확인", "반응 좋은 나라 언어 추가", "분기마다 문구 갱신"]),
]
START = datetime.date(2026, 12, 18)
ACT = {}
for h in H30:
    nx = h[9]; v = dict(nm=h[2], free=h[6], prod=h[7], seg='·'.join(SEG[c] for c in h[4]), p1=NAME[nx[0][0]], r1=nx[0][1], p2=NAME[nx[1][0]])
    rows = []
    for a, (title, desc, steps) in enumerate(IDEAS):
        for b, st in enumerate(steps):
            d = START + datetime.timedelta(days=a * 10 + b)
            rows.append(dict(day=a * 10 + b + 1, date=d.isoformat(), idea=title, action=st.format(**v)))
    ACT[h[0]] = rows
# ── 7) 군단 아이디어 교환: 각 홈 담당 에이전트가 짝꿍 홈 3곳에 아이디어 1개씩 제안 → 받는 홈 에이전트가 실행표에 넣어 적용
XT = [("공동 무료 진단 묶음", "「{af}」({a}) + 「{bf}」({b}) — 한 번에 해 보는 묶음 버튼을 두 홈 결과 화면에 붙인다"),
      ("결과 화면 다음 단계 카드", "{a} 결과 화면 끝에 '이어서 {b}' 카드 — {r}"),
      ("공동 쇼츠 '같이 쓰면 이렇게'", "{a} → {b} 순서 30초 시연 쇼츠(썸네일 먼저, 과장 금지)"),
      ("공동 스레드 주 1회", "매주 한 번 {seg} 고민 하나에 {a}·{b} 두 홈이 나눠 답하는 스레드 연재"),
      ("묶음 이용권 제안", "「{ap}」 + 「{bp}」 묶음 이용권 구성안(가격은 대표 승인 후 공개)"),
      ("상호 FAQ 연결", "두 홈({a}·{b}) 자주 묻는 질문에 서로의 답을 한 줄씩 연결"),
      ("고객 여정 한 장", "{seg} 손님이 {a} → {b} 순서로 가는 길을 한 장 그림으로 두 홈에 게시"),
      ("공동 체크리스트 PDF", "{a}·{b} 함께 쓰는 '오늘 할 일 체크리스트' 한 장(무료 상품)"),
      ("본문 추천 카드 교환", "패밀리 배너와 별도로 본문 중간에 서로의 무료 상품 추천 카드 1개씩({a} ↔ {b})"),
      ("공동 사례 기사", "동의받은 실제 이용 사례 1건을 {a}·{b} 두 홈 이야기로 데일리머니에 소개(광고 표기)")]
PAIRS = [(h, n, r) for h in H30 for n, r in h[9] if n in K]
got = {h[0]: sum(1 for _, n, _ in PAIRS if n == h[0]) for h in H30}
have = {(a[0], n) for a, n, _ in PAIRS}
for b in H30:  # 받는 아이디어가 3개 미만인 홈은 같은 고객군 홈이 추가로 제안
    for a in sorted(H30, key=lambda x: -len(set(x[4]) & set(b[4]))):
        if got[b[0]] >= 3: break
        if a[0] == b[0] or (a[0], b[0]) in have or not (set(a[4]) & set(b[4])): continue
        PAIRS.append((a, b[0], '같은 고객군(' + '·'.join(SEG[c] for c in sorted(set(a[4]) & set(b[4]))) + ')을 함께 맞이'))
        have.add((a[0], b[0])); got[b[0]] += 1
CROSS = []
for ci, (h, n, r) in enumerate(PAIRS):
    b = K[n]; t, d = XT[ci % len(XT)]
    CROSS.append(dict(no=ci + 1, frm=f'MK-{h[1] + 1:02d} {h[2]}', to=f'MK-{b[1] + 1:02d} {b[2]}', to_key=b[0], idea=t,
                      detail=d.format(a=h[2], b=b[2], af=h[6], bf=b[6], ap=h[7], bp=b[7], r=r, seg='·'.join(SEG[c] for c in h[4])),
                      day=ci // 3 + 1, date=(datetime.date(2026, 12, 18) + datetime.timedelta(days=ci // 3)).isoformat()))
WORKFLOW = [
 ("매일 06:47", "마케팅 아침 회의(MK-01~32)", "32개 홈 담당 에이전트가 오늘 실행표(plan30.json 의 day) 1개씩 카드·스레드·쇼츠 문구로", "ops/marketing24/today_MMDD.json → shared/mk_today.js", "예약 작업(자동)"),
 ("매일 06:47", "군단 아이디어 교환", "plan30.json 의 cross 중 오늘 일차 3건 — 제안 에이전트가 낸 아이디어를 받는 에이전트가 자기 홈에 적용(홈페이지 작은 수정은 하루 3건 한도, 나머지는 문구·게시물로)", "today_MMDD.json · 드라이브 회의록", "예약 작업(자동)"),
 ("매일 05:03", "32개 홈 체크리스트 100·정밀 검증", "오류·금지 표현·가격 일치 점검 후 보완", "드라이브 보고서", "예약 작업(자동)"),
 ("매일 08:43·20:43", "네 홈 검수 100", "인사도움·받을돈 지킴이·조달도움·안전도움 400항목", "ops/qa3/report.md", "GitHub Actions + 자동 수정"),
 ("매일 18:47", "카드뉴스 송출", "오늘 칼럼 카드 2세트 인스타·스레드 예약", "Metricool", "예약 작업(자동)"),
 ("매일", "쇼츠", "썸네일 먼저 → 대본 → 영상 → 품질 10 통과 후 송출", "유튜브·틱톡", "대표 확인 후 게시"),
 ("매주 월", "주간 회의", "지난주 실행표 결과(실제 기록만) → 짝꿍 홈 릴레이 교체 → 이번 주 집중 홈 3곳", "드라이브 주간 보고", "Claude"),
 ("매월 1일", "월간 결산", "홈별 지표 10개(카테고리별) 기록, 다음 달 전략 순서 조정", "드라이브 월간 보고", "Claude"),
 ("상시", "지킬 것", "지어낸 숫자·후기 금지, 최고·유일·1위·보장·100%·무조건 금지, 투자 권유 아님, 광고 표기, 유료 광고·유료 도구 금지", "—", "전 에이전트"),
]
json.dump(dict(date=START.isoformat(), homes=[dict(key=h[0], name=h[2], mk=h[3], url=URL[h[0]], seg=h[4], role=h[5], free=h[6], prod=h[7], next=[[NAME[n], r] for n, r in h[9]]) for h in H30],
               ideas=[dict(title=t, desc=d) for t, d, _ in IDEAS], actions=ACT, strategies=PLAN, cross=CROSS), open(f'{HERE}/plan30.json', 'w', encoding='utf-8'), ensure_ascii=False)
# ── 엑셀
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
wb = Workbook(); NAV = PatternFill('solid', fgColor='0B192C'); GOLD = PatternFill('solid', fgColor='F3E7C0'); thin = Side(style='thin', color='D5DAE1')
def sheet(title, head, rows, widths, first=False):
    ws = wb.active if first else wb.create_sheet(); ws.title = title
    ws.append(head)
    for c in ws[1]: c.font = Font(bold=True, color='FFFFFF'); c.fill = NAV; c.alignment = Alignment(vertical='center', wrap_text=True)
    for r in rows: ws.append(r)
    for i, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(i)].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row: c.alignment = Alignment(vertical='top', wrap_text=True); c.border = Border(bottom=thin)
    ws.freeze_panes = 'B2'; ws.auto_filter.ref = ws.dimensions
    return ws
ws = sheet('0 읽는 법', ['항목', '설명'], [
 ['기준일', START.isoformat()], ['대상', 'GIP 패밀리 32개 홈'],
 ['평가 점수', '8개 기준 각 1~5점(40점 만점) — Claude 평가. 기준은 1 평가 시트 머리글'],
 ['수익성 순위', '각 홈 공개 가격 × 가정 판매량(기존 매출 모델과 같은 가정: 결제 개통 2027-01, 월 구독 해지 8%, 상품 유형별 월 신규 고객 수). 실제 실적이 아님 — 실제 기록이 생기면 교체'],
 ['시너지 점수', '공유 고객군 1개당 2점 + 직접 연결 1방향당 3점 + 역할(관문·무료 상품·전환·확장) 보완 1점, 5점 이상만 표시'],
 ['100 전략', '공통 전략 100(10분야×10)을 홈마다 적용안·채널·지표·실행 주차로 풀어 씀'],
 ['기발한 아이디어', '10개 아이디어 × 실행 10단계 = 홈마다 100일 실행표(12/18 시작), 매일 06:47 마케팅 회의가 하루 1단계씩 실행'],
 ['지킬 것', '지어낸 숫자·후기 금지 · 최고·유일·1위·보장·100%·무조건 금지 · 투자 권유 아님 · 광고 표기 · 유료 광고·유료 도구 금지']], [18, 110], first=True)
sheet('1 평가', ['순위', '홈', '고객군', '역할'] + [f'{a}\n({b})' for a, b in CRIT] + ['합계(40)', '강점', '약점'],
      [[i + 1, e['name'], '·'.join(SEG[c] for c in e['seg']), e['role']] + e['scores'] + [e['total'], fix(' / '.join(PROF[e['key']]['strong'])), ' / '.join(PROF[e['key']]['weak'])] for i, e in enumerate(sorted(EVAL, key=lambda x: -x['total']))],
      [6, 14, 22, 8] + [10] * 8 + [9, 50, 40])
sheet('2 시너지', ['순위', '홈 A', '홈 B', '시너지 점수', '함께 노리는 고객', '직접 연결(방향 수)', '연결 이유'],
      [[i + 1, p['a'], p['b'], p['score'], p['shared'], p['linked'], p['why']] for i, p in enumerate(pairs)], [6, 14, 14, 10, 34, 12, 40])
sheet('3 홈앤드홈 연결 맵', ['홈', '역할', '받는 연결 수', '다음 홈 1', '이유', '다음 홈 2', '이유', '다음 홈 3', '이유', '주소'],
      [[h[2], h[5], inbound[h[0]]] + sum([[NAME[n], r] for n, r in h[9]], []) + [URL[h[0]]] for h in H30], [14, 8, 10, 14, 28, 14, 28, 14, 28, 36])
sheet('4 수익성 순위', ['순위', '홈', '12개월 예상(가정 모델, 원)', '보수 시나리오(50%)', '상품 수', '가장 큰 상품', '평가 합계', '비고'],
      [[i + 1, h[2], REV[h[0]]['year'], REV[h[0]]['year'] // 2, REV[h[0]]['n'], fix(REV[h[0]]['top']) or '—', sum(h[8]), ('통합 구독과 같은 상품(중복 계산) · ' if h[0] == 'hub' else '') + ('결제 개통 전 — 사전 예약 단계' if REV[h[0]]['year'] else '유료 상품 없음 — 다른 홈으로 손님을 넘기는 역할')] for i, h in enumerate(RANK)],
      [6, 14, 22, 18, 8, 36, 9, 34])
sheet('5 장단점 전환', ['홈', '강점 1', '강점 2', '강점 3', '약점', '단점 → 장점 전환안'],
      [[h[2]] + [fix(x) for x in (PROF[h[0]]['strong'] + ['', '', ''])[:3]] + [' / '.join(PROF[h[0]]['weak']), '\n'.join(fix(x) for x in convert(h[0]))] for h in H30], [14, 28, 28, 28, 34, 60])
sheet('6 홈별 100 전략', ['홈', '번호', '분야', '전략', '이 홈 적용안', '채널', '측정 지표', '실행 주차'],
      [[h[2], r['no'], r['cat'], r['strategy'], r['apply'], r['channel'], r['metric'], f"{r['week']}주차"] for h in H30 for r in PLAN[h[0]]], [14, 6, 14, 46, 56, 14, 18, 9])
sheet('7 워크플로우', ['언제', '무엇', '내용', '결과물', '누가'], WORKFLOW, [16, 26, 70, 34, 20])
sheet('8 기발한 아이디어 10', ['번호', '아이디어', '설명', '실행 10단계(공통 틀)'],
      [[i + 1, t, d.format(nm='각 홈', seg='손님', p1='짝꿍 홈'), '\n'.join(f'{k + 1}. ' + s.format(nm='이 홈', free='무료 도구', prod='대표 상품', seg='손님', p1='짝꿍 홈', r1='', p2='다음 짝꿍') for k, s in enumerate(st))] for i, (t, d, st) in enumerate(IDEAS)], [6, 22, 46, 70])
sheet('9 홈별 100일 실행표', ['홈', '날짜', '일차', '아이디어', '오늘 실행'], [[h[2], r['date'], r['day'], r['idea'], r['action']] for h in H30 for r in ACT[h[0]]], [14, 12, 6, 22, 70])
sheet('10 군단 아이디어 교환', ['번호', '제안 에이전트', '받는 에이전트', '아이디어', '적용 내용', '실행 일차', '날짜'], [[c['no'], c['frm'], c['to'], c['idea'], c['detail'], c['day'], c['date']] for c in CROSS], [6, 20, 20, 22, 80, 8, 12])
xl = f'{OUT}/GIP_32개홈_평가_시너지_수익성_마케팅100_1218.xlsx'; wb.save(xl)
# ── 연결 맵 HTML(SVG)
COL = {'관문': '#0B192C', '무료 상품': '#0E7C66', '전환': '#1F4FD1', '확장': '#B4400A'}
W, R0 = 1100, 430; cx, cy = W / 2, 520; pos = {}
for i, h in enumerate(H30):
    a = -math.pi / 2 + 2 * math.pi * i / 32; pos[h[0]] = (cx + R0 * math.cos(a), cy + R0 * math.sin(a))
edges = ''.join(f'<line x1="{pos[a][0]:.0f}" y1="{pos[a][1]:.0f}" x2="{pos[b][0]:.0f}" y2="{pos[b][1]:.0f}" class="e" data-a="{a}" data-b="{b}"/>' for a, b in sorted(links))
nodes = ''.join(f'<g class="n" data-k="{h[0]}" tabindex="0"><circle cx="{pos[h[0]][0]:.0f}" cy="{pos[h[0]][1]:.0f}" r="{18 + inbound[h[0]] * 2}" fill="{COL[h[5]]}"/><text x="{pos[h[0]][0]:.0f}" y="{pos[h[0]][1] + 34 + inbound[h[0]] * 2:.0f}">{h[2]}</text></g>' for h in H30)
info = json.dumps({h[0]: dict(n=h[2], role=h[5], free=h[6], prod=h[7], nx=[[NAME[n], r] for n, r in h[9]], inb=inbound[h[0]], rank=[x[0] for x in RANK].index(h[0]) + 1, score=sum(h[8])) for h in H30}, ensure_ascii=False)
htm = f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GIP 32개 홈 홈앤드홈 연결 맵</title>
<style>body{{margin:0;font-family:"Noto Sans KR",system-ui,sans-serif;background:#F8F9FA;color:#0B192C}}main{{max-width:1180px;margin:0 auto;padding:24px 16px}}h1{{font-size:26px;margin:0 0 6px}}p.l{{color:#4A5668;margin:0 0 12px}}
.lg span{{display:inline-flex;align-items:center;gap:6px;margin-right:14px;font-size:14px}}.lg i{{width:12px;height:12px;border-radius:50%;display:inline-block}}
.wrap{{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px}}svg{{width:100%;height:auto;background:#fff;border:1px solid #D5DAE1;border-radius:14px}}
.e{{stroke:#9AA6B8;stroke-width:1.2;opacity:.45}}.e.on{{stroke:#D4AF37;stroke-width:3;opacity:1}}.n text{{font-size:13px;text-anchor:middle;font-weight:700;fill:#0B192C}}.n{{cursor:pointer}}.n:focus circle,.n:hover circle{{stroke:#D4AF37;stroke-width:4}}
aside{{background:#fff;border:1px solid #D5DAE1;border-radius:14px;padding:16px}}aside h2{{margin:0 0 6px;font-size:20px}}aside li{{margin:6px 0}}small{{color:#4A5668}}
@media(max-width:860px){{.wrap{{grid-template-columns:1fr}}}}</style></head><body><main>
<h1>GIP 32개 홈 홈앤드홈 연결 맵</h1><p class="l">원 크기는 다른 홈에서 받는 연결 수, 선은 '다음 홈' 연결입니다. 홈을 누르면 연결과 다음 단계가 보입니다. (기준일 {START.isoformat()})</p>
<p class="lg">{''.join(f'<span><i style="background:{c}"></i>{r}</span>' for r, c in COL.items())}</p>
<div class="wrap"><svg viewBox="0 0 {W} 1040" role="img" aria-label="32개 홈 연결 맵">{edges}{nodes}</svg><aside id="info"><h2>홈을 눌러 보세요</h2><p><small>수익성 순위는 가정 모델 기준입니다.</small></p></aside></div></main>
<script>const D={info};const box=document.getElementById('info');function show(k){{const d=D[k];document.querySelectorAll('.e').forEach(e=>e.classList.toggle('on',e.dataset.a===k||e.dataset.b===k));
box.innerHTML='<h2>'+d.n+'</h2><p><small>'+d.role+' · 받는 연결 '+d.inb+' · 평가 '+d.score+'/40 · 수익성(가정) '+d.rank+'위</small></p><p><b>무료 상품</b><br>'+d.free+'</p><p><b>대표 상품</b><br>'+d.prod+'</p><p><b>다음 홈</b></p><ol>'+d.nx.map(x=>'<li>'+x[0]+' — '+x[1]+'</li>').join('')+'</ol>';}}
document.querySelectorAll('.n').forEach(g=>{{g.addEventListener('click',()=>show(g.dataset.k));g.addEventListener('keydown',e=>{{if(e.key==='Enter')show(g.dataset.k)}})}});</script></body></html>'''
mp = f'{OUT}/GIP_32개홈_홈앤드홈_연결맵_1218.html'; open(mp, 'w', encoding='utf-8').write(htm)
print('xlsx', xl); print('map', mp)
print('top rev', [(h[2], REV[h[0]]['year']) for h in RANK[:10]])
print('pairs', len(pairs), pairs[:3])
