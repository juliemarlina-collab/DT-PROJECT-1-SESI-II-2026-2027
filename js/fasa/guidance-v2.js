(() => {
  const activities = [...document.querySelectorAll('.em-activity')];
  if (!activities.length) return;

  const pageKey = location.pathname.split('/').pop() || 'stage';
  const storeKey = `dt_deck_${pageKey}`;
  let state; try { state=JSON.parse(localStorage.getItem(storeKey))||{} } catch(e){state={}}; state.idx=Number(state.idx)||0; state.done=state.done||{}; state.tab=state.tab||'learn';

  const nav = document.querySelector('.em-nav');
  const progressBox = document.getElementById('em-progress');
  const select = document.getElementById('em-select');
  const statusEl = document.getElementById('em-status');
  const countEl = document.getElementById('em-count');
  const prevBtn = document.getElementById('em-prev');
  const nextBtn = document.getElementById('em-next');
  const doneChk = document.getElementById('em-done');
  const modeBtn = document.getElementById('em-mode');
  const reviewBox = document.getElementById('review');
  const sideLinks = [...document.querySelectorAll('.tl a')];
  const stageBtns = [...document.querySelectorAll('[data-pp-jump]')];
  const T=(a,b)=>`<span lang="ms">${a}</span><span lang="en">${b}</span>`;
  const sections=['learn','explore','create'];
  let section=state.tab==='do'||state.tab==='outcome'?'create':'learn';
  try { section=localStorage.getItem('dt_guidance_emp_section')||section; }catch(e){}
  if(!sections.includes(section))section='learn';
  let positions={learn:0,explore:0,create:0};try{positions={...positions,...JSON.parse(localStorage.getItem('dt_guidance_emp_positions')||'{}')}}catch(e){};positions[section]=state.idx;
  function changeSection(id){positions[section]=state.idx;section=id;state.idx=Math.max(0,Math.min(Number(positions[id])||0,id==='create'?activities.length:activities.length-1));render()}
  const tabs=document.createElement('div');tabs.className='gv-tabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Learning sections');
  [['learn','Belajar','Learn','Fahami konsep','Understand the concepts'],['explore','Terokai','Explore','Lihat contoh','See worked examples'],['create','Buat','Create','Hasilkan kerja anda','Build your own work']].forEach(([id,ms,en,d,e],i)=>{const b=document.createElement('button');b.type='button';b.dataset.section=id;b.innerHTML=`<small>0${i+1}</small><strong>${T(ms,en)}</strong><span class="gv-desc">${T(d,e)}</span>`;b.onclick=()=>changeSection(id);tabs.append(b)});
  nav.insertBefore(tabs,nav.querySelector('.pp-stages'));
  const guide=document.createElement('div');guide.className='gv-guide';nav.after(guide);
  const cases=document.createElement('section');cases.className='gv-cases';guide.after(cases);
  document.querySelectorAll('.case-am:not(.bridge)').forEach(c=>{cases.append(c);c.open=!c.classList.contains('c-bidang')});
  const fieldBox=cases.querySelector('.c-bidang');
  if(fieldBox){const f=document.createElement('div');f.className='gv-fields';const cards=[...fieldBox.querySelectorAll('.sticky')];let selected='';try{selected=localStorage.getItem('dt_guidance_field')||''}catch(e){};function filter(){cards.forEach(c=>{const code=c.textContent.trim().slice(0,3);c.hidden=code==='DEP'||(!!selected&&code!==selected)});[...f.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.field===selected))}['','DEQ','DEG','DET','DTK'].forEach(code=>{const b=document.createElement('button');b.type='button';b.dataset.field=code;b.innerHTML=code||T('Semua','All');b.onclick=()=>{selected=code;try{localStorage.setItem('dt_guidance_field',code)}catch(e){}filter()};f.append(b)});fieldBox.querySelector('summary').after(f);filter()}
  document.querySelectorAll('.em-activity .prompt').forEach(p=>{const d=document.createElement('details'),s=document.createElement('summary');d.className='gv-ai';s.innerHTML=T('Bantuan AI · buka prompt','AI assistance · open prompt');p.before(d);d.append(s,p)});
  const preview=document.createElement('div');preview.className='gv-preview';reviewBox.append(preview);const send=document.createElement('div');send.className='gv-send';send.innerHTML='<p>'+T('Semak hasil sebelum menghantar.','Review your work before submitting.')+'</p><button type="button" class="btn" id="gv-send">'+T('Hantar hasil fasa','Send stage results')+'</button> <a class="btn out" href="portfolio.html">'+T('Portfolio kumpulan','Team portfolio')+'</a>';reviewBox.append(send);send.querySelector('button').onclick=()=>document.getElementById('hsBtn')?.click();
  document.addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('hsBtn');if(b){b.hidden=true;b.parentElement.classList.add('gv-submit-status')}else send.querySelector('button').disabled=true;const bridge=document.querySelector('.bridge');if(bridge){reviewBox.before(bridge);bridge.open=false;bridge.hidden=section!=='create'||state.idx<activities.length}});
  document.body.classList.add('guidance-v2');

  document.documentElement.style.setProperty('--step-count', activities.length);
  document.body.classList.add('em-ready');

  const L = () => (document.body.dataset.lang === 'en' ? 'en' : 'ms');
  const ttl = h => { const s = h.querySelector(':scope > span[lang="' + L() + '"]'); return s ? s.textContent.trim() : h.textContent.trim(); };
  const save = () => localStorage.setItem(storeKey, JSON.stringify(state));

  // Build step pills & mobile dropdown
  activities.forEach((act, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = i + 1;
    btn.addEventListener('click', () => go(i));
    progressBox.appendChild(btn);

    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = `${i + 1}. ${ttl(act.querySelector('h2'))}`;
    select.appendChild(opt);
  });

  if (reviewBox) {
    const opt = document.createElement('option');
    opt.value = activities.length;
    opt.textContent = `✓ ${ttl(reviewBox.querySelector('h2'))}`;
    select.appendChild(opt);
  }

  const pillBtns = [...progressBox.querySelectorAll('button')];

  function setTab(act, tabName) {
    state.tab=section==='create'?'do':section==='explore'?'example':'learn';
    act.querySelectorAll('[data-em-pane]').forEach(p=>{p.hidden=section==='create'?!['do','outcome'].includes(p.dataset.emPane):p.dataset.emPane!==(section==='explore'?'example':'learn')});
    save();
  }

  activities.forEach(act => {
    act.querySelectorAll('[data-em-tab]').forEach(btn => {
      btn.addEventListener('click', () => setTab(act, btn.dataset.emTab));
    });
  });

  function render() {
    const total = activities.length;
    const isReview = section==='create'&&state.idx >= total;
    if(section!=='create'&&state.idx>=total)state.idx=0;
    document.body.dataset.guidanceSection=section;
    try{localStorage.setItem('dt_guidance_emp_section',section);positions[section]=state.idx;localStorage.setItem('dt_guidance_emp_positions',JSON.stringify(positions))}catch(e){}
    tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.section===section));
    cases.hidden=section!=='explore';
    const bridge=document.querySelector('.bridge');if(bridge)bridge.hidden=!isReview;
    const prompts=[['Fahami dahulu, sebelum buat.','Understand before you create.','Tonton video dan baca konsep mengikut aktiviti.','Watch the video and read the concepts by activity.'],['Kenali MakCik Aminah.','Meet MakCik Aminah.','Pilih bidang, lihat kajian kes dan contoh aktiviti. Fokus pada pengguna, bukan penyelesaian.','Choose a field and explore the case and worked examples. Focus on people, not solutions.'],['Giliran kumpulan anda.','Your team’s turn.','Ikut arahan, lengkapkan templat dan semak hasil. Prompt AI ialah bantuan pilihan.','Follow the instructions, complete the template and check your output. AI prompts are optional help.']];
    const g=prompts[sections.indexOf(section)];guide.innerHTML='<small>0'+(sections.indexOf(section)+1)+'</small><h2>'+T(g[0],g[1])+'</h2><p>'+T(g[2],g[3])+'</p>';
    if(section==='explore'){const b=document.createElement('button');b.type='button';b.className='btn';b.innerHTML=T('Giliran anda →','Your turn →');b.onclick=()=>{changeSection('create');nav.scrollIntoView({block:'start'})};guide.append(b)}
    if(section==='create'&&!isReview){const a=document.createElement('a');a.href='panduan.html';a.target='_blank';a.rel='noopener';a.className='gv-resource';a.innerHTML=T('Bank prompt & panduan ↗','Prompt bank & guide ↗');guide.append(a)}
    activities.forEach((act, i) => {
      const active = i === state.idx && (section!=='explore'||!!act.querySelector('[data-em-pane=example]'));
      act.hidden = !active;
      if (active) setTab(act, state.tab || 'learn');
    });
    if (reviewBox) reviewBox.hidden = !isReview;
    if(isReview&&window.DT_PREVIEW)preview.innerHTML=DT_PREVIEW.card('emp',DT_PREVIEW.read(),true);
    if(section==='explore'&&!isReview&&!activities[state.idx].querySelector('[data-em-pane=example]')){const note=document.createElement('p');note.innerHTML=T('Contoh untuk aktiviti ini berada dalam kajian kes di bawah. Pilih aktiviti 4–9 untuk contoh tambahan.','The case study below supports this activity. Select activities 4–9 for additional worked examples.');guide.append(note)}

    pillBtns.forEach((b, i) => {
      b.setAttribute('aria-current', i === state.idx ? 'step' : 'false');
      b.classList.toggle('is-done', !!state.done[i]);
    });
    sideLinks.forEach((a, i) => {
      a.setAttribute('aria-current', i === state.idx ? 'step' : 'false');
      a.classList.toggle('is-done', !!state.done[i]);
    });

    stageBtns.forEach(btn => {
      const start = Number(btn.dataset.ppJump);
      const nextBtnObj = stageBtns[stageBtns.indexOf(btn) + 1];
      const end = nextBtnObj ? Number(nextBtnObj.dataset.ppJump) - 1 : total - 1;
      btn.setAttribute('aria-pressed', state.idx >= start && state.idx <= end);
    });

    select.value = state.idx;
    const doneCount = Object.values(state.done).filter(Boolean).length;
    countEl.textContent = `${doneCount}/${total}`;

    if (isReview) {
      statusEl.textContent = L() === 'en' ? 'Final Review' : 'Semakan Akhir';
      if (doneChk) doneChk.parentElement.hidden = true;
    } else {
      const title = ttl(activities[state.idx].querySelector('h2'));
      statusEl.textContent = `${L() === 'en' ? 'Step' : 'Langkah'} ${state.idx + 1}/${total} · ${title}`;
      if (doneChk) {
        doneChk.parentElement.hidden = section!=='create';
        doneChk.checked = !!state.done[state.idx];
      }
    }

    if (prevBtn) prevBtn.disabled = state.idx <= 0;
    if (nextBtn) {nextBtn.disabled=isReview;nextBtn.innerHTML=(state.idx===total-1&&section!=='create'?T(section==='learn'?'Terokai contoh':'Giliran anda',section==='learn'?'Explore examples':'Your turn'):state.idx===total-1?T('Semakan akhir','Final review'):T('Seterusnya','Next'))+' →';}
    if(select.options[total])select.options[total].disabled=section!=='create';
    save();
  }

  function go(idx, scroll = true) {
    const max = reviewBox && section==='create' ? activities.length : activities.length - 1;
    state.idx = Math.max(0, Math.min(idx, max));
    save();
    render();
    if (scroll && nav) nav.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  prevBtn?.addEventListener('click', () => go(state.idx - 1));
  nextBtn?.addEventListener('click', () => {if(state.idx>=activities.length-1&&section!=='create'){changeSection(section==='learn'?'explore':'create');nav.scrollIntoView({block:'start'})}else go(state.idx+1)});
  select?.addEventListener('change', e => go(Number(e.target.value)));
  doneChk?.addEventListener('change', e => {
    state.done[state.idx] = e.target.checked;
    save();
    render();
  });

  stageBtns.forEach(btn => {
    btn.addEventListener('click', () => go(Number(btn.dataset.ppJump)));
  });

  sideLinks.forEach((a, i) => {
    a.addEventListener('click', e => {
      e.preventDefault();
      go(i);
    });
  });

  modeBtn?.addEventListener('click', () => {
    const on = document.body.classList.toggle('em-trainer');
    modeBtn.setAttribute('aria-pressed', on);
  });

  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setTimeout(() => { [...select.options].forEach((o, i) => { o.textContent = i < activities.length ? `${i + 1}. ${ttl(activities[i].querySelector('h2'))}` : `✓ ${ttl(reviewBox.querySelector('h2'))}`; }); render(); }, 30)));
  const rc = document.getElementById('rv-count');
  const upd = () => { if (!rc) return; let n = 0; const pf = rc.dataset.pfx || 'c2_'; const all = [...document.querySelectorAll('[data-k^="' + pf + '"]')]; const keys = [...new Set(all.map(e => e.dataset.k))]; keys.forEach(k => { const e = document.querySelector('[data-k="' + k + '"]'); if (e && e.checked) n++; }); rc.textContent = n + '/' + keys.length + ' ' + (L() === 'en' ? 'checklist items ticked' : 'item senarai semak ditanda'); };
  document.addEventListener('change', upd); upd();
  render();
})();
