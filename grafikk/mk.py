import http.server,threading,functools,subprocess,os
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='.'));threading.Thread(target=sv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{sv.server_port}/'
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':1600,'height':1100})
  pg.goto(U+'ikon.html');pg.wait_for_load_state('networkidle')
  for k,c in(('any','r'),('full',''),('mask','m')):
    pg.evaluate(f"document.querySelector('#i').className='{c}'");pg.locator('#i').screenshot(path=f'i_{k}.png',omit_background=True)
  pg.goto(U+'logo.html');pg.wait_for_load_state('networkidle');pg.wait_for_timeout(300);pg.locator('#l').screenshot(path='logo.png',omit_background=True);b.close()
