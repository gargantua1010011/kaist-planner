// AE(항공우주공학과) 프로그램 데이터. 출처: https://ae.kaist.ac.kr/pages/sub/sub02_03_01 (교과목 일람표 PDF, 2026), _02 (이수요건 PDF), _03 (분야별 추천 교과목 흐름도 이미지 5장). 2026-12-10에 읽음. 원문은 raw/ae/.
// kind: 전공필수=일람표 "전공필수" 6과목(18학점, 2016학년도 이후 입학 이수요건과 일치), 심화전공=이수요건의 심화전공 목록(+일람표 심화 블록의 특강Ⅲ), 연구=졸업연구·개별연구·세미나, AE10000은 학과 지정 기초선택 쪽 과목.
// rec: 흐름도 이미지의 화살표(권장 순서, 선수 아님). 흐름도 오른쪽 점선 상자(대학원 5xxxx 과목)는 뺐다. 이미지 안의 과목명은 옛 이름이 섞여 있어 코드 기준으로 읽었다.
// 개설 학기·강:실:학은 일람표 기준. "상호인정"(학사·대학원 상호인정)은 넣지 않았다.
// 대체 과목(MAE→AE 코드 변경, ME 과목 대체 등)과 타 학과 과목 인정은 아직 반영하지 않았다(raw/ae/notes.md에 목록).
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).ae = {
  id:'ae', label:'항공', color:'var(--ae)',
  notice:'항공: 이수요건 PDF에는 졸업학점이 136(2016학년도 이후)으로 적혀 있어 공통 138과 달라요(확인 필요). 점선 화살표는 학과 "분야별 추천 교과목 흐름도"(권장 순서)예요.',
  offNote:'일람표에 없는 과목이에요(개설 확인 필요)',
  // 2016학년도 이후 입학: 전공 = 전공필수 18 + 전공선택 24(항공시스템설계·우주시스템설계 중 1과목 필수) = 42, 연구 3, 심화전공 18, 부전공 18(전필 9), 복수전공 42(전필 18)
  // 기초선택(학과 지정)은 MAS10009·MAS20001·MAS20002 중 2과목 이상 포함 9학점(복수전공이면 1과목 이상 포함 6학점)
  meters(h,role){
    const req = h.sum(c=>c.cat=='ae' && c.kind=='전공필수'), sel = h.sum(c=>c.cat=='ae' && c.kind=='전공선택');
    const adv = h.sum(c=>c.cat=='ae' && c.kind=='심화전공'), v = req+sel;
    const sys = h.has('AE40002') || h.has('AE40001');
    const m = role=='major'
      ? [{n:'AE 전공',v,m:42,s:'전필 '+req+'/18 · 전선 '+sel+'/24'+(sys?'':' · 시스템 설계 1과목 필요')}, {n:'AE 심화',v:adv,m:null,s:'심화전공 선택 시 18'}, {n:'기초선택',v:h.sum(c=>c.grp=='bSel'),m:9,s:'3과목 중 2과목 이상',replaces:'기초선택'}]
      : [{n:'AE 복수전공',v:req+sel+adv,m:42,s:'전필 '+req+'/18 (부전공이면 18 중 필수 9)'}, {n:'기초선택',v:h.sum(c=>c.grp=='bSel'),m:6,s:'복수전공이면 1과목 이상 6학점',replaces:'기초선택'}];
    return m;
  },
  courses:[
  {"id":"AE10000","code":"AE.10000","name":"창공과 우주","cat":"ae","kind":"기초선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"AE21000","code":"AE.21000","name":"항공우주 열역학","cat":"ae","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"AE22000","code":"AE.22000","name":"공기역학 Ⅰ","cat":"ae","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"AE30000","code":"AE.30000","name":"비행역학 프로젝트","cat":"ae","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["AE20001","AE20000"]},
  {"id":"AE20008","code":"AE.20008","name":"항공우주공학 실험 Ⅰ","cat":"ae","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"AE30007","code":"AE.30007","name":"항공우주공학 실험 Ⅱ","cat":"ae","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"AE33000","code":"AE.33000","name":"항공우주 구조역학 Ⅰ","cat":"ae","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["AE23000"]},
  {"id":"AE20000","code":"AE.20000","name":"기초 우주 프로젝트","cat":"ae","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"AE20001","code":"AE.20001","name":"기초항공프로젝트","cat":"ae","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"AE23000","code":"AE.23000","name":"항공우주 재료역학","cat":"ae","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"AE25000","code":"AE.25000","name":"항공우주 동역학","cat":"ae","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"AE28000","code":"AE.28000","name":"항공우주 응용S/W","cat":"ae","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"AE31000","code":"AE.31000","name":"추진기관","cat":"ae","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["AE31001"]},
  {"id":"AE31001","code":"AE.31001","name":"항공우주 열전달","cat":"ae","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["AE21000"]},
  {"id":"AE32000","code":"AE.32000","name":"공기역학 Ⅱ","cat":"ae","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["AE22000"]},
  {"id":"AE35000","code":"AE.35000","name":"항공우주 제어공학","cat":"ae","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["AE25000"]},
  {"id":"AE37000","code":"AE.37000","name":"수치해석","cat":"ae","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"AE40002","code":"AE.40002","name":"항공시스템 설계","cat":"ae","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["AE30000"]},
  {"id":"AE40001","code":"AE.40001","name":"우주시스템 설계","cat":"ae","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["AE30000"]},
  {"id":"AE32001","code":"AE.32001","name":"압축성 공기역학","cat":"ae","kind":"심화전공","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["AE22000"]},
  {"id":"AE33001","code":"AE.33001","name":"항공우주 구조역학 Ⅱ","cat":"ae","kind":"심화전공","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["AE23000"]},
  {"id":"AE40005","code":"AE.40005","name":"인공위성 시스템","cat":"ae","kind":"심화전공","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["AE30000"]},
  {"id":"AE40009","code":"AE.40009","name":"항공우주응용수학","cat":"ae","kind":"심화전공","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"AE41000","code":"AE.41000","name":"연소공학","cat":"ae","kind":"심화전공","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["AE31001"]},
  {"id":"AE42000","code":"AE.42000","name":"점성공기역학","cat":"ae","kind":"심화전공","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["AE32001"]},
  {"id":"AE43005","code":"AE.43005","name":"진동공학 및 기초공탄성","cat":"ae","kind":"심화전공","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["AE23000"]},
  {"id":"AE45000","code":"AE.45000","name":"비행동역학 및 제어","cat":"ae","kind":"심화전공","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["AE35000"]},
  {"id":"AE45005","code":"AE.45005","name":"위성항법 시스템","cat":"ae","kind":"심화전공","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["AE35000"]},
  {"id":"AE48000","code":"AE.48000","name":"항공우주 응용전자공학","cat":"ae","kind":"심화전공","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"AE49902","code":"AE.49902","name":"항공우주공학 특강","cat":"ae","kind":"심화전공","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"AE49903","code":"AE.49903","name":"항공우주공학 특강 Ⅱ","cat":"ae","kind":"심화전공","sem":["가을"],"off":true,"pre":[],"cr":2},
  {"id":"AE49904","code":"AE.49904","name":"항공우주공학 특강 Ⅲ","cat":"ae","kind":"심화전공","sem":["봄","가을"],"off":true,"pre":[],"cr":1},
  {"id":"AE91000","code":"AE.91000","name":"졸업연구","cat":"ae","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"AE91100","code":"AE.91100","name":"개별연구","cat":"ae","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1},
  {"id":"AE93000","code":"AE.93000","name":"세미나","cat":"ae","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1}
  ]
};
