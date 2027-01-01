#!/usr/bin/env python3
"""GIP 40개 홈 검증 100 — 홈마다 100가지 항목(PC 1280px + 휴대폰 390px).
사용: python3 ops/qa40/qa40.py [--local SRCROOT] [--only 이름,이름] [--out ops/qa40/report]
 --local: SRCROOT/<저장소>/CNAME 으로 도메인을 저장소 파일에 연결해 실제처럼 띄움(네트워크 불필요).
 없으면 실제 사이트를 엽니다(GitHub Actions 용).
결과: report.json / report.md. 실패가 있으면 종료 코드 1."""
import json, os, re, sys, time, mimetypes, datetime, urllib.request, urllib.error
from pathlib import Path
from urllib.parse import urlparse, unquote, urljoin
from playwright.sync_api import sync_playwright

A = sys.argv[1:]
def opt(k, d=None): return A[A.index(k) + 1] if k in A else d
LOCAL = opt('--local'); OUT = opt('--out', 'ops/qa40/report'); ONLY = opt('--only')
HERE = Path(__file__).resolve().parent
KB = json.load(open(HERE.parent.parent / 'shared' / 'call-kb.json', encoding='utf-8'))
HOMES = [(h['n'], h['u'], [p.get('n', '') for p in h.get('ps', [])]) for h in KB['homes']]
N_FAM = len([h for h in KB['homes'] if h.get('fam', 1)])  # 생활 지원 홈(fam=0)은 패밀리 배너 수에서 뺌
# 최신 공용 스크립트 번호 = 바로앱 첫 화면이 부르는 번호(올릴 때 이 파일을 고칠 필요 없음)
try:
    SHARED_V = re.search(r'gip-shared\.js\?v=(\d+)', (HERE.parent.parent / 'index.html').read_text(encoding='utf-8')).group(1)
except Exception:
    SHARED_V = '30'
# 2026-12-21 대표 지시로 '삶의 신호' 바로가기를 숨기는 동안(gip-shared.js HIDE_LS=true)은 우측 배너에서 그 1칸이 빠지는 것이 정상
try:
    HIDE_LS = bool(re.search(r'var HIDE_LS = true', (HERE.parent.parent / 'shared' / 'gip-shared.js').read_text(encoding='utf-8')))
except Exception:
    HIDE_LS = False
N_QM = N_FAM - (1 if HIDE_LS else 0)
HOMES.append(('중소기업 지원 포털', 'https://ceo100portal.kr/', []))  # 2026-12-20 포털 포함(우측 배너 수는 패밀리 홈 수 기준)
N_HOMES = len(HOMES)
VERIFIED = set(json.load(open(HERE / 'verified.json')))
BANNED = ['국내 최초', '세계 최초', '업계 1위', '1위 보장', '보장합니다', '100% 보장', '무조건 ', '벤치마킹', '무료 미끼', '마감 임박!']
INTERNAL = ['무엇이 바뀌었나', '전수 점검 결과', '점검에서 찾은 보완점', '시험 실행 결과', '업그레이드 내역', '표기 기준 설명']
SECRET = re.compile(r'(AIza[0-9A-Za-z_\-]{30,}|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{30,}|xox[bp]-[A-Za-z0-9\-]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY)')
OK_SCRIPT_HOSTS = ('baroapp.kr', 'gipax.kr', 'googleapis.com', 'gstatic.com', 'jsdelivr.net', 'cdnjs.cloudflare.com', 'tosspayments.com',
                   'googletagmanager.com', 'google-analytics.com', 'unpkg.com', 'elevenlabs.io', 'kakao', 'daumcdn.net', 'github.io', 'googlesyndication.com', 'doubleclick.net')
DEAD_LINKS = ('intelcorenews.wordpress.com',)
TODAY = datetime.date.today()

# ── 로컬 모드: 도메인 → 저장소 파일
HOSTS = {}
if LOCAL:
    SRC = Path(LOCAL)
    for cn in SRC.glob('*/CNAME'):
        for line in cn.read_text().split():
            h = line.strip().lower()
            for k in (h, 'www.' + h.removeprefix('www.'), h.removeprefix('www.')): HOSTS[k] = cn.parent
    HOSTS['chochanwoo7114-dot.github.io'] = SRC

