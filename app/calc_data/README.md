# 학점계산기 데이터 형식

`학점계산기.html`은 엔진만 있고, 데이터는 이 폴더의 `.js` 파일이 정한다. 파일은 `<script src>`로 읽어서 `file://`로 열어도 돼요(JSON `fetch`는 `file://`에서 막혀서 `.js`로 둠).

| 파일 | 내용 |
|---|---|
| `common.js` | `window.CALC_COMMON`: 기초·교양 과목(`basic`), 최대 학점, 졸업학점, 공통 미터 |
| `ee.js` `ph.js` `cs.js` `me.js` `ma.js` `ae.js` `ch.js` `bs.js` `ce.js` `bis.js` `ie.js` `ms.js` `nq.js` `id.js` | `window.CALC_PROGRAMS.{id}`: 학과(프로그램) 하나 |
| `my_plan.js` | `window.CALC_MY`: 내 기본 전공 조합, 휴학 기간, "내 계획 불러오기" 계획 (지우면 버튼이 사라져요) |

## 프로그램 하나 (`CALC_PROGRAMS.xx`)
- `id`, `label`, `color`(CSS 색, `var(--cs)` 등. 새 색은 HTML의 `:root`에 변수 추가)
- `courses[]`: `id`(전체에서 유일, 점 없이 `CS20200`), `code`(표시용 `CS.20200`), `name`, `cat`(= 프로그램 id), `kind`(전공필수/전공선택/…), `sem`(`['봄','가을']`), `off`(개설표에 있음), `pre`(선수 과목 id 배열), `rec`(권장 순서 id 배열: 선수는 아니고 학과가 권장하는 앞 과목. 점선 화살표, 어기면 주황 경고만), `cr`(학점), 선택: `est`(추정 학점), `either`(봄·가을 중 한 학기만), `multi`(여러 번 배치), `grp`(`bSel`이면 공통 기초선택에 합산), `preText`(공식 표기 원문), `nameShow`, `x`(검색용 별칭), `y27`
- `offNote`: `off:false` 과목에 붙는 경고 문구
- `check(c,t)`(선택): 학기별 추가 점검. 문자열=경고, `null`=문제없음, `undefined`=기본 점검
- `alts[]`(선택): 대체 인정 규칙 `{key,label,map:{과목id:[대신 인정할 id]}}`. 헤더에 체크박스로 나옴
- `meters(h,role)`: (항목에 `replaces:'기초선택'`처럼 공통 미터 이름을 적으면 그 공통 미터를 대신함. `h.count(f)`도 있음)
  원래 설명: 졸업요건 미터 배열 `{n,v,m,s}`. `m:null`이면 기준 미확인이라 막대 없이 값만. `h.sum(f)`(조건에 맞는 배치 과목 학점 합), `h.has(id)`, `h.any(f)`. `role`은 `'major'` 또는 `'second'`
- `notice`(선택): 화면 위에 보이는 안내문

## 학과 하나 추가하는 순서
1. 공개 교과과정 페이지에서 과목 목록을 읽어 `calc_data/{id}.js`를 만든다 (`cs.js` 참고)
2. `학점계산기.html`에 `<script src="calc_data/{id}.js">` 한 줄 추가, `:root`에 색 변수 추가
3. 선수 관계는 학과 교과과정 지도/로드맵에서 `pre`로 채운다. 없는 것은 비워 두고 `notice`에 적는다
4. 졸업요건은 확인된 값만 `m`에 넣고, 아니면 `m:null`

## 출처 현황
- EE: 교과과정 지도 + 2026 개설표 + 2027 봄 ERP (`교과과정_테크트리.html`과 같은 자료)
- 물리: 교과과정 지도
- CS: `cs.kaist.ac.kr/education/undergraduate` (2026-12-10). 선수관계는 로드맵 PDF 반영 전
- ME: `me.kaist.ac.kr/education/education_010100.html`(개설과목), `_010200`(이수요건), `_010300`(분야별 추천) (2026-12-10). 선수관계 없음
- 수리과학: `mathsci.kaist.ac.kr/home/en/education/timetable/`의 2025·2026 봄/가을 시간표 PDF (2026-12-10). 학부 요건·선수 없음
- AE: `ae.kaist.ac.kr/pages/sub/sub02_03_01~03` (일람표 PDF, 이수요건 PDF, 흐름도 이미지) (2026-12-10). 화살표는 `rec`
- CH: `chem.kaist.ac.kr/curriculum_`, `/requirement`(PDF 2개), 교과과정 트리 SVG (2026-12-10). 공식 선수 3건 + 트리 화살표(`rec`)
- BS: `bio.kaist.ac.kr/index.do?menuSeq=3356`(교과과정), `3357`(이수요건) (2026-12-10). 수강트리(3648) PDF는 `rec` 한 줄만 반영
- CE: `cee.kaist.ac.kr/pages/sub/sub03_02`(이수요건·일람표), `sub03_03_01~04`(트랙) (2026-12-10). 선수 없음
- BiS: `bioeng.kaist.ac.kr/index.php?mid=bio_04_01_02`(개설 교과목), `bio_04_01_03_03`(이수요건 2023+), `bio_04_01_01`(교과과정 체계) (2026-12-10). 선수 없음
- IE: `ise.kaist.ac.kr/curriculum`(교과과정 표), 교과목 요약 4페이지 (2026-12-10). 졸업요건 기준 없음
- MS: `mse.kaist.ac.kr/index.php?mid=mse_undercurriculum` (2026-12-10). 영문 과목명, 구조 그림(2024.07판) 화살표는 rec
- NQ: `nuclear.kaist.ac.kr/study/curriculum.php`(일람표), `curriculum01.php`(이수요건) (2026-12-10). 선수 없음
- ID: `id.kaist.ac.kr/education/Undergraduate`(React 앱, 크롬으로 읽음) (2026-12-10). 학점·요건 없음

