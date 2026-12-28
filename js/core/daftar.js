(function(){
'use strict';
var f=document.getElementById('gf');if(!f)return;
var URL_=(window.DT_CONFIG&&window.DT_CONFIG.SCRIPT_URL)||'';
function en(){return document.body.getAttribute('data-lang')==='en'}
function L(ms,e){return en()?e:ms}
function $(s){return document.querySelector(s)}
function get(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
f.querySelectorAll('input[data-k]').forEach(function(i){if(i.id!=='f-m6'&&i.id!=='f-m7'&&i.id!=='f-project')i.required=true});
f.addEventListener('submit',function(e){
  e.preventDefault();var err=$('#gfErr');err.textContent='';
  if(!f.checkValidity()){var bad=f.querySelector(':invalid');err.textContent=L('Sila isi semua medan wajib.','Please fill in all required fields.');bad.scrollIntoView({behavior:'smooth',block:'center'});bad.focus();return}
  var S={};try{S=JSON.parse(get('dtstudio.v1')||'{}')}catch(x){}
  if(window.DT_DATA&&DT_DATA.isSample&&DT_DATA.isSample(S)){err.textContent=L('Projek contoh sedang dibuka. Buka halaman Contoh projek dan tekan "Pulihkan kerja saya" dahulu. ','The sample project is open. Go to the Sample project page and press "Restore my work" first. ');var a=document.createElement('a');a.href='contoh-makcik-aminah.html';a.textContent=L('Buka halaman itu','Open that page');err.appendChild(a);return}
  /* Kumpulan lain pada peranti yang sama (nama kumpulan dan semua ahli berbeza): pendaftaran baharu, bukan kemas kini. */
  var norm=function(v){return String(v||'').trim().toLowerCase()},mem=[1,2,3,4,5,6,7].map(function(i){return norm(S['m'+i])}).filter(Boolean),old={};
  try{old=JSON.parse(get('dtstudio.greg')||'{}')||{}}catch(x){}
  if(old.g&&old.g!==norm(S.group)&&!mem.some(function(m){return (old.m||[]).indexOf(m)>=0}))set('dtstudio.gsid','');
  var sid=get('dtstudio.gsid');if(!sid){sid='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);set('dtstudio.gsid',sid)}
  var d={type:'group',sid:sid,supervisor:S.sup||'',group_name:S.group||'',project:S.project||'',lang:en()?'en':'ms',client_ts:new Date().toISOString()};
  for(var i=1;i<=7;i++)d['member'+i]=S['m'+i]||'';
  var btn=$('#gfGo');btn.disabled=true;btn.style.opacity=.6;
  function ok(sent){
    f.hidden=true;var box=$('#gfDone');box.hidden=false;
    S=JSON.parse(get('dtstudio.v1')||'{}');S.gsent=1;set('dtstudio.v1',JSON.stringify(S));
    $('#gfMsg').textContent=(S.group||'')+' · '+(S.sup||'');
    if(!sent){var n=document.createElement('p');n.className='hint';n.textContent=L('Pautan pengumpulan data belum disambung, jadi pendaftaran hanya disimpan pada peranti ini.','The data collection link is not connected yet, so the registration is saved on this device only.');box.insertBefore(n,box.querySelector('.nxt'))}
    var g=$('#gchip');if(g){g.textContent='✓ '+(S.group||'');g.classList.add('set')}
    window.scrollTo({top:box.getBoundingClientRect().top+scrollY-100,behavior:'smooth'});
  }
  if(!URL_){btn.disabled=false;btn.style.opacity=1;ok(false);return}
  fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)})
    .then(function(r){if(!r.ok)throw new Error('http');return r.json()}).then(function(j){if(!j||!j.ok)throw new Error('rejected');set('dtstudio.greg',JSON.stringify({g:norm(S.group),m:mem}));ok(true)})
    .catch(function(){btn.disabled=false;btn.style.opacity=1;err.textContent=L('Gagal menghantar. Semak sambungan internet dan cuba lagi.','Could not send. Check your internet and try again.')});
});
})();
