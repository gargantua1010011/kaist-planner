// BS(생명과학과) 프로그램 데이터. 출처: https://bio.kaist.ac.kr/index.do?menuSeq=3356 (교과과정: 과목·강:실:학·개설학기), menuSeq=3357 (이수요건, 2024학년도 이후 입학 학사과정용). 2026-12-10에 읽음. 원문 저장본: raw/bio/.
// 선수과목은 학과 공개 페이지에 없다. "수강트리"(menuSeq=3648, raw/bio/tree_v12_2026.2.pdf)는 심화분야×학년 지도라 화살표는 일반생물학→생명의 다양성→분자생물학 한 줄뿐이고 rec로 넣었다.
// 수강트리 v2026.2의 개설 학기(S/F, "변경가능")가 학과 페이지와 다른 4과목(BS.40054·30058·40052·40056)은 두 학기 모두 허용했다. 트리에만 있는 BS.40053 생리학은 학점 3(추정)으로 추가했다.
// BS.10020 일반생물학(기초필수)은 common.js에 있다. 과목표의 ◎는 학사·대학원 상호인정 과목이라는 뜻이라 넣지 않았다. 특강(BS.49901~49906)은 개설 학기가 비어 있다.
// 2024학년도 이후 전공필수 6과목(18학점): 분자생물학, 생화학, 생명공학개론, 생화학실험, 세포생물학, 세포생물학실험.
// 전공선택으로 인정되는 타 학과 과목(화학과 CH.20021·CH.20022·CH.20051·CH.30021, 바이오및뇌공학과 BiS.33005·BiS.43008)은 아직 반영하지 않았다(raw/bio/notes.md).
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).bs = {
  id:'bs', label:'생명과학', color:'var(--bs)',
  notice:'생명과학: 공식 선수과목이 없어요. 수강트리는 분야별 지도라 화살표가 거의 없어요. 졸업요건은 2024학년도 이후 입학생 기준이에요.',
  offNote:'공개 목록에 없는 과목이에요(개설 확인 필요)',
  // 2024학년도 이후 입학: 전공 42(전필 18 + 전선 24), 기초선택(학과 지정) BS.10022 생명의 다양성 포함 9학점(복수전공 6), 심화전공 12, 부전공 21(전필 12), 복수전공 40, 연구 3(졸업연구 필수, 개별연구 1학점 이상, 세미나 2학점 이내)
  meters(h,role){
    const req = h.sum(c=>c.cat=='bs' && c.kind=='전공필수'), sel = h.sum(c=>c.cat=='bs' && c.kind=='전공선택');
    const dv = h.has('BS10022'), b = h.sum(c=>c.grp=='bSel') + (dv ? 3 : 0);
    const bsel = {n:'기초선택',v:b,m:role=='major'?9:6,s:dv?'생명의 다양성 포함':'생명의 다양성(BS.10022) 필요',replaces:'기초선택'};
    return role=='major'
      ? [{n:'BS 전공',v:req+sel,m:42,s:'전필 '+req+'/18 · 전선 '+sel+'/24'}, {n:'BS 연구',v:h.sum(c=>c.id=='BS91000'),m:3,s:h.has('BS91000')?'졸업연구 ✓':'졸업연구 필요'}, bsel]
      : [{n:'BS 복수전공',v:req+sel,m:40,s:'전필 '+req+'/18 (부전공이면 21, 전필 12)'}, bsel];
  },
  courses:[
  {"id":"BS10022","code":"BS.10022","name":"생명의 다양성","cat":"bs","kind":"기초선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["BS10020"]},
  {"id":"BS20000","code":"BS.20000","name":"생화학실험","cat":"bs","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS20002","code":"BS.20002","name":"세포생물학","cat":"bs","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS20005","code":"BS.20005","name":"생화학","cat":"bs","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS20009","code":"BS.20009","name":"분자생물학","cat":"bs","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["BS10022"]},
  {"id":"BS20023","code":"BS.20023","name":"생명공학개론","cat":"bs","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS30019","code":"BS.30019","name":"세포생물학실험","cat":"bs","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS20008","code":"BS.20008","name":"대사의 이해를 통한 신약개발","cat":"bs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS20032","code":"BS.20032","name":"미생물학","cat":"bs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS30007","code":"BS.30007","name":"생물리화학","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS30010","code":"BS.30010","name":"유전체분자생물학","cat":"bs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS30011","code":"BS.30011","name":"동물다양성","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS30012","code":"BS.30012","name":"진화학","cat":"bs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS30015","code":"BS.30015","name":"유전학","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS30016","code":"BS.30016","name":"후성유전학 개론","cat":"bs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS30018","code":"BS.30018","name":"발생생물학","cat":"bs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS30022","code":"BS.30022","name":"세포 및 생명공학기술","cat":"bs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"BS30026","code":"BS.30026","name":"생명공학실험","cat":"bs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS30042","code":"BS.30042","name":"효소학","cat":"bs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS30046","code":"BS.30046","name":"동물행동학","cat":"bs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS30055","code":"BS.30055","name":"약리학","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS30057","code":"BS.30057","name":"신경생물학I","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS30058","code":"BS.30058","name":"식물학","cat":"bs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS30067","code":"BS.30067","name":"생체분자 화학","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS40013","code":"BS.40013","name":"유전학 및 발생학 실험","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS40014","code":"BS.40014","name":"생태학","cat":"bs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"BS40015","code":"BS.40015","name":"유전체학","cat":"bs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS40016","code":"BS.40016","name":"분자유전학기법","cat":"bs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"either":1},
  {"id":"BS40017","code":"BS.40017","name":"환경진화생물학","cat":"bs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS40019","code":"BS.40019","name":"뉴로인바이오 실험","cat":"bs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS40031","code":"BS.40031","name":"바이러스학","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS40033","code":"BS.40033","name":"분자생물학특론","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS40035","code":"BS.40035","name":"바이오이미징","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS40042","code":"BS.40042","name":"줄기세포학","cat":"bs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS40050","code":"BS.40050","name":"신경생물학II","cat":"bs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS40052","code":"BS.40052","name":"면역학","cat":"bs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS40054","code":"BS.40054","name":"구조생물학 개론","cat":"bs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS40056","code":"BS.40056","name":"행동생리학","cat":"bs","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS40058","code":"BS.40058","name":"합성 생물학","cat":"bs","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"BS40065","code":"BS.40065","name":"나노바이오학","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS40067","code":"BS.40067","name":"생체재료학","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS40069","code":"BS.40069","name":"과학적 의사소통","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3},
  {"id":"BS49901","code":"BS.49901","name":"생명과학특강I","cat":"bs","kind":"전공선택","sem":[],"off":true,"pre":[],"cr":1},
  {"id":"BS49902","code":"BS.49902","name":"생명과학특강II","cat":"bs","kind":"전공선택","sem":[],"off":true,"pre":[],"cr":2},
  {"id":"BS49903","code":"BS.49903","name":"생명과학특강III","cat":"bs","kind":"전공선택","sem":[],"off":true,"pre":[],"cr":3},
  {"id":"BS49904","code":"BS.49904","name":"생명과학특강IV","cat":"bs","kind":"전공선택","sem":[],"off":true,"pre":[],"cr":3},
  {"id":"BS49905","code":"BS.49905","name":"생명과학특강Ⅴ","cat":"bs","kind":"전공선택","sem":[],"off":true,"pre":[],"cr":3},
  {"id":"BS49906","code":"BS.49906","name":"생명과학특강VI","cat":"bs","kind":"전공선택","sem":[],"off":true,"pre":[],"cr":3},
  {"id":"BS91000","code":"BS.91000","name":"졸업연구","cat":"bs","kind":"연구","sem":[],"off":true,"pre":[],"cr":3},
  {"id":"BS93000","code":"BS.93000","name":"세미나","cat":"bs","kind":"연구","sem":[],"off":true,"pre":[],"cr":1},
  {"id":"BS40053","code":"BS.40053","name":"생리학","cat":"bs","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"est":1}
  ]
};
