(function(){
'use strict';
var KEY='dtstudio.v1',LK='dtstudio.lang';
/* V4.9.0 Stage 1A: retain the existing schema; merge only changed fields. */
var S={}, baseline={}, readOK=true;
function readAnswers(){var raw=localStorage.getItem(KEY), obj=JSON.parse(raw===null?'{}':raw);if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error('Invalid saved answers');return obj;}
function copy(o){return JSON.parse(JSON.stringify(o));}
function own(o,k){return Object.prototype.hasOwnProperty.call(o,k);}
function equal(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function object(v){return v!==null&&typeof v==='object'&&!Array.isArray(v);}
function mergeChanges(before,after,current){
  var result=copy(current);
  Object.keys(Object.assign({},before,after)).forEach(function(k){
    if(k==='__proto__'||k==='constructor'||k==='prototype')return;
    if(own(before,k)===own(after,k)&&equal(before[k],after[k]))return;
    if(!own(after,k)){delete result[k];return;}
    if(object(before[k])&&object(after[k])&&object(current[k]))result[k]=mergeChanges(before[k],after[k],current[k]);
    else result[k]=copy(after[k]);
  });return result;
}
try{S=readAnswers();baseline=copy(S)}catch(e){readOK=false}
var scopeKey='dtstudio.visual.scope';
function visualScope(){try{var scope=localStorage.getItem(scopeKey);if(scope)return scope;var a=readAnswers();scope=String(a.gcode||a.group||'unregistered');localStorage.setItem(scopeKey,scope);return scope}catch(e){return String(S.gcode||S.group||'unregistered')}}
// Capture the existing workspace identity before any registration/name edits.
var workspaceScope=readOK?visualScope():null;
function assertWorkspace(){if(workspaceScope===null||localStorage.getItem(scopeKey)!==workspaceScope)throw Error("Workspace changed; reload before editing");}
function storageWarning(){var e=document.getElementById('dt-storage-warning');if(!e){e=document.createElement('p');e.id='dt-storage-warning';e.setAttribute('role','alert');e.style.cssText='padding:12px;margin:8px;border:2px solid #b3001b;background:#fff;color:#8b0018;font-weight:700';(document.querySelector('main')||document.body).prepend(e)}e.textContent=lang==='en'?'Local storage could not be read or saved. Keep this page open and back up your work before continuing.':'Data peranti tidak dapat dibaca atau disimpan. Jangan tutup halaman ini; buat sandaran kerja sebelum meneruskan.';}
function clearWarning(){var e=document.getElementById('dt-storage-warning');if(e)e.remove();}

/* Stage 1B: only equivalent fields may be carried automatically. Keep provenance
   in the same saved record so manual edits, explicit blanks and source changes are safe. */
var CARRY={ps_user:'user'};
function carry(s){
  Object.keys(CARRY).forEach(function(k){
    var source=s[CARRY[k]], value=typeof source==='string'?source.trim():'';
    var meta=object(s._dtCarry)?s._dtCarry:{};var m=meta[k];
    if(m&&m.manual)return;
    if(own(s,k)&&(!m||m.last!==s[k]))return;
    if(!value&&!m)return;
    if(s[k]===value&&m)return;
    s[k]=value;meta[k]={last:value};s._dtCarry=meta;
  });return s;
}
function protectCarry(k){if(!own(CARRY,k))return;if(!object(S._dtCarry))S._dtCarry={};S._dtCarry[k]={manual:true};}
function initialiseCarry(){if(!readOK)return;try{assertWorkspace();var current=readAnswers(),updated=carry(copy(current));if(!equal(current,updated))localStorage.setItem(KEY,JSON.stringify(updated));S=updated;baseline=copy(updated)}catch(e){storageWarning()}}

var lang='ms';try{lang=localStorage.getItem(LK)||'ms'}catch(e){}

function inits(n){var skip=/^(en|encik|puan|pn|cik|dr|ts|ir|prof|madam|hj|hjh|haji|hajah|dato|datuk|datin|sr|gs|bin|binti|b|bt|bte|a\/l|a\/p)\.?$/i;
  return (n||'').trim().split(/\s+/).filter(function(w){return w&&!skip.test(w)}).map(function(w){return w.charAt(0)}).join('').toUpperCase().slice(0,4)}
function calc(){var no=(S.grpno||'').toString().trim(),i=inits(S.sup);S.gcode=(no&&i)?('G'+no+'-'+i):'';}
function save(){try{assertWorkspace();var current=readAnswers();if(!readOK)throw Error('Original data unreadable');var merged=carry(mergeChanges(baseline,S,current));localStorage.setItem(KEY,JSON.stringify(merged));S=merged;baseline=copy(S);clearWarning();if(typeof document.dispatchEvent==='function')document.dispatchEvent(new Event('dt:progress-updated'));return true}catch(e){storageWarning();return false}}
function syncFields(skip){$$('[data-k]').forEach(function(e){if(e===skip)return;var v=S[e.dataset.k];if(e.type==='checkbox')e.checked=!!v;else if(e.value!==String(v==null?'':v))e.value=v==null?'':v});$$('[data-pick]').forEach(function(box){$$('button',box).forEach(function(b){b.setAttribute('aria-pressed',S[box.dataset.pick]===b.dataset.v)})});}
function reloadSaved(){try{assertWorkspace();if(!readOK)throw Error('Original data unreadable');var current=readAnswers();S=mergeChanges(baseline,S,current);baseline=copy(current);syncFields();renderBinds();renderMatrix();renderQuad()}catch(e){storageWarning()}}
/* Projek contoh (MakCik Aminah): jangan hantar ke Sheet dan jangan jadikan sandaran. */
function isSample(s){return !!s&&(s._dtSample===true||/^\s*Kumpulan Contoh \(MakCik Aminah\)/i.test(s.group||''))}
window.DT_DATA={isSample:isSample,read:readAnswers,visualScope:function(){return workspaceScope||visualScope()},assertWorkspace:assertWorkspace,mergeChanges:mergeChanges,carry:carry};
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function toast(ms,en){var t=$('#toast');if(!t)return;t.textContent=lang==='en'?en:ms;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('on')},1800)}

/* language */
function setLang(l){
  lang=l;document.body.setAttribute('data-lang',l);document.documentElement.lang=l==='en'?'en':'ms';
  try{localStorage.setItem(LK,l)}catch(e){}
  $$('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===l)});
  $$('[data-ph-ms]').forEach(function(e){e.placeholder=l==='en'?e.dataset.phEn:e.dataset.phMs});
  renderBinds();renderMatrix();renderQuad();
}
function renderBinds(){
  $$('[data-bind]').forEach(function(e){
    var v=(S[e.dataset.bind]||'').toString().trim();
    e.textContent=v||(lang==='en'?e.dataset.fbEn:e.dataset.fbMs)||'…';
    e.classList.toggle('empty',!v);
  });
  $$('[data-show]').forEach(function(e){e.textContent=(S[e.dataset.show]||'').toString().trim()});
  var n=0;for(var i=1;i<=5;i++)if((window.DT_REQ?DT_REQ.complete(i,S):S['done_'+i]))n++;
  $$('.prog b').forEach(function(b){b.textContent=n});
  $$('.pn[data-stage]').forEach(function(p){p.classList.toggle('ok',window.DT_REQ?DT_REQ.complete(+p.dataset.stage,S):!!S['done_'+p.dataset.stage])});
  $$('[data-done]').forEach(function(b){var d=window.DT_REQ?DT_REQ.complete(+b.dataset.done,S):!!S['done_'+b.dataset.done];b.setAttribute('aria-pressed',d);b.querySelector('[lang=ms]').textContent=d?'✓ Fasa siap':'Tandakan fasa siap';b.querySelector('[lang=en]').textContent=d?'✓ Stage done':'Mark stage done'});
  $$('.stg-mark').forEach(function(m){$$('i',m).forEach(function(x,i){x.classList.toggle('on',window.DT_REQ?DT_REQ.complete(i+1,S):!!S['done_'+(i+1)])})});
  var gc=$('#gchip');if(gc){var gn=(S.gsent&&S.group)?S.group:'';if(gn){gc.textContent='✓ '+gn;gc.classList.add('set')}else{gc.textContent=lang==='en'?'Register group':'Daftar kumpulan';gc.classList.remove('set')}}
  var mm=$('#members');if(mm){mm.innerHTML='';if(S.gcode)for(var q=1;q<=7;q++){var sp=document.createElement('span');sp.textContent=S.gcode+'-'+q;mm.appendChild(sp)}}
  var cb=$('#codeBox');if(cb)cb.classList.toggle('empty',!S.gcode);
  var g=$('#grpName');if(g)g.textContent=(S.group||'').trim();
  var members=$('[data-group-members]');if(!members&&/ringkasan\.html$/.test(location.pathname)){
    var group=$('.sum [data-show="group"]'),pan=group&&group.closest('.pan');
    if(pan&&!Array.from(pan.querySelectorAll('h3')).some(function(h){return /ahli kumpulan|group members|team members/i.test(h.textContent)})){
      var block=document.createElement('div');block.className='sum';var head=document.createElement('h3');head.innerHTML='<span lang="ms">Ahli kumpulan</span><span lang="en">Group members</span>';members=document.createElement('p');members.className='v';members.setAttribute('data-group-members','');block.appendChild(head);block.appendChild(members);pan.appendChild(block);
    }
  }
  if(members){var names=[];for(var j=1;j<=7;j++){var name=String(S['m'+j]||'').trim();if(name)names.push(name)}members.textContent=names.join(' · ');}

}

/* fields */
function bindFields(){
  $$('[data-k]').forEach(function(e){
    var k=e.dataset.k;
    if(e.type==='checkbox')e.checked=!!S[k];else e.value=S[k]||'';
    e.addEventListener('input',function(){S[k]=e.type==='checkbox'?e.checked:e.value;protectCarry(k);calc();save();syncFields(e);renderBinds();if(/^idea\d$/.test(k))renderMatrix();});
  });
  $$('[data-pick]').forEach(function(box){
    var k=box.dataset.pick;
    $$('button',box).forEach(function(b){
      b.setAttribute('aria-pressed',S[k]===b.dataset.v);
      b.addEventListener('click',function(){S[k]=b.dataset.v;save();$$('button',box).forEach(function(x){x.setAttribute('aria-pressed',x===b)});renderBinds()});
    });
  });
  $$('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      var t=document.getElementById(b.dataset.copy);if(!t)return;
      var txt=t.innerText.trim();
      (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){toast('Disalin ✓','Copied ✓')},function(){
        var r=document.createRange();r.selectNodeContents(t);var s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand('copy');toast('Disalin ✓','Copied ✓')}catch(e){}s.removeAllRanges();
      });
    });
  });
  $$('[data-done]').forEach(function(b){b.addEventListener('click',function(){var k='done_'+b.dataset.done;if(window.DT_REQ){if(!DT_REQ.complete(+b.dataset.done,S)){toast('Lengkapkan medan wajib dan bukti hasil fasa.','Complete required fields and stage evidence.');return}S[k]=true}else S[k]=!S[k];var saved=save();renderBinds();if(saved&&S[k])toast('Tahniah! Fasa siap 🎉','Nice! Stage done 🎉')})});
  $$('[data-print]').forEach(function(b){b.addEventListener('click',function(){window.print()})});
  $$('[data-reset]').forEach(function(b){b.addEventListener('click',function(){
    if(confirm(lang==='en'?'Clear ALL saved work on this device?':'Padam SEMUA kerja yang disimpan pada peranti ini?')){try{localStorage.setItem(scopeKey,'workspace-'+(window.crypto&&window.crypto.randomUUID?window.crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2)));var wasSample=false;try{wasSample=isSample(readAnswers())}catch(x){}
      localStorage.setItem(KEY,'{}');if(!wasSample)localStorage.removeItem('dtstudio.v1.backup');
      ['dtstudio.gsid','dtstudio.greg'].concat(Object.keys(localStorage).filter(function(k){return k.indexOf('dtstudio.as.')===0})).forEach(function(k){localStorage.removeItem(k)});   // peranti kongsi: kumpulan seterusnya dapat baris baharu
      localStorage.removeItem('dtstudio.guide');localStorage.removeItem('dtstudio.pitch.auto');location.reload()}catch(e){storageWarning()}}
  })});
  $$('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.l)})});
}

