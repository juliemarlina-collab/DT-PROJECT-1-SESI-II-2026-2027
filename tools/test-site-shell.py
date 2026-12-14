from pathlib import Path
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup as B
import sys,mimetypes,json,re
root=Path(sys.argv[1] if len(sys.argv)>1 else '.').resolve();base='https://dtstudio.test/'
pages=['index.html','panduan.html','fasa-1-empati.html','fasa-2-definisi.html','fasa-3-idea.html','fasa-4-prototaip.html','fasa-5-uji.html','ringkasan.html','daftar.html','pretest.html','posttest.html','portfolio.html']
widths=[320,360,390,768,1024,1440]
def bundle(f):
 s=B((root/f).read_text(),'html.parser');scripts=[]
 for t in list(s.select('link')):
  href=t.get('href',''); p=root/urlsplit(href).path.lstrip('./')
  if 'stylesheet' in t.get('rel',[]) and href.startswith('./') and p.is_file():
   x=s.new_tag('style'); x.string=p.read_text(); t.replace_with(x)
  elif t.get('rel') and ('stylesheet' in t['rel'] or 'preconnect' in t['rel']): t.decompose()
 for t in list(s.select('script[src]')):
  src=t['src'];p=root/urlsplit(src).path.lstrip('./')
  if not p.is_file():raise AssertionError('Missing JS '+src)
  scripts.append((src,p.read_text()));t.decompose()
 loc={'pathname':'/'+f,'hash':'','search':'','href':'https://dtstudio.test/'+f}
 init=s.new_tag('script');init.string='window.__dtLoc='+json.dumps(loc)+";window.__store={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem(k){return Object.prototype.hasOwnProperty.call(__store,k)?__store[k]:null},setItem(k,v){__store[k]=String(v)},removeItem(k){delete __store[k]},clear(){Object.keys(__store).forEach(k=>delete __store[k])}}});";s.head.insert(0,init)
 for src,code in scripts:
  code=re.sub(r'(?<![\w.])location\.(pathname|hash|search|href)\b',r'window.__dtLoc.\1',code)
  code=code.replace('</script','<\\/script');t=s.new_tag('script');t.string='\n'+code+'\n//# sourceURL='+src+'\n';s.body.append(t)
 return str(s)
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 context=browser.new_context(viewport={'width':390,'height':844},reduced_motion='reduce')
 def route(r):
  u=urlsplit(r.request.url)
  if u.hostname!='dtstudio.test':return r.abort()
  f=root/unquote(u.path.lstrip('/'));f=f if f.is_file() else root/'index.html' if u.path=='/' else f
  if not f.is_file():return r.fulfill(status=404,body='Not available in local test fixture')
  r.fulfill(status=200,content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream',body=f.read_bytes())
 context.route('**/*',lambda r:r.abort());errors=[]
 def check(ok,msg):
  if not ok:raise AssertionError(msg)
 for f in pages:
  errors.clear();page=context.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.set_viewport_size({'width':390,'height':844});page.set_content(bundle(f),wait_until='domcontentloaded',timeout=20000)
  page.locator('.dt-shell.dt-shell-ready').wait_for(timeout=10000);page.wait_for_timeout(120)
  check(page.locator('header.hd').count()==1 and page.locator('footer.ft').count()==1,f+' duplicate shell')
  check(page.locator('.dt-shell-nav a').count()==8,f+' nav count');check(page.locator('.dt-shell-logo').text_content()=='DT.',f+' logo')
  check(page.locator('.stage2-menu,.v4-menu').count()==0,f+' duplicate old menu')
  check(page.locator('meta[property="og:image"]').count()==1,f+' OG duplicate')
  check(page.locator('meta[property="og:image"]').get_attribute('content').startswith('https://juliemarlina-collab.github.io/'),f+' OG not absolute')
  for w in widths:
   page.set_viewport_size({'width':w,'height':844});page.wait_for_timeout(50)
   rect=page.evaluate('''()=>{const h=document.querySelector('.dt-shell'),w=h.querySelector('.dt-shell-wrap'),controls=h.querySelector('.dt-shell-controls'),logo=h.querySelector('.dt-shell-logo'),ft=document.querySelector('.dt-shell-footer'),fg=ft.querySelector('.dt-footer-grid'),main=document.querySelector('main'),nav=h.querySelector('.dt-shell-nav');const box=e=>{let r=e.getBoundingClientRect();return [r.left,r.right,r.top,r.bottom,r.width]};return {vw:innerWidth,logo:box(logo),controls:box(controls),header:box(h),footer:box(ft),fg:box(fg),main:box(main),nav:getComputedStyle(nav).display,menu:getComputedStyle(h.querySelector('.dt-shell-menu')).display,footerOverflow:fg.scrollWidth>fg.clientWidth+2,headerOverflow:w.scrollWidth>w.clientWidth+2}}''')
   check(rect['header'][1]<=w+1 and rect['controls'][1]<=w+1 and rect['logo'][1]<=rect['controls'][0]+1 and not rect['headerOverflow'],f'{f} {w} header overflow {rect}')
   check(rect['footer'][1]<=w+1 and not rect['footerOverflow'] and rect['footer'][2]>=rect['main'][3]-2,f'{f} {w} footer overlap {rect}')
   if w<1280:check(rect['nav']=='none' and rect['menu']!='none',f+' mobile menu state')
   else:check(rect['nav']!='none' and rect['menu']=='none',f+' desktop menu state')
  page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(50);page.locator('.dt-shell-menu').click();check(page.locator('.dt-shell-menu').get_attribute('aria-expanded')=='true' and page.locator('.dt-shell-nav').is_visible(),f+' open menu')
  page.locator('.dt-shell-nav a[href="panduan.html"]').wait_for(state='visible');check(page.locator('.dt-shell-nav a[href="fasa-5-uji.html"]').is_visible(),f+' Test link invisible')
  page.keyboard.press('Escape');check(not page.locator('.dt-shell-nav').is_visible(),f+' ESC failed')
  # Existing language handler must continue to function.
  page.locator('.dt-shell .lang button[data-l="en"]').click();check(page.locator('body').get_attribute('data-lang')=='en',f+' EN language')
  page.locator('.dt-shell .lang button[data-l="ms"]').click();check(page.locator('body').get_attribute('data-lang')=='ms',f+' BM language')
  if f=='index.html':
   # Check every visible rule card and nested translation (actual latest landing CSS).
   for w in widths:
    page.set_viewport_size({'width':w,'height':844});page.wait_for_timeout(50)
    for lang in ['ms','en']:
     page.locator(f'.dt-shell .lang button[data-l="{lang}"]').click();page.wait_for_timeout(30)
     data=page.evaluate('''()=>{const cards=[...document.querySelectorAll('.wl-rules>span')];return cards.map(e=>{const r=e.getBoundingClientRect(),b=e.querySelector('b').getBoundingClientRect(),s=[...e.querySelectorAll(':scope>span')].find(x=>getComputedStyle(x).display!=='none'),t=s.getBoundingClientRect(),st=getComputedStyle(s);return {card:[r.left,r.right,r.top,r.bottom],num:[b.left,b.right],txt:[t.left,t.right,t.top,t.bottom],border:st.borderTopWidth,shadow:st.boxShadow}})}''')
     check(len(data)==4 and all(x['card'][1]<=w+1 and x['txt'][0]>=x['num'][1] and x['txt'][1]<=x['card'][1] and x['txt'][3]<=x['card'][3] and x['border']=='0px' and x['shadow']=='none' for x in data),f'landing rule overlap {w} {lang}: {data}')
     for a in range(len(data)):
      for b in range(a+1,len(data)):
       A=data[a]['card'];B_=data[b]['card'];check(not(max(A[0],B_[0])<min(A[1],B_[1])-1 and max(A[2],B_[2])<min(A[3],B_[3])-1),f'overlap cards {w} {lang}')
  check(not errors,f+' JS errors '+str(errors))
  print('PASS',f,': 6 viewport widths, single menu, BM/EN, footer flow, OG metadata',flush=True);page.close()
 browser.close()
