// IE(산업및시스템공학과) 프로그램 데이터. 출처: https://ise.kaist.ac.kr/curriculum (교과과정 표: 트랙·학년·학기, 빨강=전공필수 / 파랑=필수적 선택), /mathematical-foundation · /industrial-artificial-intelligence · /production-technologies · /applications (교과목 요약, 선수과목). 2026-12-10에 읽음. 원문: raw/ise/.
// 코드는 옛 IE232 → 새 IE.20032 규칙(IE + 첫 자리 + 00 + 뒤 두 자리)으로 바꿨다. 학부 200~400단위 30과목만 넣었다(500단위 학·석 상호인정, DS·IE646 제외).
// 강:실:학은 공개 페이지에 없어 학점 3(추정)이다. 전공필수 8과목은 교과과정 표에서 빨간색으로 표시된 과목(공학통계 1·2, OR 추계적모델, OR 최적화, 데이터구조 및 분석, 산업 데이터 사이언스 개론, 제조 프로세스 혁신, 생산관리). 파란색(필수적 선택): 통계적 기계학습, 데이터 기반 의사결정 및 제어 방법론, 모델링 및 시뮬레이션 개론, 공업경제 및 원가관리는 전공선택으로 뒀다.
// pre = 교과목 요약의 선수과목(교수 허가로 면제되는 경우는 rec로 뒀다). IE341은 현재 과목표에 없어 preText로만 남겼다.
// 학부 이수요건(졸업학점·전공 학점)은 학과 페이지가 학사요람(로그인 필요) 링크로만 안내해서 넣지 못했다. 미터는 값만 보인다.
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).ie = {
  id:'ie', label:'산시공', color:'var(--ie)',
  notice:'산업및시스템공학: 졸업요건은 학사요람 2026의 2023학년도 이후 입학생 기준이에요(전공 45, 연구 4, 복수 40). 과목명은 학과 표, 학점은 개설 목록(ERP)으로 맞췄어요. IE코드 학부 과목은 모두 전공선택으로 인정되고, 공대 CoE코드 3학점·학과 지정 타 학과 과목 6학점도 인정돼요(타 학과 목록은 학과 홈페이지 게시본을 못 구해 CoE만 넣었어요).',
  offNote:'교과과정 표에 없는 과목이에요(개설 확인 필요)',
  // 학사요람 2026(산업및시스템공학과 교과목 이수요건, 2026.07.07판, raw/ise/bulletin_2026_requirements.pdf), 2023학년도 이후 입학: 138학점, 기초선택 3(MAS.10009 필수), 전공 45 = 필수 24(8과목) + 선택 21, 연구 4(졸업연구 3 + 세미나 1, 개별연구는 2학점까지), 심화전공 12(IE코드 전공선택), 부전공 18(중복 불인정), 복수전공 40(필수 24 포함, 타 학사조직 6학점 중복)
  meters(h,role){
    const req = h.sum(c=>c.cat=='ie' && c.kind=='전공필수'), sel = h.sum(c=>c.cat=='ie' && c.kind=='전공선택');
    const rs = h.sum(c=>c.id=='IE91000'||c.id=='IE93000') + Math.min(2, h.sum(c=>c.id=='IE91100'));
    return role=='major'
      ? [{n:'IE 전공',v:req+sel,m:45,s:'전필 '+req+'/24 · 전선 '+sel+'/21'},
         {n:'IE 연구',v:rs,m:4,s:(h.has('IE91000')?'졸업연구 ✓':'졸업연구 필요')+(h.has('IE93000')?' · 세미나 ✓':' · 세미나 필요')+' (개별연구 2학점까지)'}]
      : [{n:'IE 복수·부전공',v:req+sel,m:40,s:'전필 '+req+'/24 (부전공이면 18, 전필 구분 없음)'}];
  },
  courses:[
  {"id":"IE91000","code":"IE.91000","name":"졸업연구","cat":"ie","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE93000","code":"IE.93000","name":"학사세미나","cat":"ie","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1,"est":0},
  {"id":"IE91100","code":"IE.91100","name":"개별연구","cat":"ie","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1,"est":0,"multi":1},
  {"id":"IE20021","code":"IE.20021","name":"생산관리","cat":"ie","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE20032","code":"IE.20032","name":"OR: 추계적모델","cat":"ie","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0,"preText":"IE241 또는 담당교수허가","rec":["IE20041"]},
  {"id":"IE20041","code":"IE.20041","name":"공학통계 1","cat":"ie","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE20042","code":"IE.20042","name":"공학통계 2","cat":"ie","kind":"전공필수","sem":["가을"],"off":true,"pre":["IE20041"],"cr":3,"est":0,"preText":"IE241"},
  {"id":"IE20051","code":"IE.20051","name":"제조 프로세스 혁신","cat":"ie","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE20060","code":"IE.20060","name":"데이터구조 및 분석","cat":"ie","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE20061","code":"IE.20061","name":"산업 데이터 사이언스 개론","cat":"ie","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE30012","code":"IE.30012","name":"인간공학","cat":"ie","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE30031","code":"IE.30031","name":"OR: 최적화","cat":"ie","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"est":0,"preText":"선형대수 또는 담당교수 허가","rec":["MAS10009"]},
  {"id":"IE30042","code":"IE.30042","name":"실험설계와 분석","cat":"ie","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":0,"preText":"IE341 또는 담당교수허가"},
  {"id":"IE30043","code":"IE.30043","name":"통계적 기계학습","cat":"ie","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE30061","code":"IE.30061","name":"인간컴퓨터 상호작용설계","cat":"ie","kind":"전공선택","sem":["봄"],"off":true,"pre":["IE20061"],"cr":3,"est":1,"preText":"IE261"},
  {"id":"IE30063","code":"IE.30063","name":"모델링 및 시뮬레이션 개론","cat":"ie","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE30071","code":"IE.30071","name":"서비스 시스템 엔지니어링","cat":"ie","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE40014","code":"IE.40014","name":"인지과학과 시스템","cat":"ie","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"IE40016","code":"IE.40016","name":"인간공학기법과 방법론","cat":"ie","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE40021","code":"IE.40021","name":"공업경제 및 원가관리","cat":"ie","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE40025","code":"IE.40025","name":"프로젝트 관리","cat":"ie","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"IE40026","code":"IE.40026","name":"공급체인 관리","cat":"ie","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE40031","code":"IE.40031","name":"최적화모형","cat":"ie","kind":"전공선택","sem":["가을"],"off":true,"pre":["IE20032","IE30031"],"cr":3,"est":0,"preText":"IE232, IE331"},
  {"id":"IE40032","code":"IE.40032","name":"의사결정분석 및 위험관리","cat":"ie","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"IE40034","code":"IE.40034","name":"통신서비스 및 시스템개론","cat":"ie","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"IE40035","code":"IE.40035","name":"통신서비스 및 정책","cat":"ie","kind":"전공선택","sem":["봄"],"off":true,"pre":["IE40034"],"cr":3,"est":1,"preText":"IE434"},
  {"id":"IE40036","code":"IE.40036","name":"산업 및 시스템공학 사례연구","cat":"ie","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"IE40037","code":"IE.40037","name":"데이터 기반 의사결정 및 제어 방법론","cat":"ie","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE40038","code":"IE.40038","name":"응용해석 및 확률분석","cat":"ie","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"IE40041","code":"IE.40041","name":"품질관리","cat":"ie","kind":"전공선택","sem":["가을"],"off":true,"pre":["IE20041"],"cr":3,"est":0,"preText":"IE241, IE341"},
  {"id":"IE40061","code":"IE.40061","name":"비즈니스 프로세스 설계 및 관리","cat":"ie","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"IE40071","code":"IE.40071","name":"금융인공지능","cat":"ie","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":0},
  {"id":"IE40072","code":"IE.40072","name":"사회·경제 시스템 모델링","cat":"ie","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1}
  ]
};
