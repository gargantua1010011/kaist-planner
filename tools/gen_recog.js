// 사용: node tools/gen_recog.js — 학과별 타 학과 전공선택 인정 규칙으로 app/calc_data/recog.js 를 만든다. 과목 이름·학점·학기는 ERP json(raw/erp)에서, 없으면 calc_data의 같은 코드 과목에서 가져온다.
const fs=require('fs');global.window={};
for(const f of fs.readdirSync('app/calc_data')) if(f.endsWith('.js')&&!['my_plan.js','recog.js','equiv.js'].includes(f)) eval(fs.readFileSync('app/calc_data/'+f,'utf8'));
const erp={};for(const n of ['fall_2026','spring_2026','spring_2027']){const[s,y]=n.split('_');for(const c of JSON.parse(fs.readFileSync(`raw/erp/courses_${y}_${s}.json`,'utf8'))){const e=erp[c.code]||={name:c.name,hrs:c.hrs,sem:new Set()};e.sem.add(c.sem=='봄학기'?'봄':'가을');}}
const calc={};for(const d of Object.values(window.CALC_PROGRAMS))for(const c of d.courses)if(c.code&&!calc[c.code])calc[c.code]=c;
const COE='CoE.49901';
// 출처는 각 학과의 이수요건 페이지(raw/<학과>/ 원문, 2026-12-10에 읽음). cap은 학점.
const RULES={
  me:{coe:3,note:'공과대학(CoE코드) 전공선택은 3학점까지 전공선택으로 인정하고 타 학과 전공과목은 불인정해요(2021학년도 이후 입학).'},
  ae:{coe:3,note:'공과대학 개설 전공선택(CoE49901)은 3학점까지 전공선택으로 인정해요.'},
  ce:{coe:6,list:['ME.20003','ME.20007','ME.20021','ME.20031','ME.30001','ME.30011','ME.30030','ME.30051','ME.30061','ME.40011','ME.40053','ME.40060','IE.20032','IE.20041','IE.30031','IE.30063','EE.30081','NQE.20081','ID.20019','BS.20002','BS.20005','BS.20009','BS.40014','CH.20011','CH.20021','CH.20031','CH.20051'],listCap:9,note:'타 학과 인정 과목은 9학점 이내, 공과대학 CoE코드 전공선택은 6학점까지 전공선택으로 인정해요(심화전공은 인정과목 6학점 이내).'},
  bis:{coe:6,note:'공과대학 CoE코드 전공선택은 6학점까지 전공선택으로 인정해요.'},
  ms:{coe:6,note:'공과대학 CoE코드 전공선택은 2과목까지 전공선택으로 인정해요(여기서는 6학점으로 셈).'},
  nq:{coe:3,note:'공과대학 CoE코드 전공선택은 3학점까지 전공선택으로 인정해요.'},
  sse:{coe:3,note:'공과대학 CoE코드 전공선택은 3학점까지 전공선택으로 인정해요.'},
  ma:{list:['PH.20021','PH.30001','ME.20021','ME.20031','IE.30031','IE.30042','EE.20002','EE.20004','PH.20031','EE.30021','CS.20006','CS.30000'],listCap:9,note:'타 학과 전공과목(고전역학Ⅰ·양자역학Ⅰ·유체역학·고체역학·OR·회귀분석 및 실험설계·신호 및 시스템·전기자기학·통신공학·데이터구조·알고리즘 개론 등)은 9학점까지 전공으로 인정해요. 수리물리학Ⅱ(PH212)·공학통계 Ⅱ(IE341)는 현재 개설 목록에 없어 빠졌어요.'},
  ie:{coe:3,note:'공과대학 CoE코드 전공선택은 3학점까지 전공선택으로 인정해요. 학과 지정 타 학과 과목(6학점까지)은 목록을 못 구해 넣지 못했어요.'},
  id:{coe:3,note:'공과대학 CoE코드 전공선택은 1과목(3학점)만 전공선택으로 인정해요.'},
  cs:{coe:6,subs:['EE.30012','MAS.20075'],note:'공과대학 CoE코드 전공선택은 6학점까지 인정해요. 전공필수 전산기조직(CS.30101)은 EE.30012 컴퓨터구조개론으로, 이산구조(CS.20004)는 MAS.20075 이산수학으로 대체할 수 있어요(대체 과목은 "[대체]"로 보이고 전공필수로 세요).'},
  bs:{list:['CH.20021','CH.20022','CH.20051','CH.30021','BiS.33005','BiS.43008'],listCap:null,note:'화학과 4과목(CH.20021·20022·20051·30021)과 BiS.33005·BiS.43008은 전공선택으로 인정해요.'},
};
const miss=[];
const mk=(pid,code,recog,kind,tag)=>{const e=erp[code],c=calc[code]; if(!e&&!c){miss.push(pid+' '+code);return null}
  const name=e?e.name:c.name, cr=e?+e.hrs.split(':').pop():c.cr;
  const sem=e?['봄','가을'].filter(x=>e.sem.has(x)):c.sem;
  const o={id:'RC_'+pid+'_'+code.replace('.',''),code,name:(code==COE?'스마트 융합특강 (공과대학 CoE)':(tag||'[타과] ')+name),cat:pid,kind:kind||'전공선택',sem,off:true,pre:[],cr,est:e?0:1,recog};
  if(code==COE){o.multi=1;o.sem=['봄','가을'];} return o;};
const out={};
for(const[pid,r]of Object.entries(RULES)){const courses=[],caps={};
  if(r.coe!=null){courses.push(mk(pid,COE,'coe'));caps.coe=r.coe;}
  if(r.subs){for(const k of r.subs){const o=mk(pid,k,'sub','전공필수','[대체] ');if(o)courses.push(o);}}
  if(r.list){for(const k of r.list){const o=mk(pid,k,'other');if(o)courses.push(o);} if(r.listCap!=null)caps.other=r.listCap;}
  out[pid]={caps,note:r.note,courses:courses.filter(Boolean)};}
const hdr=`// 학과별 타 학과 과목 전공선택 인정. 출처: 각 학과 이수요건 페이지(원문 raw/<학과>/, 2026-12-10에 읽음). 이름·학점·학기는 ERP 개설 목록(raw/erp/) 기준.
// 만드는 법: node tools/gen_recog.js. 엔진은 이 과목들을 해당 학과 과목 목록에 합치고, recog 묶음별 cap(학점)까지만 학과 전공 미터에 센다. 졸업학점 합계에는 전부 센다.
// 'coe' = 공과대학 개설 CoE코드 전공선택, 'other' = 타 학과 인정 목록.
window.CALC_RECOG = `;
fs.writeFileSync('app/calc_data/recog.js',hdr+JSON.stringify(out,null,1).replace(/\n {3,}/g,' ').replace(/\n {2}\}/g,' }')+';\n');
console.log(Object.fromEntries(Object.entries(out).map(([k,v])=>[k,v.courses.length])),'없는 코드',miss);