- ID(보강): 선수과목 지도 PDF(raw/id/course_prerequisites.pdf)의 선수 8건을 pre로 반영, 교과과정 지도 PDF에서 학기 확인 (2026-12-10). ID.30003 디자인 방법은 학기가 도식 위치로만 읽혀 가을로 추정.
- SSE: `sse.kaist.ac.kr/education-edu-course/`, `/education-completion/bachelor/` (2026-12-10). 타 학과 과목 id는 SE_ 접두. 선수 자료 없음.

## 대체과목 묶음 (equiv.js)
- `window.CALC_EQUIV = [[코드,...],...]`: 같은 묶음의 코드는 서로 대체로 인정되는 과목(옛 코드 포함). `tools/erp_equiv.py`가 `raw/erp/courses_*.json`의 대체과목 열로 만든다(160묶음, 2026-12-10).
- 엔진 동작(index.html, 학과 이름 없이 코드로만): ① 선수과목을 같은 묶음 과목(또는 다른 학과 목록에 같은 코드로 있는 과목)으로 채우면 인정, 점선 화살표. ② 같은 묶음 두 과목을 함께 놓으면 주황 경고. ③ 정보창에 "대체과목" 표시. 학점·졸업요건 미터는 합산 그대로.
- 코드가 없는 과목(EE·물리·공통)은 id가 영문+숫자 5자리일 때 점을 넣어 코드로 본다(EE20004 → EE.20004). 옛 형식 id(PH231 등)는 묶음에 못 들어가고 기존 `alts` 옵션으로만 다룬다.
- 묶음이 과하게 묶인 곳은 equiv.js에서 빼고 `raw/erp/notes.md`에 적는다. 학과별 인정 규칙(CoE 3학점 인정, 타 학과 N학점 인정 등)은 아직 미반영.

## 타 학과 인정 (recog.js)
- `window.CALC_RECOG = {학과id:{caps:{묶음:학점}, note, courses:[...]}}`. `tools/gen_recog.js`가 만든다(규칙 표는 스크립트 안, 출처는 각 학과 이수요건 페이지). 인정 과목은 `recog:'coe'|'other'` 표시가 있는 전공선택 과목이고 id는 `RC_<학과>_<코드>`다.
- 엔진: 이 과목들을 해당 학과 과목 목록에 합치고, 학과 전공 미터에는 묶음별 cap 학점까지만 센다(졸업 학점 합계에는 전부). 인정 과목 이름은 "[타과] ..."로 보이고 정보창에 인정 한도가 나온다.
- 들어 있는 규칙: ME(CoE 3, 타 학과 불인정), AE(CoE 3), CS(CoE 6 + 전공필수 대체 EE.30012·MAS.20075), CE(CoE 6 + 타 학과 27과목 9학점 이내; CH.20031은 개설 목록에 없어 빠짐), BiS(CoE 6), MS(CoE 2과목→6학점), NQ(CoE 3), SSE(CoE 3), BS(CH 4과목·BiS 2과목 인정, 한도 없음).
- 아직 없는 것: (화학은 확인 결과 해당 규칙 없음; 산시공은 학사요람으로 CoE만, 지정 타학과 목록은 못 구함)(저장한 원문에 인정 규칙 없음; CS는 처음에 이수요건 페이지를 안 읽어 비었다가 나중에 반영), EE·물리(코드 없는 옛 데이터라 따로), 심화전공 6학점 한도, 복수전공 중복인정 한도(AE 6, BS 9 등), 개별연구·LRP 4학점 한도.
- 수리과학(MA): 이수요건 페이지(2016학년도 이후)를 나중에 읽어 미터(전공 42, 핵심 4과목, 연구 3, 기초선택 9)와 타 학과 12과목 9학점 인정을 넣었다. 처음 받은 PDF는 대학원용이라 틀렸다.
- 산시공(IE): 학사요람 2026 이수요건 PDF(raw/ise/bulletin_2026_requirements.pdf)로 미터(전공 45, 연구 4)·CoE 3학점 인정을 넣었다. 이전엔 공개 자료가 없어 m:null이었다.
- 산디(ID): 학사요람 이수요건 PDF(raw/id/bulletin_requirements_2024.pdf)로 미터(전공 45·연구 3·기초선택 9)와 CoE 1과목 인정을 넣었다. 학과 페이지의 필수 4과목과 달라 요람 기준으로 종류를 바꿨다(졸업 스튜디오는 전공선택).
