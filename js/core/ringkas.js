/* Paparan ringkas: susun kandungan sedia ada supaya dilihat sedikit demi sedikit.
   Tidak menukar data pelajar, tidak membuang kandungan, tidak mengubah cetakan. */
(function(){
'use strict';
var $=function(q,r){return(r||document).querySelector(q)},$$=function(q,r){return[].slice.call((r||document).querySelectorAll(q))};
function T(a,b){return '<span lang="ms">'+a+'</span><span lang="en">'+b+'</span>'}
var path=location.pathname.split('/').pop()||'index.html';
var PH=[['fasa-1-empati.html','Empati','Empathise'],['fasa-2-definisi.html','Definisi','Define'],['fasa-3-idea.html','Idea','Ideate'],['fasa-4-prototaip.html','Prototaip','Prototype'],['fasa-5-uji.html','Uji','Test']];
var cur=(path.match(/^fasa-(\d)-/)||[])[1];cur=cur?+cur:0;
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function mem(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}

/* ---------- 1. Bar langkah fasa ---------- */
function steps(){
  var main=$('main');if(!main||!cur||$('.rk-steps'))return;
  document.body.classList.add('rk-phase');
  var n=el('nav','rk-steps no-print');n.setAttribute('aria-label','Langkah fasa / Stage steps');
  n.innerHTML='<div>'+PH.map(function(p,i){return '<a href="'+p[0]+'" class="wp'+(i+1)+'"'+(cur===i+1?' aria-current="step"':'')+'><b>'+(i+1)+'</b><span>'+T(p[1],p[2])+'</span></a>'}).join('')+'</div>';
  main.insertBefore(n,main.firstChild);
  function paint(){var R=window.DT_REQ;if(!R)return;$$('a',n).forEach(function(a,i){var ok=R.complete(i+1),b=$('b',a),x=ok?'✓':String(i+1);if(b.textContent!==x)b.textContent=x;a.classList.toggle('ok',ok)})}
  paint();document.addEventListener('dt:data-updated',function(){setTimeout(paint,60)});document.addEventListener('input',function(){setTimeout(paint,60)});document.addEventListener('change',function(){setTimeout(paint,60)});
}

/* ---------- 2. Panduan: satu fasa pada satu masa ---------- */
var HINT={
 pi:['Guna semasa aktiviti pemanas, untuk cetus idea awal.','Use in the warm-up, to spark first ideas.'],
 pe1:['Guna sebelum temu bual, untuk sediakan soalan.','Use before the interview, to prepare questions.'],
 pe2:['Guna selepas temu bual, untuk isi peta empati.','Use after the interview, to fill in the empathy map.'],
 pd1:['Guna untuk cari tema dalam transkrip.','Use to find themes in the transcript.'],
 pd2:['Guna untuk bina persona pengguna.','Use to build the user persona.'],
 pd3:['Guna untuk semak ayat POV anda.','Use to check your POV statement.'],
 pd4:['Guna untuk tulis soalan HMW.','Use to write HMW questions.'],
 pi1:['Guna apabila perlukan lebih banyak idea.','Use when you need more ideas.'],
 pi2:['Guna untuk uji sama ada idea itu praktikal.','Use to test whether the idea is practical.'],
 pp1:['Guna dahulu, untuk pilih jenis prototaip.','Use first, to choose the prototype type.'],
 pp2:['Guna untuk susun langkah pengguna.','Use to plan the user steps.'],
 pp2m:['Guna untuk pilih bahan yang murah dan selamat.','Use to choose cheap, safe materials.'],
 pp4:['Guna sebelum membina, untuk semak keselamatan.','Use before building, to check safety.'],
 pp3:['Guna untuk sediakan soalan ujian.','Use to prepare test questions.'],
 pu1:['Guna selepas ujian, untuk rumus maklum balas.','Use after testing, to summarise feedback.'],
 ps1:['Guna untuk kemaskan skrip pitch.','Use to polish the pitch script.'],
 ps2:['Guna untuk berlatih menjawab soalan.','Use to practise answering questions.'],
 pz:['Guna di akhir, untuk tulis refleksi.','Use at the end, to write your reflection.']};
function panduan(){
  var dir=$('#masterDirectory'),grid=dir&&$('.md-grid',dir),lib=$('#promptLibrary');if(!grid||!lib||$('.rk-pick'))return;
  var groups=$$('.md-group',grid).filter(function(g){return g!==lib}),sets=$$('.pl-step',lib);
  if(groups.length!==8||sets.length!==8)return; /* struktur berubah: kekalkan paparan asal */
  document.body.classList.add('rk-guide');
  var NM=[['Mula','Start'],['1 Empati','1 Empathise'],['2 Definisi','2 Define'],['3 Idea','3 Ideate'],['4 Prototaip','4 Prototype'],['5 Uji','5 Test'],['Bentang','Present'],['Penutup','Wrap-up']];
  var pick=el('nav','rk-pick no-print');pick.setAttribute('aria-label','Pilih fasa / Choose a stage');
  pick.innerHTML='<p>'+T('Pilih fasa anda','Choose your stage')+'</p><div>'+NM.map(function(n,i){return '<button type="button" class="wp'+(i>=1&&i<=5?i:0)+'" data-i="'+i+'">'+T(n[0],n[1])+'</button>'}).join('')+'<button type="button" class="wp0 rk-all" data-i="all">'+T('Lihat semua','Show all')+'</button></div>';
  grid.parentNode.insertBefore(pick,grid);
  /* setiap prompt: tajuk, bila guna, Salin, dan teks penuh apabila diminta */
  $$('.prompt',lib).forEach(function(p){
    var pre=$('pre',p),h=HINT[pre.id],bar=el('div','rk-pbar');
    var b=el('button','rk-more',T('Lihat teks penuh','Show full text'));b.type='button';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',pre.id);
    bar.appendChild(el('p','',h?T(h[0],h[1]):''));bar.appendChild(b);p.insertBefore(bar,pre);p.classList.add('rk-shut');
    b.addEventListener('click',function(){var open=p.classList.toggle('rk-shut')===false;b.setAttribute('aria-expanded',open);b.innerHTML=open?T('Tutup teks','Hide text'):T('Lihat teks penuh','Show full text')});
  });
  /* nota "apa yang perlu siap" dibuka hanya apabila diperlukan */
  function noteBtn(){var info=$('#dtSlideInfo');if(!info||$('.rk-note'))return;
    var b=el('button','rk-note no-print',T('Apa yang perlu siap untuk pembentangan?','What must be ready for the presentation?'));b.type='button';b.setAttribute('aria-expanded','false');
    dir.parentNode.insertBefore(b,dir);dir.parentNode.insertBefore(info,dir);
    b.addEventListener('click',function(){var o=document.body.classList.toggle('rk-note-open');b.setAttribute('aria-expanded',o)});if(dir.hidden)b.hidden=true}
  function show(i,save){
    var all=i==='all';document.body.classList.toggle('rk-showall',all);
    groups.forEach(function(g,k){g.classList.toggle('rk-off',!all&&k!==i);g.open=!all});
    sets.forEach(function(s,k){s.classList.toggle('rk-off',!all&&k!==i)});lib.open=!all;
    $$('button',pick).forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.i===String(i)))});
    if(save)mem('rk.guide',String(i))}
  pick.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;show(b.dataset.i==='all'?'all':+b.dataset.i,true)});
  /* mula pada fasa pertama yang belum lengkap */
  var s=mem('rk.guide'),R=window.DT_REQ,first=1;
  if(R){for(first=1;first<=5&&R.complete(first);first++);if(first>5)first=6}
  var started=R&&R.total()[0]>0;
  show(location.hash==='#promptLibrary'?(started?first:1):s==='all'?'all':s!=null&&s!==''?+s:started?first:0,false);
  noteBtn();
}

