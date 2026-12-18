#!/usr/bin/env python3
"""오늘 회의 결과(today_MMDD.json)를 검사해 shared/mk_today.js 로 만든다.
사용: python3 ops/marketing24/build_today.py ops/marketing24/today_MMDD.json
검사: 30개 키 모두 있음, head 40자·body 90자 이하, href https 또는 #, 금지 표현 0건."""
import json,sys,re,os
REQ=["globalinvestpartner.com","intelcore.kr","intelcore.kr/qlens","gip-reserve?p=ALL-ACCESS","newsengineai.com","gip-reserve?p=마이이북스토어","baroapp.kr","fingame.kr","kidsmoneyai.com","bojo24.co.kr","policyfund.co.kr","intelcore.kr/solo","bizauto.co.kr","gipax.kr","gipax.kr/agentbuild","gipax.kr/content","gipax.kr/creator","gipax.kr/meditour","gipax.kr/lifesignal","gipax.kr/kbeauty","gipax.kr/dub","matgimai.com","gipguard.kr","bizauto.co.kr#webmall","gipax.kr/kwave","gipax.kr/hellawyer","gipax.kr/tax","gipax.kr/insa","gipax.kr/baddon","gipax.kr/jodal","gipax.kr/academy","gipax.kr/safety"]
BAN=re.compile(r"최초|최고|유일|1위|보장|100%|마감 임박|공식 파트너|벤치마킹|수익률|무조건")
d=json.load(open(sys.argv[1],encoding='utf-8')); it=d['items']; err=[]
for k in REQ:
    c=it.get(k)
    if not c: err.append(f'{k}: 없음'); continue
    for f in ('agent','head','body','cta','href'):
        if not c.get(f): err.append(f'{k}: {f} 비어 있음')
    if len(c.get('head',''))>40: err.append(f'{k}: head 40자 초과')
    if len(c.get('body',''))>90: err.append(f'{k}: body 90자 초과')
    if not re.match(r'^(https://|#)',c.get('href','')): err.append(f'{k}: href')
    t=' '.join(str(c.get(f,'')) for f in ('head','body','cta','sns','shorts'))
    if BAN.search(t): err.append(f'{k}: 금지 표현 {BAN.search(t).group()}')
if err: print('\n'.join(err)); sys.exit(1)
root=os.path.join(os.path.dirname(__file__),'..','..','shared','mk_today.js')
open(root,'w',encoding='utf-8').write('/* GIP 32개 홈 마케팅 전용 에이전트 — 오늘의 제안 카드 (매일 아침 회의 결과) */\nwindow.GIP_MK = '+json.dumps(d,ensure_ascii=False)+';\n')
print('OK '+str(len(REQ))+'/'+str(len(REQ))+' →',os.path.normpath(root))
