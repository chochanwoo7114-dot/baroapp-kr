// GIP 패밀리 25곳 라이브 크로스체크 (GitHub Actions에서 매일 + 푸시 때 자동 실행, 무료)
// 1) 저장소 원본과 라이브 HTML 대조  2) 1280px·390px로 실제 화면 점검  2-1) 메뉴 링크를 하나씩 눌러 내용 확인  3) 결과를 latest.json·README.md로 저장, 실패 시 이슈로 알림
import { chromium } from 'playwright';
import { PNG } from 'pngjs';
import fs from 'node:fs';
import crypto from 'node:crypto';

const SHARED = fs.readFileSync(new URL('../../shared/gip-shared.js', import.meta.url), 'utf8');
const VER = (SHARED.match(/^\s*v(\d+\.\d+) /m) || [])[1] || '?';
// 2026-12-22: 패밀리 목록에서 빠졌지만 정밀 검증 100(sites24.json)의 24개 홈에 남아 있는 홈(핀게임)도 라이브 점검 — '라이브 결과 없음' 확인 필요 10건 해소
const EXTRA = ['https://www.fingame.kr/'];
const URLS = [...SHARED.matchAll(/\["(https:\/\/[^"]+)", "--b1/g)].map(m => m[1]).concat(EXTRA).filter((u, i, a) => a.indexOf(u) === i);
// 라이브 주소 → 원본 저장소 파일 (대조용)
const SRC = [
  [/^https:\/\/globalinvestpartner\.com\/$/, 'globalinvestpartner-com', 'index.html'],
  [/^https:\/\/intelcore\.kr\/$/, 'intelcore-kr', 'index.html'],
  [/^https:\/\/intelcore\.kr\/qlens$/, 'intelcore-kr', 'qlens.html'],
  [/^https:\/\/intelcore\.kr\/solo\/$/, 'intelcore-kr', 'solo/index.html'],
  [/^https:\/\/newsengineai\.com\/$/, 'newsengineai-com', 'index.html'],
  [/^https:\/\/baroapp\.kr\/$/, 'baroapp-kr', 'index.html'],
  [/^https:\/\/www\.fingame\.kr\/$/, 'fingame-kr', 'index.html'],
  [/^https:\/\/kidsmoneyai\.com\/$/, 'kidsmoneyai-kr', 'index.html'],
  [/^https:\/\/bojo24\.co\.kr\/$/, 'bojo24', 'index.html'],
  [/^https:\/\/policyfund\.co\.kr\/$/, 'policyfund-co-kr', 'index.html'],
  [/^https:\/\/bizauto\.co\.kr\/$/, 'bizauto-co-kr', 'index.html'],
  [/^https:\/\/www\.gipax\.kr\/$/, 'gipax-kr', 'index.html'],
  [/^https:\/\/www\.gipax\.kr\/(agentbuild|content|creator|meditour|kbeauty|dub)$/, 'gipax-kr', '$1.html'],
  [/^https:\/\/www\.gipax\.kr\/(lifesignal|kwave)\/$/, 'gipax-kr', '$1/index.html'],
  [/^https:\/\/matgimai\.com\/$/, 'matgimai-com', 'index.html'],
  [/^https:\/\/gipguard\.kr\/$/, 'gipguard-kr', 'index.html'],
  [/^https:\/\/chochanwoo7114-dot\.github\.io\/gip-reserve\//, 'gip-reserve', 'index.html'],
];
const GAP = 113; // 3cm
// 2026-12-23: EXTRA(패밀리 목록 밖 점검용 주소, 예: 핀게임)는 배너 칸 수에 넣지 않음 — 12-22 핀게임 추가 뒤 전 홈 '47/48' 오탐 정리
// 2026-12-24: 12-23 공통 보정(gip-shared.js base100)이 멈춘 홈(삶의 신호)으로 가는 링크를 다른 홈 화면에서 지움 → 배너 칸 수에서 제외(전 홈 '46/47' 오탐 정리)
const HIDDEN = ['https://www.gipax.kr/lifesignal/'];
const FAMN = URLS.filter(u => !/gipax\.kr\/growth\//.test(u) && !EXTRA.includes(u) && !HIDDEN.includes(u)).length; // 패밀리 홈 수(모멘텀 안내 칸 제외)
const DESKN = 200;
const sha = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 12);

async function getText(u) { try { const r = await fetch(u, { headers: { 'cache-control': 'no-cache' } }); return r.ok ? await r.text() : null; } catch { return null; } }

async function compare(u) {
  const hit = SRC.find(([re]) => re.test(u)); if (!hit) return { status: 'skip' };
  const m = u.match(hit[0]);
  const path = hit[2].replace('$1', m && m[1] ? m[1] : '');
  const raw = await getText(`https://raw.githubusercontent.com/chochanwoo7114-dot/${hit[1]}/main/${encodeURI(path)}`);
  const live = await getText(u);
  if (raw == null || live == null) return { status: 'unreachable', repo: hit[1], path };
  return { status: sha(raw) === sha(live) ? 'same' : 'differs', repo: hit[1], path, raw: sha(raw), live: sha(live) };
}

function flatRows(png, w) {
  const img = PNG.sync.read(png), rows = [];
  for (let y = 0; y < img.height; y++) {
    let mn = 255, mx = 0;
    for (let x = 8; x < w - 8; x += 2) { const i = (y * img.width + x) * 4, g = (img.data[i] * 299 + img.data[i + 1] * 587 + img.data[i + 2] * 114) / 1000; if (g < mn) mn = g; if (g > mx) mx = g; }
    rows.push(mx - mn <= 6 ? Math.round((mn + mx) / 2) : false); // 빈 줄이면 그 줄의 밝기, 아니면 false
  }
  return rows;
}
// 2026-12-20: 색이 바뀌는 곳(예: 남색 띠 아래쪽 안쪽 여백 → 흰 바탕)은 화면에서 경계로 보이므로 '빈 간격'을 거기서 끊음 — 같은 색으로 이어지는 공백만 잼(오탐 정리)
function gapsOf(flat) { const out = []; let s = null, c = null; flat.forEach((f, y) => { const isF = f !== false && f !== undefined; if (isF && s !== null && Math.abs(f - c) > 6) { if (y - s > GAP) out.push([s, y - s]); s = null; } if (isF && s === null) { s = y; c = f; } if (!isF && s !== null) { if (y - s > GAP) out.push([s, y - s]); s = null; } }); return out; }
// 긴 페이지는 전체 캡처가 깨지므로(브라우저 한계 약 16,000px) 화면 높이씩 나눠 찍어 이어 붙인다
async function pageGaps(pg, w) {
  // 고정 머리띠(sticky)가 가리는 위쪽 160px은 버리고 겹쳐 찍는다
  await pg.setViewportSize({ width: w, height: 2400 }); await pg.waitForTimeout(300);
  const H = await pg.evaluate(() => document.documentElement.scrollHeight), VH = 2400, TOP = 160, STEP = VH - TOP, flat = [];
  for (let y = 0; y < H; y += (y === 0 ? VH : STEP)) {
    const want = y === 0 ? 0 : y - TOP;
    await pg.evaluate(yy => scrollTo(0, yy), want); await pg.waitForTimeout(120);
    const sy = await pg.evaluate(() => scrollY), rows = flatRows(await pg.screenshot(), w);
    const take = Math.min(y === 0 ? VH : STEP, H - y);
    for (let k = 0; k < take; k++) { const r = rows[y + k - sy]; flat.push(r === undefined ? false : r); }
  }
  return gapsOf(flat).filter(g => g[0] + g[1] < flat.length - 200); // 맨 아래 고정 단추용 여백은 제외
}

async function view(browser, u, w) {
  const pg = await browser.newPage({ viewport: { width: w, height: 900 } });
  const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  let status = 0;
  try { const r = await pg.goto(u, { waitUntil: 'load', timeout: 60000 }); status = r ? r.status() : 0; } catch (e) { errs.push('load: ' + String(e).slice(0, 120)); }
  await pg.waitForTimeout(3500);
  await pg.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
  await pg.waitForTimeout(1500);
  // 2026-12-30: 나머지 홈은 펼칠 때 만들어지므로 '펼쳐보기'를 눌러 200칸이 다 나오는지까지 본다
  await pg.evaluate(() => { const b = document.querySelector('#gip-desk button.d2m'); if (b) b.click(); scrollTo(0, 0); });
  await pg.waitForTimeout(300);
  const r = await pg.evaluate(() => {
    const d = document.getElementById('gip-desk'), g = d ? d.querySelectorAll('.d2 li') : [];
    const rows = new Set([...g].map(l => Math.round(l.getBoundingClientRect().top))).size;
    const rail = document.getElementById('gbr');
    return { shared: window.__gipShared || null, desk: g.length, deskRows: rows, rail: rail ? rail.querySelectorAll('li').length : 0,
      saju: !!document.getElementById('gip-saju') || /lifesignal/.test(location.pathname), overflow: document.documentElement.scrollWidth > innerWidth + 1,
      // 2026-12-23: 가로 넘침 원인 추적용 — 화면 오른쪽 밖으로 나간 요소(스크롤 상자 안쪽 제외) 최대 5개 기록
      ovEl: document.documentElement.scrollWidth > innerWidth + 1 ? [...document.querySelectorAll('body *')].filter(e => { const q = e.getBoundingClientRect(); if (!(q.right > innerWidth + 1 && q.width > 0) || getComputedStyle(e).position === 'fixed') return false; for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o !== 'visible') return false; } return true; }).slice(0, 5).map(e => e.tagName + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + ' r=' + Math.round(e.getBoundingClientRect().right)) : [],
      title: document.title.slice(0, 60) };
  });
  await pg.evaluate(async () => { const im = [...document.images]; im.forEach(i => { i.loading = 'eager'; }); await Promise.race([Promise.all(im.map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))), new Promise(r => setTimeout(r, 8000))]); });
  await pg.addStyleTag({ content: '*{content-visibility:visible!important}' });
  await pg.evaluate(() => { for (const e of document.querySelectorAll('body *')) { if (getComputedStyle(e).position === 'fixed') e.style.visibility = 'hidden'; } });
  let gp = [];
  try { gp = await pageGaps(pg, w); } catch (e) { errs.push('shot: ' + String(e).slice(0, 80)); }
  await pg.close();
  const fails = [];
  if (status && status >= 400) fails.push('HTTP ' + status);
  if (errs.length) fails.push('스크립트 오류 ' + errs.length);
  // 2026-12-19: 32개 홈 + 맨 앞 GIP 모멘텀 배너 1칸(자기 홈 제외 31 + 1 = 32, 패밀리 밖 페이지는 33). 삶의 신호 빨간 박스는 폐지
  // 2026-12-20: 패밀리 수가 늘어도(32→39) 오탐이 안 나도록 공용 FAM 목록 길이로 판정(자기 홈 제외 N-1 + 모멘텀 1 = N, 패밀리 밖 페이지 N+1)
  // 2026-12-27: 안내 데스크가 홈 200칸(gip-desk200.js, 가로 10 세로 20)으로 바뀜 — 옛 칸 수(패밀리 수)로 재던 전 홈 '0/46' 오탐 정리
  if (r.desk < DESKN) fails.push('안내 데스크 배너 ' + r.desk + '/' + DESKN);
  if (w >= 1100 && (r.deskRows < 15 || r.deskRows > 25)) fails.push('데스크 줄 수 ' + r.deskRows);
  if (r.rail < FAMN || r.rail > FAMN + 1) fails.push('우측 레일 ' + r.rail + '/' + FAMN);
  if (r.overflow) fails.push('가로 넘침');
  if (gp.length) fails.push('빈 간격 3cm 초과 ' + gp.length + '곳');
  return { w, status, ...r, gaps: gp.slice(0, 10), errors: errs.slice(0, 3), fails };
}


