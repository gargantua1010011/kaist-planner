# 사용: python3 -I tools/erp_equiv.py  — raw/erp/courses_*.json 의 대체과목 열로 app/calc_data/equiv.js 를 만든다
import json,re,glob
par={}
def f(x):
    par.setdefault(x,x)
    while par[x]!=x: par[x]=par[par[x]]; x=par[x]
    return x
for p in sorted(glob.glob('raw/erp/courses_*.json')):
    for c in json.load(open(p)):
        codes=[x.strip().strip('[]') for x in c['alt'].split(',')]
        codes=[x for x in codes if re.match(r'^[A-Za-z]+\.\d{5}$',x)]
        if not codes: continue
        for x in codes: par[f(x)]=f(c['code'])
        f(c['code'])
g={}
for x in list(par): g.setdefault(f(x),set()).add(x)
gs=sorted(sorted(v) for v in g.values() if len(v)>1)
names={}
for p in glob.glob('raw/erp/courses_*.json'):
    for c in json.load(open(p)): names[c['code']]=c['name']
hdr='''// 대체과목(동일과목) 묶음. 출처: KAIST ERP 전체개설교과목조회의 "대체과목(재수강)" 열(2026 가을·봄, 2027 봄), 2026-12-10에 사용자 화면에서 읽음. 원문: raw/erp/.
// 만드는 법: python3 -I tools/erp_equiv.py. 한 묶음 안의 코드는 서로 대체로 인정되는 과목이다(옛 코드 포함). 묶음은 열에 나온 코드를 합집합으로 합친 것이라, 과하게 묶인 곳이 있으면 raw/erp/notes.md 에 적고 여기서 빼면 된다.
// 엔진 동작: 선수과목을 같은 묶음의 과목으로 채워도 인정, 같은 묶음 두 과목을 함께 놓으면 경고. 학점·미터는 합산 그대로(중복 인정 막지 않음).
window.CALC_EQUIV = [
'''
body='\n'.join('  '+json.dumps(v,ensure_ascii=False)+',  // '+' / '.join(names.get(c,'(옛 코드)') for c in v[:4]) for v in gs)
open('app/calc_data/equiv.js','w').write(hdr+body+'\n];\n')
print(len(gs),max(len(v) for v in gs))
