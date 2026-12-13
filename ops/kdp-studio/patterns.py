"""GIP KDP 스튜디오 — 코드로 그리는 컬러링 무늬 엔진 (벡터, 모든 칸이 닫힌 선)
각 함수: draw_xxx(ctx, cx, cy, R, rng, paint=None)
  paint=None  → 선화(컬러링 페이지)
  paint=fn(k) → k번째 층을 색으로 채운 컬러판(표지·미리보기용)
"""
import math

LW_MAIN, LW_DETAIL = 1.8, 1.05          # 인쇄 후 끊김 방지: 최소 0.75pt 이상
OBANG = [(0.12, 0.37, 0.66), (0.78, 0.06, 0.18), (0.95, 0.72, 0.02), (0.18, 0.49, 0.36), (0.97, 0.95, 0.90), (0.10, 0.10, 0.12)]


def P(cx, cy, r, a):
    return cx + r * math.cos(a), cy + r * math.sin(a)


def finish(ctx, paint, k, lw=None):
    lw = lw or LW_MAIN
    if paint:
        ctx.set_source_rgb(*paint(k)); ctx.fill_preserve()
    ctx.set_source_rgb(0, 0, 0); ctx.set_line_width(lw); ctx.stroke()


def circle(ctx, cx, cy, r, paint=None, k=0, lw=None):
    ctx.new_path(); ctx.arc(cx, cy, r, 0, 2 * math.pi); ctx.close_path(); finish(ctx, paint, k, lw)


def petal(ctx, cx, cy, r0, r1, a, half, shape='point'):
    """r0에서 r1까지 뻗는 꽃잎 하나(닫힌 경로)"""
    x0, y0 = P(cx, cy, r0, a - half * 0.55); x1, y1 = P(cx, cy, r0, a + half * 0.55)
    tx, ty = P(cx, cy, r1, a)
    rm = r0 + (r1 - r0) * (0.62 if shape == 'point' else 0.85)
    c1 = P(cx, cy, rm, a - half); c2 = P(cx, cy, rm, a + half)
    ctx.new_path(); ctx.move_to(x0, y0)
    if shape == 'heart':
        m = P(cx, cy, r1 * 0.94, a)
        ctx.curve_to(*c1, *P(cx, cy, r1, a - half * 0.5), *m)
        ctx.curve_to(*P(cx, cy, r1, a + half * 0.5), *c2, x1, y1)
    else:
        ctx.curve_to(*c1, *c1, tx, ty) if shape == 'point' else ctx.curve_to(*c1, *P(cx, cy, r1 * 1.02, a - half * 0.4), tx, ty)
        ctx.curve_to(*c2, *c2, x1, y1) if shape == 'point' else ctx.curve_to(*P(cx, cy, r1 * 1.02, a + half * 0.4), *c2, x1, y1)
    ctx.arc_negative(cx, cy, r0, a + half * 0.55, a - half * 0.55)
    ctx.close_path()


def ring_petals(ctx, cx, cy, r0, r1, n, rot, shape, paint, k, inner=True):
    step = 2 * math.pi / n
    for i in range(n):
        a = rot + i * step
        petal(ctx, cx, cy, r0, r1, a, step * 0.48, shape); finish(ctx, paint, k)
        if inner and r1 - r0 > 18:
            petal(ctx, cx, cy, r0 + (r1 - r0) * 0.22, r0 + (r1 - r0) * 0.72, a, step * 0.22, 'point'); finish(ctx, paint, k + 1, LW_DETAIL)


def ring_beads(ctx, cx, cy, r, n, br, paint, k):
    for i in range(n):
        circle(ctx, *P(cx, cy, r, 2 * math.pi * i / n), br, paint, k, LW_DETAIL)


def ring_scallop(ctx, cx, cy, r, n, depth, paint, k):
    step = 2 * math.pi / n
    ctx.new_path()
    for i in range(n):
        a0, a1 = i * step, (i + 1) * step
        p0 = P(cx, cy, r, a0); mid = P(cx, cy, r + depth * 2, (a0 + a1) / 2); p1 = P(cx, cy, r, a1)
        if i == 0: ctx.move_to(*p0)
        ctx.curve_to(*P(cx, cy, r + depth * 1.6, a0 + step * 0.15), *P(cx, cy, r + depth * 1.6, a1 - step * 0.15), *p1)
    ctx.close_path()
    ctx.new_sub_path(); ctx.arc_negative(cx, cy, r, 2 * math.pi, 0)
    finish(ctx, paint, k)


