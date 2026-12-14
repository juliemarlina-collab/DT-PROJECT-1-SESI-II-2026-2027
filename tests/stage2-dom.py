from pathlib import Path
from bs4 import BeautifulSoup as B
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import json,re,sys,traceback
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1]
PAGES=['fasa-1-empati.html','fasa-2-definisi.html','fasa-3-idea.html','fasa-4-prototaip.html','fasa-5-uji.html']
EXPECTED=[['a1','a2','a3','a4','a5','a6','a7','a8','a9'],['d1','d2','d3','d4','d5','d6'],['i1','i5','i2','i6','i7','i3','i8','i4'],['p1','p2','p3','p4'],['t1','t2','t3','t4']]
# A real Chromium DOM with source files inlined; network and navigation are disallowed here.
# Only location and persistent storage are simulated; the production scripts are not rewritten in the ZIP.
def bundle(f,store=None,target=None,panel=None):
 s=B((root/f).read_text(),'html.parser');scripts=[]
 for t in list(s.select('link')):
  href=t.get('href',''); p=root/urlsplit(href).path.lstrip('./')
  if 'stylesheet' in t.get('rel',[]) and href.startswith('./') and p.is_file():
   x=s.new_tag('style'); x.string=p.read_text(); t.replace_with(x)
  else:t.decompose()
 for t in list(s.select('script[src]')):
  src=t['src'];p=root/urlsplit(src).path.lstrip('./')
  if src.startswith('./'):
   assert p.is_file(), f'Missing required script: {f}: {src}'
   scripts.append((src,p.read_text()))
  t.decompose()
 assert any(src.startswith('./js/fasa/preview.js') for src,_ in scripts), f'{f}: preview dependency missing'
 order=[urlsplit(src).path for src,_ in scripts]; assert order.index('./js/fasa/preview.js')<order.index('./js/fasa/hab3-v490.js'), f'{f}: preview loaded too late'
 loc={'pathname':'/'+f,'hash':'#'+target if target else '', 'search':('?'+'activity='+target+(('&panel='+str(panel)) if panel is not None else '')) if target else '', 'href':'https://dtstudio.invalid/'+f}
 init=s.new_tag('script');init.string='''window.__dtLoc='''+json.dumps(loc)+''';window.__store='''+json.dumps(store or {})+''';Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem(k){return Object.prototype.hasOwnProperty.call(__store,k)?__store[k]:null},setItem(k,v){__store[k]=String(v)},removeItem(k){delete __store[k]},clear(){Object.keys(__store).forEach(k=>delete __store[k])}}});Object.defineProperty(window,'DT_CONFIG',{value:{SCRIPT_URL:''},writable:true});''';s.head.insert(0,init)
 for src,code in scripts:
  code=re.sub(r'(?<![\w.])location\.(pathname|hash|search|href)\b',r'window.__dtLoc.\1',code)
  code=code.replace('</script','<\\/script');t=s.new_tag('script');t.string='\n'+code+'\n//# sourceURL='+src+'\n';s.body.append(t)
 return str(s)

def check(x,msg):
 if not x:raise AssertionError(msg)

