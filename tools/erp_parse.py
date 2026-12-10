# 사용: python3 -I tools/erp_parse.py raw/erp/offer_2026_spring.xlsx raw/erp/courses_2026_spring.json
import sys,json,re
sys.path.insert(0,'tools')
from xlsx_read import read
rows=read(sys.argv[1])[1:]; m={}
for r in rows:
    c=r['F']
    if c not in m: m[c]=dict(dept=r['C'],kind=r['E'],code=c,name=r['G'],hrs=r['R'].replace('.0','').replace(' ',''),mutual=r['I'],oldNo=r['L'],oldCode=r['M'],alt=r['N'],shared=r['O'],eng=r['T'],sub=r['J'],sem=r['B'],sections=0)
    m[c]['sections']+=1
json.dump(list(m.values()),open(sys.argv[2],'w'),ensure_ascii=False,indent=0); print(len(rows),len(m),rows[0]['A'],rows[0]['B'])
