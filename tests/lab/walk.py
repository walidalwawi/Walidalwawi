import asyncio,subprocess,time
from playwright.async_api import async_playwright
PRE='lab-k7q3x9'
async def run():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for vp,(w,h,m) in {'d':(1280,800,False),'p':(402,780,True)}.items():
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=m,has_touch=m,device_scale_factor=1)
            pg=await ctx.new_page(); bad=[]; errs=[]
            pg.on('response',lambda r: bad.append((r.status,r.url)) if r.status>=400 and '127.0.0.1' in r.url else None)
            pg.on('pageerror',lambda e:errs.append(str(e)[:160]))
            await pg.goto(f'http://127.0.0.1:8803/{PRE}/'); await pg.wait_for_timeout(2000); await pg.screenshot(path=f'w_{vp}_1home.png')
            async def open_(slug,name,wait=1300):
                ok=await pg.evaluate("(h)=>window.bdLayerOpen&&window.bdLayerOpen(h)",f'/{PRE}/{slug}'); await pg.wait_for_timeout(wait); await pg.screenshot(path=f'w_{vp}_{name}.png'); print(vp,name,ok,await pg.evaluate("location.pathname"))
            await open_('thin-tracing','2post'); await open_('sheet-page','3sheetpage'); await open_('card-page','4card'); await open_('solid-sheet','5solid'); await open_('plain-page','6plain'); await open_('page','7menu'); await open_('','8home')
            print(vp,'bad',bad[:6],'errs',errs[:4])
            pg2=await ctx.new_page(); await pg2.goto(f'http://127.0.0.1:8803/{PRE}/card-page'); await pg2.wait_for_timeout(1800); await pg2.screenshot(path=f'w_{vp}_9direct_card.png')
            await ctx.close()
        await b.close()
subprocess.Popen(['python3','/home/claude/audit/serve.py','/home/claude/lab/root','8803'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
asyncio.run(run())
