/* Medan WAJIB untuk pitching + sambungan antara halaman (indeks, panduan, fasa, ringkasan). */
(function(){
'use strict';
var REQ={1:['user','context','quotes','insight'],2:['ps_user','ps_need','ps_why','hmw_pick'],3:['chosen','chosen_why'],4:['assume','proto_type','proto_materials'],5:['learn','change','pi_prob','pi_sol','pi_imp']};
var PAGE={1:'fasa-1-empati.html',2:'fasa-2-definisi.html',3:'fasa-3-idea.html',4:'fasa-4-prototaip.html',5:'fasa-5-uji.html'};
var NAME={1:['Empati','Empathise'],2:['Definisi','Define'],3:['Idea','Ideate'],4:['Prototaip','Prototype'],5:['Uji','Test']};
var ALL={};Object.keys(REQ).forEach(function(p){REQ[p].forEach(function(k){ALL[k]=+p})});
function S(){try{return JSON.parse(localStorage.getItem('dtstudio.v1')||'{}')}catch(e){return{}}}
function has(s,k){return String(s[k]==null?'':s[k]).trim().length>0}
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
  fillMiss();var rb=$('#wjSum');if(rb){var t=total(),y=t[0]+'/'+t[1];if(rb.textContent!==y)rb.textContent=y}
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
  window.addEventListener('storage',paint);document.addEventListener('dt:data-updated',paint);window.addEventListener('focus',paint);
  var mo=new MutationObserver(function(records){if(!records.some(function(r){return Array.from(r.addedNodes).some(function(n){return n.nodeType===1&&(n.matches('[data-k],a[href^="fasa-"]')||n.querySelector('[data-k],a[href^="fasa-"]'))})}))return;tagFields();clearTimeout(window.__wj);window.__wj=setTimeout(paint,80)});mo.observe(document.body,{childList:true,subtree:true});
  window.addEventListener('pageshow',paint);window.addEventListener('beforeprint',paint);document.addEventListener('click',function(){setTimeout(paint,30)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
