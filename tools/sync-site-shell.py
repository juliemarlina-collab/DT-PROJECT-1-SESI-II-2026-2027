#!/usr/bin/env python3
"""Synchronize SMART DT STUDIO's student-facing shell. No learning content or storage code is modified.
Run from repository root: python tools/sync-site-shell.py .
"""
from pathlib import Path
from html import escape, unescape
import re,sys
ROOT=Path(sys.argv[1] if len(sys.argv)>1 else '.').resolve()
BASE='https://juliemarlina-collab.github.io/DT-PROJECT-1-SESI-II-2026-2027/'
ASSET='assets/img/branding/'
VERSION='4.9.0-shell.1'
NAV=[('index.html','Utama','Home',''),('panduan.html','Panduan','Guide',''),('fasa-1-empati.html','Empati','Empathise','1'),('fasa-2-definisi.html','Definisi','Define','2'),('fasa-3-idea.html','Idea','Ideate','3'),('fasa-4-prototaip.html','Prototaip','Prototype','4'),('fasa-5-uji.html','Uji','Test','5'),('ringkasan.html','Ringkasan','Summary','')]
PAGES=[x[0] for x in NAV]+['daftar.html','pretest.html','posttest.html','portfolio.html']
def T(ms,en):return f'<span lang="ms">{escape(ms)}</span><span lang="en">{escape(en)}</span>'
def header(page):
    links=''.join(f'<a href="{url}"'+(' aria-current="page"' if page==url else '')+'>'+ (f'<span class="dt-nav-num" aria-hidden="true">{n}</span>' if n else '')+T(ms,en)+'</a>' for url,ms,en,n in NAV)
    group_current=' aria-current="page"' if page=='daftar.html' else ''
    return ('<header class="hd dt-shell" data-shell-version="'+VERSION+'"><div class="wrap dt-shell-wrap">'
      '<a class="logo dt-shell-logo" href="index.html" aria-label="SMART DT STUDIO · Home">DT<i>.</i></a>'
      '<nav class="nav dt-shell-nav" id="dt-global-nav" aria-label="Navigasi utama / Main navigation">'+links+'</nav>'
      '<div class="hd-r dt-shell-controls"><a class="gchip" id="gchip" href="daftar.html"'+group_current+'>Daftar kumpulan</a>'
      '<span class="prog">'+T('Siap','Done')+' <b>0</b>/5</span>'
      '<div class="lang" role="group" aria-label="Bahasa / Language"><button type="button" data-l="ms" aria-pressed="true">BM</button><button type="button" data-l="en" aria-pressed="false">EN</button></div>'
      '<button type="button" class="dt-shell-menu" aria-label="Menu" aria-controls="dt-global-nav" aria-expanded="false"><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span class="dt-menu-text">Menu</span></button></div></div></header>')
def footer():
    return ('<footer class="ft dt-shell-footer" data-shell-version="'+VERSION+'"><div class="wrap ftg dt-footer-grid">'
      '<div class="dt-footer-brand"><a class="dt-footer-logo" href="index.html" aria-label="SMART DT STUDIO · Home">DT<i>.</i></a><div><strong>SMART DT STUDIO</strong><p>DEE40202 · JKE Project 1</p><p>Politeknik Port Dickson</p></div></div>'
      '<div class="dt-footer-links"><strong>'+T('Pautan pantas','Quick links')+'</strong><nav aria-label="Pautan footer / Footer links"><a href="index.html">'+T('Utama','Home')+'</a><a href="panduan.html">'+T('Panduan','Guide')+'</a><a href="ringkasan.html">'+T('Ringkasan','Summary')+'</a></nav></div>'
      '<div class="ftt dt-footer-trainers"><small>'+T('Tenaga pengajar','Trainers')+'</small><ul><li><b>Puan Razimah</b> · JKE</li><li><b>Madam Julie</b> · JPA</li><li><b>Encik Hazree</b> · JKE</li><li><b>Madam Anne</b> · JKA</li></ul></div>'
      '<div class="dt-footer-credit">Created by Madam Julie Marlina (JPA) · Politeknik Port Dickson</div></div></footer>')
