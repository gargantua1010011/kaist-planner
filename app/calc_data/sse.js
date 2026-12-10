// SSE(반도체시스템공학과) 프로그램 데이터. 출처: https://sse.kaist.ac.kr/education-edu-course/ (개설교과), /education-completion/bachelor/ (이수요건, 2023학년도 이후 입학생). 2026-12-10에 읽음. 원문: raw/sse/.
// 개설교과 페이지가 약 4년 전 게시본이라 최신과 다를 수 있다(페이지 안내). 공개 페이지에 선수과목·교과과정 그림이 없어 pre/rec는 비어 있다.
// 타 학과(EE·CS·PH·CH·MS·CBE·ME·BiS) 과목은 반도체시스템공학과 전공선택으로 인정되는 목록이라 id를 SE_ 접두로 따로 만들었다(원 학과 카드와 구분). 대체과목·동일과목 묶음은 아직 반영 안 함.
// 전공필수 18학점 = SS.20001 + SS.30001 + EE 6과목 중 4과목. 전공선택 35 중 실습 4과목(SS.40011/40021/40031, EE.40005) 중 1과목 이상 필수.
// 타 학과 학생의 반도체시스템공학과 부전공·복수전공은 허용되지 않는다. 다만 SSE 학생의 타 학과 복수전공은 가능해서 기초선택이 3학점으로 줄어든다.
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).sse = {
  id:'sse', label:'반시공', color:'var(--sse)',
  notice:'반시공: 개설교과 페이지가 약 4년 전 게시본이고 선수과목 자료가 없어 화살표가 없어요. EE·CS 등 타 학과 과목은 전공선택으로 인정되는 목록이에요. 졸업요건은 2023학년도 이후 입학생 기준이고, 다른 학과의 부전공·복수전공으로는 선택할 수 없어요.',
  offNote:'개설교과 목록에 없는 과목이에요(개설 확인 필요)',
  // 2023학년도 이후: 총 138, 전공 53(전필 18 + 전선 35), 연구 6(졸업연구 3 + 콜로키움 1 필수), 기초선택 MAS 3과목 중 2과목 이상 포함 9학점(타 학과 복수전공이면 1과목 3학점)
  meters(h,role){
    const maj = h.sum(c=>c.cat=='sse' && c.kind!='연구');
    const fixed = ['SS20001','SS30001'].filter(h.has).length;
    const req4 = Math.min(4, h.count(c=>c.cat=='sse' && c.grp=='sseReq4'));
    const lab = h.count(c=>c.cat=='sse' && c.lab);
    const res = h.sum(c=>c.cat=='sse' && c.kind=='연구');
    const mine = ['SS91000','SS93000'].filter(h.has).length;
    return [
      {n:'반시공 전공',v:maj,m:53,s:'전필 필수 '+fixed+'/2 · EE 6과목 중 '+req4+'/4 · 실습 '+lab+'/1과목 이상'},
      {n:'반시공 연구',v:res,m:6,s:'졸업연구·콜로키움 '+mine+'/2 (삼성 대여장학생은 인턴쉽 2 포함)'},
      {n:'기초선택',v:h.sum(c=>c.grp=='bSel'),m:9,s:'3과목 중 2과목 이상(타 학과 복수전공이면 3학점)',replaces:'기초선택'}
    ];
  },
  courses:[
  {"id": "SS20001", "code": "SS.20001", "name": "반도체 시스템 개론", "cat": "sse", "kind": "전공필수", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SS30001", "code": "SS.30001", "name": "반도체 전기 기초 실험", "cat": "sse", "kind": "전공필수", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE20001", "code": "EE.20001", "name": "회로이론", "cat": "sse", "kind": "전공필수", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "grp": "sseReq4"},
  {"id": "SE_EE20002", "code": "EE.20002", "name": "신호 및 시스템", "cat": "sse", "kind": "전공필수", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "grp": "sseReq4"},
  {"id": "SE_EE20004", "code": "EE.20004", "name": "전기자기학 Ⅰ", "cat": "sse", "kind": "전공필수", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "grp": "sseReq4"},
  {"id": "SE_EE20009", "code": "EE.20009", "name": "전자공학을 위한 프로그래밍 구조", "cat": "sse", "kind": "전공필수", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "grp": "sseReq4"},
  {"id": "SE_EE20010", "code": "EE.20010", "name": "확률과 기초 확률과정", "cat": "sse", "kind": "전공필수", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "grp": "sseReq4"},
  {"id": "SE_EE20011", "code": "EE.20011", "name": "물리전자개론", "cat": "sse", "kind": "전공필수", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "grp": "sseReq4"},
  {"id": "SS20002", "code": "SS.20002", "name": "반도체 시스템 입문 실습(A)", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 1, "est": 0},
  {"id": "SS20003", "code": "SS.20003", "name": "반도체 시스템 입문 실습(B)", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 1, "est": 0},
  {"id": "SS30021", "code": "SS.30021", "name": "고급 디지털 시스템 설계", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SS40011", "code": "SS.40011", "name": "반도체 시스템 심화 실습", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "lab": 1, "either": 1},
  {"id": "SS40022", "code": "SS.40022", "name": "인공지능 반도체 시스템", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SS40021", "code": "SS.40021", "name": "디지털 시스템 설계 실습", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "lab": 1, "either": 1},
  {"id": "SS40031", "code": "SS.40031", "name": "반도체 소자 및 공정 실습", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "lab": 1, "either": 1},
  {"id": "SS40032", "code": "SS.40032", "name": "메모리 소자", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SS49900", "code": "SS.49900", "name": "반도체공학특강", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 1, "est": 0, "either": 1, "multi": 1},
  {"id": "SS49901", "code": "SS.49901", "name": "반도체시스템공학특강", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "either": 1, "multi": 1},
  {"id": "SE_EE20005", "code": "EE.20005", "name": "전자공학을 위한 자료구조 및 알고리듬", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE20013", "code": "EE.20013", "name": "전자공학을 위한 이산 방법론", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE20014", "code": "EE.20014", "name": "기계학습 기초와 실습", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30003", "code": "EE.30003", "name": "디지털시스템", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30004", "code": "EE.30004", "name": "전자회로", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30009", "code": "EE.30009", "name": "전기공학을 위한 고급 프로그래밍 기술", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30012", "code": "EE.30012", "name": "컴퓨터구조개론", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30021", "code": "EE.30021", "name": "통신공학", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30023", "code": "EE.30023", "name": "컴퓨터 네트워크", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30024", "code": "EE.30024", "name": "클라우드 컴퓨팅 개론", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30026", "code": "EE.30026", "name": "정보이론 및 부호화 개론", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30031", "code": "EE.30031", "name": "기계학습개론", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30041", "code": "EE.30041", "name": "전기자기학 Ⅱ", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30042", "code": "EE.30042", "name": "무선공학", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30052", "code": "EE.30052", "name": "광공학개론", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30062", "code": "EE.30062", "name": "반도체소자", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30072", "code": "EE.30072", "name": "디지털 전자회로", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30081", "code": "EE.30081", "name": "제어시스템공학", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE30091", "code": "EE.30091", "name": "전력전자제어", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40003", "code": "EE.40003", "name": "아날로그 전자회로", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40005", "code": "EE.40005", "name": "전자디자인랩", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "lab": 1},
  {"id": "SE_EE40012", "code": "EE.40012", "name": "빅데이터 분석 개론", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40014", "code": "EE.40014", "name": "임베디드 시스템", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40015", "code": "EE.40015", "name": "전자공학을 위한 운영체제 및 시스템 프로그래밍", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40021", "code": "EE.40021", "name": "통신시스템", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40024", "code": "EE.40024", "name": "최적화개론", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40025", "code": "EE.40025", "name": "무선 통신망", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40032", "code": "EE.40032", "name": "디지털신호처리", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40041", "code": "EE.40041", "name": "광통신개론", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40053", "code": "EE.40053", "name": "광전자소자의 이해", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40063", "code": "EE.40063", "name": "반도체 집적회로 기술", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40064", "code": "EE.40064", "name": "그린에너지 전자공학", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40065", "code": "EE.40065", "name": "이종집적 반도체 소자", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40066", "code": "EE.40066", "name": "바이오 및 의용 전자공학 개론", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40067", "code": "EE.40067", "name": "센서전자공학", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40069", "code": "EE.40069", "name": "뇌, 기계, 사회", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40074", "code": "EE.40074", "name": "멀티미디어개론", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40076", "code": "EE.40076", "name": "시청각 인지 모델", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40077", "code": "EE.40077", "name": "데이터베이스 및 빅데이터 시스템", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40078", "code": "EE.40078", "name": "융합적 로봇공학 개론", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40079", "code": "EE.40079", "name": "과학계산 및 데이터", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE40080", "code": "EE.40080", "name": "양자 정보 및 컴퓨팅 기초", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE49904", "code": "EE.49904", "name": "전기전자공학특강", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE50061", "code": "EE.50061", "name": "집적회로소자 개론", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE50071", "code": "EE.50071", "name": "전자회로특론", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_EE50076", "code": "EE.50076", "name": "저잡음 전자회로", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_PH30061", "code": "PH.30061", "name": "고체물리학 Ⅰ", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_CH30011", "code": "CH.30011", "name": "물리화학 Ⅲ", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_MS40081", "code": "MS.40081", "name": "반도체 공정", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_CS20200", "code": "CS.20200", "name": "프로그래밍의 이해", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "either": 1},
  {"id": "SE_CS20300", "code": "CS.20300", "name": "시스템프로그래밍", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_CS20700", "code": "CS.20700", "name": "지능 로봇 설계 및 프로그래밍", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_CS30800", "code": "CS.30800", "name": "컴퓨터 그래픽스 개론", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 4, "est": 0},
  {"id": "SE_CS40101", "code": "CS.40101", "name": "인공지능을 위한 시스템", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_CS40200", "code": "CS.40200", "name": "컴파일러설계", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_CS40301", "code": "CS.40301", "name": "동시성 프로그래밍", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0, "either": 1},
  {"id": "SE_CS40701", "code": "CS.40701", "name": "그래프 기계학습 및 마이닝", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_CS40804", "code": "CS.40804", "name": "컴퓨터 비전 개론", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_CBE40073", "code": "CBE.40073", "name": "미세전자공정", "cat": "sse", "kind": "전공선택", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_ME50049", "code": "ME.50049", "name": "마이크로 시스템 패키징의 신뢰성", "cat": "sse", "kind": "전공선택", "sem": ["가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SE_ME50082", "code": "ME.50082", "name": "미세기전공정개론", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SS91000", "code": "SS.91000", "name": "졸업연구", "cat": "sse", "kind": "연구", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 3, "est": 0},
  {"id": "SS91100", "code": "SS.91100", "name": "개별연구", "cat": "sse", "kind": "연구", "sem": ["봄", "가을"], "off": true, "pre": [], "cr": 1, "est": 0, "multi": 1},
  {"id": "SS93000", "code": "SS.93000", "name": "반도체 콜로키움", "cat": "sse", "kind": "연구", "sem": ["봄"], "off": true, "pre": [], "cr": 1, "est": 0},
  {"id": "SS94000", "code": "SS.94000", "name": "삼성 인턴쉽", "cat": "sse", "kind": "연구", "sem": [], "off": true, "pre": [], "cr": 2, "est": 0, "preText": "삼성전자 대여장학생 필수(여름·겨울 학기 개설)"},
  {"id": "SE_BiS45003", "code": "BiS.45003", "name": "생체 계측기기 설계", "cat": "sse", "kind": "전공선택", "sem": ["봄"], "off": true, "pre": [], "cr": 3, "est": 0}
  ]
};
