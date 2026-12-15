/* Hab 3x3 berpandu: 6 langkah bagi setiap aktiviti (Belajar > Giliran Anda). Guna studio-nav.js sedia ada. */
(function(){
'use strict';
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function T(a,b){return '<span lang="ms">'+a+'</span><span lang="en">'+b+'</span>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function S(){try{return JSON.parse(localStorage.getItem('dtstudio.v1')||'{}')}catch(e){return {}}}
document.addEventListener('DOMContentLoaded',function(){
  var nav=$('.em-nav');if(!nav)return;
  var page=location.pathname.split('/').pop()||'x',SK='dt_hub_'+page;
  var PH={'fasa-1-empati.html':'emp','fasa-2-definisi.html':'def','fasa-3-idea.html':'ide','fasa-4-prototaip.html':'pro','fasa-5-uji.html':'uji'}[page];
  var SEQ=[[0,0],[0,1],[0,2],[1,0],[1,1],[1,2]],LAST=SEQ.length-1,leave=false;
  var st={m:0,s:0};try{var z=JSON.parse(localStorage.getItem(SK)||'');if(z&&z.m>=0&&z.m<=1&&z.s>=0&&z.s<=2)st=z}catch(e){}
  var MAIN=[
    {t:T('1 · BELAJAR','1 · LEARN'),h:T('Fahami dahulu: konsep, contoh dan kes MakCik Aminah','Understand first: concept, example and the MakCik Aminah case'),subs:[T('Konsep','Concept'),T('Contoh','Example'),T('Kes MakCik Aminah','MakCik Aminah case')]},
    {t:T('2 · GILIRAN ANDA','2 · YOUR TURN'),h:T('Buat dalam projek kumpulan anda','Do it in your team project'),subs:[T('Templat','Template'),T('Prompt AI','AI prompt'),T('Hasil','Outcome')]}
  ];

  var hub=document.createElement('div');hub.className='hub';
  hub.innerHTML='<div class="hub-pos" id="hubPos"></div><div class="hub-main" role="group"></div><p class="hub-hint" id="hubHint"></p><div class="hub-sub" role="group"></div>';
  var hm=$('.hub-main',hub),hs=$('.hub-sub',hub);
  MAIN.forEach(function(m,i){var b=document.createElement('button');b.type='button';b.innerHTML=m.t;b.addEventListener('click',function(){st.m=i;st.s=0;leave=true;apply(true)});hm.appendChild(b)});
  var ref=$('.pp-stages',nav)||$('.em-progress',nav);nav.insertBefore(hub,ref);
  var acts=$$('.em-activity'),review=$('#review'),selEl=$('#em-select');
  var panel=document.createElement('div');panel.className='hub-panel';panel.id='hubPanel';nav.parentNode.insertBefore(panel,nav.nextSibling);
  // butang bawah: Kembali / Seterusnya mengikut 9 langkah
  var bot=$('.em-bottom'),pv=$('#em-prev'),nx=$('#em-next'),hp=document.createElement('button'),hn=document.createElement('button');
  hp.type=hn.type='button';hp.id='hub-prev';hn.id='hub-next';
  if(bot&&pv&&nx){pv.style.display='none';nx.style.display='none';bot.insertBefore(hp,bot.firstChild);bot.appendChild(hn)}
  function en(){return document.body.getAttribute('data-lang')==='en'}
  function idxNow(){if(review&&!review.hidden)return acts.length;for(var i=0;i<acts.length;i++)if(!acts[i].hidden)return i;return 0}
  function cur(){var i=idxNow();return acts[Math.min(i,acts.length-1)]}
  var lastAct=0,lastIdx=idxNow(),pendingEnd=false,busy=false;
  function label(el){var c=el.cloneNode(true);$$('[lang]',c).forEach(function(x){if(x.getAttribute('lang')!==(en()?'en':'ms'))x.remove()});return c.textContent.replace(/\s+/g,' ').trim()}
  function click(tab){var a=cur();var b=a&&a.querySelector('[data-em-tab="'+tab+'"]');if(b)b.click()}
  function toIdx(i){if(selEl){selEl.value=i;selEl.dispatchEvent(new Event('change'))}}
  function seqPos(){for(var i=0;i<SEQ.length;i++)if(SEQ[i][0]===st.m&&SEQ[i][1]===st.s)return i;return 0}
  function stepTitle(h){var c=h.cloneNode(true);var sm=c.querySelector('small');var ph=sm?label(sm):'';if(sm)sm.remove();var t=label(c);return (ph?ph+' \u00b7 ':'')+t}
  function steps(){
    var a=cur(),h=a.querySelector('h2'),fields=$$('[data-em-pane="do"] label.f,[data-em-pane="do"] .sticky>b,[data-em-pane="do"] .q>b,[data-em-pane="outcome"] label.f',a).map(label).filter(Boolean);
    var n=1,o='<div class="pan"><h2>'+T('Langkah anda','Your steps')+'</h2><p><b>'+(h?stepTitle(h):'')+'</b></p><ol class="hub-steps">';
    function li(x){o+='<li><b>'+(n++)+'</b><span>'+x+'</span></li>'}
    li(T('Baca <b>Konsep</b> dan lihat <b>Contoh</b> serta <b>Kajian Kes</b> MakCik Aminah.','Read the <b>Concept</b> and see the <b>Example</b> and MakCik Aminah <b>Case study</b>.'));
    if(fields.length)li(T('Dalam <b>Templat</b>, isi: ','In the <b>Template</b>, fill in: ')+fields.slice(0,6).map(function(f){return '<i>'+esc(f)+'</i>'}).join(' · '));
    li(T('Perlukan bantuan? Salin <b>Prompt AI</b> (boleh dilangkau), kemudian semak jawapan AI dengan bukti sebenar anda.','Need help? Copy the <b>AI prompt</b> (you can skip it), then check the AI answer against your real evidence.'));
    li(T('Lihat <b>Hasil</b> kumpulan anda, tandakan aktiviti siap, kemudian <b>Hantar</b>.','See your team\'s <b>Outcome</b>, mark the activity done, then <b>Send</b>.'));
    return o+'</ol></div>'}
  function bank(){
    var stops=window.DT_STOPS||[],s=null;stops.forEach(function(x){if(x.id===PH)s=x});if(!s)return '<div class="pan"><p>'+T('Tiada prompt untuk aktiviti ini. Teruskan ke Seterusnya.','No prompt for this activity. Press Next.')+'</p></div>';
    var html=s.prompts().replace(/id="(p[a-z0-9]+)"/g,'id="hb_$1"').replace(/data-copy="(p[a-z0-9]+)"/g,'data-copy="hb_$1"');
    return '<div class="pan"><h2>'+T('Prompt bantuan untuk fasa ini','Helper prompts for this stage')+'</h2><p class="hint">'+T('Aktiviti ini tiada prompt khusus. Ini prompt umum fasa ini. <b>Boleh dilangkau</b> jika tidak perlu. Ganti bahagian kuning dalam [ ]; bahagian hijau diambil daripada jawapan anda.','This activity has no specific prompt. These are general prompts for the stage. <b>You can skip them.</b> Replace the yellow [ ] parts; green parts come from your answers.')+'</p>'+html+'</div>'}
  function send(){
    return '<div class="pan"><h2>'+T('Hantar kepada pensyarah','Send to your lecturer')+'</h2><p>'+T('Apabila templat siap, hantar hasil fasa ini. Boleh hantar semula bila ada kemas kini; baris kumpulan anda dikemas kini, tiada rekod berganda.','When your template is ready, send this stage\'s results. You can resend after updating; your team\'s row is updated, never duplicated.')+'</p><div class="hub-go"><button class="btn" type="button" data-hub-send>'+T('Hantar hasil fasa ke pensyarah','Send stage results')+'</button><a class="btn out" href="portfolio.html">'+T('Lihat portfolio kumpulan','View team portfolio')+'</a></div></div>'}
  var CARRY={
    def:[['emp','user',T('Pengguna (Fasa 1)','User (Stage 1)'),[['ps_user',T('masuk ke Pernyataan','use in Need statement')]]],['emp','em_pain',T('Kesukaran (Fasa 1)','Pains (Stage 1)'),[['ps_why',T('masuk ke "kerana"','use in "because"')],['p_pain',T('masuk ke Persona','use in Persona')]]],['emp','quotes',T('Petikan (Fasa 1)','Quotes (Stage 1)'),[]]],
    ide:[['def','hmw_pick',T('HMW dipilih (Fasa 2)','Chosen HMW (Stage 2)'),[]],['def','ps_need',T('Keperluan (Fasa 2)','Need (Stage 2)'),[]]],
    pro:[['ide','chosen',T('Idea terpilih (Fasa 3)','Chosen idea (Stage 3)'),[]],['ide','chosen_why',T('Sebab dipilih (Fasa 3)','Why chosen (Stage 3)'),[]],['def','ps_need',T('Keperluan pengguna (Fasa 2)','User need (Stage 2)'),[]]],
    uji:[['ide','chosen',T('Idea (Fasa 3)','Idea (Stage 3)'),[]],['pro','proto_type',T('Jenis prototaip (Fasa 4)','Prototype type (Stage 4)'),[]],['pro','assume',T('Andaian diuji (Fasa 4)','Assumption tested (Stage 4)'),[]]]
  };
  function carry(){
    var list=CARRY[PH];if(!list)return '';var s=S(),o='',n=0;
    list.forEach(function(c){var v=(s[c[1]]||'').toString().trim();if(!v)return;n++;
      o+='<div class="hub-carry"><b>'+c[2]+'</b><span>'+esc(v.length>240?v.slice(0,240)+'…':v)+'</span>'+c[3].map(function(f){var el=$('[data-k="'+f[0]+'"]');var empty=el&&!(s[f[0]]||'').toString().trim();return el?'<button class="btn sm out" type="button" data-fill="'+f[0]+'|'+c[1]+'"'+(empty?'':' disabled')+'>'+(empty?f[1]:T('sudah diisi','already filled'))+'</button>':''}).join('')+'</div>'});
    if(!n)return '';
    return '<div class="pan"><h2>'+T('Dari fasa sebelumnya','From earlier stages')+'</h2><p class="hint">'+T('Tidak perlu menaip semula. Guna jawapan anda yang sudah disimpan.','No need to retype. Use the answers you already saved.')+'</p>'+o+'</div>'}
  function preview(){return '<div class="pan"><h2>'+T('Hasil kumpulan anda setakat ini','Your team\'s result so far')+'</h2><p class="hint">'+T('Dijana daripada jawapan yang anda isi. Ia berubah apabila anda menaip.','Built from what you filled in. It updates as you type.')+'</p>'+(window.DT_PREVIEW?DT_PREVIEW.card(PH,S(),true):'')+'</div>'}
  function setPanel(html,mode){panel.innerHTML=html;panel.classList.toggle('on',!!html);var a=cur();
    if(mode==='before'&&a)a.parentNode.insertBefore(panel,a);else if(mode==='after'&&a)a.parentNode.insertBefore(panel,a.nextSibling);else nav.parentNode.insertBefore(panel,nav.nextSibling)}
  function apply(scroll){if(busy)return;busy=true;try{run(scroll)}finally{lastIdx=idxNow();if(lastIdx<acts.length)lastAct=lastIdx;busy=false}}
  function run(scroll){
    try{localStorage.setItem(SK,JSON.stringify(st))}catch(e){}
    var b=document.body;['hub-po','hub-np','hub-only','hub-kes'].forEach(function(c){b.classList.remove(c)});
    var inRev=idxNow()>=acts.length&&!leave;leave=false;
    var k=inRev?'rev':st.m+''+st.s;
    if(!inRev&&review&&!review.hidden)toIdx(lastAct);
    $$('.hub-main button',hub).forEach(function(x,i){x.setAttribute('aria-pressed',!inRev&&i===st.m)});
    $('#hubHint').innerHTML=inRev?T('Semak semua aktiviti, kemudian hantar kepada pensyarah','Check all activities, then send to your lecturer'):MAIN[st.m].h;
    hs.innerHTML='';MAIN[st.m].subs.forEach(function(t,i){var x=document.createElement('button');x.type='button';x.innerHTML=t;x.setAttribute('aria-pressed',!inRev&&i===st.s);x.addEventListener('click',function(){st.s=i;leave=true;apply(true)});hs.appendChild(x)});
    $$('.case-am').forEach(function(x){x.classList.toggle('hub-hide',k!=='02')});
    setPanel('',null);b.classList.add('hub-np');
    if(k==='00')click('learn');
    else if(k==='01')click('example');
    else if(k==='02'){b.classList.add('hub-kes');$$('.case-am').forEach(function(x){x.open=true})}
    else if(k==='10'){click('do');setPanel(carry(),'before')}
    else if(k==='11'){var a=cur(),has=a&&a.querySelector('.prompt');
      if(has){var pane=has.closest('[data-em-pane]');if(pane)click(pane.dataset.emPane);b.classList.remove('hub-np');b.classList.add('hub-po')}
      else{b.classList.add('hub-only');setPanel(bank(),'nav')}}
    else if(k==='12'){click('outcome');setPanel(preview(),'after')}
    var pos=seqPos(),ai=Math.min(idxNow(),acts.length-1);
    $('#hubPos').innerHTML=(idxNow()>=acts.length?T('SEMAKAN AKHIR FASA','FINAL STAGE REVIEW'):T('AKTIVITI ','ACTIVITY ')+(ai+1)+' / '+acts.length+' · '+T('LANGKAH ','STEP ')+(pos+1)+' / '+(LAST+1));
    hp.innerHTML='← '+T('Kembali','Back');hn.innerHTML=(inRev?T('Hantar ↓','Send ↓'):(pos===LAST&&ai>=acts.length-1?T('Semakan akhir','Final review'):(pos===LAST?T('Aktiviti seterusnya','Next activity'):T('Seterusnya','Next'))))+' →';
    hp.disabled=(!inRev&&pos===0&&ai===0);
    if(scroll){var t=nav.getBoundingClientRect();if(t.top<0||t.top>200)nav.scrollIntoView({behavior:'smooth',block:'start'})}
  }
  hn.addEventListener('click',function(){
    if(idxNow()>=acts.length){var h=document.getElementById('hsBtn');if(h)h.scrollIntoView({behavior:'smooth',block:'center'});return}
    var pos=seqPos();
    if(pos<LAST){st.m=SEQ[pos+1][0];st.s=SEQ[pos+1][1];apply(true)}
    else{var ai=idxNow();if(ai<acts.length-1){st={m:0,s:0};lastIdx=-1;if(nx)nx.click();setTimeout(function(){apply(true)},0)}else{lastAct=ai;toIdx(acts.length);apply(true)}}});
  hp.addEventListener('click',function(){
    if(idxNow()>=acts.length){st={m:1,s:2};leave=true;apply(true);return}
    var pos=seqPos();
    if(pos>0){st.m=SEQ[pos-1][0];st.s=SEQ[pos-1][1];apply(true)}
    else if(idxNow()>0){st={m:1,s:2};pendingEnd=true;if(pv)pv.click();setTimeout(function(){apply(true)},0)}});
  panel.addEventListener('click',function(e){
    if(e.target.closest('[data-hub-send]')){var h=document.getElementById('hsBtn');if(h)h.click();return}
    var f=e.target.closest('[data-fill]');if(f){var p=f.dataset.fill.split('|'),el=$('[data-k="'+p[0]+'"]');if(el&&!el.value){el.value=S()[p[1]]||'';el.dispatchEvent(new Event('input',{bubbles:true}))}apply(false);return}
    var c=e.target.closest('[data-copy]');if(c){var t=document.getElementById(c.dataset.copy);if(!t)return;var txt=t.innerText.trim();(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){var o=$('#toast');if(o){o.textContent=en()?'Copied ✓':'Disalin ✓';o.classList.add('on');setTimeout(function(){o.classList.remove('on')},1500)}},function(){})}
  });
  document.addEventListener('input',function(e){if(st.m===1&&st.s===2&&e.target.matches&&e.target.matches('[data-k]')){var pn=$('.hub-prev');if(pn&&window.DT_PREVIEW){var d=document.createElement('div');d.innerHTML=DT_PREVIEW.card(PH,S(),true);pn.replaceWith(d.firstChild)}}});
  var status=$('#em-status'),lastTxt=status?status.textContent:'';
  if(status)new MutationObserver(function(){if(busy||status.textContent===lastTxt)return;lastTxt=status.textContent;
    setTimeout(function(){var i=idxNow();if(i!==lastIdx){lastIdx=i;if(i<acts.length){if(pendingEnd){pendingEnd=false}else{st={m:0,s:0}}}apply(false)}else apply(false)},0)}).observe(status,{childList:true,characterData:true,subtree:true});
  $$('.lang button').forEach(function(x){x.addEventListener('click',function(){setTimeout(function(){apply(false)},30)})});
  // Nama kumpulan dan projek sudah diisi di Daftar: jangan tanya dua kali
  (function(){var g=$('[data-k="group"]'),pj=$('[data-k="project"]');if(!g)return;
    function sync(){var d=S(),gv=(d.group||'').trim(),pv=(d.project||'').trim(),box=g.closest('.g2');if(!box)return;
      var note=$('#hubReg');if(!gv){if(note)note.remove();box.style.display='';return}
      box.style.display='none';if(!note){note=document.createElement('p');note.id='hubReg';note.className='hint';box.parentNode.insertBefore(note,box)}
      note.innerHTML='<b>✓ '+esc(gv)+'</b>'+(pv?' · '+esc(pv):'')+' · '+T('daripada Daftar kumpulan.','from Register group.')+' <a href="daftar.html">'+T('Ubah','Edit')+'</a>'}
    setTimeout(sync,0)})();
  // Isi awal daripada fasa terdahulu (hanya jika medan kosong; boleh disunting)
  (function(){var MAP={def:[['ps_user','user']],pro:[['proto_materials','id_rc_cost']],uji:[['pi_prob','ps_need'],['pi_sol','chosen']]}[PH];if(!MAP)return;
    function fill(){var d=S();MAP.forEach(function(m){var el=$('[data-k="'+m[0]+'"]'),v=(d[m[1]]||'').toString().trim();if(el&&v&&!el.value.trim()){el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))}})}
    setTimeout(fill,50)})();
  apply(false);
});
})();
