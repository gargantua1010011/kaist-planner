"""사이트용 한글 글꼴을 만든다: 시스템의 Noto Sans CJK KR(OFL)에서 이 앱에 쓰이는 글자만 뽑아 woff2 두 개(400·700)로 저장한다.
기기마다 한글 글꼴 처리가 달라 글자가 자모로 깨지는 것(예: 가을 → 가ㅇㅡㄹ)을 막으려고 같은 글꼴을 사이트에 직접 넣는다.
쓰는 법: python3 tools/build_font.py  (fonttools·brotli 필요: python3 -m venv v && v/bin/pip install fonttools brotli 후 v/bin/python 으로 실행)
데이터에 새 한글이 생기면 다시 돌린다. 결과: app/fonts/kp-kr-400.woff2, kp-kr-700.woff2, OFL.txt"""
import glob, shutil, sys
from pathlib import Path
from fontTools.ttLib import TTCollection
from fontTools.varLib import instancer
from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
SRC = glob.glob('/usr/share/fonts/google-noto-sans-cjk-vf-fonts/NotoSansCJK-VF.ttc')
LIC = glob.glob('/usr/share/licenses/google-noto-sans-cjk-vf-fonts/*')
if not SRC: sys.exit('Noto Sans CJK 글꼴을 찾지 못했어요')

# 1) 쓰이는 글자: 앱 화면·데이터(개인 계획 제외) + 공통 한글 2350자(KS X 1001) + 기본 기호
text = ''
for f in [ROOT/'app/index.html', *sorted((ROOT/'app/calc_data').glob('*.js'))]:
    if f.name == 'my_plan.js': continue
    text += f.read_text(encoding='utf-8')
ksx = ''.join(bytes([a, b]).decode('euc_kr', 'ignore') for a in range(0xB0, 0xC9) for b in range(0xA1, 0xFF))
chars = sorted({c for c in text + ksx if ord(c) >= 32} | set('ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩ·※→←↑↓▲▼✕●○■□ⓘ'))

# 2) 한국어(KR) 글꼴만 꺼내 두 굵기로 고정(instancer)해 부분 추출
ttc = TTCollection(SRC[0])
kr = next(f for f in ttc.fonts if 'KR' in (f['name'].getDebugName(1) or ''))
out = ROOT/'app/fonts'; out.mkdir(exist_ok=True)
import io
from fontTools.ttLib import TTFont
buf = io.BytesIO(); kr.save(buf)
def pick():
    buf.seek(0); return TTFont(buf)
# 큰 글꼴 전체를 고정하면 오래 걸려서, 필요한 글자만 먼저 뽑은 뒤 굵기를 고정한다
opts = subset.Options(); opts.layout_features = ['kern', 'liga', 'locl', 'ccmp', 'vert']; opts.notdef_outline = True; opts.name_IDs = ['*']
f0 = pick(); sub = subset.Subsetter(opts); sub.populate(text=''.join(chars)); sub.subset(f0)
mid = io.BytesIO(); f0.save(mid)
for w in (400, 700):
    mid.seek(0); f = TTFont(mid)
    f = instancer.instantiateVariableFont(f, {'wght': w})
    f.flavor = 'woff2'; p = out/f'kp-kr-{w}.woff2'; f.save(p)
    print(p.name, round(p.stat().st_size/1024), 'KB', len(chars), '자', flush=True)
if LIC: shutil.copy(LIC[0], out/'OFL.txt')
