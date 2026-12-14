/* V4.9.0 Stage 2: Empati & Definisi activity studio.
 * Same Hab 3x3, activity hub and evidence-derived completion as the DT48 studios.
 * Original phase content, forms, images and submission service stay in place. */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const page=location.pathname.split('/').pop(),phase=page==='fasa-1-empati.html'?1:page==='fasa-2-definisi.html'?2:0;
if(!phase||!window.DT_HAB3)return;
const H=window.DT_HAB3,acts=$$('.em-activity'),nav=$('.em-nav'),review=$('#review'),hero=$('.ph');
if(!acts.length||!nav||!review)return;
const N=acts.length,key='dt_deck_'+page,state=H.readDeck(key,acts),T=(ms,en)=>`<span lang="ms">${ms}</span><span lang="en">${en}</span>`,L=()=>document.body.dataset.lang==='en'?'en':'ms';
const pages=['fasa-1-empati.html','fasa-2-definisi.html','fasa-3-idea.html','fasa-4-prototaip.html','fasa-5-uji.html'];
const labels=[['Empati','Empathise'],['Definisi','Define'],['Idea','Ideate'],['Prototaip','Prototype'],['Uji','Test']];
const thumbs=phase===1?['./assets/img/cover/cover-empathy.webp','a2-empati','empathy-cleaning-challenge','empathy-team-roles','a5-soalan','empathy-toolkit','empathy-interview','a8-transkripsi','a9-peta-empati']:['define-clustering','d2-insight','./assets/img/aminah/persona-aminah.webp','./assets/img/aminah/case-problem.webp','d5-hmw','d6-pilih-hmw'];
const thumbSrc=x=>x.startsWith('./')?x:`./assets/img/${page.replace('.html','')}/${x}.webp`;
const colors=['#c9b1ff','#ffb3d1','#d4f53c','#8fd6ff','#ffa566','#c9b1ff','#ffb3d1','#8fd6ff','#d4f53c'];
const main=nav.parentElement,note=$('.main .devnote'),side=$('.lay .side');
function mk(tag,cls='',html=''){const e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e}
function btn(html,cls,fn){const b=mk('button',cls,html);b.type='button';b.addEventListener('click',fn);return b}
function title(a,lang){return $(`h2 > span[lang="${lang}"]`,a)?.textContent.trim()||$('h2',a)?.textContent.trim()||a.id}
function duration(a){return $('h2',a)?.textContent.match(/·\s*(\d+)\s*min/i)?.[1]||'';}
function cat(a,lang){return $(`h2 small span[lang="${lang}"]`,a)?.textContent.replace(/\s*·\s*\d+\s*$/,'').trim()||''}
function saved(){try{return window.DT_DATA?DT_DATA.read():JSON.parse(localStorage.getItem('dtstudio.v1')||'{}')}catch(e){return {}}}
function completed(i){return !!window.DT_PROGRESS?.activity(acts[i].id)}
function syncDone(){acts.forEach((_,i)=>{state.done[i]=completed(i)})}
let hydrated=false,frame=0;
function persist(){try{const x=JSON.stringify({scope:H.scope(),idx:state.idx,activityId:acts[state.idx]?.id,hab:state.hab,tab:state.tab,done:state.done,visited:state.visited});if(localStorage.getItem(key)!==x)localStorage.setItem(key,x);return true}catch(e){return false}}
function updateLink(target,slot){H.link?.(target,slot,acts);}
function scrollNav(){nav.scrollIntoView({behavior:'auto',block:'start'});}
function openHub(){state.view='hub';updateLink(null);render();window.scrollTo({top:0,behavior:'auto'});}
function openActivity(i,slot=0){state.idx=Math.max(0,Math.min(N-1,Math.trunc(Number(i)||0)));state.hab=H.valid(slot)?slot:0;state.visited=true;state.view='activity';render();persist();H.remember(page,acts[state.idx],state.hab,state.view);updateLink(acts[state.idx].id,state.hab);scrollNav();}
function selectSlot(n){if(!H.valid(n))return;state.hab=n;render();persist();H.remember(page,acts[state.idx],n,state.view);updateLink(acts[state.idx].id,n);scrollNav();}
function openReview(){state.view='review';render();persist();H.remember(page,acts[state.idx],state.hab,state.view);updateLink('review');scrollNav();}
function openLinked(){const q=new URLSearchParams(location.search),hash=location.hash.slice(1),id=hash==='review'||acts.some(a=>a.id===hash)?hash:q.get('activity');if(id==='review'){openReview();return true}const i=acts.findIndex(a=>a.id===id);if(i<0)return false;const n=q.has('panel')&&(!q.get('activity')||q.get('activity')===id)?Number(q.get('panel')):0;openActivity(i,H.valid(n)?n:0);return true}
window.DT490OpenActivity=(target)=>{if(target==='review'){openReview();return true}const i=acts.findIndex(a=>a.id===target);if(i<0)return false;openActivity(i,0);return true};
// Shared compact site navigation on phones. Desktop header and hero markup are unchanged.
const hd=$('.hd'),globalNav=$('.hd .nav'),hdRight=$('.hd-r',hd||document);if(hd&&globalNav&&hdRight&&!hd.classList.contains('dt-shell')){globalNav.id='stage2-site-nav';const menu=btn(T('Menu','Menu'),'stage2-menu',()=>{const on=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(on));hd.classList.toggle('stage2-menu-open',on)});menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-controls',globalNav.id);hdRight.append(menu);globalNav.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');hd.classList.remove('stage2-menu-open')}});}
main.prepend(nav);
const directory=mk('a','v490-directory-link',T('← Senarai induk','← Master directory'));directory.href='panduan.html';nav.before(directory);
const back=btn(T('← Semua aktiviti','← All activities'),'v3-back',openHub);$('.em-top',nav).prepend(back);
const progress=mk('div','v3-progress',`<div class="v3-progress-label"><span>${T('Kemajuan aktiviti fasa','Phase activity progress')} <b id="v3-count">0/${N}</b></span><strong id="v3-percent">0%</strong></div><div class="v3-track" role="progressbar" aria-label="Phase activity progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div></div></div><div class="v3-phases" aria-label="Design Thinking phases"></div>`);nav.append(progress);
const phaseLinks=labels.map((l,i)=>{const a=mk('a','',`<i></i><span>${i+1}. ${T(...l)}</span>`);a.href=pages[i];a.dataset.phase=i+1;if(i===phase-1){a.setAttribute('aria-current','page');a.onclick=e=>{e.preventDefault();openHub()}}$('.v3-phases',progress).append(a);return a});
const hub=mk('section','v3-hub no-print');nav.after(hub);
const h=mk('div','v3-hub-heading',`<div><small>${T('PILIH AKTIVITI','CHOOSE AN ACTIVITY')}</small><h2>${phase===1?T('Misi Empati anda','Your Empathise mission'):T('Misi Definisi anda','Your Define mission')}</h2><p>${T(N+' aktiviti pembelajaran',N+' learning activities')}</p></div>`);hub.append(h);
const rec=mk('div','v4-recommended'),recText=mk('div','v4-rec-text');
const resume=btn('','v3-primary',()=>{syncDone();const up=acts.findIndex((_,i)=>!state.done[i]);if(up<0)openReview();else openActivity(up,up===state.idx&&state.visited?state.hab:0)});
const lastResume=btn(T('Sambung tempat terakhir','Resume last position'),'dt-stage2-resume',()=>openActivity(state.idx,state.hab));
const recActions=mk('div','dt-stage2-rec-actions');recActions.append(resume,lastResume);rec.append(recText,recActions);hub.append(rec,mk('h3','v4-all-label',T('Semua aktiviti','All activities')));
const grid=mk('div','v3-grid');hub.append(grid);
const cards=acts.map((a,i)=>{const b=btn('','v3-card',()=>openActivity(i,i===state.idx&&state.visited?state.hab:0));b.style.setProperty('--card-ac',colors[i]);const image=mk('div','v3-thumb'),im=mk('img');im.src=thumbSrc(thumbs[i]);im.alt='';im.loading='lazy';im.onerror=()=>{im.hidden=true};image.append(im,mk('span','v3-number',`${phase===1?'A':'D'}${String(i+1).padStart(2,'0')}`));const body=mk('div','v3-cardbody'),meta=mk('span','v3-meta');meta.innerHTML=`${duration(a)?duration(a)+' '+T('minit','min')+' · ':''}${T(cat(a,'ms'),cat(a,'en'))}`;const label=mk('strong');for(const lang of ['ms','en']){const x=mk('span');x.lang=lang;x.textContent=title(a,lang);label.append(x)}body.append(meta,label,mk('span','v3-card-status'));b.append(image,body);grid.append(b);return b});
hub.append(btn(T('✓ Semakan akhir fasa →','✓ Final phase review →'),'v3-review-link',openReview));
const extra=mk('details','v3-extra',`<summary>${T('Panduan masa, nota dan aktiviti','Timing, notes and activity references')}</summary>`);hub.append(extra);if(note)extra.append(note);if(side)extra.append(side);
const saveHint=mk('p','v3-savehint',T('Jawapan dan kemajuan disimpan dalam pelayar ini.','Your answers and progress are stored in this browser.'));hub.append(saveHint);
const view=mk('div','v3-view-tools no-print');hub.after(view);
const activityHead=mk('div','dt-stage2-activity-head'),tabs=mk('div','v3-viewtabs'),sub=mk('div','v3-subtabs');view.append(activityHead,tabs,sub);
const caseBlock=$(`.case-am.c${phase}`),fieldBlock=$('.case-am.c-bidang');
const hab=H.create({main:tabs,sub,select:selectSlot,caseBlock,fieldBlock});
let controls=$('.em-bottom');if(!controls){controls=mk('nav','em-bottom no-print');controls.setAttribute('aria-label','Activity controls');controls.innerHTML=`<button id="em-prev" type="button">${T('← Kembali','← Previous')}</button><label class="em-complete"><input id="em-done" type="checkbox">${T('Status aktiviti','Activity status')}</label><button id="em-next" type="button">${T('Seterusnya →','Next →')}</button>`;}main.append(controls);
const prev=$('#em-prev'),next=$('#em-next'),done=$('#em-done'),mode=$('#em-mode');H.trainer(mode);
prev.onclick=()=>{if(state.hab>0)selectSlot(state.hab-1);else if(state.idx>0)openActivity(state.idx-1,8);else openHub()};
next.onclick=()=>{if(state.hab<8)selectSlot(state.hab+1);else if(state.idx<N-1)openActivity(state.idx+1,0);else openReview()};
done.onchange=e=>{if(window.DT_PROGRESS?.manual(acts[state.idx].id)){DT_PROGRESS.confirm(acts[state.idx].id,e.target.checked);document.dispatchEvent(new Event('dt:progress-updated'));}render();};
const select=$('#em-select');if(select){acts.forEach((a,i)=>{const o=mk('option');o.value=i;o.textContent=`${i+1}. ${title(a,L())}`;select.append(o)});const o=mk('option');o.value=N;o.textContent='✓ Final review';select.append(o);select.onchange=()=>Number(select.value)===N?openReview():openActivity(Number(select.value),0);}
$$('.tl a').forEach(a=>{const id=a.getAttribute('href')?.replace(/^#/,'');const i=acts.findIndex(x=>x.id===id);if(i>=0)a.addEventListener('click',e=>{e.preventDefault();openActivity(i,0)})});
$$('[data-pp-jump]',nav).forEach(b=>b.addEventListener('click',()=>openActivity(Number(b.dataset.ppJump),0)));
const preview=mk('div','v3-preview');const reviewNxt=$('.nxt',review);if(reviewNxt)reviewNxt.before(preview);else review.append(preview);
const reviewStatus=H.reviewNav(review,phase,i=>openActivity(i,8),N-1);
function updateReview(){const rc=$('#rv-count');if(rc){const prefix=rc.dataset.pfx||`c${phase}_`;const seen=[...new Set($$('input[type="checkbox"][data-k]').map(e=>e.dataset.k).filter(k=>k.startsWith(prefix)))];const data=saved(),total=seen.filter(k=>data[k]===true).length;rc.textContent=`${total}/${seen.length} ${L()==='en'?'checklist items ticked':'item senarai semak ditanda'}`;}if(state.view==='review'){if(window.DT_PREVIEW){const html=DT_PREVIEW.card(phase===1?'emp':'def',saved(),true);if(preview.__html!==html){preview.__html=html;preview.innerHTML=html;}}reviewStatus();}}
function updateProgress(){syncDone();const n=acts.filter((_,i)=>state.done[i]).length,pct=Math.round(n/N*100);$('#v3-count').textContent=n+'/'+N;$('#v3-percent').textContent=pct+'%';$('.v3-track > div',progress).style.width=pct+'%';$('.v3-track',progress).setAttribute('aria-valuenow',String(pct));const s=saved();phaseLinks.forEach((a,i)=>a.classList.toggle('is-done',!!window.DT_REQ?.complete(i+1,s)));const up=acts.findIndex((_,i)=>!state.done[i]);const recKey=String(up)+'|'+L();if(recText.__key!==recKey){recText.__key=recKey;recText.replaceChildren(mk('small','',up<0?T('SEMUA AKTIVITI SELESAI','ALL ACTIVITIES COMPLETE'):T('SETERUSNYA','UP NEXT')+' · '+String(up+1).padStart(2,'0')));const heading=mk('h3');heading.textContent=up<0?(L()==='en'?'Review your work':'Semak hasil anda'):title(acts[up],L());recText.append(heading);}
const r=up<0?T('Semakan akhir →','Final review →'):n||state.visited?T('Sambung belajar →','Continue learning →'):T('Mula belajar →','Start learning →');if(resume.innerHTML!==r)resume.innerHTML=r;
lastResume.hidden=!state.visited||up<0||(up===state.idx&&state.hab===0);cards.forEach((c,i)=>{c.classList.toggle('is-done',!!state.done[i]);c.classList.toggle('v4-upnext',up===i);const el=$('.v3-card-status',c),html=state.done[i]?T('✓ Siap','✓ Complete'):up===i?T('Seterusnya','Up next'):T('Belum selesai','Not complete');if(el.innerHTML!==html)el.innerHTML=html;});
if(state.view==='activity'){const a=acts[state.idx],manual=!!window.DT_PROGRESS?.manual(a.id);done.checked=!!state.done[state.idx];done.disabled=!manual;const label=done.parentElement;label.querySelector('[lang=ms]').textContent=manual?'Saya telah memahami / melengkapkan aktiviti ini':'Status automatik berdasarkan hasil aktiviti';label.querySelector('[lang=en]').textContent=manual?'I have understood / completed this activity':'Automatic status based on activity outcomes';label.hidden=!(manual||state.hab>=5);}
updateReview();return n;}
function render(){const a=acts[state.idx],isHub=state.view==='hub',isAct=state.view==='activity',isReview=state.view==='review';if(document.body.dataset.v3View!==state.view)document.body.dataset.v3View=state.view;state.tab=H.route(a,state.hab).tab;hub.hidden=!isHub;view.hidden=!isAct;review.hidden=!isReview;controls.hidden=!isAct;back.hidden=isHub;if(hero)hero.hidden=!isHub;acts.forEach((x,i)=>{x.hidden=!isAct||i!==state.idx;$$('[data-em-pane]',x).forEach(p=>{p.hidden=p.dataset.emPane!==state.tab;if(x.hidden||p.hidden)$$('video,audio',p).forEach(m=>m.pause())})});
$$('.bridge').forEach(b=>{if(b.parentElement!==main)review.before(b);b.hidden=!isReview;});hab.paint(a,state.hab,isAct);
$('#em-status').textContent=isHub?(L()==='en'?'Activity hub':'Hab aktiviti'):isReview?(L()==='en'?'Final review':'Semakan akhir'):`${phase===1?'A':'D'}${String(state.idx+1).padStart(2,'0')} · ${title(a,L())}`;
if(select){select.value=isReview?String(N):String(state.idx);}
if(isAct){const k=a.id+'|'+L();if(activityHead.__key!==k){activityHead.__key=k;activityHead.style.setProperty('--act-color',colors[state.idx]);activityHead.replaceChildren(mk('small','',`${phase===1?'A':'D'}${String(state.idx+1).padStart(2,'0')} · ${duration(a)} ${T('minit','min')}`));const heading=mk('h2');heading.textContent=title(a,L());activityHead.append(heading);}next.innerHTML=state.hab<8?T('Seterusnya →','Next panel →'):state.idx<N-1?T('Aktiviti seterusnya →','Next activity →'):T('Ke semakan →','Go to review →');prev.disabled=false;}
updateProgress();}
function schedule(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;if(hydrated)updateProgress()});}
document.addEventListener('input',schedule);document.addEventListener('change',schedule);document.addEventListener('dt:progress-updated',schedule);document.addEventListener('dt:data-updated',schedule);window.addEventListener('storage',schedule);window.addEventListener('pageshow',schedule);window.addEventListener('focus',schedule);window.addEventListener('hashchange',()=>{if(hydrated)openLinked()});
new MutationObserver(()=>{if(hydrated){if(select)Array.from(select.options).forEach((o,i)=>o.textContent=i<N?`${i+1}. ${title(acts[i],L())}`:(L()==='en'?'✓ Final review':'✓ Semakan akhir'));render()}}).observe(document.body,{attributes:true,attributeFilter:['data-lang']});
document.body.classList.add('em-ready','dt-stage2','stage2-foundation');render();
document.addEventListener('DOMContentLoaded',()=>{setTimeout(()=>{hydrated=true;render();openLinked()},0)});
})();
