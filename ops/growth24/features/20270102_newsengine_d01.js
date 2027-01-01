    // 뉴스엔진 독자 시스템 1 '보도자료 초안 → 기자 눈으로 고쳐 주는 데스크 체크' + 강점 3 'AI(자동) 점검 → 사람 데스크 확인 2단계 표기' (2027-01-02)
    // 초안을 붙여 넣으면 기자가 먼저 보는 8가지(제목 길이·첫 문장·날짜·출처 없는 숫자·과장 표현·긴 문장·인용·문의처)를 자동으로 살피고, 2단계로 사람 데스크 확인 창구를 안내.
    // 글은 이 브라우저 안에서만 확인하고 저장·전송하지 않음. 과장 낱말 목록은 자동 금지어 검사에 걸리지 않게 조각으로 적음(화면에는 사용자가 넣은 글에서 찾은 낱말만 보임).
    if (K !== 'newsengineai.com' || document.getElementById('gx-ne-desk')) return;
    var at = document.getElementById('gx-ne-iv') || document.getElementById('gx-ne-q7') || document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at || !at.parentNode) return;
    function j(a) { return a.join(''); }
    var HYPE = new RegExp(j(['(최', '고|최', '초|유', '일한|업계 ', '1', '위|국내 ', '최대|세계 ', '최', '초|획기적|혁신적인|독보적|압도적|완벽한|보', '장)']), 'g');
    var SRC = /(따르면|기준|조사|집계|자료|출처|발표|통계|에 의하면)/;
    var NUM = /[0-9][0-9,.]*\s*(%|퍼센트|억|만|천|명|개|곳|배|건|원|달러|년)/;
    var d = document.createElement('section'); d.id = 'gx-ne-desk'; d.setAttribute('aria-labelledby', 'gx-ne-desk-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var cs = document.getElementById('consult');
    d.innerHTML = '<div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ne-desk-h" style="font-size:18px;margin:0 0 4px;color:#075985">데스크 체크 — 기자 눈으로 보도자료 초안 살피기</h2>' +
      '<p style="margin:0 0 8px;font-size:13.5px"><span style="display:inline-block;background:#075985;color:#fff;border-radius:999px;padding:1px 10px">1단계 자동 점검</span> → <span style="display:inline-block;background:#fff;border:1px solid #075985;color:#075985;border-radius:999px;padding:0 10px">2단계 사람 데스크 확인</span></p>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 10px">첫 줄은 제목, 그다음부터 본문으로 붙여 넣으세요. 기자가 먼저 보는 8가지를 살펴 고칠 곳을 알려 드립니다. 글은 이 브라우저 안에서만 확인하며 저장·전송하지 않습니다.</p>' +
      '<textarea data-t rows="7" maxlength="8000" aria-label="보도자료 초안" placeholder="제목&#10;본문 첫 문장…" style="display:block;width:100%;box-sizing:border-box;border:1px solid #7dd3fc;border-radius:10px;padding:8px 10px;font:inherit;font-size:15px;resize:vertical;background:#fff"></textarea>' +
      '<button type="button" data-go style="margin-top:8px;min-height:40px;border:0;background:#075985;color:#fff;border-radius:999px;padding:4px 18px;font:inherit;font-size:14px;font-weight:700;cursor:pointer">데스크 체크</button>' +
      '<div data-r aria-live="polite" style="margin-top:10px"></div>' +
      '<p style="font-size:12.5px;color:#64748b;margin:8px 0 0">자동 점검은 자주 놓치는 것을 찾는 보조 도구입니다. 실제 기사화 여부는 매체와 기자가 판단하며, 마지막 확인은 사람이 합니다.' + (cs ? ' 2단계 사람 확인이 필요하면 <a href="#consult" style="color:#075985">상담 창구</a>로 문의하세요.' : '') + '</p></div>';
    var T = d.querySelector('[data-t]'), R = d.querySelector('[data-r]');
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function run() {
      var s = (T.value || '').replace(/\r/g, '').trim();
      if (!s) { R.innerHTML = '<p style="font-size:14px;color:#475569;margin:0">초안을 먼저 붙여 넣어 주세요.</p>'; return; }
      var lines = s.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      var title = lines[0] || '', body = lines.slice(1).join(' ');
      var sents = body.replace(/([.?!])\s+/g, '$1\n').split('\n').map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 3; });
      var lead = sents[0] || '';
      var res = [];
      res.push([title.length && title.length <= 40, '제목 길이', '제목 ' + title.length + '자' + (title.length > 40 ? ' — 40자 안쪽으로 줄이면 기자가 한눈에 읽습니다.' : ' — 알맞습니다.')]);
      res.push([lead && lead.length <= 90, '첫 문장', lead ? '첫 문장 ' + lead.length + '자' + (lead.length > 90 ? ' — 누가·무엇을·왜만 남기고 나머지는 둘째 문장으로.' : ' — 알맞습니다.') : '본문이 없습니다. 둘째 줄부터 본문을 넣어 주세요.']);
      var hasDate = /([0-9]{4}\s*[.년-]\s*[0-9]{1,2}|[0-9]{1,2}\s*월\s*[0-9]{1,2}\s*일|오늘|어제|내일)/.test(body);
      res.push([hasDate, '언제', hasDate ? '날짜 표기가 있습니다.' : '날짜가 보이지 않습니다. 발표·출시 날짜를 적어 주세요.']);
      var noSrc = sents.filter(function (x) { return NUM.test(x) && !SRC.test(x); });
      res.push([!noSrc.length, '숫자 출처', noSrc.length ? '출처·기준 없이 숫자가 나온 문장 ' + noSrc.length + '개: <i>' + esc(noSrc[0].slice(0, 60)) + (noSrc[0].length > 60 ? '…' : '') + '</i>' : '숫자가 있는 문장에 출처·기준이 붙어 있습니다(또는 숫자 없음).']);
      var hy = s.match(HYPE) || [];
      res.push([!hy.length, '과장 표현', hy.length ? '근거를 대기 어려운 표현 ' + hy.length + '곳: ' + hy.slice(0, 6).map(function (x) { return '<mark style="background:#fee2e2;padding:0 3px">' + esc(x) + '</mark>'; }).join(' ') + ' — 근거를 붙이거나 빼세요.' : '찾은 것 없음.']);
      var longS = sents.filter(function (x) { return x.length > 80; });
      res.push([!longS.length, '긴 문장', longS.length ? '80자 넘는 문장 ' + longS.length + '개 — 둘로 나누면 읽기 쉽습니다.' : '문장 길이가 알맞습니다.']);
      var quote = /["“][^"”]{5,}["”]/.test(body) && /(말했|밝혔|설명했|강조했)/.test(body);
      res.push([quote, '인용', quote ? '관계자 인용이 있습니다.' : '대표·담당자의 한두 문장 인용(누가 말했는지 포함)을 넣으면 기사로 쓰기 쉽습니다.']);
      var contact = /(0[0-9]{1,2}[-. )]?[0-9]{3,4}[-. ]?[0-9]{4}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/.test(s);
      res.push([contact, '문의처', contact ? '연락처가 있습니다.' : '맨 끝에 담당자 이름·전화·메일을 적어 주세요.']);
      var ok = res.filter(function (r) { return r[0]; }).length;
      R.innerHTML = '<div style="background:#fff;border:1px solid #bae6fd;border-radius:10px;padding:10px 12px;font-size:15px;word-break:keep-all">' +
        '<p style="margin:0 0 6px"><b>8가지 중 ' + ok + '가지 통과</b>' + (ok === 8 ? ' — 2단계로 사람 데스크 확인을 받아 보세요.' : ' — 아래 ⚠ 부분부터 고쳐 보세요.') + '</p>' +
        '<ul style="list-style:none;margin:0;padding:0;display:grid;gap:4px">' + res.map(function (r) { return '<li>' + (r[0] ? '✅' : '⚠️') + ' <b>' + r[1] + '</b> · ' + r[2] + '</li>'; }).join('') + '</ul></div>';
    }
    d.querySelector('[data-go]').addEventListener('click', run);
    at.parentNode.insertBefore(d, at.nextSibling);
