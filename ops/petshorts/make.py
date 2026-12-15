#!/usr/bin/env python3
"""반려동물 쇼츠 자동 제작 (2026-12-15)
- 출처: 위키미디어 공용의 자유 이용 허락 영상만(퍼블릭 도메인·CC0·CC BY·CC BY-SA) — 남의 SNS 영상은 쓰지 않음
- 가공: 9:16 세로, 움직임이 큰 구간 12초, 위 훅 자막·아래 출처 표기·끝 화면(baroapp.kr)
- 결과: pets/YYYYMMDD-n.mp4 + pets/index.json (최근 30개 유지)"""
import json, os, random, re, subprocess, sys, urllib.request, urllib.parse, datetime, hashlib
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'pets'); os.makedirs(OUT, exist_ok=True)
DBF = os.path.join(OUT, 'index.json')
UA = {'User-Agent': 'GIP-PetShorts/1.0 (https://baroapp.kr/pets/; news@dailypress.co.kr)'}
WORDS = {'dog': re.compile(r'\b(dog|dogs|puppy|puppies|hund|chien|perro|cane|shiba|corgi|retriever|husky|beagle|poodle|terrier)\b', re.I),
         'cat': re.compile(r'\b(cat|cats|kitten|kittens|kitty|katze|chat|gato|gatto|neko)\b', re.I)}
BAD = re.compile(r'compilation|tiktok|youtube|funniest|vine|news|slaughter|dead|injur|abuse|fight', re.I)
OKLIC = re.compile(r'^(public domain|pd|cc0|cc by(-sa)? ?[0-9.]*)', re.I)
QUERIES = {'dog': ['puppy playing', 'dog playing', 'funny dog', 'dog running', 'dog snow'],
           'cat': ['kitten playing', 'cat playing', 'funny cat', 'cat jumping', 'cat box']}
HOOKS = {'dog': ['댕댕이 텐션 무엇 🐶', '산책 나가자는 말에 이 반응 🐕', '오늘도 행복 충전 중인 멍멍이', '이 꼬리 속도 실화? 🐾', '집사보다 바쁜 강아지 일상'],
         'cat': ['냥이의 계획은 완벽했다 😼', '집사 기절 주의 🐱', '고양이 액체설 또 증명', '박스만 보면 못 참는 냥', '오늘의 냥냥펀치 🐾']}
def api(params):
    q = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({**params, 'format': 'json', 'origin': '*'})
    with urllib.request.urlopen(urllib.request.Request(q, headers=UA), timeout=40) as r: return json.loads(r.read())
def load():
    try: return json.load(open(DBF, encoding='utf-8'))
    except Exception: return {'items': []}
def pick(kind, used):
    for q in random.sample(QUERIES[kind], len(QUERIES[kind])):
        d = api({'action': 'query', 'generator': 'search', 'gsrsearch': f'{q} filetype:video', 'gsrnamespace': 6, 'gsrlimit': 40,
                 'prop': 'imageinfo', 'iiprop': 'url|size|mediatype|extmetadata', 'iiextmetadatafilter': 'LicenseShortName|Artist|UsageTerms'})
        pages = list((d.get('query') or {}).get('pages', {}).values()); random.shuffle(pages)
        for p in pages:
            ii = (p.get('imageinfo') or [{}])[0]; t = p.get('title', '')
            if t in used or not ii.get('url'): continue
            if not WORDS[kind].search(t) or BAD.search(t): continue
            if ii.get('size', 0) > 80_000_000 or ii.get('size', 0) < 200_000: continue
            em = ii.get('extmetadata', {}); lic = (em.get('LicenseShortName', {}) or {}).get('value', '')
            if not OKLIC.match(lic.strip()): continue
            artist = re.sub('<[^>]+>', '', (em.get('Artist', {}) or {}).get('value', '')).strip()[:60] or 'Wikimedia Commons'
            return {'title': t, 'url': ii['url'], 'license': lic, 'artist': artist, 'page': 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(t.replace(' ', '_'))}
    return None
def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: raise RuntimeError(r.stderr[-600:])
    return r
def duration(f):
    return float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nk=1:nw=1', f]).stdout.strip() or 0)