def shell(s,page):
    if len(re.findall(r'<header\b[^>]*class="hd(?:\s[^"]*)?"[^>]*>',s))!=1 or len(re.findall(r'<footer\b[^>]*class="ft(?:\s[^"]*)?"[^>]*>',s))!=1:
        raise ValueError(f'{page}: expected exactly one existing header and footer; not overwriting')
    s=re.sub(r'<header\b[^>]*class="hd(?:\s[^"]*)?"[^>]*>.*?</header>',lambda _:header(page),s,count=1,flags=re.S)
    s=re.sub(r'<footer\b[^>]*class="ft(?:\s[^"]*)?"[^>]*>.*?</footer>',lambda _:footer(),s,count=1,flags=re.S)
    # Scope shared styles; preserve all existing body classes and attributes.
    def body(m):
        a=m.group(1);c=re.search(r'\bclass="([^"]*)"',a)
        if c:
            classes=c.group(1).split();classes=list(dict.fromkeys(classes+['dt-site-v490']+(['dt-landing-v490'] if page=='index.html' else [])));a=a[:c.start(1)]+' '.join(classes)+a[c.end(1):]
        else:a+=' class="dt-site-v490'+(' dt-landing-v490' if page=='index.html' else '')+'"'
        return '<body'+a+'>'
    s=re.sub(r'<body\b([^>]*)>',body,s,count=1)
    h,bodypart=s.split('</head>',1)
    h=re.sub(r'\n?<!-- Shared DT\. brand and static social-preview metadata -->.*?<!-- End shared site shell metadata -->\n?', '', h, flags=re.S)
    h=re.sub(r'<meta\b[^>]*(?:property|name)=["\'](?:og:[^"\']+|twitter:[^"\']+)["\'][^>]*>','',h,flags=re.I)
    h=re.sub(r'<link\b[^>]*rel=["\'](?:icon|apple-touch-icon|shortcut icon|canonical)["\'][^>]*>','',h,flags=re.I)
    h=re.sub(r'<!-- Tukar kepada URL penuh selepas deploy[^>]*-->','',h)
    h=re.sub(r'<link\b[^>]*href="\./css/site-shell-v490\.css[^\"]*"[^>]*>','',h)
    h=re.sub(r'<script\b[^>]*src="\./js/core/site-shell-v490\.js[^\"]*"[^>]*>\s*</script>','',h)
    title=unescape(re.search(r'<title>(.*?)</title>',h,re.S).group(1));desc_m=re.search(r'<meta name="description" content="([^"]*)"',h)
    desc=unescape(desc_m.group(1)) if desc_m else 'SMART DT STUDIO · DEE40202 Project 1 · Politeknik Port Dickson.'
    if page=='panduan.html':
        desc='Direktori pembelajaran SMART DT STUDIO — semua fasa, aktiviti dan sumber Project 1.'
        h=re.sub(r'(<meta name="description" content=")[^"]*',lambda m:m.group(1)+escape(desc,quote=True),h,count=1)
    url=BASE+('' if page=='index.html' else page); image=BASE+ASSET+'og-dt-v490.jpg'; title=title.replace(' · DT Studio',' · SMART DT STUDIO')
    props={'og:type':'website','og:site_name':'SMART DT STUDIO','og:title':title,'og:description':desc,'og:url':url,'og:image':image,'og:image:secure_url':image,'og:image:type':'image/jpeg','og:image:width':'1200','og:image:height':'630','og:image:alt':'DT. SMART DT STUDIO — Design Thinking in one day.'}
    tw={'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':desc,'twitter:image':image,'twitter:image:alt':props['og:image:alt']}
    h+='\n<!-- Shared DT. brand and static social-preview metadata -->\n'+''.join(f'<meta property="{k}" content="{escape(v,quote=True)}">\n' for k,v in props.items())+''.join(f'<meta name="{k}" content="{escape(v,quote=True)}">\n' for k,v in tw.items())+f'<link rel="canonical" href="{url}">\n<link rel="icon" type="image/svg+xml" href="./{ASSET}dt-logo-v490.svg">\n<link rel="icon" type="image/png" sizes="192x192" href="./{ASSET}dt-icon-192.png">\n<link rel="apple-touch-icon" href="./{ASSET}dt-icon-192.png">\n<link rel="stylesheet" href="./css/site-shell-v490.css?v={VERSION}">\n<script src="./js/core/site-shell-v490.js?v={VERSION}" defer></script>\n<!-- End shared site shell metadata -->\n'
    s=h+'</head>'+bodypart
    if page=='index.html':s=s.replace('Bagaimana perasaan anda pagi ini?','Bagaimana perasaan anda hari ini?').replace('How are you feeling this morning?','How are you feeling today?')
    return s
if __name__=='__main__':
    for name in PAGES:
        p=ROOT/name; old=p.read_text(encoding='utf-8'); new=shell(old,name)
        if old!=new: p.write_text(new,encoding='utf-8'); print('Updated',name)
        else: print('Already synchronized',name)
