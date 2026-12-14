/* SMART DT STUDIO: the single global menu controller. No student data writes. */
(()=>{
 'use strict';
 const header=document.querySelector('.hd.dt-shell');if(!header)return;
 const nav=header.querySelector('#dt-global-nav'),button=header.querySelector('.dt-shell-menu');if(!nav||!button)return;
 const mobile=window.matchMedia('(max-width:1279px)');
 const setOpen=(open)=>{open=!!open&&mobile.matches;header.classList.toggle('dt-shell-open',open);button.setAttribute('aria-expanded',String(open));};
 header.classList.add('dt-shell-ready');setOpen(false);
 button.addEventListener('click',()=>setOpen(button.getAttribute('aria-expanded')!=='true'));
 nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('dt-shell-open')){setOpen(false);button.focus()}});
 document.addEventListener('pointerdown',e=>{if(header.classList.contains('dt-shell-open')&&!header.contains(e.target))setOpen(false)});
 if(mobile.addEventListener)mobile.addEventListener('change',()=>setOpen(false));else if(mobile.addListener)mobile.addListener(()=>setOpen(false));
 // Retain existing offsets expected by the learning workspace. No extra per-phase observers.
 const measure=()=>{const h=Math.ceil(header.getBoundingClientRect().height)+'px';document.body.style.setProperty('--v4-header-height',h);document.body.style.setProperty('--em-top',h)};
 if(window.ResizeObserver)new ResizeObserver(measure).observe(header);else window.addEventListener('resize',measure,{passive:true});measure();
})();
