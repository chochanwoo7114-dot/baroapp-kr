#!/usr/bin/env python3
"""GIP 판매 엔진 — 쿠팡 파트너스 + GIP 자체 상품 → 판매 글 자동 작성 → Threads·Instagram 자동 게시 → 카톡 공유 페이지(baroapp.kr/deals/)

비용 0원 구조: GitHub Actions(공개 저장소 무료) + 쿠팡 파트너스 Open API(무료) + Meta 공식 API(무료).
비밀번호·키는 파일에 쓰지 않는다. 모두 GitHub 저장소 Secrets에서만 읽는다.
  COUPANG_ACCESS_KEY, COUPANG_SECRET_KEY        쿠팡 파트너스 > 추가 기능 > 파트너스 API
  THREADS_TOKEN, THREADS_USER_ID                 Meta 개발자 앱(Threads API) 장기 토큰
  IG_TOKEN, IG_USER_ID                           Instagram 프로페셔널 계정 토큰(Instagram Login)
키가 없으면 해당 단계만 건너뛰고(DRY), 나머지는 그대로 돈다.

법적 표시(공정위 추천·보증 심사지침): 쿠팡 링크가 들어간 글은 '첫 줄'에 대가성 문구를 넣는다(더보기 전에 보이게).
"""
import hmac, hashlib, json, os, random, sys, time, urllib.parse, urllib.request
from datetime import datetime, timezone, timedelta

ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(ROOT))
KST = timezone(timedelta(hours=9))
NOW = datetime.now(KST)
CFG = json.load(open(os.path.join(ROOT, 'config.json'), encoding='utf-8'))
DISCLOSE = '이 게시물은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.'
TAIL = '더 자세한 기사는 thedailymoney.com에서 확인'
LOG = []

def log(*a):
    s = ' '.join(str(x) for x in a); LOG.append(s); print(s, flush=True)

# ───────────────────────── 쿠팡 파트너스 Open API ─────────────────────────
CP_HOST = 'https://api-gateway.coupang.com'
CP_BASE = '/v2/providers/affiliate_open_api/apis/openapi/v1'

def cp_auth(method, path, query=''):
    ak, sk = os.environ.get('COUPANG_ACCESS_KEY', ''), os.environ.get('COUPANG_SECRET_KEY', '')
    dt = time.strftime('%y%m%dT%H%M%SZ', time.gmtime())
    msg = dt + method + path + query
    sig = hmac.new(sk.encode(), msg.encode(), hashlib.sha256).hexdigest()
    return f'CEA algorithm=HmacSHA256, access-key={ak}, signed-date={dt}, signature={sig}'

def cp(method, path, params=None, body=None):
    if not os.environ.get('COUPANG_ACCESS_KEY'):
        return None
    q = urllib.parse.urlencode(params or {})
    url = CP_HOST + path + ('?' + q if q else '')
    req = urllib.request.Request(url, method=method, data=json.dumps(body).encode() if body else None,
                                 headers={'Authorization': cp_auth(method, path, q), 'Content-Type': 'application/json;charset=UTF-8'})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read().decode())
    except Exception as e:
        log('쿠팡 API 오류', path, str(e)[:160]); return None

def cp_products():
    """오늘의 후보: 골드박스 + 카테고리 베스트 + 키워드 검색 (호출 수는 하루 몇십 회로 제한)"""
    out, sub = [], CFG.get('sub_id', 'gipdeals')
    r = cp('GET', CP_BASE + '/products/goldbox', {'subId': sub, 'imageSize': '512x512'})
    for p in (r or {}).get('data', [])[:CFG['goldbox_take']]:
        p['_src'] = '골드박스'; out.append(p)
    for cat in random.sample(CFG['best_categories'], k=min(2, len(CFG['best_categories']))):
        r = cp('GET', CP_BASE + f"/products/bestcategories/{cat['id']}", {'limit': 10, 'subId': sub, 'imageSize': '512x512'})
        for p in (r or {}).get('data', [])[:3]:
            p['_src'] = cat['name'] + ' 베스트'; out.append(p)
    kw = CFG['keywords'][NOW.timetuple().tm_yday % len(CFG['keywords'])]
    r = cp('GET', CP_BASE + '/products/search', {'keyword': kw, 'limit': 10, 'subId': sub, 'imageSize': '512x512'})
    for p in ((r or {}).get('data') or {}).get('productData', [])[:3]:
        p['_src'] = f'"{kw}" 검색'; out.append(p)
    if not os.environ.get('COUPANG_ACCESS_KEY'):
        # API 키 발급 전(최종 승인 전): 파트너스 화면에서 직접 만든 링크 사용
        today = NOW.strftime('%Y-%m-%d')
        man = [m for m in CFG.get('manual_coupang', []) if not m.get('until') or m['until'] >= today]  # 특가는 기한 지나면 자동 제외
        random.shuffle(man)
        # 제철 상품 먼저: 지금 달이 season_months 에 들면 그 상품을 앞으로(겨울 12~2월)
        now_seasons = {k for k, ms in CFG.get('season_months', {}).items() if NOW.month in ms}
        man.sort(key=lambda m: 0 if m.get('season') == 'sale' else 1 if m.get('season') in now_seasons else 2)  # 특가 → 제철 → 나머지
        out.extend(man)
    seen, uniq = set(), []
    for p in out:
        k = p.get('productId') or p.get('productUrl')
        if k and k not in seen: seen.add(k); uniq.append(p)
    return uniq

