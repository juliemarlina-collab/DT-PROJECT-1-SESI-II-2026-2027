const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../js/core/script.js'),'utf8');
const map=new Map([['dtstudio.v1',JSON.stringify({group:'Team A',sup:'Dr Ali',m1:'Aina',user:'User A',mx:{1:{x:2,y:3}},pi_sol:'Manual pitch'})]]);
let fail=false;const ls={getItem:k=>map.has(k)?map.get(k):null,setItem:(k,v)=>{if(fail)throw Error('Quota');map.set(k,String(v))},removeItem:k=>map.delete(k)};
const doc={getElementById:()=>null,querySelector:()=>null,querySelectorAll:()=>[],addEventListener:()=>{},createElement:()=>({setAttribute(){},style:{}}),body:{prepend(){}}};
function tab(){const c={window:{},document:doc,localStorage:ls,location:{pathname:'/index.html'},console};vm.createContext(c);vm.runInContext(src.replace('/* language */','window.__test={save:save,set:(k,v)=>{S[k]=v},reload:reloadSaved};\n/* language */'),c);return c.window;}
const a=tab(),b=tab();assert.equal(a.DT_DATA.visualScope(),'Team A');
a.__test.set('group','Team A revised');assert(a.__test.save());b.__test.set('context','Cafeteria');assert(b.__test.save());
let d=JSON.parse(ls.getItem('dtstudio.v1'));assert.equal(d.group,'Team A revised');assert.equal(d.context,'Cafeteria');assert.equal(d.m1,'Aina');assert.equal(d.pi_sol,'Manual pitch');assert.equal(tab().DT_DATA.visualScope(),'Team A');
const c=tab(),e=tab();c.__test.set('mx',{1:{x:8,y:3}});assert(c.__test.save());e.__test.set('mx',{1:{x:2,y:3},2:{x:4,y:5}});assert(e.__test.save());d=JSON.parse(ls.getItem('dtstudio.v1'));assert.equal(d.mx[1].x,8);assert.equal(d.mx[2].x,4);
const f=tab();f.__test.set('user','');assert(f.__test.save());assert.equal(JSON.parse(ls.getItem('dtstudio.v1')).user,'');
const before=ls.getItem('dtstudio.v1');fail=true;f.__test.set('context','Not yet saved');assert.equal(f.__test.save(),false);fail=false;assert.equal(ls.getItem('dtstudio.v1'),before);assert(f.__test.save());assert.equal(JSON.parse(ls.getItem('dtstudio.v1')).context,'Not yet saved');
ls.setItem('dtstudio.visual.scope','new-workspace');assert.equal(f.__test.save(),false);assert.throws(()=>f.DT_DATA.assertWorkspace());
ls.setItem('dtstudio.v1','{broken');const g=tab();g.__test.set('group','Should not overwrite');assert.equal(g.__test.save(),false);assert.equal(ls.getItem('dtstudio.v1'),'{broken');
console.log('PASS: existing schema, stale-tab merge, nested matrix merge, explicit clearing, storage failure/retry, stable visual scope, changed workspace guard, malformed storage protection');
