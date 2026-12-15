(function(){
'use strict';
var SK='dtstudio.v1',GK='dtstudio.guide';
function rd(k,d){try{return JSON.parse(localStorage.getItem(k)||'')||d}catch(e){return d}}
function S(){return rd(SK,{})}
function setS(k,v){try{if(window.DT_DATA)window.DT_DATA.assertWorkspace();var s=window.DT_DATA?window.DT_DATA.read():JSON.parse(localStorage.getItem(SK)||'{}');if(!s||typeof s!=='object'||Array.isArray(s))throw Error('Invalid data');s[k]=v;localStorage.setItem(SK,JSON.stringify(s));document.dispatchEvent(new Event('dt:data-updated'));return true}catch(e){var msg=document.getElementById('dt-storage-warning');if(!msg){msg=document.createElement('p');msg.id='dt-storage-warning';msg.setAttribute('role','alert');(document.querySelector('main')||document.body).prepend(msg)}msg.textContent=document.body.dataset.lang==='en'?'Unable to save answers on this device.':'Jawapan tidak dapat disimpan pada peranti ini.';return false}}
var G=rd(GK,{cur:0,done:{}});G.done=G.done||{};function saveG(){try{G.version=7;G.step=STOPS[G.cur].id;localStorage.setItem(GK,JSON.stringify(G))}catch(e){}}
function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function T(ms,en){return '<span lang="ms">'+ms+'</span><span lang="en">'+en+'</span>'}
function V(k,ph){var v=(S()[k]||'').toString().trim();if(v.length>220)v=v.slice(0,220)+'…';return v?'<mark>'+esc(v)+'</mark>':'<mark class="empty">['+esc(ph)+']</mark>'}
function ideas(){var s=S(),a=[];for(var i=1;i<=8;i++)if((s['idea'+i]||'').trim())a.push(i+'. '+s['idea'+i].trim());return a.length?'<mark>'+esc(a.join(' | '))+'</mark>':'<mark class="empty">[tulis idea anda / your ideas]</mark>'}
function P(id,ms,en,bms,ben){return '<div class="prompt"><header><span>'+T('Prompt AI: '+ms,'AI prompt: '+en)+'</span><button class="btn sm pk" type="button" data-copy="'+id+'">'+T('Salin','Copy')+'</button></header><pre id="'+id+'">'+T(bms,ben)+'</pre></div>'}
var PASTE=function(ms,en){return '<mark class="empty">['+ms+']</mark>'};

/* V4.9.6 Pustaka Prompt AI di direktori Panduan: semua prompt salin-tampal dalam satu tempat */
function buildPromptLib(){
 var grid=document.querySelector('#masterDirectory .md-grid');if(!grid||document.getElementById('promptLibrary'))return;
 var ice={t:T('Aktiviti pemanas (pilihan)','Warm-up activity (optional)'),why:'',link:['index.html#icebreak',T('Buka aktiviti pemanas','Open warm-up')],prompts:function(){return P('pi','Inovasi benda harian','Everyday object innovation','Kami kumpulan pelajar politeknik. Benda harian yang kami pilih: '+V('ice_obj','benda / object')+'. Bantu kami berfikir secara kreatif untuk menginovasikan benda ini supaya lebih berguna untuk semua orang. Beri 5 idea berbeza, termasuk 1 idea yang pelik tetapi mungkin berguna. Untuk setiap idea tulis: nama pendek, apa yang berubah, dan siapa yang paling terbantu. Guna bahasa mudah, satu baris bagi setiap bahagian.','We are a group of polytechnic students. Our everyday object: '+V('ice_obj','object')+'. Help us think creatively about improving it so it is more useful for everyone. Give 5 different ideas, including 1 odd but possibly useful one. For each idea write: a short name, what changes, and who benefits most. Use simple language, one line per part.')}};
 var items=[ice].concat(STOPS).map(function(st){var h='';try{h=st.prompts()}catch(e){}return h?{st:st,h:h}:null}).filter(Boolean);
 if(!items.length)return;
 var body=items.map(function(it){var l=it.st.link;return '<div class="pl-step"><h3>'+it.st.t+'</h3>'+it.h+(l?'<p class="pl-go"><a href="'+l[0]+'">'+l[1]+' →</a></p>':'')+'</div>'}).join('');
 var d=document.createElement('details');d.className='md-group';d.id='promptLibrary';d.style.setProperty('--md-accent','#d4f53c');d.open=true;
 d.innerHTML='<summary><span class="md-badge">AI</span><span class="md-heading"><span lang="ms">Prompt AI untuk disalin</span><span lang="en">AI prompts to copy</span><small>'+items.length+' <span lang="ms">set prompt</span><span lang="en">prompt sets</span></small></span><span class="md-chevron" aria-hidden="true"></span></summary><div class="pl"><p class="gd-hint">'+T('Tekan Salin, tampal dalam pembantu AI anda, dan ganti bahagian kuning dalam [ ]. Bahagian hijau diambil daripada jawapan anda yang sudah disimpan. AI membantu anda berfikir; jawapan akhir mesti daripada kumpulan anda sendiri.','Press Copy, paste into your AI assistant, and replace the yellow parts in [ ]. Green parts come from your saved answers. AI helps you think; the final answers must come from your own group.')+'</p>'+body+'</div>';
 grid.insertBefore(d,grid.firstChild);
 d.addEventListener('click',function(e){var b=e.target.closest('[data-copy]');if(!b)return;var t=document.getElementById(b.dataset.copy);if(!t)return;var txt=t.innerText.trim();
  function ok(){var o=b.innerHTML;b.innerHTML=T('Disalin ✓','Copied ✓');setTimeout(function(){b.innerHTML=o},1600)}
  function fb(){var a=document.createElement('textarea');a.value=txt;a.style.cssText='position:fixed;left:-999px;top:0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(x){}a.remove();ok()}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,fb);else fb()})}

var STOPS=[
{id:'emp',t:T('Fasa 1 · Empati','Stage 1 · Empathise'),why:T('Fahami pengguna sebenar sebelum cari penyelesaian.','Understand real users before you look for solutions.'),tm:'67 min',
 do:[T('Pilih konteks dan pengguna. Penyelia menetapkan 2 orang untuk ditemu bual.','Pick your context and user. Your supervisor assigns 2 people to interview.'),T('Tulis 6 soalan terbuka dan baiki dengan prompt di bawah.','Write 6 open questions and improve them with the prompt below.'),T('Temu bual dengan kebenaran rakam. Catat petikan sebenar.','Interview with permission to record. Capture real quotes.'),T('Transkripsi, bersihkan, kemudian isi Peta Empati.','Transcribe, clean, then fill the Empathy Map.')],
 link:['fasa-1-empati.html',T('Buka Fasa 1','Open Stage 1')],
 prompts:function(){return P('pe1','Jurulatih soalan temu bual','Interview question coach','Kami pelajar politeknik. Konteks projek: '+V('context','konteks / context')+'. Pengguna kami: '+V('user','pengguna / user')+'. Cadangkan 6 soalan temu bual TERBUKA yang bermula dengan "Ceritakan kali terakhir…" atau "Apa yang paling sukar…". Jangan beri soalan ya/tidak atau soalan yang mengarah. Selepas itu semak 6 soalan yang saya tulis dan beritahu mana yang perlu dibaiki.','We are polytechnic students. Project context: '+V('context','context')+'. Our user: '+V('user','user')+'. Suggest 6 OPEN interview questions starting with "Tell me about the last time…" or "What is hardest about…". No yes/no or leading questions. Then review the 6 questions I wrote and tell me which need fixing.')+
 P('pe2','Peta empati daripada transkrip','Empathy map from transcript','Berikut transkrip temu bual (tanpa nama): '+PASTE('tampal transkrip bersih / paste cleaned transcript')+'. Isi Peta Empati: Says, Thinks, Does, Feels. Guna petikan sebenar sahaja daripada transkrip. Jangan reka. Jika tiada maklumat, tulis "tiada data".','Here is the interview transcript (no names): '+PASTE('paste cleaned transcript')+'. Fill an Empathy Map: Says, Thinks, Does, Feels. Use real quotes from the transcript only. Do not invent. If there is no information, write "no data".')}},
{id:'def',t:T('Fasa 2 · Definisi','Stage 2 · Define'),why:T('Tukar dapatan empati kepada SATU masalah manusia yang jelas.','Turn empathy findings into ONE clear human problem.'),tm:'60 min',
 do:[T('Kelompokkan nota dan cungkil 3 insight.','Cluster notes and mine 3 insights.'),T('Bina persona pengguna daripada bukti temu bual.','Build a user persona from your interview evidence.'),T('Tulis pernyataan keperluan: Pengguna perlukan cara untuk… kerana…','Write the need statement: User needs a way to… because…'),T('Tulis 3 soalan How Might We dan pilih satu.','Write 3 How Might We questions and pick one.')],
 link:['fasa-2-definisi.html',T('Buka Fasa 2','Open Stage 2')],
 prompts:function(){return P('pd1','Pencari tema','Theme finder','Berikut transkrip temu bual bersih: '+PASTE('tampal / paste')+'. Senaraikan 5 tema utama. Untuk setiap tema beri 1 petikan sebenar daripada transkrip. Saya akan semak petikan itu dengan Ctrl+F, jadi jangan reka.','Here are the cleaned interview transcripts: '+PASTE('paste')+'. List the 5 main themes. For each theme give 1 real quote from the transcript. I will check each quote with Ctrl+F, so do not invent.')+
 P('pd2','Pembina persona','Persona builder','Pengguna kami: '+V('user','pengguna / user')+'. Petikan sebenar: '+V('quotes','petikan / quotes')+'. Bina persona: nama, umur, pekerjaan, lokasi, rutin harian, satu petikan, 3 masalah dan keperluan. Guna fakta daripada temu bual sahaja dan tulis "tiada data" jika tiada.','Our user: '+V('user','user')+'. Real quotes: '+V('quotes','quotes')+'. Build a persona: name, age, job, location, daily routine, one quote, 3 pain points and needs. Use facts from the interviews only and write "no data" if missing.')+
 P('pd3','Penyemak POV','POV checker','Pernyataan kami: '+V('ps_user','pengguna / user')+' memerlukan '+V('ps_need','keperluan / need')+' kerana '+V('ps_why','wawasan / insight')+'. Semak: adakah keperluan itu BUKAN penyelesaian? Adakah wawasan datang daripada petikan sebenar? Cadangkan satu versi lebih baik.','Our statement: '+V('ps_user','user')+' needs '+V('ps_need','need')+' because '+V('ps_why','insight')+'. Check: is the need NOT a solution? Does the insight come from a real quote? Suggest one better version.')+
 P('pd4','Penulis HMW','HMW writer','Berdasarkan pernyataan keperluan tadi, tulis 3 soalan "How Might We" yang tidak terlalu sempit dan tidak terlalu luas. Setiap soalan mesti membuka banyak jawapan dan tidak menyebut produk.','Based on the need statement above, write 3 "How Might We" questions that are not too narrow or too broad. Each must open many answers and not name a product.')}},
{id:'ide',t:T('Fasa 3 · Idea','Stage 3 · Ideate'),why:T('Jana banyak idea tanpa menghakimi, kemudian pilih satu dengan sebab yang jelas.','Generate many ideas without judging, then pick one with a clear reason.'),tm:'60 min',
 do:[T('Kunci cabaran HMW dan buat pemanas otak.','Lock your HMW and do the brain warm-up.'),T('Crazy 8: 8 idea sendiri dalam 8 minit, sebelum AI.','Crazy 8: 8 ideas of your own in 8 minutes, before AI.'),T('Letak idea pada Matriks Impak dan Usaha.','Place ideas on the Impact and Effort matrix.'),T('Pilih 1 idea terbaik dan tulis sebabnya.','Pick 1 best idea and write why.')],
 link:['fasa-3-idea.html',T('Buka Fasa 3','Open Stage 3')],
 prompts:function(){return P('pi1','Penggalak idea','Idea booster','Cabaran kami (HMW): '+V('hmw_pick','HMW')+'. Idea kami sendiri: '+ideas()+'. Beri 10 idea BERBEZA daripada idea kami, termasuk 2 idea berani. Satu baris setiap idea.','Our challenge (HMW): '+V('hmw_pick','HMW')+'. Our own ideas: '+ideas()+'. Give 10 DIFFERENT ideas from ours, including 2 bold ones. One line per idea.')+
 P('pi2','Semakan realiti','Reality check','Idea terpilih kami: '+V('chosen','idea')+'. Sebab: '+V('chosen_why','sebab / reason')+'. Senaraikan 3 risiko terbesar dan 1 cara murah untuk menguji setiap risiko dalam masa satu jam.','Our chosen idea: '+V('chosen','idea')+'. Reason: '+V('chosen_why','reason')+'. List the 3 biggest risks and 1 cheap way to test each in under an hour.')}},
{id:'pro',t:T('Fasa 4 · Prototaip','Stage 4 · Prototype'),why:T('Bina versi kasar yang cukup nyata untuk orang bertindak balas.','Build a rough version real enough for people to react to.'),tm:'120 min',
 do:[T('Tentukan andaian paling berisiko untuk diuji.','Define the riskiest assumption to test.'),T('Lakar aliran pengguna 3 langkah.','Sketch the 3-step user flow.'),T('Bina prototaip kasar (kertas, kadbod atau skrin). Sesuatu yang boleh dilihat dalam 20 minit pertama.','Build a rough prototype (paper, cardboard or screens). Something visible in the first 20 minutes.'),T('Semak keselamatan dan tulis 3 soalan ujian.','Do the safety check and write 3 test questions.')],
 link:['fasa-4-prototaip.html',T('Buka Fasa 4','Open Stage 4')],
 prompts:function(){return P('pp1','Andaian dan jenis prototaip','Assumption and prototype format','Idea terpilih kumpulan kami: '+V('chosen','idea Fasa 3')+'\nPengguna: '+V('ps_user','pengguna')+'\nKeperluan: '+V('ps_need','keperluan')+'\nKami mahu membina prototaip kasar (low-fi) yang diuji oleh pengguna di luar kumpulan dalam 5 minit. Beri 3 andaian paling berisiko jika salah. Tulis setiap andaian dalam SATU ayat dengan format: "Kami percaya pengguna dapat ... apabila menggunakan ...". Kemudian pilih SATU andaian yang perlu diuji dahulu dan terangkan sebab dalam 1 ayat. Akhir sekali, pilih SATU jenis prototaip yang paling sesuai daripada: (1) Mock-up Fizikal, (2) Simulasi Litar / LED / Papan Roti (12V ke bawah), (3) Prototaip Skrin Kertas / Canva / Figma, (4) Gabungan Fizikal + Skrin. Jangan cadangkan ciri tambahan.','Our chosen idea: '+V('chosen','Stage 3 idea')+'\nUser: '+V('ps_user','user')+'\nNeed: '+V('ps_need','need')+'\nWe want to build a rough (low-fi) prototype that users outside our group can test in 5 minutes. Give the 3 riskiest assumptions if we are wrong. Write each assumption in ONE sentence in this format: "We believe the user can ... when using ...". Then pick ONE assumption to test first and explain why in 1 sentence. Finally pick ONE best prototype format from: (1) Physical Mock-up, (2) Circuit / LED / Breadboard Simulation (12V or below), (3) Paper / Canva / Figma Screen Prototype, (4) Hybrid Physical + Screen. Do not suggest extra features.')+
 P('pp2','Aliran pengguna 3 langkah','3-step user flow','Andaian yang kami uji: '+V('assume','andaian')+'\nTulis aliran pengguna 3 langkah untuk prototaip kasar kami. Jawab dalam format ini sahaja, satu ayat pendek (maksimum 12 patah perkataan) bagi setiap langkah: Langkah 1 (Mula / Input): apa yang pengguna lihat atau tekan dahulu. Langkah 2 (Proses): bagaimana prototaip bertindak balas. Langkah 3 (Hasil / Output): tanda kerja telah selesai dengan selamat. Jangan tambah langkah ke-4 dan jangan cadangkan ciri baharu.','The assumption we are testing: '+V('assume','assumption')+'\nWrite a 3-step user flow for our rough prototype. Answer in this format only, one short sentence (maximum 12 words) per step: Step 1 (Start / Input): what the user sees or presses first. Step 2 (Process): how the prototype responds. Step 3 (Outcome / Output): what confirms the task is done safely. Do not add a 4th step and do not suggest new features.')+
 P('pp2m','Bahan murah dan selamat','Cheap and safe materials','Kami membina prototaip kasar untuk menguji andaian ini: '+V('assume','andaian')+'\nCadangkan bahan MURAH dan SELAMAT yang mudah didapati di bengkel atau kedai runcit supaya versi kasar siap dalam 60 minit. Syarat: voltan 12V ke bawah sahaja, tiada sambungan AC 240V, tiada wayar terdedah dan tiada bucu tajam. Jawab dalam format ini sahaja: Bahan: senarai dipisahkan koma, maksimum 6 item (contoh: Kadbod, LED 5V, suis tekan, Canva). Anggaran kos: RM ... Nota pembinaan: 2 ayat pendek. Tidak perlu dibina lagi: 1 perkara.','We are building a rough prototype to test this assumption: '+V('assume','assumption')+'\nSuggest CHEAP and SAFE materials easy to find in a workshop or shop so a rough version is ready in 60 minutes. Rules: 12V or below only, no 240V AC connections, no exposed wires and no sharp edges. Answer in this format only: Materials: comma-separated list, maximum 6 items (example: Cardboard, 5V LED, push switch, Canva). Estimated cost: RM ... Build notes: 2 short sentences. Not needed yet: 1 thing.')+
 P('pp4','Semak risiko keselamatan','Safety risk check','Bahan prototaip kami: '+V('proto_materials','bahan')+'\nAliran: '+V('scr1','langkah 1')+' → '+V('scr2','langkah 2')+' → '+V('scr3','langkah 3')+'\nBertindak sebagai penyemak keselamatan bengkel. Senaraikan 5 risiko keselamatan yang mungkin ada (contoh: bucu tajam, wayar terdedah, bahagian longgar, sambungan AC 240V, bahan mudah terbakar). Untuk setiap risiko, beri cara membaikinya dalam 1 ayat. Jawab dalam jadual 3 lajur: Risiko, Cara baiki, Perlu semak oleh penyelia (Ya/Tidak). AI tidak dapat melihat prototaip sebenar, jadi kumpulan dan penyelia mesti semak sendiri.','Our prototype materials: '+V('proto_materials','materials')+'\nFlow: '+V('scr1','step 1')+' → '+V('scr2','step 2')+' → '+V('scr3','step 3')+'\nAct as a workshop safety checker. List 5 possible safety risks (for example: sharp edges, exposed wires, loose parts, 240V AC connections, flammable materials). For each risk, give a fix in 1 sentence. Answer in a 3-column table: Risk, Fix, Needs supervisor check (Yes/No). AI cannot see the real prototype, so your group and supervisor must check it yourselves.')+
 P('pp3','Soalan dan tugasan ujian','Test questions and task','Tulis 3 soalan terbuka untuk menguji prototaip kami dengan pengguna, dan 1 tugasan ringkas untuk pengguna cuba tanpa kami menerangkan dahulu. Soalan tidak boleh bermula dengan "Adakah anda suka…".','Write 3 open questions to test our prototype with users, and 1 simple task for the user to try without us explaining first. Questions must not start with "Do you like…".')}},
{id:'uji',t:T('Fasa 5 · Uji','Stage 5 · Test'),why:T('Dengar reaksi jujur, pilih satu pembaikan penting.','Hear honest reactions, choose one important improvement.'),tm:'35 min',
 do:[T('Sediakan tugasan ujian. Jangan terangkan dahulu.','Prepare the test task. Do not explain first.'),T('Uji dengan 3 pengguna. Catat Suka, Harap dan Bagaimana jika.','Test with 3 users. Record I like, I wish and What if.'),T('Pilih SATU pembaikan utama dan tandakan pada prototaip.','Choose ONE key improvement and mark it on the prototype.')],
 link:['fasa-5-uji.html',T('Buka Fasa 5','Open Stage 5')],
 prompts:function(){var s=S();var fb=[1,2,3].map(function(i){return [s['t'+i+'_like'],s['t'+i+'_wish'],s['t'+i+'_what']].filter(Boolean).join(' / ')}).filter(Boolean).join(' | ');return P('pu1','Rumus maklum balas','Feedback summary','Maklum balas daripada 3 pengguna: '+(fb?'<mark>'+esc(fb)+'</mark>':PASTE('tampal maklum balas / paste feedback'))+'. Cari corak yang sama, pisahkan "perlu ubah" daripada "cantik jika ada", dan cadangkan SATU perubahan paling penting.','Feedback from 3 users: '+(fb?'<mark>'+esc(fb)+'</mark>':PASTE('paste feedback'))+'. Find shared patterns, separate "must change" from "nice to have", and suggest the ONE most important change.')}},
{id:'pit',t:T('Bentang inovasi kepada pengguna','Present your innovation to your user'),why:T('Langkah akhir: bentang idea anda kepada pengguna sebenar dalam 2 minit dan tanya satu soalan.','Final step: present your idea to a real user in 2 minutes and ask one question.'),tm:'2 min',pitch:true,
 do:[T('Isi 6 petak. Guna butang di bawah untuk ambil jawapan fasa lalu.','Fill the 6 boxes. Use the button below to pull answers from earlier stages.'),T('Salin skrip, baiki dengan AI, kemudian latih dengan pemasa 2 minit.','Copy the script, improve it with AI, then practise with a 2-minute timer.'),T('Bentang kepada pengguna. Tunjuk demo, dengar, jangan mempertahankan.','Present to your user. Show the demo, listen, do not defend.')],
 prompts:function(){return P('ps1','Baiki skrip pitch','Polish the pitch script','Berikut skrip pitch 2 minit kami untuk pengguna sebenar: '+PASTE('salin skrip di atas / copy script above')+'. Baiki supaya mudah, mesra dan tidak lebih 2 minit apabila dibaca. Kekalkan petikan pengguna dan jangan tambah fakta baharu.','Here is our 2-minute pitch script for a real user: '+PASTE('copy script above')+'. Improve it to be simple, friendly and under 2 minutes when read aloud. Keep the user quote and do not add new facts.')+
 P('ps2','Latihan soalan pengguna','Practise user questions','Anda ialah '+V('ps_user','pengguna / user')+'. Saya akan bentang inovasi kami. Selepas itu tanya saya 3 soalan sukar tetapi jujur seperti pengguna sebenar. Tunggu jawapan saya satu demi satu, kemudian beri maklum balas ringkas.','You are '+V('ps_user','the user')+'. I will present our innovation. Afterwards ask me 3 hard but honest questions like a real user. Wait for my answers one by one, then give short feedback.')}},
{id:'end',t:T('Tutup: post-test dan ringkasan','Close: post-test and summary'),why:T('Lihat apa yang anda belajar dan simpan semua kerja kumpulan.','See what you learned and save all your team\'s work.'),tm:'±15 min',
 do:[T('Buka post-test. Jawab sendiri, kemudian beritahu sama ada laman web ini membantu.','Open the post-test. Answer on your own, then tell us if this website helped.'),T('Buka ringkasan kumpulan dan cetak sebagai PDF.','Open the team summary and print it as PDF.')],
 link:['posttest.html',T('Buka post-test','Open post-test')],link2:['ringkasan.html',T('Buka ringkasan','Open summary')],
 prompts:function(){return P('pz','Refleksi (pilihan)','Reflection (optional)','Bantu saya menulis refleksi 3 ayat tentang apa yang saya belajar hari ini. Soalan: 1) apa yang paling mengubah cara saya fikir, 2) apa yang saya akan buat dalam projek tahun akhir. Tanya saya satu soalan dahulu sebelum menulis.','Help me write a 3-sentence reflection about what I learned today. Questions: 1) what changed how I think most, 2) what I will do in my final year project. Ask me one question before writing.')}}
];

window.DT_STOPS=STOPS;
var card=$('#gdCard'),pills=$('#gdPills');
if(!card)return;
// A bare Panduan URL opens the master directory. Legacy step hashes still open the guide.
var directory=document.getElementById('masterDirectory');
if(directory){
 var params=new URLSearchParams(location.search),raw=(location.hash||'').slice(1);
 var guided=params.get('view')==='guide'||STOPS.some(function(s){return s.id===raw})||/^[1-7]$/.test(raw);
 if(guided){directory.hidden=true;document.getElementById('main').classList.remove('md-default');document.getElementById('mdBack').hidden=false;}
 else{
  var toggle=document.getElementById('mdToggle'),groups=Array.from(directory.querySelectorAll('details'));
  function syncToggle(){var all=groups.every(function(g){return g.open});toggle.innerHTML=all?T('Ringkaskan semua','Collapse all'):T('Kembangkan semua','Expand all');}
  toggle.addEventListener('click',function(){var open=!groups.every(function(g){return g.open});groups.forEach(function(g){g.open=open});syncToggle()});
  groups.forEach(function(g){g.addEventListener('toggle',syncToggle)});
  var search=document.getElementById('mdSearch'), status=document.getElementById('mdSearchStatus');
  if(search){var savedOpen=null; search.addEventListener('input',function(){var q=search.value.trim().toLowerCase(),n=0;if(q&&!savedOpen)savedOpen=groups.map(function(g){return g.open});groups.forEach(function(g,i){var matchGroup=g.querySelector('summary').textContent.toLowerCase().includes(q);var rows=Array.from(g.querySelectorAll('li'));var hits=0;rows.forEach(function(r){var match=!q||matchGroup||r.textContent.toLowerCase().includes(q);r.hidden=!match;if(match)hits++});g.hidden=!!q&&!hits;if(q&&hits)g.open=true;else if(!q&&savedOpen)g.open=savedOpen[i];n+=hits});if(!q)savedOpen=null;status.textContent=q?n+' / '+groups.reduce(function(n,g){return n+g.querySelectorAll('li').length},0):'';syncToggle()});}
  syncToggle();buildPromptLib();return;
 }
}
function lang(){return document.body.getAttribute('data-lang')==='en'?'en':'ms'}
function toast(){var t=$('#toast');if(!t)return;t.textContent=lang()==='en'?'Copied ✓':'Disalin ✓';t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('on')},1600)}
function pitchHTML(){var s=S();
 function F(k,ms,en,ph){return '<label class="f" for="pf_'+k+'">'+T(ms,en)+'</label><textarea id="pf_'+k+'" data-pk="'+k+'" placeholder="'+esc(ph)+'">'+esc(s[k]||'')+'</textarea>'}
 return '<h3>'+T('Pitch 2 minit kepada pengguna anda','Your 2-minute pitch for your user')+'</h3><div class="gd-fields">'+
 F('pitch_quote','1. Petikan sebenar pengguna','1. A real user quote','“…”')+
 F('pitch_need','2. Keperluan: pengguna + kenapa','2. Need: user + why','Pengguna perlukan cara untuk… kerana…')+
 F('pitch_idea','3. Idea dan nama inovasi (satu ayat)','3. Your idea and name (one sentence)','Nama + siapa dibantu + bagaimana')+
 F('pitch_demo','4. Demo 30 saat: apa yang pengguna nampak','4. 30-second demo: what the user sees','Langkah 1, 2, 3')+
 F('pitch_learn','5. Apa kami belajar daripada ujian','5. What we learned from testing','Satu perubahan yang kami buat')+
 F('pitch_ask','6. Satu soalan untuk pengguna','6. One question for the user','Adakah ini sesuai untuk anda?')+'</div>'+
 '<div class="gd-go"><button class="btn out sm" type="button" id="pfFill">'+T('Isi / segar semula jawapan automatik','Fill / refresh automatic answers')+'</button></div>'+
 '<div id="pitchWrap"><h3>'+T('Skrip pitch anda','Your pitch script')+'</h3><div class="gd-out" id="pitchOut"></div><div class="gd-go"><button class="btn sm" type="button" id="pfCopy">'+T('Salin skrip','Copy script')+'</button><a class="btn out sm" href="ringkasan.html#pitch">'+T('Cetak di Ringkasan','Print in Summary')+' →</a></div></div>'}
function pitchOut(){var s=S();function m(k){var v=(s[k]||'').trim();return v?esc(v):'<mark>…</mark>'}
 var el=$('#pitchOut');if(!el)return;
 el.innerHTML='<p><b>'+T('1 Masalah','1 Problem')+'</b>'+T('Kami bercakap dengan pengguna dan dia berkata: ','We spoke to a user and they said: ')+'“'+m('pitch_quote')+'”</p>'+
 '<p><b>'+T('2 Keperluan','2 Need')+'</b>'+m('pitch_need')+'</p><p><b>'+T('3 Idea','3 Idea')+'</b>'+m('pitch_idea')+'</p><p><b>'+T('4 Demo','4 Demo')+'</b>'+m('pitch_demo')+'</p><p><b>'+T('5 Belajar','5 Learned')+'</b>'+m('pitch_learn')+'</p><p><b>'+T('6 Soalan','6 Question')+'</b>'+m('pitch_ask')+'</p>'}
var PH={emp:1,def:2,ide:3,pro:4,uji:5};
function autoDone(){if(!window.DT_REQ)return;STOPS.forEach(function(s){if(PH[s.id])G.done[s.id]=DT_REQ.complete(PH[s.id]);else if(s.id==='pit'){if(!['pitch_quote','pitch_need','pitch_idea','pitch_demo','pitch_learn','pitch_ask'].every(function(k){return String(S()[k]||'').trim()}))G.done.pit=false}else if(s.id==='end'){if(!rd('dtstudio.post',null)||!DT_REQ.allComplete(S()))G.done.end=false}})}
function outcomeHTML(n){if(!window.DT_REQ)return '';var s=S(),R=DT_REQ.REQ[n],c=DT_REQ.count(n,s);
 var st=DT_REQ.state(n,s),status=st==='complete'?T('Lengkap','Complete'):st==='progress'?T('Dalam proses','In progress'):T('Belum mula','Not started');return '<h3>'+T('Medan pitching (automatik)','Pitch fields (automatic)')+' · '+c+'/'+R.length+'</h3><p>'+status+(n===4&&!DT_REQ.evidence(n,s)?' · '+T('Sahkan prototaip sedia diuji','Confirm prototype ready to test'):n===5&&!DT_REQ.evidence(n,s)?' · '+T('Catat maklum balas setiap 3 pengguna','Record feedback from each of 3 users'):'')+'</p><div class="gd-out">'+R.map(function(k){var v=(s[k]||'').toString().trim();if(v.length>160)v=v.slice(0,160)+'…';return '<p><b>'+DT_REQ.LBL[k]+'</b> '+(v?'<mark>'+esc(v)+'</mark>':'<mark class="empty">'+T('belum diisi','not filled yet')+'</mark>')+'</p>'}).join('')+'</div><p class="gd-hint">'+T('Terisi sendiri apabila anda menjawab di halaman fasa. Semua hasil dikumpul di Ringkasan untuk dicetak.','Fills itself as you answer on the stage page. Everything is collected in the Summary for printing.')+'</p>'}
function renderPills(){autoDone();pills.innerHTML=STOPS.map(function(s,i){return '<button type="button" data-i="'+i+'" class="'+(i===G.cur?'cur':'')+' '+(G.done[s.id]?'done':'')+'">'+(G.done[s.id]?'✓ ':'')+(i+1)+'</button>'}).join('');
 var n=STOPS.filter(function(s){return G.done[s.id]}).length;$('#gdBar').style.width=Math.round(n/STOPS.length*100)+'%';
 var cur=pills.querySelector('.cur');if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:'nearest',inline:'center'})}
function render(){autoDone();var s=STOPS[G.cur],i=G.cur;
 $('#gdTitle').innerHTML=T('Langkah '+(i+1)+' daripada '+STOPS.length,'Step '+(i+1)+' of '+STOPS.length);
 var h='<span class="no">'+T('Langkah','Step')+' '+(i+1)+'</span><h2>'+s.t+'</h2><p class="why">'+s.why+'</p><span class="tm">⏱ '+s.tm+'</span>';
 h+='<h3>'+T('Buat','Do')+'</h3><ol class="gd-do" style="list-style:none;padding:0;margin:0">'+s.do.map(function(d,k){return '<li data-n="'+(k+1)+'"><span>'+d+'</span></li>'}).join('')+'</ol>';
 if(s.link){h+='<div class="gd-go"><a class="btn" href="'+s.link[0]+'">'+s.link[1]+' →</a>'+(s.link2?'<a class="btn out" href="'+s.link2[0]+'">'+s.link2[1]+' →</a>':'')+'</div>'}
 if(PH[s.id])h+=outcomeHTML(PH[s.id]);
 if(s.pitch)h+=pitchHTML();
 var p=s.prompts();
 if(p)h+='<h3>'+T('Prompt AI untuk langkah ini','AI prompts for this step')+'</h3><p class="gd-hint">'+T('Bahagian kuning dalam [ ] perlu anda ganti. Bahagian hijau diambil daripada jawapan anda yang sudah disimpan.','Yellow parts in [ ] need you to replace them. Green parts come from your saved answers.')+'</p>'+p;
 if(s.hint)h+='<p class="gd-hint">'+s.hint+'</p>';
 card.innerHTML=h;$('#gdDone').checked=!!G.done[s.id];$('#gdDone').disabled=!!PH[s.id];var check=$('#gdDone').closest('label');check.querySelector('[lang=ms]').textContent=PH[s.id]?'Status automatik':s.id==='pit'?'Saya telah membentang':'Saya telah semak dan simpan ringkasan';check.querySelector('[lang=en]').textContent=PH[s.id]?'Automatic status':s.id==='pit'?'I have presented':'I reviewed and saved the summary';
 $('#gdPrev').disabled=i===0;$('#gdPrev').style.opacity=i===0?.4:1;
 var nx=$('#gdNext');nx.disabled=i===STOPS.length-1;nx.style.opacity=i===STOPS.length-1?.4:1;
 if(s.pitch){if(autoPitch(true)){render();return}pitchOut();bindPitch()}
 renderPills();G.cur=i;saveG();try{history.replaceState(null,'','#'+s.id)}catch(e){}}
function go(i){G.cur=Math.max(0,Math.min(STOPS.length-1,i));render();window.scrollTo({top:0,behavior:'smooth'})}
function autoPitch(refresh){var s=S(),d=DT_REQ.pitchDefaults(s,lang()==='en');
 var meta=rd('dtstudio.pitch.auto',{}),ch=false;Object.keys(d).forEach(function(k){var old=String(s[k]||'');if((!old.trim()&&d[k]&&!Object.prototype.hasOwnProperty.call(s,k))||(refresh&&typeof meta[k]==='string'&&old===meta[k]&&old!==d[k])){if(setS(k,d[k])){meta[k]=d[k];ch=true}}});try{localStorage.setItem('dtstudio.pitch.auto',JSON.stringify(meta))}catch(e){}return ch}
function bindPitch(){
 card.querySelectorAll('[data-pk]').forEach(function(e){e.addEventListener('input',function(){var m=rd('dtstudio.pitch.auto',{});m[e.dataset.pk]=null;try{localStorage.setItem('dtstudio.pitch.auto',JSON.stringify(m))}catch(x){}setS(e.dataset.pk,e.value);pitchOut();renderPills();$('#gdDone').checked=!!G.done.pit;saveG()})});
 $('#pfFill').onclick=function(){autoPitch(true);render()};
 $('#pfCopy').onclick=function(){var t=$('#pitchOut').innerText.trim();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(toast,function(){})};}
document.addEventListener('click',function(e){var b=e.target.closest('[data-copy]');if(b&&card.contains(b)){var t=document.getElementById(b.dataset.copy);if(!t)return;var txt=t.innerText.trim();(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(toast,function(){var r=document.createRange();r.selectNodeContents(t);var s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand('copy');toast()}catch(x){}s.removeAllRanges()})}
 var p=e.target.closest('#gdPills button');if(p)go(+p.dataset.i)});
document.addEventListener('DOMContentLoaded',function(){
 G.done=G.done||{};var raw=(location.hash||'').slice(1),h=parseInt(raw,10),idx=STOPS.findIndex(function(s){return s.id===raw});if(idx>=0)G.cur=idx;else if(h>=1&&h<=STOPS.length)G.cur=h-1;else if(G.step){var saved=STOPS.findIndex(function(s){return s.id===G.step});if(saved>=0)G.cur=saved}else if(!G.version&&Object.prototype.hasOwnProperty.call(G.done,'intro'))G.cur=Math.max(0,G.cur-1);delete G.done.intro;
 $('#gdPrev').onclick=function(){go(G.cur-1)};
 $('#gdNext').onclick=function(){go(G.cur+1)};
 $('#gdDone').onchange=function(){var s=STOPS[G.cur];if(!PH[s.id])G.done[s.id]=this.checked;renderPills();this.checked=!!G.done[s.id];saveG()};
 if(G.cur>=STOPS.length||G.cur<0)G.cur=0;
 render();
 window.addEventListener('pageshow',function(e){if(e.persisted){G=rd(GK,G);G.done=G.done||{};render()}});window.addEventListener('storage',function(e){if(e.key===SK||e.key==='dtstudio.post')render()});document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){if(STOPS[G.cur].pitch)render()})});
});
})();

