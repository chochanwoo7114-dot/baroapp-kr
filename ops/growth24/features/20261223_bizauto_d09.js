    // 비즈오토 독자 시스템 9 '사장님 하루 30분 돌려받기 계획' (2026-12-23)
    // 사장님이 직접 적은 '지금 걸리는 분'과 '줄일 목표 분'으로만 계산합니다(지어낸 절감 수치 없음). 이 기기에만 저장합니다.
    if (K !== 'bizauto.co.kr' || document.getElementById('gx-ba-30')) return;
    var at = document.getElementById('gip-growth') || document.getElementById('grn-help') || document.querySelector('footer'); if (!at) return;
    var T = [['주문·예약 확인과 답장', '자주 묻는 질문 답장 견본 만들어 두기'], ['거래명세서·영수증 정리', 'PDF·사진을 엑셀로 한 번에 옮기기'],
      ['매출·지출 장부 입력', '카드·계좌 내역 내려받아 한 번에 붙이기'], ['재고·발주 확인', '최소 재고 칸을 정해 두고 그 아래만 보기'],
      ['직원 근무표·연락', '고정 근무표 견본 + 바뀐 날만 알리기'], ['블로그·SNS 올리기', '한 번에 일주일 치 써 두고 예약 올리기'],
      ['세금계산서·청구서 발행', '거래처별 견본 저장해 두고 복사'], ['메일·문자 공지', '공지 문장 견본 3개 만들어 두기']];
    var SK = 'gxBa30', S = {}; try { S = JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (x) { S = {}; }
    var d = document.createElement('section'); d.id = 'gx-ba-30'; d.setAttribute('aria-labelledby', 'gx-ba-30-h');
    d.style.cssText = 'max-width:1060px;margin:12px auto 0;padding:0 16px;box-sizing:border-box;font-family:"Noto Sans KR",system-ui,sans-serif';
    var IN = 'width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit;font-size:15px;min-height:40px';
    var h = '<div style="border:1px solid #fed7aa;background:#fff7ed;border-radius:14px;padding:16px;color:#0f172a;line-height:1.6">' +
      '<h2 id="gx-ba-30-h" style="font-size:18px;margin:0 0 4px;color:#9a3412">⏳ 사장님 하루 30분 돌려받기 계획</h2>' +
      '<p style="font-size:14px;color:#475569;margin:0 0 8px">매일 하는 일마다 <b>지금 걸리는 분</b>과 <b>줄이고 싶은 목표 분</b>을 적어 보세요. 줄일 시간을 더해 하루 30분 목표까지 얼마 남았는지 보여 드리고, 줄이는 방법 한 가지씩을 붙여 드립니다.</p>';
    for (var i = 0; i < T.length; i++) {
      var v = S[i] || {};
      h += '<div style="background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:8px 10px;margin:0 0 6px"><b style="font-size:14.5px">' + T[i][0] + '</b>' +
        '<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px;margin-top:4px">' +
        '<label style="font-size:12.5px;color:#64748b">지금 하루 몇 분<input data-i="' + i + '" data-k="a" type="number" min="0" max="600" inputmode="numeric" value="' + (v.a || '') + '" style="' + IN + '"></label>' +
        '<label style="font-size:12.5px;color:#64748b">줄인 뒤 목표 분<input data-i="' + i + '" data-k="b" type="number" min="0" max="600" inputmode="numeric" value="' + (v.b === undefined ? '' : v.b) + '" style="' + IN + '"></label></div>' +
        '<div data-tip="' + i + '" style="font-size:13px;color:#9a3412;margin-top:4px"></div></div>';
    }
    h += '<div id="gx-ba-30-out" aria-live="polite" style="margin-top:8px;font-size:15px"></div>' +
      '<div style="margin-top:6px;font-size:12.5px;color:#64748b">입력한 숫자는 이 기기에만 저장되고 어디에도 보내지 않습니다. 줄이는 방법은 일반적인 예시입니다.</div></div>';
    d.innerHTML = h;
    function calc() {
      var sum = 0, cnt = 0;
      for (var i = 0; i < T.length; i++) {
        var v = S[i] || {}, a = +v.a || 0, b = v.b === undefined || v.b === '' ? a : +v.b, g = Math.max(0, a - b), tip = d.querySelector('[data-tip="' + i + '"]');
        if (g > 0) { sum += g; cnt++; tip.textContent = '→ 하루 ' + g + '분 줄이기 · 방법: ' + T[i][1]; } else tip.textContent = '';
      }
      var left = Math.max(0, 30 - sum), w = Math.min(100, Math.round(sum / 30 * 100));
      d.querySelector('#gx-ba-30-out').innerHTML = '<div style="height:12px;background:#ffedd5;border-radius:999px;overflow:hidden"><div style="height:12px;width:' + w + '%;background:#ea580c"></div></div>' +
        '<b style="color:#9a3412">계획한 일 ' + cnt + '개 · 하루 ' + sum + '분 돌려받기</b> ' + (left ? '— 30분까지 ' + left + '분 남았어요.' : '— 30분 목표를 채웠어요. 맨 위 일부터 이번 주에 바꿔 보세요.');
    }
    calc();
    d.addEventListener('input', function (ev) { var t = ev.target; if (!t || t.getAttribute('data-i') === null) return; var i = +t.getAttribute('data-i'), k = t.getAttribute('data-k'); S[i] = S[i] || {}; if (t.value === '') delete S[i][k]; else S[i][k] = Math.max(0, Math.min(600, +t.value || 0)); try { localStorage.setItem(SK, JSON.stringify(S)); } catch (x) {} calc(); });
    at.parentNode.insertBefore(d, at);
