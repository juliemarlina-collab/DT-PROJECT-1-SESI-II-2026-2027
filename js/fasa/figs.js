/* Infografik automatik: letak fail WebP dengan nama di bawah dalam folder assets/img/<nama-halaman>/ (contoh assets/img/fasa-4-prototaip/p3-bina.webp), gambar muncul sendiri dalam Belajar > Konsep.
   Jika fail belum ada, tiada apa-apa dipaparkan dan tiada ralat. */
(function(){
'use strict';
var M={
'fasa-1-empati.html':{a2:['a2-empati','Apa itu empati','What is empathy'],a5:['a5-soalan','Soalan temu bual yang baik','Good interview questions'],a8:['a8-transkripsi','Daripada rakaman kepada teks','From recording to text'],a9:['a9-peta-empati','Peta empati','Empathy map']},
'fasa-2-definisi.html':{d2:['d2-insight','Cungkil 3 insight utama','Mine 3 key insights'],d5:['d5-hmw','Soalan How Might We','How Might We questions'],d6:['d6-pilih-hmw','Semakan rakan dan pilih HMW','Peer review and pick the HMW']},
'fasa-3-idea.html':{i5:['i5-kekangan','Tetapkan kekangan','Set your constraints'],i2:['i2-crazy8','Crazy 8','Crazy 8'],i6:['i6-scamper','SCAMPER','SCAMPER'],i7:['i7-gabung','Gabungkan jadi 3 konsep','Combine into 3 concepts'],i8:['i8-realiti','Semakan realiti','Reality check'],i4:['i4-pilih','Pilih 1 idea','Pick 1 idea']},
'fasa-4-prototaip.html':{p1:['p1-andaian','Andaian paling berisiko','Riskiest assumption'],p2:['p2-aliran','Aliran pengguna 3 langkah','3-step user flow'],p3:['p3-bina','Bina prototaip','Build your prototype'],p4:['p4-selamat','Semakan keselamatan','Safety check']},
'fasa-5-uji.html':{t1:['t1-tugasan','Beri tugasan, bukan lawatan','Give a task, not a tour'],t2:['t2-tiga-pengguna','Uji dengan 3 pengguna','Test with 3 users'],t3:['t3-belajar','Apa kita belajar','What did we learn'],t4:['t4-pitch','Pitch 60 saat','60-second pitch']}};
var page=location.pathname.split('/').pop()||'index.html';
var P=M[page];if(!P)return;
function add(id,v){
  var act=document.getElementById(id);if(!act)return;
  var pane=act.querySelector('[data-em-pane="learn"]');if(!pane||pane.querySelector('.gen-fig'))return;
  var src='./assets/img/'+page.replace('.html','')+'/'+v[0]+'.webp';
  var im=new Image();
  im.onload=function(){
    var f=document.createElement('figure');f.className='gen-fig';f.style.cssText='margin:12px 0 0';
    var a=document.createElement('a');a.href=src;a.target='_blank';a.rel='noopener';
    im.alt=v[2];im.loading='lazy';im.style.cssText='width:100%;height:auto;border:2px solid #151515;border-radius:14px;display:block';
    a.appendChild(im);f.appendChild(a);
    var cap=document.createElement('figcaption');cap.style.cssText='font-size:.85rem;margin-top:6px';
    cap.innerHTML='<span lang="ms">'+v[1]+'</span><span lang="en">'+v[2]+'</span>';f.appendChild(cap);
    pane.appendChild(f);
  };
  im.onerror=function(){};
  im.src=src;
}
document.addEventListener('DOMContentLoaded',function(){for(var id in P)add(id,P[id])});
/* Gambar bidang dalam kad Laluan bidang: assets/img/bidang/deq/deq-1-empati.webp, deg/deg-3-idea.webp, dtk/dtk-5-uji.webp ... */
var SUF={'fasa-1-empati.html':['1','empati'],'fasa-2-definisi.html':['2','definisi'],'fasa-3-idea.html':['3','idea'],'fasa-4-prototaip.html':['4','prototaip'],'fasa-5-uji.html':['5','uji']};
var CODES=['deq','deg','det','dtk'];
document.addEventListener('DOMContentLoaded',function(){
  var sf=SUF[page];if(!sf)return;
  var cards=document.querySelectorAll('.c-bidang .sticky');
  document.querySelectorAll('.c-bidang summary em span').forEach(function(x){x.textContent=x.textContent.replace(/ · DEP/g,'')});
  cards.forEach(function(c,i){
    var match=c.textContent.trim().match(/^(DEQ|DEG|DET|DEP|DTK)\b/i);var code=match&&match[1].toLowerCase();if(code==='dep'){c.hidden=true;c.style.display='none';return;}if(!CODES.includes(code)||c.querySelector('.gen-fig'))return;
    var src='./assets/img/bidang/'+code+'/'+code+'-'+sf[0]+'-'+sf[1]+'.webp',im=new Image();
    im.onload=function(){var a=document.createElement('a');a.href=src;a.target='_blank';a.rel='noopener';a.className='gen-fig';
      im.alt=code.toUpperCase()+' '+sf[1];im.loading='lazy';im.style.cssText='width:100%;height:auto;border:2px solid #151515;border-radius:10px;display:block;margin:0 0 8px';
      a.appendChild(im);c.insertBefore(a,c.firstChild)};
    im.onerror=function(){};im.src=src;
  });
});

})();

/* Ringkasan 4 bidang: matriks sebelum kad, produk akhir selepas kad (Fasa 5). Fail: assets/img/ringkasan/ dan assets/img/produk/. Tiada fail = tiada paparan. */
document.addEventListener('DOMContentLoaded',function(){
  var first=document.querySelector('.c-bidang .sticky');if(!first)return;var grid=first.parentNode;
  function fig(src,ms,en,w){var f=document.createElement('figure');f.className='gen-fig';f.style.cssText='margin:0 0 12px';var im=new Image();
    im.onload=function(){var a=document.createElement('a');a.href=src;a.target='_blank';a.rel='noopener';im.alt=en;im.loading='lazy';im.style.cssText='width:100%;height:auto;border:2px solid #151515;border-radius:12px;display:block';a.appendChild(im);f.appendChild(a);
      var c=document.createElement('figcaption');c.style.cssText='font-size:.82rem;margin-top:4px';c.innerHTML='<span lang="ms">'+ms+'</span><span lang="en">'+en+'</span>';f.appendChild(c);if(f.parentNode)return;w(f)};im.onerror=function(){};im.src=src;return f}
  fig('./assets/img/ringkasan/ringkasan-matriks.webp','Satu MakCik Aminah, empat bidang, lima fasa','One MakCik Aminah, four fields, five stages',function(f){grid.parentNode.insertBefore(f,grid)});
  if(location.pathname.indexOf('fasa-5-uji')>-1){
    var box=document.createElement('div');box.style.cssText='margin-top:14px';grid.parentNode.insertBefore(box,grid.nextSibling);
    fig('./assets/img/ringkasan/ringkasan-4-penyelesaian.webp','Empat penyelesaian ErgoClean','The four ErgoClean solutions',function(f){box.appendChild(f)});
    var g=document.createElement('div');g.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px';box.appendChild(g);
    [['eco','ErgoClean Eco (DEQ)'],['green','ErgoClean Green (DEG)'],['motor','ErgoClean Motor (DET)'],['log','ErgoClean Log (DTK)']].forEach(function(p){fig('./assets/img/produk/ergoclean-'+p[0]+'.webp',p[1],p[1],function(f){g.appendChild(f)})})}
});
