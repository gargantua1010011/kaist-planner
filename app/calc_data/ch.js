// CH(화학과) 프로그램 데이터. 출처: https://chem.kaist.ac.kr/curriculum_ (교과과정: 과목·강:실:학·선수과목 3건), /requirement (이수요건 PDF: 2025학년도 이후 입학 학사과정용 · 2025-11 업데이트판), /public/images/sub/sub03/subject/running/tree-0N.svg (교과과정 트리). 2026-12-10에 읽음. 원문은 raw/chem/.
// pre = 교과과정 페이지 설명에 적힌 선수과목(유기화학Ⅱ←Ⅰ, 생화학Ⅱ←Ⅰ, 화학생물학개론←CH381=생화학Ⅰ). rec = 교과과정 트리의 화살표(권장 순서; 실선·점선 구분 없이 모두 rec).
// sem = 트리 상자의 S/F/S·F 표기. 트리에 없는 과목(고급화학실험, 현대화학특강Ⅰ 등)은 sem 비움. 50000단위(학사·대학원 상호인정) 과목은 뺐다.
// 트리 해석이 애매한 화살표(유기화학Ⅱ→물리화학Ⅲ로 보이는 붉은 선, 생유기화학 위쪽 화살표)는 넣지 않았다(raw/chem/notes.md).
// 전공필수 9과목 24학점 = 2012학년도 이후 입학 이수요건의 과목(물리화학 Ⅰ·Ⅱ, 유기화학 Ⅰ·Ⅱ, 무기화학 Ⅰ, 화학전공실험 Ⅰ·Ⅱ·Ⅲ, 분석화학개론).
// 형식 설명은 calc_data/README.md
(window.CALC_PROGRAMS ||= {}).ch = {
  id:'ch', label:'화학', color:'var(--ch)',
  notice:'화학: 점선 화살표는 학과 교과과정 트리(권장 순서)예요. 공식 선수는 3건뿐이에요. 졸업요건은 2025학년도 이후 입학생 기준이에요.',
  offNote:'트리에 개설 학기가 없는 과목이에요(개설 확인 필요)',
  // 2025학년도 이후 입학: 전공 42(전필 24 + 전선 18), 심화전공 12(무기화학Ⅱ·생화학Ⅰ 포함), 기초선택 9(일반화학Ⅱ 포함; 복수전공 6), 부전공 21(전필 12), 복수전공 40(전필 24)
  // 연구: 졸업연구 3 필수, LRP·학부콜로퀴움 필수(복수전공 이수자도), 개별연구·LRP·학부콜로퀴움은 합쳐 4학점까지 전공선택으로 인정
  meters(h,role){
    const req = h.sum(c=>c.cat=='ch' && c.kind=='전공필수');
    const aux = Math.min(4, h.sum(c=>['CH91100','CH91101','CH93000'].includes(c.id)));
    const sel = h.sum(c=>c.cat=='ch' && c.kind=='전공선택') + aux;
    const g2 = h.has('CH10003'), b = h.sum(c=>c.grp=='bSel') + (g2 ? 3 : 0);
    const bsel = {n:'기초선택',v:b,m:role=='major'?9:6,s:g2?'일반화학Ⅱ 포함':'일반화학Ⅱ(CH.10003) 필요',replaces:'기초선택'};
    const res = (h.has('CH91000')?'졸업연구 ✓':'졸업연구 필요')+(h.has('CH91101')?' · LRP ✓':' · LRP 필요')+(h.has('CH93000')?' · 콜로퀴움 ✓':' · 콜로퀴움 필요');
    return role=='major'
      ? [{n:'CH 전공',v:req+sel,m:42,s:'전필 '+req+'/24 · 전선 '+sel+'/18'}, {n:'CH 연구',v:h.sum(c=>c.id=='CH91000'),m:3,s:res}, bsel]
      : [{n:'CH 복수전공',v:req+sel,m:40,s:'전필 '+req+'/24 (부전공이면 21, 전필 12)'}, bsel];
  },
  courses:[
  {"id":"CH10003","code":"CH.10003","name":"일반화학 II","cat":"ch","kind":"기초선택","sem":["가을"],"off":true,"pre":[],"cr":3},
  {"id":"CH10004","code":"CH.10004","name":"일반화학실험 II","cat":"ch","kind":"기초선택","sem":[],"off":true,"pre":[],"cr":1,"est":0},
  {"id":"CH20011","code":"CH.20011","name":"물리화학 I","cat":"ch","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["CH10003"]},
  {"id":"CH20012","code":"CH.20012","name":"물리화학 II","cat":"ch","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["CH20011"]},
  {"id":"CH20021","code":"CH.20021","name":"유기화학 I","cat":"ch","kind":"전공필수","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH10003"]},
  {"id":"CH20022","code":"CH.20022","name":"유기화학 II","cat":"ch","kind":"전공필수","sem":["가을"],"off":true,"pre":["CH20021"],"cr":3,"rec":["CH20021"]},
  {"id":"CH20051","code":"CH.20051","name":"분석화학개론","cat":"ch","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["CH10003"]},
  {"id":"CH20071","code":"CH.20071","name":"화학전공실험 I","cat":"ch","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":2},
  {"id":"CH30011","code":"CH.30011","name":"물리화학 III","cat":"ch","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["CH20012"]},
  {"id":"CH30021","code":"CH.30021","name":"생유기화학","cat":"ch","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["CH20022"]},
  {"id":"CH30022","code":"CH.30022","name":"물리유기화학","cat":"ch","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["CH20022"]},
  {"id":"CH30031","code":"CH.30031","name":"무기화학I","cat":"ch","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["CH10003"]},
  {"id":"CH30032","code":"CH.30032","name":"무기화학 II","cat":"ch","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["CH30031"]},
  {"id":"CH30041","code":"CH.30041","name":"생화학 I","cat":"ch","kind":"전공선택","sem":["봄"],"off":true,"pre":[],"cr":3,"rec":["CH10003"]},
  {"id":"CH30042","code":"CH.30042","name":"생화학 II","cat":"ch","kind":"전공선택","sem":["가을"],"off":true,"pre":["CH30041"],"cr":3,"rec":["CH30041"]},
  {"id":"CH30071","code":"CH.30071","name":"화학전공실험 II","cat":"ch","kind":"전공필수","sem":["봄"],"off":true,"pre":[],"cr":2,"rec":["CH20071"]},
  {"id":"CH30072","code":"CH.30072","name":"화학전공실험 III","cat":"ch","kind":"전공필수","sem":["가을"],"off":true,"pre":[],"cr":2,"rec":["CH30071"]},
  {"id":"CH40011","code":"CH.40011","name":"분자분광학개론","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH20011","CH20051"]},
  {"id":"CH40012","code":"CH.40012","name":"화학반응동력학","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH30011"]},
  {"id":"CH40013","code":"CH.40013","name":"계산화학","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH20011","CH20012"]},
  {"id":"CH40014","code":"CH.40014","name":"고체화학개론","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH10003","CH30011","CH30032"]},
  {"id":"CH40015","code":"CH.40015","name":"인공지능 화학","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH20011","CH20012","CH40013"]},
  {"id":"CH40021","code":"CH.40021","name":"유기분자 구조의 분석과 이해","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH20022"]},
  {"id":"CH40022","code":"CH.40022","name":"유기반응 및 합성 화학","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH20022"]},
  {"id":"CH40023","code":"CH.40023","name":"유기금속 화학 개론","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH20022","CH30022","CH30032"]},
  {"id":"CH40031","code":"CH.40031","name":"무기반응 및 분석","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH30032"]},
  {"id":"CH40041","code":"CH.40041","name":"화학생물학개론","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":["CH30041"],"cr":3,"rec":["CH30042"]},
  {"id":"CH40044","code":"CH.40044","name":"생체분자분석개론","cat":"ch","kind":"전공선택","sem":["가을"],"off":true,"pre":[],"cr":3,"rec":["CH30042"]},
  {"id":"CH40051","code":"CH.40051","name":"전기화학분석","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH20051","CH10003","CH30011","CH30032"]},
  {"id":"CH40061","code":"CH.40061","name":"고분자화학개론","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH10003"]},
  {"id":"CH40071","code":"CH.40071","name":"화학 원어논문 작성 및 발표","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3},
  {"id":"CH40072","code":"CH.40072","name":"고급화학실험","cat":"ch","kind":"전공선택","sem":[],"off":true,"pre":[],"cr":2},
  {"id":"CH40081","code":"CH.40081","name":"나노화학개론","cat":"ch","kind":"전공선택","sem":["봄","가을"],"off":true,"pre":[],"cr":3,"rec":["CH10003","CH30011","CH30032"]},
  {"id":"CH49980","code":"CH.49980","name":"현대화학특강I","cat":"ch","kind":"전공선택","sem":[],"off":true,"pre":[],"cr":3},
  {"id":"CH91000","code":"CH.91000","name":"졸업연구","cat":"ch","kind":"연구","sem":[],"off":true,"pre":[],"cr":3},
  {"id":"CH91100","code":"CH.91100","name":"개별연구","cat":"ch","kind":"연구","sem":[],"off":true,"pre":[],"cr":1},
  {"id":"CH91101","code":"CH.91101","name":"LRP","cat":"ch","kind":"연구","sem":["봄","가을"],"off":true,"pre":[],"cr":1},
  {"id":"CH93000","code":"CH.93000","name":"학부 콜로퀴움","cat":"ch","kind":"연구","sem":["봄"],"off":true,"pre":[],"cr":1}
  ]
};