/* Direct activity links from the master directory. Uses existing phase navigation APIs/controls. */
(function(){
 'use strict';
 var target=new URLSearchParams(location.search).get('activity');
 if(!target)return;
 function openActivity(){
  if(window.DT490OpenActivity)return; // latest labs handle their own deep links
  var activities=Array.from(document.querySelectorAll('.em-activity'));
  var select=document.getElementById('em-select'),nav=document.querySelector('.em-nav');
  if(!activities.length||!select||!nav)return;
  var idx=target==='review'&&document.getElementById('review')?activities.length:activities.findIndex(function(a){return a.id===target});
  if(idx<0||!Array.from(select.options).some(function(o){return o.value===String(idx)}))return;
  select.value=String(idx);select.dispatchEvent(new Event('change',{bubbles:true}));
  // Start a linked activity in its existing Learn / Concept panel, not a previously saved unrelated panel.
  if(idx<activities.length){
   var concept=document.querySelector('.hub-main button');
   if(concept)concept.click();else{var learn=activities[idx].querySelector('[data-em-tab="learn"]');if(learn)learn.click()}
  }
  var back=document.createElement('a');back.href='panduan.html';back.className='btn out sm';back.innerHTML='← <span lang="ms">Senarai induk</span><span lang="en">Master directory</span>';
  var wrap=document.createElement('div');wrap.style.margin='0 0 12px';wrap.appendChild(back);nav.parentNode.insertBefore(wrap,nav);
  // Keep the link shareable and avoid changing answer/completion storage directly.
  nav.scrollIntoView({block:'start'});
 }
 if(document.readyState==='complete')openActivity();else window.addEventListener('load',openActivity,{once:true});
})();
