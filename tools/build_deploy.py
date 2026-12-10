# 사용: python3 -I tools/build_deploy.py  — app/ 을 배포용 deploy/ 로 복사한다(개인 파일 제외, noindex, 캐시 버전).
# 빼는 것: app/calc_data/my_plan.js(내 개인 시간표·휴학), calc_data/README.md. raw/, tools/ 는 애초에 app 밖이라 안 들어간다.
import shutil,re,hashlib,subprocess,datetime,pathlib,sys
ROOT=pathlib.Path(__file__).resolve().parent.parent; APP=ROOT/'app'; OUT=ROOT/'deploy'
if OUT.exists(): shutil.rmtree(OUT)
shutil.copytree(APP,OUT,ignore=shutil.ignore_patterns('my_plan.js','README.md','.playwright-mcp'))
h=hashlib.sha1(b''.join(p.read_bytes() for p in sorted((OUT/'calc_data').glob('*.js'))+[APP/'index.html'])).hexdigest()[:8]
idx=(OUT/'index.html').read_text(encoding='utf8')
idx=re.sub(r'\s*<script src="calc_data/my_plan\.js"></script>','',idx)                       # 개인 파일 참조 제거
idx=re.sub(r'<script src="(calc_data/[^"]+\.js)"></script>',lambda m:'<script src="%s?v=%s"></script>'%(m.group(1),h),idx)
if 'name="robots"' not in idx: idx=idx.replace('<head>','<head>\n<meta name="robots" content="noindex, nofollow">',1)
(OUT/'index.html').write_text(idx,encoding='utf8')
(OUT/'_headers').write_text('/*\n  X-Robots-Tag: noindex, nofollow\n  Referrer-Policy: no-referrer\n  X-Content-Type-Options: nosniff\n  Cache-Control: public, max-age=300\n/fonts/*\n  Cache-Control: public, max-age=86400\n',encoding='utf8')
(OUT/'robots.txt').write_text('User-agent: *\nDisallow: /\n',encoding='utf8')
try: commit=subprocess.check_output(['git','-C',str(ROOT),'rev-parse','--short','HEAD'],text=True).strip()
except Exception: commit='?'
(OUT/'BUILD.txt').write_text('build %s · version %s · source %s\n'%(datetime.date.today(),h,commit),encoding='utf8')
leak=[p for p in OUT.rglob('*') if p.is_file() and (b'calc_data/my_plan' in p.read_bytes() or p.name=='my_plan.js')]
print('deploy 폴더:',OUT,'파일',sum(1 for p in OUT.rglob('*') if p.is_file()),'version',h,'| 개인 파일 참조:',[str(p.relative_to(OUT)) for p in leak] or '없음')
