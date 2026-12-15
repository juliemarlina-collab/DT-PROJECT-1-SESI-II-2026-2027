/* Senarai awal ada dalam fail ini (jadi berfungsi walaupun Sheet belum disambung); senarai dalam tab Penyelia mengatasinya.
   Autolengkap nama penyelia daripada tab "Penyelia" dalam Google Sheet (guru isi sekali).
   Pelajar masih boleh menaip sendiri; senarai hanya membantu supaya nama sama setiap kali. */
(function(){
'use strict';
var inputs=document.querySelectorAll('#f-sup,#q-A2,input[data-k="sup"]');if(!inputs.length)return;
var CK='dtstudio.suplist';
var dl=document.createElement('datalist');dl.id='dtSupList';document.body.appendChild(dl);
inputs.forEach(function(i){i.setAttribute('list','dtSupList');i.setAttribute('autocomplete','off')});
function fill(list){dl.innerHTML='';(list||[]).forEach(function(n){var o=document.createElement('option');o.value=n;dl.appendChild(o)})}
var BASE=["Muhamad Zahari bin Taslim","Hasyimah binti Ahmad","Nur Farahdiba binti Zulkefle","Safira binti Din","Nur Syamimi binti Rusli","Ts. Ong Seng Keong","Razimah binti Abdul Rahim","Rozanita binti Baharudin","Nur Suhana binti Suhadi","Mohd Jahidi bin Rosdi","Rahayu binti Jonit","Ts. Mohd Norhazree bin Easa","Rozaini binti Rahi","Mohd Zaini bin Kemon","Ts. Siti Zalina binti Mokhtar","Norlie Yuzzana binti Ibrahim","Noraziah binti Abu Bakar","Fadzlida binti Shamsudin","Amiza binti Yaman","Mohd Noralimi bin Mohd Ali","Ts. Noremy binti Che Azemi","Mimi Suhana binti Abd Aziz","Azrinawati binti Samaon","Masnora bte Hj. Sepikun","Suhaida binti Abdul Halim","Mohd Azirudin bin Sahhudin","Fadilah binti Mat Assain @ Hashim","Karthega a/p Shanmugam","Ts. Mohd Zaiham bin Hamzah","Mohamad Zamri bin Muhamad","Nurul Huda binti Jamil","Azlina binti Khairi","Hasnida binti Saari","Shazila Idayu binti Manja","Jumaliah binti Jahuri","Nor Juhaliza binti Md. Nordin","Mohd Nizam bin Samad","Thiruchelve a/p Ramasamy","Nursheda binti Zainudin","Yuzrina binti Md Yunus","Nurfarhanah binti Omar","Nur Afiqah binti Mohammad","Elyani binti Abu Bakar","Noor Asilah binti Yaacob","Dr. Nur Aqilah binti Mohamad Amin","Azrul Muhairi bin Mohd Badri","Ts. Dr. Norhanani binti Abd Rahman","Nur Hidayah binti Moktar","Mohd Izhar bin Ahmad","Anisah binti Mohd Noor","Zuraidi bin Md Tahir","Ts. Zulkurnain bin Hassan","Dr. Rosmilawati binti Ab Rahman","Norita binti Alwi","Kamaliah Hanim binti Samhudi Kamil","Aman Zaki bin Mamat","Amilia @ Emil binti Hasan","Nurizan binti Tahir","Suziyana binti Yaacob","Mohd Farizul Irni bin Ismail","Noor Faznyzahuda binti Fuad","Aidil Azhiim bin Shamsuddin","Huzaimah binti Hashim","Aida Normardiana binti Ayob","Nur Ilyani binti Zahare","Nor Salasiah binti Mat Rashid","Rohaila binti Mohd Radi","Abdul Razak bin Ismail","Mazita bte Ayub","Rus Nani binti Habibi","Ts. Zamri bin Zakaria","Noor Hashima binti Harun","Azlilawati binti Ishak","Khairunnisa binti Salleh","Nurulazila binti Abu Talip @ Yusof","Noraminahanim binti Abd Maulud","Farah Zurin Binti Salleh","Norulazmawati binti Ismail","Tuan Syarifah Atifah binti Tuan Mat Zin","Mohd Khairul Nizam bin Abdul Talib","Ahmad Fariz bin Fauzi","Ts. Manimekalai a/p Balasubramaniam","Azilah binti Asri","Nurul Nisa binti Mohd Nasir","Jasman Bin Esmon","Dr. Maifuza Bt Mohd Amin","Izwan Kamal bin Abdul Wahab","Ts. Mohd Johari @ Esa bin Ibrahim","Mohamad Izwan bin Ayob","Mohd Shah Rizan Nizam bin Abd Manap"];
var cached=[];try{cached=JSON.parse(localStorage.getItem(CK)||'[]')}catch(e){}
fill(cached.length?cached:BASE);
var URL_=(window.DT_CONFIG&&window.DT_CONFIG.SCRIPT_URL)||'';if(!URL_)return;
var cb='dtsup'+Date.now(),s=document.createElement('script');
window[cb]=function(d){try{if(d&&d.list&&d.list.length){fill(d.list);localStorage.setItem(CK,JSON.stringify(d.list))}}catch(e){}s.remove();delete window[cb]};
s.onerror=function(){s.remove()};
s.src=URL_+(URL_.indexOf('?')>-1?'&':'?')+'action=sup&callback='+cb+'&_='+Date.now();
document.head.appendChild(s);
})();
