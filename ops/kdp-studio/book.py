"""GIP KDP 스튜디오 — 컬러링북 한 권을 내지 PDF + 표지 PDF + 메타데이터로 만든다.
사용:  python3 book.py --no 1            (마스터 플랜 No.1 『Dancheong』)
출력:  out/B001/interior.pdf, cover.pdf, metadata.json, preview.png, qa.json
규격(KDP 공식 도움말 기준):
  내지 8.5x11in, 흰 종이 흑백, 블리드 없음, 여백 안쪽 0.5in 이상
  책등 = 쪽수 x 0.002252in(흰 종이), 표지 = 블리드0.125 + 뒤 + 책등 + 앞 + 블리드0.125, 높이 11.25in
"""
import argparse, json, math, os, random, datetime
import cairo
import patterns as pt

IN = 72.0
PW, PH = 8.5 * IN, 11 * IN
FONT = 'Noto Serif CJK KR'
SANS = 'Noto Sans CJK KR'

BOOKS = {
    1: dict(title='Dancheong', subtitle='50 Korean Temple Patterns to Color for Adults',
            series='Colors of Korea · Book 1', author='GIP Books', seed=20261213,
            keywords=['korean coloring book', 'dancheong', 'korean patterns', 'temple art coloring',
                      'asian art adults', 'k-culture gift', 'relaxation coloring'],
            categories=['Crafts, Hobbies & Home > Coloring Books for Grown-Ups > Patterns',
                        'Crafts, Hobbies & Home > Coloring Books for Grown-Ups > Mandalas'],
            price_usd=8.99),
}


