# Egenkomponerte løkker, spilt inn med FluidR3-instrumenter
import mido,subprocess,numpy as np,soundfile as sf,os,sys
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';TP=480
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def pc(s):
  v=N[s[0]];return v+s[1:].count('#')-s[1:].count('b')
def chord(c):
  r=c.rstrip('m7');q=c[len(r):];b=pc(r);t=[0,3,7] if q.startswith('m') else [0,4,7]
  if q.endswith('7'):t=t+[10]
  return b,t
class Song:
  def __init__(s,bpm):s.bpm=bpm;s.ev=[];s.ch={}
  def inst(s,c,prog,vol=90,pan=64,rev=50,cho=0):s.ch[c]=(prog,vol,pan,rev,cho)
  def n(s,c,t,d,p,v):s.ev+=[(t,1,c,p,v),(t+d,0,c,p,0)]
  def render(s,name,bars,sw=0,gain=.55):
    L=bars*4;m=mido.MidiFile(ticks_per_beat=TP);tr=mido.MidiTrack();m.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(s.bpm)))
    for c,(p,v,pan,r,co) in s.ch.items():
      if c!=9:tr.append(mido.Message('program_change',channel=c,program=p))
      for k,x in((7,v),(10,pan),(91,r),(93,co)):tr.append(mido.Message('control_change',channel=c,control=k,value=x))
    E=[]
    for rep in range(3):
      for(t,on,c,p,v)in s.ev:
        b=t%1
        if sw and abs(b-.5)<.01:t+=sw
        E.append((t+rep*L,on,c,p,v))
    E.sort(key=lambda e:(e[0],e[1]));last=0
    for t,on,c,p,v in E:
      k=int(round(t*TP));tr.append(mido.Message('note_on' if on else 'note_off',channel=c,note=int(p),velocity=int(min(127,v)),time=max(0,k-last)));last=max(last,k)
    m.save('t.mid');subprocess.run(['fluidsynth','-ni','-q','-g',str(gain),'-r','44100','-o','synth.reverb.room-size=0.55','-o','synth.reverb.level=0.5','-F','t.wav',SF,'t.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    x,r=sf.read('t.wav',dtype='float32');l=round(L*60/s.bpm*r)/r;n=round(l*r);a=int((L*60/s.bpm-.0)*r);F=int(.09*r);c=x[a:a+n].copy();w=np.linspace(0,1,F)[:,None];c[-F:]=c[-F:]*np.cos(w*np.pi/2)+x[a-F:a]*np.sin(w*np.pi/2)
    c=c*(.5/np.sqrt((c**2).mean())/4.2);pk=np.abs(c).max();c=np.tanh(c*1.0) if pk>.85 else c;c=c*min(1,.85/np.abs(c).max());y=np.concatenate([c[-int(.1*r):],c,c[:int(.35*r)]]);sf.write('o.wav',y,r)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','o.wav','-ar','44100','-b:a','96k',f'../dist/m_{name}.mp3'],check=True)
    print(name,round(l,3),'peak',round(float(np.abs(y).max()),2),os.path.getsize(f'../dist/m_{name}.mp3')//1000,'kB');return l
def mel(s,c,txt,oct=5,vel=86,leg=.92):
  # 'C5:1' tone:slag, '-:1' pause
  t=0
  for q in txt.split():
    a,d=q.split(':');d=float(d)
    if a!='-':
      o=int(a[-1]);s.n(c,t,d*leg,12*(o+1)+pc(a[:-1]),vel+(6 if t%4==0 else 0)+(3 if t%1==0 else -4))
    t+=d
  return t
def comp(s,ch,style,cs,bs,vc=52,vb=78):
  for i,c in enumerate(ch):
    b,t=chord(c);T=i*4;bp=36+b if b<8 else 24+b;ps=sorted(((60+b+x-55)%12)+55 for x in t)
    if style=='polka':
      s.n(bs,T,.9,bp,vb);s.n(bs,T+2,.9,bp+(7 if bp<41 else -5),vb-6)
      for u in(1,3):[s.n(cs,T+u,.4,p,vc)for p in ps]
    if style=='arp':
      s.n(bs,T,1.9,bp,vb);s.n(bs,T+2,1.4,bp,vb-8);s.n(bs,T+3.5,.45,bp+7,vb-14)
      q=ps+[ps[0]+12];[s.n(cs,T+k*.5,.6,q[[0,1,2,3,2,1,2,1][k]],vc+(5 if k%4==0 else 0))for k in range(8)]
    if style=='pop':
      for u,d in((0,1.2),(1.5,.4),(2,1.2),(3.5,.4)):s.n(bs,T+u,d,bp if u<3 else bp+7,vb-(0 if u%1==0 else 8))
      for u in(.5,1.5,2.5,3.5):[s.n(cs,T+u,.3,p,vc)for p in ps]
    if style=='pad':[s.n(cs,T,3.95,p,vc)for p in ps];s.n(bs,T,3.8,bp,vb)
def pad(s,ch,c,v=38):
  for i,q in enumerate(ch):
    b,t=chord(q);[s.n(c,i*4,3.98,((60+b+x-52)%12)+52,v)for x in t]
def dr(s,bars,kit):
  for b in range(bars):
    T=b*4
    if kit=='soft':   # triangel, tamburin og treklosser, ingen skarpe cymbaler
      s.n(9,T,.2,36,58);s.n(9,T+2,.2,36,48)
      for u in(1,3):s.n(9,T+u,.2,76,38)
      for u in range(8):s.n(9,T+u*.5,.1,70,24+(8 if u%2 else 0))
    if kit=='beat':
      for u in(0,2,2.5):s.n(9,T+u,.2,36,84 if u!=2.5 else 60)
      for u in(1,3):s.n(9,T+u,.2,39,52);s.n(9,T+u,.2,38,46)
      for u in range(8):s.n(9,T+u*.5,.1,42,30+(9 if u%2 else 0))
      if b%8==7:[s.n(9,T+3+k*.25,.2,p,66)for k,p in enumerate((48,48,45,43))]
D={}
if 'only' not in sys.argv:
  # KART: varm og lekende, marimba + fløyte + strykere
  s=Song(106);s.inst(0,12,104,58,60);s.inst(1,73,74,74,70);s.inst(2,24,72,44,50);s.inst(3,32,92,64,30);s.inst(4,48,50,70,80);s.inst(9,0,72,64,40)
  c='C Am F G C Am F G Am Em F C Dm F G G'.split();A='G4:.5 C5:.5 E5:1 D5:.5 C5:.5 G4:1 A4:.5 C5:.5 E5:1 D5:1 C5:1 A4:.5 C5:.5 F5:1 E5:.5 D5:.5 C5:1 D5:1.5 E5:.5 D5:2 '
  mel(s,0,A+'G4:.5 C5:.5 E5:1 D5:.5 C5:.5 G4:1 A4:.5 C5:.5 E5:1 G5:1 E5:1 F5:.5 E5:.5 D5:1 C5:.5 D5:.5 E5:1 D5:1.5 B4:.5 C5:2 A5:1 G5:.5 E5:.5 C5:1 E5:1 G5:1 F5:.5 E5:.5 B4:2 A4:.5 C5:.5 F5:1 A5:1 F5:1 G5:1.5 E5:.5 C5:2 D5:.5 F5:.5 A5:1 F5:1 D5:1 C5:.5 F5:.5 A5:1 G5:1 F5:1 G5:1 D5:1 B4:1 D5:1 G5:3 -:1',vel=92)
  mel(s,1,'-:32 E5:2 C5:2 B4:2 G4:2 A4:2 C5:2 E5:4 F5:2 D5:2 A4:2 C5:2 B4:4 D5:4',vel=66);comp(s,c,'arp',2,3);pad(s,c,4);dr(s,16,'soft');D['map']=s.render('map',16,.09)
  # ROM: rolig, spilledåse + pizzicato
  s=Song(92);s.inst(0,10,92,70,80);s.inst(1,45,88,48,50);s.inst(2,4,62,56,50,20);s.inst(3,32,84,64,30);s.inst(4,71,66,80,70);s.inst(9,0,56,64,40)
  c='F Dm Bb C F Dm Gm C'.split()+'Bb F Gm Dm Bb C F C'.split()
  mel(s,0,'C5:1 A4:.5 C5:.5 F5:1 C5:1 D5:1 A4:.5 D5:.5 F5:2 D5:.5 F5:.5 Bb5:1 A5:1 F5:1 G5:2 E5:1 C5:1 C5:1 A4:.5 C5:.5 F5:1 A5:1 G5:.5 F5:.5 D5:1 A4:2 Bb4:.5 D5:.5 G5:1 F5:1 D5:1 E5:2 C5:2 D5:1 F5:1 Bb5:2 A5:1 F5:1 C5:2 Bb4:.5 D5:.5 G5:1 A5:.5 G5:.5 D5:1 F5:2 A4:2 D5:1 F5:1 Bb5:1 A5:1 G5:1 E5:1 C5:1 E5:1 F5:3 -:1 G5:2 E5:2',vel=80)
  mel(s,4,'-:32 F4:2 D4:2 C4:4 D4:2 G4:2 F4:4 F4:2 D4:2 E4:2 G4:2 A4:4 G4:4',vel=62)
  comp(s,c,'polka',1,3,60,74);pad(s,c,2,34);dr(s,16,'soft');D['bag']=s.render('bag',16,.1)
  # LØP: fart, banjo/fiolin/trekkspill
  s=Song(144);s.inst(0,21,80,72,50);s.inst(1,105,74,46,40);s.inst(2,25,72,84,40);s.inst(3,33,92,64,20);s.inst(4,72,76,58,60);s.inst(9,0,84,64,30)
  c='G G C D G Em C D C G Am Em C G D D'.split()
  mel(s,0,'G4:.5 B4:.5 D5:1 D5:.5 E5:.5 D5:1 B4:.5 D5:.5 G5:1 F#5:.5 E5:.5 D5:1 E5:.5 G5:.5 E5:1 C5:.5 E5:.5 C5:1 D5:.5 E5:.5 F#5:.5 E5:.5 D5:2 G4:.5 B4:.5 D5:1 D5:.5 E5:.5 D5:1 G5:.5 F#5:.5 E5:1 B4:.5 E5:.5 G5:1 E5:.5 G5:.5 E5:1 C5:1 E5:1 D5:1 F#5:1 A5:2 G5:1.5 E5:.5 C5:1 E5:1 D5:1.5 B4:.5 G4:2 A4:.5 C5:.5 E5:1 C5:1 A4:1 B4:.5 E5:.5 G5:1 E5:2 E5:.5 G5:.5 E5:1 C5:.5 D5:.5 E5:1 D5:.5 G5:.5 B5:1 G5:1 D5:1 A5:1 F#5:1 D5:1 F#5:1 A5:.5 G5:.5 F#5:.5 E5:.5 D5:2',vel=84,leg=.8)
  mel(s,4,'-:32 G5:4 B5:4 C6:4 B5:4 G5:4 B5:4 A5:8',vel=54)
  comp(s,c,'arp',1,3,62,84)
  for i,q in enumerate(c):
    b,t=chord(q);[s.n(2,i*4+u,.35,((60+b+x-55)%12)+55,58)for u in(1,3)for x in t]
  dr(s,16,'beat');D['run']=s.render('run',16)
  # SNIKE: gjemsel, bom og hukommelse. Pizzicato, fagott, klarinett
  s=Song(100);s.inst(0,71,86,56,60);s.inst(1,45,94,76,60);s.inst(2,70,88,50,40);s.inst(3,45,90,64,40);s.inst(4,11,66,84,80);s.inst(9,0,60,64,40)
  c='Dm Dm Gm A7 Dm Bb Gm A7 F C Gm Dm Bb F A7 Dm'.split()
  mel(s,0,'D5:.5 -:.5 F5:.5 -:.5 A5:1 F5:1 E5:.5 F5:.5 E5:.5 D5:.5 A4:2 G4:.5 Bb4:.5 D5:1 G5:1 D5:1 C#5:.5 E5:.5 A5:1 G5:1 E5:1 F5:.5 -:.5 D5:.5 -:.5 A4:1 D5:1 F5:.5 G5:.5 F5:.5 D5:.5 Bb4:2 G4:.5 Bb4:.5 D5:.5 G5:.5 F5:1 D5:1 E5:1 C#5:1 A4:2 A5:1 F5:1 C5:1 F5:1 G5:1 E5:1 C5:2 Bb4:.5 D5:.5 G5:1 F5:.5 E5:.5 D5:1 F5:1 A4:1 D5:2 D5:.5 F5:.5 Bb5:1 A5:1 G5:1 A5:1 F5:1 C5:2 E5:.5 G5:.5 A5:1 C#5:1 E5:1 D5:1 -:1 D5:.5 -:1.5',vel=80,leg=.7)
  for i,q in enumerate(c):
    b,t=chord(q);p=48+b if b<6 else 36+b;[s.n(2,i*4+u,.4,p+k,76)for u,k in((0,0),(1,7),(2,0),(3,7 if i%2 else 5))]
    [s.n(1,i*4+u,.3,((60+b+x-57)%12)+57,58)for u in(1.5,3.5)for x in t]
    if i%4==3:[s.n(4,i*4+2+k*.5,.8,72+((b+t[k%3])%12),52)for k in range(4)]
  for b in range(16):[s.n(9,b*4+u,.1,76+(u%2>0),40)for u in(0,1.5,3)]
  D['sneak']=s.render('sneak',16,.1)
  # SVEVE: trampoline, svingtau, tårn. Vibrafon, harpe, strykere
  s=Song(120);s.inst(0,11,104,60,70);s.inst(1,46,82,80,70);s.inst(2,48,62,60,90);s.inst(3,33,88,64,30);s.inst(4,73,76,70,80);s.inst(9,0,76,64,40)
  c='D Bm G A D Bm G A G A F#m Bm G D Em A'.split()
  mel(s,0,'D5:1 F#5:.5 A5:.5 D6:1 A5:1 B5:1 F#5:.5 B5:.5 A5:1 F#5:1 G5:1 B5:.5 G5:.5 D5:1 G5:1 A5:1.5 E5:.5 C#5:1 E5:1 D5:1 F#5:.5 A5:.5 D6:1 E6:1 D6:1 B5:.5 F#5:.5 B5:2 B5:1 G5:.5 B5:.5 D6:1 B5:1 C#6:1 A5:1 E5:2 G5:1 B5:1 D6:1 B5:1 C#6:1.5 B5:.5 A5:2 A5:1 F#5:1 C#5:1 F#5:1 B5:1 D6:1 B5:2 G5:.5 A5:.5 B5:1 D6:1 G5:1 F#5:.5 G5:.5 A5:1 D5:2 G5:1 E5:1 B4:1 E5:1 C#5:.5 E5:.5 A5:1 E6:2',vel=88)
  mel(s,4,'-:32 B4:4 C#5:4 C#5:4 D5:4 B4:4 A4:4 B4:4 C#5:4',vel=58);comp(s,c,'arp',1,3,62,80);pad(s,c,2,46);dr(s,16,'beat');D['fly']=s.render('fly',16)
  # OPPVISNING: festlig, messing
  s=Song(124);s.inst(0,56,70,56,50);s.inst(1,61,66,76,50);s.inst(2,0,72,46,40);s.inst(3,33,92,64,20);s.inst(4,48,58,64,80);s.inst(5,9,60,80,60);s.inst(9,0,86,64,30)
  c='Bb Gm Eb F Bb Gm Eb F Eb F Dm Gm Eb Bb Cm F'.split()
  m='F5:1.5 D5:.5 Bb4:1 D5:1 G5:1 F5:.5 D5:.5 Bb4:2 G4:.5 Bb4:.5 Eb5:1 D5:.5 C5:.5 Bb4:1 C5:1 A4:.5 C5:.5 F5:2 F5:1.5 D5:.5 Bb4:1 D5:1 G5:1 A5:.5 G5:.5 D5:2 Eb5:.5 G5:.5 Bb5:1 G5:1 Eb5:1 F5:1 A5:1 C6:2 G5:1.5 Eb5:.5 Bb4:1 Eb5:1 A5:1.5 F5:.5 C5:2 F5:1 D5:1 A4:1 D5:1 G5:1 Bb5:1 G5:2 Eb5:.5 F5:.5 G5:1 Bb5:1 G5:1 F5:1.5 D5:.5 Bb4:2 C5:1 Eb5:1 G5:1 Eb5:1 F5:.5 F5:.5 A5:1 C6:2'
  mel(s,0,m,vel=80,leg=.75);mel(s,5,m,vel=62);comp(s,c,'pop',2,3,60,84);pad(s,c,4,44)
  for i,q in enumerate(c):
    if i%2:b,t=chord(q);[s.n(1,i*4+u,.35,((60+b+x-55)%12)+55,64)for u in(2.5,3)for x in t]
  dr(s,16,'beat');D['show']=s.render('show',16)
  import json;json.dump(D,open('loops.json','w'))