/* ---------- 3. Ringkasan: Isi, Semak slaid, Bentang ---------- */
function ringkasan(){
  var m=$('#pitch'),sheet=$('#pitchSheet'),deck=$('#deckPanel');if(!m||!sheet||!deck||!window.DT_INT||$('.rk-tabs'))return false;
  var X=window.DT_INT(),miss=$('#wjMiss'),prep=$('#finalPrep'),opt=$('.wj-opt',m),stat=$('#printStatus');
  var team=$('#f-group')&&$('#f-group').closest('.pan'),acts=team&&$('.nxt',team),hint=team&&$('.hint',team),lay=m.closest('.lay');
  if(!team||!prep||!acts)return true;
  document.body.classList.add('rk-sum');
  var tabs=el('nav','rk-tabs no-print');tabs.setAttribute('aria-label','Langkah ringkasan / Summary steps');
  tabs.innerHTML=[['isi','1','Isi','Fill in'],['semak','2','Semak slaid','Check slides'],['bentang','3','Bentang','Present']].map(function(x){return '<button type="button" data-t="'+x[0]+'"><b>'+x[1]+'</b>'+T(x[2],x[3])+'</button>'}).join('');
  lay.parentNode.insertBefore(tabs,lay);
  /* butang cetak dan pautan pindah ke tab Bentang */
  var pan=el('div','pan no-print rk-print','<h2>'+T('Cetak dan pautan lain','Print and other links')+'</h2>');pan.appendChild(acts);if(hint)pan.appendChild(hint);
  deck.insertAdjacentElement('afterend',pan);
  [[team,'isi'],[miss,'isi'],[prep,'isi'],[sheet,'semak'],[deck,'bentang'],[pan,'bentang'],[opt,'bentang'],[stat,'bentang']].forEach(function(a){if(a[0])a[0].setAttribute('data-rk',a[1])});
  m.insertBefore(miss,team.nextSibling);
  /* persiapan akhir: pilihan, jadi mula dalam keadaan tutup */
  var pb=el('button','rk-more',T('Buka bahagian pilihan','Open optional section'));pb.type='button';pb.setAttribute('aria-expanded','false');prep.classList.add('rk-shut');
  function openPrep(o){prep.classList.toggle('rk-shut',!o);pb.setAttribute('aria-expanded',String(o));pb.innerHTML=o?T('Tutup bahagian pilihan','Close optional section'):T('Buka bahagian pilihan','Open optional section')}
  pb.addEventListener('click',function(){openPrep(prep.classList.contains('rk-shut'))});$('h2',prep).insertAdjacentElement('afterend',pb);
  /* jalur slaid 1 hingga 17 */
  var L=[];for(var n=1;n<=17;n++){var sl=X.SL.filter(function(q){return q.n===n})[0];L.push({n:n,p:sl?sl.p:0,t:sl?sl.t:n===1?['Muka depan','Cover']:n===2?['Kitaran DT','DT cycle']:['Pasukan dan soalan','Team and questions'],sl:sl})}
  L.push({n:'pitch',p:0,t:['Skrip pitch','Pitch script']});
  var strip=el('div','rk-strip no-print');strip.setAttribute('data-rk','semak');
  strip.innerHTML='<p class="rk-count" role="status"></p><div class="rk-nums">'+L.map(function(x,i){return '<button type="button" class="wp'+(x.p>=1&&x.p<=5?x.p:0)+'" data-i="'+i+'" title="'+x.t[0]+' / '+x.t[1]+'" aria-label="'+(x.n==='pitch'?x.t[0]+' / '+x.t[1]:'Slaid / Slide '+x.n+': '+x.t[0]+' / '+x.t[1])+'">'+(x.n==='pitch'?T('Skrip','Script'):x.n)+'</button>'}).join('')+'</div>';
  m.insertBefore(strip,sheet);
  var foot=el('div','rk-foot no-print','<button type="button" class="btn out sm" data-d="-1">‹ '+T('Sebelum','Back')+'</button><a class="btn sm" href="#"></a><button type="button" class="btn out sm" data-d="1">'+T('Seterusnya','Next')+' ›</button>');foot.setAttribute('data-rk','semak');sheet.insertAdjacentElement('afterend',foot);
  var css=document.createElement('style');document.head.appendChild(css);
  var at=0,go=$('a',foot);
  function has(s,k){return X.has(s,k)}
  function ready(x,s){if(x.sl)return X.slideStat(x.sl,s).ok;if(x.n===1)return has(s,'group')&&has(s,'project');if(x.n===2)return X.allComplete(s);if(x.n===17)return[1,2,3,4,5,6,7].some(function(i){return has(s,'m'+i)});return false}
  function paint(){var s=X.S(),d=0;$$('button',strip).forEach(function(b,i){var ok=ready(L[i],s);if(ok)d++;b.classList.toggle('ok',ok)});
    var c=$('.rk-count',strip),h='<b>'+d+' / 17</b> '+T('slaid siap. Tekan nombor untuk lihat slaid.','slides ready. Press a number to see the slide.');if(c.__h!==h){c.__h=h;c.innerHTML=h}}
  function slide(i){at=Math.max(0,Math.min(L.length-1,i));var x=L[at],sel=x.n===1?'.sh-cover':x.n==='pitch'?'#pitchScript':'#sl'+x.n;
    css.textContent='@media screen{body.rk-sum #pitchSheet>*{display:none}body.rk-sum #pitchSheet>'+sel+'{display:block}}';
    $$('button',strip).forEach(function(b,k){if(k===at)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
    $('[data-d="-1"]',foot).disabled=at===0;$('[data-d="1"]',foot).disabled=at===L.length-1;
    var p=x.n===14||x.n===13?5:x.p>=1&&x.p<=5?x.p:0;
    if(p){go.href=PH[p-1][0];go.innerHTML=T('Isi di Fasa '+p,'Fill in at Stage '+p)}else if(x.n===2){go.href=PH[0][0];go.innerHTML=T('Mula dari Fasa 1','Start from Stage 1')}else{go.href=x.n===15||x.n===16?'#finalPrep':'#isi';go.innerHTML=T('Isi dalam tab 1','Fill in at tab 1')}
    go.hidden=x.n==='pitch';mem('rk.slide',at)}
  function tab(t,top){document.body.setAttribute('data-rktab',t);$$('button',tabs).forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.t===t))});mem('rk.tab',t);
    if(top){var y=tabs.getBoundingClientRect().top+window.scrollY-(($('.hd')||{}).offsetHeight||0);if(window.scrollY>y)window.scrollTo({top:y})}}
  tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(b)tab(b.dataset.t,true)});
  strip.addEventListener('click',function(e){var b=e.target.closest('button');if(b)slide(+b.dataset.i)});
  foot.addEventListener('click',function(e){var b=e.target.closest('button');if(b){slide(at+(+b.dataset.d));var y=strip.getBoundingClientRect().top+window.scrollY-120;if(window.scrollY>y)window.scrollTo({top:y})}});
  function route(){var h=location.hash.slice(1),q;if(!h)return false;
    if((q=h.match(/^sl(\d+)$/))){slide(+q[1]-1);tab('semak');return true}
    if((q=h.match(/^sh([1-5f])$/))){var f=q[1]==='f'?12:L.findIndex(function(x){return x.p===+q[1]});slide(f);tab('semak');return true}
    if(h==='pitchScript'){slide(17);tab('semak');return true}
    if(h==='pitch'){tab('semak');return true}
    if(h==='finalPrep'){openPrep(true);tab('isi');prep.scrollIntoView();return true}
    if(h==='deckPanel'){tab('bentang');return true}
    if(h==='isi'){tab('isi',true);return true}return false}
  slide(+(mem('rk.slide')||0));if(!route())tab(mem('rk.tab')||'isi');
  window.addEventListener('hashchange',route);
  go.addEventListener('click',function(e){if(go.getAttribute('href').charAt(0)==='#'&&go.getAttribute('href')===location.hash){e.preventDefault();route()}});
  paint();['input','change','dt:data-updated'].forEach(function(ev){document.addEventListener(ev,function(){setTimeout(paint,80)})});
  return true;
}
function start(){steps();if(path==='panduan.html')panduan();if(path==='ringkasan.html'){var n=0;(function tick(){if(!ringkasan()&&n++<60)setTimeout(tick,120)})()}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(start,0)});else start();
})();