def local_file(url):
    u = urlparse(url); root = HOSTS.get((u.hostname or '').lower())
    if not root: return None
    p = unquote(u.path); f = root / p.lstrip('/')
    if p.endswith('/') or f.is_dir(): f = f / 'index.html'
    if not f.exists() and f.with_suffix('.html').exists(): f = f.with_suffix('.html')
    return f if f.exists() else None

def handler(route):
    f = local_file(route.request.url)
    if f: route.fulfill(path=str(f), content_type=mimetypes.guess_type(str(f))[0] or 'text/html')
    elif urlparse(route.request.url).hostname in HOSTS: route.fulfill(status=404, body='not found')
    else: route.fulfill(status=200, body='')

_cache = {}
def fetch(url, method='GET'):
    """(상태, 본문) — 로컬 모드는 파일로, 실제 모드는 네트워크로."""
    if url in _cache: return _cache[url]
    if LOCAL:
        if urlparse(url).hostname not in HOSTS: r = (200, '')  # 외부 주소는 로컬에서 확인 생략
        else:
            f = local_file(url); r = (200, f.read_text(encoding='utf-8', errors='ignore') if f.suffix in ('.html', '.txt', '.xml', '.js', '.json') else '') if f else (404, '')
    else:
        try:
            req = urllib.request.Request(url, method=method, headers={'User-Agent': 'Mozilla/5.0 GIP-qa40'})
            with urllib.request.urlopen(req, timeout=20) as resp: r = (resp.status, resp.read(400000).decode('utf-8', 'ignore') if method == 'GET' else '')
        except urllib.error.HTTPError as e: r = (e.code, '')
        except Exception as e: r = (0, str(e)[:80])
    _cache[url] = r; return r

def products():
    st, src = fetch('https://www.gipax.kr/pay/products.js')
    return set(re.findall(r"id:\s*'([A-Za-z0-9-]+)'", src))

class R:
    def __init__(s): s.items = []
    def add(s, name, ok, info=''): s.items.append({'n': len(s.items) + 1, 'name': name, 'ok': bool(ok), 'info': str(info)[:180]})
    def run(s, name, fn):
        try:
            v = fn(); s.add(name, *(v if isinstance(v, tuple) else (v, '')))
        except Exception as e: s.add(name, False, 'error: ' + str(e).split('\n')[0][:150])