def js_click(pg,sel):pg.locator(sel).first.evaluate('(e)=>e.click()')
def active(pg):return pg.evaluate("Array.from(document.querySelectorAll('.em-activity')).filter(a=>!a.hidden).map(a=>a.id)")
def assert_slot(pg,n):
 check(pg.locator('.dt-hab-main button[aria-pressed=true]').count()==1,'main active missing')
 check(pg.locator('.dt-hab-sub button[aria-pressed=true]').get_attribute('data-hab-slot')==str(n),f'slot not {n}')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);ctx=b.new_context(viewport={'width':390,'height':844});ctx.route('**/*',lambda route:route.abort())
 store={'dtstudio.v1':'{}','dtstudio.visual.scope':'stage2-test'}
 for num,(f,ids) in enumerate(zip(PAGES,EXPECTED),1):
  pg=ctx.new_page();errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
  store['dt_deck_'+f]=json.dumps({'idx':0,'done':{str(i):True for i in range(len(ids))},'tab':'learn'})
  pg.set_content(bundle(f,store),wait_until='domcontentloaded',timeout=15000);pg.wait_for_timeout(450)
  print(f,'cards',pg.locator('.v3-card').count(),'view',pg.evaluate('document.body.dataset.v3View'),'errors',errors,flush=True)
  check(not errors,f+' initial JS errors: '+str(errors))
  check(pg.locator('.v3-card').count()==len(ids),f+' card count')
  check(pg.evaluate("typeof DT_PREVIEW.read==='function' && typeof DT_PREVIEW.card==='function'"),'DT_PREVIEW not loaded')
  check(pg.evaluate("DT_PREVIEW.card('ide', {chosen:'Stage2 regression sample'},true).includes('Stage2 regression sample')"),'preview card lost saved data')
  check(pg.evaluate('DT_PROGRESS.metrics().activity[0]')==0,'old navigation flags counted')
  check(pg.locator('.ph').evaluate('e=>!e.hidden'),'hero absent at hub')
  check(pg.locator('.v3-grid').evaluate('e=>getComputedStyle(e).gridTemplateColumns.split(" ").length')==1,'mobile grid')
  pg.set_viewport_size({'width':1100,'height':850});check(pg.locator('.v3-grid').evaluate('e=>getComputedStyle(e).gridTemplateColumns.split(" ").length')==3,'desktop grid');pg.set_viewport_size({'width':390,'height':844})
  # Every activity x every Hab slot, using actual DOM clicks; batch calls to avoid IPC overhead.
  result=pg.evaluate("""ids=>{let tested=0;const check=(v,m)=>{if(!v)throw new Error(m)};const active=()=>Array.from(document.querySelectorAll('.em-activity')).filter(a=>!a.hidden).map(a=>a.id);for(const id of ids){check(DT490OpenActivity(id),'missing '+id);check(active().join()===id,'wrong activity '+id);for(let n=0;n<9;n++){document.querySelector(`.dt-hab-main [data-hab-group="${Math.floor(n/3)}"]`).click();document.querySelector(`.dt-hab-sub [data-hab-slot="${n}"]`).click();check(document.querySelectorAll('.dt-hab-main button[aria-pressed=true]').length===1,'main state '+id);check(document.querySelector('.dt-hab-sub button[aria-pressed=true]')?.dataset.habSlot===String(n),'slot '+id+'/'+n);check(active().join()===id,'wrong activity '+id+'/'+n);tested++}}return tested}""",ids)
  check(result==len(ids)*9,f+' incomplete slot coverage');check(not errors,f+' activity navigation errors: '+str(errors))
  js_click(pg,'.v3-back');check(pg.evaluate('document.body.dataset.v3View')=='hub','return hub');js_click(pg,'.v3-primary');check(active(pg)==[ids[0]],'up next first')
  for slot in range(9):
   assert_slot(pg,slot)
   if slot==2:
    check(pg.locator('.dt-hab-case:not([hidden])').count()==1,'case not visible');check(pg.locator('.dt-hab-case .case-am.c'+str(num)).count()==1,'original case missing/duplicate')
   if slot==4:
    check(pg.locator('.dt-hab-context').count()==1,'AI view absent')
   js_click(pg,'#em-next')
  check(active(pg)==[ids[1]],'next activity not opened');assert_slot(pg,0)
  js_click(pg,'#em-prev');check(active(pg)==[ids[0]],'previous activity');assert_slot(pg,8)
  check(pg.evaluate('DT_PROGRESS.metrics().activity[0]')==0,'next created false completion')
  # Confirm Hasil and Evidence buttons work with actual DT48 tools and original fields.
  for a in [ids[0],ids[-1]]:
   pg.evaluate('(id)=>DT490OpenActivity(id)',a);js_click(pg,'.dt-hab-main [data-hab-group="2"]');assert_slot(pg,6);js_click(pg,'.dt-hab-sub [data-hab-slot="7"]');assert_slot(pg,7)
  pg.evaluate('(id)=>DT490OpenActivity(id)',ids[-1]);js_click(pg,'.dt-hab-main [data-hab-group="2"]');js_click(pg,'.dt-hab-sub [data-hab-slot="8"]');js_click(pg,'#em-next');check(pg.evaluate('document.body.dataset.v3View')=='review','final review missing');check(pg.locator('#review').evaluate('e=>!e.hidden'),'final review hidden')
  expected=PAGES[num] if num<5 else 'panduan.html?view=guide#pit';check(pg.locator('.dt-stage2-next-phase').first.get_attribute('href')==expected,'transition link wrong')
  js_click(pg,'.dt-stage2-review-nav button');check(active(pg)==[ids[-1]],'back from review');assert_slot(pg,8)
  js_click(pg,'.v3-back');js_click(pg,'.dt-stage2-resume');check(active(pg)==[ids[-1]],'resume wrong');assert_slot(pg,8)
  check(pg.evaluate("JSON.parse(localStorage.getItem('dtstudio.learning.position.v490')).activityId")==ids[-1],'resume position not stored')
  # Language and trainer controls.
  pg.evaluate("document.body.dataset.lang='en'");pg.wait_for_timeout(100);check(pg.locator('.dt-hab-sub button[aria-pressed=true]').count()==1,'language lost state');
  # Use toggle via real button; preserve the trainer setting in localStorage.
  old=pg.locator('#em-mode').get_attribute('aria-pressed');js_click(pg,'#em-mode');check(pg.locator('#em-mode').get_attribute('aria-pressed')!=old,'trainer toggle failed')
  if num>=3:
   check(pg.locator('.i461-visual').count()>0,'DT48 visual workspace absent')
   check(pg.evaluate("typeof DT_WORKSPACE44.openActivityReport==='function'"),'workspace report dependency missing')
   pg.evaluate('DT_WORKSPACE44.openActivityReport(0)');pg.locator('dialog.w45-dialog[open]').wait_for(timeout=5000);check(pg.locator('dialog.w45-dialog .w44-report').count()==1,'workspace report empty');pg.locator('dialog.w45-dialog').evaluate('e=>e.close()');pg.wait_for_timeout(80)
   check(not errors,f'{f}: report JS errors: {errors}')
  if num==5:check(pg.locator('.lab-user-tabs button').count()==3,'three user tabs missing')
  # Direct directory links simulated by an initial real query/hash in the location adapter.
  save=pg.evaluate('__store');check(not errors,f+' runtime errors: '+str(errors));pg.close();pg=ctx.new_page();errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
  pg.set_content(bundle(f,save,target=ids[-1]),wait_until='domcontentloaded',timeout=15000);pg.wait_for_timeout(300);check(active(pg)==[ids[-1]],f+' deep link failed');assert_slot(pg,0);check(not errors,f+' deep link JS errors: '+str(errors));pg.close()
  print('PASS',f,': hub, every activity x 9 slots, next/back, review, direct link, resume, BM/EN, trainer, 0 false completion; DT48 report where applicable',flush=True)
 # Actual user inputs + manual confirmation + clearing in a real DOM with simulated persistence.
 pg=ctx.new_page();errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.set_content(bundle(PAGES[0],store,target='a1'),wait_until='domcontentloaded');pg.wait_for_timeout(300)
 js_click(pg,'.dt-hab-main [data-hab-group="2"]');assert_slot(pg,6)
 pg.locator('[data-k="v_note"]').fill('A real observation');pg.wait_for_timeout(300);check(pg.evaluate("DT_PROGRESS.activity('a1')"),'real answer not counted')
 pg.locator('[data-k="v_note"]').fill('');pg.wait_for_timeout(250);check(not pg.evaluate("DT_PROGRESS.activity('a1')"),'deleted answer still counted')
 pg.evaluate("DT490OpenActivity('a2')");check(not pg.locator('#em-done').is_disabled(),'manual activity disabled');js_click(pg,'#em-done');pg.wait_for_timeout(200);check(pg.evaluate("DT_PROGRESS.activity('a2')"),'manual confirm not counted');js_click(pg,'#em-done');pg.wait_for_timeout(150);check(not pg.evaluate("DT_PROGRESS.activity('a2')"),'manual unconfirm not counted')
 print('PASS real DOM input, deletion, manual confirmation and reversal',flush=True);check(not errors,str(errors));pg.close();b.close()
