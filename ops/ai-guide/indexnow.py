#!/usr/bin/env python3
"""GIP AI 홍보 자동화 — 24개 홈 새 글·안내 페이지를 IndexNow(빙·네이버·얀덱스 공용)로 매일 알림.
ChatGPT 검색은 빙 색인을, 네이버 AI 브리핑은 네이버 색인을 씁니다."""
import json, re, urllib.request, sys
KEY = '78c3124981b88eb812880ecdc18b00d2'
HOSTS = ['globalinvestpartner.com','baroapp.kr','www.gipax.kr','intelcore.kr','kidsmoneyai.com','policyfund.co.kr','www.fingame.kr','gipguard.kr','newsengineai.com','bojo24.co.kr','matgimai.com','bizauto.co.kr']
UA = {'User-Agent': 'GIP-IndexNow/1.0 (+https://globalinvestpartner.com/ai/)'}
def get(u):
    import time
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30) as r: return r.read().decode('utf-8', 'replace')
        except Exception:
            if i == 2: raise
            time.sleep(5 * (i + 1))
tot = 0
for h in HOSTS:
    try:
        urls = re.findall(r'<loc>\s*([^<\s]+)\s*</loc>', get(f'https://{h}/sitemap.xml'))
    except Exception as e:
        print(h, 'sitemap ERR', e); urls = []
    urls = [u for u in urls if h.replace('www.', '') in u][:9000] or [f'https://{h}/']
    for extra in ('llms.txt',):
        urls.append(f'https://{h}/{extra}')
    body = json.dumps({'host': h, 'key': KEY, 'keyLocation': f'https://{h}/{KEY}.txt', 'urlList': urls}).encode()
    try:
        req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, headers={'Content-Type': 'application/json; charset=utf-8', **UA}, method='POST')
        with urllib.request.urlopen(req, timeout=30) as r: print(h, len(urls), 'urls →', r.status)
        tot += len(urls)
    except urllib.error.HTTPError as e:
        print(h, len(urls), 'urls → HTTP', e.code, e.read()[:200])
    except Exception as e:
        print(h, 'ERR', e)
print('total', tot)