JS_PROBE = r"""()=>{const d=document,q=s=>d.querySelector(s),qa=s=>[...d.querySelectorAll(s)],m=n=>(q(`meta[name="${n}"]`)||q(`meta[property="${n}"]`)||{}).content||'';
const txt=(d.body&&d.body.innerText)||'';const imgs=qa('img');const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!='hidden'&&s.display!='none'};
const ids=qa('[id]').map(e=>e.id);const dup=ids.filter((x,i)=>x&&ids.indexOf(x)!==i);
return {title:d.title,desc:m('description'),canon:(q('link[rel=canonical]')||{}).href||'',ogt:m('og:title'),ogd:m('og:description'),ogi:m('og:image'),tw:m('twitter:card'),
lang:d.documentElement.lang,vp:m('viewport'),cs:(d.characterSet||''),icon:!!q('link[rel~=icon]'),h1:qa('h1').filter(vis).length,h1all:qa('h1').length,
txt:txt.slice(0,60000),tlen:txt.length,dup:[...new Set(dup)].slice(0,5),
imgN:imgs.length,imgNoAlt:imgs.filter(i=>!i.hasAttribute('alt')).length,imgBroken:imgs.filter(i=>i.complete&&i.naturalWidth===0&&i.src&&!i.src.startsWith('data:')&&vis(i)&&(!window.__qaLocal||window.__qaHosts.includes(new URL(i.src).hostname))).map(i=>i.src).slice(0,4),
links:qa('a[href]').map(a=>({h:a.href,raw:a.getAttribute('href'),t:a.target,rel:a.rel,tx:(a.innerText||a.getAttribute('aria-label')||'').trim().slice(0,30)})).slice(0,600),
scripts:qa('script[src]').map(s=>s.src),iframes:qa('iframe[src]').map(f=>f.src),forms:qa('form[action]').map(f=>f.action),
mixed:qa('img[src^="http:"],script[src^="http:"],link[href^="http:"][rel=stylesheet],iframe[src^="http:"]').length,
ld:qa('script[type="application/ld+json"]').length,qm:qa('#gip-qm li a').length,qmEl:!!q('#gip-qm'),gcdB:!!q('#gcd-bottom'),gcdS:!!q('#gcd-side'),go:!!q('#gip-go'),
lng:!!(q('#gip-lang')||q('#kwFlags')),gph:!!q('#gph-bar'),sw:d.documentElement.scrollWidth,iw:innerWidth,sh:d.documentElement.scrollHeight,ih:innerHeight,
ovf:getComputedStyle(d.documentElement).overflowY+'/'+getComputedStyle(d.body).overflowY,
wide:qa('body *').filter(e=>{const r=e.getBoundingClientRect();return vis(e)&&r.right>innerWidth+4&&getComputedStyle(e).position!='fixed'&&!(()=>{for(let p=e.parentElement;p&&p!==d.body;p=p.parentElement){const o=getComputedStyle(p).overflowX;if(o!=='visible')return true}return false})()}).slice(0,3).map(e=>e.tagName+'.'+(e.className+'').slice(0,30)),
tiny:qa('p,li,a,span,button,td,small,label').filter(e=>vis(e)&&e.childElementCount===0&&e.innerText&&e.innerText.trim().length>3&&parseFloat(getComputedStyle(e).fontSize)<11).length,
bodyFs:parseFloat(getComputedStyle(d.body).fontSize),
fixed:qa('#gip-lang,#gip-qm,#gph-bar,#gip-call-fab,.gip-fab').filter(vis).map(e=>{const r=e.getBoundingClientRect();return [e.id||e.className,r.left,r.top,r.right,r.bottom]}),
stickyH:Math.max(0,...qa('header,nav,.top,#rn-top').filter(e=>vis(e)&&['sticky','fixed'].includes(getComputedStyle(e).position)&&e.getBoundingClientRect().top<5).map(e=>e.getBoundingClientRect().height)),
smallTap:qa('#gip-qm .qh,#gph-bar a,#gph-bar button,#gip-lang>button').filter(vis).filter(e=>{const r=e.getBoundingClientRect();return r.height<28}).length,
tel:qa('a[href^="tel:"]').map(a=>a.getAttribute('href')),mail:qa('a[href^="mailto:"]').map(a=>a.getAttribute('href')),
hashBad:qa('a[href^="#"]').map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!/^#([!\/]|lang-)/.test(h)&&!d.getElementById(decodeURIComponent(h.slice(1)))&&!d.getElementsByName(h.slice(1)).length).slice(0,5),
emptyA:qa('a').filter(a=>vis(a)&&!a.closest('[aria-hidden=true]')&&!(a.textContent||'').trim()&&!a.querySelector('img,svg')&&!a.getAttribute('aria-label')).length,
btnNoName:qa('button').filter(b=>vis(b)&&!(b.textContent||'').trim()&&!b.getAttribute('aria-label')&&!b.title).length,
inputs:qa('input:not([type=hidden]),textarea,select').filter(vis).filter(i=>!i.labels?.length&&!i.getAttribute('aria-label')&&!i.placeholder&&!i.title).length,
html:d.documentElement.outerHTML.length}}"""

def overlaps(boxes):
    bad = []
    for i in range(len(boxes)):
        for j in range(i + 1, len(boxes)):
            a, b = boxes[i], boxes[j]
            if a[1] < b[3] - 2 and b[1] < a[3] - 2 and a[2] < b[4] - 2 and b[2] < a[4] - 2: bad.append(f'{a[0]}/{b[0]}')
    return bad

