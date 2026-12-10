// 물리 프로그램 데이터(PH). 복수전공 기준. 필드 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).ph = {
  id:'ph', label:'물리', color:'var(--ph)',
  offNote:'2026 개설표에 없는 과목이에요(이후 개설 확인 필요)',
  meters(h,role){
    const v = h.sum(c=>c.cat=='ph');
    const req = h.sum(c=>c.cat=='ph' && c.kind=='전공필수');
    return role=='second' ? [{n:'물리 복수전공',v,m:40,s:'전필 '+req+'/19'}] : [{n:'물리 학점',v,m:null,s:'주전공 기준 미확인'}];
  },
  courses:[
  {"id":"PH221","name":"고전역학I","cat":"ph","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH231","name":"전자기학Ⅰ","cat":"ph","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH251","name":"물리학실험Ⅰ","cat":"ph","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":2},
  {"id":"PH301","name":"양자역학Ⅰ","cat":"ph","kind":"전공필수","sem":["봄"],"off":true,"pre":["PH211","PH222"],"cr":3,"est":1},
  {"id":"PH302","name":"양자역학Ⅱ","cat":"ph","kind":"전공필수","sem":["가을"],"off":true,"pre":["PH212","PH232"],"cr":3,"est":1},
  {"id":"PH311","name":"열물리학","cat":"ph","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH351","name":"물리학실험Ⅲ","cat":"ph","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":2},
  {"id":"PH211","name":"수리물리학Ⅰ","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH212","name":"수리물리학Ⅱ","cat":"ph","kind":"전공선택","sem":["봄"],"off":true,"pre":["PH211"],"cr":3,"est":1},
  {"id":"PH222","name":"고전역학 Ⅱ","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":["PH221"],"cr":3,"est":1},
  {"id":"PH232","name":"전자기학Ⅱ","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":["PH231"],"cr":3,"est":1},
  {"id":"PH241","name":"현대물리학","cat":"ph","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH242","name":"체감형 현대물리","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH252","name":"물리학실험Ⅱ","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":2,"est":1},
  {"id":"PH312","name":"통계물리학","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":["PH222","PH301","PH311"],"cr":3,"est":1},
  {"id":"PH361","name":"고체물리학Ⅰ","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH391","name":"광학","cat":"ph","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["PH232"],"cr":3,"est":1},
  {"id":"PH401","name":"원자, 분자물리학","cat":"ph","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["PH301"],"cr":3,"est":1},
  {"id":"PH402","name":"레이저광학","cat":"ph","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH413","name":"전산물리학개론","cat":"ph","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH421","name":"비선형동역학","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH422","name":"비평형 통계역학","cat":"ph","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH430","name":"생물물리학","cat":"ph","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH431","name":"연성물질물리학","cat":"ph","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH441","name":"플라즈마물리학개론","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH450","name":"핵소립자물리학","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH462","name":"고체물리학Ⅱ","cat":"ph","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH465","name":"물리학에서의 대칭성과 위상학","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH471","name":"상대성이론및우주론","cat":"ph","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH475","name":"양자 정보Ⅰ","cat":"ph","kind":"전공선택","sem":["봄"],"off":true,"pre":["PH301","PH302"],"cr":3,"est":1},
  {"id":"PH476","name":"양자 정보 Ⅱ","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":["PH475"],"cr":3,"est":1},
  {"id":"PH481","name":"천체물리학","cat":"ph","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"PH489","name":"물리학특강","cat":"ph","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1}
]
};
