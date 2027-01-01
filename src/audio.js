import V from '../voice.json';import SN from '../sound.json';
export const lines=V;const L=SN.loops,X=SN.sfx,MV=.5,SV=.6,VV=1.35;
let ac,mg,sg,vg,vbuf,sbuf,cur=null,mus=null,want=null,muted=false;const mb={};
const load=f=>fetch('lydfiler/'+f).then(r=>r.arrayBuffer()).then(b=>new Promise((y,n)=>ac.decodeAudioData(b,y,n)));
export function unlock(){if(ac){if(ac.state!=='running')ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A({latencyHint:'playback'});ac.resume?.();const mk=v=>{const g=ac.createGain();g.gain.value=v;g.connect(ac.destination);return g};mg=mk(MV);sg=mk(SV);vg=mk(VV);
 load('voice.mp3').then(b=>vbuf=b).catch(()=>{});load('sfx.mp3').then(b=>sbuf=b).catch(()=>{});setMute(muted);if(want){const w=want;want=null;music(w)}}
export const setMute=m=>{muted=m;if(ac)[[mg,MV],[sg,SV],[vg,VV]].forEach(([g,v])=>{g.gain.cancelScheduledValues(0);g.gain.setValueAtTime(m?0:v,ac.currentTime)})};
export const isMuted=()=>muted;export const hush=p=>{if(ac)p?ac.suspend():ac.resume()};
export function voice(k){const l=V[k];if(!l)return 1;if(vbuf&&ac){if(cur){try{const g=cur.g,s=cur.s;g.gain.setTargetAtTime(0,ac.currentTime,.02);s.stop(ac.currentTime+.12)}catch{}}const s=ac.createBufferSource(),g=ac.createGain();s.buffer=vbuf;s.connect(g).connect(vg);s.start(0,Math.max(0,l[0]+.02),l[1]+.15);cur={s,g};if(!muted){mg.gain.cancelScheduledValues(0);mg.gain.setTargetAtTime(MV*.14,ac.currentTime,.06);mg.gain.setTargetAtTime(MV,ac.currentTime+l[1]+.1,.35)}}return l[1]}
let combo=0,ct=0;
export function sfx(k){if(!ac||!sbuf||muted)return;if(k==='star'){combo=ac.currentTime-ct<1.4?Math.min(combo+1,9):0;ct=ac.currentTime;k='star'+combo}const l=X[k];if(!l)return;const s=ac.createBufferSource();s.buffer=sbuf;s.connect(sg);s.start(0,l[0]+.02,l[1]+.06)}
export function music(k){if(!ac){want=k;return}if(mus?.k===k)return;const old=mus;if(old?.g){old.g.gain.setTargetAtTime(0,ac.currentTime,.18);try{old.s.stop(ac.currentTime+1.2)}catch{}}if(!k){mus=null;return}const me=mus={k};
 (mb[k]?Promise.resolve(mb[k]):load(`m_${k}.mp3`)).then(b=>{for(const q in mb)if(q!=='map')delete mb[q];mb[k]=b;if(mus!==me)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.2;s.loopEnd=.2+L[k];g.gain.value=0;g.gain.setTargetAtTime(1,ac.currentTime,.25);s.connect(g).connect(mg);s.start(0,.2);me.s=s;me.g=g}).catch(()=>{if(mus===me)mus=null})}
// orkester: seks spor som starter samtidig og skrus av og på
let st=null;export async function stems(n){stopStems();const me=st={g:[],s:[],w:n.map(()=>0),t:0};music(null);if(!ac)return;const b=await Promise.all(n.map(k=>load(`m_${k}.mp3`)));if(st!==me)return;const t=ac.currentTime+.08;me.t=t;b.forEach((q,i)=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=q;s.loop=true;s.loopStart=.2;s.loopEnd=.2+L[n[i]];g.gain.value=0;g.gain.setTargetAtTime(me.w[i]*SG[i],t,.05);s.connect(g).connect(mg);s.start(t,.2);me.s.push(s);me.g.push(g)})}
const SG=[1.25,.85,.8,.7,.75,1.15];
export function stem(i,v){if(!st)return;st.w[i]=v;st.g[i]?.gain.setTargetAtTime(v*SG[i],ac.currentTime,.04)}
export const stemT=()=>st?.t&&ac?Math.max(0,ac.currentTime-st.t):0;
export function stopStems(){if(!st)return;const o=st;st=null;o.g.forEach(g=>g.gain.setTargetAtTime(0,ac.currentTime,.1));o.s.forEach(s=>{try{s.stop(ac.currentTime+.6)}catch{}})}
export const _dbg=()=>({st:ac?.state,v:!!vbuf,s:!!sbuf,m:mus?.k,p:!!mus?.s});
