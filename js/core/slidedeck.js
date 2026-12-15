/* DT Studio · 17 slaid pembentangan dijana daripada jawapan pelajar.
   Satu model susun atur untuk tiga hasil: pratonton, PDF 16:9 dan PPTX. */
(function(){
'use strict';
var W=1920,H=1080;
var C={ink:'0B0B0C',cream:'F3EFE8',lime:'E4FF3C',lav:'B9A7FF',pink:'FFB3D1',org:'FFA566',sky:'8FD6FF',mut:'5F5C55',red:'C62828',white:'FFFFFF'};
var PC={0:C.lime,1:C.pink,2:C.lav,3:C.lime,4:C.org,5:C.sky,6:C.lav};
var PN={1:['Empati','Empathise'],2:['Definisi','Define'],3:['Idea','Ideate'],4:['Prototaip','Prototype'],5:['Uji','Test']};
var HF='Arial Black',BF='Arial';
function en(){return document.body.dataset.lang==='en'}
function t(a,b){return en()?b:a}
function plain(h){var d=document.createElement('div');d.innerHTML=h;var sp=d.querySelector('[lang="'+(en()?'en':'ms')+'"]');return (sp||d).textContent}
function I(){return window.DT_INT?window.DT_INT():null}

/* ---------- penyesuaian teks (anggaran huruf Arial) ---------- */
function nLines(text,cpl){return String(text).split('\n').reduce(function(a,p){return a+Math.max(1,Math.ceil(p.length/cpl))},0)}
function fit(text,w,h,max,min){text=String(text||'');
  for(var sz=max;sz>=min;sz-=2){var cpl=Math.max(4,Math.floor(w/(sz*.6)));if(nLines(text,cpl)*sz*1.28<=h)return {size:sz,text:text}}
  var cpl2=Math.max(4,Math.floor(w/(min*.6))),maxL=Math.max(1,Math.floor(h/(min*1.28))),cut=cpl2*maxL-2;
  if(text.length<=cut)return {size:min,text:text};
  return {size:min,text:text.slice(0,cut).replace(/\s+\S*$/,'')+'…'}}

/* ---------- blok binaan ---------- */
var TONE={plain:{fill:null,line:C.ink,dash:true,txt:C.mut,lab:C.ink},solid:{fill:C.ink,line:null,txt:C.cream,lab:C.lime},lime:{fill:C.lime,line:null,txt:'2B2B26',lab:C.ink},lav:{fill:C.lav,line:null,txt:'2B2B26',lab:C.ink},pink:{fill:C.pink,line:null,txt:'2B2B26',lab:C.ink},sky:{fill:C.sky,line:null,txt:'2B2B26',lab:C.ink},org:{fill:C.org,line:null,txt:'2B2B26',lab:C.ink},miss:{fill:null,line:C.red,dash:true,txt:C.red,lab:C.red}};
function card(out,x,y,w,h,label,body,tone,dark){var T0=TONE[tone]||TONE.plain,pad=28;
  var fill=T0.fill,line=T0.line,txt=T0.txt,lab=T0.lab;
  if(dark&&tone==='plain'){line=C.cream;txt='B9B6AE';lab=C.cream}
  if(dark&&tone==='miss'){txt='FF8A80';lab='FF8A80';line='FF8A80'}
  out.push({t:'r',x:x,y:y,w:w,h:h,fill:fill,line:line,dash:!!T0.dash,r:28});
  out.push({t:'x',x:x+pad,y:y+pad-4,w:w-pad*2,h:34,text:String(label).toUpperCase(),size:24,bold:true,color:lab,font:BF,align:'left',sp:1});
  var f=fit(body,w-pad*2,h-pad*2-38,tone==='solid'?34:36,22);
  out.push({t:'x',x:x+pad,y:y+pad+38,w:w-pad*2,h:h-pad*2-38,text:f.text,size:f.size,color:txt,font:BF,align:'left'})}
function frame(out,x,y,w,h,cap,dark){out.push({t:'r',x:x,y:y,w:w,h:h,fill:null,line:dark?C.cream:C.ink,dash:true,r:28});
  out.push({t:'x',x:x+30,y:y+h/2-40,w:w-60,h:80,text:cap,size:26,color:dark?'B9B6AE':C.mut,font:BF,align:'center',valign:'mid'})}
/* susun menegak / grid */
function stack(out,area,items,gap,dark){var wsum=items.reduce(function(a,i){return a+(i.wt||1)},0),free=area.h-gap*(items.length-1),y=area.y;
  items.forEach(function(i){var h=free*(i.wt||1)/wsum;card(out,area.x,y,area.w,h,i.label,i.body,i.tone,dark);y+=h+gap})}
function grid(out,area,items,cols,gap,rowW,dark){var rows=[],cur=[],used=0;
  items.forEach(function(i){var sp=Math.min(i.span||1,cols);if(used+sp>cols){rows.push(cur);cur=[];used=0}cur.push(i);used+=sp;i._sp=sp});if(cur.length)rows.push(cur);
  var wts=rows.map(function(r,i){return (rowW&&rowW[i])||1}),ws=wts.reduce(function(a,b){return a+b},0),free=area.h-gap*(rows.length-1),y=area.y;
  rows.forEach(function(r,ri){var h=free*wts[ri]/ws,usedc=r.reduce(function(a,i){return a+i._sp},0),cw=(area.w-gap*(usedc-1))/usedc,x=area.x;
    r.forEach(function(i){var w=cw*i._sp+gap*(i._sp-1);card(out,x,y,w,h,i.label,i.body,i.tone,dark);x+=w+gap});y+=h+gap})}

/* ---------- model slaid ---------- */
function build(){var X=I();if(!X)return [];var s=X.S(),ix=en()?1:0,slides=[];
  var MISS=t('(belum diisi)','(not filled yet)');
  function v(k){return String(s[k]==null?'':s[k]).trim()}
  function blk(k,tone,extra){var b=v(k),req=!!X.ALL[k];if(!b&&!req)return null;var o={label:plain(X.lbl(k)),body:b||MISS,tone:b?(tone||'plain'):'miss'};if(extra)for(var q in extra)o[q]=extra[q];return o}
  function list(a){return a.filter(Boolean)}
  var AREA={x:128,y:340,w:1664,h:590};
  function slide(n,dark,ph,title,fn,opt){opt=opt||{};var out=[];
    if(n>1){var ey=(n<10?'0':'')+n+' · '+title;
      out.push({t:'r',x:128,y:128,w:Math.min(1100,ey.length*17+60),h:52,fill:PC[ph],line:null,r:26});
      out.push({t:'x',x:128,y:128,w:Math.min(1100,ey.length*17+60),h:52,text:ey.toUpperCase(),size:26,bold:true,color:C.ink,font:BF,align:'center',valign:'mid',sp:2});
      if(ph>=1&&ph<=5){var lb=t('FASA '+ph+' DARIPADA 5 · ','STAGE '+ph+' OF 5 · ')+PN[ph][ix].toUpperCase();
        out.push({t:'x',x:900,y:130,w:892-190,h:44,text:lb,size:24,bold:true,color:dark?C.cream:C.ink,font:BF,align:'right',valign:'mid',sp:1});
        for(var d=1;d<=5;d++)out.push({t:'o',x:1792-(5-d)*34-22,y:139,w:22,h:22,fill:d===ph?(dark?C.cream:C.ink):null,line:dark?C.cream:C.ink})}
      out.push({t:'x',x:128,y:200,w:1664,h:110,text:(opt.h2||title).toUpperCase(),size:(opt.h2||title).length>24?60:76,bold:true,color:dark?C.cream:C.ink,font:HF,align:'left',valign:'mid'});
      out.push({t:'x',x:128,y:988,w:900,h:36,text:'DEE40202 Project 1 · '+n+' / 17',size:24,color:dark?'B9B6AE':C.mut,font:BF,align:'left'})}
    fn(out);slides.push({n:n,dark:dark,items:out,notes:t('Slaid ','Slide ')+n+' · '+title})}
  var G=I().SL;function SLt(n){return G.filter(function(x){return x.n===n})[0].t[ix]}
  var members=[1,2,3,4,5,6,7].map(function(i){return v('m'+i)}).filter(Boolean);
  /* 1 muka depan */
  slide(1,true,0,'',function(o){
    o.push({t:'x',x:128,y:128,w:1100,h:44,text:'DEE40202 · PROJECT 1 · '+t('PEMBENTANGAN AKHIR','FINAL PRESENTATION'),size:26,bold:true,color:C.lime,font:BF,align:'left',sp:2});
    var tt=v('project')||t('(tajuk inovasi belum diisi)','(innovation title not filled yet)'),f=fit(tt.toUpperCase(),1000*.78,380,96,40);
    o.push({t:'x',x:128,y:230,w:1000,h:400,text:f.text,size:f.size,bold:true,color:C.cream,font:HF,align:'left',valign:'top'});
    o.push({t:'x',x:128,y:700,w:1000,h:60,text:fit(t('Kumpulan: ','Group: ')+(v('group')||'—'),1000*.9,60,44,26).text,size:fit(t('Kumpulan: ','Group: ')+(v('group')||'—'),1000*.9,60,44,26).size,bold:true,color:C.lime,font:BF,align:'left'});
    o.push({t:'x',x:128,y:780,w:1000,h:50,text:fit(t('Penyelia: ','Supervisor: ')+(v('sup')||'—'),1000,50,34,24).text,size:fit(t('Penyelia: ','Supervisor: ')+(v('sup')||'—'),1000,50,34,24).size,color:'B9B6AE',font:BF,align:'left'});
    o.push({t:'x',x:128,y:850,w:1000,h:50,text:'Politeknik Port Dickson',size:30,color:'B9B6AE',font:BF,align:'left'});
    var mb=members.length?members.map(function(m,i){return (i+1)+'. '+m}).join('\n'):'—';
    card(o,1200,128,592,824,t('Ahli kumpulan','Group members'),mb,'plain',true)},{});
  /* 2 kitaran */
  slide(2,true,0,t('Kitaran DT','The DT cycle'),function(o){
    var cs=[[1,'user'],[2,'hmw_pick'],[3,'chosen'],[4,'proto_type'],[5,'change']],gap=24,w=(1664-gap*4)/5;
    cs.forEach(function(c,i){var b=v(c[1]);card(o,128+i*(w+gap),340,w,470,c[0]+' · '+PN[c[0]][ix],b||MISS,b?['pink','lav','lime','org','sky'][i]:'miss',true)});
    o.push({t:'x',x:128,y:850,w:1664,h:60,text:'↺ '+t('Maklum balas ujian kembali ke Empati dan Prototaip','Test feedback goes back to Empathy and Prototype'),size:40,bold:true,color:C.lime,font:BF,align:'left'})},{h2:t('Kitaran Design Thinking','The Design Thinking cycle')});
  /* 3 masalah */
  slide(3,false,1,SLt(3),function(o){frame(o,128,340,600,590,t('Letak foto atau lakaran pengguna di sini (dengan kebenaran)','Place a photo or sketch of your user here (with permission)'));
    stack(o,{x:760,y:340,w:1032,h:590},list([blk('user','pink'),blk('context','plain'),blk('quotes','solid')]),24)});
  /* 4 temu bual */
  slide(4,false,1,SLt(4),function(o){frame(o,128,340,520,590,t('Letak foto temu bual di sini (dengan kebenaran)','Place a photo from your interview here (with permission)'));
    var it=list([blk('int1'),blk('int2'),blk('int3')]);if(!it.length)it=[{label:t('Petikan temu bual','Interview quotes'),body:t('(tiada isian)','(nothing entered)'),tone:'plain'}];
    stack(o,{x:680,y:340,w:1112,h:590},it,24)});
  /* 5 peta empati */
  slide(5,false,1,SLt(5),function(o){var g=list([blk('em_say','lav'),blk('em_think','lime'),blk('em_do','org'),blk('em_feel','pink'),blk('em_pain','plain'),blk('em_gain','plain'),blk('insight','solid',{span:3})]);
    grid(o,AREA,g,3,24,[1,1,.9])},{h2:t('Peta empati pengguna','The user’s empathy map')});
  /* 6 persona */
  slide(6,false,2,SLt(6),function(o){frame(o,128,340,440,590,t('Letak foto atau lakaran persona di sini','Place the persona photo or sketch here'));
    grid(o,{x:600,y:340,w:1192,h:590},list([blk('p_name','lav'),blk('p_role','plain'),blk('p_goal','lime'),blk('p_pain','pink')]),2,24)});
  /* 7 POV dan HMW */
  slide(7,false,2,SLt(7),function(o){var pov=(v('ps_user')||'[ … ]')+' '+t('perlukan','needs')+' '+(v('ps_need')||'[ … ]')+' '+t('kerana','because')+' '+(v('ps_why')||'[ … ]')+'.';
    var okp=v('ps_user')&&v('ps_need')&&v('ps_why');
    stack(o,{x:128,y:340,w:800,h:590},[{label:t('Pernyataan sudut pandang (POV)','Point of view (POV)'),body:pov,tone:okp?'solid':'miss',wt:1.1},blk('hmw_pick','lime')||{label:'HMW',body:MISS,tone:'miss'}],24);
    var hm=list([blk('hmw1'),blk('hmw2'),blk('hmw3')]);if(!hm.length)hm=[{label:'How might we…',body:t('(tiada isian)','(nothing entered)'),tone:'plain'}];
    stack(o,{x:960,y:340,w:832,h:590},hm,24)},{h2:t('Sudut pandang kami','Our point of view')});
  /* 8 idea */
  slide(8,false,3,SLt(8),function(o){
    var ideas=X.fval(s,X.SL.filter(function(q){return q.n===8})[0].f[0]);
    var cmb=[1,2,3].map(function(i){return v('id_combo'+i)}).filter(Boolean).map(function(x,i){return 'K'+(i+1)+': '+x}).join('\n');
    var sc=[1,2,3].map(function(i){return v('id_sc'+i)}).filter(Boolean).map(function(x,i){return (i+1)+'. '+x}).join('\n');
    stack(o,{x:128,y:340,w:800,h:590},list([{label:plain(X.lbl('idea')),body:ideas||t('(tiada isian)','(nothing entered)'),tone:'plain',wt:1.7},cmb?{label:t('3 konsep','3 concepts'),body:cmb,tone:'sky',wt:1}:null]),24);
    stack(o,{x:960,y:340,w:832,h:590},[blk('chosen','lime'),blk('chosen_why','solid')].map(function(b,i){b.wt=i?1.4:.8;return b}),24)},{h2:t('Idea dan pilihan kami','Ideas and our choice')});
  /* 9 penyelesaian */
  slide(9,true,3,SLt(9),function(o){frame(o,128,340,720,590,t('Letak gambar atau lakaran penyelesaian di sini','Place a picture or sketch of your solution here'),true);
    var st=[1,2,3].map(function(i){var b=v('scr'+i);return {label:t('Langkah ','Step ')+i,body:b||MISS,tone:b?['lav','lime','pink'][i-1]:'miss'}});
    stack(o,{x:880,y:340,w:912,h:590},st,24,true)});
  /* 10 prototaip */
  slide(10,false,4,SLt(10),function(o){frame(o,128,340,820,590,t('Letak foto sebenar prototaip V1 di sini','Place your real photo of prototype V1 here'));
    stack(o,{x:980,y:340,w:812,h:590},list([blk('assume','solid'),blk('proto_type','lime'),blk('proto_materials','plain'),blk('plink','plain')]),24)});
  /* 11 ujian */
  slide(11,false,5,SLt(11),function(o){
    var tk=blk('test_task','plain');if(tk){tk.wt=.7;card(o,128,340,1664,130,tk.label,tk.body,tk.tone)}
    var cw=(1664-48)/3;[1,2,3].forEach(function(u){var nm=v('t'+u+'_name'),ls=[['Suka','Likes','like'],['Harap','Wishes','wish'],['Bagaimana jika','What if','what']].map(function(x){var b=v('t'+u+'_'+x[2]);return b?t(x[0],x[1])+': '+b:''}).filter(Boolean);
      card(o,128+(u-1)*(cw+24),494,cw,436,t('Pengguna ','User ')+u+(nm?' · '+nm:''),ls.length?ls.join('\n'):MISS,ls.length?'sky':'miss')})},{h2:t('Apa kata penguji','What testers said')});
  /* 12 V1 ke V2 */
  slide(12,false,5,SLt(12),function(o){card(o,128,340,1664,330,plain(X.lbl('change')),v('change')||MISS,v('change')?'lime':'miss');
    o.push({t:'x',x:128,y:720,w:1664,h:60,text:'↺ '+t('Maklum balas kembali ke Empati dan Prototaip untuk versi seterusnya','Feedback goes back to Empathy and Prototype for the next version'),size:40,bold:true,color:C.ink,font:BF,align:'left'})},{h2:t('Prototaip V1 → V2','Prototype V1 → V2')});
  /* 13 belajar */
  slide(13,false,6,SLt(13),function(o){grid(o,AREA,list([blk('learn','lav',{span:2}),blk('rf_user','plain'),blk('rf_idea','plain'),blk('rf_self','pink'),blk('rf_again','solid')]),2,24,[1.1,1,1])});
  /* 14 impak */
  slide(14,false,6,SLt(14),function(o){grid(o,AREA,list([blk('pi_prob','pink'),blk('pi_sol','lime'),blk('pi_imp','lav')]),3,24)});
  /* 15 seterusnya */
  slide(15,false,6,SLt(15),function(o){var it=list([blk('im_plan','lav'),blk('im_risk','pink')]);if(!it.length)it=[{label:t('Langkah seterusnya','Next steps'),body:t('(tiada isian)','(nothing entered)'),tone:'plain'}];
    grid(o,AREA,it,it.length,24)},{h2:t('Dari reka bentuk ke pelaksanaan','From design to implement')});
  /* 16 AI */
  slide(16,false,6,SLt(16),function(o){var it=list([blk('ai_1','plain'),blk('ai_2','plain'),blk('ai_3','plain'),blk('ai_4','plain'),blk('ai_5','plain'),blk('ai_ref','solid')]);
    if(!it.length)it=[{label:t('Log AI','AI log'),body:t('(tiada log AI, pilihan)','(no AI log, optional)'),tone:'plain'}];
    grid(o,AREA,it,it.length>3?2:1,20)},{h2:t('Bagaimana kami guna AI','How we used AI')});
  /* 17 pasukan */
  slide(17,true,0,t('Pasukan','Team'),function(o){
    o.push({t:'x',x:128,y:330,w:1664,h:90,text:t('Soalan?','Questions?'),size:64,bold:true,color:C.lime,font:HF,align:'left'});
    var m=members.length?members:['—'],nc=m.length>6?4:3,cw=(1664-24*(nc-1))/nc;
    m.slice(0,8).forEach(function(x,i){var p=x.split(/\s*[·\-–]\s*/),nm=p[0],rl=p.slice(1).join(' · ');
      card(o,128+(i%nc)*(cw+24),450+Math.floor(i/nc)*250,cw,226,rl||t('Ahli','Member'),nm,'plain',true)})},{h2:t('Terima kasih','Thank you')});
  return slides}

/* ---------- penghasil HTML ---------- */
function esc(x){return String(x).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function px(n){return Math.round(n*100)/100+'px'}
function html(sl){var h='';sl.items.forEach(function(i){
  if(i.t==='r'){h+='<div style="position:absolute;left:'+px(i.x)+';top:'+px(i.y)+';width:'+px(i.w)+';height:'+px(i.h)+';box-sizing:border-box;border-radius:'+px(i.r||0)+';'+(i.fill?'background:#'+i.fill+';':'')+(i.line?'border:4px '+(i.dash?'dashed':'solid')+' #'+i.line+';':'')+'"></div>'}
  else if(i.t==='o'){h+='<div style="position:absolute;left:'+px(i.x)+';top:'+px(i.y)+';width:'+px(i.w)+';height:'+px(i.h)+';box-sizing:border-box;border-radius:50%;'+(i.fill?'background:#'+i.fill+';':'')+'border:3px solid #'+i.line+'"></div>'}
  else{h+='<div class="sd-t" style="position:absolute;left:'+px(i.x)+';top:'+px(i.y)+';width:'+px(i.w)+';height:'+px(i.h)+';font:'+(i.bold?'700 ':'400 ')+px(i.size)+'/1.28 '+(i.font==='Arial Black'?"'Arial Black',Arial,sans-serif":'Arial,Helvetica,sans-serif')+';color:#'+i.color+';text-align:'+(i.align||'left')+';white-space:pre-wrap;overflow:hidden;'+(i.sp?'letter-spacing:'+i.sp+'px;':'')+(i.valign==='mid'?'display:flex;align-items:center;justify-content:'+(i.align==='right'?'flex-end':i.align==='center'?'center':'flex-start')+';':'')+(i.font==='Arial Black'?'font-weight:900;':'')+'"><span>'+esc(i.text)+'</span></div>'}});
  return '<section class="sd-slide" data-n="'+sl.n+'" style="background:#'+(sl.dark?C.ink:C.cream)+'">'+h+'</section>'}

/* ---------- PPTX ---------- */
var K=13.333/W;
function toPptx(slides,done){var P=new window.PptxGenJS();P.layout='LAYOUT_WIDE';P.title='DEE40202 Project 1';
  slides.forEach(function(sl){var s=P.addSlide();s.background={color:sl.dark?C.ink:C.cream};
    sl.items.forEach(function(i){
      if(i.t==='r'||i.t==='o'){var o={x:i.x*K,y:i.y*K,w:i.w*K,h:i.h*K};
        var opts={x:o.x,y:o.y,w:o.w,h:o.h,fill:i.fill?{color:i.fill}:{type:'none'},line:i.line?{color:i.line,width:2.25,dashType:i.dash?'dash':'solid'}:{type:'none'}};
        if(i.t==='o')s.addShape(P.ShapeType.ellipse,opts);else if(i.r){opts.rectRadius=Math.min(i.r,i.h/2)*K;s.addShape(P.ShapeType.roundRect,opts)}else s.addShape(P.ShapeType.rect,opts)}
      else{s.addText(i.text,{x:i.x*K,y:i.y*K,w:i.w*K,h:i.h*K,fontFace:i.font||BF,fontSize:Math.round(i.size*.5*2)/2,bold:!!i.bold,color:i.color,align:i.align||'left',valign:i.valign==='mid'?'middle':'top',margin:0,fit:'none',wrap:true,charSpacing:i.sp?i.sp*.5:0,lineSpacingMultiple:1.05})}});
    s.addNotes(sl.notes)});
  var nm='DT-Slaid-'+((window.DT_INT().S().group||'kumpulan')+'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,30)+'.pptx';
  P.writeFile({fileName:nm}).then(function(){done&&done(true)},function(){done&&done(false)})}
function loadLib(cb){if(window.PptxGenJS)return cb(true);var el=document.createElement('script');el.src='./js/vendor/pptxgen.bundle.js';el.onload=function(){cb(!!window.PptxGenJS)};el.onerror=function(){cb(false)};document.head.appendChild(el)}

/* ---------- pratonton / cetak ---------- */
var ov=null,cur=0,slidesCache=[];
function scale(){var st=ov&&ov.querySelector('.sd-stage');if(!st)return;var k=Math.min(innerWidth/W,(innerHeight-64)/H);st.style.transform='scale('+k+')';st.style.left=((innerWidth-W*k)/2)+'px';st.style.top=((innerHeight-64-H*k)/2)+'px'}
function show(n){cur=Math.max(0,Math.min(slidesCache.length-1,n));var st=ov.querySelector('.sd-stage');st.innerHTML=html(slidesCache[cur]);ov.querySelector('.sd-count').textContent=(cur+1)+' / '+slidesCache.length}
function closeOv(){if(!ov)return;if(document.fullscreenElement&&document.exitFullscreen)try{document.exitFullscreen()}catch(e){}ov.remove();ov=null;document.removeEventListener('keydown',key)}
function key(e){if(!ov)return;if(e.key==='Escape')closeOv();else if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' ')show(cur+1);else if(e.key==='ArrowLeft'||e.key==='PageUp')show(cur-1)}
function openPreview(start){slidesCache=build();closeOv();ov=document.createElement('div');ov.className='sd-ov no-print';
  ov.innerHTML='<div class="sd-stage"></div><div class="sd-bar"><button type="button" data-a="prev">‹ '+t('Sebelum','Prev')+'</button><span class="sd-count"></span><button type="button" data-a="next">'+t('Seterus','Next')+' ›</button><button type="button" data-a="fs">'+t('Skrin penuh','Full screen')+'</button><button type="button" data-a="x">'+t('Tutup','Close')+'</button></div>';
  document.body.appendChild(ov);ov.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.dataset.a;if(a==='prev')show(cur-1);else if(a==='next')show(cur+1);else if(a==='x')closeOv();else if(a==='fs'){var el=ov;if(el.requestFullscreen)el.requestFullscreen().then(scale,function(){})}else return});
  ov.querySelector('.sd-stage').addEventListener('click',function(e){var r=e.currentTarget.getBoundingClientRect();show(e.clientX>r.left+r.width/2?cur+1:cur-1)});
  document.addEventListener('keydown',key);scale();show(start||0)}
window.addEventListener('resize',scale);document.addEventListener('fullscreenchange',function(){setTimeout(scale,60)});
function printDeck(){var d=document.createElement('div');d.id='deckPrint';d.innerHTML=build().map(html).join('');document.body.appendChild(d);document.body.classList.add('print-deck');var ps=document.createElement('style');ps.id='deckPageStyle';ps.textContent='@page{size:1920px 1080px;margin:0}';document.head.appendChild(ps);
  var done=function(){document.body.classList.remove('print-deck');var x=document.getElementById('deckPrint');if(x)x.remove();var y=document.getElementById('deckPageStyle');if(y)y.remove();window.removeEventListener('afterprint',done)};
  window.addEventListener('afterprint',done);setTimeout(function(){window.print()},250)}
function downloadPptx(btn){var o=btn.innerHTML;btn.disabled=true;btn.innerHTML=t('Menjana…','Building…');
  loadLib(function(ok){if(!ok){btn.disabled=false;btn.innerHTML=o;alert(t('Pustaka PPTX tidak dapat dimuatkan. Semak sambungan internet.','The PPTX library could not load. Check your internet connection.'));return}
    try{toPptx(build(),function(r){btn.disabled=false;btn.innerHTML=r?t('Dimuat turun ✓','Downloaded ✓'):o;if(r)setTimeout(function(){btn.innerHTML=o},2500)})}catch(e){btn.disabled=false;btn.innerHTML=o;alert(t('Gagal menjana PPTX.','Could not build the PPTX.'))}})}

/* ---------- panel pada Ringkasan ---------- */
function panel(){if(!/ringkasan/.test(location.pathname)||document.getElementById('deckPanel'))return;var m=document.getElementById('wjMiss');if(!m)return;
  var d=document.createElement('div');d.id='deckPanel';d.className='pan no-print';
  d.innerHTML='<h2>'+t('Slaid pembentangan (17 slaid)','Presentation slides (17 slides)')+'</h2><p>'+t('Jawapan anda sudah tersusun sebagai slaid. Pratonton, bentang terus, atau muat turun.','Your answers are already laid out as slides. Preview, present directly, or download.')+'</p>'+
   '<div class="nxt" style="justify-content:flex-start;margin-top:12px"><button class="btn" type="button" data-sd="prev">'+t('Pratonton dan bentang','Preview and present')+'</button><button class="btn out sm" type="button" data-sd="pdf">'+t('Cetak PDF slaid (16:9)','Print slides PDF (16:9)')+'</button><button class="btn out sm" type="button" data-sd="pptx">'+t('Muat turun PPTX','Download PPTX')+'</button></div>'+
   '<p class="hint">'+t('Foto prototaip dan penguji tidak dimasukkan secara automatik. Letak foto sebenar dalam bingkai bergaris putus pada PPTX. PDF 16:9 paling sesuai dicetak daripada komputer atau Chrome.','Prototype and tester photos are not added automatically. Put your real photos into the dashed frames in the PPTX. The 16:9 PDF prints best from a computer or Chrome.')+'</p>';
  m.insertAdjacentElement('afterend',d);d.addEventListener('click',function(e){var b=e.target.closest('[data-sd]');if(!b)return;var a=b.dataset.sd;if(a==='prev')openPreview(0);else if(a==='pdf')printDeck();else if(a==='pptx')downloadPptx(b)})}
function init(){var n=0;(function tick(){panel();if(!document.getElementById('deckPanel')&&n++<40)setTimeout(tick,150)})()}
window.DT_DECK={build:build,html:html,toPptx:toPptx,open:openPreview};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
