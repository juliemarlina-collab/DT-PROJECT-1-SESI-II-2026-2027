(() => {
  const activities = [...document.querySelectorAll('.em-activity')];
  if (!activities.length) return;

  const pageKey = location.pathname.split('/').pop() || 'stage';
  const storeKey = `dt_deck_${pageKey}`;
  let state;try{state=JSON.parse(localStorage.getItem(storeKey)||'{}')||{}}catch(e){state={}};state.idx=Math.max(0,Math.min(activities.length,Number(state.idx)||0));state.tab=state.tab||'learn';state.done=state.done||{};

  const nav = document.querySelector('.em-nav');
  const progressBox = document.getElementById('em-progress');
  const select = document.getElementById('em-select');
  const statusEl = document.getElementById('em-status');
  const countEl = document.getElementById('em-count');
  const prevBtn = document.getElementById('em-prev');
  const nextBtn = document.getElementById('em-next');
  let doneChk = document.getElementById('em-done');
  if(!doneChk){const label=document.createElement('label');label.className='em-complete';label.style.cssText='display:flex;gap:8px;align-items:center;padding:8px 0';label.innerHTML='<input id="em-done" type="checkbox"><span lang="ms">Aktiviti siap</span><span lang="en">Activity complete</span>';nav.appendChild(label);doneChk=label.querySelector('input');}
  const modeBtn = document.getElementById('em-mode');
  const reviewBox = document.getElementById('review');
  const sideLinks = [...document.querySelectorAll('.tl a')];
  const stageBtns = [...document.querySelectorAll('[data-pp-jump]')];

  document.documentElement.style.setProperty('--step-count', activities.length);
  document.body.classList.add('em-ready');

  const L = () => (document.body.dataset.lang === 'en' ? 'en' : 'ms');
  const ttl = h => { const s = h.querySelector(':scope > span[lang="' + L() + '"]'); return s ? s.textContent.trim() : h.textContent.trim(); };
  const save = () => {try{localStorage.setItem(storeKey, JSON.stringify(state))}catch(e){}};
  const refreshDone=()=>{if(window.DT_PROGRESS)activities.forEach((a,i)=>{state.done[i]=DT_PROGRESS.activity(a.id)})};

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
    state.tab = tabName;
    if (!act.querySelector('[data-em-pane="' + tabName + '"]')) tabName = 'learn';
    act.querySelectorAll('[data-em-tab]').forEach(b => {
      b.setAttribute('aria-pressed', b.dataset.emTab === tabName);
    });
    act.querySelectorAll('[data-em-pane]').forEach(p => {
      p.hidden = p.dataset.emPane !== tabName;
    });
    save();
  }

  activities.forEach(act => {
    act.querySelectorAll('[data-em-tab]').forEach(btn => {
      btn.addEventListener('click', () => setTab(act, btn.dataset.emTab));
    });
  });

  function render() {
    refreshDone();
    const total = activities.length;
    const isReview = state.idx >= total;
    activities.forEach((act, i) => {
      const active = i === state.idx;
      act.hidden = !active;
      if (active) setTab(act, state.tab || 'learn');
    });
    if (reviewBox) reviewBox.hidden = !isReview;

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
    const doneCount = activities.filter((a,i)=>state.done[i]===true).length;
    countEl.textContent = `${doneCount}/${total}`;

    if (isReview) {
      statusEl.textContent = L() === 'en' ? 'Final Review' : 'Semakan Akhir';
      if (doneChk) doneChk.parentElement.hidden = true;
    } else {
      const title = ttl(activities[state.idx].querySelector('h2'));
      statusEl.textContent = `${L() === 'en' ? 'Step' : 'Langkah'} ${state.idx + 1}/${total} · ${title}`;
      if (doneChk) {
        doneChk.parentElement.hidden = false;
        doneChk.checked = !!state.done[state.idx];
        const isManual=!!window.DT_PROGRESS&&DT_PROGRESS.manual(activities[state.idx].id);
        doneChk.disabled = !isManual;
        doneChk.parentElement.querySelector('[lang=ms]').textContent=isManual?'Saya telah memahami / melengkapkan aktiviti ini':'Status automatik berdasarkan hasil aktiviti';
        doneChk.parentElement.querySelector('[lang=en]').textContent=isManual?'I have understood / completed this activity':'Automatic status based on activity outcomes';
      }
    }

    if (prevBtn) prevBtn.disabled = state.idx <= 0;
    if (nextBtn) nextBtn.disabled = isReview;
  }

  function go(idx, scroll = true) {
    const max = reviewBox ? activities.length : activities.length - 1;
    state.idx = Math.max(0, Math.min(idx, max));
    save();
    render();
    if (scroll && nav) nav.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  prevBtn?.addEventListener('click', () => go(state.idx - 1));
  nextBtn?.addEventListener('click', () => go(state.idx + 1));
  select?.addEventListener('change', e => go(Number(e.target.value)));
  doneChk?.addEventListener('change', e => {
    if(window.DT_PROGRESS&&activities[state.idx])DT_PROGRESS.confirm(activities[state.idx].id,e.target.checked);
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
  function refreshProgress(){refreshDone();pillBtns.forEach((b,i)=>b.classList.toggle('is-done',!!state.done[i]));sideLinks.forEach((a,i)=>a.classList.toggle('is-done',!!state.done[i]));countEl.textContent=activities.filter((a,i)=>state.done[i]===true).length+'/'+activities.length;if(doneChk&&activities[state.idx])doneChk.checked=!!state.done[state.idx];}
  document.addEventListener('input',()=>setTimeout(refreshProgress,50));document.addEventListener('change',()=>setTimeout(refreshProgress,50));window.addEventListener('storage',refreshProgress);window.addEventListener('pageshow',refreshProgress);window.addEventListener('focus',refreshProgress);document.addEventListener('DOMContentLoaded',refreshProgress);document.addEventListener('dt:progress-updated',()=>setTimeout(refreshProgress,50));
  new MutationObserver(() => { [...select.options].forEach((o, i) => { o.textContent = i < activities.length ? `${i + 1}. ${ttl(activities[i].querySelector('h2'))}` : `✓ ${ttl(reviewBox.querySelector('h2'))}`; }); render(); upd(); }).observe(document.body, { attributes: true, attributeFilter: ['data-lang'] });
})();