/* stage explorer */
function explorer(){
  var ps=$$('.exp .pn');if(!ps.length)return;
  function on(p){ps.forEach(function(x){x.classList.toggle('on',x===p);x.setAttribute('aria-expanded',x===p)})}
  ps.forEach(function(p,i){
    p.setAttribute('tabindex','0');p.setAttribute('role','button');
    p.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover) and (min-width:721px)').matches)on(p)});
    p.addEventListener('click',function(e){if(!p.classList.contains('on')){e.preventDefault();on(p)}});
    p.addEventListener('focus',function(){on(p)});
  });
  on(ps[0]);
}

/* idea matrix (drag stickies) */
var COLS=['#d4f53c','#ff5ccf','#c9b1ff','#ff9a2e'];
function renderMatrix(){
  var mx=$('#mx');if(!mx)return;
  $$('.stk',mx).forEach(function(e){e.remove()});
  S.mx=S.mx||{};
  for(var i=1;i<=8;i++){
    var t=(S['idea'+i]||'').trim();if(!t)continue;
    var el=document.createElement('div');el.className='stk';el.textContent=t;el.style.background=COLS[(i-1)%4];el.dataset.i=i;
    var p=S.mx[i]||{x:3+((i-1)%4)*24,y:12+Math.floor((i-1)/4)*34};
    el.style.left=p.x+'%';el.style.top=p.y+'%';mx.appendChild(el);drag(el,mx,i);
  }
  var c=$('#mxEmpty');if(c)c.style.display=$$('.stk',mx).length?'none':'block';
}
function drag(el,box,i){
  var sx,sy,ox,oy;
  el.addEventListener('pointerdown',function(e){
    el.setPointerCapture(e.pointerId);el.classList.add('drag');
    var b=box.getBoundingClientRect(),r=el.getBoundingClientRect();
    ox=e.clientX-r.left;oy=e.clientY-r.top;e.preventDefault();
    function mv(ev){
      var b=box.getBoundingClientRect();
      var x=Math.max(0,Math.min(b.width-el.offsetWidth,ev.clientX-b.left-ox));
      var y=Math.max(0,Math.min(b.height-el.offsetHeight,ev.clientY-b.top-oy));
      el.style.left=(x/b.width*100)+'%';el.style.top=(y/b.height*100)+'%';
    }
    function up(){
      el.classList.remove('drag');el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);
      S.mx[i]={x:parseFloat(el.style.left),y:parseFloat(el.style.top)};
      var b=box.getBoundingClientRect(),cx=(el.offsetLeft+el.offsetWidth/2)/b.width,cy=(el.offsetTop+el.offsetHeight/2)/b.height;
      S.mxq=S.mxq||{};S.mxq[i]=(cy<.5?(cx<.5?'win':'big'):(cx<.5?'fill':'skip'));
      save();renderQuad();
    }
    el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  });
}
function renderQuad(){
  var out=$('#quad');if(!out)return;S.mxq=S.mxq||{};
  var names={win:['Menang cepat (impak tinggi, usaha rendah)','Quick wins (high impact, low effort)'],big:['Projek besar','Major projects'],fill:['Pengisi','Fill-ins'],skip:['Elakkan','Skip']};
  var g={win:[],big:[],fill:[],skip:[]};
  for(var i=1;i<=8;i++){var t=(S['idea'+i]||'').trim();if(t&&S.mxq[i])g[S.mxq[i]].push(t)}
  if(!g.win.length&&!g.big.length&&!g.fill.length&&!g.skip.length){out.textContent=lang==='en'?'Drag the stickies to see your sorted list.':'Seret nota untuk lihat senarai tersusun.';return}
  out.innerHTML='';
  ['win','big','fill','skip'].forEach(function(k){if(!g[k].length)return;var p=document.createElement('p');p.style.margin='0 0 6px';var b=document.createElement('b');b.textContent=names[k][lang==='en'?1:0]+': ';p.appendChild(b);p.appendChild(document.createTextNode(g[k].join(' · ')));out.appendChild(p)});
}


