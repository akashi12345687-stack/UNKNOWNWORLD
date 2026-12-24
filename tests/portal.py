"""Exercise the Pages subpath, synthetic saves and invalid-save protection."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

base = 'https://localhost/UNKNOWNWORLD/'
root = Path('dist').resolve()
version = json.loads(Path('releases.json').read_text())[0]['version']
def respond(route):
    url = route.request.url
    if not url.startswith(base):
        return route.abort()
    path = (root/url[len(base):]).resolve()
    assert path.is_relative_to(root)
    if path.is_dir():
        path = path/'index.html'
    route.fulfill(path=str(path))

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or
                                 ('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None))
    p = browser.new_page(is_mobile=True,has_touch=True,offline=True)
    errors = []
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('dialog',lambda d: d.accept())
    p.route('**/*',respond)
    p.emulate_media(reduced_motion='reduce')
    p.goto(base)
    for width in [320,390,1024]:
        p.set_viewport_size({'width':width,'height':825})
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
    assert version in p.locator('article b').first.inner_text()
    assert p.locator('#build a').count()==1
    assert '配布停止中' in p.locator('#build').inner_text()
    p.set_viewport_size({'width':390,'height':825})
    if os.getenv('UW_SCREENSHOT'):
        p.screenshot(path=os.environ['UW_SCREENSHOT'],full_page=True)
    p.locator('.play').tap()
    p.wait_for_url(base+'play/novel-stage.html')
    p.set_viewport_size({'width':844,'height':390})
    p.locator('#novel-start').tap()
    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
    p.wait_for_function("document.querySelector('#uw-background').naturalWidth > 0")
    p.wait_for_function("['cast-beetle','cast-mio'].every(id => !document.getElementById(id).hidden)")
    p.locator('#next').click()
    p.locator('#save').click()
    novel_save = p.evaluate("localStorage.getItem('uw.novel.prototype.v1')")
    assert json.loads(novel_save)['id'] == 'square'
    p.reload()
    p.locator('#novel-continue').tap()
    assert p.evaluate('state.id') == 'square'
    p.locator('#save-transfer-open').tap()
    assert json.loads(p.locator('#save-transfer-text').input_value())['id'] == 'square'
    p.locator('#save-transfer-close').tap()
    p.locator('#music-toggle').tap()
    p.wait_for_function("document.getElementById('music-toggle').textContent === '音楽 ON'")
    p.locator('#music-toggle').tap()
    while p.evaluate('state.id') != 'snow_end':
        choice = p.locator('#choices button').first
        if choice.count():
            choice.tap()
        else:
            p.locator('#next').tap()
    assert p.locator('#chapter-end').is_visible()
    p.locator('#knowledge').tap()
    assert '守護晶の観察' in p.locator('#field-content').inner_text()
    p.locator('#field-close').tap()
    p.locator('#revisit').tap()
    assert '鐘守イリス' in p.locator('#field-content').inner_text()
    p.locator('#field-close').tap()
    screenshot = os.getenv('UW_NOVEL_SCREENSHOT')
    if screenshot:
        p.screenshot(path=screenshot, full_page=True)
    p.get_by_role('link', name='旧RPG版を開く').click()
    p.wait_for_url(base+'play/index.html')
    assert version in p.title()
    save = dict(xp=32,crystal=3,done=[0],entries=[],found35=['wind:0','water:1'],
                clues37=['wind:0'],travel09=dict(current='water',visited=['wind','water'],finished=[]))
    p.evaluate("d=>localStorage.setItem('unknown-world-v01',JSON.stringify(d))",save)
    p.reload()
    assert not p.evaluate('loadWarning09')
    p.evaluate('start(false);show("explore31");step31(1,0);show("home");save()')
    p.reload()
    actual = p.evaluate('s')
    assert all(actual[k]==v for k,v in save.items())
    p.evaluate("localStorage.setItem('unknown-world-v01','{bad')")
    p.reload()
    assert p.evaluate("!!loadWarning09 && !save() && localStorage.getItem('unknown-world-v01')==='{bad'")
    assert p.evaluate("localStorage.getItem('uw.novel.prototype.v1')") == novel_save
    assert not errors,errors
    browser.close()
    print('Mobile portal, offline subpath, regional discoveries, corrupt-save protection OK')
