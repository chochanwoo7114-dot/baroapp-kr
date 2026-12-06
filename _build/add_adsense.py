# 모든 페이지 <head> 에 애드센스 코드 삽입(중복 방지). 빌드 스크립트 실행 뒤 마지막에 실행: python3 _build/add_adsense.py .
import os, sys
SITE = sys.argv[1] if len(sys.argv) > 1 else "."
TAG = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2197378415423766" crossorigin="anonymous"></script>'
n = 0
for d, ds, fs in os.walk(SITE):
    ds[:] = [x for x in ds if not x.startswith(('.', '_')) and x not in ('l',)]
    for f in fs:
        if not f.endswith('.html') or f.startswith(('google', 'naver')): continue
        p = os.path.join(d, f); s = open(p, encoding='utf-8').read()
        if 'ca-pub-2197378415423766' in s or '</head>' not in s: continue
        open(p, 'w', encoding='utf-8').write(s.replace('</head>', TAG + '\n</head>', 1)); n += 1
print('adsense added', n)
