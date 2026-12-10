// MS(신소재공학과) 프로그램 데이터. 출처: https://mse.kaist.ac.kr/index.php?mid=mse_undercurriculum (교과목 표, 이수요건 "2026학년도 이후 입학생"). 2026-12-10에 읽음. 원문: raw/mse/.
// 학과 사이트가 영어라 과목명은 영문 그대로다. 코드는 MS.xxxxx. 세미나는 학점 1이라 여러 번 놓을 수 있게(multi) 했다.
// 전공필수 6과목(18학점): 재료열역학(MS.20012), 결정학·회절(MS.20013), 재료의 전기·자기적 성질(MS.20016), 상변태와 미세조직(MS.30011), 고급재료실험Ⅰ(MS.30021), 재료의 기계적 거동과 역학(MS.30060). MS.20011은 "Basic Course"라 전공 학점에 세지 않았다.
// 공과대학 CoE코드 전공선택은 2과목까지 전공선택 인정(아직 반영 안 함).
// 교과과정 구조 그림(raw/mse/curriculum_structure.png, 2024.07 갱신판)의 화살표를 rec로 넣었다: 주황 실선(Prerequisite) 17개와 파랑 점선(Recommended) 14개를 구분 없이 rec로 뒀다. 그림은 옛 코드(MS211 등)이고 전공필수 표시가 2026 요건과 달라(예: MS310 양자화학 필수 표시) 공식 선수로 단정하지 않았다. 애매한 화살표는 뺐다.
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).ms = {
  id:'ms', label:'신소재', color:'var(--ms)',
  notice:'신소재: 과목명은 학과 사이트의 영문 표기예요. 화살표는 학과 교과과정 구조 그림(2024.07판)의 선수·권장 화살표이고, 옛 그림이라 권장 순서(주황 경고)로만 다뤄요. 졸업요건은 2026학년도 이후 입학생 기준이에요.',
  offNote:'과목표에 없는 과목이에요(개설 확인 필요)',
  // 2026학년도 이후 입학: 총 138학점, 전공 = 필수 18(6과목) + 선택 24, 연구 3(MS.91000; 세미나·개별연구도 연구 학점으로 셈; 복수전공은 면제), 심화전공 12(전공선택 중), 부전공 18(필수 9 + 선택 9), 복수전공 42(필수 18 포함)
  meters(h,role){
    const req = h.sum(c=>c.cat=='ms' && c.kind=='전공필수'), sel = h.sum(c=>c.cat=='ms' && c.kind=='전공선택');
    const res = h.sum(c=>c.cat=='ms' && c.kind=='연구');
    return role=='major'
      ? [{n:'MS 전공',v:req+sel,m:42,s:'전필 '+req+'/18 · 전선 '+sel+'/24'}, {n:'MS 연구',v:res,m:3,s:h.has('MS91000')?'졸업연구 ✓':'졸업연구 필요'}]
      : [{n:'MS 복수전공',v:req+sel,m:42,s:'전필 '+req+'/18 (부전공이면 18, 필수 9 + 선택 9)'}];
  },
  courses:[
  {"id":"MS20011","code":"MS.20011","name":"Introduction to Materials Science and Engineering","cat":"ms","kind":"기초과목","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"MS20012","code":"MS.20012","name":"Thermodynamics of Materials","cat":"ms","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"MS20013","code":"MS.20013","name":"Crystallography and Diffraction","cat":"ms","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MS20016","code":"MS.20016","name":"Electrical and Magnetic Properties of Materials","cat":"ms","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"MS30011","code":"MS.30011","name":"Phase Transformation and Microstructure Evolution","cat":"ms","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["MS20012","MS20014"]},
  {"id":"MS30021","code":"MS.30021","name":"Advanced Materials Lab Ⅰ","cat":"ms","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["MS20011","MS20012","MS20016"]},
  {"id":"MS30060","code":"MS.30060","name":"Mechanical Behavior and Mechanics of Materials","cat":"ms","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["MS20015"]},
  {"id":"MS20014","code":"MS.20014","name":"Application of Thermodynamics to Materials Science and Engineering","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["MS20012"]},
  {"id":"MS20015","code":"MS.20015","name":"Mechanical Behavior of Materials","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MS20017","code":"MS.20017","name":"Organic material chemistry","cat":"ms","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"MS30010","code":"MS.30010","name":"Quantum Chemistry for Materials Scientists","cat":"ms","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"MS30022","code":"MS.30022","name":"Advanced Materials Lab Ⅱ","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["MS30021"]},
  {"id":"MS30031","code":"MS.30031","name":"Nanomaterials Science & Technology","cat":"ms","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["MS20011"]},
  {"id":"MS30033","code":"MS.30033","name":"Inorganic Materials Chemistry","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["MS20013"]},
  {"id":"MS30040","code":"MS.30040","name":"Polymer Materials","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["MS20017"]},
  {"id":"MS30054","code":"MS.30054","name":"Electrochemistry for Materials Science","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["MS20011","MS20012"]},
  {"id":"MS30071","code":"MS.30071","name":"Structure and Properties of Engineering Alloys","cat":"ms","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["MS20014","MS20016","MS30011"]},
  {"id":"MS30081","code":"MS.30081","name":"Introduction to Solid State Physics","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["MS20013"]},
  {"id":"MS40012","code":"MS.40012","name":"Material Design and Manufacturing Process","cat":"ms","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["MS30022"]},
  {"id":"MS40014","code":"MS.40014","name":"Materials Characterization","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["MS20016"]},
  {"id":"MS40015","code":"MS.40015","name":"Introduction to Semiconductor Devices","cat":"ms","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["MS20016","MS40014"]},
  {"id":"MS40021","code":"MS.40021","name":"Introduction to Ceramics","cat":"ms","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["MS30033"]},
  {"id":"MS40024","code":"MS.40024","name":"Circuits and Electronics for Materials Engineering","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MS40025","code":"MS.40025","name":"Introduction to Biomaterials","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["MS30040"]},
  {"id":"MS40031","code":"MS.40031","name":"Nano-Biomaterials","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["MS30031","MS30040"]},
  {"id":"MS40035","code":"MS.40035","name":"Applied Mathematics for Materials Science and Engineering","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MS40036","code":"MS.40036","name":"Electrodynamics and Its Applications for MSE","cat":"ms","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["MS30081"]},
  {"id":"MS40041","code":"MS.40041","name":"Introduction to Display Materials","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["MS30081","MS40081"]},
  {"id":"MS40042","code":"MS.40042","name":"Sensor Materials and Applications","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"MS40061","code":"MS.40061","name":"Advanced Materials Quantum Mechanics and Artificial Intelligence","cat":"ms","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["MS30010"]},
  {"id":"MS40062","code":"MS.40062","name":"Advanced Materials Quantum Mechanics Application","cat":"ms","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["MS30010"]},
  {"id":"MS40081","code":"MS.40081","name":"Semiconductor Processing","cat":"ms","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["MS40015"]},
  {"id":"MS40082","code":"MS.40082","name":"Special Topics in Materials Science and Engineering","cat":"ms","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"MS91000","code":"MS.91000","name":"Research in Materials Science and Engineering","cat":"ms","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"MS91100","code":"MS.91100","name":"Individual Study","cat":"ms","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1},
  {"id":"MS93000","code":"MS.93000","name":"Seminar","cat":"ms","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1,"multi":1}
  ]
};
