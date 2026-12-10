// EE 프로그램 데이터. 선수(pre)와 개설 학기(sem)는 교과과정_테크트리.html과 같은 자료(EE 교과과정 지도 + 2026 개설표).
// cr=학점, est=1이면 추정 학점, off=2026 개설표에 있음, y27=1: 2027 봄 ERP 개설 목록에 있음(2026-12-09 확인. 2027 가을은 아직).
// EE20013 이산 방법론은 개설 계획이 없어 보여 모든 과목의 선수에서 뺐다(2026-12-09 사용자 결정).
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).ee = {
  id:'ee', label:'EE', color:'var(--ee)',
  offNote:'2026 개설표에 없는 과목이에요(이후 개설 확인 필요)',
  // 학기별 추가 점검. 문자열=경고, null=문제없음(기본 점검 건너뜀), undefined=기본 점검으로
  check(c,t){ if (t.key=='2027-봄') return c.y27 ? null : '2027 봄 개설 목록(ERP)에 없는 과목이에요'; },
  // 헤더에 켜고 끌 수 있는 대체 인정 규칙. map = {과목id:[대신 인정할 과목id]}
  alts:[
    {key:'altEM', label:'PH231을 EE 전기자기학 Ⅰ 대신 인정', map:{EE20004:['PH231']}},
    {key:'altPr', label:'프로그래밍기초를 EE 프로그래밍·컴퓨터시스템 개론 대신 인정', map:{EE20009:['CS10001']}},
  ],
  // 졸업요건 미터. role = 'major'(주전공) | 'second'(복수전공). m=null이면 기준 미확인
  meters(h,role){
    const CORE6=['EE20001','EE20002','EE20004','EE20009','EE20010','EE20011'];
    const req = ['EE30005','EE40005'].filter(h.has).length*3 + Math.min(3,CORE6.filter(h.has).length)*3;
    const v = h.sum(c=>c.cat=='ee');
    return role=='major' ? [{n:'EE 전공',v,m:50,s:'전필 '+req+'/15'}] : [{n:'EE 학점',v,m:null,s:'복수·부전공 기준 미확인'}];
  },
  courses:[
  {"id":"EE20001","name":"회로이론","cat":"ee","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1,"y27":1},
  {"id":"EE20002","name":"신호 및 시스템","cat":"ee","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1,"y27":1},
  {"id":"EE20004","name":"전기자기학","cat":"ee","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1,"x":"전기자기학Ⅰ","nameShow":"전기자기학 Ⅰ","y27":1},
  {"id":"EE20009","name":"프로그래밍 및 컴퓨터 시스템 개론","cat":"ee","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1,"y27":1},
  {"id":"EE30005","name":"전자설계 및 실험","cat":"ee","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":["EE20001","EE20004","EE20009","EE20002","EE30004"],"cr":3,"y27":1},
  {"id":"EE30004","name":"전자회로","cat":"ee","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["EE20001"],"cr":3,"est":1,"y27":1},
  {"id":"EE20005","name":"전자공학을 위한 자료구조 및 알고리듬","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":["EE20009"],"cr":3,"est":1},
  {"id":"EE20010","name":"확률과 기초 확률과정","cat":"ee","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1,"y27":1},
  {"id":"EE20011","name":"물리전자개론","cat":"ee","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1,"y27":1},
  {"id":"EE20013","name":"전자공학을 위한 이산 방법론","cat":"ee","kind":"전공선택","sem":[],"off":false,"pre":[],"cr":3,"est":1},
  {"id":"EE30021","name":"통신공학","cat":"ee","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["EE20002","EE20010"],"cr":3,"est":1,"y27":1},
  {"id":"EE30041","name":"전자파 및 안테나","cat":"ee","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["EE20004"],"cr":3,"est":1,"x":"전기자기학Ⅱ","y27":1},
  {"id":"EE30081","name":"제어시스템공학","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":["EE20002"],"cr":3,"est":1,"y27":1},
  {"id":"EE30091","name":"전력전자제어","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":["EE20002"],"cr":3,"est":1,"y27":1},
  {"id":"EE40032","name":"디지털신호처리","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":["EE20002"],"cr":3,"est":1,"y27":1},
  {"id":"EE40074","name":"멀티미디어개론","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":["EE20002"],"cr":3,"est":1,"y27":1},
  {"id":"EE40076","name":"시청각 인지 모델","cat":"ee","kind":"전공선택","sem":[],"off":false,"pre":["EE20002"],"cr":3,"est":1},
  {"id":"EE20014","name":"기계학습 기초와 실습","cat":"ee","kind":"전공선택","sem":[],"off":false,"pre":[],"cr":3,"est":1},
  {"id":"EE40079","name":"과학계산 및 데이터","cat":"ee","kind":"전공선택","sem":[],"off":false,"pre":["EE20009","EE20011"],"cr":3,"est":1},
  {"id":"EE30031","name":"기계학습개론","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":["EE20009","EE20010"],"cr":3,"est":1},
  {"id":"EE40077","name":"데이터베이스 및 빅데이터 시스템","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":["EE20005","EE20009"],"cr":3,"est":1,"y27":1},
  {"id":"EE40078","name":"융합적 로봇공학개론","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":["EE20002","EE30081"],"cr":3,"est":1,"y27":1},
  {"id":"EE30009","name":"전기공학을 위한 고급 프로그래밍 기술","cat":"ee","kind":"전공선택","sem":[],"off":false,"pre":["EE20009"],"cr":3,"est":1},
  {"id":"EE40005","name":"전자 디자인 랩","cat":"ee","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":["EE30005"],"cr":3},
  {"id":"EE30003","name":"디지털시스템","cat":"ee","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1,"y27":1},
  {"id":"EE30012","name":"컴퓨터구조개론","cat":"ee","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["EE20005","EE30003"],"cr":3,"est":1},
  {"id":"EE30023","name":"컴퓨터 네트워크","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":["EE20005","EE20010"],"cr":3,"est":1,"y27":1},
  {"id":"EE30026","name":"정보이론 및 부호화 개론","cat":"ee","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["EE20010","EE30021"],"cr":3,"est":1},
  {"id":"EE30042","name":"무선공학","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":["EE30041"],"cr":3,"est":1},
  {"id":"EE30062","name":"반도체소자","cat":"ee","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["EE20011"],"cr":3,"est":1,"y27":1},
  {"id":"EE30072","name":"디지털 전자회로","cat":"ee","kind":"전공선택","sem":[],"off":false,"pre":["EE30004"],"cr":3,"est":1},
  {"id":"EE40003","name":"아날로그 전자회로","cat":"ee","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["EE30004"],"cr":3,"est":1,"y27":1},
  {"id":"EE40012","name":"빅데이터 분석 개론","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":["EE20010","EE20005"],"cr":3,"est":1},
  {"id":"EE40021","name":"통신시스템","cat":"ee","kind":"전공선택","sem":[],"off":false,"pre":["EE20010","EE30021"],"cr":3,"est":1},
  {"id":"EE40024","name":"최적화개론","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":["EE20005","EE20010"],"cr":3,"est":1},
  {"id":"EE40066","name":"바이오 및 의용 전자 공학 개론","cat":"ee","kind":"전공선택","sem":[],"off":false,"pre":["EE30004"],"cr":3,"est":1},
  {"id":"EE40081","name":"지능시스템","cat":"ee","kind":"전공선택","sem":[],"off":false,"pre":["EE30081"],"cr":3,"est":1},
  {"id":"EE40069","name":"뇌, 기계, 사회","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1,"y27":1},
  {"id":"EE30024","name":"네트워크 프로그래밍","cat":"ee","kind":"전공선택","sem":[],"off":false,"pre":["EE30023"],"cr":3,"est":1},
  {"id":"EE40014","name":"임베디드시스템","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":["EE40015"],"cr":3,"est":1},
  {"id":"EE40015","name":"전자공학을 위한 운영체제 및 시스템 프로그래밍","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":["EE30012"],"cr":3,"est":1},
  {"id":"EE40025","name":"무선 통신망","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":["EE30023","EE30024"],"cr":3,"est":1},
  {"id":"EE40041","name":"광통신개론","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":["EE30042"],"cr":3,"est":1,"y27":1},
  {"id":"EE30052","name":"광공학 개론","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":["EE30042"],"cr":3,"est":1,"y27":1},
  {"id":"EE40063","name":"반도체 집적회로 기술","cat":"ee","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["EE30062"],"cr":3,"est":1,"y27":1},
  {"id":"EE40064","name":"그린에너지 전자공학","cat":"ee","kind":"전공선택","sem":[],"off":false,"pre":["EE30062"],"cr":3,"est":1},
  {"id":"EE40080","name":"양자 정보 및 컴퓨팅 기초","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"EE20015","name":"EE 커리어 설계 Ⅰ","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1,"y27":1},
  {"id":"EE20016","name":"EE 커리어 설계 Ⅱ","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"EE20017","name":"최신 소프트웨어 개발 실습","cat":"ee","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"est":1,"y27":1},
  {"id":"EE40016","name":"온디바이스 AI 개론","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"EE40035","name":"AI 융합 캡스톤 설계","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"EE40053","name":"광전자소자의 이해","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"EE40065","name":"이중집적 반도체소자","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"EE40068","name":"박막 트랜지스터","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"EE40070","name":"디스플레이공학","cat":"ee","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"EE49904","name":"전기 전자공학특강","cat":"ee","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"est":1},
  {"id":"EE_RES","name":"EE 개별연구","cat":"ee","kind":"전공선택","sem":[],"off":true,"pre":[],"cr":2,"est":1,"multi":1,"x":"개별연구"}
]
};
