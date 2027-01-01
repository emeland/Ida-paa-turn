# lydeffekter med ekte instrumenter + myke toner, i én fil
import mido,subprocess,numpy as np,soundfile as sf,json
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';r=44100
def fl(notes,dur,rev=40,trim=None):
  m=mido.MidiFile(ticks_per_beat=1000);t=mido.MidiTrack();m.tracks.append(t);t.append(mido.MetaMessage('set_tempo',tempo=1000000));P={}
  E=[]
  for pr,ti,d,p,v in notes:
    if pr=='d':c=9
    else:
      if pr not in P:P[pr]=[x for x in range(16) if x!=9][len(P)];t.append(mido.Message('program_change',channel=P[pr],program=pr));t.append(mido.Message('control_change',channel=P[pr],control=91,value=rev))
      c=P[pr]
    E+=[(ti,1,c,p,v),(ti+d,0,c,p,0)]
  E.sort(key=lambda e:(e[0],e[1]));l=0
  for ti,on,c,p,v in E:k=int(ti*1000);t.append(mido.Message('note_on'if on else'note_off',channel=c,note=p,velocity=v,time=k-l));l=k
  m.save('s.mid');subprocess.run(['fluidsynth','-ni','-q','-g','.8','-r','44100','-F','s.wav',SF,'s.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  x,_=sf.read('s.wav',dtype='float32');x=x.mean(1);n=int(dur*r);x=np.pad(x,(0,max(0,n-len(x))))[:n];f=int(min(.12,dur/3)*r);x[-f:]*=np.linspace(1,0,f);return x
def gl(f0,f1,d,v=1,h=.15,cur=1):
  t=np.arange(int(d*r))/r;f=f0*(f1/f0)**((t/d)**cur);p=2*np.pi*np.cumsum(f)/r;e=np.minimum(1,t/.008)*np.exp(-t/d*3.2)*np.minimum(1,(d-t)/.02);return((np.sin(p)+h*np.sin(2*p))*e*v).astype('float32')
def wind(d,lo,hi,v=1):
  n=int(d*r);x=np.random.default_rng(2).normal(size=n);X=np.fft.rfft(x);f=np.fft.rfftfreq(n,1/r);X*=np.exp(-((np.log(f+1)-np.log((lo*hi)**.5))/.45)**2);y=np.fft.irfft(X,n);y/=np.abs(y).max();return(y*np.sin(np.linspace(0,np.pi,n))**2*v).astype('float32')
def mix(*a):
  n=max(len(x)+int(o*r)for x,o in a);y=np.zeros(n,'float32')
  for x,o in a:k=int(o*r);y[k:k+len(x)]+=x
  return y
S={'tap':fl([(12,0,.1,79,80)],.25),'pop':mix((gl(420,900,.11,.8),0),(fl([(12,0,.1,84,70)],.25),0)),
'good':fl([(11,0,.4,72,90),(11,.09,.4,76,90),(11,.18,.6,79,96),(9,.18,.6,91,60)],.95),'bad':fl([(71,0,.16,62,74),(71,.18,.3,57,70)],.6),
'boing':mix((gl(170,420,.36,.9,.25,.6),0),(fl([(45,0,.2,55,90)],.4),0)),'super':mix((gl(190,760,.45,.7,.25,.7),0),(fl([(9,.05,.4,84,84),(9,.12,.4,88,84),(9,.19,.6,91,90)],.95),0)),
'jump':gl(300,640,.2,.7,.2,.7),'land':fl([('d',0,.2,43,74)],.35),'step':fl([('d',0,.1,77,30)],.14),'whoosh':wind(.42,350,1100,.5),
'splash':mix((wind(.4,500,1500,.4),0),(gl(700,300,.12,.5),0),(gl(900,420,.1,.4),.09),(gl(620,260,.12,.35),.17)),'bonk':fl([('d',0,.2,77,110),(13,0,.2,55,90)],.4),
'wobble':mix((gl(330,260,.18,.6),0),(gl(260,330,.18,.6),.17),(gl(330,250,.22,.5),.34)),'door':fl([('d',0,.1,76,84),('d',.13,.1,77,84)],.4),
'clap':fl([(126,0,2.4,60,100),(126,0,2.4,67,80)],2.6),'flip':fl([('d',0,.1,76,60),(108,0,.2,76,70)],.3),
'fan':fl([(56,0,.13,67,88),(56,.15,.13,72,90),(56,.3,.13,76,92),(56,.45,.28,79,98),(56,.78,.13,76,92),(56,.94,1.1,84,104),(61,.45,.28,72,80),(61,.94,1.1,76,84),(61,.94,1.1,67,80),(9,.94,1.0,96,70),('d',.94,.4,49,60),(47,.94,.6,48,90)],2.4),
'baa':mix((gl(330,300,.38,.5,.6),0),(gl(345,290,.38,.4,.5),.02)),'magic':fl([(9,i*.055,.5,[79,84,88,91,96,100][i],70)for i in range(6)]+[(46,i*.055,.4,[67,72,76,79,84,88][i],60)for i in range(6)],1.1),'grow':mix((gl(260,780,.26,.7,.2,.8),0),(fl([(108,.16,.2,84,90)],.45),0)),'mach':mix((fl([('d',i*.11,.1,[76,77,75][i%3],80)for i in range(9)],1.1),0),(gl(180,520,.9,.35,.3),0)),'quack':mix((gl(420,300,.13,.6,.7),0),(gl(400,280,.15,.6,.7),.17)),'whistle':gl(420,1250,.75,.5,.1,.8),'boom':mix((gl(95,42,.7,.9,.3),0),(wind(.8,110,300,.55),0),(fl([(116,0,.5,41,80)],.9),0),(fl([(9,.12,.3,91,46),(9,.2,.3,96,42),(9,.3,.3,88,40),(9,.42,.3,98,34)],1.2),0)),'bub':mix((gl(500,1300,.08,.7,.1),0),(gl(1300,900,.05,.3),.05)),'pins':fl([('d',0,.1,76,110),('d',.04,.1,77,100),('d',.09,.1,76,90),('d',.13,.1,75,90),('d',.2,.1,77,70),('d',.29,.1,76,55)],.6),'roll':wind(1.1,90,260,.6),'sizz':wind(.5,900,2200,.35),'giggle':mix(*[(gl(620+90*(i%2),820+60*(i%2),.09,.5,.3),i*.11)for i in range(5)]),'thud':mix((fl([('d',0,.2,41,100),(116,0,.3,45,70)],.5),0),(wind(.25,150,400,.3),0)),'swing':wind(.6,250,700,.4)}
for i,p in enumerate([72,74,76,79,81,84,86,88,91,93]):S[f'star{i}']=fl([(9,0,.3,p,84),(8,0,.4,p+12,50)],.55)
y=[np.zeros(int(.1*r),'float32')];I={};pos=len(y[0])
for k,x in S.items():
  x=x/np.abs(x).max()*({'step':.18,'whoosh':.35,'swing':.3,'clap':.34,'fan':.85,'land':.5,'tap':.5,'splash':.55,'sizz':.12,'roll':.4,'boom':.6,'whistle':.25}.get(k,.7));g=np.zeros(int(.12*r),'float32');I[k]=[round(pos/r,4),round(len(x)/r,4)];y+=[x,g];pos+=len(x)+len(g)
sf.write('sfx.wav',np.concatenate(y),r);subprocess.run('ffmpeg -y -loglevel error -i sfx.wav -ac 1 -b:a 96k ../dist/sfx.mp3',shell=True,check=True);json.dump({'sfx':I,'loops':json.load(open('loops.json'))},open('../sound.json','w'));print(len(I),pos/r)
