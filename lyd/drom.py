import sys;sys.argv.append('only')
exec(open('mus.py').read())
import json
j=json.load(open('loops.json'))
# drømmemusikk
s=Song(92);s.inst(0,8,104,72,100);s.inst(1,46,78,48,90);s.inst(2,89,50,64,100);s.inst(3,32,74,64,40);s.inst(4,78,58,84,100);s.inst(5,11,60,40,90)
c='Eb Cm Ab Bb Gm Cm Ab Bb Cm Gm Ab Eb Fm Bb Ab Bb'.split()
t=mel(s,0,'Bb5:1 G5:.5 Bb5:.5 Eb6:2 D6:1 C6:.5 G5:.5 C6:2 C6:1 Ab5:.5 C6:.5 Eb6:1 C6:1 Bb5:1 F5:1 D5:2 Bb5:1 D6:.5 Bb5:.5 G5:2 G5:1 C6:.5 D6:.5 Eb6:2 C6:1.5 Bb5:.5 Ab5:1 C6:1 Bb5:3 -:1 Eb6:1 D6:.5 C6:.5 G5:2 Bb5:1 G5:.5 D5:.5 G5:2 Ab5:1 C6:1 Eb6:1 C6:1 Bb5:1 G5:1 Eb5:2 F5:.5 Ab5:.5 C6:1 Ab5:1 F5:1 D5:1 F5:1 Bb5:2 C6:1 Eb6:1 Ab5:1 C6:1 D6:1 Bb5:2 -:1',vel=80);assert t==64,t
mel(s,4,'-:32 Eb5:4 D5:4 C5:4 Eb5:4 F5:4 D5:4 Eb5:4 F5:4',vel=54);comp(s,c,'arp',1,3,56,64);pad(s,c,2,48)
for i,q in enumerate(c):
  if i%2:b,t=chord(q);[s.n(5,i*4+2+k*.5,.9,72+((b+t[k%3])%12),46)for k in range(4)]
j['dream']=s.render('dream',16)
# dyreorkester: seks spor i takt
bpm=112;c='C Am F G C Am Dm G'.split()
def one(name,prog,vol,f,ch=0):
  s=Song(bpm);s.inst(ch,prog,vol,64,46);f(s);j[name]=s.render(name,8)
def tuba(s):
  for i,q in enumerate(c):
    b,_=chord(q);p=36+b if b<8 else 24+b
    for u,k,d in((0,0,.8),(1.5,0,.4),(2,7 if p<41 else -5,.8),(3,0,.5),(3.5,2 if i%2==0 else -1,.4)):s.n(0,i*4+u,d,p+k,92)
def drum(s):
  for b in range(8):
    T=b*4
    for u in(0,2,2.5):s.n(9,T+u,.2,36,100 if u!=2.5 else 76)
    for u in(1,3):s.n(9,T+u,.2,38,66)
    for u in range(8):s.n(9,T+u*.5,.1,70,40+(14 if u%2 else 0))
    if b%4==3:[s.n(9,T+3+k*.25,.2,p,80)for k,p in enumerate((50,48,45,43))]
def fio(s):
  for i,q in enumerate(c):
    b,t=chord(q);n=[((60+b+x-60)%12)+60 for x in t];n.sort()
    for u in(.5,1.5,2.5,3.5):[s.n(0,i*4+u,.35,x,74)for x in n]
def tru(s):mel(s,0,'-:2 G4:.5 G4:.5 A4:.5 -:.5 -:2 E4:.5 E4:.5 G4:.5 -:.5 -:2 F4:.5 A4:.5 C5:.5 -:.5 B4:1 G4:.5 B4:.5 D5:1 -:1 -:2 G4:.5 G4:.5 A4:.5 -:.5 -:2 C5:.5 B4:.5 A4:.5 -:.5 -:2 D5:.5 C5:.5 A4:.5 -:.5 G4:.5 A4:.5 B4:.5 D5:.5 G5:1 -:1',vel=92,leg=.7)
def xyl(s):
  for i,q in enumerate(c):
    b,t=chord(q);n=sorted(((72+b+x-70)%12)+70 for x in t);n=n+[n[0]+12]
    for k in range(8):s.n(0,i*4+k*.5,.4,n[[0,2,1,2,3,2,1,2][k]],84+(8 if k%4==0 else 0))
def flo(s):mel(s,0,'G5:1 E5:.5 G5:.5 C6:1 G5:1 A5:1 E5:.5 A5:.5 C6:1 A5:1 A5:.5 C6:.5 F6:1 E6:.5 D6:.5 C6:1 D6:1.5 B5:.5 G5:2 G5:1 E5:.5 G5:.5 C6:1 E6:1 E6:1 C6:.5 B5:.5 A5:2 D6:1 A5:.5 D6:.5 F6:1 D6:1 E6:.5 D6:.5 B5:1 C6:2',vel=88)
one('o0',58,110,tuba);one('o1',0,110,drum,9);one('o2',45,110,fio);one('o3',56,100,tru);one('o4',13,110,xyl);one('o5',73,105,flo)
json.dump(j,open('loops.json','w'))
