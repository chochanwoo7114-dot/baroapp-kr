/* gip-saveas 2026-12-15: 모든 문서 내려받기에 '다른 이름으로 저장' — 파일 이름을 바꾸고, 지원 브라우저(PC 크롬·엣지)에서는 저장 위치까지 고르게 함 */
(function () {
  if (window.__gipSaveAs) return; window.__gipSaveAs = 1;
  try {
    var A = HTMLAnchorElement.prototype, origClick = A.click, bypass = false;
    var origRevoke = URL.revokeObjectURL && URL.revokeObjectURL.bind(URL);
    if (origRevoke) URL.revokeObjectURL = function (u) { setTimeout(function () { origRevoke(u); }, 180000); };
    var MIME = { pdf: 'application/pdf', txt: 'text/plain', csv: 'text/csv', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', ics: 'text/calendar', srt: 'text/plain', html: 'text/html', json: 'application/json', mp4: 'video/mp4', webm: 'video/webm', zip: 'application/zip', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', md: 'text/markdown', svg: 'image/svg+xml', wav: 'audio/wav', mp3: 'audio/mpeg' };
    function extOf(n) { var m = /\.([A-Za-z0-9]{1,5})$/.exec(n || ''); return m ? m[1].toLowerCase() : ''; }
    function clean(n, ext) {
      n = String(n || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);
      if (!n) n = '문서';
      if (ext && extOf(n) !== ext) n += '.' + ext;
      return n;
    }
    function plainDownload(href, name) {
      bypass = true;
      try { var b = document.createElement('a'); b.href = href; b.download = name; b.style.display = 'none'; (document.body || document.documentElement).appendChild(b); origClick.call(b); setTimeout(function () { b.remove(); }, 1000); }
      finally { bypass = false; }
    }
    function toast(t) {
      var d = document.createElement('div'); d.textContent = t;
      d.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1d2b44;color:#fff;padding:10px 16px;border-radius:10px;font:14px/1.4 sans-serif;z-index:2147483647;box-shadow:0 6px 20px rgba(0,0,0,.25);max-width:90vw';
      document.body.appendChild(d); setTimeout(function () { d.remove(); }, 3500);
    }
    function dialog(href, name) {
      var ext = extOf(name), blobP = null;
      try { blobP = fetch(href).then(function (r) { return r.blob(); }); blobP.catch(function () {}); } catch (e) {}
      var canPick = typeof window.showSaveFilePicker === 'function' && window.isSecureContext && window.top === window;
      var w = document.createElement('div'); w.id = 'gip-saveas';
      w.innerHTML = '<div style="background:#fff;color:#14213d;border-radius:14px;padding:20px;width:min(440px,92vw);box-shadow:0 12px 40px rgba(0,0,0,.3);font:15px/1.5 sans-serif">' +
        '<div style="font-weight:700;font-size:17px;margin-bottom:6px">다른 이름으로 저장</div>' +
        '<div style="font-size:13px;color:#555;margin-bottom:10px">파일 이름을 바꿀 수 있습니다.' + (canPick ? ' 저장을 누르면 저장할 폴더도 고를 수 있습니다.' : '') + '</div>' +
        '<input id="gip-saveas-name" type="text" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #b8c2d6;border-radius:8px;font-size:15px" />' +
        '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap">' +
        '<button type="button" data-k="cancel" style="padding:9px 14px;border:1px solid #b8c2d6;background:#fff;border-radius:8px;cursor:pointer;font-size:14px">취소</button>' +
        '<button type="button" data-k="quick" style="padding:9px 14px;border:1px solid #b8c2d6;background:#f3f6fb;border-radius:8px;cursor:pointer;font-size:14px">원래 이름으로 저장</button>' +
        '<button type="button" data-k="save" style="padding:9px 16px;border:0;background:#1d4ed8;color:#fff;border-radius:8px;cursor:pointer;font-weight:700;font-size:14px">' + (canPick ? '저장 위치 고르고 저장' : '이 이름으로 저장') + '</button></div></div>';
      w.style.cssText = 'position:fixed;inset:0;background:rgba(10,20,40,.45);display:flex;align-items:center;justify-content:center;z-index:2147483646';
      document.body.appendChild(w);
      var inp = w.querySelector('#gip-saveas-name'); inp.value = name;
      try { var dot = ext ? name.length - ext.length - 1 : name.length; inp.focus(); inp.setSelectionRange(0, dot); } catch (e) {}
      function close() { w.remove(); document.removeEventListener('keydown', onKey, true); }
      function onKey(e) { if (e.key === 'Escape') { close(); } else if (e.key === 'Enter' && document.activeElement === inp) { e.preventDefault(); go(); } }
      document.addEventListener('keydown', onKey, true);
      async function go() {
        var nn = clean(inp.value, ext); close();
        if (canPick) {
          try {
            var opt = { suggestedName: nn };
            if (ext && MIME[ext]) { var acc = {}; acc[MIME[ext]] = ['.' + ext]; opt.types = [{ description: ext.toUpperCase() + ' 파일', accept: acc }]; }
            var h = await window.showSaveFilePicker(opt);
            var blob = await (blobP || fetch(href).then(function (r) { return r.blob(); }));
            var ws = await h.createWritable(); await ws.write(blob); await ws.close();
            toast('저장했습니다: ' + h.name); return;
          } catch (e) { if (e && e.name === 'AbortError') return; }
        }
        plainDownload(href, nn); toast('내려받기를 시작했습니다: ' + nn);
      }
      w.addEventListener('click', function (e) {
        var k = e.target && e.target.getAttribute && e.target.getAttribute('data-k');
        if (e.target === w || k === 'cancel') close();
        else if (k === 'quick') { close(); plainDownload(href, name); }
        else if (k === 'save') go();
      });
    }
    function wants(a) {
      if (bypass || !a || !a.hasAttribute || !a.hasAttribute('download') || a.hasAttribute('data-no-saveas')) return false;
      var h = a.getAttribute('href') || ''; if (!h || h.charAt(0) === '#' || /^(javascript|mailto|tel):/i.test(h)) return false;
      return true;
    }
    function nameOf(a) { var n = a.getAttribute('download'); if (!n) { try { n = decodeURIComponent((new URL(a.href)).pathname.split('/').pop()); } catch (e) {} } return n || '문서'; }
    A.click = function () { if (wants(this) && document.body) { dialog(this.href, nameOf(this)); return; } return origClick.apply(this, arguments); };
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button > 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest && e.target.closest('a[download]');
      if (!wants(a)) return;
      e.preventDefault(); e.stopPropagation(); dialog(a.href, nameOf(a));
    }, true);
  } catch (e) {}
})();
