import sys;sys.argv.append('only')
exec(open('mus.py').read())
import json
s=Song(66);s.inst(0,10,100,64,90);s.inst(1,46,74,84,80);s.inst(2,48,56,50,100);s.inst(3,32,62,64,40);s.inst(4,73,54,76,90)
c='F Dm Bb C F Am Bb C Dm Am Bb F Gm Dm C F'.split()
t=mel(s,0,'A5:1.5 G5:.5 F5:2 D5:1 F5:1 A5:2 Bb5:1.5 A5:.5 G5:1 F5:1 G5:3 -:1 A5:1.5 G5:.5 F5:1 C5:1 E5:1 A5:1 C6:2 Bb5:1 A5:1 G5:1 F5:1 E5:3 -:1 D5:1.5 E5:.5 F5:1 A5:1 G5:1 E5:1 C5:2 D5:1 F5:1 Bb5:2 A5:3 -:1 G5:1.5 A5:.5 Bb5:1 G5:1 A5:1 F5:1 D5:2 E5:1 G5:1 F5:1 E5:1 F5:3 -:1',vel=72)
assert t==64,t
mel(s,4,'-:32 A4:4 C5:4 D5:4 C5:4 Bb4:4 A4:4 G4:4 A4:4',vel=50)
comp(s,c,'arp',1,3,46,56);pad(s,c,2,40);l=s.render('sleep',16)
j=json.load(open('loops.json'));j['sleep']=l;json.dump(j,open('loops.json','w'))
