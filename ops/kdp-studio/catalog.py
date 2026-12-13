"""100권 배정표(catalog.json) 생성 — 편집국장 1 · 섹터 팀장 10 · 권별 에이전트 100
python3 catalog.py  → catalog.json
"""
import json

SECTORS = [
    ('S01', '단청', 'Dancheong', 'medallion', ['korean coloring book', 'dancheong', 'korean patterns', 'temple art coloring', 'asian art adults', 'k-culture gift', 'relaxation coloring']),
    ('S02', '창살·건축', 'Hanok Lattice', 'lattice', ['korean window patterns', 'hanok', 'geometric coloring', 'architecture coloring', 'line art adults', 'mindful coloring', 'korean design']),
    ('S03', '보자기', 'Bojagi', 'bojagi', ['bojagi', 'patchwork quilt coloring', 'quilt patterns', 'korean textile', 'fabric art', 'crafting gift', 'adults coloring']),
    ('S04', '한글', 'Hangul', 'hangul', ['hangul coloring', 'learn korean', 'korean alphabet', 'kpop fan gift', 'korean words', 'language learning', 'calligraphy coloring']),
    ('S05', '연꽃·한국 만다라', 'Korean Mandala', 'medallion', ['lotus mandala', 'korean mandala', 'meditation coloring', 'zen patterns', 'temple art', 'stress relief', 'adults coloring']),
    ('S06', '기하·쪽매맞춤', 'Geometry', 'geometry', ['geometric coloring book', 'tessellation', 'sacred geometry', 'symmetry patterns', 'math art', 'op art', 'adults coloring']),
    ('S07', '큰 그림·쉬운 칸', 'Large Print', 'medallion-easy', ['large print coloring', 'easy coloring seniors', 'simple patterns', 'dementia friendly', 'bold lines', 'big designs', 'elderly gift']),
    ('S08', '어린이 첫 무늬', 'Kids', 'kids', ['kids coloring book', 'easy patterns kids', 'shapes coloring', 'ages 4-8', 'preschool activity', 'simple mandalas', 'korean for kids']),
    ('S09', '한국 명절·사계절', 'Korean Seasons', 'seasons', ['korean holiday', 'chuseok', 'seollal', 'four seasons coloring', 'korean traditions', 'family activity', 'gift']),
    ('S10', '착시·미로 결합', 'Op Art & Maze', 'opart', ['optical illusion coloring', 'op art', 'maze coloring', 'brain teaser', '3d patterns', 'teens coloring', 'puzzle gift']),
]

