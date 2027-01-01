import base64,http.server,threading,functools
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='/home/claude/turn'));threading.Thread(target=sv.serve_forever,daemon=True).start()
U=f'http://127.0.0.1:{sv.server_port}'
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();pg.on('pageerror',lambda e:print(e));pg.goto(U+'/art/r.html');pg.wait_for_function('window.__art')
  def R(n,js):
    open(f'/home/claude/turn/art/{n}.png','wb').write(base64.b64decode(pg.evaluate(js).split(',')[1]))
  R('ida_icon',"__art('i',1400,1400,{pose:'star',ry:.0,rz:-.07,y:1.12,d:4.6,fov:19,eyes:'open',mouth:'open',p:{hz:.08,lo:2.35,ro:2.35}})")
  R('ida_hel',"__art('i',1400,1400,{pose:'star',rz:-.05,y:.78,d:5.4,fov:25,mouth:'open'})")
  R('ida_hand',"__art('i',1400,1400,{pose:'hand',y:.95,d:5.4,fov:26,eyes:'happy',mouth:'open'})")
  R('ida_spagat',"__art('i',1400,1400,{pose:'split',y:.75,d:5.4,fov:24,eyes:'happy',mouth:'open',p:{lo:2.3,ro:2.3}})")
  R('stjerne',"(()=>{return __art('i',1000,1000,{star:2.2,sz:0,sy:50.0,y:50,d:5,fov:26,sr:-.12})})()")
  b.close()
