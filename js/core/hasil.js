/* Hantar hasil fasa ke Google Sheet (tab Fasa-1 ... Fasa-6). Fail baharu. */
(function(){
'use strict';
var PAGES={'fasa-1-empati.html':'1-Empati','fasa-2-definisi.html':'2-Definisi','fasa-3-idea.html':'3-Idea','fasa-4-prototaip.html':'4-Prototaip','fasa-5-uji.html':'5-Uji','panduan.html':'6-Bentang'};
var file=location.pathname.split('/').pop();var phase=PAGES[file];if(!phase)return;
var SK='dtstudio.v1';
function S(){try{return JSON.parse(localStorage.getItem(SK)||'{}')}catch(e){return {}}}
function en(){return document.body.getAttribute('data-lang')==='en'}
function L(a,b){return en()?b:a}
function URL_(){return (window.DT_CONFIG&&window.DT_CONFIG.SCRIPT_URL)||''}
function sample(){return !!(window.DT_DATA&&DT_DATA.isSample&&DT_DATA.isSample(S()))}
/* Medan yang berubah sejak penghantaran terakhir peranti ini, supaya jawapan ahli lain tidak ditindih. */
var META=/^(type|phase|sid|group_name|group_code|supervisor|lang|client_ts)$/;
function changed(d,prev){
  var p={};try{p=JSON.parse(prev||'{}')||{}}catch(e){}
  if(p.group_name!==d.group_name||p.supervisor!==d.supervisor)p={};
  var all={};Object.keys(p).concat(Object.keys(d)).forEach(function(k){all[k]=1});
  return Object.keys(all).filter(function(k){return !META.test(k)&&String(p[k]==null?'':p[k])!==String(d[k]==null?'':d[k])}).join(',');
}
function body_(d,prev,manual){var o=JSON.parse(JSON.stringify(d));o.changed_keys=changed(d,prev);if(manual)o.fill_blank=1;return JSON.stringify(o)}
function payload(){
  var s=S(),d={};
  Object.keys(s).forEach(function(k){
    if(/^(done_|gsent|gcode|grpno)/.test(k))return;
    if(phase==='6-Bentang'){if(!/^pitch_/.test(k))return}
    else{var el=document.querySelector('[data-k="'+k+'"]');if(!el)return}
    var v=s[k];if(v===''||v===false||v==null)return;d[k]=v;
  });
  var g=(s.group||'').trim(),code=s.gcode||'',sup=s.sup||'';
  var base={type:'phase',phase:phase,group_name:g,group_code:code,supervisor:sup,project:s.project||'',lang:en()?'en':'ms',client_ts:new Date().toISOString()};
  base.sid=(code||g||'tanpa-kumpulan')+'|'+phase;   // satu baris setiap kumpulan setiap fasa (dikemas kini bila hantar semula)
  Object.keys(d).forEach(function(k){base[k]=d[k]});
  return base;
}
if(!window.DT_CONFIG){var cs=document.createElement('script');cs.src='./js/core/config.js';document.head.appendChild(cs)}
var box=document.createElement('div');
box.id='hsBox';box.style.cssText='position:static;display:flex;flex-direction:column;align-items:stretch;gap:8px;max-width:1180px;margin:28px auto 56px;padding:0 18px';
box.innerHTML='<div id="hsMsg" style="display:none;background:#0a0a0d;color:#fff;border-radius:10px;padding:10px 14px;font-weight:700;font-size:.9rem"></div><button type="button" id="hsBtn" class="btn" style="box-shadow:4px 4px 0 #7b2ff7"></button>';
document.addEventListener('DOMContentLoaded',function(){
  (document.querySelector('main')||document.body).appendChild(box);
  var b=document.getElementById('hsBtn'),m=document.getElementById('hsMsg');
  function lab(){b.textContent=L('Hantar hasil fasa ke pensyarah','Send stage results to lecturer')}
  lab();new MutationObserver(lab).observe(document.body,{attributes:true,attributeFilter:['data-lang']});
  function say(t,ok){m.style.display='block';m.style.background=ok?'#0a0a0d':'#b3261e';m.textContent=t;clearTimeout(say.t);say.t=setTimeout(function(){m.style.display='none'},6000)}
  /* Auto-simpan ke pensyarah: senyap, selepas berhenti menaip, dan bila meninggalkan halaman. Butang di atas kekal untuk hantar manual. */
  var au=document.createElement('div');au.id='hsAuto';au.style.cssText='font-size:.82rem;font-weight:600;color:#6b6b75;text-align:center';box.appendChild(au);
  var AK='dtstudio.as.'+phase,last='',tm=0,busy=false;try{last=localStorage.getItem(AK)||''}catch(e){}
  function snap(d){var c={};Object.keys(d).forEach(function(k){if(k!=='client_ts')c[k]=d[k]});return JSON.stringify(c)}
  function auSample(){au.textContent=L('Ini projek contoh, jadi tidak dihantar ke pensyarah. ','This is the sample project, so it is not sent to your lecturer. ');var a=document.createElement('a');a.href='contoh-makcik-aminah.html';a.textContent=L('Kembali ke kerja saya','Go back to my work');au.appendChild(a)}
  function auMsg(){if(sample()){auSample();return}var d=payload(),ok=(d.group_name||d.group_code)&&d.supervisor;au.textContent=ok?L('Auto-simpan aktif · jawapan dihantar sendiri ke pensyarah','Auto-save on · answers are sent to your lecturer automatically'):L('Auto-simpan belum aktif: daftar kumpulan dan nama penyelia dahulu','Auto-save is off: register your group and supervisor first')}
  function auto(keep){
    if(sample()){auSample();return}
    var d=payload(),n=Object.keys(d).length-9;
    if(!(d.group_name||d.group_code)||!d.supervisor||(n<=0&&!last)||!URL_()||busy){auMsg();return}
    var sn=snap(d);if(sn===last)return;
    busy=true;var body=body_(d,last);
    fetch(URL_(),{method:'POST',keepalive:!!keep&&body.length<60000,headers:{'Content-Type':'text/plain;charset=utf-8'},body:body})
      .then(function(r){if(!r.ok)throw 0;return r.json()})
      .then(function(j){busy=false;if(!j||!j.ok)throw 0;{last=sn;try{localStorage.setItem(AK,sn)}catch(e){}var t=new Date();au.textContent=L('✓ Disimpan ke pensyarah ','✓ Saved to lecturer ')+('0'+t.getHours()).slice(-2)+':'+('0'+t.getMinutes()).slice(-2)}})
      .catch(function(){busy=false;au.textContent=L('Auto-simpan gagal buat masa ini. Akan cuba lagi.','Auto-save failed for now. Will retry.')});
  }
  auMsg();
  ['input','change'].forEach(function(ev){document.addEventListener(ev,function(){clearTimeout(tm);tm=setTimeout(auto,8000)},true)});
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')auto(true)});
  window.addEventListener('pagehide',function(){auto(true)});
  setInterval(auto,45000);
  b.addEventListener('click',function(){
    if(sample()){auSample();say(L('Ini projek contoh. Pulihkan kerja anda dahulu, kemudian hantar.','This is the sample project. Restore your own work first, then send.'),false);return}
    var d=payload(),n=Object.keys(d).length-9;
    if(!d.group_name&&!d.group_code){say(L('Daftar kumpulan dahulu (butang Daftar kumpulan di atas) supaya hasil anda boleh dikenal pasti.','Register your group first (Register group button at the top) so your results can be identified.'),false);return}
    if(n<=0){say(L('Belum ada jawapan untuk dihantar pada fasa ini.','No answers to send for this stage yet.'),false);return}
    if(!URL_()){say(L('Pautan data belum disambung (config.js).','Data link is not connected (config.js).'),false);return}
    b.disabled=true;b.style.opacity=.6;
    fetch(URL_(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:body_(d,last,true)})
      .then(function(r){if(!r.ok)throw 0;return r.json()})
      .then(function(j){b.disabled=false;b.style.opacity=1;if(!j||!j.ok)throw 0;last=snap(d);try{localStorage.setItem(AK,last)}catch(e){}say(L('✓ Hasil dihantar ('+n+' jawapan). Boleh hantar semula bila ada kemas kini.','✓ Results sent ('+n+' answers). You can resend after updating.'),true)})
      .catch(function(){b.disabled=false;b.style.opacity=1;say(L('Gagal menghantar. Semak internet dan cuba lagi. Jawapan anda masih ada.','Could not send. Check your internet and try again. Your answers are still here.'),false)});
  });
});
})();