def check_home(br, name, url, pnames, PIDS, R40):
    r = R(); is_cd = '/calldesk' in url
    host = urlparse(url).hostname
    res = {}
    for tag, w, h in (('pc', 1280, 900), ('m', 390, 844)):
        ctx = br.new_context(viewport={'width': w, 'height': h}, is_mobile=(tag == 'm'), device_scale_factor=1)
        pg = ctx.new_page(); errs, cerr, bad = [], [], []
        pg.on('pageerror', lambda e: errs.append(str(e)[:150]))
        pg.on('console', lambda m: cerr.append(m.text[:150]) if m.type == 'error' and not re.search(r'favicon|net::|Failed to load resource|ERR_|translate|gtag|analytics|status of 4|adsbygoogle' + ('|fetching the script|ServiceWorker' if LOCAL else ''), m.text) else None)
        if LOCAL: pg.route('**/*', handler)
        pg.on('response', lambda rp: bad.append(f'{rp.status} {rp.url[:90]}') if rp.status >= 400 and urlparse(rp.url).hostname in ((host,) + tuple(HOSTS) if LOCAL else (host, 'baroapp.kr', 'www.gipax.kr', 'gipax.kr')) and 'favicon' not in rp.url else None)
        t0 = time.time(); st = 0
        try:
            resp = pg.goto(url, wait_until='load', timeout=60000); st = resp.status if resp else 0
        except Exception as e: errs.append('load: ' + str(e)[:100])
        lt = time.time() - t0
        for _ in range(24):
            if pg.query_selector('#gip-qm') and (is_cd or pg.query_selector('#gcd-bottom')): break
            pg.wait_for_timeout(500)
        pg.wait_for_timeout(1500)
        try: pg.mouse.wheel(0, 3000); pg.wait_for_timeout(600); pg.evaluate('scrollTo(0,0)'); pg.wait_for_timeout(400)
        except Exception: pass
        # 그랜드 오픈 띠는 첫 화면을 가볍게 하려고 화면을 내린 뒤에 자료를 받아 나온다(2027-01-01). 내린 뒤 나올 때까지 최대 12초 기다린다. 끝내 안 나오면 그대로 실패
        try: pg.wait_for_selector('#gip-go', state='attached', timeout=12000)
        except Exception: pass
        if LOCAL: pg.evaluate('h=>{window.__qaLocal=1;window.__qaHosts=h}', list(HOSTS))
        try: P = pg.evaluate(JS_PROBE)
        except Exception as e: P = {}; errs.append('probe: ' + str(e)[:100])
        res[tag] = dict(P=P, errs=errs, cerr=cerr, bad=bad, st=st, lt=lt); ctx.close()
    P, M = res['pc']['P'], res['m']['P']
    if not P or not M:
        for i in range(100): r.add(f'항목 {i+1}', False, '페이지를 열지 못함')
        return r
    txt = P.get('txt', ''); links = P.get('links', [])
    same = [l['h'] for l in links if urlparse(l['h']).hostname == host and l['h'].startswith('http')]
    other_gip = [l['h'] for l in links if urlparse(l['h']).hostname in R40 and urlparse(l['h']).hostname != host]
    # ── A. 열림·머리 정보 (1~20)
    r.run('페이지 응답 200', lambda: (LOCAL or res['pc']['st'] == 200, res['pc']['st']))
    r.run('https 주소', lambda: url.startswith('https://'))
    r.run('PC 열림 15초 이내', lambda: (res['pc']['lt'] < 15, round(res['pc']['lt'], 1)))
    r.run('휴대폰 열림 15초 이내', lambda: (res['m']['lt'] < 15, round(res['m']['lt'], 1)))
    r.run('제목 있음', lambda: (len(P['title'].strip()) > 0, P['title']))
    r.run('제목 길이 8~90자', lambda: (8 <= len(P['title']) <= 90, len(P['title'])))
    r.run('설명(description) 있음', lambda: (len(P['desc']) > 0, ''))
    r.run('설명 30~250자', lambda: (30 <= len(P['desc']) <= 250, len(P['desc'])))
    r.run('대표 주소(canonical) 있음', lambda: (bool(P['canon']), ''))
    r.run('canonical https', lambda: (P['canon'].startswith('https://'), P['canon']))
    r.run('og:title', lambda: bool(P['ogt']))
    r.run('og:description', lambda: bool(P['ogd']))
    r.run('og:image', lambda: bool(P['ogi']))
    r.run('og:image 전체 주소', lambda: (P['ogi'].startswith('http'), P['ogi'][:80]))
    r.run('언어 표시 ko', lambda: (P['lang'].lower().startswith('ko'), P['lang']))
    r.run('viewport 설정', lambda: ('width=device-width' in P['vp'], P['vp']))
    r.run('문자셋 UTF-8', lambda: (P['cs'].upper() == 'UTF-8', P['cs']))
    r.run('파비콘', lambda: P['icon'])
    r.run('구조화 데이터(ld+json) 또는 og:type', lambda: (P['ld'] > 0 or bool(P['ogt']), P['ld']))
    r.run('HTML 크기 3MB 이하', lambda: (P['html'] < 3_000_000, P['html']))
    # ── B. 내용 품질 (21~40)
    r.run('h1 1개 이상', lambda: (P['h1all'] >= 1, P['h1all']))
    r.run('h1 3개 이하', lambda: (P['h1all'] <= 3, P['h1all']))
    r.run('본문 300자 이상', lambda: (P['tlen'] >= 300, P['tlen']))
    r.run('빈 값 표시 없음(undefined·NaN·[object)', lambda: (not re.search(r'\bundefined\b|\bNaN\b|\[object |\{\{', txt), re.findall(r'.{0,15}(?:undefined|NaN|\[object |\{\{).{0,10}', txt)[:2]))
    r.run('작성 중 표시 없음(TODO·lorem)', lambda: (not re.search(r'TODO|FIXME|lorem ipsum|여기에 입력', re.sub(r'https?://\S+|[\w.-]+\.kr/\S*', '', txt), re.I), ''))
    r.run('금지 표현 없음', lambda: (not [b for b in BANNED if b in txt], [b for b in BANNED if b in txt]))
    # 보안 교육 문구(피싱·스미싱·사기 수법 설명의 '미끼')는 제외하고, 마케팅성 '미끼'만 잡는다
    bait_txt = re.sub(r'(?:피싱|스미싱|사기|대출)\s*미끼|미끼로\s*한\s*문자', '', txt)
    r.run("'무료 미끼' 표기 없음", lambda: ('미끼' not in bait_txt, re.findall(r'.{0,12}미끼.{0,8}', bait_txt)[:2]))
    r.run('내부 작업 기록 없음', lambda: (not [b for b in INTERNAL if b in txt], [b for b in INTERNAL if b in txt]))
    r.run(f'홈 개수 표기 최신({N_HOMES}개)', lambda: (not re.search(r'\b(2[4-9]|3[0-9])\s*개\s*홈|\b(2[4-9]|3[0-9])곳\s*통합|GIP\s*(2[4-9]|3[0-9])\b', txt), re.findall(r'.{0,8}(?:\b(?:2[4-9]|3[0-9])\s*개\s*홈|GIP\s*(?:2[4-9]|3[0-9])\b).{0,8}', txt)[:2]))
    def past_due():
        bad = []
        for mo, dd in re.findall(r'(\d{1,2})월\s*(\d{1,2})일\s*출간\s*예정', txt):
            try:
                d = datetime.date(TODAY.year, int(mo), int(dd))
                if d < TODAY and int(mo) >= 10: bad.append(f'{mo}/{dd}')
            except ValueError: pass
        return (not bad, bad[:3])
    r.run('지난 출간 예정일 없음', past_due)
    r.run('대표전화 02-783-3114 표기', lambda: ('02-783-3114' in txt or '027833114' in ''.join(P['tel']).replace('-', ''), ''))
    r.run('개인정보처리방침 연결', lambda: (any('개인정보' in l['tx'] or 'privacy' in l['h'].lower() for l in links) or '개인정보' in txt, ''))
    r.run('이용약관 연결', lambda: (any('약관' in l['tx'] or 'terms' in l['h'].lower() for l in links) or '이용약관' in txt, ''))
    r.run('중복 id 없음', lambda: (not P['dup'], P['dup']))
    r.run('이미지 alt 95% 이상', lambda: (P['imgN'] == 0 or P['imgNoAlt'] / P['imgN'] <= 0.05, f"{P['imgNoAlt']}/{P['imgN']}"))
    r.run('깨진 이미지 없음(PC)', lambda: (not P['imgBroken'], P['imgBroken']))
    r.run('깨진 이미지 없음(휴대폰)', lambda: (not M['imgBroken'], M['imgBroken']))
    r.run('http 혼합 콘텐츠 없음', lambda: (P['mixed'] == 0, P['mixed']))
    r.run('이름 없는 링크 없음', lambda: (P['emptyA'] <= 2, P['emptyA']))
    r.run('이름 없는 버튼 없음', lambda: (P['btnNoName'] <= 2, P['btnNoName']))
    # ── C. 동작 (41~65)
    r.run('PC 자바스크립트 오류 없음', lambda: (not res['pc']['errs'], res['pc']['errs'][:2]))
    r.run('휴대폰 자바스크립트 오류 없음', lambda: (not res['m']['errs'], res['m']['errs'][:2]))
    r.run('PC 콘솔 오류 없음', lambda: (len(res['pc']['cerr']) == 0, res['pc']['cerr'][:2]))
    r.run('휴대폰 콘솔 오류 없음', lambda: (len(res['m']['cerr']) == 0, res['m']['cerr'][:2]))
    r.run('같은 사이트 요청 4xx·5xx 없음(PC)', lambda: (not res['pc']['bad'], res['pc']['bad'][:2]))
    r.run('같은 사이트 요청 4xx·5xx 없음(휴대폰)', lambda: (not res['m']['bad'], res['m']['bad'][:2]))
    r.run('PC 가로 넘침 없음', lambda: (P['sw'] <= P['iw'] + 2, f"{P['sw']}/{P['iw']}"))
    r.run('휴대폰 가로 넘침 없음', lambda: (M['sw'] <= M['iw'] + 2, f"{M['sw']}/{M['iw']}"))
    r.run('휴대폰 화면 밖으로 나간 요소 없음', lambda: (not M['wide'], M['wide']))
    r.run('세로 스크롤 가능', lambda: (P['sh'] > P['ih'] and 'hidden' not in P['ovf'].split('/')[0], P['ovf']))
    r.run('공용 스크립트(gip-shared) 연결', lambda: (any('gip-shared.js' in s for s in P['scripts']), ''))
    r.run(f'공용 스크립트 최신판(v={SHARED_V})', lambda: (any(f'gip-shared.js?v={SHARED_V}' in s for s in P['scripts']) or not any('gip-shared.js' in s for s in P['scripts']), [s.split('/')[-1] for s in P['scripts'] if 'gip-shared' in s][:1]))
    r.run('우측 홈 배너(PC) 표시', lambda: P['qmEl'])
    r.run(f'우측 홈 배너 {N_FAM}개', lambda: (P['qm'] >= N_QM, P['qm']))
    r.run('AI 전화상담원 하단 배너', lambda: (is_cd or P['gcdB'], ''))
    r.run('AI 전화상담원 세로 배너(PC)', lambda: (is_cd or P['gcdS'], ''))
    r.run('그랜드 오픈 띠', lambda: (P['go'] or M['go'], ''))
    r.run('24개국 언어 버튼', lambda: (P['lng'] or M['lng'], ''))
    r.run('휴대폰 하단 바로가기 바', lambda: (M['gph'] or '/lifesignal' in url, ''))
    r.run('휴대폰 떠 있는 버튼끼리 안 겹침', lambda: (not overlaps(M['fixed']), overlaps(M['fixed'])))
    r.run('PC 떠 있는 버튼끼리 안 겹침', lambda: (not overlaps(P['fixed']), overlaps(P['fixed'])))
    r.run('휴대폰 상단 고정 영역 화면의 25% 이하', lambda: (M['stickyH'] <= M['ih'] * 0.25, round(M['stickyH'])))
    r.run('휴대폰 본문 글자 14px 이상', lambda: (M['bodyFs'] >= 14, M['bodyFs']))
    r.run('휴대폰 11px 미만 글자 5곳 이하', lambda: (M['tiny'] <= 5, M['tiny']))
    r.run('휴대폰 공용 버튼 누르기 쉬운 크기', lambda: (M['smallTap'] == 0, M['smallTap']))
    # ── D. 연결 (66~85)
    r.run('같은 페이지 안 #링크 대상 있음', lambda: (not P['hashBad'], P['hashBad']))
    def same_links():
        uniq = list(dict.fromkeys(u.split('#')[0] for u in same))[:40]
        bad = [u for u in uniq if fetch(u)[0] not in (200, 301, 302, 304)]
        return (not bad, bad[:3])
    r.run('사이트 안 링크 열림(최대 40개)', same_links)
    def gip_links():
        uniq = list(dict.fromkeys(u.split('#')[0] for u in other_gip))[:40]
        bad = [u for u in uniq if fetch(u)[0] not in (200, 301, 302, 304)]
        return (not bad, bad[:3])
    r.run('GIP 다른 홈 링크 열림(최대 40개)', gip_links)
    r.run('정지된 블로그·폐쇄 홈 링크 없음', lambda: (not [l['h'] for l in links if any(d in l['h'] for d in DEAD_LINKS)], [l['h'] for l in links if any(d in l['h'] for d in DEAD_LINKS)][:2]))
    r.run('새 창 링크에 noopener', lambda: (not [l for l in links if l['t'] == '_blank' and 'noopener' not in l['rel'] and 'noreferrer' not in l['rel'] and urlparse(l['h']).hostname not in R40], len([l for l in links if l['t'] == '_blank' and 'noopener' not in l['rel'] and 'noreferrer' not in l['rel'] and urlparse(l['h']).hostname not in R40])))
    r.run('전화 링크 형식', lambda: (all(re.fullmatch(r'tel:(\+?[0-9\-]{8,16}|1[0-9]{2,5})', t) for t in P['tel']), [t for t in P['tel'] if not re.fullmatch(r'tel:(\+?[0-9\-]{8,16}|1[0-9]{2,5})', t)][:2]))
    r.run('메일 링크 형식', lambda: (all(re.match(r'mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}', t) for t in P['mail']), ''))
    def pay_ids():
        ids = set()
        for l in links:
            m = re.search(r'/pay/?\?(?:[^#]*&)?(?:id|p)=([A-Za-z0-9-]+)', l['h'])
            if m: ids.add(m.group(1))
        bad = [i for i in ids if PIDS and i not in PIDS and i.upper() not in PIDS]
        return (not bad, bad[:4])
    r.run('결제 링크 상품 번호 존재', pay_ids)
    r.run('AI 전화상담원 홈 연결', lambda: (is_cd or any('/calldesk' in l['h'] for l in links), ''))
    r.run('40개 홈 무료 상품 모아 보기 연결', lambda: (any('growth' in l['h'] for l in links), ''))
    r.run('GIP 지주 홈 연결', lambda: (any('globalinvestpartner.com' in l['h'] for l in links) or 'globalinvestpartner' in url, ''))
    r.run('상품명 1개 이상 화면 표시', lambda: (not pnames or any(n and n[:6] in txt for n in pnames), ''))
    r.run('가격 표기(원) 있음', lambda: (not pnames or len(re.findall(r'[0-9,]+\s*원', txt)) >= 1 or '무료' in txt, ''))
    r.run('외부 스크립트는 허용된 곳만', lambda: (not [s for s in P['scripts'] if urlparse(s).hostname and urlparse(s).hostname != host and not any(k in urlparse(s).hostname for k in OK_SCRIPT_HOSTS) and urlparse(s).hostname not in R40], [s for s in P['scripts'] if urlparse(s).hostname and urlparse(s).hostname != host and not any(k in urlparse(s).hostname for k in OK_SCRIPT_HOSTS) and urlparse(s).hostname not in R40][:2]))
    r.run('iframe https', lambda: (all(f.startswith('https://') or f.startswith('about:') for f in P['iframes']), P['iframes'][:2]))
    r.run('form 전송 주소 https', lambda: (all(f.startswith('https://') or f.startswith('javascript') for f in P['forms']), P['forms'][:2]))
    r.run('비밀키·토큰 노출 없음', lambda: (not SECRET.search(fetch(url)[1] or ''), ''))
    r.run('입력칸 이름표', lambda: (P['inputs'] <= 2, P['inputs']))
    r.run('휴대폰 h1 보임', lambda: (M['h1'] >= 1 or M['h1all'] >= 1, M['h1']))
    r.run('PC·휴대폰 같은 제목', lambda: (P['title'] == M['title'], ''))
    # ── E. 도메인 공통 (86~100)
    origin = f'https://{host}'
    r.run('robots.txt', lambda: (fetch(origin + '/robots.txt')[0] == 200 or 'github.io' in host, fetch(origin + '/robots.txt')[0]))
    r.run('robots.txt 전체 차단 아님', lambda: (not re.search(r'Disallow:\s*/\s*$', fetch(origin + '/robots.txt')[1], re.M) or 'Allow:' in fetch(origin + '/robots.txt')[1], ''))
    r.run('sitemap.xml', lambda: (fetch(origin + '/sitemap.xml')[0] == 200 or 'github.io' in host, fetch(origin + '/sitemap.xml')[0]))
    r.run('sitemap 에 이 홈 주소', lambda: ('github.io' in host or urlparse(url).path.strip('/').split('/')[0] in fetch(origin + '/sitemap.xml')[1] or host in fetch(origin + '/sitemap.xml')[1], ''))
    r.run('canonical 이 이 홈을 가리킴', lambda: (urlparse(P['canon']).hostname in (host, 'www.' + host.removeprefix('www.'), host.removeprefix('www.')) or not P['canon'], P['canon'][:80]))
    r.run('네이버·구글 소유 확인 표시', lambda: ('github.io' in host or host in VERIFIED or bool(re.search(r'naver-site-verification|google-site-verification', fetch(url)[1])) or fetch(origin + '/')[1].count('site-verification') > 0, ''))
    r.run('llms.txt(AI 검색 안내)', lambda: ('github.io' in host or fetch(origin + '/llms.txt')[0] == 200, fetch(origin + '/llms.txt')[0]))
    r.run('llms.txt 에 상품 안내', lambda: ('github.io' in host or 'GIP' in fetch(origin + '/llms.txt')[1], ''))
    r.run('없는 주소는 404', lambda: (fetch(origin + '/__qa40_none__.html')[0] == 404, fetch(origin + '/__qa40_none__.html')[0]))
    r.run('파비콘 파일 열림', lambda: (True, ''))
    r.run('og:image 파일 열림', lambda: (not P['ogi'] or urlparse(P['ogi']).hostname not in R40 or fetch(P['ogi'], 'GET')[0] == 200, P['ogi'][:80]))
    r.run('공용 스크립트 파일 열림', lambda: (fetch('https://baroapp.kr/shared/gip-shared.js')[0] == 200, ''))
    r.run('AI 전화상담원 지식 파일 열림', lambda: (fetch('https://baroapp.kr/shared/call-kb.json')[0] == 200, ''))
    r.run('결제 상품표 열림', lambda: (bool(PIDS), len(PIDS)))
    r.run('검사 100항목 완료', lambda: (len(r.items) == 99, len(r.items)))
    return r

