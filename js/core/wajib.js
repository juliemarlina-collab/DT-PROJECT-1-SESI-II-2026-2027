/* Medan WAJIB untuk pitching + sambungan antara halaman (indeks, panduan, fasa, ringkasan). */
(function(){
'use strict';
var REQ={1:['user','context','quotes','insight'],2:['ps_user','ps_need','ps_why','hmw_pick'],3:['chosen','chosen_why'],4:['assume','proto_type','proto_materials'],5:['learn','change','pi_prob','pi_sol','pi_imp']};
var PAGE={1:'fasa-1-empati.html',2:'fasa-2-definisi.html',3:'fasa-3-idea.html',4:'fasa-4-prototaip.html',5:'fasa-5-uji.html'};
var NAME={1:['Empati','Empathise'],2:['Definisi','Define'],3:['Idea','Ideate'],4:['Prototaip','Prototype'],5:['Uji','Test']};
var OFF={1:0,2:4,3:8,4:10,5:13};var ALL={};Object.keys(REQ).forEach(function(p){REQ[p].forEach(function(k){ALL[k]=+p})});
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
function wnum(k){var p=ALL[k];return p?OFF[p]+REQ[p].indexOf(k)+1:0}
window.DT_REQ={wnum:wnum,LBL:LBL,REQ:REQ,ALL:ALL,PAGE:PAGE,count:count,complete:complete,total:total,evidence:evidence,allComplete:allComplete,state:state};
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
    el.classList.add(req?'is-req':'is-opt');if(lab)lab.classList.add(req?'is-req':'is-opt');if(req&&!ev){el.classList.add('wp'+P);if(lab)lab.classList.add('wp'+P)}
    if(lab){var t=document.createElement('em');t.className='wj-tag '+(req?'req':'opt')+(req&&!ev?' wp'+P:'');t.innerHTML=ev?T('HASIL FASA','STAGE EVIDENCE'):req?'W'+wnum(k)+' · '+T('WAJIB','REQUIRED'):T('pilihan','optional');lab.appendChild(t);var sn=FS()[k];if(sn){var c=document.createElement('em');c.className='wj-tag sl';c.innerHTML=T('Slaid ','Slide ')+sn;lab.appendChild(c)}}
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
var _FS=null;
function FS(){if(_FS)return _FS;_FS={};SL.forEach(function(sl){sl.f.forEach(function(f){var ks=f==='#test'?['t1_name','t1_like','t1_wish','t1_what','t2_name','t2_like','t2_wish','t2_what','t3_name','t3_like','t3_wish','t3_what']:f.g?f.g:[f];ks.forEach(function(k){if(!_FS[k])_FS[k]=sl.n})})});return _FS}
function phaseSlides(p){return SL.filter(function(sl){return sl.p===p||sl.f.some(function(f){return typeof f==='string'&&ALL[f]===p})}).map(function(sl){return sl})}
function slideMap(){var P=pageNo();if(!P)return;var hero=document.querySelector('main section.ph');if(!hero)return;
  var el=$('#dtSlideMap');var s=S(),sls=phaseSlides(P),ok=sls.filter(function(sl){return slideStat(sl,s).ok}).length;
  var html='<div class="wrap"><div class="sm-in wp'+P+'"><b>'+T('Hasil fasa ini masuk dalam slaid pembentangan','This stage feeds your presentation slides')+'</b>'+
   '<span class="sm-chips">'+sls.map(function(sl){var st=slideStat(sl,s);return '<a class="sm-chip'+(st.ok?' ok':'')+'" href="ringkasan.html#sl'+sl.n+'">'+T('Slaid ','Slide ')+sl.n+' · '+T(sl.t[0],sl.t[1])+(st.ok?' ✓':'')+'</a>'}).join('')+'</span>'+
   '<small>'+T('Label W = wajib untuk pembentangan. Label "Slaid N" = slaid yang guna jawapan itu. ','W label = required for the pitch. "Slide N" label = the slide that uses that answer. ')+ok+'/'+sls.length+' '+T('slaid siap.','slides ready.')+'</small></div></div>';
  if(!el){el=document.createElement('div');el.id='dtSlideMap';el.className='no-print';hero.insertAdjacentElement('afterend',el)}
  if(el.__h!==html){el.__h=html;el.innerHTML=html}}
function slideInfo(){var pn=location.pathname.split('/').pop()||'index.html';if(!/^panduan\.html$/.test(pn))return;var host=document.querySelector('main#main, main');if(!host)return;
  var el=$('#dtSlideInfo'),s=S(),done=slidesDone(s);
  var html='<div class="wrap"><div class="si-in"><b>'+T('Apa yang perlu siap untuk pembentangan','What must be ready for the presentation')+'</b><ol><li>'+T('Isi medan berlabel W (18 semuanya) dan label "Slaid N" dalam setiap fasa.','Fill the fields labelled W (18 in total) and "Slide N" in every stage.')+'</li><li>'+T('Buka Ringkasan dan semak "Slaid siap" sehingga semua hijau. Slaid 1 dan 17 ialah muka depan dan pasukan.','Open Summary and check "Slides ready" until all are green. Slides 1 and 17 are the cover and team.')+'</li><li>'+T('Salin teks setiap slaid ke deck templat, atau cetak PDF dan hantar kepada pensyarah.','Copy each slide\'s text into the template deck, or print the PDF and send it to your lecturer.')+'</li><li>'+T('Dalam senarai Panduan di bawah, cari label berwarna W. Itulah aktiviti yang hasilnya mesti ada untuk slaid. Aktiviti tanpa label W ialah latihan sokongan.','In the Guide list below, look for the coloured W labels. Those are the activities whose results must go into your slides. Activities without a W label are supporting practice.')+'</li></ol><div class="si-leg">'+[1,2,3,4,5].map(function(p){return '<em class="wj-tag req wp'+p+'">'+T('Fasa ','Stage ')+p+' · '+T(NAME[p][0],NAME[p][1])+'</em>'}).join('')+'<em class="wj-tag sl">'+T('Slaid N','Slide N')+'</em></div><p>'+T('Slaid siap: ','Slides ready: ')+'<b>'+done+' / 17</b> · <a href="ringkasan.html">'+T('Buka Ringkasan','Open Summary')+'</a></p></div></div>';
  if(!el){el=document.createElement('div');el.id='dtSlideInfo';el.className='no-print';var hero=host.querySelector('section.ph, .md-hero, .hero');if(hero&&hero.parentNode===host)hero.insertAdjacentElement('afterend',el);else host.insertBefore(el,host.firstChild)}
  if(el.__h!==html){el.__h=html;el.innerHTML=html}}
function panduanMarks(){if(!/panduan\.html$/.test(location.pathname))return;
  $$('.md-group a[href*="activity="]').forEach(function(a){if(a.dataset.wm)return;a.dataset.wm='1';var m=a.getAttribute('href').match(/activity=([a-z0-9]+)/);if(!m||!RULES[m[1]])return;
    var ks=RULES[m[1]].filter(function(k){return ALL[k]&&!evidenceField(k)});if(!ks.length)return;
    var p=ALL[ks[0]],sl={};ks.forEach(function(k){var n=FS()[k];if(n)sl[n]=1});
    var h='<em class="wj-tag req wp'+p+'">'+ks.map(function(k){return 'W'+wnum(k)}).join(' · ')+'</em>'+Object.keys(sl).map(function(n){return '<em class="wj-tag sl">'+T('Slaid ','Slide ')+n+'</em>'}).join('');
    var lb=a.querySelector('.md-label');if(lb){lb.insertAdjacentHTML('beforeend','<span class="md-wj">'+h+'</span>');a.classList.add('md-req','wp'+p)}})}
function paint(){
  var s=S(),P=pageNo();slideMap();slideInfo();panduanMarks();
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
  var nm=['Empati','Definisi','Idea','Prototaip','Uji'],first=null;
  $$('.pan',m).forEach(function(pan){var h=pan.querySelector('h2 span');if(!h||pan.classList.contains('no-print'))return;
    if(pan.querySelector('[data-show=group]')&&pan.querySelector('[data-show=sup]')){pan.parentNode.removeChild(pan);return}
    var i=nm.indexOf(h.textContent.trim());if(i<0||!pan.querySelector('.sum'))return;pan.classList.add('appx');pan.dataset.p=i+1;if(!first)first=pan;
    var t=pan.querySelector('h2');t.insertAdjacentHTML('beforeend','<em class="wj-tag opt">'+T('lampiran pilihan','optional appendix')+'</em>')});
  var sh=document.createElement('section');sh.id='pitchSheet';sh.className='pitch-sheet';if(first)m.insertBefore(sh,first);else m.appendChild(sh);
  var nav=document.createElement('nav');nav.className='wj-jump no-print';nav.id='wjJump';nav.innerHTML=[1,2,3,4,5].map(function(p){return '<a class="wp'+p+'" href="#sh'+p+'">'+p+' · '+T(NAME[p][0],NAME[p][1])+' <i data-p="'+p+'"></i></a>'}).join('')+'<a class="wp0" href="#shf">'+T('Akhir','Final')+'</a><a href="#pitchScript">'+T('Skrip pitch','Pitch script')+'</a>';
  m.insertBefore(nav,d);
  fillMiss();
}

/* ===== 17 slaid pembentangan: setiap slaid ambil data daripada medan sedia ada ===== */
var LX={int1:T('Petikan 1','Quote 1'),int2:T('Petikan 2','Quote 2'),int3:T('Petikan 3','Quote 3'),em_say:T('Berkata','Says'),em_think:T('Berfikir','Thinks'),em_do:T('Melakukan','Does'),em_feel:T('Merasa','Feels'),em_pain:T('Kesukaran','Pains'),em_gain:T('Harapan','Gains'),p_name:T('Nama persona','Persona name'),p_role:T('Peranan / umur / konteks','Role / age / context'),p_goal:T('Matlamat utama','Main goal'),p_pain:T('3 kesukaran utama','Top 3 pains'),hmw1:T('HMW 1','HMW 1'),hmw2:T('HMW 2','HMW 2'),hmw3:T('HMW 3','HMW 3'),id_sc1:T('Variasi SCAMPER 1','SCAMPER variation 1'),id_sc2:T('Variasi SCAMPER 2','SCAMPER variation 2'),id_sc3:T('Variasi SCAMPER 3','SCAMPER variation 3'),id_combo1:T('Konsep 1','Concept 1'),id_combo2:T('Konsep 2','Concept 2'),id_combo3:T('Konsep 3','Concept 3'),scr1:T('Langkah 1','Step 1'),scr2:T('Langkah 2','Step 2'),scr3:T('Langkah 3','Step 3'),plink:T('Gambar / video prototaip','Prototype photo / video'),test_task:T('Tugasan ujian','Test task'),rf_user:T('Tentang pengguna kami','About our user'),rf_idea:T('Tentang idea kami','About our idea'),rf_self:T('Tentang diri kami','About ourselves'),rf_again:T('Jika buat lagi','If we did it again'),im_plan:T('Pelan 4 langkah (Plan, Bina, Uji, Baiki)','4-step plan (Plan, Build, Test, Improve)'),im_risk:T('Risiko terbesar dan cara menanganinya','Biggest risk and how we handle it'),ai_1:T('Empati: apa ditanya, apa digunakan','Empathy: what asked, what used'),ai_2:T('Definisi: apa ditanya, apa digunakan','Define: what asked, what used'),ai_3:T('Idea: apa ditanya, apa digunakan','Ideate: what asked, what used'),ai_4:T('Prototaip: apa ditanya, apa digunakan','Prototype: what asked, what used'),ai_5:T('Uji: apa ditanya, apa digunakan','Test: what asked, what used'),ai_ref:T('Rujukan (buku, laman web, orang)','References (books, sites, people)'),idea:T('8 idea (Crazy 8)','8 ideas (Crazy 8)')};
var SL=[
 {n:3,p:1,t:['Masalah','The problem'],f:['user','context','quotes']},
 {n:4,p:1,t:['Siapa kami temui','Who we talked to'],f:['int1','int2','int3']},
 {n:5,p:1,t:['Peta empati','Empathy map'],f:['em_say','em_think','em_do','em_feel','em_pain','em_gain','insight']},
 {n:6,p:2,t:['Persona','Persona'],f:['p_name','p_role','p_goal','p_pain']},
 {n:7,p:2,t:['POV dan HMW','POV and HMW'],f:['ps_user','ps_need','ps_why','hmw1','hmw2','hmw3','hmw_pick']},
 {n:8,p:3,t:['Idea dan pilihan kami','Ideas and our choice'],f:[{g:['idea1','idea2','idea3','idea4','idea5','idea6','idea7','idea8'],l:'idea'},'id_sc1','id_sc2','id_sc3','id_combo1','id_combo2','id_combo3','chosen','chosen_why']},
 {n:9,p:3,t:['Penyelesaian kami','Our solution'],f:['scr1','scr2','scr3']},
 {n:10,p:4,t:['Prototaip kami','Our prototype'],f:['assume','proto_type','proto_materials','plink'],ev:4},
 {n:11,p:5,t:['Apa kata penguji','What testers said'],f:['test_task','#test'],ev:5},
 {n:12,p:5,t:['Prototaip V1 ke V2','Prototype V1 to V2'],f:['change']},
 {n:13,p:6,t:['Apa kami belajar','What we learned'],f:['learn','rf_user','rf_idea','rf_self','rf_again']},
 {n:14,p:6,t:['Siapa yang mendapat manfaat','Who benefits'],f:['pi_prob','pi_sol','pi_imp']},
 {n:15,p:6,t:['Dari reka bentuk ke pelaksanaan','From design to implement'],f:['im_plan','im_risk']},
 {n:16,p:6,t:['Bagaimana kami guna AI (pilihan)','How we used AI (optional)'],f:['ai_1','ai_2','ai_3','ai_4','ai_5','ai_ref']}
];
var GRP={0:['Pengenalan','Introduction'],1:['Fasa 1 · Empati','Stage 1 · Empathise'],2:['Fasa 2 · Definisi','Stage 2 · Define'],3:['Fasa 3 · Idea','Stage 3 · Ideate'],4:['Fasa 4 · Prototaip','Stage 4 · Prototype'],5:['Fasa 5 · Uji','Stage 5 · Test'],6:['Persiapan akhir','Final preparation']};
function lbl(k){return LBL[k]||LX[k]||k}
function fval(s,f){if(f==='#test'){return [1,2,3].map(function(u){var nm=String(s['t'+u+'_name']||'').trim();return [T('Pengguna ','User ')+u+(nm?' · '+nm:''),[['Suka','Likes','like'],['Harap','Wishes','wish'],['Bagaimana jika','What if','what']].map(function(x){var v=String(s['t'+u+'_'+x[2]]||'').trim();return v?x[0]+': '+v:''}).filter(Boolean)]})}
  if(f&&f.g)return f.g.map(function(k,i){var v=String(s[k]||'').trim();return v?(i+1)+'. '+v:''}).filter(Boolean).join('\n');
  return String(s[f]==null?'':s[f]).trim()}
/* slaid tanpa medan W: semua medan ini mesti diisi sebelum slaid dikira lengkap */
var MINF={4:['int1','int2','int3'],6:['p_name','p_role','p_goal','p_pain'],9:['scr1','scr2','scr3'],15:['im_plan','im_risk']};
function slideStat(sl,s){var req=sl.f.filter(function(f){return typeof f==='string'&&ALL[f]}),filled=req.filter(function(k){return has(s,k)}).length,
  any=sl.f.some(function(f){if(f==='#test')return [1,2,3].some(function(u){return ['like','wish','what'].some(function(k){return has(s,'t'+u+'_'+k)})});return !!fval(s,f)});
  var mn=MINF[sl.n],ok=req.length?(filled===req.length&&(!sl.ev||evidence(sl.ev,s))):(mn?mn.every(function(k){return has(s,k)}):any);
  return {ok:ok,req:req.length,filled:filled,any:any}}
function slidesDone(s){var n=0;var mem=[1,2,3,4,5,6,7].some(function(i){return has(s,'m'+i)});
  if(has(s,'group')&&has(s,'project'))n++;
  if(allComplete(s))n++;
  SL.forEach(function(sl){if(slideStat(sl,s).ok)n++});
  if(mem)n++;return n}
function slideText(n,s){var sl=SL.filter(function(x){return x.n===n})[0];if(!sl)return '';var en=document.body.dataset.lang==='en',ix=en?1:0;
  function plain(h){var d=document.createElement('div');d.innerHTML=h;var sp=d.querySelector('[lang="'+(en?'en':'ms')+'"]');return (sp||d).textContent}
  var out=['Slaid '+n+' · '+sl.t[ix]];
  sl.f.forEach(function(f){if(f==='#test'){fval(s,f).forEach(function(r){if(r[1].length)out.push(plain(r[0])+': '+r[1].join(' | '))});return}
    var v=fval(s,f);if(v)out.push(plain(f.g?lbl(f.l):lbl(f))+': '+v.replace(/\n/g,' / '))});
  return out.join('\n')}
function esc(v){return String(v).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function sheet(s){
  var mem=[1,2,3,4,5,6,7].map(function(i){return String(s['m'+i]||'').trim()}).filter(Boolean);
  var EMP='<span class="sh-empty">'+T('BELUM DIISI','NOT FILLED YET')+'</span>';
  function val(v){v=String(v==null?'':v).trim();return v?esc(v).replace(/\n/g,'<br>'):EMP}
  var h='<div class="sh-cover"><span class="sh-kick">'+T('Slaid 1 · Muka depan · DEE40202 Project 1','Slide 1 · Cover · DEE40202 Project 1')+'</span><div class="sh-grid">'+
   '<div class="sh-f"><small>'+T('Nama kumpulan','Group name')+'</small><b>'+val(s.group)+'</b></div>'+
   '<div class="sh-f"><small>'+T('Nama penyelia','Supervisor')+'</small><b>'+val(s.sup)+'</b></div>'+
   '<div class="sh-f wide"><small>'+T('Tajuk inovasi','Innovation title')+'</small><b>'+val(s.project)+'</b></div>'+
   '<div class="sh-f wide"><small>'+T('Ahli kumpulan','Group members')+'</small>'+(mem.length?'<ol class="sh-mem">'+mem.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol>':'<b>'+EMP+'</b>')+'</div></div>'+
   '<p class="sh-key">'+T('18 hasil WAJIB, kod warna ikut fasa. W1 hingga W18.','18 REQUIRED outcomes, colour-coded by stage. W1 to W18.')+'</p>'+'<p class="sh-key">'+T('Nombor slaid dalam laporan ini sama dengan nombor slaid dalam deck pembentangan (templat DEE40202 Project 1).','Slide numbers in this report match the numbers in the presentation deck (DEE40202 Project 1 template).')+'</p></div>';
  var done=slidesDone(s);
  h+='<p class="sh-done">'+T('Slaid siap: '+done+' / 17','Slides ready: '+done+' / 17')+' <small>'+T('Slaid 1 dan 17 ialah muka depan dan pasukan; slaid 2 dikira siap bila 5 fasa lengkap.','Slides 1 and 17 are cover and team; slide 2 counts once all 5 stages are done.')+'</small></p>';
  function card(n,cls,title,body,stat,copy){return '<div class="sh-ph '+cls+(stat&&stat.ok?' ok':'')+'" id="sl'+n+'"><div class="sh-hd"><b>'+T('Slaid '+n+' · ',' Slide '+n+' · ')+title+'</b><span>'+(stat?(stat.ok?'✓':(stat.req?stat.filled+'/'+stat.req:T('kosong','empty'))):'')+'</span></div>'+body+(copy?'<button type="button" class="sh-copy no-print" data-copyslide="'+n+'">'+T('Salin teks slaid','Copy slide text')+'</button>':'')+'</div>'}
  h+='<div class="sh-phase wp0"><b>'+T(GRP[0][0],GRP[0][1])+'</b></div>';
  var cyc=[[1,'user'],[2,'hmw_pick'],[3,'chosen'],[4,'proto_type'],[5,'change']].map(function(r){var v=String(s[r[1]]||'').trim();return '<div class="sh-it wp'+r[0]+(v?'':' miss')+'"><i>'+r[0]+'</i><div><small>'+T(NAME[r[0]][0],NAME[r[0]][1])+'</small><p>'+val(v)+'</p></div></div>'}).join('');
  h+=card(2,'wp0',T('Kitaran DT (ringkasan automatik)','DT cycle (auto summary)'),cyc,null,false);
  var lastG=-1;
  SL.forEach(function(sl){
    if(sl.p!==lastG){lastG=sl.p;var pc=sl.p>=1&&sl.p<=5?' wp'+sl.p:' wp0';h+='<div class="sh-phase'+pc+'" id="'+(sl.p<=5?'sh'+sl.p:'shf')+'"><b>'+T(GRP[sl.p][0],GRP[sl.p][1])+'</b>'+(sl.p<=5?'<span>'+count(sl.p,s)+'/'+REQ[sl.p].length+(complete(sl.p,s)?' ✓':'')+'</span>':'')+'</div>'}
    var st=slideStat(sl,s),rows='';
    sl.f.forEach(function(f){
      if(f==='#test'){fval(s,f).forEach(function(r,i){var L=r[1];rows+='<div class="sh-it sh-test"><i>U'+(i+1)+'</i><div><small>'+r[0]+'</small><p>'+(L.length?L.map(esc).join('<br>'):EMP)+'</p></div></div>'});return}
      var k=f.g?f.l:f,v=fval(s,f),w=ALL[k]?'W'+wnum(k):'•';
      if(!v&&!ALL[k])return;
      rows+='<div class="sh-it'+(v?'':' miss')+'"><i>'+w+'</i><div><small>'+lbl(k)+'</small><p>'+val(v)+'</p></div></div>'});
    if(!rows)rows='<div class="sh-it opt"><i>•</i><div><p class="sh-none">'+T('Tiada isian (pilihan).','Nothing entered (optional).')+'</p></div></div>';
    if(sl.ev===4)rows+='<p class="sh-ev '+(evidence(4,s)?'ok':'')+'">'+(evidence(4,s)?T('✓ Prototaip disahkan sedia diuji','✓ Prototype confirmed ready for testing'):T('Prototaip belum disahkan sedia diuji','Prototype not yet confirmed ready for testing'))+'</p>';
    if(sl.ev===5)rows+='<p class="sh-ev '+(evidence(5,s)?'ok':'')+'">'+(evidence(5,s)?T('✓ Maklum balas 3 pengguna direkodkan','✓ Feedback from 3 users recorded'):T('Maklum balas 3 pengguna belum lengkap','Feedback from 3 users incomplete'))+'</p>';
    h+=card(sl.n,sl.p>=1&&sl.p<=5?'wp'+sl.p:'wp0',T(sl.t[0],sl.t[1]),rows,st,true)});
  var memb=[1,2,3,4,5,6,7].map(function(i){return String(s['m'+i]||'').trim()}).filter(Boolean);
  h+=card(17,'wp0',T('Pasukan dan soalan','Team and questions'),'<div class="sh-it"><i>•</i><div><small>'+T('Ahli kumpulan','Group members')+'</small><p>'+(memb.length?memb.map(esc).join(', '):EMP)+'</p></div></div>',null,false);
  h+='<div class="sh-ph sh-pitch" id="pitchScript"><div class="sh-hd"><b>'+T('Skrip pitch (disusun automatik)','Pitch script (auto-composed)')+'</b></div>'+pitchLines(s).map(function(r){return '<div class="sh-it"><i>•</i><div><small>'+r[0]+'</small><p>'+(r[1]?esc(r[1]):'<span class="sh-empty">—</span>')+'</p></div></div>'}).join('')+'</div>';
  return h}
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
  var shEl=$('#pitchSheet');if(shEl){var sh=sheet(s);if(shEl.__o!==sh){shEl.__o=sh;shEl.innerHTML=sh}}
  $$('#wjJump i').forEach(function(e){var p=+e.dataset.p,c=count(p,s),x=c+'/'+REQ[p].length;if(e.textContent!==x)e.textContent=x;e.className=complete(p,s)?'ok':''});
  var lab=Object.assign({},LBL,{proto_type:T('Jenis prototaip','Prototype type'),ps_why:T('Kerana (insight)','Because (insight)'),hmw_pick:T('HMW dipilih','Chosen HMW')});$$('.sum').forEach(function(x){var p=x.querySelector('[data-show]');if(p)lab[p.dataset.show]=x.querySelector('h3').innerHTML});
  for(var p=1;p<=5;p++){var miss=REQ[p].filter(function(k){return!has(s,k)});
    if(miss.length)h+='<li><a href="'+PAGE[p]+'">'+T('Fasa '+p+' ('+NAME[p][0]+')','Stage '+p+' ('+NAME[p][1]+')')+'</a>: '+miss.map(function(k){return lab[k]||k}).join(', ')+'</li>'}
  if(!evidence(4,s))h+='<li><a href="'+PAGE[4]+'">'+T('Prototaip: sahkan sedia diuji','Prototype: confirm ready for testing')+'</a></li>';if(!evidence(5,s))h+='<li><a href="'+PAGE[5]+'">'+T('Uji: maklum balas 3 pengguna','Test: feedback from 3 users')+'</a></li>';var out=h?'<div class="wj-miss"><b>'+T('Wajib untuk pitching: '+t[0]+'/'+t[1]+'. Masih kosong:','Required for pitching: '+t[0]+'/'+t[1]+'. Still empty:')+'</b><ul>'+h+'</ul></div>':'<div class="wj-miss" style="border-left-color:#d4f53c"><b>'+T('✓ Semua '+t[1]+' medan wajib sudah diisi. Sedia dicetak.','✓ All '+t[1]+' required fields are filled. Ready to print.')+'</b></div>';if(d.__o!==out){d.__o=out;d.innerHTML=out}var ev=$('#protoEvidence');if(ev){var et=evidence(4,s)?T('Disahkan sedia diuji','Confirmed ready for testing'):T('Belum disahkan','Not yet confirmed');if(ev.innerHTML!==et)ev.innerHTML=et}var final=allComplete(s);document.body.classList.toggle('summary-draft',!final);var btn=$('[data-print]');if(btn){var label=final?T('Cetak Ringkasan Akhir / Simpan PDF','Print Final Summary / Save PDF'):T('Cetak Draf','Print Draft');if(btn.innerHTML!==label)btn.innerHTML=label}var status=$('#printStatus');if(status){var st=(final?T('RINGKASAN AKHIR','FINAL SUMMARY'):T('DRAF — belum lengkap','DRAFT — incomplete'))+' · '+t[0]+'/'+t[1];if(status.innerHTML!==st)status.innerHTML=st}
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-copyslide]');if(!b)return;var t=slideText(+b.dataset.copyslide,S());var done=function(){var o=b.innerHTML;b.innerHTML=T('Disalin ✓','Copied ✓');setTimeout(function(){b.innerHTML=o},1400)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,done);else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(x){}document.body.removeChild(ta);done()}});
window.DT_INT=function(){return {SL:SL,GRP:GRP,NAME:NAME,REQ:REQ,ALL:ALL,lbl:lbl,fval:fval,has:has,wnum:wnum,slideStat:slideStat,slidesDone:slidesDone,evidence:evidence,allComplete:allComplete,pitchLines:pitchLines,S:S}};
function init(){tagFields();bar();summary();if(/ringkasan/.test(location.pathname)&&!window.DT_DECK){var sd=document.createElement('script');sd.src='./js/core/slidedeck.js?v=4.9.5';document.head.appendChild(sd)}paint();
  document.addEventListener('input',function(){setTimeout(paint,30)});
  document.addEventListener('change',function(){setTimeout(paint,30)});
  window.addEventListener('storage',paint);document.addEventListener('dt:data-updated',paint);document.addEventListener('dt:progress-updated',function(){setTimeout(paint,30)});window.addEventListener('focus',paint);
  var mo=new MutationObserver(function(records){if(!records.some(function(r){return Array.from(r.addedNodes).some(function(n){return n.nodeType===1&&(n.matches('[data-k],a[href^="fasa-"]')||n.querySelector('[data-k],a[href^="fasa-"]'))})}))return;tagFields();clearTimeout(window.__wj);window.__wj=setTimeout(paint,80)});mo.observe(document.body,{childList:true,subtree:true});
  window.addEventListener('pageshow',paint);window.addEventListener('beforeprint',paint);document.addEventListener('click',function(){setTimeout(paint,30)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