// 2026-12-17: 메뉴 클릭 검증 — 머리글·메뉴(nav)의 링크를 하나씩 눌러 내용이 제대로 나오는지 확인 (GIP 공통 레이어 제외)
async function menuCheck(browser, u) {
  const pg = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const out = { total: 0, bad: [] };
  try {
    await pg.goto(u, { waitUntil: 'load', timeout: 60000 }); await pg.waitForTimeout(3000);
    // 2026-12-18: 공통 리뉴얼 레이어(gip-renew.js)는 로드 약 4.5초 뒤 섹션·메뉴를 정리한다 — 정리가 끝난 뒤의 메뉴로 검사
    await pg.waitForFunction(() => window.GIP_RENEW || /lifesignal|\/pay(\/|$)/.test(location.pathname), null, { timeout: 15000 }).catch(() => {});
    await pg.waitForTimeout(2000);
    await pg.addStyleTag({ content: 'html,*{scroll-behavior:auto!important}*{content-visibility:visible!important}' });
    const links = await pg.evaluate(() => {
      const seen = new Set(), L = [];
      const cand = document.querySelectorAll('header a[href], nav a[href], [role=navigation] a[href], .nav a[href], .menu a[href]');
      for (const a of cand) {
        if (a.closest('[id^="gip-"],#gbr,.gbw,footer')) continue;
        const raw = a.getAttribute('href') || ''; if (!raw || /^(mailto:|tel:|sms:|javascript:)/i.test(raw)) continue;
        const r = a.getBoundingClientRect(); const vis = r.width > 0 && r.height > 0 && getComputedStyle(a).visibility !== 'hidden';
        const key = raw; if (seen.has(key)) continue; seen.add(key);
        L.push({ raw, abs: a.href, text: (a.textContent || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 24), vis });
      }
      return L.slice(0, 40);
    });
    out.total = links.length;
    const here = new URL(u);
    for (const l of links) {
      const t = new URL(l.abs);
      const samePage = t.origin === here.origin && t.pathname.replace(/\/$/, '') === here.pathname.replace(/\/$/, '') && t.search === here.search;
      if (samePage && t.hash && t.hash.length > 1) {
        const id = decodeURIComponent(t.hash.slice(1));
        const res = await pg.evaluate(async ({ id, raw }) => {
          // 검사 도중 공통 레이어가 메뉴에서 뺀 링크는 사용자에게 보이지 않으므로 제외
          if (![...document.querySelectorAll('a[href]')].some(x => x.getAttribute('href') === raw)) return '';
          let el = document.getElementById(id) || document.querySelector('[name="' + CSS.escape(id) + '"]');
          if (!el) return '대상 없음';
          if (el.getAttribute('data-gip-books-off')) el = document.getElementById('gip-book5') || el; // 공통 레이어가 책 코너를 대표 도서 5권으로 바꾼 경우
          scrollTo(0, 0); await new Promise(r => setTimeout(r, 150));
          const a = [...document.querySelectorAll('a[href]')].find(x => x.getAttribute('href') === raw && x.getBoundingClientRect().width > 0) || [...document.querySelectorAll('a[href]')].find(x => x.getAttribute('href') === raw);
          if (a) { a.click(); } else { el.scrollIntoView(); }
          await new Promise(r => setTimeout(r, 1300));
          if (getComputedStyle(el).display === 'none' || el.offsetParent === null && getComputedStyle(el).position !== 'fixed') {
            // 공통 레이어가 섹션을 '핵심 5가지 탭(#gip-top5)'이나 '대표 도서 5권(#gip-book5)'으로 옮겨 보여 주는 경우: 그 상자로 이동했으면 정상
            const alt = ['gip-top5', 'gip-book5'].map(x => document.getElementById(x)).find(x => x && (() => { const q = x.getBoundingClientRect(); return q.bottom > 0 && q.top < innerHeight; })());
            return alt ? '' : '숨김 상태';
          }
          const r = el.getBoundingClientRect();
          const atTop = r.top + scrollY < 400; // 맨 위(로고·#top)로 가는 링크
          if (atTop && scrollY < 400) return '';
          const box = (r.height < 40 ? el.closest('section,article,main,div[id]') || el : el);
          const txt = (box.innerText || box.textContent || '').trim().length + box.querySelectorAll('img,svg,canvas,iframe,video,input,button').length * 20;
          if (txt < 20) return '내용 비어 있음';
          if (r.bottom < -5 || r.top > innerHeight) return '눌러도 그 자리로 이동 안 함 (top ' + Math.round(r.top) + ')';
          return '';
        }, { id, raw: l.raw });
        if (res) out.bad.push(`${l.text || l.raw} (${l.raw}) — ${res}`);
      } else if (/^https?:/.test(t.protocol)) {
        let st = 0;
        try { const r = await fetch(t.href, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 GIP-live-check' } }); st = r.status; if (r.ok && t.origin === here.origin) { const h = await r.text(); if (h.length < 800) st = -1; } } catch { st = 0; }
        if (st === 0) out.bad.push(`${l.text || l.raw} (${l.raw}) — 열리지 않음`);
        else if (st === -1) out.bad.push(`${l.text || l.raw} (${l.raw}) — 페이지 내용 거의 없음`);
        else if (st >= 400 && st !== 403 && st !== 429) out.bad.push(`${l.text || l.raw} (${l.raw}) — HTTP ${st}`);
      }
    }
  } catch (e) { out.bad.push('메뉴 점검 실패: ' + String(e).slice(0, 80)); }
  await pg.close();
  return out;
}

const browser = await chromium.launch();
const results = new Array(URLS.length);
let next = 0;
async function worker() {
  while (next < URLS.length) {
    const idx = next++, u = URLS[idx];
    const cmp = await compare(u);
    const v = [];
    for (const w of [1280, 390]) v.push(await view(browser, u, w));
    const menu = await menuCheck(browser, u);
    const fails = [...v.flatMap(x => x.fails.map(f => x.w + 'px ' + f))];
    if (menu.bad.length) fails.push('메뉴 ' + menu.bad.length + '/' + menu.total + ' 문제: ' + menu.bad.slice(0, 6).join(' / '));
    if (cmp.status === 'differs') fails.push('라이브≠원본(배포 지연 또는 다른 작업 덮어쓰기)');
    if (cmp.status === 'unreachable') fails.push('라이브 또는 원본 조회 실패');
    results[idx] = { url: u, compare: cmp, views: v, menu, ok: fails.length === 0, fails };
    console.log((fails.length ? 'FAIL ' : 'OK   ') + u + (fails.length ? '  — ' + fails.join(' · ') : ''));
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
await browser.close();
const now = new Date(Date.now() + 9 * 3600e3).toISOString().replace('T', ' ').slice(0, 16) + ' KST';
const pass = results.filter(r => r.ok).length;
fs.writeFileSync(new URL('./latest.json', import.meta.url), JSON.stringify({ checkedAt: now, sharedVersion: VER, pass, total: results.length, results }, null, 1));
const md = [`# GIP 패밀리 라이브 크로스체크`, ``, `- 점검 시각: ${now}`, `- 공통 레이어: v${VER}`, `- 통과: **${pass} / ${results.length}**`, ``, `| 사이트 | 결과 | 라이브 대조 | 문제 |`, `|---|---|---|---|`,
  ...results.map(r => `| ${r.url} | ${r.ok ? '✅' : '❌'} | ${r.compare.status} | ${r.fails.join(' · ') || '-'} |`)].join('\n');
fs.writeFileSync(new URL('./README.md', import.meta.url), md + '\n');
fs.writeFileSync(process.env.GITHUB_STEP_SUMMARY || '/dev/null', md + '\n');
fs.writeFileSync(new URL('./failed.txt', import.meta.url), results.filter(r => !r.ok).map(r => `- ${r.url}: ${r.fails.join(' · ')}`).join('\n'));
