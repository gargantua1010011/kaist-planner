// 수리과학과(수학과) 프로그램 데이터. 출처: https://mathsci.kaist.ac.kr/home/en/education/timetable/ 의 PDF
// - 2025 봄·가을 강의시간표(과목 목록: 과목구분·신코드·강:실:학) = raw/math/tt_182_1.pdf, tt_183_1.pdf
// - 2026 봄·가을 강의시간표(개설 확인) = raw/math/tt_181_2.pdf, tt_185_2.pdf (2026-12-10에 읽음)
// sem = 위 네 학기 중 열린 학기. 2026에만 보이는 MAS.10010·40011·40035·40056·40080은 과목구분을 몰라 est:1(전공선택으로 가정, MAS.10010은 CS 로드맵에서 기초선택).
// 공통 기초(MAS10001·10002·10009·20001·20002)는 common.js에 있다. MAS.20050 확률및통계는 시간표에서 기초선택으로 나오지만 공통 기초선택 미터에는 넣지 않았다(학과마다 인정 범위가 달라서).
// 학부 이수요건과 선수과목은 학과 공개 페이지에 없다(영어 요건 PDF는 대학원용). 그래서 pre가 비어 있고 졸업요건 미터는 값만 보인다.
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).ma = {
  id:'ma', label:'수리과학', color:'var(--ma)',
  notice:'수리과학: 졸업요건은 학사요람의 2023학년도 이후 입학생 기준이에요(졸업 138학점). 선수과목은 공개 자료가 없어 화살표가 없고 과목과 개설 학기는 시간표 PDF에서 읽었어요. 타 학과 과목 9학점까지 전공 인정(목록은 인정 과목으로 추가).',
  offNote:'공개 시간표에 없는 과목이에요(개설 확인 필요)',
  // 학과 이수요건 페이지(2016학년도 이후 입학, 2026-12-10에 읽음): 전공 42(전필 없음, 핵심 7과목 중 4과목 이상), 복수전공 40(핵심 4과목 포함), 부전공 18, 연구 3(졸업연구 3, 현대수학의 이해 2, 개별연구 1; 개별연구 반복은 1학점만), 기초선택 MAS109·201·202·250 중 2과목 이상 포함 9학점(복수전공이면 201·202·250 중 1과목 3학점)
  meters(h,role){
    const v = h.sum(c=>c.cat=='ma' && c.kind=='전공선택'), core = h.count(c=>c.cat=='ma' && c.core);
    const bs = h.sum(c=>['MAS10009','MAS20001','MAS20002','MAS20050'].includes(c.id));
    if (role=='major') return [
      {n:'수리과학 전공',v,m:42,s:'핵심 7과목 중 '+core+'/4과목 이상'},
      {n:'수리과학 연구',v:h.sum(c=>c.cat=='ma' && c.kind=='연구'),m:3,s:'졸업연구 3 · 현대수학의 이해 2 · 개별연구 1'},
      {n:'기초선택',v:bs,m:9,s:'MAS109·201·202·250 중 2과목 이상',replaces:'기초선택'}];
    return [{n:'수리과학 복수·부전공',v,m:40,s:'핵심 '+core+'/4과목 이상 (부전공이면 18)'},
      {n:'기초선택',v:bs,m:3,s:'복수전공이면 201·202·250 중 1과목 3학점',replaces:'기초선택'}];
  },
  courses:[
  {"id":"MAS10000","code":"MAS.10000","name":"대학수학","cat":"ma","kind":"자유선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MAS10010","code":"MAS.10010","name":"데이터과학을 위한 선형대수학","cat":"ma","kind":"기초선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"MAS20010","code":"MAS.20010","name":"정수론 개론","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"MAS20012","code":"MAS.20012","name":"선형대수학","cat":"ma","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"core":1},
  {"id":"MAS20041","code":"MAS.20041","name":"해석학 I","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":4,"core":1},
  {"id":"MAS20042","code":"MAS.20042","name":"해석학Ⅱ","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":4},
  {"id":"MAS20050","code":"MAS.20050","name":"확률및통계","cat":"ma","kind":"기초선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"MAS20060","code":"MAS.20060","name":"응용수학과모델링","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"MAS20070","code":"MAS.20070","name":"논리 및 집합","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MAS20075","code":"MAS.20075","name":"이산수학","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"MAS30011","code":"MAS.30011","name":"현대대수학 I","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":4,"core":1},
  {"id":"MAS30012","code":"MAS.30012","name":"현대대수학Ⅱ","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MAS30021","code":"MAS.30021","name":"미분기하학개론","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":4,"core":1},
  {"id":"MAS30031","code":"MAS.30031","name":"위상수학","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":4,"core":1},
  {"id":"MAS30041","code":"MAS.30041","name":"복소변수함수론","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"core":1},
  {"id":"MAS30050","code":"MAS.30050","name":"기초확률론","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"MAS30055","code":"MAS.30055","name":"수리통계학","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"core":1},
  {"id":"MAS30065","code":"MAS.30065","name":"수치해석학개론","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":4},
  {"id":"MAS40011","code":"MAS.40011","name":"대수기하학개론","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"MAS40012","code":"MAS.40012","name":"가환대수학 입문","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"MAS40020","code":"MAS.40020","name":"다양체해석학","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"MAS40030","code":"MAS.40030","name":"조합적 위상수학","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MAS40035","code":"MAS.40035","name":"행렬군론","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"MAS40040","code":"MAS.40040","name":"편미분방정식개론","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"MAS40041","code":"MAS.40041","name":"르베그적분론","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MAS40043","code":"MAS.40043","name":"상미분방정식과 동역학계","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MAS40055","code":"MAS.40055","name":"선형모형","cat":"ma","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"MAS40056","code":"MAS.40056","name":"컴퓨터 통계방법론","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"MAS40067","code":"MAS.40067","name":"수리생물학개론","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MAS40073","code":"MAS.40073","name":"수학과 인공지능 개론","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MAS40077","code":"MAS.40077","name":"그래프이론 개론","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MAS40080","code":"MAS.40080","name":"수학특강","cat":"ma","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"MAS40091","code":"MAS.40091","name":"현대수학의 이해","cat":"ma","kind":"연구","sem":["가을"],"off":true,"pre":[],"cr":2},
  {"id":"MAS91000","code":"MAS.91000","name":"졸업연구","cat":"ma","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"MAS91100","code":"MAS.91100","name":"개별연구","cat":"ma","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1}
  ]
};
