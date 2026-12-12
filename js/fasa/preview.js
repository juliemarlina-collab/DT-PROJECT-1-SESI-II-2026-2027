/* Paparan hasil kumpulan daripada jawapan yang disimpan (digunakan oleh hub.js dan portfolio.html). */
(function(){
'use strict';
function T(a,b){return '<span lang="ms">'+a+'</span><span lang="en">'+b+'</span>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var P={
 emp:{n:T('Fasa 1 · Empati','Stage 1 · Empathise'),f:[
  ['user',T('Pengguna','User')],['context',T('Konteks','Context')],['iq1',T('Soalan 1','Question 1')],['iq2',T('Soalan 2','Question 2')],['iq3',T('Soalan 3','Question 3')],['quotes',T('Petikan sebenar','Real quotes')],
  ['em_say',T('Berkata','Says')],['em_think',T('Berfikir','Thinks')],['em_do',T('Melakukan','Does')],['em_feel',T('Merasa','Feels')],['em_pain',T('Kesukaran','Pains')],['em_gain',T('Harapan','Gains')],['insight',T('Insight','Insight')]]},
 def:{n:T('Fasa 2 · Definisi','Stage 2 · Define'),f:[
  ['def_cl1',T('Tema 1','Theme 1')],['def_cl2',T('Tema 2','Theme 2')],['def_cl3',T('Tema 3','Theme 3')],['def_top_cluster',T('Tema utama','Top theme')],
  ['def_ins1',T('Insight 1','Insight 1')],['def_ins2',T('Insight 2','Insight 2')],['def_ins3',T('Insight 3','Insight 3')],
  ['p_name',T('Persona: nama','Persona: name')],['p_role',T('Persona: peranan','Persona: role')],['p_goal',T('Persona: matlamat','Persona: goal')],['p_pain',T('Persona: kesukaran','Persona: pain')],
  ['ps_user',T('Pengguna','User')],['ps_need',T('Keperluan','Need')],['ps_why',T('Kerana (insight)','Because (insight)')],
  ['hmw1','HMW 1'],['hmw2','HMW 2'],['hmw3','HMW 3'],['hmw_pick',T('HMW dipilih','Chosen HMW')]]},
 ide:{n:T('Fasa 3 · Idea','Stage 3 · Ideate'),f:[
  ['idea1',T('Idea 1','Idea 1')],['idea2',T('Idea 2','Idea 2')],['idea3',T('Idea 3','Idea 3')],['idea4',T('Idea 4','Idea 4')],['idea5',T('Idea 5','Idea 5')],['idea6',T('Idea 6','Idea 6')],['idea7',T('Idea 7','Idea 7')],['idea8',T('Idea 8','Idea 8')],
  ['id_con_safe',T('Kekangan: keselamatan','Constraint: safety')],['id_con_cost',T('Kekangan: kos','Constraint: cost')],['id_con_time',T('Kekangan: masa','Constraint: time')],['id_con_mat',T('Kemahiran dan bahan','Skills and materials')],
  ['id_sc_base',T('SCAMPER: idea asal','SCAMPER: original idea')],['id_sc1',T('Varian 1','Variation 1')],['id_sc2',T('Varian 2','Variation 2')],['id_sc3',T('Varian 3','Variation 3')],
  ['id_combo1',T('Konsep 1','Concept 1')],['id_combo2',T('Konsep 2','Concept 2')],['id_combo3',T('Konsep 3','Concept 3')],
  ['id_rc_hazard',T('Bahaya dan keselamatan','Hazards and safety')],['id_rc_cost',T('Bahan dan kos','Parts and cost')],['id_rc_skill',T('Kemahiran dan masa','Skills and time')],['id_rc_test',T('Cara menguji','How to test')],
  ['chosen',T('Idea terpilih','Chosen idea')],['chosen_why',T('Sebab dipilih','Why chosen')]]},
 pro:{n:T('Fasa 4 · Prototaip','Stage 4 · Prototype'),f:[
  ['assume',T('Andaian paling berisiko','Riskiest assumption')],['proto_type',T('Jenis prototaip','Prototype type')],['proto_materials',T('Bahan','Materials')],['proto_safe1',T('Keselamatan 1','Safety 1')],['proto_safe2',T('Keselamatan 2','Safety 2')],
  ['scr1',T('Skrin / langkah 1','Screen / step 1')],['scr2',T('Skrin / langkah 2','Screen / step 2')],['scr3',T('Skrin / langkah 3','Screen / step 3')],['plink',T('Pautan prototaip','Prototype link')]]},
 uji:{n:T('Fasa 5 · Uji','Stage 5 · Test'),f:[
  ['test_task',T('Tugasan ujian','Test task')],['t1_like',T('Pengguna 1: suka','User 1: likes')],['t1_wish',T('Pengguna 1: harap','User 1: wishes')],['t2_like',T('Pengguna 2: suka','User 2: likes')],['t2_wish',T('Pengguna 2: harap','User 2: wishes')],['t3_like',T('Pengguna 3: suka','User 3: likes')],['t3_wish',T('Pengguna 3: harap','User 3: wishes')],
  ['learn',T('Kami belajar','We learned')],['change',T('Satu pembaikan utama','One key improvement')],['pi_prob',T('Masalah','Problem')],['pi_sol',T('Penyelesaian','Solution')],['pi_imp',T('Impak','Impact')]]},
 pit:{n:T('Bentang kepada pengguna','Present to your user'),f:[
  ['pitch_quote',T('Petikan pengguna','User quote')],['pitch_need',T('Keperluan','Need')],['pitch_idea',T('Idea','Idea')],['pitch_demo',T('Demo','Demo')],['pitch_learn',T('Belajar','Learned')],['pitch_ask',T('Soalan kepada pengguna','Question for the user')]]}
};
function read(){try{return JSON.parse(localStorage.getItem('dtstudio.v1')||'{}')}catch(e){return {}}}
function card(key,S,showEmpty){
  var p=P[key];if(!p)return '';var rows='',n=0,tot=p.f.length;
  p.f.forEach(function(f){var v=(S[f[0]]||'').toString().trim();
    if(v){n++;rows+='<p><b>'+f[1]+'</b> '+esc(v).replace(/\n/g,'<br>')+'</p>'}
    else if(showEmpty){rows+='<p><b>'+f[1]+'</b> <mark class="empty">'+T('belum diisi','not filled yet')+'</mark></p>'}});
  return '<div class="gd-out hub-prev"><h3 style="margin:0 0 8px">'+p.n+' · '+n+'/'+tot+'</h3>'+(rows||'<p>'+T('Belum ada jawapan.','No answers yet.')+'</p>')+'</div>'}
window.DT_PREVIEW={card:card,keys:['emp','def','ide','pro','uji','pit'],read:read,names:P};
})();
