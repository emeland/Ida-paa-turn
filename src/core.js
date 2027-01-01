import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export {T};
export const R=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
export const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
export const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
export const back=t=>{const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
export const seeded=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};

export const canvas=document.getElementById('c');
export const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
renderer.toneMapping=T.NeutralToneMapping;renderer.toneMappingExposure=.93;
export const U={curve:{value:0},rim:{value:new T.Color(0xcfe6ff)}};

// myk himmelbelysning som miljøkart
const envS=new T.Scene();
{const g=new T.SphereGeometry(10,24,16),c=[],p=g.attributes.position,a=new T.Color(0xffffff),b=new T.Color(0xbfdcff),d=new T.Color(0xe8c9a4);
 for(let i=0;i<p.count;i++){const y=p.getY(i)/10;const k=y>0?b.clone().lerp(a,Math.pow(y,.7)):b.clone().lerp(d,Math.min(1,-y*2));c.push(k.r,k.g,k.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));envS.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
 const s=new T.Mesh(new T.SphereGeometry(1.6,12,8),new T.MeshBasicMaterial({color:new T.Color(7,6.6,6)}));s.position.set(4,7,4);envS.add(s)}
const pm=new T.PMREMGenerator(renderer);export const env=pm.fromScene(envS,.03).texture;

// alle materialer får kantlys og (valgfri) krum verden
function patch(m,rim=.5){m.onBeforeCompile=s=>{s.uniforms.uCurve=U.curve;s.uniforms.uRim=U.rim;
 s.vertexShader='uniform float uCurve;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n mvPosition.y-=uCurve*mvPosition.z*mvPosition.z; gl_Position=projectionMatrix*mvPosition;');
 s.fragmentShader='uniform vec3 uRim;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`float rf=pow(1.-saturate(dot(normalize(normal),normalize(vViewPosition))),2.6);
 outgoingLight+=rf*uRim*(diffuseColor.rgb*.75+.18)*${rim.toFixed(2)};
 #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'p'+rim;return m}
const mc=new Map();
export function mat(color,o={}){const k=color+JSON.stringify(o);if(mc.has(k))return mc.get(k);
 const m=patch(new T.MeshStandardMaterial({color,roughness:.62,metalness:0,envMapIntensity:.42,...o}),o.transparent?0:.5);
 m.userData.plain=!Object.keys(o).length;mc.set(k,m);return m}
export const texMat=(map,{rim0,...o}={})=>patch(new T.MeshStandardMaterial({map,roughness:.75,envMapIntensity:.4,...o}),rim0?0:.2);
const vc=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.62,envMapIntensity:.42}));
export const glow=(color,i=1)=>{const m=new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(i)});
 m.onBeforeCompile=s=>{s.uniforms.uCurve=U.curve;s.vertexShader='uniform float uCurve;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n mvPosition.y-=uCurve*mvPosition.z*mvPosition.z; gl_Position=projectionMatrix*mvPosition;')};return m};

export function tex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t}