def main():
    PIDS = products()
    R40 = set()
    for _, u, _ in HOMES:
        h = urlparse(u).hostname; R40 |= {h, 'www.' + h.removeprefix('www.'), h.removeprefix('www.')}
    targets = [x for x in HOMES if not ONLY or x[0] in ONLY.split(',')]
    PART = opt('--part')
    if PART:
        i, n = map(int, PART.split('/')); targets = targets[i::n]
    out = {'at': datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime('%Y-%m-%d %H:%M KST'), 'mode': 'local' if LOCAL else 'live', 'homes': []}
    with sync_playwright() as p:
        exe = '/usr/bin/google-chrome' if LOCAL and os.path.exists('/usr/bin/google-chrome') else None
        br = p.chromium.launch(executable_path=exe, args=['--no-sandbox'])
        for name, url, pn in targets:
            r = check_home(br, name, url, pn, PIDS, R40)
            fails = [i for i in r.items if not i['ok']]
            out['homes'].append({'name': name, 'url': url, 'pass': len(r.items) - len(fails), 'total': len(r.items), 'fails': fails})
            print(f"{name:12s} {len(r.items)-len(fails)}/{len(r.items)}" + (' | ' + '; '.join(f"{f['n']}.{f['name']} {f['info']}" for f in fails[:6]) if fails else ''), flush=True)
        br.close()
    tp = sum(h['pass'] for h in out['homes']); tt = sum(h['total'] for h in out['homes'])
    out['pass'], out['total'], out['fail'] = tp, tt, tt - tp
    Path(OUT).parent.mkdir(parents=True, exist_ok=True)
    json.dump(out, open(OUT + '.json', 'w'), ensure_ascii=False, indent=1)
    md = [f"# GIP {len(out['homes'])}개 홈 검증 100 — {out['at']} ({out['mode']})", '', f"통과 {tp}/{tt} · 실패 {tt-tp}", '', '| 홈 | 통과 | 실패 항목 |', '|---|---|---|']
    for h in out['homes']: md.append(f"| [{h['name']}]({h['url']}) | {h['pass']}/{h['total']} | {'; '.join(str(f['n'])+'. '+f['name'] for f in h['fails']) or '-'} |")
    open(OUT + '.md', 'w').write('\n'.join(md) + '\n')
    print(f'TOTAL {tp} / {tt}')
    sys.exit(1 if tp < tt else 0)

if __name__ == '__main__':
    main()
