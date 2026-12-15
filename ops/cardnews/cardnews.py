"""GIP 카드뉴스 자동 공장 (2026-12-14)
데일리머니 · 경제투데이 새 기사 → 핵심 정리(각색) → 일러스트 생성 → 인스타그램 4:5 카드 6장 → 소셜 송출

- 기사 출처: 우리 매체 두 곳의 RSS만 씀(저작권이 우리에게 있는 기사). 다른 언론사 기사는 자동으로 가져오지 않음.
- 각색: GEMINI_API_KEY(무료 등급) 가 있으면 제미나이가 훅·핵심 3줄·한마디를 새로 씀. 없으면 본문에서 숫자·변화가 담긴 문장을 골라 다듬음.
- 사진: 기사 사진(통신사·외부 사진일 수 있음)은 쓰지 않고, 제목으로 그린 일러스트를 만들어 '일러스트 · 실제 사진 아님' 표시.
- 송출: IG_TOKEN/IG_USER_ID(인스타 캐러셀), THREADS_TOKEN/THREADS_USER_ID(스레드 캐러셀) 가 있을 때만. 없으면 카드만 만들어
  https://baroapp.kr/cardnews/ 갤러리에 올려 두고, 손으로 올릴 수 있게 캡션도 함께 저장.
- 키는 저장소 Secrets 에만 둡니다(파일에 쓰지 않음). 투자 권유·수익 보장 표현은 걸러 냄.
"""
import urllib.error
import hashlib, html, json, math, os, random, re, sys, time, urllib.parse, urllib.request
from datetime import datetime, timezone, timedelta
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(ROOT))
OUT = os.path.join(REPO, 'cardnews')
KST = timezone(timedelta(hours=9))
NOW = datetime.now(KST)
SITE = 'https://baroapp.kr/cardnews/'
FEEDS = [
    dict(brand='데일리머니', site='thedailymoney.com', rss='https://www.thedailymoney.com/rss/allArticle.xml', theme='navy'),
    dict(brand='경제투데이', site='e-today.kr', rss='https://www.e-today.kr/rss/allArticle.xml', theme='red'),
]
PER_RUN = int(os.environ.get('CARDNEWS_PER_RUN', '1'))  # 매체마다 한 번에 몇 건
BAN = re.compile(r'(무조건|확정 수익|원금 보장|대박|급등 예상|사세요|매수하세요|매도하세요|추천 종목)')
SKIP = re.compile(r'(부고|인사\]|\[인사|\[부음|운세|오늘의 날씨|포토\]|\[포토|\[사진)')
W, H = 1080, 1350
THEMES = {
    'navy': dict(bg1=(11, 27, 51), bg2=(18, 52, 92), ink=(255, 255, 255), sub=(158, 201, 255), acc=(34, 211, 238), hi=(253, 230, 138)),
    'red': dict(bg1=(42, 10, 14), bg2=(107, 20, 32), ink=(255, 255, 255), sub=(245, 198, 198), acc=(248, 113, 113), hi=(253, 230, 138)),
}


def log(*a):
    print(*a, flush=True)


def get(url, timeout=25):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (GIP cardnews; +https://baroapp.kr/cardnews/)'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode('utf-8', 'replace')


def font(size, bold=True):
    cands = ['/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc' if bold else '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc',
             '/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc', '/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc']
    for c in cands:
        if os.path.exists(c):
            try:
                return ImageFont.truetype(c, size, index=1)  # index 1 = KR
            except Exception:
                return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def clean(t):
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t or ''))
    t = re.sub(r'\s+', ' ', t).strip()
    t = re.sub(r'\[[^\]]{0,20}기자\]|[가-힣]{2,4} 기자\s*=?|ⓒ.*$|무단 ?전재.*$|저작권자.*$', '', t)
    return t.strip()


def rss(feed):
    x = get(feed['rss'])
    items = []
    for m in re.finditer(r'<item>([\s\S]*?)</item>', x):
        it = m.group(1)
        g = lambda tag: (re.search(rf'<{tag}>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?</{tag}>', it) or [None, ''])[1]
        title, link = clean(g('title')), g('link').strip()
        if not title or not link or SKIP.search(title):
            continue
        items.append(dict(title=title, link=link.replace('http://', 'https://'), desc=clean(g('description')), **feed))
    return items


