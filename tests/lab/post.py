import os,re,shutil,sys
PRE='lab-k7q3x9'; src='out/site'; dst=f'root/{PRE}'
shutil.rmtree('root',ignore_errors=True); os.makedirs(dst+'/assets'); os.makedirs(dst+'/images')
for f in os.listdir('images'): shutil.copy('images/'+f,dst+'/images/'+f)
for f in os.listdir(src):
    if not f.endswith('.html') or f=='404.html': continue
    h=open(f'{src}/{f}',encoding='utf-8').read()
    h=re.sub(r'(href|src|content|action)="/(?!/)',lambda m:f'{m.group(1)}="/{PRE}/',h)
    h=re.sub(r'(srcset)="/(?!/)',lambda m:f'srcset="/{PRE}/',h)
    h=h.replace('url(/',f'url(/{PRE}/')
    h=re.sub(r'<meta name="robots"[^>]*>','',h)
    h=h.replace('<head>','<head>\n<meta name="robots" content="noindex, nofollow, noarchive">',1)
    h=re.sub(r'<link rel="canonical"[^>]*>\s*','',h)
    open(f'{dst}/{f}','w',encoding='utf-8').write(h)
css=open(f'{src}/assets/bd.css',encoding='utf-8').read().replace('url(/',f'url(/{PRE}/').replace('url("/',f'url("/{PRE}/')
open(f'{dst}/assets/bd.css','w',encoding='utf-8').write(css)
js=open(f'{src}/assets/bd.js',encoding='utf-8').read()
n=[]
def rep(a,b):
    global js
    n.append((a[:40],js.count(a))); js=js.replace(a,b)
rep('l.href = "/" + x.s;',f'l.href = "/{PRE}/" + x.s;')
rep('history.pushState({ bdly: 1 }, "", "/" + slugOf(F));',f'history.pushState({{ bdly: 1 }}, "", "/{PRE}/" + slugOf(F));')
rep('return p.slug ? "/" + p.slug : "/";',f'return p.slug ? "/{PRE}/" + p.slug : "/{PRE}/";')
rep('slug = String(slug || "").replace(/^\\/+|\\/+$/g, "").replace(/\\.html$/, "");',f'slug = String(slug || "").replace(/^\\/+|\\/+$/g, "").replace(/^{PRE}\\/?/, "").replace(/\\.html$/, "");')
open(f'{dst}/assets/bd.js','w',encoding='utf-8').write(js); print(n)
print(sorted(os.listdir(dst)))
