// ID(산업디자인학과) 프로그램 데이터. 출처: https://id.kaist.ac.kr/education/Undergraduate (자바스크립트로 그려지는 페이지라 사용자의 크롬 탭으로 글자를 읽음, 2026-12-10). 원문 텍스트: raw/id/undergraduate_page_text.txt.
// 페이지에는 학년별 과목 표(학기, 코드, Required/Elective, 이름)뿐이다. 강:실:학·졸업요건이 없어 학점은 3(추정)이고 졸업요건 미터는 값만 보인다. 과목명은 영문 그대로.
// 코드가 없는 과목(Product Design Fundamentals, Designing Interaction with AI, Mobility Design with Generative AI, Mobility Design)은 id를 만들 수 없어 넣지 않았다. ID.49902는 특강 코드가 두 과목에 쓰여 한 항목으로 합쳤다.
// rec = 페이지 설명("Design Studio II 이후 각 트랙의 봄 과목이 가을 과목으로 이어진다")에서 읽은 2건. 학과의 "선수과목 지도"(course_prerequisites.pdf, 2,015,674B)와 "교과과정 지도"(curriculum-map-2026-fall-2027-spring.pdf, 2,580,064B)는 아직 받지 않았다.
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).id = {
  id:'id', label:'산디', color:'var(--idd)',
  notice:'산업디자인: 졸업요건은 학사요람의 2023학년도 이후 입학생 기준이에요(전공 45: 필수 5과목 + 선택 30, 졸업 스튜디오 Ⅰ·Ⅱ는 전공선택 6학점). 선수는 학과 선수과목 지도, 과목명은 영문이에요. 코드 없는 특강 3개는 빠져 있어요. 공대 CoE 전공선택은 1과목만 인정돼요.',
  offNote:'학과 페이지에 없는 과목이에요(개설 확인 필요)',
  // 학사요람 2026의 산업디자인학과 교과목 이수요건(PDF 2024판 표지, raw/id/bulletin_requirements_2024.pdf), 2023학년도 이후 입학: 138학점, 기초선택 9(발상과 표현 포함), 전공 45 = 필수 15(기초디자인 ID212·제품디자인 ID213·인터랙티브제품디자인 ID301·사용자경험디자인 ID304·시스템디자인 ID403 → 새 코드 ID.20012·20013·30001·30004·40003) + 선택 30(졸업연구 디자인 스튜디오 Ⅰ·Ⅱ 6학점 포함), 공대 CoE코드 전공선택은 1과목만 인정, 연구 3(졸업연구 필수, 세미나·개별연구도 연구학점), 부전공 18(제품디자인·인터랙티브제품디자인 6학점 포함, 중복 불인정), 복수전공 40(필수 15와 졸업 스튜디오 6학점 포함, 중복 6학점), 심화전공 12
  meters(h,role){
    const req = h.sum(c=>c.cat=='id' && c.kind=='전공필수'), sel = h.sum(c=>c.cat=='id' && c.kind=='전공선택');
    const bs = h.sum(c=>c.grp=='bSel'), res = h.sum(c=>c.cat=='id' && c.kind=='연구');
    const grad = ['ID40009','ID40014'].filter(h.has).length*3;
    if (role=='major') return [
      {n:'ID 전공',v:req+sel,m:45,s:'전필 '+req+'/15 · 전선 '+sel+'/30 (졸업 스튜디오 Ⅰ·Ⅱ '+grad+'/6 포함)'},
      {n:'ID 연구',v:res,m:3,s:'졸업연구 3 필수 · 세미나·개별연구도 인정'},
      {n:'기초선택',v:bs,m:9,s:'발상과 표현(ID.20002) 포함',replaces:'기초선택'}];
    return [{n:'ID 복수·부전공',v:req+sel,m:40,s:'전필 '+req+'/15 · 졸업 스튜디오 6학점 포함 (부전공이면 18, 제품디자인·인터랙티브제품디자인 포함)'},
      {n:'기초선택',v:bs,m:6,s:'복수전공이면 발상과 표현 포함 6학점',replaces:'기초선택'}];
  },
  courses:[
  {"id":"ID91000","code":"ID.91000","name":"졸업연구","cat":"id","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"ID93000","code":"ID.93000","name":"세미나","cat":"id","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1,"est":0,"multi":1},
  {"id":"ID91100","code":"ID.91100","name":"개별연구","cat":"id","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1,"est":0,"multi":1},
  {"id":"ID20002","code":"ID.20002","name":"Idea & Expression","cat":"id","kind":"기초선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0,"grp":"bSel"},
  {"id":"ID20012","code":"ID.20012","name":"Design Studio I","cat":"id","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"ID20001","code":"ID.20001","name":"Introduction to Design","cat":"id","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"ID20017","code":"ID.20017","name":"Presentation Technique","cat":"id","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"ID20019","code":"ID.20019","name":"CAD","cat":"id","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"ID20013","code":"ID.20013","name":"Design Studio II","cat":"id","kind":"전공필수","sem":["가을"],"off":true,"pre":["ID20012","ID20019"],"cr":3,"est":0},
  {"id":"ID20011","code":"ID.20011","name":"Graphic Design","cat":"id","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"ID20020","code":"ID.20020","name":"Interaction Prototyping","cat":"id","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"ID20016","code":"ID.20016","name":"Product Design Fundamentals","cat":"id","kind":"전공선택","sem":["봄"],"off":true,"pre":["ID20013"],"cr":3,"est":0},
  {"id":"ID30003","code":"ID.30003","name":"Design Methods","cat":"id","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"ID30018","code":"ID.30018","name":"Advanced Product Design","cat":"id","kind":"전공선택","sem":["가을"],"off":true,"pre":["ID20016"],"cr":3,"est":0},
  {"id":"ID30001","code":"ID.30001","name":"Interactive Product Design","cat":"id","kind":"전공필수","sem":["봄"],"off":true,"pre":["ID20013","ID20020"],"cr":3,"est":0},
  {"id":"ID40003","code":"ID.40003","name":"Interactive System Design","cat":"id","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":["ID30001"],"cr":3,"est":0},
  {"id":"ID30007","code":"ID.30007","name":"User Interface Design","cat":"id","kind":"전공선택","sem":["봄"],"off":true,"pre":["ID20013"],"cr":3,"est":0},
  {"id":"ID30004","code":"ID.30004","name":"User Experience Design","cat":"id","kind":"전공필수","sem":["가을"],"off":true,"pre":["ID30007"],"cr":3,"est":0},
  {"id":"ID40012","code":"ID.40012","name":"Interactive Space","cat":"id","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"ID30016","code":"ID.30016","name":"Interactive Software Design","cat":"id","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"ID40009","preText":"3개 트랙 중 2개 트랙(4과목) 이수","code":"ID.40009","name":"Graduation Design Studio I","cat":"id","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"ID40014","code":"ID.40014","name":"Graduation Design Studio II","cat":"id","kind":"전공선택","sem":["가을"],"off":true,"pre":["ID40009"],"cr":3,"est":0},
  {"id":"ID40018","code":"ID.40018","name":"Data-Driven AI Service Design","cat":"id","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"ID40002","code":"ID.40002","name":"Design Entrepreneurship","cat":"id","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"ID49902","code":"ID.49902","name":"Special Topics (Immersive Space / Presentation Technique Using 3D Sketching and Generative AI)","cat":"id","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":0,"multi":1}
  ]
};
