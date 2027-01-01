import {T,mat,texMat,M,ball,box,cyl,cap,tor,lathe,tex,bake,damp,lerp,cl,R,starShape,goldMat,star3} from './core.js';
const hex=c=>'#'+c.toString(16).padStart(6,'0');
function face(o,eyes,mouth){return tex(512,512,(g)=>{
 const E=(x)=>{g.save();g.translate(x,238);const s=x<256?-1:1;
  if(eyes==='open'||eyes==='wide'){const h=eyes==='wide'?56:49,w=eyes==='wide'?36:33;g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,w+5,h+4,0,0,7);g.fill();
   const q=g.createLinearGradient(0,-h,0,h);q.addColorStop(0,'#1d1420');q.addColorStop(.5,o.iris||'#3b2316');q.addColorStop(1,o.iris2||'#8a5630');g.fillStyle=q;g.beginPath();g.ellipse(-s*2,2,w,h-1,0,0,7);g.fill();
   g.fillStyle='#150d18';g.beginPath();g.ellipse(-s*2,0,w*.55,h*.55,0,0,7);g.fill();
   g.fillStyle='#fff';g.beginPath();g.ellipse(-s*2-9,-h*.42,12,15,.3,0,7);g.fill();g.globalAlpha=.75;g.beginPath();g.ellipse(-s*2+12,h*.42,6,8,0,0,7);g.fill();g.globalAlpha=1;
   g.strokeStyle='#2a1820';g.lineCap='round';g.lineWidth=9;g.beginPath();g.ellipse(0,0,w+5,h+4,0,Math.PI*1.12,Math.PI*1.88);g.stroke();
   if(o.lash){g.lineWidth=7;g.beginPath();g.moveTo(s*(w-2),-h*.55);g.lineTo(s*(w+18),-h*.85);g.moveTo(s*(w+3),-h*.25);g.lineTo(s*(w+21),-h*.4);g.stroke()}}
  else{g.strokeStyle='#2a1820';g.lineCap='round';g.lineWidth=13;g.beginPath();if(eyes==='happy')g.arc(0,16,34,Math.PI*1.12,Math.PI*1.88);else g.arc(0,-18,36,Math.PI*.18,Math.PI*.82);g.stroke()}
  g.strokeStyle=hex(o.brow||o.hair);g.lineWidth=o.browW||11;g.lineCap='round';const by=eyes==='wide'?-92:-78;g.beginPath();g.moveTo(-26,by+(s>0?0:7));g.quadraticCurveTo(0,by-13,26,by+(s>0?7:0));g.stroke();g.restore()};
 E(162);E(350);
 for(const x of[96,416]){const q=g.createRadialGradient(x,322,4,x,322,48);q.addColorStop(0,'rgba(255,95,95,.62)');q.addColorStop(1,'rgba(255,95,95,0)');g.fillStyle=q;g.fillRect(x-50,270,100,104)}
 g.lineCap='round';g.lineJoin='round';g.translate(256,350);
 if(mouth==='smile'){g.strokeStyle='#8c2f33';g.lineWidth=11;g.beginPath();g.arc(0,-34,48,Math.PI*.2,Math.PI*.8);g.stroke()}
 else if(mouth==='flat'){g.strokeStyle='#8c2f33';g.lineWidth=11;g.beginPath();g.moveTo(-24,6);g.quadraticCurveTo(-8,-6,4,5);g.quadraticCurveTo(14,14,26,4);g.stroke()}
 else{const [w,h]=mouth==='o'?[21,26]:mouth==='shout'?[52,58]:[48,40];g.beginPath();if(mouth==='o')g.ellipse(0,8,w,h,0,0,7);else{g.moveTo(-w,-12);g.quadraticCurveTo(0,-26+(mouth==='shout'?-12:10),w,-12);g.bezierCurveTo(w,h,w*.4,h+14,0,h+14);g.bezierCurveTo(-w*.4,h+14,-w,h,-w,-12)}g.closePath();g.fillStyle='#7d1f2b';g.fill();g.save();g.clip();if(mouth!=='o'){g.fillStyle='#fff';g.fillRect(-w,-34,w*2,mouth==='shout'?26:27)}g.fillStyle='#ff7d86';g.beginPath();g.ellipse(0,h+12,w*.7,h*.5,0,0,7);g.fill();g.restore();g.strokeStyle='#5d1520';g.lineWidth=5;g.stroke()}
})}
export const P0={y:0,rx:0,ry:0,rz:0,tx:0,hx:0,hy:0,hz:0,lo:.22,lf:0,le:.15,ro:.22,rf:0,re:.15,as:1,llf:0,llo:.04,lk:0,rlf:0,rlo:.04,rk:0};
export const POSE={
 star:{y:.12,lo:2.2,ro:2.2,le:0,re:0,llo:.75,rlo:.75},
 hand:{y:.62,rz:Math.PI,lo:2.72,ro:2.72,le:0,re:0,as:1.62,llo:.3,rlo:.3,hx:-.1},
 split:{y:-.37,lo:1.75,ro:1.75,le:0,re:0,llo:1.5,rlo:1.5},
 spin:{lo:2.75,ro:2.75,le:.5,re:.5,rlo:.55,rlf:.75,rk:1.75},
 proud:{lo:2.55,ro:2.55,le:.1,re:.1,hx:-.12,tx:-.08},tuck:{lf:1.3,rf:1.3,le:1.1,re:1.1,llf:2,rlf:2,lk:2.1,rk:2.1,tx:.3},
 hip:{lo:.75,ro:.75,le:0,re:0,hz:.08}};
