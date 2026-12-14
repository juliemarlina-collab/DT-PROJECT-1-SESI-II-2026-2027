"""Run against the existing full GitHub repository after applying Stage 2 FIXED."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, parse_qs
import sys
root=Path(sys.argv[1] if len(sys.argv)>1 else '.').resolve()
PAGES=['fasa-1-empati.html','fasa-2-definisi.html','fasa-3-idea.html','fasa-4-prototaip.html','fasa-5-uji.html']
IDS=[['a1','a2','a3','a4','a5','a6','a7','a8','a9'],['d1','d2','d3','d4','d5','d6'],['i1','i5','i2','i6','i7','i3','i8','i4'],['p1','p2','p3','p4'],['t1','t2','t3','t4']]
class Scan(HTMLParser):
 def __init__(self):super().__init__();self.ids=set();self.activities=[];self.scripts=[];self.styles=[];self.links=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.add(a['id'])
  if 'em-activity' in a.get('class','').split():self.activities.append(a.get('id'))
  if tag=='script' and a.get('src','').startswith('./'):self.scripts.append(urlsplit(a['src']).path)
  if tag=='link' and 'stylesheet' in a.get('rel','').split() and a.get('href','').startswith('./'):self.styles.append(urlsplit(a['href']).path)
  if tag=='a' and a.get('href'):self.links.append(a['href'])
def scan(name):
 s=Scan();s.feed((root/name).read_text(encoding='utf-8'));return s
pages={}
for f,ids in zip(PAGES,IDS):
 s=scan(f);pages[f]=s
 assert s.activities==ids, f'{f}: unexpected activity IDs {s.activities}'
 assert len(s.scripts)==len(set(s.scripts)), f'{f}: duplicate local scripts'
 assert s.scripts.index('./js/fasa/preview.js')<s.scripts.index('./js/fasa/hab3-v490.js'), f'{f}: preview order'
 for dep in s.scripts+s.styles:assert (root/dep).is_file(),f'{f}: missing dependency {dep}'
 print('PASS',f,'activity IDs and all local JS/CSS dependencies')
links=[]
for href in scan('panduan.html').links:
 u=urlsplit(href);q=parse_qs(u.query)
 if u.path in pages and 'activity' in q:
  assert q['activity'][0] in pages[u.path].ids,href;links.append(href)
assert len(set(links))>=36,'Expected all 31 activity and 5 review targets'
print('PASS',len(set(links)),'unique phase activity/review links')
