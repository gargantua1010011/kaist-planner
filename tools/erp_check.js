// 사용: node tools/erp_check.js — calc_data 과목을 raw/erp/courses_2026_{fall,spring}.json 과 대조. 학기는 2026 기준(해마다 다를 수 있음).
const fs=require('fs');global.window={};
for(const f of fs.readdirSync('app/calc_data')) if(f.endsWith('.js')&&f!='my_plan.js') eval(fs.readFileSync('app/calc_data/'+f,'utf8'));
const L=n=>Object.fromEntries(JSON.parse(fs.readFileSync('raw/erp/'+n,'utf8')).map(c=>[c.code,c]));
const F=L('courses_2026_fall.json'),S=L('courses_2026_spring.json');
const out={};
for(const [p,d] of Object.entries(window.CALC_PROGRAMS)){
  const r={notOffered2026:[],semDiff:[],crDiff:[],total:0};
  for(const c of d.courses){ if(!c.code)continue; r.total++;
    const f=F[c.code],s=S[c.code],e=f||s;
    const real=[s?'봄':null,f?'가을':null].filter(Boolean);
    if(!e){ r.notOffered2026.push(c.code+' '+c.name+' ['+c.sem.join('·')+']'); continue; }
    const cr=+e.hrs.split(':').pop(); if(cr!=c.cr) r.crDiff.push(c.code+' 계산기'+c.cr+' ERP'+cr);
    if(c.sem.length&&!c.either&&c.sem.join()!=real.join()) r.semDiff.push(c.code+' '+c.name+' 계산기['+c.sem.join('·')+'] ERP['+real.join('·')+']');
  }
  out[p]=r;
}
console.log(JSON.stringify(out,null,1));