TITLES = [
    ('Dancheong', '50 Korean Temple Patterns to Color for Adults'), ('Colors of the Palace', 'Korean Royal Dancheong Designs for Relaxation'),
    ('Lotus & Cloud', 'Classic Dancheong Motifs Coloring Book'), ('Five Colors of Korea', 'Obangsaek Pattern Coloring for Mindful Adults'),
    ('Temple Eaves', 'Intricate Dancheong Borders and Medallions'), ('Dancheong Easy', 'Large Korean Temple Patterns for Beginners'),
    ('Dancheong Master', 'Highly Detailed Korean Patterns for Experts'), ('Gates of Korea', 'Palace and Temple Ornaments to Color'),
    ('Dancheong Pocket', '50 Small Korean Patterns for Travel Coloring'), ('Dancheong Collection', 'The Best 100 Korean Temple Patterns'),
    ('Hanok Windows', '50 Korean Lattice Patterns to Color'), ('Changsal', 'Traditional Korean Window Geometry for Adults'),
    ('Light Through Paper', 'Korean Door and Window Designs Coloring Book'), ('Hanok Lines', 'Calm Geometric Coloring from Korean Houses'),
    ('Palace Doors', 'Ornate Korean Lattice for Expert Colorists'), ('Simple Lattice', 'Big, Easy Korean Window Patterns'),
    ('Roof Tiles & Walls', 'Korean Architectural Patterns to Color'), ('Hanok Night', 'Black Background Lattice Coloring Book'),
    ('Square & Circle', 'Korean Geometric Harmony Coloring'), ('Hanok Collection', '100 Korean Architectural Patterns'),
    ('Bojagi', '50 Korean Patchwork Quilt Designs to Color'), ('Wrapping Cloth', 'Korean Bojagi Patterns for Quilters and Colorists'),
    ('Patchwork Calm', 'Easy Bojagi Blocks for Relaxation'), ('Bojagi Stars', 'Star and Diamond Patchwork Coloring Book'),
    ('Silk Squares', 'Fine Korean Patchwork for Expert Colorists'), ('Quilt Planner', 'Color Your Bojagi Before You Sew'),
    ('Bojagi Borders', 'Strips, Frames and Corners to Color'), ('Bojagi Large Print', 'Bold Patchwork Designs for Seniors'),
    ('Bojagi Night', 'Black Background Patchwork Coloring'), ('Bojagi Collection', '100 Korean Patchwork Designs'),
    ('Hangul Coloring', 'Learn the Korean Alphabet by Coloring'), ('First 100 Korean Words', 'Color and Learn Korean for Beginners'),
    ('K-Pop Words', 'Color Korean Phrases Every Fan Knows'), ('Korean Food Words', 'Color and Learn Kimchi to Bibimbap'),
    ('Hangul Mandalas', 'Korean Letters in Circular Patterns'), ('Love in Korean', 'Romantic Korean Words to Color'),
    ('Korean Proverbs', '50 Wise Sayings to Color and Learn'), ('Hangul for Kids', 'Big Korean Letters to Color, Ages 4-8'),
    ('Travel Korean', 'Useful Korean Phrases to Color'), ('Hangul Collection', 'Learn and Color 200 Korean Words'),
    ('Korean Lotus Mandalas', '50 Calming Designs for Adults'), ('Temple Bell Mandalas', 'Meditative Korean Circle Patterns'),
    ('Moon Jar Mandalas', 'Soft Round Designs Inspired by Korean Pottery'), ('Mandala Easy', 'Large Mandalas for Beginners and Seniors'),
    ('Mandala Master', 'Ultra-Detailed Mandalas for Experts'), ('Night Mandalas', 'Black Background Mandala Coloring Book'),
    ('5-Minute Mandalas', 'Quick Small Mandalas for Busy Days'), ('Mandala Journal', 'Color a Mandala, Write a Line, 50 Days'),
    ('Sleep Mandalas', 'Gentle Patterns to Color Before Bed'), ('Mandala Collection', '100 Korean-Inspired Mandalas'),
    ('Geometric Calm', '50 Symmetry Patterns to Color'), ('Tessellations', 'Repeating Tile Patterns Coloring Book'),
    ('Sacred Geometry', 'Circles, Stars and Polygons to Color'), ('Hexagon World', 'Honeycomb Patterns for Adults'),
    ('Star Polygons', 'Mathematical Star Designs to Color'), ('Geometry for Kids', 'Simple Shapes and Patterns, Ages 6-10'),
    ('Tile Mosaics', 'Mosaic Floor Patterns to Color'), ('Geometric Night', 'Black Background Geometry Coloring'),
    ('Spirograph Patterns', 'Looping Curves to Color'), ('Geometry Collection', '100 Mathematical Patterns'),
    ('Easy Large Print Patterns', 'Bold, Simple Designs for Seniors'), ('Big & Easy Mandalas', 'Large Print Coloring for Adults'),
    ('Simple Korean Patterns', 'Large Print for Seniors and Beginners'), ('Calm Squares', 'Big Geometric Shapes for Relaxation'),
    ('Bold Borders', 'Easy Frames and Borders to Color'), ('Large Print Quilts', 'Easy Patchwork Blocks for Seniors'),
    ('Gentle Circles', 'Very Easy Round Designs'), ('Memory Lane Patterns', 'Familiar Shapes for Calm Afternoons'),
    ('One Page a Day', '50 Easy Designs for Daily Calm'), ('Large Print Collection', '100 Easy Patterns for Seniors'),
    ('My First Patterns', 'Easy Shapes to Color, Ages 4-8'), ('Kids Mandalas', 'Simple Circles for Little Hands'),
    ('Shapes & Colors', 'Learn Shapes by Coloring, Ages 3-5'), ('Korean Patterns for Kids', 'Easy Dancheong and Bojagi, Ages 5-9'),
    ('Hangul ABC for Kids', 'Color the Korean Alphabet'), ('Symmetry Fun', 'Finish the Other Half, Ages 6-9'),
    ('Big Blocks', 'Bold Patterns for Toddlers'), ('Kids Geometry', 'Triangles, Squares and Stars, Ages 6-10'),
    ('Calm Kids', 'Easy Patterns for Quiet Time'), ('Kids Collection', '100 Easy Patterns for Ages 4-8'),
    ('Seollal', 'Korean New Year Patterns to Color'), ('Chuseok', 'Korean Harvest Moon Designs to Color'),
    ('Four Seasons of Korea', 'Spring to Winter Pattern Coloring'), ('Korean Fans', 'Buchae Folding Fan Designs to Color'),
    ('Lanterns of Korea', 'Lantern Festival Patterns'), ('Hanbok Patterns', 'Traditional Clothing Motifs to Color'),
    ('Korean Kites', 'Yeon Kite Designs to Color'), ('Winter in Korea', 'Snowflake and Hanok Patterns'),
    ('Korean Gift Wraps', 'Design Your Own Wrapping Patterns'), ('Korea Through the Year', '100 Holiday and Season Patterns'),
    ('Optical Illusions', '50 Op Art Designs to Color'), ('3D Patterns', 'Depth Illusions for Adults'),
    ('Maze Mandalas', 'Solve the Maze, Then Color It'), ('Impossible Shapes', 'Mind-Bending Designs to Color'),
    ('Op Art for Teens', 'Cool Illusions to Color'), ('Spiral Illusions', 'Hypnotic Curves to Color'),
    ('Maze Adventure', '50 Mazes to Solve and Color, Ages 7-12'), ('Hidden Shapes', 'Color to Reveal the Picture'),
    ('Black & White Illusions', 'Op Art Night Edition'), ('Illusion Collection', '100 Op Art and Maze Designs'),
]

