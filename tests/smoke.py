"""Browser smoke test. Positions are injected only for targeted mechanic tests."""
from pathlib import Path
import os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=Path(__file__).resolve().parents[1]))
Thread(target=server.serve_forever, daemon=True).start()
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    options = {'headless': True}
    if os.getenv('CHROMIUM_PATH'):
        options['executable_path'] = os.environ['CHROMIUM_PATH']
    browser = p.chromium.launch(**options)
    page = browser.new_page(viewport={'width': 1200, 'height': 850})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(f'http://127.0.0.1:{server.server_port}/index.html?test=1')
    page.click('#start')
    page.wait_for_timeout(200)
    assert page.evaluate('__game.state') == 'play'
    page.keyboard.down('ArrowRight')
    page.wait_for_timeout(340)
    page.keyboard.up('ArrowRight')
    assert page.evaluate('__game.player.x') > 145
    page.keyboard.down('Space')
    page.wait_for_timeout(220)
    assert page.evaluate('__game.player.y') < 350
    page.keyboard.up('Space')
    page.keyboard.press('KeyP')
    assert page.evaluate('__game.state') == 'pause'
    page.click('#start')
    # Collect crystal, activate checkpoint, die and respawn.
    page.evaluate('''() => {let g=__game,c=g.world.crystals[0]; Object.assign(g.player,{x:c.x,y:c.y,vx:0,vy:0});g.step(1)}''')
    assert page.evaluate('__game.gems') > 0
    page.evaluate('''() => {let g=__game;Object.assign(g.player,{x:g.world.flag+10,y:408,vx:0,vy:0});g.step(1)}''')
    assert page.evaluate('__game.checkpoint')
    page.evaluate('''() => {__game.player.y=700;__game.step(1)}''')
    assert page.evaluate('__game.state') == 'dead'
    page.click('#start')
    assert page.evaluate('__game.player.x') > 1400
    for level in (0,1):
        page.evaluate('''i=>{let g=__game;g.load(i);g.player.x=g.world.length-80;g.step(1)}''',level)
        assert page.evaluate('__game.level') == level+1
    # Invulnerable boss rejects hits; recovery phase accepts sword hits.
    page.evaluate('''() => {let g=__game,b=g.world.boss;g.player.x=b.x-60;g.player.y=408;g.player.face=1;b.active=true;b.mode='charge';b.timer=10;g.down('KeyX');g.step(1);g.up('KeyX')}''')
    assert page.evaluate('__game.world.boss.hp') == 8
    page.evaluate('''() => {let g=__game,b=g.world.boss;for(let i=0;i<8;i++){b.mode='recover';b.timer=3;b.inv=0;Object.assign(g.player,{x:b.x-60,y:408,vx:0,vy:0,face:1,cool:0});g.down('KeyX');g.step(1);g.up('KeyX')}}''')
    assert page.evaluate('__game.world.boss.dead')
    page.evaluate('''() => {let g=__game;g.player.x=g.world.length-80;g.step(1)}''')
    assert page.evaluate('__game.state') == 'win'
    assert not errors, errors
    print('PASS: start, run, jump, pause, collect, checkpoint, death, respawn, level transitions, boss damage gating, boss defeat, victory; no page errors.')
    browser.close()
