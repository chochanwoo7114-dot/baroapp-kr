"""GIP 쿠팡 셀렉트 — 매일 새로 고침 (2026-12-14)
deals/coupang/today.json 을 만듭니다. 판매 엔진과 같은 워크플로에서 하루 세 번 돕니다.

- 오늘의 세일: 쿠팡 파트너스 기획전·골드박스 링크(기한 지난 것은 자동 제외) + 판매 엔진이 고른 골드박스 상품
- 베스트 100: 파트너스 API 키가 있으면 카테고리 베스트 API로 매일 새로 받음.
              키가 없으면(최종 승인 전) seed.json 의 리뷰 많은 인기 상품을 날마다 다른 순서로 보여 주고 '오늘의 추천 12'를 교체
- 겨울 베스트 100: 키가 있으면 겨울 키워드 검색 API로 매일 새로 받음. 없으면 seed.json 을 같은 방식으로 교체
키는 저장소 Secrets 에만 둡니다(파일에 쓰지 않음).
"""
import json, os, random, sys
from datetime import datetime, timezone, timedelta

ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(ROOT))
sys.path.insert(0, ROOT)
KST = timezone(timedelta(hours=9))
NOW = datetime.now(KST)
TODAY = NOW.strftime('%Y-%m-%d')
SEED = json.load(open(os.path.join(REPO, 'deals', 'coupang', 'seed.json'), encoding='utf-8'))
WINTER_KW = ['롱패딩', '경량패딩', '전기요', '온수매트', '핫팩', '방한장갑', '넥워머', '발열내의', '방한화', '가습기']
BEST_CATS = [(1001, '여성패션'), (1010, '뷰티'), (1012, '식품'), (1013, '주방용품'), (1014, '생활용품'),
             (1015, '홈인테리어'), (1016, '가전디지털'), (1024, '헬스/건강식품'), (1011, '출산/유아동'), (1029, '반려동물용품')]


def from_api(p, src):
    return dict(k=src, t=p.get('productName', ''), p=p.get('productPrice') or 0, o=0, rc=0,
                img=p.get('productImage', ''), u=p.get('productUrl', ''), rank=p.get('rank'), rocket=bool(p.get('isRocket')))


def api_lists():
    if not os.environ.get('COUPANG_ACCESS_KEY'):
        return None, None
    import engine  # 같은 폴더의 판매 엔진: 인증·호출 함수 재사용
    sub = engine.CFG.get('sub_id', 'gipdeals')
    best, win = [], []
    for cid, name in BEST_CATS:
        r = engine.cp('GET', engine.CP_BASE + f'/products/bestcategories/{cid}', {'limit': 10, 'subId': sub, 'imageSize': '512x512'})
        best += [from_api(p, name) for p in (r or {}).get('data', [])[:10]]
    for kw in WINTER_KW:
        r = engine.cp('GET', engine.CP_BASE + '/products/search', {'keyword': kw, 'limit': 10, 'subId': sub, 'imageSize': '512x512'})
        win += [from_api(p, kw) for p in ((r or {}).get('data') or {}).get('productData', [])[:10]]
    return (best[:100] or None), (win[:100] or None)


def rotate(items, salt):
    """날마다 다른 순서 + 오늘의 추천 12개(매일 다음 12개로 넘어가 전 상품이 돌아가며 맨 앞에)"""
    n = len(items)
    if not n:
        return [], []
    day = NOW.timetuple().tm_yday + NOW.year * 366
    start = (day * 12) % n
    picks = [(start + i) % n for i in range(min(12, n))]
    rest = [i for i in range(n) if i not in picks]
    random.Random(f'{TODAY}-{salt}').shuffle(rest)
    order = picks + rest
    return [items[i] for i in order], list(range(len(picks)))


def main():
    best_api, win_api = api_lists()
    best_src = '쿠팡 카테고리 베스트(파트너스 API, 오늘 기준)' if best_api else '리뷰가 많은 인기 상품(쿠팡 파트너스 검색 기준)'
    win_src = '겨울 키워드 검색(파트너스 API, 오늘 기준)' if win_api else '겨울 키워드별 리뷰가 많은 상품(쿠팡 파트너스 검색 기준)'
    best, best_new = rotate(best_api or SEED['best'], 'best')
    win, win_new = rotate(win_api or SEED['winter'], 'winter')
    if best_api:
        best, best_new = best_api, list(range(min(12, len(best_api))))
    if win_api:
        win, win_new = win_api, list(range(min(12, len(win_api))))

    ev = [e for e in SEED['events'] if not e.get('end') or e['end'] >= TODAY]
    ev.sort(key=lambda e: (0 if e['id'] == 2861 else 1, e.get('end') or '9999'))
    gold = []
    try:
        d = json.load(open(os.path.join(REPO, 'deals', 'deals.json'), encoding='utf-8'))
        gold = [dict(t=x['title'], p=x.get('price') or 0, img=x.get('image', ''), u=x['url'], k=x.get('src', ''))
                for x in d.get('items', []) if x.get('kind') == 'coupang' and '골드박스' in (x.get('src') or '')]
    except Exception:
        pass

    out = dict(updated=NOW.strftime('%Y-%m-%d %H:%M KST'), trackingCode=SEED['trackingCode'],
               disclosure='이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.',
               sale=dict(events=ev, gold=gold), best=dict(src=best_src, items=best, new=best_new),
               winter=dict(src=win_src, items=win, new=win_new), banners=SEED['banners'])
    path = os.path.join(REPO, 'deals', 'coupang', 'today.json')
    json.dump(out, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'[{TODAY}] 세일 기획전 {len(ev)} · 골드박스 {len(gold)} · 베스트 {len(best)} · 겨울 {len(win)} → {path}')


if __name__ == '__main__':
    main()
