// 공통 데이터: 기초·교양 과목과 학부 공통 졸업요건. 학과와 상관없이 쓴다.
// 주의: 아래 기초·교양 학점 기준은 EE 주전공 기준으로 확인한 값이에요. 다른 학과는 확인 전이라 "공통 기준(미확인)"으로 표시해요.
window.CALC_COMMON = {
  maxCr: 24,          // 한 학기 최대 학점
  gradTotal: 138,     // 졸업 학점
  meters(h,ctx={}){
    return [
      {n:'졸업 학점',v:h.sum(()=>true),m:138},
      {n:'기초필수',v:h.sum(c=>c.grp=='bReq'),m:23},
      {n:'기초선택',v:h.sum(c=>c.grp=='bSel'),m:ctx.double?3:9},
      {n:'인문사회',v:h.sum(c=>c.grp=='hss'),m:ctx.double?12:21,s:h.any(c=>c.core)?'핵심 포함':'핵심 1과목 필요'},
      {n:'교양필수',v:h.sum(c=>c.grp=='lib'),m:7,s:'영어 4 + 논술 3'},
    ];
  },
basic: [
  // id, 이름, 분류(basic/hss/free), 구분, 학점, 기초필수 여부, 복수 배치 가능(multi)
  {id:'PH10041',name:'일반물리학Ⅰ',cat:'basic',kind:'기초필수',cr:3,grp:'bReq'},
  {id:'PH10042',name:'일반물리학Ⅱ',cat:'basic',kind:'기초필수',cr:3,grp:'bReq',code:'PH.10042'},
  {id:'PH10043',name:'일반물리학실험Ⅰ',cat:'basic',kind:'기초필수',cr:1,grp:'bReq'},
  {id:'BS10020',name:'일반생물학',cat:'basic',kind:'기초필수',cr:3,grp:'bReq',code:'BS.10020'},
  {id:'MAS10001',name:'미적분학Ⅰ',cat:'basic',kind:'기초필수',cr:3,grp:'bReq'},
  {id:'MAS10002',name:'미적분학Ⅱ',cat:'basic',kind:'기초필수',cr:3,grp:'bReq',code:'MAS.10002'},
  {id:'CH10001',name:'일반화학Ⅰ',cat:'basic',kind:'기초필수',cr:3,grp:'bReq'},
  {id:'CH10002',name:'일반화학실험Ⅰ',cat:'basic',kind:'기초필수',cr:1,grp:'bReq'},
  {id:'CS10001',name:'프로그래밍기초',cat:'basic',kind:'기초필수',cr:3,grp:'bReq',code:'CS.10001'},
  {id:'MAS10009',name:'선형대수학개론',cat:'basic',kind:'기초선택',cr:3,grp:'bSel',code:'MAS.10009'},
  {id:'MAS20001',name:'응용미분방정식',cat:'basic',kind:'기초선택',cr:3,grp:'bSel',code:'MAS.20001'},
  {id:'MAS20002',name:'응용해석학',cat:'basic',kind:'기초선택',cr:3,grp:'bSel',code:'MAS.20002'},
  {id:'ENG1',name:'English Presentation & Discussion',cat:'basic',kind:'교양필수',cr:1,grp:'lib'},
  {id:'ENG2',name:'Advanced English Listening',cat:'basic',kind:'교양필수',cr:1,grp:'lib'},
  {id:'ENG3',name:'Advanced English Reading',cat:'basic',kind:'교양필수',cr:1,grp:'lib'},
  {id:'ENG4',name:'Advanced English Writing',cat:'basic',kind:'교양필수',cr:1,grp:'lib'},
  {id:'ESSAY',name:'논술',cat:'basic',kind:'교양필수',cr:3,grp:'lib'},
  {id:'HSS_CORE',name:'인문사회선택(핵심)',cat:'hss',kind:'인문사회',cr:3,grp:'hss',core:1,multi:1},
  {id:'HSS',name:'인문사회선택',cat:'hss',kind:'인문사회',cr:3,grp:'hss',multi:1},
  {id:'FREE',name:'자유선택',cat:'free',kind:'자유선택',cr:3,grp:'free',multi:1}
  ]
};