def cp_report():
    """어제까지 7일 성과(클릭·주문·수수료) — 월 목표 대비 진도 계산용"""
    end = (NOW - timedelta(days=1)).strftime('%Y%m%d'); start = (NOW - timedelta(days=7)).strftime('%Y%m%d')
    rep = {}
    for k in ('clicks', 'orders', 'commission'):
        r = cp('GET', CP_BASE + f'/reports/{k}', {'startDate': start, 'endDate': end})
        rep[k] = (r or {}).get('data')
    return rep

# ───────────────────────── 글 작성 (규칙 기반, 유료 AI 없음) ─────────────────────────
HOOKS = ['오늘의 추천 한 가지', '살까 말까 고민이라면 이것부터 확인', '생활이 조금 편해지는 물건', '선물 고민 중이라면 참고하세요', '장바구니에 담아 둘 만한 것', '일하는 책상 위 정리템']

WINTER_HOOKS = ['겨울 준비, 장바구니에 담아 둘 것', '추운 출근길에 챙기면 좋은 것', '난방비 걱정 덜어 주는 겨울 살림', '연말연시 선물로 고민 중이라면']

def won(n):
    try: return f"{int(n):,}원"
    except Exception: return ''

def tags(p):
    base = ['#쿠팡추천', '#오늘의딜', '#가성비', '#GIP딜']
    cat = (p.get('categoryName') or p.get('_src') or '').split()[0].replace('/', '')
    return ' '.join(base + ([f'#{cat}'] if cat else []))

def compose_cp(p, url):
    name = p.get('productName', '')[:60]
    price = won(p.get('productPrice'))
    rocket = '로켓배송 · ' if p.get('isRocket') else ''
    hook = random.choice(WINTER_HOOKS if p.get('season') == 'winter' else HOOKS)
    th = f"[광고] {DISCLOSE}\n\n{hook}\n\n✔ {name}\n✔ {rocket}{price}\n✔ 출처: {p.get('_src','쿠팡')}\n\n👉 {url}\n\n가격·재고는 바뀔 수 있어요. 구매 전 상세 페이지를 꼭 확인하세요.\n{tags(p)}"
    ig = th.replace(f"👉 {url}", "👉 프로필 링크 · baroapp.kr/deals 에서 바로 가기") + '\n\n' + TAIL
    kk = f"[광고] {DISCLOSE}\n{hook}\n{name} {price}\n{url}"
    return {'threads': th[:490], 'instagram': ig[:2100], 'kakao': kk}

def compose_own(item):
    th = f"[GIP 패밀리] {item['title']}\n\n{item['pitch']}\n\n👉 {item['url']}\n\n{item.get('tags','#GIP #국회일보사')}"
    return {'threads': th[:490], 'instagram': th.replace(item['url'], '프로필 링크 · ' + item['url']) + '\n\n' + TAIL, 'kakao': f"{item['title']}\n{item['pitch']}\n{item['url']}"}

def own_items():
    items = list(CFG['own_products'])
    try:
        books = json.load(open(os.path.join(REPO, 'data', 'books.json'), encoding='utf-8'))['books']
        for b in random.sample(books[:150], k=2):
            items.append({'title': f"『{b[2]}』 — 조찬우", 'pitch': f"{b[3]}. 이 책에서 바로 쓰는 것: " + ' · '.join(b[4][:3]) + '. 지금은 사전 예약(결제 없음).',
                          'url': 'https://intelcore.kr/books/', 'tags': '#GIPBOOKS #조찬우 #전자책'})
    except Exception as e:
        log('도서 목록 읽기 실패', e)
    return items

# ───────────────────────── 게시 (Meta 공식 API) ─────────────────────────
def post_form(url, data):
    req = urllib.request.Request(url, data=urllib.parse.urlencode(data).encode(), method='POST')
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())

