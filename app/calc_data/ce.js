// CE(건설및환경공학과) 프로그램 데이터. 출처: https://cee.kaist.ac.kr/pages/sub/sub03_02 (이수요건 + 교과목 일람표), sub03_03_01~04 (트랙별 추천 교과목). 2026-12-10에 읽음. 원문 저장본: raw/ce/.
// 공개 페이지에 선수과목·화살표가 없다. 트랙별 추천은 학년·학기 배치뿐이라 pre·rec는 비어 있다. 일람표의 트랙·◎(학사·대학원 상호인정) 표시는 넣지 않았다.
// 개설 학기는 일람표 기준(여름·겨울 개설 과목 CE.30055, 49904, 49905, 91100 포함).
// 2023학년도 이후 입학 전공필수 4과목(12학점): 환경과 지속가능성 개론, 스마트시티와 디지털 인프라스트럭쳐 개론, 건설환경공학 데이터사이언스 개론, 사회기반시설물을 위한 센싱기술 개론.
// 전공선택으로 인정되는 타 학과 과목(ME 12과목, IE 4과목, EE.30081, NQE.20081, ID.20019, BS 4과목, CH 4과목; 9학점 이내)과 공과대학 CoE코드 6학점 인정은 아직 반영하지 않았다(raw/ce/notes.md).
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).ce = {
  id:'ce', label:'건환', color:'var(--ce)',
  notice:'건환: 공개 페이지에 선수과목이 없어 화살표가 없어요(트랙별 추천은 학년 배치뿐). 졸업요건은 2023학년도 이후 입학생 기준이에요.',
  offNote:'일람표에 없는 과목이에요(개설 확인 필요)',
  // 2023학년도 이후 입학: 전공 45(전필 12 + 전선 33), 심화전공 12(전공선택 중 12학점), 부전공 18(전필 12 포함), 복수전공 40(전필 12 포함), 연구 3(졸업연구 필수, 복수전공은 면제)
  meters(h,role){
    const req = h.sum(c=>c.cat=='ce' && c.kind=='전공필수'), sel = h.sum(c=>c.cat=='ce' && c.kind=='전공선택');
    return role=='major'
      ? [{n:'CE 전공',v:req+sel,m:45,s:'전필 '+req+'/12 · 전선 '+sel+'/33'}, {n:'CE 연구',v:h.sum(c=>c.id=='CE91000'),m:3,s:h.has('CE91000')?'졸업연구 ✓':'졸업연구 필요'}]
      : [{n:'CE 복수전공',v:req+sel,m:40,s:'전필 '+req+'/12 (부전공이면 18, 전필 12 포함)'}];
  },
  courses:[
  {"id":"CE10001","code":"CE.10001","name":"지속가능 사회 인프라 시스템과 환경의 이해","cat":"ce","kind":"기초선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE20012","code":"CE.20012","name":"환경과 지속가능성 개론","cat":"ce","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE20050","code":"CE.20050","name":"스마트시티와 디지털 인프라스트럭쳐 개론","cat":"ce","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE20052","code":"CE.20052","name":"건설환경공학 데이터사이언스 개론","cat":"ce","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE20053","code":"CE.20053","name":"사회기반시설물을 위한 센싱기술 개론","cat":"ce","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE20001","code":"CE.20001","name":"재료 및 구조역학","cat":"ce","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE20013","code":"CE.20013","name":"건설환경인의 커리어 설계","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE20030","code":"CE.20030","name":"지반공학개론","cat":"ce","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE20032","code":"CE.20032","name":"지반구조물 해석 및 설계","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE20040","code":"CE.20040","name":"도시건축학 개론","cat":"ce","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE20054","code":"CE.20054","name":"환경과학 및 공학 개론","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE20091","code":"CE.20091","name":"지리공간 분석 개론","cat":"ce","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE30002","code":"CE.30002","name":"건설환경공학 수치해석","cat":"ce","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE30003","code":"CE.30003","name":"구조동역학 및 지진공학 개론","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE30012","code":"CE.30012","name":"구조해석","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE30014","code":"CE.30014","name":"구조설계의 원리","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE30015","code":"CE.30015","name":"지속가능 건설 재료","cat":"ce","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE30016","code":"CE.30016","name":"사회기반시설물을 위한 데이터수집 및 신호처리","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE30031","code":"CE.30031","name":"에너지 지반역학","cat":"ce","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE30040","code":"CE.30040","name":"건설 IT 및 로보틱스","cat":"ce","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE30045","code":"CE.30045","name":"도시 및 광역계획론","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE30050","code":"CE.30050","name":"모빌리티시스템공학개론","cat":"ce","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE30052","code":"CE.30052","name":"건설 IT를 위한 시스템 모델링 및 해석","cat":"ce","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE30055","code":"CE.30055","name":"스마트 모빌리티 프로젝트","cat":"ce","kind":"전공선택","sem":["여름","겨울"],"off":true,"pre":[],"cr":3},
  {"id":"CE30056","code":"CE.30056","name":"모빌리티 인공지능 개론 및 실습","cat":"ce","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE30071","code":"CE.30071","name":"지속가능환경을 위한 화학","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE30072","code":"CE.30072","name":"지속가능 물순환 공정","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE30073","code":"CE.30073","name":"수리수문학","cat":"ce","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE30077","code":"CE.30077","name":"지속가능환경을 위한 스마트 물관리 기술","cat":"ce","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE30093","code":"CE.30093","name":"건설관리","cat":"ce","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE40010","code":"CE.40010","name":"가상물리 시스템과 스마트 스페이스","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE40021","code":"CE.40021","name":"에너지지반공학 및 지질학","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE40037","code":"CE.40037","name":"지반개량공법","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE40041","code":"CE.40041","name":"도시 디자인 스튜디오","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE40044","code":"CE.40044","name":"건축 디자인 스튜디오","cat":"ce","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE40046","code":"CE.40046","name":"공간과 사회","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE40062","code":"CE.40062","name":"레질리언스 공학 개론","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE40073","code":"CE.40073","name":"환경바이오프로세스","cat":"ce","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE40075","code":"CE.40075","name":"자원순화를위한 폐기물관리","cat":"ce","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"CE40076","code":"CE.40076","name":"인공지능과 스마트기술을 이용한 사회기반구조물 및 환경 설계","cat":"ce","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE49903","code":"CE.49903","name":"건설 및 환경공학 특강","cat":"ce","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE49904","code":"CE.49904","name":"건설환경 단기강좌 I","cat":"ce","kind":"전공선택","sem":["여름"],"off":true,"pre":[],"cr":1},
  {"id":"CE49905","code":"CE.49905","name":"건설환경 단기강좌 II","cat":"ce","kind":"전공선택","sem":["여름"],"off":true,"pre":[],"cr":2},
  {"id":"CE49906","code":"CE.49906","name":"건설 및 환경공학 특강Ⅰ","cat":"ce","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":1},
  {"id":"CE49907","code":"CE.49907","name":"건설 및 환경공학 특강Ⅱ","cat":"ce","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":2},
  {"id":"CE91000","code":"CE.91000","name":"졸업연구","cat":"ce","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CE91100","code":"CE.91100","name":"개별연구","cat":"ce","kind":"연구","sem":["봄","여름","가을","겨울"],"off":true,"pre":[],"cr":1},
  {"id":"CE93000","code":"CE.93000","name":"세미나","cat":"ce","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1}
  ]
};
