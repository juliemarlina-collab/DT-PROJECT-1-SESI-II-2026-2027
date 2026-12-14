/* Medan WAJIB untuk pitching + sambungan antara halaman (indeks, panduan, fasa, ringkasan). */
(function(){
'use strict';
var REQ={1:['user','context','quotes','insight'],2:['ps_user','ps_need','ps_why','hmw_pick'],3:['chosen','chosen_why'],4:['assume','proto_type','proto_materials'],5:['learn','change','pi_prob','pi_sol','pi_imp']};
var PAGE={1:'fasa-1-empati.html',2:'fasa-2-definisi.html',3:'fasa-3-idea.html',4:'fasa-4-prototaip.html',5:'fasa-5-uji.html'};
var NAME={1:['Empati','Empathise'],2:['Definisi','Define'],3:['Idea','Ideate'],4:['Prototaip','Prototype'],5:['Uji','Test']};
var ALL={};Object.keys(REQ).forEach(function(p){REQ[p].forEach(function(k){ALL[k]=+p})});
function S(){try{return JSON.parse(localStorage.getItem('dtstudio.v1')||'{}')}catch(e){return{}}}
function has(s,k){return typeof s[k]==='string'&&s[k].trim().length>0}
function count(p,s){s=s||S();var n=0;REQ[p].forEach(function(k){if(has(s,k))n++});return n}
function evidence(p,s){s=s||S();if(p===4)return s.c4_2===true;if(p===5)return [1,2,3].every(function(i){return ['like','wish','what'].some(function(k){return has(s,'t'+i+'_'+k)})});return true}
function complete(p,s){return count(p,s)===REQ[p].length&&evidence(p,s)}
function state(p,s){s=s||S();return complete(p,s)?'complete':count(p,s)>0||(p===4&&s.c4_2===true)||(p===5&&Object.keys(s).some(function(k){return /^t[123]_(like|wish|what)$/.test(k)&&has(s,k)}))?'progress':'new'}
function allComplete(s){return [1,2,3,4,5].every(function(p){return complete(p,s)})}
function evidenceField(k){return k==='c4_2'||/^t[123]_(like|wish|what)$/.test(k)}
function total(){var n=0,t=0,s=S();for(var p=1;p<=5;p++){n+=count(p,s);t+=REQ[p].length}return[n,t]}
function T(a,b){return '<span lang="ms">'+a+'</span><span lang="en">'+b+'</span>'}
var LBL={user:T('Pengguna','User'),context:T('Konteks','Context'),quotes:T('Petikan sebenar','Real quotes'),insight:T('Insight','Insight'),ps_user:T('Pengguna','User'),ps_need:T('Keperluan','Need'),ps_why:T('Kerana (insight)','Because (insight)'),hmw_pick:T('HMW dipilih','Chosen HMW'),chosen:T('Idea terpilih','Chosen idea'),chosen_why:T('Sebab dipilih','Why chosen'),assume:T('Andaian paling berisiko','Riskiest assumption'),proto_type:T('Jenis prototaip','Prototype type'),proto_materials:T('Bahan','Materials'),learn:T('Kami belajar','We learned'),change:T('Satu pembaikan utama','One key improvement'),pi_prob:T('Pitch: masalah','Pitch: problem'),pi_sol:T('Pitch: penyelesaian','Pitch: solution'),pi_imp:T('Pitch: impak','Pitch: impact')};
window.DT_REQ={LBL:LBL,REQ:REQ,ALL:ALL,PAGE:PAGE,count:count,complete:complete,total:total,evidence:evidence,allComplete:allComplete,state:state};
/* Stage 1C: derive activity progress from saved learning evidence, not navigation. */
var ACTIVITIES=[['a1','a2','a3','a4','a5','a6','a7','a8','a9'],['d1','d2','d3','d4','d5','d6'],['i1','i5','i2','i6','i7','i3','i8','i4'],['p1','p2','p3','p4'],['t1','t2','t3','t4']];
var RULES={a1:['v_note'],a4:['user','context','c1_0','c1_1'],a5:['iq1','iq2','iq3','iq4','iq5','iq6','c1_2'],a7:['po_p','po_o','po_e','po_m','po_s','int1','int2','int3','c1_4'],a8:['transcript','c1_5'],a9:['em_say','em_think','em_do','em_feel','em_pain','em_gain','quotes','insight','c1_6'],d1:['def_cl1','def_cl2','def_cl3','def_top_cluster'],d2:['def_ins1','def_ins2','def_ins3','c2_1'],d3:['p_name','p_role','p_goal','p_pain'],d4:['ps_user','ps_need','ps_why','c2_0'],d5:['hmw1','hmw2','hmw3','c2_2'],d6:['def_audit1','def_audit2','hmw_pick','c2_3'],i1:['id_warmup'],i5:['id_con_safe','id_con_cost','id_con_time','id_con_mat','c3_4'],i2:['idea1','idea2','idea3','idea4','idea5','idea6','idea7','idea8','c3_0'],i6:['id_sc_base','id_sc1','id_sc2','id_sc3','c3_5'],i7:['id_combo1','id_combo2','id_combo3','c3_6'],i8:['id_rc_concept','id_rc_hazard','id_rc_cost','id_rc_skill','id_rc_test','c3_7'],i4:['chosen','chosen_why','id_crit1','id_crit2','id_crit3','c3_2','c3_3'],p1:['assume','proto_type','c4_0'],p2:['scr1','scr2','scr3','c4_1'],p3:['proto_materials','c4_2'],p4:['proto_safe1','proto_safe2','c4_3'],t1:['test_task','test_ready'],t3:['learn','change','c5_2'],t4:['pi_prob','pi_sol','pi_imp','c5_3']};
function filled(s,k){var v=s[k];return /^(c[1-5]_\d+|def_audit[12]|id_warmup|id_crit[123]|test_ready|proto_safe[12]|consent_(yes|no))$/.test(k)?v===true:typeof v==='string'&&v.trim().length>0;}
function manual(id){return id==='a2'||id==='a3'}
function confirmations(){try{var scope=localStorage.getItem('dtstudio.visual.scope');var x=JSON.parse(localStorage.getItem('dtstudio.activity.confirm.v1')||'{}');return scope&&x.scope===scope?x.done||{}:{}}catch(e){return{}}}
function confirmActivity(id,value){if(!manual(id))return false;try{if(window.DT_DATA)window.DT_DATA.assertWorkspace();var scope=localStorage.getItem('dtstudio.visual.scope');if(!scope)return false;var d=confirmations();d[id]=value===true;localStorage.setItem('dtstudio.activity.confirm.v1',JSON.stringify({scope:scope,done:d}));return true}catch(e){return false}}
function activity(id,s,c){s=s||S();c=c||confirmations();if(manual(id))return c[id]===true;if(id==='a6')return filled(s,'c1_3')&&(filled(s,'consent_yes')!==filled(s,'consent_no'));if(id==='i3')return filled(s,'c3_1')&&Array.from({length:8},function(_,i){return i+1}).every(function(i){return filled(s,'idea'+i)&&['win','big','fill','skip'].includes((s.mxq||{})[i])});if(id==='t2')return evidence(5,s)&&filled(s,'c5_0')&&filled(s,'c5_1');return !!RULES[id]&&RULES[id].every(function(k){return filled(s,k)})}
function metrics(s,c){s=s||S();c=c||confirmations();var a=ACTIVITIES.map(function(ids){return ids.filter(function(id){return activity(id,s,c)}).length});return {activity:[a.reduce(function(x,y){return x+y},0),31],byPhase:a,phase:[[1,2,3,4,5].filter(function(p){return complete(p,s)}).length,5],pitch:[Object.keys(ALL).filter(function(k){return has(s,k)}).length,18]}}
window.DT_PROGRESS={activities:ACTIVITIES,rules:RULES,activity:activity,manual:manual,confirm:confirmActivity,metrics:metrics};
function progressStrip(){var host=document.querySelector('main#main, .lay .main');if(!host||!/(index\.html|panduan\.html|ringkasan\.html|fasa-[1-5]-[^/]+\.html|\/)$/i.test(location.pathname))return;var el=document.getElementById('dt-progress-overview');if(!el){el=document.createElement('section');el.id='dt-progress-overview';el.setAttribute('aria-label','Learning progress');el.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:10px;margin:16px auto;padding:12px;max-width:1100px;box-sizing:border-box';var css=document.createElement('style');css.textContent='#dt-progress-overview .dtp-card{background:#191919;color:#fff;border:1px solid #555;padding:12px;border-radius:10px;min-width:0}#dt-progress-overview .dtp-label{font-weight:700;font-size:14px}#dt-progress-overview .dtp-num{display:block;font-size:26px;font-weight:800;margin:4px 0}#dt-progress-overview .dtp-desc{font-size:12px;color:#ddd}#dt-progress-overview progress{width:100%;height:9px;accent-color:var(--dtp-ac)}@media print{#dt-progress-overview{display:none!important}}';document.head.appendChild(css);var hero=host.querySelector(':scope > .hero, :scope > .ph, :scope > .md-directory > .md-hero');if(hero&&hero.parentNode===host)hero.after(el);else if(hero&&hero.closest('.md-directory'))hero.closest('.md-directory').before(el);else host.prepend(el);}
var m=metrics(),rows=[['activity','Kemajuan aktiviti','Activity Progress','Aktiviti pembelajaran selesai','Learning activities completed','#c4abf5'],['phase','Kemajuan fasa DT','DT Phase Progress','Fasa memenuhi hasil pembelajaran','Phases meeting learning outcomes','#f653c5'],['pitch','Kesediaan pitching','Pitching Readiness','Medan wajib Ringkasan diisi','Required summary fields filled','#d4f53c']];var html=rows.map(function(r){var v=m[r[0]];return '<div class="dtp-card" style="--dtp-ac:'+r[5]+'"><div class="dtp-label">'+T(r[1],r[2])+'</div><strong class="dtp-num" style="color:'+r[5]+'">'+v[0]+'/'+v[1]+'</strong><progress aria-label="'+r[2]+'" value="'+v[0]+'" max="'+v[1]+'"></progress><div class="dtp-desc">'+T(r[3],r[4])+'</div></div>'}).join('');if(el.__html!==html){el.__html=html;el.innerHTML=html;}}
var $=function(q,r){return(r||document).querySelector(q)},$$=function(q,r){return[].slice.call((r||document).querySelectorAll(q))};
function pageNo(){var m=location.pathname.match(/fasa-(\d)-/);return m?+m[1]:0}

function tagFields(){
  var P=pageNo();if(!P)return;
  $$('[data-k]').forEach(function(el){
    var k=el.getAttribute('data-k');if((el.type==='checkbox'&&!evidenceField(k))||k==='group'||k==='project'||k==='v_note')return;
    if(el.dataset.wj)return;el.dataset.wj='1';
    var ev=evidenceField(k),req=ALL[k]===P||ev,lab=(el.id?document.querySelector('label[for="'+el.id+'"]'):null)||el.closest('label');
    el.classList.add(req?'is-req':'is-opt');if(lab)lab.classList.add(req?'is-req':'is-opt');
    if(lab){var t=document.createElement('em');t.className='wj-tag '+(req?'req':'opt');t.innerHTML=ev?T('HASIL FASA','STAGE EVIDENCE'):req?T('WAJIB · pitch','REQUIRED · pitch'):T('pilihan','optional');lab.appendChild(t)}
  });
}
function bar(){
  var P=pageNo();if(!P||$('#wjBar'))return;
  var host=$('main .hub')||$('main .lay')||$('main');if(!host)return;
  var d=document.createElement('div');d.id='wjBar';d.className='wj-bar no-print';
  d.innerHTML='<div class="wj-t"><b id="wjCt"></b><span>'+T('medan wajib untuk pitching siap. Bukti hasil fasa juga diperlukan.','required pitch fields done. Stage evidence is also needed.')+'</span></div><div class="wj-a"><button type="button" id="wjFocus" aria-pressed="false">'+T('Fokus wajib sahaja','Required only')+'</button><a class="btn sm" href="ringkasan.html#pitch">'+T('Lihat dan cetak di Ringkasan','View and print in Summary')+' →</a></div>';
  host.parentNode.insertBefore(d,host);var note=document.createElement('span');note.id='wjEvidence';d.querySelector('.wj-t').appendChild(note);
  var f=$('#wjFocus');var on=false;try{on=localStorage.getItem('dt_focus')==='1'}catch(e){}
  function set(v){document.body.classList.toggle('wj-focus',v);f.setAttribute('aria-pressed',v);try{localStorage.setItem('dt_focus',v?'1':'0')}catch(e){}}
  set(on);f.addEventListener('click',function(){set(!document.body.classList.contains('wj-focus'))});
}
function paint(){
  var s=S(),P=pageNo();
  var ct=$('#wjCt');if(ct&&P){var x=count(P,s)+'/'+REQ[P].length;if(ct.textContent!==x)ct.textContent=x;var note=$('#wjEvidence');if(note){var msg=evidence(P,s)?'':P===4?T('Sahkan prototaip siap diuji.','Confirm prototype is ready to test.'):T('Catat sekurang-kurangnya satu maklum balas bagi setiap 3 pengguna.','Record at least one feedback item for each of 3 users.');if(note.innerHTML!==msg)note.innerHTML=msg}}
  var done=0;for(var p=1;p<=5;p++)if(complete(p,s))done++;
  $$('.prog b').forEach(function(b){if(b.textContent!=String(done))b.textContent=done});
  $$('a[href^="fasa-"]').forEach(function(a){
    var m=a.getAttribute('href').match(/fasa-(\d)-/);if(!m)return;var p=+m[1];
    if(!(a.classList.contains('pn')||a.closest('.gd-card')))return;
    var host=a.querySelector('.more')||a;var b=a.querySelector('.wj-chip');if(!b){b=document.createElement('span');b.className='wj-chip';host.appendChild(b)}
    var st=state(p,s),h=T('Wajib ','Required ')+count(p,s)+'/'+REQ[p].length+' · '+(st==='complete'?T('Lengkap','Complete'):st==='progress'?T('Dalam proses','In progress'):T('Belum mula','Not started'));if(b.innerHTML!==h)b.innerHTML=h;b.classList.toggle('ok',complete(p,s));
    
  });
  progressStrip();fillMiss();var rb=$('#wjSum');if(rb){var t=total(),y=t[0]+'/'+t[1];if(rb.textContent!==y)rb.textContent=y}
}
function summary(){
  var m=$('.lay .main');if(!m||!/ringkasan/.test(location.pathname)||$('#wjMiss'))return;
  m.id='pitch';
  // Preserve the existing layout; expose the new DT48 textual outcomes in the optional appendix.
  var extras={Definisi:[['p_role','Peranan / konteks persona','Persona role / context']],Prototaip:[['p_cost','Kos prototaip','Prototype cost'],['p_build_notes','Catatan binaan','Build notes']],Uji:[['t_v2_status','Status V2','V2 status'],['decision','Keputusan selepas ujian','Decision after testing']]};
  $$('.pan',m).forEach(function(pan){var h=pan.querySelector('h2 span[lang="ms"]');if(!h||!extras[h.textContent.trim()])return;extras[h.textContent.trim()].forEach(function(x){if(m.querySelector('[data-show="'+x[0]+'"]'))return;var e=document.createElement('div');e.className='sum opt';e.innerHTML='<h3>'+T(x[1],x[2])+'</h3><p class="v" data-show="'+x[0]+'"></p>';pan.appendChild(e)})});

  $$('.sum [data-show]',m).forEach(function(p){var k=p.dataset.show;if(!ALL[k]&&!evidenceField(k)&&k!=='group'&&k!=='sup'&&k!=='project')p.parentNode.classList.add('opt')});
  var d=document.createElement('div');d.id='wjMiss';d.className='no-print';m.insertBefore(d,m.firstChild);
  var o=document.createElement('label');o.className='wj-opt no-print';o.innerHTML='<input type="checkbox" id="wjOpt"> '+T('Sertakan jawapan pilihan dalam cetakan (lampiran)','Include optional answers in the printout (appendix)');
  m.insertBefore(o,d.nextSibling);
  $('#wjOpt').addEventListener('change',function(e){document.body.classList.toggle('show-opt',e.target.checked)});
  var nm=['Empati','Definisi','Idea','Prototaip','Uji'];
  $$('.pan',m).forEach(function(pan){var h=pan.querySelector('h2 span');if(!h||!pan.querySelector('.sum [data-show]'))return;var i=nm.indexOf(h.textContent.trim());if(i<0||pan.id)return;
    pan.id='ph'+(i+1);var e=document.createElement('em');e.className='wj-tag req wj-ph';e.dataset.p=i+1;pan.querySelector('h2').appendChild(e)});
  var nav=document.createElement('nav');nav.className='wj-jump no-print';nav.id='wjJump';nav.innerHTML=[1,2,3,4,5].map(function(p){return '<a href="#ph'+p+'">'+p+' · '+T(NAME[p][0],NAME[p][1])+' <i data-p="'+p+'"></i></a>'}).join('')+'<a href="#pitchScript">'+T('Pitch','Pitch')+'</a>';
  m.insertBefore(nav,d);
  var ps=document.createElement('div');ps.className='pan';ps.id='pitchScript';m.appendChild(ps);
  fillMiss();
}
function pitchDefaults(s,en){
 function txt(k){return String(s[k]==null?'':s[k]).trim()}
 var steps=['scr1','scr2','scr3'].map(txt);var demo=steps.every(Boolean)?steps.map(function(v,i){return (i+1)+'. '+v}).join('\n'):'';
 return {pitch_quote:txt('quotes').split('\n')[0],pitch_need:txt('ps_user')&&txt('ps_need')?txt('ps_user')+(en?' needs ':' perlukan ')+txt('ps_need')+(txt('ps_why')?(en?' because ':' kerana ')+txt('ps_why'):''):'',pitch_idea:txt('pi_sol')||txt('chosen'),pitch_demo:demo,pitch_learn:[txt('learn'),txt('change')].filter(Boolean).join('\n')||txt('pi_imp')};
}
window.DT_REQ.pitchDefaults=pitchDefaults;
function pitchLines(s){var d=pitchDefaults(s,document.body.dataset.lang==='en'),meta={};try{meta=JSON.parse(localStorage.getItem('dtstudio.pitch.auto')||'{}')||{}}catch(e){}
 function v(k){var old=String(s[k]||'');return String((Object.prototype.hasOwnProperty.call(d,k)&&((!Object.prototype.hasOwnProperty.call(s,k))||(typeof meta[k]==='string'&&old===meta[k])))?d[k]:old).trim()}
 return [[T('1 Masalah (petikan pengguna)','1 Problem (user quote)'),v('pitch_quote')],[T('2 Keperluan','2 Need'),v('pitch_need')],[T('3 Idea','3 Idea'),v('pitch_idea')],[T('4 Demo','4 Demo'),v('pitch_demo')],[T('5 Kami belajar','5 We learned'),v('pitch_learn')],[T('6 Soalan kepada pengguna','6 Question for the user'),v('pitch_ask')]]}
function fillMiss(){
  var d=$('#wjMiss');if(!d)return;var s=S(),h='',t=total();
  $$('.wj-ph').forEach(function(e){var p=+e.dataset.p,c=count(p,s),x=c+'/'+REQ[p].length+(complete(p,s)?' ✓':'');if(e.textContent!==x)e.textContent=x});
  $$('#wjJump i').forEach(function(e){var p=+e.dataset.p,c=count(p,s),x=c+'/'+REQ[p].length;if(e.textContent!==x)e.textContent=x;e.className=complete(p,s)?'ok':''});
  var ps=$('#pitchScript');if(ps){var ph='<h2>'+T('Skrip pitch (disusun automatik)','Pitch script (auto-composed)')+'</h2>'+pitchLines(s).map(function(r){var v=r[1];return '<div class="sum"><h3>'+r[0]+'</h3><p class="v">'+(v?v.replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]}):'')+'</p></div>'}).join('');if(ps.__o!==ph){ps.__o=ph;ps.innerHTML=ph}}
  var lab=Object.assign({},LBL,{proto_type:T('Jenis prototaip','Prototype type'),ps_why:T('Kerana (insight)','Because (insight)'),hmw_pick:T('HMW dipilih','Chosen HMW')});$$('.sum').forEach(function(x){var p=x.querySelector('[data-show]');if(p)lab[p.dataset.show]=x.querySelector('h3').innerHTML});
  for(var p=1;p<=5;p++){var miss=REQ[p].filter(function(k){return!has(s,k)});
    if(miss.length)h+='<li><a href="'+PAGE[p]+'">'+T('Fasa '+p+' ('+NAME[p][0]+')','Stage '+p+' ('+NAME[p][1]+')')+'</a>: '+miss.map(function(k){return lab[k]||k}).join(', ')+'</li>'}
  if(!evidence(4,s))h+='<li><a href="'+PAGE[4]+'">'+T('Prototaip: sahkan sedia diuji','Prototype: confirm ready for testing')+'</a></li>';if(!evidence(5,s))h+='<li><a href="'+PAGE[5]+'">'+T('Uji: maklum balas 3 pengguna','Test: feedback from 3 users')+'</a></li>';var out=h?'<div class="wj-miss"><b>'+T('Wajib untuk pitching: '+t[0]+'/'+t[1]+'. Masih kosong:','Required for pitching: '+t[0]+'/'+t[1]+'. Still empty:')+'</b><ul>'+h+'</ul></div>':'<div class="wj-miss" style="border-left-color:#d4f53c"><b>'+T('✓ Semua '+t[1]+' medan wajib sudah diisi. Sedia dicetak.','✓ All '+t[1]+' required fields are filled. Ready to print.')+'</b></div>';if(d.__o!==out){d.__o=out;d.innerHTML=out}var ev=$('#protoEvidence');if(ev){var et=evidence(4,s)?T('Disahkan sedia diuji','Confirmed ready for testing'):T('Belum disahkan','Not yet confirmed');if(ev.innerHTML!==et)ev.innerHTML=et}var final=allComplete(s);document.body.classList.toggle('summary-draft',!final);var btn=$('[data-print]');if(btn){var label=final?T('Cetak Ringkasan Akhir / Simpan PDF','Print Final Summary / Save PDF'):T('Cetak Draf','Print Draft');if(btn.innerHTML!==label)btn.innerHTML=label}var status=$('#printStatus');if(status){var st=(final?T('RINGKASAN AKHIR','FINAL SUMMARY'):T('DRAF — belum lengkap','DRAFT — incomplete'))+' · '+t[0]+'/'+t[1];if(status.innerHTML!==st)status.innerHTML=st}
}
function init(){tagFields();bar();summary();paint();
  document.addEventListener('input',function(){setTimeout(paint,30)});
  document.addEventListener('change',function(){setTimeout(paint,30)});
  window.addEventListener('storage',paint);document.addEventListener('dt:data-updated',paint);document.addEventListener('dt:progress-updated',function(){setTimeout(paint,30)});window.addEventListener('focus',paint);
  var mo=new MutationObserver(function(records){if(!records.some(function(r){return Array.from(r.addedNodes).some(function(n){return n.nodeType===1&&(n.matches('[data-k],a[href^="fasa-"]')||n.querySelector('[data-k],a[href^="fasa-"]'))})}))return;tagFields();clearTimeout(window.__wj);window.__wj=setTimeout(paint,80)});mo.observe(document.body,{childList:true,subtree:true});
  window.addEventListener('pageshow',paint);window.addEventListener('beforeprint',paint);document.addEventListener('click',function(){setTimeout(paint,30)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