def body(link):
    try:
        x = get(link)
        m = re.search(r'id="article-view-content-div"[^>]*>([\s\S]*?)</article>', x) or re.search(r'itemprop="articleBody"[^>]*>([\s\S]*?)</div>', x)
        return clean(m.group(1)) if m else ''
    except Exception as e:
        log('본문 읽기 실패', link, str(e)[:80]); return ''


def sentences(t):
    return [s.strip() for s in re.split(r'(?<=[.!?。다요])\s+', t or '') if 14 <= len(s.strip()) <= 140]


def pick(t, n=3):
    ss = sentences(t)
    sc = []
    for i, s in enumerate(ss):
        v = 0
        if re.search(r'\d', s): v += 3
        if re.search(r'%|억|조|만 명|배|증가|감소|상승|하락|처음|최대|최저|발표|계획', s): v += 2
        if i < 4: v += 2
        if BAN.search(s): v -= 20
        sc.append((v, i, s))
    top = sorted(sc, reverse=True)[:n]
    return [s for _, _, s in sorted(top, key=lambda x: x[1])]


def gemini(title, text):
    key = os.environ.get('GEMINI_API_KEY')
    if not key or not text:
        return None
    prompt = ('너는 경제 매체 카드뉴스 편집자다. 아래는 우리 매체가 직접 쓴 기사다. 인스타그램 카드뉴스용으로 각색해라.\n'
              '규칙: 사실만, 기사에 없는 숫자·사실 금지, 투자 권유·수익 보장 표현 금지, 쉬운 말.\n'
              'JSON만 출력: {"hook":"첫 장 질문형 훅 28자 이내","points":["핵심1 60자 이내","핵심2","핵심3"],"view":"편집국 한마디 50자 이내(조언·관점, 투자 권유 아님)"}\n\n'
              f'제목: {title}\n본문: {text[:3500]}')
    try:
        req = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + key,
                                     data=json.dumps({'contents': [{'parts': [{'text': prompt}]}], 'generationConfig': {'temperature': 0.4, 'responseMimeType': 'application/json'}}).encode(),
                                     headers={'Content-Type': 'application/json'})
        with urllib.request.urlopen(req, timeout=60) as r:
            j = json.loads(r.read().decode())
        o = json.loads(j['candidates'][0]['content']['parts'][0]['text'])
        if BAN.search(json.dumps(o, ensure_ascii=False)):
            return None
        return dict(hook=o['hook'][:40], points=[p[:90] for p in o['points'][:3]], view=o.get('view', '')[:70])
    except Exception as e:
        log('제미나이 각색 실패 → 규칙 기반으로', str(e)[:100]); return None


# ───────────────────────── 그리기 ─────────────────────────
def wrap(d, text, f, maxw):
    out, line = [], ''
    for w in re.split(r'(\s+)', text):
        if not w: continue
        t = line + w
        if d.textlength(t, font=f) <= maxw: line = t; continue
        if line.strip(): out.append(line.strip())
        w = w.lstrip(); line = ''
        while d.textlength(w, font=f) > maxw:
            k = len(w)
            while k > 1 and d.textlength(w[:k], font=f) > maxw: k -= 1
            out.append(w[:k]); w = w[k:]
        line = w
    if line.strip(): out.append(line.strip())
    return out


def text(d, s, x, y, maxw, size, color, lh=1.4, maxl=None, bold=True):
    f = font(size, bold); ls = wrap(d, s, f, maxw)
    if maxl and len(ls) > maxl: ls = ls[:maxl]; ls[-1] = ls[-1][:-1] + '…'
    for i, l in enumerate(ls): d.text((x, y + i * size * lh), l, font=f, fill=color)
    return y + len(ls) * size * lh, len(ls)


def base(th):
    im = Image.new('RGB', (W, H), th['bg1']); d = ImageDraw.Draw(im)
    for yy in range(H):
        t = yy / H; d.line([(0, yy), (W, yy)], fill=tuple(int(th['bg1'][k] * (1 - t) + th['bg2'][k] * t) for k in range(3)))
    return im


