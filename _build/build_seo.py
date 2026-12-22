# 검색 유입 페이지(프로그래매틱 SEO) + sitemap.xml + robots.txt 생성
# 사용: python3 _build/build_seo.py .
# 원칙: 사람들이 실제로 검색하는 질문("1억 대출 4% 30년 월 상환액")마다 답이 계산된 페이지 1장.
#      숫자는 모두 이 스크립트가 공식으로 계산(손 입력 없음). 계산기 앱으로 이어지는 버튼 필수.
import json, os, sys, html, datetime

SITE = sys.argv[1] if len(sys.argv) > 1 else "."
BASE = "https://baroapp.kr"
TODAY = datetime.date.today().isoformat()

def won(n):
    return f"{round(n):,}원"

def kor(n):  # 1억 2,000만 원 식
    eok, man = divmod(round(n / 10000), 10000)
    if eok and man: return f"{eok}억 {man:,}만 원"
    if eok: return f"{eok}억 원"
    return f"{man:,}만 원"

def slug_amt(n):
    eok, man = divmod(n // 10000, 10000)
    return (f"{eok}eok" if eok else "") + (f"{man}man" if man else "")

NOIDX='<meta name="robots" content="noindex,follow">'
def page(path, title, desc, h1, lead, body, app, app_name, crumb):
    url = f"{BASE}{path}"
    ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": h1, "acceptedAnswer": {"@type": "Answer", "text": lead}}]}
    return f"""<!DOCTYPE html>
<html lang="ko"><head><meta name="referrer" content="strict-origin-when-cross-origin">
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)} | 바로앱</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{url}">{NOIDX if path.count("/")>3 else ""}<meta name="theme-color" content="#0F2347">
<meta property="og:type" content="article"><meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{html.escape(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}/assets/og-image.png">
<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/assets/baro.css">
<style>table.t{{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;table-layout:fixed}}table.t th,table.t td{{border-bottom:1px solid var(--line);padding:10px;text-align:right;font-size:15px;overflow-wrap:anywhere}}table.t th{{background:var(--navy);color:#fff}}table.t td:first-child,table.t th:first-child{{text-align:left}}.ans{{background:#FFF8E1;border-left:6px solid var(--gold);border-radius:12px;padding:16px;font-size:18px}}.rel a{{display:inline-block;margin:4px 8px 4px 0;color:#1D4ED8}}</style>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head><body>
<div data-baro-header></div>
<main id="main">
<div class="apphead"><div class="wrap"><div class="crumb"><a href="/">바로앱</a> › {crumb}</div><h1>{html.escape(h1)}</h1></div></div>
<div class="wrap"><div class="tool">
<p class="ans"><b>답:</b> {html.escape(lead)}</p>
{body}
<p style="margin-top:18px"><a class="btn navy" href="/apps/{app}/">내 숫자로 직접 계산하기 → {app_name}</a></p>
<p class="notice">계산 예시이며 실제 금리·조건·세금은 금융기관·관계 기관 기준에 따라 다릅니다. 투자·대출 권유가 아닙니다.</p>
</div>
<div data-baro-ad></div>
<section class="next" id="next" aria-label="연결된 GIP 서비스"></section>
</div></main>
<div style="height:40px"></div>
<div data-baro-footer></div>
<script src="/js/baro.js" data-root="/"></script>
<script>BARO.renderNext&&BARO.renderNext('{app}',document.getElementById('next'));</script>
</body></html>
"""

def write(path, s):
    d = os.path.join(SITE, path.strip("/"))
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(s)

urls = []

# 1) 대출: 원리금균등 월 상환액
AMTS = [10_000_000, 30_000_000, 50_000_000, 100_000_000, 200_000_000, 300_000_000, 500_000_000]
RATES = [3, 4, 5, 6]
YEARS = 30
loan_links = []
for P in AMTS:
    for R in RATES:
        r, n = R / 100 / 12, YEARS * 12
        M = P * r / (1 - (1 + r) ** -n)
        tot_int = M * n - P
        first_p = P / n + P * r  # 원금균등 첫 달
        bullet = P * r          # 만기일시 월 이자
        path = f"/calc/loan/{slug_amt(P)}-{R}pct-{YEARS}y/"
        h1 = f"{kor(P)} 대출, 연 {R}% {YEARS}년이면 한 달에 얼마?"
        lead = f"원리금균등 상환이면 매달 약 {won(M)}을 냅니다. {YEARS}년 동안 내는 이자는 모두 약 {won(tot_int)}입니다."
        # 연도별 남은 원금
        tr = ""
        for y in (1, 5, 10, 15, 20, 25, 30):
            k = y * 12
            bal = P * (1 + r) ** k - M * ((1 + r) ** k - 1) / r
            tr += f"<tr><td>{y}년 뒤</td><td>{won(max(bal,0))}</td></tr>"
        body = f"""<table class="t"><thead><tr><th>갚는 방식</th><th>매달 내는 돈</th></tr></thead><tbody>
<tr><td>원리금균등(매달 같은 금액)</td><td>{won(M)}</td></tr>
<tr><td>원금균등(첫 달 기준, 점점 줄어듦)</td><td>{won(first_p)}</td></tr>
<tr><td>만기일시(이자만, 원금은 마지막에)</td><td>{won(bullet)}</td></tr></tbody></table>
<h2 style="font-size:18px;margin-top:20px">원리금균등일 때 남은 원금</h2>
<table class="t"><thead><tr><th>시점</th><th>남은 원금</th></tr></thead><tbody>{tr}</tbody></table>"""
        others = " ".join(f'<a href="/calc/loan/{slug_amt(P)}-{x}pct-{YEARS}y/">연 {x}%</a>' for x in RATES if x != R)
        body += f'<p class="rel">같은 금액 다른 금리: {others}</p>'
        write(path, page(path, h1.replace("?", ""), lead, h1, lead, body, "loan", "대출 이자 계산기", '<a href="/calc/loan/">대출 상환표</a>'))
        urls.append(path); loan_links.append((P, R, path, M))

# 2) 적립식: 매달 모으면 몇 년 뒤 얼마(연 5%·월복리, 세전)
DEPS = [100_000, 300_000, 500_000, 1_000_000]
YRS = [10, 20, 30]
RATE = 5
comp_links = []
for D in DEPS:
    for Y in YRS:
        r, n = RATE / 100 / 12, Y * 12
        FV = D * ((1 + r) ** n - 1) / r
        paid = D * n
        path = f"/calc/saving/{D//10000}man-{Y}y/"
        h1 = f"매달 {D//10000}만 원씩 {Y}년 모으면 얼마? (연 {RATE}%)"
        lead = f"연 {RATE}% 월복리로 굴리면 {Y}년 뒤 약 {won(FV)}({kor(FV)})이 됩니다. 넣은 돈 {kor(paid)} 중 불어난 돈은 약 {kor(FV-paid)}입니다(세전)."
        tr = ""
        for y in range(5, Y + 1, 5):
            k = y * 12; v = D * ((1 + r) ** k - 1) / r
            tr += f"<tr><td>{y}년 뒤</td><td>{won(D*k)}</td><td>{won(v)}</td></tr>"
        body = f"""<table class="t"><thead><tr><th>시점</th><th>넣은 돈</th><th>모인 돈(세전)</th></tr></thead><tbody>{tr}</tbody></table>
<p style="font-size:14px;color:#64748b">일반 과세 이자소득세 15.4%는 빼지 않은 금액입니다. 실제 수익률은 상품마다 다르고 원금이 줄 수도 있습니다.</p>"""
        others = " ".join(f'<a href="/calc/saving/{D//10000}man-{x}y/">{x}년</a>' for x in YRS if x != Y)
        body += f'<p class="rel">같은 금액 다른 기간: {others}</p>'
        write(path, page(path, h1, lead, h1, lead, body, "compound", "복리 계산기", '<a href="/calc/saving/">적립식 모으기 표</a>'))
        urls.append(path); comp_links.append((D, Y, path, FV))


# 2-1) 면적: "32평 몇 제곱미터", "전용 84㎡ 몇 평"
K = 400 / 121
def f2(x): return f"{x:,.2f}".rstrip("0").rstrip(".")
area_links = []
for P in [10, 15, 18, 20, 24, 25, 30, 32, 34, 40, 45, 50, 60]:
    path = f"/calc/area/{P}py/"
    h1 = f"{P}평은 몇 제곱미터(㎡)?"
    lead = f"{P}평은 약 {f2(P*K)}㎡입니다(1평 = 400/121㎡ ≈ 3.3058㎡)."
    body = f'<table class="t"><thead><tr><th>평</th><th>제곱미터</th></tr></thead><tbody>' + "".join(f"<tr><td>{f2(x)}평</td><td>{f2(x*K)}㎡</td></tr>" for x in (P-1, P-0.5, P, P+0.5, P+1)) + "</tbody></table>"
    write(path, page(path, h1, lead, h1, lead, body, "pyeong", "평수 ↔ 제곱미터 변환", '<a href="/calc/area/">면적 변환표</a>'))
    urls.append(path); area_links.append((f"{P}평", path, f"{f2(P*K)}㎡"))
for M in [39, 49, 59, 74, 84, 101, 114, 134]:
    path = f"/calc/area/{M}m2/"
    h1 = f"전용 {M}㎡는 몇 평?"
    lead = f"{M}㎡는 약 {f2(M/K)}평입니다. 흔히 말하는 아파트 '평형'은 공급면적 기준이라 전용면적 평수보다 큽니다."
    body = f'<table class="t"><thead><tr><th>제곱미터</th><th>평</th></tr></thead><tbody>' + "".join(f"<tr><td>{x}㎡</td><td>{f2(x/K)}평</td></tr>" for x in (M-1, M, M+1)) + "</tbody></table>"
    write(path, page(path, h1, lead, h1, lead, body, "pyeong", "평수 ↔ 제곱미터 변환", '<a href="/calc/area/">면적 변환표</a>'))
    urls.append(path); area_links.append((f"{M}㎡", path, f"{f2(M/K)}평"))

# 3) 모음 페이지 2장
def idx(path, h1, lead, rows, app, app_name, crumb, th):
    body = f'<table class="t"><thead><tr>{th}</tr></thead><tbody>{rows}</tbody></table>'
    write(path, page(path, h1, lead, h1, lead, body, app, app_name, crumb)); urls.append(path)

idx("/calc/loan/", "대출 상환표 — 금액·금리별 한 달 상환액", f"원리금균등·{YEARS}년 기준으로 대출 금액과 금리별 매달 내는 돈을 한눈에 봅니다.",
    "".join(f'<tr><td><a href="{p}">{kor(P)} · 연 {R}%</a></td><td>{won(M)}</td></tr>' for P, R, p, M in loan_links),
    "loan", "대출 이자 계산기", "대출 상환표", "<th>대출 · 금리</th><th>매달(원리금균등)</th>")
idx("/calc/saving/", "적립식 모으기 표 — 매달 얼마씩, 몇 년이면 얼마", f"연 {RATE}% 월복리 세전 기준으로 매달 모으는 돈과 기간별 모이는 돈을 봅니다.",
    "".join(f'<tr><td><a href="{p}">매달 {D//10000}만 원 · {Y}년</a></td><td>{won(FV)}</td></tr>' for D, Y, p, FV in comp_links),
    "compound", "복리 계산기", "적립식 모으기 표", "<th>조건</th><th>모인 돈(세전)</th>")

idx("/calc/area/", "면적 변환표 — 평 ↔ 제곱미터", "자주 찾는 평수와 전용면적을 서로 바꾼 값을 한눈에 봅니다.",
    "".join(f'<tr><td><a href="{p}">{a}</a></td><td>{b}</td></tr>' for a, p, b in area_links),
    "pyeong", "평수 ↔ 제곱미터 변환", "면적 변환표", "<th>면적</th><th>변환</th>")

# 4) sitemap.xml + robots.txt
apps = json.load(open(os.path.join(SITE, "data/apps.json"), encoding="utf-8"))["apps"]
all_urls = ["/", "/music/", "/music/studio/", "/music/ideas/", "/music/register/", "/music/video/", "/music/channel/", "/music/hit-song/", "/music/religious/", "/music/youtube-pro/", "/drama/", "/saas-playbook/", "/booktube/", "/connect/", "/brand/", "/license/", "/pro/", "/privacy/", "/en/"] + [a["path"] for a in apps] + [u for u in urls if u.count("/")<=3] + ["/about/"]
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
sm += "".join(f"<url><loc>{BASE}{u}</loc><lastmod>{TODAY}</lastmod></url>\n" for u in all_urls) + "</urlset>\n"
open(os.path.join(SITE, "sitemap.xml"), "w", encoding="utf-8").write(sm)
_rp = os.path.join(SITE, "robots.txt")
_keep = ""  # 기존 robots.txt 의 'AI 비서·검색 AI 환영' 구역은 지우지 않고 이어 붙임
if os.path.exists(_rp):
    _old = open(_rp, encoding="utf-8").read(); _i = _old.find("# AI 비서")
    if _i >= 0: _keep = "\n" + _old[_i:]
open(_rp, "w", encoding="utf-8").write(f"User-agent: *\nAllow: /\nDisallow: /l/\nSitemap: {BASE}/sitemap.xml\n\n#DaumWebMasterTool:92c075062696edde4f8c376e14a5e609b77a42acefd01470fa73f1fb460db932:uEwY9d4V/BGPkzpGIDivrQ==\n" + _keep)
print("seo pages", len(urls), "sitemap urls", len(all_urls))