const gc=new Map(),G=(k,f)=>{if(!gc.has(k)){const g=f();g.userData.keep=1;gc.set(k,g)}return gc.get(k)};
export const M=(g,m,x=0,y=0,z=0,o={})=>{const q=new T.Mesh(g,typeof m==='number'?mat(m):m);q.position.set(x,y,z);if(o.r)q.rotation.set(...o.r);if(o.s)typeof o.s==='number'?q.scale.setScalar(o.s):q.scale.set(...o.s);q.castShadow=o.cast!==false;q.receiveShadow=o.recv!==false;if(o.p)o.p.add(q);return q};
export const ball=(r,m,x,y,z,o)=>{const q=(()=>{const k=r<.075?0:r<.2?1:r<.45?2:3,[a,b]=[[8,6],[12,9],[18,13],[26,18]][k];return M(G('ball'+k,()=>new T.SphereGeometry(1,a,b)),m,x,y,z,o)})();q.scale.multiplyScalar(r);return q};
export const box=(w,h,d,m,x,y,z,o={})=>{const r=Math.min(o.rad??.08,w/2.01,h/2.01,d/2.01);return M(G(`b${w},${h},${d},${r}`,()=>new RoundedBoxGeometry(w,h,d,Math.max(w,h,d)<.7||r<.05?1:2,r)),m,x,y,z,o)};
export const cyl=(a,b,h,m,x,y,z,o={})=>M((q=>G(`c${a},${b},${h},${q}`,()=>new T.CylinderGeometry(a,b,h,q)))(o.seg||(Math.max(a,b)<.1?8:Math.max(a,b)<.3?14:24)),m,x,y,z,o);
export const cap=(r,l,m,x,y,z,o)=>M(G(`k${r},${l}`,()=>new T.CapsuleGeometry(r,l,r<.06?2:4,r<.06?7:12)),m,x,y,z,o);
export const tor=(r,t,m,x,y,z,o)=>M(G(`t${r},${t}`,()=>new T.TorusGeometry(r,t,t<.04?6:8,r<.2?16:26)),m,x,y,z,o);
export const lathe=(pts,m,x,y,z,o={})=>M(G('l'+JSON.stringify(pts)+(o.seg||28),()=>new T.LatheGeometry(new T.SplineCurve(pts.map(p=>new T.Vector2(...p))).getPoints(22),o.seg||28)),m,x,y,z,o);
export function starShape(r=1,q=.52){const s=new T.Shape(),P=[];for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,k=i%2?r*q:r;P.push(new T.Vector2(Math.cos(a)*k,Math.sin(a)*k))}
 for(let i=0;i<10;i++){const a=P[i],b=P[(i+1)%10],m1=a.clone().lerp(b,.22),m2=a.clone().lerp(b,.78);i?s.lineTo(m1.x,m1.y):s.moveTo(m1.x,m1.y);s.lineTo(m2.x,m2.y);const c=P[(i+2)%10];const n=b.clone().lerp(c,.22);s.quadraticCurveTo(b.x,b.y,n.x,n.y)}return s}
export const starGeo=G('star',()=>{const g=new T.ExtrudeGeometry(starShape(.36,.56),{depth:.08,bevelEnabled:true,bevelSize:.07,bevelThickness:.08,bevelSegments:4,curveSegments:5});g.center();return g});
export const goldMat=mat(0xffc400,{roughness:.22,metalness:.15,emissive:0xffa000,emissiveIntensity:.42,envMapIntensity:1.3});
export const star3=(s=1,p)=>{const m=M(starGeo,goldMat,0,0,0,{s,p});return m};

// slå sammen statiske deler
export function bake(g,direct=false){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),by=new Map(),rm=[];
 const add=o=>{if(!o.isMesh||o.userData.live)return;const pl=o.material.userData.plain||o.material===vc,k=(pl?'v':o.material.uuid)+o.castShadow+o.receiveShadow;
  let q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(inv.clone().multiply(o.matrixWorld));
  for(const n of Object.keys(q.attributes))if(!['position','normal','uv'].includes(n)&&!(o.material===vc&&n==='color'))q.deleteAttribute(n);
  if(pl&&o.material!==vc){const c=o.material.color,n=q.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}q.setAttribute('color',new T.BufferAttribute(a,3))}
  if(!by.has(k))by.set(k,{m:pl?vc:o.material,l:[],c:o.castShadow,r:o.receiveShadow});by.get(k).l.push(q);rm.push(o)};
 direct?[...g.children].forEach(add):g.traverse(add);
 rm.forEach(o=>o.removeFromParent());
 for(const b of by.values()){const m=new T.Mesh(mergeGeometries(b.l),b.m);m.castShadow=b.c;m.receiveShadow=b.r;g.add(m);b.l.forEach(x=>x.dispose())}
 return g}
export function dispose(s){s.traverse(o=>{if(o.geometry&&!o.geometry.userData.keep)o.geometry.dispose();if(o.shadow)o.shadow.dispose?.()})}

export function lights(s,{sky=0xdff1ff,gnd=0xd8b48a,hemi=1.5,sun=0xfff0d6,pow=2.7,pos=[6,12,7],ext=9,at=[0,0,0]}={}){
 s.environment=env;s.add(new T.HemisphereLight(sky,gnd,hemi*.72));const d=new T.DirectionalLight(sun,pow*1.04);d.off=new T.Vector3(...pos);d.position.set(at[0]+pos[0],at[1]+pos[1],at[2]+pos[2]);d.target.position.set(...at);d.castShadow=true;
 d.shadow.mapSize.set(1024,1024);d.shadow.radius=4;d.shadow.normalBias=.03;d.shadow.bias=-.0004;const c=d.shadow.camera;c.left=c.bottom=-ext;c.right=c.top=ext;c.near=1;c.far=45;s.add(d,d.target);
 d.follow=(x,y,z)=>{d.target.position.set(x,y,z);d.position.set(x+d.off.x,y+d.off.y,z+d.off.z)};return d}