def art(im, th, seed, box):
    x0, y0, x1, y1 = box; w, h = x1 - x0, y1 - y0
    r = random.Random(seed)
    layer = Image.new('RGBA', (w, h)); d = ImageDraw.Draw(layer)
    for yy in range(h):
        t = yy / h; c = tuple(int(th['acc'][k] * (1 - t) + th['bg2'][k] * t) for k in range(3))
        d.line([(0, yy), (w, yy)], fill=c + (255,))
    ov = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    for _ in range(16):
        cx, cy, rad = r.random() * w, r.random() * h, 40 + r.random() * 190
        col = (255, 255, 255) if r.random() > .3 else th['hi']
        one = Image.new('RGBA', (w, h), (0, 0, 0, 0))
        ImageDraw.Draw(one).ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=col + (int(30 + r.random() * 50),))
        ov = Image.alpha_composite(ov, one)
    layer = Image.alpha_composite(layer, ov.filter(ImageFilter.GaussianBlur(3)))
    d = ImageDraw.Draw(layer)
    pts = [(40 + k * (w - 80) / 8, h * (0.25 + r.random() * 0.5)) for k in range(9)]
    d.line(pts, fill=(255, 255, 255, 230), width=7, joint='curve')
    for p in pts[::2]: d.ellipse([p[0] - 9, p[1] - 9, p[0] + 9, p[1] + 9], fill=th['hi'] + (255,))
    mask = Image.new('L', (w, h), 0); ImageDraw.Draw(mask).rounded_rectangle([0, 0, w, h], 36, fill=255)
    im.paste(layer, (x0, y0), mask)
    ImageDraw.Draw(im).text((x0 + 24, y1 - 46), '일러스트 · 실제 사진 아님', font=font(22, False), fill=(255, 255, 255))


def frame(d, th, p, total, brand):
    d.text((80, 80), brand, font=font(32), fill=th['acc'])
    f = font(28); s = f'{p} / {total}'; d.text((W - 80 - d.textlength(s, font=f), 82), s, font=f, fill=th['sub'])
    d.rectangle([80, 134, 200, 142], fill=th['acc'])


def foot(d, th, s):
    text(d, s, 80, H - 100, W - 160, 24, th['sub'], 1.35, 2, bold=False)


def render(a, c, folder):
    th = THEMES[a['theme']]; seed = int(hashlib.md5(a['title'].encode()).hexdigest()[:8], 16)
    credit = f"출처: {a['brand']} · {a['site']}"
    pts = c['points'] or [a['desc'][:90]]
    total = 2 + len(pts) + (1 if c.get('view') else 0)
    files = []
    def save(im):
        n = len(files) + 1; fp = os.path.join(folder, f'{n}.jpg'); im.save(fp, quality=88); files.append(fp)
    im = base(th); d = ImageDraw.Draw(im); frame(d, th, 1, total, a['brand'])
    art(im, th, seed, (80, 190, W - 80, 750)); d = ImageDraw.Draw(im)
    d.text((80, 800), '오늘의 경제 핵심', font=font(34), fill=th['hi'])
    text(d, c['hook'], 80, 870, W - 160, 76, th['ink'], 1.25, 4)
    foot(d, th, credit + '  ·  넘겨서 보기 →'); save(im)
    for i, s in enumerate(pts):
        im = base(th); d = ImageDraw.Draw(im); frame(d, th, len(files) + 1, total, a['brand'])
        d.text((80, 200), f'{i + 1:02d}', font=font(150), fill=th['acc'])
        d.text((80, 410), '핵심 포인트', font=font(34), fill=th['sub'])
        f = font(66); nl = min(8, len(wrap(d, s, f, W - 160)))
        y = max(540, int((H - 160 + 470) / 2 - nl * 66 * 1.45 / 2))
        text(d, s, 80, y, W - 160, 66, th['ink'], 1.45, 8)
        foot(d, th, credit); save(im)
    if c.get('view'):
        im = base(th); d = ImageDraw.Draw(im); frame(d, th, len(files) + 1, total, a['brand'])
        d.text((80, 260), f"{a['brand']}의 한마디", font=font(44), fill=th['hi'])
        d.rectangle([80, 340, 90, 760], fill=th['acc'])
        text(d, c['view'], 120, 400, W - 220, 58, th['ink'], 1.45, 8)
        foot(d, th, '편집국 의견이며 투자 권유가 아닙니다.'); save(im)
    im = base(th); d = ImageDraw.Draw(im); frame(d, th, len(files) + 1, total, a['brand'])
    text(d, '더 자세한 기사는', 80, 380, W - 160, 64, th['sub'], 1.3, 1)
    text(d, a['site'], 80, 480, W - 160, 84, th['ink'], 1.2, 2)
    text(d, '에서 확인하세요', 80, 600, W - 160, 64, th['sub'], 1.3, 1)
    d.rectangle([80, 730, W - 80, 734], fill=th['acc'])
    text(d, '팔로우하시면 매일 경제 핵심을 받아 보실 수 있습니다', 80, 820, W - 160, 44, th['ink'], 1.4, 2)
    foot(d, th, credit); save(im)
    return files


