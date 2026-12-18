#!/usr/bin/env python3
"""두들 머니 에피소드 생성기 — 사용: python3 make.py episodes/ep01.json [출력폴더]. 장면 kind: hook·sub·sub2·cal·list·fly·jars·end. EP01 — 월급 사흘 만에 통장이 텅 비는 이유 3가지. 원고 → 음성 → SRT → 이미지 프롬프트 → 장면 이미지 → 영상(9:16) → 썸네일."""
import sys, os, math, json, wave, subprocess, cairocffi as cairo, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from tts import say
import draw as D
from PIL import Image
EP = json.load(open(sys.argv[1], encoding='utf-8')); OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'out', 'ep%02d' % EP['no']); os.makedirs(OUT + '/frames', exist_ok=True); os.makedirs(OUT + '/img', exist_ok=True)
W, H, FPS = 1080, 1920, 24
EP['scenes'] = [(x['kind'], x['line'], x['prompt_en'], x['prompt_ko']) for x in EP['scenes_full']]
LABEL = {x['kind']: x['label'] for x in EP['scenes_full']}
STYLE = 'minimal hand-drawn doodle, black marker stick figure with round white head, plain off-white paper background, one yellow accent color, thick wobbly lines, lots of empty space, no text, 9:16 vertical'

# 1) 음성 + 2) SRT
segs = []; t = 0.35; pcm = []; SR = None
for i, (k, line, _, _) in enumerate(EP['scenes']):
    wav = f'{OUT}/v{i}.wav'
    if not os.path.exists(wav): say(line, wav, sid=4, speed=1.05)
    a, sr = sf.read(wav, dtype='float32'); SR = sr
    if a.ndim > 1: a = a.mean(1)
    if not pcm: pcm.append(np.zeros(int(0.35 * sr), 'float32'))
    pcm.append(a); dur = len(a) / sr; segs.append((t, t + dur)); pcm.append(np.zeros(int(0.30 * sr), 'float32')); t += dur + 0.30
TOT = t + 0.6; pcm.append(np.zeros(int(0.6 * SR), 'float32'))
sf.write(f'{OUT}/voice.wav', np.concatenate(pcm), SR)
def ts(x): h, r = divmod(x, 3600); m, s = divmod(r, 60); return f'{int(h):02d}:{int(m):02d}:{int(s):02d},{int((s % 1) * 1000):03d}'
# 자막은 문장 단위로 잘게(한 화면 2줄 이내)
import re
cues = []
for (k, line, _, _), (a, b) in zip(EP['scenes'], segs):
    parts = [p.strip() for p in re.split(r'(?<=[.,?!])\s+', line) if p.strip()]
    L = sum(len(p) for p in parts); c = a
    for p in parts:
        d = (b - a) * len(p) / L; cues.append((c, c + d, p.replace('데일리머니 닷컴', 'thedailymoney.com'))); c += d
open(f"{OUT}/ep{EP['no']:02d}.srt", 'w').write('\n'.join(f'{i + 1}\n{ts(a)} --> {ts(b)}\n{s}\n' for i, (a, b, s) in enumerate(cues)))
# 3) 이미지 프롬프트(외부 이미지 생성기용)
open(f'{OUT}/image_prompts.txt', 'w').write('\n\n'.join(f'[장면 {i + 1}] {ko}\nPROMPT: {en}, {STYLE}' for i, (_, _, en, ko) in enumerate(EP['scenes'])))