export function person(o){
 const a=!!o.adult,H=o.leg||(a?.86:.5),TH=o.torso||(a?.66:.42),W=o.w||(a?1.25:1),hr=o.hr||(a?.37:.385),AL=a?.62:.4;
 const root=new T.Group(),body=new T.Group(),tor_=new T.Group(),head=new T.Group();root.add(body);body.position.y=H;body.add(tor_);
 const c=o,j={};
 // overkropp
 const w=.2*W;lathe(c.skirt?[[.001,-.1],[w*1.05,-.08],[w*1.5,-.12],[w*1.2,.05],[w*.92,TH*.45],[w*.9,TH*.75],[w*.55,TH*.98],[.001,TH]]:[[.001,-.13],[w*.8,-.11],[w*1.06,.02],[w*1.03,TH*.35],[w*.95,TH*.7],[w*.6,TH*.97],[.001,TH]],c.top,0,0,0,{p:tor_,s:[1,1,.84]});
 if(c.pants&&!c.skirt)lathe([[.001,-.16],[w*.85,-.13],[w*1.1,-.02],[w*1.09,.06],[w*1.0,.075]],c.pants,0,0,0,{p:tor_,s:[1,1,.86]});
 if(c.star){const s=star3(.42,tor_);s.position.set(0,TH*.55,w*.86);s.rotation.x=-.12;s.scale.z=.2}
 if(c.stripe)tor(w*.99,.022,c.stripe,0,TH*.28,0,{p:tor_,r:[Math.PI/2,0,0],s:[1,.86,1.6]});
 if(c.collar)tor(w*.62,.04,c.collar,0,TH*.93,0,{p:tor_,r:[Math.PI/2,0,0]});
 if(c.zip)box(.025,TH*.75,.03,0xffffff,0,TH*.42,w*.86,{p:tor_,r:[-.09,0,0],rad:.01});
 if(c.apron){box(w*1.5,TH*.95,.05,c.apron,0,TH*.22,w*.86,{p:tor_,rad:.05});box(w*.9,TH*.4,.05,c.apron,0,TH*.66,w*.82,{p:tor_,rad:.04,r:[-.1,0,0]})}
 if(c.whistle){tor(w*.66,.013,0xffc21a,0,TH*.86,.02,{p:tor_,r:[1.15,0,0]});ball(.05,0xffc21a,0,TH*.62,w*.95,{p:tor_})}
 const medal=new T.Group();tor(w*.68,.02,0xe23b4e,0,TH*.84,.03,{p:medal,r:[1.05,0,0]});M(cyl(.135,.135,.045,goldMat,0,0,0).geometry,goldMat,0,TH*.42,w*1.3,{p:medal,r:[1.45,0,0]});medal.visible=false;tor_.add(medal);
 // armer
 for(const[k,s]of[['l',1],['r',-1]]){const sh=new T.Group(),el=new T.Group();sh.position.set(s*w*.86,TH*.82,0);const r=.068*W,L=AL/2;ball(r*1.12,c.sleeve??c.top,0,0,0,{p:sh});cap(r,L*.8,c.sleeve??c.top,0,-L*.5,0,{p:sh});el.position.y=-L;const fs=c.shortSleeve?c.skin:(c.sleeve??c.top);cap(r*.92,L*.72,fs,0,-L*.45,0,{p:el});if(!c.shortSleeve)tor(r*.86,.018,c.cuff??c.sleeve??c.top,0,-L*.86,0,{p:el,r:[Math.PI/2,0,0]});
  const hd=new T.Group();ball(r*1.22,c.glove??c.skin,0,-L*1.12,0,{p:hd,s:[.95,1.05,.8]});ball(r*.5,c.glove??c.skin,-s*r*.9,-L*1.02,r*.5,{p:hd});const mt=new T.Group();ball(r*1.5,0xe23b4e,0,-L*1.14,0,{p:mt});ball(r*.65,0xe23b4e,-s*r*1.2,-L*1.02,r*.5,{p:mt});mt.visible=false;el.add(hd,mt);sh.add(el);tor_.add(sh);j[k+'s']=sh;j[k+'e']=el;j[k+'m']=mt;bake(sh,true);bake(el,true);bake(hd);bake(mt)}
 // bein
 for(const[k,s]of[['l',1],['r',-1]]){const hp=new T.Group(),kn=new T.Group();hp.position.set(s*w*.5,-.03,0);const r=.088*W*(a?.92:1),L=(H-.03)/2;const pc=c.pants??c.skin;ball(r*1.08,pc,0,0,0,{p:hp});cap(r,L*.75,pc,0,-L*.5,0,{p:hp});kn.position.y=-L;cap(r*.86,L*.72,c.bareShin?c.skin:pc,0,-L*.42,0,{p:kn});
  const sh=c.shoes??c.skin;ball(r*1.25,sh,0,-L+.055,.045,{p:kn,s:[.86,.66,1.45]});if(c.shoes){box(r*2.1,.045,r*3.5,0xffffff,0,-L+.022,.045,{p:kn,rad:.022});tor(r*.88,.026,c.shoes,0,-L+.12,0,{p:kn,r:[Math.PI/2,0,0]})}hp.add(kn);body.add(hp);j[k+'h']=hp;j[k+'k']=kn;bake(hp,true);bake(kn,true)}
 // hode
 head.position.y=TH*.95;tor_.add(head);const hc=new T.Group();hc.position.y=hr*.93;head.add(hc);
 const st=new T.Group();hc.add(st);cyl(.075*W,.085*W,.14,c.skin,0,-hr*.98,0,{p:st});
 ball(hr,c.skin,0,0,0,{p:st,s:[1.07,.97,1]});ball(hr*.62,c.skin,0,-hr*.34,hr*.3,{p:st,s:[1.32,.92,1.02]});
 for(const s of[1,-1])ball(hr*.2,c.skin,s*hr*1.06,-hr*.12,0,{p:st,s:[.6,1,.8]});
 ball(hr*.105,c.skin,0,-hr*.13,hr*1.04,{p:st,s:[1.15,.9,.9]});
 const hm=c.hair,hs=(r,x,y,z,s,rr)=>ball(r*hr,hm,x*hr,y*hr,z*hr,{p:st,s,r:rr});
 const dome=(k,tilt,len,sx=1.07)=>M(new T.SphereGeometry(hr*k,30,20,0,Math.PI*2,0,len),hm,0,.012,-.01,{p:st,r:[tilt,0,0],s:[sx,1,1.02]});
 if(c.style==='buns'){dome(1.075,-.62,1.72,1.09);for(const s of[1,-1]){hs(.44,s*.78,.86,-.18);hs(.2,s*.96,1.08,-.05);tor(hr*.27,hr*.1,c.tie||0xff4f8b,s*.64*hr,.7*hr,-.14*hr,{p:st,r:[Math.PI/2.6,s*.65,0]});hs(.17,s*1.0,.05,.42,[.55,1.75,.7],[0,0,s*.1])}
  hs(.42,-.42,.66,.7,[1.15,.52,.5],[.5,0,.5]);hs(.44,.3,.7,.72,[1.25,.5,.5],[.5,0,-.4]);hs(.26,-.02,.62,.88,[.9,.6,.4],[.4,0,.3])}
 if(c.style==='bob'){dome(1.09,-.55,1.75,1.1);hs(.95,0,-.25,-.32,[1.12,1.02,.8]);for(const s of[1,-1]){hs(.4,s*.98,-.3,.1,[.62,1.85,.95],[0,0,s*-.06]);hs(.2,s*.96,-.92,.2,[1,.8,1])}hs(.5,-.42,.68,.62,[1.25,.5,.55],[.5,0,.5]);hs(.5,.42,.7,.6,[1.2,.45,.55],[.5,0,-.5])}
 if(c.style==='short'){dome(1.07,-.5,1.5,1.09);hs(.5,-.3,.82,.55,[1.2,.55,.6],[.3,.2,.25]);hs(.48,.35,.85,.5,[1.2,.55,.6],[.3,0,-.3]);hs(.32,0,1.02,.32,[1.3,.6,.9]);for(const s of[1,-1])hs(.2,s*1.02,.12,.18,[.45,1.5,.9])}
 if(c.style==='pony'){dome(1.07,-.6,1.7,1.09);hs(.38,0,.62,-1.15);hs(.33,0,.1,-1.3,[.9,1.7,.8]);tor(hr*.2,hr*.08,c.tie||0x3ec6ff,0,.62*hr,-.93*hr,{p:st});hs(.42,-.35,.7,.68,[1.3,.5,.5],[.5,0,.45]);hs(.42,.4,.7,.66,[1.2,.5,.5],[.5,0,-.45])}
 if(c.beard){const bm=c.beard;for(let i=0;i<9;i++){const t=(i/8-.5)*2.5;ball(hr*(.27-.03*Math.abs(t)),bm,Math.sin(t)*hr*.98,-hr*(.8-.2*t*t),Math.cos(t)*hr*.8,{p:st})}for(const s of[1,-1])ball(hr*.13,bm,s*hr*.15,-hr*.245,hr*1.03,{p:st,s:[1.35,.5,.5],r:[0,0,-s*.25]})}
 if(c.glasses){for(const s of[1,-1])tor(hr*.27,hr*.032,c.glasses,s*hr*.4,.06*hr,hr*1.03,{p:st,r:[0,s*.38,0]});cap(hr*.028,hr*.12,c.glasses,0,.08*hr,hr*1.12,{p:st,r:[0,0,Math.PI/2]})}
 if(c.cap){dome&&M(new T.SphereGeometry(hr*1.13,28,16,0,7,0,1.4),c.cap,0,hr*.1,0,{p:st,r:[-.2,0,0],s:[1.07,1,1.04]});ball(hr*.6,c.cap,0,hr*.42,hr*.95,{p:st,s:[1.2,.14,.85],r:[.15,0,0]})}
 bake(st);
 const hat=new T.Group();M(new T.SphereGeometry(hr*1.17,28,16,0,7,0,1.45),0x2fa8e8,0,hr*.12,-.02,{p:hat,r:[-.28,0,0],s:[1.09,1,1.05]});tor(hr*1.12,hr*.13,0xffffff,0,hr*.24,hr*.02,{p:hat,r:[Math.PI/2-.28,0,0],s:[1.09,1.05,1]});ball(hr*.3,0xffffff,0,hr*1.36,-hr*.36,{p:hat});bake(hat);hat.visible=false;hc.add(hat);
 const fm=texMat(null,{transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2,rim0:1,depthWrite:false});const fc={};
 const fg=new T.SphereGeometry(hr*1.022,28,20,Math.PI/2-.95,1.9,.82,1.6);const fmesh=new T.Mesh(fg,fm);fmesh.scale.set(1.07,.97,1.03);fmesh.position.z=.004;fmesh.receiveShadow=true;hc.add(fmesh);
 const setF=(e,m)=>{const k=e+m;if(me.fk===k)return;me.fk=k;fm.map=fc[k]||(fc[k]=face(c,e,m));fm.needsUpdate=!fm._i;fm._i=1};
 bake(tor_,true);bake(medal);
 const me={root,body,head,tor:tor_,j,hat,medal,p:{...P0},goal:{...P0},eyes:'open',mouth:'smile',bl:R(1,4),talk:0,t:R(9),anim:null,rate:14,H,
  mitts(v){j.lm.visible=j.rm.visible=v},
  set(p,now){this.goal={...P0,...p};if(now){this.p={...this.goal};this.apply()}},
  speak(d){this.talk=d},
  face(e,m){this.eyes=e;this.mouth=m;setF(e,m)},
  apply(){const p=this.p;body.position.y=H+p.y;body.rotation.set(p.rx,p.ry,p.rz);tor_.rotation.x=p.tx;head.rotation.set(p.hx,p.hy,p.hz);j.ls.rotation.set(-p.lf,0,p.lo);j.rs.rotation.set(-p.rf,0,-p.ro);j.ls.scale.y=j.rs.scale.y=p.as;j.le.rotation.x=-p.le;j.re.rotation.x=-p.re;j.lh.rotation.set(-p.llf,0,p.llo);j.rh.rotation.set(-p.rlf,0,-p.rlo);j.lk.rotation.x=p.lk;j.rk.rotation.x=p.rk},
  update(dt){this.t+=dt;const t=this.t;let g=this.goal;if(this.anim)g={...this.goal,...ANIM[this.anim](t,this)};
   const k=1-Math.exp(-this.rate*dt);for(const q in P0)this.p[q]=lerp(this.p[q],g[q],k);this.apply();
   this.bl-=dt;if(this.bl<-.12)this.bl=R(1.6,4.5);this.talk-=dt;const blink=this.bl<0&&this.eyes==='open';setF(blink?'blink':this.eyes,this.talk>0?(Math.sin(t*22)>-.1?(this.shout?'shout':'open'):'o'):this.mouth)}};
 setF('open','smile');me.apply();if(o.s)root.scale.setScalar(o.s);return me}
