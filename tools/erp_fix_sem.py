# 사용: python3 -I tools/erp_fix_sem.py [--apply]  — calc_data의 개설 학기를 ERP(2026 가을·봄, 2027 봄)에서 실제로 열린 학기와 맞춘다.
# 규칙: either(봄 또는 가을) 과목·ERP에 없는 과목은 그대로. 계산기 학기와 ERP 학기가 하나도 안 겹치면 ERP로 교체, 겹치면 합집합(넓히기만 하고 좁히지 않음).
import json,re,glob,sys,collections
obs=collections.defaultdict(set)
for p in glob.glob('raw/erp/courses_*.json'):
    for c in json.load(open(p)):
        s={'봄학기':'봄','가을학기':'가을'}.get(c['sem'])
        if s: obs[c['code']].add(s)
apply='--apply' in sys.argv; rep=collections.Counter(); log=[]
for f in sorted(glob.glob('app/calc_data/*.js')):
    if f.endswith(('my_plan.js','common.js','equiv.js')): continue
    out=[]
    for line in open(f,encoding='utf8'):
        m=re.search(r'"code":"([A-Za-z]+\.\d{5})"',line); sm=re.search(r'"sem":\[([^\]]*)\]',line)
        if m and sm and '"either":1' not in line and m.group(1) in obs:
            cur=set(re.findall(r'"(봄|가을)"',sm.group(1))); o=obs[m.group(1)]
            if cur and o:
                new = o if not (cur&o) else cur|o
                if new!=cur:
                    kind='교체' if not (cur&o) else '확대'; rep[(f.split('/')[-1],kind)]+=1
                    log.append(f"{f.split('/')[-1]} {m.group(1)} {sorted(cur)}→{sorted(new)} ({kind})")
                    line=line.replace(sm.group(0),'"sem":['+','.join('"%s"'%x for x in ['봄','가을'] if x in new)+']')
        out.append(line)
    if apply: open(f,'w',encoding='utf8').write(''.join(out))
print('\n'.join(log)); print(sum(rep.values()),'건',dict(rep))