/* single-view journey (landing) */
function journey(){
  var st=$$('#stage .step');if(!st.length)return;
  var ids=st.map(function(x){return x.id});
  function show(id,scroll){
    var i=ids.indexOf(id);if(i<0)i=0;
    st.forEach(function(x,k){x.classList.toggle('on',k===i)});
    $$('.jl a').forEach(function(a){if(a.dataset.go===ids[i])a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')});
    if(history.replaceState)history.replaceState(null,'','#'+ids[i]);
    if(scroll){var t=$('#journey');if(t){var y=t.getBoundingClientRect().bottom+window.scrollY-72;window.scrollTo({top:y,behavior:'smooth'})}}
  }
  $$('[data-go]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();show(a.dataset.go,true)})});
  $$('[data-nav]').forEach(function(b){b.addEventListener('click',function(){
    var cur=st.findIndex(function(x){return x.classList.contains('on')});
    var n=Math.max(0,Math.min(st.length-1,cur+parseInt(b.dataset.nav,10)));show(ids[n],true)})});
  var h=(location.hash||'').slice(1);
  show(ids.indexOf(h)>-1?h:ids[0],false);
  if(ids.indexOf(h)>-1)setTimeout(function(){var t=$('#journey');if(t)window.scrollTo({top:t.getBoundingClientRect().bottom+window.scrollY-72})},50);
}
document.addEventListener('DOMContentLoaded',function(){
  document.documentElement.classList.add('js');initialiseCarry();calc();journey();
  bindFields();explorer();setLang(lang);renderQuad();document.dispatchEvent(new Event('dt:data-updated'));
  if(!readOK)storageWarning();
  window.addEventListener('pageshow',function(e){if(e.persisted)reloadSaved()});window.addEventListener('storage',function(e){if(e.key===KEY||e.key===scopeKey||e.key===null)reloadSaved()});window.addEventListener('focus',reloadSaved);document.addEventListener('dt:data-updated',reloadSaved);
  var sk=$('#skip');if(sk)sk.addEventListener('click',function(){var m=$('main');if(m){m.setAttribute('tabindex','-1');m.focus()}});
});
})();

;(function(){var v=document.getElementById('hv');if(!v)return;var L=(v.dataset.srcs||'').split(','),i=0;if(L.length<2){v.loop=true;return}
v.addEventListener('ended',function(){i=(i+1)%L.length;v.src=L[i];v.play().catch(function(){})});})();

/* welcome greeting + mood reply */
(function(){
  function g(){var h=new Date().getHours(),ms,en;
    if(h<12){ms='Selamat pagi';en='Good morning'}else if(h<14){ms='Selamat tengah hari';en='Good afternoon'}else if(h<19){ms='Selamat petang';en='Good afternoon'}else{ms='Selamat malam';en='Good evening'}
    var e=document.getElementById('wlGreet');if(!e)return;var s=e.querySelector('[lang=ms]'),n=e.querySelector('[lang=en]');if(s)s.textContent=ms;if(n)n.textContent=en}
  function reply(){var box=document.querySelector('[data-pick=mood]'),r=document.getElementById('wlReply');if(!box||!r)return;
    var on=box.querySelector('button[aria-pressed=true]');if(!on){r.textContent='';return}
    var l=document.body.getAttribute('data-lang')==='en';r.textContent=l?on.dataset.ren:on.dataset.rms
}
  document.addEventListener('DOMContentLoaded',function(){g();var box=document.querySelector('[data-pick=mood]');if(!box)return;
    box.addEventListener('click',function(){setTimeout(reply,20)});
    document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setTimeout(reply,40)})});setTimeout(reply,150)})
})();