export const skyTex=(a,b,c)=>tex(8,256,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(.55,b);q.addColorStop(1,c||b);g.fillStyle=q;g.fillRect(0,0,w,h)});

export const VW={w:1,h:1};
export function camera(v=40,h=34){const c=new T.PerspectiveCamera(v,1,.1,220);c.v=v;c.h=h;fit(c);return c}
export function fit(c){const a=VW.w/VW.h,r=Math.PI/180;c.aspect=a;c.fov=Math.max(c.v,2*Math.atan(Math.tan(c.h*r/2)/a)/r);c.updateProjectionMatrix()}

// partikler
export class Parts{constructor(s,geo,m,n=90){this.i=new T.InstancedMesh(geo,m,n);this.i.frustumCulled=false;this.i.castShadow=false;this.n=n;this.p=[];this.k=0;for(let i=0;i<n;i++){this.p.push({l:0});this.i.setMatrixAt(i,new T.Matrix4().makeScale(0,0,0));this.i.setColorAt(i,new T.Color(1,1,1))}s.add(this.i);this.o=new T.Object3D()}
 emit(x,y,z,o={}){const q=this.p[this.k];Object.assign(q,{x,y,z,vx:0,vy:0,vz:0,g:-6,l:1,m:1,s:.1,grow:0,sp:4,drag:.5,rx:R(6),ry:R(6)},o);q.m=q.l;if(o.c!==undefined){this.i.setColorAt(this.k,new T.Color(o.c));this.i.instanceColor.needsUpdate=true}this.k=(this.k+1)%this.n}
 burst(x,y,z,n,o={},v=3){for(let i=0;i<n;i++){const a=R(6.28),e=R(-.2,1);this.emit(x,y,z,{...o,vx:Math.cos(a)*v*R(.4,1),vz:Math.sin(a)*v*R(.4,1),vy:v*e+(o.up||1),c:Array.isArray(o.c)?o.c[i%o.c.length]:o.c})}}
 update(dt){for(let i=0;i<this.n;i++){const q=this.p[i],o=this.o;if(q.l<=0){if(q.d)continue;q.d=1;o.scale.setScalar(0)}else{q.d=0;q.l-=dt;q.vy+=q.g*dt;const f=Math.exp(-q.drag*dt);q.vx*=f;q.vz*=f;if(q.g>-3)q.vy*=f;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const k=cl(q.l/q.m);o.position.set(q.x,q.y,q.z);o.rotation.set(q.rx+q.l*q.sp,q.ry+q.l*q.sp,0);o.scale.setScalar(Math.max(0,q.s*(q.grow?(1+(1-k)*q.grow)*Math.min(1,k*2):Math.min(1,k*3))))}o.updateMatrix();this.i.setMatrixAt(i,o.matrix)}this.i.instanceMatrix.needsUpdate=true}}
export const CONF=[0xff4f79,0xffc21a,0x3ec6ff,0x57d06a,0xa56bff,0xff8a3d];
export function fx(s){const st=new Parts(s,starGeo,goldMat,50),cf=new Parts(s,G('conf',()=>new T.BoxGeometry(1,.6,.08)),new T.MeshStandardMaterial({roughness:.5}),220),pf=new Parts(s,G('puff',()=>new T.SphereGeometry(1,10,8)),new T.MeshStandardMaterial({roughness:1,transparent:true,opacity:.85}),50);
 return{stars:(x,y,z,n=8)=>st.burst(x,y,z,n,{s:.28,l:.8,g:-7,up:2},3),confetti:(x,y,z,n=50,v=5)=>cf.burst(x,y,z,n,{s:.13,l:2.8,g:-3.2,up:3.5,c:CONF,sp:7,drag:1.2},v),puff:(x,y,z,n=6,c=0xffffff,v=1.2)=>pf.burst(x,y,z,n,{s:.13,l:.55,g:.5,up:.2,grow:1.4,c,drag:3},v),splash:(x,y,z)=>pf.burst(x,y,z,16,{s:.09,l:.7,g:-11,up:3,c:0x6fd0ff},2.6),update(d){st.update(d);cf.update(d);pf.update(d)}}}
