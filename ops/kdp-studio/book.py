"""GIP KDP 스튜디오 v2 — catalog.json의 사양대로 컬러링북을 만든다.
  python3 book.py --no 1          한 권
  python3 book.py --sector S01    섹터 10권
출력: out/B001/ interior.pdf · cover.pdf · metadata.json · qa.json · cover_preview.png · page_preview.png
규격(KDP 도움말): 흑백 흰 종이 책등 = 쪽수 x 0.002252in, 표지 = 0.125 + 뒤 + 책등 + 앞 + 0.125, 높이 = 판형 + 0.25
"""
import argparse, json, math, os, random, datetime, subprocess
import cairo
import patterns as pt

IN = 72.0
TITLE_F, BODY_F, KO_F = 'Cinzel Decorative', 'Crimson Text', 'Noto Serif CJK KR'
HERE = os.path.dirname(os.path.abspath(__file__))
CAT = json.load(open(os.path.join(HERE, 'catalog.json')))
KO_NAME = {'S01': '단청'}


def text(ctx, s, x, y, size, font=BODY_F, bold=False, align='center', rgb=(0, 0, 0), italic=False):
    ctx.select_font_face(font, cairo.FONT_SLANT_ITALIC if italic else cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    ctx.set_font_size(size); ctx.set_source_rgb(*rgb)
    xb, yb, w, h, xa, ya = ctx.text_extents(s)
    ctx.move_to(x - (w / 2 + xb if align == 'center' else 0 if align == 'left' else w + xb), y); ctx.show_text(s); ctx.new_path()
    return w


def fit(ctx, s, maxw, size, font=TITLE_F, bold=True):
    ctx.select_font_face(font, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    while size > 8:
        ctx.set_font_size(size)
        if ctx.text_extents(s)[2] <= maxw: return size
        size -= 1
    return size


def wrap(ctx, s, x, y, width, size, lh=1.4, font=BODY_F, align='left', rgb=(0, 0, 0), italic=False):
    ctx.select_font_face(font, cairo.FONT_SLANT_ITALIC if italic else cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_NORMAL); ctx.set_font_size(size)
    line = ''
    for w in s.split(' '):
        t = (line + ' ' + w).strip()
        if ctx.text_extents(t)[2] > width and line:
            text(ctx, line, x if align == 'left' else x + width / 2, y, size, font, align=align, rgb=rgb, italic=italic); y += size * lh; line = w
        else:
            line = t
    if line: text(ctx, line, x if align == 'left' else x + width / 2, y, size, font, align=align, rgb=rgb, italic=italic); y += size * lh
    return y


def setup(ctx):
    ctx.set_line_join(cairo.LINE_JOIN_ROUND); ctx.set_line_cap(cairo.LINE_CAP_ROUND)


def scheme(b):
    return [tuple(c) for c in CAT['schemes'][b['scheme']]]


def palette(b):
    base, band, title, acc = scheme(b)
    cols = [band, acc, (0.12, 0.37, 0.66), (0.18, 0.49, 0.36), (0.97, 0.95, 0.90), (0.93, 0.55, 0.20), title]
    return lambda k: cols[k % len(cols)]


def set_lw(b):
    s = b['cfg'].get('lw', 1.0) * (1.0 if b['trim'][0] >= 8 else 0.85)
    pt.LW_MAIN, pt.LW_DETAIL = 1.8 * s, max(0.8, 1.05 * s)   # 최소 0.8pt: 인쇄 후 선 끊김 방지


_DP = {}


def _fp(b, sd):
    import numpy as np
    s = cairo.ImageSurface(cairo.FORMAT_RGB24, 65, 80); c = cairo.Context(s); c.scale(65 / 540, 80 / 700)
    c.set_source_rgb(1, 1, 1); c.paint(); pt.draw_page_v2(c, 0, 0, 540, 700, random.Random(sd), None, b['cfg'])
    s.flush(); a = np.frombuffer(bytes(s.get_data()), np.uint8).reshape(80, s.get_stride())[:, :260].reshape(80, 65, 4)[:, :, 1].astype(int)
    return (a[:, :-1] > a[:, 1:]).flatten()


def design_pages(b, thr=0.03):
    """설계도 (번호, seed, 지문) — 같은 책 안에서 비트 차이 3% 미만인 후보는 버리고 새로 뽑는다(중복 그림 0)"""
    import numpy as np
    if b['id'] in _DP: return _DP[b['id']]
    set_lw(b); rng = random.Random(b['seed']); acc, fps, tries = [], [], 0
    while len(acc) < b['designs']:
        sd = rng.randrange(1 << 30); fp = _fp(b, sd); tries += 1
        if fps and min((np.array(fps) != fp).mean(axis=1)) < thr:
            if tries > b['designs'] * 20: raise RuntimeError('무늬 종류가 부족해 중복 없이 채울 수 없음 — cfg를 넓힐 것')
            continue
        acc.append((len(acc) + 1, sd)); fps.append(fp)
    b['_fps'] = fps; b['_tries'] = tries; _DP[b['id']] = acc
    return acc


def interior(b, path):
    PW, PH = b['trim'][0] * IN, b['trim'][1] * IN; S = PW / 612
    M = 0.55 * IN if b['trim'][0] >= 8 else 0.5 * IN
    surf = cairo.PDFSurface(path, PW, PH); ctx = cairo.Context(surf); setup(ctx)
    surf.set_metadata(cairo.PDF_METADATA_TITLE, f"{b['title']}: {b['subtitle']}"); surf.set_metadata(cairo.PDF_METADATA_AUTHOR, b['author'])
    pages, names, layouts = 0, [], []
    pt.LW_MAIN, pt.LW_DETAIL = 1.8, 1.05

    def nxt():
        nonlocal pages
        ctx.show_page(); pages += 1

    # 1 속표지
    pt.border_band(ctx, M, M, PW - M, PH - M, 38 * S, random.Random(b['seed'] + 1))
    ko = KO_NAME.get(b['sector'])
    if ko: text(ctx, ko, PW / 2, PH * 0.27, 30 * S, KO_F, bold=True, rgb=(0.55, 0.08, 0.12))
    sz = fit(ctx, b['title'].upper(), PW - 2 * M - 90 * S, 44 * S)
    text(ctx, b['title'].upper(), PW / 2, PH * 0.38, sz, TITLE_F, bold=True)
    wrap(ctx, b['subtitle'], PW * 0.18, PH * 0.45, PW * 0.64, 19 * S, align='center', italic=True)
    pt.rosette(ctx, PW / 2, PH * 0.62, 56 * S, 8, None, 0)
    text(ctx, b['series'] + f" · Book {b['vol']}", PW / 2, PH * 0.78, 13 * S)
    text(ctx, 'GIP BOOKS', PW / 2, PH * 0.84, 15 * S, TITLE_F, bold=True)
    nxt()
    # 2 판권
    y = PH * 0.52
    for ln in [f"{b['title']}: {b['subtitle']}", f"{b['series']}, Book {b['vol']}",
               f"Copyright © {datetime.date.today().year} {b['author']}. All rights reserved.",
               'You may color and share photos of your finished pages. No other part of this book may be reproduced without written permission.',
               'All designs are original patterns inspired by traditional Korean ornament and were generated by computer program.',
               'Published by Assembly Daily News (GIP Books), Seoul, Republic of Korea.']:
        y = wrap(ctx, ln, PW * 0.15, y, PW * 0.7, 10.5 * S, align='center') + 7 * S
    nxt()
    # 3 시작하기
    text(ctx, 'Before You Begin', PW / 2, M + 0.75 * IN * S, 24 * S, TITLE_F, bold=True)
    y = M + 1.35 * IN * S
    for para in [b['intro'],
                 'Each design is printed on its own page. The back of every design carries a small color-test strip, so a marker that bleeds will not ruin the next picture. Slip a sheet of paper behind the page when you use alcohol markers.',
                 'Dancheong means "red and blue." It is the art of painting the wooden beams of Korean temples and palaces. Painters used the five traditional colors, obangsaek, each tied to a direction.',
                 'Begin with the centre flower and work outward, one ring at a time. There is no wrong way to color.']:
        y = wrap(ctx, para, M + 0.45 * IN, y, PW - 2 * M - 0.9 * IN, 13.5 * S) + 12 * S
    sw = (PW - 2 * M - 0.9 * IN) / 5
    for i, (c, nm) in enumerate(zip([(0.12, 0.37, 0.66), (0.78, 0.06, 0.18), (0.95, 0.72, 0.02), (1, 1, 1), (0.1, 0.1, 0.12)],
                                    ['Blue · East', 'Red · South', 'Yellow · Centre', 'White · West', 'Black · North'])):
        x = M + 0.45 * IN + i * sw
        ctx.rectangle(x + 6, PH - M - 1.9 * IN * S, sw - 12, 0.75 * IN * S); ctx.set_source_rgb(*c); ctx.fill_preserve()
        ctx.set_source_rgb(0, 0, 0); ctx.set_line_width(1); ctx.stroke()
        text(ctx, nm, x + sw / 2, PH - M - 0.95 * IN * S, 10 * S)
    nxt()
    # 4 색상표
    text(ctx, 'My Color Chart', PW / 2, M + 0.7 * IN * S, 24 * S, TITLE_F, bold=True)
    gx0, gy0 = M + 0.4 * IN, M + 1.2 * IN * S; gw, gh = (PW - 2 * gx0) / 6, (PH - gy0 - M - 0.3 * IN) / 8
    for r_ in range(8):
        for c_ in range(6):
            ctx.rectangle(gx0 + c_ * gw + 5, gy0 + r_ * gh + 5, gw - 10, gh - 22); ctx.set_source_rgb(0, 0, 0); ctx.set_line_width(1); ctx.stroke()
            ctx.move_to(gx0 + c_ * gw + 5, gy0 + (r_ + 1) * gh - 7); ctx.line_to(gx0 + (c_ + 1) * gw - 5, gy0 + (r_ + 1) * gh - 7); ctx.set_line_width(0.5); ctx.stroke()
    nxt()
    # 그림 + 뒷면
    set_lw(b)
    for n, sd in design_pages(b):
        en, ko_, lay = pt.draw_page_v2(ctx, M, M, PW - M, PH - M - 0.35 * IN, random.Random(sd), None, b['cfg'])
        names.append(en); layouts.append(lay)
        text(ctx, f'{n:02d}  ·  {en}', PW / 2, PH - M - 0.08 * IN, 10 * S, italic=True)
        nxt()
        text(ctx, f'Design {n:02d} — color test', PW / 2, PH * 0.5 - 30 * S, 11 * S, italic=True, rgb=(0.35, 0.35, 0.35))
        cw = (PW - 2 * M - 1.2 * IN) / 10
        for i in range(10):
            ctx.rectangle(M + 0.6 * IN + i * cw, PH * 0.5 - 12 * S, cw - 5, 28 * S); ctx.set_source_rgb(0.45, 0.45, 0.45); ctx.set_line_width(0.8); ctx.stroke()
        pt.rosette(ctx, PW / 2, PH * 0.5 + 80 * S, 24 * S, 8, None, 0)
        nxt()
    pt.LW_MAIN, pt.LW_DETAIL = 1.8, 1.05
    # 뒤 부속 1: 시리즈 안내
    text(ctx, 'Also in this Series', PW / 2, M + 0.75 * IN * S, 24 * S, TITLE_F, bold=True)
    text(ctx, b['series'], PW / 2, M + 1.1 * IN * S, 13 * S, italic=True)
    y = M + 1.7 * IN * S
    for o in [x for x in CAT['books'] if x['sector'] == b['sector']]:
        y = wrap(ctx, f"{o['vol']:>2}.  {o['title']} — {o['subtitle']}", M + 0.5 * IN, y, PW - 2 * M - 1.0 * IN, 12.5 * S) + 8 * S
    nxt()
    # 뒤 부속 2: 감사
    pt.rosette(ctx, PW / 2, PH * 0.32, 50 * S, 10, None, 0)
    text(ctx, 'Thank You', PW / 2, PH * 0.47, 28 * S, TITLE_F, bold=True)
    wrap(ctx, 'We hope these pages gave you quiet, colorful hours. If you enjoyed the book, a short honest review on Amazon helps other colorists find it.',
         PW * 0.17, PH * 0.53, PW * 0.66, 14 * S, align='center')
    text(ctx, 'GIP BOOKS · Seoul', PW / 2, PH * 0.72, 13 * S, TITLE_F, bold=True)
    nxt()
    surf.finish()
    return pages, names, layouts


def cover(b, pages, path):
    tw, th = b['trim']; spine = pages * 0.002252
    W, H = (0.25 + 2 * tw + spine) * IN, (th + 0.25) * IN; S = tw / 8.5
    base, band, ttl, acc = scheme(b)
    cream = (0.98, 0.96, 0.90)
    surf = cairo.PDFSurface(path, W, H); ctx = cairo.Context(surf); setup(ctx)
    ctx.set_source_rgb(*base); ctx.paint()
    paint = palette(b); set_lw(b)
    fx = (0.125 + tw + spine) * IN
    # 앞표지
    ctx.save(); ctx.translate(fx, 0.125 * IN)
    m = 0.3 * IN * S
    pt.border_band(ctx, m, m, tw * IN - m, th * IN - m, 0.42 * IN * S, random.Random(b['seed'] + 3), paint)
    ix = m + 0.42 * IN * S
    ctx.rectangle(ix, ix, tw * IN - 2 * ix, th * IN - 2 * ix); ctx.set_source_rgb(*cream); ctx.fill()
    ko = KO_NAME.get(b['sector'])
    if ko: text(ctx, ko, tw * IN / 2, ix + 0.62 * IN * S, 26 * S, KO_F, bold=True, rgb=band)
    sz = fit(ctx, b['title'].upper(), tw * IN - 2 * ix - 0.4 * IN, 60 * S)
    text(ctx, b['title'].upper(), tw * IN / 2, ix + 1.45 * IN * S, sz, TITLE_F, bold=True, rgb=ttl)
    wrap(ctx, b['subtitle'], ix + 0.4 * IN, ix + 1.95 * IN * S, tw * IN - 2 * ix - 0.8 * IN, 18 * S, align='center', italic=True, rgb=(0.15, 0.15, 0.18))
    by = th * IN - ix - 0.8 * IN * S
    R = min(2.55 * IN * S, (by - (ix + 2.6 * IN * S)) / 2 - 10); cy = (by + ix + 2.6 * IN * S) / 2
    pt.circle(ctx, tw * IN / 2, cy, R + 8, None, 0)
    pt.medallion2(ctx, tw * IN / 2, cy, R, random.Random(b['seed']), paint, dict(b['cfg'], rings=(4, 5)))
    ctx.rectangle(ix, by, tw * IN - 2 * ix, 0.8 * IN * S); ctx.set_source_rgb(*base); ctx.fill()
    lum = lambda c: 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
    btxt = acc if abs(lum(acc) - lum(base)) > 0.35 else cream   # 띠 글자 대비 확보
    text(ctx, f"{b['series']}  ·  Book {b['vol']}  ·  GIP BOOKS", tw * IN / 2, by + 0.5 * IN * S, 13 * S, BODY_F, bold=True, rgb=btxt)
    ctx.restore()
    # 책등
    sx = (0.125 + tw) * IN
    ctx.rectangle(sx, 0, spine * IN, H); ctx.set_source_rgb(*band); ctx.fill()
    if pages >= 100:
        fs = min(9, spine * IN - 9)
        ctx.save(); ctx.translate(sx + spine * IN / 2, H / 2); ctx.rotate(math.pi / 2)
        text(ctx, f"{b['title'].upper()}   ·   GIP BOOKS", 0, fs / 3, fs, TITLE_F, bold=True, rgb=cream if (0.2126 * band[0] + 0.7152 * band[1] + 0.0722 * band[2]) < 0.5 else (0.1, 0.1, 0.1)); ctx.restore()
    # 뒤표지
    bx = 0.125 * IN; bw = tw * IN
    ctx.rectangle(bx + 0.45 * IN * S, 0.125 * IN + 0.45 * IN * S, bw - 0.9 * IN * S, th * IN - 0.9 * IN * S); ctx.set_source_rgb(*cream); ctx.fill()
    text(ctx, 'Color the Art of Korean Temples', bx + bw / 2, 0.125 * IN + 1.25 * IN * S, 19 * S, TITLE_F, bold=True, rgb=ttl)
    y = wrap(ctx, b['intro'], bx + 0.9 * IN * S, 0.125 * IN + 1.8 * IN * S, bw - 1.8 * IN * S, 14 * S, rgb=(0.15, 0.15, 0.15))
    y += 8 * S
    lay_word = {'single': 'single', 'triple': 'triple', 'quad': 'four', 'six': 'six'}
    for t_ in [f"{b['designs']} original designs, one per page", 'Color-test strip on the back of every design',
               'Layouts: ' + ', '.join(sorted({lay_word[l] for l in b.get('_layouts', ['single'])})) + ' medallion pages',
               f"{tw:g} x {th:g} inch pages on bright white paper"]:
        ctx.arc(bx + 1.0 * IN * S, y - 4 * S, 3.5 * S, 0, 2 * math.pi); ctx.set_source_rgb(*band); ctx.fill()
        text(ctx, t_, bx + 1.18 * IN * S, y, 13 * S, align='left', rgb=(0.15, 0.15, 0.15)); y += 21 * S
    for i in range(3):
        cx = bx + bw * (0.2 + 0.3 * i); s2 = 1.7 * IN * S; ty = 0.125 * IN + th * IN * 0.56
        ctx.rectangle(cx - s2 / 2, ty, s2, s2); ctx.set_source_rgb(1, 1, 1); ctx.fill()
        pt.medallion2(ctx, cx, ty + s2 / 2, s2 / 2 - 6, random.Random(b['seed'] + 11 + i), paint if i == 1 else None, b['cfg'])
    text(ctx, 'GIP BOOKS · Seoul', bx + 0.9 * IN * S, H - 0.125 * IN - 0.85 * IN * S, 12 * S, TITLE_F, bold=True, align='left', rgb=ttl)
    ctx.rectangle(bx + bw - 0.25 * IN - 2.0 * IN, H - 0.125 * IN - 0.25 * IN - 1.2 * IN, 2.0 * IN, 1.2 * IN)
    ctx.set_source_rgb(1, 1, 1); ctx.fill()   # KDP 바코드 자리
    surf.finish()
    return spine, W / IN, H / IN


def dhash_pages(b):
    import numpy as np
    design_pages(b)
    return [np.packbits(f).tobytes().hex() for f in b['_fps']]


def qa(b, out, pages, spine, cw, ch):
    from pypdf import PdfReader
    tw, th = b['trim']; issues = []; checks = []
    ri = PdfReader(os.path.join(out, 'interior.pdf')); rc = PdfReader(os.path.join(out, 'cover.pdf'))
    mb = ri.pages[0].mediabox

    def chk(name, ok, why=''):
        checks.append([name, bool(ok)])
        if not ok: issues.append(name + (f' ({why})' if why else ''))
    chk('내지 판형', (round(float(mb.width) / IN, 3), round(float(mb.height) / IN, 3)) == (tw, th))
    chk('모든 쪽 같은 크기', all(abs(float(p.mediabox.width) - float(mb.width)) < 0.1 for p in ri.pages))
    chk('쪽수 일치', len(ri.pages) == pages)
    chk('쪽수 KDP 범위 24~590', 24 <= pages <= 590)
    chk('쪽수 짝수', pages % 2 == 0)
    chk('표지 너비 = 0.25+2x판형+책등', abs(float(rc.pages[0].mediabox.width) / IN - (0.25 + 2 * tw + pages * 0.002252)) < 0.01)
    chk('표지 높이 = 판형+0.25', abs(float(rc.pages[0].mediabox.height) / IN - (th + 0.25)) < 0.01)
    import glob, numpy as np
    from PIL import Image
    tmp = os.path.join(out, '_qa'); os.makedirs(tmp, exist_ok=True)
    subprocess.run(['pdftoppm', '-r', '12', '-gray', os.path.join(out, 'interior.pdf'), os.path.join(tmp, 'p')])
    ink = [(np.asarray(Image.open(f)) < 240).mean() for f in sorted(glob.glob(os.path.join(tmp, 'p*.pgm')))]
    subprocess.run(['rm', '-rf', tmp])
    blanks = sum(1 for v in ink if v == 0)
    chk('빈 쪽 없음', blanks == 0, f'{blanks}쪽')
    chk('표지에 제목', b['title'].upper().split()[0] in (rc.pages[0].extract_text() or '').upper())
    chk('속표지에 제목', b['title'].upper().split()[0] in (ri.pages[0].extract_text() or '').upper())
    lines = []
    for f in ('interior.pdf', 'cover.pdf'):
        lines += subprocess.run(['pdffonts', os.path.join(out, f)], capture_output=True, text=True).stdout.splitlines()[2:]
    chk('서체 모두 내장', lines and all(l.split()[-5] == 'yes' for l in lines))
    chk('키워드 7칸 이하', len(b['keywords']) <= 7)
    chk('제목+부제 200자 이하', len(b['title'] + b['subtitle']) <= 200)
    set_lw(b); chk('선 굵기 0.8pt 이상', pt.LW_DETAIL >= 0.8)
    chk('그림 수 일치', b['designs'] == (pages - 6) // 2)
    chk('제목에 금지어 없음', not any(w in (b['title'] + b['subtitle']).lower() for w in ['bestseller', 'best seller', 'free', '#1', 'coloring book for kids']))
    return dict(ok=not issues, issues=issues, checks=checks, pages=pages, spine_in=round(spine, 4), cover_in=[round(cw, 4), round(ch, 4)])


def make(no):
    b = next(x for x in CAT['books'] if x['no'] == no)
    out = os.path.join(HERE, 'out', b['id']); os.makedirs(out, exist_ok=True)
    pages, names, layouts = interior(b, os.path.join(out, 'interior.pdf'))
    b['_layouts'] = layouts
    spine, cw, ch = cover(b, pages, os.path.join(out, 'cover.pdf'))
    md = {k: v for k, v in b.items() if not k.startswith('_') and k != 'cfg'}
    md.update(pages=pages, ink='Black & white interior, white paper; color cover', bleed=False, cover_size_in=[round(cw, 4), ch], spine_in=round(spine, 4),
              designs_list=names,
              ai_disclosure='KDP "AI-generated content": Images = AI-generated (designs drawn by a program written with Claude). Text = AI-assisted.',
              description_html=f"<p><b>{b['subtitle']}.</b> {b['intro']}</p><ul><li>{b['designs']} original designs, one per page</li>"
                               "<li>Color-test strip on the back of every design, so markers do not ruin the next picture</li>"
                               f"<li>{b['trim'][0]:g} x {b['trim'][1]:g} inch pages</li><li>Part of the {b['series']} series</li></ul>")
    json.dump(md, open(os.path.join(out, 'metadata.json'), 'w'), ensure_ascii=False, indent=2)
    r = qa(b, out, pages, spine, cw, ch)
    r['dhash'] = dhash_pages(b)
    json.dump(r, open(os.path.join(out, 'qa.json'), 'w'), ensure_ascii=False, indent=1)
    subprocess.run(f'pdftoppm -r 40 -png -singlefile "{out}/cover.pdf" "{out}/cover_preview"', shell=True)
    subprocess.run(f'pdftoppm -r 40 -png -f 5 -singlefile "{out}/interior.pdf" "{out}/page_preview"', shell=True)
    return b, r


def cross_dupes(ids, thr=0.02):
    import numpy as np
    keys, H = [], []
    for i in ids:
        q = json.load(open(os.path.join(HERE, 'out', i, 'qa.json')))
        for n, h in enumerate(q['dhash'], 1):
            keys.append(f'{i}#{n}'); H.append(np.unpackbits(np.frombuffer(bytes.fromhex(h), np.uint8)))
    H = np.array(H, dtype=np.int16); dup = []
    for k in range(len(H)):
        d = (H[k + 1:] != H[k]).mean(axis=1)
        for j in np.where(d < thr)[0]: dup.append([keys[k], keys[k + 1 + j], round(float(d[j]), 4)])
    return dup


if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--no', type=int); ap.add_argument('--sector'); a = ap.parse_args()
    nos = [a.no] if a.no else [x['no'] for x in CAT['books'] if x['sector'] == a.sector and x['status'] == '제작 대상']
    done = []
    for no in nos:
        b, r = make(no); done.append(b['id'])
        print(b['id'], b['title'], r['pages'], 'p', 'OK' if r['ok'] else 'FAIL ' + '; '.join(r['issues']), flush=True)
    d = cross_dupes(done); print('중복 그림:', len(d), d[:5])