def text(ctx, s, x, y, size, font=FONT, bold=False, align='center', rgb=(0, 0, 0)):
    ctx.select_font_face(font, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    ctx.set_font_size(size); ctx.set_source_rgb(*rgb)
    xb, yb, w, h, xa, ya = ctx.text_extents(s)
    ctx.move_to(x - (w / 2 + xb if align == 'center' else 0 if align == 'left' else w + xb), y); ctx.show_text(s); ctx.new_path()
    return w


def wrap(ctx, s, x, y, width, size, lh=1.45, font=FONT, align='left', rgb=(0, 0, 0)):
    ctx.select_font_face(font, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_NORMAL); ctx.set_font_size(size)
    line = ''
    for w in s.split(' '):
        t = (line + ' ' + w).strip()
        if ctx.text_extents(t)[2] > width and line:
            text(ctx, line, x if align == 'left' else x + width / 2, y, size, font, align=align, rgb=rgb); y += size * lh; line = w
        else:
            line = t
    if line: text(ctx, line, x if align == 'left' else x + width / 2, y, size, font, align=align, rgb=rgb); y += size * lh
    return y


def setup(ctx):
    ctx.set_line_join(cairo.LINE_JOIN_ROUND); ctx.set_line_cap(cairo.LINE_CAP_ROUND)


def palette(seed):
    r = random.Random(seed); cols = pt.OBANG[:5] + [(0.93, 0.55, 0.20), (0.45, 0.70, 0.85), (0.98, 0.85, 0.80)]
    return lambda k: cols[(k * 3 + r.randrange(0, 1) + seed) % len(cols)]


def interior(meta, path):
    rng = random.Random(meta['seed'])
    surf = cairo.PDFSurface(path, PW, PH); ctx = cairo.Context(surf); setup(ctx)
    surf.set_metadata(cairo.PDF_METADATA_TITLE, meta['title'] + ': ' + meta['subtitle'])
    surf.set_metadata(cairo.PDF_METADATA_AUTHOR, meta['author'])
    pages, names = 0, []

    def nxt():
        nonlocal pages
        ctx.show_page(); pages += 1

    # 1 속표지
    pt.border_band(ctx, 54, 54, PW - 54, PH - 54, 40, random.Random(1))
    text(ctx, meta['title'].upper(), PW / 2, PH * 0.38, 54, bold=True)
    wrap(ctx, meta['subtitle'], PW * 0.18, PH * 0.45, PW * 0.64, 20, align='center')
    pt.rosette(ctx, PW / 2, PH * 0.62, 60, 8, None, 0)
    text(ctx, meta['series'], PW / 2, PH * 0.78, 14)
    text(ctx, 'GIP BOOKS', PW / 2, PH * 0.84, 16, bold=True)
    nxt()
    # 2 판권
    y = PH * 0.55
    for ln in [f"{meta['title']}: {meta['subtitle']}", f"Copyright © {datetime.date.today().year} {meta['author']}. All rights reserved.",
               'No part of this book may be reproduced without written permission, except for personal coloring use.',
               'Designs are original geometric patterns inspired by traditional Korean ornament (dancheong).',
               'Published by Assembly Daily News (GIP Books), Seoul, Korea.', 'Printed by Amazon KDP.']:
        y = wrap(ctx, ln, PW * 0.15, y, PW * 0.7, 11, align='center') + 8
    nxt()
    # 3 사용법 + 단청 이야기
    text(ctx, 'How to Use This Book', PW / 2, 1.3 * IN, 26, bold=True)
    y = 1.9 * IN
    for para in [
        'Every design is printed on its own page. The back of each design has a small color-test strip, so markers that bleed will not ruin the next picture. Slip a sheet of paper behind the page if you use alcohol markers.',
        'Dancheong (단청) means "red and blue." It is the art of painting wooden buildings in Korea, especially temples and palaces. Painters used five traditional colors called obangsaek: blue, red, yellow, white and black. Each color matched a direction and a season.',
        'You can follow the five colors, or choose your own. There is no wrong way to color.',
        'Start with the centre flower, then work outward ring by ring. Breathe slowly and enjoy one ring at a time.']:
        y = wrap(ctx, para, 1.0 * IN, y, PW - 2 * IN, 14) + 16
    # 오방색 견본
    for i, (c, nm) in enumerate(zip([(0.12, 0.37, 0.66), (0.78, 0.06, 0.18), (0.95, 0.72, 0.02), (1, 1, 1), (0.1, 0.1, 0.12)], ['Blue · East', 'Red · South', 'Yellow · Centre', 'White · West', 'Black · North'])):
        x = 1.0 * IN + i * (PW - 2 * IN) / 5
        ctx.rectangle(x + 8, PH - 3.2 * IN, (PW - 2 * IN) / 5 - 16, 0.9 * IN); ctx.set_source_rgb(*c); ctx.fill_preserve()
        ctx.set_source_rgb(0, 0, 0); ctx.set_line_width(1); ctx.stroke()
        text(ctx, nm, x + (PW - 2 * IN) / 10, PH - 2.05 * IN, 10)
    nxt()
    # 4 색 시험 페이지
    text(ctx, 'My Color Chart', PW / 2, 1.2 * IN, 26, bold=True)
    gw, gh = (PW - 2 * IN) / 6, (PH - 2.6 * IN) / 8
    for r_ in range(8):
        for c_ in range(6):
            ctx.rectangle(IN + c_ * gw + 6, 1.7 * IN + r_ * gh + 6, gw - 12, gh - 24); ctx.set_source_rgb(0, 0, 0); ctx.set_line_width(1); ctx.stroke()
            ctx.move_to(IN + c_ * gw + 6, 1.7 * IN + (r_ + 1) * gh - 8); ctx.line_to(IN + (c_ + 1) * gw - 6, 1.7 * IN + (r_ + 1) * gh - 8); ctx.set_line_width(0.5); ctx.stroke()
    nxt()
    # 5~104 그림 50장(앞) + 색 시험 띠(뒤)
    for n in range(1, 51):
        r = random.Random(rng.randrange(1 << 30))
        en, ko = pt.draw_page_v2(ctx, 0.55 * IN, 0.55 * IN, PW - 0.55 * IN, PH - 0.95 * IN, r)
        names.append(en)
        text(ctx, f'{n:02d} · {en}', PW / 2, PH - 0.55 * IN, 10, font=SANS)
        nxt()
        # 뒷면
        text(ctx, f'Design {n:02d} — color test', PW / 2, PH * 0.5 - 30, 12, font=SANS, rgb=(0.35, 0.35, 0.35))
        for i in range(10):
            ctx.rectangle(1.25 * IN + i * (PW - 2.5 * IN) / 10, PH * 0.5 - 12, (PW - 2.5 * IN) / 10 - 6, 30)
            ctx.set_source_rgb(0.5, 0.5, 0.5); ctx.set_line_width(0.75); ctx.stroke()
        pt.rosette(ctx, PW / 2, PH * 0.5 + 90, 26, 8, None, 0)
        nxt()
    surf.finish()
    return pages, names


def medal_png(seed, size, path, paint):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size); c = cairo.Context(s); setup(c)
    pt.medallion2(c, size / 2, size / 2, size / 2 - 4, random.Random(seed), paint)
    s.write_to_png(path); return path


