// GIP 패밀리 25곳 라이브 크로스체크 (GitHub Actions에서 매일 + 푸시 때 자동 실행, 무료)
// 1) 저장소 원본과 라이브 HTML 대조  2) 1280px·390px로 실제 화면 점검  3) 결과를 latest.json·README.md로 저장, 실패 시 이슈로 알림
import { chromium } from 'playwright';
import { PNG } from 'pngjs';
import fs from 'node:fs';
import crypto from 'node:crypto';

const SHARED = fs.readFileSync(new URL('../../shared/gip-shared.js', import.meta.url), 'utf8');
const VER = (SHARED.match(/^\s*v(\d+\.\d+) /m) || [])[1] || '?';
const URLS = [...SHARED.matchAll(/\["(https:\/\/[^"]+)", "--b1/g)].map(m => m[1]).filter((u, i, a) => a.indexOf(u) === i);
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
    rows.push(mx - mn <= 6);
  }
  return rows;
}
function gapsOf(flat) { const out = []; let s = null; flat.forEach((f, y) => { if (f && s === null) s = y; if (!f && s !== null) { if (y - s > GAP) out.push([s, y - s]); s = null; } }); return out; }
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
  const r = await pg.evaluate(() => {
    const d = document.getElementById('gip-desk'), g = d ? d.querySelectorAll('.gd-grid li') : [];
    const rows = new Set([...g].map(l => Math.round(l.getBoundingClientRect().top))).size;
    const rail = document.getElementById('gbr');
    return { shared: window.__gipShared || null, desk: g.length, deskRows: rows, rail: rail ? rail.querySelectorAll('li').length : 0,
      saju: !!document.getElementById('gip-saju') || /lifesignal/.test(location.pathname), overflow: document.documentElement.scrollWidth > innerWidth + 1,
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
  if (r.desk !== 24) fails.push('안내 데스크 배너 ' + r.desk + '/24');
  if (w >= 1100 && r.deskRows !== 3) fails.push('데스크 줄 수 ' + r.deskRows); // 2026-12-16 데스크 8칸×3줄로 변경(글자 잘림 해결)
  if (r.rail !== 24) fails.push('우측 레일 ' + r.rail + '/24');
  if (!r.saju) fails.push('삶의 신호 빨간 박스 없음');
  if (r.overflow) fails.push('가로 넘침');
  if (gp.length) fails.push('빈 간격 3cm 초과 ' + gp.length + '곳');
  return { w, status, ...r, gaps: gp.slice(0, 10), errors: errs.slice(0, 3), fails };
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
    const fails = [...v.flatMap(x => x.fails.map(f => x.w + 'px ' + f))];
    if (cmp.status === 'differs') fails.push('라이브≠원본(배포 지연 또는 다른 작업 덮어쓰기)');
    if (cmp.status === 'unreachable') fails.push('라이브 또는 원본 조회 실패');
    results[idx] = { url: u, compare: cmp, views: v, ok: fails.length === 0, fails };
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
