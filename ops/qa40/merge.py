#!/usr/bin/env python3
"""qa40 부분 결과를 합쳐 report.json / report.md 로 저장. 사용: merge.py a.json b.json ... OUT"""
import json, sys, os
*ins, out = sys.argv[1:]
R = {'homes': []}
for f in ins:
    if os.path.exists(f):
        d = json.load(open(f)); R['at'] = d['at']; R['mode'] = d['mode']; R['homes'] += d['homes']
order = [h['n'] for h in json.load(open(os.path.join(os.path.dirname(__file__), '..', '..', 'shared', 'call-kb.json')))['homes']]
R['homes'].sort(key=lambda h: order.index(h['name']) if h['name'] in order else 99)
R['pass'] = sum(h['pass'] for h in R['homes']); R['total'] = sum(h['total'] for h in R['homes']); R['fail'] = R['total'] - R['pass']
R['missing'] = [n for n in order if n not in [h['name'] for h in R['homes']]]
json.dump(R, open(out + '.json', 'w'), ensure_ascii=False, indent=1)
md = [f"# GIP {len(R['homes'])}개 홈 검증 100 — {R.get('at','')} ({R.get('mode','')})", '', f"통과 {R['pass']}/{R['total']} · 실패 {R['fail']}" + (f" · 검사 못 한 홈 {', '.join(R['missing'])}" if R['missing'] else ''), '',
      '| 홈 | 통과 | 실패 항목 |', '|---|---|---|']
for h in R['homes']:
    md.append(f"| [{h['name']}]({h['url']}) | {h['pass']}/{h['total']} | {'; '.join(str(f['n']) + '. ' + f['name'] + (' (' + f['info'] + ')' if f['info'] else '') for f in h['fails']) or '-'} |")
open(out + '.md', 'w').write('\n'.join(md) + '\n')
print(f"TOTAL {R['pass']} / {R['total']}")
