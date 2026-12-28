(function(){
'use strict';
var form=document.getElementById('sv');if(!form)return;
var kind=form.dataset.kind,KEY={C1:'B',C2:'C',C3:'D',C4:'A',C5:'C'};
var URL_=(window.DT_CONFIG&&window.DT_CONFIG.SCRIPT_URL)||'';
function en(){return document.body.getAttribute('data-lang')==='en'}
function L(ms,e){return en()?e:ms}
function $(s,r){return (r||document).querySelector(s)}
function sid(){return 's'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
function lsGet(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
// keep answers in the form if the page is reloaded
var DRAFT='dtstudio.draft.'+kind;
try{var dr=JSON.parse(lsGet(DRAFT)||'{}');Object.keys(dr).forEach(function(k){var els=form.querySelectorAll('[name="'+k+'"]');els.forEach(function(e){if(e.type==='radio')e.checked=(e.value===dr[k]);else if(e.type==='checkbox')e.checked=!!dr[k];else if(!e.value)e.value=dr[k]})})}catch(e){}
form.addEventListener('input',function(){var d={};new FormData(form).forEach(function(v,k){d[k]=v});lsSet(DRAFT,JSON.stringify(d))});

function score(d){var n=0;Object.keys(KEY).forEach(function(k){if(d[k]===KEY[k])n++});return n}
function finish(d,sent){
  form.hidden=true;var box=$('#done');box.hidden=false;
  var s=score(d),msg=$('#doneMsg');
  if(kind==='pre'){
    
    msg.textContent=L('Jawapan anda telah dihantar. Terima kasih.','Your answers have been sent. Thank you.');
  }else{
    msg.textContent=L('Skor pengetahuan anda: ','Your knowledge score: ')+s+' / 5';
    var rv=$('#review');rv.innerHTML='';
    Object.keys(KEY).forEach(function(k){
      var ok=d[k]===KEY[k];var el=form.querySelector('input[name="'+k+'"][value="'+KEY[k]+'"]');
      var p=document.createElement('p');p.style.margin='8px 0';
      p.textContent=(ok?'✓ ':'✗ ')+k+': '+(el?el.parentNode.innerText.trim():'');
      p.style.fontWeight=ok?'600':'800';rv.appendChild(p);
    });
  }
  if(!sent){
    var n=document.createElement('p');n.className='hint';
    n.textContent=L('Pautan pengumpulan data belum disambung, jadi jawapan hanya disimpan pada peranti ini.','The data collection link is not connected yet, so answers are saved on this device only.');
    box.appendChild(n);
    var b=document.createElement('button');b.type='button';b.className='btn sm';b.textContent=L('Muat turun jawapan (JSON)','Download answers (JSON)');
    b.onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}));a.download='dt-'+kind+'-'+(d.A1||'jawapan')+'.json';a.click()};
    box.appendChild(b);
  }
  window.scrollTo({top:box.getBoundingClientRect().top+scrollY-100,behavior:'smooth'});
  lsSet(DRAFT,'');
}
form.addEventListener('submit',function(e){
  e.preventDefault();var err=$('#svErr');err.textContent='';
  if(!form.checkValidity()){
    var bad=form.querySelector(':invalid');
    err.textContent=L('Sila lengkapkan semua soalan bertanda wajib. Soalan pertama yang belum dijawab: ','Please complete all required questions. First unanswered: ')+(bad.name||'');
    var t=bad.closest('.lk,.mq,.qf,.chk')||bad;t.scrollIntoView({behavior:'smooth',block:'center'});
    t.classList.add('miss');setTimeout(function(){t.classList.remove('miss')},2500);return;
  }
  var d={};new FormData(form).forEach(function(v,k){d[k]=v});
  var SK='dtstudio.sid.'+kind,id=lsGet(SK);if(!id){id=sid();lsSet(SK,id)}   // kod sama bila cuba semula, supaya tiada baris berganda
  d.type=kind;d.sid=id;d.lang=en()?'en':'ms';d.client_ts=new Date().toISOString();
  lsSet('dtstudio.'+kind,JSON.stringify(d));
  var btn=$('#svGo');btn.disabled=true;btn.style.opacity=.6;
  if(!URL_){btn.disabled=false;btn.style.opacity=1;finish(d,false);return}
  function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
  function send(left){
    return fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)})
      .then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
      .then(function(j){if(!j||!j.ok)throw new Error('not saved')})
      .catch(function(x){if(!left)throw x;err.textContent=L('Pelayan sibuk. Mencuba semula, jangan tutup halaman ini…','The server is busy. Trying again, keep this page open…');return wait(1500+Math.random()*3500).then(function(){return send(left-1)})});
  }
  send(2).then(function(){err.textContent='';lsSet(SK,'');finish(d,true)})
    .catch(function(){btn.disabled=false;btn.style.opacity=1;err.textContent=L('Gagal menghantar. Jawapan belum disimpan. Semak sambungan internet dan tekan Hantar semula. Jawapan anda masih ada.','Could not send, so nothing is saved yet. Check your internet and press Submit again. Your answers are still here.')});
});
})();