def busiest(f, dur, win=12):
    # 장면 변화 점수가 가장 큰 구간 시작점
    try:
        r = subprocess.run(['ffmpeg', '-i', f, '-vf', "select='gt(scene,0.08)',showinfo", '-an', '-f', 'null', '-'], capture_output=True, text=True, timeout=240)
        ts = [float(x) for x in re.findall(r'pts_time:([0-9.]+)', r.stderr)]
    except Exception: ts = []
    if dur <= win + 1: return 0.0
    if not ts: return max(0.0, min(dur - win, dur * 0.2))
    best, bs = 0.0, -1
    for s in [i * 1.0 for i in range(int(dur - win) + 1)]:
        c = sum(1 for t in ts if s <= t < s + win)
        if c > bs: best, bs = s, c
    return best
FONT = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
def esc(t):
    t = re.sub(r'[\U00010000-\U0010FFFF\u2600-\u27BF\uFE0F]', '', t).strip()
    return t.replace('\\', '\\\\').replace(':', '\\:').replace("'", "’").replace('%', '\\%')
def make(kind, src, out, hook):
    raw = out + '.src'
    with urllib.request.urlopen(urllib.request.Request(src['url'], headers=UA), timeout=120) as r, open(raw, 'wb') as w: w.write(r.read())
    dur = duration(raw); st = busiest(raw, dur); ln = min(12.0, max(5.0, dur - st))
    credit = f"영상: {src['artist']} · {src['license']} · Wikimedia Commons"
    vf = ("[0:v]split=2[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=24:2,eq=brightness=-0.08[bg];"
          "[b]scale=1080:1920:force_original_aspect_ratio=decrease[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,"
          f"drawbox=x=0:y=150:w=1080:h=190:color=black@0.45:t=fill,drawtext=fontfile={FONT}:text='{esc(hook)}':fontsize=66:fontcolor=white:x=(w-text_w)/2:y=205,"
          f"drawtext=fontfile={FONT}:text='{esc(credit)}':fontsize=26:fontcolor=white@0.85:x=(w-text_w)/2:y=1790,"
          f"drawtext=fontfile={FONT}:text='매일 웃음 한 컷 · baroapp.kr/pets':fontsize=36:fontcolor=0xFDE68A:x=(w-text_w)/2:y=1730:enable='gte(t,{ln-3:.1f})'[v]")
    run(['ffmpeg', '-y', '-ss', f'{st:.2f}', '-t', f'{ln:.2f}', '-i', raw, '-f', 'lavfi', '-t', f'{ln:.2f}', '-i', 'anullsrc=r=44100:cl=stereo',
         '-filter_complex', vf, '-map', '[v]', '-map', '1:a', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-pix_fmt', 'yuv420p',
         '-c:a', 'aac', '-b:a', '64k', '-shortest', '-movflags', '+faststart', out])
    os.remove(raw)
    return ln
def main(n=2):
    db = load(); used = {i['src']['title'] for i in db['items']}
    day = datetime.datetime.utcnow() + datetime.timedelta(hours=9); made = 0
    for k in range(n):
        kind = ['dog', 'cat'][(day.toordinal() + k) % 2]
        src = pick(kind, used)
        if not src: print('no source', kind); continue
        used.add(src['title']); hook = random.choice(HOOKS[kind])
        name = day.strftime('%Y%m%d-%H%M') + f'-{k+1}.mp4'
        try:
            ln = make(kind, src, os.path.join(OUT, name), hook)
        except Exception as e:
            print('fail', src['title'], e); continue
        db['items'].insert(0, {'file': name, 'kind': kind, 'hook': hook, 'sec': round(ln, 1), 'at': day.strftime('%Y-%m-%d %H:%M'), 'src': src,
                               'caption': f"{hook}\n\n영상 출처: {src['artist']} ({src['license']}) · Wikimedia Commons\n매일 웃음 한 컷 👉 baroapp.kr/pets\n\n#강아지 #고양이 #반려동물 #댕댕이 #냥스타그램 #shorts", 'posted': {}})
        made += 1; print('made', name, src['title'], src['license'])
    keep = db['items'][:30]
    for it in db['items'][30:]:
        try: os.remove(os.path.join(OUT, it['file']))
        except Exception: pass
    db['items'] = keep; db['updated'] = day.strftime('%Y-%m-%d %H:%M')
    json.dump(db, open(DBF, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('made', made)
if __name__ == '__main__': main(int(sys.argv[1]) if len(sys.argv) > 1 else 2)