def rosette(ctx, cx, cy, r, n, paint, k):
    circle(ctx, cx, cy, r * 0.32, paint, k + 2, LW_DETAIL)
    ring_petals(ctx, cx, cy, r * 0.32, r, n, -math.pi / 2, 'round', paint, k, inner=False)


def draw_dancheong(ctx, cx, cy, R, rng, paint=None):
    """단청 연화 머리초풍 원형 메달리온 + 사각 테두리"""
    n = rng.choice([8, 10, 12, 16])
    shapes = ['point', 'round', 'heart']
    rings = rng.choice([3, 4])
    radii = sorted([R * f for f in rng.sample([0.22, 0.34, 0.47, 0.6, 0.72, 0.84], rings)])
    rosette(ctx, cx, cy, radii[0], n // 2 if n >= 12 else n, paint, 0)
    prev = radii[0]
    for j, r in enumerate(radii[1:] + [R * 0.9]):
        kind = rng.choice(['petal', 'petal', 'beads', 'scallop'] if j else ['petal'])
        if kind == 'petal':
            ring_petals(ctx, cx, cy, prev, r, n if j % 2 == 0 else n * 2 if n <= 8 else n, rng.random() * 0 + (math.pi / n if j % 2 else 0) - math.pi / 2, rng.choice(shapes), paint, j + 1)
        elif kind == 'beads':
            circle(ctx, cx, cy, r, paint, j + 1, LW_DETAIL)
            ring_beads(ctx, cx, cy, (prev + r) / 2, max(12, int(2 * math.pi * (prev + r) / 2 / ((r - prev) * 1.15))), (r - prev) * 0.38, paint, j + 2)
        else:
            ring_scallop(ctx, cx, cy, prev, n * 2, (r - prev) * 0.45, paint, j + 1)
        prev = r
    circle(ctx, cx, cy, R * 0.9 + 0.01, None, 0)
    ring_petals(ctx, cx, cy, R * 0.9, R, n * 2, -math.pi / 2, 'point', paint, 5, inner=False)


def border_band(ctx, x0, y0, x1, y1, w, rng, paint=None):
    """사각 테두리 띠: 겹선 + 삼각(휘) 무늬 + 네 귀퉁이 꽃"""
    ctx.new_path(); ctx.rectangle(x0, y0, x1 - x0, y1 - y0); finish(ctx, None, 0)
    ctx.new_path(); ctx.rectangle(x0 + w, y0 + w, x1 - x0 - 2 * w, y1 - y0 - 2 * w); finish(ctx, None, 0)
    style = rng.choice(['tri', 'diamond', 'wave'])
    for (ax, ay, bx, by) in [(x0 + w, y0, x1 - w, y0), (x0 + w, y1 - w, x1 - w, y1 - w)]:
        n = int((bx - ax) // (w * 1.0)); step = (bx - ax) / n
        for i in range(n):
            sx = ax + i * step; ctx.new_path()
            if style == 'tri':
                ctx.move_to(sx, ay + w); ctx.line_to(sx + step / 2, ay); ctx.line_to(sx + step, ay + w); ctx.close_path()
            elif style == 'diamond':
                ctx.move_to(sx, ay + w / 2); ctx.line_to(sx + step / 2, ay + 2); ctx.line_to(sx + step, ay + w / 2); ctx.line_to(sx + step / 2, ay + w - 2); ctx.close_path()
            else:
                ctx.arc(sx + step / 2, ay + w / 2, min(step, w) * 0.36, 0, 2 * math.pi); ctx.close_path()
            finish(ctx, paint, i % 3, LW_DETAIL)
    for (ax, ay, bx, by) in [(x0, y0 + w, x0, y1 - w), (x1 - w, y0 + w, x1 - w, y1 - w)]:
        n = int((by - ay) // (w * 1.0)); step = (by - ay) / n
        for i in range(n):
            sy = ay + i * step; ctx.new_path()
            if style == 'tri':
                ctx.move_to(ax + w, sy); ctx.line_to(ax, sy + step / 2); ctx.line_to(ax + w, sy + step); ctx.close_path()
            elif style == 'diamond':
                ctx.move_to(ax + w / 2, sy); ctx.line_to(ax + w - 2, sy + step / 2); ctx.line_to(ax + w / 2, sy + step); ctx.line_to(ax + 2, sy + step / 2); ctx.close_path()
            else:
                ctx.arc(ax + w / 2, sy + step / 2, min(step, w) * 0.36, 0, 2 * math.pi); ctx.close_path()
            finish(ctx, paint, i % 3, LW_DETAIL)
    for (qx, qy) in [(x0, y0), (x1 - w, y0), (x0, y1 - w), (x1 - w, y1 - w)]:
        ctx.new_path(); ctx.rectangle(qx, qy, w, w); finish(ctx, paint, 3, LW_DETAIL)
        rosette(ctx, qx + w / 2, qy + w / 2, w * 0.42, 6, paint, 1)


def draw_dancheong_page(ctx, x0, y0, x1, y1, rng, paint=None):
    w = (x1 - x0) * 0.075
    border_band(ctx, x0, y0, x1, y1, w, rng, paint)
    ix0, iy0, ix1, iy1 = x0 + w, y0 + w, x1 - w, y1 - w
    cx, cy = (ix0 + ix1) / 2, (iy0 + iy1) / 2
    R = min(ix1 - ix0, iy1 - iy0) / 2 - 10
    draw_dancheong(ctx, cx, cy, R, rng, paint)
    # 남는 위아래 공간: 작은 꽃 메달리온 2개씩
    gap = ((iy1 - iy0) - 2 * R) / 2
    if gap > 50:
        for yy in (iy0 + gap / 2 + 2, iy1 - gap / 2 - 2):
            for xx in (cx - R * 0.55, cx + R * 0.55):
                rosette(ctx, xx, yy, min(gap * 0.42, R * 0.22), rng.choice([6, 8]), paint, 2)
            circle(ctx, cx, yy, min(gap * 0.22, 26), paint, 4)


# ───────────── v2: 더 촘촘하고 다양한 단청 페이지 ─────────────
def ring_zigzag(ctx, cx, cy, r0, r1, n, paint, k):
    circle(ctx, cx, cy, r1, None, 0, LW_DETAIL)
    step = 2 * math.pi / n
    for i in range(n):
        a = i * step
        ctx.new_path(); ctx.move_to(*P(cx, cy, r0, a)); ctx.line_to(*P(cx, cy, r1, a + step / 2)); ctx.line_to(*P(cx, cy, r0, a + step))
        ctx.arc_negative(cx, cy, r0, a + step, a); ctx.close_path(); finish(ctx, paint, k + (i % 2), LW_DETAIL)


def ring_interlace(ctx, cx, cy, r0, r1, n, paint, k):
    rm, rr = (r0 + r1) / 2, (r1 - r0) / 2 * 0.98
    for i in range(n):
        circle(ctx, *P(cx, cy, rm, 2 * math.pi * i / n), rr, None, 0, LW_DETAIL)
    circle(ctx, cx, cy, r0, None, 0, LW_DETAIL); circle(ctx, cx, cy, r1, None, 0, LW_DETAIL)


def ring_leaves(ctx, cx, cy, r0, r1, n, rot, paint, k):
    step = 2 * math.pi / n
    for i in range(n):
        a = rot + i * step
        for d in (-0.22, 0.22):
            petal(ctx, cx, cy, r0, r1, a + d * step, step * 0.3, 'point'); finish(ctx, paint, k, LW_DETAIL)
        circle(ctx, *P(cx, cy, r0 + (r1 - r0) * 0.25, a + step / 2), (r1 - r0) * 0.14, paint, k + 1, LW_DETAIL)


def bg_chilbo(ctx, x0, y0, x1, y1, s):
    """칠보문: 겹친 원 격자"""
    ctx.set_line_width(LW_DETAIL); ctx.set_source_rgb(0, 0, 0)
    y = y0
    while y <= y1 + s:
        x = x0
        while x <= x1 + s:
            ctx.new_path(); ctx.arc(x, y, s / 2, 0, 2 * math.pi); ctx.stroke(); x += s
        y += s
    # 원 중심을 반 칸씩 엇갈려 한 번 더 → 꽃잎 격자
    y = y0 + s / 2
    while y <= y1 + s:
        x = x0 + s / 2
        while x <= x1 + s:
            ctx.new_path(); ctx.arc(x, y, s / 2, 0, 2 * math.pi); ctx.stroke(); x += s
        y += s


def bg_gwigap(ctx, x0, y0, x1, y1, s):
    """귀갑문: 육각 거북등 격자"""
    ctx.set_line_width(LW_DETAIL); ctx.set_source_rgb(0, 0, 0)
    h = s * math.sqrt(3) / 2
    row = 0; y = y0 - h
    while y <= y1 + h:
        x = x0 - s + (row % 2) * s * 1.5
        while x <= x1 + s:
            ctx.new_path()
            for i in range(6):
                px, py = P(x, y, s, i * math.pi / 3)
                (ctx.move_to if i == 0 else ctx.line_to)(px, py)
            ctx.close_path(); ctx.stroke()
            ctx.new_path()
            for i in range(6):
                px, py = P(x, y, s * 0.55, i * math.pi / 3)
                (ctx.move_to if i == 0 else ctx.line_to)(px, py)
            ctx.close_path(); ctx.stroke()
            x += s * 3
        y += h; row += 1


def bg_diamond(ctx, x0, y0, x1, y1, s):
    ctx.set_line_width(LW_DETAIL); ctx.set_source_rgb(0, 0, 0)
    W, H = x1 - x0, y1 - y0
    t = -H
    while t <= W + H:
        ctx.new_path(); ctx.move_to(x0 + t, y0); ctx.line_to(x0 + t + H, y1); ctx.stroke()
        ctx.new_path(); ctx.move_to(x0 + t, y1); ctx.line_to(x0 + t + H, y0); ctx.stroke()
        t += s
    t = s / 2
    # 마름모 안 작은 원
    yy = y0
    while yy <= y1:
        xx = x0 + ((yy - y0) / (s / 2) % 2) * s / 2
        while xx <= x1:
            ctx.new_path(); ctx.arc(xx, yy, s * 0.12, 0, 2 * math.pi); ctx.stroke(); xx += s
        yy += s / 2


BG = {'chilbo': bg_chilbo, 'gwigap': bg_gwigap, 'diamond': bg_diamond}
NAMES = {
    'chilbo': ('Seven Treasures Lattice', '칠보문'), 'gwigap': ('Tortoise Shell Hexagons', '귀갑문'), 'diamond': ('Diamond Lattice', '마름모문'),
    'point': ('Lotus', '연화'), 'round': ('Peony', '모란'), 'heart': ('Pomegranate', '석류'),
}


def medallion2(ctx, cx, cy, R, rng, paint=None, cfg=None):
    cfg = cfg or {}
    n = rng.choice(cfg.get('ns', [8, 10, 12, 16]))
    kinds = cfg.get('kinds', ['petal', 'leaves', 'beads', 'zigzag', 'interlace', 'scallop', 'petal'])
    lo, hi = cfg.get('rings', (4, 6))
    nr = rng.randint(lo, hi)
    pool = [0.16, 0.26, 0.36, 0.46, 0.55, 0.64, 0.72, 0.8]
    fr = sorted(rng.sample(pool, min(nr - 1, len(pool)))) + [0.9]
    r0 = R * fr[0]
    shape = rng.choice(cfg.get('shapes', ['point', 'round', 'heart']))
    rosette(ctx, cx, cy, r0, n if n <= 10 else n // 2, paint, 0)
    used = []
    for j, f in enumerate(fr[1:]):
        r1 = R * f
        kind = rng.choice([k for k in kinds if not used or k != used[-1]] or kinds)
        if r1 - r0 < 14: kind = 'beads'
        if kind == 'petal': ring_petals(ctx, cx, cy, r0, r1, n * (2 if j % 2 and n <= 10 else 1), -math.pi / 2 + (math.pi / n if j % 2 else 0), shape, paint, j + 1)
        elif kind == 'leaves': circle(ctx, cx, cy, r0, None, 0, LW_DETAIL); ring_leaves(ctx, cx, cy, r0, r1, n, -math.pi / 2, paint, j + 1); circle(ctx, cx, cy, r1, None, 0, LW_DETAIL)
        elif kind == 'beads':
            circle(ctx, cx, cy, r0, None, 0, LW_DETAIL); circle(ctx, cx, cy, r1, None, 0, LW_DETAIL)
            ring_beads(ctx, cx, cy, (r0 + r1) / 2, max(10, int(math.pi * (r0 + r1) / ((r1 - r0) * 1.15))), (r1 - r0) * 0.36, paint, j + 2)
        elif kind == 'zigzag': circle(ctx, cx, cy, r0, None, 0, LW_DETAIL); ring_zigzag(ctx, cx, cy, r0, r1, n * 2, paint, j + 1)
        elif kind == 'interlace': ring_interlace(ctx, cx, cy, r0, r1, max(12, int(math.pi * (r0 + r1) / (r1 - r0))), paint, j + 1)
        else: ring_scallop(ctx, cx, cy, r0, n * 2, (r1 - r0) * 0.42, paint, j + 1)
        used.append(kind); r0 = r1
    circle(ctx, cx, cy, R * 0.9, None, 0)
    ring_petals(ctx, cx, cy, R * 0.9, R, n * 2, -math.pi / 2, 'round', paint, 5, inner=False)
    return shape


def draw_page_v2(ctx, x0, y0, x1, y1, rng, paint=None, cfg=None):
    """배치(single/triple/quad/six) × 배경 × 테두리 — cfg로 책마다 다르게"""
    cfg = cfg or {}
    w = (x1 - x0) * rng.choice(cfg.get('border_w', [0.06, 0.075]))
    border_band(ctx, x0, y0, x1, y1, w, rng, paint)
    ix0, iy0, ix1, iy1 = x0 + w, y0 + w, x1 - w, y1 - w
    bgs = cfg.get('bgs', list(BG))
    layout = rng.choice(cfg.get('layouts', ['single', 'single', 'quad', 'triple']))
    IW, IH = ix1 - ix0, iy1 - iy0
    if layout == 'single':
        R = min(IW, IH) / 2 - 12; meds = [((ix0 + ix1) / 2, (iy0 + iy1) / 2, R)]
    elif layout == 'quad':
        R = min(IW, IH) / 4 - 10
        meds = [(ix0 + IW * fx, iy0 + IH * fy, R) for fy in (0.25, 0.75) for fx in (0.25, 0.75)]
    elif layout == 'six':
        R = min(IW / 4, IH / 6) - 8
        meds = [(ix0 + IW * fx, iy0 + IH * fy, R) for fy in (1 / 6, 3 / 6, 5 / 6) for fx in (0.25, 0.75)]
    else:
        R = min(IW / 2 - 14, IH / 6 - 8)
        meds = [((ix0 + ix1) / 2, iy0 + IH * f, R) for f in (1 / 6, 3 / 6, 5 / 6)]
    bgk = None
    if bgs:
        bgk = rng.choice(bgs)
        ctx.save(); ctx.new_path(); ctx.rectangle(ix0, iy0, IW, IH)
        for (cx, cy, R_) in meds:
            ctx.new_sub_path(); ctx.arc_negative(cx, cy, R_ + 6, 2 * math.pi, 0)
        ctx.set_fill_rule(cairo_even_odd()); ctx.clip()
        BG[bgk](ctx, ix0, iy0, ix1, iy1, rng.choice(cfg.get('bg_sizes', [46, 56, 64])) * (x1 - x0) / 540)
        ctx.restore()
    shape = None
    for (cx, cy, R_) in meds:
        circle(ctx, cx, cy, R_ + 6, None, 0)
        shape = medallion2(ctx, cx, cy, R_, rng, paint, cfg)
    en, ko = NAMES[shape]
    lay = {'single': '', 'triple': 'Triple ', 'quad': 'Four ', 'six': 'Six '}[layout]
    if bgk:
        ben, bko = NAMES[bgk]; return f'{lay}{en} Medallion{"s" if lay else ""} on {ben}', f'{ko} 메달리온 · {bko}', layout
    return f'{lay}{en} Medallion{"s" if lay else ""}', f'{ko} 메달리온', layout


def cairo_even_odd():
    import cairo
    return cairo.FILL_RULE_EVEN_ODD
