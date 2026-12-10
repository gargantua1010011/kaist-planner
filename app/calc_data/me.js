// ME(기계공학과) 프로그램 데이터. 출처: https://me.kaist.ac.kr/education/education_010100.html (개설과목), _010200.html (이수요건, 2025.11 기준), _010300.html (분야별 추천 교과목, 개정 2025-02-04). 2026-12-10에 읽음. 원문은 raw/me/.
// 공개 페이지에는 공식 선수과목이 없다. 대신 학과 PDF 「기반과목 소개자료(2025.11)」의 "Subsequent Courses"(후속 과목 경로)를 rec(권장 순서)로 넣었다. 선수가 아니라 권장 순서라 pre는 비어 있다(근거: raw/me/guide_chains.json). 기반과목은 base:1 (전공선택 중 5과목 이상 필수).
// sem: "봄 또는 가을"은 either:1. ME.40076은 표에 학점·학기가 비어 있어 학점 3(추정), 개설 학기는 비움.
// ME.30003 기계공학실험은 개설과목 표에 전공필수로 나오지만 2023학년도 이후 이수요건의 전공필수 9학점(3과목)에는 없다. 표 분류를 그대로 두고 미터는 3과목만 센다.
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).me = {
  id:'me', label:'ME', color:'var(--me)',
  notice:'ME: 공식 선수과목이 없어요. 점선 화살표는 학과 안내서(2025.11)의 후속 과목 경로(권장 순서)이고, 어기면 빨강이 아니라 주황으로만 알려요. 졸업요건은 2023학년도 이후 입학생 기준이에요.',
  offNote:'공개 목록에 없는 과목이에요(개설 확인 필요)',
  // 2023학년도 이후 입학생: 전공 45(전필 9 = 기계기초실습·공학설계·창의적시스템구현Ⅰ, 전선 36 중 기반과목 9개 중 5과목 이상), 복수전공 40(전필 9 포함), 부전공 21(전필 2과목 이상)
  // 기초선택은 3과목(선형대수학개론·응용미분방정식·응용해석학) 중 2과목 이상 포함 9학점(복수전공이면 3학점)
  meters(h,role){
    const v = h.sum(c=>c.cat=='me'), req = ['ME20000','ME30040','ME40000'].filter(h.has).length*3;
    const base = h.count(c=>c.cat=='me' && c.base);
    const m = role=='major'
      ? [{n:'ME 전공',v,m:45,s:'전필 '+req+'/9 · 기반과목 '+base+'/5과목'}, {n:'기초선택',v:h.sum(c=>c.grp=='bSel'),m:9,s:'3과목 중 2과목 이상',replaces:'기초선택'}]
      : [{n:'ME 복수전공',v,m:40,s:'전필 '+req+'/9 (부전공이면 21)'}, {n:'기초선택',v:h.sum(c=>c.grp=='bSel'),m:3,s:'복수전공이면 3학점',replaces:'기초선택'}];
    return m;
  },
  courses:[
  {"id":"ME10006","code":"ME.10006","name":"인간과 기계","cat":"me","kind":"기초선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME20000","code":"ME.20000","name":"기계기초실습","cat":"me","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME30003","code":"ME.30003","name":"기계공학실험","cat":"me","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME30040","code":"ME.30040","name":"공학설계","cat":"me","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["ME20000","ME20011","ME20021","ME20031","ME20051","ME30070"]},
  {"id":"ME40000","code":"ME.40000","name":"창의적시스템구현Ⅰ","cat":"me","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["ME20003","ME30040"]},
  {"id":"ME20007","code":"ME.20007","name":"응용전자공학","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"base":1},
  {"id":"ME20011","code":"ME.20011","name":"열역학","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"base":1},
  {"id":"ME20021","code":"ME.20021","name":"유체역학","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"base":1},
  {"id":"ME20031","code":"ME.20031","name":"고체역학","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"base":1},
  {"id":"ME20051","code":"ME.20051","name":"동역학","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"base":1},
  {"id":"ME30011","code":"ME.30011","name":"열전달","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"base":1,"rec":["ME20011"]},
  {"id":"ME30051","code":"ME.30051","name":"진동공학","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"base":1},
  {"id":"ME30061","code":"ME.30061","name":"시스템 모델링 및 제어","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"base":1,"rec":["ME20007","ME20011","ME20021","ME20031","ME20051"]},
  {"id":"ME30070","code":"ME.30070","name":"재료와가공의이해","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"base":1,"rec":["ME20000","ME20031","ME30001"]},
  {"id":"ME20003","code":"ME.20003","name":"메카트로닉스 시스템설계","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["ME20007"]},
  {"id":"ME30001","code":"ME.30001","name":"수치해석","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["ME20021","ME20031"]},
  {"id":"ME30002","code":"ME.30002","name":"창의적문제해결방법","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"ME30005","code":"ME.30005","name":"기계전자공학실험","cat":"me","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME30012","code":"ME.30012","name":"환경과에너지","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME30013","code":"ME.30013","name":"응용열역학","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME30020","code":"ME.30020","name":"응용유체역학","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["ME20021"]},
  {"id":"ME30030","code":"ME.30030","name":"응력해석기초","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["ME20031"]},
  {"id":"ME30041","code":"ME.30041","name":"기계요소설계","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME30042","code":"ME.30042","name":"기구설계학","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["ME30070"]},
  {"id":"ME30071","code":"ME.30071","name":"첨단기계 재료와 응용","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME40001","code":"ME.40001","name":"창의적시스템구현Ⅱ","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME40003","code":"ME.40003","name":"조선해양공학개론","cat":"me","kind":"전공선택","sem":["봄","여름","가을","겨울"],"off":true,"pre":[],"cr":3},
  {"id":"ME40004","code":"ME.40004","name":"의료시술시뮬레이션개론","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"ME40005","code":"ME.40005","name":"디자인 사고력과 기업가 정신","cat":"me","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME40011","code":"ME.40011","name":"에너지 시스템 최적설계","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["ME30011"]},
  {"id":"ME40013","code":"ME.40013","name":"엔진공학","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["ME30011"]},
  {"id":"ME40014","code":"ME.40014","name":"초전도와열공학","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["ME30011"]},
  {"id":"ME40016","code":"ME.40016","name":"차량동역학","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"ME40021","code":"ME.40021","name":"마이크로유체역학","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["ME20021"]},
  {"id":"ME40022","code":"ME.40022","name":"환경과 유체","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["ME20021"]},
  {"id":"ME40030","code":"ME.40030","name":"기계공학에서의 신뢰성공학","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME40031","code":"ME.40031","name":"연속체역학개론","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME40032","code":"ME.40032","name":"재료의 변형 및 파괴와 강도","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["ME20031"]},
  {"id":"ME40033","code":"ME.40033","name":"박막 역학의 이해와 응용","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["ME20031"]},
  {"id":"ME40040","code":"ME.40040","name":"FEM응용설계","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["ME30001"]},
  {"id":"ME40050","code":"ME.40050","name":"파동에너지의 기초와 응용","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME40052","code":"ME.40052","name":"소음공학","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME40053","code":"ME.40053","name":"로봇공학개론","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["ME30061","ME30070"]},
  {"id":"ME40054","code":"ME.40054","name":"동역학시스템 프로그래밍","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"ME40055","code":"ME.40055","name":"자율모바일시스템 프로그래밍","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME40058","code":"ME.40058","name":"신호 및 영상처리를 위한 프로그래밍","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"ME40059","code":"ME.40059","name":"시각 지능 개론","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"ME40060","code":"ME.40060","name":"자동제어","cat":"me","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1,"rec":["ME30061"]},
  {"id":"ME40061","code":"ME.40061","name":"연료전지의 이해","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["ME30011"]},
  {"id":"ME40075","code":"ME.40075","name":"기계공학과 응용수학","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME40076","code":"ME.40076","name":"탄소중립 에너지동력공학","cat":"me","kind":"전공선택","sem":[],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"ME40080","code":"ME.40080","name":"바이오메디컬광학개론","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"ME40081","code":"ME.40081","name":"전자기 및 광학개론","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME40084","code":"ME.40084","name":"인체의 구조와 거동","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME40087","code":"ME.40087","name":"세포역학개론","cat":"me","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"ME40088","code":"ME.40088","name":"바이오기계개론","cat":"me","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME49905","code":"ME.49905","name":"기계공학실습특강 Ⅰ","cat":"me","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"ME49901","code":"ME.49901","name":"기계공학특강","cat":"me","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME49902","code":"ME.49902","name":"기계공학 문제해결을 위한 프로그래밍","cat":"me","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME49903","code":"ME.49903","name":"기계공학특강Ⅰ","cat":"me","kind":"전공선택","sem":["여름","겨울"],"off":true,"pre":[],"cr":1},
  {"id":"ME49904","code":"ME.49904","name":"기계공학특강Ⅱ","cat":"me","kind":"전공선택","sem":["여름","겨울"],"off":true,"pre":[],"cr":2},
  {"id":"ME91000","code":"ME.91000","name":"졸업연구","cat":"me","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"ME91100","code":"ME.91100","name":"개별연구","cat":"me","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1},
  {"id":"ME93000","code":"ME.93000","name":"세미나","cat":"me","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1}
  ]
};