def caption(a, c):
    tags = ['#경제뉴스', '#카드뉴스', '#오늘의경제', '#' + a['brand']]
    for w in re.findall(r'[가-힣A-Za-z0-9]{2,10}', re.sub(r'\[[^\]]*\]', '', a['title']))[:6]:
        w = re.sub(r'(은|는|이|가|을|를|의|에|도|로|와|과|에서|으로)$', '', w)
        if len(w) >= 2 and w not in ('어디', '어떻게', '무엇', '왜') and ('#' + w) not in tags: tags.append('#' + w)
    lines = [c['hook'], ''] + ['▪ ' + p for p in c['points']]
    if c.get('view'): lines += ['', '💬 ' + c['view']]
    lines += ['', f"원문: {a['link']}", f"더 자세한 기사는 {a['site']}에서 확인", '팔로우하시면 매일 경제 핵심을 받아 보실 수 있습니다', '', ' '.join(tags[:10])]
    return '\n'.join(lines)


# ───────────────────────── 송출 ─────────────────────────
def post_form(url, data):
    req = urllib.request.Request(url, data=urllib.parse.urlencode(data).encode(), method='POST')
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        body = e.read().decode('utf-8', 'replace')
        body = re.sub(r'access_token=[^&\s"]+', 'access_token=***', body)
        raise RuntimeError(f'HTTP {e.code} {url.split("?")[0].rsplit("/", 1)[-1]}: {body[:300]}')


def get_json(url):
    try:
        with urllib.request.urlopen(url, timeout=30) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        raise RuntimeError(f'HTTP {e.code} me: {e.read().decode("utf-8", "replace")[:300]}')


def ig_carousel(urls, cap):
    tok, uid = ''.join((os.environ.get('IG_TOKEN') or '').split()), os.environ.get('IG_USER_ID')
    if not tok: return 'DRY(Instagram 키 없음)'
    if not uid:  # 사용자 ID 비어 있으면 토큰으로 자동 조회
        q = urllib.parse.quote(tok)
        if tok.startswith('IG'):
            uid = get_json('https://graph.instagram.com/v21.0/me?fields=user_id&access_token=' + q).get('user_id')
        else:
            for pg in get_json('https://graph.facebook.com/v21.0/me/accounts?fields=instagram_business_account&access_token=' + q).get('data', []):
                if pg.get('instagram_business_account'): uid = pg['instagram_business_account']['id']; break
        if not uid: return 'SKIP(인스타 계정 ID를 찾지 못함 — 페이지 연결 확인)'
    b = ('https://graph.instagram.com/v21.0/' if tok.startswith('IG') else 'https://graph.facebook.com/v21.0/') + uid  # IGAA(인스타 로그인)·EAA(페이스북 로그인) 토큰 모두 지원
    kids = [post_form(b + '/media', {'image_url': u, 'is_carousel_item': 'true', 'access_token': tok})['id'] for u in urls]
    time.sleep(10)
    c = post_form(b + '/media', {'media_type': 'CAROUSEL', 'children': ','.join(kids), 'caption': cap, 'access_token': tok})
    time.sleep(15)
    return 'OK ' + post_form(b + '/media_publish', {'creation_id': c['id'], 'access_token': tok}).get('id', '')


def threads_carousel(urls, cap):
    tok, uid = ''.join((os.environ.get('THREADS_TOKEN') or '').split()), os.environ.get('THREADS_USER_ID')
    if not tok: return 'DRY(Threads 키 없음)'
    print('[check] threads token length', len(tok), 'starts_TH', tok[:2]=='TH', 'ascii', tok.isascii())
    if not uid: uid = get_json('https://graph.threads.net/v1.0/me?fields=id&access_token=' + urllib.parse.quote(tok)).get('id', 'me')
    b = f'https://graph.threads.net/v1.0/{uid}'
    kids = [post_form(b + '/threads', {'media_type': 'IMAGE', 'image_url': u, 'is_carousel_item': 'true', 'access_token': tok})['id'] for u in urls]
    time.sleep(10)
    c = post_form(b + '/threads', {'media_type': 'CAROUSEL', 'children': ','.join(kids), 'text': cap[:480], 'access_token': tok})
    time.sleep(10)
    return 'OK ' + post_form(b + '/threads_publish', {'creation_id': c['id'], 'access_token': tok}).get('id', '')


