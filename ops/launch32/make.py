# -*- coding: utf-8 -*-
"""'오늘의 GIP 홈' 32일 시리즈 카드(1080x1350 JPG)와 게시 문구 생성 → cardnews/launch32/"""
import json, pathlib
from PIL import Image, ImageDraw, ImageFont
R = pathlib.Path(__file__).resolve().parents[2]
H = {h['key']: h for h in json.load(open(R/'ops/marketing30/plan30.json', encoding='utf-8'))['homes']}
FIRST = ['guard', 'safety', 'insa', 'intelcore', 'qlens', 'academy']
ORDER = FIRST + [k for k in H if k not in FIRST]
LOGO = {'hub':'gip','intelcore':'intelcore','qlens':'qlens','allaccess':'reserve','news':'news','baro':'baroapp','fingame':'fingame','kids':'kids','bojo24':'bojo24','policy':'policy','solo':'solo','bizauto':'bizauto','aitx':'aitx','agent':'agentbuild','content':'content','creator':'creator','kwave':'hallyu-now','law':'hellolaw','tax':'taxauto','insa':'insa','baddon':'baddon','jodal':'jodal','academy':'academy','safety':'safety','matgim':'matgim','guard':'guard'}
# 홈별 한 줄 소개와 꼭 붙일 안내
COPY = {
 'guard': ('해킹은 한 겹을 뚫고 들어옵니다. 그래서 열 겹으로 막습니다.', '경계 방화벽부터 양자내성암호까지 10단 점검 프로그램 10개를 무료로 열었습니다.', '점검 결과에 따라 대응 범위가 다릅니다'),
 'safety': ('중대재해처벌법, 작은 회사는 무엇부터?', '적용 대상 진단과 위험성평가 서식을 바로 만들어 보세요.', '안전관리 대행·법률 자문 아님'),
 'insa': ('직원 한 명이어도 임금명세서는 필수', '2027 최저임금 반영 임금명세서를 바로 만들어 보세요.', '노무 대리 아님 · 판단은 전문가 상담'),
 'intelcore': ('아침 경제 브리핑 한 편으로 하루 시작', '40년 경제 기자가 고른 오늘의 흐름을 읽어 보세요.', '정보 제공 · 투자 권유 아님'),
 'qlens': ('시장 흐름, 10개 통로로 나눠 봅니다', '거시·업종·수급 등 10대 흐름 통로를 무료로 열어 보세요.', '정보 제공 · 투자 권유 아님'),
 'academy': ('창업, 준비도부터 점검하세요', '무료 창업 준비도 진단과 온라인 설명회 안내를 확인하세요.', '과정 안내는 페이지 기준'),
 'hub': ('사장님 일, 32개 홈이 나눠서 맡습니다', '목적 3문항이면 지금 필요한 홈 3곳을 골라 드립니다.', 'GIP-QUANTUM 패밀리'),
 'allaccess': ('GIP 서비스를 하나의 구독으로', '구독 묶음 비교표로 필요한 것만 골라 보세요.', '출시 전 사전 예약'),
 'news': ('보도자료, 기자의 눈으로 다시 봅니다', '보도자료 제목 점검을 무료로 해 보세요.', '게재 여부는 각 매체 편집 판단'),
 'ebook': ('40년 기자가 쓴 AI 시대 생존서', '책 미리보기로 먼저 읽어 보세요.', '전자책 · 사전 예약'),
 'baro': ('설치 없이 바로 쓰는 웹 앱 152개', '필요한 계산기·도구를 앱 설치 없이 바로 쓰세요.', '무료 기능 기준 · 일부 유료'),
 'fingame': ('게임 한 판으로 배우는 돈 공부', '아이와 함께 금융 게임을 바로 해 보세요.', '보호자 지도 아래 이용 권장'),
 'kids': ('첫 용돈, 어떻게 가르치세요?', '용돈 관리 첫 수업을 무료로 열어 두었습니다.', '보호자용 안내 포함'),
 'bojo24': ('받을 수 있는데 몰라서 못 받은 지원금', '우리 집 조건을 넣고 받을 지원금을 찾아보세요.', '선정·지급은 각 기관 심사'),
 'policy': ('정책자금, 부처별로 한눈에', '받을 수 있는 정책자금을 무료로 진단해 보세요.', '선정은 각 기관 심사 · 공식 공고 기준'),
 'solo': ('혼자서도 회사처럼', 'AI 1인 창조기업 자격 진단을 무료로 해 보세요.', '매출·선정 약속 아님'),
 'bizauto': ('반복 업무는 AI에 맡기세요', '자동화할 업무를 무료로 찾아 드립니다.', '도입 효과는 업무에 따라 다름'),
 'aitx': ('우리 업종에 맞는 AI는?', 'AI 전환 준비도를 무료로 진단해 보세요.', '도입 효과는 업무에 따라 다름'),
 'agent': ('밤 11시 문의, 누가 받나요?', 'AI 상담원 대본을 업종별로 미리 보세요.', '중요한 결정은 사람이 확인'),
 'content': ('광고 문구 한 줄, 바로 뽑아 드려요', '콘텐츠방앗간에서 광고 문구를 무료로 만들어 보세요.', 'AI 활용 제작 · 검수 후 게시'),
 'creator': ('오래 쌓은 경력, 책 한 권으로', '내 경력 책 목차를 무료로 만들어 보세요.', '출간·수익 약속 아님'),
 'meditour': ('외국인 환자 문의, 우리 병원 말로', '외국어 상담 예시를 미리 보세요.', '진단·처방은 의료진'),
 'lifesignal': ('오늘의 신호, 무료로 확인', '오늘의 운세를 재미로 확인해 보세요.', '재미로 보는 콘텐츠'),
 'kbeauty': ('우리 화장품, 어느 나라로?', '수출 가능 국가를 무료로 진단해 보세요.', '매출·성과 약속 아님'),
 'dub': ('내 영상, 여러 언어로', '1분 샘플 더빙을 들어 보세요.', 'AI 더빙 · 최종 검수 권장'),
 'matgim': ('말 한마디면 일이 끝나 있습니다', 'AI 비서에게 일 하나를 맡겨 보세요.', '중요한 결정은 사람이 승인'),
 'webstudio': ('우리 가게 홈페이지, AI로 빠르게', '업종별 홈페이지 견본을 먼저 보세요.', '표시 가격은 예시'),
 'kwave': ('오늘의 한류 소식, 12개 언어로', '세계가 보는 한국 이야기를 매일 모읍니다.', '외부 기사는 원문 링크'),
 'law': ('내용증명·차용증, 무료 자동작성', '생활 법률 서식을 무료로 열어 보세요.', '일반 정보 · 내 사건은 대한법률구조공단 132'),
 'tax': ('세금 날짜, 달력에 먼저', '세금 일정 달력과 셀프 신고 안내를 무료로 보세요.', '세무 대리 아님 · 신고는 본인이 홈택스에서'),
 'baddon': ('그 외상값, 시효가 며칠 남았나요', '외상값 시효 시계를 무료로 돌려 보세요.', '채권추심 아님 · 법률 판단은 전문가'),
 'jodal': ('입찰 공고문, 붙여 넣으면 조건이 표로', '공고문 읽기와 준비도 진단을 무료로 해 보세요.', '투찰 대행·낙찰 약속 아님'),
}
TAGS = {'guard':'#GIP보안관 #기업보안 #양자내성암호 #랜섬웨어','safety':'#안전도움 #중대재해처벌법 #위험성평가 #산업안전','insa':'#인사도움 #임금명세서 #최저임금 #소상공인','intelcore':'#인텔코어 #경제브리핑 #경제공부','qlens':'#큐렌즈 #시장흐름 #경제공부','academy':'#AI창업스쿨 #창업준비 #예비창업'}
F = '/usr/share/fonts/opentype/noto/NotoSansCJK-%s.ttc'
def font(w, s): return ImageFont.truetype(F % w, s, index=1)  # index 1 = KR
def wrap(d, t, f, W):
    out, line = [], ''
    for ch in t:
        if d.textlength(line+ch, font=f) > W and line:
            cut = line.rfind(' ')
            if cut > 0: out.append(line[:cut]); line = line[cut+1:] + ch
            else: out.append(line); line = ch
        else: line += ch
    out.append(line); return out
