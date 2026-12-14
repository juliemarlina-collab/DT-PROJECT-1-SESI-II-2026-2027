/* Jambatan antara fasa: apa yang dibawa dari fasa lepas dan apa yang dihantar ke fasa seterusnya.
   Contoh MakCik Aminah + jawapan kumpulan sendiri (dibaca daripada jawapan yang disimpan). Fail baharu. */
(function(){
'use strict';
function T(a,b){return '<span lang="ms">'+a+'</span><span lang="en">'+b+'</span>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function S(){try{var s=window.DT_DATA?window.DT_DATA.read():JSON.parse(localStorage.getItem('dtstudio.v1')||'{}');return s&&typeof s==='object'&&!Array.isArray(s)?s:{}}catch(e){return {}}}
var page=location.pathname.split('/').pop();
var N={
'fasa-1-empati.html':{n:1,
 from:{t:T('Pengenalan DT, pra-ujian dan ice breaking','DT introduction, pre-test and ice breaking'),
  ex:T('Anda sudah tahu 5 fasa Design Thinking dan bersedia memahami seorang pengguna sebenar.','You know the 5 Design Thinking stages and are ready to understand a real user.'),keys:[['project',T('Projek','Project')],['context',T('Konteks','Context')]]},
 to:{t:T('Fasa 2: Definisi','Stage 2: Define'),
  ex:T('MakCik Aminah, 63, suri rumah: sakit belakang bila mengemop, memerah mop dengan tangan dan risau lantai licin. Petikan: “Pinggang cepat lenguh kalau membongkok lama.”','MakCik Aminah, 63, housewife: back pain when mopping, wrings the mop by hand and worries about slippery floors. Quote: “My lower back aches quickly when I bend for long.”'),
  keys:[['user',T('Pengguna','User')],['em_pain',T('Kesukaran','Pains')],['quotes',T('Petikan','Quotes')]]}},
'fasa-2-definisi.html':{n:2,
 from:{t:T('Fasa 1: Empati','Stage 1: Empathise'),
  ex:T('Pengguna ialah MakCik Aminah. Kesukarannya: membongkok, memerah mop dengan tangan dan lantai licin.','The user is MakCik Aminah. Her pains: bending, wringing by hand and slippery floors.'),keys:[['user',T('Pengguna','User')],['em_pain',T('Kesukaran','Pains')],['quotes',T('Petikan','Quotes')]]},
 to:{t:T('Fasa 3: Idea','Stage 3: Ideate'),
  ex:T('Keperluan: MakCik Aminah perlukan cara mengemop dan mengeringkan lantai sambil berdiri tegak kerana membongkok menyakitkan belakangnya. HMW: Bagaimanakah kita boleh membolehkan MakCik Aminah mengemop dan mengeringkan lantai dalam posisi berdiri tegak tanpa beban pada belakangnya?','Need: MakCik Aminah needs a way to mop and dry floors standing upright because bending hurts her back. HMW: How might we allow MakCik Aminah to mop and dry her floors while standing upright with zero strain on her back?'),
  keys:[['ps_need',T('Keperluan','Need')],['hmw_pick',T('HMW dipilih','Chosen HMW')]]}},
'fasa-3-idea.html':{n:3,
 from:{t:T('Fasa 2: Definisi','Stage 2: Define'),
  ex:T('Cabaran: mengemop dan mengeringkan lantai sambil berdiri tegak tanpa beban pada belakang MakCik Aminah.','Challenge: mop and dry the floor standing upright with no strain on MakCik Aminah\'s back.'),keys:[['ps_need',T('Keperluan','Need')],['hmw_pick',T('HMW dipilih','Chosen HMW')]]},
 to:{t:T('Fasa 4: Prototaip','Stage 4: Prototype'),
  ex:T('Idea terpilih: “ErgoClean Smart Lite”: mop berdiri dwi-sisi dengan tuil perah, ditambah penunjuk LED kelembapan 5V (merah = licin, hijau = selamat).','Chosen idea: “ErgoClean Smart Lite”: a dual-sided upright mop with a squeeze lever, plus a 5V moisture LED indicator (red = slippery, green = safe).'),
  keys:[['chosen',T('Idea terpilih','Chosen idea')],['chosen_why',T('Sebab','Why')]]}},
'fasa-4-prototaip.html':{n:4,
 from:{t:T('Fasa 3: Idea','Stage 3: Ideate'),
  ex:T('ErgoClean Smart Lite: mop berdiri dwi-sisi, tuil perah dan penunjuk LED kelembapan 5V.','ErgoClean Smart Lite: dual-sided upright mop, squeeze lever and a 5V moisture LED indicator.'),keys:[['chosen',T('Idea terpilih','Chosen idea')],['chosen_why',T('Sebab','Why')]]},
 to:{t:T('Fasa 5: Uji','Stage 5: Test'),
  ex:T('Prototaip V1: paip PVC dan kadbod, pad dwi-sisi, tuil perah, kotak LED 5V tertutup. Tugasan ujian: mop 2 m² dan beritahu bila lantai selamat dipijak, tanpa penerangan dahulu.','Prototype V1: PVC pipe and cardboard, dual-sided pad, squeeze lever, sealed 5V LED box. Test task: mop 2 m² and say when the floor is safe to walk on, with no explanation first.'),
  keys:[['proto_type',T('Jenis prototaip','Prototype type')],['assume',T('Andaian diuji','Assumption tested')]]}},
'fasa-5-uji.html':{n:5,
 from:{t:T('Fasa 4: Prototaip','Stage 4: Prototype'),
  ex:T('Prototaip V1 ErgoClean Smart Lite sedia diuji oleh MakCik Aminah.','ErgoClean Smart Lite prototype V1 is ready for MakCik Aminah to test.'),keys:[['proto_type',T('Jenis prototaip','Prototype type')],['assume',T('Andaian diuji','Assumption tested')]]},
 to:{t:T('Bentang kepada pengguna','Present to your user'),
  ex:T('Suka: ringan, tidak perlu membongkok dan LED memberitahu bila lantai kering. Harap: pemegang lebih panjang. Pembaikan V2: panjangkan pemegang dan guna pad yang boleh dibasuh.','Likes: light, no bending and the LED shows when the floor is dry. Wishes: a longer handle. V2 improvement: lengthen the handle and use a washable pad.'),
  keys:[['learn',T('Kami belajar','We learned')],['change',T('Satu pembaikan utama','One key improvement')]]}}
};
/* Stage 1B: shared, live handoff reference; values are never interpreted as new evidence. */
var labels={group:['Kumpulan','Team'],project:['Tajuk projek','Project title'],user:['Pengguna sasaran','Target user'],context:['Konteks','Context'],quotes:['Petikan sebenar','Real quotes'],insight:['Insight Empati','Empathy insight'],em_say:['Berkata','Says'],em_think:['Berfikir','Thinks'],em_do:['Berbuat','Does'],em_feel:['Merasa','Feels'],em_pain:['Kesukaran','Pains'],em_gain:['Harapan','Gains'],def_ins1:['Insight 1','Insight 1'],def_ins2:['Insight 2','Insight 2'],def_ins3:['Insight 3','Insight 3'],p_name:['Persona','Persona'],p_goal:['Matlamat','Goal'],p_pain:['Cabaran persona','Persona challenges'],ps_user:['Pengguna (Definisi)','User (Define)'],ps_need:['Keperluan','Need'],ps_why:['Sebab / insight','Reason / insight'],hmw_pick:['HMW terpilih','Chosen HMW'],chosen:['Idea terpilih','Chosen idea'],chosen_why:['Justifikasi','Justification'],assume:['Andaian diuji','Assumption to test'],proto_type:['Jenis prototaip','Prototype type'],proto_materials:['Bahan','Materials'],p_cost:['Kos','Cost'],p_build_notes:['Catatan binaan','Build notes'],scr1:['Aliran 1','Flow 1'],scr2:['Aliran 2','Flow 2'],scr3:['Aliran 3','Flow 3'],plink:['Pautan bukti','Evidence link'],test_task:['Tugasan ujian','Test task'],learn:['Kami belajar','We learned'],change:['Pembaikan utama','Key improvement'],t_v2_status:['Status V2','V2 status'],pi_prob:['Pitch masalah','Pitch problem'],pi_sol:['Pitch penyelesaian','Pitch solution'],pi_imp:['Pitch impak & bukti','Pitch impact & evidence']};
[1,2,3].forEach(function(i){[['like','Suka','Likes'],['wish','Harap','Wishes'],['what','Bagaimana jika','What if']].forEach(function(v){labels['t'+i+'_'+v[0]]=['Pengguna '+i+' · '+v[1],'User '+i+' · '+v[2]]})});
function keys(a){return a.map(function(k){return[k,T(labels[k][0],labels[k][1])]})}
var empathy=['user','context','quotes','insight','em_say','em_think','em_do','em_feel','em_pain','em_gain'];
var define=['ps_user','ps_need','ps_why','hmw_pick'];
var idea=['chosen','chosen_why'];
var proto=['assume','proto_type','proto_materials','p_cost','p_build_notes','scr1','scr2','scr3','plink'];
var feedback=[];[1,2,3].forEach(function(i){['like','wish','what'].forEach(function(k){feedback.push('t'+i+'_'+k)})});
var testing=['test_task'].concat(feedback,['learn','change','t_v2_status','pi_prob','pi_sol','pi_imp']);
var outgoing=[empathy,define,idea,proto,testing];
Object.keys(N).forEach(function(p){var b=N[p];b.from.keys=keys(b.n===1?['group','project']:outgoing[b.n-2]);b.to.keys=keys(outgoing[b.n-1])});
var activityRefs={a4:['group','project'],a5:['user','context'],a6:['user','context'],a7:['user','context'],a8:['user','context'],a9:['user','context'],d1:empathy,d2:empathy,d3:empathy.concat(['def_ins1','def_ins2','def_ins3']),d4:['user','insight','p_name','p_goal','p_pain','def_ins1','def_ins2','def_ins3'],d5:['ps_user','ps_need','ps_why'],d6:['ps_user','ps_need','ps_why'],i1:define,i5:define,i2:define,i6:define,i7:define,i3:define,i8:define,i4:define,p1:idea.concat(define),p2:idea.concat(['assume']),p3:idea.concat(['assume','scr1','scr2','scr3']),p4:idea.concat(proto),t1:idea.concat(proto),t2:['user','test_task','assume','proto_type'],t3:feedback,t4:define.concat(idea,proto,testing.filter(function(k){return !/^pi_/.test(k)}))};
var B=N[page];if(!B)return;
function drafts(s,en){
 var val=function(k){return typeof s[k]==='string'?s[k].trim():''};
 var join=function(a){return a.filter(Boolean).join('\n')};
 var users=[1,2,3].map(function(i){var rows=['like','wish','what'].map(function(k){return val('t'+i+'_'+k)}).filter(Boolean);return rows.length?(en?'User ':'Pengguna ')+i+': '+rows.join(' | '):''});
 return {p_pain:val('em_pain'),ps_why:val('insight'),
  pi_prob:val('ps_user')&&val('ps_need')&&val('ps_why')?val('ps_user')+(en?' needs ':' perlukan ')+val('ps_need')+(en?' because ':' kerana ')+val('ps_why'):'',
  pi_sol:val('chosen')?join([val('chosen'),val('p_build_notes'),['scr1','scr2','scr3'].every(function(k){return !!val(k)})?['scr1','scr2','scr3'].map(function(k,i){return (i+1)+'. '+val(k)}).join('\n'):'']):'',
  pi_imp:users.every(Boolean)&&val('learn')&&val('change')?join(users.concat([(en?'Learned: ':'Kami belajar: ')+val('learn'),(en?'Proposed improvement: ':'Cadangan penambahbaikan: ')+val('change')])):''};
}
window.DT_HANDOFF={drafts:drafts};
var draftTargets={d3:['p_pain'],d4:['ps_why'],t4:['pi_prob','pi_sol','pi_imp']};
function vals(keys){var s=S(),o='';keys.forEach(function(k){var v=(s[k[0]]||'').toString().trim();
  o+='<p style="margin:6px 0"><b>'+k[1]+'</b> '+(v?'<span style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(v)+'</span>':'<mark class="empty" style="background:#ffe38a;padding:0 4px;border-radius:3px">'+T('belum diisi','not filled yet')+'</mark>')+'</p>'});return o}
function col(c,dir){
  return '<div class="br-col"><small class="br-lb">'+(dir==='from'?T('Anda bawa dari','You bring from'):T('Anda hantar ke','You hand over to'))+'</small><h4 style="margin:2px 0 8px">'+c.t+'</h4>'+
  '<div class="sticky"><b>'+T('Contoh MakCik Aminah','MakCik Aminah example')+'</b><p style="margin:6px 0 0">'+c.ex+'</p></div>'+
  '<div class="sticky" style="margin-top:10px"><b>'+T('Jawapan kumpulan anda','Your team\'s answers')+'</b>'+vals(c.keys)+'</div></div>'}
function html(){return '<summary><b>'+T('Jambatan: Fasa '+(B.n-1)+' → Fasa '+B.n+' → seterusnya','Bridge: Stage '+(B.n-1)+' → Stage '+B.n+' → next')+'</b> <em>'+T('satu cerita, lima fasa','one story, five stages')+'</em></summary><div class="br-grid">'+col(B.from,'from')+'<div class="br-arrow" aria-hidden="true">→</div>'+col(B.to,'to')+'</div>'}
document.addEventListener('DOMContentLoaded',function(){
  var d=document.createElement('details');d.className='case-am bridge';d.open=true;d.innerHTML=html();
  var ca=document.querySelector('.case-am');if(ca)ca.parentNode.insertBefore(d,ca.nextSibling);
  else{var dv=document.querySelector('.main .devnote');if(dv)dv.parentNode.insertBefore(d,dv.nextSibling);else document.querySelector('.main').insertBefore(d,document.querySelector('.main').firstChild)}
  var refs=[];
  Object.keys(activityRefs).forEach(function(id){var a=document.getElementById(id);if(!a)return;var pane=a.querySelector('[data-em-pane="do"]')||a.querySelector('[data-em-pane="learn"]')||a;if(pane.querySelector('.dt-carry-reference'))return;
    var box=document.createElement('details');box.className='dt-carry-reference em-note';box.style.cssText='margin:12px 0;overflow-wrap:anywhere';var h=document.createElement('summary');h.innerHTML=T('Rujukan automatik jawapan kumpulan','Automatic reference to team answers');box.appendChild(h);var content=document.createElement('div');box.appendChild(content);var heading=pane.querySelector('.lb');if(heading)heading.after(box);else pane.prepend(box);
    var actions=[];(draftTargets[id]||[]).forEach(function(k){var b=document.createElement('button');b.type='button';b.className='btn out sm';b.style.cssText='margin:6px 4px 0 0;white-space:normal';b.innerHTML=T('Gunakan draf: '+labels[k][0],'Use draft: '+labels[k][1]);box.appendChild(b);actions.push({button:b,key:k});b.addEventListener('click',function(){var f=a.querySelector('[data-k="'+k+'"]'),v=drafts(S(),document.body.dataset.lang==='en')[k];if(!f||!v||String(f.value).trim())return;f.value=v;f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}));refresh()})});
    if(actions.length){var hint=document.createElement('p');hint.className='hint';hint.innerHTML=T('Draf hanya mengisi medan kosong. Semak dan sesuaikan berdasarkan bukti sebenar.','Drafts only fill empty fields. Review and adapt them to your actual evidence.');box.appendChild(hint)}
    refs.push({node:content,keys:keys(activityRefs[id]),actions:actions,activity:a});
  });
  function refresh(){var h=html();if(d.__last!==h){var open=d.open;d.innerHTML=h;d.open=open;d.__last=h}refs.forEach(function(r){var v=vals(r.keys);if(r.node.__last!==v){r.node.innerHTML=v;r.node.__last=v}var ds=drafts(S(),document.body.dataset.lang==='en');r.actions.forEach(function(x){var f=r.activity.querySelector('[data-k="'+x.key+'"]');x.button.disabled=!f||!ds[x.key]||!!String(f.value).trim()})})}
  refresh();
  document.addEventListener('input',function(){clearTimeout(refresh.t);refresh.t=setTimeout(refresh,100)});
  document.addEventListener('change',function(){clearTimeout(refresh.t);refresh.t=setTimeout(refresh,100)});
  document.addEventListener('dt:data-updated',refresh);window.addEventListener('storage',refresh);window.addEventListener('pageshow',refresh);window.addEventListener('focus',refresh);
  document.addEventListener('click',function(e){if(e.target.closest('[data-pick], [data-copy]'))setTimeout(refresh,50)});
});
})();
