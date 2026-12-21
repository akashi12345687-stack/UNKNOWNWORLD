"""Run from the repository root with Playwright and system Chromium."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or ('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None))
    p = browser.new_page(viewport={'width':360,'height':760}, has_touch=True, is_mobile=True)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('dialog', lambda dialog: dialog.accept())
    p.set_default_timeout(4500)
    p.route('**/*', lambda r: r.fulfill(path=str(Path('www') / r.request.url.split('https://localhost/')[1]))
            if r.request.url.startswith('https://localhost/') else r.abort())
    p.add_init_script("""window.Capacitor={Plugins:{App:{
      addListener:(event,cb)=>window[event]=cb,minimizeApp:()=>window.minimized=true
    }}}""")
    p.goto('https://localhost/index.html')
    js = p.evaluate
    version = json.loads(Path('package.json').read_text())['version'].removesuffix('.0')
    assert 'Ver.'+version in p.locator('#titleScreen').inner_text()
    p.locator('#titleScreen button').last.tap()
    p.get_by_text('街道を歩く',exact=True).first.tap()
    print('map',js('[page,region31,pos31]'),errors)
    svg = p.locator('.field44')
    def tap(x,y):
        box = svg.bounding_box()
        p.touchscreen.tap(box['x']+box['width']*(x+.5)/7,box['y']+box['height']*(y+.5)/7)
    def finish():
        p.wait_for_function("!document.querySelector('.legend57 button')")
        assert not errors, errors
    assert p.locator('.range57 rect').count()==44
    tap(0,0)
    assert js('pos31')==[3,3]
    tap(1,1)
    assert js("document.getAnimations().length")>0
    tap(6,6)
    js("step31(1,0)")
    finish()
    assert js('[pos31,steps33,trail45]')==[[1,1],4,[[2,1],[3,1]]],js('[pos31,steps33,trail45]')
    p.locator('.pad button').nth(2).tap()
    assert 'wind:0' in js('found31')
    js("document.querySelector('.field44').scrollIntoView()")
    tap(1,5)
    finish()
    p.get_by_text('工房に入る',exact=True).tap()
    assert js('page')=='workshop54'
    js('backButton()')
    assert js('page')=='explore31'
    tap(6,0)  # blocked
    tap(5,1)
    js('backButton()')
    stopped=js('pos31')
    p.wait_for_timeout(350)
    assert js('pos31')==stopped and js('page')=='explore31'
    p.keyboard.press('Escape')
    assert js('page')=='home'
    p.locator('nav button').last.tap()
    assert 'Ver.'+version in p.locator('#view').inner_text()
    if os.getenv('UW_GAME_SCREENSHOT'):
        shot = browser.new_page(viewport={'width':390,'height':825}, has_touch=True, is_mobile=True)
        shot.route('**/*', lambda r: r.fulfill(path=str(Path('www') / r.request.url.split('https://localhost/')[1]))
                   if r.request.url.startswith('https://localhost/') else r.abort())
        shot.goto('https://localhost/index.html')
        shot.locator('#titleScreen button').last.tap()
        shot.get_by_text('街道を歩く',exact=True).first.tap()
        shot.locator('.field44').wait_for()
        shot.evaluate('document.fonts.ready')
        shot.screenshot(path=os.environ['UW_GAME_SCREENSHOT'], full_page=True, animations='disabled')
        shot.close()
    print('touch, discovery, followers, cancel, workshop, back OK')
    for region in js('Object.keys(terrain32)'):
        js("id=>{s.travel09.visited=Object.keys(terrain32);s.travel09.current=id;show('explore31')}",region)
        assert js('region31')==region
        assert js("document.querySelectorAll('.range57 rect').length===49-terrain32[region31].length")
    js("s.travel09.current='water';render();pos31=[1,1];render();steps33=0;window.trace=[];const draw=render;render=()=>{draw();trace.push([...pos31])}")
    tap(1,3)
    finish()
    assert js('[steps33,pos31]')==[6,[1,3]],js('[steps33,pos31]')
    assert js('trace.every(([x,y])=>!blocked32(region31,x,y))')
    p.keyboard.press('ArrowLeft')
    finish()
    assert js('pos31')==[0,3]
    for width in [320,390,600]:
        p.set_viewport_size({'width':width,'height':740})
        assert js('document.documentElement.scrollWidth<=innerWidth'),width
    print('6 maps, water detour, keyboard, mobile widths OK')
    js("localStorage.setItem('unknown-world-v01',JSON.stringify({xp:12,crystal:2,entries:[],done:[]}))")
    p.reload()
    js('start(false);complete(0);complete(0)')
    p.reload()
    assert js('[s.xp,s.crystal,s.done]')==[32,3,[0]]
    with p.expect_download() as d:
        js('backup()')
    data=json.loads(d.value.path().read_text())
    js('complete(1)')
    js('async d=>await restore({files:[new File([JSON.stringify(d)],"save.json")]})',data)
    p.reload()
    actual=js('s')
    assert all(actual[k]==v for k,v in data.items())
    assets=list(json.load(open('asset-manifest.json')))
    assert len(assets)==46
    assert js("""async paths=>{const ctx=new AudioContext();return (await Promise.all(paths.map(async u=>{
        if(u.endsWith('.mp3'))return (await ctx.decodeAudioData(await (await fetch(u)).arrayBuffer())).duration>0;
        let i=new Image();i.src=u;await i.decode();return i.width>0
    }))).every(Boolean)}""",assets)
    assert not errors,errors
    print('legacy save, reward, restore and 46 assets OK')
    browser.close()

if __name__=='__main__':
    with sync_playwright() as playwright:
        run(playwright)
