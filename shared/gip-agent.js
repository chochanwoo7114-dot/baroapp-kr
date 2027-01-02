/* AI 비서(챗GPT 데스크톱 앱, 크롬)가 이 화면을 버튼 눌러 보며 헤매지 않고 바로 찾아 쓰게 하는 길(WebMCP).
   읽기만 한다. 주문, 결제, 보내기, 손님이 적은 내용 읽기는 하지 않는다. 고친 뒤 python3 gipax-kr/ops/agent/test.py */
(function () { try {
  var M = document.modelContext; if (!M || typeof M.registerTool !== 'function' || window.__gipAg) return; window.__gipAg = 1;
  var B = 'https://www.gipax.kr', R = { readOnlyHint: true }, cache = {};
  function get(u) { return cache[u] || (cache[u] = fetch(B + u).then(function (r) { if (!r.ok) throw new Error('목록을 불러오지 못했습니다'); return r.json(); }).catch(function (e) { delete cache[u]; throw e; })); }
  function full(u) { return /^https?:/.test(u) ? u : B + u; }
  function pick(rows, q, n) {
    var w = String(q || '').toLowerCase().split(/[\s,]+/).filter(Boolean).slice(0, 8), a = []; if (!w.length) return [];
    rows.forEach(function (r) { var t = r.name.toLowerCase(), d = (r.about || '').toLowerCase(), s = 0; w.forEach(function (x) { if (t.indexOf(x) >= 0) s += 3; else if (d.indexOf(x) >= 0) s += 1; }); if (s) a.push([s, r]); });
    return a.sort(function (x, y) { return y[0] - x[0]; }).slice(0, Math.min(Math.max(parseInt(n, 10) || 5, 1), 10)).map(function (x) { return x[1]; });
  }
  var Q = { type: 'object', properties: { query: { type: 'string', description: 'Korean keywords, e.g. 전월세 계산, 근로계약서, 재고' }, limit: { type: 'integer', minimum: 1, maximum: 10 } }, required: ['query'], additionalProperties: false };
  function add(t) { try { var p = M.registerTool(t); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  add({ name: 'find_gipax_app', description: 'Search GIPAX web apps (Korean calculators, forms, checklists) by keyword. Apps open in the browser with no install. Returns name, what it does and URL. Read only.', inputSchema: Q, annotations: R,
    execute: function (i) { return get('/global/all-apps.json').then(function (d) { var a = []; d.g.forEach(function (g) { g[2].forEach(function (x) { a.push({ name: x[0], about: x[1], field: g[0], url: full(x[2]) }); }); }); var r = pick(a, i.query, i.limit); return { count: r.length, apps: r, note: '값은 앱 화면에서 확인하세요.' }; }); } });
  add({ name: 'find_gipax_product', description: 'Search products and services sold by GIPAX (seller: Assembly Daily News, Korea) by keyword. Returns name, description, price in KRW and page URL. Read only: it cannot order or pay.', inputSchema: Q, annotations: R,
    execute: function (i) { return get('/200/find.json').then(function (d) { var r = pick(d.p.map(function (x) { return { code: x[0], name: x[1], about: x[2], price_krw: x[3], url: full(x[5]) }; }), i.query, i.limit); return { count: r.length, products: r, note: '주문과 결제는 사람이 화면에서 직접 합니다.' }; }); } });
  add({ name: 'about_this_page', description: 'What this page is for, who runs it, and how to reach a person. Read only. Does not return anything the visitor has typed.', inputSchema: { type: 'object', properties: {}, additionalProperties: false }, annotations: R,
    execute: function () { var m = document.querySelector('meta[name=description]'), h = document.querySelector('h1'); return Promise.resolve({ title: document.title, heading: h ? h.textContent.trim().slice(0, 120) : '', about: m ? m.content : '', url: location.origin + location.pathname, operator: '국회일보사 (Assembly Daily News), 대표 조찬우', phone: '02-783-3114', email: 'news@dailypress.co.kr', trust: B + '/trust/', note: '계산과 서식은 참고용입니다. 법률, 세무, 의료 판단은 전문가에게 확인하세요.' }); } });
} catch (e) {} })();
