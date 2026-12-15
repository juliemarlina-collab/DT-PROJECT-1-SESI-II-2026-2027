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
    .then(function(r){if(!r.ok)throw new Error('http');return r.json().catch(function(){return {ok:true}})}).then(function(j){if(j&&j.ok===false)throw new Error('rejected');ok(true)})
    .catch(function(){btn.disabled=false;btn.style.opacity=1;err.textContent=L('Gagal menghantar. Semak sambungan internet dan cuba lagi.','Could not send. Check your internet and try again.')});
});
})();