# 표지 색 체계: (바탕, 띠, 제목, 강조) — 권마다 다름
SCHEMES = [
    ((0.08, 0.13, 0.27), (0.78, 0.06, 0.18), (0.78, 0.06, 0.18), (0.95, 0.72, 0.02)),   # 남색·주홍
    ((0.36, 0.05, 0.10), (0.95, 0.72, 0.02), (0.36, 0.05, 0.10), (0.95, 0.72, 0.02)),   # 궁중 자주·금
    ((0.10, 0.30, 0.28), (0.93, 0.55, 0.62), (0.10, 0.30, 0.28), (0.93, 0.55, 0.62)),   # 청록·연분홍
    ((0.10, 0.10, 0.12), (0.12, 0.37, 0.66), (0.12, 0.37, 0.66), (0.95, 0.72, 0.02)),   # 먹·청
    ((0.20, 0.12, 0.08), (0.18, 0.49, 0.36), (0.55, 0.20, 0.10), (0.95, 0.72, 0.02)),   # 나무 갈색·녹청
    ((0.12, 0.37, 0.66), (0.95, 0.72, 0.02), (0.12, 0.37, 0.66), (0.78, 0.06, 0.18)),   # 맑은 청 (Easy)
    ((0.05, 0.05, 0.07), (0.83, 0.68, 0.30), (0.05, 0.05, 0.07), (0.83, 0.68, 0.30)),   # 흑·금 (Master)
    ((0.45, 0.06, 0.08), (0.12, 0.30, 0.22), (0.45, 0.06, 0.08), (0.95, 0.72, 0.02)),   # 대문 붉은색·청록
    ((0.16, 0.42, 0.52), (0.98, 0.60, 0.20), (0.16, 0.42, 0.52), (0.98, 0.60, 0.20)),   # 여행 하늘·귤색
    ((0.08, 0.13, 0.27), (0.83, 0.68, 0.30), (0.08, 0.13, 0.27), (0.83, 0.68, 0.30)),   # 소장판 남색·금
]

