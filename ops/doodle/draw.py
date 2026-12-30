"""두들 머니 — 손그림 막대 인간 장면 그리기(cairo + PIL). 원작 캐릭터 '두두'(GIP 오리지널, 기존 캐릭터를 따라 그리지 않음)."""
import math, random, cairocffi as cairo
from PIL import Image, ImageDraw, ImageFont
import os
FONT_B = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts', 'Gaegu-Bold.ttf')
INK = (0.08, 0.08, 0.10); ACC = (0.98, 0.78, 0.18); RED = (0.90, 0.25, 0.22); BLUE = (0.16, 0.45, 0.85); GRN = (0.15, 0.62, 0.35)

def wob(ctx, pts, seed, amp=2.2, w=7, col=INK, close=False):
    r = random.Random(seed); ctx.set_source_rgb(*col); ctx.set_line_width(w); ctx.set_line_cap(cairo.LINE_CAP_ROUND); ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    P = []
    for i in range(len(pts) - (0 if close else 1)):
        (x1, y1), (x2, y2) = pts[i], pts[(i + 1) % len(pts)]
        n = max(2, int(math.hypot(x2 - x1, y2 - y1) / 18))
        for k in range(n):
            t = k / n; P.append((x1 + (x2 - x1) * t + r.uniform(-amp, amp), y1 + (y2 - y1) * t + r.uniform(-amp, amp)))
    P.append(pts[0] if close else pts[-1])
    ctx.move_to(*P[0])
    for p in P[1:]: ctx.line_to(*p)
    ctx.stroke()

def circ(ctx, cx, cy, r, seed, w=7, col=INK, fill=None, amp=1.8):
    rr = random.Random(seed); n = 28
    pts = [(cx + (r + rr.uniform(-amp, amp)) * math.cos(2 * math.pi * i / n), cy + (r + rr.uniform(-amp, amp)) * math.sin(2 * math.pi * i / n)) for i in range(n)]
    if fill:
        ctx.set_source_rgb(*fill); ctx.move_to(*pts[0]); [ctx.line_to(*p) for p in pts[1:]]; ctx.close_path(); ctx.fill()
    wob(ctx, pts, seed + 1, amp=0.6, w=w, col=col, close=True)

def man(ctx, x, y, s=1.0, pose='stand', face='smile', seed=1, t=0.0):
    """x,y = 발 사이 바닥 중심. s 배율. pose: stand/shock/point/happy/sad/think/tap"""
    b = math.sin(t * 6) * 6 * s
    hy = y - 330 * s + b; ny = y - 270 * s + b; hipy = y - 140 * s + b
    circ(ctx, x, hy, 52 * s, seed, w=7 * s, fill=(1, 1, 1))
    wob(ctx, [(x, ny + 0), (x, hipy)], seed + 2, w=8 * s)
    wob(ctx, [(x, hipy), (x - 45 * s, y)], seed + 3, w=8 * s); wob(ctx, [(x, hipy), (x + 45 * s, y)], seed + 4, w=8 * s)
    sy = ny + 30 * s
    arms = {'stand': [(-60, 90), (60, 90)], 'shock': [(-80, -60), (80, -60)], 'point': [(-55, 95), (110, -20)], 'happy': [(-85, -70), (85, -70)],
            'sad': [(-35, 110), (35, 110)], 'think': [(-55, 95), (30, -40)], 'tap': [(-55, 95), (85, 10)]}[pose]
    for i, (ax, ay) in enumerate(arms):
        wob(ctx, [(x, sy), (x + ax * s, sy + ay * s)], seed + 5 + i, w=8 * s)
    # 얼굴
    ctx.set_source_rgb(*INK)
    ex = 18 * s; ey = hy - 8 * s
    if face in ('shock',):
        circ(ctx, x - ex, ey, 9 * s, seed + 9, w=4 * s); circ(ctx, x + ex, ey, 9 * s, seed + 10, w=4 * s); circ(ctx, x, hy + 24 * s, 11 * s, seed + 11, w=4 * s)
    else:
        for dx in (-ex, ex): ctx.arc(x + dx, ey, 5.5 * s, 0, 2 * math.pi); ctx.fill()
        ctx.set_line_width(5 * s)
        if face == 'smile': ctx.arc(x, hy + 8 * s, 20 * s, 0.15 * math.pi, 0.85 * math.pi); ctx.stroke()
        elif face == 'sad': ctx.arc(x, hy + 34 * s, 18 * s, 1.15 * math.pi, 1.85 * math.pi); ctx.stroke()
        else: ctx.move_to(x - 14 * s, hy + 22 * s); ctx.line_to(x + 14 * s, hy + 22 * s); ctx.stroke()
    if face == 'shock' or pose == 'sad':  # 땀방울
        ctx.set_source_rgb(*BLUE); ctx.move_to(x + 62 * s, hy - 30 * s); ctx.curve_to(x + 50 * s, hy - 5 * s, x + 74 * s, hy - 5 * s, x + 62 * s, hy - 30 * s); ctx.fill()