def threads_publish(text, image=None):
    tok, uid = os.environ.get('THREADS_TOKEN'), os.environ.get('THREADS_USER_ID')
    if not (tok and uid): return 'DRY(Threads 키 없음)'
    base = f'https://graph.threads.net/v1.0/{uid}'
    d = {'media_type': 'IMAGE' if image else 'TEXT', 'text': text, 'access_token': tok}
    if image: d['image_url'] = image
    c = post_form(base + '/threads', d); time.sleep(8)
    r = post_form(base + '/threads_publish', {'creation_id': c['id'], 'access_token': tok})
    return 'OK ' + r.get('id', '')

def ig_publish(caption, image):
    tok, uid = os.environ.get('IG_TOKEN'), os.environ.get('IG_USER_ID')
    if not (tok and uid): return 'DRY(Instagram 키 없음)'
    if not image: return 'SKIP(이미지 없음)'
    base = f'https://graph.instagram.com/v21.0/{uid}'
    c = post_form(base + '/media', {'image_url': image, 'caption': caption, 'access_token': tok}); time.sleep(10)
    r = post_form(base + '/media_publish', {'creation_id': c['id'], 'access_token': tok})
    return 'OK ' + r.get('id', '')

# ───────────────────────── 실행 ─────────────────────────
def main():
    slot = os.environ.get('SLOT') or ('morning' if NOW.hour < 11 else 'noon' if NOW.hour < 17 else 'evening')
    plan = CFG['slots'][slot]
    posts = []
    cands = cp_products()
    log(f'[{NOW:%Y-%m-%d %H:%M} KST · {slot}] 쿠팡 후보 {len(cands)}개' + ('' if os.environ.get('COUPANG_ACCESS_KEY') else ' (API 키 발급 전 → 파트너스 화면에서 만든 링크 사용)'))
    for p in cands[:plan['coupang']]:
        url = p.get('productUrl') or ''
        posts.append({'kind': 'coupang', 'title': p.get('productName', '')[:60], 'price': p.get('productPrice'), 'image': p.get('productImage'),
                      'url': url, 'src': p.get('_src'), **compose_cp(p, url)})
    for it in random.sample(own_items(), k=min(plan['own'], len(own_items()))):
        posts.append({'kind': 'own', 'title': it['title'], 'image': it.get('image'), 'url': it['url'], **compose_own(it)})
    for ps in posts:
        try: ps['threads_result'] = threads_publish(ps['threads'], ps.get('image'))
        except Exception as e: ps['threads_result'] = 'ERR ' + str(e)[:120]
        try: ps['ig_result'] = ig_publish(ps['instagram'], ps.get('image')) if ps['kind'] == 'coupang' or ps.get('image') else 'SKIP(이미지 없음)'
        except Exception as e: ps['ig_result'] = 'ERR ' + str(e)[:120]
        log('-', ps['kind'], ps['title'][:30], '| Threads', ps['threads_result'], '| IG', ps['ig_result'])
    # 카톡 공유 페이지 데이터(오늘 것 누적, 최근 60개)
    dpath = os.path.join(REPO, 'deals', 'deals.json')
    try: old = json.load(open(dpath, encoding='utf-8'))['items']
    except Exception: old = []
    keep = [{k: ps.get(k) for k in ('kind', 'title', 'price', 'image', 'url', 'src', 'kakao')} | {'at': NOW.strftime('%Y-%m-%d %H:%M')} for ps in posts if ps.get('url')]
    items, seenu = [], set()
    for it in keep + old:  # 같은 상품·서비스가 여러 번 쌓이지 않게 주소 기준으로 한 번만
        u = it.get('url')
        if u in seenu: continue
        seenu.add(u); items.append(it)
    items = items[:60]
    rep = cp_report() if os.environ.get('COUPANG_ACCESS_KEY') else None
    json.dump({'updated': NOW.strftime('%Y-%m-%d %H:%M KST'), 'disclosure': DISCLOSE, 'items': items}, open(dpath, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    os.makedirs(os.path.join(ROOT, 'out'), exist_ok=True)
    json.dump({'at': NOW.isoformat(), 'slot': slot, 'posts': posts, 'report7d': rep, 'log': LOG},
              open(os.path.join(ROOT, 'out', 'latest.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if os.environ.get('GITHUB_STEP_SUMMARY'):
        open(os.environ['GITHUB_STEP_SUMMARY'], 'a', encoding='utf-8').write('## GIP 판매 엔진\n\n' + '\n'.join('- ' + x for x in LOG) + '\n')

if __name__ == '__main__':
    main()