const ANIM={
 idle:(t)=>({y:Math.sin(t*2.6)*.012,hz:Math.sin(t*1.1)*.05,lo:.24+Math.sin(t*2.6)*.04,ro:.24+Math.sin(t*2.6)*.04}),
 walk:(t,m)=>{const p=t*(m.sp||8),s=Math.sin(p);return{y:Math.abs(Math.cos(p))*.04-.02,llf:s*.6,rlf:-s*.6,lk:cl(-Math.cos(p))*.7,rk:cl(Math.cos(p))*.7,lf:-s*.6,rf:s*.6,le:.4,re:.4,hz:s*.05}},
 run:(t,m)=>{const p=t*(m.sp||13),s=Math.sin(p);return{y:Math.abs(Math.cos(p))*.1-.03,tx:.2,hx:-.12,llf:s*1.05+.15,rlf:-s*1.05+.15,lk:cl(-Math.cos(p)+.2)*1.3,rk:cl(Math.cos(p)+.2)*1.3,lf:-s*1.15,rf:s*1.15,le:1.35,re:1.35,ry:s*.12,hz:s*.04}},
 wave:(t)=>({ro:2.5+Math.sin(t*9)*.28,re:.35,y:Math.sin(t*4.5)*.015,hz:-.1,lo:.4}),
 shout:(t)=>({lo:.75,ro:.75,lf:1.05,rf:1.05,le:1.75,re:1.75,tx:.12+Math.abs(Math.sin(t*7))*.08,hx:-.18,y:Math.abs(Math.sin(t*7))*.04}),
 cheer:(t)=>({y:Math.abs(Math.sin(t*7))*.2,lo:2.5+Math.sin(t*14)*.2,ro:2.5-Math.sin(t*14)*.2,le:.2,re:.2,llo:.15,rlo:.15,lk:.15,rk:.15}),
 clap:(t)=>{const c=Math.abs(Math.sin(t*11))*.35;return{lo:.1+c,ro:.1+c,lf:1.2,rf:1.2,le:.7,re:.7,y:Math.abs(Math.sin(t*5.5))*.05}},
 look:(t)=>({hx:-.55,lo:.3,ro:.3,y:Math.sin(t*3)*.01})};