def wait_live(url, tries=12):
    for _ in range(tries):
        try:
            urllib.request.urlopen(urllib.request.Request(url, method='HEAD'), timeout=15); return True
        except Exception:
            time.sleep(20)
    return False


def main():
    os.makedirs(OUT, exist_ok=True)
    dbp = os.path.join(OUT, 'index.json')
    db = json.load(open(dbp, encoding='utf-8')) if os.path.exists(dbp) else {'sets': []}
    done = {s['link'] for s in db['sets']}
    made = []
    for feed in FEEDS:
        try:
            items = rss(feed)
        except Exception as e:
            log(feed['brand'], 'RSS 실패', str(e)[:100]); continue
        n = 0
        for a in items:
            if n >= PER_RUN: break
            if a['link'] in done: continue
            txt = body(a['link']) or a['desc']
            if len(txt) < 120: continue
            c = gemini(a['title'], txt) or dict(hook=a['title'][:40], points=pick(txt, 3), view='')
            if not c['points']: continue
            slug = NOW.strftime('%Y%m%d-%H%M') + '-' + hashlib.md5(a['link'].encode()).hexdigest()[:6]
            folder = os.path.join(OUT, NOW.strftime('%Y%m'), slug); os.makedirs(folder, exist_ok=True)
            files = render(a, c, folder)
            rel = [os.path.relpath(f, OUT).replace(os.sep, '/') for f in files]
            cap = caption(a, c)
            open(os.path.join(folder, 'caption.txt'), 'w', encoding='utf-8').write(cap)
            s = dict(at=NOW.strftime('%Y-%m-%d %H:%M'), brand=a['brand'], title=a['title'], link=a['link'], hook=c['hook'], files=rel,
                     caption=cap, by='제미나이 각색' if os.environ.get('GEMINI_API_KEY') and c.get('view') else '본문 핵심 문장', posted={})
            db['sets'].insert(0, s); made.append(s); n += 1; done.add(a['link'])
            log('카드 생성', a['brand'], a['title'][:40], len(files), '장')
    db['sets'] = db['sets'][:120]
    db['updated'] = NOW.strftime('%Y-%m-%d %H:%M KST')
    json.dump(db, open(dbp, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    if os.environ.get('CARDNEWS_PUBLISH') == '1' and made:
        # 커밋·배포가 끝난 뒤 두 번째 단계에서 실제 주소로 게시 (워크플로 참고)
        pass
    return made


def publish():
    """배포 후 실행: 아직 게시 안 된 세트를 인스타·스레드에 올림"""
    dbp = os.path.join(OUT, 'index.json'); db = json.load(open(dbp, encoding='utf-8'))
    sent = 0
    for s in db['sets'][:4]:
        if s.get('posted', {}).get('done'): continue
        if sent >= 1: break  # 한 번 실행에 1세트만 (하루 3회 = 하루 최대 3건)
        urls = [SITE + f for f in s['files']]
        if not wait_live(urls[0]): log('아직 배포 전', urls[0]); continue
        res = {}
        prev = s.get('posted', {})
        for name, fn in (('instagram', ig_carousel), ('threads', threads_carousel)):
            if str(prev.get(name, '')).startswith('OK'): res[name] = prev[name]; continue
            try: res[name] = fn(urls, s['caption'])
            except Exception as e: res[name] = 'ERR ' + str(e)[:400]
        oks = [k for k in ('instagram', 'threads') if str(res[k]).startswith('OK')]
        res['done'] = len(oks) == 2 or (bool(oks) and all(str(res[k]).startswith(('OK', 'DRY')) for k in ('instagram', 'threads')))
        if any(str(v).startswith(('OK', 'ERR')) for v in res.values()): sent += 1
        s['posted'] = res; log('송출', s['title'][:30], res)
    json.dump(db, open(dbp, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)


if __name__ == '__main__':
    publish() if (len(sys.argv) > 1 and sys.argv[1] == 'publish') else main()
