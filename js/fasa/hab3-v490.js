/* SMART DT STUDIO V4.9.0 / Stage 2. Shared Hab 3x3 routing over the ORIGINAL learning DOM.
 * No answer fields are copied, generated or deleted. Navigation never sets completion. */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const T=(ms,en)=>`<span lang="ms">${ms}</span><span lang="en">${en}</span>`;
const groups=[['Belajar','Learn'],['Panduan','Guide'],['Hasil','Outcome']];
const slots=[
 ['Konsep','Concept','Fahami konsep asal aktiviti.','Understand the original activity concept.'],
 ['Contoh','Example','Teliti contoh asal sebelum membuat tugasan sendiri.','Study the original example before doing your own task.'],
 ['Kes MakCik Aminah','MakCik Aminah case','Rujuk kajian kes asal bagi fasa ini.','Refer to the original case study for this phase.'],
 ['Langkah','Steps','Ikut arahan dan gunakan templat asal.','Follow the original instructions and template.'],
 ['Prompt AI','AI prompt','Gunakan prompt jika perlu; semak dengan bukti sebenar.','Use the prompt if needed; verify it against real evidence.'],
 ['Semakan','Checklist','Semak kriteria dan hasil aktiviti.','Check the original activity criteria and outcomes.'],
 ['Jawapan','Responses','Isi atau sunting jawapan dalam medan asal.','Complete or edit the original response fields.'],
 ['Bukti','Evidence','Gunakan bukti, lakaran atau pautan yang tersedia dalam aktiviti.','Use the evidence, sketches or links available in this activity.'],
 ['Refleksi','Reflection','Semak apa yang dipelajari menggunakan hasil sebenar.','Reflect using your actual learning outcomes.']
];
const valid=n=>Number.isInteger(n)&&n>=0&&n<slots.length;
const fromTab=t=>({learn:0,example:1,do:3,outcome:5})[t]??0;
const tab=(a,n)=>a.querySelector(`[data-em-pane="${n}"]`);
const answerSel='[data-k]:not([type="checkbox"]):not([type="hidden"]):not([type="radio"]), [data-k][type="radio"]';
const evidenceSel='.i461-visual, .lab-comparison, [data-k="plink"], [data-k="transcript"], [data-k="quotes"], [data-k^="po_"], [data-k^="int"], [data-k$="_like"], [data-k$="_wish"], [data-k$="_what"], [data-k="v2_status"]';
const reflectionSel='[data-k="learn"], [data-k="change"], [data-k="v_note"], [data-k="insight"], [data-k$="_reflection"]';
function route(a,n){
 const learn=tab(a,'learn'),example=tab(a,'example'),task=tab(a,'do'),out=tab(a,'outcome');
 let pane=learn, target=null, message=null;
 if(n===1){pane=example||learn;if(!example)message=['Tiada panel contoh berasingan; rujuk konsep atau kajian kes asal.','No separate example panel; refer to the concept or original case study.'];}
 if(n===3)pane=task||out||learn;
 if(n===4){target=$('[data-em-pane] .v3-ai, [data-em-pane] .prompt',a);pane=target?.closest('[data-em-pane]')||task||learn;if(!target)message=['Tiada prompt AI khusus bagi aktiviti ini. Teruskan tugasan asal atau rujuk prompt fasa dalam Panduan.','No activity-specific AI prompt. Continue the original task or refer to the phase prompts in the Guide.'];}
 if(n===5)pane=out||task||learn;
 if(n===6){pane=task?.querySelector(answerSel)?task:out?.querySelector(answerSel)?out:task||out||learn;target=pane?.querySelector(answerSel);if(task?.querySelector(answerSel)&&out?.querySelector(answerSel))message=['Sebahagian jawapan berada dalam Hasil / Semakan asal. Semua medan kekal tersedia tanpa salinan.','Some responses are in the original Outcome / Checklist. All fields remain available without duplication.'];if(!target)message=['Tiada borang jawapan berasingan untuk aktiviti ini. Ikut arahan dan hasil asal.','No separate response form for this activity. Follow the original instructions and outcome.'];}
 if(n===7){target=$(evidenceSel,a);pane=target?.closest('[data-em-pane]')||out||task||learn;if(!target)message=['Tiada ruang bukti berasingan untuk aktiviti ini. Gunakan hasil dan senarai semak asal.','No separate evidence field for this activity. Use the original outcome and checklist.'];}
 if(n===8){target=$(reflectionSel,a);pane=target?.closest('[data-em-pane]')||out||task||learn;if(!target)message=['Tiada borang refleksi tambahan; refleksi berdasarkan hasil dan semakan aktiviti ini.','No additional reflection form; reflect on this activity’s outcome and checklist.'];}
 return {pane,tab:pane?.dataset.emPane||'learn',target,message};
}
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch(e){return fallback}}
function scope(){try{return localStorage.getItem('dtstudio.visual.scope')||''}catch(e){return ''}}
function readDeck(key,acts){let x=read(key,{});if(!x||typeof x!=='object'||Array.isArray(x))x={};if(x.scope&&scope()&&x.scope!==scope())x={};let byId=acts.findIndex(a=>a.id===x.activityId),i=byId>=0?byId:Math.min(acts.length-1,Math.max(0,Math.trunc(Number(x.idx)||0)));return {idx:i,tab:x.tab||'learn',hab:valid(x.hab)?x.hab:fromTab(x.tab),visited:typeof x.visited==='boolean'?x.visited:!!(i>0||(x.tab&&x.tab!=='learn')),view:'hub',done:{}};}
function remember(page,a,n,view){try{const sc=scope();if(!sc||!a||!valid(n))return;localStorage.setItem('dtstudio.learning.position.v490',JSON.stringify({scope:sc,page,activityId:a.id,hab:n,view:view==='review'?'review':'activity',updatedAt:Date.now()}));}catch(e){}}
function trainer(button){if(!button)return;let on=false;try{on=localStorage.getItem('dtstudio.trainer.v490')==='1'}catch(e){};const apply=()=>{document.body.classList.toggle('em-trainer',on);button.setAttribute('aria-pressed',String(on));};apply();button.onclick=()=>{on=!on;apply();try{localStorage.setItem('dtstudio.trainer.v490',on?'1':'0')}catch(e){}};}
function create({main,sub,select,caseBlock,fieldBlock=null}){
 if(!main||!sub)throw Error('Hab 3x3: missing navigation hosts');
 main.classList.add('dt-hab-main');sub.classList.add('dt-hab-sub');main.setAttribute('role','group');sub.setAttribute('role','group');main.setAttribute('aria-label','Hab 3x3 learning categories');sub.setAttribute('aria-label','Hab 3x3 views');
 const context=document.createElement('div');context.className='dt-hab-context';context.setAttribute('aria-live','polite');sub.after(context);
 const host=document.createElement('section');host.className='dt-hab-case';host.hidden=true;if(caseBlock)host.append(caseBlock);if(fieldBlock)host.append(fieldBlock);sub.parentElement.after(host);
 let activeKey='',currentGroup=-1,chosen=-1,activeAct=null;
 const mk=(label,index,cls)=>{const b=document.createElement('button');b.type='button';b.className=cls;b.innerHTML=T(...label);b.addEventListener('click',()=>select(index));return b};
 const groupBtns=groups.map((g,i)=>{const b=mk(g,i*3,'dt-hab-group');b.dataset.habGroup=i;/* Existing DT48 edit-response shortcut finds the old text; retain the hook without visible duplicate labels. */if(i===2){const alias=document.createElement('span');alias.className='dt-hab-compat';alias.setAttribute('aria-hidden','true');alias.textContent='Tugasan anda Your Task';b.append(alias)}main.append(b);return b});
 function paint(a,n,isActivity){
  if(!isActivity){host.hidden=true;return;}
  const r=route(a,n),g=Math.floor(n/3),key=a.id+'|'+n;
  groupBtns.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===g)));
  if(g!==currentGroup){currentGroup=g;sub.replaceChildren(...slots.slice(g*3,g*3+3).map((slot,i)=>{const b=mk(slot.slice(0,2),g*3+i,'dt-hab-slot');b.dataset.habSlot=g*3+i;return b}));}
  $$('button',sub).forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.habSlot)===n)));
  sub.hidden=false;
  if(n===2&&caseBlock){if(host.parentElement!==a)a.append(host);host.hidden=false;if(activeKey!==key){caseBlock.open=true;$$('video,audio',a).forEach(m=>{if(!host.contains(m))m.pause()});}$$('[data-em-pane]',a).forEach(p=>{p.hidden=true});}
  else host.hidden=true;
  if(activeKey!==key||chosen!==n){
   if(r.target&&[4,7].includes(n)){let p=r.target;while(p&&p!==a){if(p.tagName==='DETAILS')p.open=true;p=p.parentElement;}}
   activeKey=key;chosen=n;activeAct=a;
  }
  // Context changes only when content changes, not on every answer keystroke.
  const s=slots[n];let msg=r.message;if(n===2&&!caseBlock)msg=['Kajian kes berasingan tidak tersedia pada halaman ini.','No separate case study is available on this page.'];
  const copy=T(`PANEL ${n+1}/9 · ${s[0]}`,`VIEW ${n+1}/9 · ${s[1]}`)+`<p>${T(s[2],s[3])}</p>`+(msg?`<p class="dt-hab-note">${T(...msg)}</p>`:'');
  const target=r.target&&[4,6,7,8].includes(n)?r.target:null;
  const k=key+'|'+copy+'|'+!!target;
  if(context.__key!==k||context.__target!==target){context.__key=k;context.__target=target;context.innerHTML=copy;if(target){const b=document.createElement('button');b.type='button';b.className='dt-hab-jump';b.innerHTML=T('Pergi ke bahagian ini ↓','Jump to this section ↓');b.addEventListener('click',()=>{let p=target;while(p&&p!==a){if(p.tagName==='DETAILS')p.open=true;p=p.parentElement;}target.scrollIntoView({block:'center',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});context.append(b);}}
 }
 return {paint,route,host};
}
function reviewNav(review,phase,openActivity,last){
 const names=['Empati','Definisi','Idea','Prototaip','Uji'],english=['Empathise','Define','Ideate','Prototype','Test'];
 const pages=['fasa-1-empati.html','fasa-2-definisi.html','fasa-3-idea.html','fasa-4-prototaip.html','fasa-5-uji.html'];
 const href=phase===5?'panduan.html?view=guide#pit':pages[phase];
 const box=document.createElement('div');box.className='dt-stage2-review-nav no-print';
 const previous=document.createElement('button');previous.type='button';previous.className='btn out';previous.innerHTML=T('← Aktiviti terakhir','← Last activity');previous.onclick=()=>openActivity(last);
 const note=document.createElement('p');note.className='dt-stage2-review-status';note.setAttribute('aria-live','polite');box.append(note,previous);
 // Reuse original phase-transition link when available. Never modify lecturer submit controls.
 const existing=$$('a',review).find(a=>a.getAttribute('href')===href);
 if(existing)existing.classList.add('dt-stage2-next-phase');else{const next=document.createElement('a');next.className='btn dt-stage2-next-phase';next.href=href;next.innerHTML=phase===5?T('Bentang inovasi →','Present innovation →'):T('Fasa '+(phase+1)+' · '+names[phase]+' →','Phase '+(phase+1)+' · '+english[phase]+' →');box.append(next);}
 const navigation=review.querySelector('.nxt');if(navigation)navigation.before(box);else review.append(box);
 return ()=>{const ready=!!window.DT_REQ?.complete(phase),msg=ready?T('Hasil utama fasa lengkap. Teruskan perjalanan.','Main phase outcomes complete. Continue your journey.'):T('Hasil fasa belum lengkap. Anda boleh teruskan atau kembali melengkapkannya.','Phase outcomes are incomplete. You may continue or return to complete them.');if(note.innerHTML!==msg)note.innerHTML=msg};
}
function link(target,n,acts){try{const u=new URL(location.href);if(!/^https?:$/.test(u.protocol))return;if(target){u.searchParams.set('activity',target);if(valid(n)&&target!=='review')u.searchParams.set('panel',String(n));else u.searchParams.delete('panel');u.hash=target;}else{u.searchParams.delete('activity');u.searchParams.delete('panel');const id=u.hash.slice(1);if(id==='review'||acts.some(a=>a.id===id))u.hash='';}if(u.href!==location.href)history.replaceState(history.state,'',u.href);}catch(e){}}
window.DT_HAB3={link,slots,valid,fromTab,route,readDeck,scope,remember,trainer,create,reviewNav};
})();