# 4) 장면 그리기
def scene(k, lt, ctx):
    e = min(1, lt / 0.4)  # 등장 0.4초
    if k == 'hook':
        D.man(ctx, 380, 1250, 1.25, 'shock', 'shock', 11, lt); D.wallet(ctx, 600, 1000, 1.2, 12, True, lt)
    elif k == 'sub':
        D.phone(ctx, 560, 640, 1.5 * e + .01, 21, 5, (lt % 2.0) / 2.0); D.man(ctx, 300, 1300, 1.1, 'sad', 'sad', 22, lt)
    elif k == 'sub2':
        D.phone(ctx, 520, 640, 1.5, 31, max(0, 5 - int(lt * 2)), 0); D.man(ctx, 300, 1300, 1.1, 'tap', 'smile', 32, lt)
        for j in range(min(5, int(lt * 2))):
            ctx.set_source_rgb(*D.RED); ctx.set_line_width(9); cx, cy = 600 + (j % 3) * 90, 760 + (j // 3) * 105
            ctx.move_to(cx - 30, cy - 30); ctx.line_to(cx + 30, cy + 30); ctx.move_to(cx + 30, cy - 30); ctx.line_to(cx - 30, cy + 30); ctx.stroke()
    elif k == 'cal':
        D.calendar(ctx, 330, 560, 1.6, 41, int(lt * 4) % 21); D.man(ctx, 230, 1400, 1.0, 'shock', 'shock', 42, lt)
    elif k == 'list':
        D.man(ctx, 300, 1350, 1.15, 'point', 'smile', 51, lt); D.paper(ctx, 520, 640, 1.3, 52, ['', '', '', ''])
        ctx.set_source_rgb(*D.INK); ctx.set_line_width(6)
        for j in range(min(4, int(lt * 2.5) + 1)): D.wob(ctx, [(570, 760 + j * 91), (920, 760 + j * 91)], 53 + j, w=5)
    elif k == 'fly':
        D.man(ctx, 380, 1350, 1.2, 'sad', 'sad', 61, lt)
        for j in range(6):
            p = (lt * 0.6 + j / 6) % 1; D.coin(ctx, 520 + j * 70 + p * 200, 1100 - p * 700 + math.sin(j + lt * 3) * 30, 34, 62 + j)
    elif k == 'jars':
        a = min(1, lt / 2.0); b2 = max(0, min(1, (lt - 1.8) / 2.0))
        D.jar(ctx, 200, 700, 1.6, 71, '저축', a * .9, D.GRN); D.jar(ctx, 620, 700, 1.6, 72, '생활비', b2 * .75, D.ACC); D.man(ctx, 540, 1550, .8, 'happy' if lt > 2 else 'point', 'smile', 73, lt)
    elif k == 'end':
        D.man(ctx, 540, 1300, 1.35, 'happy', 'smile', 81, lt)

def caption(img, s):
    lines, cur = [], ''
    for w in s.split(' '):
        if len(cur) + len(w) > 15 and cur: lines.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    lines.append(cur)
    D.text(img, (W // 2, 1560), '\n'.join(lines[:3]), 76, stroke=8)

NF = int(TOT * FPS)
for f in range(NF):
    tt = f / FPS
    si = next((i for i, (a, b) in enumerate(segs) if tt < b + 0.3), len(segs) - 1); k = EP['scenes'][si][0]; lt = max(0, tt - segs[si][0])
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); ctx = cairo.Context(surf); ctx.set_source_rgb(.985, .975, .95); ctx.paint()
    scene(k, lt, ctx); img = D.to_pil(surf)
    D.text(img, (W // 2, 230), LABEL[k], 96, color=(20, 20, 26), stroke=10)
    D.text(img, (W // 2, 120), '두들 머니', 54, color=(200, 150, 20))
    cur = next((c for c in cues if c[0] <= tt < c[1]), None)
    if cur: caption(img, cur[2])
    if k == 'jars': D.text(img, (360, 1160), EP.get('jar_labels', ['저축', '생활비'])[0], 60, color=(30, 120, 60)); D.text(img, (780, 1160), EP.get('jar_labels', ['저축', '생활비'])[1], 60, color=(170, 120, 10))
    D.text(img, (W - 40, H - 40), 'AI 음성·자동 그림으로 제작', 30, color=(120, 120, 130), anchor='rs')
    img.save(f'{OUT}/frames/{f:05d}.jpg', quality=88)
    if f % int(FPS * 1) == 0 and k not in [x.split('_')[0] for x in os.listdir(OUT + '/img')]: img.save(f'{OUT}/img/{k}_{si + 1}.png')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', f'{OUT}/frames/%05d.jpg', '-i', f'{OUT}/voice.wav', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', f"{OUT}/doodle-money-ep{EP['no']:02d}.mp4"], check=True)

# 5) 썸네일(세로·가로)
for (tw, th, nm) in ((1080, 1920, 'thumb_9x16.jpg'), (1280, 720, 'thumb_16x9.jpg')):
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, tw, th); ctx = cairo.Context(surf); ctx.set_source_rgb(*D.ACC); ctx.paint()
    if th > tw: D.man(ctx, 330, 1650, 1.6, 'shock', 'shock', 91); D.wallet(ctx, 620, 1350, 1.3, 92, True, .3)
    else: D.man(ctx, 1000, 690, 1.25, 'shock', 'shock', 91); D.wallet(ctx, 720, 470, .9, 92, True, .3)
    img = D.to_pil(surf)
    if th > tw: D.text(img, (tw // 2, 420), '\n'.join(EP['thumb']), 150, stroke=12); D.text(img, (tw // 2, 820), EP['thumb_sub'], 110, color=(210, 40, 40), stroke=10)
    else: D.text(img, (40, 250), '\n'.join(EP['thumb']), 120, anchor='lm', stroke=10); D.text(img, (40, 560), EP['thumb_sub'], 96, color=(210, 40, 40), anchor='lm', stroke=8)
    img.save(f'{OUT}/{nm}', quality=92)
json.dump(dict({k: v for k, v in EP.items() if k != 'scenes'}, dur=round(TOT, 1), cues=len(cues)), open(f'{OUT}/episode.json', 'w'), ensure_ascii=False, indent=1)
print('ok', round(TOT, 1), 's', NF, 'frames')