def cover(meta, pages, path, prev_png):
    spine = pages * 0.002252
    W = (0.125 + 8.5 + spine + 8.5 + 0.125) * IN; H = 11.25 * IN
    surf = cairo.PDFSurface(path, W, H); ctx = cairo.Context(surf); setup(ctx)
    navy, cream, red, gold = (0.08, 0.13, 0.27), (0.98, 0.96, 0.90), (0.78, 0.06, 0.18), (0.95, 0.72, 0.02)
    ctx.set_source_rgb(*navy); ctx.paint()
    fx = (0.125 + 8.5 + spine) * IN  # 앞표지 시작
    paint = palette(meta['seed'])
    # 앞표지: 단청 테두리 컬러 + 큰 메달리온
    ctx.save(); ctx.translate(fx, 0.125 * IN)
    ctx.rectangle(0, -0.125 * IN, 8.625 * IN, H); ctx.set_source_rgb(*navy); ctx.fill()
    pt.border_band(ctx, 0.35 * IN, 0.35 * IN, 8.15 * IN, 10.65 * IN, 0.42 * IN, random.Random(7), paint)
    ctx.rectangle(0.77 * IN, 0.77 * IN, 6.96 * IN, 9.46 * IN); ctx.set_source_rgb(*cream); ctx.fill()
    pt.medallion2(ctx, 4.25 * IN, 6.0 * IN, 2.75 * IN, random.Random(meta['seed']), paint)
    text(ctx, meta['title'].upper(), 4.25 * IN, 1.85 * IN, 62, bold=True, rgb=red)
    wrap(ctx, meta['subtitle'], 1.2 * IN, 2.35 * IN, 6.1 * IN, 19, align='center', rgb=navy)
    ctx.rectangle(0.77 * IN, 9.35 * IN, 6.96 * IN, 0.88 * IN); ctx.set_source_rgb(*navy); ctx.fill()
    text(ctx, meta['series'] + '  ·  GIP BOOKS', 4.25 * IN, 9.9 * IN, 15, bold=True, rgb=gold)
    ctx.restore()
    # 책등(100쪽 이상일 때만 글자; KDP는 79쪽 이상 허용, 가장자리 0.0625in 여유)
    sx = (0.125 + 8.5) * IN
    ctx.rectangle(sx, 0, spine * IN, H); ctx.set_source_rgb(*red); ctx.fill()
    if pages >= 100 and spine > 0.2:
        ctx.save(); ctx.translate(sx + spine * IN / 2, H / 2); ctx.rotate(math.pi / 2)
        text(ctx, f"{meta['title'].upper()}  ·  GIP BOOKS", 0, 4, min(9, spine * IN * 0.45), bold=True, rgb=cream); ctx.restore()
    # 뒤표지: 소개 + 견본 3개 + 바코드 자리(오른쪽 아래 2x1.2in 비움)
    bx = 0.125 * IN
    ctx.rectangle(bx + 0.5 * IN, 0.6 * IN, 7.5 * IN, 10.05 * IN); ctx.set_source_rgb(*cream); ctx.fill()
    text(ctx, 'Color the Art of Korean Temples', bx + 4.25 * IN, 1.4 * IN, 26, bold=True, rgb=navy)
    y = wrap(ctx, 'Dancheong is the centuries-old art of painting Korean temples and palaces in five symbolic colors. '
                  'This book turns those motifs — lotus, peony and pomegranate medallions on lattice backgrounds — into 50 original designs for calm, focused coloring.',
             bx + 1.0 * IN, 2.0 * IN, 6.5 * IN, 14, rgb=(0.15, 0.15, 0.15))
    y += 10
    for b in ['50 original designs, one per page', 'Color-test strip on the back of every design', 'Easy to expert: single, triple and four-medallion layouts', 'Large 8.5 x 11 inch pages']:
        ctx.arc(bx + 1.1 * IN, y - 5, 4, 0, 2 * math.pi); ctx.set_source_rgb(*red); ctx.fill()
        text(ctx, b, bx + 1.3 * IN, y, 13, align='left', rgb=(0.15, 0.15, 0.15)); y += 22
    for i in range(3):
        cx = bx + (1.55 + i * 2.35) * IN
        ctx.save(); ctx.translate(cx - 1.0 * IN, 5.9 * IN)
        ctx.rectangle(0, 0, 2.0 * IN, 2.0 * IN); ctx.set_source_rgb(1, 1, 1); ctx.fill()
        pt.medallion2(ctx, 1.0 * IN, 1.0 * IN, 0.92 * IN, random.Random(meta['seed'] + 11 + i), paint if i == 1 else None)
        ctx.restore()
    text(ctx, 'GIP BOOKS · Seoul', bx + 1.0 * IN, 9.9 * IN, 12, bold=True, align='left', rgb=navy)
    ctx.rectangle(bx + 8.5 * IN - 0.25 * IN - 2.0 * IN, H - 0.125 * IN - 0.25 * IN - 1.2 * IN, 2.0 * IN, 1.2 * IN)
    ctx.set_source_rgb(1, 1, 1); ctx.fill()   # KDP가 바코드를 인쇄할 자리
    surf.finish()
    return spine, W / IN, H / IN