const SK=0xffd2ab;
const IH={hair:0x7a4526,style:'buns',iris:'#4a2a14',iris2:'#a8662f',lash:1,skin:SK};
export const WHO={
 ida:(x={})=>person({...IH,top:0xff5f6e,pants:0x35459c,shoes:0xffc21a,cuff:0xffffff,collar:0xffffff,...x}),
 idaGym:()=>person({...IH,top:0x8a4dff,sleeve:0x8a4dff,cuff:0xff6bb0,pants:0x8a4dff,bareShin:1,star:1,stripe:0xff6bb0,tie:0xff4f8b}),
 idaOut:()=>person({...IH,top:0xffb52e,sleeve:0xffb52e,cuff:0xffffff,collar:0xffffff,zip:1,pants:0x35459c,shoes:0xe23b4e}),
 mamma:(x={})=>person({adult:1,skin:0xffcfa6,hair:0xc4632a,style:'bob',iris:'#235c3c',iris2:'#59b07a',lash:1,top:0x1fa58f,skirt:0,cuff:0xffffff,collar:0xffffff,pants:0x3a3f63,shoes:0xf2f2f2,w:1.18,...x}),
 pappa:()=>person({adult:1,skin:0xf6be92,hair:0x40291d,style:'short',beard:0x4a2f20,browW:16,iris:'#1f4775',iris2:'#5fa0dc',top:0x2d6fd6,sleeve:0x2d6fd6,collar:0xffd34d,stripe:0xffd34d,pants:0x6b5a4a,shoes:0x8a4b2c,leg:.92,torso:.72,w:1.42,glasses:0x2b2230}),
 trener:()=>person({adult:1,skin:0x9a6240,hair:0x211616,style:'short',iris:'#2a1710',iris2:'#6e4123',top:0xff6a3d,sleeve:0xff6a3d,cuff:0xffffff,collar:0xffffff,zip:1,pants:0x26304f,shoes:0xffffff,whistle:1,w:1.25,s:.95})};