out = R/'cardnews/launch32'; out.mkdir(parents=True, exist_ok=True)
posts = []
for i, k in enumerate(ORDER, 1):
    h = dict(H[k]); head, body, note = COPY[k]
    if k == 'guard': h['free'] = '10단 점검 프로그램 10개'; h['url'] = 'https://gipguard.kr/#gg-q10'
    im = Image.new('RGB', (1080, 1350), '#0A1630'); d = ImageDraw.Draw(im)
    d.text((80, 80), f'오늘의 GIP 홈  {i:02d} / 32', font=font('Bold', 36), fill='#FBBF24')
    d.rounded_rectangle((60, 160, 1020, 1190), 40, fill='#F5F7FB')
    lg = LOGO.get(k); y = 220
    lp = R/f'brand/family/{lg}.webp'
    if lp.exists():
        L = Image.open(lp).convert('RGBA'); L.thumbnail((420, 200))
        im.paste(L, ((1080-L.width)//2, y), L); y += L.height + 40
    else:
        d.ellipse((440, y, 640, y+200), fill='#0A1630'); fb = font('Black', 90)
        c = h['name'][0]; d.text((540, y+100), c, font=fb, fill='#FBBF24', anchor='mm'); y += 240
    d.text((540, y), h['name'], font=font('Black', 64), fill='#0A1630', anchor='mt'); y += 110
    for ln in wrap(d, head, font('Bold', 50), 840):
        d.text((540, y), ln, font=font('Bold', 50), fill='#0F172A', anchor='mt'); y += 68
    y += 24
    for ln in wrap(d, body, font('Regular', 42), 820):
        d.text((540, y), ln, font=font('Regular', 42), fill='#334155', anchor='mt'); y += 60
    y = max(y + 30, 960)
    d.rounded_rectangle((180, y, 900, y+96), 48, fill='#FBBF24')
    t = '무료로 바로: ' + h['free']; fs = 34
    while d.textlength(t, font=font('Bold', fs)) > 680 and fs > 22: fs -= 1
    d.text((540, y+48), t, font=font('Bold', fs), fill='#0A1630', anchor='mm')
    url = h['url'].replace('https://', '').replace('www.', '').rstrip('/')
    if 'gip-reserve' in url: url = 'GIP 사전 예약 페이지'
    d.text((540, 1140), url, font=font('Medium', 32), fill='#1E3A8A', anchor='mm')
    d.text((540, 1240), 'GIP 32개 홈 · 중소기업 지원 백화점', font=font('Bold', 34), fill='#FFFFFF', anchor='mm')
    d.text((540, 1295), f'광고 · GIP 자사 안내 · {note}'[:46], font=font('Regular', 26), fill='#9FB2CC', anchor='mm')
    fn = f'{i:02d}_{k}.jpg'; im.save(out/fn, quality=88)
    tag = TAGS.get(k, '#' + h['name'].replace(' ', ''))
    text = f"오늘의 GIP 홈 {i}/32 — {h['name']}\n\n{head}\n▪ {body}\n▪ 무료로 바로: {h['free']}\n\n👉 {h['url']}\n※ {note} · 광고(GIP 자사 안내)\n\n32개 홈 전체 보기 👉 https://globalinvestpartner.com/\n#GIP #중소기업 #사장님 {tag}"
    posts.append({'n': i, 'key': k, 'name': h['name'], 'img': f'https://baroapp.kr/cardnews/launch32/{fn}', 'text': text})
json.dump(posts, open(out/'posts.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
import re
BAN = re.compile(r'최초|최고|유일|1위|보장|100%|무조건|벤치마킹|미끼')
bad = [p['key'] for p in posts if BAN.search(p['text'])]
print(len(posts), 'bad', bad, max(len(p['text']) for p in posts))
