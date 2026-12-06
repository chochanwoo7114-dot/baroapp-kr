/*
 * 바로앱 → GIP 24개 홈페이지 연동 위젯
 * 각 홈페이지 </body> 바로 위에 한 줄만 넣으면, 그 사이트와 연결된 바로앱 무료 앱이 자동으로 나타납니다.
 *   <div id="baroapp-widget"></div>
 *   <script src="https://baroapp.kr/embed/widget.js" data-site="intelcore" defer></script>
 * data-site 값은 https://baroapp.kr/data/products.json 의 id (예: bizauto, policyfund, bojo24 …)
 * 새 앱이 등록되면 모든 사이트에 자동 반영됩니다(사이트 수정 불필요).
 */
(function () {
  'use strict';
  var me = document.currentScript;
  var site = (me && me.dataset.site) || '';
  var base = (me && me.dataset.base) || 'https://baroapp.kr/';
  var max = parseInt((me && me.dataset.max) || '4', 10);
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mount() {
    var box = document.getElementById('baroapp-widget');
    if (!box) { box = document.createElement('div'); box.id = 'baroapp-widget'; (me && me.parentNode ? me.parentNode : document.body).insertBefore(box, me); }
    fetch(base + 'data/apps.json').then(function (r) { return r.json(); }).then(function (d) {
      var list = d.apps.filter(function (a) { return a.links.indexOf(site) > -1; });
      if (!list.length) list = d.apps.slice(-max);
      list = list.slice(0, max);
      var css = '#baroapp-widget .bw{font-family:inherit;max-width:1180px;margin:40px auto;padding:22px;border-radius:18px;background:#0F2347;color:#fff}' +
        '#baroapp-widget .bw h3{margin:0 0 4px;font-size:22px}#baroapp-widget .bw p{margin:0 0 14px;opacity:.85;font-size:14px}' +
        '#baroapp-widget .bw ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}' +
        '#baroapp-widget .bw a{display:block;background:#fff;color:#0F2347;border-radius:12px;padding:14px;text-decoration:none}' +
        '#baroapp-widget .bw a b{display:block;font-size:16px}#baroapp-widget .bw a span{font-size:13px;color:#5b6476}' +
        '#baroapp-widget .bw a.m{display:inline-block;margin-top:12px;background:none;padding:0;color:#E5B324;font-weight:800;text-decoration:none}';
      var html = '<style>' + css + '</style><div class="bw" role="region" aria-label="바로앱 무료 앱"><h3>⚡ 바로앱 — 설치 없이 바로 쓰는 무료 앱</h3><p>로그인·설치 없이 지금 바로 써 보세요.</p><ul>';
      list.forEach(function (a) {
        var u = base.replace(/\/$/, '') + a.path + '?utm_source=' + encodeURIComponent(site || 'gip') + '&utm_medium=widget&utm_campaign=baroapp';
        html += '<li><a href="' + esc(u) + '" target="_blank" rel="noopener"><b>' + esc(a.name) + '</b><span>' + esc(a.tagline) + '</span></a></li>';
      });
      html += '</ul><a class="m" href="' + esc(base + '?utm_source=' + encodeURIComponent(site || 'gip') + '&utm_medium=widget') + '" target="_blank" rel="noopener">앱 백화점 전체 보기 →</a></div>';
      box.innerHTML = html;
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
