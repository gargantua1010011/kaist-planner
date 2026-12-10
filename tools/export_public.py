# 사용: python3 -I tools/export_public.py <대상폴더> — 공개 저장소용 폴더를 만든다(원본 자료 raw/·개인 계획·배포 결과물 제외).
import sys,shutil,pathlib,re
ROOT=pathlib.Path(__file__).resolve().parent.parent; OUT=pathlib.Path(sys.argv[1]).expanduser().resolve()
if OUT.exists() and any(OUT.iterdir()): sys.exit('대상 폴더가 비어 있지 않아요: %s'%OUT)
OUT.mkdir(parents=True,exist_ok=True)
shutil.copytree(ROOT/'app',OUT/'app',ignore=shutil.ignore_patterns('my_plan.js','.playwright-mcp'))
shutil.copytree(ROOT/'tools',OUT/'tools',ignore=shutil.ignore_patterns('__pycache__','commit_branch.sh'))
shutil.copy2(ROOT/'졸업로드맵_설계.md',OUT/'졸업로드맵_설계.md')
shutil.copy2(ROOT/'public/LICENSE',OUT/'LICENSE')
for d in ['docs','sample']:
    if (ROOT/'public'/d).exists(): shutil.copytree(ROOT/'public'/d,OUT/d)
shutil.copy2(ROOT/'public/README.md',OUT/'README.md')
# 개인 계획 파일은 빈 예시로 대체(index.html이 이 파일을 읽는다)
(OUT/'app/calc_data/my_plan.js').write_text('''// 내 개인 설정(선택). 처음에는 비어 있어요.
// 쓰는 법: programs(기본 전공 조합), leave(휴학 기간), custom(대체 선수 인정 [{need:'과목id',use:'과목id'}]), plan("내 계획 불러오기" 버튼에 쓸 계획)을 채우면 버튼이 나타나요.
// 예: window.CALC_MY = { programs:{major:'ee', second:'ph'}, leave:{from:'2027-여름', to:'2028-겨울'}, plan:{ 'done':['CH10001'], '2026-가을':['EE20001'] } };
window.CALC_MY = {};
''',encoding='utf8')
t=(OUT/'app/calc_data/tracks.js'); s=t.read_text(encoding='utf8'); s=re.sub(r'\(study/[^)]*\)','(공통 이수요건 원문)',s); t.write_text(s,encoding='utf8')
(OUT/'.gitignore').write_text('deploy/\n.wrangler/\n__pycache__/\nraw/\n*.xlsx\n',encoding='utf8')
print('내보냄:',OUT,sum(1 for p in OUT.rglob('*') if p.is_file()),'파일')