def qa(meta, out, pages, spine, cw, ch):
    from pypdf import PdfReader
    issues = []
    ri = PdfReader(os.path.join(out, 'interior.pdf')); rc = PdfReader(os.path.join(out, 'cover.pdf'))
    mb = ri.pages[0].mediabox
    if (round(float(mb.width) / IN, 3), round(float(mb.height) / IN, 3)) != (8.5, 11.0): issues.append('내지 크기 8.5x11 아님')
    if len(ri.pages) != pages: issues.append('쪽수 불일치')
    if not 24 <= pages <= 590: issues.append('쪽수 KDP 범위(24~590) 밖')
    if pages % 2: issues.append('쪽수 홀수')
    cmb = rc.pages[0].mediabox
    exp_w = 0.25 + 17 + pages * 0.002252
    if abs(float(cmb.width) / IN - exp_w) > 0.01 or abs(float(cmb.height) / IN - 11.25) > 0.01: issues.append('표지 크기 계산 불일치')
    blanks = sum(1 for p in ri.pages if len((p.extract_text() or '').strip()) == 0 and '/Font' not in str(p.get('/Resources', {})) and len(p.get_contents().get_data() if p.get_contents() else b'') < 200)
    if blanks > pages * 0.1: issues.append(f'빈 쪽 과다({blanks})')
    if meta['title'].lower() not in (rc.pages[0].extract_text() or '').lower(): issues.append('표지에 제목 글자 없음')
    if len(meta['keywords']) > 7: issues.append('키워드 7칸 초과')
    if len(meta['title'] + meta['subtitle']) > 200: issues.append('제목+부제 200자 초과')
    return dict(ok=not issues, issues=issues, pages=pages, spine_in=round(spine, 4), cover_in=[round(cw, 4), round(ch, 4)], blank_like_pages=blanks)


def render_previews(out):
    """PDF → PNG 미리보기(pdftoppm 있으면 사용)"""
    os.system(f'pdftoppm -r 40 -png -f 1 -l 1 "{out}/cover.pdf" "{out}/cover_prev" >/dev/null 2>&1')
    os.system(f'pdftoppm -r 30 -png -f 5 -l 12 "{out}/interior.pdf" "{out}/int_prev" >/dev/null 2>&1')


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--no', type=int, default=1); a = ap.parse_args()
    meta = BOOKS[a.no]; out = os.path.join(os.path.dirname(__file__), 'out', f'B{a.no:03d}'); os.makedirs(out, exist_ok=True)
    pages, names = interior(meta, os.path.join(out, 'interior.pdf'))
    spine, cw, ch = cover(meta, pages, os.path.join(out, 'cover.pdf'), None)
    md = dict(meta, pages=pages, trim='8.5 x 11 in', ink='Black & white, white paper', bleed=False,
              cover_size_in=[round(cw, 4), ch], spine_in=round(spine, 4), designs=names,
              ai_disclosure='Images: AI-generated (designs produced by a program written with Claude). Text: AI-assisted. Disclose "AI-generated" for images in KDP.',
              description_html='<p><b>Color the art of Korean temples.</b> Dancheong is the centuries-old art of painting Korean temples and palaces in five symbolic colors. '
                               'This book turns lotus, peony and pomegranate medallions on traditional lattice backgrounds into 50 original designs.</p>'
                               '<ul><li>50 original designs, one per page</li><li>Color-test strip on the back of every design</li>'
                               '<li>Single, triple and four-medallion layouts, from relaxing to detailed</li><li>Large 8.5 x 11 inch pages</li></ul>')
    json.dump(md, open(os.path.join(out, 'metadata.json'), 'w'), ensure_ascii=False, indent=2)
    r = qa(meta, out, pages, spine, cw, ch); json.dump(r, open(os.path.join(out, 'qa.json'), 'w'), ensure_ascii=False, indent=2)
    render_previews(out)
    print(json.dumps(r, ensure_ascii=False))


if __name__ == '__main__':
    main()
