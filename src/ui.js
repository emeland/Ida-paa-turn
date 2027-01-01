import {T,renderer,camera,fit,VW,lights,dispose,canvas} from './core.js';
import {sfx} from './audio.js';
export const $=q=>document.querySelector(q);
const I=(d,x='')=>`<svg viewBox="0 0 48 48" aria-hidden="true" ${x}>${d}</svg>`;
export const IC={play:I('<path d="M16 9.5c0-2.4 2.6-3.9 4.7-2.7l19 11.6c2 1.2 2 4 0 5.200l-19 11.600C18.600 39.500 16 38 16 35.600z" transform="translate(-2.500 2.800)" fill="currentColor"/>'),
 again:I('<path d="M38 24a14 14 0 1 1-4.600-10.400" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M37.500 4.500v11.200c0 1-.8 1.800-1.800 1.800H24.500z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
 home:I('<path d="M6.500 23.500 24 8l17.500 15.500" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 24v13a3 3 0 0 0 3 3h5.500V30h7v10H33a3 3 0 0 0 3-3V24L24 13.500z" fill="currentColor"/>'),
 snd:I('<path d="M7 18h7l11-9v30l-11-9H7z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path class="w" d="M32 17c3 3.800 3 10.200 0 14M37.500 12c6 7 6 17 0 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path class="x" d="m33 19 10 10m0-10L33 29" stroke="currentColor" stroke-width="4.500" stroke-linecap="round"/>'),
 star:I('<path d="M24 4.500c1.200 0 2.200.7 2.700 1.800l4.500 9.700 10.500 1.300c2.500.3 3.500 3.400 1.700 5.100L35.600 29.700l2.100 10.400c.5 2.500-2.200 4.400-4.300 3.100L24 38l-9.400 5.200c-2.200 1.300-4.800-.6-4.300-3.100l2.100-10.400L4.600 22.400c-1.800-1.700-.8-4.800 1.700-5.100L16.800 16l4.500-9.700C21.800 5.200 22.800 4.500 24 4.500z" fill="currentColor"/>'),
 left:I('<path d="M29 10 15 24l14 14" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'),right:I('<path d="M19 10l14 14-14 14" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'),
 hand:I('<path d="M19 22V9.500a3.500 3.500 0 0 1 7 0V20l9.500 2c3 .6 4.800 3 4.500 6l-1 8.500c-.5 4-3.500 7-7.500 7H25c-2.500 0-4.700-1-6.200-3l-8-10.500c-1.300-1.700-1-4 .7-5.200 1.600-1.200 3.800-1 5.200.4z" fill="#fff" stroke="#4a2b6b" stroke-width="3" stroke-linejoin="round"/>')};
// 3D-miniatyrer brukes i stedet for ikoner og tekst
export const TH={};
export function thumb(k,obj,{d=2.6,y=0,x=0,h=0,rx=0,ry=0,size=224}={}){const s=new T.Scene();lights(s,{hemi:1.7,pow:2.6,pos:[2,4,5],ext:3});const g=new T.Group();g.rotation.set(rx,ry,0);g.add(obj);s.add(g);const w=VW.w,hh=VW.h,pr=renderer.getPixelRatio();VW.w=VW.h=1;const c=camera(30,30);c.position.set(x,y+h,d);c.lookAt(x,y,0);renderer.setPixelRatio(1);renderer.setSize(size,size,false);renderer.setClearColor(0,0);renderer.shadowMap.needsUpdate=true;renderer.render(s,c);TH[k]=canvas.toDataURL('image/webp',.9);VW.w=w;VW.h=hh;renderer.setPixelRatio(pr);renderer.setSize(w,hh,false);return TH[k]}
let bt;
export function bubble(who,item,d){const b=$('#bub');clearTimeout(bt);b.className='';void b.offsetWidth;b.innerHTML=`<img class="who" alt="" src="${TH[who]}"><span class="waves"><i></i><i></i><i></i></span>${item?`<span class="it"><img alt="" src="${TH[item]}"></span>`:''}`;b.className='on '+who+(item?' has':'');if(d)bt=setTimeout(()=>b.className='',d*1000)}
export const unbubble=()=>{clearTimeout(bt);$('#bub').className=''};
export function iris(mid){const e=$('#iris');e.className='close';sfx('whoosh');return new Promise(r=>setTimeout(()=>{mid();requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>{e.className='open';r()},120)))},560))}
export function hud(n,max){$('#cnt').innerHTML='';const f=$('#bar i');$('#hud').hidden=n===null;if(n!==null)f.style.width=Math.min(100,n/max*100)+'%'}
export const bump=()=>{const e=$('#hud');e.classList.remove('bp');void e.offsetWidth;e.classList.add('bp')};
let ht;export function hint(cls,ms=3200){const h=$('#hint');clearTimeout(ht);h.className=cls?'on '+cls:'';if(cls)ht=setTimeout(()=>h.className='',ms)}
