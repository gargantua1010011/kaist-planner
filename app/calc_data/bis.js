// BiS(바이오및뇌공학과) 프로그램 데이터. 출처: https://bioeng.kaist.ac.kr/index.php?mid=bio_04_01_02 (개설 교과목), bio_04_01_01 (교과과정 체계·분야별 교과목), bio_04_01_03_03 (이수요건, 2023학년도 이후 입학생). 2026-12-10에 읽음. 원문: raw/bis/.
// 공개 페이지에 선수과목·화살표가 없다(과목 설명에도 선수 표기 없음). "교과과정 소개 리플릿(2024-11-14)" PDF(raw/bis/leaflet_2024-11-14.pdf)도 읽었으나 학년·학기별 권장 배치와 분야 분류뿐이라 화살표를 만들 수 없었다.
// 개설 학기는 과목표 기준. 졸업연구·세미나·개별연구는 개설 학기가 표에 없어 비워 두었다(개별연구 학점 1은 추정). 세미나는 2학점이 필요해 여러 번 놓을 수 있게(multi) 했다.
// 전공필수 4과목(14학점): 바이오공학 개론, 분자세포 생물학, 바이오공학실험 Ⅰ(4), 바이오공학실험 Ⅱ(4).
// 공과대학 CoE코드 전공선택 6학점 인정과 타 학과 과목 인정은 아직 반영하지 않았다.
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).bis = {
  id:'bis', label:'바이오뇌', color:'var(--bis)',
  notice:'바이오및뇌공학: 공개 페이지에 선수과목이 없어 화살표가 없어요. 졸업요건은 2023학년도 이후 입학생 기준이에요.',
  offNote:'과목표에 없는 과목이에요(개설 확인 필요)',
  // 2023학년도 이후 입학: 전공 44(전필 14 + 전선 30), 기초선택 9(MAS.10009·MAS.20001·MAS.20050 모두; 복수전공은 1과목 이상 3학점), 심화전공 12(BiS.300단위 이상 전공선택 중), 부전공 18(전필 14 포함), 복수전공 40(전필 14 포함), 연구 5(졸업연구 3 + 세미나 2; 복수전공은 면제)
  meters(h,role){
    const req = h.sum(c=>c.cat=='bis' && c.kind=='전공필수'), sel = h.sum(c=>c.cat=='bis' && c.kind=='전공선택');
    const b = h.sum(c=>c.grp=='bSel') + (h.has('MAS20050') ? 3 : 0);
    const bsel = {n:'기초선택',v:b,m:role=='major'?9:3,s:role=='major'?'선형대수·응용미분방정식·확률및통계 모두':'3과목 중 1과목 이상',replaces:'기초선택'};
    if (role!='major') return [{n:'BiS 복수전공',v:req+sel,m:40,s:'전필 '+req+'/14 (부전공이면 18)'}, bsel];
    const sem = h.sum(c=>c.id=='BiS93000'), grad = h.has('BiS91000') ? 3 : 0;
    return [{n:'BiS 전공',v:req+sel,m:44,s:'전필 '+req+'/14 · 전선 '+sel+'/30'}, {n:'BiS 연구',v:grad+sem,m:5,s:'졸업연구 '+(grad?'✓':'필요')+' · 세미나 '+sem+'/2'}, bsel];
  },
  courses:[
  {"id":"BiS20000","code":"BiS.20000","name":"바이오공학 개론","cat":"bis","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS22002","code":"BiS.22002","name":"분자세포 생물학","cat":"bis","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS30001","code":"BiS.30001","name":"바이오공학실험 I","cat":"bis","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":4},
  {"id":"BiS35000","code":"BiS.35000","name":"바이오공학실험 Ⅱ","cat":"bis","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":4},
  {"id":"BiS20002","code":"BiS.20002","name":"세포 생물학","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS20008","code":"BiS.20008","name":"생화학 II","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS22001","code":"BiS.22001","name":"일반 생화학","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS22003","code":"BiS.22003","name":"바이오공학의 물리적 원리","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS22005","code":"BiS.22005","name":"인체해부 생리학","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS23002","code":"BiS.23002","name":"바이오데이터 구조","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS25002","code":"BiS.25002","name":"바이오계측 기초","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS32001","code":"BiS.32001","name":"시스템 생명공학","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS32008","code":"BiS.32008","name":"뇌과학의 기본원리","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS33002","code":"BiS.33002","name":"바이오정보처리","cat":"bis","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS33005","code":"BiS.33005","name":"바이오통계 및 기계 학습","cat":"bis","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS34000","code":"BiS.34000","name":"네트워크 과학의 융합적 접근","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS35001","code":"BiS.35001","name":"바이오 신호처리","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS35002","code":"BiS.35002","name":"바이오공학의 시스템 모델링","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS35004","code":"BiS.35004","name":"바이오 전자회로","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS35005","code":"BiS.35005","name":"디지털 시스템 실험 및 바이오 응용","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS37001","code":"BiS.37001","name":"바이오 유체 공학","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS37002","code":"BiS.37002","name":"바이오 운동 역학","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS37007","code":"BiS.37007","name":"생체 역학","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS49900","code":"BiS.49900","name":"바이오 및 뇌공학 특론","cat":"bis","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS49901","code":"BiS.49901","name":"바이오 및 뇌공학 특론(1)","cat":"bis","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":1},
  {"id":"BiS49902","code":"BiS.49902","name":"바이오 및 뇌공학 특론(2)","cat":"bis","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":2},
  {"id":"BiS41000","code":"BiS.41000","name":"바이오공학 프로젝트","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS41001","code":"BiS.41001","name":"과학 커뮤니케이션과 리더십","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS42003","code":"BiS.42003","name":"분자 생물학","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS42004","code":"BiS.42004","name":"바이오 소재를 위한 기기 분석","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS42005","code":"BiS.42005","name":"생명공학 실험","cat":"bis","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS42006","code":"BiS.42006","name":"신경공학 원리","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS42007","code":"BiS.42007","name":"계산신경과학","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS42008","code":"BiS.42008","name":"임상신경과학개론","cat":"bis","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS42009","code":"BiS.42009","name":"뇌기반 기계지능","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS43007","code":"BiS.43007","name":"바이오데이터 공학","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS43008","code":"BiS.43008","name":"바이오 정보학","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS42010","code":"BiS.42010","name":"인지 신경과학","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS45002","code":"BiS.45002","name":"바이오 의료영상","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS45003","code":"BiS.45003","name":"생체 계측기기설계","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS45006","code":"BiS.45006","name":"뇌영상 방법론","cat":"bis","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS47000","code":"BiS.47000","name":"바이오 나노 공학","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS47001","code":"BiS.47001","name":"생체모사시스템","cat":"bis","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BiS47002","code":"BiS.47002","name":"마이크로 열 및 물질 전달","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS47003","code":"BiS.47003","name":"바이오 나노 실험","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS48001","code":"BiS.48001","name":"바이오 의료 응용 집단지성","cat":"bis","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BiS91000","code":"BiS.91000","name":"졸업연구","cat":"bis","kind":"연구","sem":[],"off":true,"pre":[],"cr":3},
  {"id":"BiS93000","code":"BiS.93000","name":"세미나","cat":"bis","kind":"연구","sem":[],"off":true,"pre":[],"cr":1,"multi":1},
  {"id":"BiS91100","code":"BiS.91100","name":"개별연구","cat":"bis","kind":"연구","sem":[],"off":true,"pre":[],"cr":1,"est":1}
  ]
};
