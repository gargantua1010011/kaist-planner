// NQ(원자력및양자공학과) 프로그램 데이터. 출처: https://nuclear.kaist.ac.kr/study/curriculum.php (교과목 일람표), /study/curriculum01.php (이수요건). 2026-12-10에 읽음. 원문: raw/nqe/.
// 공개 페이지에 선수과목·화살표가 없다(전공 트랙 페이지도 소개문뿐). 그래서 pre·rec는 비어 있다.
// 개설 학기는 일람표 기준(특강 NQE.49900~49902는 봄·여름·가을). core:1 = 전공선택 중 "9개 과목 중 4과목 이상 이수" 대상 9과목. 세미나는 여러 번 놓을 수 있게(multi) 했다.
// 기초선택 NQE.10001(원자력과 양자의 세계)은 학과 개설 기초선택이라 공통 기초선택 미터에는 넣지 않았다.
// 전공필수 4과목(12학점): 핵공학 개론, 방사선 과학 및 응용, 핵융합 기초, 핵공학 설계 프로젝트. 공과대학 CoE코드 전공선택은 3학점까지 인정(아직 반영 안 함).
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).nq = {
  id:'nq', label:'원양', color:'var(--nq)',
  notice:'원자력및양자: 공개 페이지에 선수과목이 없어 화살표가 없어요. 졸업요건은 2023학년도 이후 입학생 기준이에요.',
  offNote:'일람표에 없는 과목이에요(개설 확인 필요)',
  // 2023학년도 이후 입학: 138학점, 전공 42 = 필수 12(4과목) + 선택 30(핵심 9과목 중 4과목 이상 포함), 연구 3(졸업연구 필수; 개별연구·세미나도 연구 학점)
  meters(h,role){
    const req = h.sum(c=>c.cat=='nq' && c.kind=='전공필수'), sel = h.sum(c=>c.cat=='nq' && c.kind=='전공선택');
    const core = h.count(c=>c.cat=='nq' && c.core), res = h.sum(c=>c.cat=='nq' && c.kind=='연구');
    return role=='major'
      ? [{n:'NQ 전공',v:req+sel,m:42,s:'전필 '+req+'/12 · 전선 '+sel+'/30 · 핵심 '+core+'/4과목'}, {n:'NQ 연구',v:res,m:3,s:h.has('NQE91000')?'졸업연구 ✓':'졸업연구 필요'}]
      : [{n:'NQ 복수·부전공',v:req+sel,m:null,s:'복수·부전공 기준은 학사요람 확인'}];
  },
  courses:[
  {"id":"NQE10001","code":"NQE.10001","name":"원자력과 양자의 세계","cat":"nq","kind":"기초선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE20002","code":"NQE.20002","name":"핵공학 개론","cat":"nq","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"NQE20004","code":"NQE.20004","name":"방사선 과학 및 응용","cat":"nq","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE30005","code":"NQE.30005","name":"핵융합 기초","cat":"nq","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"NQE40002","code":"NQE.40002","name":"핵공학 설계 프로젝트","cat":"nq","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE20001","code":"NQE.20001","name":"원자핵 및 양자학 개론","cat":"nq","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"core":1},
  {"id":"NQE20003","code":"NQE.20003","name":"핵공학 개론 II","cat":"nq","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE20011","code":"NQE.20011","name":"원자력공학도를 위한 공학수학","cat":"nq","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE20072","code":"NQE.20072","name":"방사선 의학물리 개론","cat":"nq","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE20081","code":"NQE.20081","name":"에너지, 환경 및 물","cat":"nq","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"NQE30001","code":"NQE.30001","name":"원자로 이론","cat":"nq","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"core":1},
  {"id":"NQE30003","code":"NQE.30003","name":"방사선 계측 실험","cat":"nq","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"core":1},
  {"id":"NQE30011","code":"NQE.30011","name":"수치해법 및 전산시뮬레이션","cat":"nq","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"NQE30022","code":"NQE.30022","name":"원자력 열수력학 개론","cat":"nq","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE30031","code":"NQE.30031","name":"원자력계측제어 및 실험","cat":"nq","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE30041","code":"NQE.30041","name":"핵화학","cat":"nq","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"NQE30042","code":"NQE.30042","name":"핵연료주기","cat":"nq","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"core":1},
  {"id":"NQE30051","code":"NQE.30051","name":"원자력 및 양자 재료공학 개론","cat":"nq","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"core":1},
  {"id":"NQE30063","code":"NQE.30063","name":"중성자 및 엑스선 과학 개론","cat":"nq","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE30073","code":"NQE.30073","name":"방사선 바이오물리","cat":"nq","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"core":1},
  {"id":"NQE30082","code":"NQE.30082","name":"원자력공학도를 위한 공학물리","cat":"nq","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE30084","code":"NQE.30084","name":"플라즈마 이론","cat":"nq","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"core":1},
  {"id":"NQE40001","code":"NQE.40001","name":"원자력 시스템 및 실험","cat":"nq","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":4,"core":1},
  {"id":"NQE40034","code":"NQE.40034","name":"원자력 발전시스템 제어","cat":"nq","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE40041","code":"NQE.40041","name":"원자력 환경공학","cat":"nq","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE40052","code":"NQE.40052","name":"원자력 및 양자 재료공학 응용","cat":"nq","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"NQE40071","code":"NQE.40071","name":"양자공학실험","cat":"nq","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"NQE40081","code":"NQE.40081","name":"핵융합 공학","cat":"nq","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"core":1},
  {"id":"NQE40084","code":"NQE.40084","name":"공학도를 위한 영어작문법","cat":"nq","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE49900","code":"NQE.49900","name":"원자력 및 양자공학 특강 I","cat":"nq","kind":"전공선택","sem":["봄","여름","가을"],"off":true,"pre":[],"cr":2},
  {"id":"NQE49901","code":"NQE.49901","name":"원자력 및 양자공학 특강 II","cat":"nq","kind":"전공선택","sem":["봄","여름","가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE49902","code":"NQE.49902","name":"원자력 및 양자공학 특강 III","cat":"nq","kind":"전공선택","sem":["봄","여름","가을"],"off":true,"pre":[],"cr":1},
  {"id":"NQE91000","code":"NQE.91000","name":"졸업연구","cat":"nq","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"NQE91100","code":"NQE.91100","name":"개별연구","cat":"nq","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1},
  {"id":"NQE93000","code":"NQE.93000","name":"세미나","cat":"nq","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1,"multi":1}
  ]
};
