"""Build the multi-page claude.ai preview into ./preview-out.
Usage: hugo --source . --config hugo.toml,preview.toml --destination preview-out --minify && python3 -I scripts/build-preview.py preview-out
Rewrites links of built pages to .html, points unbuilt pages at soon.html."""
import re,sys,os
D=sys.argv[1]; os.chdir(D)
pages=[os.path.join(r,f)[2:] for r,_,fs in os.walk('.') for f in fs if f.endswith('.html')]
built={p[:-5] for p in pages}
for p in pages:
  pre='../'*p.count('/') or './'
  h=open(p).read()
  for b in sorted(built,key=len,reverse=True): h=re.sub(r'(?<=/)'+re.escape(b)+r'/(?=[ >"\'])', b+'.html', h)
  h=re.sub(r'href=(\.\.?/)+(?=[ >])',lambda m:'href='+pre+'index.html',h)
  h=re.sub(r'href=(\.\.?/[\w/-]*/)(?=[ >])','href='+pre+'soon.html',h)
  open(p,'w').write(h)
h=open('index.html').read()
h=re.sub(r'<main id=main>.*</main>','<main id=main><section class=pagehead><div class=wrap><h1>Coming soon</h1></div></section><section><div class=wrap><p>This page is not built yet.</p><p><a class=btn href=./index.html>Back to home</a></p></div></section></main>',h,flags=re.S)
open('soon.html','w').write(h)
