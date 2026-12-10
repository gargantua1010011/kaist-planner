// CS(전산학부) 프로그램 데이터. 출처: https://cs.kaist.ac.kr/education/undergraduate (2026-12-10에 읽음).
// 공개 페이지에는 과목코드·과목명·분류·강:실:학·개설학기가 있고, 선수과목은 3과목에만 옛 코드(CS220 등)로 적혀 있다.
// pre = 선수과목 id. 로드맵 PDF(raw/cs/cs_undergrad_roadmap.pdf, 2025-04-22판)의 화살표를 읽어 채웠다(근거와 빠진 것: raw/cs/roadmap_edges.md).
// preText = 개설 목록 페이지의 공식 표기 원문.
// sem: "봄 or 가을학기"는 둘 중 한 학기만 열려서 either:1로 표시(해마다 달라 확인 필요). cr는 강:실:학의 학점.
// CS.10001 프로그래밍기초는 공통 기초필수라 common.js에 있다. 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).cs = {
  id:'cs', label:'CS', color:'var(--cs)',
  notice:'CS: 선수 화살표는 학과 로드맵(2025-04-22판)에서 읽었어요. 점선 묶음(AI 분야 등)과 일부 화살표는 빠져 있고, 일부는 "둘 중 하나"인지 "모두"인지 로드맵만으로 구분되지 않아요. 확인 필요.',
  offNote:'공개 목록에 없는 과목이에요(개설 확인 필요)',
  // 졸업요건: 로드맵(2025-04-22판) 오른쪽 표. 주전공 49(전필 19+전선 30), 복수전공 40(전필 19+전선 21), 부전공 21(전필 15+전선 6)
  meters(h,role){
    const v = h.sum(c=>c.cat=='cs'), req = h.sum(c=>c.cat=='cs' && c.kind=='전공필수'), sel = h.sum(c=>c.cat=='cs' && c.kind=='전공선택');
    return role=='major'
      ? [{n:'CS 전공',v,m:49,s:'전필 '+req+'/19 · 전선 '+sel+'/30'}]
      : [{n:'CS 복수전공',v,m:40,s:'전필 '+req+'/19 · 전선 '+sel+'/21 (부전공이면 21)'}];
  },
  courses:[
  {"id":"CS10009","code":"CS.10009","name":"프로그래밍 실습","cat":"cs","kind":"기초선택","sem":["봄","가을"],"off":true,"pre":["CS10001"],"cr":3,"either":1,"grp":"bSel"},
  {"id":"CS20002","code":"CS.20002","name":"문제해결기법","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS20101","code":"CS.20101","name":"디지탈시스템 및 실험","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":4},
  {"id":"CS20200","code":"CS.20200","name":"프로그래밍의 이해","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS20300","code":"CS.20300","name":"시스템 프로그래밍","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS20700","code":"CS.20700","name":"지능 로봇 설계 및 프로그래밍","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CS30100","code":"CS.30100","name":"내장형 컴퓨터 시스템","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":["CS20101"],"cr":4},
  {"id":"CS30202","code":"CS.30202","name":"형식언어 및 오토마타","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS30401","code":"CS.30401","name":"전산망개론","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["CS20300"],"cr":4},
  {"id":"CS30408","code":"CS.30408","name":"정보보호개론","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":["CS20200","CS20300"],"cr":3,"preText":"CS220 프로그래밍의 이해, CS230 시스템 프로그래밍"},
  {"id":"CS30500","code":"CS.30500","name":"소프트웨어 공학 개론","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS30600","code":"CS.30600","name":"데이타베이스 개론","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["CS20006"],"cr":3,"either":1},
  {"id":"CS30601","code":"CS.30601","name":"데이터 사이언스 개론","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":["CS20006"],"cr":3},
  {"id":"CS30700","code":"CS.30700","name":"심볼릭 프로그래밍","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CS30701","code":"CS.30701","name":"딥러닝 개론","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS30702","code":"CS.30702","name":"파이썬을 통한 자연언어처리","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS30703","code":"CS.30703","name":"인공지능개론","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS30704","code":"CS.30704","name":"인간-컴퓨터 상호작용 개론","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS30705","code":"CS.30705","name":"컴퓨터 비전 개론","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS30706","code":"CS.30706","name":"기계학습","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS30707","code":"CS.30707","name":"강화학습 개론","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS30708","code":"CS.30708","name":"생성모델 개론","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS30800","code":"CS.30800","name":"컴퓨터 그래픽스 개론","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":4},
  {"id":"CS40002","code":"CS.40002","name":"전산논리학 개론","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["CS30000","CS30200"],"cr":3,"either":1},
  {"id":"CS40006","code":"CS.40006","name":"전산학을 위한 수학","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS40008","code":"CS.40008","name":"전산학 프로젝트","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS40009","code":"CS.40009","name":"산학협업 소프트웨어 프로젝트","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS40101","code":"CS.40101","name":"인공지능을 위한 시스템","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["CS20300","CS30101"],"cr":3,"either":1,"preText":"CS230 시스템프로그래밍, CS311 전산기조직"},
  {"id":"CS40200","code":"CS.40200","name":"컴파일러 설계","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":["CS30000"],"cr":3},
  {"id":"CS40202","code":"CS.40202","name":"계산이론","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["CS30000"],"cr":3,"either":1},
  {"id":"CS40203","code":"CS.40203","name":"확률적 프로그래밍","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":["CS30000","CS30200","CS30706"],"cr":3,"preText":"CS376, CS320"},
  {"id":"CS40204","code":"CS.40204","name":"프로그램 논증","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS40301","code":"CS.40301","name":"동시성 프로그래밍","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS40400","code":"CS.40400","name":"데이타통신","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS40402","code":"CS.40402","name":"모바일 컴퓨팅과 응용","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CS40403","code":"CS.40403","name":"분산 알고리즘 및 시스템","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS40407","code":"CS.40407","name":"웹 보안 공격 실습","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CS40503","code":"CS.40503","name":"소프트웨어 테스팅 자동화 기법","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":["CS30500"],"cr":3},
  {"id":"CS40504","code":"CS.40504","name":"인공 지능 기반 소프트웨어 공학","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":["CS30500"],"cr":3},
  {"id":"CS40507","code":"CS.40507","name":"스마트환경을 위한 요구공학","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":["CS30500"],"cr":3},
  {"id":"CS40508","code":"CS.40508","name":"소프트웨어 소스 코드 기반 동적 분석","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS40509","code":"CS.40509","name":"서비스 컴퓨팅 개론","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":["CS30300"],"cr":3},
  {"id":"CS40701","code":"CS.40701","name":"그래프 기계학습 및 마이닝","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CS40703","code":"CS.40703","name":"소셜 컴퓨팅을 위한 멀티 에이전트 공학","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS40704","code":"CS.40704","name":"텍스트마이닝","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS40705","code":"CS.40705","name":"자연언어처리를 위한 기계학습","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":["CS30702","CS30706"],"cr":3},
  {"id":"CS40707","code":"CS.40707","name":"지능로봇공학 개론","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CS40709","code":"CS.40709","name":"3차원 데이터를 위한 기계 학습","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS40710","code":"CS.40710","name":"돌봄 및 사회적 약자를 위한 AI 및 컴퓨팅","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS40801","code":"CS.40801","name":"데이터 시각화","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS40802","code":"CS.40802","name":"대화형 컴퓨터그래픽스","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS40803","code":"CS.40803","name":"기하학적 모델링 및 처리","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS40805","code":"CS.40805","name":"컴퓨터비전을 위한 기계학습","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS40806","code":"CS.40806","name":"웨어러블 사용자 인터페이스","cat":"cs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CS40809","code":"CS.40809","name":"컴퓨터 윤리와 사회문제","cat":"cs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS49900","code":"CS.49900","name":"전산학특강","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"CS49901","code":"CS.49901","name":"전산학 특강 I","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":1,"either":1},
  {"id":"CS49902","code":"CS.49902","name":"전산학특강 Ⅱ","cat":"cs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":2,"either":1},
  {"id":"CS20004","code":"CS.20004","name":"이산구조","cat":"cs","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS20006","code":"CS.20006","name":"데이타구조","cat":"cs","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS30000","code":"CS.30000","name":"알고리즘 개론","cat":"cs","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":["CS20004","CS20006"],"cr":3},
  {"id":"CS30101","code":"CS.30101","name":"전산기조직","cat":"cs","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":["CS20101","CS20300"],"cr":3},
  {"id":"CS30200","code":"CS.30200","name":"프로그래밍 언어","cat":"cs","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":["CS20004","CS20300"],"cr":3},
  {"id":"CS30300","code":"CS.30300","name":"운영체제 및 실험","cat":"cs","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":["CS20300"],"cr":4},
  {"id":"CS91000","code":"CS.91000","name":"졸업연구","cat":"cs","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CS91100","code":"CS.91100","name":"개별연구","cat":"cs","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1},
  {"id":"CS93000","code":"CS.93000","name":"세미나","cat":"cs","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1}
  ]
};