def coin(ctx, x, y, r, seed):
    circ(ctx, x, y, r, seed, w=5, fill=ACC); ctx.set_source_rgb(*INK); ctx.set_line_width(4)
    ctx.move_to(x - r * .3, y - r * .35); ctx.line_to(x - r * .12, y + r * .35); ctx.line_to(x, y); ctx.line_to(x + r * .12, y + r * .35); ctx.line_to(x + r * .3, y - r * .35); ctx.stroke()

def rect(ctx, x, y, w, h, seed, fill=None, lw=7, col=INK):
    if fill: ctx.set_source_rgb(*fill); ctx.rectangle(x, y, w, h); ctx.fill()
    wob(ctx, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], seed, w=lw, col=col, close=True)

def phone(ctx, x, y, s, seed, icons=5, drain=0.0):
    rect(ctx, x, y, 230 * s, 420 * s, seed, fill=(1, 1, 1))
    cols = [RED, BLUE, GRN, ACC, (0.55, 0.3, 0.8)]
    for i in range(icons):
        cx, cy = x + (55 + (i % 3) * 60) * s, y + (70 + (i // 3) * 70) * s
        rect(ctx, cx - 22 * s, cy - 22 * s, 44 * s, 44 * s, seed + 10 + i, fill=cols[i % 5], lw=4)
    for k in range(3):
        if drain > k / 3: coin(ctx, x + 115 * s + (k - 1) * 30 * s, min(y + 420 * s + (drain * 3 - k) * 120 * s, 1450), 22 * s, seed + 30 + k)

def jar(ctx, x, y, s, seed, label, level, col):
    wob(ctx, [(x, y), (x, y + 260 * s), (x + 200 * s, y + 260 * s), (x + 200 * s, y)], seed, w=7)
    ctx.set_source_rgba(*col, .55); ctx.rectangle(x + 6, y + 260 * s - level * 250 * s, 200 * s - 12, level * 250 * s - 4); ctx.fill()
    return (x + 100 * s, y + 300 * s, label)

def calendar(ctx, x, y, s, seed, marks=0):
    rect(ctx, x, y, 420 * s, 360 * s, seed, fill=(1, 1, 1)); rect(ctx, x, y, 420 * s, 70 * s, seed + 1, fill=RED, lw=5)
    for i in range(20):
        cx, cy = x + (40 + (i % 5) * 85) * s, y + (110 + (i // 5) * 65) * s
        if i < marks:
            rect(ctx, cx - 20 * s, cy - 18 * s, 50 * s, 34 * s, seed + 5 + i, fill=BLUE, lw=3)
        else:
            ctx.set_source_rgb(*INK); ctx.arc(cx + 5 * s, cy, 4 * s, 0, 2 * math.pi); ctx.fill()

def wallet(ctx, x, y, s, seed, empty=True, t=0.0):
    rect(ctx, x, y, 300 * s, 190 * s, seed, fill=(0.75, 0.55, 0.35))
    if empty:  # 나방
        for k in range(2):
            mx, my = x + (90 + k * 120) * s + math.sin(t * 5 + k) * 20, y - (60 + k * 30) * s - t * 30
            ctx.set_source_rgb(*INK); ctx.set_line_width(4)
            ctx.move_to(mx, my); ctx.line_to(mx - 22, my - 14 * abs(math.sin(t * 12))); ctx.move_to(mx, my); ctx.line_to(mx + 22, my - 14 * abs(math.sin(t * 12))); ctx.stroke()

def paper(ctx, x, y, s, seed, lines):
    rect(ctx, x, y, 380 * s, 120 + 70 * len(lines) * s, seed, fill=(1, 1, 0.94))
    return [(x + 30 * s, y + (60 + 70 * i) * s, t) for i, t in enumerate(lines)]

def text(img, xy, s, size, color=(20, 20, 26), anchor='mm', stroke=0, stroke_fill=(255, 255, 255)):
    d = ImageDraw.Draw(img); f = ImageFont.truetype(FONT_B, size)
    if '\n' in s:
        d.multiline_text(xy, s, font=f, fill=color, anchor={'mm': 'ma', 'lm': 'la'}.get(anchor, anchor), align='left' if anchor == 'lm' else 'center', stroke_width=stroke, stroke_fill=stroke_fill, spacing=12)
    else:
        d.text(xy, s, font=f, fill=color, anchor=anchor, stroke_width=stroke, stroke_fill=stroke_fill)

def to_pil(surf):
    w, h = surf.get_width(), surf.get_height()
    return Image.frombuffer('RGBA', (w, h), bytes(surf.get_data()), 'raw', 'BGRA', 0, 1).convert('RGB')