S1 = [
    dict(cfg={}, intro='A first journey through dancheong: lotus, peony and pomegranate medallions on traditional lattice grounds, from calm single designs to rich four-medallion pages.'),
    dict(cfg=dict(layouts=['quad', 'triple', 'six', 'single'], bgs=['diamond', 'gwigap'], shapes=['round', 'heart']),
         intro='Royal palaces in Korea were painted in their own grand style. These pages gather many medallions per page, like the busy, festive ceilings of a palace hall.'),
    dict(cfg=dict(shapes=['point'], kinds=['petal', 'leaves', 'scallop', 'interlace', 'petal'], bgs=['chilbo']),
         intro='The lotus rises clean from muddy water, and clouds carry wishes to the sky. Every design here is built from lotus petals and soft cloud-like scallops.'),
    dict(cfg=dict(ns=[10], kinds=['petal', 'beads', 'zigzag', 'petal'], bgs=['chilbo', 'diamond']),
         intro='Obangsaek, the five colors of Korea, stand for the five directions. Each design has five clear zones so you can try the classic blue, red, yellow, white and black.'),
    dict(cfg=dict(layouts=['triple', 'single'], border_w=[0.09, 0.1], bgs=['diamond']),
         intro='Under the eaves of a Korean temple, painted bands run along every beam. These pages use wide decorative borders around tall stacked medallions.'),
    dict(cfg=dict(layouts=['single'], bgs=[], rings=(3, 4), ns=[6, 8, 10], kinds=['petal', 'scallop', 'beads', 'leaves'], shapes=['point', 'round', 'heart'], border_w=[0.06, 0.07, 0.08], lw=1.5),
         intro='Big spaces, bold lines and one medallion per page. A gentle start for beginners, seniors, and anyone who wants to relax without fine detail.'),
    dict(cfg=dict(layouts=['quad', 'six', 'single'], rings=(6, 7), ns=[12, 16], bg_sizes=[38, 44]),
         intro='For experienced colorists: up to seven rings per medallion, small lattice grounds and six-medallion pages. Fine-tip markers or sharp pencils recommended.'),
    dict(cfg=dict(layouts=['triple', 'quad'], bgs=['gwigap', 'diamond'], shapes=['heart', 'point']),
         intro='Gates mark the line between the outside world and a sacred place. These designs recall the painted ornaments above palace and temple gates.'),
    dict(cfg=dict(layouts=['single', 'triple'], rings=(3, 5)), trim=(6, 9),
         intro='A travel-size companion: 50 compact Korean patterns on 6 x 9 inch pages that fit in a bag for trains, planes and cafes.'),
    dict(cfg={}, designs=100,
         intro='The complete collection: 100 original dancheong designs from easy single medallions to dense expert pages, in one large book.'),
]


def build():
    eic = dict(id='KDP-EIC', role='편집국장', name='KDP 컬러링북 편집국장',
               duties=['100권 일정·우선순위 결정', '권별 사양 승인(제목·난이도·판형)', '출고 전 최종 데스킹(점검 20항목 전부 통과 확인)',
                       '주간 등록 한도(형식별 주 2권) 배분', '대표 보고(주 1회)'])
    leads, books = [], []
    for si, (sid, ko, en, engine, kw) in enumerate(SECTORS):
        leads.append(dict(id=f'KDP-{sid}-LEAD', role='섹터 팀장', sector=sid, sector_ko=ko, sector_en=en, engine=engine,
                          reports_to='KDP-EIC', duties=['섹터 10권 사양 설계(서로 겹치지 않게)', '무늬 엔진 품질 관리', '10권 상호 중복 검사', '권별 에이전트 지시·검수']))
        for bi in range(10):
            no = si * 10 + bi + 1
            t, st = TITLES[no - 1]
            b = dict(no=no, id=f'B{no:03d}', agent=f'KDP-{sid}-B{bi + 1:02d}', lead=f'KDP-{sid}-LEAD', sector=sid,
                     title=t, subtitle=st, series=f'Colors of Korea · {en}', vol=bi + 1, keywords=kw, engine=engine,
                     author='GIP Books', publisher='Assembly Daily News (GIP Books)', price_usd=8.99,
                     seed=20261213 + no * 7919, designs=50, trim=[8.5, 11], scheme=bi % len(SCHEMES),
                     status='대기 — 엔진 준비 중', cfg={})
            if sid == 'S01':
                spec = S1[bi]
                b.update(cfg=spec['cfg'], intro=spec['intro'], designs=spec.get('designs', 50), trim=list(spec.get('trim', (8.5, 11))),
                         status='제작 대상', price_usd=12.99 if spec.get('designs', 50) == 100 else (7.99 if spec.get('trim') else 8.99))
            if sid == 'S05' or sid == 'S07':
                b['status'] = '대기 — 같은 엔진 설정만 추가하면 제작 가능'
            books.append(b)
    return dict(updated='2026-12-13', editor_in_chief=eic, leads=leads, books=books, schemes=SCHEMES)


if __name__ == '__main__':
    json.dump(build(), open('catalog.json', 'w'), ensure_ascii=False, indent=1)
    print('catalog.json written')
