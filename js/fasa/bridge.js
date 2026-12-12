/* Jambatan antara fasa: apa yang dibawa dari fasa lepas dan apa yang dihantar ke fasa seterusnya.
   Contoh MakCik Aminah + jawapan kumpulan sendiri (dibaca daripada jawapan yang disimpan). Fail baharu. */
(function(){
'use strict';
function T(a,b){return '<span lang="ms">'+a+'</span><span lang="en">'+b+'</span>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function S(){try{return JSON.parse(localStorage.getItem('dtstudio.v1')||'{}')}catch(e){return {}}}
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
var B=N[page];if(!B)return;
function vals(keys){var s=S(),o='';keys.forEach(function(k){var v=(s[k[0]]||'').toString().trim();
  o+='<p style="margin:6px 0"><b>'+k[1]+'</b> '+(v?esc(v.length>180?v.slice(0,180)+'…':v):'<mark class="empty" style="background:#ffe38a;padding:0 4px;border-radius:3px">'+T('belum diisi','not filled yet')+'</mark>')+'</p>'});return o}
function col(c,dir){
  return '<div class="br-col"><small class="br-lb">'+(dir==='from'?T('Anda bawa dari','You bring from'):T('Anda hantar ke','You hand over to'))+'</small><h4 style="margin:2px 0 8px">'+c.t+'</h4>'+
  '<div class="sticky"><b>'+T('Contoh MakCik Aminah','MakCik Aminah example')+'</b><p style="margin:6px 0 0">'+c.ex+'</p></div>'+
  '<div class="sticky" style="margin-top:10px"><b>'+T('Jawapan kumpulan anda','Your team\'s answers')+'</b>'+vals(c.keys)+'</div></div>'}
function html(){return '<summary><b>'+T('Jambatan: Fasa '+(B.n-1)+' → Fasa '+B.n+' → seterusnya','Bridge: Stage '+(B.n-1)+' → Stage '+B.n+' → next')+'</b> <em>'+T('satu cerita, lima fasa','one story, five stages')+'</em></summary><div class="br-grid">'+col(B.from,'from')+'<div class="br-arrow" aria-hidden="true">→</div>'+col(B.to,'to')+'</div>'}
document.addEventListener('DOMContentLoaded',function(){
  var d=document.createElement('details');d.className='case-am bridge';d.open=true;d.innerHTML=html();
  var ca=document.querySelector('.case-am');if(ca)ca.parentNode.insertBefore(d,ca.nextSibling);
  else{var dv=document.querySelector('.main .devnote');if(dv)dv.parentNode.insertBefore(d,dv.nextSibling);else document.querySelector('.main').insertBefore(d,document.querySelector('.main').firstChild)}
  function refresh(){d.innerHTML=html()}
  document.addEventListener('click',function(){setTimeout(refresh,60)});
  document.addEventListener('input',function(){clearTimeout(refresh.t);refresh.t=setTimeout(refresh,400)});
});
})();