/* ice-breaking object picker */
document.addEventListener('DOMContentLoaded',function(){
  var box=document.getElementById('iceBox'),inp=document.querySelector('[data-k=ice_obj]');if(!box||!inp)return;
  var chips=Array.prototype.slice.call(box.querySelectorAll('.ice-chip[data-ms]'));
  function lang(){return document.body.getAttribute('data-lang')==='en'?'en':'ms'}
  function mark(){var v=inp.value.trim().toLowerCase();chips.forEach(function(c){c.setAttribute('aria-pressed',(c.dataset.ms.toLowerCase()===v||c.dataset.en.toLowerCase()===v)?'true':'false')})}
  function setv(c){inp.value=c.dataset[lang()];inp.dispatchEvent(new Event('input',{bubbles:true}));mark()}
  function rev(){box.classList.remove('mystery')}
  chips.forEach(function(c){c.addEventListener('click',function(){rev();setv(c)})});var rv=document.getElementById('iceRev');if(rv)rv.addEventListener('click',rev);
  var r=document.getElementById('iceRnd');if(r)r.addEventListener('click',function(){rev();setv(chips[Math.floor(Math.random()*chips.length)])});
  inp.addEventListener('input',mark);setTimeout(mark,200);
});

/* ice-breaking: send team idea to Google Sheet */
document.addEventListener('DOMContentLoaded',function(){
  var btn=document.getElementById('iceSend');if(!btn)return;
  var msg=document.getElementById('iceMsg');
  function en(){return document.body.getAttribute('data-lang')==='en'}
  function L(m,e){return en()?e:m}
  function st(){try{return JSON.parse(localStorage.getItem('dtstudio.v1')||'{}')}catch(x){return {}}}
  btn.addEventListener('click',function(){
    var S=st();var obj=(S.ice_obj||'').trim(),idea=(S.ice_idea||'').trim();
    if(!obj||!idea){msg.textContent=L('Pilih satu benda dan tulis idea inovasi anda dahulu.','Pick a thing and write your innovation idea first.');return}
    var sid='';try{sid=localStorage.getItem('dtstudio.gsid')||'';if(!sid){sid='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);localStorage.setItem('dtstudio.gsid',sid)}}catch(x){}
    var d={type:'ice',sid:sid,supervisor:S.sup||'',group_name:S.group||'',object:obj,idea:idea,lang:en()?'en':'ms',client_ts:new Date().toISOString()};
    var URL_=(window.DT_CONFIG&&window.DT_CONFIG.SCRIPT_URL)||'';
    if(!URL_){msg.textContent=L('Idea disimpan pada peranti ini. Pautan pengumpulan data belum disambung.','Idea saved on this device. The data collection link is not connected yet.');return}
    btn.disabled=true;msg.textContent=L('Menghantar…','Sending…');
    fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)})
      .then(function(r){if(!r.ok)throw new Error('http');return r.json()}).then(function(j){if(!j||!j.ok)throw new Error('not saved');msg.textContent=L('Idea dihantar. Terima kasih!','Idea sent. Thank you!');btn.disabled=false})
      .catch(function(){btn.disabled=false;msg.textContent=L('Gagal menghantar. Semak internet dan cuba lagi.','Could not send. Check your internet and try again.')});
  });
});
