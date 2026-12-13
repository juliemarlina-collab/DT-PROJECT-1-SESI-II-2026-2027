/* DT Studio V4 — compact Ideate activity hub. Original learning DOM and storage keys retained. */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const acts=$$('.em-activity'), nav=$('.em-nav'), review=$('#review');if(!acts.length||!nav||!review)return;
const N=acts.length, key='dt_deck_'+(location.pathname.split('/').pop()||'fasa-3-idea.html');
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch(e){return f}}, write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const old=read(key,{}), state={idx:Math.min(N-1,Math.max(0,Number(old.idx)||0)),done:old.done||{},tab:['learn','example','do','outcome'].includes(old.tab)?old.tab:'learn',view:'hub'};
const T=(ms,en)=>`<span lang="ms">${ms}</span><span lang="en">${en}</span>`, L=()=>document.body.dataset.lang==='en'?'en':'ms';
const title=(a,l)=>$('h2 > span[lang="'+l+'"]',a)?.textContent.trim()||a.querySelector('h2').textContent.trim();
const mk=(tag,cls,html)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(html)el.innerHTML=html;return el};
const btn=(html,cls,fn)=>{const b=mk('button',cls,html);b.type='button';b.addEventListener('click',fn);return b};
const colors=['#c9b1ff','#ffb3d1','#d4f53c','#8fd6ff','#ffa566','#c9b1ff','#ffb3d1','#8fd6ff','#d4f53c'];
const thumbs=['ideate-30-circles','i5-kekangan','i2-crazy8','i6-scamper','i7-gabung','ideate-selection','i8-realiti','i4-pilih'].map(x=>'./assets/img/fasa-3-idea/'+x+'.webp');
const duration=[10,8,15,10,10,20,15,15];
const phaseLinks=[['Empati','Empathise','fasa-1-empati.html'],['Definisi','Define','fasa-2-definisi.html'],['Idea','Ideate','fasa-3-idea.html'],['Prototaip','Prototype','fasa-4-prototaip.html'],['Uji','Test','fasa-5-uji.html']];
const globalNav=$('.hd .nav'), hd=$('.hd');if(globalNav&&hd){globalNav.id='v4-site-navigation';const menu=btn(T('Menu','Menu'),'v4-menu',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));hd.classList.toggle('v4-menu-open',open)});menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-controls',globalNav.id);$('.hd-r',hd).append(menu);globalNav.addEventListener('click',()=>{hd.classList.remove('v4-menu-open');menu.setAttribute('aria-expanded','false')});const measure=()=>document.body.style.setProperty('--v4-header-height',hd.getBoundingClientRect().height+'px');if(window.ResizeObserver)new ResizeObserver(measure).observe(hd);measure()}
const main=nav.parentElement, side=$('.lay .side'), hero=$('.ph'), note=$('.main .devnote');
const hub=mk('section','v3-hub');nav.after(hub);
const header=mk('div','v3-hub-heading',`<div><small>${T('PILIH AKTIVITI','CHOOSE AN ACTIVITY')}</small><h2>${T('Misi Idea anda','Your Ideate mission')}</h2><p>${T('8 aktiviti · 103 minit','8 activities · 103 minutes')}</p></div>`);hub.append(header);
const resume=btn(T('Mula / sambung →','Start / continue →'),'v3-primary',()=>{const i=acts.findIndex((_,j)=>!state.done[j]);if(i<0)openReview();else openActivity(i,i===state.idx?state.tab:'learn')});const recommended=mk('div','v4-recommended');const recText=mk('div','v4-rec-text');recommended.append(recText,resume);hub.append(recommended);const allLabel=mk('h3','v4-all-label',T('Semua aktiviti','All activities'));hub.append(allLabel);
const grid=mk('div','v3-grid');hub.append(grid);
const cards=acts.map((a,i)=>{const card=btn('', 'v3-card',()=>openActivity(i,i===state.idx?state.tab:'learn'));card.style.setProperty('--card-ac',colors[i]);card.innerHTML=`<div class="v3-thumb"><img src="${thumbs[i]}" alt="" loading="lazy"><span class="v3-number">I0${i+1}</span></div><div class="v3-cardbody"><span class="v3-meta">${duration[i]} ${T('minit','min')} · ${i<2?T('SEDIA','PREPARE'):i<5?T('LATIH','PRACTICE'):T('BUAT','DO')}</span><strong>${T(title(a,'ms'),title(a,'en'))}</strong><span class="v3-card-status"></span></div>`;card.querySelector('img').addEventListener('error',e=>e.target.hidden=true);grid.append(card);return card});
const reviewCard=btn(T('✓ Semakan akhir & hantar hasil →','✓ Final review & submit →'),'v3-review-link',openReview);hub.append(reviewCard);
const extra=mk('details','v3-extra',`<summary>${T('Panduan masa, nota dan penyimpanan','Timing, notes and saving guidance')}</summary>`);hub.append(extra);if(note)extra.append(note);if(side)extra.append(side);
// All original case study nodes are moved, not copied or deleted.
const caseBlock=$('.case-am.c3'),fieldBox=$('.case-am.c-bidang');
const personaPane=$('[data-em-pane=example]',acts[0]),fieldPane=$('[data-em-pane=example]',acts[7]);
if(caseBlock){personaPane.append(caseBlock);caseBlock.open=false;}
if(fieldBox){fieldPane.append(fieldBox);fieldBox.open=false;}
if(fieldBox){const fieldCards=$$('.g3 > .sticky',fieldBox);const fieldBar=mk('div','v3-fields');let field='DEQ';try{field=localStorage.getItem('dt_guidance_field')||'DEQ'}catch(e){}if(!['DEQ','DEG','DET','DTK'].includes(field))field='DEQ';function filter(){fieldCards.forEach(c=>{const code=c.textContent.trim().slice(0,3);c.hidden=code!==field});$$('button',fieldBar).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.field===field)))}['DEQ','DEG','DET','DTK'].forEach(code=>{const b=btn(code,'',()=>{field=code;try{localStorage.setItem('dt_guidance_field',code)}catch(e){}filter()});b.dataset.field=code;fieldBar.append(b)});$('summary',fieldBox).after(fieldBar);filter();const intro=$('.illus',fieldBox);if(intro)$$('span',intro).forEach(s=>s.textContent=s.textContent.replace('Lima bidang','Empat bidang').replace('Five fields','Four fields'));}
// Keep prompts, forms and original copy buttons in their original nodes.
$$('.em-activity .prompt').forEach(p=>{const d=mk('details','v3-ai',`<summary>${T('✦ Bantuan AI — buka prompt','✦ AI assistance — open prompt')}</summary>`);p.before(d);d.append(p)});
const progress=mk('div','v3-progress');progress.innerHTML=`<div class="v3-progress-label"><span>${T('Kemajuan Idea','Ideate progress')} <b id="v3-count"></b></span><strong id="v3-percent">0%</strong></div><div class="v3-track" role="progressbar" aria-label="Ideate progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div></div></div><div class="v3-phases" aria-label="Design Thinking journey"></div>`;nav.append(progress);
const phases=$('.v3-phases',progress);phaseLinks.forEach((p,i)=>{const a=mk('a','',`<i></i><span>${i+1}. ${T(p[0],p[1])}</span>`);a.href=p[2];a.dataset.phase=String(i+1);if(i===2){a.setAttribute('aria-current','page');a.addEventListener('click',e=>{e.preventDefault();openHub()})}phases.append(a)});
const back=btn(T('← Semua aktiviti','← All activities'),'v3-back',openHub);$('.em-top',nav).prepend(back);
const view=mk('div','v3-view-tools');nav.after(view);
const tabs=mk('div','v3-viewtabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Activity views');view.append(tabs);
const sub=mk('div','v3-subtabs');view.append(sub);
const controls=$('.em-bottom');main.append(controls);
const prev=$('#em-prev'),next=$('#em-next'),done=$('#em-done'),mode=$('#em-mode');
const preview=mk('div','v3-preview');review.append(preview);
const send=mk('div','v3-send',`<button type="button" class="btn">${T('Hantar hasil fasa','Send stage results')}</button> <a class="btn out" href="portfolio.html">${T('Portfolio kumpulan','Team portfolio')}</a>`);review.append(send);$('button',send).onclick=()=>$('#hsBtn')?.click();
const hint=mk('p','v3-savehint');hub.append(hint);
function save(){const ok=write(key,{idx:state.idx,done:state.done,tab:state.tab});hint.innerHTML=ok?T('Kemajuan aktiviti disimpan dalam pelayar ini. Penghantaran hasil adalah berasingan.','Activity progress is saved in this browser. Submitting results is separate.'):T('Penyimpanan tidak tersedia. Kemajuan mungkin hilang selepas muat semula.','Storage is unavailable. Progress may be lost after reload.');return ok}
function scrollTop(){window.scrollTo({top:0,behavior:'instant'});}
function openHub(){state.view='hub';render();scrollTop()}
function openActivity(i,t='learn'){state.idx=Math.max(0,Math.min(N-1,i));state.view='activity';state.tab=t;render();scrollTop();}
function openReview(){state.view='review';render();scrollTop()}
function paneNames(a){return ['learn','example','do','outcome'].filter(n=>!!$('[data-em-pane="'+n+'"]',a))}
function setPane(t){state.tab=t;render();scrollTop();}
function updateReview(){const rc=$('#rv-count');if(rc){const all=acts.flatMap(a=>$$('[data-em-pane=outcome] input[type=checkbox][data-k]',a));const keys=[...new Set(all.map(e=>e.dataset.k))];const n=keys.filter(k=>$('[data-k="'+k+'"]')?.checked).length;rc.textContent=n+'/'+keys.length+' '+(L()==='en'?'checklist items ticked':'item senarai semak ditanda')}if(state.view==='review'&&window.DT_PREVIEW){if(window.DT_WORKSPACE44)DT_WORKSPACE44.render('ide',preview,openActivity,acts.filter((_,i)=>!!state.done[i]).length);else preview.innerHTML=DT_PREVIEW.card('ide',DT_PREVIEW.read(),true)}}
function render(){const a=acts[state.idx],isAct=state.view==='activity',isHub=state.view==='hub',isReview=state.view==='review',available=paneNames(a);if(!available.includes(state.tab))state.tab=available[0]||'learn';document.body.dataset.v3View=state.view;hub.hidden=!isHub;hero.hidden=!isHub;view.hidden=!isAct;review.hidden=!isReview;controls.hidden=!isAct;back.hidden=isHub;acts.forEach((x,i)=>{x.hidden=!isAct||i!==state.idx;$$('[data-em-pane]',x).forEach(p=>{p.hidden=p.dataset.emPane!==state.tab;if(x.hidden||p.hidden)$$('video,audio',p).forEach(m=>m.pause())})});$$('.bridge').forEach(b=>{const showInput=isAct&&state.idx===0&&state.tab==='do';if(showInput){$('[data-em-pane=do]',acts[0]).append(b);}else{review.before(b);}b.hidden=!(showInput||isReview);});
const n=acts.filter((_,i)=>!!state.done[i]).length,pct=Math.round(n/N*100);$('#v3-count').textContent=`${n}/${N}`;$('#v3-percent').textContent=pct+'%';$('.v3-track > div').style.width=pct+'%';$('.v3-track').setAttribute('aria-valuenow',pct);const saved=read('dtstudio.v1',{});$$('a',phases).forEach((p,i)=>p.classList.toggle('is-done',!!saved['done_'+(i+1)]));
$('#em-status').textContent=isHub?(L()==='en'?'Activity hub':'Hab aktiviti'):isReview?(L()==='en'?'Final review':'Semakan akhir'):`I0${state.idx+1} · ${title(a,L())}`;
const up=acts.findIndex((_,i)=>!state.done[i]);recText.replaceChildren();const eyebrow=mk('small','',up<0?T('SEMUA AKTIVITI SELESAI','ALL ACTIVITIES COMPLETE'):T('SETERUSNYA','UP NEXT')+' · I0'+(up+1));const heading=mk('h3','');heading.textContent=up<0?(L()==='en'?'Review your work':'Semak hasil anda'):title(acts[up],L());recText.append(eyebrow,heading);resume.innerHTML=up<0?T('Semakan akhir →','Final review →'):T(n?'Sambung belajar →':'Mula belajar →',n?'Continue learning →':'Start learning →');cards.forEach((c,i)=>{c.classList.toggle('is-done',!!state.done[i]);c.classList.toggle('v4-upnext',i===up);$('.v3-card-status',c).innerHTML=state.done[i]?T('✓ Siap','✓ Complete'):i===up?T('Seterusnya','Up next'):T('Belum selesai','Not complete')});
if(isAct){tabs.replaceChildren();sub.replaceChildren();sub.hidden=true;[['learn','Belajar','Learn'],['example','Contoh','Example'],['do','Buat','Your task'],['outcome','Hasil','Review']].forEach(([id,ms,en])=>{if(!available.includes(id))return;const b=btn(T(ms,en),'',()=>setPane(id));b.setAttribute('aria-pressed',String(state.tab===id));tabs.append(b)});done.checked=!!state.done[state.idx];done.parentElement.hidden=state.tab!=='outcome';prev.disabled=false;const ix=available.indexOf(state.tab);next.innerHTML=ix<available.length-1?T('Seterusnya →','Next panel →'):state.idx===N-1?T('Siap & semak →','Complete & review →'):T('Siap & sambung →','Complete & continue →');}
updateReview();save();}
prev.onclick=()=>{const names=paneNames(acts[state.idx]),i=names.indexOf(state.tab);if(i>0)setPane(names[i-1]);else if(state.idx>0)openActivity(state.idx-1,'learn');else openHub()};
next.onclick=()=>{const names=paneNames(acts[state.idx]),i=names.indexOf(state.tab);if(i<names.length-1)setPane(names[i+1]);else{state.done[state.idx]=true;save();if(state.idx<N-1)openActivity(state.idx+1);else openReview()}};
done.onchange=()=>{state.done[state.idx]=done.checked;render()};mode.onclick=()=>{const on=document.body.classList.toggle('em-trainer');mode.setAttribute('aria-pressed',String(on))};
$$('.tl a').forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();openActivity(i)}));
$$('.lang button').forEach(b=>b.addEventListener('click',()=>setTimeout(render,0)));
document.addEventListener('change',updateReview);document.addEventListener('click',e=>{if(e.target.closest('[data-done]'))setTimeout(render,0)});
document.addEventListener('DOMContentLoaded',()=>{const b=$('#hsBtn');if(b)b.hidden=true;else $('button',send).disabled=true;setTimeout(()=>{const bridge=$('.bridge');if(bridge){review.before(bridge);bridge.open=false;bridge.hidden=state.view!=='review'}// Matrix remains available as an optional reference; not forced on beginners.
if(fieldBox){const moveMatrix=()=>{$$('.gen-fig',fieldBox).filter(f=>f.tagName==='FIGURE'&&f.querySelector('img[src*="ringkasan-matriks"]')).forEach(f=>{if(f.closest('.v3-matrix'))return;const d=mk('details','v3-matrix',`<summary>${T('Lihat ringkasan semua bidang','View all-field summary')}</summary>`);f.before(d);d.append(f)})};new MutationObserver(moveMatrix).observe(fieldBox,{childList:true,subtree:true});moveMatrix()}render()},0)});
document.body.classList.add('em-ready','guidance-v3','guidance-v4');render();
})();
