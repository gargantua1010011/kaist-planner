// 사용: node tools/erp_check27.js — 2027 봄에 실제 개설된 과목이 계산기 데이터와 맞는지 대조
const fs=require('fs');global.window={};
for(const f of fs.readdirSync('app/calc_data')) if(f.endsWith('.js')&&f!='my_plan.js') eval(fs.readFileSync('app/calc_data/'+f,'utf8'));
const E27=Object.fromEntries(JSON.parse(fs.readFileSync('raw/erp/courses_2027_spring.json','utf8')).map(c=>[c.code,c]));
const calc={};for(const [p,d] of Object.entries(window.CALC_PROGRAMS))for(const c of d.courses)if(c.code)(calc[c.code]??=[]).push([p,c]);
const r={matched:0,notSpringInCalc:[],notInCalc:[],crDiff:[]};
for(const [code,e] of Object.entries(E27)){ const hit=calc[code];
  if(!hit){r.notInCalc.push(code+' '+e.name+' ('+e.dept+')');continue}
  r.matched++;
  for(const [p,c] of hit){ if(c.sem.length&&!c.sem.includes('봄')) r.notSpringInCalc.push(p+':'+code+' '+c.name+' 계산기['+c.sem.join('·')+']'); const cr=+e.hrs.split(':').pop(); if(cr!=c.cr) r.crDiff.push(p+':'+code+' '+c.cr+'→'+cr); }}
console.log(JSON.stringify(r,null,1));
